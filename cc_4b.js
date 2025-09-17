let products = [{
    sku: 100,
    name: "Apple",
    category: "Produce",
    price: 1,
    inventory: 200
},
{
    sku: 200,
    name: "Computer",
    category: "Electronics",
    price: 800,
    inventory: 10
},
{
    sku: 300,
    name: "Blueberry Muffin",
    category: "Baked Goods",
    price: 5,
    inventory: 100
},
{
    sku: 400,
    name: "Skittlz",
    category: "Candy",
    price: 3,
    inventory: 150
},
{
    sku: 500,
    name: "Baseball Bat",
    category: "Sporting Goods",
    price: 50,
    inventory: 10
}]


for (let product of products) {
    let discount = 0

    switch (products.category) {
        case "Electronics":
            discount = 0.25
            break;
        case "Produce":
            discount = 0.20
            break;
        case "Baked Goods":
            discount = 0.15
            break;
        case "Sporting Goods":
        case "Candy":
            discount = 0.10
            break;
        default:
            discount = 0;
    }

let promoPrice = products.price * (1-discount);
products.promoPrice = promoPrice.toFixed(2)

}

console.log(products.promoPrice);

