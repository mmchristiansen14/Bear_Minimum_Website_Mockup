const findBearButton = document.getElementById("add-button");
const bearMapImage = document.getElementById("bear-map-image");
const bearMapBelow = document.querySelector(".bear-map-below");

if (findBearButton && bearMapImage && bearMapBelow) {
    findBearButton.addEventListener("click", () => {
        bearMapImage.src = "map_with_bear (2).png";
        bearMapImage.alt = "Map showing the bear's location";
        bearMapBelow.classList.add("visible");
    });
}
