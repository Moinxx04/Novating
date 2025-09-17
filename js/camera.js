
// js/camera.js - getUserMedia helpers
let stream = null;
export async function startMedia(videoEl, constraints={video:{width:1280}, audio:true}){
  try{
    stream = await navigator.mediaDevices.getUserMedia(constraints);
    videoEl.srcObject = stream;
    return stream;
  }catch(err){
    throw err;
  }
}
export function stopMedia(){
  if(!stream) return;
  stream.getTracks().forEach(t=>t.stop());
  stream = null;
}
export function takeSnapshot(videoEl){
  if(!videoEl || !videoEl.videoWidth) return null;
  const c = document.createElement("canvas");
  c.width = videoEl.videoWidth;
  c.height = videoEl.videoHeight;
  const ctx = c.getContext("2d");
  ctx.drawImage(videoEl,0,0,c.width,c.height);
  return c.toDataURL("image/png");
}
export function toggleAudio(enabled){
  if(!stream) return false;
  const at = stream.getAudioTracks()[0];
  if(!at) return false;
  at.enabled = enabled;
  return at.enabled;
}
export function toggleVideo(enabled){
  if(!stream) return false;
  const vt = stream.getVideoTracks()[0];
  if(!vt) return false;
  vt.enabled = enabled;
  return vt.enabled;
}
