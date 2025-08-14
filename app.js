// Select elements
const overlays = document.querySelectorAll(".overlay");
const navLinks = document.querySelectorAll("#navitems a");
const searchInput = document.createElement("input");
const contentBox = document.querySelector(".contentbox");

// ===== 1. Add Search Bar =====
searchInput.type = "text";
searchInput.placeholder = "Search Recipes...";
searchInput.style.margin = "1rem auto";
searchInput.style.padding = "0.5rem";
searchInput.style.width = "50%";
searchInput.style.fontSize = "1rem";
document.querySelector("main").insertBefore(searchInput, contentBox);

// Filter recipes dynamically
searchInput.addEventListener("input", function () {
    let filter = searchInput.value.toLowerCase();
    document.querySelectorAll(".item").forEach(item => {
        let title = item.querySelector(".leftbox h2").innerText.toLowerCase();
        if (title.includes(filter)) {
            item.style.display = "flex";
        } else {
            item.style.display = "none";
        }
    });
});

// ===== 2. Overlay Click Event (Modal) =====
overlays.forEach((overlay, index) => {
    overlay.addEventListener("click", function () {
        let recipeName = this.parentElement.previousElementSibling.querySelector("h2").innerText;
        showModal(recipeName);
    });
});

// Modal Creation
function showModal(recipeName) {
    const modal = document.createElement("div");
    modal.style.position = "fixed";
    modal.style.top = "0";
    modal.style.left = "0";
    modal.style.width = "100vw";
    modal.style.height = "100vh";
    modal.style.background = "rgba(0,0,0,0.7)";
    modal.style.display = "flex";
    modal.style.justifyContent = "center";
    modal.style.alignItems = "center";
    modal.innerHTML = `
        <div style="background:white;padding:2rem;border-radius:10px;text-align:center;width:300px;">
            <h2>${recipeName}</h2>
            <p>Would you like to buy this sweet?</p>
            <button id="buyNow" style="margin-right:1rem;padding:0.5rem 1rem;">Buy Now</button>
            <button id="closeModal" style="padding:0.5rem 1rem;">Close</button>
        </div>
    `;
    document.body.appendChild(modal);

    document.getElementById("closeModal").addEventListener("click", () => modal.remove());
    document.getElementById("buyNow").addEventListener("click", () => {
        alert(`Redirecting to buy ${recipeName}...`);
        modal.remove();
    });
}

// ===== 3. Navigation Highlight =====
navLinks.forEach(link => {
    link.addEventListener("click", function () {
        navLinks.forEach(l => l.style.color = "azure");
        this.style.color = "aqua";
    });
});

// ===== 4. Dark/Light Mode Toggle =====
const modeBtn = document.createElement("button");
modeBtn.innerText = "🌙 Dark Mode";
modeBtn.style.position = "fixed";
modeBtn.style.bottom = "20px";
modeBtn.style.right = "20px";
modeBtn.style.padding = "0.7rem 1rem";
modeBtn.style.border = "none";
modeBtn.style.borderRadius = "5px";
modeBtn.style.background = "#333";
modeBtn.style.color = "white";
modeBtn.style.cursor = "pointer";
document.body.appendChild(modeBtn);

let darkMode = false;
modeBtn.addEventListener("click", () => {
    darkMode = !darkMode;
    document.body.style.background = darkMode ? "#1a1a1a" : "#e2e5e8";
    document.querySelectorAll(".contentbox, .leftbox, .footerbox").forEach(el => {
        el.style.background = darkMode ? "#2e2e2e" : "#ffffff";
        el.style.color = darkMode ? "white" : "black";
    });
    modeBtn.innerText = darkMode ? "☀️ Light Mode" : "🌙 Dark Mode";
});
