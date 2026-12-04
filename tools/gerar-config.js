// Gera js/config.js a partir das variáveis de ambiente da Vercel, para o mesmo código
// servir a mais de um banco (ex.: loja original e loja Shark).
//   SUPABASE_URL   endereço do projeto Supabase (https://xxxx.supabase.co)
//   SUPABASE_KEY   chave publicável (sb_publishable_...). Nunca use a chave secreta aqui.
//   ESTOQUE_URL    (opcional) endereço do Gerenciador de Estoque, usado pelo site de pagamentos
// Sem SUPABASE_URL e SUPABASE_KEY, o js/config.js do repositório fica como está.
const fs = require('fs');
const path = require('path');
const url = (process.env.SUPABASE_URL || '').trim().replace(/\/+$/, '');
const key = (process.env.SUPABASE_KEY || '').trim();
const estoque = (process.env.ESTOQUE_URL || '').trim().replace(/\/+$/, '');
if (!url && !key) { console.log('gerar-config: sem variáveis; mantendo js/config.js do repositório.'); process.exit(0); }
const erro = (m) => { console.error('gerar-config: ' + m); process.exit(1); };
if (!/^https:\/\/[a-z0-9-]+\.supabase\.co$/.test(url)) erro('SUPABASE_URL inválida.');
if (!/^sb_publishable_[A-Za-z0-9_-]+$/.test(key)) erro('SUPABASE_KEY precisa ser a chave publicável (sb_publishable_...).');
if (estoque && !/^https:\/\/[^\s'"<>]+$/.test(estoque)) erro('ESTOQUE_URL inválida.');
const cfg = { SUPABASE_URL: url, SUPABASE_KEY: key };
if (estoque) cfg.ESTOQUE_URL = estoque;
const texto = `// Gerado na publicação por tools/gerar-config.js (variáveis de ambiente da Vercel).
// A chave "publishable" é feita para ficar no site: ela só permite o que as regras
// de segurança do banco (RLS) liberam para cada pessoa logada.
window.CONFIG = ${JSON.stringify(cfg, null, 2)};
`;
fs.writeFileSync(path.join(__dirname, '..', 'js', 'config.js'), texto);
console.log('gerar-config: js/config.js gerado para ' + url);
