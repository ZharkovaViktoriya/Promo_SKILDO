const isTabletOrMobile = window.innerWidth <= 1194;

if (!isTabletOrMobile) {
    gsap.registerPlugin(ScrollTrigger);

    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: ".hero-section", 
            start: "top top",         
            end: "bottom bottom",     
            scrub: true,              
        }
    });

    tl.to(".hero-img-1", {
        scale: 0.6,
        opacity: 0,
        duration: 1
    });

    tl.to(".hero-img-2", {
        y: "-=480", 
        scale: 0.8, 
        duration: 1
    }, "<");

    tl.to(".hero-text-block", {
        y: "-150px", 
        opacity: 1,  
        duration: 1
    }, "-=0.5"); 
}

if (!isTabletOrMobile) {
    window.addEventListener("load", () => {

        const pinWrap = document.querySelector(".pin-wrap");

        const horizontalTween = gsap.to(pinWrap, {
            x: () => -(pinWrap.scrollWidth - window.innerWidth),
            ease: "none",

            scrollTrigger: {
                trigger: "#sectionPin",
                start: "top top",
                end: () => "+=" + (pinWrap.scrollWidth - window.innerWidth),
                scrub: 1,
                pin: true,
                invalidateOnRefresh: true
            }
        });
        
        if (!isTabletOrMobile) {
            document.querySelectorAll('.card a').forEach(link => {

                link.addEventListener('click', e => {

                    e.preventDefault();

                    const target =
                        document.querySelector(
                            link.getAttribute('href')
                        );

                    const targetX =
                        target.offsetLeft;

                    const horizontalLength =
                        pinWrap.scrollWidth -
                        window.innerWidth;

                    const progress =
                        targetX / horizontalLength;

                    const trigger =
                        horizontalTween.scrollTrigger;

                    const scrollPosition =
                        trigger.start +
                        progress *
                        (trigger.end - trigger.start);

                    gsap.to(window, {
                        duration: 1.5,
                        scrollTo: scrollPosition,
                        ease: "power3.inOut"
                    });

                });

            });
        }
    });
}

if (!isTabletOrMobile) {
    window.addEventListener("load", () => {

        const {
            Engine,
            Render,
            Runner,
            Bodies,
            Composite,
            Mouse,
            MouseConstraint
        } = Matter;

        const scene = document.getElementById("footer-scene");

        if (!scene) return;

        const colors = [
            "#66C4FF",
            "#ADEA50",
            "#B694FF",
            "#FF736B",
            "#FF9A4C"
        ];

        const engine = Engine.create();

        engine.gravity.y = 1;

        const world = engine.world;

        const render = Render.create({
            element: scene,
            engine,
            options: {
                width: scene.clientWidth,
                height: scene.clientHeight,
                wireframes: false,
                background: "transparent"
            }
        });

        render.canvas.style.position = "absolute";
        render.canvas.style.inset = "0";
        render.canvas.style.opacity = "0";
        render.canvas.style.pointerEvents = "auto";

        Render.run(render);

        const runner = Runner.create();
        Runner.run(runner, engine);

        const objects = [];

        let walls = [];

        function createWalls() {

            walls.forEach(wall => Composite.remove(world, wall));

            const w = scene.clientWidth;
            const h = scene.clientHeight;
            const t = 200;

            walls = [

                Bodies.rectangle(
                    w / 2,
                    h + t / 2,
                    w,
                    t,
                    { isStatic: true }
                ),

                Bodies.rectangle(
                    -t / 2,
                    h / 2,
                    t,
                    h * 2,
                    { isStatic: true }
                ),

                Bodies.rectangle(
                    w + t / 2,
                    h / 2,
                    t,
                    h * 2,
                    { isStatic: true }
                )
            ];

            Composite.add(world, walls);
        }

        createWalls();

        const COUNT = 20;

        for (let i = 0; i < COUNT; i++) {

            const width =
                60 + Math.random() * 140;

            const height =
                40 + Math.random() * 40;

            const x =
                Math.random() *
                (scene.clientWidth - width);

            const y =
                -Math.random() * 1000;

            const color =
                colors[
                    Math.floor(
                        Math.random() * colors.length
                    )
                ];

            const body = Bodies.rectangle(
                x,
                y,
                width,
                height,
                {
                    restitution: 0.55,
                    friction: 0.05,
                    frictionAir: 0.01,
                    angle:
                        (Math.random() - 0.5) * 0.4
                }
            );

            Composite.add(world, body);

            const element =
                document.createElement("div");

            element.className = "footer-item";

            element.style.width =
                width + "px";

            element.style.height =
                height + "px";

            element.style.background =
                color;

            scene.appendChild(element);

            objects.push({
                body,
                element
            });
        }

        const mouse =
            Mouse.create(render.canvas);

        const mouseConstraint =
            MouseConstraint.create(
                engine,
                {
                    mouse,
                    constraint: {
                        stiffness: 0.2,
                        render: {
                            visible: false
                        }
                    }
                }
            );

        Composite.add(
            world,
            mouseConstraint
        );

        render.mouse = mouse;

        function update() {

            objects.forEach(obj => {

                const {
                    body,
                    element
                } = obj;

                element.style.transform =
                    `translate(
                        ${body.position.x - element.offsetWidth / 2}px,
                        ${body.position.y - element.offsetHeight / 2}px
                    )
                    rotate(${body.angle}rad)`;
            });

            requestAnimationFrame(update);
        }

        update();

        window.addEventListener("resize", () => {

            render.canvas.width =
                scene.clientWidth;

            render.canvas.height =
                scene.clientHeight;

            createWalls();
        });

    });
}