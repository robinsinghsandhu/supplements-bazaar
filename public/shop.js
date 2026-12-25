'use strict';
const $=s=>document.querySelector(s), pop=$('#popup'), enhi=(a,b)=>hi?b:a;
const icon=id=>'<svg class="ic" aria-hidden="true"><use href="#'+id+'"/></svg>';
const clean=s=>String(s).replace(/[&<>"']/g,k=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[k]));
const normal=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s-]+/g,'');
const labels={All:'सभी',Gainers:'गेनर',Protein:'प्रोटीन',Wellness:'वेलनेस',Training:'ट्रेनिंग',Hydration:'हाइड्रेशन',Saved:'पसंदीदा'};
const selected = new Map();
let hi=false,saved=[],category='All',timer;
try{
 hi=localStorage.getItem('sb-lang')==='hi';
 const old=JSON.parse(localStorage.getItem('sb-favs')||'[]');
 saved=[...new Set(old.map(k=>Number.isInteger(k)?products[k]?.key:k).filter(k=>products.some(p=>p.key===k)))];
}catch{}
function notice(msg){clearTimeout(timer);$('#notice').textContent=msg;$('#notice').hidden=false;timer=setTimeout(()=>$('#notice').hidden=true,2600)}
function language(){
 document.documentElement.lang=hi?'hi':'en';
 document.querySelectorAll('[data-hi]').forEach(el=>{el.dataset.en??=el.textContent;el.textContent=enhi(el.dataset.en,el.dataset.hi)});
 $('#lang').textContent=enhi('हिन्दी','English');$('#lang').lang=enhi('hi','en');
 $('#search').placeholder=enhi('Search product or flavour','प्रोडक्ट या फ्लेवर खोजें');
 $('#search').setAttribute('aria-label',$('#search').placeholder);
 $('#address').textContent=contactEmail;$('#address').href='mailto:'+contactEmail;draw()
}
function picture(p,i){return p.views?.[selected.get(i)?.flavours||0]||p.file}
function shot(p,i=-1){return '<div class="shot '+(p.key==='gainer'?'mass':p.key==='pre'?'energy':'cleanpack')+'"><img src="'+clean(picture(p,i))+'" alt=""></div>'}
function extraInfo(p){
 const link=(url,a,b)=>'<a class="under" rel="noopener noreferrer" target="_blank" href="'+url+'">'+enhi(a,b)+'</a>';
 const info={
 gold:enhi('The brand lists its 20 g resin as an Ayurvedic proprietary medicine. Check the classification on your pack.','ब्रांड ने 20 ग्राम रेजिन को आयुर्वेदिक प्रोप्राइटरी औषधि बताया है। अपने पैक पर श्रेणी जाँचें।'),
 whey:enhi('Compare the batch on your pack with the batch in the report.','रिपोर्ट का बैच नंबर अपने पैक से मिलाएँ।'),
 bcaa:enhi('The 270 g pack lists 30 servings.','270 ग्राम के पैक में 30 सर्विंग लिखी हैं।'),
 creatine:enhi('The flavoured 300 g pack lists 85 servings.','फ्लेवर्ड 300 ग्राम के पैक पर 85 सर्विंग लिखी हैं।'),
 carnitine:enhi('Ask for a photo of the 450 ml bottle and its label.','450 मिली की बोतल और लेबल की तस्वीर माँगें।')
 };
 let links=[];
 if(p.source)links.push(link('https://www.kratoznutrition.com/'+p.source,'Brand details','ब्रांड की जानकारी'));
 if(p.key==='whey')links.push(link('https://www.kratoznutrition.com/lab-reports','Whey lab reports','व्हे की लैब रिपोर्ट'));
 return (info[p.key]?'<p class="sm">'+info[p.key]+'</p>':'')+(links.length?'<div class="row spaced">'+links.join('')+'</div>':'')
}
function fav(i){let p=products[i];return '<button data-fav="'+i+'" class="fave" aria-label="'+enhi('Save ','पसंद में रखें ')+clean(p.name)+'" aria-pressed="'+saved.includes(p.key)+'">'+icon('heart')+'</button>'}
function describe(p){
 const f=p.flavours||[],a=p.sizes||[];
 return clean([a.join(' / '),f.length?(f.length+enhi(' flavours',' फ्लेवर')):''].filter(Boolean).join(' · ')||enhi('See details','विवरण देखें'));
}
function draw(){
 const q=normal($('#search').value.trim());
 const cats=['All',...new Set(products.map(p=>p.cat)),'Saved'];
 if(category==='Saved'&&!saved.length&&q)$('#search').value='';
 $('#tabs').innerHTML=cats.map(c=>'<button class="'+(c===category?'active':'')+'" aria-pressed="'+(c===category)+'" data-cat="'+clean(c)+'">'+clean(enhi(c,labels[c]||c))+'</button>').join('');
 $('#count').textContent=saved.length;$('.saved').setAttribute('aria-label',enhi('Saved products, ','पसंदीदा प्रोडक्ट, ')+saved.length);
 const ids=products.map((_,i)=>i).filter(i=>{const p=products[i];return (category==='All'||category===p.cat||(category==='Saved'&&saved.includes(p.key)))&&normal(['kratoz',p.name,p.cat,p.tags,...p.sizes||[],...p.flavours||[]].join(' ')).includes(q)});
 $('#num').textContent=ids.length+enhi(' product'+(ids.length===1?'':'s'),' प्रोडक्ट');
 const featured=ids.filter(i=>products[i].file),others=ids.filter(i=>!products[i].file);
 $('#cards').innerHTML=featured.map(i=>{const p=products[i];return '<article><button class="item" data-id="'+i+'">'+shot(p)+'<div class="label">KRATOZ</div><div class="title">'+clean(p.name)+'</div><div class="sub">'+describe(p)+'</div></button>'+fav(i)+'</article>'}).join('');
 if(!ids.length)$('#cards').innerHTML='<div class="stack" style="grid-column:1/-1"><p>'+(category==='Saved'&&!saved.length?enhi('Tap a heart to save a product.','पसंदीदा प्रोडक्ट पर दिल दबाएँ।'):enhi('No matching products.','कोई प्रोडक्ट नहीं मिला।'))+'</p><div><button data-cat="All" class="btn red">'+enhi('Show all products','सभी देखें')+'</button></div></div>';
 $('#more').innerHTML=others.length?((featured.length?'<h3>'+enhi('More from KRATOZ','KRATOZ के अन्य प्रोडक्ट')+'</h3>':'')+'<div class="list">'+others.map(i=>{const p=products[i];return '<article><button class="entry" data-id="'+i+'"><b>'+clean(p.name)+'</b><span class="sub">'+describe(p)+'</span></button>'+fav(i)+'</article>'}).join('')+'</div>'):'';
}
function openPanel(title,html){
 pop.innerHTML='<div class="row between"><h2 id="popTitle">'+clean(title)+'</h2><button aria-label="'+enhi('Close','बंद करें')+'" class="close" data-act="close">×</button></div><div id="cardBody">'+html+'</div>';
 if(!pop.open)pop.showModal();pop.scrollTop=0;pop.querySelector('.close').focus()
}
function choices(title,items,prop,i){
 if(!items?.length)return '';
 const chosen=selected.get(i)?.[prop]||0;
 return '<div><p class="sm opt">'+title+'</p><div class="row chips">'+items.map((x,j)=>'<button data-option="'+prop+'" data-idx="'+i+'" data-v="'+j+'" aria-pressed="'+(j===chosen)+'" class="'+(j===chosen?'active':'')+'">'+clean(x)+'</button>').join('')+'</div></div>'
}
function details(i){
 const p=products[i],photo=p.file?'<button data-img="'+i+'" aria-label="'+enhi('View product photo','फोटो देखें')+'">'+shot(p,i)+'</button>':'';
 openPanel(p.name,'<div class="'+(photo?'columns':'')+'">'+photo+'<div class="stack"><strong class="sm muted">KRATOZ</strong>'+choices(enhi('Pack size','पैक का साइज़'),p.sizes,'sizes',i)+choices(enhi('Flavour','फ्लेवर'),p.flavours,'flavours',i)+(p.file?'<button data-img="'+i+'" class="under">'+enhi('View full photo','पूरी फोटो देखें')+'</button>':'')+'</div></div>'+extraInfo(p)+'<div class="mini sm">'+enhi('Check the current label for pack size, ingredients, MRP, batch and expiry. Variants shown are for reference.','साइज़, सामग्री, MRP, बैच और एक्सपायरी असली लेबल से मिलाएँ। दिखाए गए विकल्प सिर्फ़ जानकारी के लिए हैं।')+'</div><div class="row"><button class="btn red" data-ask="'+i+'">'+icon('mail')+enhi('Ask about this pack','पैक की जानकारी लें')+'</button><button class="btn soft" data-fav="'+i+'">'+(saved.includes(p.key)?enhi('Unsave','पसंद से हटाएँ'):enhi('Save','पसंद में रखें'))+'</button></div><div class="row spaced"><button class="under" data-share="'+i+'">'+enhi('Copy product link','लिंक कॉपी करें')+'</button>'+(p.key==='gainer'?'<button class="under" data-act="compare">'+enhi('Compare packs','कीमत मिलाएँ')+'</button>':'')+'</div><input id="rawlink" aria-label="Link" readonly hidden>');
}
async function copy(s,target){
 try{await navigator.clipboard.writeText(s);notice(enhi('Copied','कॉपी हो गया'))}catch{const field=$(target);field.hidden=false;field.value=s;field.focus();field.select()}
}
function ask(i,trade=false){
 const p=products[i],spec=selected.get(+i)||{};
 const desc=p?[p.name,p.sizes?.[spec.sizes||0],p.flavours?.[spec.flavours||0]].filter(Boolean).join(' · '):'';
 const subject=trade?'Gym and retailer information':desc||'Product information';
 const message=trade?enhi('Hello, I represent a gym or store. Could you share your product information and pack sizes?','नमस्ते, मुझे अपने जिम या स्टोर के लिए प्रोडक्ट और पैक साइज़ की जानकारी चाहिए।'):p?enhi('Hi, could you share a photo of the current label for KRATOZ '+desc+' with the batch and expiry details?','नमस्ते, क्या आप KRATOZ '+desc+' के लेबल की फोटो, बैच और एक्सपायरी बता सकते हैं?'):enhi('Hi, I have a question about the KRATOZ range.','नमस्ते, मुझे KRATOZ प्रोडक्ट्स की जानकारी चाहिए।');
 const url='mailto:'+contactEmail+'?subject='+encodeURIComponent(subject)+'&body='+encodeURIComponent(message);
 openPanel(trade?enhi('Gym & retailer enquiries','जिम और दुकानदार'):enhi('Ask Supplements Bazaar','Supplements Bazaar से पूछें'),'<p class="email">'+clean(contactEmail)+'</p><p class="mini">'+clean(message)+'</p><div class="row"><a class="btn red" href="'+clean(url)+'">'+icon('mail')+enhi('Open email app','ईमेल ऐप खोलें')+'</a><button class="btn soft" data-act="address">'+enhi('Copy email address','ईमेल पता कॉपी करें')+'</button></div><input id="rawlink" aria-label="Email" readonly hidden><p class="sm muted">'+enhi('Your email app opens a draft. Edit it and tap Send there. Product information only.','ड्राफ़्ट आपके ईमेल ऐप में खुलेगा। उसे देखकर वहीं से भेजें। सिर्फ़ जानकारी के लिए।')+'</p>'+(p?'<button data-id="'+i+'" class="under">'+enhi('Change pack','पैक बदलें')+'</button>':''))
}
function compare(){
 openPanel(enhi('Which pack costs less per kg?','कौन सा पैक प्रति किलो सस्ता है?'),'<p>'+enhi('Enter both full prices, including delivery.','डिलीवरी समेत दोनों की कीमत दर्ज करें।')+'</p><div class="columns">'+[3,5].map(x=>'<div class="mini stack"><b>Testo Mass Gainer</b><label>'+x+' kg (₹)<input type="number" inputmode="decimal" min=".01" step=".01" placeholder="'+enhi('Enter price','कीमत')+'" id="pack'+x+'"></label><strong class="out" id="cost'+x+'"></strong></div>').join('')+'</div><p id="diff" aria-live="polite"></p>');
 pop.querySelectorAll('input').forEach(n=>n.oninput=updateCost);updateCost()
}
function updateCost(){
 const rates=[3,5].map(x=>{const e=$('#pack'+x),v=e.validity.valid?Number(e.value)/x:0;$('#cost'+x).textContent=v>0?'₹'+v.toFixed(2)+' / kg':'—';return v});
 let d=rates[0]-rates[1];$('#diff').textContent=rates.every(x=>x>0)?(Math.abs(d)<.005?enhi('Both cost the same per kg.','दोनों की प्रति किलो कीमत बराबर है।'):(d>0?'5':'3')+enhi(' kg costs ₹',' किलो का पैक ₹')+Math.abs(d).toFixed(2)+enhi(' less per kg.',' प्रति किलो सस्ता है।')):enhi('Compare the same product and formulation.','एक ही प्रोडक्ट और फ़ॉर्मूले की तुलना करें।')
}
$('#search').addEventListener('input',draw);
function showCat(c){category=c;$('#search').value='';draw()}
$('#all').onclick=()=>showCat('All');
document.addEventListener('click',e=>{
 const btn=e.target.closest('button');if(!btn)return;
 const {id,fav,act,cat,img,option,idx,v,share}=btn.dataset;
 if(act==='close')pop.close();
 if(act==='compare')compare();
 if(act==='language'){hi=!hi;try{localStorage.setItem('sb-lang',hi?'hi':'en')}catch{}language()}
 if(act==='address')copy(contactEmail,'#rawlink');
 if(act==='ask'||act==='trade'||btn.dataset.ask!==undefined)ask(btn.dataset.ask,act==='trade');
 if(cat||act==='saved'){showCat(cat||'Saved');if(!cat)$('#catalogue').scrollIntoView()}
 if(id!==undefined)details(+id);
 if(share!==undefined){let url=new URL(location.href);const params=new URLSearchParams(selected.get(+share)||{}).toString();url.hash='product-'+products[+share].key+(params?'?'+params:'');copy(url.protocol==='file:'?'KRATOZ '+products[+share].name:url.href,'#rawlink')}
 if(img!==undefined){const p=products[+img];openPanel(p.name,'<img class="bigpic" alt="'+clean(p.name)+'" src="'+clean(picture(p,+img))+'"><p class="sm muted">'+enhi('For reference only. Match details against the actual label.','विवरण असली लेबल से मिलाएँ।')+'</p><button class="btn red" data-id="'+img+'">'+enhi('Pack details','पैक देखें')+'</button>')}
 if(option!==undefined){selected.set(+idx,{...selected.get(+idx),[option]:+v});const chosenPic=pop.querySelector('.shot img');if(chosenPic)chosenPic.src=picture(products[+idx],+idx);btn.parentNode.querySelectorAll('button').forEach(el=>{el.classList.toggle('active',el===btn);el.setAttribute('aria-pressed',el===btn)})}
 if(fav!==undefined){const k=products[+fav].key,was=saved.includes(k);saved=was?saved.filter(x=>x!==k):[...saved,k];if(pop.open)pop.close();draw();try{localStorage.setItem('sb-favs',JSON.stringify(saved));notice(was?enhi('Removed from saved','पसंद से हटाया'):enhi('Saved on this device','इस डिवाइस पर सेव हुआ'))}catch{notice(enhi('Updated for this visit only','सिर्फ़ इस बार के लिए सेव हुआ'))}}
});
function route(){
 const [hash,query]=location.hash.split('?'),opts=new URLSearchParams(query||'');
 const i=products.findIndex(p=>'#product-'+p.key===hash);
 if(i>=0){
 const p=products[i],pick=k=>p[k]?.[Number(opts.get(k))]?Number(opts.get(k)):0;
 selected.set(i,{sizes:pick('sizes'),flavours:pick('flavours')}); details(i);
 }else if(location.hash==='#gym')ask(undefined,true);else if(pop.open)pop.close()}
