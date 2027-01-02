const openBtn = document.getElementById('open-sb-btn')

const navBar = document.getElementById('nav-bar')

const media = window.matchMedia("(width<800px)")

media.addEventListener('change', (e) => updateNavBar(e))

function updateNavBar(e){
  const isMobile = e.matches
  console.log(isMobile)
  if(isMobile){
    navBar.setAttribute('inert', '')
  }
  else{
                              // for desktop
    navBar.removeAttribute('inert')
  }
}


function openSB(){
    navBar.classList.add('show')
    openBtn.setAttribute('aria-expanded', 'true')
    navBar.removeAttribute('inert')
}

function closeSB(){
    navBar.classList.remove('show')
    openBtn.setAttribute('aria-expanded', 'false')
    navBar.setAttribute('inert', '')
}

// ---- Slider ---- //
let currentSlide = 0;
const slides = document.querySelectorAll(".slide");
const dots = document.querySelectorAll(".dot");
const slidesContainer = document.querySelector(".slides");

function showSlide(index) {
  if (!slidesContainer || slides.length === 0) return; // no slider on this page
  if (index < 0) index = slides.length - 1;
  if (index >= slides.length) index = 0;
  currentSlide = index;
  slidesContainer.style.transform = `translateX(-${currentSlide * 100}%)`;
  dots.forEach((dot) => dot.classList.remove("active"));
  dots[currentSlide].classList.add("active");
}

if (slidesContainer && slides.length > 0) {
  setInterval(() => {
    showSlide(currentSlide + 1);
  }, 4000);

  dots.forEach((dot, idx) => {
    dot.addEventListener("click", () => showSlide(idx));
  });
}

// ---- Cart data safety ---- //
// localStorage can be edited by anyone through the browser's DevTools (or by any
// other script running on this site) - never trust what comes out of it.
// loadCart() keeps only items with a sensible shape and drops everything else.
function loadCart() {
  var raw;
  try {
    raw = JSON.parse(localStorage.getItem("cart"));
  } catch (e) {
    return []; // missing, blocked or corrupted
  }
  if (!Array.isArray(raw)) return [];

  var clean = [];
  raw.forEach(function(item) {
    if (!item || typeof item !== "object") return;

    var name = String(item.name || "").trim().slice(0, 100);
    var price = Number(item.price);
    var quantity = parseInt(item.quantity, 10);
    var image = String(item.image || "");

    if (!name) return;
    if (!isFinite(price) || price < 0 || price > 100000) return;
    if (!(quantity >= 1)) return;

    // Only allow pictures from our own images folder
    if (!/^(\.\.\/|\.\/)?images\/(?!.*\.\.)[\w\-.\/]+$/.test(image)) image = "";

    clean.push({
      id: String(item.id || name),
      name: name,
      price: price,
      image: image,
      quantity: Math.min(quantity, 99)
    });
  });
  return clean;
}

// ------Selection Page Scripting -----//

