const usernameInput = document.getElementById("username");
const passwordInput = document.getElementById("password");
const loginButton = document.querySelector(".login-box button");

const loginPage = document.getElementById("loginpage");
const moviePage = document.getElementById("moviepage");

async function check(username,password) {
    const response = await fetch("./Data/user.json");
    console.log("response:", response);
    const data = await response.json();
    console.log("data:", data);
    const user = data.find( user => user.username === username && user.password === password);
    console.log("user:", user);
    return user;
    }

loginButton.addEventListener("click", async function () {
    const username = usernameInput.value.trim();
    const password = passwordInput.value.trim();

    if (username === "") {
        alert("Please enter your username!");
        return;
    }

    if (password === "") {
        alert("Please enter your password!");
        return;
    }

    const user = await check(username,password);

    if (user) {
        alert("Login successful");
        loginPage.style.display = "none";
        moviePage.style.display = "block";
    } else {
        alert("Invalid username or password");
    }
});

usernameInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        loginButton.click();
    }

});


passwordInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        loginButton.click();
    }

});


const movieSearch = document.getElementById("movieSearch");
const searchButton = document.getElementById("searchButton");
const movieResults = document.getElementById("movieResults");

const API_KEY = "278e1ea3";
const API_URL = "http://www.omdbapi.com/";

let currentSearch = "";
let currentPage = 1;


async function searchMovie(movieName, page = 1) {

    const response = await fetch(
        `${API_URL}?apikey=${API_KEY}&s=${movieName}&page=${page}`
    );

    const data = await response.json();

    console.log(data);

    if (data.Response === "False") {
        movieResults.innerHTML = `<p>${data.Error}</p>`;
        loadMoreButton.style.display = "none";
        return;
    }

    loadMoreButton.style.display = "block";

    currentSearch = movieName;
    currentPage = page;

    document.querySelector(".search-container").classList.add("searched");

    data.Search.forEach(movie => {

        movieResults.innerHTML += `

        <a 
            href="https://www.imdb.com/title/${movie.imdbID}/"
            target="_blank"
            class="movie-card"
        >

         <img 
                src="${movie.Poster !== "N/A" 
                    ? movie.Poster 
                    : "/Javascript/MovieApiProject/Media/404-page-found-search-error-web-illustration_585024-459.jpg"}"
                alt="${movie.Title}"
            >

                <h2>${movie.Title}</h2>

                <p>Year: ${movie.Year}</p>

        `;

    });

}


searchButton.addEventListener("click", function () {

    const movieName = movieSearch.value.trim();

    if (movieName === "") {
        alert("Please enter a movie name!");
        return;
    }

    currentPage = 1;

    movieResults.innerHTML = "";
    loadMoreButton.style.display = "none";
    searchMovie(movieName, currentPage);

});

movieSearch.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        searchButton.click();
    }

});

const loadMoreButton = document.getElementById("loadMoreButton");

loadMoreButton.addEventListener("click", function () {

    currentPage++;

    searchMovie(currentSearch, currentPage);

});

