// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=4-111
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/swift/Sources/MiniDS/Components.swift
// component=MiniTabBar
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
let items = figma.code``;
const tabs = instance.findConnectedInstances((n) => n.name === "Icon");
const labels = ["ホーム", "いいね！", "出品", "はたらく", "おさいふ"];
for (let i = 0; i < tabs.length; i++) {
  const tab = tabs[i];
  if (tab.type !== "INSTANCE") continue;
  const icon = tab.executeTemplate().example;
  const id = quoted(String(i));
  const label = quoted(instance.findText(labels[i]).textContent);
  items = figma.code`${items}MiniTabItem(id: ${id}, label: ${label}, icon: AnyView(${icon})),
`;
}
export default {
  id: "MiniTabBar",
  imports: ["import SwiftUI", "import MiniDS"],
  example: figma.code`MiniTabBar(
 items: [${items}], selectedID: "0"
)
`,
  metadata: { nestable: true },
};
