const container = document.getElementById("watchlistContainer");
let watchlist = JSON.parse(localStorage.getItem("watchlist")) || []

function displaywatchlist(){
    container.innerHTML= ""

    if(watchlist.length == 0){
      container.innerHTML = `<p class= "text-secondary mt-5 fs-4">Watchlist is Empty </p>`;
      return;
        }

        watchlist.forEach(movie => {
       const card = `
       <div class = "card movie-card bg-dark rounded shadow  mt-3 col-lg-3">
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
       <button class="btn btn-sm w-100 mt-3 btn-danger"}" 
       onClick="removeMovie(${movie.id})">
          Remove from List
       </button>   
    </div>
</div> ` ;   
         container.innerHTML += card

        });
}
//remove  movie function.

function removeMovie(id){
    watchlist = watchlist.filter(m => m.id !== id );
    
  localStorage.setItem("watchlist", JSON.stringify(watchlist))
  displaywatchlist()
}
displaywatchlist();
