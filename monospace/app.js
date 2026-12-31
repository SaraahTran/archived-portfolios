$(document).ready(function () {
    // typing animation
    (function ($) {
      $.fn.writeText = function (content) {
        var contentArray = content.split(""),
          current = 0,
          elem = this;
        setInterval(function () {
          if (current < contentArray.length) {
            elem.text(elem.text() + contentArray[current++]);
          }
        }, 80);
      };
    })(jQuery);
  
    // input text for typing animation
    $("#holder").writeText("Web Designer + Front-End Developer");
  
    // initialize wow.js
    new WOW().init();
  
    // Push the body and the nav over by 285px over
    var main = function () {
      $(".fa-bars").click(function () {
        $(".nav-screen").animate(
          {
            right: "0px"
          },
          200
        );
  
        $("body").animate(
          {
            right: "285px"
          },
          200
        );
      });
  
      // Then push them back */
      $(".fa-times").click(function () {
        $(".nav-screen").animate(
          {
            right: "-285px"
          },
          200
        );
  
        $("body").animate(
          {
            right: "0px"
          },
          200
        );
      });
  
      $(".nav-links a").click(function () {
        $(".nav-screen").animate(
          {
            right: "-285px"
          },
          500
        );
  
        $("body").animate(
          {
            right: "0px"
          },
          500
        );
      });
    };
  
    $(document).ready(main);
  
    // initiate full page scroll
  
    $("#fullpage").fullpage({
      scrollBar: true,
      responsiveWidth: 900,
      navigation: true,
      navigationTooltips: ["first", "second", "third", "fourth"],
      anchors: ["first", "second", "third", "fourth"],
      menu: "#myMenu",
      fitToSection: true,
  
      afterLoad: function (anchorLink, index) {
        var loadedSection = $(this);
  
        //using index
        if (index == 1) {
          /* add opacity to arrow */
          $(".fa-chevron-down").each(function () {
            $(this).css("opacity", "1");
          });
          $(".header-links a").each(function () {
            $(this).css("color", "white");
          });
          $(".header-links").css("background-color", "transparent");
        } else if (index != 1) {
          $(".header-links a").each(function () {
            $(this).css("color", "black");
          });
          $(".header-links").css("background-color", "white");
        }
  
        //using index
        if (index == 2) {
          /* animate skill bars */
          $(".skillbar").each(function () {
            $(this)
              .find(".skillbar-bar")
              .animate(
                {
                  width: $(this).attr("data-percent")
                },
                2500
              );
          });
        }
      }
    });

  

  

  
    //ajax form
    $(function () {
      // Get the form.
      var form = $("#ajax-contact");
  
      // Get the messages div.
      var formMessages = $("#form-messages");
  
      // Set up an event listener for the contact form.
      $(form).submit(function (e) {
        // Stop the browser from submitting the form.
        e.preventDefault();
  
        // Serialize the form data.
        var formData = $(form).serialize();
  
        // Submit the form using AJAX.
        $.ajax({
          type: "POST",
          url: $(form).attr("action"),
          data: formData
        })
          .done(function (response) {
            // Make sure that the formMessages div has the 'success' class.
            $(formMessages).removeClass("error");
            $(formMessages).addClass("success");
  
            // Set the message text.
            $(formMessages).text(response);
  
            // Clear the form.
            $("#name").val("");
            $("#email").val("");
            $("#message").val("");
          })
          .fail(function (data) {
            // Make sure that the formMessages div has the 'error' class.
            $(formMessages).removeClass("success");
            $(formMessages).addClass("error");
  
            // Set the message text.
            if (data.responseText !== "") {
              $(formMessages).text(data.responseText);
            } else {
              $(formMessages).text(
                "Oops! An error occured and your message could not be sent."
              );
            }
          });
      });
    });
  });
  

document.addEventListener("DOMContentLoaded", function() {
  var wrap = document.getElementById('wrap');
  var fps = new FullPageScroll(wrap);
  var indicator = document.createElement('div');
  indicator.id = 'indicator';
  var slideIndicators = [];
  fps.slides.forEach(function(slide, index){
    var slideIndicator = document.createElement('div');
    slideIndicator.onclick = function() {
      fps.goToSlide(index);
    }
    if (index === fps.currentSlide) {
      slideIndicator.className = "active";
    }
    indicator.appendChild(slideIndicator);
    slideIndicators.push(slideIndicator);
  });
  document.body.appendChild(indicator);
  fps.onslide = function() {
    slideIndicators.forEach(function(slideIndicator, index) {
      if (index === fps.currentSlide) {
        slideIndicator.className = "active";
      } else {
        slideIndicator.className = "";
      }
    });
  }
});



