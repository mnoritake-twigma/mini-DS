// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=4-110
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/react/src/components.tsx
// component=Header
import figma from "figma";
const instance = figma.selectedInstance;
const quoted = JSON.stringify;
function child(name: string) {
  const n = instance.findInstance(name);
  return n?.type === "INSTANCE" ? n.executeTemplate().example : undefined;
}
const p0 = quoted(instance.getString("Title"));
const p1 = instance.getEnum("Leading", { Close: '"close"', Back: '"back"' });
const leadingIcon = child("Leading");
export default {
  id: "Header",
  imports: [
    'import { Header } from "@mnoritake/mini-ds"',
    'import "@mnoritake/mini-ds/styles.css"',
  ],
  example: figma.code`<Header
 title={${p0}}
 leading={${p1}}
 leadingIcon={${leadingIcon}}
/>
`,
  metadata: { nestable: true },
};
