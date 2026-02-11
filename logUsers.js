async function importFile() {
    const module = await import("./utils.js")
    module.findSum(3, 6)
}


importFile()