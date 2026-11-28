const searchButton = document.querySelector(".search-box button");

searchButton.addEventListener("click", function () {

    const searchValue = document.querySelector(".search-box input").value.toLowerCase();

    const restaurants = document.querySelectorAll(".restaurant-card");

    restaurants.forEach(function (restaurant) {

        const name = restaurant.innerText.toLowerCase();

        if (name.includes(searchValue)) {
            restaurant.style.display = "block";
        } else {
            restaurant.style.display = "none";
        }

    });

});