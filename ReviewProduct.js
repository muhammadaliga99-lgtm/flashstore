let productID = localStorage.getItem("productID");
const ReturnBtn = document.querySelector(".Return");


ReturnBtn.onclick = () => {
    window.location.href = "index.html";
};

const FetchDetails = () => {
    if (!productID) {
        alert("Mahsulot topilmadi!");
        window.location.href = "index.html";
        return;
    }

    fetch(`https://dummyjson.com/products/${productID}`)
        .then(res => res.json())
        .then(data => {
           
            document.getElementById("productImg").src = data.thumbnail;
            document.getElementById("title").textContent = data.title;
            document.getElementById("description").textContent = data.description;
            document.getElementById("brand").textContent = data.brand || "FlashStore";
            document.getElementById("price").textContent = `$${data.price}`;
            document.getElementById("discountBadge").textContent = `-${data.discountPercentage}% CHEGIRMA`;
  
            document.getElementById("ratingVal").textContent = data.rating;
            document.getElementById("sku").textContent = "SKU: " + data.sku;
            document.getElementById("warranty").textContent = data.warrantyInformation;
            document.getElementById("shipping").textContent = data.shippingInformation;
            document.getElementById("weight").textContent = data.weight + " kg";
            document.getElementById("dimW").textContent = data.dimensions.width + " cm";
            document.getElementById("dimH").textContent = data.dimensions.height + " cm";


            const reviewsContainer = document.getElementById("reviewsContainer");
            reviewsContainer.innerHTML = "";
            data.reviews.forEach(rev => {
                reviewsContainer.innerHTML += `
                    <div class="p-6 bg-gray-50 rounded-[2rem] border border-gray-100 shadow-sm">
                        <div class="flex justify-between items-center mb-4">
                            <span class="font-black text-gray-800">${rev.reviewerName}</span>
                            <span class="text-yellow-500 font-bold">★ ${rev.rating}</span>
                        </div>
                        <p class="text-gray-600 italic leading-relaxed text-sm">"${rev.comment}"</p>
                    </div>
                `;
            });
        })
        .catch(err => console.error("Xatolik yuz berdi:", err));
};


const addToCartBtn = document.getElementById("addToCartBtn");
addToCartBtn.onclick = () => {
    let cart = JSON.parse(localStorage.getItem("cart")) || [];
    if (!cart.includes(productID)) {
        cart.push(productID);
        localStorage.setItem("cart", JSON.stringify(cart));
        
        addToCartBtn.classList.replace("bg-blue-600", "bg-green-500");
        addToCartBtn.innerHTML = "Savatga qo'shildi! ✓";
        
        setTimeout(() => {
            addToCartBtn.classList.replace("bg-green-500", "bg-blue-600");
            addToCartBtn.innerHTML = "Savatga qo'shish";
        }, 2000);
    } else {
        alert("Bu mahsulot allaqachon savatda bor!");
    }
};


FetchDetails();