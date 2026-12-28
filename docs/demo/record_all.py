#!/usr/bin/env python3
"""Filme les outils (Jenkins, SonarQube, Grafana, Prometheus, sortie terminal) avec la video integree de Firefox.
Usage : record_all.py pipeline <dossier> | record_all.py terminal <dossier>
Les sessions (connexions) sont lues dans le profil ~/devops-setup/demo-profile."""
import os, sys, time, json, subprocess, threading, http.server, socketserver, functools, shutil
from playwright.sync_api import sync_playwright

MODE, OUT = sys.argv[1], sys.argv[2]
DEMO = os.path.dirname(os.path.abspath(__file__)) if "__file__" in globals() else os.environ["DEMO_DIR"]
os.makedirs(OUT, exist_ok=True)
JOB = "http://localhost:8080/job/waqt-android-local"
SONAR = "http://localhost:9000"; GRAFANA = "http://192.168.49.2:30030"; PROM = "http://192.168.49.2:30090"
def log(m): print(time.strftime("%H:%M:%S"), m, flush=True)

with sync_playwright() as p:
    kw = dict(viewport={"width": 1280, "height": 800}, record_video_dir=OUT + "/raw", record_video_size={"width": 1280, "height": 800})
    if MODE in ("pipeline", "outils"):
        ctx = p.firefox.launch_persistent_context(os.path.expanduser("~/devops-setup/demo-profile"), headless=True, **kw)
    else:
        ctx = p.firefox.launch(headless=True).new_context(**kw)
    clips = []
    def clip(name):
        pg = ctx.new_page(); pg.set_viewport_size({"width": 1280, "height": 800}); return pg, name
    def done(pg, name):
        v = pg.video; pg.close(); dest = f"{OUT}/{name}.webm"; v.save_as(dest); log("clip " + name)

    if MODE in ("pipeline", "outils"):
      if MODE == "pipeline":
        pg, n = clip("a-jenkins-build")
        pg.goto(JOB + "/"); assert "/login" not in pg.url, "Jenkins non connecte"
        pg.wait_for_load_state("networkidle"); pg.wait_for_timeout(5000)
        before = json.loads(pg.request.get(JOB + "/lastBuild/api/json").text())["number"]
        pg.click('a[href$="/build?delay=0sec"]'); pg.wait_for_timeout(3000)
        pg.goto(JOB + "/workflow-stage"); pg.wait_for_timeout(6000); done(pg, n)

        pg, n = clip("b-jenkins-attente"); pg.goto(JOB + "/workflow-stage"); t0 = time.time()
        while True:
            j = json.loads(pg.request.get(JOB + "/lastBuild/api/json").text())
            if j["number"] > before and not j["building"]: break
            if time.time() - t0 > 1500: sys.exit("build trop long")
            pg.wait_for_timeout(10000); pg.reload()
        num, result = j["number"], j["result"]; log(f"build #{num} {result}")
        open("/tmp/build-done", "w").write(result); pg.reload(); pg.wait_for_timeout(4000); done(pg, n)

        pg, n = clip("c-jenkins-resultat")
        pg.goto(JOB + "/workflow-stage"); pg.wait_for_timeout(6000)
        pg.goto(f"{JOB}/{num}/console"); pg.wait_for_timeout(3000); pg.keyboard.press("End"); pg.wait_for_timeout(7000)
        pg.goto(f"{JOB}/{num}/"); pg.wait_for_timeout(8000); done(pg, n)

      pg, n = clip("d-outils")
      pg.goto("http://192.168.49.2:30081"); pg.wait_for_timeout(7000)
      pg.goto(SONAR + "/dashboard?id=waqt-android"); pg.wait_for_timeout(10000); pg.mouse.wheel(0, 600); pg.wait_for_timeout(5000)
      pg.goto(GRAFANA + "/d/waqt-app?orgId=1&refresh=10s&from=now-30m&to=now"); pg.wait_for_timeout(14000)
      pg.mouse.wheel(0, 500); pg.wait_for_timeout(6000)
      pg.goto(PROM + "/alerts"); pg.wait_for_timeout(8000); done(pg, n)

    else:  # terminal : sortie en direct de demo-short.sh dans une page style terminal
        WEB = "/tmp/termweb"; os.makedirs(WEB, exist_ok=True); open(WEB + "/out.txt", "w").close()
        open(WEB + "/index.html", "w").write("""<!doctype html><meta charset=utf-8><title>terminal</title>
<style>html,body{margin:0;background:#0c0c0c;height:100%}pre{margin:0;padding:18px 24px;color:#d7e3d4;font:17px/1.35 'DejaVu Sans Mono',monospace;white-space:pre-wrap;word-break:break-all}</style>
<pre id=t></pre><script>const t=document.getElementById('t');
async function tick(){try{const s=await (await fetch('out.txt?'+Date.now())).text();t.textContent=s.split('\\n').slice(-34).join('\\n')+'\\u2588'}catch(e){}setTimeout(tick,400)}tick();</script>""")
        class Q(http.server.SimpleHTTPRequestHandler):
            def log_message(self, *a): pass
        socketserver.TCPServer.allow_reuse_address = True
        srv = socketserver.TCPServer(("127.0.0.1", 8099), functools.partial(Q, directory=WEB))
        threading.Thread(target=srv.serve_forever, daemon=True).start()
        pg, n = clip("e1-terminal"); pg.goto("http://127.0.0.1:8099/index.html"); pg.wait_for_timeout(1500)
        f = open(WEB + "/out.txt", "ab", buffering=0)
        proc = subprocess.Popen(["bash", DEMO + "/demo-short.sh"], stdout=f, stderr=subprocess.STDOUT, cwd=DEMO + "/../..")
        state = "e1"
        while proc.poll() is None:
            txt = open(WEB + "/out.txt", errors="ignore").read()
            if state == "e1" and "ATTENTE-DEBUT" in txt: done(pg, n); pg, n = clip("e2-attente"); pg.goto("http://127.0.0.1:8099/index.html"); state = "e2"
            elif state == "e2" and "ATTENTE-FIN" in txt: done(pg, n); pg, n = clip("e3-terminal-fin"); pg.goto("http://127.0.0.1:8099/index.html"); state = "e3"
            pg.wait_for_timeout(500)
        pg.wait_for_timeout(2500); done(pg, n); srv.shutdown()
    ctx.close(); log("TERMINE " + MODE)
