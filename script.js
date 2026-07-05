const test = document.querySelector("#test")

const bodyContainer = document.querySelector("#gridContainer")

function createGrid(size) {
    const gridContainer = document.createElement("div")
    gridContainer.id = "grid"
    for (let i = 0; i < size; i++) {
        const row = document.createElement("div")
        row.classList.add("row")
        gridContainer.appendChild(row)
        for (let j = 0; j < size; j++) {
            const cell = document.createElement("div")
            row.appendChild(cell)
            cell.classList.add("cell")
            cell.addEventListener("mouseover", () => {
                const red = Math.random() * 255;
                const green = Math.random() * 255;
                const blue = Math.random() * 255;
                cell.style.backgroundColor = `rgb(${red} ${green} ${blue})`
            })
        }
    }
    return gridContainer
}
let grid = createGrid(16)
bodyContainer.appendChild(grid)

const btn = document.querySelector("#changeSize")
btn.addEventListener("click", () => {
    let size = Number(window.prompt("which size? (max = 100)"))
    size = Math.min(size, 100)
    size = Math.max(size, 1)
    let grid = document.querySelector("#grid")
    bodyContainer.removeChild(grid)
    grid=createGrid(size)
    bodyContainer.appendChild(grid)
})