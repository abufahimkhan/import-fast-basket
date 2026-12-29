import {products,extras} from './data.js';
import {research} from './research.js';
const $=s=>document.querySelector(s), esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const market={
'1600410132088':['ঘূর্ণায়মান অর্গানাইজার ৳৪৯৯–১,৩১১','https://www.daraz.com.bd/tag/rotate-spice-holder/'],
'1601881814007':['দেয়াল মসলার বক্স প্রায় ৳৪৮৯','https://www.daraz.com.bd/tag/rotate-spice-holder/'],
'1601582511403':['আঠালো টুথব্রাশ হোল্ডার ৳৬৬–৪০০','https://www.daraz.com.bd/tag/brush-holder-with-sticker/'],
'1601927470144':['কলের ম্যাট ৳৪০৫–৮৭০','https://www.daraz.com.bd/tag/waterproof-pad-sink/'],
'1601924259161':['সিলিকন কলের ম্যাট ৳৪০৫–৮৭০','https://www.daraz.com.bd/tag/waterproof-pad-sink/'],
'1602027543100':['স্ক্যাল্প অয়েল অ্যাপ্লিকেটর ৳১৪০–২৯৯','https://www.daraz.com.bd/products/-i1591698711.html'],
'1601956118535':['একই ধরনের USB চপার বিক্রি হয়; দাম উৎসে দেখুন','https://www.daraz.com.bd/products/-i1600228429.html']};
for(const p of products){Object.assign(p,research[p.id]||{});if(market[p.id]){p.market=market[p.id][0];p.source=market[p.id][1]}}
const correctedNames = {
  '1601506828912': 'গরম পানির ডেস্কটপ ডিসপেনসার',
  '1601385121776': '২৫০ মি.লি. রিচার্জেবল মিনি চপার',
  '1601369046149': '৮ ইন ১ LED স্ক্রুড্রাইভার',
  '1601628000369': 'ভাঁজ করা হ্যান্ডব্যাগ টেবিল হুক',
  '1601497253324': 'DIY ইলেকট্রনিক উপহার গ্যাজেট'
};
for (const p of products) if (correctedNames[p.id]) p.name = correctedNames[p.id];
let fav;try{fav=new Set(JSON.parse(localStorage.getItem('import-favourites')||'[]'))}catch{fav=new Set()}
function photo(p){return p.image?'<img src="'+esc(p.image)+'" alt="'+esc(p.name)+'" loading="lazy" referrerpolicy="no-referrer" onerror="this.hidden=true;this.nextElementSibling.hidden=false"><span class="fallback" hidden>ছবি লোড হয়নি—উৎস খুলুন</span>':'<span class="fallback">ছবি যাচাই বাকি</span>'}
function render(){let q=$('#search').value.trim().toLowerCase(),c=$('#category').value,f=$('#filter').value;let list=products.filter(p=>(p.name.toLowerCase().includes(q)||p.id.includes(q))&&(!c||c===p.category)&&(!f||f==='fav'&&fav.has(p.id)||p.potential===f));$('#count').textContent=list.length+'টি পণ্য';$('#grid').innerHTML=list.map(p=>'<article class="card"><div class="visual">'+photo(p)+'</div><div class="cardbody"><div class="meta">'+esc(p.category)+' · #'+p.id+'</div><h3>'+esc(p.name)+'</h3><p>'+esc(p.spec||p.note)+'</p><p class="price">চীনা লিস্টিং: '+esc(p.price?'৳'+p.price:'মূল্য যাচাই করুন')+'</p><p>বাংলাদেশ: '+esc(p.market)+'</p><span class="tag '+(p.potential==='উচ্চ সম্ভাবনা'?'':'low')+'">'+esc(p.potential)+'</span><div class="cardactions"><button data-detail="'+p.id+'">বিস্তারিত দেখুন</button><button aria-label="পছন্দ" class="'+(fav.has(p.id)?'faved':'')+'" data-fav="'+p.id+'">'+(fav.has(p.id)?'♥':'♡')+'</button></div></div></article>').join('')||'<p>কোনো পণ্য নেই।</p>'}
function detail(id){let p=products.find(x=>x.id===id);if(!p)return;$('#detailBody').innerHTML='<div class="meta">'+esc(p.category)+' · Alibaba ID '+p.id+'</div><h2>'+esc(p.name)+'</h2><div class="detailHero gallery">'+photo(p)+'</div><dl class="facts"><dt>সরবরাহকারী</dt><dd>'+esc(p.supplier||'লিস্টিংয়ে যাচাই করুন')+'</dd><dt>বৈশিষ্ট্য</dt><dd>'+esc(p.spec||p.note)+'</dd><dt>চীনা তালিকামূল্য</dt><dd>'+esc(p.price?'৳'+p.price+' / পিস':'যাচাই করুন')+'; শিপিং ও কর বাদ।</dd><dt>ন্যূনতম পরিমাণ</dt><dd>'+esc(p.moq||'যাচাই করুন')+' পিস; ভ্যারিয়েন্ট অনুযায়ী নিশ্চিত করুন।</dd><dt>বাংলাদেশে বাজার</dt><dd>'+esc(p.market)+(p.source?' — একই ধরনের পণ্যের উদাহরণ; একই SKU নিশ্চিত নয়।':'')+'</dd><dt>মান যাচাই</dt><dd>'+esc(p.quality)+'</dd><dt>১২ মাস ব্যবহার</dt><dd>নমুনা পরীক্ষা ছাড়া নিশ্চয়তা নেই।</dd><dt>ক্রেতা</dt><dd>'+esc(p.customer)+'</dd><dt>বিক্রির সম্ভাবনা</dt><dd>'+esc(p.potential)+' — প্রাথমিক ধারণা।</dd></dl><div class="links"><a href="'+esc(p.url)+'" target="_blank" rel="noopener noreferrer">Alibaba-তে সব ছবি ↗</a>'+(p.source?'<a href="'+esc(p.source)+'" target="_blank" rel="noopener noreferrer">বাংলাদেশি উদাহরণ ↗</a>':'')+'</div>';$('#detail').showModal()}
document.addEventListener('click',e=>{let d=e.target.closest('[data-detail]'),f=e.target.closest('[data-fav]');if(d)detail(d.dataset.detail);if(f){fav.has(f.dataset.fav)?fav.delete(f.dataset.fav):fav.add(f.dataset.fav);localStorage.setItem('import-favourites',JSON.stringify([...fav]));render()}});for(let id of ['search','category','filter'])$('#'+id).addEventListener(id==='search'?'input':'change',render);$('#close').onclick=()=>$('#detail').close();$('#detail').onclick=e=>{if(e.target.id==='detail')e.target.close()};$('#extras').innerHTML=extras.map(x=>'<article><h3>'+esc(x.name)+'</h3><p>'+esc(x.why)+'</p><a target="_blank" rel="noopener noreferrer" href="https://www.alibaba.com/trade/search?SearchText='+encodeURIComponent(x.query)+'">সরবরাহকারী খুঁজুন ↗</a></article>').join('');render();
