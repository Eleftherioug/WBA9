const apiKey = "tzBXnp1jf59wHqss6eXDBdnoxey8Ztr7";

const button = document.querySelector("#fetch-gif-btn");
const gifContainer = document.querySelector("#gif-container");
const searchInput = document.querySelector("#search-input");

button.addEventListener("click", async () => {
  const searchTerm = searchInput.value || "funny";

  const endpoint = `https://api.giphy.com/v1/gifs/search?api_key=${apiKey}&q=${searchTerm}&limit=12`;

  const response = await fetch(endpoint);
  const data = await response.json();

  const images = data.data.map(gif => gif.images.original.url);

  gifContainer.innerHTML = "";

  images.forEach(url => {
    gifContainer.innerHTML += `<img src="${url}" class="col-3 mb-3">`;
  });
});
// testing com
// added extra commit