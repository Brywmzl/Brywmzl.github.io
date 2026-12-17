---
layout:     post
title:      Illustrator Clear Recent - Ai最近打开列表清除工具
date:       2019-12-18
author:     Brywmzl
tags: [Illustrator]
categories: [Brywmzl]
---
Illustrator Clear Recent 主要用于清除 Illustrator 的最近打文件列表。

<!--more-->

Photoshop 在最近打开菜单中有“Clear Recent File List”而 Illustrator 却没有。找遍了各大搜索引擎，大多数都是采用改“首选项”里的“文档处理和剪切版”来实现，甚至还有更离谱的卸载了重装，这都是强迫症患者，看到很多人和我一样找不到答案，我很揪心，于是乎我就造了这样一个工具。

<div class="img-lightbox"><div class="overlay"></div><img src="/img/Brywmzl/Illustrator-Clear-Recent/0.png" alt="" title="" width=auto height=auto ></div>

<div align=center>
<a href="https://www.lanzous.com/b907002" style="color: rgb(255, 255, 255); background-color: rgb(63, 81, 181); border-radius: 8px; border:3px solid rgb(63, 81, 181); padding: 10px 20px; min-width: 200px; display: inline-block; text-align: center !important; cursor: pointer;"><font size=4 >Download </font></font></a>
</div><br>

<strong><font face="微软雅黑" size=4 color=212121>更新日志</font></strong>

<table><tr><td bgcolor=f5f5f5><font face="微软雅黑" size=2 color=5f6368>
<strong><font face="微软雅黑" size=2 color=212121>19352（2019-12-18）</font></strong>
- 增加了版本选择（针对安装多个版本的用户）
- 增加通过配置文件更改界面语言
- 修复自动获取配置位置的相关问题

<strong><font face="微软雅黑" size=2 color=212121>19347（2019-12-13）</font></strong>
- 修复文件拖拽无法读取（忘记写进去了）
- 修复 CC2019 以外版本的 AI 配置位置获取失败
- 修复新版本优先读取

<strong><font face="微软雅黑" size=2 color=212121>19264（2019-09-21）</font></strong>
- 换编译器重新编译
- 去除中文界面
- 去除右上角的语言标签
- 去除所有快捷键（之前的版本会有快捷键占用的现象）
- 支持将文件直接直接拖拽至列表

<strong><font face="微软雅黑" size=2 color=212121>19229（2019-08-17）</font></strong>
- 修复字段顺序匹配不成立，导致初始化失败
- 修复“Clean seleceted”没有按索引排序，导致无法读取
- 优化全局正则表达式

<strong><font face="微软雅黑" size=2 color=212121>19228（2019-08-16）</font></strong>
- 目前只在 CC2019 中测试。。。
- 当前版本“Clean seleceted”必须按顺序选择，否者会被还原回去，该问题将在下个版本修复
- 当目标文件无法定位的时候，可以通过“config.ini”中的“Configs”字段中的“PrefsPosition”来手动定位，这也是给自动识别位置留条后路。

</font></td></tr></table>

```
2020
%AppData%\Adobe\Adobe Illustrator 24 Settings\en_GB\x64\Adobe Illustrator Prefs
CC2019
%AppData%\Adobe\Adobe Illustrator 23 Settings\en_GB\x64\Adobe Illustrator Prefs
```

<strong><font face="微软雅黑" size=4 color=212121>说明</font></strong>

<div class="img-lightbox"><div class="overlay"></div><img src="/img/Brywmzl/Illustrator-Clear-Recent/1.png" alt="" title="" width=auto height=auto ></div>
<div class="img-lightbox"><div class="overlay"></div><img src="/img/Brywmzl/Illustrator-Clear-Recent/2.png" alt="" title="" width=auto height=auto ></div>
