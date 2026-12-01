(function(AX){
  'use strict';
  /* Replace these adapters with authenticated API calls in the production app. */
  AX.adapters={
    async saveDraft(payload){return {ok:true,id:'local-draft',savedAt:new Date().toISOString(),...payload};},
    async saveResult(payload){return {ok:true,id:'local-result-'+Date.now(),savedAt:new Date().toISOString(),...payload};},
    async generateResult(payload){return {ok:true,body:payload.answer1Label+': '+payload.answer1+'\n'+payload.answer2Label+': '+payload.answer2+'\n\n'+payload.guidance};},
    async connectStore(){return {ok:true,provider:'demo',connected:true};},
    async executeStorePlan(plan){return {ok:true,executionId:'demo-'+Date.now(),mode:'local-simulation',plan};},
    async uploadAsset(file){
      const allowed=['application/pdf','image/png','image/jpeg','image/webp','text/plain'];
      if(!allowed.includes(file.type))throw Object.assign(new Error('PDF, PNG, JPG, WebP, TXT 파일을 선택해 주세요.'),{code:'FORMAT'});
      if(file.size>20*1024*1024)throw Object.assign(new Error('20MB 이하 파일을 선택해 주세요.'),{code:'SIZE'});
      return {ok:true,id:'asset-'+Date.now(),name:file.name,type:file.type,size:file.size,uploadedAt:new Date().toISOString()};
    }
  };
  AX.downloadText=(filename,text,type='text/plain;charset=utf-8')=>{
    const url=URL.createObjectURL(new Blob(['\uFEFF',text],{type}));const a=document.createElement('a');a.href=url;a.download=filename;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);
  };
  AX.copyText=async text=>{
    if(navigator.clipboard&&window.isSecureContext)return navigator.clipboard.writeText(text);
    const field=document.createElement('textarea');field.value=text;field.style.cssText='position:fixed;opacity:0;left:-9999px';document.body.append(field);field.select();const ok=document.execCommand('copy');field.remove();if(!ok)throw new Error('복사 권한을 확인해 주세요.');
  };
  AX.printDocument=(title,body)=>{
    const iframe=document.createElement('iframe');iframe.style.cssText='position:fixed;left:-9999px;width:1px;height:1px;border:0';document.body.append(iframe);
    const doc=iframe.contentDocument;doc.open();doc.write('<!doctype html><html lang="ko"><head><meta charset="utf-8"><title></title><style>body{font-family:"Noto Sans KR",sans-serif;line-height:1.8;padding:32px;color:#17243a}h1{font-size:26px}pre{white-space:pre-wrap;font:inherit}@page{size:A4;margin:16mm}</style></head><body><h1></h1><pre></pre></body></html>');doc.close();doc.title=title;doc.querySelector('h1').textContent=title;doc.querySelector('pre').textContent=body;
    iframe.contentWindow.focus();iframe.contentWindow.print();setTimeout(()=>iframe.remove(),1500);
  };
})(window.AX=window.AX||{});
