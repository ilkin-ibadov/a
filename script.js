import "./first.js"

document.addEventListener("wheel", (e) => {
    console.log(`Mouse wheel scrolled: ${e.deltaY}`)
})

document.addEventListener("scroll", (e) => {
    console.log("Document scrolled")
})

window.addEventListener("resize", () => {
    console.log(`Window resized to: ${window.innerWidth}x${window.innerHeight}`)
})

window.addEventListener("load", () => {
    console.log("Window loaded")
})

window.addEventListener("beforeunload", (e) => {
    e.preventDefault()
    e.returnValue = ''
    console.log("Window about to unload")
})

window.addEventListener("unload", () => {
    console.log("Window unloaded")
})

import "./second.js"
