// NAV SCROLL
  const nav = document.getElementById('navbar');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 60);
  });

  // MOBILE MENU
  document.getElementById('hamburger').addEventListener('click', () => {
    document.getElementById('mobileMenu').classList.add('open');
  });
  document.getElementById('mobileClose').addEventListener('click', closeMobile);
  function closeMobile() {
    document.getElementById('mobileMenu').classList.remove('open');
  }

  // SCROLL REVEAL
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add('visible'); } });
  }, { threshold: 0.12 });
  document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

  // MENU DATA
  const menuData = {
    starters: [
      { name: 'Seared Orkney Scallops', price: '£18', desc: 'Cauliflower purée, crispy capers, brown butter, micro herbs', tag: 'Chef\'s Favourite' },
      { name: 'Heritage Beetroot Salad', price: '£14', desc: 'Whipped goat\'s cheese, candied walnuts, aged balsamic', tag: 'Vegetarian' },
      { name: 'Duck Liver Parfait', price: '£16', desc: 'Brioche toast, Sauternes jelly, pickled cornichons', tag: 'Signature' },
      { name: 'Burrata & Heirloom Tomato', price: '£15', desc: 'Basil oil, flaked sea salt, sourdough crisp', tag: 'Seasonal' },
    ],
    mains: [
      { name: 'Aged Côte de Bœuf', price: '£48', desc: '28-day dry aged, truffle pomme purée, roasted bone marrow jus', tag: 'For Two' },
      { name: 'Pan-Roasted Halibut', price: '£36', desc: 'Saffron velouté, samphire, heritage potatoes, sea herbs', tag: 'Sustainable' },
      { name: 'Wild Mushroom Risotto', price: '£28', desc: 'Porcini, truffle oil, aged Parmesan, crispy sage', tag: 'Vegetarian' },
      { name: 'Lamb Rack Provençal', price: '£42', desc: 'Herb crust, ratatouille, lavender jus, roasted garlic', tag: 'Signature' },
    ],
    desserts: [
      { name: 'Valrhona Chocolate Fondant', price: '£12', desc: 'Salted caramel ice cream, hazelnut praline', tag: 'Best Seller' },
      { name: 'Seasonal Fruit Pavlova', price: '£11', desc: 'Chantilly cream, passion fruit curd, fresh berries', tag: 'Gluten Free' },
      { name: 'Crème Brûlée', price: '£10', desc: 'Classic Madagascan vanilla, tuile biscuit', tag: 'Classic' },
      { name: 'Cheese Board Selection', price: '£16', desc: 'Five British & French cheeses, house chutney, artisan crackers', tag: 'For Sharing' },
    ],
    drinks: [
      { name: 'Sommelier Wine Flight', price: '£45', desc: 'Four curated wines paired to your menu — selected daily', tag: 'Recommended' },
      { name: 'Signature Cocktails', price: '£14', desc: 'Ask your server for our seasonal cocktail menu', tag: 'Seasonal' },
      { name: 'Craft Mocktails', price: '£9', desc: 'Botanically inspired, zero-alcohol creations', tag: 'Alcohol Free' },
      { name: 'Artisan Coffee & Tea', price: '£5', desc: 'Single-origin espresso, loose leaf teas, oat milk available', tag: '' },
    ],
  };

  function filterMenu(category, btn) {
    document.querySelectorAll('.menu-tab').forEach(t => t.classList.remove('active'));
    btn.classList.add('active');
    const grid = document.getElementById('menuGrid');
    grid.style.opacity = '0';
    setTimeout(() => {
      grid.innerHTML = menuData[category].map(item => `
        <div class="menu-item">
          <div class="menu-item-top">
            <div class="menu-item-name">${item.name}</div>
            <div class="menu-item-price">${item.price}</div>
          </div>
          <div class="menu-item-desc">${item.desc}</div>
          ${item.tag ? `<div class="menu-item-tag">${item.tag}</div>` : ''}
        </div>
      `).join('');
      grid.style.opacity = '1';
    }, 200);
  }
  filterMenu('starters', document.querySelector('.menu-tab'));

  // RESERVATION
  function submitReservation() {
    const fname  = document.getElementById('fname').value.trim();
    const lname  = document.getElementById('lname').value.trim();
    const email  = document.getElementById('email').value.trim();
    const phone  = document.getElementById('phone').value.trim();
    const date   = document.getElementById('date').value;
    const time   = document.getElementById('time').value;
    const guests = document.getElementById('guests').value;
    const notes  = document.getElementById('notes').value;

    if (!fname || !email || !phone || !date || !time) {
      showToast('Please fill in all required fields.');
      return;
    }

    const btn = document.querySelector('.form-submit');
    btn.textContent = 'Sending...';
    btn.disabled = true;

    fetch('https://formspree.io/f/mlgznjvq', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        name:   fname + ' ' + lname,
        email:  email,
        phone:  phone,
        date:   date,
        time:   time,
        guests: guests,
        notes:  notes
      })
    })
    .then(r => r.json())
    .then(data => {
      if (data.ok) {
        showToast('✅ Reservation sent! We will confirm within 2 hours.');
        document.getElementById('fname').value = '';
        document.getElementById('lname').value = '';
        document.getElementById('email').value = '';
        document.getElementById('phone').value = '';
        document.getElementById('date').value  = '';
        document.getElementById('time').value  = '';
        document.getElementById('notes').value = '';
      } else {
        showToast('Something went wrong. Please call us directly.');
      }
    })
    .catch(() => showToast('Something went wrong. Please call us directly.'))
    .finally(() => {
      btn.textContent = 'Confirm Reservation';
      btn.disabled = false;
    });
  }

  function showToast(msg) {
    const t = document.getElementById('toast');
    t.textContent = msg;
    t.classList.add('show');
    setTimeout(() => t.classList.remove('show'), 4000);
  }

  // SET MIN DATE
  document.getElementById('date').min = new Date().toISOString().split('T')[0];