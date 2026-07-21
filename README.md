# 真珠と紅茶の館

紅茶と言葉を選び、その組み合わせから生まれる真珠を集める、スマートフォン向けの短編Webゲームです。

## 開き方

HTML・CSS・JavaScriptだけで構成され、外部ライブラリやサーバーは不要です。次のどちらかで開けます。

### すぐに見る

`index.html` をダブルクリックしてブラウザで開いてください。

### ローカルサーバーで見る

```bash
python3 -m http.server 8000
```

ブラウザで <http://localhost:8000> を開いてください。

## GitHub Pagesで公開する

静的サイトとしてそのままGitHub Pagesなどへ公開できます。

1. このリポジトリをGitHubへプッシュします。
2. GitHubのリポジトリ画面で **Settings → Pages** を開きます。
3. **Build and deployment** のSourceを **GitHub Actions** に設定します。
4. `main` または `master` ブランチへ変更を反映します。
5. **Actions** タブの「Deploy to GitHub Pages」が完了すると、公開URLが表示されます。

手動で再公開したい場合は、GitHubの **Actions → Deploy to GitHub Pages → Run workflow** から実行できます。公開対象は `index.html` と `.nojekyll` だけなので、調査資料やGit管理ファイルがWeb上へ含まれることはありません。

## ファイル構成

- `index.html`：各画面のHTML
- `style.css`：スマートフォン対応のデザインと真珠の表現
- `script.js`：画面遷移、真珠生成、localStorageへの保存

特別物語のリンク先は、`script.js` 冒頭の `SPECIAL_STORY_URL` で変更できます。
