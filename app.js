let defaultval = "Avengers";

function findmovie() {
    let searchmovie = document.getElementById("searchhere");
    let searchval = searchmovie.value;

    defaultval = searchval;

    console.log(searchval);
    console.log(defaultval);

    // let messg = document.getElementById("msg");
    // alert("Loading...Please Wait..");   
}

async function getmovie() {
    let movies = await fetch(`https://www.omdbapi.com/?s=${defaultval}&apikey=656cd446`);
    movies = await movies.json();

    let omdMovies = document.getElementById("moviedetails");
    omdMovies.innerHTML = ""; // clear previous results

    if (!movies.Search) {
        omdMovies.innerHTML = "<p> Error </p>";
        return;
    }

    movies.Search.forEach((movie) => {
        omdMovies.innerHTML += `
        <div class="moviecard">
            <h2 class="movietitle"><b>${movie.Title}</b></h2>
            <h3>${movie.Year}</h3>
            <div class="movieimg">
              <img src="${movie.Poster === "N/A" ? "./no_image.png" : movie.Poster}" alt="${movie.Title}" onerror="this.src='./no_image.png'">
            <div class="
        </div>
    `;
    });
}

