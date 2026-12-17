---
layout:     post
title:      OpenWrt - 路由固件
date:       2019-10-05
author:     Brywmzl
tags: [Docker,OpenWRT,Phicomm N1]
categories: [网络工具]
---
OpenWrt 是主流路由器固件

<!--more-->
<div align=center><img src="/img/Docker/N1/Untitled Diagram.png"></div>

# 下载
> [kanshudj - Docker Hub](https://hub.docker.com/u/kanshudj)
> [小钢炮docker搭建openwrt图文教程](https://www.iyuu.cn/archives/163/)
> [斐讯N1小钢炮固件docker安装最新版openwrt实现旁路由伪软路](https://post.smzdm.com/p/ag82nzpd/)设置完记得重启
> [docker 中运行 openwrt](https://blog.37hi.com/archives/521/)
> [N1 OpenWRT 当旁路由设置教程](https://www.maxlicheng.com/openwrt/65.html)

{% codeblock 打开网卡混杂模式 %}
ip link set eth0 promisc on
{% endcodeblock %}

{% codeblock 加载 PPPOE 内核模块 %}
modprobe pppoe
{% endcodeblock %}

{% codeblock 虚拟网口设置 %}
docker network create -d macvlan --subnet=192.168.159.0/24 --gateway=192.168.159.1 -o parent=eth0 macnet
{% endcodeblock %}

{% codeblock 拉取镜像 %}
docker pull kanshudj/n1-openwrtgateway
{% endcodeblock %}

{% codeblock 创建容器部署镜像 %}
docker run --restart always -d --network macnet --privileged kanshudj/n1-openwrtgateway /sbin/init
{% endcodeblock %}

{% codeblock 查看运行状态 %}
docker ps
{% endcodeblock %}

{% codeblock 进入容器 %}
docker exec -it ‘container id’ sh
{% endcodeblock %}

{% codeblock 按一下 i 进行编辑，然后依次按esc : w q 后回车保存 %}
vi /etc/config/network
{% endcodeblock %}

{% codeblock 重启网络 %}
/etc/init.d/network restart
{% endcodeblock %}


默认用户名：`root`
默认密码：password

需要绑定静态地址 不然N1的ip会在局域网里乱跑~