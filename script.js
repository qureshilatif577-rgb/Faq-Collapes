const toggles = document.querySelectorAll(".toggle")

toggles.forEach(toggle => {
    toggle.addEventListener("click", () => {
        toggle.parentNode.classList.toggle("active")
        console.log(toggle.parentNode)
        console.log(" btn is clicked")
    })
});


// const btn = document.querySelectorAll(".toggle")
// const faq = document.querySelectorAll(".faq")

// btn.forEach(btn => {
//     btn.addEventListener("click", () => {
//         faq.forEach(faq=>{
//             faq.classList.toggle("active")
//         })
//     })
// })