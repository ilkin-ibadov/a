window.addEventListener("focus", () => {
    console.log("Window focused")
})

window.addEventListener("blur", () => {
    console.log("Window lost focus")
})

window.addEventListener("scroll", () => {
    console.log("Window scrolled")
})

window.addEventListener("orientationchange", () => {
    console.log("Device orientation changed")
})