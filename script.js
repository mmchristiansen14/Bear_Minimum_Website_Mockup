
//bear objects

const bear1 = {
    code: "ab7fv5",
    name: "female1",
    age: "4 years",
    sex: "Female",
    weight: "145 pounds",
    food: "huckleberries",
    photo: "bear1.jpg",
    map: "map1.png",
};

const bear2 = {
    code: "6tzp32",
    name: "female2",
    age: "12 years",
    sex: "Female",
    weight: "210 pounds",
    food: "acorns",
    photo: "bear2.jpg",
    map: "map2.png",
};

const bear3 = {
    code: "cj148n",
    name: "male1",
    age: "2 years",
    sex: "Male",
    weight: "180 pounds",
    food: "eggs",
    photo: "bear3.jpg",
    map: "map3.png",
};

const bear4 = {
    code: "3r57sq",
    name: "Baloo",
    age: "8 years",
    sex: "Male",
    weight: "320 pounds",
    food: "blackberries",
    photo: "bear4.jpg",
    map: "map4.png",
};

const bear5 = {
    code: "h2xu8y",
    name: "Gerard",
    age: "16 years",
    sex: "Male",
    weight: "275 pounds",
    food: "chokeberries",
    photo: "bear5.webp",
    map: "map5.png",
};

const bears = [bear1, bear2, bear3, bear4, bear5];
document.getElementById("add-button").addEventListener("click", searchBear);

function searchBear() {
    const code = document.getElementById("task-input").value;
    const bear = bears.find(b => b.code === code.trim().toLowerCase());
    const results = document.getElementById("bear-results");

    if (bear) {

        document.querySelector(".bear-map").style.display = "block";

        document.getElementById("bear-name").textContent = bear.name;
        document.getElementById("bear-age").textContent = bear.age;
        document.getElementById("bear-sex").textContent = bear.sex;
        document.getElementById("bear-weight").textContent = bear.weight;
        document.getElementById("bear-food").textContent = bear.food;

        document.getElementById("bear-photo").src = bear.photo;
        document.getElementById("bear-map-image").src = bear.map;

        results.textContent = "";
    } else {

        document.querySelector(".bear-map").style.display = "none";

        results.textContent = "Invalid code. Please try again.";
    }
}
