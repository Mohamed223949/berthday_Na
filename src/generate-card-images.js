// Run once:  npm run images
// Creates a realistic photo for every card in /images and writes images/manifest.json.
// Already generated images are skipped, so you can run it again if some failed.
const fs = require('fs');
const path = require('path');
const QUESTIONS = require('./questions.js');
const { generateImage, provider } = require('./imagegen.js');

const dir = path.join(__dirname, 'images');
const manifestPath = path.join(dir, 'manifest.json');
fs.mkdirSync(dir, { recursive: true });
const manifest = fs.existsSync(manifestPath) ? JSON.parse(fs.readFileSync(manifestPath, 'utf8')) : {};

const phrase = o => (o.p !== undefined ? o.p : o.l.toLowerCase());
const jobs = [];
QUESTIONS.forEach(q => q.opts.forEach((o, i) => {
  const id = `${q.key}-${i}`;
  if (manifest[id] && fs.existsSync(path.join(dir, manifest[id]))) return;
  const subject = o.ip || q.card.replace(/\{l\}/g, o.l).replace(/\{p\}/g, phrase(o));
  jobs.push({ id, prompt: `Realistic candid photograph, ${subject}, natural light, no text, no watermark, high detail` });
}));

const keyless = provider() === 'pollinations' && !process.env.POLLINATIONS_KEY;
const concurrency = keyless ? 1 : provider() === 'openai' ? 3 : 2;
const pause = keyless ? 16000 : 0; // keyless Pollinations is limited to about 1 image per 15 s
const sleep = ms => new Promise(r => setTimeout(r, ms));
let done = 0, failed = [];

async function worker() {
  while (jobs.length) {
    const job = jobs.shift();
    let ok = false;
    for (let attempt = 1; attempt <= 3 && !ok; attempt++) {
      try {
        const { buffer, ext } = await generateImage(job.prompt, { kind: 'card' });
        const file = `${job.id}.${ext}`;
        fs.writeFileSync(path.join(dir, file), buffer);
        manifest[job.id] = file;
        fs.writeFileSync(manifestPath, JSON.stringify(manifest, null, 2));
        ok = true; done++;
        console.log(`[${done}] ${job.id} ok`);
      } catch (e) {
        console.log(`${job.id} attempt ${attempt} failed: ${e.message}`);
        await sleep(3000 * attempt);
      }
    }
    if (!ok) failed.push(job.id);
    if (pause) await sleep(pause);
  }
}

(async () => {
  console.log(`Provider: ${provider()} | images to create: ${jobs.length}`);
  await Promise.all(Array.from({ length: concurrency }, worker));
  console.log(`Finished. Created: ${done}. Failed: ${failed.length}${failed.length ? ' (' + failed.join(', ') + ') - run the command again to retry' : ''}`);
})();
