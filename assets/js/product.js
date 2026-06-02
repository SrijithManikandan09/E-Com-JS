//id from URL
const params = new URLSearchParams(window.location.search);
console.log(params);
const idNum = Number(params.get('id'));
console.log(idNum);
const productSearchBar = document.querySelector('.search')
console.log(productSearchBar)
//Search Bar
productSearchBar.addEventListener('click',()=>{
})
//Cart Value
let cartQuantityFromStorage = JSON.parse(localStorage.getItem("totalQuantity")) || 0;
document.querySelector('#cartCount').innerHTML = cartQuantityFromStorage;
//Find the selected product
let selectedProduct = null;
function findSelectedProduct(id) {
  for (let i = 0; i < productInfo.length; i++) {
    if (productInfo[i].id === id) {
      selectedProduct = productInfo[i];
      console.log('Product is', selectedProduct);
      break;
    }
  }
}
findSelectedProduct(idNum);

//Render the selected product
function renderSelectedProduct(product) {
  const container = document.querySelector('.productPage');
  if (!product) {
    container.innerHTML = `<p>Product not found.</p>`;
    return;
  }
  let featuresHTML = '';
  if (product.features && product.features.length) {
    featuresHTML += '<ul>';
    for (let i = 0; i < product.features.length; i++) {
      featuresHTML += '<li>' + product.features[i] + '</li>';
    }
    featuresHTML += '</ul>';
  }
  //product detail HTML
  let productInformation = `
    <div class="productPageItem">
      <div class="productPageImages">
        <img src="${product.imageOne}" class="productPageImages1" alt="Product Image">
        <img src="${product.imageTwo}" class="productPageImages2" alt="Product Image BackSide">
      </div>

      <div class="productPageDescription">
        <h1 class="productTitle">${product.productName}</h1>
        <div class="productPrice">$${Number(product.productPrice)} CAD</div>

        <div class="yourCartAddProduct">
          <button class="minus noCursor" type="button" disable >−</button>
          <input class="qtyInput" type="text" inputmode="numeric" value=1 />
          <button class="qtyBtn plus" type="button">+</button>
        </div>

        <div class="productPagectaBlock">
          <button class="btn addToCart" data-product-name="${product.productName}" data-product-price="${product.productPrice}" data-product-id="${product.id}" data-product-image="${product.imageOne}" type="button"> Add to cart </button>
          <a href="payment.html"><button class="btn buyNow" type="button">Buy it now</button></a>
        </div>

        <div class="productNote">
          <em>
            This is a demonstration store. You can purchase products like this
            from <a href="#" class="noteLink">Coursework</a>.
          </em>
        </div>

        <div class="productDesc">
          <p>${product.paraOne}</p>
          ${featuresHTML}
        </div>
      </div>
    </div>
  `;

  container.innerHTML = productInformation;
}
renderSelectedProduct(selectedProduct);
// Increment & Decrement Button
const minusBtn = document.querySelector('.minus');
const plusBtn  = document.querySelector('.plus');
const qtyInput = document.querySelector('.qtyInput');
minusBtn.addEventListener('click',()=>{
  let qtyValue = parseInt(qtyInput.value);
  if(qtyValue > 1){
    minusBtnable();
    qtyValue -= 1;
    qtyInput.value = qtyValue;
    if(qtyValue === 1){
      minusBtnDisable();
    }
  } 
  else {
    minusBtnDisable(); 
  }
});
plusBtn.addEventListener('click',()=>{
  let qtyValue = parseInt(qtyInput.value);
    minusBtnable();
    qtyValue += 1;
    qtyInput.value = qtyValue;
    if(qtyValue === 7){
      plusBtnDisable();
    }
  });
function minusBtnDisable() {
  minusBtn.disabled = true;
  minusBtn.classList.remove('qtyBtn');
  minusBtn.classList.add('noCursor');
}
function minusBtnable(){
  minusBtn.classList.remove('noCursor');
  minusBtn.classList.add('qtyBtn');
  minusBtn.disabled = false;
}
addtocartbtn = document.querySelector('.addToCart')
addtocartbtn.addEventListener('click', () => {

  let cart = JSON.parse(localStorage.getItem("cart")) || [];
 
  const addedProductName = addtocartbtn.dataset.productName;
  const addedProductPrice = addtocartbtn.dataset.productPrice;
  const addedProductId = addtocartbtn.dataset.productId;
  const addedProductImage = addtocartbtn.dataset.productImage;
  let noProducts = document.querySelector('.noProduct')
  let quantityToAdd = Number(qtyInput.value);
  if (quantityToAdd > 7) {
    quantityToAdd = 7;
  }

  let found = false;

  for (let i = 0; i < cart.length; i++) {
    if (cart[i].productId === addedProductId) {
      cart[i].quantity += quantityToAdd;
      if (cart[i].quantity > 7) {
        cart[i].quantity = 7;
      }
      found = true;
      location.reload()
      break;
    }
  }

  if (!found) {
    cart.push({
      productId: addedProductId,
      productName: addedProductName,
      quantity: quantityToAdd, 
      price: addedProductPrice,
      image: addedProductImage,
      checked: true
    });
  }
  let cartQuantity = 0;
  cart.forEach(item => cartQuantity += item.quantity);

  localStorage.setItem("cart", JSON.stringify(cart));
  localStorage.setItem("totalQuantity", JSON.stringify(cartQuantity));
  document.querySelector('#cartCount').innerHTML = cartQuantity;

  console.log("Updated Cart:", cart);
});
buynowbtn = document.querySelector('.buyNow');

buynowbtn.addEventListener('click', () => {
  let quantity = Number(qtyInput.value);
  const buyNowProduct = {
    productId: addtocartbtn.dataset.productId,
    productName: addtocartbtn.dataset.productName,
    price: addtocartbtn.dataset.productPrice,
    image: addtocartbtn.dataset.productImage,
    quantity: quantity
  };
  localStorage.setItem("buyNowProduct", JSON.stringify(buyNowProduct));
});