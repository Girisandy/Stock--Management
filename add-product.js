function addProduct() {
    let name = document.getElementById("pname").value.trim();
    let price = document.getElementById("price").value.trim();
    let stock = document.getElementById("stock").value.trim();
    let desc = document.getElementById("desc").value.trim();

    if (!name || !price || !stock || !desc) {
        alert("All fields are required!");
        return;
    }

    if (price <= 0 || stock < 0) {
        alert("Price must be positive and stock cannot be negative");
        return;
    }

    let products = [];
    try {
        let data = localStorage.getItem("products");
        products = data ? JSON.parse(data) : [];
    } catch (e) {
        products = [];
    }

    products.push({
        name,
        price: parseFloat(price),
        stock: parseInt(stock),
        desc
    });

    localStorage.setItem("products", JSON.stringify(products));
    alert("Product added successfully!");
    window.location.href = "dashboard.html";
}
