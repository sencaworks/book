(() => {
  function renderFeed(channel) {
    const title = 'Tin mới Senca Books qua RSS';
    const html = new DOMParser().parseFromString(`<!doctype html><html lang="vi">
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <title>${title}</title>
        <link rel="stylesheet" href="/tin-moi/rss.css">
      </head>
      <body><main>
        <a href="/tin-moi/">← Về trang Tin mới</a>
        <h1>${title}</h1>
        <p><strong>RSS là gì:</strong> dán đường link này vào ứng dụng đọc tin (Feedly, Inoreader, NetNewsWire…) để nhận tin mới tự động.</p>
        <label for="feed-url">Link RSS</label>
        <div class="feed-controls">
          <input id="feed-url" type="url" readonly>
          <button id="copy-feed" type="button" hidden>Sao chép link</button>
        </div>
        <p id="copy-status" class="copy-status" role="status"></p>
        <ul role="list"></ul>
      </main></body>
    </html>`, 'text/html');
    const self = [...channel.getElementsByTagNameNS('http://www.w3.org/2005/Atom', 'link')]
      .find((link) => link.getAttribute('rel') === 'self');
    html.getElementById('feed-url').setAttribute('value', self.getAttribute('href'));
    const list = html.querySelector('ul');
    for (const item of channel.querySelectorAll('item')) {
      const entry = html.createElement('li');
      entry.innerHTML = '<h2><a></a></h2><time></time><p></p>';
      const link = entry.querySelector('a');
      link.href = item.querySelector('link').textContent;
      link.textContent = item.querySelector('title').textContent;
      const time = entry.querySelector('time');
      time.dateTime = new Date(item.querySelector('pubDate').textContent).toISOString().slice(0, 10);
      time.textContent = time.dateTime.split('-').reverse().join('/');
      entry.querySelector('p').textContent = item.querySelector('description').textContent;
      list.append(entry);
    }
    document.replaceChild(document.importNode(html.documentElement, true), document.documentElement);
  }

  function setup() {
    const channel = document.querySelector('rss > channel');
    if (channel) renderFeed(channel);

    const url = document.getElementById('feed-url');
    const button = document.getElementById('copy-feed');
    const status = document.getElementById('copy-status');
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(url.value);
        status.textContent = 'Đã sao chép link RSS.';
      } catch {
        url.focus();
        url.select();
        status.textContent = 'Đã chọn link RSS. Dùng lệnh Sao chép của thiết bị.';
      }
    });
    button.hidden = false;
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', setup, { once: true });
  else setup();
})();
