from pathlib import Path
import base64,json,re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
css=(root/'styles/tokens.css').read_text()+'\n'+(root/'styles/app.css').read_text()
for name in ['NotoSansKR-Variable.ttf','Sora-Variable.ttf']:
 css=css.replace('../assets/fonts/'+name,'data:font/ttf;base64,'+base64.b64encode((root/'assets/fonts'/name).read_bytes()).decode())
html=re.sub(r'<link[^>]+rel="stylesheet"[^>]*>','',html)
html=html.replace('</head>','<style>'+css+'</style></head>')
def inline(match):
 path=root/match.group(1);s=path.read_text()
 if path.name=='design.js':
  j=json.loads(s[s.index('window.AX_DESIGN=')+len('window.AX_DESIGN='):].strip().rstrip(';'))
  def walk(n):
   if n.get('asset'):n['asset']='data:image/svg+xml;base64,'+base64.b64encode((root/n['asset']).read_bytes()).decode()
   for c in n.get('children',[]):walk(c)
  for f in j['frames']:walk(f)
  if j['meta'].get('checkIcon'):j['meta']['checkIcon']='data:image/svg+xml;base64,'+base64.b64encode((root/j['meta']['checkIcon']).read_bytes()).decode()
  s='window.AX_DESIGN='+json.dumps(j,ensure_ascii=False,separators=(',',':'))+';'
 return '<script>'+s.replace('</script','<\\/script')+'</script>'
html=re.sub(r'<script src="([^"]+)"></script>',inline,html)
(root/'00_OPEN_PROTOTYPE.html').write_text(html)
print('standalone',len(html.encode()))
