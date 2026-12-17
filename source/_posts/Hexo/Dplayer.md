---
title:      Dplayer - 网页视频播放器
date:       2021-03-27
author:     Brywmzl
tags: [Hexo,播放器]
categories: []
---
dplayer是一个HTML5弹幕视频播放器，可以帮助我们轻松建立一个弹幕视频。那么如何将dplayer应用在hexo上，这里就需要借助到hexo的一个插件了。

<!--more-->

[Homepage](https://dplayer.js.org/)
[入门指南](https://dplayer.js.org/zh/guide.html)
[hexo-tag-dplayer](https://github.com/MoePlayer/hexo-tag-dplayer)

# npm install

```
npm install hexo-tag-dplayer --save // 安装
或
npm install hexo-tag-dplayer -s // 安装

npm uninstall hexo-tag-dplayer // 卸载
```

# 演示

{% dplayer
"url=https://cnbj1.fds.api.xiaomi.com/console/触屏音箱品牌视频.mp4"
"pic=https://land.xiaomi.net/mcfe/ai-xiaoai-fe/static/media/sounbox.62e3351f.png"
"theme=#fa3c33"
"loop=no"
"autoplay=false"
"lang=en"
%}

{% dplayer
"url=https://brywmzl.us-south.cf.appdomain.cloud/Media/2021.%E4%BA%91%E5%8D%97%E8%99%AB%E8%B0%B7/%E4%BA%91%E5%8D%97%E8%99%AB%E8%B0%B7.2021.EP16.1080P.WEB-DL.H264.AAC.mp4"
"pic=https://land.xiaomi.net/mcfe/ai-xiaoai-fe/static/media/sounbox.62e3351f.png"
"theme=#fa3c33"
"loop=no"
"autoplay=false"
"width=100%"
"height=400px"
%}


# 配置

[详细参数](https://dplayer.js.org/zh/guide.html#参数)

`_config.yml`  不知道为啥不起作用

```
# on _config.yml of hexo-site
hexo-tag-dplayer:
  js_path: /path/to/your/default/path
  css_path: /sth
  default: #default tag argument 
    id: somedefid # equals to setting id=somedefid in all {%dplayer%} tags
    api: https://api.prprpr.me/dplayer/
    #and other options...
```
