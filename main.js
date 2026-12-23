const { app, BrowserWindow, ipcMain, dialog, nativeImage } = require('electron');
const path = require('path');
const fs = require('fs');

let mainWindow;

function createWindow() {
  mainWindow = new BrowserWindow({
    width: 420,
    height: 640,
    minWidth: 320,
    minHeight: 400,
    icon: path.join(__dirname, 'sfz_launcher.ico'), // ★ウィンドウ・タスクバー用アイコン
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false
    }
  });
  mainWindow.loadFile('index.html');
}

app.whenReady().then(createWindow);

app.on('window-all-closed', () => {
  if (process.platform !== 'darwin') app.quit();
});

// ドラッグ中に表示する1x1の透明な仮アイコン（ElectronのstartDragはicon必須のため）
const emptyIcon = nativeImage.createFromDataURL(
  'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg=='
);

// フォルダ選択ダイアログ
ipcMain.handle('select-folder', async () => {
  const result = await dialog.showOpenDialog(mainWindow, {
    properties: ['openDirectory']
  });
  if (result.canceled || result.filePaths.length === 0) return null;
  return result.filePaths[0];
});

// 再帰的に .sfz ファイルを検索し、同名の .meta.json を読み込む
ipcMain.handle('scan-sfz', async (event, rootDir) => {
  const results = [];

  function walk(dir) {
    let entries;
    try {
      entries = fs.readdirSync(dir, { withFileTypes: true });
    } catch (e) {
      return;
    }
    for (const entry of entries) {
      const fullPath = path.join(dir, entry.name);
      if (entry.isDirectory()) {
        walk(fullPath);
      } else if (entry.isFile() && entry.name.toLowerCase().endsWith('.sfz')) {
        const metaPath = fullPath + '.meta.json';
        let meta = {
          name: path.basename(entry.name, path.extname(entry.name)),
          gs_program: 'Misc',
          gs_number: 999,
          source: '',
          memo: ''
        };
        let hasMeta = false;
        if (fs.existsSync(metaPath)) {
          try {
            const raw = fs.readFileSync(metaPath, 'utf-8');
            meta = { ...meta, ...JSON.parse(raw) };
            hasMeta = true;
          } catch (e) {
            console.error('JSON parse error:', metaPath, e);
          }
        }
        results.push({
          filePath: fullPath,
          relativePath: path.relative(rootDir, fullPath),
          fileName: entry.name,
          metaPath,
          hasMeta,
          meta
        });
      }
    }
  }

  walk(rootDir);
  results.sort((a, b) => a.meta.gs_number - b.meta.gs_number || a.meta.name.localeCompare(b.meta.name));
  return results;
});

// メタ情報の一括保存
ipcMain.handle('save-metas', async (event, items) => {
  let savedCount = 0;
  for (const item of items) {
    const content = JSON.stringify({
      name: item.meta.name || '',
      gs_program: item.meta.gs_program || 'Misc',
      gs_number: Number.isFinite(Number(item.meta.gs_number)) ? Number(item.meta.gs_number) : 999,
      source: item.meta.source || '',
      memo: item.meta.memo || ''
    }, null, 2);
    fs.writeFileSync(item.metaPath, content, 'utf-8');
    savedCount++;
  }
  return savedCount;
});

// SforzandoへのOSネイティブ・ドラッグ＆ドロップ開始
ipcMain.on('ondragstart', (event, filePath) => {
  if (fs.existsSync(filePath)) {
    event.sender.startDrag({
      file: filePath,
      icon: emptyIcon
    });
  }
});

// ウィンドウの「最前面に固定」切り替え
ipcMain.on('set-always-on-top', (event, flag) => {
  if (mainWindow) {
    mainWindow.setAlwaysOnTop(Boolean(flag));
  }
});