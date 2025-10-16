const formId = document.getElementById("itemForm");
const itemList = document.getElementById("itemList");

document.addEventListener("DOMContentLoaded", reloadData());

async function reloadData() {
  const res = await axios.get("/items/get");

  res.data.forEach((obj) => {
    displayItem(obj);
  });
}

async function handleSubmit(event) {
  console.log(event);
  event.preventDefault();

  try {
    const itemName = document.getElementById("itemName").value;
    const description = document.getElementById("description").value;
    const price = document.getElementById("itemPrice").value;
    const quantity = document.getElementById("itemQty").value;

    const itemObj = {
      itemName,
      description,
      price,
      quantity,
    };

    const res = await axios.post("/items/add", itemObj);

    displayItem(res.data);
    formId.reset();
  } catch (error) {
    console.log(error);
  }
}

function displayItem(itemObj) {
  const li = document.createElement("li");
  li.className = "d-flex justify-content-center mt-2 flex-md-row flex-column";

  li.innerHTML = `
         <div class="gap-4 d-flex p-2 me-md-5 ">
          <div class="border-end pe-3"><strong>Item:</strong><span class="item-name"> ${itemObj.itemName}</span></div>
          <div class="border-end pe-3">
            <strong>Description:</strong> ${itemObj.description}
          </div>
          <div class="border-end pe-3"><strong>Price:</strong> ₹${itemObj.price}</div>
          <div class=" pe-3"><strong>Qty:</strong><span class='item-qty'> ${itemObj.quantity}</span></div>
        </div>

          
        <div class=" d-flex gap-3 ms-md-5  mb-2 p-2  w-auto flex-wrap" >
          <button class="btn btn-primary border btn-sm buy-btn" data-value = '1' style="min-width: 100px;">Buy1</button>
          <button class="btn btn-primary  btn-sm buy-btn" data-value = '2' style="min-width: 100px;">Buy2</button>
          <button class="btn btn-success btn-sm buy-btn" data-value = '3' style="min-width: 100px;">Buy3</button>
        </div>
        <hr>
      
        `;

  itemList.appendChild(li);

  handleBuyClick(li, itemObj.id);
}

function handleBuyClick(li, id) {
  li.addEventListener("click", (event) => {
    const btn = event.target.closest(".buy-btn");

    if (!btn) return;

    const qtyElement = li.querySelector(".item-qty");
    const currQuantity = parseInt(qtyElement.textContent);
    const itemName = li.querySelector(".item-name").textContent;

    if (currQuantity === 0) {
      alert(`${itemName} items are empty`);
      return;
    }

    const decrement = btn.dataset.value;

    const newQty = currQuantity - decrement;
    qtyElement.textContent = newQty;
    updateQuantity(id, newQty);
  });
}

async function updateQuantity(id, newQty) {
  try {
    const updatedUser = { quantity: newQty };
    const res = await axios.patch(`/items/update/${id}`, updatedUser);
  } catch (error) {
    console.log(error.message);
  }
}
