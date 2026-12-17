---
layout:     post
title:      下载旧版app（Fiddler版）
date:       2020-12-15
author:     Brywmzl
tags: [Apple]
---
俗话说的好，Fiddler 学的好，牢饭吃到饱。

<!--more-->

# 说明

iTunes大概从版本12.7.2.60开始不再支持下载应用程序，可以下载低版本

1. Https 解密的准备工作这边就不在重述（繁琐又基础）

2. iTunse 配合 Fiddler 对软件进行版本号抓取
1. 启动 iTunse，登录账号
2. 在 iTunse Store 搜索 app
3. 在 Fiddler 中搜索（如果搜索出不来就先下载一次）
找到类似 `https://p11-buy.itunes.apple.com/WebObjects/MZBuy.woa/wa/buyProduct`
保存 Response body（响应体来看版本号）

以上操作目的都是为了查看版本号
以下操作准备下载

4. Fiddler 关键字断点 `bpu MZBuy.woa` 回车
5. 在断点处 Inspectors > TextView
6. 修改< string > [版本号] < /string >
7. 点击 Run To Completion 就会继续下载了




