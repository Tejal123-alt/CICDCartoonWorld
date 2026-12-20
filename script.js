
const cartoons = [

    {
        name: "Mickey Mouse",
        show: "Mickey Mouse",
        category: "Classic",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Mickey_Mouse.png",
        description: "The cheerful mouse loved by generations!"
    },

    {
        name: "Minnie Mouse",
        show: "Mickey Mouse",
        category: "Classic",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Minnie_Mouse_%28Steamboat_Willie%29.png",
        description: "A sweet and fashionable cartoon character."
    },

    {
        name: "Tom and Jerry",
        show: "Tom and Jerry",
        category: "Funny",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Tom_et_Jerry_copains.jpg",
        description: "The famous cat and mouse duo!"
    },

    {
        name: "Scooby-Doo",
        show: "Scooby-Doo",
        category: "Funny",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Scooby_Doo_%283845819529%29.jpg",
        description: "A mystery-loving cartoon favourite."
    },

    {
        name: "SpongeBob",
        show: "SpongeBob SquarePants",
        category: "Funny",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/SpongeBob_SquarePants_character.png",
        description: "A cheerful sponge from Bikini Bottom!"
    },

    {
        name: "Doraemon",
        show: "Doraemon",
        category: "Anime",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Doraemon_Anime_Outline.png",
        description: "A robotic cat with amazing gadgets."
    },

    {
        name: "Shinchan",
        show: "Crayon Shin-chan",
        category: "Anime",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Shinchan.jpg",
        description: "A naughty little boy who makes everyone laugh."
    },

    {
        name: "Pikachu",
        show: "Pokemon",
        category: "Anime",
        image: "https://commons.wikimedia.org/wiki/Special:FilePath/Pikachu_in_public.jpg",
        description: "An adorable electric Pokemon!"
    }

];

const container = document.getElementById("cartoonContainer");
const searchInput = document.getElementById("searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");
const noResults = document.getElementById("noResults");
const modal = document.getElementById("cartoonModal");

let selectedCategory = "All";


// Display Cartoon Cards

function displayCartoons(list) {

    container.innerHTML = "";

    noResults.hidden = list.length !== 0;

    list.forEach(cartoon => {

        const card = document.createElement("div");
        card.className = "cartoon-card";

        const image = document.createElement("img");
        image.src = cartoon.image;
        image.alt = cartoon.name;
        image.loading = "lazy";

        image.onerror = function() {
            image.onerror = null;
            image.src = "https://placehold.co/400x300/ffe4f1/d65b9c?text=Cartoon+Image";
        };

        const info = document.createElement("div");
        info.className = "card-info";

        const heading = document.createElement("h3");
        heading.textContent = cartoon.name;

        const show = document.createElement("p");
        show.textContent = cartoon.show;

        const category = document.createElement("span");
        category.className = "category-label";
        category.textContent = cartoon.category;

        info.append(heading, show, category);
        card.append(image, info);

        card.addEventListener("click", function() {
            showDetails(cartoon);
        });

        container.appendChild(card);

    });
}


// Search and Category Filter

function filterCartoons() {

    const searchText = searchInput.value.toLowerCase();

    const filtered = cartoons.filter(cartoon => {

        const matchesSearch =
            cartoon.name.toLowerCase().includes(searchText) ||
            cartoon.show.toLowerCase().includes(searchText);

        const matchesCategory =
            selectedCategory === "All" ||
            cartoon.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });

    displayCartoons(filtered);
}


// Search Event

searchInput.addEventListener("input", filterCartoons);


// Category Filter Events

filterButtons.forEach(button => {

    button.addEventListener("click", function() {

        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        selectedCategory = button.dataset.category;

        filterCartoons();

    });

});


// Show Cartoon Details

function showDetails(cartoon) {

    const modalImage = document.getElementById("modalImage");

    modalImage.src = cartoon.image;
    modalImage.alt = cartoon.name;

    modalImage.onerror = function() {
        modalImage.onerror = null;
        modalImage.src = "https://placehold.co/400x300/ffe4f1/d65b9c?text=Cartoon+Image";
    };

    document.getElementById("modalName").textContent = cartoon.name;

    document.getElementById("modalShow").textContent =
        "Show: " + cartoon.show;

    document.getElementById("modalDescription").textContent =
        cartoon.description;

    modal.classList.add("show");
}


// Close Popup

document.getElementById("closeModal").addEventListener("click", function() {
    modal.classList.remove("show");
});


// Close by Clicking Outside

modal.addEventListener("click", function(event) {

    if (event.target === modal) {
        modal.classList.remove("show");
    }

});


// Close Using Escape Key

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        modal.classList.remove("show");
    }

});


// Display All Cartoons Initially

displayCartoons(cartoons);
