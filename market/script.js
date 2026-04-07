// DARK MODE
// const darkModeToggle = document.getElementById("darkModeToggle");
// if(darkModeToggle){
//   if(localStorage.getItem("darkMode") === "true"){
//     document.documentElement.classList.add("dark");
//   }
//   darkModeToggle.onclick = () => {
//     document.documentElement.classList.toggle("dark");
//     localStorage.setItem("darkMode", document.documentElement.classList.contains("dark"));
//   };
// }

// KERANJANG
let cart = JSON.parse(localStorage.getItem("cart") || "[]");
const cartItemsUl = document.getElementById("cartItems");
const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");
const cartSidebar = document.getElementById("cartSidebar");
const openCartBtn = document.getElementById("openCart");
const closeCartBtn = document.getElementById("closeCart");

function saveCart(){ localStorage.setItem("cart", JSON.stringify(cart)); renderCart(); }

function addToCart(id){
  const item = cart.find(i=>i.id===id);
  if(item){ item.qty++; } else { cart.push({id:id, qty:1}); }
  saveCart();
}

function removeFromCart(id){ cart = cart.filter(i=>i.id!==id); saveCart(); }
function updateQty(id, qty){ const item=cart.find(i=>i.id===id); if(item){ item.qty=qty; if(qty<1) removeFromCart(id); } saveCart(); }

function renderCart(){
  if(!cartItemsUl) return;
  cartItemsUl.innerHTML = "";
  let total = 0;
  fetch("products.json").then(res=>res.json()).then(products=>{
    cart.forEach(ci=>{
      const p = products.find(x=>x.id===ci.id);
      total += p.price*ci.qty;
      const li = document.createElement("li");
      li.className="flex justify-between items-center";
      li.innerHTML=`${p.name} x 
        <input type="number" min="1" value="${ci.qty}" 
  class="w-12 text-center border rounded 
         bg-white text-black 
         dark:bg-gray-700 dark:text-white" 
  onchange="updateQty(${ci.id},this.value)">

        <span>Rp ${(p.price*ci.qty).toLocaleString()}</span>
        <button onclick="removeFromCart(${ci.id})" class="text-red-500">✕</button>`;
      cartItemsUl.appendChild(li);
    });
    cartTotal.innerText = total.toLocaleString();
    cartCount.innerText = cart.reduce((a,b)=>a+b.qty,0);
  });
}

function checkout(){
  fetch("products.json").then(res=>res.json()).then(products=>{
    let msg="Halo, saya ingin memesan:\n";
    cart.forEach(ci=>{
      const p = products.find(x=>x.id===ci.id);
      msg+=`- ${p.name} x ${ci.qty}\n`;
    });
    const waLink = `https://wa.me/6281234567890?text=${encodeURIComponent(msg)}`;
    window.open(waLink,"_blank");
  });
}

// OPEN/CLOSE SIDEBAR
if(openCartBtn) openCartBtn.onclick = ()=>cartSidebar.classList.remove("translate-x-full");
if(closeCartBtn) closeCartBtn.onclick = ()=>cartSidebar.classList.add("translate-x-full");

renderCart();

// RENDER PRODUK DI INDEX.HTML
const productListDiv = document.getElementById("productList");


if (productListDiv) {
  fetch("products.json")
    .then(res => res.json())
    .then(products => {
      products.forEach(p => {
        const card = document.createElement("div");
        card.className = "bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden";

        card.innerHTML = `
          <!-- Produk Image 
          <!--<img src="${p.img}" class="w-full cursor-pointer" onclick="window.location='product.html?id=${p.id}'"/>
-->

          <!-- Video (optional) -->
          ${p.youtubeId ? `
          <iframe class="w-full aspect-video rounded mt-2"
            src="https://www.youtube.com/embed/${p.youtubeId}"
            loading="lazy"
            allowfullscreen>
          </iframe>` : ''}

          <!-- Info Produk -->
          <div class="p-4">
            <h3 class="font-semibold text-lg dark:text-white">${p.name}</h3>
            <p class="font-bold text-blue-600 dark:text-blue-400">
              Rp ${Number(p.price).toLocaleString()}
            </p>
            <button onclick="addToCart(${p.id})" class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded mt-3">
              Tambah ke Keranjang
            </button>
          </div>
        `;

        productListDiv.appendChild(card);
      });
    })
    .catch(err => console.error("Error load products.json:", err));
}

const productListDiv2 = document.getElementById("productList2");


if (productListDiv2) {
  fetch("products copy.json")
    .then(res => res.json())
    .then(products => {
      products.forEach(p => {
        const card = document.createElement("div");
        card.className = "bg-white dark:bg-gray-800 shadow-md rounded-lg overflow-hidden";

        card.innerHTML = `
          <!-- Produk Image 
          <!--<img src="${p.img}" class="w-full cursor-pointer" onclick="window.location='product.html?id=${p.id}'"/>
-->

          <!-- Video (optional) -->
          ${p.youtubeId ? `
          <iframe class="w-full aspect-video rounded mt-2"
            src="https://www.youtube.com/embed/${p.youtubeId}"
            loading="lazy"
            allowfullscreen>
          </iframe>` : ''}

          <!-- Info Produk -->
          <div class="p-4">
            <h3 class="font-semibold text-lg dark:text-white">${p.name}</h3>
            <p class="font-bold text-blue-600 dark:text-blue-400">
              Rp ${Number(p.price).toLocaleString()}
            </p>
            <button onclick="addToCart(${p.id})" class="bg-blue-600 hover:bg-blue-700 text-white px-3 py-1 rounded mt-3">
              Tambah ke Keranjang
            </button>
          </div>
        `;

        productListDiv.appendChild(card);
      });
    })
    .catch(err => console.error("Error load products.json:", err));
}


