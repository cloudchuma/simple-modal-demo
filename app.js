// select modal-btn,modal-overlay,close-btn
// listen for click events on modal-btn and close-btn
// when user clicks modal-btn add .open-modal to modal-overlay
// when user clicks close-btn remove .open-modal from modal-overlay

const modalBtn = document.querySelector(".modal-btn");
const modal = document.querySelector(".modal-overlay");
const closeBtn = document.querySelector(".close-btn");

modalBtn.addEventListener("click", function () {
    modal.classList.add("open-modal");
})
closeBtn.addEventListener("click", function () {
    modal.classList.remove("open-modal");
})
// my extra - Toggle by clicking overlay (click outside modal to close)
modal.addEventListener("click", function (e) {
    if (e.target === modal) modal.classList.remove("open-modal");
});
// escape key to close
window.addEventListener("keydown", (e) => {
    if (e.key === "Escape") modal.classList.remove("open-modal");
});

