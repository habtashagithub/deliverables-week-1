// Product inventory array (Objects)
let products = [
  { name: "Laptop", price: 800, inStock: true },
  { name: "Headphones", price: 120, inStock: false },
  { name: "Keyboard", price: 60, inStock: true },
  { name: "Mouse", price: 40, inStock: true },
  { name: "Tablet", price: 350, inStock: false },
  { name: "Desktop", price: 250, inStock: false }


];

const output = document.getElementById("output");

/* ================= forEach ================= */
// Display all products
const displayProducts = () => {
  output.innerHTML = "";

  products.forEach((product, index) => {
    output.innerHTML += `
      <li>
        ${product.name} - $${product.price}
        (${product.inStock ? "In Stock" : "Out of Stock"})
        <button class="danger" onclick="deleteProduct(${index})">
          Delete
        </button>
      </li>
    `;
  });
};

/* ================= map ================= */
// Extract only prices
const showPrices = () => {
  output.innerHTML = "";

  const prices = products.map(product => product.price);

  prices.forEach(price => {
    output.innerHTML += `<li>Price: $${price}</li>`;
  });
};

/* ================= filter ================= */
// Show only in-stock products
const showInStock = () => {
  output.innerHTML = "";

  const availableProducts = products.filter(
    product => product.inStock === true
  );

  availableProducts.forEach(product => {
    output.innerHTML += `<li>${product.name} ✔</li>`;
  });
};

/* ================= reduce ================= */
// Calculate total inventory value
const calculateTotal = () => {
  const total = products.reduce(
    (sum, product) => sum + product.price,
    0
  );

  output.innerHTML = `<li><strong>Total Inventory Value:</strong> $${total}</li>`;
};

/* ================= Add Product ================= */
const addProduct = () => {
  const name = document.getElementById("name").value;
  const price = Number(document.getElementById("price").value);

  if (!name || price <= 0) {
    alert("Enter valid product details");
    return;
  }

  products.push({ name, price, inStock: true });
  displayProducts();
};

/* ================= splice ================= */
// Delete product
const deleteProduct = (index) => {
  products.splice(index, 1);
  displayProducts();
};
