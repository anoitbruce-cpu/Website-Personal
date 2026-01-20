/* ================================
   PAGE TRANSITION
================================ */
document.addEventListener("DOMContentLoaded", () => {
  const page = document.querySelector(".page");

  // animasi masuk
  if (page) {
    setTimeout(() => {
      page.classList.add("show");
    }, 50);
  }

  // animasi keluar
  document.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", e => {
      const href = link.getAttribute("href");

      if (!href || href.startsWith("#")) return;

      e.preventDefault();

      if (page) page.classList.remove("show");

      setTimeout(() => {
        window.location.href = href;
      }, 500);
    });
  });

  renderCart();
});

/* ================================
   CART SYSTEM
================================ */

// ambil cart dari localStorage
function getCart(){
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// simpan cart
function saveCart(cart){
  localStorage.setItem("cart", JSON.stringify(cart));
}

// tambah ke cart
function addToCart(name, price){
  let cart = getCart();
  let item = cart.find(i => i.name === name);

  if(item){
    item.qty++;
  }else{
    cart.push({name, price, qty:1});
  }

  saveCart(cart);
  alert(name + " berhasil ditambahkan ke keranjang!");
}

// render cart di halaman checkout
function renderCart(){
  const box = document.getElementById("cart-items");
  const totalBox = document.getElementById("total-price");

  if(!box || !totalBox) return;

  let cart = getCart();
  box.innerHTML = "";

  let total = 0;

  cart.forEach((item, index) => {
    total += item.price * item.qty;

    const div = document.createElement("div");
    div.className = "cart-item";
    div.innerHTML = `
      <span>${item.name}</span>
      <div>
        <button class="qty-btn" onclick="changeQty(${index},-1)">-</button>
        <span style="margin:0 8px">${item.qty}</span>
        <button class="qty-btn" onclick="changeQty(${index},1)">+</button>
      </div>
      <span>Rp ${format(item.price * item.qty)}</span>
      <button class="remove-btn" onclick="removeItem(${index})">x</button>
    `;
    box.appendChild(div);
  });

  totalBox.innerText = "Rp " + format(total);
}

// ubah jumlah
function changeQty(index, diff){
  let cart = getCart();

  cart[index].qty += diff;

  if(cart[index].qty <= 0){
    cart.splice(index,1);
  }

  saveCart(cart);
  renderCart();
}

// hapus item
function removeItem(index){
  let cart = getCart();
  cart.splice(index,1);
  saveCart(cart);
  renderCart();
}

// format rupiah
function format(num){
  return num.toString().replace(/\B(?=(\d{3})+(?!\d))/g,".");
}

/* ================================
   CHECKOUT
================================ */
function processPayment(){
  let cart = getCart();

  if(cart.length === 0){
    alert("Keranjang masih kosong!");
    return;
  }

  alert("Terima kasih! Pesanan kamu sedang diproses ☕");

  localStorage.removeItem("cart");
  window.location.href = "index.html";
}
