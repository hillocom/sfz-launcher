FROM electronuserland/builder:wine

WORKDIR /project

# 依存パッケージだけ先にインストールしてキャッシュを効かせる
COPY package.json ./
RUN npm install

# ソースコードをコピー
COPY . .

# デフォルトは Windows 用ビルドを実行
CMD ["npm", "run", "build:win"]