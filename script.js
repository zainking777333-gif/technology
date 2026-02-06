const openBtn =
    document.getElementById("openModal1");
const closeBtn =
    document.getElementById("closeModal1");
const overlay =
    document.getElementById("overlay1");

openBtn.onclick = () => {
    overlay.classList.add("active");
};

closeBtn.onclick = () => {
    overlay.classList.remove("active");
};


overlay.onclick = (e) => {
    if (e.target === overlay) {
        overlay.classList.remove("active");
    }
};



