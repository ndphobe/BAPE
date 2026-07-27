/* ================================================================
   HƯỚNG DẪN THAY ẢNH SẢN PHẨM
   ----------------------------------------------------------------
   1) Tạo thư mục: assets/products/
   2) Chép ảnh của bạn vào đó, ví dụ: tee-01-front.jpg, tee-01-back.jpg
   3) Trong mỗi sản phẩm bên dưới, thay 2 đường dẫn trong "images":
      images: ["assets/products/tee-01-front.jpg", "assets/products/tee-01-back.jpg"]
   - Ảnh thứ nhất = ảnh chính.
   - Ảnh thứ hai = ảnh xuất hiện khi rê chuột.
   - Nên dùng ảnh cùng tỷ lệ, khuyến nghị 1200 x 1440 px.
   ================================================================ */

const products = [
  {
    id: 1,
    name: "ABC Camo Bape STA Tee",
    style: "graphic",
    price: 129,
    tag: "NEW",
    description: "ABC camo mix with bape sta logo",
    // THAY ẢNH SẢN PHẨM 1 Ở ĐÂY:
    images: [
      "./image/1.webp",
      "./image/1.1.webp"
    ],
    sizes: ["S", "M", "L", "XL"], colors: ["#111111", "#efefef"]
  },
  {
    id: 2, name: "College Logo Bape Tee", style: "logo", price: 115, tag: "POPULAR",
    description: "Bape logo in college style, suitable for casual daily wear. ",
    // THAY ẢNH SẢN PHẨM 2 Ở ĐÂY:
    images: [
      "./image/2.webp",
      "./image/2.2.webp"
    ], sizes: ["S", "M", "L", "XL"], colors: ["#111111", "#b41f31", "#ffffff"]
  },
  {
    id: 3, name: "Color Camo Shark Tee", style: "camo", price: 149, tag: "LIMITED",
    description: "Graphic shark design with color camo pattern, perfect for streetwear style.",
    // THAY ẢNH SẢN PHẨM 3 Ở ĐÂY:
    images: [
      "./image/3.webp",
      "./image/3.3.webp"
    ], sizes: ["M", "L", "XL"], colors: ["#64705b", "#222222"]
  },
  {
    id: 4, name: "bape black graphic tee", style: "graphic", price: 119, tag: "NEW",
    description: "Graphic design on black tee, suitable for casual daily wear.",
    // THAY ẢNH SẢN PHẨM 4 Ở ĐÂY:
    images: [
      "./image/4.webp",
      "./image/4.4.webp"
    ], sizes: ["S", "M", "L"], colors: ["#f1f1f1", "#8a6b4d"]
  },
  {
    id: 5, name: "Neon City Logo Hoodie", style: "logo", price: 99, tag: "ESSENTIAL",
    description: "logo neon inspired by the city at night on a light cotton hoodie.",
    // THAY ẢNH SẢN PHẨM 5 Ở ĐÂY:
    images: [
      "./image/5.webp",
      "./image/5.5.webp"
    ], sizes: ["S", "M", "L", "XL"], colors: ["#eeeeee", "#d9ff00"]
  },
  {
    id: 6, name: "Tiger Graphic Oversized Tee", style: "graphic", price: 139, tag: "HOT",
    description: "Oversized tee with tiger graphic, perfect for streetwear style.",
    // THAY ẢNH SẢN PHẨM 6 Ở ĐÂY:
    images: [
      "./image/6.webp",
      "./image/6.6.webp"
    ], sizes: ["M", "L", "XL"], colors: ["#111111", "#d7c39a"]
  },
  {
    id: 7, name: "Woodland Camo Pocket Tee", style: "camo", price: 125, tag: "DROP 02",
    description: "woodland camo pocket tee, easy to pair with cargo pants.",
    // THAY ẢNH SẢN PHẨM 7 Ở ĐÂY:
    images: [
      "./image/7.webp",
      "./image/7.7.webp"
    ], sizes: ["S", "M", "L", "XL"], colors: ["#66735d", "#111111"]
  },
  {
    id: 8, name: "Classic Ape Logo sweater", style: "logo", price: 109, tag: "CLASSIC",
    description: "classic logo sweater with regular fit, suitable as a base item in your wardrobe.",
    // THAY ẢNH SẢN PHẨM 8 Ở ĐÂY:
    images: [
      "./image/8.webp",
      "./image/8-8.webp"
    ], sizes: ["S", "M", "L", "XL"], colors: ["#ffffff", "#111111", "#bf2633"]
  }
];

