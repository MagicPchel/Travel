// var slideIndex = 1;
// showSlides(slideIndex);

// function plusSlides(n) {
//   showSlides(slideIndex += n);
// }

// function currentSlide(n) {
//   showSlides(slideIndex = n);
// }

// function showSlides(n) {
//   var i;
//   var slides = document.getElementsByClassName("mySlides");
//   if (n > slides.length) {slideIndex = 1}
//   if (n < 1) {slideIndex = slides.length}
//   for (i = 0; i < slides.length; i++) {
//       slides[i].style.display = "none";
//   }
//   slides[slideIndex-1].style.display = "block";
// }

let slider = document.querySelector('.slider');
let sliderImages = document.querySelectorAll('.slider img');
let currentSlide = 0;
let slideInterval = setInterval(nextSlide, 1500);

function nextSlide() {
  currentSlide++;
  if (currentSlide >= sliderImages.length) {
    currentSlide = 0;
  }
  slider.style.transform = `translateX(-${currentSlide}00%)`;
}