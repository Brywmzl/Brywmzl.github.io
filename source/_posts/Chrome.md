---
layout:     post
title:      Chrome - 谷歌浏览器
date:       2019-03-27
author:     Brywmzl
tags: [Google,Chrome插件]
categories: [系统工具]
---
https://www.google.com/chrome/

<!--more-->

![](/img/Chrome/devices.png)

[官方网站](https://www.google.com/chrome/)


# 下载

<a href="https://play.google.com/store/apps/details?id=com.android.chrome&amp;pcampaignid=thankyoupage"><img src="\img\Chrome\google-play-download.png"></a><a href="https://itunes.apple.com/us/app/chrome/id535886823"><img src="\img\Chrome\app-store-download.png"></a>

> [Chrome 官方下载](https://www.google.com/chrome/)
> [下载 Chrome 离线包](https://tools.shuax.com/chrome)

# 插件
|名称|页面|
|:-:|:-:|
|Switchy Omega|[Github](https://github.com/FelisCatus/SwitchyOmega/releases) {% raw %}|{% endraw %} [Chrome 网上应用店](https://chrome.google.com/webstore/detail/proxy-switchyomega/padekgcemlokbadohgkifijomclgjgif)
|editthiscookie|[Chrome 网上应用店](https://chrome.google.com/webstore/detail/editthiscookie/fngmhnnpilhplaeedifhccceomclgfbg)
[Tampermonkey 油猴](/Tampermonkey/)

**Anti Adblock Killer**
> [搞定 Adblocker 检测器（Fuck FuckAdblocker）](https://raw.githubusercontent.com/reek/anti-adblock-killer/master/anti-adblock-killer.user.js)
> [Github](https://github.com/reek/anti-adblock-killer/)
> [anti-adblock-killer/#filterlist](https://reek.github.io/anti-adblock-killer/#filterlist)
> [Anti-Adblock Killer (List)](https://raw.github.com/reek/anti-adblock-killer/master/anti-adblock-killer-filters.txt)

**AdGuard**
> [Homepage](https://adguard.com/)
> [Github](https://github.com/AdguardTeam/AdguardBrowserExtension)
> [Chrome Web Store](https://chrome.google.com/webstore/detail/bgnkhhnnamicmpeenaelnjfhikgbkllg)
> [蓝奏云 配置下载](https://www.lanzoux.com/b05fube5g)

**过滤源**

|描述|文件
|::-|::-
|EasyList|https://easylist-downloads.adblockplus.org/easylist.txt
|EasyList China|https://easylist-downloads.adblockplus.org/easylistchina.txt
|EasyPrivacy|https://easylist-downloads.adblockplus.org/easyprivacy.txt
|CJX's Annoyance List|https://raw.githubusercontent.com/cjx82630/cjxlist/master/cjx-annoyance.txt
|广告净化器规则|http://tools.yiclear.com/ChinaList2.0.txt
|I don't care about cookies|https://www.i-dont-care-about-cookies.eu/abp/

[原文](https://www.runningcheese.com/adblock)

**广告终结者**

|描述|文件
|::-|::-
|ChinaList+EasyList(修正)|http://sub.adtchrome.com/adt-chinalist-easylist.txt
|过滤增强脚本|http://sub.adtchrome.com/videoadjs.txt
|HTML5视频脚本|http://sub.adtchrome.com/html5player.txt

# 问题

## 关于新建标签页会自动跳转
访问下面的网页就好了
http://www.google.com/ncr
意思是不要区域重定向。

## Win10升级后网页响应时间太长
* [原帖](https://bbs.360.cn/thread-15493369-1-1.html)
* 删除 `HKEY_CURRENT_USER\Software\Microsoft\SystemCertificates\Root\ProtectedRoots` 
* 删除 `HKEY_CURRENT_USER\Software\Microsoft\SystemCertificates\Root\Certificates` 
* 如果删不掉，就改控制权限