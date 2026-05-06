export function loadHome() {
const mySectionHero = document.createElement("section")
    const myHeroTextDiv = document.createElement("div");
    const myHeroImageDiv = document.createElement("div")
    const myH1 = document.createElement("h1");
    const myP = document.createElement("p");
    const myButton = document.createElement("button")
    const myImg = document.createElement("img")

    mySectionHero.classList.add("hero");
    myHeroTextDiv.classList.add("hero-text");
    myHeroImageDiv.classList.add("hero-image");

    myH1.textContent = "Fast Food Restaurant";
    myP.textContent = "Doloremque, itaque aperiam facilis rerum, commodi, temporibus sapiente ad mollitia laborum quam quisquam esse error unde.";

    myButton.classList.add("order-btn")
    myButton.textContent = "Order Now"

    myImg.src = "https://images.unsplash.com/photo-1571091718767-18b5b1457add?w=500"
    myImg.alt = "Burger"


    const content = document.querySelector("#content");
    content.appendChild(mySectionHero);

    mySectionHero.append(myHeroTextDiv,myHeroImageDiv)

    myHeroTextDiv.append(myH1, myP, myButton);


    myHeroImageDiv.appendChild(myImg)
}