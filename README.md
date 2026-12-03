# Mini-DS

[Figma library](https://www.figma.com/design/Lua6LfDprGG1pYHCGEhXlt/Mini-DS) の12コンポーネントをReactとSwiftUIで実装。

Button / Icon / StatusBar / Header / TabBar / ListRow / SummaryRow / CouponEntry / CouponCard / Banner / Thumbnail / Avatar。

- `react/`: TypeScript + React。`@mnoritake/mini-ds/styles.css`も読み込んでください。
- `swift/`: iOS 16+ / macOS 13+ Swift Package `MiniDS`。型名は`MiniButton`等。
- `code-connect/react/`, `code-connect/swift/`: parserless `.figma.ts`。同じFigmaノードに`React`と`SwiftUI`のラベルで接続。
- `design/`: Figmaから取得したプロパティ、トークン、アイコン原本、検証結果。

## 開発

```sh
npm ci
npm run build
npm test
swift build --package-path swift
npm run codeconnect:parse
```

Figmaトークンを環境変数`FIGMA_ACCESS_TOKEN`に設定して公開します（トークンはコミットしない）。

```sh
node scripts/code-connect.cjs connect publish --dir code-connect/react --config code-connect/react/figma.config.json
node scripts/code-connect.cjs connect publish --dir code-connect/swift --config code-connect/swift/figma.config.json
```

## 使用例

```tsx
import { Button } from '@mnoritake/mini-ds';
import '@mnoritake/mini-ds/styles.css';
<Button label="保存" variant="primary" onClick={save} />
```

```swift
import MiniDS
MiniButton(label: "保存", action: save)
```

色とアイコン形状はFigmaの定義から生成。Noto Sans JPを利用する設計のため、Webではアプリ側でフォントを読み込み、iOSではフォントを登録してください。未導入時はOSの代替フォントになります。`StatusBar`は画面見本用で、実際のiOSステータスバーを置き換えるものではありません。画像未指定のThumbnail/AvatarはFigmaと同じプレースホルダーです。

イベントやデータの接続は利用アプリが行います。`onClick` / `onUse` / `onSelect` 等のコールバックを指定してください。Code Connectのサンプルは見た目・プロパティの対応を示し、アプリの業務処理は含みません。

MCPでは`get_code_connect_map`に`codeConnectLabel: "React"`または`"SwiftUI"`を指定して切り替えられます。
