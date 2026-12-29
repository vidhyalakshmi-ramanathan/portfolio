const introScreen = document.getElementById('introScreen');
const enterButton = document.getElementById('enterButton');
const canvas = document.getElementById('doodle-canvas');

if (enterButton) {
    enterButton.addEventListener('click', function (e) {
        e.preventDefault();
        document.body.classList.add('page-exit');
        setTimeout(function () {
            window.location.href = enterButton.getAttribute('href');
        }, 320);
    });
}

if (canvas && introScreen) {
    const ctx = canvas.getContext('2d');
    let width = 0;
    let height = 0;
    let doodles = [];

    const doodleTypes = [
        'codeTag', 'braces', 'paperPlane', 'coffee', 'arrow',
        'scribble', 'music', 'file', 'gear', 'mathSigma',
        'mathPi', 'mathIntegral', 'mathInfinity', 'palette'
    ];

    const lightPalette = [
        'rgba(200, 117, 85, 0.82)',  // --coral
        'rgba(113, 133, 104, 0.85)', // --sage
        'rgba(217, 173, 89, 0.85)',  // --butter
        'rgba(52, 69, 54, 0.75)'     // --text
    ];

    const darkPalette = [
        'rgba(240, 169, 149, 0.82)', // --coral
        'rgba(165, 181, 154, 0.82)', // --sage
        'rgba(242, 208, 142, 0.82)', // --butter
        'rgba(245, 237, 243, 0.72)'  // --text
    ];

    const pointer = {
        smoothX: window.innerWidth / 2,
        smoothY: window.innerHeight / 2,
        targetX: window.innerWidth / 2,
        targetY: window.innerHeight / 2,
        normX: 0,
        normY: 0,
        smoothNormX: 0,
        smoothNormY: 0,
        currentReveal: 0,
        targetReveal: 0,
        maxReveal: 260
    };

    function resize() {
        const dpr = window.devicePixelRatio || 1;
        width = canvas.clientWidth;
        height = canvas.clientHeight;
        canvas.width = width * dpr;
        canvas.height = height * dpr;
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        initDoodles();
    }

    function drawDoodleShape(ctx, type) {
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        ctx.lineWidth = 1.8;

        if (type === 'codeTag') {
            ctx.beginPath();
            ctx.moveTo(-10, -7); ctx.lineTo(-18, 0); ctx.lineTo(-10, 7);
            ctx.moveTo(10, -7); ctx.lineTo(18, 0); ctx.lineTo(10, 7);
            ctx.moveTo(4, -10); ctx.lineTo(-4, 10);
            ctx.stroke();
        } else if (type === 'braces') {
            ctx.beginPath();
            ctx.moveTo(-6, -12);
            ctx.quadraticCurveTo(-11, -12, -11, -6);
            ctx.quadraticCurveTo(-11, -1, -15, 0);
            ctx.quadraticCurveTo(-11, 1, -11, 6);
            ctx.quadraticCurveTo(-11, 12, -6, 12);
            ctx.moveTo(6, -12);
            ctx.quadraticCurveTo(11, -12, 11, -6);
            ctx.quadraticCurveTo(11, -1, 15, 0);
            ctx.quadraticCurveTo(11, 1, 11, 6);
            ctx.quadraticCurveTo(11, 12, 6, 12);
            ctx.stroke();
        } else if (type === 'paperPlane') {
            ctx.beginPath();
            ctx.moveTo(-14, 2); ctx.lineTo(15, -10); ctx.lineTo(6, 12); ctx.lineTo(0, 4);
            ctx.closePath();
            ctx.moveTo(15, -10); ctx.lineTo(0, 4);
            ctx.stroke();
        } else if (type === 'coffee') {
            ctx.beginPath();
            ctx.moveTo(-9, -4); ctx.lineTo(9, -4); ctx.lineTo(7, 11);
            ctx.quadraticCurveTo(0, 13, -7, 11);
            ctx.closePath();
            ctx.moveTo(9, -1); ctx.quadraticCurveTo(15, -1, 15, 4); ctx.quadraticCurveTo(15, 8, 8, 8);
            ctx.moveTo(-4, -8); ctx.quadraticCurveTo(-6, -12, -3, -15);
            ctx.moveTo(3, -8); ctx.quadraticCurveTo(1, -12, 4, -15);
            ctx.stroke();
        } else if (type === 'arrow') {
        ctx.beginPath();
            ctx.moveTo(-15, 8); ctx.bezierCurveTo(-8, -12, 8, -12, 14, 6);
            ctx.moveTo(8, 4); ctx.lineTo(14, 7); ctx.lineTo(17, 0);
            ctx.stroke();
        } else if (type === 'scribble') {
            ctx.beginPath();
            ctx.moveTo(-16, 4);
            ctx.bezierCurveTo(-12, -12, -4, 12, 0, -4);
            ctx.bezierCurveTo(4, -14, 10, 12, 16, -2);
            ctx.stroke();
        } else if (type === 'music') {
            ctx.beginPath();
            ctx.arc(-7, 8, 3.5, 0, Math.PI * 2);
            ctx.arc(7, 5, 3.5, 0, Math.PI * 2);
            ctx.moveTo(-3.5, 8); ctx.lineTo(-3.5, -9); ctx.lineTo(10.5, -12); ctx.lineTo(10.5, 5);
            ctx.stroke();
        } else if (type === 'file') {
            ctx.beginPath();
            ctx.moveTo(-9, -13); ctx.lineTo(4, -13); ctx.lineTo(10, -7); ctx.lineTo(10, 13); ctx.lineTo(-9, 13);
            ctx.closePath();
            ctx.moveTo(4, -13); ctx.lineTo(4, -7); ctx.lineTo(10, -7);
            ctx.moveTo(-5, -1); ctx.lineTo(5, -1);
            ctx.moveTo(-5, 4); ctx.lineTo(5, 4);
            ctx.stroke();
        } else if (type === 'gear') {
            ctx.beginPath();
            ctx.arc(0, 0, 5, 0, Math.PI * 2);
            ctx.stroke();
            for (let i = 0; i < 8; i++) {
                const a = (i * Math.PI) / 4;
                ctx.beginPath();
                ctx.moveTo(Math.cos(a) * 7.5, Math.sin(a) * 7.5);
                ctx.lineTo(Math.cos(a) * 11.5, Math.sin(a) * 11.5);
                ctx.stroke();
            }
        } else if (type === 'mathSigma') {
            ctx.beginPath();
            ctx.moveTo(9, -11); ctx.lineTo(-9, -11); ctx.lineTo(1, 0); ctx.lineTo(-9, 11); ctx.lineTo(9, 11);
            ctx.stroke();
        } else if (type === 'mathPi') {
            ctx.beginPath();
            ctx.moveTo(-11, -7); ctx.quadraticCurveTo(0, -9, 11, -7);
            ctx.moveTo(-5, -7); ctx.lineTo(-6, 10);
            ctx.moveTo(4, -7); ctx.quadraticCurveTo(4, 7, 8, 10);
            ctx.stroke();
        } else if (type === 'mathIntegral') {
            ctx.beginPath();
            ctx.moveTo(6, -12);
            ctx.quadraticCurveTo(1, -14, 0, -4);
            ctx.lineTo(0, 5);
            ctx.quadraticCurveTo(-1, 14, -6, 12);
            ctx.stroke();
        } else if (type === 'mathInfinity') {
            ctx.beginPath();
            ctx.moveTo(0, 0);
            ctx.bezierCurveTo(6, -9, 15, -9, 15, 0);
            ctx.bezierCurveTo(15, 9, 6, 9, 0, 0);
            ctx.bezierCurveTo(-6, -9, -15, -9, -15, 0);
            ctx.bezierCurveTo(-15, 9, -6, 9, 0, 0);
            ctx.stroke();
        } else if (type === 'palette') {
            ctx.beginPath();
            ctx.arc(0, 0, 12, 0.3, Math.PI * 1.85);
            ctx.quadraticCurveTo(4, 4, 11, 3.5);
            ctx.stroke();
            ctx.beginPath();
            ctx.arc(-5, -4, 1.5, 0, Math.PI * 2);
            ctx.arc(1, -6, 1.5, 0, Math.PI * 2);
            ctx.arc(-6, 3, 1.5, 0, Math.PI * 2);
            ctx.stroke();
        }
    }

    function initDoodles() {
        doodles = [];
        const spacing = width < 768 ? 105 : 125;
        const cols = Math.ceil(width / spacing);
        const rows = Math.ceil(height / spacing);

        for (let r = 0; r < rows; r++) {
            for (let c = 0; c < cols; c++) {
                const jitterX = (Math.random() - 0.5) * (spacing * 0.72);
                const jitterY = (Math.random() - 0.5) * (spacing * 0.72);
                const depth = Math.random();

                doodles.push({
                    baseX: c * spacing + spacing * 0.5 + jitterX,
                    baseY: r * spacing + spacing * 0.5 + jitterY,
                    type: doodleTypes[Math.floor(Math.random() * doodleTypes.length)],
                    colorIndex: Math.floor(Math.random() * 4),
                    scale: depth * 0.45 + 0.75,
                    depth: depth,
                    baseAngle: (Math.random() - 0.5) * 0.65,
                    bobPhase: Math.random() * Math.PI * 2,
                    bobSpeed: Math.random() * 0.015 + 0.008
                });
            }
        }
    }

    function handlePointerMove(clientX, clientY) {
        const rect = introScreen.getBoundingClientRect();
        const x = clientX - rect.left;
        const y = clientY - rect.top;

        pointer.targetX = x;
        pointer.targetY = y;
        pointer.targetReveal = pointer.maxReveal;

        pointer.normX = (x / rect.width - 0.5) * 2;
        pointer.normY = (y / rect.height - 0.5) * 2;
    }

    function handlePointerLeave() {
        pointer.targetReveal = 0;
        pointer.normX = 0;
        pointer.normY = 0;
    }

    introScreen.addEventListener('mousemove', function (e) {
        handlePointerMove(e.clientX, e.clientY);
    });

    introScreen.addEventListener('mouseleave', handlePointerLeave);

    introScreen.addEventListener('touchstart', function (e) {
        if (e.touches.length > 0) {
            handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    introScreen.addEventListener('touchmove', function (e) {
        if (e.touches.length > 0) {
            handlePointerMove(e.touches[0].clientX, e.touches[0].clientY);
        }
    }, { passive: true });

    introScreen.addEventListener('touchend', handlePointerLeave);

    function animate() {
        pointer.smoothX += (pointer.targetX - pointer.smoothX) * 0.14;
        pointer.smoothY += (pointer.targetY - pointer.smoothY) * 0.14;
        pointer.currentReveal += (pointer.targetReveal - pointer.currentReveal) * 0.1;
        pointer.smoothNormX += (pointer.normX - pointer.smoothNormX) * 0.08;
        pointer.smoothNormY += (pointer.normY - pointer.smoothNormY) * 0.08;

        introScreen.style.setProperty('--mouse-x', pointer.smoothX + 'px');
        introScreen.style.setProperty('--mouse-y', pointer.smoothY + 'px');
        introScreen.style.setProperty('--reveal-size', pointer.currentReveal.toFixed(1) + 'px');

        ctx.clearRect(0, 0, width, height);

        if (pointer.currentReveal > 1) {
            const isDark = document.documentElement.getAttribute('data-theme') === 'dark';
            const palette = isDark ? darkPalette : lightPalette;

            for (const d of doodles) {
                d.bobPhase += d.bobSpeed;
                const floatY = Math.sin(d.bobPhase) * 4;
                const wobbleRot = Math.sin(d.bobPhase * 0.8) * 0.06;
                const parallaxX = -pointer.smoothNormX * (d.depth * 24);
                const parallaxY = -pointer.smoothNormY * (d.depth * 24);

                ctx.save();
                ctx.translate(d.baseX + parallaxX, d.baseY + floatY + parallaxY);
                ctx.rotate(d.baseAngle + wobbleRot);
                ctx.scale(d.scale, d.scale);
                ctx.strokeStyle = palette[d.colorIndex];
                drawDoodleShape(ctx, d.type);
                ctx.restore();
            }
        }

        requestAnimationFrame(animate);
    }

    window.addEventListener('resize', resize);
    resize();
    animate();
}
