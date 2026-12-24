# 工程制图 3D 交互立体图浏览器

包含 7 道工程制图题目的可交互 3D 模型（支持自由旋转、缩放、平移、正交三视图切换与半透明透视）：

1. 题 1：直立圆柱开缺口
2. 题 2：正四棱锥开缺口
3. 题七：正等轴测形体
4. 题 2（补俯视图）：斜面开槽体
5. 题 5（补俯视图）：后上部悬挑梯形槽体
6. 题 3（补左视图）：三段交错斜坡吊耳体
7. 题 4（补左视图）：底通槽斜切顶槽体

## 部署到 GitHub Pages

### 方法一：网页直接上传（最简单）
1. 在 GitHub 新建一个 **Public** 仓库（例如 `engineering-drawing-3d`）。
2. 进入仓库页面，点击 **Add file → Upload files**，将本压缩包解压后的 `index.html`、`.nojekyll`、`README.md` 拖入上传并点击 **Commit changes**。
3. 打开仓库顶部 **Settings → Pages**。
4. 在 **Build and deployment → Source** 选择 **Deploy from a branch**，Branch 选择 `main`（文件夹保持 `/ (root)`），点击 **Save**。
5. 等待约 1 分钟，刷新页面即可看到在线访问网址：`https://<你的用户名>.github.io/<仓库名>/`。

### 方法二：Git 命令行推送
```bash
git init
git add index.html .nojekyll README.md
git commit -m "Deploy 3D engineering drawing viewer"
git branch -M main
git remote add origin https://github.com/<你的用户名>/<仓库名>.git
git push -u origin main
```
推送完成后同样在仓库的 **Settings → Pages** 开启 `main` 分支部署即可。
