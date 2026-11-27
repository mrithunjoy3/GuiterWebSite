
// Guitar Product List
const guitars = [
    {
        id: 1,
        name: "Yamaha F280",
        category: "Acoustic",
        price: 8500,
        brand: "Yamaha",
        description: "Spruce top, rosewood fingerboard, natural finish.",
        image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=500"
    },
    {
        id: 2,
        name: "Fender CD-60S",
        category: "Acoustic",
        price: 14500,
        brand: "Fender",
        description: "Dreadnought body with solid spruce top.",
        image: "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=500"
    },
    {
        id: 3,
        name: "Gibson Les Paul",
        category: "Electric",
        price: 125000,
        brand: "Gibson",
        description: "Mahogany body, humbucker pickups.",
        image: "https://images.unsplash.com/photo-1558098329-a11cff621064?w=500"
    },
    {
        id: 4,
        name: "Ibanez GRX40",
        category: "Electric",
        price: 16500,
        brand: "Ibanez",
        description: "Electric guitar with versatile pickup configuration.",
        image: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=500"
    },
    {
        id: 5,
        name: "Cort AD810",
        category: "Acoustic",
        price: 7500,
        brand: "Cort",
        description: "Dreadnought acoustic guitar with spruce top.",
        image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=500"
    },
    {
        id: 6,
        name: "Fender Stratocaster",
        category: "Electric",
        price: 65000,
        brand: "Fender",
        description: "Classic electric guitar with three single-coil pickups.",
        image: "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=500"
    },
    {
        id: 7,
        name: "Yamaha F310",
        category: "Acoustic",
        price: 10500,
        brand: "Yamaha",
        description: "Beginner-friendly acoustic guitar.",
        image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=500"
    },
    {
        id: 8,
        name: "Ibanez RG550",
        category: "Electric",
        price: 95000,
        brand: "Ibanez",
        description: "High-performance electric guitar for rock and metal.",
        image: "https://images.unsplash.com/photo-1558098329-a11cff621064?w=500"
    },
    {
        id: 9,
        name: "Höfner HCT-500/1",
        category: "Bass",
        price: 52000,
        brand: "Hofner",
        description: "Violin-style electric bass guitar.",
        image: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=500"
    },
    {
        id: 10,
        name: "Yamaha TRBX174",
        category: "Bass",
        price: 18000,
        brand: "Yamaha",
        description: "Four-string electric bass with versatile tone.",
        image: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=500"
    },
    {
        id: 11,
        name: "Kadence Frontier",
        category: "Acoustic",
        price: 5500,
        brand: "Kadence",
        description: "Affordable acoustic guitar for beginners.",
        image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=500"
    },
    {
        id: 12,
        name: "Jackson JS22",
        category: "Electric",
        price: 22000,
        brand: "Jackson",
        description: "Dinky body electric guitar with powerful pickups.",
        image: "https://images.unsplash.com/photo-1558098329-a11cff621064?w=500"
    },
    {
        id: 13,
        name: "Cordoba C5",
        category: "Classical",
        price: 28000,
        brand: "Cordoba",
        description: "Classical nylon-string guitar with cedar top.",
        image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=500"
    },
    {
        id: 14,
        name: "Yamaha C40",
        category: "Classical",
        price: 9500,
        brand: "Yamaha",
        description: "Classical guitar suitable for students.",
        image: "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=500"
    },
    {
        id: 15,
        name: "Epiphone SG",
        category: "Electric",
        price: 32000,
        brand: "Epiphone",
        description: "SG-style electric guitar with dual humbuckers.",
        image: "https://images.unsplash.com/photo-1558098329-a11cff621064?w=500"
    },
    {
        id: 16,
        name: "Squier Affinity",
        category: "Electric",
        price: 28000,
        brand: "Squier",
        description: "Versatile electric guitar for beginners.",
        image: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=500"
    },
    {
        id: 17,
        name: "Fender FA-125",
        category: "Acoustic",
        price: 11500,
        brand: "Fender",
        description: "Dreadnought acoustic guitar with laminated construction.",
        image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=500"
    },
    {
        id: 18,
        name: "Ibanez GSR200",
        category: "Bass",
        price: 23000,
        brand: "Ibanez",
        description: "Four-string bass with active Phat II EQ.",
        image: "https://images.unsplash.com/photo-1564186763535-ebb21ef5277f?w=500"
    },
    {
        id: 19,
        name: "Gibson SG Standard",
        category: "Electric",
        price: 145000,
        brand: "Gibson",
        description: "Classic SG electric guitar with mahogany body.",
        image: "https://images.unsplash.com/photo-1525201548942-d8732f6617a0?w=500"
    },
    {
        id: 20,
        name: "Kadence Frontier Electro",
        category: "Acoustic",
        price: 8500,
        brand: "Kadence",
        description: "Electro-acoustic guitar with built-in pickup.",
        image: "https://images.unsplash.com/photo-1510915361894-db8b60106cb1?w=500"
    }
];

// Display Products
const productList = document.getElementById("product-list");

function displayGuitars(items) {

    productList.innerHTML = "";

    if (items.length === 0) {
        productList.innerHTML = "<p class='empty'>No guitars found.</p>";
        return;
    }

    items.forEach(guitar => {

        productList.innerHTML += `
            <div class="product-card">

                <img src="${guitar.image}" alt="${guitar.name}">

                <h3>${guitar.name}</h3>

                <p>Brand: ${guitar.brand}</p>

                <p>Category: ${guitar.category}</p>

                <p class="price">₹${guitar.price.toLocaleString("en-IN")}</p>

                <button onclick="showDetails(${guitar.id})"
                        class="details-btn">
                    View Details
                </button>

                <button onclick="addToCart(${guitar.id})">
                    Add To Cart
                </button>

            </div>
        `;
    });
}

// Search Guitar
document.getElementById("search").addEventListener("input", filterGuitars);

// Category Filter
document.getElementById("category").addEventListener("change", filterGuitars);

function filterGuitars() {

    const searchValue = document.getElementById("search").value.toLowerCase();
    const categoryValue = document.getElementById("category").value;

    const filtered = guitars.filter(guitar => {

        const matchesSearch =
            guitar.name.toLowerCase().includes(searchValue) ||
            guitar.brand.toLowerCase().includes(searchValue);

        const matchesCategory =
            categoryValue === "All" ||
            guitar.category === categoryValue;

        return matchesSearch && matchesCategory;
    });

    displayGuitars(filtered);
}

// Product Details
function showDetails(id) {

    const guitar = guitars.find(item => item.id === id);

    alert(
        "Guitar Details\n\n" +
        "Name: " + guitar.name + "\n" +
        "Brand: " + guitar.brand + "\n" +
        "Category: " + guitar.category + "\n" +
        "Price: ₹" + guitar.price.toLocaleString("en-IN") + "\n" +
        "Description: " + guitar.description
    );
}

// Shopping Cart
let cart = [];

function addToCart(id) {

    const guitar = guitars.find(item => item.id === id);

    cart.push(guitar);

    document.getElementById("cart-count").innerText = cart.length;

    alert(guitar.name + " added to cart!");
}

// View Cart
document.querySelector(".cart").addEventListener("click", function() {

    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    let total = 0;
    let message = "Your Shopping Cart:\n\n";

    cart.forEach(item => {
        message += item.name + " - ₹" +
            item.price.toLocaleString("en-IN") + "\n";

        total += item.price;
    });

    message += "\nTotal: ₹" + total.toLocaleString("en-IN");

    alert(message);
});

// Load all guitars when website opens
displayGuitars(guitars);
