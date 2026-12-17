---
layout:     post
title:      Total Uninstall - 安装监视和卸载软件
date:       2019-08-18
author:     Brywmzl
tags: []
categories: [系统工具]
---
这是一款能帮你监视软件安装过程已经卸载软件的软件。

<!--more-->

[官方网站](https://martau.com)  
[appnee](http://appnee.com/total-Uninstall)  
[Total Uninstall官方视频教程](http://www.martau.com/uninstaller-video-tutorials.php)  
[Total Uninstall命令行选项](http://www.martau.com/document/total-uninstall-command-line.php)  
[如何将程序从一台计算机传输到另一台计算机](http://www.martau.com/document/transfer-programs-to-new-pc.php)

# 下载
> [官方下载](https://www.martau.com/uninstaller-download.php)
> [网盘下载](https://pan.baidu.com/s/1jJBMB22)

# 安装说明
* 断网！！！
* 用户名：`Any Name` （任意名称，不要写中文名）
* 6.22.0 注册码：`87451IN-FP27F04-ZAFL3HKY-YSKJZHO6-PBSW2T6X-YHZRHKDU-JAYC2AQV-ACXFAXOR-B6WOYK2Z-4D52RQY5-IRPQ4EG5-MEBBIUCD-V5ZZM2H7-OIAEWUQX-4APDRTLF-NSA7GOLC`

* 用防火墙阻止`Tu.exe`联网 或 添加 host `%WinDir%\system32\drivers\etc\hosts`
```
127.0.0.1 martau.com
127.0.0.1 total-uninstall.com
```
* user.rule（断网情况下也会检测 http、socke 代理，挂代理也要关掉）
```
martau.com reject
total-uninstall.com reject
```

# 强制访问网络
![](/img/Total_Uninstall/5.png) 

* 注册表`HKEY_LOCAL_MACHINE\SOFTWARE\Microsoft\Cryptography`下找到一个项里的值为XXX\\xxxxxxxx数据类型为REG_BINARY的删掉
* 注册表`HKEY_LOCAL_MACHINE\SOFTWARE\Classes\CLSID\{乱七八糟}`下项找值为`ProdID`的删掉

![](/img/Total_Uninstall/6.png)  

> [蓝奏云 网盘下载](https://www.lanzoux.com/b909692) 

<strong><font face="微软雅黑" size=4 color=212121>更新日志</font></strong>

<table><tr><td bgcolor=f5f5f5><font face="微软雅黑" size=2 color=5f6368>
<strong><font face="微软雅黑" size=2 color=212121>19230（2019-08-18）（暂不提供下载）</font></strong>
- 修复win10扫不出来的问题（修复中。。。）
- 加入进度条

<strong><font face="微软雅黑" size=2 color=212121>18058（2018-02-27）（Total Uninstall 注册反弹清除工具.7z）</font></strong>
- 在win10下注册表被强制重定向到x32，所以在x64的注册项扫不出来，将在下个版本修复

</font></td></tr></table>

	