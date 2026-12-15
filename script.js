// Starfield background: draws stars on <canvas id="stars">
(function () {
    const canvas = document.getElementById("stars");
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let stars = [];
    let w, h, dpr;

    function build() {
        dpr = Math.min(window.devicePixelRatio || 1, 2);
        w = window.innerWidth;
        h = window.innerHeight;
        canvas.width = w * dpr;
        canvas.height = h * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const count = Math.round((w * h) / 4500);
        stars = Array.from({ length: count }, () => {
            const bright = Math.random() < 0.05;
            return {
                x: Math.random() * w,
                y: Math.random() * h,
                r: bright ? 1.2 + Math.random() * 0.8 : 0.3 + Math.random() * 0.8,
                base: bright ? 0.9 : 0.25 + Math.random() * 0.5,
                speed: 0.4 + Math.random() * 1.2,
                phase: Math.random() * Math.PI * 2,
                bright: bright,
                hue: Math.random() < 0.3 ? "201, 193, 238" : "238, 234, 247"
            };
        });
    }

    function draw(t) {
        ctx.clearRect(0, 0, w, h);
        for (const s of stars) {
            const twinkle = reduceMotion ? 1 : 0.65 + 0.35 * Math.sin(t / 1000 * s.speed + s.phase);
            const a = s.base * twinkle;

            if (s.bright) {
                const g = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, s.r * 6);
                g.addColorStop(0, "rgba(" + s.hue + "," + a + ")");
                g.addColorStop(1, "rgba(139, 112, 184, 0)");
                ctx.fillStyle = g;
                ctx.beginPath();
                ctx.arc(s.x, s.y, s.r * 6, 0, Math.PI * 2);
                ctx.fill();
            }

            ctx.fillStyle = "rgba(" + s.hue + "," + a + ")";
            ctx.beginPath();
            ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
            ctx.fill();
        }
        if (!reduceMotion) requestAnimationFrame(draw);
    }

    let resizeTimer;
    window.addEventListener("resize", function () {
        clearTimeout(resizeTimer);
        resizeTimer = setTimeout(function () {
            build();
            if (reduceMotion) draw(0);
        }, 200);
    });

    build();
    requestAnimationFrame(draw);
})();