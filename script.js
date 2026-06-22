const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
//Add your code here
  const getSumBtn = document.createElement("button");
getSumBtn.append("Get Total Price");
document.body.appendChild(getSumBtn);

const getSum = () => {
    const prices = document.querySelectorAll(".price");
    
    let total = 0;

    prices.forEach(price => {
        total += Number(price.textContent);
    });

    // create new row
    const table = document.querySelector("table");
    const row = document.createElement("tr");

    const cell = document.createElement("td");
    cell.colSpan = 2;
    cell.textContent = total;

    row.appendChild(cell);
    table.appendChild(row);
};

getSumBtn.addEventListener("click", getSum);
};

getSumBtn.addEventListener("click", getSum);

