const $ = id => document.getElementById(id);
let allIssues = [];
let currentOrg = "Dari-Community";
let toastTimer;
let language = "fa";

const translations = {
  fa: {
    brand:"جامعه دری",workspace:"فضای کاری",overview:"نمای کلی ایشوها",projects:"پروژه‌های گیت‌هاب",livePublic:"داده‌های عمومی گیت‌هاب",
    openCollab:"همکاری آزاد و همگانی",eyebrow:"مرکز مدیریت مشارکت‌کنندگان",headline:'کارهای باز،<br><em>فرصت‌های همکاری.</em>',
    subtitle:"تمام ایشوهای باز مخازن جامعه دری را در یک مکان ببین و مدیریت کن.",organization:"سازمان گیت‌هاب",orgLabel:"نام سازمان",load:"بارگذاری ایشوها",
    theme:"حالت تاریک",themeLight:"حالت روشن",github:"گیت‌هاب",openIssues:"ایشوهای باز",allRepos:"در تمام مخازن بارگذاری‌شده",repositories:"مخازن",
    withIssues:"دارای ایشوی باز",unassigned:"بدون مسئول",waitingOwner:"در انتظار یک مسئول",contributors:"مشارکت‌کنندگان",uniqueAssignees:"افراد دارای ایشوی سپرده‌شده",
    workQueue:"صف کارها",allOpen:"تمام ایشوهای باز",search:"جست‌وجوی عنوان، مخزن یا برچسب...",allAssignments:"تمام وضعیت‌ها",assigned:"دارای مسئول",
    recentlyUpdated:"آخرین به‌روزرسانی",recentlyCreated:"تازه‌ترین ایجادشده",mostDiscussed:"بیشترین گفتگو",issueList:"فهرست ایشوها",
    readyTitle:"برای شروع آماده‌ایم",readyText:"نام سازمان را بارگذاری کن تا ایشوهای باز اینجا نمایش داده شوند.",demo:"نمایش نمونه آزمایشی",
    apiNote:"اطلاعات از API عمومی گیت‌هاب دریافت می‌شود.",refresh:"تازه‌سازی",footer:"ساخته‌شده برای همکاری آزاد",
    noMatches:"ایشویی پیدا نشد",tryFilters:"عبارت جست‌وجو یا فیلترها را تغییر بده.",showing:"نمایش",of:"از",issues:"ایشو",
    updated:"به‌روزرسانی شد",today:"امروز",yesterday:"دیروز",daysAgo:"روز پیش",monthsAgo:"ماه پیش",yearsAgo:"سال پیش",
    loaded:"ایشو بارگذاری شد.",loading:"در حال دریافت مخازن و ایشوهای باز از گیت‌هاب...",invalidOrg:"نام معتبر سازمان گیت‌هاب را وارد کن.",
    failedTitle:"بارگذاری سازمان ممکن نشد",failedHint:"نام سازمان، اتصال اینترنت یا محدودیت API گیت‌هاب را بررسی کن.",
    notFound:"سازمان یا مخزن پیدا نشد، یا عمومی نیست.",rateLimit:"محدودیت درخواست GitHub API فعال شده است. کمی بعد دوباره تلاش کن.",
    http:"پاسخ خطا از گیت‌هاب",unexpected:"پاسخ غیرمنتظره از گیت‌هاب.",sample:"پیش‌نمایش نمونه",sampleNote:"داده‌های نمونه را می‌بینی. برای دریافت اطلاعات واقعی، یک سازمان را بارگذاری کن.",
    sampleLoaded:"پیش‌نمایش نمونه بارگذاری شد.",requestFailed:"درخواست به گیت‌هاب ناموفق بود.",noAssignee:"بدون مسئول",comments:"دیدگاه"
  },
  ps: {
    brand:"دري ټولنه",workspace:"کاري ځای",overview:"د مسئلو لنډیز",projects:"د ګېټ‌هاب پروژې",livePublic:"د ګېټ‌هاب عامه معلومات",
    openCollab:"ازاد او ګډ کار",eyebrow:"د ونډه‌اخیستونکو د مدیریت مرکز",headline:'پرانیستي کارونه،<br><em>د همکارۍ فرصتونه.</em>',
    subtitle:"د دري ټولنې د ټولو زېرمتونونو پرانیستې مسئلې په یوه ځای کې وګورئ او اداره یې کړئ.",organization:"د ګېټ‌هاب سازمان",orgLabel:"د سازمان نوم",load:"مسئلې راښکته کړئ",
    theme:"تیاره بڼه",themeLight:"روښانه بڼه",github:"ګېټ‌هاب",openIssues:"پرانیستې مسئلې",allRepos:"په ټولو پورته شویو زېرمتونونو کې",repositories:"زېرمتونونه",
    withIssues:"پرانیستې مسئلې لري",unassigned:"بې‌مسؤلیته",waitingOwner:"د مسؤل په تمه",contributors:"ونډه‌اخیستونکي",uniqueAssignees:"هغه کسان چې مسئلې ورسپارل شوې دي",
    workQueue:"د کارونو کتار",allOpen:"ټولې پرانیستې مسئلې",search:"سرلیک، زېرمتون یا نښه ولټوئ...",allAssignments:"ټول حالتونه",assigned:"مسؤل لري",
    recentlyUpdated:"وروستی تازه شوی",recentlyCreated:"وروستی جوړ شوی",mostDiscussed:"ډېرې خبرې پرې شوې",issueList:"د مسئلو لړلیک",
    readyTitle:"پیل ته چمتو یو",readyText:"د سازمان نوم ولیکئ، څو پرانیستې مسئلې دلته ښکاره شي.",demo:"د نمونې کتنه",
    apiNote:"معلومات د ګېټ‌هاب له عامه API څخه ترلاسه کېږي.",refresh:"تازه کول",footer:"د ازادې همکارۍ لپاره جوړ شوی",
    noMatches:"کومه مسئله ونه موندل شوه",tryFilters:"د لټون متن یا چاڼګرونه بدل کړئ.",showing:"ښودل",of:"له",issues:"مسئلې",
    updated:"تازه شوی",today:"نن",yesterday:"پرون",daysAgo:"ورځې مخکې",monthsAgo:"میاشتې مخکې",yearsAgo:"کاله مخکې",
    loaded:"مسئلې پورته شوې.",loading:"له ګېټ‌هاب څخه زېرمتونونه او پرانیستې مسئلې ترلاسه کېږي...",invalidOrg:"د ګېټ‌هاب د سازمان سم نوم ولیکئ.",
    failedTitle:"د سازمان معلومات ترلاسه نه شول",failedHint:"د سازمان نوم، انټرنېټ یا د ګېټ‌هاب API محدودیت وګورئ.",
    notFound:"سازمان یا زېرمتون ونه موندل شو، یا عامه نه دی.",rateLimit:"د GitHub API د غوښتنو حد پوره شوی. لږ وروسته بیا هڅه وکړئ.",
    http:"ګېټ‌هاب د تېروتنې ځواب ورکړ",unexpected:"له ګېټ‌هاب څخه نااشنا ځواب ترلاسه شو.",sample:"د نمونې کتنه",sampleNote:"د نمونې معلومات ښکاري. د اصلي معلوماتو لپاره یو سازمان پورته کړئ.",
    sampleLoaded:"د نمونې کتنه پورته شوه.",requestFailed:"ګېټ‌هاب ته غوښتنه ناکامه شوه.",noAssignee:"بې‌مسؤلیته",comments:"تبصرې"
  }
};

