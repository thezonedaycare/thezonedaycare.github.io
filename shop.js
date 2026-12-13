(() => {
  const cart = new Map();
  const panel = document.getElementById('shop-cart');
  const count = document.getElementById('cart-count');
  const status = document.getElementById('cart-status');
  const items = document.getElementById('cart-items');
  const clear = document.getElementById('cart-clear');
  const buy = document.createElement('button');
  buy.className = 'shop-clear';
  buy.id = 'cart-buy';
  buy.type = 'button';
  buy.textContent = 'Buy';
  buy.disabled = true;
  panel.append(buy);

  function render(message) {
    const total = [...cart.values()].reduce((sum, qty) => sum + qty, 0);
    count.textContent = total;
    status.textContent = total ? `${message} Total: $${total * 10}.` : message;
    items.replaceChildren(...[...cart].map(([name, qty]) => {
      const item = document.createElement('li');
      item.textContent = `${name} × ${qty}`;
      return item;
    }));
    clear.hidden = total === 0;
    buy.disabled = total === 0;
  }

  document.querySelectorAll('[data-shirt]').forEach((button) => {
    button.addEventListener('click', () => {
      const name = button.dataset.shirt;
      cart.set(name, (cart.get(name) || 0) + 1);
      panel.open = true;
      render(`${name} added.`);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      panel.scrollIntoView({ block: 'nearest', behavior: reduce ? 'auto' : 'smooth' });
    });
  });
  clear.addEventListener('click', () => {
    cart.clear();
    panel.querySelector('summary').focus();
    render('Your cart is empty.');
  });
  buy.addEventListener('click', () => {
    if (!cart.size) return;
    if (window.ZoneInbox && typeof window.ZoneInbox.add === 'function') {
      const itemsBought = [...cart].map(([name, qty]) => `${name} × ${qty}`);
      window.ZoneInbox.add('Shop order selections', { items: itemsBought });
    }
    cart.clear();
    panel.open = true;
    render('Thank you for shopping with us!');
  });
})();
