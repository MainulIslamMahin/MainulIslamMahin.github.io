// After the static prerender: emit 404.html for GitHub Pages from the prerendered /404 route.
import { copyFileSync, existsSync } from 'node:fs';
const out = 'dist/portfolio/browser';
const src = existsSync(`${out}/404/index.html`) ? `${out}/404/index.html` : `${out}/index.csr.html`;
copyFileSync(src, `${out}/404.html`);
console.log(`404.html created from ${src}`);
