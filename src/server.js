const http = require('http');
const fs = require('fs');
const path = require('path');
const { generateImage } = require('./imagegen.js');

const PORT = process.env.PORT || 3000;
const MIME = { '.html':'text/html; charset=utf-8', '.js':'text/javascript; charset=utf-8', '.json':'application/json',
  '.png':'image/png', '.jpg':'image/jpeg', '.jpeg':'image/jpeg' };

// tiny rate limit so a public site cannot drain your API credit
const hits = new Map();
function limited(ip) {
  const now = Date.now(), list = (hits.get(ip) || []).filter(t => now - t < 3600e3);
  list.push(now); hits.set(ip, list);
  return list.length > 40; // 40 requests per hour per visitor
}

function readJson(req) {
  return new Promise((ok, ko) => {
    let data = '';
    req.on('data', c => { data += c; if (data.length > 100000) { ko(new Error('too big')); req.destroy(); } });
    req.on('end', () => { try { ok(JSON.parse(data || '{}')); } catch (e) { ko(e); } });
  });
}
const send = (res, code, obj) => { res.writeHead(code, { 'Content-Type': 'application/json' }); res.end(JSON.stringify(obj)); };

async function claude(prompt) {
  const r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-api-key': process.env.ANTHROPIC_API_KEY, 'anthropic-version': '2023-06-01' },
    body: JSON.stringify({ model: process.env.ANTHROPIC_MODEL || 'claude-sonnet-5-5', max_tokens: 1200,
      messages: [{ role: 'user', content: prompt }] })
  });
  return { status: r.status, body: await r.json().catch(() => ({})) };
}

const server = http.createServer(async (req, res) => {
  const ip = req.socket.remoteAddress;
  try {
    if (req.method === 'POST' && req.url.startsWith('/api/')) {
      if (limited(ip)) return send(res, 429, { error: 'Too many requests, try again later.' });
      const body = await readJson(req);
      const prompt = typeof body.prompt === 'string' ? body.prompt.slice(0, 4000) : '';
      if (!prompt) return send(res, 400, { error: 'prompt required' });

      if (req.url === '/api/husband') {
        if (!process.env.ANTHROPIC_API_KEY) return send(res, 500, { error: 'ANTHROPIC_API_KEY missing in .env' });
        const out = await claude(prompt);
        return send(res, out.status, out.body);
      }
      if (req.url === '/api/husband-image') {
        const img = await generateImage(prompt, { kind: 'portrait', seed: body.seed });
        return send(res, 200, { b64: img.buffer.toString('base64'), mime: img.mime });
      }
      return send(res, 404, { error: 'not found' });
    }

    // static files: only the site itself, never .env or server code
    let p = decodeURIComponent(req.url.split('?')[0]);
    if (p === '/') p = '/index.html';
    const allowed = p === '/index.html' || p === '/questions.js' || /^\/images\/[\w.-]+$/.test(p);
    if (!allowed) { res.writeHead(404); return res.end('Not found'); }
    const file = path.join(__dirname, p);
    fs.readFile(file, (err, buf) => {
      if (err) { res.writeHead(404); return res.end('Not found'); }
      res.writeHead(200, { 'Content-Type': MIME[path.extname(file)] || 'application/octet-stream' });
      res.end(buf);
    });
  } catch (e) {
    console.error(e);
    send(res, 500, { error: String(e.message || e) });
  }
});

server.listen(PORT, () => console.log('Open http://localhost:' + PORT));