var $window = $(window);
var $header = $('#header');
var pause;

//function to check if window has scrolled past header
var fixHeader = function() {
  var windowTop = $window.scrollTop();
  var headerHeight = $header.outerHeight();
  if (windowTop > headerHeight * 3) {
    $header.addClass('raise');
    setTimeout(function() {
      $header.removeClass('raise').addClass('fixed');
      if ($window.scrollTop() <= 1) {
        $header.removeClass('fixed raise');
      }
    }, 1000);
  } else {
    $header.removeClass('fixed raise');
  }
};





//on scroll event;
$window.on('scroll', function() {
  clearTimeout(pause);
  pause = setTimeout(fixHeader(), 300);
});


//nav toggle
$('.nav-toggle').on('click', function() {
  $header.toggleClass('opened');
  $('nav').slideToggle();
  return false;
});


//Images
var images = [];
function preload() {
    for (var i = 0; i < arguments.length; i++) {
        images[i] = new Image();
        images[i].src = preload.arguments[i];
    }
}

//-- usage --//
preload(
    "images/current-portfolio.png",
    "images/me-pixel.png",
    "images/dream-cream.png",
    "images/calculator.png"
)


//Button

$( ".button_su_inner" ).mouseenter(function(e) {
   var parentOffset = $(this).offset(); 
  
   var relX = e.pageX - parentOffset.left;
   var relY = e.pageY - parentOffset.top;
   $(this).prev(".su_button_circle").css({"left": relX, "top": relY });
   $(this).prev(".su_button_circle").removeClass("desplode-circle");
   $(this).prev(".su_button_circle").addClass("explode-circle");

});

$( ".button_su_inner" ).mouseleave(function(e) {

     var parentOffset = $(this).offset(); 

     var relX = e.pageX - parentOffset.left;
     var relY = e.pageY - parentOffset.top;
     $(this).prev(".su_button_circle").css({"left": relX, "top": relY });
     $(this).prev(".su_button_circle").removeClass("explode-circle");
     $(this).prev(".su_button_circle").addClass("desplode-circle");

});


var window_height;
var header_height;
var doc_height;
var posTop_s1;
var posBottom_s1;
var posTop_s2;
var posBottom_s2;
$( document ).ready(function() {
    getValues();
});

$(window).scroll(function (event) {
    var scroll = $(window).scrollTop();
  
    
    if(scroll < posTop_s1){
      $('.sticky').removeClass('fixy');
      $('.sticky').removeClass('bottom');
    }
  
    if(scroll > posTop_s1){
      $('.sticky').removeClass('fixy');
      $('.sticky').removeClass('bottom');
      $('#s1 .sticky').addClass('fixy');
    }
    if(scroll > posBottom_s1 ){
      $('.sticky').removeClass('fixy');
      $('.sticky').removeClass('bottom');
      $('#s1 .sticky').addClass('bottom');
      $('.bottom').css({'max-height': window_height+'px'}); 
    }
  
    if(scroll > posTop_s2 && scroll < posBottom_s2){
      $('.sticky').removeClass('fixy');
      $('.sticky').removeClass('bottom');
      $('#s2 .sticky').addClass('fixy');
    }
      
});

function getValues(){
  window_height = $(window).height();
  doc_height = $(document).height();
  header_height = $('header').height(); 
  
  //get heights first
  var height_s1 = $('#s1').height();
  var height_s2 = $('#s2').height();
  
  //get top position second
  posTop_s1 = header_height;  
  posTop_s2 = posTop_s1 + height_s1;
  
  //get bottom position 3rd
  posBottom_s1 = posTop_s2 - header_height;
  posBottom_s2 = doc_height;
}


var rtime;
var timeout = false;
var delta = 200;
$(window).resize(function() {
    rtime = new Date();
    if (timeout === false) {
        timeout = true;
        setTimeout(resizeend, delta);
    }
});

function resizeend() {
    if (new Date() - rtime < delta) {
        setTimeout(resizeend, delta);
    } else {
        timeout = false;
       getValues();
    }               
}









