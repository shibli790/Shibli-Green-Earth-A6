const categoryContainer = document.getElementById("categoryContainer");
const bookmarkContainer = document.getElementById("bookmarkContainer");
const newsContainer = document.getElementById("newsContainer");
const totalPriceEl = document.getElementById("totalPrice");
const modalContainer = document.getElementById("modal-container");
const newsDetailsModal = document.getElementById("modal-Id");

let bookmarks = [];

// Load Categories
const loadCategory = () => {
  fetch("https://openapi.programming-hero.com/api/categories")
    .then((res) => res.json())
    .then((data) => showCategory(data.categories))
    .catch((err) => console.log(err));
};

// Show Categories
const showCategory = (categories) => {
  categoryContainer.innerHTML = `
    <li id="all" class="bg-green-600 text-white rounded-md mb-3 cursor-pointer">
      ALL Tree
    </li>
  `;

  categories.forEach((cat) => {
    categoryContainer.innerHTML += `
      <li id="${cat.id}" class="hover:bg-green-600 hover:text-white rounded-md mb-3 cursor-pointer">
        ${cat.category_name}
      </li>
    `;
  });

  categoryContainer.addEventListener("click", (e) => {
    const allLi = document.querySelectorAll("#categoryContainer li");
    allLi.forEach((li) => li.classList.remove("bg-green-600", "text-white"));

    if (e.target.localName === "li") {
      showLoading();
      e.target.classList.add("bg-green-600", "text-white");
      if (e.target.id === "all") {
        loadAllPlants();
      } else {
        loadNewsByCategory(e.target.id);
      }
    }
  });
};

// Load All Plants
const loadAllPlants = () => {
  fetch(`https://openapi.programming-hero.com/api/plants`)
    .then((res) => res.json())
    .then((data) => showAllByCategory(data.plants))
    .catch((err) => console.log(err));
};
const showAllByCategory = (plants) => {
  // console.log(plants)
  newsContainer.innerHTML = "";
  plants.forEach((plant) => {
    newsContainer.innerHTML += plantCard(plant);
  });
};
// Load Plants by Category
const loadNewsByCategory = (categoryId) => {
  fetch(`https://openapi.programming-hero.com/api/category/${categoryId}`)
    .then((res) => res.json())
    .then((data) => showNewsByCategory(data.plants))
    .catch((err) => console.log(err));
};
const showNewsByCategory = (plants) => {
  // console.log(plants);

  newsContainer.innerHTML = "";
  plants.forEach((plant) => {
    newsContainer.innerHTML += plantCard(plant);
  });
};

// Plant Card Template
const plantCard = (plant) => `
  <div class="max-w-xs bg-white p-4 rounded-xl shadow">
    <img src="${plant.image}" alt="" class="rounded-lg w-full h-48 object-cover">
    <div id="${plant.id}" class="mt-3 space-y-2">
      <h2 class="ditails-card text-lg font-semibold text-gray-800">${plant.name}</h2>
      <p class="text-sm text-gray-600">${plant.description}</p>
      <div class="flex items-center justify-between">
        <span class="px-3 py-1 text-sm rounded-full border border-cyan-600 text-green-700 font-medium">${plant.category}</span>
        <span class="text-gray-800 font-semibold"> ৳ ${plant.price}</span>
      </div>
      <button class="add-to-cart w-full mt-3 bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg shadow-md transition">
        Add to Cart
      </button>
    </div>
  </div>
`;

// Add to Cart
newsContainer.addEventListener("click", (e) => {
  // console.log(e.target.parentNode)

  if (e.target.classList.contains("add-to-cart")) {
    handleBookmarks(e);
  }
  if (e.target.classList.contains("ditails-card")) {
    handleViewDetails(e);
    
  }
  // if (e.target.parentNode.children[0] === e.target.parentNode.children[0] ) {
  // handleViewDetails()
});

const handleBookmarks = (e) => {
  const parent = e.target.parentNode;
  const title = parent.children[0].innerText;
  const price = parent.children[2].children[1].innerText;

  const priceValue = Number(price.replaceAll(/\D/g, ""));

  // Check if already in cart
  let existing = bookmarks.find((b) => b.title === title);
  if (existing) {
    existing.quantity += 1;
  } else {
    bookmarks.push({ title, price: priceValue, quantity: 1 });
  }

  shadowBookmarks();
  updateTotalPrice();
};

// Show Cart
const shadowBookmarks = () => {
  bookmarkContainer.innerHTML = "";
  bookmarks.forEach((bookmark, index) => {
    bookmarkContainer.innerHTML += `
      <div class="space-y-2 mb-3">
        <div class="flex items-center justify-between bg-green-100 p-3 rounded-lg">
          <div>
            <p class="text-gray-800 font-medium">${bookmark.title}</p>
            <p class="text-sm text-gray-600"> ৳ ${bookmark.price} x ${bookmark.quantity}</p>
          </div>
          <button onclick="handleDeleteBookmark(${index})" class="text-gray-500 hover:text-red-500 font-bold">✕</button>
        </div>
      </div>
    `;
  });
};

// Delete from Cart
const handleDeleteBookmark = (index) => {
  bookmarks.splice(index, 1);
  shadowBookmarks();
  updateTotalPrice();
};

// Update Total Price
const updateTotalPrice = () => {
  let total = bookmarks.reduce((sum, b) => sum + b.price * b.quantity, 0);
  totalPriceEl.innerText = ` ৳ ${total}`;
};

// loading...................
const showLoading = () => {
  newsContainer.innerHTML = `
<div class="bg-green-500 rounded-full p-2 text-center items-center text-white font-bold"> Loading...</div>
`;
};

// view  card
const handleViewDetails = (e) => {
  const id = e.target.parentNode.getAttribute("id");
  

  fetch(`https://openapi.programming-hero.com/api/plants`)
    .then((res) => res.json())
    .then((data) => {
      const plant = data.plants.find((p) => p.id == id);

      modalContainer.innerHTML = `
          <h2 class="text-xl text-center font-bold mb-2">${plant.name}</h2>
          <img src="${plant.image}" alt="" class="w-full h-[500px] object-cover rounded-md mb-3">          
          <p class="text-gray-600 mb-2"><span class="font-bold"> Category : </span> ${plant.category}</p>
          <p class="font-semibold text-green-700">Price : ৳ ${plant.price}</p>
          <p class="text-gray-600 mb-2"><span class="font-bold"> Description : </span>${plant.description}</p>
        `;

      newsDetailsModal.showModal();
    });
};

// direct call
loadCategory();
loadAllPlants();
