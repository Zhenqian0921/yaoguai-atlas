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
const hover=get('hover'), dialog=document.querySelector('dialog')
let active
function hide(){
 hover.hidden=true
 active=null
}
function gallery(name,full){
 const slides=previews[name]
 const title=name==='王怡新'?'王怡新、王宇 · 合作壁画':name
 return '<h2 '+(full?'id="who"':'')+'>'+title+'</h2><div class="plates">'+slides.map(([src,label,url])=>{
 const picture='<img alt="'+label+'" src="'+src+'"><span>'+label+(full?' ↗':'')+'</span>'
 return full?'<a href="'+url+'" target="_blank" rel="noopener noreferrer">'+picture+'</a>':'<div>'+picture+'</div>'
 }).join('')+'</div>'
}
function attach(card,name){
 const open=()=>{
 hide()
 get('gallery').innerHTML=gallery(name,true)
 dialog.showModal()
 dialog.scrollTop=0
 }
 const trigger=document.createElement('button')
 trigger.className='preview'
 trigger.textContent='图版 03'
 trigger.setAttribute('aria-label','查看图版 '+name)
 trigger.setAttribute('aria-haspopup','dialog')
 card.lastElementChild.append(trigger)
 trigger.onclick=open
 card.onclick=e=>{if(!e.target.closest('button,a')&&!window.getSelection().toString())open()}
 card.onpointerenter=e=>{
 if(e.pointerType==='touch'||dialog.open||innerWidth<721)return
 const r=card.getBoundingClientRect()
 const top=e.clientY>innerHeight/2
 const edge=top?Math.max(r.top,e.clientY-65):Math.min(r.bottom,e.clientY+65)
 const room=top?edge:innerHeight-edge
 active=card
 hover.style.setProperty('--height',Math.max(82,Math.min(305,room-108))+'px')
 hover.style.top=top?'auto':Math.min(innerHeight-182,edge+3)+'px'
 hover.style.bottom=top?Math.min(innerHeight-182,innerHeight-edge+3)+'px':'auto'
 hover.innerHTML=gallery(name,false)
 hover.hidden=false
 }
 card.onpointerleave=()=>{if(active===card)hide()}
}
dialog.onclick=e=>{if(e.target===dialog)dialog.close()}
document.addEventListener('keydown',e=>{if(e.key==='Escape')hide()})
window.addEventListener('resize',hide)
window.addEventListener('scroll',hide,{passive:true})
function render(){
 hide()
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
 attach(card,name)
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
