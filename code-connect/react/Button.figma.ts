// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=4-27
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/react/src/components.tsx
// component=Button
import figma from "figma";
const instance = figma.selectedInstance;
const quoted = JSON.stringify;
function child(name: string) {
  const n = instance.findInstance(name);
  return n?.type === "INSTANCE" ? n.executeTemplate().example : undefined;
}
const p0 = quoted(instance.getString("Label"));
const p1 = instance.getEnum("Variant", {
  Primary: '"primary"',
  Secondary: '"secondary"',
  Tertiary: '"tertiary"',
});
const p2 = instance.getEnum("State", {
  Default: '"default"',
  Disabled: '"disabled"',
});
const p3 = instance.getEnum("Size", { Large: '"large"', Small: '"small"' });
export default {
  id: "Button",
  imports: [
    'import { Button } from "@mnoritake/mini-ds"',
    'import "@mnoritake/mini-ds/styles.css"',
  ],
  example: figma.code`<Button
 label={${p0}}
 variant={${p1}}
 state={${p2}}
 size={${p3}}
/>
`,
  metadata: { nestable: true },
};
