
const artworksBtn = document.getElementById("artworks-btn");
const exhibitionsBtn = document.getElementById("exhibitions-btn");
const statusMessage = document.getElementById("status");
const resultsList = document.getElementById("results");


const ARTWORKS_URL =
  "https://api.artic.edu/api/v1/artworks?limit=12&fields=id,title,artist_display,date_display,image_id";

function showArtworks() {
  statusMessage.innerText = "Loading artworks...";
  resultsList.innerHTML = "";

  fetch(ARTWORKS_URL)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      return response.json(); 
    })
    .then((json) => {
      const artworks = json.data;             
      const imageBase = json.config.iiif_url; 

      statusMessage.innerText = "";
      resultsList.innerHTML = ""; 

    
      for (let i = 0; i < artworks.length; i++) {
        const item = document.createElement("li");

        if (artworks[i].image_id) {
          const img = document.createElement("img");
          img.src = `${imageBase}/${artworks[i].image_id}/full/843,/0/default.jpg`;
          img.alt = artworks[i].title; // alt text for accessibility
          item.appendChild(img);
        }

        const title = document.createElement("h3");
        title.innerText = artworks[i].title;
        item.appendChild(title);

        const artist = document.createElement("p");
        artist.innerText = artworks[i].artist_display || "Artist unknown";
        item.appendChild(artist);

        const date = document.createElement("p");
        date.innerText = artworks[i].date_display || "Date unknown";
        item.appendChild(date);

        resultsList.appendChild(item);
      }
    })
    .catch((error) => {
      console.error("Could not load artworks:", error);
      statusMessage.innerText = "Sorry, artworks couldn't be loaded right now. Please try again.";
    });
}

artworksBtn.addEventListener("click", showArtworks);

const EXHIBITIONS_URL =
  "https://api.artic.edu/api/v1/exhibitions?limit=12&fields=id,title,image_id";

function showExhibitions() {
  statusMessage.innerText = "Loading exhibitions...";
  resultsList.innerHTML = "";

  fetch(EXHIBITIONS_URL)
    .then((response) => {
      // Same check as before: a failed status throws an error
      if (!response.ok) {
        throw new Error(`Request failed with status ${response.status}`);
      }
      return response.json();
    })
    .then((json) => {
      const exhibitions = json.data;
      const imageBase = json.config.iiif_url;

      statusMessage.innerText = "";
      resultsList.innerHTML = ""; 

      for (let i = 0; i < exhibitions.length; i++) {
        const item = document.createElement("li");

        if (exhibitions[i].image_id) {
          const img = document.createElement("img");
          img.src = `${imageBase}/${exhibitions[i].image_id}/full/843,/0/default.jpg`;
          img.alt = exhibitions[i].title;
          item.appendChild(img);
        }

        const title = document.createElement("h3");
        title.innerText = exhibitions[i].title;
        item.appendChild(title);

        resultsList.appendChild(item);
      }
    })
    .catch((error) => {
      console.error("Could not load exhibitions:", error);
      statusMessage.innerText = "Sorry, exhibitions couldn't be loaded right now. Please try again.";
    });
}

exhibitionsBtn.addEventListener("click", showExhibitions);
