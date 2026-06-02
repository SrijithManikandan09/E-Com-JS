// Search Value 
const searchInput = document.querySelector('#search');
//To add product 
const dynamicProduct = document.querySelector('.productListing');
//To choose category by checkbox
const checkBoxSelector = document.querySelectorAll('.typeFilter');
//Price range
const priceRange = document.getElementById('priceRange');
//Price Value
const priceValue = document.getElementById('priceValue');
const searchBtn = document.querySelector('#searchBtn')
const cartCountValue = document.querySelector('#cartCount')

let selectedTypes = [];             
let minPrice = Number(priceRange.value);
let searchText = '';
let addedCartQuantity = JSON.parse(localStorage.getItem("totalQuantity")) || 0;
let cartData=JSON.parse(localStorage.getItem("cart"))
//Search Tab
searchBtn.addEventListener('click', () => {
  const searchBtnTab = document.querySelector('#search');
  const currentSearchBtn = window.getComputedStyle(searchBtnTab).display; 
  if (currentSearchBtn === 'none') {
    searchBtnTab.style.display = 'block';
  } else {
    searchBtnTab.style.display = 'none';
  }
});
// CheckBox
for (let i = 0; i < checkBoxSelector.length; i++) {
  const checkbox = checkBoxSelector[i];
  checkbox.addEventListener('change', function (event) {
    const selectedCheckBox = (event.target.value).toLowerCase();

    if (event.target.checked) {
      
      let exists = false;
      for (let j = 0; j < selectedTypes.length; j++) {
        if (selectedTypes[j] === selectedCheckBox) {
          exists = true;
          break;
        }
      }
      if (!exists) selectedTypes.push(selectedCheckBox);
    } else {
      
      let removeIndex= -1;
      for (let j = 0; j < selectedTypes.length; j++) {
        if (selectedTypes[j] === selectedCheckBox) {
          removeIndex= j;
          break;
        }
      }
      if (removeIndex!== -1) selectedTypes.splice(removeIndex, 1);
    }

    applyFilters();
  });
}


priceRange.addEventListener('input', function (e) {
  minPrice = Number(e.target.value);
  priceValue.textContent = '$' + minPrice;  
  applyFilters();
});


searchInput.addEventListener('keyup', function (e) {
  searchText = e.target.value.trim().toLowerCase();
  applyFilters();
});


function applyFilters() {
  const out = [];

  for (let i = 0; i < products.length; i++) {
    const p = products[i];

    // price check
    const priceNum = Number(p.price);

    if (priceNum < minPrice) continue;

    // type check 
    const typeLower = (p.type || '').toLowerCase();
    if (selectedTypes.length > 0) {
      let typeMatch = false;
      for (let j = 0; j < selectedTypes.length; j++) {
        if (typeLower === selectedTypes[j]) {
          typeMatch = true;
          break;
        }
      }
      if (!typeMatch) continue;
    }
    if (searchText !== '') {
      const nameLower = (p.name || '').toLowerCase();
      const priceStr = String(p.price); 

      let searchMatch = false;
      if (nameLower.indexOf(searchText) !== -1) searchMatch = true;
      else if (typeLower.indexOf(searchText) !== -1) searchMatch = true;
      else if (priceStr.indexOf(searchText) !== -1) searchMatch = true;

      if (!searchMatch) continue;
    }
    out.push(p);
  }

  renderProducts(out);
}
function renderProducts(list) {
  let productsHTML = '';
  for (let i = 0; i < list.length; i++) {
    const p = list[i];
    const hoverSrc = p.image2 ? p.image2 : p.image;
    productsHTML += `
      <div class="productData">
        <a href="product.html?id=${p.id}">
          <img class="productImg" src="${p.image}" alt="${p.name}" data-main="${p.image}" data-hover="${hoverSrc}">
        </a>
        <p class="productName">
          <a href="product.html?id=${p.id}">${p.name}</a>
        </p>
        <p class="productPrice">
          <a href="product.html?id=${p.id}">$${Number(p.price).toFixed(2)} CAD</a>
        </p>
      </div>
    `;
  }
  dynamicProduct.innerHTML = productsHTML;
  // Cart Value
  cartCountValue.innerHTML = addedCartQuantity
  const imgs = dynamicProduct.querySelectorAll('.productImg');
  for (let i = 0; i < imgs.length; i++) {
    const img = imgs[i];
    img.addEventListener('mouseenter', function () {
      const hover = img.getAttribute('data-hover');
      if (hover && hover !== img.src) {
        img.setAttribute('data-prev', img.src);
        img.src = hover;
      }
    });
    img.addEventListener('mouseleave', function () {
      const prev = img.getAttribute('data-prev');
      if (prev) {
        img.src = prev;
      }
    });
  }
}

applyFilters();
   
