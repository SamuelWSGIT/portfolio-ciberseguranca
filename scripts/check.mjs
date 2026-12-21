import assert from 'node:assert/strict'
import { readFileSync, existsSync } from 'node:fs'

const root = new URL('../01-analise-incidente-cm/', import.meta.url)
const read = f => readFileSync(new URL(f,root), 'utf8')
const report = read('README.md')
const main = report.split('## Referências')[0].replace(/\[[^\]]*\]\([^)]*\)/g, 'referência')
const words = main.match(/[\p{L}\p{N}][\p{L}\p{N}’&.-]*/gu)?.length ?? 0
assert(words >= 300 && words <= 600, 'Relatório deve ter 300 a 600 palavras')
const layer = JSON.parse(read('attack-layer.json'))
assert.equal(layer.domain, 'enterprise-attack')
assert.equal(layer.versions.layer, '4.5')
assert.deepEqual(layer.techniques.map(t => t.techniqueID), ['T1650','T1078','T1657'])
for (const f of ['triagem-soc.md','attack-matriz.png']) assert(existsSync(new URL(f,root)))
for (const entry of ['components/Shell','components/CaseCard','pages/Home','pages/Case','pages/NotFound']){
  for (const f of ['index.tsx','style.css']) assert(existsSync(new URL('../src/'+entry+'/'+f,import.meta.url)))
}
console.log(`Conteúdo validado: ${words} palavras; camada ATT&CK, imagem e componentes presentes.`)
