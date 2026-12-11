# pzhana · 拾画

适配手机与桌面的静态插画画廊，使用 Cloudflare Pages 托管页面，Pages Functions 提供同源 API 转发。

## 目录

- `public/index.html`：完整网页，无框架、无需构建。
- `functions/api.js`：GET /api 转发到指定 Lolicon API v2 地址，固定普通插画模式；不会代理图片文件。

## Cloudflare 部署

1. 在 Cloudflare 的 Workers & Pages 中创建 Pages 项目，使用 Git 集成连接 `sfel56/pzhana`。
2. 生产分支：`main`。
3. 框架预设：None；构建命令留空；构建输出目录：`public`；根目录保持仓库根目录。
4. 点击部署。不需要配置 API Key 或环境变量。
5. 部署后访问 `/api?num=1&size=regular&r18=0` 检查 JSON，再打开首页点击「发现插画」。

不要只拖拽上传 public 文件夹；Git 集成会部署根目录的 functions 目录。

## 使用

支持标签组合、图片比例、数量、作者 UID、关键词、日期筛选、作品详情和本地收藏。收藏保存在当前浏览器与当前域名下，不跨域名或设备同步。

接口超时返回 504，网络失败返回 502；请稍后手动重试。图片由上游图片域名提供，API 正常不代表所有网络都能加载图片。

## 本地开发

电脑安装 Node.js 后，在仓库根目录运行：

```sh
npx wrangler pages dev public
```

打开命令提示的本地地址。直接双击 HTML 文件不包含 Functions 运行环境。

作品版权归原作者所有。接口文档：https://docs.api.lolicon.app/#/setu
