const $ = (id) => document.getElementById(id);
const video = $("video"), stage = $("cameraStage"), placeholder = $("placeholder");
let stream = null, facing = "user", lastPhoto = null, activeBg = "cream", toastTimer;
const bgNames = ["cream","lavender","blue","pink","dark"];

function toast(message){
  const el=$("toast"); el.textContent=message; el.classList.add("show");
  clearTimeout(toastTimer); toastTimer=setTimeout(()=>el.classList.remove("show"),2600);
}
function setBg(name){
  activeBg=name; stage.classList.remove(...bgNames.map(x=>"bg-"+x)); stage.classList.add("bg-"+name);
  document.querySelectorAll(".swatch").forEach(b=>b.classList.toggle("active",b.dataset.bg===name));
}
document.querySelectorAll(".swatch").forEach(b=>b.addEventListener("click",()=>setBg(b.dataset.bg)));
$("mode").addEventListener("change",()=>{
  const room=$("roomBox"); room.hidden=$("mode").value==="solo";
  if(!room.hidden){$("roomCode").textContent=Math.random().toString(36).slice(2,8).toUpperCase();toast("Mode room adalah simulasi tampilan.");}
});
$("copyRoom").addEventListener("click",async()=>{
  try{await navigator.clipboard.writeText($("roomCode").textContent);toast("Kode demo disalin.");}
  catch{toast("Kode: "+$("roomCode").textContent);}
});
$("mirror").addEventListener("change",()=>video.classList.toggle("mirror",$("mirror").checked));
async function startCamera(){
  if(!navigator.mediaDevices?.getUserMedia){toast("Browser tidak mendukung kamera. Gunakan HTTPS atau localhost.");return;}
  try{
    stopCamera();
    stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:facing,width:{ideal:1280},height:{ideal:720}},audio:false});
    video.srcObject=stream;video.style.display="block";video.classList.toggle("mirror",$("mirror").checked);
    placeholder.style.display="none";$("cameraStatus").textContent="Kamera aktif";$("startCamera").disabled=true;
    $("capture").disabled=false;$("stopCamera").disabled=false;$("switchCamera").disabled=false;
  }catch(err){toast(err.name==="NotAllowedError"?"Izin kamera ditolak. Izinkan kamera di browser.":"Kamera tidak dapat dibuka: "+err.message);}
}
function stopCamera(){
  if(stream){stream.getTracks().forEach(t=>t.stop());stream=null;}
  video.srcObject=null;video.style.display="none";placeholder.style.display="flex";
  $("cameraStatus").textContent="Kamera belum aktif";$("startCamera").disabled=false;
  $("capture").disabled=true;$("stopCamera").disabled=true;$("switchCamera").disabled=true;
}
$("startCamera").addEventListener("click",startCamera);
$("stopCamera").addEventListener("click",stopCamera);
$("switchCamera").addEventListener("click",()=>{facing=facing==="user"?"environment":"user";startCamera();});
function countdown(seconds){
  return new Promise(resolve=>{
    if(!seconds){resolve();return;}
    const el=$("countdown");el.hidden=false;let n=seconds;el.textContent=n;
    const tick=()=>{n--;if(n<=0){el.hidden=true;resolve();}else{el.textContent=n;setTimeout(tick,1000);}};
    setTimeout(tick,1000);
  });
}
$("capture").addEventListener("click",async()=>{
  if(!stream)return;
  $("capture").disabled=true;await countdown(Number($("timer").value));
  const w=video.videoWidth||1280,h=video.videoHeight||720;
  const c=document.createElement("canvas");c.width=w;c.height=h;const ctx=c.getContext("2d");
  if($("mirror").checked){ctx.translate(w,0);ctx.scale(-1,1);}
  ctx.drawImage(video,0,0,w,h);
  lastPhoto=c;renderResult();$("resultSection").hidden=false;$("resultSection").scrollIntoView({behavior:"smooth"});
  $("capture").disabled=false;toast("Foto berhasil diambil!");
});
function renderResult(){
  if(!lastPhoto)return;
  const canvas=$("resultCanvas"),ctx=canvas.getContext("2d"),layout=$("layout").value;
  const caption=$("caption").value.trim(),filter=$("filter").value;
  const isStrip=layout==="strip";canvas.width=isStrip?900:900;canvas.height=isStrip?1500:1200;
  const colors={cream:"#e9d9c4",lavender:"#d9d1f4",blue:"#c5e0ed",pink:"#f0cbd0",dark:"#343d4a"};
  ctx.fillStyle=colors[activeBg];ctx.fillRect(0,0,canvas.width,canvas.height);
  ctx.fillStyle="rgba(255,255,255,.22)";ctx.beginPath();ctx.arc(790,110,180,0,Math.PI*2);ctx.fill();
  const pad=isStrip?80:65, top=isStrip?90:70, photoH=isStrip?600:900, gap=25;
  const count=isStrip?2:1;
  for(let i=0;i<count;i++){
    const y=top+i*(photoH+gap);
    ctx.save();ctx.beginPath();ctx.roundRect(pad,y,canvas.width-pad*2,photoH,8);ctx.clip();
    const scale=Math.max((canvas.width-pad*2)/lastPhoto.width,photoH/lastPhoto.height);
    const dw=lastPhoto.width*scale,dh=lastPhoto.height*scale;
    ctx.filter=filter==="mono"?"grayscale(1)":filter==="warm"?"sepia(.22) saturate(1.15)":filter==="soft"?"saturate(.8) brightness(1.06)":"none";
    ctx.drawImage(lastPhoto,(canvas.width-dw)/2,y+(photoH-dh)/2,dw,dh);ctx.restore();
  }
  ctx.fillStyle=activeBg==="dark"?"#fff":"#34312e";
  ctx.textAlign="center";ctx.font="700 28px Manrope, sans-serif";
  ctx.fillText(caption||"A MOMENT TO REMEMBER",450,canvas.height-48);
  ctx.font="12px sans-serif";ctx.globalAlpha=.65;ctx.fillText("FRAME STUDIO",450,canvas.height-22);ctx.globalAlpha=1;
}
["layout","caption","filter"].forEach(id=>$(id).addEventListener(id==="caption"?"input":"change",()=>{if(lastPhoto)renderResult();}));
$("download").addEventListener("click",()=>{
  if(!lastPhoto)return;const a=document.createElement("a");a.download="frame-photobooth.png";a.href=$("resultCanvas").toDataURL("image/png");a.click();toast("Foto diunduh ke perangkat.");
});
$("retake").addEventListener("click",()=>{$("resultSection").hidden=true;$("studio").scrollIntoView({behavior:"smooth"});});
$("helpBtn").addEventListener("click",()=>$("helpDialog").showModal());
$("howBtn").addEventListener("click",()=>$("how").scrollIntoView({behavior:"smooth"}));
$("closeHelp").addEventListener("click",()=>$("helpDialog").close());
$("okHelp").addEventListener("click",()=>$("helpDialog").close());
$("year").textContent=new Date().getFullYear();
window.addEventListener("beforeunload",stopCamera);
