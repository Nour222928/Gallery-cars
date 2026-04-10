onload=function(){

    const protectedLinks = document.querySelectorAll(' a.protected');

  protectedLinks.forEach(link => {
    link.addEventListener('click', function(event) {
      event.preventDefault(); 
      alert("PLEASE LOG IN FIRST"); 
    });
  });






const images = ["a.jpg", "d.jpg", "b.jpg"]; 
let current = 0;

const mainImage = document.getElementById("mainImage");

mainImage.addEventListener("mouseenter", () => {
  
  current++;
  if(current >= images.length) 
    current = 0;
  mainImage.src = images[current];
});

}