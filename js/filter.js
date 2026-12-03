/* Thư viện vẫn hiện đầy đủ khi không có JavaScript. */
(function () {
  const form = document.getElementById('doc-filters');
  if (!form) return;

  const type = document.getElementById('f-type');
  const status = document.getElementById('f-status');
  const query = document.getElementById('f-q');
  const count = document.getElementById('doc-status');
  const empty = document.getElementById('doc-empty');
  const list = document.getElementById('doc-list');

  const normalize = (text) => text.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replace(/đ/g, 'd');
  const docs = Array.from(list.querySelectorAll('[data-doc]'), (card) => ({
    card,
    text: normalize(card.dataset.search),
  }));
  if (!docs.length) return;

  function filter() {
    const term = normalize(query.value.trim());
    let matches = 0;
    for (const { card, text } of docs) {
      const visible = (!type.value || card.dataset.type === type.value)
        && (!status.value || card.dataset.status === status.value)
        && text.includes(term);
      card.hidden = !visible;
      if (visible) matches++;
    }
    count.textContent = `${matches} văn bản`;
    list.hidden = matches === 0;
    empty.hidden = matches !== 0;
  }

  type.addEventListener('change', filter);
  status.addEventListener('change', filter);
  query.addEventListener('input', filter);
  form.addEventListener('submit', (event) => {
    event.preventDefault();
    filter();
  });
  empty.querySelector('button').addEventListener('click', () => {
    form.reset();
    filter();
    query.focus();
  });
  form.hidden = false;
  filter();
})();
