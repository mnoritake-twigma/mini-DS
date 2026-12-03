// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=4-94
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/react/src/Icon.tsx
// component=Icon
import figma from "figma";
const instance = figma.selectedInstance;
const quoted = JSON.stringify;
function child(name: string) {
  const n = instance.findInstance(name);
  return n?.type === "INSTANCE" ? n.executeTemplate().example : undefined;
}
const p0 = instance.getEnum("Name", {
  Close: '"close"',
  Back: '"back"',
  Chevron: '"chevron"',
  More: '"more"',
  Heart: '"heart"',
  Comment: '"comment"',
  Home: '"home"',
  Camera: '"camera"',
  Work: '"work"',
  Wallet: '"wallet"',
  Coupon: '"coupon"',
  Arrow: '"arrow"',
});
export default {
  id: "Icon",
  imports: [
    'import { Icon } from "@mnoritake/mini-ds"',
    'import "@mnoritake/mini-ds/styles.css"',
  ],
  example: figma.code`<Icon
 name={${p0}}
/>
`,
  metadata: { nestable: true },
};
