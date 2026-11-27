const productNameInput = document.getElementById('product-name');
const productPriceInput = document.getElementById('product-price');
const addProductButton = document.getElementById('add-product');
const cart = document.getElementById('cart');
const totalPriceSpan = document.getElementById('total-price');
let totalPrice = 0;

 
// Function to update the total price
function updateTotalPrice(amount) {
  totalPrice += amount;
  totalPriceSpan.textContent = totalPrice.toFixed(2);
}

function addProduct(){
    addProductButton.addEventListener('click', () =>{
        if(productNameInput.value ==='' || productPriceInput.value===''){
            alert('enter product and price')
            return;
        }
        const newProduct = document.createElement('li');
        newProduct.classList.add('cart-item');
        newProduct.innerHTML = ` ${productNameInput.value} $${productPriceInput.value}`;
        const qtyInput = document.createElement('input');
        qtyInput.type = 'number';
        qtyInput.value = 1;
        qtyInput.min = 1;
        
        qtyInput.addEventListener('change', updateQuantity);  

        newProduct.appendChild(qtyInput);
        updateTotalPrice(parseFloat(productPriceInput.value));
        newProduct.dataset.price= parseFloat(productPriceInput.value);
        cart.appendChild(newProduct);
        productNameInput.value='';
        productPriceInput.value='';
    })
}

function updateQuantity(event) {
    let sum = 0
    cart.querySelectorAll('li').forEach((item)=>{
    const price = parseFloat(item.dataset.price);
    const qty = parseInt(item.querySelector('INPUT').value)
    sum += price * qty;
  })
  totalPrice= sum;
  updateTotalPrice(0)
}

addProduct();
cart.addEventListener('click', removeItem);
 
// Function to remove an item
function removeItem(event) {
  if (event.target.tagName === 'INPUT') return;    
  const item = event.target.closest('li');
  const price = parseFloat(item.dataset.price);
  updateTotalPrice(-price);
  item.remove();
  updateQuantity();
}

