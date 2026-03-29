const input = document.getElementById("textInput");
const displayBtn = document.getElementById("displayBtn");
const bgBtn = document.getElementById("bgBtn");
const displayArea = document.getElementById("displayArea");
const tableBody = document.getElementById("tableBody");
const count = document.getElementById("count");

let bgColors = ["lightblue", "lightgreen", "lightcoral"];
let bgIndex = 0;
let addCount = 0;
for (let i = 1; i <= 5; i++) {console.log(i);}
displayBtn.addEventListener("click", () => {
    const value = input.value.trim();
    if (value === "") {
    alert("入力値が空です。");
    return;}
    displayArea.textContent = value;
    displayArea.classList.toggle("highlight");  
    addRow(value); 
    input.value = "";});
    
bgBtn.addEventListener("click", () => {
    document.body.style.backgroundColor = bgColors[bgIndex];
    bgIndex = (bgIndex + 1) % bgColors.length;});  

    function addRow(text) {
        addCount++;
        count.textContent = addCount;
        const tr = document.createElement("tr");
        const td1 = document.createElement("td");
        td1.textContent = text;     
        const td2 = document.createElement("td");
        const delBtn = document.createElement("button");
        delBtn.textContent = "削除";
        delBtn.onclick = () => {tr.remove();
        addCount--;
        count.textContent = addCount;
        if (addCount < 3) {
            displayBtn.style.display = "inline";
        }
        };     
        td2.appendChild(delBtn);
        tr.appendChild(td1);
        tr.appendChild(td2);
        tableBody.appendChild(tr);
        if (addCount >= 3) {
        displayBtn.style.display = "none";
        }
        while (tableBody.children.length > 3) {
        tableBody.removeChild(tableBody.firstChild);
        }}