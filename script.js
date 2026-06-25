const getSumBtn = document.createElement("button");

getSumBtn.textContent = "Get Total Price";

document.body.appendChild(getSumBtn);

function getSum() {
  const prices = document.querySelectorAll(".price");

  let total = 0;

  prices.forEach((price) => {
    total += Number(price.textContent);
  });

  const table = document.querySelector("table");

  // Remove previous total row if button is clicked again
  const oldRow = document.getElementById("total-row");
  if (oldRow) {
    oldRow.remove();
  }

  const row = document.createElement("tr");
  row.id = "total-row";

  const cell = document.createElement("td");
  cell.colSpan = 2;
  cell.textContent = total;

  row.appendChild(cell);
  table.appendChild(row);
}

getSumBtn.addEventListener("click", getSum);