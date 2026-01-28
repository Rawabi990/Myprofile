// === تغيير شفافية النافبار عند التمرير ===
window.addEventListener('scroll', function() {
    const navbar = document.getElementById('navbar');
    if (window.scrollY >= 200) {
        navbar.classList.add('noTransparent');
    } else {
        navbar.classList.remove('noTransparent');
    }
});

// === عند تحميل الصفحة ===
document.addEventListener('DOMContentLoaded', function() {
    const circles = document.querySelectorAll('.circle');

    circles.forEach(circle => {
        const value = parseFloat(circle.dataset.value) || 0;
        const span = circle.querySelector('span');

        // إنشاء SVG للدائرة
        const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
        svg.setAttribute("width", "120");
        svg.setAttribute("height", "120");

        const bg = document.createElementNS("http://www.w3.org/2000/svg", "circle");
        const progress = document.createElementNS("http://www.w3.org/2000/svg", "circle");

        const radius = 54;
        const cx = 60, cy = 60;
        const circumference = 2 * Math.PI * radius;

        bg.setAttribute("cx", cx);
        bg.setAttribute("cy", cy);
        bg.setAttribute("r", radius);
        bg.setAttribute("stroke", "#eee");
        bg.setAttribute("stroke-width", "10");
        bg.setAttribute("fill", "none");

        progress.setAttribute("cx", cx);
        progress.setAttribute("cy", cy);
        progress.setAttribute("r", radius);
        progress.setAttribute("stroke", "#23578bff");
        progress.setAttribute("stroke-width", "10");
        progress.setAttribute("fill", "none");
        progress.setAttribute("stroke-linecap", "round");
        progress.setAttribute("stroke-dasharray", circumference);
        progress.setAttribute("stroke-dashoffset", circumference);
        progress.style.transform = "rotate(-90deg)";
        progress.style.transformOrigin = "50% 50%";

        svg.appendChild(bg);
        svg.appendChild(progress);
        circle.prepend(svg);

        // أنميشن تدريجي بناءً على data-value
        let progressValue = 0;
        const target = value * 100;
        const speed = 2; // كل رقم أكبر = حركة أبطأ

        function animate() {
            if (progressValue < target) {
                progressValue++;
                const offset = circumference - (progressValue / 100) * circumference;
                progress.setAttribute("stroke-dashoffset", offset);
                span.textContent = progressValue + "%";
                requestAnimationFrame(animate);
            } else {
                span.textContent = target + "%";
            }
        }

        animate();
    });

});
