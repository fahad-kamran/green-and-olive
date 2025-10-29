// global js file

console.log("%GREEN & OLIVEc", "color: blue; font-size: 20px");
AOS.init();

function loadComponent(id, file) {
    fetch(file)
        .then(res => res.text())
        .then(data => {
            document.getElementById(id).innerHTML = data;
        });
}

// load header & footer
loadComponent("header", "./components/header.html");
loadComponent("footer", "./components/footer.html");


$(document).ready(function () {
    let myOwl = $(".our__key__people");

    myOwl.owlCarousel({
        animateOut: 'slideOutDown',
        animateIn: 'flipInX',
        smartSpeed: 450,
        loop: true,
        margin: 20,
        center: false,
        autoplay: true,
        autoplayTimeout: 3000,
        autoplayHoverPause: true,
        lazyLoad: true,
        merge: false,
        autoWidth: false,
        nav: true,
        dots: true,
        navText: [
            '<i class="fa-solid fa-arrow-left"></i>',
            '<i class="fa-solid fa-arrow-right"></i>'
        ],
        responsive: {
            0: { items: 1 },
            600: { items: 2 },
            1000: { items: 4 }
        }
    });
    // myOwl.on('mousewheel', '.owl-stage', function (e) {
    //     if (e.originalEvent.deltaY > 0) {
    //         myOwl.trigger('next.owl');
    //     } else {
    //         myOwl.trigger('prev.owl');
    //     }
    //     e.preventDefault();
    // });
});
