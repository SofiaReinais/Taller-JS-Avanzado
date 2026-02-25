
const products = [
    { id: 101, name: "mAcBook PrO", price: 2500, inStock: true },
    { id: 102, name: "iPhOnE 15", price: 1200, inStock: false },
    { id: 103, name: "AiRpOds mAx", price: 500, inStock: true },
    { id: 104, name: "iPaD AiR", price: 800, inStock: true },
    { id: 105, name: "ApPle WaTcH", price: 400, inStock: false }
];


function getProducts() {
    console.log("Downloading...")
    return new Promise((resolve) => {
        setTimeout(() => {
            console.log("discharged");
            resolve(products);
        }, 2000);
    });
}


async function initInventory() {
    console.log("Started the process");
    try {
        let products = await getProducts();

        // Se transforma el arreglo original en uno nuevo
        let result = products.map(product => {

            let formattedName = product.name
                .toLowerCase()
                .split(" ")
                .map(word => word[0].toUpperCase() + word.slice(1))
                .join(" ");

            return {
                ...product, // mantiene id e inStock
                name: formattedName,
                // Se aplica el impuesto durante la transformación de datos
                price: (product.price * 1.15).toFixed(2)
            };
        });

        console.log("Products with tax", result);

        const container = document.getElementById("inventory-container");

        // la vista se construye a partir del estado actual de los datos
        result.forEach(product => {

            const card = document.createElement("div");
            card.classList.add("product-card");

            const title = document.createElement("h3");
            title.textContent = product.name;

            const price = document.createElement("p");
            price.textContent = "Price (with tax): $" + product.price;

            const status = document.createElement("p");
            // La vista refleja el estado real del objeto (inStock)
            status.textContent = product.inStock ? "Status: Available" : "Status: Sold Out";

            const button = document.createElement("button");
            button.textContent = "Comprar";

            // la interfaz se renderiza coherente desde el principio
            if (!product.inStock) {
                card.classList.add("out-of-stock");
                button.disabled = true;
            }

            button.addEventListener("click", () => {

                // Se actualiza primero el estado del modelo (datos)
                product.inStock = false;

                // Luego se sincroniza la vista con el nuevo estado
                status.textContent = "Status: Sold Out";
                card.classList.add("out-of-stock");
                button.disabled = true;
            });

            card.appendChild(title);
            card.appendChild(price);
            card.appendChild(status);
            card.appendChild(button);

            container.appendChild(card);
        });

    } catch (error) {
        console.log("Error obtaining the products", error);
    } finally {
        
        console.log("finalized");
    }
}

initInventory();