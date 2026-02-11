const cartContainer = document.getElementById("cart-items-container");
const totalPriceEl = document.getElementById("total-price");
const totalCountEl = document.getElementById("total-count");

const loadCart = async () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    if (cart.length === 0) {
        document.getElementById("empty-cart-msg").classList.remove("hidden");
        return;
    }

    let totalPrice = 0;
    cartContainer.innerHTML = ""; // Tozalash

    // Har bir ID uchun ma'lumotni fetch qilamiz
    for (let id of cart) {
        const res = await fetch(`https://dummyjson.com/products/${id}`);
        const product = await res.json();

        totalPrice += product.price;

        const itemDiv = document.createElement("div");
        itemDiv.className = "flex items-center gap-6 bg-white p-6 rounded-[2rem] border border-gray-100 shadow-sm group hover:shadow-md transition-all";
        itemDiv.innerHTML = `
            <img src="${product.thumbnail}" class="w-24 h-24 object-contain bg-gray-50 rounded-2xl" alt="">
            <div class="flex-grow">
                <h4 class="font-bold text-gray-900 text-lg">${product.title}</h4>
                <p class="text-blue-600 font-black text-xl mt-1">$${product.price}</p>
            </div>
            <button onclick="removeFromCart(${product.id})" class="p-3 text-red-400 hover:bg-red-50 rounded-xl transition-colors">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"></path></svg>
            </button>
        `;
        cartContainer.appendChild(itemDiv);
    }

    totalPriceEl.textContent = `$${totalPrice.toFixed(2)}`;
    totalCountEl.textContent = `${cart.length} ta`;
};

// O'chirish funksiyasi
const removeFromCart = (id) => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    cart = cart.filter(item => item != id);
    localStorage.setItem("cart", JSON.stringify(cart));
    loadCart(); // Sahifani qayta yuklash
};

const checkout = () => {
    alert("Buyurtmangiz qabul qilindi! Rahmat.");
    localStorage.removeItem("cart");
    window.location.href = "index.html";
};

loadCart();