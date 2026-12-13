const $=id=>document.getElementById(id),KEY="operation2027_v2";
const blank={tasks:[],money:[],goals:[],settings:{workerUrl:"",accessCode:""}};
let data;try{data={...blank,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{data=structuredClone(blank)}
const today=()=>new Date().toISOString().slice(0,10),month=()=>new Date().toISOString().slice(0,7),cash=n=>"৳"+Number(n||0).toLocaleString("en-US");
function save(){localStorage.setItem(KEY,JSON.stringify(data));render()}
function esc(s){return String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function render(){
 $("today").textContent=new Date().toLocaleDateString("bn-BD",{weekday:"long",year:"numeric",month:"long",day:"numeric"});
 let ts=data.tasks.filter(t=>t.date===today()),dn=ts.filter(t=>t.done).length;
 $("taskCount").textContent=`${dn}/${ts.length}`;
 $("monthSpend").textContent=cash(data.money.filter(x=>x.type==="expense"&&x.date.startsWith(month())).reduce((a,x)=>a+x.amount,0));
 $("goalCount").textContent=data.goals.filter(g=>!g.done).length;
 $("taskList").innerHTML=data.tasks.slice().reverse().map(t=>`<div class="item ${t.done?"done":""}"><div class="row between"><span class="tasktitle grow">${esc(t.text)}</span><button class="secondary" data-task="${t.id}">${t.done?"ফেরত":"সম্পন্ন"}</button><button class="danger" data-del-task="${t.id}">×</button></div><small>${t.date}</small></div>`).join("")||'<p class="muted">কোনো কাজ নেই।</p>';
 $("moneyList").innerHTML=data.money.slice().reverse().slice(0,30).map(m=>`<div class="item row between"><div><b>${esc(m.note||"বিবরণ নেই")}</b><br><small>${m.date} · ${m.type==="income"?"আয়":"খরচ"}</small></div><b style="color:${m.type==="income"?"var(--green)":"var(--red)"}">${m.type==="income"?"+":"−"}${cash(m.amount)}</b></div>`).join("")||'<p class="muted">কোনো হিসাব নেই।</p>';
 $("totalIncome").textContent=cash(data.money.filter(x=>x.type==="income").reduce((a,x)=>a+x.amount,0));
 $("totalExpense").textContent=cash(data.money.filter(x=>x.type==="expense").reduce((a,x)=>a+x.amount,0));
 $("goalList").innerHTML=data.goals.map(g=>`<div class="item row between ${g.done?"done":""}"><span class="grow">${esc(g.text)}</span><button class="secondary" data-goal="${g.id}">${g.done?"ফেরত":"সম্পন্ন"}</button><button class="danger" data-del-goal="${g.id}">×</button></div>`).join("")||'<p class="muted">লক্ষ্য যোগ করো।</p>';
 $("workerUrl").value=data.settings.workerUrl||"";$("accessCode").value=data.settings.accessCode||"";
 $("modePill").textContent=navigator.onLine?"ONLINE / OFFLINE":"OFFLINE MODE";
 $("mentorNudge").textContent=ts.length===0?"আজকের সবচেয়ে গুরুত্বপূর্ণ কাজটি যোগ করো।":dn===ts.length?"আজকের সব কাজ সম্পন্ন। দিনের রিপোর্ট লিখে রাখো।":`আজ ${ts.length-dn}টি কাজ বাকি। প্রথম কাজটি এখনই শুরু করো।`;
}
function addTask(v){v=v.trim();if(v)data.tasks.push({id:crypto.randomUUID(),text:v,date:today(),done:false});save()}
$("addTask").onclick=()=>{addTask($("taskInput").value);$("taskInput").value=""};$("addQuick").onclick=()=>{addTask($("quickTask").value);$("quickTask").value=""};
["taskInput","quickTask"].forEach(id=>$(id).addEventListener("keydown",e=>{if(e.key==="Enter")$(id==="taskInput"?"addTask":"addQuick").click()}));
$("taskList").onclick=e=>{let id=e.target.dataset.task,del=e.target.dataset.delTask;if(id){let t=data.tasks.find(x=>x.id===id);t.done=!t.done;save()}if(del){data.tasks=data.tasks.filter(x=>x.id!==del);save()}};
$("addMoney").onclick=()=>{let n=Number($("moneyAmount").value);if(!Number.isFinite(n)||n<=0)return alert("সঠিক টাকার পরিমাণ দাও");data.money.push({id:crypto.randomUUID(),type:$("moneyType").value,amount:n,note:$("moneyNote").value.trim(),date:today()});$("moneyAmount").value="";$("moneyNote").value="";save()};
$("addGoal").onclick=()=>{let v=$("goalInput").value.trim();if(v)data.goals.push({id:crypto.randomUUID(),text:v,done:false});$("goalInput").value="";save()};
$("goalList").onclick=e=>{let id=e.target.dataset.goal,del=e.target.dataset.delGoal;if(id){data.goals.find(x=>x.id===id).done=!data.goals.find(x=>x.id===id).done;save()}if(del){data.goals=data.goals.filter(x=>x.id!==del);save()}};
function tab(n){document.querySelectorAll(".view").forEach(v=>v.classList.toggle("hidden",v.id!==n));document.querySelectorAll(".tab").forEach(b=>b.classList.toggle("active",b.dataset.tab===n))}
document.querySelectorAll(".tab").forEach(b=>b.onclick=()=>tab(b.dataset.tab));$("homeBtn").onclick=()=>tab("home");$("mentorBtn").onclick=()=>tab("mentor");
function bubble(t,w){let d=document.createElement("div");d.className="bubble "+w;d.textContent=t;$("chat").appendChild(d);$("chat").scrollTop=$("chat").scrollHeight}
function localMentor(q){let ts=data.tasks.filter(t=>t.date===today()),pending=ts.filter(t=>!t.done),done=ts.filter(t=>t.done),sp=data.money.filter(x=>x.type==="expense"&&x.date.startsWith(month())).reduce((a,x)=>a+x.amount,0),s=q.toLowerCase();
if(/রিপোর্ট|report|আজকের অবস্থা|কেমন চলছে/.test(s))return `আজকের হিসাব:\nকাজ সম্পন্ন: ${done.length}/${ts.length}\nবাকি: ${pending.length}\nএই মাসের নথিভুক্ত খরচ: ${cash(sp)}\n\nতথ্য নিয়মিত লিখলে রিপোর্ট নির্ভুল হবে।`;
if(/খরচ|টাকা|বাজেট|expense/.test(s))return `এই মাসে নথিভুক্ত খরচ ${cash(sp)}। প্রতিটি খরচ সঙ্গে সঙ্গে লিখবে। তথ্য অসম্পূর্ণ হলে রিপোর্টও অসম্পূর্ণ।`;
if(/কাজ|প্ল্যান|পরিকল্পনা|কি করব|কি করবো/.test(s))return pending.length?`আজকের অসম্পন্ন কাজ:\n${pending.map((t,i)=>(i+1)+". "+t.text).join("\n")}\n\nএকটি বেছে নিয়ে ২৫ মিনিট কাজ করো।`:"আজকের কাজের তালিকা খালি। একটি নির্দিষ্ট কাজ যোগ করো।";
if(/হতাশ|পারছি না|ভয়|ভয়|অজুহাত/.test(s))return "কারণটা নির্দিষ্ট করো—সময়, টাকা, দক্ষতা, নাকি ভয়? কাজ ছোট করে আবার শুরু করব। অপমান নয়, কিন্তু অগ্রগতি ছাড়া কাজ সম্পন্ন ধরা হবে না।";
return "আমি এখন লোকাল Mentor মোডে আছি। কাজ, আয়-ব্যয়, রিপোর্ট বা পরিকল্পনা নিয়ে প্রশ্ন করো। পূর্ণ AI বিশ্লেষণের জন্য Settings-এ Worker সংযোগ প্রয়োজন।"}
async function ask(q){let u=data.settings.workerUrl.trim(),code=data.settings.accessCode;if(!u)return localMentor(q);try{$("aiStatus").textContent="অনলাইন AI উত্তর তৈরি করছে...";let r=await fetch(u.replace(/\/$/,"")+"/chat",{method:"POST",headers:{"Content-Type":"application/json","X-App-Code":code},body:JSON.stringify({message:q,context:{tasks:data.tasks.slice(-30),money:data.money.slice(-40),goals:data.goals}})});let j=await r.json();if(!r.ok)throw Error(j.error||"AI সংযোগ ব্যর্থ");$("aiStatus").textContent="অনলাইন AI সংযুক্ত";return j.reply||"উত্তর পাওয়া যায়নি"}catch(e){$("aiStatus").textContent="অনলাইন AI পাওয়া যাচ্ছে না · লোকাল মোড";return "অনলাইন AI সংযোগ হয়নি: "+e.message+"\n\nলোকাল Mentor:\n"+localMentor(q)}}
$("sendChat").onclick=async()=>{let q=$("chatInput").value.trim();if(!q)return;$("chatInput").value="";bubble(q,"me");bubble(await ask(q),"bot")};
$("chatInput").addEventListener("keydown",e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();$("sendChat").click()}});
$("voiceBtn").onclick=()=>{let SR=window.SpeechRecognition||window.webkitSpeechRecognition;if(!SR)return alert("এই ব্রাউজারে Voice Recognition নেই। Chrome-এ চেষ্টা করো অথবা টাইপ করো।");let r=new SR();r.lang="bn-BD";r.onresult=e=>{$("chatInput").value=e.results[0][0].transcript;$("sendChat").click()};r.onerror=()=>alert("ভয়েস শোনা যায়নি। মাইক্রোফোন অনুমতি ও ইন্টারনেট পরীক্ষা করো।");r.start()};
$("dailyReview").onclick=()=>{let t=data.tasks.filter(x=>x.date===today()),d=t.filter(x=>x.done).length;bubble(`আজকের রিপোর্ট\nকাজ: ${d}/${t.length} সম্পন্ন\nবাকি: ${t.length-d}\n\nযে কাজ হয়নি তার কারণ লিখে আগামীকালের পরিকল্পনা বদলাও।`,"bot");tab("mentor")};
$("saveSettings").onclick=()=>{data.settings.workerUrl=$("workerUrl").value.trim();data.settings.accessCode=$("accessCode").value.trim();save();$("connectionStatus").textContent="সেটিংস সেভ হয়েছে।"};
$("testAI").onclick=async()=>{$("connectionStatus").textContent=await ask("বাংলায় সংক্ষেপে বলো: সংযোগ পরীক্ষা সফল হয়েছে কি?")};
$("exportData").onclick=()=>{let b=new Blob([JSON.stringify(data,null,2)],{type:"application/json"}),a=document.createElement("a");a.href=URL.createObjectURL(b);a.download="operation-2027-backup.json";a.click();URL.revokeObjectURL(a.href)};
$("importBtn").onclick=()=>$("importFile").click();$("importFile").onchange=async e=>{try{let x=JSON.parse(await e.target.files[0].text());if(!Array.isArray(x.tasks)||!Array.isArray(x.money)||!Array.isArray(x.goals))throw Error();data={...blank,...x};save();alert("ব্যাকআপ ফেরত এসেছে")}catch{alert("ব্যাকআপ ফাইলটি সঠিক নয়")}};
$("clearData").onclick=()=>{if(confirm("সব ডেটা মুছে ফেলবে? আগে ব্যাকআপ নাও।")){data=structuredClone(blank);save()}};
addEventListener("online",render);addEventListener("offline",render);if("serviceWorker"in navigator)addEventListener("load",()=>navigator.serviceWorker.register("./sw.js").catch(()=>{}));render();