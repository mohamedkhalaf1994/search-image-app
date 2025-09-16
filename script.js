const accesskey = "69vQDGAbQUf9LTJkZ1IKvPu_5LJj0gAC8PKE4snul5E";
const inputFild = document.getElementById("search-input");
const searchBtn = document.getElementById("search-button");
const formEl = document.querySelector("form");
const searchResults = document.querySelector(".search-results");
const showMoreBtn = document.getElementById("show-more-btn");
let inputData = "";
let page = 1;

async function getShearchResult(){

     inputData = inputFild.value;
    const url = `https://api.unsplash.com/search/photos?page=${page}&query=${inputData}&client_id=${accesskey}`;
    const respone = await fetch(url);
    const data = await respone.json();
    const results = data.results;

    if(page === 1){

        searchResults.innerHTML = "";
    }

results.map((result)=>{

    const imageGroup = document.createElement("div");
    imageGroup.classList.add("search-result");
    const image = document.createElement("img");
    image.src = result.urls.small;
    image.alt = result.alt_description;
    const imageLink = document.createElement("a");
    imageLink.href = result.links.html;
    imageLink.target = "_blank";
    imageLink.textContent = result.alt_description;
    imageGroup.appendChild(image);
    imageGroup.appendChild(imageLink);
    searchResults.appendChild(imageGroup);
    
})

    page++;

    if(page > 1){

        
        showMoreBtn.style.display = "block";
    }

}

formEl.addEventListener("submit", (event)=>{

    event.preventDefault();
    page = 1;
    getShearchResult();
    

})

showMoreBtn.addEventListener("click", ()=>{

getShearchResult();

});


