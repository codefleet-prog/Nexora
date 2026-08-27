document.addEventListener("DOMContentLoaded", (event) => {
    // Lock scroll during loading
    document.body.style.overflow = "hidden";
    
    // Set initial GSAP states immediately so elements are hidden/positioned
    gsap.set("#hero-iphone-2 img", { y: "-25vh", scale: 0.7 });
    gsap.set("#hero-iphone-3 img", { y: "100vh", scale: 0.9 }); 
    gsap.set("#about-section-2-left", { autoAlpha: 0, x: -50 }); 
    gsap.set("#about-section-2-right", { autoAlpha: 0, x: 50 }); 
    gsap.set("#hero-iphone-4 img", { y: "100vh", scale: 0.9 }); 
    gsap.set("#about-section-3", { autoAlpha: 0, x: -50 }); 
    gsap.set("#sell-title", { autoAlpha: 0, x: 50 });
    gsap.set("#sell-form", { autoAlpha: 0, x: 50 });
    gsap.set("#contact-info-left", { autoAlpha: 0, x: -50 });
    gsap.set("#contact-info-right", { autoAlpha: 0, x: 50 });

    const loader = document.getElementById("loader");
    
    // Simulate loading time
    setTimeout(() => {
        loader.classList.add("exit");
        
        // Wait for the curtain transition to finish
        setTimeout(() => {
            document.body.style.overflow = ""; // Unlock scroll
            document.body.classList.add("loaded");
            initGSAP();
        }, 800);
    }, 2500);
});

