const main = document.getElementById("main");

const products = [
	{
		name: "Black Coffee",
		price: 2.99,
		image: "./Images/black-coffee.jpg"
	},
	{
		name: "Cappuccino",
		price: 3.99,
		image: "./Images/cappuccino.jpg"
	},
	{
		name: "Espresso",
		price: 4.99,
		image: "./Images/espresso.jpg"
	},
	{
		name: "Green Tea",
		price: 2.99,
		image: "./Images/green-tea.jpg"
	},
	{
		name: "Hot Chocolate",
		price: 2.50,
		image: "./Images/hot-chocolate.jpg"
	}
];

for (let i = 0; i < products.length; i++){
	main.innerHTML += `<div class="item" data-name="${products[i].name}" data-price="${products[i].price}"><img src="${products[i].image}" alt="${products[i].name} Image"><div class="item-desc"><h2>${products[i].name}</h2><p>$${products[i].price}</p></div></div>`;
}