$(document).ready(function() {
  let cartItems = JSON.parse(localStorage.getItem("cart")) || [];
  renderCart();

  function renderCart() {
    let list = $("#cart-items-list");
    list.empty();
    let total = 0;

    if (cartItems.length === 0) {
      list.html("<div class='empty-msg'><p>Your basket is empty. Time for a refill!</p></div>");
    } else {
      cartItems.forEach((item, index) => {
        // Ensures price is treated as a number for math
        let itemPrice = parseFloat(item.price) || 0;
        total += itemPrice * item.quantity;
        
        list.append(`
          <div class="cart-item">
            <img src="${item.image}" alt="${item.name}" onerror="this.onerror=null;this.src='../images/placeholder.svg'">
            <div class="item-info">
              <h4>${item.name}</h4>
              <p>$${itemPrice.toFixed(2)}</p>
            </div>
            <div class="item-qty">
              <div class="qty-controls">
                <button onclick="changeQty(${index}, -1)"><i class="fas fa-minus"></i></button>
                <span>${item.quantity}</span>
                <button onclick="changeQty(${index}, 1)"><i class="fas fa-plus"></i></button>
              </div>
            </div>
          </div>
        `);
      });
    }
    $("#subtotal, #final-total").text(`$${total.toFixed(2)}`);
  }

  //adding or removing single units
  window.changeQty = function(index, delta) {
    if (delta === -1 && cartItems[index].quantity <= 1) {
      cartItems.splice(index, 1); // Remove item entirely if quantity hits zero
    } else {
      cartItems[index].quantity += delta;
    }
    
    localStorage.setItem("cart", JSON.stringify(cartItems));
    renderCart();
  };
});
