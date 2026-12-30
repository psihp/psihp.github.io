---
layout: post
title: "Patch to host Kaldin over LAN/Internet"
date: "2020-05-09T02:05:00.005-07:00"
last_updated: "2020-06-10T08:28:47.411-07:00"
description: ""
tags: []
categories: []
original_url: "https://iceraccoon.blogspot.com/2020/05/patch-to-host-kaldin-over-laninternet.html"
---

{% include figure.liquid loading="eager" path="assets/img/blog/error-kaldin.jpg" class="img-fluid rounded z-depth-1" zoomable=true alt="Kaldin HTTP Status 500 error screenshot when accessed over LAN/Internet" %}

192.168.43.118 is my ip in the illustration images.

Kaldin (A java Web Application) hosted by Xampp with Tomcat seemed to have strange problem it works well on localhost but crash when served to internet and error was shown.

i tried over days to make it work (host Kaldin to internet or access it over LAN) but error message was there each time i tried, i searched for tomcat connectors, did tried to edit Company filter class and much more even upgrading and downgrading Tomcat, JDK and JRE and nothing worked. But then i read something about filters in java stating that java servlet and filters are entirely different components of java linked using file <u><i>web.xm</i></u>l located in <u><i>WEB-INF</i></u> folder of the applicatin here Kaldin. The error message was

```text
HTTP Status 500 -
type Exception report
message
description The server encountered an internal error () that prevented it from fulfilling this request.
exception
java.lang.StringIndexOutOfBoundsException: String index out of range: -1
java.lang.String.substring(Unknown Source)
com.kaldin.company.filter.CompanyFilter.doFilter(CompanyFilter.java:43)
note The full stack trace of the root cause is available in the Apache Tomcat/6.0.18 logs.
Apache Tomcat/6.0.18
```

So Things we need to work is remove the particular filter from <i><u>web.xml</u></i>

So locate<i><u> Kaldin/WEB-INF/web.xml</u></i> and remove lines given below

```xml
  <filter>
  <filter-name>companyFilter</filter-name>
  <filter-class>
   com.kaldin.company.filter.CompanyFilter
  </filter-class>
 </filter>
 <filter-mapping>
  <filter-name>companyFilter</filter-name>
  <url-pattern>*.jsp</url-pattern>
 </filter-mapping>
 <filter-mapping>
  <filter-name>companyFilter</filter-name>
  <url-pattern>*.do</url-pattern>
 </filter-mapping>
```

Now refresh the browser and hurreh it works....

It's shortest type of path with no complexities at all.

It's better to run Kaldin on Xampp with tomcat for that just copy tomcat folder (leaving java, work and blah blah) to C://Xampp/Tomcat/Webapps/ and default port for tomcat with xampp is 8080 so run that, be sure to setup database also use ngrok or localhost.run to route traffic to local host through a virtual temporary domain.

{% include figure.liquid loading="eager" path="assets/img/blog/ok-kaldin.jpg" class="img-fluid rounded z-depth-1" zoomable=true alt="Kaldin running successfully over LAN after removing companyFilter from web.xml" %}

192.168.43.118 is my ip in the illustration images.
