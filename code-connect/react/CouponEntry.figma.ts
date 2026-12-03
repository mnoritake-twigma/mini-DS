// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-43
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/react/src/components.tsx
// component=CouponEntry
import figma from "figma";
const instance = figma.selectedInstance;
const quoted = JSON.stringify;
function child(name: string) {
  const n = instance.findInstance(name);
  return n?.type === "INSTANCE" ? n.executeTemplate().example : undefined;
}
const p0 = quoted(instance.getString("Label"));
const p1 = quoted(instance.getString("Value"));
const icon = child("Icon");
const arrow = child("Arrow");
export default {
  id: "CouponEntry",
  imports: [
    'import { CouponEntry } from "@mnoritake/mini-ds"',
    'import "@mnoritake/mini-ds/styles.css"',
  ],
  example: figma.code`<CouponEntry
 label={${p0}}
 value={${p1}}
 icon={${icon}}
 arrow={${arrow}}
/>
`,
  metadata: { nestable: true },
};
