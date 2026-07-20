# ROUGH LABO Bloom

北野異人館で働くメンバーが、毎月の目標と振り返りを通して成長を実感するためのWebページです。

## 開き方

`index.html` に画面・デザイン・動作をすべてまとめた、1ファイル構成です。次のどちらかで開けます。

### すぐに見る

`index.html` をダブルクリックしてブラウザで開いてください。

### ローカルサーバーで見る

```bash
python3 -m http.server 8000
```

ブラウザで <http://localhost:8000> を開いてください。

## GitHub Pagesで公開する

公開用のGitHub Actionsワークフローを同梱しています。次の手順で公開できます。

1. このリポジトリをGitHubへプッシュします。
2. GitHubのリポジトリ画面で **Settings → Pages** を開きます。
3. **Build and deployment** のSourceを **GitHub Actions** に設定します。
4. `main` または `master` ブランチへ変更を反映します。
5. **Actions** タブの「Deploy to GitHub Pages」が完了すると、公開URLが表示されます。

手動で再公開したい場合は、GitHubの **Actions → Deploy to GitHub Pages → Run workflow** から実行できます。公開対象は `index.html` と `.nojekyll` だけなので、調査資料やGit管理ファイルがWeb上へ含まれることはありません。

## 現在できること

- 正社員・アルバイト・パート・業務委託の人事ルールを確認する
- Bloom Cycleで今月の3つの目標を入力する
- 達成チェックに合わせて花を育てる
- 月初Bloom Meeting用の振り返りを書く
- 入力内容をブラウザ内に保存する

> この版は体験を確認するためのフロントエンドMVPです。個人情報や正式な人事評価データは入力しないでください。
