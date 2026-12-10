const $=s=>document.querySelector(s),modal=$('#modal'),body=$('#modalBody'),title=$('#modalTitle');
const adhkar={
 morning:[
 ['آية الكرسي: اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...','مرة واحدة'],
 ['قُلْ هُوَ اللَّهُ أَحَدٌ، اللَّهُ الصَّمَدُ، لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُن لَهُ كُفُوًا أَحَدٌ','3 مرات'],
 ['قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ...','3 مرات'],
 ['قُلْ أَعُوذُ بِرَبِّ النَّاسِ...','3 مرات'],
 ['أَصْبَحْنَا وَأَصْبَحَ الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ','مرة واحدة'],
 ['اللَّهُمَّ بِكَ أَصْبَحْنَا وَبِكَ أَمْسَيْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ النُّشُورُ','مرة واحدة'],
 ['اللَّهُمَّ أَنْتَ رَبِّي لَا إِلَٰهَ إِلَّا أَنْتَ، خَلَقْتَنِي وَأَنَا عَبْدُكَ...','مرة واحدة'],
 ['رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا','3 مرات'],
 ['بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ','3 مرات'],
 ['سُبْحَانَ اللَّهِ وَبِحَمْدِهِ','100 مرة'],
 ['اللَّهُمَّ صَلِّ وَسَلِّمْ عَلَى نَبِيِّنَا مُحَمَّدٍ','10 مرات']
 ],
 evening:[
 ['آية الكرسي: اللَّهُ لَا إِلَٰهَ إِلَّا هُوَ الْحَيُّ الْقَيُّومُ...','مرة واحدة'],
 ['قُلْ هُوَ اللَّهُ أَحَدٌ، اللَّهُ الصَّمَدُ، لَمْ يَلِدْ وَلَمْ يُولَدْ وَلَمْ يَكُنْ لَهُ كُفُوًا أَحَدٌ','3 مرات'],
 ['قُلْ أَعُوذُ بِرَبِّ الْفَلَقِ...','3 مرات'],
 ['قُلْ أَعُوذُ بِرَبِّ النَّاسِ...','3 مرات'],
 ['أَمْسَيْنَا وَأَمْسَى الْمُلْكُ لِلَّهِ، وَالْحَمْدُ لِلَّهِ','مرة واحدة'],
 ['اللَّهُمَّ بِكَ أَمْسَيْنَا وَبِكَ أَصْبَحْنَا وَبِكَ نَحْيَا وَبِكَ نَمُوتُ وَإِلَيْكَ الْمَصِيرُ','مرة واحدة'],
 ['رَضِيتُ بِاللَّهِ رَبًّا، وَبِالْإِسْلَامِ دِينًا، وَبِمُحَمَّدٍ ﷺ نَبِيًّا','3 مرات'],
 ['بِسْمِ اللَّهِ الَّذِي لَا يَضُرُّ مَعَ اسْمِهِ شَيْءٌ فِي الْأَرْضِ وَلَا فِي السَّمَاءِ وَهُوَ السَّمِيعُ الْعَلِيمُ','3 مرات'],
 ['أَعُوذُ بِكَلِمَاتِ اللَّهِ التَّامَّاتِ مِنْ شَرِّ مَا خَلَقَ','3 مرات'],
 ['سُبْحَانَ اللَّهِ وَبِحَمْدِهِ','100 مرة']
 ]
};
const surahs=['الفاتحة','البقرة','آل عمران','النساء','المائدة','الأنعام','الأعراف','الأنفال','التوبة','يونس','هود','يوسف','الرعد','إبراهيم','الحجر','النحل','الإسراء','الكهف','مريم','طه','الأنبياء','الحج','المؤمنون','النور','الفرقان','الشعراء','النمل','القصص','العنكبوت','الروم','لقمان','السجدة','الأحزاب','سبأ','فاطر','يس','الصافات','ص','الزمر','غافر','فصلت','الشورى','الزخرف','الدخان','الجاثية','الأحقاف','محمد','الفتح','الحجرات','ق','الذاريات','الطور','النجم','القمر','الرحمن','الواقعة','الحديد','المجادلة','الحشر','الممتحنة','الصف','الجمعة','المنافقون','التغابن','الطلاق','التحريم','الملك','القلم','الحاقة','المعارج','نوح','الجن','المزمل','المدثر','القيامة','الإنسان','المرسلات','النبأ','النازعات','عبس','التكوير','الانفطار','المطففين','الانشقاق','البروج','الطارق','الأعلى','الغاشية','الفجر','البلد','الشمس','الليل','الضحى','الشرح','التين','العلق','القدر','البينة','الزلزلة','العاديات','القارعة','التكاثر','العصر','الهمزة','الفيل','قريش','الماعون','الكوثر','الكافرون','النصر','المسد','الإخلاص','الفلق','الناس'];
const reciters=[['ar.alafasy','مشاري العفاسي'],['ar.abdulbasit','عبد الباسط عبد الصمد – مرتل'],['ar.abdulbasitmujawwad','عبد الباسط عبد الصمد – مجوّد'],['ar.abdurrahmaansudais','عبدالرحمن السديس'],['ar.husary','محمود خليل الحصري'],['ar.minshawi','محمد صديق المنشاوي']];
let tasbeeh=Number(localStorage.getItem('tasbeeh')||0),audio=null,audioQueue=[],audioIndex=0,currentSurah=null;
const safe=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
function openModal(t,html){title.textContent=t;body.innerHTML=html;modal.classList.remove('hidden')}
function close(){modal.classList.add('hidden');if(audio){audio.pause();audio=null}}
$('#closeModal').onclick=close;modal.addEventListener('click',e=>{if(e.target===modal)close()});
function speakArabic(text){if(!('speechSynthesis'in window)){alert('متصفحك لا يدعم النطق الصوتي. جرّب Chrome أو Safari وحدّث إعدادات الصوت في الجهاز.');return}speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(text);u.lang='ar-SA';u.rate=.82;const voices=speechSynthesis.getVoices();const v=voices.find(x=>/^ar([-_]|$)/i.test(x.lang))||voices.find(x=>x.lang.toLowerCase().includes('ar'));if(v)u.voice=v;u.onerror=()=>alert('لم يتوفر صوت عربي على الجهاز. نزّل صوتًا عربيًا من إعدادات تحويل النص إلى كلام ثم أعد المحاولة.');speechSynthesis.speak(u);if(!voices.length){speechSynthesis.onvoiceschanged=()=>{const ar=speechSynthesis.getVoices().find(x=>x.lang.toLowerCase().includes('ar'));if(ar)u.voice=ar;speechSynthesis.onvoiceschanged=null}}}
function dayKey(k){return `adhkar-${k}-${new Date().toISOString().slice(0,10)}`}
async function fetchRecordedAdhkar(kind){
 const cacheKey='recorded-adhkar-v3';
 try{
  const cached=JSON.parse(localStorage.getItem(cacheKey)||'null');
  if(cached && Date.now()-cached.savedAt<24*60*60*1000 && Array.isArray(cached.items) && cached.items.length) return cached.items;
 }catch(e){}
 const dataUrl='https://cdn.jsdelivr.net/gh/YousefAsalya/Islamic-Pro-azkar-API@main/data/ar.json';
 const res=await fetch(dataUrl,{cache:'no-store'});
 if(!res.ok) throw Error('adhkar-data-http-'+res.status);
 const categories=await res.json();
 const category=Array.isArray(categories)?categories.find(x=>x.id===1):null;
 if(!category || !Array.isArray(category.array)) throw Error('adhkar-category-missing');
 const base='https://cdn.jsdelivr.net/gh/YousefAsalya/Islamic-Pro-azkar-API@main';
 const items=category.array.map(x=>({
  dhikr:{text_ar:x.text||'',repeat_count:x.count||1,audio_url:x.audio?base+x.audio:null},
  text_ar:x.text||'',audio_url:x.audio?base+x.audio:null,repeat_count:x.count||1
 }));
 localStorage.setItem(cacheKey,JSON.stringify({savedAt:Date.now(),items}));
 return items;
}
function renderAdhkar(kind){
 const local=adhkar[kind],saved=JSON.parse(localStorage.getItem(dayKey(kind))||'{}');
 openModal(kind==='morning'?'أذكار الصباح':'أذكار المساء',`<p class="muted">جارٍ تجهيز الأذكار…</p><div id="adhkarRemote"></div>`);
 const box=$('#adhkarRemote');
 const draw=(items,recorded)=>{
  const rows=items.map((item,i)=>{
   const d=item.dhikr||{}; const text=recorded?(d.text_ar||item.text_ar||item.text||''):item[0]; const count=recorded?(item.repeat_count||d.repeat_count||1):item[1];
   const refs=recorded&&Array.isArray(d.references)?d.references:[];
   const refText=refs.map(r=>r.collection?`${r.collection} رقم ${r.number||''}`:r.surah?`سورة ${r.surah}، الآيات ${r.ayah_from||''}`:'').filter(Boolean).join(' · ');
   return `<article class="dhikr"><p dir="rtl" lang="ar">${safe(text)}</p><small>التكرار: ${safe(String(count))}${refText?' · المصدر: '+safe(refText):''}</small><div class="dhikr-actions"><button class="count-btn" data-done="${i}">${saved[i]?'تم ✓':'تم الذكر ✓'}</button><button class="count-btn secondary-btn" data-play-dhikr="${i}">استمع 🔊</button></div></article>`;
  }).join('');
  box.innerHTML=`<p class="muted">اضغط «استمع» لسماع الذكر بصوت عربي متاح على جهازك. قد تختلف جودة الصوت حسب إعدادات الهاتف.</p><div class="progress-wrap"><div class="progress-bar"><span id="adhkarProgress" style="width:0%"></span></div><small id="adhkarProgressText"></small></div>${rows}`;
  const update=()=>{const n=Object.values(JSON.parse(localStorage.getItem(dayKey(kind))||'{}')).filter(Boolean).length;$('#adhkarProgress').style.width=(n/items.length*100)+'%';$('#adhkarProgressText').textContent=`أتممت ${n} من ${items.length}`};
  box.querySelectorAll('[data-done]').forEach(b=>b.onclick=()=>{const d=JSON.parse(localStorage.getItem(dayKey(kind))||'{}'),i=b.dataset.done;d[i]=!d[i];localStorage.setItem(dayKey(kind),JSON.stringify(d));b.textContent=d[i]?'تم ✓':'تم الذكر ✓';update()});
  box.querySelectorAll('[data-play-dhikr]').forEach(b=>b.onclick=()=>{
   const i=Number(b.dataset.playDhikr),item=items[i],d=item.dhikr||{};
   const phrase=recorded?(d.text_ar||item.text_ar||item.text||''):item[0];
   const file=d.audio_url||item.audio_url||null;
   if(!file){b.textContent='لا يتوفر تسجيل لهذا الذكر';return}
   if(audio){audio.pause();audio=null}
   b.textContent='جارٍ تشغيل التسجيل…';
   audio=new Audio(file);audio.preload='auto';
   audio.onended=()=>{audio=null;b.textContent='استمع 🔊'};
   audio.onerror=()=>{audio=null;b.textContent='تعذر تحميل التسجيل؛ تحقق من الإنترنت'};
   audio.play().then(()=>{b.textContent='إيقاف ⏸';b.onclick=()=>{if(audio){audio.pause();audio=null;b.textContent='استمع 🔊';b.onclick=null}}}).catch(()=>{audio=null;b.textContent='تعذر تشغيل التسجيل؛ اضغط مجددًا'});
  });
  update();
 };
 // Render the built-in verified-text fallback immediately so the section never becomes empty.
 draw(local,false);
 // Try the remote catalog in the background; if it fails, keep the local list and working device speech.
 fetchRecordedAdhkar(kind).then(items=>{if(items.length&&box.isConnected)draw(items,true)}).catch(()=>{});
}
function showTasbeeh(){openModal('المسبحة الإلكترونية',`<div class="counter"><div class="muted">عدد التسبيحات المسجلة على هذا الجهاز</div><div class="counter-num" id="counterNum">${tasbeeh}</div><div class="counter-actions"><button class="primary-btn" id="increment">سبّح</button><button class="count-btn secondary-btn" id="reset">تصفير</button></div><p class="muted">اختر الذكر الذي تريد ترديده بقلب حاضر.</p><select id="dhikrSelect" class="select"><option>سبحان الله</option><option>الحمد لله</option><option>الله أكبر</option><option>لا إله إلا الله</option><option>أستغفر الله</option><option>سبحان الله وبحمده</option></select><button class="count-btn secondary-btn" id="sayDhikr">استمع للذكر 🔊</button></div>`);$('#increment').onclick=()=>{tasbeeh++;localStorage.setItem('tasbeeh',tasbeeh);$('#counterNum').textContent=tasbeeh};$('#reset').onclick=()=>{if(confirm('هل تريد تصفير العداد؟')){tasbeeh=0;localStorage.setItem('tasbeeh',0);$('#counterNum').textContent=0}};$('#sayDhikr').onclick=()=>speakArabic($('#dhikrSelect').value)}
function showQuran(){const last=Number(localStorage.getItem('lastSurah')||1),bookmarks=JSON.parse(localStorage.getItem('quranBookmarks')||'[]'),reading=JSON.parse(localStorage.getItem('quranLastRead')||'null'),page=Math.max(0,Math.min(604,Number(reading?.page||0))),percent=Math.round(page/604*100);openModal('القرآن الكريم',`<p class="muted">القرآن كاملًا برواية حفص عن عاصم. يلزم الإنترنت لتحميل النص والتلاوة.</p><section class="khatma-card"><div class="khatma-head"><b>تقدّم ختمة القرآن</b><strong>${percent}%</strong></div><div class="progress-wrap"><div class="progress-bar"><span style="width:${percent}%"></span></div></div><small class="muted">${page} من 604 صفحة · ${reading?safe(reading.name)+'، الآية '+reading.ayah:'ابدأ القراءة واحفظ موضعك'}</small><button class="count-btn" id="continueLastRead">متابعة من آخر موضع</button></section><div class="quran-tools"><label for="reciterSelect">القارئ</label><select id="reciterSelect" class="select">${reciters.map(r=>`<option value="${r[0]}" ${r[0]===(localStorage.getItem('quranReciter')||'ar.alafasy')?'selected':''}>${r[1]}</option>`).join('')}</select></div><div class="quran-tools"><button class="count-btn" id="continueReading">متابعة آخر سورة</button><button class="count-btn secondary-btn" id="showBookmarks">المحفوظات (${bookmarks.length})</button></div><div class="surah-list">${surahs.map((s,i)=>`<button class="surah" data-surah="${i+1}">${i+1}. ${s}</button>`).join('')}</div><div id="quranContent"></div>`);$('#reciterSelect').onchange=()=>localStorage.setItem('quranReciter',$('#reciterSelect').value);body.querySelectorAll('[data-surah]').forEach(b=>b.onclick=()=>loadSurah(Number(b.dataset.surah),b.textContent));$('#continueReading').onclick=()=>loadSurah(last,`${last}. ${surahs[last-1]}`);$('#continueLastRead').onclick=()=>{const saved=JSON.parse(localStorage.getItem('quranLastRead')||'null');if(saved)loadSurah(saved.surah,`${saved.surah}. ${surahs[saved.surah-1]}`,saved.ayah);else loadSurah(last,`${last}. ${surahs[last-1]}`)};$('#showBookmarks').onclick=()=>{const list=JSON.parse(localStorage.getItem('quranBookmarks')||'[]');const box=$('#quranContent');box.innerHTML=list.length?'<h3>مواضع الحفظ</h3>'+list.map(x=>`<button class="surah" data-jump="${x.n}">${safe(x.name)} – الآية ${x.ayah}</button>`).join(''):'<p class="muted">لا توجد مواضع محفوظة بعد.</p>';box.querySelectorAll('[data-jump]').forEach(b=>b.onclick=()=>loadSurah(Number(b.dataset.jump),`${b.dataset.jump}. ${surahs[Number(b.dataset.jump)-1]}`))}}
async function loadSurah(n,name,jumpAyah=0){currentSurah=n;localStorage.setItem('lastSurah',n);const box=$('#quranContent');box.innerHTML='<p class="muted">جارٍ تحميل السورة…</p>';try{const edition=localStorage.getItem('quranReciter')||$('#reciterSelect')?.value||'ar.alafasy';const [textRes,audioRes]=await Promise.all([fetch(`https://api.alquran.cloud/v1/surah/${n}/quran-uthmani`),fetch(`https://api.alquran.cloud/v1/surah/${n}/${edition}`)]);if(!textRes.ok||!audioRes.ok)throw Error('network');const textData=await textRes.json(),audioData=await audioRes.json(),verses=textData.data.ayahs,audios=audioData.data.ayahs;box.innerHTML=`<h3>${safe(name)}</h3><div class="quran-controls"><button class="primary-btn" id="playSurah">استمع للسورة ▶</button><button class="count-btn secondary-btn" id="stopSurah">إيقاف الصوت</button><button class="count-btn secondary-btn" id="fontPlus">تكبير الخط +</button><button class="count-btn secondary-btn" id="fontMinus">تصغير الخط −</button></div><div id="ayahs">${verses.map((a,i)=>`<p class="ayah" data-ayah="${a.numberInSurah}">${safe(a.text)} <button class="ayah-mark" data-save="${a.numberInSurah}" aria-label="حفظ موضع القراءة">☆</button> <button class="ayah-mark" data-read="${a.numberInSurah}" data-page="${a.page||1}" aria-label="تحديد آخر موضع قراءة">📖</button> <small>۞ ${a.numberInSurah}</small></p>`).join('')}</div><p class="muted" id="readingSaved">اضغط 📖 بجوار الآية لحفظ موضعك ومتابعة ختمتك لاحقًا. يُحفظ التقدم على هذا الجهاز فقط.</p>`;$('#playSurah').onclick=()=>playAudio(audios.map(a=>a.audio));$('#stopSurah').onclick=()=>{if(audio){audio.pause();audio=null}};let font=23;$('#fontPlus').onclick=()=>{font=Math.min(38,font+2);body.querySelectorAll('.ayah').forEach(p=>p.style.fontSize=font+'px')};$('#fontMinus').onclick=()=>{font=Math.max(16,font-2);body.querySelectorAll('.ayah').forEach(p=>p.style.fontSize=font+'px')};body.querySelectorAll('[data-save]').forEach(b=>b.onclick=()=>{const arr=JSON.parse(localStorage.getItem('quranBookmarks')||'[]'),item={n, name:surahs[n-1],ayah:Number(b.dataset.save)};const exists=arr.some(x=>x.n===item.n&&x.ayah===item.ayah);localStorage.setItem('quranBookmarks',JSON.stringify(exists?arr.filter(x=>!(x.n===item.n&&x.ayah===item.ayah)):[...arr,item]));b.textContent=exists?'☆':'★'});body.querySelectorAll('[data-read]').forEach(b=>b.onclick=()=>{const ayah=Number(b.dataset.read),page=Number(b.dataset.page)||1,item={surah:n,name:surahs[n-1],ayah,page};localStorage.setItem('quranLastRead',JSON.stringify(item));localStorage.setItem('lastSurah',n);body.querySelectorAll('[data-read]').forEach(x=>x.textContent='📖');b.textContent='✓';const note=body.querySelector('#readingSaved');if(note)note.textContent='تم حفظ آخر موضع قراءة: '+surahs[n-1]+'، الآية '+ayah;});
if(jumpAyah){const target=box.querySelector(`[data-ayah="${jumpAyah}"]`);if(target){target.scrollIntoView({behavior:'smooth',block:'center'});const note=$('#readingSaved');if(note)note.textContent='آخر موضع محفوظ: '+surahs[n-1]+'، الآية '+jumpAyah;}}
}catch(e){box.innerHTML='<p class="muted">تعذر تحميل السورة أو التلاوة. تحقق من اتصال الإنترنت ثم حاول مرة أخرى.</p>'}}
function playAudio(urls){if(audio){audio.pause();audio=null}audioQueue=urls;audioIndex=0;const next=()=>{if(audioIndex>=audioQueue.length)return;audio=new Audio(audioQueue[audioIndex++]);audio.onended=next;audio.onerror=next;audio.play().catch(()=>alert('تعذر تشغيل الصوت. تحقق من إعدادات الصوت والاتصال.'))};next()}
const kuwaitCities=[['مدينة الكويت',29.3759,47.9774],['الأحمدي',29.0769,48.0838],['حولي',29.3375,48.0286],['الفروانية',29.2775,47.9586],['الجهراء',29.3375,47.6581],['الفحيحيل',29.0825,48.1303]];
async function fetchPrayer(lat,lon,label){
 const date=new Date(),r=await fetch(`https://api.aladhan.com/v1/timings/${Math.floor(date.getTime()/1000)}?latitude=${lat}&longitude=${lon}&method=9`);
 if(!r.ok)throw Error('prayer');const j=await r.json(),t=j.data.timings,names=['Fajr','Sunrise','Dhuhr','Asr','Maghrib','Isha'],ar=['الفجر','الشروق','الظهر','العصر','المغرب','العشاء'];
 const prayerOnly={Fajr:t.Fajr,Dhuhr:t.Dhuhr,Asr:t.Asr,Maghrib:t.Maghrib,Isha:t.Isha};
 localStorage.setItem('prayerTimes',JSON.stringify({date:new Date().toDateString(),label,timings:prayerOnly}));
 const html=`<p class="muted">${safe(label)} · ${safe(j.data.date.hijri.date)} هـ · ${safe(j.data.date.readable)}</p><div class="prayer-grid">${names.map((n,i)=>`<div class="prayer-chip">${ar[i]}<b>${safe(t[n])}</b></div>`).join('')}</div><p class="muted">طريقة الحساب: الكويت. قد تختلف الدقائق حسب الجهة الرسمية المعتمدة في منطقتك.</p>`;
 $('#prayerResult').innerHTML=html;$('#prayerStatus').textContent=`تم حساب المواقيت: ${label}`;$('#prayerMini').innerHTML=names.slice(0,3).map((n,i)=>`<div class="prayer-chip">${ar[i]}<b>${safe(t[n])}</b></div>`).join('');
 localStorage.setItem('prayerCache',JSON.stringify({date:new Date().toDateString(),html,label}));checkReminders();
}
function showPrayer(){
 const alertOn=localStorage.getItem('prayerAlerts')==='true';
 openModal('مواقيت الصلاة',`<p class="muted">يمكنك استخدام موقعك الحالي أو اختيار مدينة يدويًا. لا نرسل موقعك إلى خادمنا؛ يُستخدم لحساب المواقيت عبر خدمة المواقيت فقط.</p>
 <button class="primary-btn" id="locate">تحديد موقعي الحالي</button><h3>أو اختر مدينتك</h3>
 <select id="citySelect" class="select">${kuwaitCities.map((c,i)=>`<option value="${i}">${c[0]}</option>`).join('')}</select>
 <button class="count-btn" id="cityCalc">احسب مواقيت المدينة</button>
 <div id="prayerResult" style="margin-top:14px"></div>
 <hr><h3>تنبيهات الصلاة</h3>
 <p class="muted">فعّل التنبيه للصلوات الخمس. يلزم السماح بإشعارات المتصفح، ويعمل التذكير في هذه النسخة أثناء فتح التطبيق فقط.</p>
 <label style="display:flex;gap:10px;align-items:center;margin:12px 0"><input id="prayerAlertsEnabled" type="checkbox" ${alertOn?'checked':''}> تفعيل تنبيهات الصلوات الخمس</label>
 <button class="count-btn" id="savePrayerAlerts">حفظ إعدادات التنبيه</button><p id="prayerAlertStatus" class="muted"></p>`);
 $('#locate').onclick=()=>{const out=$('#prayerResult');if(!navigator.geolocation){out.textContent='المتصفح لا يدعم تحديد الموقع.';return}out.textContent='بانتظار إذن الموقع…';navigator.geolocation.getCurrentPosition(p=>fetchPrayer(p.coords.latitude,p.coords.longitude,'موقعك الحالي').catch(()=>out.textContent='تعذر جلب المواقيت. حاول لاحقًا.'),()=>out.textContent='لم يتم السماح بالموقع. يمكنك اختيار المدينة يدويًا.',{enableHighAccuracy:false,timeout:12000})};
 $('#cityCalc').onclick=()=>{const c=kuwaitCities[Number($('#citySelect').value)];$('#prayerResult').textContent='جارٍ حساب المواقيت…';fetchPrayer(c[1],c[2],c[0]).catch(()=>$('#prayerResult').textContent='تعذر جلب المواقيت. حاول لاحقًا.')};
 $('#savePrayerAlerts').onclick=async()=>{const enabled=$('#prayerAlertsEnabled').checked;if(enabled){if(!('Notification'in window)){$('#prayerAlertStatus').textContent='هذا المتصفح لا يدعم الإشعارات.';return}let p=Notification.permission;if(p==='default')p=await Notification.requestPermission();if(p!=='granted'){$('#prayerAlertStatus').textContent='لم يتم منح إذن الإشعارات. اسمح بها من إعدادات المتصفح.';return}}
 localStorage.setItem('prayerAlerts',String(enabled));$('#prayerAlertStatus').textContent=enabled?'تم تفعيل تنبيهات الصلاة. احسب المواقيت أولًا إذا لم تظهر.':'تم إيقاف تنبيهات الصلاة.';checkReminders();};
 const cache=JSON.parse(localStorage.getItem('prayerCache')||'null');if(cache&&cache.date===new Date().toDateString())$('#prayerResult').innerHTML=cache.html;
}
function showDuas(){openModal('أدعية',`<article class="dhikr"><p>اللهم اغفر لهما وارحمهما، وعافهما واعف عنهما، وأكرم نزلهما، ووسّع مدخلهما.</p><button class="count-btn secondary-btn" data-dua="0">استمع 🔊</button></article><article class="dhikr"><p>اللهم اجعل قبريهما روضةً من رياض الجنة، ونوّر لهما فيه، وآنس وحشتهما.</p><button class="count-btn secondary-btn" data-dua="1">استمع 🔊</button></article><article class="dhikr"><p>اللهم اجعل هذا العمل نافعًا، وتقبّل منا صالح الدعاء.</p><button class="count-btn secondary-btn" data-dua="2">استمع 🔊</button></article><p class="muted">هذه صيغ دعاء عامة وليست أحاديث منسوبة للنبي ﷺ.</p>`);body.querySelectorAll('[data-dua]').forEach((b,i)=>b.onclick=()=>speakArabic(b.parentElement.querySelector('p').textContent))}

