# 张成扬 · 个人学术主页

网页默认显示中文。右上角可切换英文，也可以直接分享带有 `?lang=en` 的地址。

## 预览

直接用浏览器打开 `index.html`。也可在本站目录运行下面的命令，然后访问 <http://localhost:8000>。

```sh
python3 -m http.server 8000 --bind 127.0.0.1
```

## 更新动态

在 `updates.js` 中复制一条现有记录，修改以下字段。

- `date` 可使用 `YYYY-MM` 或 `YYYY-MM-DD` 格式。网页会把最近的记录排在前面。
- `category` 可填写 `paper`（论文）、`experience`（经历）或 `project`（项目）。
- `zh` 和 `en` 分别填写中英文标题。需要补充信息时可添加 `description`。
- `link` 可选。支持 HTTPS 链接和页面内锚点，例如 `#paper-spthn`。
- `logo` 可选。填入 `assets/` 下的学校标识文件路径。
- 第一作者投稿记录可用 `submittedTo` 填写期刊全称，替代中英文标题。可用 `link` 添加期刊主页。

个人介绍、研究、经历和学术服务在 `index.html` 中维护。带 `data-en` 的元素同时包含中文正文和英文译文。

## 发布到 GitHub Pages

1. 用仓库所有者的 GitHub 用户名创建公开仓库 `用户名.github.io`。如已有同名主页仓库，确认现有页面内容后再合并文件。也可以选普通公开仓库，地址会带上仓库名。
2. 把本站目录下的文件提交到仓库根目录，保留 `assets/` 和 `.nojekyll`。
3. 在仓库的 **Settings → Pages** 中选 **Deploy from a branch**，选择 `main` 和 `/ (root)`，点击 **Save**。
4. 部署完成后，打开 Pages 设置页显示的网址。后续提交动态会触发重新部署。

## 全球访客

主页已有专用的 [Flag Counter 计数器](https://s05.flagcounter.com/more/L3pQ)。在 GitHub Pages 或其他非本地 HTTPS 地址打开主页时，页面会加载实时地图并开始累计浏览量。直接打开文件或通过 localhost 预览时只显示底图。

Flag Counter 根据访问 IP 推断国家或地区。地图显示汇总数据，可以点击地图查看详情。统计从启用时开始，地图图像可能比详情页晚几分钟更新。[服务隐私说明](https://flagcounter.com/privacy.html)

## 图片与字体

首页肖像保存在 `assets/portrait.webp`。Instrument Serif 和 DM Sans 字体的相关许可证随字体保存在 `assets/` 中。

访客地图的本地预览底图使用 [Natural Earth 公共领域陆地数据](https://www.naturalearthdata.com/about/terms-of-use/)。

动态和经历中的学校标识来自各校官网。

- 中山大学 [官网标识](https://www.sysu.edu.cn/images/logo1.png)
- 香港科技大学（广州）[官网标识](https://www.hkust-gz.edu.cn/wp-content/themes/hkust-gz-official-1207/images/logo-e-blue-2x.png)
- 科廷大学 [官网标识](https://www.curtin.edu.au/wp-content/themes/mimas/src/img/logo-schema.png)
- 华南农业大学 [学校标识](https://www.scau.edu.cn/xxbs_17923/list.htm)
- 阿尔伯塔大学 [官网标识](https://cdn.ualberta.ca/diversity/5.3.8.0/img/favicon.svg)
