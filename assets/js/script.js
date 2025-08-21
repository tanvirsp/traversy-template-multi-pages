$(document).ready(function(){

  



  $(window).on('scroll', function(){
    var scroll = $(window).scrollTop();
    if(scroll < 120){
      $("#sticky-header").removeClass("sticky-menu");
      $("#header-fixed-height").removeClass("active-height");
    } else {
      $("#sticky-header").addClass("sticky-menu");
      $("#header-fixed-height").addClass("active-height");
    }
  });



    //Banner slider JS
  $('.banner-slider').slick({
    dots: false,
    infinite: true,
    arrows: false,
    speed: 700,
    slidesToShow: 1,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    prevArrow: '<i class="fa-solid arrow arrow-left fa-chevron-left"></i>',
    nextArrow: '<i class="fa-solid arrow arrow-right fa-chevron-right"></i>',
   
  }).slickAnimation();





  //Brands slider JS
  $('.brands-slider').slick({
    dots: true,
    infinite: true,
    arrows: false,
    speed: 500,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    prevArrow: '<i class="fa-solid arrow arrow-left fa-chevron-left"></i>',
    nextArrow: '<i class="fa-solid arrow arrow-right fa-chevron-right"></i>',
    responsive: [
      {
        breakpoint: 1200,
        settings: {
          slidesToShow: 4,
        }
      },
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 3,
        }
      },
      {
        breakpoint: 576,
        settings: {
          slidesToShow: 2,
        }
      },
    ]
  });



  //Country slider JS
  $('.country-slider').slick({
    dots: true,
    infinite: true,
    arrows: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1, 
    centerPadding: '70px',
    prevArrow: '<i class="fa-solid arrow arrow-left fa-chevron-left"></i>',
    nextArrow: '<i class="fa-solid arrow arrow-right fa-chevron-right"></i>',
    responsive: [
      {
        breakpoint: 992,
        settings: {
          slidesToShow: 2,
        }
      },
      {
        breakpoint: 768,
        settings: {
          slidesToShow: 1,
        }
      }
      
    ]
  });





  //Back to top JS
  let btn = $(".scroll-to-top");
  $(window).on('scroll', function(){
    btn.toggleClass("show", $(window).scrollTop() > 300);
  });

  btn.click(function(e){
    e.preventDefault();
    if(navigator.userAgent.toLowerCase().indexOf('firefox') > -1){
      $("html").animate({
        scrollTop: 0,
      },1000);
    } else {
      $("html, body").animate({
        scrollTop: 0,
      }, 0);
    }
  });



});




//blog slider
 var swiper = new Swiper(".blogSlider", {
    slidesPerView: 3,
    spaceBetween: 30,
    // autoplay: {
    //     delay: 2500,
    //     disableOnInteraction: false,
    // },
    navigation: {
        nextEl: ".blog-next",
        prevEl: ".blog-prev",
    },
    pagination: {
      el: ".swiper-pagination",
      clickable: true,
    },
  });



  //Video popup
  $('.video-link').magnificPopup({
    type:'iframe',
    iframe: {
      markup: '<div class="mfp-iframe-scaler">'+
                '<div class="mfp-close"></div>'+
                '<iframe class="mfp-iframe" frameborder="0" allowfullscreen></iframe>'+
              '</div>', 
      patterns: {
        youtube: {
          index: 'youtube.com/',
          id: 'v=', 
          src: '//www.youtube.com/embed/%id%?autoplay=1' 
        },
      },
      srcAction: 'iframe_src', 
    }
  });