export function loadAbout() {
    const content = document.querySelector("#content");

    const aboutDiv = document.createElement("div");
    aboutDiv.classList.add("about-section");

    const title = document.createElement("h1");
    title.textContent = "About Us";
    title.classList.add("page-title");

    const story = document.createElement("div");
    story.classList.add("about-content");
    story.innerHTML = `
        <p>Founded in 2020, our restaurant was born from a passion for authentic flavors and fast, quality service.</p>
        <p>We use only fresh, locally sourced ingredients to ensure every burger tells a story of quality.</p>
        <div class="info-box">
            <p>📍 Location: 123 Burger Street - Downtown</p>
            <p>📞 Phone: (55) 55555-4444</p>
            <p>⏰ Hours: Mon to Sun, 6pm - 11pm</p>
        </div>
    `;

    aboutDiv.append(title, story);
    content.appendChild(aboutDiv);
}