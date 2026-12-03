/* NeoMark Suite v13.3 · Shared localization */
(()=>{'use strict';
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],ed=$('#editor');
if(!ed||$('#nmSuite'))return;
const dbName='NeoMarkSuiteDB',defaults=[['Note','> [!NOTE]\n> Add context here.\n'],['Warning','> [!WARNING]\n> Describe the risk.\n'],['Mermaid','```mermaid\nflowchart TD\n A[Start] --> B[Process]\n B --> C[End]\n```'],['Math','$$\nE = mc^2\n$$'],['Table','| Parameter | Value | Status |\n| --- | --- | --- |\n| Example | — | Pending |']];
let db,tableRows=[],tableRange=null;const state={tables:[],tableIndex:0,tableAlignment:[],mapHeadings:[]};
const doc=()=>({name:$('#fileNameInput')?.value||'document.md',text:ed.value||''});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const read=(k,d)=>{try{return JSON.parse(localStorage.getItem(k)||'null')??d}catch{return d}};
const write=(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v));return true}catch{toast('Storage limit reached');return false}};
function toast(s){const t=$('#toast');if(t){t.textContent=s;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2000)}}
function insert(s){ed.setRangeText(s,ed.selectionStart,ed.selectionEnd,'end');ed.dispatchEvent(new Event('input',{bubbles:true}));ed.focus()}
function dl(n,s,t){const u=URL.createObjectURL(new Blob([s],{type:t})),a=document.createElement('a');a.href=u;a.download=n;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),1000)}
function openDB(){return new Promise((ok,no)=>{const r=indexedDB.open(dbName,1);r.onupgradeneeded=()=>{['snapshots','assets'].forEach(n=>{if(!r.result.objectStoreNames.contains(n))r.result.createObjectStore(n,{keyPath:'id',autoIncrement:true})})};r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
function all(store){return new Promise((ok,no)=>{const r=db.transaction(store).objectStore(store).getAll();r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
function put(store,x){return new Promise((ok,no)=>{const r=db.transaction(store,'readwrite').objectStore(store).put(x);r.onsuccess=()=>ok(r.result);r.onerror=()=>no(r.error)})}
function del(store,id){return new Promise((ok,no)=>{const r=db.transaction(store,'readwrite').objectStore(store).delete(id);r.onsuccess=()=>ok();r.onerror=()=>no(r.error)})}
function applyAccent(value,notify=false){
 const match=String(value||'').match(/^#?([a-f0-9]{6})$/i);if(!match)return;
 const hex='#'+match[1].toLowerCase(),rgb=[1,3,5].map(i=>parseInt(hex.slice(i,i+2),16));
 const linear=rgb.map(v=>{v/=255;return v<=.04045?v/12.92:Math.pow((v+.055)/1.055,2)});
 const luminance=.2126*linear[0]+.7152*linear[1]+.0722*linear[2],fg=luminance>.42?'#17151b':'#ffffff';
 const rgba=a=>'rgba('+rgb.join(',')+','+a+')';
 document.body.style.setProperty('--accent',hex);
 document.body.style.setProperty('--accent-fg',fg);
 document.body.style.setProperty('--accentSoft',rgba(.15));
 document.body.style.setProperty('--accentSofter',rgba(.075));
 document.body.style.setProperty('--accentLine',rgba(.40));
 document.body.style.setProperty('--accentFocus',rgba(.72));
 document.body.style.setProperty('--hover',rgba(.065));
 try{localStorage.setItem('neomark_accent',hex)}catch(e){}
 const picker=$('#nmAccentPicker');if(picker)picker.value=hex;
 $$('#nmSuite [data-accent-value]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.accentValue.toLowerCase()===hex));
 if(notify)toast('Accent updated · '+hex);
}
const style=document.createElement('style');style.textContent='#nmSuiteLaunch{position:fixed;right:15px;top:112px;z-index:118;width:38px;height:38px;border:1px solid var(--line2);border-radius:10px;background:var(--panel3);color:var(--accent);cursor:pointer}#nmSuite{position:fixed;inset:0;z-index:240;display:none;place-items:center;padding:12px;background:#000a;backdrop-filter:blur(8px)}#nmSuite.open{display:grid}.nmw{width:min(1100px,100%);height:min(780px,100%);display:grid;grid-template-columns:190px minmax(0,1fr);overflow:hidden;border:1px solid var(--line2);border-radius:14px;background:var(--panel)}.nmn{padding:12px 8px;background:var(--panel2);border-right:1px solid var(--line);overflow:auto}.nmn b{display:block;padding:10px}.nmn button{display:block;width:100%;padding:10px;border:1px solid transparent;border-radius:7px;background:transparent;color:var(--text2);text-align:left;cursor:pointer}.nmn button.active,.nmn button:hover{background:var(--accentSoft);color:var(--accent)}.nmm{display:grid;grid-template-rows:48px minmax(0,1fr);min-width:0;min-height:0}.nmh{display:flex;align-items:center;justify-content:space-between;padding:0 14px;border-bottom:1px solid var(--line);font:700 11px var(--mono)}.nmb{overflow:auto;padding:18px}.nmp{display:none;max-width:950px;margin:auto}.nmp.active{display:block}.nmp h2{margin:0 0 5px;font-size:19px}.nms{margin:0 0 18px;color:var(--muted);font-size:10px}.nmg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.nmc,.nmr{padding:13px;border:1px solid var(--line);border-radius:9px;background:var(--panel2);font-size:11px}.nmc h3{margin:0 0 7px;font-size:11px}.nmc p,.nmr small{display:block;color:var(--text2);line-height:1.5}.nmsv{font:700 23px var(--mono);color:var(--accent);margin:8px 0}.nmbtn{padding:8px 11px;border:1px solid var(--line2);border-radius:7px;background:var(--panel3);color:var(--text2);cursor:pointer;font-size:10px}.nmbtn.primary{background:var(--accent);color:#111;border-color:var(--accent)}.nmrow{display:flex;gap:7px;flex-wrap:wrap;margin:10px 0}.nmfield,.nmarea{width:100%;padding:9px;border:1px solid var(--line);border-radius:7px;background:var(--bg);color:var(--text);font:11px var(--mono)}.nmarea{min-height:150px}.nmlist{display:grid;gap:7px}.nmr.warn{border-left:3px solid var(--warn)}.nmr.error{border-left:3px solid var(--danger)}.nmr.ok{border-left:3px solid var(--accent)}.nmtwrap{overflow:auto;border:1px solid var(--line);border-radius:8px}.nmt{border-collapse:collapse;min-width:100%;font-size:11px}.nmt td{padding:6px;border:1px solid var(--line);min-width:110px}.nmt input{width:100%;border:0;background:transparent;color:var(--text);outline:0}.nmcmd{position:fixed;inset:0;z-index:260;display:none;place-items:start center;padding:15vh 12px;background:#0009}.nmcmd.open{display:grid}.nmcmd>div{width:min(550px,100%);padding:10px;border:1px solid var(--line2);border-radius:12px;background:var(--panel3)}.nmcmd input{width:100%;padding:12px;border:0;border-bottom:1px solid var(--line);background:transparent;color:var(--text)}.nmcmd button{display:block;width:100%;padding:10px;border:0;background:transparent;color:var(--text2);text-align:left}body.nm-read .editorPane,body.nm-focus .editorPane{display:none!important}body.nm-read .content,body.nm-focus .content{grid-template-columns:1fr!important}body.nm-focus .topbar,body.nm-focus .sidebar,body.nm-focus .docTabs,body.nm-focus .toolbar,body.nm-focus .workspaceHead,body.nm-focus .mobileBar,body.nm-focus #ambient{display:none!important}body.nm-focus #app,body.nm-focus .workspace{grid-template-rows:1fr}@media(max-width:700px){.nmw{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr)}.nmn{display:flex;overflow:auto;border:0;border-bottom:1px solid var(--line);padding:5px}.nmn b{display:none}.nmn button{width:auto;flex:0 0 auto;font-size:10px}.nmg{grid-template-columns:1fr}#nmSuiteLaunch{top:auto;bottom:70px}}';
style.textContent += "\n/* NeoMark v13.2 · flatter paper surfaces, clearer Suite identity, accent controls */\n"+
"#nmSuiteLaunch{position:static!important;inset:auto!important;z-index:auto!important;display:inline-flex;align-items:center;gap:8px;width:auto;min-width:118px;height:34px;padding:0 10px;margin:0 3px;border:1px solid var(--line2);border-radius:8px;background:var(--panel3);color:var(--text);cursor:pointer;box-shadow:none;font:700 10px var(--mono);letter-spacing:.02em;white-space:nowrap;flex:0 0 auto}\n"+
"#nmSuiteLaunch:hover{border-color:var(--accentLine);background:var(--accentSoft);color:var(--accent)}\n"+
"@media(max-width:640px){#nmSuiteLaunch{height:32px;min-width:0;padding:0 8px;margin:0 1px;gap:6px}#nmSuiteLaunch .nm-launch-tag{display:none}#nmSuiteLaunch .nm-launch-icon{font-size:15px}}\n"+
"#nmSuiteLaunch .nm-launch-icon{font-size:17px;color:var(--accent)}#nmSuiteLaunch .nm-launch-name{font-weight:700}#nmSuiteLaunch .nm-launch-tag{margin-left:auto;padding:3px 5px;border-radius:4px;background:var(--accentSoft);color:var(--accent);font-size:8px;letter-spacing:.1em}\n"+
"#nmSuite .nmn .nmbrand{display:flex;align-items:center;gap:9px;padding:8px 10px 13px;margin:0 0 7px;border-bottom:1px solid var(--line);white-space:normal}\n"+
"#nmSuite .nmbrand-glyph{display:grid;place-items:center;width:29px;height:29px;flex:0 0 29px;border:1px solid var(--accentLine);border-radius:8px;color:var(--accent);font-size:16px}\n"+
"#nmSuite .nmbrand-copy{display:grid;gap:3px}#nmSuite .nmbrand-copy strong{font:700 15px var(--font);letter-spacing:.01em;color:var(--text)}#nmSuite .nmbrand-copy small{font:600 8px var(--mono);letter-spacing:.11em;color:var(--muted)}\n"+
"#nmSuite .nm-accent-controls{display:flex;align-items:center;gap:14px;flex-wrap:wrap;margin-top:12px}\n"+
"#nmSuite .nm-accent-custom{display:inline-flex;align-items:center;gap:8px;color:var(--text2);font-size:10px;cursor:pointer}\n"+
"#nmSuite #nmAccentPicker{width:42px;height:30px;padding:2px;border:1px solid var(--line2);border-radius:7px;background:var(--panel3);cursor:pointer}\n"+
"#nmSuite .nm-accent-swatches{display:flex;align-items:center;gap:9px;flex-wrap:wrap}\n"+
"#nmSuite .nm-swatch{width:21px;height:21px;padding:0;border:2px solid var(--panel3);border-radius:50%;background:var(--swatch);cursor:pointer;box-shadow:0 1px 3px rgba(0,0,0,.16)}\n"+
"#nmSuite .nm-swatch[aria-pressed=true]{outline:2px solid var(--accent);outline-offset:2px}\n"+
"body.paper #nmSuite{background:rgba(24,23,21,.43);backdrop-filter:blur(3px)}\n"+
"body.paper #nmSuite .nmw{box-shadow:0 14px 34px rgba(35,32,26,.15);border-color:rgba(48,44,36,.13)}\n"+
"body.paper #nmSuite .nmc,body.paper #nmSuite .nmr{box-shadow:0 2px 7px rgba(42,38,31,.05);border-color:rgba(65,61,53,.11)}\n"+
"body.paper #nmSuite .nmbtn{box-shadow:none}\n"+
"body.paper #nmSuite .nmfield,body.paper #nmSuite .nmarea{box-shadow:inset 0 1px 2px rgba(42,38,31,.035)}\n"+
"body.paper #nmSuiteLaunch{box-shadow:0 3px 10px rgba(42,38,31,.10)}\n"+
"@media(max-width:700px){#nmSuite .nmn .nmbrand{display:flex!important;flex:0 0 auto;margin:0 7px 0 0;padding:4px 10px 4px 3px;border:0;border-right:1px solid var(--line)}#nmSuite .nmbrand-copy small{display:none}#nmSuiteLaunch{top:auto;bottom:70px;right:12px}}\n";
document.head.append(style);style.textContent += "\n/* NeoMark v13 · Suite surface alignment */\n#nmSuiteLaunch{border-radius:12px;box-shadow:var(--shadow-sm);background:var(--panel3);border-color:var(--line2)}\n#nmSuite .nmw{border-radius:20px;box-shadow:var(--shadow);border-color:var(--line2)}\n#nmSuite .nmn{background:var(--panel2)}\n#nmSuite .nmm{background:var(--panel)}\n#nmSuite .nmh{border-bottom-color:var(--line);background:var(--panel)}\n#nmSuite .nmc,#nmSuite .nmr{background:var(--panel2);border-color:var(--line);border-radius:12px;box-shadow:var(--shadow-sm)}\n#nmSuite .nmbtn{background:var(--panel3);border-color:var(--line);border-radius:9px;box-shadow:var(--shadow-sm);color:var(--text2)}\n#nmSuite .nmbtn:hover{border-color:var(--accentLine);color:var(--accent)}\n#nmSuite .nmbtn.primary{background:var(--accent);border-color:var(--accent);color:var(--accent-fg)}\n#nmSuite .nmfield,#nmSuite .nmarea{background:var(--bg);border-color:var(--line);border-radius:9px;box-shadow:var(--inset-sm);color:var(--text)}\n#nmSuite .nmtwrap{border-color:var(--line);border-radius:11px;box-shadow:var(--inset-sm)}\n#nmSuite .nmt td{border-color:var(--line)}\n#nmSuite .nmr.warn{border-left-color:var(--warn)}\n#nmSuite .nmr.error{border-left-color:var(--danger)}\n#nmSuite .nmr.ok{border-left-color:var(--ok)}\n#nmCommand>div{background:var(--panel3);border-color:var(--line2);border-radius:14px;box-shadow:var(--shadow)}\n#nmCommand button:hover,#nmCommand button:focus{background:var(--accentSoft);color:var(--accent)}\n@media(prefers-reduced-motion:reduce){#nmSuite *,#nmCommand *{transition-duration:.01ms!important}}\n";
style.textContent += "\n/* Functional Suite pass · navigation, outline and action feedback */\n#nmSuite .nmw{grid-template-columns:202px minmax(0,1fr);border-radius:20px}\n#nmSuite .nmn{padding:14px 10px}\n#nmSuite .nmn b{padding:12px 10px 18px;font:700 10px var(--mono);letter-spacing:.12em;color:var(--text)}\n#nmSuite .nmn button{display:flex;align-items:center;gap:8px;min-height:36px;margin:2px 0;padding:8px 10px;border-radius:9px;text-align:left;font:600 11px var(--font)}\n#nmSuite .nmn button.active{background:var(--accentSoft);border-color:var(--accentLine);color:var(--accent);box-shadow:var(--inset-sm)}\n#nmSuite .nmh{min-height:54px}#nmSuite .nmh #nmTitle{letter-spacing:.1em}\n#nmSuite .nmb{padding:22px clamp(14px,2.2vw,26px)}#nmSuite .nmp{max-width:1000px}\n#nmSuite .nmp h2{font-size:21px;letter-spacing:-.025em}#nmSuite .nms{font-size:11px;line-height:1.55;max-width:680px}\n#nmSuite .nmc,#nmSuite .nmr{font-size:12px;line-height:1.5}#nmSuite .nmc h3{font:700 10px var(--mono);letter-spacing:.08em;color:var(--text2)}\n#nmSuite .nmsv{font-size:25px}#nmSuite .nmrow{align-items:center}#nmSuite .nmrow .nmfield{flex:1;min-width:160px}\n#nmSuite .nmbtn{min-height:32px;font-size:10px;font-weight:600}#nmSuite .nmbtn:active{transform:translateY(1px);box-shadow:var(--inset-sm)}\n#nmSuite .nmbtn.danger{color:var(--danger);border-color:color-mix(in srgb,var(--danger) 30%,transparent)}\n#nmSuite .nmhint{margin:8px 0 12px;color:var(--muted);font-size:10px;line-height:1.5}\n#nmSuite .nmmap-tools{display:flex;align-items:center;gap:12px;margin:12px 0}\n#nmSuite .nmmap-tools .nmfield{flex:1;min-width:0}#nmSuite .nmmap-meta{color:var(--muted);font:10px var(--mono);white-space:nowrap}\n#nmSuite .nmmap-item{display:grid;grid-template-columns:minmax(0,1fr) auto;align-items:center;gap:10px;padding:10px 12px;border:1px solid var(--line);border-radius:11px;background:var(--panel2)}\n#nmSuite .nmmap-heading{display:grid;grid-template-columns:34px minmax(0,1fr) auto;align-items:center;gap:9px;min-width:0}\n#nmSuite .nmmap-level{display:grid;place-items:center;width:30px;height:26px;border-radius:7px;background:var(--accentSoft);color:var(--accent);font:700 10px var(--mono)}\n#nmSuite .nmmap-name{min-width:0;overflow-wrap:anywhere;color:var(--text);font-size:11px;font-weight:600}\n#nmSuite .nmmap-heading small{color:var(--muted);font:9px var(--mono)}#nmSuite .nmmap-actions{display:flex;gap:5px}\n#nmSuite .nmmap-actions .nmbtn{min-height:28px;padding:5px 8px}#nmSuite .nm-empty{padding:16px;color:var(--muted);border-style:dashed}\n#nmSuite .nmissue-copy{display:grid;gap:3px;min-width:0;flex:1}#nmSuite #nmIssues .nmr{display:flex;align-items:center;gap:10px}\n#nmSuite #nmIssues small{overflow-wrap:anywhere}#nmSuite .nm-library-row{display:flex;align-items:center;justify-content:space-between;gap:12px}\n#nmSuite .nm-library-copy{min-width:0;display:grid;gap:3px}#nmSuite .nm-library-copy b{overflow-wrap:anywhere}\n#nmSuite .nmt thead{background:var(--panel3);font-weight:700}#nmSuite .nmt td{min-width:130px}\n#nmSuite .nmt input{min-width:110px;padding:5px 3px}#nmSuite .nmt input:focus{background:var(--accentSofter);outline:1px solid var(--accentLine)}\n#nmSuite .nmarea{min-height:190px;line-height:1.55}#nmCommand .nmcmd-empty{padding:12px;color:var(--muted);font-size:11px}\n@media(max-width:700px){\n #nmSuite .nmw{grid-template-columns:1fr;grid-template-rows:auto minmax(0,1fr)}\n #nmSuite .nmn{gap:4px}#nmSuite .nmn button{flex:0 0 auto;width:auto}\n #nmSuite .nmmap-item{grid-template-columns:1fr;gap:8px}#nmSuite .nmmap-actions{justify-content:flex-end}\n #nmSuite .nmmap-tools{align-items:stretch;flex-direction:column;gap:6px}\n #nmSuite #nmIssues .nmr{align-items:flex-start;flex-direction:column}\n}\n";
const nmSuiteLauncher='<button id="nmSuiteLaunch" class="nm-launch-button" title="Open nmSuite · document tools · Ctrl+Shift+P" aria-label="Open nmSuite document tools"><span class="nm-launch-icon">◈</span><span class="nm-launch-name">nmSuite</span><span class="nm-launch-tag">TOOLS</span></button>';
const nmThemeButton=document.querySelector('#themeBtn');
if(nmThemeButton)nmThemeButton.insertAdjacentHTML('afterend',nmSuiteLauncher);else document.querySelector('.topActions')?.insertAdjacentHTML('afterbegin',nmSuiteLauncher);
document.body.insertAdjacentHTML('beforeend','<div id="nmSuite"><div class="nmw"><nav class="nmn"><b class="nmbrand"><span class="nmbrand-glyph">◈</span><span class="nmbrand-copy"><strong>nmSuite</strong><small>DOCUMENT TOOLS</small></span></b><button class="active" data-page="overview">Overview</button><button data-page="inspect">Inspector</button><button data-page="table">Table Studio</button><button data-page="map">Document Map</button><button data-page="versions">Versions</button><button data-page="snippets">Snippets</button><button data-page="assets">Assets</button><button data-page="library">Library</button><button data-page="export">Export</button></nav><section class="nmm"><header class="nmh"><span id="nmTitle">OVERVIEW</span><span><button class="nmbtn" id="nmRead">READ</button> <button class="nmbtn" id="nmFocus">FOCUS</button> <button class="nmbtn" id="nmClose">CLOSE ×</button></span></header><div class="nmb"><section class="nmp active" data-view="overview"><h2>Document workspace</h2><p class="nms">Write / Inspect / Manage / Publish</p><div class="nmg"><div class="nmc"><h3>HEURISTIC CHECK</h3><div class="nmsv" id="nmHealth">—</div><p id="nmHealthText">A quick heuristic, not a full document validation.</p><button class="nmbtn primary" data-go="inspect">Run inspector</button></div><div class="nmc"><h3>DOCUMENT MAP</h3><div class="nmsv" id="nmHeadCount">0</div><p>Detected sections.</p><button class="nmbtn" data-go="map">Open map</button></div><div class="nmc"><h3>LOCAL HISTORY</h3><div class="nmsv" id="nmVersionCount">0</div><p>Snapshots stored in IndexedDB.</p><button class="nmbtn" data-go="versions">Versions</button></div><div class="nmc"><h3>QUICK INSERT</h3><div class="nmrow"><button class="nmbtn" id="nmCallout">Callout</button><button class="nmbtn" id="nmMermaid">Mermaid</button><button class="nmbtn" id="nmMath">Math</button><button class="nmbtn" id="nmBackup">Backup</button></div></div><div class="nmc nm-accent-card"><h3>ACCENT COLOR</h3><p>Customize the interface highlight color. It updates focus states, active controls and visual emphasis.</p><div class="nm-accent-controls"><label class="nm-accent-custom" for="nmAccentPicker"><span>Custom</span><input id="nmAccentPicker" type="color" value="#6c63ff" aria-label="Choose custom accent color"></label><div class="nm-accent-swatches"><button type="button" class="nm-swatch" style="--swatch:#6c63ff" data-accent-value="#6c63ff" aria-label="Violet accent" title="Violet" aria-pressed="false"></button><button type="button" class="nm-swatch" style="--swatch:#477bff" data-accent-value="#477bff" aria-label="Cobalt accent" title="Cobalt" aria-pressed="false"></button><button type="button" class="nm-swatch" style="--swatch:#26b9c9" data-accent-value="#26b9c9" aria-label="Cyan accent" title="Cyan" aria-pressed="false"></button><button type="button" class="nm-swatch" style="--swatch:#d58a45" data-accent-value="#d58a45" aria-label="Amber accent" title="Amber" aria-pressed="false"></button><button type="button" class="nm-swatch" style="--swatch:#a2b455" data-accent-value="#a2b455" aria-label="Olive accent" title="Olive" aria-pressed="false"></button><button type="button" class="nm-swatch" style="--swatch:#cf759a" data-accent-value="#cf759a" aria-label="Rose accent" title="Rose" aria-pressed="false"></button></div></div></div></div></section><section class="nmp" data-view="inspect"><h2>Document Inspector</h2><p class="nms">Heading hierarchy, duplicates, links, unsafe URLs and code fences.</p><button class="nmbtn primary" id="nmRun">Analyze document</button><div id="nmIssues" class="nmlist" style="margin-top:12px"></div></section><section class="nmp" data-view="table"><h2>Table Studio</h2><p class="nms">Edit Markdown tables in a grid and sync them to source.</p><div class="nmrow"><select id="nmTableSelect" class="nmfield" aria-label="Choose a table"></select><button class="nmbtn" id="nmAddRow">+ Row</button><button class="nmbtn" id="nmAddCol">+ Column</button><button class="nmbtn primary" id="nmApply">Apply to document</button></div><p class="nmhint" id="nmTableMeta">Detects Markdown pipe tables and preserves column alignment.</p><div id="nmGrid" class="nmtwrap"></div></section><section class="nmp" data-view="map"><h2>Document Map</h2><p class="nms">Navigate the document by heading. Jump to source or rendered preview.</p><div class="nmmap-tools"><input id="nmMapSearch" class="nmfield" placeholder="Filter headings…" aria-label="Filter document headings"><span id="nmMapMeta" class="nmmap-meta"></span></div><div id="nmMap" class="nmlist"></div></section><section class="nmp" data-view="versions"><h2>Version history</h2><p class="nms">Local restore points. Restoring a snapshot first creates an automatic safety snapshot.</p><button class="nmbtn primary" id="nmSnapshot">Create snapshot</button><div id="nmVersions" class="nmlist" style="margin:12px 0"></div><textarea id="nmDiff" class="nmarea" placeholder="Diff output…" readonly></textarea></section><section class="nmp" data-view="snippets"><h2>Snippet Library</h2><p class="nms">Reusable blocks inserted at the cursor.</p><div id="nmSnippets" class="nmg"></div><div class="nmrow"><input id="nmSnippetName" class="nmfield" placeholder="Snippet name"><button class="nmbtn" id="nmSaveSnippet">Save selection</button></div></section><section class="nmp" data-view="assets"><h2>Asset Manager</h2><p class="nms">Import images into IndexedDB. 2 MB maximum per file.</p><input id="nmAssetInput" type="file" accept="image/*" multiple class="nmfield"><div id="nmAssets" class="nmg" style="margin-top:12px"></div></section><section class="nmp" data-view="library"><h2>Document Library</h2><p class="nms">Search the existing NeoMark local library.</p><input id="nmLibSearch" class="nmfield" placeholder="Search…"><p class="nmhint" id="nmLibraryMeta">Saved documents from the current local workspace.</p><div id="nmLibrary" class="nmlist" style="margin-top:12px"></div></section><section class="nmp" data-view="export"><h2>Export Studio</h2><p class="nms">Portable deliverables from the current document.</p><div class="nmg"><div class="nmc"><h3>Standalone HTML</h3><p>HTML with embedded document styles.</p><button class="nmbtn primary" id="nmHtml">Export HTML</button></div><div class="nmc"><h3>Print / PDF</h3><p>Print-ready document. Save as PDF in browser dialog.</p><button class="nmbtn" id="nmPrint">Print</button></div><div class="nmc"><h3>Workspace backup</h3><p>Documents, snapshots, snippets and assets.</p><button class="nmbtn" id="nmBackup2">Download backup</button></div><div class="nmc"><h3>Markdown</h3><p>Download current source.</p><button class="nmbtn" id="nmMd">Export Markdown</button></div></div></section></div></section></div></div><div id="nmCommand" class="nmcmd"><div><input id="nmCommandInput" placeholder="Search commands… Ctrl+Shift+P / Esc"><div id="nmCommandList"></div></div></div>');
window.NeoMarkI18n?.apply(window.NeoMarkI18n.lang||'es');
function show(p){$$('[data-page]').forEach(b=>b.classList.toggle('active',b.dataset.page===p));$$('[data-view]').forEach(b=>b.classList.toggle('active',b.dataset.view===p));$('#nmTitle').textContent=p.toUpperCase();$('#nmSuite').classList.add('open');({inspect:inspect,table:loadTables,map:mapBuild,versions:renderVersions,snippets:renderSnippets,assets:renderAssets,library:renderLibrary}[p]||(()=>{}))();overview()}
function overview(){const t=doc().text;$('#nmHeadCount').textContent=getHeadings(t).length;all('snapshots').then(a=>$('#nmVersionCount').textContent=a.filter(x=>x.name===doc().name).length).catch(()=>{})}
function lineOffset(text,line){
 const lines=String(text||'').split('\n');let p=0;
 for(let i=0;i<Math.max(0,line-1)&&i<lines.length;i++)p+=lines[i].length+1;
 return p;
}
function inspect(){
 const t=doc().text,lines=t.split('\n'),issues=[],headings=getHeadings(t),links=[...t.matchAll(/!?\[[^\]]*\]\(([^)]*)\)/g)];
 const seen=new Map();let previousLevel=0,openFence=null,openFenceLine=0;
 const tick=String.fromCharCode(96),fenceRE=new RegExp('^\\s*('+tick+'{3,}|~{3,})');
 lines.forEach((line,i)=>{
  const fm=line.match(fenceRE);
  if(fm){
   if(!openFence){openFence={char:fm[1][0],size:fm[1].length};openFenceLine=i+1}
   else if(openFence.char===fm[1][0]&&fm[1].length>=openFence.size)openFence=null;
  }
  if(/^#{1,6}\s*$/.test(line))issues.push({severity:'error',title:'Empty heading',detail:'A heading marker has no text.',line:i+1,start:lineOffset(t,i+1),end:lineOffset(t,i+1)+line.length});
  if(line.length>240)issues.push({severity:'warn',title:'Long source line',detail:line.length+' characters. Consider wrapping prose or using a code block.',line:i+1,start:lineOffset(t,i+1),end:lineOffset(t,i+1)+line.length});
 });
 headings.forEach(h=>{
  if(previousLevel&&h.level>previousLevel+1)issues.push({severity:'warn',title:'Heading hierarchy jump',detail:'H'+previousLevel+' jumps to H'+h.level+'.',line:h.line,start:h.start,end:h.end});
  previousLevel=h.level;
  const key=h.text.toLowerCase().trim();
  if(seen.has(key))issues.push({severity:'warn',title:'Duplicate heading',detail:'Repeated heading: '+h.text,line:h.line,start:h.start,end:h.end});
  else seen.set(key,h.line);
 });
 links.forEach(m=>{
  const raw=m[1].trim(),line=t.slice(0,m.index).split('\n').length;
  if(!raw||raw==='#')issues.push({severity:'warn',title:'Empty link destination',detail:'A Markdown link or image has no usable destination.',line,start:m.index,end:m.index+m[0].length});
  else if(/^(?:javascript|vbscript|file):|^data:text\/html/i.test(raw))issues.push({severity:'error',title:'Unsafe URL scheme',detail:raw.slice(0,120),line,start:m.index,end:m.index+m[0].length});
 });
 if(openFence)issues.push({severity:'error',title:'Unclosed code fence',detail:'Fence opened with '+openFence.size+' '+(openFence.char==='~'?'tildes':'backticks')+'.',line:openFenceLine,start:lineOffset(t,openFenceLine),end:lineOffset(t,openFenceLine)+lines[openFenceLine-1].length});
 const errors=issues.filter(x=>x.severity==='error').length,warnings=issues.filter(x=>x.severity==='warn').length,score=Math.max(0,100-errors*18-warnings*6);
 $('#nmHealth').textContent=score+'/100';
 $('#nmHealthText').textContent='Heuristic indicator · '+errors+' errors · '+warnings+' warnings · '+headings.length+' headings · '+links.length+' links';
 $('#nmIssues').innerHTML=issues.map((x,i)=>'<div class="nmr '+x.severity+'"><div class="nmissue-copy"><b>'+esc(x.title)+'</b><small>'+esc(x.detail)+' · line '+x.line+'</small></div><button class="nmbtn" data-issue="'+i+'">Go to line '+x.line+'</button></div>').join('')||'<div class="nmr ok"><b>No findings from the current checks.</b><small>This is a lightweight source check, not a complete Markdown or HTML validator.</small></div>';
 $$('#nmIssues [data-issue]').forEach(b=>b.onclick=()=>{const x=issues[Number(b.dataset.issue)];if(x)jumpToRange(x.start,x.end,x.line)});
}
function getHeadings(text){
 const lines=String(text||'').split('\n'),out=[],tick=String.fromCharCode(96);
 const fenceRE=new RegExp('^\\s*('+tick+'{3,}|~{3,})');let fenceChar='',fenceSize=0,offset=0;
 for(let i=0;i<lines.length;i++){
  const line=lines[i],fm=line.match(fenceRE);
  if(fenceChar){if(fm&&fm[1][0]===fenceChar&&fm[1].length>=fenceSize){fenceChar='';fenceSize=0}offset+=line.length+1;continue}
  if(fm){fenceChar=fm[1][0];fenceSize=fm[1].length;offset+=line.length+1;continue}
  const m=line.match(/^\s*(#{1,6})[ \t]+(.+?)\s*#*\s*$/);
  if(m)out.push({index:out.length,line:i+1,start:offset,end:offset+line.length,level:m[1].length,text:m[2].trim()});
  offset+=line.length+1;
 }
 return out;
}
function jumpToRange(start,end,line){
 const editButton=$('.modeBtn[data-mode="edit"]')||$('.mobileBtn[data-mobile-mode="edit"]');if(editButton)editButton.click();
 $('#nmSuite').classList.remove('open');
 requestAnimationFrame(()=>{
  const lineHeight=parseFloat(getComputedStyle(ed).lineHeight)||21.45;
  ed.focus();ed.setSelectionRange(Math.max(0,start),Math.max(0,end));
  ed.scrollTop=Math.max(0,((Number(line)||1)-3)*lineHeight);
  const gutter=$('#gutter');if(gutter)gutter.scrollTop=ed.scrollTop;
 });
}
function jumpPreview(index){
 const headings=$$('#previewInner h1,#previewInner h2,#previewInner h3,#previewInner h4,#previewInner h5,#previewInner h6'),target=headings[index];
 if(!target){toast('That heading is not present in the rendered preview.');return}
 const viewButton=$('.modeBtn[data-mode="view"]')||$('.mobileBtn[data-mobile-mode="view"]');if(viewButton)viewButton.click();
 $('#nmSuite').classList.remove('open');requestAnimationFrame(()=>target.scrollIntoView({behavior:'smooth',block:'start'}));
}
function renderMapList(){
 const q=($('#nmMapSearch')?.value||'').trim().toLowerCase(),matches=state.mapHeadings.filter(x=>x.text.toLowerCase().includes(q));
 $('#nmMapMeta').textContent=matches.length+' / '+state.mapHeadings.length+' headings';
 $('#nmMap').innerHTML=matches.map(x=>'<div class="nmmap-item"><div class="nmmap-heading"><span class="nmmap-level">H'+x.level+'</span><span class="nmmap-name">'+esc(x.text)+'</span><small>LINE '+x.line+'</small></div><div class="nmmap-actions"><button class="nmbtn" data-map-source="'+x.index+'">Source</button><button class="nmbtn" data-map-preview="'+x.index+'">Preview</button></div></div>').join('')||'<div class="nmr nm-empty">'+(state.mapHeadings.length?'No headings match this filter.':'No Markdown headings found. Add #, ## or ### headings to build the outline.')+'</div>';
 $$('#nmMap [data-map-source]').forEach(b=>b.onclick=()=>{const x=state.mapHeadings[Number(b.dataset.mapSource)];if(x)jumpToRange(x.start,x.end,x.line)});
 $$('#nmMap [data-map-preview]').forEach(b=>b.onclick=()=>jumpPreview(Number(b.dataset.mapPreview)));
}
function mapBuild(){state.mapHeadings=getHeadings(doc().text);$('#nmMapSearch').value='';renderMapList();}
function split(s){return s.trim().replace(/^\|/,'').replace(/\|$/,'').split(/(?<!\\)\|/).map(x=>x.replace(/\\\|/g,'|').trim())}
function parseTables(){
 const L=doc().text.split('\n'),a=[],tick=String.fromCharCode(96),fenceRE=new RegExp('^\\s*('+tick+'{3,}|~{3,})');let fenceChar='',fenceSize=0;
 const isSeparator=line=>{if(!line||!line.includes('|'))return false;const cells=split(line);return cells.length>0&&cells.every(c=>/^:?-{3,}:?$/.test(c.replace(/\s/g,'')))};
 for(let i=0;i<L.length;i++){
  const fm=L[i].match(fenceRE);
  if(fenceChar){if(fm&&fm[1][0]===fenceChar&&fm[1].length>=fenceSize){fenceChar='';fenceSize=0}continue}
  if(fm){fenceChar=fm[1][0];fenceSize=fm[1].length;continue}
  if(!L[i].includes('|')||i+1>=L.length||!isSeparator(L[i+1]))continue;
  const header=split(L[i]),separators=split(L[i+1]),alignment=separators.map(c=>{c=c.replace(/\s/g,'');return c.startsWith(':')&&c.endsWith(':')?':---:':c.startsWith(':')?':---':c.endsWith(':')?'---:':'---'});
  const rows=[header];let k=i+2;
  while(k<L.length&&L[k].trim()&&L[k].includes('|')&&!fenceRE.test(L[k])){rows.push(split(L[k]));k++}
  a.push({start:i,end:k,rows,alignment});i=k-1;
 }
 return a;
}
function loadTables(){
 state.tables=parseTables();
 $('#nmTableSelect').innerHTML=state.tables.map((x,i)=>'<option value="'+i+'">Table '+(i+1)+' · '+x.rows.length+' rows</option>').join('')||'<option value="">No tables found</option>';
 state.tableIndex=0;renderTable();
}
function renderTable(){
 const t=state.tables[state.tableIndex];
 if(!t){tableRows=[];state.tableAlignment=[];$('#nmGrid').textContent='No Markdown pipe tables found in this document.';$('#nmTableMeta').textContent='Add a table in Markdown to edit it here.';return}
 const width=Math.max(1,...t.rows.map(x=>x.length));
 tableRows=t.rows.map(r=>Array.from({length:width},(_,i)=>r[i]||''));state.tableAlignment=Array.from({length:width},(_,i)=>t.alignment[i]||'---');
 $('#nmTableMeta').textContent=t.rows.length+' rows · '+width+' columns · alignment preserved';drawGrid();
}
function drawGrid(){
 $('#nmGrid').innerHTML='<table class="nmt"><thead><tr>'+tableRows[0].map((v,x)=>'<td><input aria-label="Header column '+(x+1)+'" data-y="0" data-x="'+x+'" value="'+esc(v)+'"></td>').join('')+'</tr></thead><tbody>'+tableRows.slice(1).map((r,ri)=>'<tr>'+r.map((v,x)=>'<td><input aria-label="Row '+(ri+2)+', column '+(x+1)+'" data-y="'+(ri+1)+'" data-x="'+x+'" value="'+esc(v)+'"></td>').join('')+'</tr>').join('')+'</tbody></table>';
 $$('#nmGrid input').forEach(i=>i.oninput=()=>tableRows[Number(i.dataset.y)][Number(i.dataset.x)]=i.value);
}
function applyTable(){
 const t=state.tables[state.tableIndex];if(!t||!tableRows.length)return;
 const n=Math.max(1,...tableRows.map(r=>r.length)),rows=tableRows.map(r=>Array.from({length:n},(_,i)=>(r[i]||'').replace(/\|/g,'\\|'))),align=Array.from({length:n},(_,i)=>state.tableAlignment[i]||'---');
 const out=[rows[0],align,...rows.slice(1)].map(r=>'| '+r.join(' | ')+' |').join('\n'),L=doc().text.split('\n');L.splice(t.start,t.end-t.start,out);
 ed.value=L.join('\n');ed.dispatchEvent(new Event('input',{bubbles:true}));loadTables();toast('Table updated in the document.');
}
async function snapshot(){await put('snapshots',{name:doc().name,text:doc().text,created:new Date().toISOString()});renderVersions();overview();toast('Snapshot saved')}
function diff(a,b){
 const A=String(a||'').split('\n'),B=String(b||'').split('\n'),n=A.length,m=B.length;
 let prefix=0;while(prefix<n&&prefix<m&&A[prefix]===B[prefix])prefix++;
 let suffix=0;while(suffix<n-prefix&&suffix<m-prefix&&A[n-1-suffix]===B[m-1-suffix])suffix++;
 if(prefix===n&&prefix===m)return 'No differences.';
 const out=[];for(let i=Math.max(0,prefix-2);i<prefix;i++)out.push('  '+A[i]);
 if(n*m>250000){out.push('@@ changed region (large-document fallback) @@');for(let i=prefix;i<n-suffix;i++)out.push('- '+A[i]);for(let i=prefix;i<m-suffix;i++)out.push('+ '+B[i])}
 else{
  const dp=Array.from({length:n+1},()=>new Uint32Array(m+1));
  for(let i=n-1;i>=prefix;i--)for(let j=m-1;j>=prefix;j--)dp[i][j]=A[i]===B[j]?dp[i+1][j+1]+1:Math.max(dp[i+1][j],dp[i][j+1]);
  let i=prefix,j=prefix;
  while(i<n-suffix||j<m-suffix){
   if(i<n-suffix&&j<m-suffix&&A[i]===B[j]){out.push('  '+A[i]);i++;j++}
   else if(i<n-suffix&&(j>=m-suffix||dp[i+1][j]>=dp[i][j+1])){out.push('- '+A[i]);i++}
   else if(j<m-suffix){out.push('+ '+B[j]);j++}
  }
 }
 if(suffix){out.push('  …');for(let i=n-suffix;i<n;i++)out.push('  '+A[i])}
 return out.join('\n');
}
async function renderVersions(){
 const a=(await all('snapshots')).filter(x=>x.name===doc().name).sort((x,y)=>y.id-x.id);
 $('#nmVersions').innerHTML=a.map(x=>'<div class="nmr"><div><b>'+esc(x.label||new Date(x.created).toLocaleString())+'</b><small>'+new Date(x.created).toLocaleString()+' · '+x.text.length.toLocaleString()+' chars</small></div><div class="nmrow"><button class="nmbtn" data-restore="'+x.id+'">Restore</button><button class="nmbtn" data-diff="'+x.id+'">Compare</button><button class="nmbtn danger" data-delete="'+x.id+'">Delete</button></div></div>').join('')||'<div class="nmr nm-empty">No snapshots for this document yet.</div>';
 $$('#nmVersions [data-restore]').forEach(b=>b.onclick=async()=>{
  const x=a.find(x=>x.id===Number(b.dataset.restore));if(!x)return;
  if(!confirm('Restore this snapshot? NeoMark will first save the current document as a safety snapshot.'))return;
  await put('snapshots',{name:doc().name,text:doc().text,created:new Date().toISOString(),label:'Safety snapshot before restore'});
  ed.value=x.text;ed.dispatchEvent(new Event('input',{bubbles:true}));await snapshotRefresh();toast('Snapshot restored. Previous state saved.');
 });
 $$('#nmVersions [data-diff]').forEach(b=>b.onclick=()=>{const x=a.find(x=>x.id===Number(b.dataset.diff));if(x)$('#nmDiff').value=diff(x.text,doc().text)});
 $$('#nmVersions [data-delete]').forEach(b=>b.onclick=async()=>{if(!confirm('Delete this snapshot? The document itself will not be changed.'))return;await del('snapshots',Number(b.dataset.delete));renderVersions();overview()});
}
async function snapshotRefresh(){await renderVersions();overview();}
function snippets(){return read('neomark_v12_snippets',defaults)}
function renderSnippets(){$('#nmSnippets').innerHTML=snippets().map((x,i)=>'<div class="nmc"><h3>'+esc(x[0])+'</h3><p>'+esc(x[1].slice(0,90))+'</p><button class="nmbtn" data-snippet="'+i+'">Insert</button></div>').join('');$$('[data-snippet]').forEach(b=>b.onclick=()=>{insert(snippets()[+b.dataset.snippet][1]);$('#nmSuite').classList.remove('open')})}
async function renderAssets(){const a=await all('assets');$('#nmAssets').innerHTML=a.map(x=>'<div class="nmc"><img src="'+x.data+'" style="width:100%;height:100px;object-fit:contain"><p>'+esc(x.name)+'</p><button class="nmbtn" data-asset="'+x.id+'">Insert</button> <button class="nmbtn" data-assetdel="'+x.id+'">Delete</button></div>').join('')||'No assets';$$('[data-asset]').forEach(b=>b.onclick=()=>{const x=a.find(x=>x.id===+b.dataset.asset);insert('!['+x.name+']('+x.data+')');$('#nmSuite').classList.remove('open')});$$('[data-assetdel]').forEach(b=>b.onclick=async()=>{await del('assets',+b.dataset.asset);renderAssets()})}
async function addAssets(files){for(const f of files){if(!f.type.startsWith('image/'))continue;if(f.size>2*1024*1024){toast('Skipped '+f.name+': max 2 MB');continue}const data=await new Promise(r=>{const x=new FileReader();x.onload=()=>r(x.result);x.readAsDataURL(f)});await put('assets',{name:f.name,size:f.size,data})}renderAssets()}
function openLibraryEntry(entry){
 const name=entry[0],file=entry[1]||{},existing=$$('.fileItem').find(x=>x.dataset.file===name);
 if(existing){existing.click();$('#nmSuite').classList.remove('open');toast('Opened '+name);return}
 $('#newBtn').click();const nameInput=$('#fileNameInput');nameInput.value=name;nameInput.dispatchEvent(new Event('blur'));
 ed.value=String(file.content||'');ed.dispatchEvent(new Event('input',{bubbles:true}));
 $('#nmSuite').classList.remove('open');toast('Opened a copy of '+name+' in the workspace.');
}
function renderLibrary(){
 const data=read('neomark_session',read('neomark_v11',{})),q=($('#nmLibSearch').value||'').trim().toLowerCase();
 const entries=Object.entries(data.files||{}).filter(([n,f])=>(n+' '+(f.content||'')).toLowerCase().includes(q)).sort((a,b)=>a[0].localeCompare(b[0]));
 $('#nmLibraryMeta').textContent=entries.length+' saved documents · '+Object.keys(data.files||{}).length+' total';
 $('#nmLibrary').innerHTML=entries.map((entry,i)=>'<div class="nmr nm-library-row"><div class="nm-library-copy"><b>'+esc(entry[0])+'</b><small>'+(entry[1].content||'').length.toLocaleString()+' characters</small></div><button class="nmbtn" data-library-open="'+i+'">Open</button></div>').join('')||'<div class="nmr nm-empty">No saved documents match this search.</div>';
 $$('#nmLibrary [data-library-open]').forEach(b=>b.onclick=()=>openLibraryEntry(entries[Number(b.dataset.libraryOpen)]));
}
async function backup(){const data={app:'NeoMark',version:'13.2.4',created:new Date().toISOString(),library:read('neomark_v11',{}),snippets:snippets(),snapshots:await all('snapshots'),assets:await all('assets')};dl('neomark-backup.json',JSON.stringify(data,null,2),'application/json')}
function exportHtml(){
 const source=$('#previewInner').cloneNode(true);source.querySelectorAll('.copyCode').forEach(b=>b.remove());
 const body=source.innerHTML,title=esc(doc().name.replace(/\.md$/i,''));
 const css='*{box-sizing:border-box}body{max-width:1000px;margin:40px auto;padding:0 24px;font:16px/1.72 system-ui,sans-serif;color:#242832;background:#fff}article{overflow-wrap:anywhere}h1,h2,h3{line-height:1.2}table{display:block;max-width:100%;overflow-x:auto;border-collapse:collapse;margin:1.2em 0}td,th{border:1px solid #cbd0d8;padding:8px;text-align:left}th{background:#f1f3f6}pre{overflow:auto;background:#f2f4f7;padding:16px;border-radius:8px}code{font-family:ui-monospace,monospace}img,video{max-width:100%;height:auto}blockquote{border-left:3px solid #6c63ff;padding:.5em 1em;margin:1em 0;background:#f5f4ff}a{color:#5147c8}';
 const html='<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>'+title+'</title><style>'+css+'</style></head><body><article>'+body+'</article></body></html>';
 dl(doc().name.replace(/\.md$/i,'')+'.html',html,'text/html');
}
function toggleRead(){document.body.classList.toggle('nm-read');document.body.classList.remove('nm-focus');$('#nmSuite').classList.remove('open')}
function toggleFocus(){document.body.classList.toggle('nm-focus');document.body.classList.remove('nm-read');$('#nmSuite').classList.remove('open')}
$('#nmSuiteLaunch').addEventListener('click',()=>{$('#nmSuite').classList.add('open');overview()});
const commands=[['New document',()=>$('#newBtn')?.click()],['Import document',()=>$('#loadBtn')?.click()],['Inspector',()=>show('inspect')],['Table Studio',()=>show('table')],['Document Map',()=>show('map')],['Versions',()=>show('versions')],['Snippets',()=>show('snippets')],['Assets',()=>show('assets')],['Export Studio',()=>show('export')],['Reading mode',toggleRead],['Focus mode',toggleFocus],['Toggle theme',()=>$('#themeBtn')?.click()],['Choose accent',()=>{const p=$('#nmAccentPicker');if(p?.showPicker)p.showPicker();else p?.click()}]];
function cmdRender(q){const a=commands.filter(x=>x[0].toLowerCase().includes(q.toLowerCase()));$('#nmCommandList').innerHTML=a.map(x=>'<button data-cmd="'+commands.indexOf(x)+'">'+esc(x[0])+'</button>').join('')||'<p class="nmcmd-empty">No matching commands.</p>';$$('[data-cmd]').forEach(b=>b.onclick=()=>{const x=commands[+b.dataset.cmd];$('#nmCommand').classList.remove('open');x[1]()})}
function cmdOpen(){$('#nmCommand').classList.add('open');$('#nmCommandInput').value='';cmdRender('');$('#nmCommandInput').focus()}
async function init(){db=await openDB();applyAccent(localStorage.getItem('neomark_accent')||'#6c63ff');$('#nmAccentPicker').oninput=e=>applyAccent(e.target.value,true);$$('#nmSuite [data-accent-value]').forEach(b=>b.onclick=()=>applyAccent(b.dataset.accentValue,true));$('#nmClose').onclick=()=>$('#nmSuite').classList.remove('open');$('#nmSuite').onclick=e=>{if(e.target.id==='nmSuite')$('#nmSuite').classList.remove('open')};$$('[data-page]').forEach(b=>b.onclick=()=>show(b.dataset.page));$$('[data-go]').forEach(b=>b.onclick=()=>show(b.dataset.go));$('#nmRun').onclick=inspect;$('#nmTableSelect').onchange=e=>{state.tableIndex=+e.target.value;renderTable()};$('#nmAddRow').onclick=()=>{if(tableRows.length){tableRows.push(Array(tableRows[0].length).fill(''));drawGrid()}};$('#nmAddCol').onclick=()=>{if(!tableRows.length)return;tableRows.forEach(r=>r.push(''));state.tableAlignment.push('---');drawGrid();$('#nmTableMeta').textContent=tableRows.length+' rows · '+tableRows[0].length+' columns · new column added'};$('#nmApply').onclick=applyTable;$('#nmSnapshot').onclick=snapshot;$('#nmSaveSnippet').onclick=()=>{const n=$('#nmSnippetName').value.trim(),s=ed.value.slice(ed.selectionStart,ed.selectionEnd);if(!n||!s)return toast('Select text and enter a name');const a=snippets();a.push([n,s]);write('neomark_v12_snippets',a);renderSnippets()};$('#nmAssetInput').onchange=async e=>{await addAssets(e.target.files);e.target.value=''};$('#nmLibSearch').oninput=renderLibrary;$('#nmMapSearch').oninput=renderMapList;$('#nmRead').onclick=toggleRead;$('#nmFocus').onclick=toggleFocus;$('#nmCallout').onclick=()=>insert('> [!NOTE]\n> Add your note here.\n');$('#nmMermaid').onclick=()=>insert('\n```mermaid\nflowchart TD\n A[Start] --> B[Process]\n B --> C[End]\n```\n');$('#nmMath').onclick=()=>insert('\n$$\nE = mc^2\n$$\n');$$('#nmBackup,#nmBackup2').forEach(b=>b.onclick=backup);$('#nmHtml').onclick=exportHtml;$('#nmPrint').onclick=()=>{ $('#nmSuite').classList.remove('open');const view=$('.modeBtn[data-mode="view"]')||$('.mobileBtn[data-mobile-mode="view"]');if(view)view.click();setTimeout(()=>window.print(),120)};$('#nmMd').onclick=()=>dl(doc().name,doc().text,'text/markdown');$('#nmCommandInput').oninput=e=>cmdRender(e.target.value);$('#nmCommandInput').onkeydown=e=>{if(e.key==='Enter')$('#nmCommandList button')?.click();if(e.key==='Escape')$('#nmCommand').classList.remove('open')};document.addEventListener('keydown',e=>{if((e.ctrlKey||e.metaKey)&&e.shiftKey&&e.key.toLowerCase()==='p'){e.preventDefault();cmdOpen()}if(e.key==='Escape'){$('#nmSuite').classList.remove('open');$('#nmCommand').classList.remove('open')}});overview()}
init().catch(e=>{console.error(e);toast('NeoMark Suite could not initialize')});
})();