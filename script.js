const statNumbers = document.querySelectorAll('.stat-number');
        const countObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateCount(entry.target);
                }
            });
        });
        statNumbers.forEach(stat => countObserver.observe(stat));

        function animateCount(el){
            const target = parseInt(el.dataset.target);
            const duration = 2000;
            const steps = 60;
            const increment = target/ steps;
            let current = 0;
            let stepCount = 0;

            const timer = setInterval(() => {
                stepCount++;
                current+= increment;
                if (stepCount >= steps) {
                    el.textContent = target.toLocaleString();
                }
            },duration/steps);
        }
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-links a');

        const sectionObserver = new IntersectionObserver((entries) =>{
            entries.forEach(entry => {
                if(entry.isIntersecting){
                    navLinks.forEach(link => link.classList.remove('active'));

                    const activeLink = document.querySelector(
                        `.nav-links a[href="#${entry.target.id}"]`
                    );

                    if (activeLink) {
                        activeLink.classList.add('active');
                    }
                }
            });
        },{ rootMargin:'-50% 0px -50% 0px '});

        sections.forEach(section => sectionObserver.observe(section));