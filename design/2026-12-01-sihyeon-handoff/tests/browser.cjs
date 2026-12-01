const {chromium}=require('playwright');
const fs=require('fs'),path=require('path');
const root=path.resolve(__dirname,'..');const base=process.env.AX_QA_BASE_URL||'http://127.0.0.1:8000';
const results={date:'2026-12-01',source:'current Figma page 1448:28',checks:[],failures:[],consoleErrors:[],networkFailures:[],screens:0};
function record(name,ok,detail){results.checks.push({name,passed:!!ok,...(detail?{detail}: {})});if(!ok)results.failures.push(name);console.log((ok?'PASS ':'FAIL ')+name);}
(async()=>{
 const browser=await chromium.launch({headless:true,executablePath:process.env.PLAYWRIGHT_CHROMIUM_EXECUTABLE_PATH,args:['--no-sandbox']});
 const page=await browser.newPage({viewport:{width:1512,height:982},deviceScaleFactor:1});
 page.on('pageerror',e=>results.consoleErrors.push(e.message));page.on('requestfailed',r=>results.networkFailures.push(r.url()));
 await page.goto(base+'/index.html?timers=0');await page.waitForFunction(()=>window.AX?.app);await page.evaluate(()=>document.fonts.ready);
 const start=async id=>page.evaluate(id=>{AX.app.engine.clearTimers();AX.app.store.reset();AX.app.engine.navigate(id,{timers:false});},id);
 const frame=()=>page.evaluate(()=>AX.app.store.frame);
 const state=key=>page.evaluate(k=>AX.app.store.get(k),key);
 const click=async id=>{await page.locator('[data-node-id="'+id+'"]').click({timeout:6000});};
 const expectFrame=async id=>page.waitForFunction(id=>AX.app.store.frame===id,id,{timeout:10000});
 try{
  const ids=await page.evaluate(()=>AX_DESIGN.frames.map(f=>f.id));
  const renderIssues=[];
  for(const id of ids){
   const issue=await page.evaluate(id=>{AX.app.engine.navigate(id,{timers:false});const s=document.querySelector('#ax-scene');return (!s||s.dataset.nodeId!==id||!s.childElementCount)?id:null;},id);
   if(issue)renderIssues.push(issue);results.screens++;
  }
  await page.evaluate(()=>document.fonts.ready);
  await page.waitForFunction(()=>[...document.images].every(x=>x.complete));
  const broken=await page.locator('img').evaluateAll(imgs=>imgs.filter(x=>!x.naturalWidth).map(x=>x.src));
  record('157개 화면 실제 DOM 진입',results.screens===157&&!renderIssues.length,renderIssues);
  record('로컬 SVG 에셋 로딩',!broken.length,broken);
  record('원본 글꼴 2종 로딩',await page.evaluate(()=>document.fonts.check('16px "Noto Sans KR"')&&document.fonts.check('16px "Sora"')));
  await start('1448:121');await click('1448:132');await expectFrame('1448:242');
  await page.locator('[name="projectName"]').fill('테스트 공방');await click('1448:258');await expectFrame('1448:363');
  record('프로젝트 입력 후 생성',await state('activeProject').then(v=>v.name==='테스트 공방'));
  await click('1448:371');await click('1448:757');await expectFrame('1448:423');
  await page.locator('[name="idea"]').fill('한글을 담은 수작업 파우치 브랜드를 만들어요.');
  record('동의 전 코칭 시작 비활성',await page.locator('[data-node-id="1448:442"]').isDisabled());
  await click('1448:437');await expectFrame('1448:485');
  record('동의 전환 후 입력 유지',(await page.locator('[name="idea"]').inputValue()).includes('수작업'));
  await click('1448:504');await expectFrame('1448:1112');await click('1448:1123');await expectFrame('1448:1210');
  record('선택 답변과 선택 표시',await state('q1')==='선명하고 개성 있는 인상'&&await page.locator('[data-node-id="1448:1221"]').getAttribute('aria-pressed')==='true');
  await click('1448:1232');await click('1448:1321');await click('1448:1433');await expectFrame('1448:2171');
  record('답변 확인에 두 선택값 반영',(await page.locator('#ax-scene').innerText()).includes('선명하고 개성 있는 인상')&&(await page.locator('#ax-scene').innerText()).includes('유행만 따르는 인상'));
  await click('1448:2191');await expectFrame('1448:2799');
  record('로딩 후 결과 자동 전환',await frame()==='1448:2799'&&(await state('resultBody')).includes('선명하고 개성 있는 인상'));
  await click('1448:2880');await expectFrame('1448:4170');await click('1448:4231');await click('1448:4280');await expectFrame('1448:4377');
  record('저장 결과 완성본 탭',await state('savedQ1')==='선명하고 개성 있는 인상');
  await click('1448:4419');await click('1448:4306');await expectFrame('1448:8699');await click('1448:8751');await expectFrame('1448:4237');record('내보내기 닫기 시 진입 화면 복귀',true);
  await start('1448:423');await page.locator('[name="idea"]').fill('재진입 검사용 초안');await click('1448:444');await expectFrame('1448:121');await page.reload();await page.waitForFunction(()=>window.AX?.app);await click('1448:132');await expectFrame('1448:423');
  record('새로고침 후 저장 화면 이어가기',(await page.locator('[name="idea"]').inputValue())==='재진입 검사용 초안');
  await start('1448:1112');await page.locator('[name="q1"]').fill('시니어 공예의 따뜻한 인상');
  record('직접 작성 후 다음 버튼 활성',!(await page.locator('[data-node-id="1448:1134"]').isDisabled()));
  await click('1448:1134');await expectFrame('1448:1310');await page.locator('[name="q2"]').fill('과장한 홍보는 피하고 싶어요.');await click('1448:1332');await expectFrame('1448:2171');
  record('실제 타이핑 값으로 문답 진행',await state('q1')==='시니어 공예의 따뜻한 인상'&&await state('q2')==='과장한 홍보는 피하고 싶어요.');
  await click('1448:2177');await expectFrame('1448:2227');await page.locator('[name="qDraft"]').fill('수정한 브랜드 인상');await click('1448:2249');await expectFrame('1448:2327');record('직접 답변 수정 후 확인',await state('q1')==='수정한 브랜드 인상');
  await start('1448:4809');await click('1448:4851');await click('1448:6113');await click('1448:5559');await click('1448:5634');await click('1448:5700');await expectFrame('1448:5706');await click('1448:5764');await click('1448:5832');await click('1448:5905');await expectFrame('1448:6394');
  record('IR 필수 확인 전 저장 비활성',await page.locator('[data-node-id="1448:6471"]').isDisabled());
  await click('1448:6442');record('IR 한 항목 확인만으로 완료 불가',await frame()==='1448:6394');await click('1448:6450');await expectFrame('1448:5911');await click('1448:5988');await expectFrame('1448:5994');record('IR 두 항목 확인 후 저장 완료',true);
  await start('1448:859');await page.evaluate(()=>AX.app.store.set('consent',true));await page.locator('[data-node-name="모드 전환 Fast"]').click();record('첨부를 유지한 모드 선택 표시',await frame()==='1448:859'&&(await state('mode')).startsWith('빠름')&&await page.locator('[data-node-name="Mode Fast"]').getAttribute('aria-pressed')==='true');
  await start('1448:8699');await click('1448:8748');await click('1448:8750');await expectFrame('1448:8810');const downloading=page.waitForEvent('download');await click('1448:8861');const downloaded=await downloading;record('텍스트 파일 실제 다운로드',downloaded.suggestedFilename().endsWith('.txt'));await downloaded.saveAs(path.join(__dirname,'qa-download.txt'));
  await start('1448:8054');await page.locator('#asset-upload').setInputFiles({name:'sample-reference.pdf',mimeType:'application/pdf',buffer:Buffer.from('%PDF-1.4\n% test reference\n')});await expectFrame('1448:8232');record('실제 파일 선택과 등록 준비',await state('assetName')==='sample-reference.pdf'&&(await page.locator('#ax-scene').innerText()).includes('sample-reference.pdf'));
  await start('1448:8054');await page.locator('#asset-upload').setInputFiles({name:'wrong.exe',mimeType:'application/octet-stream',buffer:Buffer.from('wrong')});await expectFrame('1448:8578');record('지원하지 않는 파일 형식 오류',true);
  await start('1448:10533');await click('1448:10580');await click('1448:10702');await expectFrame('1448:10710');await click('1448:10755');await click('1448:10828');await expectFrame('1448:11017');await click('1448:11067');await expectFrame('1448:11210');record('스토어 연결·검토·명시적 승인 시뮬레이션',true);
  await page.goto(base+'/handoff.html');await page.waitForSelector('.hd-screen-row');record('개발 가이드 157개 화면 목록',await page.locator('.hd-screen-row').count()===157);
  await page.getByRole('button',{name:'컴포넌트',exact:true}).click();record('원본 컴포넌트 상태 6종 렌더',await page.locator('.hd-component-card').count()===6);await page.screenshot({path:path.join(__dirname,'handoff-guide-qa.png'),animations:'disabled'});
  await page.goto('file://'+root+'/00_OPEN_PROTOTYPE.html?persist=0&timers=0#screen=1448%3A2171');await page.waitForFunction(()=>window.AX?.app);await page.evaluate(()=>document.fonts.ready);record('단독 HTML 파일 직접 실행',await page.locator('#ax-scene').getAttribute('data-node-id')==='1448:2171');record('단독 HTML SVG 내장',await page.locator('img').evaluateAll(els=>els.every(e=>e.src.startsWith('data:image/svg+xml'))));
  await page.setViewportSize({width:390,height:844});await page.waitForTimeout(50);record('작은 창에서 캔버스 가로 넘침 없음',await page.evaluate(()=>document.documentElement.scrollWidth<=window.innerWidth+1));
 }catch(e){record('브라우저 시나리오 실행 오류',false,e.stack);await page.screenshot({path:path.join(__dirname,'qa-failure.png'),animations:'disabled'}).catch(()=>{});}
 record('브라우저 JavaScript 오류 없음',results.consoleErrors.length===0,results.consoleErrors);
 results.passed=results.checks.filter(x=>x.passed).length;results.total=results.checks.length;
 fs.writeFileSync(path.join(root,'tests','qa-results.json'),JSON.stringify(results,null,2));console.log(JSON.stringify({passed:results.passed,total:results.total,screens:results.screens,failures:results.failures}));await browser.close();if(results.failures.length)process.exitCode=1;
})().catch(e=>{console.error(e);process.exit(1)});
