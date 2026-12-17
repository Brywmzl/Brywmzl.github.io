---
layout:     post
title:      Microsoft Windows
date:       2019-05-06
author:     Brywmzl
tags: [Microsoft,KMS,微软]
categories: []
---
https://www.microsoft.com

<!--more-->

# 如何获取Win10最高管理员权限
* 打开组策略（`gpedit.msc`）
* 计算机配置 {% emoji point_right %} Windows 设置 {% emoji point_right %} 安全设置 {% emoji point_right %} 本地策略 {% emoji point_right %}
	* {% emoji no_entry %} 禁用“ 用户账户控制：以管理员批准模式运行所有管理员”
	* {% emoji no_entry %}  禁用“ 用户账户控制：用于内置管理员账户的管理员批准模式”

[原文](https://blog.csdn.net/yanhanhui1/article/details/82746357)

# 如何用防火墙屏蔽软件联网
**方法1**
* 必须打开防火墙
* 打开“Windows Defender防火墙”（`WF.msc`）
* 出站 {% emoji point_right %} 新建规则 {% emoji point_right %} 程序（然后找到他。。。） {% emoji point_right %} {% emoji no_entry_sign %} 阻止

**方法2**
* 必须打开防火墙
* 打开 `控制面板\系统和安全\Windows Defender 防火墙\允许的应用`
* 允许其他应用（然后找到他。。。）网络类型都选上
* 取消该程序前面的对勾

[原文](https://jingyan.baidu.com/article/f25ef25410e4ee482d1b8211.html)