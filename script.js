

let project = document.querySelector(".projects");



window.addEventListener("scroll", () => {

if (project.getBoundingClientRect().top < window.innerHeight - 200){

project.classList.add("show")

}


});


let leftdetail = document.querySelector(".leftDetail")

window.addEventListener("scroll", () => {

if (leftdetail.getBoundingClientRect().top < window.innerHeight - 200){

leftdetail.classList.add("show")

}


});

let rightdetail = document.querySelector(".rightDetail p")

window.addEventListener("scroll", () => {

    if(rightdetail.getBoundingClientRect().top < window.innerHeight - 200){
        rightdetail.classList.add("show")
    }

})



let rightBtn = document.querySelector(".rightDetail a")

window.addEventListener("scroll", () => {

    if(rightBtn.getBoundingClientRect().top < window.innerHeight - 200){
        rightBtn.classList.add("show")
    }

})


// const img = document.querySelector(".image-side img");

// window.addEventListener("scroll", () => {

// // if(img.getBoundingClientRect().top < window.innerHeight - 200)
// {

// img.classList.add("show")


// }

// });



const cards = document.querySelectorAll(".infContact,.infExp,.core");

window.addEventListener("scroll", () => {

cards.forEach(card => {
    
if(card.getBoundingClientRect().top < window.innerHeight - 200){

card.classList.add("show")

}

});


})




const services = document.querySelectorAll(".service");

services.forEach(service => {

    const button = service.querySelector(".service-btn");

    button.addEventListener("click", () => {

        service.classList.toggle("active");

    });

});

services.forEach(service => {

    window.addEventListener("scroll", () => {

        if(service.getBoundingClientRect().top < window.innerHeight - 100){
            service.classList.add("show");
        }

    });

});




const menuBtn = document.querySelector(".menuBtn");
const navBar = document.querySelector(".navBar");

menuBtn.addEventListener("click", () => {
    navBar.classList.toggle("open");
});



















const carding = document.querySelectorAll(".videoCard");
const track = document.getElementById("videos");
let current = 0;

function showVideo() {

    carding.forEach(card => {
        card.classList.remove("active", "side");
    });

    carding[current].classList.add("active");

    if (carding[current - 1]) {
        carding[current - 1].classList.add("side");
    }
    if (carding[current + 1]) {
        carding[current + 1].classList.add("side");
    }

    const cardWidth = carding[current].offsetWidth; 
    const gap = 25;
    const viewport = document.querySelector(".slider-viewport").offsetWidth;

    const move = (viewport - cardWidth) / 2;

    track.style.transform =
        `translateX(${move - current * (cardWidth + gap)}px)`;
}



document.getElementById("next").onclick = () => {
    if (current < carding.length - 1) { 
        current++;
        showVideo();
    }
};

document.getElementById("prev").onclick = () => {
    if (current > 0) {
        current--;
        showVideo();
    }
};


showVideo();


window.addEventListener("resize", showVideo);















// function showShort() {

//     document.getElementById("shortVideos").style.display = "block";
//     document.getElementById("longVideos").style.display = "none";

//     document.getElementById("shortBtn").classList.add("active");
//     document.getElementById("longBtn").classList.remove("active");

// }


// function showLong() {

//     document.getElementById("shortVideos").style.display = "none";
//     document.getElementById("longVideos").style.display = "block";

//     document.getElementById("longBtn").classList.add("active");
//     document.getElementById("shortBtn").classList.remove("active");

// }