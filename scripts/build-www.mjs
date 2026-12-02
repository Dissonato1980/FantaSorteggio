// Copia i file della web app nella cartella www usata da Capacitor.
import { cpSync, mkdirSync, rmSync } from 'node:fs';
rmSync('www', { recursive: true, force: true });
mkdirSync('www');
for (const f of ['index.html', 'native.js', 'manifest.webmanifest', 'privacy.html']) cpSync(f, `www/${f}`);
cpSync('icons', 'www/icons', { recursive: true });
console.log('www pronta');
