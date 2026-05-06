import "./style.css";
import { loadHome } from "./initial-page-load.js";
import { loadMenu } from "./menu.js";
import { loadAbout } from "./about.js";

const content = document.querySelector("#content");
const buttons = document.querySelectorAll("nav button");

const tabModules = {
    home: loadHome,
    menu: loadMenu,
    about: loadAbout
};

function switchTab(tabId) {
    content.innerHTML = "";
    tabModules[tabId]();
}

buttons.forEach(button => {
    button.addEventListener("click", () => {
        switchTab(button.id);
    });
});

loadHome();