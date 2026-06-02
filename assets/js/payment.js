let buyNowProduct = JSON.parse(localStorage.getItem("buyNowProduct"));
let checkoutCart = JSON.parse(localStorage.getItem("checkoutCart")) || [];
let checkoutQuantity = JSON.parse(localStorage.getItem("checkoutQuantity")) || 0;

const totalItemsC = document.getElementById("totalItems");
const subtotalC = document.getElementById("subtotal");
const orderTotalC = document.getElementById("orderTotal");
const payBtn = document.getElementById("payBtn");
const successMsg = document.getElementById("successMsg");

let subtotal = 0;
// Buy Now

if (buyNowProduct) {
  subtotal = buyNowProduct.price * buyNowProduct.quantity;

  totalItemsC.innerHTML = buyNowProduct.quantity;
  subtotalC.innerHTML = `CAD $${subtotal}`;
  orderTotalC.innerHTML = `CAD $${subtotal}`;
}
// Cart Checkout

else {
  for (let i = 0; i < checkoutCart.length; i++) {
    subtotal += checkoutCart[i].price * checkoutCart[i].quantity;
  }

  if (subtotal === 0) {
    totalItemsC.innerHTML = "No items selected";
    payBtn.disabled = true;
    payBtn.style.background = "#999";
  } else {
    totalItemsC.innerHTML = checkoutQuantity;
  }

  subtotalC.innerHTML = `CAD $${subtotal}`;
  orderTotalC.innerHTML = `CAD $${subtotal}`;
}
// Payment Success

payBtn.addEventListener("click", () => {
  successMsg.innerHTML = "Payment Successful!";

  if (buyNowProduct) {
    localStorage.removeItem("buyNowProduct");
  } else {
    let fullCart = JSON.parse(localStorage.getItem("cart")) || [];
    let updatedCart = [];
    let updatedQty = 0;

    for (let i = 0; i < fullCart.length; i++) {
      let purchased = false;

      for (let j = 0; j < checkoutCart.length; j++) {
        if (fullCart[i].productId == checkoutCart[j].productId) {
          purchased = true;
        }
      }

      if (!purchased) {
        updatedCart.push(fullCart[i]);
        updatedQty += fullCart[i].quantity;
      }
    }

    localStorage.setItem("cart", JSON.stringify(updatedCart));
    localStorage.setItem("totalQuantity", JSON.stringify(updatedQty));
    localStorage.removeItem("checkoutCart");
    localStorage.removeItem("checkoutQuantity");
  }

  totalItemsC.innerHTML = "0";
  subtotalC.innerHTML = "CAD $0";
  orderTotalC.innerHTML = "CAD $0";

  payBtn.disabled = true;
  payBtn.style.background = "#999";
});