---
layout:     post
title:      Adobe Acrobat DC - PDF编辑和阅读软件
date:       2020-06-08
author:     Brywmzl
tags: [Adobe,Acrobat]
categories: [办公应用]
---
Adobe Acrobat Pro DC 是Adobe公司最新重磅官方发布的一款非常专业,并且功能强大的PDF编辑和阅读软件,也是目前互联网上最专业最优秀的桌面pdf解决方案。

<!--more-->

[Acrobat homepage](https://acrobat.adobe.com/us/en/acrobat.html)
[Acrobat Pro homepage](https://acrobat.adobe.com/us/en/acrobat/acrobat-pro.html)

# 下载
> [官方下载](https://helpx.adobe.com/download-install/kb/acrobat-downloads.html)
> [官方在线安装包下载](https://creativecloud.adobe.com/apps/download/acrobat/)

# 安装说明

## Patcher

![](/img/Brywmzl/Adobe_Acrobat_Patcher.png)

> [蓝奏云 网盘下载](https://www.lanzoux.com/b05fwwngj)

<strong><font face="微软雅黑" size=4 color=212121>更新日志</font></strong>

<table><tr><td bgcolor=f5f5f5><font face="微软雅黑" size=2 color=5f6368>
<strong><font face="微软雅黑" size=2 color=212121>20005（2020-01-05）</font></strong>
- 基本都能用

</font></td></tr></table>

## Painter 补丁

> [Painter 0.9.2 进行补丁](https://www.nsaneforums.com/topic/375589-adobe-acrobat-dc-02062020-20200920067/?tab=comments#comment-1598317)

## Keygen 激活

! 此方法有个致命的缺点：一旦触碰联网，许可证就会被吊销，且 Creative Cloud 会出现网络错误。

* 断网，确保 hosts 文件中没有以下两项  `%WinDir%\system32\drivers\etc\hosts`
```
127.0.0.1 lmlicenses.wip4.adobe.com
127.0.0.1 lm.licenses.adobe.com
```

* 运行 "Acrobat_DC_Web_WWMUI.exe" 解压安装文件
* 运行 "Setup.exe"

![](/img/Adobe/Acrobat/01.png)

* 打开 Keygen，点击 "Generate（生成）" ，生成 "Serial（序列号）"

![](/img/Adobe/Acrobat/02.png)

* 点击 "自定义" ，选择安装位置

![](/img/Adobe/Acrobat/03.png)

* 点击 "安装"

![](/img/Adobe/Acrobat/04.png)

* 等待安装完成

![](/img/Adobe/Acrobat/05.png)

* 点击 "立即启动"

![](/img/Adobe/Acrobat/06.png)

* 点击 "连接Internet时是否出现问题？"

![](/img/Adobe/Acrobat/07.png)

* 点击 "脱机激活"

![](/img/Adobe/Acrobat/08.png)

* 点击 "生成请求代码"

![](/img/Adobe/Acrobat/09.png)

* 复制 "请求代码"


![](/img/Adobe/Acrobat/10.png)

* 粘贴到 "Request（请求码）"，点击 "Generate（生成）"，复制 "Activation（激活码）"

![](/img/Adobe/Acrobat/11.png)

* 粘贴到 "响应代码"，点击 "激活"

![](/img/Adobe/Acrobat/12.png)


![](/img/Adobe/Acrobat/13.png)

* 添加到 hosts 文件中  `%WinDir%\system32\drivers\etc\hosts`
```
# adobe
127.0.0.1 lmlicenses.wip4.adobe.com
127.0.0.1 lm.licenses.adobe.com
127.0.0.1 na1r.services.adobe.com
127.0.0.1 hlrcv.stage.adobe.com
127.0.0.1 practivate.adobe.com 
127.0.0.1 activate.adobe.com
```
* Clash 添加规则（开启代理 host 也会被重定向，没开代理可忽略此步骤）
```
# adobe
  - DOMAIN-SUFFIX,lmlicenses.wip4.adobe.com,REJECT
  - DOMAIN-SUFFIX,lm.licenses.adobe.com,REJECT
  - DOMAIN-SUFFIX,na1r.services.adobe.com,REJECT
  - DOMAIN-SUFFIX,hlrcv.stage.adobe.com,REJECT
  - DOMAIN-SUFFIX,practivate.adobe.com,REJECT
  - DOMAIN-SUFFIX,activate.adobe.com,REJECT
```

* 尽情享用吧！

# 安装更新

<strong><font face="微软雅黑" size=4 color=3b1d1a>Adobe Acrobat Pro DC Continuous</font></strong>

|Update for version single language|http|ftp|
|:-:|:-:|:-:|
|AcrobatDCUpd2000920067.msp|[Download](http://ardownload.adobe.com/pub/adobe/acrobat/win/AcrobatDC/2000920067/AcrobatDCUpd2000920067.msp)|[Download](ftp://ftp.adobe.com/pub/adobe/reader/win/AcrobatDC/2000920067/AcroRdrDCUpd2000920067.msp)|

|Update for version multilanguage|http|ftp|
|:-:|:-:|:-:|
|AcroRdrDCUpd2000920067_MUI.msp|[Download](http://ardownload.adobe.com/pub/adobe/acrobat/win/AcrobatDC/2000920067/AcroRdrDCUpd2000920067_MUI.msp)|[Download](ftp://ftp.adobe.com/pub/adobe/reader/win/AcrobatDC/2000920067/AcroRdrDCUpd2000920067_MUI.msp)

* 执行安装程序一步一步往下走

![](/img/Adobe/Acrobat/14.png)
![](/img/Adobe/Acrobat/15.png)
![](/img/Adobe/Acrobat/16.png)
![](/img/Adobe/Acrobat/17.png)
