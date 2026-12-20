// Generates ONE image and returns { buffer, ext, mime }.
// Provider is chosen from .env: IMAGE_PROVIDER=openai | pollinations
const provider = () =>
  (process.env.IMAGE_PROVIDER || (process.env.OPENAI_API_KEY ? 'openai' : 'pollinations')).toLowerCase();

async function generateImage(prompt, { kind = 'portrait', seed } = {}) {
  const card = kind === 'card';
  if (provider() === 'openai') {
    const key = process.env.OPENAI_API_KEY;
    if (!key) throw new Error('OPENAI_API_KEY is missing in .env');
    const r = await fetch('https://api.openai.com/v1/images/generations', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + key },
      body: JSON.stringify({
        model: process.env.OPENAI_IMAGE_MODEL || 'gpt-image-1',
        prompt,
        size: card ? '1024x1024' : '1024x1536',
        quality: card ? 'low' : 'medium',
        n: 1
      })
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok) throw new Error('OpenAI image error ' + r.status + ': ' + JSON.stringify(j).slice(0, 300));
    const b64 = j.data && j.data[0] && j.data[0].b64_json;
    if (!b64) throw new Error('OpenAI returned no image');
    return { buffer: Buffer.from(b64, 'base64'), ext: 'png', mime: 'image/png' };
  }

  // Pollinations
  const w = card ? 512 : 768, h = card ? 512 : 1024;
  const key = process.env.POLLINATIONS_KEY;
  const sd = seed || Math.floor(Math.random() * 1e6);
  const url = key
    ? `https://gen.pollinations.ai/image/${encodeURIComponent(prompt)}?width=${w}&height=${h}&model=flux&nologo=true&seed=${sd}&key=${encodeURIComponent(key)}`
    : `https://image.pollinations.ai/prompt/${encodeURIComponent(prompt)}?width=${w}&height=${h}&model=flux&nologo=true&seed=${sd}`;
  const r = await fetch(url);
  const type = r.headers.get('content-type') || '';
  if (!r.ok || !type.startsWith('image/')) {
    const body = await r.text().catch(() => '');
    throw new Error('Pollinations error ' + r.status + ': ' + body.slice(0, 300));
  }
  return { buffer: Buffer.from(await r.arrayBuffer()), ext: type.includes('png') ? 'png' : 'jpg', mime: type.split(';')[0] };
}

module.exports = { generateImage, provider };
