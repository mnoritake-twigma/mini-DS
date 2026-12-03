// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-88
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/swift/Sources/MiniDS/Components.swift
// component=MiniBanner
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
const p0 = quoted(instance.getString("Title"));
const p1 = quoted(instance.getString("Body"));
const p2 = instance.getEnum("Type", { Warning: ".`warning`", Info: ".`info`" });
export default {
  id: "MiniBanner",
  imports: ["import SwiftUI", "import MiniDS"],
  example: figma.code`MiniBanner(
 title: ${p0},
 body: ${p1},
 type: ${p2}
)
`,
  metadata: { nestable: true },
};
