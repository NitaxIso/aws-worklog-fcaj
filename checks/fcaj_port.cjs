const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const root = path.resolve(__dirname, '..');
const writes = [];
const preserved = new Map([['fcaj_report_bilingual_v25', 'preserve-me']]);
const context = vm.createContext({ console, URL, Map, localStorage: {getItem: k => preserved.get(k) || null, setItem: (k,v) => writes.push([k,v]), removeItem: k => {throw Error('Unexpected storage removal: '+k);}}, document: {addEventListener() {}, baseURI:'https://example.test/'}, location:{hash:''}, window: {addEventListener(){}}, fetch: async p => ({ok:true,text:async()=>fs.readFileSync(path.join(root,p),'utf8')}) });
vm.runInContext(fs.readFileSync(path.join(root,'static/report-runtime.js'),'utf8'),context);
(async()=>{await vm.runInContext('reportReady',context);
let port = fs.readFileSync(path.join(root,'static/fcaj-port.js'),'utf8');
port = port.replace(/\}\)\(\);\s*$/, 'globalThis.portCheck = {overview,worklog,proposal,events,evaluation};})();');
vm.runInContext(port,context);
for (const lang of ['vi','en']) {
 vm.runInContext(`app.currentLang='${lang}'`,context);
 assert.match(context.portCheck.overview(), /fc-dossier-grid/);
 assert.match(context.portCheck.proposal(), /fc-prop-risks/);
 for(let n=1;n<=11;n++) {
  vm.runInContext(`app.currentRoute='worklog/week-${n}'`,context);
  const html=context.portCheck.worklog();
  assert.match(html,/fc-week-detail/);
  assert.match(html,new RegExp('WEEK '+String(n).padStart(2,'0')));
 }
 for(const route of ['events','events/event-1','events/event-2','events/event-3','events/event-4','workshop','self-evaluation','feedback']) {
  vm.runInContext(`app.currentRoute='${route}'`,context);
  const html=route.startsWith('events')?context.portCheck.events():context.portCheck.evaluation();
  assert.ok(html.length>300,route);
  assert.ok(!html.includes('[object Object]'),route);
 }
}
assert.equal(preserved.get('fcaj_report_bilingual_v25'),'preserve-me');
assert.equal(writes.length,0,'read-only rendering must not write report state');
assert.ok(fs.readFileSync(path.join(root,'index.html'),'utf8').includes('static/fcaj-port.js'));
console.log('Native UI port: VI/EN overview, 11 weeks, proposal, event lists/details, workshop, assessment, feedback; storage preserved.');
const source = fs.readFileSync(path.join(root,'static/fcaj-port.js'),'utf8');
assert.match(source,/function settings\(/,'settings export view exists');
assert.match(source,/highlights:L\(/,'event labels translated');
assert.match(source,/data-export-backup/,'read-only backup available');
assert.match(source,/fc-progress-label.*textContent/,'breadcrumb localized on rerender');

assert.match(source,/querySelectorAll\('\.fc-article figure img'\)/,'blog image lightbox buttons wired');
vm.runInContext("app.currentLang='vi';app.currentRoute='worklog/week-9'",context);
const w9Vi=context.portCheck.worklog();
assert.ok(w9Vi.includes('href="https://docs.aws.amazon.com/end-user-messaging/latest/userguide/nx-sms.html"')&&w9Vi.includes('>AWS End User Messaging Notify</a>'),'Week 9 reference labels render as clickable links');
assert.ok(!w9Vi.includes(']('),'Week 9 table hides raw Markdown link syntax');
vm.runInContext("app.currentLang='vi';app.currentRoute='worklog/week-10'",context);
const w10Vi=context.portCheck.worklog();
assert.equal((w10Vi.match(/>Dự án</g)||[]).length,5,'Week 10 (vi) reference column shows Dự án for all 5 days');
assert.ok(!w10Vi.includes('📄')&&!w10Vi.includes('🔗'),'Worklog references omit leading document/link emoji prefixes');
vm.runInContext("app.currentLang='vi';app.currentRoute='worklog/week-1'",context);
const w1Vi=context.portCheck.worklog();
assert.ok(!w1Vi.includes('📄')&&!w1Vi.includes('🔗'),'Plain-text worklog references omit leading emoji prefixes');
assert.ok(!vm.runInContext("formatRefCell('[bad](javascript:alert(1))')",context).includes('href='),'formatRefCell rejects non-HTTP(S) links');
assert.ok(!source.includes('renderRefLink'),'fcaj-port reuses shared formatRefCell without duplicate helper');
for(const lang of ['vi','en']){
 vm.runInContext(`app.currentLang='${lang}'`,context);
 for(let n=3;n<=10;n++){
  vm.runInContext(`app.currentRoute='worklog/week-${n}'`,context);
  const html=context.portCheck.worklog();
  assert.match(html,/<tbody><tr><td>2<\/td><td><ul><li>/,'Week '+n+' ('+lang+') tasks render as bullet lists matching Week 1-2');
  assert.match(html,/class="fc-outcomes"><h3>[^<]+<\/h3><p[^>]*>1\. /,'Week '+n+' ('+lang+') outcomes use numbered thematic groups matching Week 1-2');
 }
}


assert.equal(vm.runInContext('app.data.worklogs.length',context),11,'Worklog contains 11 weeks after Week 12 removal');
vm.runInContext("app.currentLang='vi';app.currentRoute='worklog/week-11'",context);
const w11Vi=context.portCheck.worklog();
assert.ok(!w11Vi.includes('worklog/week-12'),'Week 11 has no Next link to removed Week 12');
assert.ok(w11Vi.includes('MediMind Medical AI')&&w11Vi.includes('10.0.0.0/16')&&w11Vi.includes('<tbody><tr><td>2</td><td><ul><li>'),'Week 11 VI renders MediMind Medical AI architecture tasks as bullet lists');
vm.runInContext("app.currentLang='en';app.currentRoute='worklog/week-11'",context);
const w11En=context.portCheck.worklog();
assert.ok(w11En.includes('MediMind Medical AI')&&w11En.includes('10.0.0.0/16'),'Week 11 EN renders MediMind Medical AI architecture tasks');

assert.ok(!source.includes('fc-theme')&&!source.includes('fcaj_journal_dark_v1'),'dark mode toggle removed');

for(const [route,eyebrow] of [['workshop','05 / WORKSHOP'],['self-evaluation','06 / SELF-EVALUATION'],['feedback','07 / FEEDBACK']]){
 vm.runInContext(`app.currentLang='vi';app.currentRoute='${route}'`,context);
 const html=context.portCheck.evaluation();
 assert.ok(html.includes(eyebrow)&&!html.includes('05 — 07 / EVALUATION')&&!html.includes('fc-tabs'),route+' renders standalone chapter view');
}
assert.ok(source.includes("['workshop','Workshop','Workshop']")&&source.includes("['self-evaluation','Tự đánh giá','Self-Evaluation']")&&source.includes("['feedback','Đóng góp ý kiến','Feedback']"),'topbar lists 05, 06, 07 separately');

vm.runInContext("app.currentLang='vi';app.currentRoute='self-evaluation'",context);
const seVi=context.portCheck.evaluation();
assert.ok(seVi.includes('>Tốt</th>')&&seVi.includes('>Khá</th>')&&seVi.includes('>Trung bình</th>'),'Self-evaluation renders 3 VI rating columns');
assert.equal((seVi.match(/data-rating="good"/g)||[]).length,8,'8 criteria rated Good (2,3,4,6,9,10,11,12)');
assert.equal((seVi.match(/data-rating="fair"/g)||[]).length,4,'4 criteria rated Fair (1,5,7,8)');
assert.equal((seVi.match(/data-rating="average"/g)||[]).length,0,'0 criteria rated Average');
vm.runInContext("app.currentLang='en';app.currentRoute='self-evaluation'",context);
const seEn=context.portCheck.evaluation();
assert.ok(seEn.includes('>Good</th>')&&seEn.includes('>Fair</th>')&&seEn.includes('>Average</th>'),'Self-evaluation renders 3 EN rating columns');

vm.runInContext("app.currentLang='vi';app.currentRoute='feedback'",context);
const fbVi=context.portCheck.evaluation();
assert.equal((fbVi.match(/<article class="fc-panel">/g)||[]).length,8,'Feedback renders 8 reflection cards (including Satisfaction & Recommendation)');
assert.ok(fbVi.includes('Điều cần cải thiện')&&fbVi.includes('Mức độ hài lòng & Giới thiệu')&&!fbVi.includes('Điều tâm đắc nhất')&&!fbVi.includes('Chia sẻ với cộng đồng')&&!fbVi.includes('Đề xuất cải thiện')&&!fbVi.includes('Tiếp tục đồng hành')&&!fbVi.includes('Chia sẻ khác'),'Removed feedback cards are absent and Satisfaction & Recommendation is present');

vm.runInContext("app.currentLang='vi'",context);
assert.ok(context.portCheck.overview().includes('FCAJ-FPT-SEASON04')&&context.portCheck.overview().includes('<dt>Lớp</dt>'),'Overview displays VI Class field');
vm.runInContext("app.currentLang='en'",context);
assert.ok(context.portCheck.overview().includes('FCAJ-FPT-SEASON04')&&context.portCheck.overview().includes('<dt>Class</dt>'),'Overview displays EN Class field');

assert.equal(vm.runInContext('app.data.eventEntries.length',context),4,'Report includes 4 events');
vm.runInContext("app.currentLang='vi';app.currentRoute='events/event-3'",context);
const ev3Vi=context.portCheck.events();
assert.ok(ev3Vi.includes('From Prototype to Production')&&ev3Vi.includes('4.3-Event3/aws_architecture_strands_agent.jpg'),'Event 3 renders From Prototype to Production (14/11/2026) with architecture evidence photo');
vm.runInContext("app.currentLang='vi';app.currentRoute='events/event-4'",context);
const ev4Vi=context.portCheck.events();
assert.ok(ev4Vi.includes('AWS Student Community Day Vietnam 2026')&&ev4Vi.includes('4.4-Event4/community_day_event_participants_group.jpg'),'Event 4 renders AWS Student Community Day Vietnam 2026 (21/11/2026) with group photo');
vm.runInContext("app.currentLang='vi'",context);
const propVi=context.portCheck.proposal();
assert.ok(propVi.includes('MediMind Clinical AI')&&propVi.includes('medimind-aws-architecture.png')&&propVi.includes('$16.86')&&propVi.includes('$228.76'),'Proposal VI renders MediMind Clinical AI content, architecture diagram, and cost scenarios');
vm.runInContext("app.currentLang='en'",context);
const propEn=context.portCheck.proposal();
assert.ok(propEn.includes('MediMind Clinical AI')&&propEn.includes('medimind-aws-architecture.png')&&propEn.includes('$228.76'),'Proposal EN renders MediMind Clinical AI content and architecture diagram');
assert.equal(vm.runInContext('app.data.workshopChapters.length',context),8,'Workshop includes all 8 chapters (5.1 to 5.8)');
for (const [lang, expected] of [['vi','08 CHƯƠNG WORKSHOP'],['en','8 WORKSHOP CHAPTERS']]) {
 vm.runInContext(`app.currentLang='${lang}';app.currentRoute='workshop/5.7'`,context);
 const ws57=context.portCheck.evaluation();
 assert.ok(ws57.includes(expected)&&ws57.includes('vF3kyvuShqo')&&ws57.includes('d2typ9pphzk4as.cloudfront.net'),'Workshop 5.7 ('+lang+') renders 8-chapter sidebar, YouTube demo embed, and live HTTPS link');
 vm.runInContext(`app.currentLang='${lang}';app.currentRoute='workshop/5.8'`,context);
 const ws58=context.portCheck.evaluation();
 assert.ok(ws58.includes(expected)&&ws58.includes('Hybrid')&&ws58.includes('Fargate'),'Workshop 5.8 ('+lang+') renders Future Enhancements with Hybrid OCR and ECS Fargate');
}
})().catch(e=>{console.error(e);process.exitCode=1;});
