// 1- List of products in the shop : each product having a unique id, name and unit price:
const PRODUCTS = [
  { id: 1, name: "Apple", price: 2.5 },
  { id: 2, name: "Banana", price: 1.5 },
  { id: 3, name: "Orange", price: 3 },
  { id: 4, name: "Rice", price: 1.5 },
  { id: 5, name: "Chocolate", price: 3 },
];

// 2-  Shopping cart : which contain the items the customer wants to buy and their quantity
// Exemple : Here the cart contains 2 apples and 1 orange  and the cart amount is 8 dollars
const SHOPPING_CART = [
  { id: 1, quantity: 2 },
  { id: 3, quantity: 1 },
];

/**
 * Get the total amount of the current shopping cart.
 * @returns the Shopping cart total amount
 */
function getCartTotalAmount() {
  return SHOPPING_CART.reduce((total, item) => {
    const product = PRODUCTS.find((p) => p.id === item.id);
    return total + (product ? product.price * item.quantity : 0);
  }, 0);
}

/**
 * Add a product to the shopping cart.
 *  - CASE 1 : id already in the cart -> increment its quantity
 *  - CASE 2 : id not in the cart     -> add a new item with quantity 1
 * @param {*} productId  the product id to add
 */
function addProductToCart(productId) {
  const item = SHOPPING_CART.find((i) => i.id === productId);
  if (item) {
    item.quantity++;
  } else {
    SHOPPING_CART.push({ id: productId, quantity: 1 });
  }
}

/**
 * Remove a product from the shopping cart.
 *  - CASE 1 : id in the cart and quantity >= 2 -> decrement its quantity
 *  - CASE 2 : id in the cart and quantity is 1 -> remove the item
 *  - CASE 3 : id not in the cart               -> do nothing
 * @param {*} productId  the product id to remove
 */
function removeProductFromCart(productId) {
  const index = SHOPPING_CART.findIndex((i) => i.id === productId);
  if (index === -1) return;

  if (SHOPPING_CART[index].quantity >= 2) {
    SHOPPING_CART[index].quantity--;
  } else {
    SHOPPING_CART.splice(index, 1);
  }
}

// --------------------------------------------------------
// TESTS ZONE
// --------------------------------------------------------

// test 1  -
console.log(getCartTotalAmount()); //  Shoud be  8

// test 2  -
addProductToCart(1);
console.log(JSON.stringify(SHOPPING_CART)); //  Shoud be    [{"id":1,"quantity":3},{"id":3,"quantity":1}]

// test 3  -
addProductToCart(2);
console.log(JSON.stringify(SHOPPING_CART)); //  Shoud be    [{"id":1,"quantity":3},{"id":3,"quantity":1},{"id":2,"quantity":1}]

// test 4  -
removeProductFromCart(1);
console.log(JSON.stringify(SHOPPING_CART)); //  Shoud be    [{"id":1,"quantity":2},{"id":3,"quantity":1},{"id":2,"quantity":1}]

// test 5  -
removeProductFromCart(2);
console.log(JSON.stringify(SHOPPING_CART)); //  Shoud be    [{"id":1,"quantity":2},{"id":3,"quantity":1}]