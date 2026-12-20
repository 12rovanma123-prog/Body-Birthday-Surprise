// ===================================
// 1. Photos
// ===================================

let currentPhoto = 0;

let photos = [
    {
        image: "photos/photo1.jpg",
        title: "Beautiful Memory ❤️",
        description: "A moment worth remembering."
    },
    {
        image: "photos/photo2.jpg",
        title: "Another Special Moment ✨",
        description: "Some moments stay forever."
    },
    {
        image: "photos/photo3.jpg",
        title: "A Lovely Memory 💕",
        description: "Every memory has its own magic."
    }
];


// ===================================
// 2. Start Surprise
// ===================================

function startSurprise() {

    document.getElementById("welcome").classList.add("hidden");

    const countdown = document.getElementById("countdown");
    const countNumber = document.getElementById("countNumber");
    const countText = document.getElementById("countText");

    countdown.classList.remove("hidden");

    let number = 3;

    countNumber.textContent = number;
    countText.textContent = "Get Ready! ❤️";

    let timer = setInterval(function () {

        number--;

        if (number > 0) {

            countNumber.textContent = number;

        } else {

            clearInterval(timer);

            countNumber.textContent = "🎉";
            countText.textContent = "Happy Birthday!";

            setTimeout(function () {

                countdown.classList.add("hidden");

                document.getElementById("birthday")
                    .classList.remove("hidden");

            }, 1000);
        }

    }, 1000);
}


// ===================================
// 3. Show Birthday Message
// ===================================

function showMessage() {

    document.getElementById("birthday").classList.add("hidden");

    document.getElementById("message")
        .classList.remove("hidden");

}


// ===================================
// 4. Show Birthday Cake
// ===================================

function showCake() {

    document.getElementById("message").classList.add("hidden");

    document.getElementById("cakeScreen")
        .classList.remove("hidden");

    createHearts();

}


// ===================================
// 5. Blow Candles
// ===================================

function blowCandles() {

    const flames = document.querySelectorAll(".flame");

    flames.forEach(function (flame) {

        flame.style.display = "none";

    });

    const blowButton = document.getElementById("blowButton");

    blowButton.disabled = true;
    blowButton.textContent = "Candles Blown! 🎉";

    const wishMessage = document.getElementById("wishMessage");

    wishMessage.classList.remove("hidden");

    createHearts();

    setTimeout(function () {

        document.getElementById("cakeScreen")
            .classList.add("hidden");

        document.getElementById("gallery")
            .classList.remove("hidden");

        currentPhoto = 0;

        showPhoto();

    }, 2500);

}


// ===================================
// 6. Show Photos
// ===================================

function showPhoto() {

    const galleryImage = document.getElementById("galleryImage");

    const placeholder = document.getElementById("photoPlaceholder");

    const photoTitle = document.getElementById("photoTitle");

    const photoDescription =
        document.getElementById("photoDescription");

    const photoCounter = document.getElementById("photoCounter");

    if (photos.length === 0) {
        return;
    }

    const photo = photos[currentPhoto];

    photoTitle.textContent = photo.title;

    photoDescription.textContent = photo.description;

    photoCounter.textContent =
        `Photo ${currentPhoto + 1} of ${photos.length}`;

    galleryImage.style.display = "none";

    placeholder.style.display = "flex";

    galleryImage.onload = function () {

        placeholder.style.display = "none";

        galleryImage.style.display = "block";

    };

    galleryImage.onerror = function () {

        galleryImage.style.display = "none";

        placeholder.style.display = "flex";

        console.error("Image not found:", photo.image);

    };

    galleryImage.src = photo.image;

}


// ===================================
// 7. Next Photo
// ===================================

function nextPhoto() {

    currentPhoto++;

    if (currentPhoto >= photos.length) {

        currentPhoto = 0;

    }

    showPhoto();

}


// ===================================
// 8. Previous Photo
// ===================================

function previousPhoto() {

    currentPhoto--;

    if (currentPhoto < 0) {

        currentPhoto = photos.length - 1;

    }

    showPhoto();

}


// ===================================
// 9. Final Surprise
// ===================================

function finalSurprise() {

    document.getElementById("gallery")
        .classList.add("hidden");

    document.getElementById("finalScreen")
        .classList.remove("hidden");

    createHearts();

}


// ===================================
// 10. Create Floating Hearts
// ===================================

function createHearts() {

    const hearts = ["❤️", "💕", "💖", "💗", "💓"];

    for (let i = 0; i < 15; i++) {

        const heart = document.createElement("div");

        heart.classList.add("heart");

        heart.textContent =
            hearts[Math.floor(Math.random() * hearts.length)];

        heart.style.left = Math.random() * 100 + "vw";

        heart.style.animationDuration =
            (3 + Math.random() * 3) + "s";

        heart.style.fontSize =
            (15 + Math.random() * 25) + "px";

        document.body.appendChild(heart);

        setTimeout(function () {

            heart.remove();

        }, 6000);

    }

}


function checkPassword() {

    const password = document.getElementById("passwordInput").value;

    if (password === "body") {

        document.getElementById("passwordScreen")
            .classList.add("hidden");

        document.getElementById("welcome")
            .classList.remove("hidden");

    } else {

        document.getElementById("passwordError").textContent =
            "Wrong password! Try again ❤️";

    }

}