const $ = (s) => document.querySelector(s);
const state = { style: "all", size: "", maxPrice: 300, search: "", sort: "featured", wishlist: JSON.parse(localStorage.getItem("ape-wishlist") || "[]"), cart: JSON.parse(localStorage.getItem("ape-cart") || "[]"), modalProduct: null, modalSize: "" };
const money = n => new Intl.NumberFormat("en-US",{style:"currency",currency:"USD"}).format(n);
const productById = id => products.find(p => p.id === Number(id));

function save(){ localStorage.setItem("ape-wishlist",JSON.stringify(state.wishlist)); localStorage.setItem("ape-cart",JSON.stringify(state.cart)); }
function toast(text){ const el=$("#toast"); el.textContent=text; el.classList.add("show"); clearTimeout(toast.timer); toast.timer=setTimeout(()=>el.classList.remove("show"),1800); }

function filteredProducts(){
  let list=products.filter(p => (state.style==="all"||p.style===state.style) && (!state.size||p.sizes.includes(state.size)) && p.price<=state.maxPrice && p.name.toLowerCase().includes(state.search.toLowerCase()));
  if(state.sort==="low") list.sort((a,b)=>a.price-b.price);
  if(state.sort==="high") list.sort((a,b)=>b.price-a.price);
  if(state.sort==="name") list.sort((a,b)=>a.name.localeCompare(b.name));
  return list;
}

function renderProducts(){
  const list=filteredProducts();
  $("#resultCount").textContent=list.length;
  $("#emptyState").hidden=list.length>0;
  $("#productGrid").innerHTML=list.map(p=>`
    <article class="product-card">
      <div class="product-media">
        <span class="tag">${p.tag}</span>
        <button class="wish ${state.wishlist.includes(p.id)?"active":""}" data-wish="${p.id}" aria-label="Yêu thích">♡</button>
        <img class="primary" src="${p.images[0]}" alt="${p.name}" loading="lazy">
        <img class="hover" src="${p.images[1]}" alt="${p.name} ảnh thứ hai" loading="lazy">
        <button class="quick" data-quick="${p.id}">QUICK VIEW</button>
      </div>
      <div class="product-info">
        <h3>${p.name}</h3>
        <div class="product-meta"><strong>${money(p.price)}</strong><div class="swatches">${p.colors.map(c=>`<span style="background:${c}"></span>`).join("")}</div></div>
        <div class="card-sizes">${p.sizes.map(s=>`<button data-card-size="${p.id}" data-size="${s}">${s}</button>`).join("")}</div>
        <button class="card-add" data-add="${p.id}">ADD TO BAG</button>
      </div>
    </article>`).join("");
}

function toggleWish(id){ id=Number(id); state.wishlist=state.wishlist.includes(id)?state.wishlist.filter(x=>x!==id):[...state.wishlist,id]; save(); updateCounts(); renderProducts(); toast(state.wishlist.includes(id)?"Đã thêm vào yêu thích":"Đã bỏ khỏi yêu thích"); }
function selectedCardSize(id){ return document.querySelector(`[data-card-size="${id}"].selected`)?.dataset.size || ""; }
function addCart(id,size){ const p=productById(id); if(!size){toast("Hãy chọn size trước");return;} const found=state.cart.find(i=>i.id===p.id&&i.size===size); found?found.qty++:state.cart.push({id:p.id,size,qty:1}); save(); updateCart(); toast(`${p.name} đã vào giỏ`); }
function updateCounts(){ $("#wishlistCount").textContent=state.wishlist.length; const qty=state.cart.reduce((s,i)=>s+i.qty,0); $("#cartCount").textContent=qty; $("#cartTitleCount").textContent=qty; }
function updateCart(){
  updateCounts(); const wrap=$("#cartItems"); $("#cartEmpty").style.display=state.cart.length?"none":"block";
  wrap.innerHTML=state.cart.map((i,index)=>{const p=productById(i.id);return `<div class="cart-item"><img src="${p.images[0]}" alt="${p.name}"><div><h4>${p.name}</h4><small>SIZE: ${i.size}</small><div class="qty"><button data-qty="${index}" data-delta="-1">−</button><span>${i.qty}</span><button data-qty="${index}" data-delta="1">+</button></div></div><button class="remove" data-remove="${index}">×</button></div>`}).join("");
  const total=state.cart.reduce((s,i)=>s+productById(i.id).price*i.qty,0); $("#subtotal").textContent=money(total);
}
function openLayer(type){ $("#overlay").classList.add("show"); document.body.classList.add("lock"); if(type==="cart"){$("#cart").classList.add("open");$("#cart").setAttribute("aria-hidden","false");} }
function closeLayers(){ $("#overlay").classList.remove("show"); $("#cart").classList.remove("open"); $("#filters").classList.remove("open"); document.body.classList.remove("lock"); }
function openModal(id){ const p=productById(id); state.modalProduct=p; state.modalSize=""; $("#modalImage").src=p.images[0]; $("#modalName").textContent=p.name; $("#modalTag").textContent=p.tag; $("#modalPrice").textContent=money(p.price); $("#modalDescription").textContent=p.description; $("#modalSizes").innerHTML=p.sizes.map(s=>`<button data-modal-size="${s}">${s}</button>`).join(""); $("#quickView").classList.add("open"); document.body.classList.add("lock"); }
function closeModal(){ $("#quickView").classList.remove("open"); document.body.classList.remove("lock"); }
function resetFilters(){ state.style="all";state.size="";state.maxPrice=300;state.search=""; document.querySelector('input[name="style"][value="all"]').checked=true; $("#priceRange").value=300;$("#priceValue").textContent="$300";$("#searchInput").value="";document.querySelectorAll("#sizeFilter button").forEach(b=>b.classList.remove("active")); renderProducts(); }

