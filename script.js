const addtoCartButtons = document.querySelectorAll('.add-to-cart-btn');
const cartItems = document.getElementById("cart-items");
const totalElement = document.getElementById("total");

let cart = [];

function renderCart(){
    cartItems.innerHTML = "";

    cart.forEach(item => {

        const li = document.createElement("li");
        const minusBtn = document.createElement("button");
        minusBtn.textContent = "-";

        const plusBtn = document.createElement("button");
        plusBtn.textContent = "+";

        const removeBtn = document.createElement("button");
        removeBtn.textContent = "Remove";
        plusBtn.classList.add("quantity-btn");
        minusBtn.classList.add("quantity-btn");
        removeBtn.classList.add("remove-btn");

        plusBtn.addEventListener("click", () => {
            item.quantity++;
            renderCart();
        });
        minusBtn.addEventListener("click", () => {

            item.quantity--;

            if(item.quantity === 0){
                cart = cart.filter(
                    cartItem => cartItem.name !== item.name
                );
            }

            renderCart();
        });

        li.textContent =`${item.name} `;
        li.appendChild(minusBtn);

        const quantityText = document.createTextNode(
            ` ${item.quantity} `
        );

        li.appendChild(quantityText);

        li.appendChild(plusBtn);

        const priceText = document.createTextNode(
            ` - $${item.price * item.quantity} `
        );

        li.appendChild(priceText);

        li.appendChild(removeBtn);
        removeBtn.addEventListener("click", () => {
            cart = cart.filter(
            cartItem => cartItem.name !== item.name
        );
        renderCart();
        });

        cartItems.appendChild(li);
    });
        const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );
    totalElement.textContent = total.toFixed(2);
}

addtoCartButtons.forEach((button)=>{
    button.addEventListener('click',()=>{
    const productCard = button.parentElement;

    const productName = productCard.dataset.name;
    const productPrice = Number(productCard.dataset.price);
    const existingItem = cart.find(
        item => item.name === productName
    );

    if(existingItem){
        existingItem.quantity++;
    }else{
        cart.push({
            name: productName,
            price: productPrice,
            quantity: 1
        });
    }
    renderCart();

    })
})