document.addEventListener("DOMContentLoaded", () => {

    gsap.registerPlugin(ScrollTrigger);

    
    // *****      HEADLINE FIX ******// 

    const headline = document.getElementById("headline");

    if (headline && !headline.dataset.split) {

        headline.dataset.split = "true"; // prevent re-run

        const text = headline.textContent.trim();
        headline.innerHTML = "";

        text.split("").forEach(char => {
            const span = document.createElement("span");
            span.classList.add("headline-char");
            span.innerHTML = char === " " ? "&nbsp;" : char;
            headline.appendChild(span);
        });

        const chars = headline.querySelectorAll(".headline-char");

        gsap.set(chars, { opacity: 0, y: 20 });

        gsap.to(chars, {
            opacity: 1,
            y: 0,
            duration: 0.6,
            stagger: 0.05,
            ease: "power2.out"
        });
    }

    
    // *****  STATS FIX   ******//

    const stats = document.querySelectorAll(".stat-item");

    if (stats.length > 0) {
        gsap.from(stats, {
            opacity: 0,
            x: -40,
            duration: 0.8,
            stagger: 0.15,
            ease: "power2.out"
        });
    }

    
    // ****  NUMBER COUNT FIX   ***///
    
    const numbers = document.querySelectorAll(".stat-number");

    numbers.forEach(el => {
        const target = parseInt(el.dataset.target) || 0;

        gsap.to(el, {
            textContent: target,
            duration: 2,
            ease: "power1.out",
            snap: { textContent: 1 }
        });
    });

    
    // *** SCROLL FIX  ***//
    
    const visual = document.getElementById("visual");
    const hero = document.querySelector(".hero-container");

    if (visual && hero) {
        gsap.to(visual, {
            scrollTrigger: {
                trigger: hero,
                start: "top top",
                end: "bottom top",
                scrub: 1
            },
            y: 150,
            rotation: 10,
            opacity: 0.5
        });
    }

});