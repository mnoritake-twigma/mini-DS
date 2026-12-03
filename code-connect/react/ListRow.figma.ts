// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-29
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/react/src/components.tsx
// component=ListRow
import figma from "figma";
const instance = figma.selectedInstance;
const quoted = JSON.stringify;
function child(name: string) {
  const n = instance.findInstance(name);
  return n?.type === "INSTANCE" ? n.executeTemplate().example : undefined;
}
const p0 = quoted(instance.getString("Label"));
const p1 = quoted(instance.getString("Value"));
const p2 = String(instance.getBoolean("Show Chevron"));
const chevron = child("Chevron");
export default {
  id: "ListRow",
  imports: [
    'import { ListRow } from "@mnoritake/mini-ds"',
    'import "@mnoritake/mini-ds/styles.css"',
  ],
  example: figma.code`<ListRow
 label={${p0}}
 value={${p1}}
 showChevron={${p2}}
 chevron={${chevron}}
/>
`,
  metadata: { nestable: true },
};
