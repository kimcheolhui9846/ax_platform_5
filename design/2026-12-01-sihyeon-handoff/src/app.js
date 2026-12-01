(function(AX){
  'use strict';
  const design=window.AX_DESIGN;
  const params=new URLSearchParams(location.search);
  const store=new AX.Store(design,{persist:params.get('persist')!=='0'});
  const engine=new AX.PrototypeEngine(design,store);
  const app=document.getElementById('app'),viewport=document.createElement('main'),mount=document.createElement('div');
  viewport.className='ax-viewport';mount.className='ax-scene-mount';viewport.append(mount);app.append(viewport);
  const toast=document.getElementById('toast'),announcer=document.getElementById('screen-live');
  let toastTimer;function notify(text){toast.textContent=text;toast.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.hidden=true,3600);}
  const label=n=>renderer.label(n).trim();
  const owner=n=>engine.frames.get(engine.owners.get(n.id));
  const code=n=>(owner(n)||{}).name?.split('|')[0].trim()||'';
  function questionKey(n){return /^C03-(next|skip)/.test(code(n))?'q2':code(n)==='C03-direct'?'directAnswer':/review/.test(code(n))?'qDraft':'q1';}
  function customAction(n){const l=label(n);return ['답변하고 다음','수정 답변 제출','수정하고 확인하기'].includes(l)&&code(n).startsWith('C03');}
  function isDisabled(n){
    if(customAction(n)){
      const v=store.get(questionKey(n));return !v||v==='미정'||v==='입력란을 눌러 예시 답변을 작성해 주세요.';
    }
    return engine.property(n,'State')==='Disabled';
  }
  const renderer=new AX.Renderer(design,store,engine,{
    isDisabled,isAction:customAction,onAction:action,
    onInput(key,value){
      if(['q1','q2','qDraft','directAnswer'].includes(key)){
        if(key==='directAnswer')store.set('directState',value.trim()?'Default':'Disabled');
        renderer.updateBindings();
      }
    },
    onCommit(){store.save();}
  });
  function scale(){
    const fit=Math.min(window.innerWidth/design.meta.canvas.width,window.innerHeight/design.meta.canvas.height);
    const s=params.get('scale')==='1'?1:Math.max(.25,fit);
    viewport.style.width=design.meta.canvas.width*s+'px';viewport.style.height=design.meta.canvas.height*s+'px';mount.style.transform=`scale(${s})`;
  }
  function hashId(){const match=location.hash.match(/screen=([^&]+)/);return match?decodeURIComponent(match[1]):null;}
  engine.onNavigate=(frame,options)=>{
    renderer.render(frame,mount);scale();document.title=frame.name+' · 시현';announcer.textContent=frame.name.split('|')[1].trim();
    const next='#screen='+encodeURIComponent(frame.id);if(location.hash!==next){if(options&&options.replace)history.replaceState({},'',next);else history.pushState({},'',next);}
    window.dispatchEvent(new CustomEvent('ax:navigate',{detail:{id:frame.id,name:frame.name}}));
  };
  engine.onStateChange=()=>{const active=document.activeElement;const focused=active&&active.matches('input,textarea');if(focused)renderer.updateBindings();else renderer.render(engine.frames.get(store.frame),mount);};
  window.addEventListener('resize',scale);
  window.addEventListener('hashchange',()=>{const id=hashId();if(id&&engine.frames.has(id)&&id!==store.frame)engine.navigate(id,{replace:true,timers:params.get('timers')!=='0'});});
  window.addEventListener('keydown',e=>{if(e.key==='Escape'&&document.activeElement.tagName!=='INPUT'&&document.activeElement.tagName!=='TEXTAREA'){const frame=engine.frames.get(store.frame);if(frame.name.startsWith('M01')){const close=frame.id==='1448:8699'?'1448:8751':frame.id==='1448:8810'?'1448:8862':'1448:8973';engine.click(close);}}});
  async function upload(){
    const picker=document.getElementById('asset-upload');picker.value='';picker.click();
  }
  document.getElementById('asset-upload').addEventListener('change',async e=>{
    const file=e.target.files[0];if(!file)return;
    try{
      engine.navigate('1448:8399',{timers:false});const asset=await AX.adapters.uploadAsset(file);store.assets.push(asset);store.set('assetName',asset.name);store.save();engine.navigate('1448:8232');notify('파일을 선택했어요. 등록 정보를 확인해 주세요.');
    }catch(error){engine.navigate(error.code==='SIZE'?'1448:8638':error.code==='FORMAT'?'1448:8578':'1448:8518');notify(error.message);}
  });
  async function action(node){
    if(isDisabled(node))return;
    const l=label(node),current=code(node);
    try{
      if(customAction(node)){
        const key=questionKey(node),answer=store.get(key);
        if(!answer||answer==='미정'){notify('답변을 선택하거나 작성해 주세요.');return;}
        if(current==='C03-direct'){
          const q=store.get('activeQuestion')==='q2'?'q2':'q1';store.set(q,answer);engine.navigate(q==='q2'?'1448:2171':'1448:1310');return;
        }
        if(/review/.test(current)){store.set('q1',answer);engine.navigate('1448:2327');return;}
        engine.navigate(key==='q2'?(store.get('q1')==='미정'?'1448:2538':'1448:2171'):'1448:1310');return;
      }
      if(current==='P02'&&(/만들|시작/.test(l))){
        const name=store.get('projectName');if(!name||!String(name).trim()){notify('프로젝트 이름을 입력해 주세요.');const field=mount.querySelector('[name="projectName"]');if(field)field.focus();return;}
        store.set('activeProject',{name,description:store.get('projectDescription')||''});
      }
      if(current.startsWith('A02')&&l==='자료 추가'){await upload();return;}
      if(current.startsWith('C06')||current.startsWith('R02')){
        if(l==='복사'||l==='다시 복사')await AX.copyText(store.get(current.startsWith('R02')?'savedBody':'resultBody')||'');
        if(l==='결과 보관함에 저장'||l==='다시 저장'){
          const record=await AX.adapters.saveResult({title:store.get('resultTitle'),body:store.get('resultBody'),q1:store.get('q1'),q2:store.get('q2')});store.records.unshift(record);store.save();
        }
      }
      if(current==='M01-ready'&&(l==='확인하고 돌아가기'||l==='다운로드')){
        const title=store.get('exportTitle')||'시현 결과';const body=store.get('exportReturn')?.startsWith('1448:4')?store.get('savedBody'):store.get('resultBody');
        if(store.get('exportFormat')==='텍스트')AX.downloadText(title+'.txt',body||'');
        else {AX.printDocument(title,body||'');notify('인쇄 대화상자에서 PDF로 저장할 수 있어요.');}
      }
      if(current.startsWith('J08')&&l==='저장·내보내기'&&store.get('facts')&&store.get('rights')){
        const body='제안 목적: '+(store.get('purpose')||'투자용 IR')+'\n\n'+(store.get('proposalAnswer')||'미정')+'\n\n'+Object.entries(store.fields).filter(([k])=>k.startsWith('field_J')).map(([k,v])=>v).join('\n');
        const record=await AX.adapters.saveResult({title:store.get('purpose')||'투자용 IR',body});store.records.unshift(record);store.save();
      }
      if(current==='X03-permission'&&l==='동의하고 연결')await AX.adapters.connectStore();
      if(current==='X03-plan'&&l==='작업 승인·실행')await AX.adapters.executeStorePlan({target:'한글 북&패드 파우치',action:'상품 소개 갱신'});
      if(l==='임시 저장'||l==='저장하고 나가기')await AX.adapters.saveDraft({screenId:store.frame});
      const before=store.frame;engine.click(node.id);
      if(before===store.frame&&!node.reactions?.length)notify('이 항목은 현재 화면의 상태를 표시해요.');
      window.dispatchEvent(new CustomEvent('ax:action',{detail:{nodeId:node.id,label:l,screenId:store.frame}}));
    }catch(error){
      console.error(error);notify(error.message||'작업을 완료하지 못했어요. 다시 시도해 주세요.');
      if(l==='복사'&&current.startsWith('C06'))engine.navigate('1448:3292');
    }
  }
  /* A stable integration surface for any framework and the included QA scripts. */
  AX.app={design,store,engine,renderer,navigate:id=>engine.navigate(id),reset:()=>{engine.clearTimers();store.reset();engine.navigate(design.frames[0].id,{replace:true});},notify};
  const initial=hashId()||store.frame;engine.navigate(engine.frames.has(initial)?initial:design.frames[0].id,{replace:true,timers:params.get('timers')!=='0'});
  window.dispatchEvent(new CustomEvent('ax:ready',{detail:{screens:design.frames.length}}));
})(window.AX=window.AX||{});
