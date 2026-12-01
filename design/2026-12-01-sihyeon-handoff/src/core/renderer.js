(function (AX) {
  'use strict';
  const px = v => (Number(v) || 0) + 'px';
  const rgba = c => c ? `rgba(${Math.round(c.r*255)},${Math.round(c.g*255)},${Math.round(c.b*255)},${c.a === undefined ? 1 : c.a})` : 'transparent';
  const safe = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&apos;'}[c]));
  function inverse(t) {
    const [[a,b,c],[d,e,f]] = t, det = a*e-b*d;
    if (!det) return [1,0,0,1,0,0];
    return [e/det,-d/det,-b/det,a/det,(b*f-e*c)/det,(d*c-a*f)/det];
  }
  class Renderer {
    constructor(design, store, engine, options = {}) {
      this.design = design; this.store = store; this.engine = engine; this.options = options;
      this.current = null; this.elements = new Map();
    }
    color(paint) {
      const id = paint.boundVariables && paint.boundVariables.color && paint.boundVariables.color.id;
      const color = id ? this.store.get(id) : paint.color;
      return rgba({...color, a:(color && color.a === undefined ? 1 : color && color.a) * (paint.opacity === undefined ? 1 : paint.opacity)});
    }
    paint(p) {
      if (!p || p.visible === false) return null;
      if (p.type === 'SOLID') return `linear-gradient(${this.color(p)},${this.color(p)})`;
      if (p.type === 'IMAGE') return this.options.images && this.options.images[p.imageHash] ? `url("${this.options.images[p.imageHash]}")` : null;
      if (!p.type.startsWith('GRADIENT')) return null;
      const transform = inverse(p.gradientTransform || [[1,0,0],[0,1,0]]).join(' ');
      const stops = (p.gradientStops || []).map(s => `<stop offset="${s.position}" stop-color="${safe(rgba(s.color))}"/>`).join('');
      let definition;
      if (p.type === 'GRADIENT_RADIAL') definition = `<radialGradient id="g" cx="0.5" cy="0.5" r="0.5" gradientTransform="matrix(${transform})">${stops}</radialGradient>`;
      else definition = `<linearGradient id="g" x1="0" y1="0.5" x2="1" y2="0.5" gradientTransform="matrix(${transform})">${stops}</linearGradient>`;
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 100 100" preserveAspectRatio="none"><defs>${definition}</defs><rect width="100" height="100" fill="url(#g)" opacity="${p.opacity === undefined ? 1 : p.opacity}"/></svg>`;
      return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
    }
    paints(node, kind, original) {
      const paints = structuredClone(original || []);
      const aliases = node.bindings && node.bindings[kind];
      if (Array.isArray(aliases)) aliases.forEach((a,i) => {
        const v = this.store.get(a.id);
        if (v && typeof v === 'object' && 'r' in v) paints[i] = {...(paints[i] || {type:'SOLID'}), color:v};
      });
      return paints;
    }
    textStyle(node) {
      const t = node.typography || {}, s = this.design.styles[node.style] || {};
      const family = t.fontName && t.fontName.family || 'Noto Sans KR';
      const f = {fontFamily:`"${family}",sans-serif`, fontSize:px(t.fontSize || 14), fontWeight:String(t.fontWeight || this.weight(t.fontName && t.fontName.style)), textAlign:(t.textAlignHorizontal || 'LEFT').toLowerCase(), whiteSpace:'pre-wrap', wordBreak:'keep-all', overflowWrap:'break-word', color:this.color((s.fills || [])[0] || {color:{r:0.09,g:0.14,b:0.23}})};
      if (t.textAutoResize === 'WIDTH_AND_HEIGHT') {f.whiteSpace='pre';f.overflow='visible';f.overflowWrap='normal';f.wordBreak='normal';}
      if (t.lineHeight && t.lineHeight.unit === 'PIXELS') f.lineHeight = px(t.lineHeight.value);
      else if (t.lineHeight && t.lineHeight.unit === 'PERCENT') f.lineHeight = String(t.lineHeight.value/100);
      else f.lineHeight = '1.45';
      if (t.letterSpacing) f.letterSpacing = t.letterSpacing.unit === 'PERCENT' ? t.letterSpacing.value/100+'em' : px(t.letterSpacing.value);
      if (t.textDecoration === 'UNDERLINE') f.textDecoration = 'underline';
      if (t.textCase === 'UPPER') f.textTransform = 'uppercase';
      if (t.textCase === 'LOWER') f.textTransform = 'lowercase';
      if (t.textAlignVertical === 'CENTER') {f.display='flex';f.flexDirection='column';f.justifyContent='center';}
      return f;
    }
    weight(style = '') { return /Black|Heavy/.test(style)?900:/ExtraBold/.test(style)?800:/Semi/.test(style)?600:/Bold/.test(style)?700:/Medium/.test(style)?500:/Light/.test(style)?300:400; }
    position(node, root = false) {
      const out = {position:root?'relative':'absolute',left:root?'0':px(node.x),top:root?'0':px(node.y),width:px(node.width),height:px(node.height)};
      if (node.transform) {
        const [[a,b,x],[c,d,y]]=node.transform;
        out.left='0';out.top='0';out.transformOrigin='0 0';out.transform=`matrix(${a},${c},${b},${d},${x},${y})`;
      }
      return out;
    }
    visual(node) {
      const s=this.design.styles[node.style] || {}, out={};
      if (s.opacity !== undefined) out.opacity=String(s.opacity);
      const backgrounds=this.paints(node,'fills',s.fills).map(p=>this.paint(p)).filter(Boolean).reverse();
      if (backgrounds.length && node.type!=='TEXT') {out.backgroundImage=backgrounds.join(',');out.backgroundSize='100% 100%';out.backgroundRepeat='no-repeat';}
      const radius = s.cornerRadius;
      if (node.type==='ELLIPSE') out.borderRadius='50%';
      else if (typeof radius==='number') out.borderRadius=px(radius);
      else out.borderRadius=[s.topLeftRadius||0,s.topRightRadius||0,s.bottomRightRadius||0,s.bottomLeftRadius||0].map(px).join(' ');
      const shadows=[];
      const stroke=this.paints(node,'strokes',s.strokes).find(p=>p.visible!==false);
      if (stroke) shadows.push(`${s.strokeAlign==='OUTSIDE'?'':'inset '}0 0 0 ${s.strokeWeight || 1}px ${this.color(stroke)}`);
      for(const e of s.effects || []) if(e.visible!==false){
        if(e.type==='DROP_SHADOW'||e.type==='INNER_SHADOW')shadows.push(`${e.type==='INNER_SHADOW'?'inset ':''}${e.offset.x}px ${e.offset.y}px ${e.radius}px ${e.spread || 0}px ${rgba(e.color)}`);
        if(e.type==='LAYER_BLUR')out.filter=`blur(${e.radius}px)`;
        if(e.type==='BACKGROUND_BLUR')out.backdropFilter=`blur(${e.radius}px)`;
      }
      if(shadows.length)out.boxShadow=shadows.join(',');
      if(s.clipsContent)out.overflow='hidden';
      return out;
    }
    selectedMark(el,node) {
      const selected=this.engine.property(node,'Selected'); if(selected===undefined)return;
      const existing=(node.children||[]).some(c=>c.name==='Selected mark');
      if(selected==='On'&&!existing){
        const mark=document.createElement('img');mark.alt='';mark.setAttribute('aria-hidden','true');mark.src=this.design.meta.checkIcon;
        mark.className='ax-selected-mark';const label=(node.children||[]).find(c=>c.type==='TEXT');
        mark.style.left=px(label?Math.max(8,label.x-22):12);mark.style.top=px((node.height-16)/2);el.append(mark);
        if(label){const child=el.querySelector('[data-node-id="'+CSS.escape(label.id)+'"]');if(child)child.style.transform='translateX(7px)';}
      }
    }
    create(node, root = false) {
      const context={design:this.design,store:this.store,engine:this.engine,...this.options};
      const isButton=node.type==='INSTANCE'&&node.component&&Object.keys(node.component).some(k=>['State','Selected','Kind'].includes(k.split('#')[0]));
      let el;
      if(isButton)el=AX.Button.create(node,context);
      else if(node.name==='전역 메뉴')el=AX.Navigation.create(node);
      else if(node.type==='FRAME'&&/작업 카드|작업 패널|진행 및 정리|작가 제안서 · 작업 영역/.test(node.name))el=AX.Panel.create(node);
      else el=document.createElement('div');
      el.classList.add('ax-node');el.dataset.nodeId=node.id;el.dataset.nodeName=node.name;el.dataset.nodeType=node.type;
      this.elements.set(node.id,el);
      Object.assign(el.style,this.position(node,root),this.visual(node));
      const visible=node.bindings&&node.bindings.visible;
      if((visible&&!this.store.get(visible.id))||(!visible&&node.visible===false))el.style.display='none';
      if(node.name==='Selected mark')el.classList.add('ax-source-selected-mark');
      if(/^Mode (Fast|Standard|Precise)$/.test(node.name)){const mode=node.name.includes('Fast')?'빠름':node.name.includes('Precise')?'정밀':'스탠다드';const selected=String(this.store.get('mode')||'').startsWith(mode);el.classList.add('ax-mode-option',selected?'is-selected':'is-unselected');el.setAttribute('aria-pressed',String(selected));}
      if(node.inlineField){
        const spec=node.inlineField;
        const pseudo={...node,field:spec,children:[{id:node.id,x:0,y:0,width:node.width,height:node.height}]};
        el.classList.add('ax-inline-field');el.append(AX.Field.create(pseudo,context,this.textStyle(node)));
      }else if(node.type==='TEXT'){
        Object.assign(el.style,this.textStyle(node));
        const alias=node.bindings&&node.bindings.characters;
        el.textContent=alias?String(this.store.get(alias.id)??node.text??''):node.text||'';
        if(this.current&&this.current.name.startsWith('A02')&&this.store.get('assetName')&&/\.pdf/.test(node.text||''))el.textContent=this.store.get('assetName')+' · 파일 선택 완료';
        el.classList.add('ax-text');
      }else if(node.svg){
        const img=document.createElement('img');img.src=node.asset;img.alt='';img.draggable=false;img.setAttribute('aria-hidden','true');
        img.style.cssText='display:block;width:100%;height:100%;object-fit:contain;pointer-events:none';el.append(img);
        /* The exported SVG already contains its paints. */
        el.style.backgroundImage='none';el.style.boxShadow='none';
      }else if(node.field){
        const text=(node.children||[]).find(c=>c.id===node.field.textId);
        el.classList.add('ax-field');el.append(AX.Field.create(node,context,this.textStyle(text||node)));
      }else{
        for(const child of node.children||[])el.append(this.create(child));
      }
      if(isButton)this.selectedMark(el,node);
      const clickable=(node.reactions||[]).some(r=>r.trigger.type==='ON_CLICK')||(this.options.isAction&&this.options.isAction(node));
      if(clickable&&!node.field){
        el.classList.add('ax-interactive');
        if(!isButton){el.setAttribute('role','button');el.tabIndex=0;el.setAttribute('aria-label',this.label(node));}
        el.addEventListener('click',e=>{e.stopPropagation();if(!el.disabled)this.options.onAction&&this.options.onAction(node);});
        if(!isButton)el.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();e.stopPropagation();this.options.onAction&&this.options.onAction(node);}});
      }
      return el;
    }
    label(node) {
      const parts=[];const walk=n=>{if(n.type==='TEXT')parts.push(n.bindings&&n.bindings.characters?this.store.get(n.bindings.characters.id):n.text);for(const c of n.children||[])walk(c);};walk(node);
      return parts.filter(Boolean).join(' ').slice(0,240)||node.name;
    }
    render(frame,mount) {
      this.current=frame;this.elements.clear();
      const scene=this.create(frame,true);scene.id='ax-scene';scene.classList.add('ax-scene');scene.setAttribute('aria-label',frame.name.split('|')[1].trim());
      mount.replaceChildren(scene);return scene;
    }
    updateBindings() {
      for(const[id,el]of this.elements){
        const n=this.engine.nodes.get(id);if(!n)continue;
        if(n.type==='TEXT'&&!n.inlineField&&n.bindings&&n.bindings.characters)el.textContent=String(this.store.get(n.bindings.characters.id)??'');
        if(n.bindings&&n.bindings.visible)el.style.display=this.store.get(n.bindings.visible.id)?'':'none';
        const disabled=this.options.isDisabled?this.options.isDisabled(n):this.engine.property(n,'State')==='Disabled';
        if(el.tagName==='BUTTON'){el.disabled=disabled;el.setAttribute('aria-disabled',String(disabled));}
      }
    }
  }
  AX.Renderer=Renderer;AX.colorToCss=rgba;
})(window.AX=window.AX||{});
