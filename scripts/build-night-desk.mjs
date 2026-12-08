import { cp, rm } from 'node:fs/promises'

const release = new URL('../release/night-desk/', import.meta.url)
const output = new URL('../dist/', import.meta.url)

await rm(output, { recursive: true, force: true })
await cp(release, output, { recursive: true })
