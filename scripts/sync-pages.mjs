import { copyFile, cp, rm } from 'node:fs/promises'

await rm('assets', { recursive: true, force: true })
await cp('dist/assets', 'assets', { recursive: true })
await copyFile('dist/index.html', 'index.html')
await copyFile('dist/orion-mark.svg', 'orion-mark.svg')

console.log('Published the compiled site to the repository root.')
