const btn=document.querySelector('button'),video=document.querySelector('video');
btn.onclick=async()=>{
btn.disabled=true
try{
let chunks=[],done=0
async function fetchPart(i){
btn.textContent='… '+Math.round(done*100/8)+'%'
let res=await fetch('karuna/film0'+i)
if(!res.ok)throw Error()
chunks[i]=await res.arrayBuffer()
if(chunks[i].byteLength!==(i===7?846508:3000000))throw Error()
done++
if(i+2<8)await fetchPart(i+2)
}
await Promise.all([fetchPart(0),fetchPart(1)])
video.src=URL.createObjectURL(new Blob(chunks,{type:'video/mp4'}))
video.controls=true
btn.hidden=true
video.play().catch(()=>{})
}catch(e){btn.textContent=btn.dataset.retry;btn.disabled=false}
}