// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-89
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/react/src/components.tsx
// component=Thumbnail
import figma from "figma";
const instance = figma.selectedInstance;
const quoted = JSON.stringify;
function child(name: string) {
  const n = instance.findInstance(name);
  return n?.type === "INSTANCE" ? n.executeTemplate().example : undefined;
}
export default {
  id: "Thumbnail",
  imports: [
    'import { Thumbnail } from "@mnoritake/mini-ds"',
    'import "@mnoritake/mini-ds/styles.css"',
  ],
  example: figma.code`<Thumbnail
 
/>
`,
  metadata: { nestable: true },
};
