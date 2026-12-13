(() => {
  const sourceData = window.MENU_DATA || { wines: [], food: [] };

  function readStorage(key, fallback) {
    try {
      const value = localStorage.getItem(key);
      return value ? JSON.parse(value) : fallback;
    } catch {
      return fallback;
    }
  }

  const wineEdits = readStorage('artsCraftsWineEdits', {});
  const deletedWines = new Set(readStorage('artsCraftsDeletedWines', []));
  let customWines = readStorage('artsCraftsAddedWines', []).map((wine, index) => ({
    ...wine,
    _id: wine._id || `custom-${index}`
  }));

  const foodEdits = readStorage('artsCraftsFoodEdits', {});
  const deletedFoods = new Set(readStorage('artsCraftsDeletedFoods', []));
  let customFoods = readStorage('artsCraftsAddedFoods', []).map((food, index) => ({
    ...food,
    _id: food._id || `food-custom-${index}`
  }));

  const data = {
    wines: [],
    food: []
  };

  const state = {
    section: 'wines',
    filter: 'Tümü',
    query: ''
  };

  const $ = selector => document.querySelector(selector);
  const cards = $('#cards');
  const filters = $('#filters');
  const wineDialog = $('#wine-dialog');
  const foodDialog = $('#food-dialog');
  const wineForm = $('#wine-form');
  const foodForm = $('#food-form');

  let editingWineId = null;
  let editingFoodId = null;

  const escapeHTML = (value = '') =>
    String(value).replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);

  function refreshLists() {
    const originalWines = (sourceData.wines || []).map((wine, index) => ({
      ...wine,
      ...(wineEdits[index] || {}),
      _id: `base-${index}`
    }));

    const originalFoods = (sourceData.food || []).map((food, index) => ({
      ...food,
      ...(foodEdits[index] || {}),
      _id: `food-base-${index}`
    }));

    data.wines = [...originalWines, ...customWines]
      .filter(wine => !deletedWines.has(wine._id));

    data.food = [...originalFoods, ...customFoods]
      .filter(food => !deletedFoods.has(food._id));
  }

  function saveStorage() {
    localStorage.setItem('artsCraftsWineEdits', JSON.stringify(wineEdits));
    localStorage.setItem('artsCraftsDeletedWines', JSON.stringify([...deletedWines]));
    localStorage.setItem('artsCraftsAddedWines', JSON.stringify(customWines));

    localStorage.setItem('artsCraftsFoodEdits', JSON.stringify(foodEdits));
    localStorage.setItem('artsCraftsDeletedFoods', JSON.stringify([...deletedFoods]));
    localStorage.setItem('artsCraftsAddedFoods', JSON.stringify(customFoods));
  }

  function renderFilters() {
    const categories = [
      'Tümü',
      ...new Set(data.wines.map(wine => wine.type).filter(Boolean))
    ];

    filters.hidden = state.section !== 'wines' || categories.length < 2;

    filters.innerHTML = state.section === 'wines'
      ? categories.map(type => `
          <button
            class="filter ${type === state.filter ? 'active' : ''}"
            type="button"
            data-filter="${escapeHTML(type)}"
          >${escapeHTML(type)}</button>
        `).join('')
      : '';
  }

  function wineCard(wine) {
    const grapes = (wine.grapes || [])
      .map(grape => `<span class="grape">${escapeHTML(grape)}</span>`)
      .join('');

    return `
      <article class="card">
        <div class="card-top">
          <span class="type">
            ${escapeHTML(wine.type || 'Şarap')}${wine.serving
              ? ` · ${escapeHTML(wine.serving)}`
              : ''}
          </span>
          <span class="origin">${escapeHTML(wine.region || '')}</span>
        </div>

        <h3>${escapeHTML(wine.name || 'İsimsiz şarap')}</h3>

        ${wine.producer
          ? `<p class="producer">${escapeHTML(wine.producer)}</p>`
          : ''}

        <div class="grapes">
          <span class="grape-label">ÜZÜMLER</span>
          ${grapes || '<span class="producer">Menüde belirtilmemiş</span>'}
        </div>

        ${wine.description
          ? `<p class="description">${escapeHTML(wine.description)}</p>`
          : ''}

        <div class="card-actions">
          <button type="button" class="edit-button" data-action="edit-wine" data-id="${escapeHTML(wine._id)}">Düzenle</button>
          <button type="button" class="delete-button" data-action="delete-wine" data-id="${escapeHTML(wine._id)}">Sil</button>
        </div>
      </article>
    `;
  }

  function foodCard(food) {
    return `
      <article class="card">
        <div class="card-top">
          <span class="type">${escapeHTML(food.category || 'Yemek')}</span>
        </div>

        <h3>${escapeHTML(food.name || 'İsimsiz yemek')}</h3>

        ${food.ingredients
          ? `<p class="food-details"><b>İçindekiler:</b> ${escapeHTML(food.ingredients)}</p>`
          : ''}

        ${food.description
          ? `<p class="description">${escapeHTML(food.description)}</p>`
          : ''}

        <div class="card-actions">
          <button type="button" class="edit-button" data-action="edit-food" data-id="${escapeHTML(food._id)}">Düzenle</button>
          <button type="button" class="delete-button" data-action="delete-food" data-id="${escapeHTML(food._id)}">Sil</button>
        </div>
      </article>
    `;
  }

  function render() {
    refreshLists();
    renderFilters();

    const isWine = state.section === 'wines';
    const items = isWine ? data.wines : data.food;

    $('#wine-tools').hidden = !isWine;
    $('#food-tools').hidden = isWine;

    $('#section-title').textContent = isWine ? 'Şaraplar' : 'Yemekler';
    $('#section-eyebrow').textContent = isWine ? 'ŞARAP REHBERİ' : 'MUTFAK REHBERİ';
    $('#wine-count').textContent = data.wines.length;
    $('#food-count').textContent = data.food.length;

    const visibleItems = items.filter(item => {
      const matchesFilter =
        !isWine || state.filter === 'Tümü' || item.type === state.filter;

      const searchable = [
        item.name,
        item.type,
        item.producer,
        item.region,
        ...(item.grapes || []),
        item.category,
        item.ingredients,
        item.description
      ].join(' ').toLocaleLowerCase('tr');

      return matchesFilter &&
        searchable.includes(state.query.toLocaleLowerCase('tr'));
    });

    $('#result-count').textContent = `${visibleItems.length} kayıt`;
    cards.innerHTML = visibleItems.map(isWine ? wineCard : foodCard).join('');
    $('#empty').hidden = visibleItems.length > 0;
  }

  function openWineForm(wine = null) {
    editingWineId = wine ? wine._id : null;
    wineForm.reset();

    $('#wine-form-title').textContent = wine ? 'Şarabı düzenle' : 'Yeni şarap ekle';

    if (wine) {
      wineForm.elements.namedItem('name').value = wine.name || '';
      wineForm.elements.namedItem('type').value = wine.type || '';
      wineForm.elements.namedItem('producer').value = wine.producer || '';
      wineForm.elements.namedItem('region').value = wine.region || '';
      wineForm.elements.namedItem('grapes').value = (wine.grapes || []).join(', ');
      wineForm.elements.namedItem('serving').value = wine.serving || '';
      wineForm.elements.namedItem('description').value = wine.description || '';
    }

    wineDialog.showModal();
  }

  function openFoodForm(food = null) {
    editingFoodId = food ? food._id : null;
    foodForm.reset();

    $('#food-form-title').textContent = food ? 'Yemeği düzenle' : 'Yeni yemek ekle';

    if (food) {
      foodForm.elements.namedItem('name').value = food.name || '';
      foodForm.elements.namedItem('category').value = food.category || '';
      foodForm.elements.namedItem('ingredients').value = food.ingredients || '';
      foodForm.elements.namedItem('description').value = food.description || '';
    }

    foodDialog.showModal();
  }

  function closeWineForm() {
    wineDialog.close();
    wineForm.reset();
    editingWineId = null;
  }

  function closeFoodForm() {
    foodDialog.close();
    foodForm.reset();
    editingFoodId = null;
  }

  function wineFromForm() {
    const formData = new FormData(wineForm);

    return {
      name: formData.get('name').trim(),
      type: formData.get('type'),
      producer: formData.get('producer').trim(),
      region: formData.get('region').trim(),
      grapes: formData.get('grapes')
        .split(',')
        .map(grape => grape.trim())
        .filter(Boolean),
      serving: formData.get('serving').trim(),
      description: formData.get('description').trim()
    };
  }

  function foodFromForm() {
    const formData = new FormData(foodForm);

    return {
      name: formData.get('name').trim(),
      category: formData.get('category'),
      ingredients: formData.get('ingredients').trim(),
      description: formData.get('description').trim()
    };
  }

  document.querySelectorAll('.tab').forEach(button => {
    button.addEventListener('click', () => {
      state.section = button.dataset.section;
      state.filter = 'Tümü';

      document.querySelectorAll('.tab').forEach(tab => {
        tab.classList.toggle('active', tab === button);
      });

      render();
    });
  });

  filters.addEventListener('click', event => {
    const button = event.target.closest('[data-filter]');
    if (!button) return;

    state.filter = button.dataset.filter;
    render();
  });

  $('#search').addEventListener('input', event => {
    state.query = event.target.value.trim();
    render();
  });

  $('#show-wine-form').addEventListener('click', () => openWineForm());
  $('#show-food-form').addEventListener('click', () => openFoodForm());

  $('#close-wine-form').addEventListener('click', closeWineForm);
  $('#cancel-wine-form').addEventListener('click', closeWineForm);
  $('#close-food-form').addEventListener('click', closeFoodForm);
  $('#cancel-food-form').addEventListener('click', closeFoodForm);

  wineDialog.addEventListener('click', event => {
    if (event.target === wineDialog) closeWineForm();
  });

  foodDialog.addEventListener('click', event => {
    if (event.target === foodDialog) closeFoodForm();
  });

  cards.addEventListener('click', event => {
    const button = event.target.closest('[data-action]');
    if (!button) return;

    const { action, id } = button.dataset;

    if (action === 'edit-wine' || action === 'delete-wine') {
      const wine = data.wines.find(item => item._id === id);
      if (!wine) return;

      if (action === 'edit-wine') {
        openWineForm(wine);
        return;
      }

      if (!window.confirm(`"${wine.name}" şarabını silmek istiyor musun?`)) return;

      if (id.startsWith('base-')) {
        deletedWines.add(id);
      } else {
        customWines = customWines.filter(item => item._id !== id);
      }

      state.filter = 'Tümü';
      saveStorage();
      render();
      return;
    }

    if (action === 'edit-food' || action === 'delete-food') {
      const food = data.food.find(item => item._id === id);
      if (!food) return;

      if (action === 'edit-food') {
        openFoodForm(food);
        return;
      }

      if (!window.confirm(`"${food.name}" yemeğini silmek istiyor musun?`)) return;

      if (id.startsWith('food-base-')) {
        deletedFoods.add(id);
      } else {
        customFoods = customFoods.filter(item => item._id !== id);
      }

      saveStorage();
      render();
    }
  });

  wineForm.addEventListener('submit', event => {
    event.preventDefault();
    const updatedWine = wineFromForm();

    if (editingWineId === null) {
      customWines.push({
        ...updatedWine,
        _id: `custom-${Date.now()}-${Math.random().toString(16).slice(2)}`
      });
    } else if (editingWineId.startsWith('base-')) {
      const index = Number(editingWineId.slice('base-'.length));
      wineEdits[index] = updatedWine;
    } else {
      customWines = customWines.map(wine =>
        wine._id === editingWineId
          ? { ...updatedWine, _id: editingWineId }
          : wine
      );
    }

    state.section = 'wines';
    state.filter = 'Tümü';
    document.querySelectorAll('.tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.section === 'wines');
    });

    saveStorage();
    closeWineForm();
    render();
  });

  foodForm.addEventListener('submit', event => {
    event.preventDefault();
    const updatedFood = foodFromForm();

    if (editingFoodId === null) {
      customFoods.push({
        ...updatedFood,
        _id: `food-custom-${Date.now()}-${Math.random().toString(16).slice(2)}`
      });
    } else if (editingFoodId.startsWith('food-base-')) {
      const index = Number(editingFoodId.slice('food-base-'.length));
      foodEdits[index] = updatedFood;
    } else {
      customFoods = customFoods.map(food =>
        food._id === editingFoodId
          ? { ...updatedFood, _id: editingFoodId }
          : food
      );
    }

    state.section = 'food';
    document.querySelectorAll('.tab').forEach(tab => {
      tab.classList.toggle('active', tab.dataset.section === 'food');
    });

    saveStorage();
    closeFoodForm();
    render();
  });

  render();  const themeToggle = $('#theme-toggle');
  const themeIcon = $('#theme-icon');
  const themeLabel = $('#theme-label');

  function setTheme(theme) {
    document.documentElement.dataset.theme = theme;
    localStorage.setItem('artsCraftsTheme', theme);

    const isDark = theme === 'dark';
    themeIcon.textContent = isDark ? '☀' : '☾';
    themeLabel.textContent = isDark ? 'Aydınlık tema' : 'Koyu tema';
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute(
      'aria-label',
      isDark ? 'Aydınlık temaya geç' : 'Koyu temaya geç'
    );
  }

  const savedTheme = localStorage.getItem('artsCraftsTheme');
  setTheme(savedTheme === 'dark' ? 'dark' : 'light');

  themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.dataset.theme;
    setTheme(currentTheme === 'dark' ? 'light' : 'dark');
  });
})();