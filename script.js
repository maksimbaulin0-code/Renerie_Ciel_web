// 1. Загружаем данные из LocalStorage
let products = JSON.parse(localStorage.getItem('myProducts')) || [];

const grid = document.getElementById('product-list');

// 2. Функция отрисовки каталога на главной
function renderMainCatalog() {
    if (!grid) return; // Если мы не на главной, ничего не делаем

    if (products.length === 0) {
        grid.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 100px; color: #333;">
                <p style="letter-spacing: 5px; text-transform: uppercase; font-size: 12px;">The collection is empty</p>
            </div>`;
        return;
    }

    grid.innerHTML = '';

    products.forEach((item, index) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('data-aos', 'fade-up');
        // Добавляем небольшую задержку каждой следующей карточке для эффекта волны
        card.setAttribute('data-aos-delay', (index * 50).toString());

        card.innerHTML = `
            <img src="${item.img}" alt="${item.name}">
            <div class="card-info">
                <div>
                    <h3>${item.name}</h3>
                    <p>${item.price}</p>
                </div>
                <button class="btn-details" onclick="openProductModal(${index})">Details</button>
            </div>
        `;
        grid.appendChild(card);
    });
}

// 3. Логика модального окна (Details)
// Добавь этот HTML в index.html перед </body>, если хочешь, чтобы работало
function openProductModal(index) {
    const item = products[index];

    // Создаем элемент модалки динамически, чтобы не засорять HTML
    const modal = document.createElement('div');
    modal.id = 'product-modal';
    modal.style.cssText = `
        position: fixed; top: 0; left: 0; width: 100%; height: 100%;
        background: rgba(5, 5, 5, 0.95); backdrop-filter: blur(20px);
        display: flex; align-items: center; justify-content: center;
        z-index: 9999; transition: opacity 0.5s ease; opacity: 0;
    `;

    modal.innerHTML = `
        <div style="max-width: 900px; width: 90%; display: grid; grid-template-columns: 1fr 1fr; gap: 40px; position: relative;">
            <button onclick="this.parentElement.parentElement.remove()" style="position: absolute; top: -40px; right: 0; background: none; border: none; color: #fff; cursor: pointer; font-family: 'Inter'; font-size: 10px; letter-spacing: 2px;">CLOSE [X]</button>
            <img src="${item.img}" style="width: 100%; aspect-ratio: 3/4; object-fit: cover; border: 1px solid #222;">
            <div style="display: flex; flex-direction: column; justify-content: center;">
                <h2 style="font-size: 32px; font-weight: 700; margin-bottom: 10px; text-transform: uppercase;">${item.name}</h2>
                <p style="font-size: 20px; color: #888; margin-bottom: 30px;">${item.price}</p>
                <div style="height: 1px; background: #222; width: 100%; margin-bottom: 30px;"></div>
                <p style="line-height: 1.6; color: #ccc; font-weight: 300; letter-spacing: 0;">${item.info || 'No additional information available for this item.'}</p>
                <button class="btn-details" style="margin-top: 40px; padding: 15px; background: #fff; color: #000; font-weight: 700;">Add to Cart</button>
            </div>
        </div>
    `;

    document.body.appendChild(modal);

    // Плавное появление
    setTimeout(() => modal.style.opacity = '1', 10);
}

// 4. Запуск при загрузке страницы
document.addEventListener('DOMContentLoaded', () => {
    renderMainCatalog();
});