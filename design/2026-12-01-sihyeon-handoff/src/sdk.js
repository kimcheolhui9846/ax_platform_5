(function(AX){
  'use strict';
  /** Mount an exact source component without mounting the whole prototype.
   * const el = AX.createComponent('1448:2191', {label:'저장', onClick(){}});
   * document.querySelector('#slot').append(el);
   */
  AX.createComponent=function(templateNodeId,props={}){
    const design=window.AX_DESIGN,store=new AX.Store(design,{persist:false}),engine=new AX.PrototypeEngine(design,store);
    const template=engine.nodes.get(templateNodeId);if(!template)throw new Error('Unknown component template: '+templateNodeId);
    const node=structuredClone(template);node.x=0;node.y=0;delete node.transform;
    if(props.width){const dx=(props.width-node.width)/2;node.width=props.width;for(const c of node.children||[])c.x+=dx;}
    for(const[k,v]of Object.entries(node.component||{})){
      if(k.split('#')[0]==='Label'&&props.label!==undefined){v.value=props.label;delete v.boundVariables;}
      if(k==='State'&&props.disabled!==undefined){v.value=props.disabled?'Disabled':'Default';delete v.boundVariables;}
      if(k==='Selected'&&props.selected!==undefined){v.value=props.selected?'On':'Off';delete v.boundVariables;}
    }
    function text(n){if(n.type==='TEXT'&&n.name==='Label'&&props.label!==undefined){n.text=props.label;if(n.bindings)delete n.bindings.characters;}for(const c of n.children||[])text(c);}
    text(node);
    const renderer=new AX.Renderer(design,store,engine,{onAction:()=>props.onClick&&props.onClick()});
    const el=renderer.create(node,true);el.classList.add('ax-component-instance');
    if(props.onClick&&!node.reactions?.length)el.addEventListener('click',props.onClick);
    return el;
  };
})(window.AX=window.AX||{});