$(document).ready(function() {
  // --- 1. TYPED.JS PLUGIN ---
  if ($('#product-search').length) {
    // A page can set its own suggestions with data-suggestions="one|two|three"
    var suggestions = $('#product-search').attr('data-suggestions');
    new Typed('#product-search', {
      strings: suggestions ? suggestions.split('|') : ['Search for "Dark Roast"...', 'Search for "Chemex"...', 'Find your perfect brew...'],
      typeSpeed: 50,
      backSpeed: 30,
      attr: 'placeholder',
      loop: true
    });
  }

    // --- 2. ISOTOPE PLUGIN (Brew Gear page) ---
  // Only run where the plugin is loaded and there is a grid to filter
  if ($.fn.isotope && $('.grid').length) {
    var $grid = $('.grid').isotope({
      itemSelector: '.card',
      layoutMode: 'fitRows'
    });
    var gearFilter = '*';
    var gearSearch = '';

    // Show only the items that match BOTH the filter button and the search text
    var applyGearFilters = function() {
      $grid.isotope({
        filter: function() {
          var $item = $(this); // inside an Isotope filter, "this" is the card
          var matchesFilter = gearFilter === '*' || $item.is(gearFilter);
          var text = $item.find('.details, .usage-tip').text().toLowerCase();
          var matchesSearch = gearSearch === '' || text.indexOf(gearSearch) !== -1;
          return matchesFilter && matchesSearch;
        }
      });
      $('#no-results').prop('hidden', $grid.data('isotope').filteredItems.length > 0);
    };

    $('.filter-group').on('click', 'button', function() {
      gearFilter = $(this).attr('data-filter');
      $('.filter-group button').removeClass('active');
      $(this).addClass('active');
      applyGearFilters();
    });

    $('#product-search').on('input', function() {
      gearSearch = $.trim($(this).val()).toLowerCase();
      applyGearFilters();
    });
  }

   // --- 2b. CATALOGUE FILTER & SEARCH (Our Coffee page) ---
  var $catalogue = $('.selection-wrapper');
  if ($catalogue.length) {
    var $cards = $catalogue.find('.card');
    var $searchBox = $('#product-search');
    var $noResults = $('#no-results');
    var currentFilter = '*';
    var searchTerm = '';

    // Text each card can be found by: name, description and roast/origin labels
    var categoryLabels = { dark: 'dark roast', medium: 'medium roast', ethiopian: 'ethiopian' };
    var getSearchText = function($card) {
      var labels = [];
      $.each(categoryLabels, function(cls, label) {
        if ($card.hasClass(cls)) labels.push(label);
      });
      return ($card.find('.details').text() + ' ' + labels.join(' ')).toLowerCase();
    };

    var applyCatalogueFilters = function() {
      var visibleCount = 0;
      $cards.each(function() {
        var $card = $(this);
        var matchesFilter = currentFilter === '*' || $card.is(currentFilter);
        var matchesSearch = searchTerm === '' || getSearchText($card).indexOf(searchTerm) !== -1;
        var show = matchesFilter && matchesSearch;
        $card.toggle(show);
        if (show) visibleCount++;
      });
      $noResults.prop('hidden', visibleCount > 0);
    };

    $('.filter-group').on('click', 'button', function() {
      currentFilter = $(this).attr('data-filter');
      $('.filter-group button').removeClass('active');
      $(this).addClass('active');
      applyCatalogueFilters();
    });

    $searchBox.on('input', function() {
      searchTerm = $.trim($(this).val()).toLowerCase();
      applyCatalogueFilters();
    });
  }


  // --- 2c. FORMS (no back end yet) ---
  // Login, register and contact are not connected to a server yet. Stop the browser
  // from reloading the page (which would put what was typed in the address bar) and
  // tell the visitor what is going on instead.
  var formMessages = {
    login: 'Login is not available yet. Accounts are coming soon!',
    register: 'Registration is not available yet. Accounts are coming soon!',
    contact: 'Messaging is not available yet. Please check back soon.'
  };

  $('form[data-form]').on('submit', function(e) {
    e.preventDefault();
    var $form = $(this);
    var message = formMessages[$form.data('form')] || 'This form is not connected yet.';
    var $status = $form.find('.form-status');
    if (!$status.length) {
      $status = $('<p class="form-status" role="status"></p>').appendTo($form);
    }
    $status.text(message);
    this.reset(); // clear everything that was typed, including passwords
  });

  // --- 3. CART LOGIC ---
  let cartItems = loadCart();
  updateCartCount();

  $('.cart-btn').on('click', function() {
    let btn = $(this);
    let card = btn.closest('.card, .gear-card');

    // Capture data from either card type or data-attributes
    let productName = btn.data('name') || card.find('.details span').first().text();
    let rawPrice = btn.data('price') || card.find('.price').text();
    let productImage = btn.data('img') || card.find('img').attr('src');

    // Ensuring price is a clean number (removes $ and letters)
    let cleanPrice = parseFloat(String(rawPrice).replace(/[^\d.]/g, '')) || 0;

    // Visual Feedback
    btn.addClass('btn-click-animate');
    setTimeout(() => btn.removeClass('btn-click-animate'), 100);

    let toast = $("#cart-toast");
      toast.empty()
        .append('<i class="fas fa-coffee"></i> ')
        .append(document.createTextNode(productName + " added!"));
        toast.addClass("show");
    setTimeout(() => toast.removeClass("show"), 3000);

    let product = {
      id: productName,
      name: productName,
      price: cleanPrice,
      image: productImage,
      quantity: 1
    };

    let existing = cartItems.find(item => item.id === product.id);
    if (existing) {
      existing.quantity += 1;
    } else {
      cartItems.push(product);
    }

    localStorage.setItem("cart", JSON.stringify(cartItems));
    updateCartCount();
  });

  function updateCartCount() {
    let total = cartItems.reduce((sum, item) => sum + item.quantity, 0);
    $(".item-count").text(total);
  }

  $('.cart-nav').on('click', function() {
    window.location.href = "cart.html";
  });
});


// Modal Scripting for home page

$(document).ready(function() {

    // Show modal after once
    //if (!sessionStorage.getItem('shownModal')) {
      //  setTimeout(function() {
        //$('#newsletter-modal').fadeIn();
      //}, 1500);
    //}

    
  // For demonstration purposes the function, 
  // Show modal per reload will be used

   setTimeout(function() {
      $('#newsletter-modal').fadeIn();
        console.log("Modal should be visible now"); 
    }, 1500);


    // Close Modal on X click
    $('.close-modal').on('click', function() {
        $('#newsletter-modal').fadeOut();
        sessionStorage.setItem('shownModal', 'true');
    });

    // Close Modal on background click
    $(window).on('click', function(event) {
        if ($(event.target).is('#newsletter-modal')) {
            $('#newsletter-modal').fadeOut();
            sessionStorage.setItem('shownModal', 'true');
        }
    });

    // Handle Form Submission
    $('#modal-form').on('submit', function(e) {
        e.preventDefault();
        alert("Thanks! Check your email for your 15% discount code.");
        $('#newsletter-modal').fadeOut();
        sessionStorage.setItem('shownModal', 'true');
    });
});