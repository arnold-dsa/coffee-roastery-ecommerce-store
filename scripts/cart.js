$(document).ready(function() {
  const PLACEHOLDER = "../images/placeholder.svg";

  // loadCart() is defined in script.js and only returns well-formed items
  let cartItems = loadCart();
  renderCart();

  // Every row is built from DOM elements and filled with .text() / .attr().
  // Never paste stored values into an HTML string: they could contain code.
  function renderCart() {
    const $list = $("#cart-items-list");
    $list.empty();
    let total = 0;

    if (cartItems.length === 0) {
      $list.append(
        $("<div class='empty-msg'></div>").append(
          $("<p></p>").text("Your basket is empty. Time for a refill!")
        )
      );
    } else {
      cartItems.forEach((item, index) => {
        total += item.price * item.quantity;

        // Attach the error handler first, then set the source
        const $img = $("<img>")
          .attr("alt", item.name)
          .on("error", function() {
            $(this).off("error").attr("src", PLACEHOLDER);
          })
          .attr("src", item.image || PLACEHOLDER);

        const $info = $('<div class="item-info"></div>')
          .append($("<h4></h4>").text(item.name))
          .append($("<p></p>").text("$" + item.price.toFixed(2)));

        const $controls = $('<div class="qty-controls"></div>')
          .append(qtyButton(index, -1, "fa-minus", "Decrease quantity of " + item.name))
          .append($("<span></span>").text(item.quantity))
          .append(qtyButton(index, 1, "fa-plus", "Increase quantity of " + item.name));

        $list.append(
          $('<div class="cart-item"></div>').append(
            $img,
            $info,
            $('<div class="item-qty"></div>').append($controls)
          )
        );
      });
    }
    $("#subtotal, #final-total").text("$" + total.toFixed(2));
  }

  function qtyButton(index, delta, icon, label) {
    return $('<button type="button" class="qty-btn"></button>')
      .attr({ "data-index": index, "data-delta": delta, "aria-label": label })
      .append($('<i class="fas"></i>').addClass(icon));
  }

  // One click handler for every + and - button (no inline onclick needed)
  $("#cart-items-list").on("click", ".qty-btn", function() {
    changeQty(Number($(this).attr("data-index")), Number($(this).attr("data-delta")));
  });

  // Adding or removing single units
  function changeQty(index, delta) {
    const item = cartItems[index];
    if (!item) return;

    if (delta === -1 && item.quantity <= 1) {
      cartItems.splice(index, 1); // Remove the item entirely at zero
    } else {
      item.quantity = Math.min(item.quantity + delta, 99);
    }

    localStorage.setItem("cart", JSON.stringify(cartItems));
    renderCart();
  }
});