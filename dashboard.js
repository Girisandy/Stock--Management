document.addEventListener("DOMContentLoaded", () => {
    let products = [];
    try {
        let data = localStorage.getItem("products");
        products = data ? JSON.parse(data) : [];
    } catch (e) {
        products = [];
    }
    document.getElementById("totalCount").textContent = products.length;
});
