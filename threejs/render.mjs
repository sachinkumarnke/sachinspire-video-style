// Render Three.js animation frame-by-frame -> MP4 via FFmpeg
// Usage: node render.mjs [seconds] [fps] [output.mp4]
import puppeteer from 'puppeteer-core';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const seconds = parseFloat(process.argv[2] || '5');
const fps = parseInt(process.argv[3] || '30');
const out = process.argv[4] || 'output/animation.mp4';
const dir = path.dirname(fileURLToPath(import.meta.url));
const chrome = process.env.CHROME_PATH ||
  `${process.env.HOME}/chrome-headless-shell/linux-158.0.8127.88/chrome-headless-shell-linux64/chrome-headless-shell`;

const browser = await puppeteer.launch({
  executablePath: chrome,
  args: ['--no-sandbox', '--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--allow-file-access-from-files'],
});
const page = await browser.newPage();
await page.setViewport({ width: 1280, height: 720 });
await page.goto('file://' + path.join(dir, 'src', process.env.SCENE || 'scene.html'));
await page.waitForFunction('window.__ready === true');

const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(fps),
  '-i', '-', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18',
  '-movflags', '+faststart', path.join(dir, out)], { stdio: ['pipe', 'inherit', 'inherit'] });

const total = Math.round(seconds * fps);
for (let i = 0; i < total; i++) {
  await page.evaluate((t) => window.renderFrame(t), i / fps);
  const shot = await page.screenshot({ type: 'png' });
  if (!ff.stdin.write(shot)) await new Promise(r => ff.stdin.once('drain', r));
  if (i % 30 === 0) console.log(`frame ${i}/${total}`);
}
ff.stdin.end();
await new Promise((res, rej) => ff.on('close', c => c === 0 ? res() : rej(new Error('ffmpeg ' + c))));
await browser.close();
console.log('Done:', out);
