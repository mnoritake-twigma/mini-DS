// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-42
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/swift/Sources/MiniDS/Components.swift
// component=MiniSummaryRow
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
const p2 = instance.getEnum("Emphasis", {
  Default: ".`default`",
  Total: ".`total`",
});
export default {
  id: "MiniSummaryRow",
  imports: ["import SwiftUI", "import MiniDS"],
  example: figma.code`MiniSummaryRow(
 label: ${p0},
 value: ${p1},
 emphasis: ${p2}
)
`,
  metadata: { nestable: true },
};
