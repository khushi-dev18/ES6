

let links = document.querySelectorAll("nav a");

links.forEach(link => {
link.addEventListener("click", function(){

links.forEach(l => l.classList.remove("active"));

this.classList.add("active");

});
});


let buttons = document.querySelectorAll("button");

buttons.forEach(btn => {

btn.addEventListener("click", function(){

this.innerText = "Added ✔";

setTimeout(()=>{

this.innerText = "Add to Cart";

},1500);

});

});


const products = [

{
name: "Nike Air Max",
price: "$212",
image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"
},

{
name: "Running Shoes",
price: "$180",
image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
},

{
name: "Classic Sneakers",
price: "$150",
image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77"
},

{
name: "Sport Shoes",
price: "$199",
image: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2"
},

{
name: "Adidas Runner",
price: "$175",
image: "https://images.unsplash.com/photo-1528701800489-20be3cfa8c93"
},

{
name: "Puma Trainers",
price: "$165",
image: "https://images.unsplash.com/photo-1584735175315-9d5df23be620"
},

{
name: "White Sneakers",
price: "$145",
image: "https://images.unsplash.com/photo-1523381294911-8d3cead13475"
},

{
name: "Black Trainers",
price: "$155",
image: "https://images.unsplash.com/photo-1600180758890-6b94519a8ba6"
}

];


const container = document.getElementById("lastViewedProducts");


products.forEach(product => {

const card = document.createElement("div");

card.classList.add("product");

card.innerHTML = `

<img src="${product.image}?auto=format&fit=crop&w=400&q=60">

<h4>${product.name}</h4>

<p>${product.price}</p>

<button>Add to Cart</button>

`;

container.appendChild(card);

});