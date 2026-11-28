// Filmuko įrašymas į MP4 (parsisiuntimui puslapyje). Filmuoja kadras po kadro virtualiu laiku,
// todėl vaizdas ir garsas sutampa tiksliai, kad ir kaip lėtai suktųsi naršyklė.
//   1) repo šaknyje:  python3 -m http.server 8765
//   2) node tools/filmuko-irasymas/render.js 3 /tmp/sharan-3-diena.mp4     (2 arba 3 diena; reikia playwright ir ffmpeg)
//   3) failą įdėti į filmukai/ ir pataisyti trukmę bei dydį prie mygtuko index.html
// 3 dienos garsas tylokas, todėl po įrašymo pakeltas: -af "volume=6dB,alimiter=limit=0.9:level=disabled".
// Aplinkos kintamieji: CLIPSCALE (2 = 720×900, 3 = 1080×1350), CRF (25), GO (pradėti nuo scenos, tik bandymams).
const { chromium } = require('playwright'); const fs=require('fs'), path=require('path'), { spawn, execFileSync } = require('child_process');
const DAY=process.argv[2], OUT=process.argv[3], LIMIT=+(process.argv[4]||0), FPS=30, HOLD=4;
const CFG={ "3":{box:"#kino3Box",start:`document.querySelector('#k3Cover [data-go][data-snd="1"]').click()`,ended:`window.kinas3.state().ended`,max:330,
           css:`#kino3Box .k3-bar,#kino3Box .kino-hud span:last-child{display:none!important}`},
            "2":{box:"#kinoBox",start:`document.getElementById("kinoStart").click()`,ended:`!document.getElementById("kinoCover").hidden`,max:480,css:``} }[DAY];
