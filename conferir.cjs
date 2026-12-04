// Conferência da LP +100 Receitas de Vinho Caseiro: arquivos que faltam, ids, âncoras, checkouts, TROCAR, pixel, 18+.
//   node conferir.cjs
const fs = require('fs');
process.chdir(__dirname);
const cfg = fs.readFileSync('config.js', 'utf8');
for (const pag of ['index.html', 'promo.html']) {
  const h = fs.readFileSync(pag, 'utf8'), sem = h.replace(/<!--[\s\S]*?-->/g, '');
  console.log('\n== ' + pag);
  const refs = new Set();
  for (const m of sem.matchAll(/(?:src|poster|href|content)="([^"]+)"/g)) { const u = m[1]; if (/^(img|fonts)\//.test(u) || u === 'config.js') refs.add(u); }
  for (const m of sem.matchAll(/url\((fonts\/[^)]+)\)/g)) refs.add(m[1]);
  const falta = [...refs].filter(r => !fs.existsSync(r));
  let peso = 0; for (const r of refs) if (fs.existsSync(r)) peso += fs.statSync(r).size;
  console.log('arquivos referenciados:', refs.size, '| faltando:', falta.length ? falta : 'nenhum', '| peso total:', (peso / 1024).toFixed(0), 'KB');
  for (const r of refs) if (r.endsWith('.mp4') && fs.existsSync(r) && fs.statSync(r).size > 1.5 * 1024 * 1024) console.log('VÍDEO PESADO (>1,5 MB):', r);
  const ids = {}; for (const m of sem.matchAll(/id="([^"]+)"/g)) ids[m[1]] = (ids[m[1]] || 0) + 1;
  const dup = Object.entries(ids).filter(([, v]) => v > 1); console.log('ids duplicados:', dup.length ? dup : 'nenhum');
  const usa = pag === 'index.html' ? ['planos', 'trilho', 'esteira', 'lb', 'lb-img', 'fx-data'] : ['oferta', 'relogio'];
  console.log('ids que os scripts usam e sumiram:', usa.filter(i => !ids[i]).join(', ') || 'nenhum');
  const anc = [...new Set([...sem.matchAll(/href="#([^"]+)"/g)].map(m => m[1]))].filter(a => !ids[a]); console.log('âncoras sem destino:', anc.length ? anc : 'nenhuma');
  if (pag === 'index.html') console.log('botões por plano:', [...sem.matchAll(/data-plano="(\w+)"/g)].map(m => m[1]).join(', '));
  console.log('aviso 18+:', /Proibida para menores de 18 anos/.test(sem) ? 'ok' : 'FALTA');
  console.log('palavra proibida (renda/vender/lucro):', (sem.match(/renda extra|pra vender|para vender|lucr|ganhar dinheiro/gi) || []).join(', ') || 'nenhuma');
  console.log('travessão longo:', (sem.match(/—/g) || []).length || 'nenhum');
}
console.log('\n== config.js');
const bloco = (cfg.match(/window\.CHECKOUT = \{([\s\S]*?)\}/) || [])[1] || '';
for (const p of ['basico', 'completo', 'back']) { const v = (bloco.match(new RegExp(p + "\\s*:\\s*'([^']*)'")) || [])[1]; console.log(`checkout ${p}:`, v, /^https:\/\//.test(v) ? 'ok' : '(AINDA SEM LINK: botão leva aos planos' + (p === 'back' ? ', back redirect desligado)' : ')')); }
const px = (cfg.match(/PIXEL_META_ID = '([^']*)'/) || [])[1], ut = (cfg.match(/UTMIFY_PIXEL_ID = '([^']*)'/) || [])[1];
console.log('pixel Meta:', px, /^\d{6,}$/.test(px) ? 'ok' : '(PENDENTE)', '| pixel UTMify:', ut, /TROCAR/.test(ut) ? '(PENDENTE)' : 'ok');
const h = fs.readFileSync('index.html', 'utf8');
console.log('seletor pay.wiapy.com:', /a\[href\*="pay\.wiapy\.com"\]/.test(h) ? 'ok' : 'FALTA', '| InitiateCheckout:', /InitiateCheckout/.test(h) ? 'ok' : 'FALTA');
console.log('Cashflow:', /cashflow\.mentoriaprocesso\.com/.test(h) ? 'ok' : '(PENDENTE: TROCAR-CASHFLOW)');
