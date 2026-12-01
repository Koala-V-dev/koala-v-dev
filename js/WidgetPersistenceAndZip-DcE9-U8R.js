const v="koala_widget_code_v1:";function $(t){const e=String(t??"");let n=2166136261;for(let s=0;s<e.length;s++)n^=e.charCodeAt(s),n=Math.imul(n,16777619);return(n>>>0).toString(16).padStart(8,"0")}function j(t){const e=String(t||"").toLowerCase().trim();return e!=="sql"&&e!=="mysql"&&e!=="sqlite"}function L({widgetType:t="widget",language:e="javascript",title:n="",index:s=0,initialSignature:o="",pathname:c}={}){const g=c!==void 0?c:typeof window<"u"&&window.location?window.location.pathname:"/";let p=g;try{p=decodeURIComponent(g)}catch{}const m=String(n||"").trim().toLowerCase().replace(/\s+/g,"-").slice(0,64),h=$(o);return`${v}${t}:${String(e).toLowerCase()}:${p}#${s}:${m}:${h}`}function O(t,e){if(!t||!j(e))return null;try{if(typeof localStorage>"u")return null;const n=localStorage.getItem(t);return n?JSON.parse(n):null}catch{return null}}function F(t,e,n){if(!t||!j(e))return!1;try{return typeof localStorage>"u"?!1:(localStorage.setItem(t,JSON.stringify(n)),!0)}catch{return!1}}function E(t){if(t)try{typeof localStorage<"u"&&localStorage.removeItem(t)}catch{}}const P=(()=>{const t=new Uint32Array(256);for(let e=0;e<256;e++){let n=e;for(let s=0;s<8;s++)n=n&1?3988292384^n>>>1:n>>>1;t[e]=n>>>0}return t})();function A(t){let e=4294967295;for(let n=0;n<t.length;n++){const s=(e^t[n])&255;e=e>>>8^P[s]}return(e^4294967295)>>>0}function C(t){const e=String(t??"");if(typeof TextEncoder<"u")return new TextEncoder().encode(e);const n=[];for(let s=0;s<e.length;s++){let o=e.charCodeAt(s);if(o>=55296&&o<=56319&&s+1<e.length){const c=e.charCodeAt(s+1);c>=56320&&c<=57343&&(o=(o-55296<<10)+(c-56320)+65536,s++)}o<=127?n.push(o):o<=2047?n.push(192|o>>6,128|o&63):o<=65535?n.push(224|o>>12,128|o>>6&63,128|o&63):n.push(240|o>>18,128|o>>12&63,128|o>>6&63,128|o&63)}return new Uint8Array(n)}function D(t){return t instanceof Uint8Array?t:t instanceof ArrayBuffer?new Uint8Array(t):C(String(t??""))}function R(t){const e=[];let n=0;const s=new Date,o=(s.getHours()&31)<<11|(s.getMinutes()&63)<<5|s.getSeconds()>>1&31,c=(Math.max(1980,s.getFullYear())-1980&127)<<9|(s.getMonth()+1&15)<<5|s.getDate()&31;for(const r of t){if(!r||!r.name)continue;const u=String(r.name).replace(/^\/+/,"").replace(/\\/g,"/"),a=C(u),f=D(r.content),x=A(f),i=new Uint8Array(30+a.length),l=new DataView(i.buffer);l.setUint32(0,67324752,!0),l.setUint16(4,20,!0),l.setUint16(6,2048,!0),l.setUint16(8,0,!0),l.setUint16(10,o,!0),l.setUint16(12,c,!0),l.setUint32(14,x,!0),l.setUint32(18,f.length,!0),l.setUint32(22,f.length,!0),l.setUint16(26,a.length,!0),l.setUint16(28,0,!0),i.set(a,30),e.push({nameBytes:a,dataBytes:f,crc:x,localHeader:i,localOffset:n}),n+=i.length+f.length}const g=[];let p=0;for(const r of e){const u=new Uint8Array(46+r.nameBytes.length),a=new DataView(u.buffer);a.setUint32(0,33639248,!0),a.setUint16(4,20,!0),a.setUint16(6,20,!0),a.setUint16(8,2048,!0),a.setUint16(10,0,!0),a.setUint16(12,o,!0),a.setUint16(14,c,!0),a.setUint32(16,r.crc,!0),a.setUint32(20,r.dataBytes.length,!0),a.setUint32(24,r.dataBytes.length,!0),a.setUint16(28,r.nameBytes.length,!0),a.setUint16(30,0,!0),a.setUint16(32,0,!0),a.setUint16(34,0,!0),a.setUint16(36,0,!0),a.setUint32(38,0,!0),a.setUint32(42,r.localOffset,!0),u.set(r.nameBytes,46),g.push(u),p+=u.length}const m=new Uint8Array(22),h=new DataView(m.buffer);h.setUint32(0,101010256,!0),h.setUint16(4,0,!0),h.setUint16(6,0,!0),h.setUint16(8,e.length,!0),h.setUint16(10,e.length,!0),h.setUint32(12,p,!0),h.setUint32(16,n,!0),h.setUint16(20,0,!0);const b=n+p+m.length,w=new Uint8Array(b);let d=0;for(const r of e)w.set(r.localHeader,d),d+=r.localHeader.length,w.set(r.dataBytes,d),d+=r.dataBytes.length;for(const r of g)w.set(r,d),d+=r.length;return w.set(m,d),w}function B(t,e,n=[]){let s="";return n.length>0&&(s=`
## Wykaz dołączonych assetów i ich źródeł (CC0 / Public Domain)

| Plik w paczce | Nazwa zasobu | Autor i bezpośrednie źródło | Licencja |
| :--- | :--- | :--- | :--- |
${n.map(c=>{if(typeof c=="string")return`| \`${c}\` | Zasób projektu Koala-V | Domena publiczna / Projekt lokalny | CC0 1.0 Universal |`;const g=c.meta||{},p=g.title||c.name,m=g.author||"Kenney.nl / Wikimedia Commons (CC0)",h=g.sourceUrl||c.originalUrl||"https://creativecommons.org/publicdomain/zero/1.0/",b=g.license||"CC0 1.0 Universal (Public Domain)";return`| \`${c.name}\` | ${p} | ${m} — ${h} | ${b} |`}).join(`
`)}
`),`# ${t||"Projekt Koala-V"} (${String(e||"").toUpperCase()})