(async()=>{
  const harness=fs.readFileSync(path.join(__dirname,"harness.js"),"utf8").replace("__FPS__",FPS).replace("__MAXSEC__",CFG.max);
  const b=await chromium.launch({args:["--autoplay-policy=no-user-gesture-required"]});
  const ctx=await b.newContext({viewport:{width:360,height:450},deviceScaleFactor:3,acceptDownloads:true});
  await ctx.addInitScript(harness);
  const p=await ctx.newPage(); const errs=[]; p.on("pageerror",e=>errs.push("PAGEERR "+e.message));
  await p.goto("http://localhost:8765/index.html?diena="+DAY,{waitUntil:"load"});
  await p.addStyleTag({content:`html,body{margin:0!important;overflow:hidden!important;background:#0E1430!important}
${CFG.box}{position:fixed!important;left:0!important;top:0!important;width:360px!important;max-width:none!important;height:450px!important;margin:0!important;border-radius:0!important;box-shadow:none!important;z-index:2147483000!important}
${CFG.box} .kino-cover .kc-play{display:none!important}
#gate{display:none!important}
${CFG.css}`});
  await p.evaluate(()=>document.fonts.ready.then(()=>new Promise(r=>requestIdleCallback(r,{timeout:500}))));
  await new Promise(r=>setTimeout(r,600));
  console.log("fonts:",await p.evaluate(()=>[...document.fonts].map(f=>f.family+":"+f.status).slice(0,8).join(", ")),"| u:",await p.evaluate(s=>document.querySelector(s).style.getPropertyValue("--u"),CFG.box));
  const cdp=await ctx.newCDPSession(p);
  const tmpV=OUT+".video.mp4";
  const ff=spawn("ffmpeg",["-y","-loglevel","error","-f","image2pipe","-framerate",String(FPS),"-c:v","mjpeg","-i","-",
    "-vf","scale=in_range=full:out_range=tv:out_color_matrix=bt709,format=yuv420p","-c:v","libx264","-preset","veryfast","-crf","14",
    "-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-r",String(FPS),"-movflags","+faststart",tmpV],{stdio:["pipe","inherit","inherit"]});
  const ffDone=new Promise(r=>ff.on("close",r));
  const shot=async()=>{ const r=await cdp.send("Page.captureScreenshot",{format:"jpeg",quality:94,clip:{x:0,y:0,width:360,height:450,scale:+(process.env.CLIPSCALE||2)},captureBeyondViewport:false,optimizeForSpeed:true});
    const buf=Buffer.from(r.data,"base64"); if(!ff.stdin.write(buf)) await new Promise(r=>ff.stdin.once("drain",r)) };
  await p.evaluate(CFG.start);
  if(process.env.GO) await p.evaluate(i=>window.kinas3.go(i),+process.env.GO);
  const t0=Date.now(); let n=0, endedAt=-1, maxAn=0, audio=false, askAt=-1;
  for(;;){ const st=await p.evaluate(()=>window.__cap.step()); await shot(); n++; maxAn=Math.max(maxAn,st.anims); audio=st.audio;
    if(endedAt<0&&n%5===0&&await p.evaluate(CFG.ended)) endedAt=n;
    if(DAY==="2"&&n%3===0){ // klausimas „Kur sukam?“: po ~3,5 s „paspaudžiam“ pirmą atsakymą, kad vaizdo įraše nekabotų
      const vis=await p.evaluate(()=>{ const a=document.getElementById("kinoAsk"); return !!a&&!a.hidden });
      if(vis&&askAt<0) askAt=n; if(!vis) askAt=-1;
      if(askAt>=0&&n-askAt>=96&&n-askAt<99) await p.evaluate(()=>{ const b=document.querySelector("#kinoAsk button"); if(b){ b.style.transform="scale(.95)"; b.style.filter="brightness(.82)" } });
      if(askAt>=0&&n-askAt>=108){ await p.evaluate(()=>{ const b=document.querySelector("#kinoAsk button"); if(b) b.click() }); askAt=-1 } }
    if(endedAt>=0&&n>=endedAt+HOLD*FPS) break;
    if(LIMIT&&n>=LIMIT*FPS) break;
    if(n%300===0) console.log(`frame ${n} film ${(n/FPS).toFixed(0)}s real ${((Date.now()-t0)/1000).toFixed(0)}s (${((Date.now()-t0)/n).toFixed(0)} ms/frame) anims ${st.anims}`);
    if(n>FPS*CFG.max&&CFG.max>60) throw new Error("per ilgai") }
  ff.stdin.end(); await ffDone;
  console.log(`frames ${n}, ${(n/FPS).toFixed(1)}s, real ${((Date.now()-t0)/1000).toFixed(0)}s, maxAnims ${maxAn}, endedAt ${endedAt}, harness errs:`,await p.evaluate(()=>window.__cap.errs.slice(0,5)),"page errs:",errs.slice(0,5));
  const CRF=process.env.CRF||"25", enc=["-c:v","libx264","-preset","slow","-crf",CRF,"-tune","animation","-pix_fmt","yuv420p","-profile:v","high","-colorspace","bt709","-color_primaries","bt709","-color_trc","bt709","-movflags","+faststart"];
  if(audio){ const wav=OUT+".wav"; const [dl,pk]=await Promise.all([p.waitForEvent("download",{timeout:300000}),p.evaluate(()=>window.__cap.finish("audio.wav"))]); await dl.saveAs(wav); console.log("audio peak",pk.toFixed(3),"wav",fs.statSync(wav).size);
    execFileSync("ffmpeg",["-y","-loglevel","error","-i",tmpV,"-i",wav,...enc,"-c:a","aac","-b:a","128k","-shortest",OUT]); }
  else execFileSync("ffmpeg",["-y","-loglevel","error","-i",tmpV,"-f","lavfi","-i","anullsrc=r=48000:cl=stereo",...enc,"-c:a","aac","-b:a","32k","-shortest",OUT]);
  console.log("OUT",OUT,(fs.statSync(OUT).size/1e6).toFixed(1)+" MB");
  await b.close();
})().catch(e=>{ console.error("FAIL",e); process.exit(1) });
