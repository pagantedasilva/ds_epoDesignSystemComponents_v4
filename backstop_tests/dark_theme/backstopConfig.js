module.exports = {
    "someSharedProperty": "value",
    "scenarios": [{
        "label": "first",
        "url": `${process.env.BASE_URL}/first.html`
    }, {
        "label": "second",
        "url": `${process.env.BASE_URL}/second.html`
    }] 
}