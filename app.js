$(document).ready(function () {
    $('.my-slider').owlCarousel({
        loop: true,
        margin: 15,
        nav: true,
        dots: true,
        autoplay: true,
        autoplayTimeout: 3000,
        responsive: {
            0: {
                items: 1
            },
            600: {
                items: 2
            },
            1000: {
                items: 3
            }
        }
    });
});

//modal
let Open = document.getElementById("Cart");
let Close = document.getElementById("cancel");
let Modal = document.getElementById("modal");

function ModalOpen() {
    Modal.classList.add("show")
}
function ModalClose() {
    Modal.classList.remove("show")
}

Open.addEventListener("click" , ModalOpen)
Close.addEventListener("click" , ModalClose)


/*COUNTER*/
let count = 1;

function Counter() {
    document.getElementById("count").innerHTML = count;
}

function Increase() {
    count++;
    Counter()
}

function Decrease() {
    count--;
    if (count <= 1) {
        count = 1
    }
    Counter()
}

/*PRODUCT DESCRIPTION*/
let btnOpen = document.getElementById("Open");
let btnClose = document.getElementById("Close");
let text = document.getElementById("text");

function ShowDescription() {
    text.classList.add("show")
}   
function HideDescription() {
    text.classList.remove("show")
}

btnOpen.addEventListener("click" , ShowDescription)
btnClose.addEventListener("click" , HideDescription)
