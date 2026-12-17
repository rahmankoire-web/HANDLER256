const products=[
{id:1,name:"Premium Arabica Coffee Beans",category:"Agriculture",price:8.50,unit:"per kg",seller:"Highland Coffee Co.",country:"Uganda",emoji:"☕",tag:"Popular",desc:"Carefully selected green coffee beans."},
{id:2,name:"Golden Sesame Seeds",category:"Agriculture",price:3.20,unit:"per kg",seller:"Harvest Link",country:"Tanzania",emoji:"🌾",tag:"Wholesale",desc:"Cleaned sesame seeds for food and oil."},
{id:3,name:"Dried Mango Slices",category:"Food",price:6.75,unit:"per pack",seller:"TropiFresh Exports",country:"Kenya",emoji:"🥭",tag:"New",desc:"Naturally dried fruit, packed for export."},
{id:4,name:"Raw Cashew Nuts",category:"Food",price:5.40,unit:"per kg",seller:"Coastal Growers",country:"Mozambique",emoji:"🥜",tag:"Bulk offer",desc:"Unprocessed cashew nuts from growers."},
{id:5,name:"Wireless Headphones",category:"Electronics",price:24.90,unit:"per item",seller:"Nova Devices",country:"United Arab Emirates",emoji:"🎧",tag:"Trending",desc:"Everyday wireless audio accessory."},
{id:6,name:"Cotton T-Shirts",category:"Fashion",price:7.00,unit:"per item",seller:"ThreadWorks",country:"India",emoji:"👕",tag:"Wholesale",desc:"Comfortable cotton basics in assorted sizes."},
{id:7,name:"Handwoven Basket",category:"Home",price:18.00,unit:"per item",seller:"Craft Roots",country:"Ghana",emoji:"🧺",tag:"Handmade",desc:"Handcrafted home and storage accessory."},
{id:8,name:"Recycled Steel Sheets",category:"Materials",price:42.00,unit:"per sheet",seller:"MetalSource",country:"Turkey",emoji:"🔩",tag:"Trade supply",desc:"Industrial material listing for enquiry."}
];
let cart=JSON.parse(localStorage.getItem("mb_cart")||"[]"),extra=JSON.parse(localStorage.getItem("mb_products")||"[]"),active="All",query="";
const $=id=>document.getElementById(id);
function allProducts(){return [...extra,...products]}
function money(n){return "$"+Number(n).toFixed(2)}
function render(){
 let list=allProducts().filter(p=>(active==="All"||p.category===active)&&(`${p.name} ${p.category} ${p.seller} ${p.country}`).toLowerCase().includes(query));
 const sort=$("sortSelect").value;if(sort==="low")list.sort((a,b)=>a.price-b.price);if(sort==="high")list.sort((a,b)=>b.price-a.price);
 $("productGrid").innerHTML=list.map(p=>`<article class="product-card"><div class="product-visual"><span class="tag">${esc(p.tag||"Seller listing")}</span>${p.emoji||"📦"}</div><div class="product-info"><h3>${esc(p.name)}</h3><p class="desc">${esc(p.desc||"Contact seller for product details and availability.")}</p><div class="price">${money(p.price)} <small style="font-size:10px;color:#738078;font-weight:500">${esc(p.unit||"per item")}</small></div><div class="seller"><span>${esc(p.seller)}</span><span>📍 ${esc(p.country)}</span></div><div class="product-bottom"><small style="color:#087e5b;font-weight:700">Seller listed</small><button class="add-btn" data-add="${p.id}">＋ Add to cart</button></div></div></article>`).join("");
 $("emptyState").classList.toggle("hidden",list.length>0);
 document.querySelectorAll("[data-add]").forEach(b=>b.onclick=()=>addCart(Number(b.dataset.add)));
}
function esc(s){return String(s??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]))}
function toast(t){$("toast").textContent=t;$("toast").classList.add("show");setTimeout(()=>$("toast").classList.remove("show"),2300)}
function saveCart(){localStorage.setItem("mb_cart",JSON.stringify(cart));$("cartCount").textContent=cart.reduce((n,x)=>n+x.qty,0)}
function addCart(id){let p=allProducts().find(x=>x.id===id);if(!p)return;let line=cart.find(x=>x.id===id);line?line.qty++:cart.push({id,qty:1});saveCart();toast("Added to your cart")}
function openModal(id){$("overlay").classList.remove("hidden");$(id).classList.remove("hidden")}
function closeAll(){document.querySelectorAll(".modal,.drawer").forEach(x=>x.classList.add("hidden"));$("overlay").classList.add("hidden")}
function cartRender(){let items=cart.map(x=>({...allProducts().find(p=>p.id===x.id),qty:x.qty})).filter(x=>x.name);$("cartItems").innerHTML=items.length?items.map(x=>`<div class="cart-line"><div><strong>${esc(x.name)}</strong><span>${money(x.price)} × ${x.qty}</span></div><div><b>${money(x.price*x.qty)}</b><br><button data-remove="${x.id}">Remove</button></div></div>`).join(""):"Your cart is empty."; $("cartTotal").textContent=money(items.reduce((n,x)=>n+x.price*x.qty,0));document.querySelectorAll("[data-remove]").forEach(b=>b.onclick=()=>{cart=cart.filter(x=>x.id!==Number(b.dataset.remove));saveCart();cartRender()})}
$("searchForm").onsubmit=e=>{e.preventDefault();query=$("searchInput").value.toLowerCase().trim();render();$("market").scrollIntoView({behavior:"smooth"})};
$("searchInput").oninput=e=>{query=e.target.value.toLowerCase().trim();render()};
$("sortSelect").onchange=render;
$("categories").onclick=e=>{let b=e.target.closest("[data-category]");if(!b)return;active=b.dataset.category;document.querySelectorAll(".category").forEach(x=>x.classList.toggle("active",x===b));render()};
function seller(){openModal("sellerModal")}
["sellNav","heroSell","sellerBannerBtn","footerSell"].forEach(id=>$(id).onclick=e=>{e.preventDefault();seller()});
$("accountBtn").onclick=()=>openModal("accountModal");$("accountSell").onclick=()=>{closeAll();seller()};
$("cartBtn").onclick=()=>{cartRender();openModal("cartDrawer")};
$("overlay").onclick=closeAll;document.querySelectorAll("[data-close]").forEach(b=>b.onclick=closeAll);
$("checkoutBtn").onclick=()=>toast("Demo checkout only — connect a secure payment provider before accepting payments.");
$("sellerForm").onsubmit=e=>{e.preventDefault();let f=new FormData(e.target);let p={id:Date.now(),name:f.get("name"),category:f.get("category"),price:Number(f.get("price")),seller:f.get("seller"),country:f.get("country"),desc:f.get("description"),emoji:"📦",tag:"New listing",unit:"per item"};if(!p.price||p.price<=0){toast("Enter a valid price");return}extra.unshift(p);localStorage.setItem("mb_products",JSON.stringify(extra));e.target.reset();closeAll();active="All";document.querySelectorAll(".category").forEach(x=>x.classList.toggle("active",x.dataset.category==="All"));render();toast("Your demo listing is now visible on this device");$("market").scrollIntoView({behavior:"smooth"})};
saveCart();render();
