const output = document.getElementById('jsonOutput');
const apiBase = 'http://localhost:3000';

// converts JSON message into a string
function showJSON(data) {
  output.textContent = JSON.stringify(data, null, 2);
}

// fetches info from url 
async function handleFetch(url, options) {
  try {
    const res = await fetch(url, options);
    const text = await res.text();
    try {
      // Try parsing JSON
      const data = JSON.parse(text);
      showJSON(data);
    } catch {
      // If not JSON, show as text
      showJSON({ status: res.status, data: text });
    }
  } catch (err) {
    showJSON({ error: err.message });
  }
}

// CREATE
document.getElementById('createProduct').addEventListener('submit', e => {
  e.preventDefault();

  //getElementByID().value pulls the value that was entered in the field, as per the id in HTML 
  //assigns this value to a constant
  const ProductName = document.getElementById('createProductName').value;
  const Price = document.getElementById('createPrice').value;
  const StoreID = document.getElementById('createStoreID').value;
  const StoreName = document.getElementById('createStoreName').value;

  //posts the information that was entered in the frontend
  handleFetch(`${apiBase}/products`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productName: ProductName, price: Price, storeID: StoreID, storeName: StoreName })
  });

});

// READ
// pulls data based of object id 
document.getElementById('getProduct').addEventListener('submit', e => {
  e.preventDefault();
  const id = document.getElementById('getProductID').value;
  handleFetch(`${apiBase}/products/${id}`);
});

// UPDATE
document.getElementById('updateProduct').addEventListener('submit', e => {
  e.preventDefault();
  const id = document.getElementById('updateProductID').value;
  const ProductName = document.getElementById('updateProductName').value;
  const Price = document.getElementById('updatePrice').value;
  const StoreID = document.getElementById('updateStoreID').value;
  const StoreName = document.getElementById('updateStoreName').value;

  handleFetch(`${apiBase}/products/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ productName: ProductName, price: Price, storeID: StoreID, storeName: StoreName })
  });

});

// DELETE
document.getElementById('deleteProduct').addEventListener('submit', e => {
  e.preventDefault();
  const id = document.getElementById('deleteProductID').value;
  handleFetch(`${apiBase}/products/${id}`, { method: 'DELETE' });
});