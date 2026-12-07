import { execFileSync } from 'node:child_process'
import { cpSync } from 'node:fs'
import { fileURLToPath } from 'node:url'

const root = fileURLToPath(new URL('../', import.meta.url))
for (const [app, base] of [['landing', '/'], ['portal', '/portal/'], ['admin', '/admin/']]) {
  execFileSync('npm', ['run', 'build', `--workspace=@kindergarten/${app}`, '--', '--base', base], {
    cwd: root,
    stdio: 'inherit',
    env: { ...process.env, VITE_PATH_DEPLOYMENT: 'true' },
  })
}
for (const app of ['portal', 'admin']) {
  cpSync(`${root}apps/${app}/dist`, `${root}apps/landing/dist/${app}`, { recursive: true })
}
