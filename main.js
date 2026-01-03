/*button rechercher */
let searchForm = document.getElementById('form');
let btn = document.querySelector('#search-btn');
let rechercher = false;

btn.addEventListener('click', () => {
    if (rechercher) {
        searchForm.style.display = "none";
        rechercher = false;
    } else {
        searchForm.style.display = "block";
        rechercher = true;
    }
});
/*header Mobile*/