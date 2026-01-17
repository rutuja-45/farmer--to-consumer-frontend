// Select elements
let searchform = document.querySelector('.search-form');
let shoppingCart = document.querySelector('.shopping-cart');
let loginform = document.querySelector('.login-form');
let navbar = document.querySelector('.navbar');

// Toggle active class for search form
document.querySelector('#search-btn').onclick = () => {
    searchform.classList.toggle('active');
    shoppingCart.classList.remove('active');
    loginform.classList.remove('active');
    navbar.classList.remove('active');
}

// Toggle active class for shopping cart
document.querySelector('#shopping-btn').onclick = () => {
    shoppingCart.classList.toggle('active');
    searchform.classList.remove('active');
    loginform.classList.remove('active');
    navbar.classList.remove('active');
}

// Toggle active class for login form
document.querySelector('#user-btn').onclick = () => {
    loginform.classList.toggle('active');
    shoppingCart.classList.remove('active');
    searchform.classList.remove('active');
    navbar.classList.remove('active');
}

// Toggle navbar on menu button click
document.querySelector('#menu-btn').onclick = () => {
    navbar.classList.toggle('active');
}

// Close all forms and cart on scroll
window.onscroll = () => {
    searchform.classList.remove('active');
    shoppingCart.classList.remove('active');
    loginform.classList.remove('active');
    navbar.classList.remove('active');
}




var swiper = new Swiper(".product-slider", {
   loop:true,
    spaceBetween: 20,
    autoplay:{
        delay: 7500,
        disableOnInteraction: false,
    },
     
    breakpoints: {
      0: {
        slidesPerView: 1,
        
      },
      768: {
        slidesPerView: 2,
       
      },
      1020: {
        slidesPerView: 3,
        
      },
    },
  });