// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-88
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/react/src/components.tsx
// component=Banner
import figma from "figma";
const instance = figma.selectedInstance;
const quoted = JSON.stringify;
function child(name: string) {
  const n = instance.findInstance(name);
  return n?.type === "INSTANCE" ? n.executeTemplate().example : undefined;
}
const p0 = quoted(instance.getString("Title"));
const p1 = quoted(instance.getString("Body"));
const p2 = instance.getEnum("Type", { Warning: '"warning"', Info: '"info"' });
export default {
  id: "Banner",
  imports: [
    'import { Banner } from "@mnoritake/mini-ds"',
    'import "@mnoritake/mini-ds/styles.css"',
  ],
  example: figma.code`<Banner
 title={${p0}}
 body={${p1}}
 type={${p2}}
/>
`,
  metadata: { nestable: true },
};
