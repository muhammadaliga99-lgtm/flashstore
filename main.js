let cardsWrapper = document.querySelector(".cards_wrapper");
let searchInput = document.querySelector("#searchInput");
let allProducts = [];

const RenderCards = (products) => {
    cardsWrapper.innerHTML = "";
    products.forEach((card) => {
        let cardDIV = document.createElement("div");
        cardDIV.innerHTML = `
            <div class="bg-white border border-gray-100 rounded-[2rem] shadow-sm hover:shadow-2xl transition-all duration-500 overflow-hidden group h-full flex flex-col">
                <div class="h-64 overflow-hidden bg-gray-50 relative p-6">
                    <img class="w-full h-full object-contain group-hover:scale-110 transition-transform duration-500" src="${card.thumbnail}" alt="${card.title}" />
                    <span class="absolute top-4 right-4 bg-white/80 backdrop-blur-sm text-gray-700 text-xs font-bold px-3 py-1.5 rounded-full border border-gray-100">
                        ★ ${card.rating}
                    </span>
                </div>
                <div class="p-6 flex flex-col flex-grow">
                    <h5 class="text-lg font-bold text-gray-900 line-clamp-1 mb-2">${card.title}</h5>
                    <p class="text-gray-500 text-sm mb-6 line-clamp-2">${card.description}</p>
                    <div class="mt-auto flex items-center justify-between">
                        <span class="text-2xl font-black text-blue-600">$${card.price}</span>
                        <button onclick="SaveIdToStorage(${card.id})" class="bg-gray-900 text-white text-sm font-bold px-5 py-3 rounded-xl hover:bg-blue-600 transition-colors shadow-lg shadow-gray-200">
                            Ko'rish
                        </button>
                    </div>
                </div>
            </div>
        `;
        cardsWrapper.appendChild(cardDIV);
    });
};

const ReadCards = () => {
    fetch('https://dummyjson.com/products')
        .then(res => res.json())
        .then(data => {
            allProducts = data.products;
            RenderCards(allProducts);
        });
};

searchInput.addEventListener("input", (e) => {
    let filtered = allProducts.filter(item => item.title.toLowerCase().includes(e.target.value.toLowerCase()));
    RenderCards(filtered);
});

const SaveIdToStorage = (id) => {
    localStorage.setItem("productID", id);
    window.location.href = "./ReviewProduct.html";
};


// Savatdagi raqamni yangilash funksiyasi
const updateCartCount = () => {
    // LocalStorage dan savatni olamiz
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    const cartCountEl = document.getElementById("cart-count");

    if (cartCountEl) {
        // Savatdagi ID'lar sonini yozamiz
        cartCountEl.textContent = cart.length;

        // Agar savat bo'sh bo'lsa raqamni yashirib qo'yish ham mumkin (ixtiyoriy)
        if (cart.length === 0) {
            cartCountEl.style.display = "none";
        } else {
            cartCountEl.style.display = "flex";
        }
    }
};

// Sahifa yuklanganda raqamni darhol hisoblaymiz
updateCartCount();
ReadCards();


