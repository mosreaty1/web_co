/*
|-----------------------------------------------------
| Template  AdviCore - Multipage Business & Consultant HTML Template
| Author: Themesfamily
| Developer: Themesfamily
| Version: 1.0.0
|-----------------------------------------------------
|-----------------------------------------------------
*/
/***************************************************
==================== JS ======================
****************************************************
01. GSAP Preloader
	-- Back to Top
02. ATTACHMENT IMAGE JS
03.	STICKY HEADER JS
04. MOBILE MENU 
05. SCROLL MENU
06. BACK TO TOP
07. START COUNTER
08. LIGHTCASE JS
09. MAILCHAMP JS
10. START PARTNER JS 
11. MARQUEE JS 
12. START GALLERY JS  
13. START CLIENT JS 
14. START NICE SELECT JS
15. START JARALLAX JS
16. START TEAM JS
17. START BLOG LIST SLIDER JS
****************************************************/

(function ($) {
    "use strict";
	
	// ----------------------------------------------------------------------------------
    // 01. GSAP Preloader
    // ----------------------------------------------------------------------------------
	function initPreloader() {
		/*--------------------------------------------------------------
		PRELOADER JS
		--------------------------------------------------------------*/
		$(window).on('load', function () {

			// Check GSAP exists
			if (typeof gsap === "undefined") {
				console.warn("GSAP not loaded!");
				return;
			}

			const tl = gsap.timeline();
			const svg = $("#loader");

			// Check all required elements exist before animation
			const hasLoader = $(".loader-inner .loaded").length > 0;
			const hasPreloader = $(".preloader").length > 0;

			if (hasLoader && hasPreloader && svg.length > 0) {

				tl.to(".loader-inner .loaded", {
					delay: 1,
					y: -50,
					opacity: 0,
					duration: 0.5
				})

				.to(svg[0], {
					duration: 0.6,
					attr: { d: "M0 502S175 272 500 272s500 230 500 230V0H0Z" },
					ease: "power1.inOut"
				})

				.to(svg[0], {
					duration: 0.6,
					attr: { d: "M0 2S175 1 500 1s500 1 500 1V0H0Z" },
					ease: "power1.inOut"
				})

				.to(".preloader", {
					y: window.innerHeight,
					duration: 1,
					ease: "power2.inOut",
				})

				.to(".preloader", {
					display: "none",
					zIndex: -1
				});

			} else {
				console.warn("Preloader elements missing, animation skipped.");
			}

		});

		/*--------------------------------------------------------------
		PRELOADER JS
		--------------------------------------------------------------*/
	}
	initPreloader();
       
	// Back to Top (Short Version)
	function initBackTop() {
		const $wrap = $("#back_to_top");
		const $txt = $("#scroll_to_top");

		if (!$wrap.length) return;

		const update = () => {
		const doc = document.documentElement;
		const top = doc.scrollTop;
		const max = doc.scrollHeight - doc.clientHeight;
		const val = Math.round((top / max) * 100);

		$wrap
		  .css("background", `conic-gradient(var(--atf-thm-color) ${val}%, var(--atf-thm-white) ${val}%)`)
		  .toggleClass("active", top > 100);

		$txt.html(val < 96 ? `${val}%` : '<i class="fa-light fa-long-arrow-up"></i>');
		};

		$(window).on("scroll load", update);

		$wrap.on("click", () => {
		document.documentElement.scrollTo({ top: 0, behavior: "smooth" });
		});
	}
	initBackTop();
	/*--------------------------------------------------------------
	 HEADER SEACRCH JS
	--------------------------------------------------------------*/
	$('.atf-searching-btn').on('click', function(){
		$('.atf-searching-area').addClass('active');
	});

	 $('.atf-searching-close-btn').on('click', function(){
		$('.atf-searching-area').removeClass('active');
	  });
	/*--------------------------------------------------------------
	02.	ATTACHMENT IMAGE JS
	--------------------------------------------------------------*/
    var bg = $(".atf_attach_bg");
    bg.css("background-image", function () {
        var attach = "url(" + $(this).data("background") + ")";
        return attach;
    });
    /*--------------------------------------------------------------
	03.	STICKY HEADER JS
	--------------------------------------------------------------*/
    $(window).on("scroll", function () {
        var scroll = $(window).scrollTop();
        if (scroll < 100) {
				$(".atf-sticky-header").removeClass("atf-sticky-active");
			} else {
				$('.atf-sticky-header').addClass('atf-sticky-active');
			}
    });
	$(window).on("scroll", function () {
        var scroll = $(window).scrollTop();
        if (scroll < 400) {
				$(".atf-sticky-header.atf-style2").removeClass("atf-sticky-active");
			} else {
				$('.atf-sticky-header.atf-style2').addClass('atf-sticky-active');
			}
    });

    /*--------------------------------------------------------------
	04.	MOBILE MENU 
	--------------------------------------------------------------*/
    var atfHamburger = $(".atf-mobile-menu-active > ul").clone();
    var atfHamburgerMenu = $(".atf-hamburger-menu nav");
    atfHamburgerMenu.append(atfHamburger);
    if ($(atfHamburgerMenu).find(".sub-menu").length != 0) {
        $(atfHamburgerMenu).find(".sub-menu").parent().append('<button class="atf-menu-close"><i class="fas fa-chevron-right"></i></button>');
    }

    var atfSidebarMenu = $(".atf-hamburger-menu nav > ul > li button.atf-menu-close, .atf-hamburger-menu nav > ul li.menu-item-children > a, .atf-hamburger-menu nav > ul > li.atf-nav-item > a");
    $(atfSidebarMenu).on("click", function (e) {
        console.log(e);
        e.preventDefault();
        if (!$(this).parent().hasClass("active")) {
            $(this).parent().addClass("active");
            $(this).siblings(".sub-menu").slideDown();
        } else {
            $(this).siblings(".sub-menu").slideUp();
            $(this).parent().removeClass("active");
        }
    });
	
    // Hamburger open/close
	$(".atf-hamburger-toogle").on("click", function () {
		$(".atf-hamburger").addClass("atf-hamburger-open");
		$(".atf-hamburger-overlay").addClass("atf-hamburger-overlay-open");
		$("body").addClass("menu-open");
	});

	$(".atf-hamburger-close-toggle, .atf-hamburger-overlay").on("click", function () {
		$(".atf-hamburger").removeClass("atf-hamburger-open");
		$(".atf-hamburger-overlay").removeClass("atf-hamburger-overlay-open");
		$("body").removeClass("menu-open");
	});

	// Make Hamburger independently scrollable
	$(".atf-hamburger").on('wheel touchmove', function(e){
		e.stopPropagation(); // prevent Lenis from blocking
	});
	// Make Hamburger Onepage scrollable
	$(".atf-hamburger-menu nav > ul.atf-onepage-menu li a").on("click", function () {
        $(".atf-hamburger").removeClass("atf-hamburger-open");
        $(".atf-hamburger-overlay").removeClass("atf-hamburger-overlay-open");
    });

    /*--------------------------------------------------------------
	05.	SCROLL MENU
	--------------------------------------------------------------*/
    function scrollPage() {
        $(".atf-onepage-menu li a").on('click',function () {
            $(".atf-onepage-menu li a.active").removeClass("active");
            $(this).addClass("active");

            $("html, body")
                .stop()
                .animate(
                    {
                        scrollTop: $($(this).attr("href")).offset().top - 100,
                    },
                    300
                );
            return false;
        });
    }
    scrollPage();
	
    /*--------------------------------------------------------------
	06.	BACK TO TOP
	--------------------------------------------------------------*/
	$(window).scroll(function() {
		if ($(this).scrollTop() >= 100) {
			$('#back_to_top').addClass('active');
			$('.back_to_top').addClass('affix');
		} else {
			$('#back_to_top').removeClass('active');
			$('.back_to_top').removeClass('affix');
		}
	});

	/* --------------------------------------------------------
	07. START COUNTER
	--------------------------------------------------------- */
	$('.counter-number').counterUp({
		delay: 15,
		time: 2000
	});
    /* --------------------------------------------------------
	08.	LIGHTCASE JS
	--------------------------------------------------------- */
   const $lightcaseLinks = $("a[data-rel^=lightcase]");

	$lightcaseLinks.off('click.lightcase');

	$lightcaseLinks.lightcase({
		transition: "elastic",
		swipe: true,
		maxWidth: 1170,
		maxHeight: 600,
	});
   /* --------------------------------------------------------
	09. MAILCHAMP JS
	--------------------------------------------------------- */
	$("#mc-form").ajaxChimp({
		url: "https://themesfamily.us22.list-manage.com/subscribe/post?u=e056d9c3aeb53b20aff997467&amp;id=e307d7e1b8&amp;f_id=0012cee1f0",
		/* Replace Your AjaxChimp Subscription Link */
	});

	/* --------------------------------------------------------
	10. START PARTNER JS 
		--------------------------------------------------------- */
	var swiper = new Swiper(".atf__partner_slider_active", {
		slidesPerView: 5, // default for large screens
		spaceBetween: 30,
		autoplay: false,
		freeMode: true,
		loop: true,
		pagination: {
			el: ".swiper-pagination",
			clickable: true,
		},
		breakpoints: {
			1024: { // large screens
				slidesPerView: 5,
			},
			768: { // medium screens
				slidesPerView: 3,
			},
			480: { // small screens
				slidesPerView: 2,
			},
			320: { // small screens
				slidesPerView: 1,
			}
		}
	});

	/* --------------------------------------------------------
	END PARTNER JS 
	--------------------------------------------------------- */
	/* --------------------------------------------------------
	11. MARQUEE JS 
	--------------------------------------------------------- */	
	$('#marqueeLeft').marquee({
		speed: 70,     
		gap: 50,
		delayBeforeStart: 0,
		direction: 'left',
		duplicated: true,
		pauseOnHover: true
	});

	/* --------------------------------------------------------
	12. START GALLERY JS 
	--------------------------------------------------------- */
	var swiper = new Swiper(".gallery", {
		effect: "coverflow",
		grabCursor: true,
		autoplay: false,
		centeredSlides: true,
		slidesPerView: "auto", // default
		spaceBetween: 30,       // default
		loop: true,   
		coverflowEffect: {
			rotate: 50,
			stretch: 0,
			depth: 100,
			modifier: 4,
			slideShadows: false
		},
		pagination: {
			el: ".swiper-pagination",
			clickable: true,
		},
	});

	
	/* --------------------------------------------------------
	13. START CLIENT JS 
	--------------------------------------------------------- */
	var swiper = new Swiper(".client", {
	  effect: "cards",
	  grabCursor: true,
	  autoplay:false,
	  loop: true,
	});

	/* --------------------------------------------------------
	14.	START NICE SELECT JS
	--------------------------------------------------------- */
		$('select').niceSelect();	
	/* --------------------------------------------------------
	15.	START JARALLAX JS
	--------------------------------------------------------- */
	$('.jarallax').jarallax({
	  speed: 0.5,
	});
	/* --------------------------------------------------------
	16.	START TEAM JS
	--------------------------------------------------------- */
    // Function to handle the click/touch event
    $('.team-trigger').on('click touchstart', function(e) {
        e.preventDefault(); // Prevent default link action
        e.stopPropagation(); // Stop event from bubbling up

        const memberId = $(this).data('member-trigger');
        const $overlay = $('.social-icons-overlay[data-member="' + memberId + '"]');

        // Close all other overlays
        $('.social-icons-overlay').not($overlay).removeClass('active');

        // Toggle the active state of the clicked overlay
        $overlay.toggleClass('active');
    });

    // Close the overlay when clicking anywhere else on the document body
    $(document).on('click touchstart', function() {
        $('.social-icons-overlay').removeClass('active');
    });
    
    // Stop click event on overlay itself from closing it
    $('.social-icons-overlay').on('click touchstart', function(e) {
        e.stopPropagation();
    });
	/* --------------------------------------------------------
	17.	START BLOG LIST SLIDER JS
	--------------------------------------------------------- */
	var swiper = new Swiper(".blog_list_slider", {
      navigation: {
        nextEl: ".swiper-button-next",
        prevEl: ".swiper-button-prev",
      },
    });

	
})(jQuery);







