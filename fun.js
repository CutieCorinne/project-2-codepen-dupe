$(document).ready(function() {    const headerElem = $('header');
    const navMenu = $('#nav-menu');
    const navToggle = $('#nav-toggle');
    const logo = $('#logo');

    navToggle.on('click', function() {
        navMenu.css('right', '0');
    });

    $('#close-flyout').on('click', function() {
        navMenu.css('right', '-100%');
    });
    $(document).on('click', function(e) {
        const target = $(e.target);
        if (!(target.closest('#nav-toggle').length > 0 || target.closest('#nav-menu').length > 0)) {
            navMenu.css('right', '-100%');
        }
    });

    if ($('#properties-slider').length) {
        $('#properties-slider').slick({
            slidesToShow: 3,
            slidesToScroll: 1,
            prevArrow: '<a href="#" class="slick-arrow slick-prev">previous</a>',
            nextArrow: '<a href="#" class="slick-arrow slick-next">next</a>',
            responsive: [
                {
                    breakpoint: 1100,
                    settings: {
                        slidesToShow: 2,
                        slidesToScroll: 1,
                        infinite: true
                    }
                },
                {
                    breakpoint: 767,
                    settings: {
                        slidesToShow: 1,
                        slidesToScroll: 1,
                        infinite: true
                    }
                }
            ]
        });
    }
        if ($('#testimonials-slider').length) {
        $('#testimonials-slider').slick({
            infinite: true,
            slidesToShow: 1,
            slidesToScroll: 1,
            prevArrow: '<a href="#" class="slick-arrow slick-prev"><</a>',
            nextArrow: '<a href="#" class="slick-arrow slick-next">></a>'
        });
    }
    function updateHeader() {
        const scrollTop = $(window).scrollTop();
        
        if (scrollTop > 0) {
            navMenu.addClass('is-sticky');
            logo.css('color', '#000');
            headerElem.css('background', '#fff');
            navToggle.css('border-color', '#000');
            navToggle.find('.strip').css('background-color', '#000');
        } else {
            navMenu.removeClass('is-sticky');
            logo.css('color', '#fff');
            headerElem.css('background', 'transparent');
            navToggle.css('border-color', '#fff');
            navToggle.find('.strip').css('background-color', '#fff');
        }

        headerElem.css(
            scrollTop >= 200 
                ? {'padding': '0.5rem', 'box-shadow': '0 -4px 10px 1px #999'} 
                : {'padding': '1rem 0', 'box-shadow': 'none'}
        );
    }

    $(window).on('scroll', updateHeader);
    updateHeader();

    $('#form-container form').on('submit', function(e) {
        e.preventDefault();
        const name = $('#name').val();
        const email = $('#email').val();
        const message = $('#message').val();

        if (!name || !email || !message) {
            alert('Please fill in all required fields');
            return;
        }

        alert('Thanks for your message! We\'ll get back to you soon.');
        this.reset();
    });

    $('#subscribe-container').on('submit', function(e) {
        e.preventDefault();
        const email = $(this).find('input[type="text"]').val();

        if (!email) {
            alert('Please enter your email address');
            return;
        }

        alert('Thanks for subscribing to our newsletter!');
        this.reset();
    });

    // Smooth scroll for navigation links
    $('nav a[href^="#"]').on('click', function(e) {
        e.preventDefault();
        const href = $(this).attr('href');
        if (href === '#about') {
            // Scroll to top for About
            $('html, body').animate({ scrollTop: 0 }, 1000);
            navMenu.css('right', '-100%');
            return;
        }
        const target = $(this.hash);
        if (target.length) {
            $('html, body').animate({
                scrollTop: target.offset().top - 70
            }, 1000);
            navMenu.css('right', '-100%');
        }
    });
});
