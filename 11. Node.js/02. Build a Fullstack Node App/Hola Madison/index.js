console.log('connected')
const h1 = document.getElementById('h1')

function helloMadison() {
    h1.textContent = 'Hello Madison!'
}

function myFunction() {
  const h2 = document.getElementById("div");
  let html = "<h1>!hello Again!</h1>";
  h2.insertAdjacentHTML("afterend", html);
}