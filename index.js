// Add a button on the top of the screen that will send the user a popup asking for the number of squares per side for the new grid. Once entered, the existing grid should be removed, and a new grid should be generated in the same total space as before (e.g., 960px wide) so that you’ve got a new sketch pad.
// Tip: Set the limit for the user input to a maximum of 100. A larger number of squares results in more computer resources being used, potentially causing delays, freezing, or crashing that we want to prevent.
// Check out prompts.
// You should be able to enter 64 and have a brand new 64x64 grid pop up without changing the total amount of pixels used.


const gridContainer = document.getElementById("grid-container")

function createDivGrid(num) {
    let divArr = new Array(num * num).fill("")

    divArr.forEach(item => {
        let size = 100 / num
        item = document.createElement("div")
        item.style.width = `${size}%`
        item.style.height = `${size}%`
        item.style.border = "1px solid black"
        item.setAttribute("class", "etch-div")

        item.addEventListener("mouseover", () => {
            item.style.backgroundColor = "black"
        })



        gridContainer.appendChild(item)
    })

}


const promptBtn = document.getElementById("prompt-btn")
    promptBtn.addEventListener("click", () => {
    let userInput = window.prompt("Shows your Grid-Row-Length (1-100): ")
    if(userInput > 100 || userInput < 1 || isNaN(userInput)){
        alert("Gib eine gültige Zahl zwischen 1 und 100 ein")
    } else {
        createDivGrid(userInput)
    }
})

const cleanBtn = document.getElementById("clean-btn")
cleanBtn.addEventListener("click", () => {
    let divs = document.querySelectorAll(".etch-div")
    divs.forEach(item => item.style.backgroundColor = "white")
})

