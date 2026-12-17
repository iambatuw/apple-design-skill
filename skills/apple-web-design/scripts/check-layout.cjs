// CommonJS. Resolve Playwright from the consuming project, even for a global skill.
const path = require('node:path')
const fs = require('node:fs')
const {pathToFileURL} = require('node:url')
const [target,out] = process.argv.slice(2)
if (!target || !out) throw Error('Usage: node check-layout.cjs <local-page-or-url> <new-output-folder>')
const [file,...hash] = target.split('#')
const url = /^https?:\/\//.test(target) ? new URL(target) : pathToFileURL(path.resolve(file))
if (hash.length) url.hash = hash.join('#')
if (!['file:', 'http:', 'https:'].includes(url.protocol) ||
    (url.protocol !== 'file:' && !['localhost','127.0.0.1','[::1]'].includes(url.hostname))) {
  throw Error('Use a local file or a loopback development server')
}
let lib
for (const name of ['playwright','@playwright/test','playwright-core']) {
  try {lib = require(require.resolve(name, {paths:[process.cwd(),__dirname]})); break} catch {}
}
if (!lib) throw Error('Use a project with Playwright installed')
const sizes = [[320,720],[390,844],[734,900],[735,900],[833,900],[834,900],
  [1068,850],[1069,850],[1280,720],[1440,900],[390,844,true],
  [1520,780,true],[1280,620],[1280,621],[1369,374]]
async function run(){
  const browser = await lib.chromium.launch(process.env.AW_CHANNEL ? {channel:process.env.AW_CHANNEL} : {})
  const results = []
  try {
    fs.mkdirSync(out)
    for(const [width,height,reduced=false] of sizes){
      const page = await browser.newPage({viewport:{width,height},reducedMotion:reduced?'reduce':'no-preference'})
      const issues = []
      page.on('pageerror',e=>issues.push(e.message))
      if(reduced){
        const session=await page.context().newCDPSession(page)
        await session.send('Emulation.setEmulatedMedia',{features:[
          {name:'prefers-reduced-transparency',value:'reduce'},
          {name:'prefers-reduced-motion',value:'reduce'}
        ]})
      }
      const response = await page.goto(url.href,{waitUntil:'load',timeout:30000})
      if(response && !response.ok()) issues.push('HTTP '+response.status())
      await page.evaluate(()=>document.fonts.ready)
      await page.waitForTimeout(850)
      const info = await page.evaluate(()=>{
        const visible = selector=>Array.from(document.querySelectorAll(selector)).filter(el=>
          el.getClientRects().length && !el.closest('[inert],[aria-hidden="true"]') && getComputedStyle(el).visibility!=='hidden')
        const label = e=>e.getAttribute('aria-label')||e.innerText.trim().slice(0,55)||e.outerHTML.slice(0,70)
        const problems = []
        const overflow = document.documentElement.scrollWidth - innerWidth
        if(overflow>1) problems.push('Horizontal overflow '+overflow+'px')
        const titles = visible('h1')
        if (titles.length!==1) problems.push('Visible h1 count '+titles.length)
        for (const frame of visible('[data-aw="hero"] [data-aw="frame"]')) {
          const pin = frame.closest('[data-aw="pin"]')
          if (!pin) continue
          if (frame.getBoundingClientRect().height < 1) problems.push('Collapsed product frame')
          const bounds = pin.getBoundingClientRect()
          const rail = document.querySelector('[data-story-rail]')?.getBoundingClientRect()
          if (scrollY > 1 || bounds.top >= innerHeight) continue
          for (const item of frame.querySelectorAll('h1,[data-aw="picker"]')) {
            const box = item.getBoundingClientRect()
            if (!box.height) continue
            if (box.top < bounds.top-1 || box.bottom > bounds.bottom+1)
              problems.push('Clipped hero element '+label(item))
            if (rail && box.top < rail.bottom && box.bottom > rail.top &&
                box.left < rail.right && box.right > rail.left)
              problems.push('Navigation covers '+label(item))
          }
        }
        for (const img of visible('img')) {
          if(img.complete && !img.naturalWidth && img.currentSrc) problems.push('Image failed '+img.alt)
          if(!img.hasAttribute('alt')) problems.push('Missing image alt')
        }
        const controls = visible('button,a[href]')
        for(const el of controls){
          const rect=el.getBoundingClientRect()
          if(rect.top<innerHeight && rect.bottom>0 && rect.left<innerWidth && rect.right>0 &&
             el.clientWidth>0 && el.scrollWidth>el.clientWidth+2 && getComputedStyle(el).overflowX==='hidden')
             problems.push('Check clipped control '+label(el))
        }
        const surfaces=visible('.aw-bar,.aw-float').map(el=>getComputedStyle(el).backdropFilter)
        if(matchMedia('(prefers-reduced-transparency: reduce)').matches && surfaces.some(x=>x && x!=='none'))
          problems.push('Blur remains on a starter surface')
        if(matchMedia('(prefers-reduced-motion: reduce)').matches && visible('[data-running=true].aw-highlights').length)
          problems.push('Gallery autoplay with reduced motion')
        return {problems,title:titles.map(label),controls:controls.length,surfaces}
      })
      issues.push(...info.problems)
      delete info.problems
      const name=width+'x'+height+(reduced?'-reduced':'')
      if([320,390,834,1280,1440].includes(width))
        await page.screenshot({path:path.join(out,name+'.png'),fullPage:true})
      results.push({name,...info,issues})
      console.log(name,issues.length?issues:'OK')
      await page.close()
    }
    fs.writeFileSync(path.join(out,'report.json'),JSON.stringify(results,null,2))
    if(results.some(r=>r.issues.length))process.exitCode=1
  } finally {await browser.close()}
}
run().catch(error=>{console.error(error);process.exitCode=1})
