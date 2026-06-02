
let cartPageData = JSON.parse(localStorage.getItem("cart")) || [];
let addedCartPageQuantity = JSON.parse(localStorage.getItem("totalQuantity")) || 0;

const cartBadge = document.querySelector("#cartCount");
cartBadge.innerHTML = addedCartPageQuantity;

function renderCart() {
  const container = document.querySelector(".yourCart");
  const summaryContainer = document.querySelector(".cartSummary");

  container.innerHTML = "";

  if (cartPageData.length === 0) {
    container.innerHTML = `
      <p class="emptyCart">Your cart is empty</p>
      <div class="continueShopping">
        <a href="index.html">Continue shopping</a>
      </div>`;
    summaryContainer.innerHTML = "";
    return;
  }

  let cartHTML = "";
  let subtotal = 0;

  for (let i = 0; i < cartPageData.length; i++) {
    let item = cartPageData[i];
    let itemTotal = item.price * item.quantity;
    subtotal += itemTotal;

    cartHTML += `
      <div class="yourCartProducts">
        <div class="yourCartDescription">
          <input type="checkbox"
                 class="cartItemCheckbox"
                 data-id="${item.productId}"
                 ${item.checked !== false ? "checked" : ""}>
          <img src="${item.image}">
          <div class="yourCartNameAndPrice">
            <span>${item.productName}</span>
            <span>$${item.price} CAD</span>
          </div>
        </div>

        <div class="yourCartQAndP">
          <div class="yourCartQuantity">
            <button class="qtyBtn minus" data-id="${item.productId}">−</button>
            <input class="qtyInput" data-id="${item.productId}" value="${item.quantity}">
            <button class="qtyBtn plus" data-id="${item.productId}">+</button>
          </div>

          <button class="deleteBtn" data-id="${item.productId}">
            <img src="assets/images/delete.svg">
          </button>

          <div class="yourCartPrice">
            <p>$${itemTotal} CAD</p>
          </div>
        </div>
      </div>`;
  }

  container.innerHTML = cartHTML;

  summaryContainer.innerHTML = `
    <p><span class="summaryLabel">Subtotal</span>
    <span class="summaryAmount">$${subtotal} CAD</span></p>
    <button class="checkoutBtn">Check Out</button>
    <div class = 'shopping'><a href="index.html">Continue shopping</a></div>`;
}

renderCart();


function btnsupdate() {
  const plusBtns = document.querySelectorAll(".plus");
  const minusBtns = document.querySelectorAll(".minus");
  const qtyInputs = document.querySelectorAll(".qtyInput");
  const deleteBtns = document.querySelectorAll(".deleteBtn");
  const checkboxes = document.querySelectorAll(".cartItemCheckbox");
  const checkoutBtn = document.querySelector(".checkoutBtn");

  // Plus
  plusBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      let id = btn.dataset.id;
      qtyInputs[index].value++;
      updateQty(id, 1);
    });
  });

  // Minus
  minusBtns.forEach((btn, index) => {
    btn.addEventListener("click", () => {
      let id = btn.dataset.id;
      if (qtyInputs[index].value > 1) {
        qtyInputs[index].value--;
        updateQty(id, -1);
      }
    });
  });

  // Delete
  deleteBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      removeItem(btn.dataset.id);
    });
  });

  // Checkbox
  checkboxes.forEach(checkbox => {
    checkbox.addEventListener("change", () => {
      for (let i = 0; i < cartPageData.length; i++) {
        if (cartPageData[i].productId == checkbox.dataset.id) {
          cartPageData[i].checked = checkbox.checked;
        }
      }
      saveCart();
      updateSubtotal();
    });
  });

  // Checkout
  checkoutBtn.addEventListener("click", () => {
    let checkoutCart = [];
    let checkoutQty = 0;

    for (let i = 0; i < cartPageData.length; i++) {
      if (cartPageData[i].checked !== false) {
        checkoutCart.push(cartPageData[i]);
        checkoutQty += cartPageData[i].quantity;
      }
    }

    localStorage.setItem("checkoutCart", JSON.stringify(checkoutCart));
    localStorage.setItem("checkoutQuantity", JSON.stringify(checkoutQty));

  });
}

btnsupdate();

function updateQty(productId, change) {
  for (let i = 0; i < cartPageData.length; i++) {
    if (cartPageData[i].productId == productId) {
      cartPageData[i].quantity += change;
      addedCartPageQuantity += change;
    }
  }
  saveCart();
  renderCart();
  btnsupdate();
}

function removeItem(productId) {
  let newCart = [];
  let newQty = 0;

  for (let i = 0; i < cartPageData.length; i++) {
    if (cartPageData[i].productId != productId) {
      newCart.push(cartPageData[i]);
      newQty += cartPageData[i].quantity;
    }
  }

  cartPageData = newCart;
  addedCartPageQuantity = newQty;
  saveCart();
  renderCart();
  btnsupdate();
}

function updateSubtotal() {
  let subtotal = 0;

  for (let i = 0; i < cartPageData.length; i++) {
    if (cartPageData[i].checked !== false) {
      subtotal += cartPageData[i].price * cartPageData[i].quantity;
    }
  }

  document.querySelector(".summaryAmount").innerHTML = `$${subtotal} CAD`;
}

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cartPageData));
  localStorage.setItem("totalQuantity", JSON.stringify(addedCartPageQuantity));
  cartBadge.innerHTML = addedCartPageQuantity;
}
``