function initGSAP() {
    // Initialize GSAP ScrollTrigger and ScrollToPlugin
    gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: "#scroll-sequence",
            start: "top top", 
            end: "+=8500", // Increased scroll duration for more sequences
            scrub: 1, 
            pin: true, 
            anticipatePin: 1
        }
    });

    // (Initial states have been moved to DOMContentLoaded to prevent flashing)
    
    // Only target the hero section's echoes to prevent hiding the contact section's echoes
    const echos = [
        ".hero-background-text .echo-5", 
        ".hero-background-text .echo-4", 
        ".hero-background-text .echo-3", 
        ".hero-background-text .echo-2", 
        ".hero-background-text .echo-1"
    ];

    // Initial entrance animations
    gsap.fromTo(".hero-desc", 
        { opacity: 0, y: 10 }, 
        { opacity: 1, y: 0, duration: 0.8, delay: 2.2, ease: "power1.out" }
    );

    // 1. iPhone 1 moves up and shrinks significantly
    // We animate the img inside to avoid conflicting with the CSS entrance animation on the wrapper
    tl.to("#hero-iphone img", { y: "-25vh", scale: 0.7, duration: 2, ease: "power1.inOut" }, 0);

    // 2. iPhone 1 slides out left, Echos collapse, and Main text slides out right
    // Using a label 'slideOut' to synchronize these events
    tl.addLabel("slideOut")
      .to("#hero-iphone img", { x: "-120vw", duration: 2, ease: "power2.in" }, "slideOut")
      .to(".left-desc", { x: "-120vw", duration: 2, ease: "power2.in" }, "slideOut") // Left text slides left
      .to(echos, { height: 0, opacity: 0, duration: 1.5, stagger: 0.2, ease: "power2.out" }, "slideOut")
      // Main text and right text slide out right (120vw)
      .to(".hero-background-text", { x: "120vw", duration: 2, ease: "power2.in" }, "slideOut+=0.2")
      .to(".right-desc", { x: "120vw", duration: 2, ease: "power2.in" }, "slideOut+=0.2"); 

    // 5. iPhone 2 enters left, and the large RÓLUNK title fades in
    tl.addLabel("enter")
      .to("#hero-iphone-2", { x: "-20vw", duration: 2.0, ease: "power3.out" }, "enter") // Stops left of center
      .fromTo("#about-title", { y: "-50px", autoAlpha: 0 }, { autoAlpha: 1, y: 0, duration: 2.0, ease: "power3.out" }, "enter")

    // 6. Text content enters slightly later, overlapping with the iPhone growing
    tl.addLabel("textContent")
      .to("#about-section-1", { autoAlpha: 1, x: 0, duration: 1.5, ease: "power2.out" }, "textContent")
      .to("#hero-iphone-2 img", { y: "-10vh", scale: 0.9, duration: 1.5, ease: "power2.inOut" }, "textContent");

    // PAUSE: Add empty scrolling space so the user can read the first "About" section
    tl.addLabel("readAbout1");
    tl.to({}, { duration: 2.5 });

    // 7. iPhone 2 anticipates up slightly, then shoots down out of screen. About 1 exits.
    tl.addLabel("exit2")
      .to("#hero-iphone-2 img", { y: "-15vh", scale: 0.85, duration: 0.5, ease: "power1.out" }, "exit2")
      .to("#hero-iphone-2 img", { y: "100vh", duration: 1.5, ease: "power2.in" }, "exit2+=0.5")
      .to("#about-section-1", { autoAlpha: 0, y: -50, duration: 1.0, ease: "power2.in" }, "exit2+=0.5");

    // 8. iPhone 3 shoots up to the exact position, About text 2 enters
    tl.addLabel("enter3", "-=0.2") // Start slightly before iPhone 2 is completely gone
      .to("#hero-iphone-3 img", { y: "-10vh", scale: 0.9, duration: 2.0, ease: "power3.out" }, "enter3")
      .to("#about-section-2-left", { autoAlpha: 1, x: 0, duration: 2.0, ease: "power3.out" }, "enter3")
      .to("#about-section-2-right", { autoAlpha: 1, x: 0, duration: 2.0, ease: "power3.out" }, "enter3");

    // PAUSE: Add empty scrolling space so the user can read the second "About" section
    tl.addLabel("readAbout2");
    tl.to({}, { duration: 2.5 });

    // 9. iPhone 3 anticipates up slightly, then shoots down out of screen. About 2 exits.
    tl.addLabel("exit3")
      .to("#hero-iphone-3 img", { y: "-15vh", scale: 0.85, duration: 0.5, ease: "power1.out" }, "exit3")
      .to("#hero-iphone-3 img", { y: "100vh", duration: 1.5, ease: "power2.in" }, "exit3+=0.5")
      .to("#about-section-2-left", { autoAlpha: 0, x: -50, duration: 1.0, ease: "power2.in" }, "exit3+=0.5")
      .to("#about-section-2-right", { autoAlpha: 0, x: 50, duration: 1.0, ease: "power2.in" }, "exit3+=0.5");

    // 10. iPhone 4 shoots up to the right side, About text 3 enters on the left
    tl.addLabel("enter4", "-=0.2") // Start slightly before iPhone 3 is completely gone
      .to("#hero-iphone-4 img", { y: "-10vh", scale: 0.9, duration: 2.0, ease: "power3.out" }, "enter4")
      .to("#about-section-3", { autoAlpha: 1, x: 0, duration: 2.0, ease: "power3.out" }, "enter4");

    // PAUSE: Add empty scrolling space so the user can read the third "About" section
    tl.to({}, { duration: 2.5 });

    // 11. Transition to "Sell" section
    // About Title moves right and fades out, About text 3 moves left and fades out.
    tl.addLabel("toSell")
      .to("#about-title", { x: "20vw", autoAlpha: 0, duration: 3.5, ease: "power2.inOut" }, "toSell")
      .to("#about-section-3", { x: "-50vw", autoAlpha: 0, duration: 3.5, ease: "power2.inOut" }, "toSell")
      // iPhone 4 moves to the left side, remains large, positioned higher
      .to("#hero-iphone-4", { x: "-25vw", duration: 3.5, ease: "power2.inOut" }, "toSell")
      .to("#hero-iphone-4 img", { scale: 0.7, y: "-35vh", duration: 3.5, ease: "power2.inOut" }, "toSell")
      // Cross-fade the images
      .to("#hero-iphone-4 .iphone-new", { autoAlpha: 0, duration: 3.5, ease: "power2.inOut" }, "toSell")
      .to("#hero-iphone-4 .iphone-used", { autoAlpha: 1, duration: 3.5, ease: "power2.inOut" }, "toSell");

    // 12. Sell elements slide in sequentially
    tl.addLabel("enterSellTitle", "-=1.0")
      .to("#sell-title", { autoAlpha: 1, x: 0, duration: 2.0, ease: "power3.out" }, "enterSellTitle")
      .addLabel("enterSellForm", "-=0.5")
      .to("#sell-form", { autoAlpha: 1, x: 0, duration: 2.0, ease: "power3.out" }, "enterSellForm");

    // PAUSE: Add empty scrolling space for Sell section
    tl.addLabel("readSell");
    tl.to({}, { duration: 2.5 });

    // 13. Transition to "Contact" section
    // Eladok phone slides out left, Eladok title & form slide out right
    tl.addLabel("exitSell")
      .to("#hero-iphone-4", { x: "-100vw", duration: 3.5, ease: "power2.inOut" }, "exitSell")
      .to("#sell-title", { x: "100vw", duration: 3.5, ease: "power2.inOut" }, "exitSell")
      .to("#sell-form", { x: "100vw", duration: 3.5, ease: "power2.inOut" }, "exitSell+=0.2")
      // Reset original iPhone position so it can come up from the bottom
      .set("#hero-iphone img", { x: 0, y: "100vh", scale: 1 }, "exitSell");

    // 14. Contact section elements enter
    tl.addLabel("enterContact", "-=1.5")
      .to("#hero-iphone img", { y: 0, duration: 2.5, ease: "power3.out" }, "enterContact")
      .to(".contact-background-text", { autoAlpha: 1, duration: 2.0, ease: "power2.inOut" }, "enterContact")
      .to("#contact-info-left", { autoAlpha: 1, x: 0, duration: 2.0, ease: "power3.out" }, "enterContact+=0.5")
      .to("#contact-info-right", { autoAlpha: 1, x: 0, duration: 2.0, ease: "power3.out" }, "enterContact+=0.5");

    // PAUSE: Add empty scrolling space for Contact section to allow reading
    tl.to({}, { duration: 3.0 });

    // Nav links smooth scroll mapping to GSAP timeline labels
    const navMap = {
        '#hero': 0,
        '#about': 'readAbout1',
        '#buy': 'readAbout2',
        '#sell': 'readSell',
        '#contact': 'max'
    };

    document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            let scrollPos = 0;
            
            if (targetId === '#hero') {
                scrollPos = 0;
            } else if (targetId === '#contact') {
                scrollPos = "max";
            } else if (navMap[targetId]) {
                // Get exact pixel position from GSAP timeline label
                scrollPos = tl.scrollTrigger.labelToScroll(navMap[targetId]);
            }

            // Elegant smooth scroll via ScrollToPlugin
            gsap.to(window, {
                scrollTo: scrollPos,
                duration: 2.5, // Total duration of the automated scroll
                ease: "power2.inOut" // Starts slowly, accelerates, then ends slowly
            });

            document.querySelectorAll('nav a').forEach(a => a.classList.remove('active'));
            this.classList.add('active');
        });
    });
}