function t(key){ return translations[language][key] || translations.fa[key] || key; }
function setLanguage(next) {
  language = next;
  const isPashto = next === "ps";
  document.documentElement.lang = isPashto ? "ps" : "fa";
  document.documentElement.dir = isPashto ? "rtl" : "rtl";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (translations[next][key] !== undefined) el.innerHTML = translations[next][key];
  });
  document.querySelectorAll("[data-placeholder]").forEach(el => el.placeholder = t(el.dataset.placeholder));
  document.querySelectorAll(".lang-btn").forEach(btn => btn.classList.toggle("active", btn.dataset.lang === next));
  updateThemeLabel();
  renderIssues();
}
function updateThemeLabel(){
  const dark = document.documentElement.dataset.theme === "dark";
  $("themeIcon").textContent = dark ? "☀" : "☾";
  const key = dark ? "themeLight" : "theme";
  $("themeBtn").querySelector("[data-i18n='theme']").textContent = t(key);
}
function notify(message) {
  const toast = $("toast"); toast.textContent = message; toast.classList.add("show");
  clearTimeout(toastTimer); toastTimer = setTimeout(() => toast.classList.remove("show"), 2800);
}
function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
}
function toFaDigits(value){return language === "fa" ? String(value).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]) : String(value).replace(/\d/g,d=>"۰۱۲۳۴۵۶۷۸۹"[d]);}
function relativeDate(dateString) {
  const days = Math.max(0, Math.floor((Date.now() - new Date(dateString).getTime()) / 86400000));
  if(days===0)return t("today"); if(days===1)return t("yesterday");
  if(days<30)return `${toFaDigits(days)} ${t("daysAgo")}`;
  if(days<365)return `${toFaDigits(Math.floor(days/30))} ${t("monthsAgo")}`;
  return `${toFaDigits(Math.floor(days/365))} ${t("yearsAgo")}`;
}
function updateStats(issues) {
  $("openCount").textContent=toFaDigits(issues.length);
  $("repoCount").textContent=toFaDigits(new Set(issues.map(i=>i.repository_url.split("/").pop())).size);
  $("unassignedCount").textContent=toFaDigits(issues.filter(i=>!i.assignees?.length).length);
  $("contributorCount").textContent=toFaDigits(new Set(issues.flatMap(i=>(i.assignees||[]).map(a=>a.login))).size);
}
function fillRepoFilter(issues) {
  const select=$("repoFilter"),selected=select.value;
  const repos=[...new Set(issues.map(i=>i.repository_url.split("/").pop()))].sort();
  select.innerHTML=`<option value="">${language==="ps"?"ټول زېرمتونونه":"تمام مخازن"}</option>`+repos.map(r=>`<option value="${escapeHTML(r)}">${escapeHTML(r)}</option>`).join("");
  if(repos.includes(selected))select.value=selected;
}
function renderIssues() {
  if(!allIssues.length){$("resultCount").textContent=toFaDigits(0);$("visibleCount").textContent=`${toFaDigits(0)} ${t("issues")}`;return;}
  const q=$("searchInput").value.trim().toLowerCase(),repo=$("repoFilter").value,assignment=$("assigneeFilter").value,sort=$("sortFilter").value;
  let items=allIssues.filter(i=>{
    const name=i.repository_url.split("/").pop(),hay=[i.title,i.body,name,...(i.labels||[]).map(l=>l.name)].join(" ").toLowerCase();
    return (!q||hay.includes(q))&&(!repo||repo===name)&&!(assignment==="unassigned"&&i.assignees?.length)&&!(assignment==="assigned"&&!i.assignees?.length);
  });
  items.sort((a,b)=>sort==="created"?new Date(b.created_at)-new Date(a.created_at):sort==="comments"?b.comments-a.comments:new Date(b.updated_at)-new Date(a.updated_at));
  $("resultCount").textContent=toFaDigits(items.length);
  $("visibleCount").textContent=`${t("showing")} ${toFaDigits(items.length)} ${t("of")} ${toFaDigits(allIssues.length)} ${t("issues")}`;
  if(!items.length){$("issueList").innerHTML=`<div class="empty-state"><div class="empty-symbol">⌕</div><h3>${t("noMatches")}</h3><p>${t("tryFilters")}</p></div>`;return;}
  $("issueList").innerHTML=items.map(i=>{
    const name=i.repository_url.split("/").pop(),assignee=i.assignees?.[0];
    const labels=(i.labels||[]).slice(0,3).map(l=>`<span class="label-chip">${escapeHTML(l.name)}</span>`).join("");
    const owner=assignee?`<span class="assignee" title="${escapeHTML(assignee.login)}">${escapeHTML(assignee.login.slice(0,2).toUpperCase())}</span>`:`<span class="unassigned-tag">${t("noAssignee")}</span>`;
    return `<article class="issue-row"><div class="issue-status">○</div><div class="issue-content"><a class="issue-title" href="${escapeHTML(i.html_url)}" target="_blank" rel="noreferrer">#${toFaDigits(i.number)} ${escapeHTML(i.title)}</a><div class="issue-meta"><span class="repo-name">${escapeHTML(name)}</span><span>·</span><span>${t("updated")} ${relativeDate(i.updated_at)}</span>${labels}</div></div><div class="issue-right">${owner}<span title="${t("comments")}">▤ ${toFaDigits(i.comments||0)}</span></div></article>`;
  }).join("");
}
async function fetchAllPages(url,headers){
  let out=[],page=1;
  while(page<=10){
    const res=await fetch(`${url}&page=${page}`,{headers});
    if(!res.ok){if(res.status===404)throw Error(t("notFound"));if(res.status===403)throw Error(t("rateLimit"));throw Error(`${t("http")}: ${res.status}`);}
    const data=await res.json();if(!Array.isArray(data))throw Error(t("unexpected"));
    out=out.concat(data);if(data.length<100)break;page++;
  }return out;
}
async function loadIssues(){
  const org=$("orgInput").value.trim();if(!/^[a-zA-Z0-9-]+$/.test(org)){notify(t("invalidOrg"));return;}
  currentOrg=org;$("orgDisplay").textContent=org;$("loadBtn").disabled=true;$("loadBtn").textContent="…";
  $("issueList").innerHTML=`<div class="loading">${t("loading")}</div>`;$("footerMessage").textContent=t("loading");
  try{
    const headers={"Accept":"application/vnd.github+json"};
    const repos=await fetchAllPages(`https://api.github.com/orgs/${encodeURIComponent(org)}/repos?type=public&sort=updated&per_page=100`,headers);
    const names=repos.filter(r=>!r.archived).map(r=>r.name);
    const data=await Promise.all(names.map(async name=>{try{return await fetchAllPages(`https://api.github.com/repos/${encodeURIComponent(org)}/${encodeURIComponent(name)}/issues?state=open&per_page=100`,headers);}catch(e){console.warn(name,e);return[];}}));
    allIssues=data.flat().filter(i=>!i.pull_request).map(i=>({...i,repository_url:i.repository_url||`https://api.github.com/repos/${org}/${i.repository?.name||""}`}));
    updateStats(allIssues);fillRepoFilter(allIssues);renderIssues();
    $("updatedAt").textContent=`${t("updated")} · ${new Date().toLocaleTimeString()}`;
    $("footerMessage").textContent=`${toFaDigits(allIssues.length)} ${t("issues")} · ${toFaDigits(names.length)} ${t("repositories")} · ${org}`;
    $("refreshBtn").disabled=false;notify(`${toFaDigits(allIssues.length)} ${t("loaded")}`);
  }catch(e){
    $("issueList").innerHTML=`<div class="error"><strong>${t("failedTitle")}</strong>${escapeHTML(e.message)}<br><br>${t("failedHint")}</div>`;
    $("footerMessage").textContent=t("requestFailed");notify(t("requestFailed"));
  }finally{$("loadBtn").disabled=false;$("loadBtn").innerHTML=`<span>${t("load")}</span><b>↙</b>`;}
}
function loadDemo(){
  const ago=d=>new Date(Date.now()-d*86400000).toISOString();
  allIssues=[
    {number:42,title:"Add Pashto language support to the starter template",repository_url:"https://api.github.com/repos/Dari-Community/starter",html_url:"https://github.com/Dari-Community/starter/issues",updated_at:ago(1),created_at:ago(4),comments:5,labels:[{name:"enhancement"},{name:"pashto"}],assignees:[]},
    {number:18,title:"Review Dari translations for the programming fundamentals course",repository_url:"https://api.github.com/repos/Dari-Community/programming-fundamentals",html_url:"https://github.com/Dari-Community",updated_at:ago(2),created_at:ago(8),comments:3,labels:[{name:"good first issue"}],assignees:[{login:"contributor-one"}]},
    {number:7,title:"Improve mobile layout for the provinces API documentation",repository_url:"https://api.github.com/repos/Dari-Community/afghanistan-provinces-api",html_url:"https://github.com/Dari-Community",updated_at:ago(5),created_at:ago(10),comments:1,labels:[{name:"design"},{name:"help wanted"}],assignees:[]},
    {number:11,title:"Add usage examples to the country codes API",repository_url:"https://api.github.com/repos/Dari-Community/country-codes-api",html_url:"https://github.com/Dari-Community",updated_at:ago(7),created_at:ago(12),comments:8,labels:[{name:"documentation"}],assignees:[{login:"community-dev"}]}
  ];
  updateStats(allIssues);fillRepoFilter(allIssues);renderIssues();$("updatedAt").textContent=t("sample");$("footerMessage").textContent=t("sampleNote");$("refreshBtn").disabled=false;notify(t("sampleLoaded"));
}
document.querySelectorAll(".lang-btn").forEach(b=>b.addEventListener("click",()=>setLanguage(b.dataset.lang)));
$("themeBtn").addEventListener("click",()=>{document.documentElement.dataset.theme=document.documentElement.dataset.theme==="dark"?"light":"dark";updateThemeLabel();});
$("loadBtn").addEventListener("click",loadIssues);$("orgInput").addEventListener("keydown",e=>{if(e.key==="Enter")loadIssues();});
$("refreshBtn").addEventListener("click",loadIssues);$("demoBtn").addEventListener("click",loadDemo);
["searchInput","repoFilter","assigneeFilter","sortFilter"].forEach(id=>$(id).addEventListener(id==="searchInput"?"input":"change",renderIssues));
setLanguage("fa");
loadIssues();
