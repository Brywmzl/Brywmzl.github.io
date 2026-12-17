---
layout:     post
title:      Octane Render
date:       2018-01-08
author:     Brywmzl
tags: [Octane,C4D插件]
categories: [渲染引擎]
---
世界上第一款最快,最好用,无偏差的GPU渲染器

<!--more-->

[官方网站](https://home.otoy.com/render/octane-render/)
[Manuals](https://docs.otoy.com/Portal/Home.htm)

# 下载  
> [~~百度云 网盘下载~~](https://pan.baidu.com/s/1eR3i0oU)  

# 安装说明  
* 1、将对应C4D版本的比如R19的`c4dOctane-R19.cdl64`拷贝到`c4doctane`文件夹内  
* 2、将`c4doctane`文件夹拷贝到C4D安装目录的`plugins`文件夹下，确保你的`c4doctane`文件夹内容，cdl64文件根据你的C4D版本而定  
![](/img/Octane/1.png)  
* 3、拷贝`OctaneRender`文件夹到`%UserName%\AppData\Roaming` (这个是隐藏文件夹)  
* 【此时切记不要打开C4D输入账号密码 要先屏蔽OC官方验证】
* 4、屏蔽host，在`C:\Windows\System32\drivers\etc`  
```
127.0.0.1 live.refractivesoftware.com # #
127.0.0.1 live1.refractivesoftware.com # #
127.0.0.1 live2.refractivesoftware.com # #
127.0.0.1 live3.refractivesoftware.com # #
127.0.0.1 live4.refractivesoftware.com # #
127.0.0.1 live5.refractivesoftware.com # #
127.0.0.1 live6.refractivesoftware.com # #
127.0.0.1 live.octanerender.com # #
127.0.0.1 live.octanerender.com/live/v1 # #
127.0.0.1 live.octanerender.com/live/v2 # #
127.0.0.1 live/v1/live.octanerender.com # #
127.0.0.1 live/v2/live.octanerender.com # #
127.0.0.1 live1.octanerender.com # #
127.0.0.1 live2.octanerender.com # #
127.0.0.1 live3.octanerender.com # #
127.0.0.1 live4.octanerender.com # #
127.0.0.1 live5.octanerender.com # #
127.0.0.1 live6.octanerender.com # #
127.0.0.1 account.otoy.com # #
127.0.0.1 local.otoylocal.com # #
127.0.0.1 orc.otoy.com # #
127.0.0.1 54.243.210.230 # #
127.0.0.1 169.54.33.187 # #
127.0.0.1 58.20.196.160 # #
127.0.0.1 169.54.129.22 # #
127.0.0.1 account.otoy.com/sign_up # #
127.0.0.1 bridge.octanerender.com # #
```
* 5、打开C4D，顶部菜单，运行Octane，如果提示需要用户名和密码，输入即可  
	* username:`Ev3rSmok3`  
	* password:`iBeforeEexceptAfterC`  
	* 然后记得勾选下面的的选项  
![](/img/Octane/2.jpg)  