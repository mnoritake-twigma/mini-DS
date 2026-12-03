"""Evaluate every Figma variant, then typecheck its generated React/Swift snippet."""
import json,os,urllib.request,subprocess,tempfile
from pathlib import Path
root=Path(__file__).resolve().parents[1]
nodes=[n['id'] for n in json.loads((root/'design/visual.json').read_text()) if n['type']=='COMPONENT']
for language in ['react','swift']:
 docs=json.loads((root/f'design/{language}-parsed.json').read_text())
 payload=json.dumps({'nodeIds':nodes,'figmaDocs':{'all':docs}}).encode()
 req=urllib.request.Request('https://api.figma.com/v1/code_connect/preview_snippets?file_key=Lua6LfDprGG1pYHCGEhXlt',data=payload,headers={'X-Figma-Token':os.environ['FIGMA_ACCESS_TOKEN'],'Content-Type':'application/json'})
 with urllib.request.urlopen(req,timeout=180) as response:results=json.load(response)['meta']['results']
 (root/f'design/{language}-previews.json').write_text(json.dumps(results,ensure_ascii=False,indent=2)+'\n')
 assert len(results)==len(nodes) and all(r.get('snippet') and not r.get('error') for r in results),results
 if language=='react':
  p=root/'react/src/preview-check.tsx'
  p.write_text('import {Button,Icon,Header,StatusBar,TabBar,ListRow,SummaryRow,CouponEntry,CouponCard,Banner,Thumbnail,Avatar} from "./index.js";\n'+'\n'.join('export const snippet'+str(i)+' = '+r['snippet']+';' for i,r in enumerate(results)))
  try:subprocess.run(['npm','run','build'],cwd=root,check=True)
  finally:p.unlink(missing_ok=True)
 else:
  with tempfile.TemporaryDirectory() as td:
   p=Path(td)/'Previews.swift';p.write_text('import SwiftUI\nimport MiniDS\n'+'\n'.join('func snippet'+str(i)+'(){ _ = '+r['snippet']+'\n}' for i,r in enumerate(results)))
   subprocess.run(['swiftc','-typecheck','-I',os.environ.get('MINI_DS_MODULE_PATH','/private/tmp/mini-ds-build/out/Products/Debug'),str(p)],check=True)
 print(f'PASS {language}: {len(nodes)} variant/component snippets',flush=True)
