// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-90
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/swift/Sources/MiniDS/Components.swift
// component=MiniAvatar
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
export default {
  id: "MiniAvatar",
  imports: ["import SwiftUI", "import MiniDS"],
  example: figma.code`MiniAvatar(
 
)
`,
  metadata: { nestable: true },
};
