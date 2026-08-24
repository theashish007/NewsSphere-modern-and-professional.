const API_KEY = "1d3a0eefa97b499d8fbc4ee93eeb40b7";

const url = "https://newsapi.org/v2/everything?q=";


// Load India news when website starts

window.addEventListener("load", () => {

    fetchNews("India");

});


// Reload website

function reload() {

    window.location.reload();

}


// Fetch news from API

async function fetchNews(query) {

    const cardsContainer = document.getElementById("cards-container");


    // Show loading message

    cardsContainer.innerHTML = `

        <div class="loading">

            Loading news...

        </div>

    `;


    try {

        const response = await fetch(

            `${url}${encodeURIComponent(query)}&language=en&sortBy=publishedAt&apiKey=${API_KEY}`

        );


        const data = await response.json();


        console.log(data);


        // Check API error

        if (data.status !== "ok") {

            cardsContainer.innerHTML = `

                <div class="loading">

                    Error: ${data.message}

                </div>

            `;

            return;

        }


        // Check if articles exist

        if (!data.articles || data.articles.length === 0) {

            cardsContainer.innerHTML = `

                <div class="loading">

                    No news found.

                </div>

            `;

            return;

        }


        bindData(data.articles);


    } catch (error) {

        console.error(error);


        cardsContainer.innerHTML = `

            <div class="loading">

                Failed to load news.
                <br>
                Check your internet connection or API key.

            </div>

        `;

    }

}


// Display news cards

function bindData(articles) {

    const cardsContainer =
        document.getElementById("cards-container");


    const newsCardTemplate =
        document.getElementById("template-news-card");


    // Clear old news

    cardsContainer.innerHTML = "";


    articles.forEach((article) => {


        // Skip article without image

        if (!article.urlToImage) {

            return;

        }


        // Clone template

        const cardClone =
            newsCardTemplate.content.cloneNode(true);


        // Fill article data

        fillDataInCard(cardClone, article);


        // Add card to page

        cardsContainer.appendChild(cardClone);

    });


}


// Fill news card

function fillDataInCard(cardClone, article) {


    const newsImg =
        cardClone.querySelector("#news-img");


    const newsTitle =
        cardClone.querySelector("#news-title");


    const newsSource =
        cardClone.querySelector("#news-source");


    const newsDesc =
        cardClone.querySelector("#news-desc");


    // Image

    newsImg.src = article.urlToImage;


    // If image fails to load

    newsImg.onerror = () => {

        newsImg.src =
            "https://via.placeholder.com/400x200?text=No+Image";

    };


    // Title

    newsTitle.textContent =
        article.title || "No Title";


    // Description

    newsDesc.textContent =
        article.description || "No description available.";


    // Date

    const date = new Date(

        article.publishedAt

    ).toLocaleString("en-IN", {

        dateStyle: "medium",

        timeStyle: "short"

    });


    // Source

    newsSource.textContent =

        `${article.source.name} · ${date}`;


    // Open news when card clicked

    const card =
        cardClone.querySelector(".card");


    card.addEventListener("click", () => {

        window.open(

            article.url,

            "_blank"

        );

    });

}


// ================= NAVIGATION =================


let curSelectedNav = null;


function onNavItemClick(category) {


    // Fetch news

    fetchNews(category);


    // Convert category to lowercase for ID

    const id = category.toLowerCase();


    const navItem =
        document.getElementById(id);


    // Remove old active item

    if (curSelectedNav) {

        curSelectedNav.classList.remove("active");

    }


    // Add active item

    curSelectedNav = navItem;


    curSelectedNav.classList.add("active");


}


// ================= SEARCH =================


const searchButton =
    document.getElementById("search-button");


const searchText =
    document.getElementById("search-text");


// Search button click

searchButton.addEventListener("click", searchNews);


// Enter key search

searchText.addEventListener("keydown", (event) => {

    if (event.key === "Enter") {

        searchNews();

    }

});


// Search function

function searchNews() {


    const query =
        searchText.value.trim();


    // Empty search

    if (query === "") {

        alert("Please enter something to search.");

        return;

    }


    // Fetch searched news

    fetchNews(query);


    // Remove active category

    if (curSelectedNav) {

        curSelectedNav.classList.remove("active");

    }


    curSelectedNav = null;


    // Clear input

    searchText.value = "";

}