const parent = document.getElementById("parent");
const body = document.querySelector("body");

parent.addEventListener("click", function(event){
          
    const button = event.target;
    const color = button.id;
    body.style.backgroundColor = color;
});