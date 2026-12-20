<div align="center">
  <img src="icon.png" alt="SFZ Launcher Icon" width="128" />
  <h1>SFZ Launcher for Sforzando</h1>
  <p>A compact, always-on-top desktop launcher for finding <code>.sfz</code> files and dragging &amp; dropping them directly into Plogue Sforzando.</p>
  <p><a href="#english">English</a> | <a href="#日本語">日本語</a></p>
</div>

---

## English

### Overview

Plogue Sforzando is a great SFZ player, but browsing a large library of `.sfz` files can be tedious. **SFZ Launcher** stays compactly beside your DAW and lets you search, filter, and drag & drop `.sfz` files straight into Sforzando.

### Features

- **Recursive scanning**: Finds all `.sfz` files inside a selected folder and its subfolders.
- **Direct Drag & Drop**: Drag any item directly into Plogue Sforzando to load it immediately.
- **Sidecar metadata (`.sfz.meta.json`)**: Stores metadata right next to each `.sfz` file so it stays intact when you move or back up your library:
  - Instrument name
  - GS-compliant program number & name (`999 / Misc` for non-GS instruments)
  - Source (original SoundFont, download URL, etc.)
  - Personal memo
- **Built-in bulk editor**: Edit metadata in a spreadsheet-like table and save all changes at once.
- **Compact UI & Always on Top**: Designed to sit cleanly beside your DAW with a one-click pin toggle.
- **Bilingual UI**: Supports English and Japanese (auto-detected on first launch, switchable anytime).

### Quick Start (End Users)

1. Download the portable `.exe` from the **Releases** page.
2. Double-click to launch (no Node.js installation required).
3. Click **Folder** to select your root `.sfz` directory.
4. Search/filter and drag any row into Sforzando.

### Development / Run Locally

Requires Node.js:

```bash
npm install
npm start
```

### Build Windows `.exe` with Docker

No local Node.js installation required:

```bash
docker compose up --build
```

The standalone portable `.exe` will be generated in `dist/`.

### License

MIT License

---

## 日本語

### 概要

Plogue Sforzandoは優れたSFZサンプラーですが、大量の`.sfz`ファイルから目的の音色を探してロードする作業は少し手間がかかります。**SFZ Launcher** はDAWの横にコンパクトに常駐し、絞り込み検索からSforzandoへの直接ドラッグ＆ドロップを快適にします。

### 主な機能

- **再帰スキャン**: 指定したフォルダ（サブフォルダ含む）内の`.sfz`ファイルをすべて列挙します。
- **直接ドラッグ＆ドロップ**: リストからSforzandoのウィンドウへ直接ドラッグ＆ドロップして音色を読み込めます。
- **サイドカー形式のメタ情報 (`.sfz.meta.json`)**: 各`.sfz`と同じフォルダにテキストベース（JSON）で保存するため、音源フォルダの移動やバックアップをしても情報が壊れません。
  - インストゥルメント名
  - GS準拠のプログラムナンバー／プログラム名（該当しない音色は `999 / Misc`）
  - 出典（元のSoundFont名やダウンロードURLなど）
  - 自分用のメモ
- **Excel風の一括編集タブ**: 一覧表でセルを直接編集し、まとめて保存できます。
- **コンパクトUI & 最前面固定**: DAWの画面端に置きやすい縦長デザインと、ワンクリックで切り替えられる「📌 固定」ボタンを備えています。
- **日英二か国語対応**: 初回起動時にOSの言語を自動判定し、ヘッダーのボタンでいつでも日本語／英語を切り替えられます。

### 使い方（アプリを使うだけの方）

1. GitHubの **Releases** ページからポータブル版 `.exe` をダウンロードします。
2. ダブルクリックで起動します（Node.jsのインストールは不要です）。
3. **「フォルダ」** ボタンで`.sfz`ファイルをまとめた親フォルダを選択します。
4. 音色を絞り込み、そのままSforzandoへドラッグ＆ドロップしてください。

### 開発・ローカル起動

Node.js がインストールされた環境で実行します：

```bash
npm install
npm start
```

### DockerでWindows用 `.exe` をビルド

ホストPCにNode.jsをインストールせずにビルドできます：

```bash
docker compose up --build
```

ビルドが完了すると `dist/` フォルダに単独で動く `.exe` ファイルが生成されます。

### ライセンス

MIT License
