-- =====================================================================
-- Chá de Casa Nova — configuração do banco no Supabase
-- Rode este arquivo inteiro em: Supabase > SQL Editor > New query > Run
-- Pode rodar de novo sem perder dados (é idempotente).
-- =====================================================================

-- Tabelas -------------------------------------------------------------
create table if not exists public.acesso (
  id int primary key default 1 check (id = 1),
  codigo_convidado text not null,
  codigo_admin text not null
);

insert into public.acesso (id, codigo_convidado, codigo_admin)
values (1,
        replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', ''),
        replace(gen_random_uuid()::text, '-', '') || replace(gen_random_uuid()::text, '-', ''))
on conflict (id) do nothing;

create table if not exists public.config (
  id int primary key default 1 check (id = 1),
  titulo text default 'Chá de Casa Nova',
  mensagem text default '',
  pix_chave text default '',
  pix_nome text default '',
  pix_cidade text default ''
);
insert into public.config (id) values (1) on conflict (id) do nothing;

create table if not exists public.reservas (
  item_id text primary key,               -- um item só pode ter uma reserva
  convidado text not null,
  recado text default '',
  token text not null,                    -- permite ao convidado desistir
  criado_em timestamptz not null default now()
);

create table if not exists public.pix (
  id bigint generated always as identity primary key,
  convidado text not null,
  valor numeric(10,2) not null check (valor > 0),
  recado text default '',
  criado_em timestamptz not null default now()
);

-- Ninguém acessa as tabelas diretamente: só pelas funções abaixo,
-- que conferem o código secreto do link.
alter table public.acesso   enable row level security;
alter table public.config   enable row level security;
alter table public.reservas enable row level security;
alter table public.pix      enable row level security;
revoke all on public.acesso, public.config, public.reservas, public.pix from anon, authenticated;

-- Helpers -------------------------------------------------------------
create or replace function public._ok_convidado(p text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from acesso where p is not null and (codigo_convidado = p or codigo_admin = p));
$$;

create or replace function public._ok_admin(p text) returns boolean
language sql stable security definer set search_path = public as $$
  select exists (select 1 from acesso where p is not null and codigo_admin = p);
$$;

-- Convidados ----------------------------------------------------------
create or replace function public.estado(p_codigo text) returns json
language plpgsql stable security definer set search_path = public as $$
begin
  if not _ok_convidado(p_codigo) then return json_build_object('ok', false); end if;
  return json_build_object(
    'ok', true,
    'config', (select row_to_json(c) from (select titulo, mensagem, pix_chave, pix_nome, pix_cidade from config where id = 1) c),
    'reservados', coalesce((select json_agg(item_id) from reservas), '[]'::json)
  );
end $$;

create or replace function public.reservar(p_codigo text, p_item text, p_nome text, p_recado text, p_token text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if not _ok_convidado(p_codigo) then return json_build_object('ok', false, 'erro', 'acesso'); end if;
  if p_item !~ '^[a-z0-9-]{1,40}$' or length(trim(coalesce(p_nome,''))) < 2 or length(coalesce(p_token,'')) < 16 then
    return json_build_object('ok', false, 'erro', 'dados');
  end if;
  insert into reservas (item_id, convidado, recado, token)
  values (p_item, left(trim(p_nome), 80), left(coalesce(p_recado,''), 300), left(p_token, 80));
  return json_build_object('ok', true);
exception when unique_violation then
  return json_build_object('ok', false, 'erro', 'ja_reservado');
end $$;

create or replace function public.desistir(p_codigo text, p_item text, p_token text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if not _ok_convidado(p_codigo) then return json_build_object('ok', false, 'erro', 'acesso'); end if;
  delete from reservas where item_id = p_item and token = p_token;
  return json_build_object('ok', found);
end $$;

create or replace function public.registrar_pix(p_codigo text, p_nome text, p_valor numeric, p_recado text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if not _ok_convidado(p_codigo) then return json_build_object('ok', false, 'erro', 'acesso'); end if;
  if length(trim(coalesce(p_nome,''))) < 2 or p_valor is null or p_valor <= 0 or p_valor > 100000 then
    return json_build_object('ok', false, 'erro', 'dados');
  end if;
  insert into pix (convidado, valor, recado) values (left(trim(p_nome), 80), round(p_valor, 2), left(coalesce(p_recado,''), 300));
  return json_build_object('ok', true);
end $$;

-- Anfitriões ----------------------------------------------------------
create or replace function public.admin_estado(p_admin text) returns json
language plpgsql stable security definer set search_path = public as $$
begin
  if not _ok_admin(p_admin) then return json_build_object('ok', false); end if;
  return json_build_object(
    'ok', true,
    'codigo_convidado', (select codigo_convidado from acesso where id = 1),
    'config', (select row_to_json(c) from (select titulo, mensagem, pix_chave, pix_nome, pix_cidade from config where id = 1) c),
    'reservas', coalesce((select json_agg(r order by criado_em) from (select item_id, convidado, recado, criado_em from reservas) r), '[]'::json),
    'pix', coalesce((select json_agg(x order by criado_em) from (select convidado, valor, recado, criado_em from pix) x), '[]'::json)
  );
end $$;

create or replace function public.admin_salvar_config(p_admin text, p_titulo text, p_mensagem text, p_chave text, p_nome text, p_cidade text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if not _ok_admin(p_admin) then return json_build_object('ok', false); end if;
  update config set titulo = left(p_titulo, 80), mensagem = left(p_mensagem, 400), pix_chave = left(trim(p_chave), 77),
                    pix_nome = left(p_nome, 25), pix_cidade = left(p_cidade, 15) where id = 1;
  return json_build_object('ok', true);
end $$;

create or replace function public.admin_liberar(p_admin text, p_item text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if not _ok_admin(p_admin) then return json_build_object('ok', false); end if;
  delete from reservas where item_id = p_item;
  return json_build_object('ok', true);
end $$;

-- Gera códigos novos (invalida os links antigos). Use: select public.admin_trocar_codigos('<codigo admin atual>');
create or replace function public.admin_trocar_codigos(p_admin text) returns json
language plpgsql security definer set search_path = public as $$
begin
  if not _ok_admin(p_admin) then return json_build_object('ok', false); end if;
  update acesso set codigo_convidado = replace(gen_random_uuid()::text,'-','') || replace(gen_random_uuid()::text,'-',''),
                    codigo_admin     = replace(gen_random_uuid()::text,'-','') || replace(gen_random_uuid()::text,'-','')
  where id = 1;
  return (select json_build_object('ok', true, 'codigo_convidado', codigo_convidado, 'codigo_admin', codigo_admin) from acesso where id = 1);
end $$;

-- Permissões: só as funções públicas ficam acessíveis pela chave anon
revoke all on function public._ok_convidado(text), public._ok_admin(text) from public, anon, authenticated;
revoke all on function public.estado(text), public.reservar(text,text,text,text,text), public.desistir(text,text,text),
  public.registrar_pix(text,text,numeric,text), public.admin_estado(text),
  public.admin_salvar_config(text,text,text,text,text,text), public.admin_liberar(text,text),
  public.admin_trocar_codigos(text) from public;
grant execute on function public.estado(text), public.reservar(text,text,text,text,text), public.desistir(text,text,text),
  public.registrar_pix(text,text,numeric,text), public.admin_estado(text),
  public.admin_salvar_config(text,text,text,text,text,text), public.admin_liberar(text,text),
  public.admin_trocar_codigos(text) to anon, authenticated;

-- Mostra seus códigos (guarde o de admin só para você)
select codigo_convidado, codigo_admin from public.acesso;
