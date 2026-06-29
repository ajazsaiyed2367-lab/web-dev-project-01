const products = [
  { id: 1, name: "Notebook",     price: 4.99  },
  { id: 2, name: "Pen Set",      price: 3.49  },
  { id: 3, name: "Stapler",      price: 7.99  },
  { id: 4, name: "USB Drive",    price: 12.99 },
  { id: 5, name: "Mouse Pad",    price: 8.49  },
  { id: 6, name: "Desk Lamp",    price: 19.99 },
  { id: 7, name: "Sticky Notes", price: 2.99  },
  { id: 8, name: "Calculator",   price: 14.99 }
];

const cart = {};

function displayProducts() {
  const list = document.getElementById("product-list");

  products.forEach(p => {
    list.innerHTML += `
      <div class="product-card">
        <img src="https://placehold.co/155x110?text=${encodeURIComponent(p.name)}" alt="${p.name}" />
        <p><strong>${p.name}</strong></p>
        <p>$${p.price.toFixed(2)}</p>
        <p>Qty: <input type="number" min="0" value="0" id="qty-${p.id}"
          onchange="cart[${p.id}] = Math.max(0, +this.value); updateCart();" /></p>
      </div>`;
  });
}

function updateCart() {
  const items = products.filter(p => cart[p.id] > 0);
  const body  = document.getElementById("cart-body");
  const totals = document.getElementById("cart-totals");

  if (!items.length) {
    body.innerHTML = "<p>Your cart is empty.</p>";
    totals.innerHTML = "";
    return;
  }

  let subtotal = 0;
  body.innerHTML = items.map(p => {
    const line = cart[p.id] * p.price;
    subtotal += line;
    return `<div class="cart-item"><strong>${p.name}</strong><br>
      ${cart[p.id]} x $${p.price.toFixed(2)} = $${line.toFixed(2)}</div>`;
  }).join("");

  const tax   = subtotal * 0.13;
  const total = subtotal + tax;
  totals.innerHTML = `
    <p>Subtotal: $${subtotal.toFixed(2)}</p>
    <p>HST (13%): $${tax.toFixed(2)}</p>
    <p><strong>Total: $${total.toFixed(2)}</strong></p>`;
}

function validate() {
  const rules = [
    { id: "fullname", check: v => v !== "",                          msg: "Name is required." },
    { id: "email",    check: v => v.includes("@") && v.includes("."), msg: "Enter a valid email." },
    { id: "phone",    check: v => v.replace(/\D/g,"").length === 10, msg: "Phone must have 10 digits." },
    { id: "address",  check: v => v !== "",                          msg: "Address is required." },
    { id: "city",     check: v => v !== "",                          msg: "City is required." },
    { id: "province", check: v => v !== "",                          msg: "Select a province." },
    { id: "postal",   check: v => /^[A-Za-z]\d[A-Za-z]\s?\d[A-Za-z]\d$/.test(v), msg: "Use format A1A 1A1." }
  ];

  let ok = true;
  rules.forEach(r => {
    const val = document.getElementById(r.id).value.trim();
    const err = document.getElementById("err-" + r.id);
    err.textContent = r.check(val) ? "" : r.msg;
    if (!r.check(val)) ok = false;
  });

  const cartEmpty = !products.some(p => cart[p.id] > 0);
  document.getElementById("cart-error").textContent = cartEmpty ? "Add at least one item to your cart." : "";
  if (cartEmpty) ok = false;

  return ok;
}

function checkout() {
  if (!validate()) return;

  const get = id => document.getElementById(id).value.trim();
  const items = products.filter(p => cart[p.id] > 0);
  let subtotal = 0;

  const itemRows = items.map(p => {
    const line = cart[p.id] * p.price;
    subtotal += line;
    return `<div class="r-item">${p.name} — ${cart[p.id]} x $${p.price.toFixed(2)} = $${line.toFixed(2)}</div>`;
  }).join("");

  const tax   = subtotal * 0.13;
  const total = subtotal + tax;
  const receiptNum = "RCP-" + Math.floor(Math.random() * 90000 + 10000);

  document.getElementById("receipt-body").innerHTML = `
    <p><strong>Receipt #:</strong> ${receiptNum}</p>
    <p><strong>Date:</strong> ${new Date().toLocaleString("en-CA")}</p>
    <hr>
    <p><strong>Name:</strong> ${get("fullname")}</p>
    <p><strong>Email:</strong> ${get("email")}</p>
    <p><strong>Phone:</strong> ${get("phone")}</p>
    <p><strong>Address:</strong> ${get("address")}, ${get("city")}, ${get("province")} ${get("postal").toUpperCase()}</p>
    <hr>
    ${itemRows}
    <p class="r-total">Subtotal: $${subtotal.toFixed(2)}</p>
    <p class="r-total">HST (13%): $${tax.toFixed(2)}</p>
    <p class="r-total">Total: $${total.toFixed(2)}</p>
    <p class="r-confirm">✔ Order placed! Thank you, ${get("fullname")}.</p>`;

  const receipt = document.getElementById("receipt");
  receipt.style.display = "block";
  receipt.scrollIntoView({ behavior: "smooth" });
}

displayProducts();
