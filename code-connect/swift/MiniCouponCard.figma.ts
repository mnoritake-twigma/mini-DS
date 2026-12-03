// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-81
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/swift/Sources/MiniDS/Components.swift
// component=MiniCouponCard
import figma from "figma";
const instance = figma.selectedInstance;
function quoted(s: string) {
  return JSON.stringify(s).replace(
    /\\u([0-9a-fA-F]{4})/g,
    (_, h) => "\\u{" + h + "}"
  );
}
function child(name: string) {
  const n = instance.findInstance(name);
  return n?.type === "INSTANCE" ? n.executeTemplate().example : undefined;
}
const p0 = quoted(instance.getString("Amount"));
const p1 = quoted(instance.getString("Title"));
const p2 = quoted(instance.getString("Condition"));
const p3 = quoted(instance.getString("Expiry"));
const p4 = instance.getEnum("State", {
  Available: ".`available`",
  Unavailable: ".`unavailable`",
});
const icon = child("Icon");
const useButton = child("UseButton");
export default {
  id: "MiniCouponCard",
  imports: ["import SwiftUI", "import MiniDS"],
  example: figma.code`MiniCouponCard(
 amount: ${p0},
 title: ${p1},
 condition: ${p2},
 expiry: ${p3},
 state: ${p4},
 icon: AnyView(${icon}),
 useButton: AnyView(${useButton})
)
`,
  metadata: { nestable: true },
};
