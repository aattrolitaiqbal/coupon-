const menu = [
  {name: "সাদা ভাত", price: 15},
  {name: "সাদা ভাত half", price: 10},
  {name: "ডাল", price: 10 },
  {name: "সবজি", price: 10},
  {name: "কচু শাক", price: 15},
  {name: "রুই", price: 40},
  {name: "আলু গোস্ত", price: 40},
  {name: "চিকেন কালাভুনা", price: 50},
  {name: "চিকেন রোস্ট", price: 70},
  {name: "চিকেন কষা", price: 40},
  {name: "চিকেন কাচ্চি", price: 80},
  {name: "পাবদা মাছ ২ পিস", price: 40},
  {name: "লাল চা", price: 8},
  {name: "দুধ চা", price: 15},
  {name: "মাসালা চা", price: 10},
  {name: "পুরি", price: 10},
  {name: "সিঙ্গারা", price: 10},
  {name: "পিয়াজি", price: 5},
  {name: "মোগলাই", price: 50},
  {name: "ডিম চপ", price: 10}
];

let cart = {};

const menuDiv = document.getElementById("menu");
const cartDiv = document.getElementById("cartItems");
const totalDiv = document.getElementById("total");

/* LOAD MENU */
menu.forEach(item => {
  const div = document.createElement("div");
  div.className = "menu-item";

  div.innerHTML = `
    <h3>${item.name}</h3>
    <p>${item.price} BDT</p>
  `;

  div.onclick = () => addToCart(item);
  menuDiv.appendChild(div);
});

/* ADD */
function addToCart(item) {
  if (!cart[item.name]) {
    cart[item.name] = { qty: 1, price: item.price };
  } else {
    cart[item.name].qty++;
  }
  updateCart();
}

/* REMOVE */
function removeFromCart(name) {
  cart[name].qty--;
  if (cart[name].qty <= 0) delete cart[name];
  updateCart();
}

/* UPDATE CART */
function updateCart() {
  cartDiv.innerHTML = "";
  let total = 0;

  for (let name in cart) {
    let item = cart[name];
    let itemTotal = item.qty * item.price;
    total += itemTotal;

    const div = document.createElement("div");
    div.className = "cart-item";

    div.innerHTML = `
      <span>${name} x${item.qty}</span>
      <span>${itemTotal} BDT</span>
    `;

    div.onclick = () => removeFromCart(name);
    cartDiv.appendChild(div);
  }

  totalDiv.innerText = "Total: " + total + " BDT";
}

/* PRINT */
function printCoupon() {
  window.print();
}

/* RESET */
function newOrder() {
  cart = {};
  updateCart();
}