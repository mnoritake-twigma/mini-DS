// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=4-94
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/swift/Sources/MiniDS/MiniIcon.swift
// component=MiniIcon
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
const p0 = instance.getEnum("Name", {
  Close: ".`close`",
  Back: ".`back`",
  Chevron: ".`chevron`",
  More: ".`more`",
  Heart: ".`heart`",
  Comment: ".`comment`",
  Home: ".`home`",
  Camera: ".`camera`",
  Work: ".`work`",
  Wallet: ".`wallet`",
  Coupon: ".`coupon`",
  Arrow: ".`arrow`",
});
export default {
  id: "MiniIcon",
  imports: ["import SwiftUI", "import MiniDS"],
  example: figma.code`MiniIcon(
 name: ${p0}
)
`,
  metadata: { nestable: true },
};
