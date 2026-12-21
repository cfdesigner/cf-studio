import subprocess, sys, glob, time
from playwright.sync_api import sync_playwright
FPS,DUR=24,10
srv=subprocess.Popen([sys.executable,'-m','http.server','8765','--bind','127.0.0.1'],cwd='.',stdout=subprocess.DEVNULL,stderr=subprocess.DEVNULL)
time.sleep(1)
ff=subprocess.Popen(['ffmpeg','-v','error','-y','-f','image2pipe','-framerate',str(FPS),'-c:v','mjpeg','-i','-','-c:v','libx264','-preset','veryfast','-crf','20','-pix_fmt','yuv420p','-movflags','+faststart','./../../../out/threejs-referencia.mp4'],stdin=subprocess.PIPE)
try:
  with sync_playwright() as p:
    b=p.chromium.launch(executable_path=glob.glob('/opt/pw-browsers/chromium-*/chrome-linux64/chrome')[0],args=['--use-angle=swiftshader','--enable-unsafe-swiftshader','--ignore-gpu-blocklist','--no-sandbox'])
    pg=b.new_page(viewport={'width':720,'height':1280})
    pg.on('console',lambda m: print('console:',m.text) if m.type=='error' else None)
    pg.goto('http://127.0.0.1:8765/index.html'); pg.wait_for_function('window.ready===true',timeout=60000)
    N=FPS*DUR; t0=time.time()
    for i in range(N):
        pg.evaluate(f'window.renderAt({i/FPS})')
        ff.stdin.write(pg.screenshot(type='jpeg',quality=92))
        if i%24==0: print(i,round(time.time()-t0),flush=True)
    b.close()
finally:
  ff.stdin.close(); ff.wait(); srv.terminate()
