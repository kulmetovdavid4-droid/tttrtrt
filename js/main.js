// main.js — ЗАМЕНИТЬ ФАЙЛ ПОЛНОСТЬЮ НА ЭТО

document.addEventListener('DOMContentLoaded', () => {
  // --- безопасный поиск основных элементов (может вернуть null, это норм)
  const productGrid = document.getElementById('productGrid');
  const timeSelect = document.getElementById('timeSelect');
  const moodSelect = document.getElementById('moodSelect');
  const timeToggle = document.getElementById('timeToggle');
  const showCatalogBtn = document.getElementById('showCatalogBtn');

  // --- модалка (может быть null, будем проверять перед использованием)
  const modal = document.getElementById('paymentModal');
  const payProduct = document.getElementById('payProduct');
  const payPrice = document.getElementById('payPrice');
  const closePay = document.querySelector('.close-pay');
  const payForm = document.querySelector('.pay-form');

  // --- данные духов
  const perfumes = [
    {name: "борщ", image: "img/борщ.webp", time: "утро", mood: "romantic", price: 45, notes: "Цитрус, жасмин, мускус"},
    {name: "пельмени", image: "img/пельмени.webp", time: "утро", mood: "mysterious", price: 50, notes: "Лаванда, пачули, сандал"},
    {name: "чискейк", image: "img/чискейк.webp", time: "утро", mood: "energetic", price: 40, notes: "Апельсин, мята, кедр"},
    {name: "стейк", image: "img/стейк.webp", time: "день", mood: "romantic", price: 45, notes: "Лимон, жасмин, ваниль"},
    {name: "плов", image: "img/плов.webp", time: "день", mood: "mysterious", price: 50, notes: "Слива, роза, пачули"},
    {name: "пицца", image: "img/пицца.webp", time: "день", mood: "energetic", price: 40, notes: "Грейпфрут, имбирь, мускус"},
    {name: "рис с курицей", image: "img/рис с курицекй.webp", time: "вечер", mood: "romantic", price: 55, notes: "Роза, ваниль, сандал"},
    {name: "рис с оващами", image: "img/рис с овощами.webp", time: "вечер", mood: "mysterious", price: 60, notes: "Амбра, пачули, мускус"},
    {name: "сосиски папа может", image: "img/сосиськи.webp", time: "вечер", mood: "energetic", price: 50, notes: "Имбирь, лимон, кедр"},
    {name: "спагетти", image: "img/спагетти.webp", time: "ночь", mood: "romantic", price: 60, notes: "Ландыш, сандал, ваниль"},
    {name: "холодец", image: "img/холодец.webp", time: "ночь", mood: "mysterious", price: 65, notes: "Амбра, черная смородина, мускус"},
    {name: "торт", image: "img/торт.webp", time: "ночь", mood: "energetic", price: 55, notes: "Лимон, кедр, пачули"},
    {name: "оливье", image: "img/оливье.webp", time: "утро", mood: "romantic", price: 48, notes: "Апельсин, жасмин, мускус"},
    {name: "круасан", image: "img/круасан.webp", time: "утро", mood: "mysterious", price: 52, notes: "Лаванда, пачули, сандал"},
    {name: "яичница", image: "img/яичница.webp", time: "утро", mood: "energetic", price: 42, notes: "Мята, имбирь, кедр"},
    {name: "тарталетка", image: "img/тартилео.webp", time: "день", mood: "romantic", price: 47, notes: "Лимон, роза, ваниль"},
    {name: "терамису", image: "img/тирамисуц.webp", time: "день", mood: "mysterious", price: 51, notes: "Слива, пачули, амбра"},
    {name: "гнездо глухаря", image: "img/гнездо глухаря.webp", time: "день", mood: "energetic", price: 43, notes: "Грейпфрут, мята, кедр"},
    {name: "суши", image: "img/суши.webp", time: "вечер", mood: "romantic", price: 56, notes: "Роза, сандал, ваниль"},
    {name: "цезарь", image: ".img/цезврь.webp", time: "вечер", mood: "mysterious", price: 61, notes: "Амбра, пачули, лаванда"},
    {name: "чичивичный суп", image: "img/чичивичный суп.webp", time: "вечер", mood: "energetic", price: 51, notes: "Лимон, имбирь, кедр"},
    {name: "бекон", image: "img/бекон.webp", time: "ночь", mood: "romantic", price: 62, notes: "Ландыш, ваниль, сандал"},
    {name: "бургер", image: "img/бургер.webp", time: "ночь", mood: "mysterious", price: 66, notes: "Амбра, черная смородина, мускус"},
    {name: "гороховый суп", image: "img/гороховый суп.webp", time: "ночь", mood: "energetic", price: 56, notes: "Имбирь, лимон, пачули"},
  ];

  // -----------------------
  // рендер карточек
  // -----------------------
  function renderPerfumes(time, mood) {
    if (!productGrid) return;
    productGrid.innerHTML = '';

    const filtered = perfumes.filter(p => p.time === time && p.mood === mood);

    // если нет результатов — показать сообщение
    if (filtered.length === 0) {
      const empty = document.createElement('div');
      empty.style.color = '#bbb';
      empty.style.padding = '20px';
      empty.textContent = 'Нет парфюмов под выбранные параметры.';
      productGrid.appendChild(empty);
      return;
    }

    filtered.forEach(p => {
      const card = document.createElement('div');
      card.className = 'product-card';
      card.innerHTML = `
        <img src="${p.image}" alt="${p.name}">
        <h2>${p.name}</h2>
        <p class="notes">${p.notes}</p>
        <p style="display:none">${p.time} - ${p.mood}</p>
        <div class="price">${p.price}$</div>
        <button class="buy-button">Купить</button>
      `;
      productGrid.appendChild(card);
    });

    // --- после рендера привязываем обработчики к кнопкам Купить
    const buyButtons = productGrid.querySelectorAll('.buy-button');
    buyButtons.forEach(btn => {
      btn.onclick = (e) => {
        const card = e.target.closest('.product-card');
        if (!card) return;

        const nameEl = card.querySelector('h2');
        const priceEl = card.querySelector('.price');

        const name = nameEl ? nameEl.innerText : 'Товар';
        const price = priceEl ? priceEl.innerText : '';

        if (payProduct) payProduct.textContent = "Товар: " + name;
        if (payPrice) payPrice.textContent = "Цена: " + price;

        if (modal) modal.style.display = 'flex';
      };
    });
  }

  // -----------------------
  // обработчики переключения времени / настроения
  // -----------------------
  const timeOrder = ["morning", "day", "evening", "night"];
  let currentIndex = 0;

  if (timeToggle) {
    timeToggle.addEventListener('click', () => {
      currentIndex = (currentIndex + 1) % timeOrder.length;
      const mode = timeOrder[currentIndex];

      if (timeSelect) timeSelect.value = mode;
      const home = document.querySelector('.home');
      if (home) {
        home.className = 'home ' + mode;
      }

      timeToggle.innerText =
        mode === "morning" ? "Утро" :
        mode === "day" ? "День" :
        mode === "evening" ? "Вечер" : "Ночь";

      // рендерим новые
      const selTime = timeSelect ? timeSelect.value : 'morning';
      const selMood = moodSelect ? moodSelect.value : 'romantic';
      renderPerfumes(selTime, selMood);
    });
  }

  if (timeSelect) {
    timeSelect.addEventListener('change', () => {
      const selTime = timeSelect.value;
      const selMood = moodSelect ? moodSelect.value : 'romantic';
      renderPerfumes(selTime, selMood);
    });
  }

  if (moodSelect) {
    moodSelect.addEventListener('change', () => {
      const selTime = timeSelect ? timeSelect.value : 'morning';
      const selMood = moodSelect.value;
      renderPerfumes(selTime, selMood);
    });
  }

  if (showCatalogBtn) {
    showCatalogBtn.addEventListener('click', () => {
      const catalog = document.getElementById('catalog');
      if (catalog) catalog.scrollIntoView({ behavior: "smooth" });
    });
  }

  // -----------------------
  // инициализация рендера (безопасно)
  // -----------------------
  const initTime = timeSelect ? timeSelect.value : 'morning';
  const initMood = moodSelect ? moodSelect.value : 'romantic';
  renderPerfumes(initTime, initMood);

  // -----------------------
  // модалка: закрытие, фон, сабмит (безопасно)
  // -----------------------
  if (closePay && modal) {
    closePay.addEventListener('click', () => { modal.style.display = 'none'; });
  }
  if (modal) {
    modal.addEventListener('click', (e) => { if (e.target === modal) modal.style.display = 'none'; });
  }
  if (payForm) {
    payForm.addEventListener('submit', (ev) => {
      ev.preventDefault();
      // простая валидация — можно расширить
      alert('Демонстрационная оплата — здесь подключается реальный платежный шлюз.');
      if (modal) modal.style.display = 'none';
    });
  }

}); // DOMContentLoaded end
