const toCurrency = (price) => {
	return new Intl.NumberFormat('ru-RU', {
		currency: 'rub', style: 'currency', minimumFractionDigits: 0
	}).format(price)
}

document.querySelectorAll('.js-price, .js-price-item').forEach(node => {
	node.textContent = toCurrency(node.textContent);
})

const toDate = (date) => {
	return new Intl.DateTimeFormat('ru-RU', {
		day: '2-digit',
		month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
	}).format(new Date(date))
}

document.querySelectorAll('.js-date').forEach(node => {
	node.textContent = toDate(node.textContent);
})

const $cart = document.querySelector('#cart');

if ($cart) {
	$cart.addEventListener('click', (e) => {
    if (e.target.classList.contains('js-remove-item')) {
			const id = e.target.dataset.id;

			fetch(`/cart/remove/${id}`, {
				method: 'delete',
			}).then(res => res.json())
				.then(cart => {
					if (cart.courses.length) {
						const html = cart.courses.map(course => (
							`<li class="collection-item avatar">
                    <img src=${course.img} alt=${course.title} class="circle">
                    <span class="title">${course.title}</span>
                    <p>Количество: ${course.count} шт</p>
                    <p>Цена: <span class="js-price-item">${toCurrency(course.price)}</span></p>
                    <button class="secondary-content btn btn-small red js-remove-item" data-id=${course.id}>Удалить</button>
                </li>
              `
						)).join('');
						$cart.querySelector('.collection').innerHTML = html;
						$cart.querySelector('.js-price').textContent = toCurrency(cart.price);
					} else {
						$cart.innerHTML = '<p>Корзина пустая</p>';
					}
				})
		}
  });
}

// init tabs
M.Tabs.init(document.querySelectorAll('.tabs'))