// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-43
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/swift/Sources/MiniDS/Components.swift
// component=MiniCouponEntry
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
const p0 = quoted(instance.getString("Label"));
const p1 = quoted(instance.getString("Value"));
const icon = child("Icon");
const arrow = child("Arrow");
export default {
  id: "MiniCouponEntry",
  imports: ["import SwiftUI", "import MiniDS"],
  example: figma.code`MiniCouponEntry(
 label: ${p0},
 value: ${p1},
 icon: AnyView(${icon}),
 arrow: AnyView(${arrow})
)
`,
  metadata: { nestable: true },
};
