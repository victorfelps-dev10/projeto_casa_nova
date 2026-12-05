# Chá de Casa Nova — lista de presentes

Site estático (GitHub Pages) com a lista de itens essenciais por cômodo — Cozinha, Sala, Quarto, Banheiro e Lavanderia, sem geladeira, fogão e cama. O convidado pode:

- **Reservar um item** para ninguém repetir (e desistir depois, pelo mesmo aparelho);
- **Presentear por Pix**: a página gera o QR Code e o Pix copia e cola com o valor escolhido, e o convidado pode registrar a contribuição.

Os anfitriões têm um **painel** com quem reservou o quê, recados, contribuições Pix e os dados da página (título, mensagem, chave Pix).

## Segurança do acesso

O site no GitHub Pages é público, então o acesso é protegido por **códigos secretos no link**, conferidos no banco (Supabase):

| Link | Quem recebe | O que faz |
|---|---|---|
| `https://victorfelps-dev10.github.io/projeto_casa_nova/#c=CODIGO_CONVIDADO` | convidados | vê a lista, reserva, Pix |
| `https://victorfelps-dev10.github.io/projeto_casa_nova/#admin=CODIGO_ADMIN` | só você | tudo acima + painel |

- Sem um código válido a página não mostra lista, reservas nem chave Pix.
- Os códigos têm 64 caracteres aleatórios e **não ficam no repositório**: são gerados dentro do Supabase.
- As tabelas não podem ser lidas diretamente com a chave pública; tudo passa por funções que conferem o código.
- O código fica depois do `#`, então não é enviado ao servidor do GitHub nem aparece em logs.
- A página tem `noindex`, então não aparece no Google.
- Vazou o link? Rode no SQL Editor: `select public.admin_trocar_codigos('SEU_CODIGO_ADMIN');` — os links antigos deixam de funcionar e o resultado traz os novos.

## Configuração (uma vez)

1. **Supabase**: crie um projeto gratuito em https://supabase.com.
2. No projeto, abra **SQL Editor → New query**, cole o conteúdo de `supabase/setup.sql` e clique em **Run**. O resultado mostra `codigo_convidado` e `codigo_admin` — guarde-os.
3. Em **Project Settings → API**, copie a **Project URL** e a **anon public key** (ou *publishable key*) para o arquivo `config.js`.
4. **GitHub Pages**: no repositório, **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main` / `(root)` → Save**.
5. Abra seu link de admin, cadastre a chave Pix no painel e copie de lá o link dos convidados.

## Arquivos

- `index.html` — layout e estilos
- `app.js` — lista de itens (`ROOMS`), valores de Pix sugeridos (`VALS`), lógica
- `config.js` — URL e chave pública do Supabase
- `supabase/setup.sql` — tabelas, regras de acesso e funções

## Pix

- Valores sugeridos: R$ 100, 150, 200 e 300 (array `VALS` em `app.js`).
- Outro valor: mínimo de R$ 100 (`MIN_PIX`); abaixo disso o QR Code não é gerado.

## Comprar online ou dar o valor em Pix

Ao escolher um item, o convidado decide:

- **Comprar online:** a janela mostra a foto, o preço de referência e os links de compra (os mesmos ficam no card depois da reserva).
- **Dar o valor em Pix:** a janela gera o QR Code com o valor de referência do item (mínimo R$ 100, editável). Ao confirmar, o item é reservado e a contribuição aparece no painel.

No painel dos anfitriões, o recado de cada reserva começa com `[Compra online]` ou `[Pix R$ ...]`.

Links, fotos e preços de referência ficam no objeto `PROD` em `app.js` (consultados em 05/12/2026; os preços podem mudar).

## Personalizar a lista

Edite o array `ROOMS` (itens) e o objeto `PROD` (links, foto e preço) em `app.js`. Cada item é `['id-unico', 'Nome', 'detalhe opcional']`; o id usa só letras minúsculas, números e hífen.
