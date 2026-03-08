document.querySelectorAll(".page-link").forEach(card => {

card.addEventListener("click", function(){

const page = this.getAttribute("data-page");

document.body.classList.add("fade-out");

setTimeout(() => {

window.location.href = page;

},400);

});

});