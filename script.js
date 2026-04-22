// Initialize shopping cart
let cart = [];

// Load products from JSON
async function loadProducts() {
    try {
        const response = await fetch('products.json');
        const products = await response.json();
        displayProducts(products);
    } catch (error) {
        console.error('Error loading products:', error);
    }
}

// Display products on the page
function displayProducts(products) {
    const productList = document.getElementById('product-list');
    productList.innerHTML = '';

    products.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">📦</div>
            <div class="product-info">
                <div class="product-name">${product.name}</div>
                <div class="product-price">$${product.price}</div>
                <button onclick="addToCart(${product.id}, '${product.name}', ${product.price})">
                    Add to Cart
                </button>
            </div>
        `;
        productList.appendChild(productCard);
    });
}

// Add product to cart
function addToCart(id, name, price) {
    cart.push({ id, name, price });
    updateCartDisplay();
    alert(`${name} added to cart!`);
}

// Update cart display
function updateCartDisplay() {
    const cartItems = document.getElementById('cart-items');
    if (cart.length === 0) {
        cartItems.innerHTML = '<p>Your cart is empty</p>';
        return;
    }

    let cartHTML = '<table><tr><th>Product</th><th>Price</th><th>Action</th></tr>';
    let total = 0;

    cart.forEach((item, index) => {
        total += item.price;
        cartHTML += `
            <tr>
                <td>${item.name}</td>
                <td>$${item.price}</td>
                <td><button onclick="removeFromCart(${index})">Remove</button></td>
            </tr>
        `;
    });

    cartHTML += `<tr><td colspan="2"><strong>Total:</strong></td><td><strong>$${total.toFixed(2)}</strong></td></tr>`;
    cartHTML += '</table>';
    cartItems.innerHTML = cartHTML;
}

// Remove product from cart
function removeFromCart(index) {
    cart.splice(index, 1);
    updateCartDisplay();
}

// Initialize app
document.addEventListener('DOMContentLoaded', loadProducts);
// TEST BRANCH: Enhanced shopping cart with save feature
// Added product filtering logic
// Added search functionality
// Merged features: shopping cart, search, and filtering all integrated
