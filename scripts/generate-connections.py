import json
from pathlib import Path
root=Path(__file__).resolve().parents[1]
components=json.loads((root/'design/components.json').read_text())
for framework in ['react','swift']:
 folder=root/'code-connect'/framework
 (folder/'figma.config.json').write_text(json.dumps({'codeConnect':{'include':['*.figma.ts'],'label':'React' if framework=='react' else 'SwiftUI','language':'typescript' if framework=='react' else 'swift'}},indent=2))
 for c in components:
  name=c['name'];swift=framework=='swift';cn='Mini'+name if swift else name
  source=('swift/Sources/MiniDS/'+('MiniIcon.swift' if name=='Icon' else 'Components.swift')) if swift else 'react/src/'+('Icon.tsx' if name=='Icon' else 'components.tsx')
  lines=[f'// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id={c["nodeId"].replace(":","-")}',f'// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/{source}',f'// component={cn}',"import figma from 'figma'",'const instance = figma.selectedInstance;',r'''function quoted(s:string) { return JSON.stringify(s).replace(/\\u([0-9a-fA-F]{4})/g, (_,h) => "\\u{"+h+"}"); }''' if swift else 'const quoted = JSON.stringify;', 'function child(name:string) {const n=instance.findInstance(name);return n?.type === "INSTANCE" ? n.executeTemplate().example : undefined;}']
  args=[]
  for i,p in enumerate(c['properties'].values()):
   n=p['name'];a=''.join(w.title() if j else w.lower() for j,w in enumerate(n.split()));v='p'+str(i)
   if p['type']=='TEXT':expr=f'quoted(instance.getString({json.dumps(n)}))'
   elif p['type']=='BOOLEAN':expr=f'String(instance.getBoolean({json.dumps(n)}))'
   else:expr='instance.getEnum('+json.dumps(n)+', '+json.dumps({o:('.`'+o.lower()+'`' if swift else json.dumps(o.lower())) for o in p['variantOptions']})+')'
   lines.append(f'const {v} = {expr};');args.append(f'{a}: ${{{v}}}' if swift else f'{a}={{${{{v}}}}}')
  children={'Header':[('Leading','leadingIcon')],'ListRow':[('Chevron','chevron')],'CouponEntry':[('Icon','icon'),('Arrow','arrow')],'CouponCard':[('Icon','icon'),('UseButton','useButton')]}.get(name,[])
  for layer,prop in children:
   lines.append(f'const {prop} = child({json.dumps(layer)});')
   args.append(f'{prop}: AnyView(${{{prop}}})' if swift else prop+'={${'+prop+'}}')
  if name=='StatusBar':
   lines.append('const time = quoted(instance.findText("9:41").textContent);');args.append('time: ${time}' if swift else 'time={${time}}')
  if name=='TabBar':
   lines+=['let items = figma.code``;','const tabs = instance.findConnectedInstances(n => n.name === "Icon");','const labels = ["ホーム","いいね！","出品","はたらく","おさいふ"];','for (let i=0;i<tabs.length;i++) {','const tab=tabs[i]; if(tab.type !== "INSTANCE") continue;','const icon=tab.executeTemplate().example;','const id=quoted(String(i)); const label=quoted(instance.findText(labels[i]).textContent);']
   lines.append('items = figma.code`${items}MiniTabItem(id: ${id}, label: ${label}, icon: AnyView(${icon})),\n`;' if swift else 'items = figma.code`${items}{id: ${id}, label: ${label}, icon: ${icon}},\n`;')
   lines.append('}');args.append('items: [${items}], selectedID: "0"' if swift else 'items={[${items}]} selectedId="0"')
  snippet=cn+'(\n '+',\n '.join(args)+'\n)\n' if swift else '<'+cn+'\n '+'\n '.join(args)+'\n/>\n'
  imports=['import SwiftUI','import MiniDS'] if swift else [f'import {{ {cn} }} from "@mnoritake/mini-ds"','import "@mnoritake/mini-ds/styles.css"']
  lines+=['export default {',f' id: {json.dumps(cn)},',f' imports: {json.dumps(imports)},',f' example: figma.code`{snippet}`,',' metadata: {nestable:true}','}']
  (folder/(cn+'.figma.ts')).write_text('\n'.join(lines)+'\n')
print('Generated 24 connections for 12 components')
