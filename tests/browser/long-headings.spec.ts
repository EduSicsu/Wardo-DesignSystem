import { test, expect, chromium } from '@playwright/test';

// DES-68: long words in headings stay on screen, in English and PT-BR.
const headings={en:'Understandable internationalization and accessibility','pt-BR':'Internacionalização compreensível e acessibilidade'};

for(const [name,width,textSize] of [['small phone',320,16],['phone with 200% text',390,32]] as const){
 test(`long headings stay on screen: ${name}`,async({baseURL},info)=>{
  test.skip(info.project.name!=='mobile','Sets its own viewport');
  // The browser's own text-size setting, which is what em media queries follow.
  const browser=await chromium.launch({...info.project.use.launchOptions,args:[`--blink-settings=defaultFontSize=${textSize}`]});
  try{
   const page=await browser.newPage({viewport:{width,height:800}});await page.goto(baseURL!);await page.evaluate(()=>document.fonts.ready);
   for(const [lang,text] of Object.entries(headings)){
    const result=await page.evaluate(({lang,text})=>{
     document.documentElement.lang=lang;
     const host=document.createElement('div');host.dataset.wardoTheme='wardo-light';host.style.padding='0 16px';
     const h=document.createElement('h1');h.textContent=text;h.style.cssText='font:600 var(--digital-heading-md-font-size)/var(--digital-heading-md-line-height) var(--font-heading);letter-spacing:0';
     host.append(h);document.body.append(host);
     const out={size:getComputedStyle(h).fontSize,hyphens:getComputedStyle(h).hyphens,overflow:h.scrollWidth-h.clientWidth};host.remove();return out;
    },{lang,text});
    expect(result).toEqual({size:`${textSize*2}px`,hyphens:'auto',overflow:0});
   }
  }finally{await browser.close();}
 });
}
