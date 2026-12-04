<?xml version="1.0" encoding="UTF-8"?>
<xsl:stylesheet version="1.0" xmlns:xsl="http://www.w3.org/1999/XSL/Transform"
  xmlns:atom="http://www.w3.org/2005/Atom" exclude-result-prefixes="atom">
  <xsl:output method="html" encoding="UTF-8" doctype-system="about:legacy-compat"/>

  <xsl:template match="/rss/channel">
    <html lang="vi">
      <head>
        <meta charset="utf-8"/>
        <meta name="viewport" content="width=device-width, initial-scale=1"/>
        <title>Tin mới Senca Books qua RSS</title>
        <link rel="stylesheet" href="/tin-moi/rss.css"/>
      </head>
      <body>
        <main>
          <a href="/tin-moi/">← Về trang Tin mới</a>
          <h1>Tin mới Senca Books qua RSS</h1>
          <p><strong>RSS là gì:</strong> dán đường link này vào ứng dụng đọc tin (Feedly, Inoreader, NetNewsWire…) để nhận tin mới tự động.</p>
          <label for="feed-url">Link RSS</label>
          <div class="feed-controls">
            <input id="feed-url" type="url" readonly="readonly" value="{atom:link[@rel='self']/@href}"/>
            <button id="copy-feed" type="button" hidden="hidden">Sao chép link</button>
          </div>
          <p id="copy-status" class="copy-status" role="status"></p>
          <ul role="list">
            <xsl:for-each select="item">
              <li>
                <h2><a href="{link}"><xsl:value-of select="title"/></a></h2>
                <xsl:variable name="day" select="substring(pubDate, 6, 2)"/>
                <xsl:variable name="monthName" select="substring(pubDate, 9, 3)"/>
                <xsl:variable name="month" select="format-number(1 + string-length(substring-before('JanFebMarAprMayJunJulAugSepOctNovDec', $monthName)) div 3, '00')"/>
                <xsl:variable name="year" select="substring(pubDate, 13, 4)"/>
                <time datetime="{$year}-{$month}-{$day}"><xsl:value-of select="concat($day, '/', $month, '/', $year)"/></time>
                <p><xsl:value-of select="description"/></p>
              </li>
            </xsl:for-each>
          </ul>
        </main>
        <script src="/tin-moi/rss.js"></script>
      </body>
    </html>
  </xsl:template>
</xsl:stylesheet>
