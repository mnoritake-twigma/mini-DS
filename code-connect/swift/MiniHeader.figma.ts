// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=4-110
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/swift/Sources/MiniDS/Components.swift
// component=MiniHeader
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
const p1 = instance.getEnum("Leading", { Close: ".`close`", Back: ".`back`" });
const leadingIcon = child("Leading");
export default {
  id: "MiniHeader",
  imports: ["import SwiftUI", "import MiniDS"],
  example: figma.code`MiniHeader(
 title: ${p0},
 leading: ${p1},
 leadingIcon: AnyView(${leadingIcon})
)
`,
  metadata: { nestable: true },
};
