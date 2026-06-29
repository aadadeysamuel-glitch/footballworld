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