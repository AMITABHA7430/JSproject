const services = [
  { id: 1, name: 'Dry Cleaning', price: 200 },
  { id: 2, name: 'Wash & Fold', price: 100 },
  { id: 3, name: 'Ironing', price: 30 },
  { id: 4, name: 'Stain Removal', price: 500 },
  { id: 5, name: 'Leather & Suede Cleaning', price: 999 },
  { id: 6, name: 'Wedding Dress Cleaning', price: 2800 }
];

let cart = [];

function updateServiceList() {
  const serviceList = document.getElementById('serviceList');
  serviceList.innerHTML = '';
  services.forEach(s => {
    const li = document.createElement('li');
    li.innerHTML = `
      <span>
        <!-- Optionally add service icon here -->
        ${s.name} - ₹${s.price}
      </span>
      <span>
        <button onclick="addToCart(${s.id})">Add Item</button>
        <button onclick="removeFromCart(${s.id})">Remove Item</button>
      </span>
    `;
    serviceList.appendChild(li);
  });
}

function addToCart(id) {
  const service = services.find(s => s.id === id);
  cart.push(service);
  updateCartDisplay();
}
function removeFromCart(id) {
  cart = cart.filter(item => item.id !== id);
  updateCartDisplay();
}
function updateCartDisplay() {
  const cartItems = document.getElementById('cartItems');
  cartItems.innerHTML = '';
  if(cart.length === 0){
    cartItems.innerHTML = '<li>No added items</li>';
  }
  else{
    cart.forEach(item => {
      const li = document.createElement('li');
      li.textContent = `${item.name} - ₹${item.price}`;
      cartItems.appendChild(li);
    });
  }
  const totalAmount = document.getElementById('totalAmount');
  totalAmount.textContent = cart.reduce((acc, cur) => acc + cur.price, 0);
}

document.getElementById('bookServiceBtn').onclick = () => {
  document.getElementById('bookingSection').scrollIntoView({behavior: 'smooth'});
};

document.getElementById('bookingForm').onsubmit = function(e) {
  e.preventDefault();
  const formData = new FormData(e.target);
  const fullName = formData.get('fullName');
  const email = formData.get('email');
  const phone = formData.get('phone');
  const serviceNames = cart.length ? cart.map(x => x.name).join(', ') : 'None';
  const total = cart.reduce((acc, cur) => acc + cur.price, 0);

  emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', {
    fullName,
    email,
    phone,
    services: serviceNames,
    total
  }).then(() => {
    document.getElementById('confirmationMessage').textContent = 'Thank you For Booking the Service We will get back to you soon!';
    cart = [];
    updateCartDisplay();
    e.target.reset();
  }, () => {
    document.getElementById('confirmationMessage').textContent = 'Failed to send confirmation email. Please try again.';
  });
};

document.getElementById('newsletterForm').onsubmit = function(e) {
  e.preventDefault();
  e.target.reset();
};

updateServiceList();
updateCartDisplay();
