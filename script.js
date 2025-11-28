const nextEl = document.getElementById("next");
const prevEl = document.getElementById("prev");
const stepsEl = document.querySelectorAll(".step");
const progressBar = document.getElementById("front-line");



let currentChecked = 1;
nextEl.addEventListener("click", () => {
    currentChecked++;
    prevEl.disabled = false;
    if (currentChecked >= stepsEl.length) {
        currentChecked = stepsEl.length;
        nextEl.disabled = true;
    }

    updateSteps();
})

prevEl.addEventListener("click", () => {
    currentChecked--;
    nextEl.disabled = false;
    if (currentChecked <= 1) {
        currentChecked = 1;
        prevEl.disabled = true;
    }

    updateSteps();
})

function updateSteps() {
    stepsEl.forEach((step, idx) => {
        if (idx < currentChecked) {
            step.classList.add("checked");
            step.innerHTML = `
                <i class="fa-solid fa-check"></i>
                <small>${idx === 0 ? "Start" : idx === stepsEl.length - 1 ? "Final" : ("Step " + idx)}</small>
            `
        } else if (idx >= currentChecked) {
            step.classList.remove("checked");
            step.innerHTML = `
                <i class="fa-solid fa-times"></i>
            `
        }
    })

    const checkedNumber = document.querySelectorAll(".checked");
    progressBar.style.width = ((checkedNumber.length - 1) / (stepsEl.length - 1)) * 100 + "%";
}