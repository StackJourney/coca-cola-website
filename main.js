gsap.registerPlugin(ScrollTrigger);

const canvas = document.getElementById("hero-lightpass");
const context = canvas.getContext("2d");

const frameCount = 40;
const currentFrame = index => (
    `coke juice/ezgif-frame-${(index + 1).toString().padStart(3, '0')}.jpg`
);

const images = [];
const imageSequence = {
    frame: 0
};

let imgWidth = 1920;
let imgHeight = 1080;

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
    render();
}

window.addEventListener("resize", resizeCanvas);

let loadedImages = 0;
for (let i = 0; i < frameCount; i++) {
    const img = new Image();
    img.src = currentFrame(i);
    img.onload = () => {
        loadedImages++;
        if (i === 0) {
            imgWidth = img.width;
            imgHeight = img.height;
            resizeCanvas();
        }
        if (loadedImages === frameCount) {
            document.querySelector('.loader').style.opacity = '0';
            setTimeout(() => {
                document.querySelector('.loader').style.display = 'none';
            }, 1000);
        }
    };
    images.push(img);
}

gsap.to(imageSequence, {
    frame: frameCount - 1,
    snap: "frame",
    ease: "none",
    scrollTrigger: {
        trigger: ".content",
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
    },
    onUpdate: render
});

function render() {
    if(!images[imageSequence.frame] || !images[imageSequence.frame].complete) return;
    
    const img = images[imageSequence.frame];
    const canvasRatio = canvas.width / canvas.height;
    const imgRatio = img.width / img.height;
    
    let renderWidth = canvas.width;
    let renderHeight = canvas.height;
    let offsetX = 0;
    let offsetY = 0;
    
    // Scale image to cover canvas (like object-fit: cover)
    if (imgRatio > canvasRatio) {
        renderHeight = canvas.height;
        renderWidth = img.width * (canvas.height / img.height);
        offsetX = (canvas.width - renderWidth) / 2;
    } else {
        renderWidth = canvas.width;
        renderHeight = img.height * (canvas.width / img.width);
        offsetY = (canvas.height - renderHeight) / 2;
    }
    
    context.clearRect(0, 0, canvas.width, canvas.height);
    context.drawImage(img, offsetX, offsetY, renderWidth, renderHeight);
}

gsap.utils.toArray('.step').forEach((step, i) => {
    const faders = step.querySelectorAll('.fade-in');
    const sliders = step.querySelectorAll('.slide-up');
    const scalers = step.querySelectorAll('.scale-up');
    
    if (faders.length) {
        gsap.to(faders, {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            scrollTrigger: {
                trigger: step,
                start: "top center",
                end: "center center",
                scrub: 1
            }
        });
    }
    
    if (sliders.length) {
        gsap.set(sliders, { y: 100 });
        gsap.to(sliders, {
            opacity: 1,
            y: 0,
            duration: 1,
            stagger: 0.2,
            scrollTrigger: {
                trigger: step,
                start: "top 70%",
                end: "center center",
                scrub: 1
            }
        });
    }

    if (scalers.length) {
        gsap.set(scalers, { scale: 0.8 });
        gsap.to(scalers, {
            opacity: 1,
            scale: 1,
            duration: 1,
            stagger: 0.2,
            scrollTrigger: {
                trigger: step,
                start: "top 70%",
                end: "center center",
                scrub: 1
            }
        });
    }
});

if (images.length > 0 && images[0].complete) {
    imgWidth = images[0].width;
    imgHeight = images[0].height;
    resizeCanvas();
}