## Jak uruchomić projekt lokalnie?
1. Rozpakuj archiwum ZIP do wybranego folderu na dysku.
2. Otwórz folder w edytorze kodu (np. Visual Studio Code).
${e==="php"?"3. Skopiuj folder projektu do katalogu `htdocs/` w pakiecie XAMPP (lub uruchom `php -S localhost:8000`) i otwórz `http://localhost:8000` w przeglądarce.":e==="csharp"?"3. Uruchom projekt komendą `dotnet run` albo skompiluj pliki `.cs` kompilatorem `csc *.cs`.":"3. Otwórz plik `index.html` bezpośrednio w przeglądarce (lub przez rozszerzenie Live Server w VS Code)."}
${s}
---

## Licencja zasobów i szablonu: CC0 1.0 Universal (Public Domain Dedication)

Wszystkie materiały startowe, szablony HTML/CSS oraz dołączone do tej paczki assety
(grafiki, ikony SVG, dźwięki, wideo, modele 3D oraz zbiory danych) są udostępnione
na licencji **Creative Commons Zero v1.0 Universal (CC0 1.0)**.

Oznacza to, że możesz:
- wykorzystywać ten projekt w swoim komercyjnym i prywatnym portfolio (np. na GitHubie),
- dowolnie modyfikować, rozbudowywać, publikować i sprzedawać kod oraz dołączone assety,
- używać ich bez obowiązku przypisywania autorstwa (No Rights Reserved).

Pełny tekst licencji: https://creativecommons.org/publicdomain/zero/1.0/deed.pl
`}function T({html:t="",css:e="",code:n="",explicitAssetsAttr:s=""}={}){const o=new Set;s&&String(s).split(",").map(d=>d.trim()).filter(Boolean).forEach(d=>o.add(d));const c=`${t}
${e}
${n}`,g=/(?:src|href|poster|data-model|data-src)\s*=\s*["']([^"'#?]+\.(?:png|jpe?g|webp|svg|gif|mp3|wav|ogg|mp4|webm|glb|gltf|obj|stl|json|sql))["']/gi;let p;for(;(p=g.exec(c))!==null;)o.add(p[1]);const m=/url\(\s*["']?([^"')#?]+\.(?:png|jpe?g|webp|svg|gif|mp3|wav|ogg|mp4|webm|glb|gltf|obj))["']?\s*\)/gi;for(;(p=m.exec(c))!==null;)o.add(p[1]);const h=/["']((?:\/|\.\.?\/|assets\/|Resources\/|public\/)[^"'#?\s]+\.(?:png|jpe?g|webp|svg|gif|mp3|wav|ogg|mp4|webm|glb|gltf|obj|stl|json|sql))["']/gi;for(;(p=h.exec(n))!==null;)o.add(p[1]);const b=[],w=new Set;for(const d of o){if(/^(?:data:|blob:|javascript:)/i.test(d))continue;const r=d.split("/").pop().replace(/[^A-Za-z0-9_.-]/g,"_");if(!r)continue;let u=`assets/${r}`,a=2;for(;w.has(u);)u=`assets/${a++}_${r}`;w.add(u),b.push({url:d,zipPath:u})}return b}function z(t){const e=[];return{bodyHtml:String(t||"").replace(/<style\b[^>]*>([\s\S]*?)<\/style>/gi,(s,o)=>(o&&o.trim()&&e.push(o.trim()),"")).trim(),extractedCss:e.join(`

