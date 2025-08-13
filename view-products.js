document.addEventListener("DOMContentLoaded", () => {
    let products = [];
    try {
        let data = localStorage.getItem("products");
        products = data ? JSON.parse(data) : [];
    } catch (e) {
        products = [];
    }

    let tableBody = document.getElementById("productTable");

    if (products.length === 0) {
        tableBody.innerHTML = "<tr><td colspan='4'>No products found</td></tr>";
        return;
    }

    products.forEach(p => {
        let row = `<tr>
            <td>${p.name}</td>
            <td>${p.price}</td>
            <td>${p.stock}</td>
            <td>${p.desc}</td>
        </tr>`;
        tableBody.innerHTML += row;
    });
});
