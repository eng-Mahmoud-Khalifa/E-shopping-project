let productInCart = localStorage.getItem("productInCart");
let allProducts = document.querySelector(".products")
let item;
if(productInCart)
{
     item = JSON.parse(productInCart);
    drawCartProducts(item)
}
function drawCartProducts(products){
     let y = products.map((item) => {
        return `
        <div class="product_item">
        <img class="product_item_img" src="${item.imageUrl}" alt="">
        <div class="product_item_desc">
            <h2>${item.title}</h2>
            <p>the new mobile from oppo company 6-2022</p>
            <p> Price : ${item.price} $</p>
            <span>${item.color}</span>
        </div>
        <div class="product_item_action">
         <button class="add_to_cart" onClick="removeFromCart(${item.index})">Remove From Cart</button>
        </div>
    </div>
        `
    })
    allProducts.innerHTML = y; 
}
function removeFromCart(id) {
    // let ind=id-1
     item.splice(id,1);
    localStorage.setItem('productInCart',JSON.stringify(item));
    drawCartProducts(item)
}


