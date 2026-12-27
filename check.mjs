import {readFileSync,existsSync} from 'node:fs'
import {runInNewContext} from 'node:vm'
import assert from 'node:assert/strict'
const {items,previews}=runInNewContext(['atlas.js','previews.js'].map(p=>readFileSync(p,'utf8')).join('\n')+'\n;({items:[...atlas,...teams],previews})')
assert.deepEqual(Object.keys(previews).sort(),Array.from(items,r=>r[0]).sort())
for(const [name] of items){
 const slides=previews[name]
 assert.equal(slides.length,3,name)
 assert.equal(new Set(slides.map(s=>s[3])).size,3,name)
 for(const [thumb,title,page,full,backup] of slides){
  assert(title&&existsSync(thumb)&&existsSync(backup),name)
  for(const url of [page,full])assert.equal(new URL(url).protocol,'https:',name)
 }
}
console.log(items.length+' entries, '+items.length*3+' plates')