function showSadaqa(){
 const dua='اللهم اغفر لعمر رمضان وعمرو الجوهري وارحمهما، وعافهما واعف عنهما، وأكرم نزلهما، ووسّع مدخلهما، واجعل قبريهما روضةً من رياض الجنة، واجعل هذا العمل نافعًا متقبلًا.';
 const link='https://hamadagamal6684-gif.github.io/noor-la-yanqati/';
 openModal('الصدقة الجارية',`<section class="sadaqa-card"><div class="sadaqa-symbol">💚</div><h3>صدقة جارية عن روح</h3><h2>عمر رمضان وعمرو الجوهري</h2><p class="muted">نسأل الله أن يغفر لهما ويرحمهما، وأن يجعل هذا العمل خالصًا لوجهه الكريم.</p></section>
 <article class="dhikr"><h3>دعاء لهما</h3><p id="sadaqaDua" dir="rtl">${safe(dua)}</p><button class="count-btn" id="copySadaqaDua">نسخ الدعاء</button><button class="count-btn secondary-btn" id="listenSadaqaDua">استمع للدعاء 🔊</button></article>
 <article class="dhikr"><h3>دعاء للمتوفين بصوت قارئ حقيقي</h3><p class="muted">الشيخ ماهر المعيقلي – دعاء «اللهم اغفر لموتى المسلمين» من قناته الرسمية على يوتيوب.</p><a class="primary-btn" href="https://www.youtube.com/watch?v=Cm_e-j_5YQY" target="_blank" rel="noopener noreferrer" style="display:block;text-align:center;text-decoration:none">▶ تشغيل الدعاء بصوت الشيخ ماهر المعيقلي</a><small class="muted">يفتح التسجيل على يوتيوب؛ يحتاج اتصالًا بالإنترنت.</small></article>
 <article class="dhikr"><h3>انشر الخير</h3><p class="muted">شارك رابط التطبيق مع من تحب، لعلّ أحدًا ينتفع بذكر أو آية أو دعاء.</p><button class="primary-btn" id="shareNoor">مشاركة التطبيق</button><button class="count-btn secondary-btn" id="copyNoorLink">نسخ رابط التطبيق</button><p id="shareStatus" class="muted"></p></article>
 <p class="muted">تنبيه: التطبيق يتيح الدعاء لهما ومشاركة الخير. مسألة إهداء ثواب تلاوة القرآن للميت فيها خلاف فقهي؛ يُرجع فيها إلى عالم موثوق أو جهة الإفتاء التي تتبعها.</p>`);
 $('#copySadaqaDua').onclick=async()=>{try{await navigator.clipboard.writeText(dua);$('#shareStatus').textContent='تم نسخ الدعاء.'}catch(e){$('#shareStatus').textContent='تعذر النسخ تلقائيًا؛ يمكنك تحديد الدعاء ونسخه.'}};
 $('#listenSadaqaDua').onclick=()=>speakArabic(dua);
 $('#copyNoorLink').onclick=async()=>{try{await navigator.clipboard.writeText(link);$('#shareStatus').textContent='تم نسخ رابط التطبيق.'}catch(e){$('#shareStatus').textContent='تعذر النسخ تلقائيًا. الرابط: '+link}};
 $('#shareNoor').onclick=async()=>{if(navigator.share){try{await navigator.share({title:'نور لا ينقطع',text:'تطبيق أذكار وقرآن ودعاء، صدقة جارية عن روح عمر رمضان وعمرو الجوهري.',url:link});$('#shareStatus').textContent='شكرًا لمشاركة الخير.'}catch(e){if(e.name!=='AbortError')$('#shareStatus').textContent='تعذرت المشاركة؛ استخدم زر نسخ الرابط.'}}else{try{await navigator.clipboard.writeText(link);$('#shareStatus').textContent='المشاركة غير مدعومة هنا؛ تم نسخ الرابط.'}catch(e){$('#shareStatus').textContent='انسخ الرابط يدويًا: '+link}}};
}
function showReminders(){
 const cfg=JSON.parse(localStorage.getItem('noorReminders')||'{"enabled":false,"morning":"07:00","evening":"17:00"}');
 openModal('تنبيهات الأذكار',`<p class="muted">اختر وقت تذكير الصباح والمساء. التنبيه يعمل حاليًا أثناء فتح التطبيق فقط؛ لا يمكن ضمان تنبيه في الخلفية أو بعد إغلاق التطبيق دون خدمة إشعارات خارجية.</p>
 <label style="display:flex;gap:10px;align-items:center;margin:16px 0"><input id="remindersEnabled" type="checkbox" ${cfg.enabled?'checked':''}> تفعيل التذكيرات</label>
 <div style="display:grid;gap:12px"><label>تذكير أذكار الصباح <input id="morningTime" type="time" value="${safe(cfg.morning||'07:00')}"></label>
 <label>تذكير أذكار المساء <input id="eveningTime" type="time" value="${safe(cfg.evening||'17:00')}"></label>
 <button class="primary-btn" id="saveReminders">حفظ الإعدادات والسماح بالتنبيهات</button>
 <p id="reminderStatus" class="muted"></p></div>`);
 $('#saveReminders').onclick=async()=>{
  const enabled=$('#remindersEnabled').checked;
  const next={enabled,morning:$('#morningTime').value||'07:00',evening:$('#eveningTime').value||'17:00'};
  if(enabled){
   if(!('Notification'in window)){$('#reminderStatus').textContent='هذا المتصفح لا يدعم الإشعارات.';return}
   let permission=Notification.permission;
   if(permission==='default')permission=await Notification.requestPermission();
   if(permission!=='granted'){$('#reminderStatus').textContent='لم يتم منح إذن الإشعارات. اسمح بها من إعدادات المتصفح ثم حاول مجددًا.';return}
  }
  localStorage.setItem('noorReminders',JSON.stringify(next));
  $('#reminderStatus').textContent=enabled?'تم حفظ المواعيد. اترك التطبيق مفتوحًا لتصل التذكيرات في أوقاتها.':'تم إيقاف التذكيرات.';
  checkReminders();
 };
}
async function sendReminder(titleText,bodyText,tag){
 try{
  if('serviceWorker'in navigator){
   const reg=await navigator.serviceWorker.ready;
   await reg.showNotification(titleText,{body:bodyText,icon:'./icon.svg',badge:'./icon.svg',tag, dir:'rtl',lang:'ar'});
  }else if('Notification'in window&&Notification.permission==='granted'){
   new Notification(titleText,{body:bodyText,tag});
  }
 }catch(e){}
}
function checkReminders(){
 if(!('Notification'in window)||Notification.permission!=='granted')return;
 const now=new Date(),hhmm=now.toTimeString().slice(0,5),day=now.toDateString();
 const cfg=JSON.parse(localStorage.getItem('noorReminders')||'null');
 if(cfg&&cfg.enabled){
  for(const [kind,time,label] of [['morning',cfg.morning,'أذكار الصباح'],['evening',cfg.evening,'أذكار المساء']]){
   const key='noorReminderSent-'+kind;
   if(hhmm===time&&localStorage.getItem(key)!==day){localStorage.setItem(key,day);sendReminder('نور لا ينقطع','حان وقت '+label+'. افتح التطبيق وابدأ وردك.','noor-'+kind);}
  }
 }
 if(localStorage.getItem('prayerAlerts')==='true'){
  const saved=JSON.parse(localStorage.getItem('prayerTimes')||'null');
  if(saved&&saved.date===day&&saved.timings){
   const labels={Fajr:'الفجر',Dhuhr:'الظهر',Asr:'العصر',Maghrib:'المغرب',Isha:'العشاء'};
   for(const [key,time] of Object.entries(saved.timings)){
    const clean=String(time||'').match(/\\d{1,2}:\\d{2}/)?.[0];
    const normalized=clean?clean.padStart(5,'0'):null,tag='noor-prayer-'+key+'-'+day;
    const sentKey='noorPrayerSent-'+key;
    if(normalized===hhmm&&localStorage.getItem(sentKey)!==day){localStorage.setItem(sentKey,day);sendReminder('حان وقت صلاة '+labels[key],'حيّ على الصلاة.',''+tag);}
   }
  }
 }
}
function openSection(k){({morning:()=>renderAdhkar('morning'),evening:()=>renderAdhkar('evening'),reminders:showReminders,sadaqa:showSadaqa,tasbeeh:showTasbeeh,quran:showQuran,prayer:showPrayer,duas:showDuas})[k]?.()}
document.querySelectorAll('[data-open]').forEach(b=>b.addEventListener('click',()=>openSection(b.dataset.open)));document.querySelector('[data-home]').onclick=close;$('#themeBtn').onclick=()=>{document.body.classList.toggle('dark');localStorage.setItem('dark',document.body.classList.contains('dark'))};if(localStorage.getItem('dark')==='true')document.body.classList.add('dark');$('#dailyAudio').onclick=()=>speakArabic($('#dailyText').textContent);
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));

checkReminders();setInterval(checkReminders,15000);document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkReminders()});
