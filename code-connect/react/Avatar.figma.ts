// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-90
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/react/src/components.tsx
// component=Avatar
import figma from "figma";
const instance = figma.selectedInstance;
const quoted = JSON.stringify;
function child(name: string) {
  const n = instance.findInstance(name);
  return n?.type === "INSTANCE" ? n.executeTemplate().example : undefined;
}
export default {
  id: "Avatar",
  imports: [
    'import { Avatar } from "@mnoritake/mini-ds"',
    'import "@mnoritake/mini-ds/styles.css"',
  ],
  example: figma.code`<Avatar
 
/>
`,
  metadata: { nestable: true },
};
