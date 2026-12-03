// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=4-27
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/swift/Sources/MiniDS/Components.swift
// component=MiniButton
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
const p1 = instance.getEnum("Variant", {
  Primary: ".`primary`",
  Secondary: ".`secondary`",
  Tertiary: ".`tertiary`",
});
const p2 = instance.getEnum("State", {
  Default: ".`default`",
  Disabled: ".`disabled`",
});
const p3 = instance.getEnum("Size", { Large: ".`large`", Small: ".`small`" });
export default {
  id: "MiniButton",
  imports: ["import SwiftUI", "import MiniDS"],
  example: figma.code`MiniButton(
 label: ${p0},
 variant: ${p1},
 state: ${p2},
 size: ${p3}
)
`,
  metadata: { nestable: true },
};
