let count = 0;
let intervalid;

let display = document.querySelector("#display");

function start() {
    count = 0;
    display.textContent = count;
}
function decrease() {
    count--;
    display.textContent = count;
}
funtion reset() {
    count = 0;
    display.textContent = count;
}
function start() {
if (!intervalid) return;
    intervalid = setInterval(() => {
        count++;
        display.textContent = count;
    }, 1000);

    }
    function stop() {
        clearInterval(intervalid);
        intervalid = null;
    }
    function getlocalData() {
        fetch('data.json"')
        .then(response => response.json())
        .then(data => {

      document.querySelector("#localData").innerText=
      JSON.stringify(data);
      
      function getAPIData() {
        fetch('https://jsonplaceholder.typicode.com/todos/1')
        .then(response => response.json())
        document.querySelector("#apiData").innerText=
        JSON.stringify(data);
      }

