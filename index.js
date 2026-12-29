// Extra credit
// Transform the behavior of a square when interacting with the mouse by introducing a series of modifications.

// Rather than squares being the same color throughout the grid, randomize the squares’ RGB values with each interaction.
// Additionally, implement a progressive darkening effect where each interaction darkens the square by 10%. The goal is to achieve a fully black (or completely colored) square in only ten interactions.
// Hint: The opacity CSS property is useful here. To learn how to use it, check this MDN docs article about the opacity CSS property.


// setting up the grid-container and a function to create a flexible div-grid. Adding an EventListener to all divs to listen for a mouseover

const gridContainer = document.getElementById("grid-container")

function createDivGrid(num) {
    gridContainer.innerHTML = ""
    let divArr = new Array(num * num).fill("")

    divArr.forEach(item => {
        let size = 100 / num
        item = document.createElement("div")
        item.style.width = `${size}%`
        item.style.height = `${size}%`
        item.style.border = "1px solid black"
        item.setAttribute("class", "etch-div")

        item.addEventListener("mouseover", (e) => colorGridDivs(e))



        gridContainer.appendChild(item)
    })

}

// creating random colors for every div

function getRandomRGB() {
    const r = Math.floor(Math.random() * 256)
    const g = Math.floor(Math.random() * 256)
    const b = Math.floor(Math.random() * 256)

    return `rgb(${r}, ${g}, ${b})`
}


// creating a function to darken the divs on every mouseover

function colorGridDivs(event) {
    let currentOpacity = Number(event.target.style.opacity)

    if (currentOpacity < 1) {
        currentOpacity += 0.1
        event.target.style.opacity = currentOpacity
    }

    event.target.style.backgroundColor = getRandomRGB()
    
}


// allowing the customer to build a grid on a specific user-input. checking the validation of the input and calling an alert if wrong. creating the grid if valid.

const promptBtn = document.getElementById("prompt-btn")
    promptBtn.addEventListener("click", () => {
    let userInput = window.prompt("Shows your Grid-Row-Length (1-100): ")
    if(userInput > 100 || userInput < 1 || isNaN(userInput)){
        alert("Gib eine gültige Zahl zwischen 1 und 100 ein")
    } else {
        createDivGrid(userInput)
    }
})

// allowing the user to reset the grid and cleaning it from all color

const cleanBtn = document.getElementById("clean-btn")
cleanBtn.addEventListener("click", () => {
    let divs = document.querySelectorAll(".etch-div")
    divs.forEach(item => {
        item.style.backgroundColor = "white"
        item.style.opacity = ""
    })
})

