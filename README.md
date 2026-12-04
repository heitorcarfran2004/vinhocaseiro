# LP: +100 Receitas de Vinho Caseiro de Fruta (Vinho Caseiro de Garrafão)

Montada em 04/12/2026 pelo Webdesigner. No ar em https://vinhocaseiro.vercel.app (projeto Vercel `vinhocaseiro`, ver `.url-no-ar`).
- **Ainda sem repo no GitHub:** o token do `gh` não tem permissão de criar repositório. Publicado pela CLI da Vercel (o `publicar-site.cjs` faz isso sozinho enquanto a pasta não tiver `.git`). O histórico git local está em `_git` (1 commit). Quando o Heitor criar `heitorcarfran2004/vinhocaseiro`: `mv _git .git`, `git remote add origin ...`, commit, push e `npx vercel git connect` no MESMO projeto `vinhocaseiro`.
- **Modelo:** a LP dos Chips Naturais (`funis/chips-naturais`), mesma mecânica: botões com UTMs, back redirect para `/promo`, seletor `pay.wiapy.com`, InitiateCheckout no clique.
- **Tudo o que se troca fica em `config.js`** (index e promo leem dele): preços, os 3 links da Wiapy, pixel da Meta, pixel da UTMify.
  - Links do Cadastrador: `node _geracao/ligar-checkout.cjs` (lê `entregaveis/vinho-caseiro/checkout-links.json`) e depois publicar.
  - Link sem `https` = o botão leva aos planos e o back redirect fica desligado (nada de alerta nem página quebrada).
  - Pixel e UTMify só ligam com ID real.
- **Estrutura** (memória pagina-low-ticket-direto-ao-ponto): faixa · topo (capa + receitas 12 e 75) · pra você que (8 personas com falas reais do estudo) · benefícios · "Precisa de máquina?" (Método do Garrafão em 3 medalhões + balão furado + 4 vídeos da receita impressa) · o que você recebe (lista + carrossel de 12 páginas reais) · 3 bônus · planos 17,90 / 27,90 · garantia 7 dias · FAQ (12, do estudo de público) · final · rodapé 18+.
- **Regras do produto:** hobby, família e presente; nada de renda nem venda (MAPA); "Bebida alcoólica. Proibida para menores de 18 anos." no rodapé.
- **Imagens:** `node _geracao/imagens.cjs` (páginas reais de `Downloads/Vinho Caseiro/entregável`, vídeos do Flow em `entregaveis/vinho-caseiro/criativos/flow/out/videos`).
- **Rodar local:** `node servidor.cjs` → http://localhost:4253 · **Conferir:** `node conferir.cjs`
- **Publicar alteração:** `node scripts/publicar-site.cjs funis/vinho-caseiro "o que mudou"` (da raiz do projeto).

## Falta
- [x] Links da Wiapy ligados e publicados em 04/12 pelo Cadastrador (básico https://pay.wiapy.com/d4s4X7oCxwu · completo https://pay.wiapy.com/QEzZ1Sbuld · saída só na /promo https://pay.wiapy.com/CanqsGtcmyj).
- [ ] Pixel da Meta e UTMify: IDs do Heitor (`config.js`).
- [ ] Cashflow: comentário `TROCAR-CASHFLOW` no `<head>` das 2 páginas.
- [ ] Bônus 3 (Calendário das Frutas e Diário do Garrafão) ainda não existe como arquivo: fila do Entregador. A capa na página é provisória: molde da capa do B1 com a foto da capa do produto (`_geracao/B3-00-capa.png`). Quando o Entregador fizer a capa real em `entregável/bonus/B3-00-capa.png`, rodar `node _geracao/imagens.cjs` e publicar.
- [ ] Depoimentos reais: nenhuma seção ainda (prova não se inventa).
