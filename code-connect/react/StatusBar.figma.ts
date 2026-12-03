// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=4-96
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/react/src/components.tsx
// component=StatusBar
import figma from "figma";
const instance = figma.selectedInstance;
const quoted = JSON.stringify;
function child(name: string) {
  const n = instance.findInstance(name);
  return n?.type === "INSTANCE" ? n.executeTemplate().example : undefined;
}
const time = quoted(instance.findText("9:41").textContent);
export default {
  id: "StatusBar",
  imports: [
    'import { StatusBar } from "@mnoritake/mini-ds"',
    'import "@mnoritake/mini-ds/styles.css"',
  ],
  example: figma.code`<StatusBar
 time={${time}}
/>
`,
  metadata: { nestable: true },
};