document.addEventListener("click",e=>{
  const wish=e.target.closest("[data-wish]"); if(wish) toggleWish(wish.dataset.wish);
  const quick=e.target.closest("[data-quick]"); if(quick) openModal(quick.dataset.quick);
  const size=e.target.closest("[data-card-size]"); if(size){document.querySelectorAll(`[data-card-size="${size.dataset.cardSize}"]`).forEach(b=>b.classList.remove("selected"));size.classList.add("selected");}
  const add=e.target.closest("[data-add]"); if(add) addCart(add.dataset.add,selectedCardSize(add.dataset.add));
  const ms=e.target.closest("[data-modal-size]"); if(ms){state.modalSize=ms.dataset.modalSize;document.querySelectorAll("[data-modal-size]").forEach(b=>b.classList.remove("selected"));ms.classList.add("selected");}
  const q=e.target.closest("[data-qty]"); if(q){const i=state.cart[Number(q.dataset.qty)];i.qty+=Number(q.dataset.delta);if(i.qty<=0)state.cart.splice(Number(q.dataset.qty),1);save();updateCart();}
  const r=e.target.closest("[data-remove]"); if(r){state.cart.splice(Number(r.dataset.remove),1);save();updateCart();}
});

document.querySelectorAll('input[name="style"]').forEach(r=>r.addEventListener("change",()=>{state.style=r.value;$("#activeFilterText").textContent=r.nextSibling.textContent.trim().toUpperCase();renderProducts();}));
$("#sizeFilter").addEventListener("click",e=>{if(!e.target.matches("button"))return;const same=state.size===e.target.dataset.size;document.querySelectorAll("#sizeFilter button").forEach(b=>b.classList.remove("active"));state.size=same?"":e.target.dataset.size;if(!same)e.target.classList.add("active");renderProducts();});
$("#priceRange").addEventListener("input",e=>{state.maxPrice=Number(e.target.value);$("#priceValue").textContent=money(state.maxPrice).replace(".00","");renderProducts();});
$("#sortSelect").addEventListener("change",e=>{state.sort=e.target.value;renderProducts();});
$("#searchInput").addEventListener("input",e=>{state.search=e.target.value;renderProducts();});
$("#searchToggle").onclick=()=>$("#searchPanel").classList.add("open"); $("#searchClose").onclick=()=>$("#searchPanel").classList.remove("open");
$("#cartOpen").onclick=()=>openLayer("cart"); $("#cartClose").onclick=closeLayers; $("#overlay").onclick=closeLayers;
$("#mobileFilter").onclick=()=>{$("#filters").classList.add("open");$("#overlay").classList.add("show");document.body.classList.add("lock")}; $("#closeFilters").onclick=closeLayers;
$("#resetFilters").onclick=resetFilters; $("#emptyReset").onclick=resetFilters;
$("#modalClose").onclick=closeModal; $("#quickView").addEventListener("click",e=>{if(e.target===$("#quickView"))closeModal()});
$("#modalAdd").onclick=()=>{if(!state.modalProduct)return;addCart(state.modalProduct.id,state.modalSize);if(state.modalSize)closeModal();};
$("#menuBtn").onclick=()=>$("#nav").classList.toggle("open");
$("#checkout").onclick=()=>toast("Đây là website demo — chưa kết nối thanh toán");
$("#newsletter").addEventListener("submit",e=>{e.preventDefault();e.target.reset();toast("Đăng ký thành công!")});

renderProducts(); updateCart(); updateCounts();
