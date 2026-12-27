const get=id=>document.getElementById(id), search=document.querySelector('input')
const items=atlas.concat(teams), saved=new Set()
try{JSON.parse(localStorage.yaoguai||'[]').forEach(n=>saved.add(n))}catch{}
let type='全部',tag='全题材'
const link=s=>s.startsWith('https://')?s:'https://store.steampowered.com/app/'+s+'/?l=schinese'
function choices(id,labels,value,change){
 const box=get(id)
 box.replaceChildren(...labels.map(label=>{
 const b=document.createElement('button')
 b.textContent=label
 b.setAttribute('aria-pressed',label===value)
 b.onclick=()=>{change(label);render();box.children[labels.indexOf(label)].focus({preventScroll:true})}
 return b
 }))
}
function render(){
 choices('types',['全部','艺术家','工作室','星标'],type,v=>type=v)
 choices('tags',['全题材','角色','场景','造像','器物','志怪','笔墨'],tag,v=>tag=v)
 const list=get('list')
 list.replaceChildren()
 items.forEach(([name,work,role,tags,note,url,more,label],i)=>{
 const kind=i<atlas.length?'艺术家':'工作室'
 if(type==='星标'?!saved.has(name):type!=='全部'&&type!==kind)return
 if(tag!=='全题材'&&!tags.includes(tag))return
 if(![name,work,role,tags,note].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()))return
 const card=document.createElement('article')
 const a=(href,title)=>'<a target="_blank" rel="noopener noreferrer" href="'+link(href)+'">'+title+' ↗</a>'
 card.innerHTML='<div class="meta"><small>'+String(i+1).padStart(2,'0')+'</small>'+kind+' / '+role+'<button></button></div><h3>'+name+'</h3><strong>'+work+'</strong><p>'+note+'</p><div>'+a(url,url.includes('artstation.com')?'ArtStation':url.startsWith('https')?'查看出处':'Steam')+(more?a(more,label):'')+'</div>'
 const star=card.querySelector('button')
 function mark(){star.textContent=saved.has(name)?'★':'☆';star.setAttribute('aria-pressed',saved.has(name));star.setAttribute('aria-label','星标 '+name)}
 mark()
 star.onclick=()=>{
 if(saved.has(name))saved.delete(name);else saved.add(name)
 try{localStorage.yaoguai=JSON.stringify([...saved])}catch{}
 if(type==='星标')render();else mark()
 }
 list.append(card)
 })
 get('count').textContent=list.childElementCount+' / '+items.length+' 条'
 if(!list.childElementCount){
 list.innerHTML='<p>暂无条目。 <button id="clear">查看全部</button></p>'
 get('clear').onclick=()=>{type='全部';tag='全题材';search.value='';render()}
 }
}
search.oninput=render
render()
