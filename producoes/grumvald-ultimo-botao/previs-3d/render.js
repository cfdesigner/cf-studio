// Renderiza a previs em PNGs (24 fps, 10 s) com Playwright e monta o MP4 com ffmpeg.
// Uso: node producoes/grumvald-ultimo-botao/previs-3d/render.js [largura=720]
const {chromium}=require('playwright');const http=require('http'),fs=require('fs'),path=require('path'),cp=require('child_process');
const PAGE=process.argv[3]||'index.html',NAME=process.argv[4]||'previs-grumvald',W=+process.argv[2]||720,H=Math.round(W*16/9),FPS=24,DUR=10,N=FPS*DUR;
const dir=__dirname,out=path.join(dir,'../../../out/grumvald-previs'),fr=path.join(out,'frames-'+NAME);fs.mkdirSync(fr,{recursive:true});
const srv=http.createServer((q,res)=>{const f=path.join(dir,q.url.split('?')[0]==='/'?PAGE:q.url.split('?')[0]);fs.readFile(f,(e,d)=>{if(e){res.writeHead(404);return res.end()}res.writeHead(200,{'Content-Type':f.endsWith('.js')?'text/javascript':'text/html'});res.end(d)})}).listen(0,async()=>{
  const b=await chromium.launch({args:['--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist']});
  const p=await b.newPage({viewport:{width:W,height:H}});
  p.on('console',m=>console.log('page:',m.text()));p.on('pageerror',e=>console.log('erro:',e.message));
  await p.goto(`http://localhost:${srv.address().port}/?manual=1&w=${W}`);await p.waitForFunction('window.ready===true',null,{timeout:60000});
  for(let i=0;i<N;i++){await p.evaluate(t=>window.renderFrame(t),i/FPS);await p.locator('canvas').screenshot({path:path.join(fr,`f${String(i).padStart(4,'0')}.png`)});if(i%48===0)console.log('quadro',i)}
  await b.close();srv.close();
  cp.execSync(`ffmpeg -y -loglevel error -framerate ${FPS} -i ${fr}/f%04d.png -c:v libx264 -pix_fmt yuv420p -crf 16 ${out}/${NAME}.mp4`);console.log('ok');
});
