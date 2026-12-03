# Mini-DS

[Figma library](https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt/Mini-DS) の 12 コンポーネントを React と SwiftUI で実装。

Button / Icon / StatusBar / Header / TabBar / ListRow / SummaryRow / CouponEntry / CouponCard / Banner / Thumbnail / Avatar。

- `react/`: TypeScript + React。`@mnoritake/mini-ds/styles.css`も読み込んでください。
- `swift/`: iOS 16+ / macOS 13+ Swift Package `MiniDS`。型名は`MiniButton`等。
- `code-connect/react/`, `code-connect/swift/`: parserless `.figma.ts`。同じ Figma ノードに`React`と`SwiftUI`のラベルで接続。
- `design/`: Figma から取得したプロパティ、トークン、アイコン原本、検証結果。

## 開発

```sh
npm ci
npm run build
npm test
swift build --package-path swift
npm run codeconnect:parse
```

Figma トークンを環境変数`FIGMA_ACCESS_TOKEN`に設定して公開します（トークンはコミットしない）。

```sh
node scripts/code-connect.cjs connect publish --dir code-connect/react --config code-connect/react/figma.config.json
node scripts/code-connect.cjs connect publish --dir code-connect/swift --config code-connect/swift/figma.config.json
```

## 使用例

```tsx
import { Button } from "@mnoritake/mini-ds";
import "@mnoritake/mini-ds/styles.css";
<Button label="保存" variant="primary" onClick={save} />;
```

```swift
import MiniDS
MiniButton(label: "保存", action: save)
```

色とアイコン形状は Figma の定義から生成。Noto Sans JP を利用する設計のため、Web ではアプリ側でフォントを読み込み、iOS ではフォントを登録してください。未導入時は OS の代替フォントになります。`StatusBar`は画面見本用で、実際の iOS ステータスバーを置き換えるものではありません。画像未指定の Thumbnail/Avatar は Figma と同じプレースホルダーです。

イベントやデータの接続は利用アプリが行います。`onClick` / `onUse` / `onSelect` 等のコールバックを指定してください。Code Connect のサンプルは見た目・プロパティの対応を示し、アプリの業務処理は含みません。

MCP では`get_code_connect_map`に`codeConnectLabel: "React"`または`"SwiftUI"`を指定して切り替えられます。

## 公開と検証（2026-12-03）

React / SwiftUIそれぞれ12件、計24件をFigmaに公開済み。38のバリアント・単体部品を両言語で評価し、計76のコード例を型チェック済みです。Reactの状態・無効化・入れ子の4テストも通過しています。SwiftはmacOSでビルド確認済み（iOS実機での検証は未実施）。

全コンポーネントのFigmaリンク：

- [Button](https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=4-27)
- [Icon](https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=4-94)
- [StatusBar](https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=4-96)
- [Header](https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=4-110)
- [TabBar](https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=4-111)
- [ListRow](https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-29)
- [SummaryRow](https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-42)
- [CouponEntry](https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-43)
- [CouponCard](https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-81)
- [Banner](https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-88)
- [Thumbnail](https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-89)
- [Avatar](https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt?node-id=5-90)
