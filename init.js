const main = document.getElementById("main");

async function loadProducts() {
    try {
        const response = await fetch("./data/products.json", { cache: "no-cache" });

        if (!response.ok) {
            throw new Error(`Could not load products.json (${response.status})`);
        }

        const data = await response.json();
        const products = Array.isArray(data.products) ? data.products : [];

        main.replaceChildren();

        products.forEach(product => {
            const item = document.createElement("div");
            item.className = "item";
            item.dataset.name = String(product.name ?? "");
            item.dataset.price = String(product.price ?? "");

            const image = document.createElement("img");
            image.src = String(product.image ?? "");
            image.alt = `${item.dataset.name} Image`;

            const description = document.createElement("div");
            description.className = "item-desc";

            const name = document.createElement("h2");
            name.textContent = item.dataset.name;

            const price = document.createElement("p");
            const numericPrice = Number(product.price);
            price.textContent = Number.isFinite(numericPrice)
                ? `$${numericPrice.toFixed(2)}`
                : "$0.00";

            description.append(name, price);
            item.append(image, description);
            main.append(item);
        });

        if (products.length === 0) {
            main.textContent = "No products have been added yet.";
        }
    } catch (error) {
        console.error("Product loading failed:", error);
        main.textContent = "Products could not be loaded. Please try again later.";
    }
}

loadProducts();
