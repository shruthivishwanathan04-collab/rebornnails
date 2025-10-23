// ------------------- PRODUCT SECTION -------------------
function previewProduct() {
  const name = document.getElementById("productName").value;
  const desc = document.getElementById("productDesc").value;
  const mainSection = document.getElementById("mainSection").value;
  const category = document.getElementById("subCategory").value;
  const actual = document.getElementById("actualPrice").value;
  const offer = document.getElementById("offerPrice").value;
  const files = document.getElementById("productImages").files;

  let sizes = [];
  ["sizeS", "sizeM", "sizeL", "sizeFree"].forEach(id => {
    const box = document.getElementById(id);
    if (box.checked) sizes.push(box.value);
  });

  const preview = document.getElementById("previewArea");
  preview.innerHTML = `
    <div class='product-card'>
      <h3>${name}</h3>
      <p>${desc}</p>
      <p>Main Section: ${mainSection}</p>
      <p>Category: ${category}</p>
      <p>Sizes: ${sizes.join(", ")}</p>
      <p><s>₹${actual}</s> <strong>₹${offer}</strong></p>
    </div>
  `;

  if (files.length > 0) {
    const reader = new FileReader();
    reader.onload = (e) => {
      preview.innerHTML += `<img src="${e.target.result}" width="150">`;
    };
    reader.readAsDataURL(files[0]);
  }
}

function addProduct() {
  const name = document.getElementById("productName").value;
  const desc = document.getElementById("productDesc").value;
  const mainSection = document.getElementById("mainSection").value;
  const category = document.getElementById("subCategory").value;
  const actual = document.getElementById("actualPrice").value;
  const offer = document.getElementById("offerPrice").value;
  const files = document.getElementById("productImages").files;

  let sizes = [];
  ["sizeS", "sizeM", "sizeL", "sizeFree"].forEach(id => {
    const box = document.getElementById(id);
    if (box.checked) sizes.push(box.value);
  });

  if (!name || !offer) {
    alert("Please fill all important fields!");
    return;
  }

  const reader = new FileReader();
  reader.onload = function (e) {
    const product = {
      name,
      desc,
      mainSection,
      category,
      actual,
      offer,
      image: e.target.result,
      sizes,
      time: new Date().toLocaleString()
    };

    let allProducts = JSON.parse(localStorage.getItem("rebornProducts") || "[]");
    allProducts.push(product);
    localStorage.setItem("rebornProducts", JSON.stringify(allProducts));

    alert("✨ Product added successfully to your website!");
    resetForm();
    renderAdminProducts(); // refresh admin list
  };
  reader.readAsDataURL(files[0]);
}

function deleteProduct(index) {
  let allProducts = JSON.parse(localStorage.getItem("rebornProducts") || "[]");
  allProducts.splice(index, 1);
  localStorage.setItem("rebornProducts", JSON.stringify(allProducts));
  renderAdminProducts();
}

function renderAdminProducts() {
  const preview = document.getElementById("previewArea");
  let allProducts = JSON.parse(localStorage.getItem("rebornProducts") || "[]");
  preview.innerHTML = "";

  allProducts.forEach((product, index) => {
    preview.innerHTML += `
      <div class='product-card'>
        <h3>${product.name}</h3>
        <p>${product.desc}</p>
        <p>Main Section: ${product.mainSection}</p>
        <p>Category: ${product.category}</p>
        <p>Sizes: ${product.sizes.join(", ")}</p>
        <p><s>₹${product.actual}</s> <strong>₹${product.offer}</strong></p>
        <img src="${product.image}" width="150">
        <button onclick="deleteProduct(${index})">🗑️ Delete</button>
      </div>
    `;
  });
}

function resetForm() {
  document.getElementById("productName").value = "";
  document.getElementById("productDesc").value = "";
  document.getElementById("actualPrice").value = "";
  document.getElementById("offerPrice").value = "";
  document.getElementById("productImages").value = "";
  ["sizeS", "sizeM", "sizeL", "sizeFree"].forEach(id => document.getElementById(id).checked = false);
}

// ------------------- ORDERS SECTION -------------------
function renderOrders(filter='all') {
  const container = document.getElementById("ordersContainer");
  container.innerHTML = "";
  const orders = JSON.parse(localStorage.getItem("orders") || "[]");

  const filteredOrders = filter === 'all' ? orders : orders.filter(o => o.paymentMethod === filter);

  if(filteredOrders.length === 0) {
    container.innerHTML = "<p>No orders found.</p>";
    return;
  }

  filteredOrders.forEach((order, index) => {
    const div = document.createElement("div");
    div.className = "order-card";
    div.innerHTML = `
      <h4>Order #${index+1} - ${order.paymentMethod}</h4>
      <p><strong>Name:</strong> ${order.customer.name}</p>
      <p><strong>Phone:</strong> ${order.customer.phone}</p>
      <p><strong>Address:</strong> ${order.customer.street}, ${order.customer.landmark}, ${order.customer.city}, ${order.customer.district}, ${order.customer.state}, ${order.customer.pincode}, ${order.customer.country}</p>
      <p><strong>Ordered Items:</strong></p>
      <ul>
        ${order.cart.map(item => `<li>${item.name} - ₹${item.offer}</li>`).join('')}
      </ul>
      <p><strong>Total:</strong> ₹${order.total}</p>
      <p><strong>Time:</strong> ${order.time}</p>
    `;
    container.appendChild(div);
  });
}

function filterOrders(method) {
  renderOrders(method);
}

// ------------------- CUSTOMERS SECTION -------------------
function renderCustomers() {
  const container = document.getElementById("customersContainer");
  container.innerHTML = "";
  const customers = JSON.parse(localStorage.getItem("customers") || "[]");

  if(customers.length === 0) {
    container.innerHTML = "<p>No registered customers yet.</p>";
    return;
  }

  customers.forEach((customer) => {
    const div = document.createElement("div");
    div.className = "customer-card";
    div.innerHTML = `
      <p><strong>Name:</strong> ${customer.name}</p>
      <p><strong>Phone:</strong> ${customer.phone}</p>
    `;
    container.appendChild(div);
  });
}

function addCustomer(name, phone) {
  let customers = JSON.parse(localStorage.getItem("customers") || "[]");

  if(!customers.some(c => c.phone === phone)) {
    customers.push({ name, phone, time: new Date().toLocaleString() });
    localStorage.setItem("customers", JSON.stringify(customers));
    renderCustomers();
  }
}

function exportCustomers() {
  const customers = JSON.parse(localStorage.getItem("customers") || "[]");
  if(customers.length === 0) {
    alert("No customers to export!");
    return;
  }

  let csv = "Name,Phone,Time\n";
  customers.forEach(c => {
    csv += `${c.name},${c.phone},${c.time}\n`;
  });

  const blob = new Blob([csv], { type: 'text/csv' });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(blob);
  link.download = "customers.csv";
  link.click();
}

// ------------------- INITIAL RENDER -------------------
window.onload = function() {
  renderAdminProducts();
  renderOrders();
  renderCustomers();
};
