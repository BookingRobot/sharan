// Įterpiama prieš puslapio skriptus: virtualus laikas (rAF, taimeriai, CSS animacijos) ir garsas į OfflineAudioContext.
(()=>{
  const FPS=__FPS__, DT=1000/FPS, SR=48000, MAXSEC=__MAXSEC__;
  try{ localStorage.setItem("sharan-gate","1"); localStorage.setItem("sharan-kinas-garsas","1") }catch(e){}
  const realST=window.setTimeout.bind(window);
  let vnow=0, tid=1, rid=1; const timers=new Map(), rafs=new Map();
  window.setTimeout=(fn,ms,...a)=>{ const id=tid++; timers.set(id,{due:vnow+(+ms||0),fn,a}); return id };
  window.clearTimeout=id=>{ timers.delete(id) };
  window.setInterval=(fn,ms,...a)=>{ const id=tid++; timers.set(id,{due:vnow+(+ms||0),fn,a,every:Math.max(1,+ms||0)}); return id };
  window.clearInterval=id=>{ timers.delete(id) };
  window.requestAnimationFrame=fn=>{ const id=rid++; rafs.set(id,fn); return id };
  window.cancelAnimationFrame=id=>{ rafs.delete(id) };
  performance.now=()=>vnow;
  let off=null, k=0, rendering=null;
  const OAC=window.OfflineAudioContext;
  window.AudioContext=window.webkitAudioContext=function(){ if(off) return off; off=new OAC(2,SR*MAXSEC,SR);
    off.__s=off.suspend.bind(off); off.__r=off.resume.bind(off);
    off.suspend=t=>t===undefined?Promise.resolve():off.__s(t); off.resume=()=>Promise.resolve();
    Object.defineProperty(off,"state",{get:()=>"running"}); return off };
  const seen=new WeakMap();
  function anims(dt){ let n=0; for(const a of document.getAnimations()){ n++; let st=seen.get(a);
      if(!st){ st={t:0}; seen.set(a,st); try{ a.pause() }catch(e){} }
      else { let paused=false; const tg=a.effect&&a.effect.target; if(tg&&typeof CSSAnimation!=="undefined"&&a instanceof CSSAnimation){ paused=!getComputedStyle(tg).animationPlayState.includes("running") } if(!paused) st.t+=dt }
      try{ a.currentTime=st.t }catch(e){} } return n }
  const flush=()=>new Promise(r=>realST(r,0));
  window.__cap={ fps:FPS, errs:[],
    async step(){
      if(off){ k++; const p=off.__s(k/FPS); if(!rendering) rendering=off.startRendering(); else off.__r(); await p }
      vnow+=DT;
      for(const [id,t] of [...timers]){ if(t.due<=vnow&&timers.has(id)){ if(t.every) t.due+=t.every; else timers.delete(id); try{ if(typeof t.fn==="function") t.fn(...t.a) }catch(e){ this.errs.push(String(e)) } } }
      const cbs=[...rafs.values()]; rafs.clear(); for(const f of cbs){ try{ f(vnow) }catch(e){ this.errs.push(String(e&&e.stack||e)) } }
      await flush(); const n=anims(DT); await flush(); return {t:vnow,anims:n,audio:!!off,k} },
    async finish(name){ if(!off||!rendering) return 0; off.__r(); const buf=await rendering, n=Math.min(buf.length,Math.round((k/FPS+.2)*SR));
      const L=buf.getChannelData(0), R=buf.getChannelData(1), out=new DataView(new ArrayBuffer(44+n*4)); let pk=0;
      const ws=(o,s)=>{ for(let i=0;i<s.length;i++) out.setUint8(o+i,s.charCodeAt(i)) };
      ws(0,"RIFF"); out.setUint32(4,36+n*4,true); ws(8,"WAVEfmt "); out.setUint32(16,16,true); out.setUint16(20,1,true); out.setUint16(22,2,true); out.setUint32(24,SR,true); out.setUint32(28,SR*4,true); out.setUint16(32,4,true); out.setUint16(34,16,true); ws(36,"data"); out.setUint32(40,n*4,true);
      for(let i=0;i<n;i++){ const l=Math.max(-1,Math.min(1,L[i])), r=Math.max(-1,Math.min(1,R[i])); pk=Math.max(pk,Math.abs(l),Math.abs(r)); out.setInt16(44+i*4,l*32767,true); out.setInt16(46+i*4,r*32767,true) }
      const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([out.buffer],{type:"audio/wav"})); a.download=name; document.body.appendChild(a); a.click(); return pk } };
})();
