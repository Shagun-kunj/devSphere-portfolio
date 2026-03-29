// // console.log("Script running")

// // document.querySelector('.cross').style.display = 'none';

// // document.querySelector('.hamburger').addEventListener("click", () => {

// //     document.querySelector('.sidebar').classList.toggle('sidebarGo');

// //     if(document.querySelector('.sidebar').classList.contains('sidebarGo')){
// //         document.querySelector('.ham').style.display = 'inline'
// //         document.querySelector('.cross').style.display = 'none'
// //     }
// //     else{
// //         document.querySelector('.ham').style.display = 'none'
// //         setTimeout(() => {
// //             document.querySelector('.cross').style.display = 'inline'
// //         }, 300);
// //     }
// // })
// let sidebar = document.querySelector('.sidebar');
// let ham = document.querySelector('.ham');
// let cross = document.querySelector('.cross');

// document.querySelector('.hamburger').addEventListener("click", () => {

//     sidebar.classList.toggle('sidebarGo');

//     if (sidebar.classList.contains('sidebarGo')) {
//         ham.style.display = 'inline';
//         cross.style.display = 'none';
//     } else {
//         ham.style.display = 'none';
//         setTimeout(() => {
//             cross.style.display = 'inline';
//         }, 300);
//     }
// });
// if (document.querySelector('#element')) {
// var typed = new Typed('#element', {
// strings: ['Web Developer', 'Programmer', 'Problem Solver'],
// typeSpeed: 50,
// backSpeed: 50,
// loop: true
// });
// }

// const toggleBtn = document.getElementById("darkToggle");

// if (!toggleBtn) {
//     console.error("Dark toggle button not found!");
// } else {

//     // load saved mode
//     if (localStorage.getItem("mode") === "dark") {
//         document.body.classList.add("dark-mode");
//         toggleBtn.innerHTML = "☀️";
//     }

//     toggleBtn.addEventListener("click", () => {
//         document.body.classList.toggle("dark-mode");

//         if (document.body.classList.contains("dark-mode")) {
//             localStorage.setItem("mode", "dark");
//             toggleBtn.innerHTML = "☀️";
//         } else {
//             localStorage.setItem("mode", "light");
//             toggleBtn.innerHTML = "🌙";
//         }
//     });
// }
document.addEventListener("DOMContentLoaded", function () {

    console.log("Script running");

    // Hamburger
    document.querySelector('.cross').style.display = 'none';

    document.querySelector('.hamburger').addEventListener("click", () => {
        let sidebar = document.querySelector('.sidebar');
        let ham = document.querySelector('.ham');
        let cross = document.querySelector('.cross');

        sidebar.classList.toggle('sidebarGo');

        if (sidebar.classList.contains('sidebarGo')) {
            ham.style.display = 'inline';
            cross.style.display = 'none';
        } else {
            ham.style.display = 'none';
            setTimeout(() => {
                cross.style.display = 'inline';
            }, 300);
        }
    });

    // Typed safe
    if (document.querySelector('#element')) {
        new Typed('#element', {
            strings: ['Web Developer', 'Programmer', 'Problem Solver'],
            typeSpeed: 50,
            backSpeed: 50,
            loop: true
        });
    }

    // Dark Mode
    const toggleBtn = document.getElementById("darkToggle");

    if (toggleBtn) {
        if (localStorage.getItem("mode") === "dark") {
            document.body.classList.add("dark-mode");
            toggleBtn.innerHTML = "☀️";
        }

        toggleBtn.addEventListener("click", () => {
            document.body.classList.toggle("dark-mode");

            if (document.body.classList.contains("dark-mode")) {
                localStorage.setItem("mode", "dark");
                toggleBtn.innerHTML = "☀️";
            } else {
                localStorage.setItem("mode", "light");
                toggleBtn.innerHTML = "🌙";
            }
        });
    }

});