export function loadMenu() {
    const content = document.querySelector("#content");

    const menuContainer = document.createElement("div");
    menuContainer.classList.add("menu-section");

    const title = document.createElement("h1");
    title.textContent = "Our Menu";
    title.classList.add("page-title");

    const grid = document.createElement("div");
    grid.classList.add("menu-grid");

    const createItem = (name, price, desc) => {
        const itemDiv = document.createElement("div");
        itemDiv.classList.add("menu-item");

        const h3 = document.createElement("h3");
        h3.textContent = name;

        const p = document.createElement("p");
        p.textContent = desc;

        const span = document.createElement("span");
        span.textContent = price;

        itemDiv.append(h3, p, span);
        return itemDiv;
    };

    grid.append(
        createItem("Double Burger", "$ 12.00", "Two 160g patties, cheddar cheese, and crispy bacon."),
        createItem("Supreme Fries", "$ 8.00", "Crispy fries topped with our special house sauce."),
        createItem("Party Combo", "$ 30.00", "3 Burgers, 2 fries, and a 2L soda.")
    );

    menuContainer.append(title, grid);
    content.appendChild(menuContainer);
}