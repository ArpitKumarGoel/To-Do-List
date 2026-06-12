let currentSlide=0;
let slides=document.querySelectorAll(".slide");
let prevBtn=document.querySelector(".prev");
let nextBtn=document.querySelector(".next");
function next(){
    let nextSlide=(currentSlide+1)%slides.length;
    slides[currentSlide].style.display="none";
    slides[nextSlide].style.display="block";
    currentSlide=nextSlide;
}
nextBtn.addEventListener("click",next)
prevBtn.addEventListener("click",function(){
    let prevSlide=(currentSlide-1+slides.length)%slides.length;
    slides[currentSlide].style.display="none";
    currentSlide=prevSlide;
    slides[prevSlide].style.display="block";
});
setInterval(next, 2000);