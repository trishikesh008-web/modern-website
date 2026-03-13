document.querySelectorAll('nav a').forEach(link => {

link.addEventListener('click', function(e){

e.preventDefault();

const target = document.querySelector(this.getAttribute("href"));

if(target){

target.scrollIntoView({
behavior:"smooth"
});

}

});

});


// Form submit
const form = document.querySelector("form");

form.addEventListener("submit", function(e){

e.preventDefault();

alert("Message sent successfully!");

form.reset();

});


// Hero button
document.querySelector(".hero .btn").addEventListener("click", function(e){

e.preventDefault();

alert("Welcome! Let's build your website 🚀");

});