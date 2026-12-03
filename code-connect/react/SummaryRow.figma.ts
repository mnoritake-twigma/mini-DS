// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-42
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/react/src/components.tsx
// component=SummaryRow
import figma from "figma";
const instance = figma.selectedInstance;
const quoted = JSON.stringify;
function child(name: string) {
  const n = instance.findInstance(name);
  return n?.type === "INSTANCE" ? n.executeTemplate().example : undefined;
}
const p0 = quoted(instance.getString("Label"));
const p1 = quoted(instance.getString("Value"));
const p2 = instance.getEnum("Emphasis", {
  Default: '"default"',
  Total: '"total"',
});
export default {
  id: "SummaryRow",
  imports: [
    'import { SummaryRow } from "@mnoritake/mini-ds"',
    'import "@mnoritake/mini-ds/styles.css"',
  ],
  example: figma.code`<SummaryRow
 label={${p0}}
 value={${p1}}
 emphasis={${p2}}
/>
`,
  metadata: { nestable: true },
};
