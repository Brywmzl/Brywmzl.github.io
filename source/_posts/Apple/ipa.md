---
layout:     post
title:      下载旧版app
date:       2018-10-26
author:     Brywmzl
tags: [Apple]
---
下载旧版app

<!--more-->

# 安装

## 制作xml

|Port|Github|Coding|
|:-:|:-:|:-:|
|download|[Open](itms-services://?action=download-manifest&url=https://raw.githubusercontent.com/Brywmzl/ipa/master/xml/download.xml)|[Open](itms-services://?action=download-manifest&url=https://brywmzl.coding.net/p/ipa/d/ipa/git/raw/master/xml/download.xml)|
|80|[Open](itms-services://?action=download-manifest&url=https://raw.githubusercontent.com/Brywmzl/ipa/master/xml/80.xml)|[Open](itms-services://?action=download-manifest&url=https://brywmzl.coding.net/p/ipa/d/ipa/git/raw/master/xml/80.xml)|
|8000|[Open](itms-services://?action=download-manifest&url=https://raw.githubusercontent.com/Brywmzl/ipa/master/xml/8000.xml)|[Open](itms-services://?action=download-manifest&url=https://brywmzl.coding.net/p/ipa/d/ipa/git/raw/master/xml/8000.xml)|
|8080|[Open](itms-services://?action=download-manifest&url=https://raw.githubusercontent.com/Brywmzl/ipa/master/xml/8080.xml)|[Open](itms-services://?action=download-manifest&url=https://brywmzl.coding.net/p/ipa/d/ipa/git/raw/master/xml/8080.xml)|

**Github**
[项目地址](https://github.com/Brywmzl/ipa)
[Nicegram 5.10.ipa](itms-services://?action=download-manifest&url=https://raw.githubusercontent.com/Brywmzl/ipa/master/xml/nicegram.xml)（示例）

**Coding**
[项目地址](https://brywmzl.coding.net/p/ipa/git)
[Nicegram 5.10.ipa](itms-services://?action=download-manifest&url=https://brywmzl.coding.net/p/ipa/d/ipa/git/raw/master/xml/nicegram.xml)（示例）
[TikTok 17.8.1.ipa](itms-services://?action=download-manifest&url=https://brywmzl.coding.net/p/ipa/d/ipa/git/raw/master/xml/tiktok.xml)（示例）

**Shortcuts**
[Get "Install ipa"](https://www.icloud.com/shortcuts/82bb54ae83b547b9ac022338513fe5b3)（捷径）

**ipa install url**
`itms-services://?action=download-manifest&url=` + `xml 文件地址`

**xml url content**
`http://localhost/download?path=/app.ipa`（Shu）
`http://localhost:8000/app.ipa`（nPlayer、FileMaster）
`http://localhost:8080/app.ipa`（FileHub、Documents、文件全能王）

无非就是 url 的端口不同

## 局域网安装（Shu）

**通过局域网传输 ipa 文件到 Shu**

1.打开Shu - 共享 - Wi-Fi
2.然后再浏览器输入局域网的地址 上传文件

**快捷指令制作 xml**

3.然后，导出原始文件 - Wi-Fi 传输
4.分享 - 系统分享 - 选择快捷指令（需要事先制作xml）


# 下载安装包

<div align=center><div class="img-lightbox"><div class="overlay"></div><img src="/img/Apple/old/image1.png" width=auto height=auto ></div>
注册和登录 “苹果旧版app下载”
<div align=center><div class="img-lightbox"><div class="overlay"></div><img src="/img/Apple/old/image2.png" width=auto height=auto ></div>
搜索app
<div align=center><div class="img-lightbox"><div class="overlay"></div><img src="/img/Apple/old/image3.png" width=auto height=auto ></div>
找到想要的版本，右键下载
<div align=center><div class="img-lightbox"><div class="overlay"></div><img src="/img/Apple/old/image4.png" width=auto height=auto ></div>
<div align=center><div class="img-lightbox"><div class="overlay"></div><img src="/img/Apple/old/image5.png" width=auto height=auto ></div>
它是通过代理拦截请求，来实现Rewrite URL，所以事先要关闭其他的代理，以免发生冲突。（修复没网=关闭代理）
<div align=center><div class="img-lightbox"><div class="overlay"></div><img src="/img/Apple/old/image9.png" width=auto height=auto ></div>
应用成功后，来到iTunes中搜索和下载这个app
<div align=center><div class="img-lightbox"><div class="overlay"></div><img src="/img/Apple/old/image11.png" width=auto height=auto ></div>
这样可以找到文件
<div align=center><div class="img-lightbox"><div class="overlay"></div><img src="/img/Apple/old/image12.png" width=auto height=auto ></div>
听说删除这个文件就不会提醒更新了~

如果遇到 不能读取文件 `itunes.library.itl` 因为它是由更高级别的 itunes 所创建的
`%username%\Music\iTunes\Previous iTunes Librarie` 下删除

[参考](https://www.maxlicheng.com/github/605.html)

> [iTunes64Setup_12.6.5.3]()
> [苹果旧版app下载V1.3.2]()
