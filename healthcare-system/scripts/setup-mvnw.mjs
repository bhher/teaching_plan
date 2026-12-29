import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import https from 'node:https';
import { execSync } from 'node:child_process';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const services = [
  'auth-service','patient-service','doctor-service','appointment-service',
  'medical-record-service','notification-service','api-gateway'
];

function download(url, dest) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(dest);
    https.get(url, (res) => {
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        file.close();
        fs.unlinkSync(dest);
        return download(res.headers.location, dest).then(resolve, reject);
      }
      res.pipe(file);
      file.on('finish', () => file.close(resolve));
    }).on('error', reject);
  });
}

async function main() {
  // Prefer copying from an existing teaching project if available
  const candidates = [
    path.join(root, '..', 'springboot', 'library'),
    path.join(root, '..', 'springboot', 'board'),
  ];
  let source = null;
  for (const c of candidates) {
    if (fs.existsSync(path.join(c, 'mvnw.cmd'))) { source = c; break; }
  }

  for (const svc of services) {
    const dest = path.join(root, svc);
    if (source) {
      for (const f of ['mvnw', 'mvnw.cmd']) {
        const src = path.join(source, f);
        if (fs.existsSync(src)) fs.copyFileSync(src, path.join(dest, f));
      }
      const wrapSrc = path.join(source, '.mvn');
      const wrapDest = path.join(dest, '.mvn');
      if (fs.existsSync(wrapSrc)) {
        fs.cpSync(wrapSrc, wrapDest, { recursive: true });
      }
      console.log('copied mvnw ->', svc);
    } else {
      console.log('no mvnw source for', svc, '- install Maven or copy wrapper manually');
    }
  }
}

main().catch((e) => { console.error(e); process.exit(1); });
