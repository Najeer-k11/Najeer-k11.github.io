// Minimal CDP driver over Edge headless --remote-debugging
import { spawn } from 'node:child_process'
import http from 'node:http'
import { writeFileSync } from 'node:fs'

const EDGE = 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe'
const PORT = 9333
const URL = process.argv[2] || 'http://localhost:5173/'
const WIDTH = parseInt(process.argv[3] || '1440')
const HEIGHT = parseInt(process.argv[4] || '900')
const OUT = process.argv[5] || '/tmp/shot.png'
const WAIT = parseInt(process.argv[6] || '6000')

const edge = spawn(EDGE, [
  '--headless=new', `--remote-debugging-port=${PORT}`,
  `--window-size=${WIDTH},${HEIGHT}`,
  '--no-first-run','--no-default-browser-check','--disable-gpu=false',
  '--use-gl=angle','--use-angle=swiftshader','--enable-unsafe-swiftshader',
  '--hide-scrollbars','about:blank'
], { stdio: 'ignore' })

const getJSON = (path) => new Promise((res, rej) => {
  http.get({ host:'127.0.0.1', port:PORT, path }, r => {
    let d=''; r.on('data',c=>d+=c); r.on('end',()=>res(JSON.parse(d)))
  }).on('error', rej)
})

const sleep = ms => new Promise(r=>setTimeout(r,ms))

async function waitDebugger(){
  for (let i=0;i<40;i++){ try { return await getJSON('/json/version') } catch { await sleep(250) } }
  throw new Error('debugger not ready')
}

import WebSocket from 'ws'
async function main(){
  await waitDebugger()
  let list = await getJSON('/json')
  let target = list.find(t=>t.type==='page')
  for(let i=0;i<20 && !target;i++){ await sleep(200); list=await getJSON('/json'); target=list.find(t=>t.type==='page') }
  const ws = new WebSocket(target.webSocketDebuggerUrl, { perMessageDeflate:false, maxPayload: 256*1024*1024 })
  let id=0; const pending=new Map(); const logs=[]
  const send=(method,params={})=>new Promise(r=>{ const i=++id; pending.set(i,r); ws.send(JSON.stringify({id:i,method,params})) })
  await new Promise(r=>ws.on('open',r))
  ws.on('message', raw=>{
    const m=JSON.parse(raw)
    if(m.id && pending.has(m.id)){ pending.get(m.id)(m.result); pending.delete(m.id) }
    else if(m.method==='Runtime.consoleAPICalled'){ logs.push('['+m.params.type+'] '+ m.params.args.map(a=>a.value??a.description??JSON.stringify(a.preview?.properties||'')).join(' ')) }
    else if(m.method==='Runtime.exceptionThrown'){ logs.push('[EXCEPTION] '+ (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text)) }
    else if(m.method==='Log.entryAdded'){ if(m.params.entry.level==='error') logs.push('[LOG.'+m.params.entry.level+'] '+m.params.entry.text) }
  })
  await send('Runtime.enable'); await send('Log.enable'); await send('Page.enable')
  if(process.env.MOBILE==='1'){
    await send('Emulation.setDeviceMetricsOverride',{width:WIDTH,height:HEIGHT,deviceScaleFactor:3,mobile:true})
    await send('Emulation.setEmulatedMedia',{features:[{name:'pointer',value:'coarse'},{name:'any-pointer',value:'coarse'}]})
    await send('Emulation.setTouchEmulationEnabled',{enabled:true,maxTouchPoints:5})
  }
  await send('Page.navigate',{url:URL})
  await sleep(WAIT)
  let clip = undefined
  if(process.env.FULL==='1'){
    const m = await send('Page.getLayoutMetrics')
    const h = Math.min(m.contentSize.height, 16000)
    clip = { x:0, y:0, width:m.contentSize.width, height:h, scale:0.5 }
  }
  if(process.env.CLICK){
    await send('Runtime.evaluate',{expression:`document.querySelector(${JSON.stringify(process.env.CLICK)})?.click()`})
    await sleep(1200)
  }
  const scrollY = parseInt(process.env.SCROLLY||'0')
  if(scrollY>0){
    // Real wheel events so Lenis-driven ScrollTrigger reveals actually fire.
    let cur=0
    while(cur<scrollY){
      const dy=Math.min(220, scrollY-cur)
      await send('Input.dispatchMouseEvent',{type:'mouseWheel',x:700,y:450,deltaX:0,deltaY:dy})
      cur+=dy
      await sleep(60)
    }
    await sleep(1400)
  }
  const {data} = await send('Page.captureScreenshot',{format:'png', captureBeyondViewport: process.env.FULL==='1', clip})
  writeFileSync(OUT, Buffer.from(data,'base64'))
  console.log('LOGS:\n'+(logs.join('\n')||'(none)'))
  ws.close(); edge.kill(); process.exit(0)
}
main().catch(e=>{ console.error(e); edge.kill(); process.exit(1) })
