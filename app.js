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
let active, leaveTimer, sequence=[], slide=0, epoch=0, origin, start
const sourceTitle=name=>name==='王怡新'?'王怡新、王宇 · 合作壁画':name
function hide(){
 clearTimeout(leaveTimer)
 hover.hidden=true
 active=null
}
function closeSoon(){leaveTimer=setTimeout(hide,180)}
hover.onpointerenter=()=>clearTimeout(leaveTimer)
hover.onpointerleave=closeSoon
function plates(name){
 return previews[name].map(([src,label],i)=>
 '<button class="plate" data-index="'+i+'" aria-label="放大 '+label+'"><img src="'+src+'" alt="'+label+'"><span>'+label+'</span></button>').join('')
}
function view(name,i,from){
 origin=from
 hide()
 sequence=Array.from(document.querySelectorAll('article'),a=>a.querySelector('h3').textContent)
 slide=sequence.indexOf(name)*3+i
 if(!dialog.open)dialog.showModal()
 show(0)
}
function show(step){
 const total=sequence.length*3
 slide=(slide+step+total)%total
 const name=sequence[Math.floor(slide/3)]
 const [thumb,label,href,full,backup]=previews[name][slide%3]
 get('who').textContent=sourceTitle(name)
 get('caption').textContent=label
 get('counter').textContent=(slide%3+1)+' / 3　·　当前 '+(slide+1)+' / '+total
 get('ref').href=href
 get('source').href=full
 const stage=get('stage')
 stage.classList.remove('zoom')
 const key=++epoch
 const image=get('art')
 image.src=thumb
 image.alt=label
 const load=(url,kind,priority)=>{
  const pic=new Image()
  pic.referrerPolicy='no-referrer'
  pic.onload=()=>{
   if(key!==epoch||image.rank>=priority)return
   image.rank=priority
   image.src=url
   get('status').textContent=kind+' · '+pic.naturalWidth+' × '+pic.naturalHeight
  }
  pic.src=url
 }
 image.rank=0
 get('status').textContent='加载中…'
 load(backup,'站内预览',1)
 load(full,'来源原图',2)
 get('zoom').textContent='放大'
 if(get('strip').dataset.name!==name){
  get('strip').innerHTML=plates(name)
  get('strip').dataset.name=name
 }
 for(const child of get('strip').children)child.removeAttribute('aria-current')
 get('strip').children[slide%3].setAttribute('aria-current','true')
}
get('strip').onclick=e=>{
 const b=e.target.closest('button')
 if(b)show(Number(b.dataset.index)-slide%3)
}
get('prev').onclick=()=>show(-1)
get('next').onclick=()=>show(1)
function zoom(){
 const stage=get('stage')
 const on=stage.classList.toggle('zoom')
 get('zoom').textContent=on?'适应':'放大'
 stage.scrollLeft=(stage.scrollWidth-stage.clientWidth)/2
 stage.scrollTop=(stage.scrollHeight-stage.clientHeight)/2
}
get('zoom').onclick=zoom
get('art').onclick=zoom
get('stage').ontouchstart=e=>{start=e.touches.length===1?e.touches[0]:null}
get('stage').ontouchend=e=>{
 if(!start||e.touches.length||get('stage').classList.contains('zoom'))return
 const t=e.changedTouches[0],dx=t.clientX-start.clientX
 if(Math.abs(dx)>50&&Math.abs(dx)>Math.abs(t.clientY-start.clientY)*1.5)show(dx<0?1:-1)
 start=null
}
dialog.onclose=()=>{epoch++;origin?.focus({preventScroll:true})}
document.addEventListener('keydown',e=>{
 if(e.key==='Escape')hide()
 if(dialog.open&&['ArrowLeft','ArrowRight'].includes(e.key)){
  e.preventDefault()
  show(e.key==='ArrowLeft'?-1:1)
 }
})
function attach(card,name){
 const trigger=document.createElement('button')
 trigger.className='preview'
 trigger.textContent='看大图'
 trigger.setAttribute('aria-label','查看图版 '+name)
 trigger.setAttribute('aria-haspopup','dialog')
 card.lastElementChild.append(trigger)
 const row=document.createElement('div')
 row.className='row'
 row.innerHTML=plates(name)
 for(const img of row.querySelectorAll('img'))img.loading='lazy'
 card.querySelector('strong').after(row)
 card.onclick=e=>{
  if(e.target.closest('a,.meta')||window.getSelection().toString())return
  const b=e.target.closest('button')
  view(name,Number(b?.dataset.index||0),b||trigger)
 }
 card.onpointerenter=e=>{
  if(e.pointerType==='touch'||dialog.open||innerWidth<721)return
  hide()
  const r=card.getBoundingClientRect()
  const top=r.top>innerHeight-r.bottom
  const room=top?r.top:innerHeight-r.bottom
  if(room<155)return
  active=card;active.atY=scrollY
  hover.style.setProperty('--height',Math.min(390,room-104)+'px')
  hover.style.top=top?'auto':r.bottom-1+'px'
  hover.style.bottom=top?innerHeight-r.top-1+'px':'auto'
  hover.innerHTML='<h2>'+sourceTitle(name)+'</h2><div class="plates">'+plates(name)+'</div>'
  hover.onclick=e=>{
   const b=e.target.closest('button')
   if(b)view(name,Number(b.dataset.index),trigger)
  }
  hover.hidden=false
 }
 card.onpointerleave=()=>{if(active===card)closeSoon()}
}
window.addEventListener('resize',hide)
window.addEventListener('scroll',()=>{if(active&&scrollY!==active.atY)hide()},{passive:true})
function render(){
 hide()
 choices('types',['全部','艺术家','工作室','新增','星标'],type,v=>type=v)
 choices('tags',['全题材','角色','场景','造像','器物','志怪','笔墨'],tag,v=>tag=v)
 const list=get('list')
 list.replaceChildren()
 items.forEach(([name,work,role,tags,note,url,more,label],i)=>{
 const kind=i<atlas.length?'艺术家':'工作室'
 if(type==='新增'?firstVolume.has(name):type==='星标'?!saved.has(name):type!=='全部'&&type!==kind)return
 if(tag!=='全题材'&&!tags.includes(tag))return
 if(![name,work,role,tags,note,...previews[name].map(s=>s[1])].join(' ').toLowerCase().includes(search.value.trim().toLowerCase()))return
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
