// Each build replaces dist. Run both audits on it before changing origins.
import { execFileSync } from 'node:child_process';

for (const origin of [null, 'https://bongoponji.com']) {
  const env = { ...process.env };
  if (origin) env.SITE_URL = origin;
  else delete env.SITE_URL;
  const options = { env, stdio: 'inherit' };
  execFileSync('npm', ['run', 'build'], options);
  for (const audit of ['check-static', 'test-worker']) {
    execFileSync(process.execPath, [`scripts/${audit}.mjs`, ...(origin ? [] : ['--preview'])], options);
  }
}
