// login   sign up + save data in local storage 
// products // add products to cart // add some products fav and delete
// add 1 or more products 
// user without login can see only the products 
//////////////////////////////////////////////////////////////////////////////////
let userInfo = document.querySelector ("#user_info")
let userD = document.querySelector ("#user")
let links = document.querySelector ("#links")

if (localStorage.getItem("username")){
    links.remove()
    userInfo.style.display ="flex"
    userD.innerHTML = localStorage.getItem("username")
}
let logOutBtn =document.querySelector("#logout")
logOutBtn.addEventListener("click",function () {
    localStorage.clear();
    setTimeout(()=>{
        window.location="login.html"
    },1500)
    
})
////////////////////////////////////////////////////////////////////////////////
let allProducts = document.querySelector(".products")
let products = [
    {
        id:1,
        title: "oppo reno 7",
        color: "black",
        price:10000,
        imageUrl : "images/oppo reno 7.jpg"
    },
    {
        id:2,
        title: "i phone 13",
        color: "red",
        price:20000,
        imageUrl : "images/IPhone-13.jpg"
    },
    {
        id:3,
        title: "watch32",
        color: "blue",
        price:5000,
        imageUrl : "images/w32.jpg"
    },
    {
        id:4,
        title: "car19",
        color: "grey",
        price:1000000,
        imageUrl : "images//car19.jpg"
    },
]
function drawItems (){
    let y = products.map((item) => {
        return `
        <div class="product_item">
        <img class="product_item_img" src="${item.imageUrl}" alt="">
        <div class="product_item_desc">
            <h2>${item.title}</h2>
            <p>the new mobile from oppo company 6-2022</p>
            <p> Price : ${item.price} $</p>
            <span> Color :${item.color}</span>
        </div>
        <div class="product_item_action">
         <button class="add_to_cart" onClick="addToCart(${item.id})">Add To Cart</button>
         <i class="far fa-heart fav"></i>
        </div>
    </div>
        `
    })
    allProducts.innerHTML = y;
}
drawItems ()
let badge=document.querySelector(".badge");
let cartProductDiv = document.querySelector(".carts_products div")

// let addItem = [];
let addItem = localStorage.getItem("productInCart")?JSON.parse(localStorage.getItem("productInCart")) :[];
if(addItem){
    addItem.map(item=>{
        cartProductDiv.innerHTML+=`<p>${item.title}</p>`;
    })
    badge.style.display="block";
    badge.innerHTML=addItem.length;
}

if(localStorage.getItem=("username")){
        function addToCart(id){
    let choosenItem = products.find((item) => item.id === id );
    cartProductDiv.innerHTML += `<p>${choosenItem.title}</p>`;
    addItem=[...addItem,choosenItem];
    localStorage.setItem("productInCart",JSON.stringify(addItem));
    let cartProductLength = document.querySelectorAll(".carts_products div p")
        badge.style.display="block";
    badge.innerHTML=cartProductLength.length;
        }
    }else {
        window.location ="login.html"
    }




//////////////////////////////////////////////////////////////////////////
let shoppingCartIcon = document.querySelector(".shopping_cart")
let cartsProducts = document.querySelector(".carts_products")
shoppingCartIcon.addEventListener("click", opencart)

function opencart(){
     if(cartProductDiv.innerHTML !=""){
         if(cartsProducts.style.display=="block"){
            cartsProducts.style.display="none"
         }else {
            cartsProducts.style.display="block"
         }
     } 
}



