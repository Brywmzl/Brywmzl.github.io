---
layout:     post
title:      签到笔记
date:       2019-08-10
author:     Brywmzl
tags: [签到]
categories: [Brywmzl]
---
签到。

<!--more-->

> [官方签到主站](https://qiandao.today/)
> [qiandao-Github](https://github.com/binux/qiandao)
> [GetCookies（Cookie获取插件）-chrome 网上应用店](https://chrome.google.com/webstore/detail/cookies-get-assistant/ljjpkibacifkfolehlgaolibbnlapkme)
> [Cookie Hacker（Cookie写入插件）-chrome 网上应用店](https://chrome.google.com/webstore/detail/cookies-get-assistant/ljjpkibacifkfolehlgaolibbnlapkme)

# 时间戳接口
|时间戳|URL
|::-|::-
|10位|https://iyouxi4.vip.qq.com/ams3.0.php
|10位|[http://api.k780.com（右键复制链接地址）](http://api.k780.com/?app=life.time&appkey=10003&sign=b59bc3ef6191eb9f747dd4e83c99f2a4&format=json)
|13位 淘宝|http://api.m.taobao.com/rest/api3.do?api=mtop.common.getTimestamp
|13位 淘宝|https://acs.m.taobao.com/gw/mtop.common.gettimestamp/
|13位 京东|https://api.m.jd.com/client.action?functionId=queryMaterialProducts&client=wh5
|14位 苏宁|http://quan.suning.com/getSysTime.do
|查询IP接口|https://log.tagtic.cn/mininfo/v1/ip
|延迟5秒|http://localhost/util/delay/5（https://httpbin.org/delay/5）

# 编解码接口

{% codeblock unicode接口 %}
https://tools.67cc.cn/c.php?d={{info|urlencode}}
<bq>(.+)</bq></body>

http://tool.chinaz.com/tools/unicode.aspx
untoch=Unicode+转+中文&content=
id="result">(.+)<
{% endcodeblock %}

{% codeblock md5接口 %}
http://tool.chinaz.com/tools/md5.aspx
md5type=1&q=
{% endcodeblock %}

**Codec**
![](/img/Brywmzl/Codec.png)

> [蓝奏云 网盘下载](https://www.lanzoux.com/i4ebgni)