document.addEventListener("DOMContentLoaded", function () {

    const thumbs = document.querySelectorAll(".thumb");
    const mainImage = document.getElementById("mainImage");

    thumbs.forEach(thumb => {
        thumb.addEventListener("click", function () {
            mainImage.src = this.src;

            thumbs.forEach(t => t.classList.remove("active"));
            this.classList.add("active");
        });
    });


    const thumb = document.querySelectorAll(".thumb");
    const mainImag = document.getElementById("mainImage");

    if (thumbs.length && mainImag) {
        thumbs.forEach(thumb => {
            thumb.addEventListener("click", function () {
                mainImag.src = this.src;

                thumbs.forEach(t => t.classList.remove("active"));
                this.classList.add("active");
            });
        });
    }

    const expandBtn = document.getElementById("expandImageBtn");

    if (expandBtn && mainImage) {
        expandBtn.addEventListener("click", function () {

            const popup = window.open("", "_blank");

            popup.document.write(`
            <html>
                <head>
                    <title>Image Preview</title>
                    <style>
                        body{
                            margin:0;
                            background:#000;
                            display:flex;
                            justify-content:center;
                            align-items:center;
                            height:100vh;
                            overflow:hidden;
                        }

                        img{
                            max-width:100%;
                            max-height:100%;
                            object-fit:contain;
                            cursor:zoom-out;
                        }
                    </style>
                </head>
                <body>
                    <img src="${mainImage.src}" onclick="window.close()">
                </body>
            </html>
        `);
            popup.document.close();
            const tooltipTriggerList = document.querySelectorAll('[data-bs-toggle="tooltip"]');

            tooltipTriggerList.forEach(function (tooltipTriggerEl) {
                new bootstrap.Tooltip(tooltipTriggerEl);
            });
        });
    }

});


let time = 3600;

function updateCountdown() {
    const h = Math.floor(time / 3600);
    const m = Math.floor((time % 3600) / 60);
    const s = time % 60;

    const countdown = document.getElementById("countdown");

    if (countdown) {
        countdown.innerHTML = `${h}:${m}:${s}`;
    }

    time--;

    if (time >= 0) {
        setTimeout(updateCountdown, 1000);
    }
}

updateCountdown();


const stars = document.querySelectorAll("#ratingStars i");

if (stars.length) {
    stars.forEach((star, index) => {

        star.addEventListener("mouseover", () => {
            stars.forEach((s, i) => {
                if (i >= index) {
                    s.classList.remove("fa-solid");
                    s.classList.add("fa-regular");
                } else {
                    s.classList.remove("fa-regular");
                    s.classList.add("fa-solid");
                }
            });
        });

        star.addEventListener("mouseleave", () => {
            stars.forEach(s => {
                s.classList.remove("fa-regular");
                s.classList.add("fa-solid");
            });
        });

    });
}


const reviewLink = document.querySelector('.review-row a');

if (reviewLink) {
    reviewLink.addEventListener('click', function (e) {
        e.preventDefault();

        const reviewForm = document.getElementById('review-form');

        if (reviewForm) {
            reviewForm.scrollIntoView({
                behavior: 'smooth'
            });
        }
    });
}

document.addEventListener("DOMContentLoaded", function () {
    const track = document.getElementById("sliderTrack");

    if (track) {
        track.innerHTML += track.innerHTML;
    }
});