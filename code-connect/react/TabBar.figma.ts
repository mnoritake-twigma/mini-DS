// url=https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=4-111
// source=https://github.com/mnoritake-twigma/mini-DS/blob/main/react/src/components.tsx
// component=TabBar
import figma from "figma";
const instance = figma.selectedInstance;
const quoted = JSON.stringify;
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
  items = figma.code`${items}{id: ${id}, label: ${label}, icon: ${icon}},
`;
}
export default {
  id: "TabBar",
  imports: [
    'import { TabBar } from "@mnoritake/mini-ds"',
    'import "@mnoritake/mini-ds/styles.css"',
  ],
  example: figma.code`<TabBar
 items={[${items}]} selectedId="0"
/>
`,
  metadata: { nestable: true },
};