pop.addEventListener('close',()=>{if(/^#(gym$|product-)/.test(location.hash))try{history.replaceState(null,'',location.href.split('#')[0])}catch{}});
window.addEventListener('hashchange',route);language();route();

;(()=>{const anchor=document.getElementById('check');if(!anchor||!Array.isArray(products))return;const section=document.createElement('section');section.id='product-comparison';section.setAttribute('aria-labelledby','comparison-title');section.style.cssText='background:#f2f2f2;color:#181818;padding:48px 0';section.innerHTML='<div class="wrap"><h2 id="comparison-title"></h2><p id="comparison-note" style="max-width:70ch;margin:12px 0 24px"></p><div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(min(100%,260px),1fr));gap:16px"><div style="background:white;border:1px solid #ddd;border-radius:12px;padding:20px"><label for="comp-a" id="comp-label-a" style="display:block;font-weight:700"></label><select id="comp-a" style="width:100%;padding:10px;margin:8px 0 16px;border:1px solid #999;border-radius:6px;background:white;color:#181818"></select><dl id="comp-data-a"></dl></div><div style="background:white;border:1px solid #ddd;border-radius:12px;padding:20px"><label for="comp-b" id="comp-label-b" style="display:block;font-weight:700"></label><select id="comp-b" style="width:100%;padding:10px;margin:8px 0 16px;border:1px solid #999;border-radius:6px;background:white;color:#181818"></select><dl id="comp-data-b"></dl></div></div></div>';anchor.before(section);const a=section.querySelector('#comp-a'),b=section.querySelector('#comp-b');[a,b].forEach(s=>products.forEach((p,i)=>s.add(new Option(p.name,String(i)))));b.selectedIndex=Math.min(1,products.length-1);function show(s,id){const p=products[Number(s.value)],dl=section.querySelector(id);dl.replaceChildren();if(!p)return;const missing=hi?'सूची में नहीं':'Not listed';const fields=[[hi?'श्रेणी':'Category',hi?(labels[p.cat]||p.cat):p.cat],[hi?'पैक आकार':'Pack sizes',Array.isArray(p.sizes)&&p.sizes.length?p.sizes.join(', '):missing],[hi?'स्वाद':'Flavours',Array.isArray(p.flavours)&&p.flavours.length?p.flavours.join(', '):missing]];fields.forEach(([k,v])=>{const dt=document.createElement('dt'),dd=document.createElement('dd');dt.textContent=k;dt.style.cssText='font-weight:700;margin-top:12px';dd.textContent=v||missing;dd.style.cssText='margin:4px 0 0';dl.append(dt,dd)})}function refreshComparison(){section.querySelector('#comparison-title').textContent=hi?'उत्पादों की तुलना':'Compare products';section.querySelector('#comparison-note').textContent=hi?'यह तुलना मौजूदा कैटलॉग पर आधारित है; विवरण सत्यापित नहीं हैं। वास्तविक पैक और विक्रेता से पुष्टि करें। सामग्री, पोषण, कीमत और उपलब्धता की तुलना नहीं की गई है।':'Based on the current catalogue; details are not verified. Confirm with the seller and actual pack. Ingredients, nutrition, price and availability are not compared.';section.querySelector('#comp-label-a').textContent=hi?'पहला उत्पाद':'First product';section.querySelector('#comp-label-b').textContent=hi?'दूसरा उत्पाद':'Second product';show(a,'#comp-data-a');show(b,'#comp-data-b')}a.addEventListener('change',refreshComparison);b.addEventListener('change',refreshComparison);document.addEventListener('click',e=>{if(e.target.closest('[data-act="language"]'))refreshComparison()});refreshComparison()})();

pop.addEventListener('keydown',e=>{if(e.key!=='Tab')return;const items=[...pop.querySelectorAll('a[href],button:not([disabled]),input:not([disabled]):not([type="hidden"]),select:not([disabled]),textarea:not([disabled]),[tabindex]:not([tabindex="-1"])')].filter(el=>el.tabIndex>=0&&el.getClientRects().length);if(!items.length)return;const first=items[0],last=items[items.length-1];if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus()}else if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus()}});
