// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-29
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/swift/Sources/MiniDS/Components.swift
// component=MiniListRow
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
const p2 = String(instance.getBoolean("Show Chevron"));
const chevron = child("Chevron");
export default {
  id: "MiniListRow",
  imports: ["import SwiftUI", "import MiniDS"],
  example: figma.code`MiniListRow(
 label: ${p0},
 value: ${p1},
 showChevron: ${p2},
 chevron: AnyView(${chevron})
)
`,
  metadata: { nestable: true },
};
