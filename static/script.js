let myModal = document.getElementById("myModal");
let openModal = document.getElementById("openModal");
let closeModal = document.getElementById("closeModal");


openModal.addEventListener("click", function(){
    myModal.style.display = "block";
})

closeModal.addEventListener("click", function(){
    myModal.style.display = "none";
})