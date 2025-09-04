let searchInput = document.getElementById("searchInput");
let recipes = [];

getMeals("pizza");

function getMeals(meal) {
  let myHttp = new XMLHttpRequest();
  myHttp.open("GET", `https://forkify-api.herokuapp.com/api/search?q=${meal}`);
  myHttp.send();
  myHttp.responseType = "json";
  myHttp.addEventListener("load", function () {
    if (myHttp.status >= 200 && myHttp.status < 300) {
      document.querySelector(".alert-danger").classList.add("d-none");
      recipes = myHttp.response.recipes;
      displayData();
      //   console.log(recipes);
    } else {
      let errorMsg = myHttp.response;
      document.querySelector(".alert-danger").innerHTML = errorMsg.error;
      document.querySelector(".alert-danger").classList.remove("d-none");
    }
  });
}

function displayData() {
  let box = "";
  for (let i = 0; i < recipes.length; i++) {
    box += `
        <div class="col-md-3">
            <div class="inner shadow-lg rounded">
              <img class="w-100" src="${recipes[i].image_url}" alt="${recipes[i].title}" />
              <h2 class="p-3 text-truncate">${recipes[i].title}</h2>
            </div>
          </div>
        `;
  }
  document.getElementById("myRow").innerHTML = box;
}

searchInput.addEventListener("input", function () {
  getMeals(searchInput.value);
});