`)}}async function H({title:t="projekt-koala-v",language:e="javascript",code:n="",html:s="",css:o="",files:c=[],explicitAssetsAttr:g="",fetcher:p=typeof fetch=="function"?fetch.bind(globalThis):null}={}){const m=String(e||"javascript").toLowerCase().trim(),h=String(t||"projekt-koala-v").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"").replace(/ł/g,"l").replace(/[^a-z0-9]+/g,"-").replace(/^-+|-+$/g,"")||"projekt-koala-v",b=T({html:s,css:o,code:n,explicitAssetsAttr:g}),w=[];let d=String(s||""),r=String(o||""),u=String(n||""),a=new Map;if(p&&b.length>0){try{const i=await p("/Resources/cc0-assets/manifest.json");if(i&&typeof i.json=="function"&&i.ok){const l=await i.json();if(l&&Array.isArray(l.assets))for(const y of l.assets)y.fileName&&a.set(y.fileName,y),y.publicUrl&&a.set(y.publicUrl,y)}}catch{}for(const i of b)try{const l=await p(i.url);if(l&&l.ok){const y=await l.arrayBuffer(),U=i.url.split("/").pop(),S=a.get(i.url)||a.get(U)||null;w.push({name:i.zipPath,content:new Uint8Array(y),originalUrl:i.url,meta:S});const k=`./${i.zipPath}`;d=d.split(i.url).join(k),r=r.split(i.url).join(k),u=u.split(i.url).join(k)}}catch{}}const f=[];if(m==="csharp"||Array.isArray(c)&&c.length>0){for(const i of c)f.push({name:i.name,content:String(i.content??"")});f.push({name:`${h}.csproj`,content:`<Project Sdk="Microsoft.NET.Sdk">
  <PropertyGroup>
    <OutputType>Exe</OutputType>
    <TargetFramework>net8.0</TargetFramework>
    <ImplicitUsings>enable</ImplicitUsings>
  </PropertyGroup>
</Project>
`})}else if(m==="php"){const i=u.trim().startsWith("<?")?u:`<?php
${u}
`;f.push({name:"index.php",content:i}),r.trim()&&f.push({name:"style.css",content:r})}else if(m==="html"||m==="css"){const i=/<!DOCTYPE\s+html/i.test(d||u);if(m==="html"&&!d&&u){const{bodyHtml:l,extractedCss:y}=z(u),U=[y,r].filter(Boolean).join(`

`);i?f.push({name:"index.html",content:u}):f.push({name:"index.html",content:`<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${t}</title>
${U?`  <link rel="stylesheet" href="./style.css" />
`:""}</head>
<body>
${l}
</body>
</html>
`}),U&&f.push({name:"style.css",content:U})}else{const{bodyHtml:l,extractedCss:y}=z(d),U=[y,r,m==="css"?u:""].filter(Boolean).join(`

`);f.push({name:"index.html",content:`<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${t}</title>
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
${l}
</body>
</html>
`}),f.push({name:"style.css",content:U})}}else{const{bodyHtml:i,extractedCss:l}=z(d),y=[l,r].filter(Boolean).join(`

`)||`body { font-family: system-ui, sans-serif; margin: 24px; background: #0f172a; color: #f8fafc; }
`,U=i||`<main id="app">
  <h1>${t}</h1>
  <canvas id="canvas" width="480" height="300"></canvas>
</main>`;f.push({name:"index.html",content:`<!DOCTYPE html>
<html lang="pl">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>${t}</title>
  <link rel="stylesheet" href="./style.css" />
</head>
<body>
${U}
  <script src="./app.js" defer><\/script>
</body>
</html>
`}),f.push({name:"style.css",content:y}),f.push({name:"app.js",content:u})}for(const i of w)f.push({name:i.name,content:i.content});w.length>0&&f.push({name:"CREDITS-CC0.json",content:JSON.stringify({project:t,license:"CC0 1.0 Universal (Public Domain Dedication)",licenseUrl:"https://creativecommons.org/publicdomain/zero/1.0/",commercialUseAllowed:!0,assets:w.map(i=>({zipPath:i.name,originalUrl:i.originalUrl,...i.meta||{}}))},null,2)}),f.push({name:"README-CC0.md",content:B(t,m,w)});const x=R(f);return{zipFileName:`${h}.zip`,files:f,zipBytes:x}}function _(t,e){if(typeof document>"u"||typeof Blob>"u"||typeof URL>"u")return;const n=new Blob([t],{type:"application/zip"}),s=URL.createObjectURL(n),o=document.createElement("a");o.href=s,o.download=e||"projekt-koala-v.zip",document.body.appendChild(o),o.click(),o.remove(),setTimeout(()=>URL.revokeObjectURL(s),1e3)}export{H as a,L as b,E as c,j as i,O as l,F as s,_ as t};
