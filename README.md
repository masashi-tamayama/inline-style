# inline-style

React でのスタイルの当て方を比較するために作成した学習用アプリです。
同じデザイン（枠付きのボックス、タイトル、ボタン）を 5 種類の方法で書き分けて、並べて表示しています。

## 比較した方法

| コンポーネント | 方法 | 特徴 |
| --- | --- | --- |
| `InlineStyle.jsx` | インラインスタイル | `style` 属性にオブジェクトで指定。`:hover` は書けない |
| `CssModules.jsx` | CSS Modules | `*.module.css` のクラス名がコンポーネント単位で閉じる |
| `StyledJsx.jsx` | styled-jsx | コンポーネント内に `<style jsx>` で CSS を書く |
| `StyledComponent.jsx` | styled-components | タグ付きテンプレートでスタイル付きのコンポーネントを作る |
| `Emotion.jsx` | Emotion | `css` プロップと `styled` の両方の書き方を試した |

## 学んだこと

- 各方法の書き方の違いと、`:hover` などの疑似クラスが使えるかどうか
- CSS Modules でクラス名の衝突を防ぐ仕組み
- CSS-in-JS（styled-components / Emotion）でスタイルをコンポーネントとして扱う考え方

## 使用技術

- React 19
- styled-components / Emotion / styled-jsx / CSS Modules（Sass）
- Create React App（react-scripts）
- CodeSandbox で作成

## 使い方

```bash
npm install
npm start
```

ブラウザで `http://localhost:3000/` を開きます。
