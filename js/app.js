const movieRows = document.getElementById("movieRow");
const searchInput = document.getElementById("searchInput")
const genreFilter = document.getElementById("genreFilter")

let movieData = [];

const watchList = JSON.parse(localStorage.getItem("watchlist")) || [];


// fetch movies 

async function loadMovies() {
    const response = await fetch("./data/movies.json");
    movieData = await response.json();

    displayMovies(movieData); //hoisting
    loadGenre(movieData);  //hoisting
}


// dispaly movies

function displayMovies(movies) {
    movieRows.innerHTML = "";
    movies.forEach((movie) => {    
        const isadded = watchList.some(item => item.id === movie.id);
        const card = `
                
 <div class = "card movie-card bg-dark rounded shadow col-lg-3">
     <img src = "${movie.poster}" class ="w-100 rounded thumbnail " alt= "${movie.title}">
     <div class = "p-2 card-body ">
        <h6 class = "fw-bold mb-1">${movie.title}</h6>
        <small class ="text-secondary">${movie.rating} &star;&star;&star;</small>
       <div class="mt-2">
         ${movie.genre.map(g => `
               <span class="badge bg-danger me-1">
               ${g}
               </span>
            `).join("")}
       </div> 
       <button class="btn btn-sm w-100 mt-3 ${isadded ? "btn-success" : "btn-outline-light"}" 
       onClick="togglewatchlist(${movie.id})">
       ${isadded ? "Added &check;" : "Add to watch list"}
       </button>   
    </div>
</div>  
     `;
        movieRows.innerHTML += card
    });
}


// load genre im form of dropdown

function loadGenre(movies) {
    let genres = new Set();
    movies.forEach(m => m.genre.forEach(g => genres.add(g)))

    genres.forEach(g => {
        const option = document.createElement("option");
        option.value = g;
        option.textContent = g;
        genreFilter.appendChild(option)
    })
}

//add or remove to/from watchlist 

function togglewatchlist(id) {
    const movie = movieData.find(m => m.id === id);
    const index = watchList.findIndex(m => m.id === id)
    if (index === -1) {
        watchList.push(movie);
    } else {
        watchList.splice(index, 1);
    }

    localStorage.setItem("watchlist", JSON.stringify(watchList))
    displayMovies(movieData); //to display all movies
}
// search movies 

searchInput.addEventListener("input", () => {
    const searchText = searchInput.value.toLowerCase();
    const filtered = movieData.filter((m) => {
        return m.title.toLowerCase().includes(searchText);  //to return value to filter **yachaya mule  sagle result dista search che 
    })
    displayMovies(filtered);    //filtered parameter to display only search movies 
});

//filter movies 

genreFilter.addEventListener("change", () => {
    const genre = genreFilter.value;

    if (!genre) {
        displayMovies(movieData);
        return
    }
    const filtered = movieData.filter(m  => m.genre.includes(genre));
    displayMovies(filtered);
});
loadMovies();

