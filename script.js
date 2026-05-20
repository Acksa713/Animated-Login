const snowContainer = document.getElementById("snow-container");

const snowCount = 150;

for(let i = 0; i < snowCount; i++){

    const snow = document.createElement("div");

    snow.classList.add("snow");

    // Random horizontal position
    snow.style.left =
    Math.random() * window.innerWidth + "px";

    // Random snow size
    const size =
    Math.random() * 8 + 2;

    snow.style.width = size + "px";
    snow.style.height = size + "px";

    // Random speed
    snow.style.animationDuration =
    Math.random() * 5 + 5 + "s";

    // Random delay
    snow.style.animationDelay =
    Math.random() * 5 + "s";

    snowContainer.appendChild(snow);
}