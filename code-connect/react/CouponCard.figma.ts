// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-81
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/react/src/components.tsx
// component=CouponCard
import figma from "figma";
const instance = figma.selectedInstance;
const quoted = JSON.stringify;
function child(name: string) {
  const n = instance.findInstance(name);
  return n?.type === "INSTANCE" ? n.executeTemplate().example : undefined;
}
const p0 = quoted(instance.getString("Amount"));
const p1 = quoted(instance.getString("Title"));
const p2 = quoted(instance.getString("Condition"));
const p3 = quoted(instance.getString("Expiry"));
const p4 = instance.getEnum("State", {
  Available: '"available"',
  Unavailable: '"unavailable"',
});
const icon = child("Icon");
const useButton = child("UseButton");
export default {
  id: "CouponCard",
  imports: [
    'import { CouponCard } from "@mnoritake/mini-ds"',
    'import "@mnoritake/mini-ds/styles.css"',
  ],
  example: figma.code`<CouponCard
 amount={${p0}}
 title={${p1}}
 condition={${p2}}
 expiry={${p3}}
 state={${p4}}
 icon={${icon}}
 useButton={${useButton}}
/>
`,
  metadata: { nestable: true },
};
