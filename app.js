const dishName = document.querySelector('.dishName');
const dishType = document.querySelector('.type');
const dishPrice = document.querySelector('.price');
const tableBody = document.querySelector('.table-body');
const filterInput = document.getElementById('filter-input');

function addMenu() {
  if (!dishName.value || !dishType.value || !dishPrice.value) {
    alert('Please fill all the fields');
    return;
  }

  const newRow = `
    <tr>
      <td class="foodName">${dishName.value}</td>
      <td>${dishType.value}</td>
      <td class="foodPrice">$${dishPrice.value}</td>
    </tr>
  `;
  tableBody.innerHTML += newRow;

  dishName.value = '';
  dishType.value = '';
  dishPrice.value = '';
}

function filterMenu() {
  const names = document.getElementsByClassName('foodName');
  const prices = document.getElementsByClassName('foodPrice');
  const filterValue = filterInput.value.toLowerCase();

  for (let i = 0; i < names.length; i++) {
    const nameMatch = names[i].innerText.toLowerCase().includes(filterValue);
    const priceMatch = prices[i].innerText.includes(filterValue);

    names[i].parentElement.style.display = nameMatch || priceMatch ? '' : 'none';
  }
}
