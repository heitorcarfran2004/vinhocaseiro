/* ============================================================
   LP +100 Receitas de Vinho Caseiro de Fruta: TUDO O QUE SE TROCA FICA AQUI.
   Vale para a index (/) e para a página de saída (/promo).
   Links da Wiapy: rode  node _geracao/ligar-checkout.cjs  (lê entregaveis/vinho-caseiro/checkout-links.json)
   ou troque à mão as 3 linhas do CHECKOUT. Enquanto um link não começar com https, o botão dele leva aos planos
   e o back redirect fica desligado.
   Pixel da Meta e pixel da UTMify só ligam quando o ID for só números / um ID de verdade (sem TROCAR).
   ============================================================ */
window.PRECO = { basico: '17,90', completo: '27,90', ancora: '47', saida: '9,90' };
window.CHECKOUT = {
  basico:   'https://pay.wiapy.com/d4s4X7oCxwu',     // Wiapy, R$ 17,90 (as 100 receitas)
  completo: 'https://pay.wiapy.com/QEzZ1Sbuld',   // Wiapy, R$ 27,90 (receitas + 3 bônus)
  back:     'https://pay.wiapy.com/CanqsGtcmyj'       // Wiapy, R$ 9,90 (só no botão da /promo)
};
window.PIXEL_META_ID = 'TROCAR-PIXEL-META';
window.UTMIFY_PIXEL_ID = 'TROCAR-UTMIFY';
window.LINK_SAIDA = '/promo';   // back redirect: página de saída com o R$ 9,90
