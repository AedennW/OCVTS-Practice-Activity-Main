
            console.log("Welcome to Aedenn's Portfolio!");
            console.warn('Did you know Wombats are the only known animals on Earth that produce square-shaped poop.');
            console.table(['HTML', 'CSS', 'LUA', 'Python', 'Git', 'Modeling']);
            const extraSkills = ["JavaScript", "React", "Node.js", "Git"];
            const skillsList = document.querySelector('#skillsList');
            const skillCategories = {
                Frontend: ["JavaScript", "React"],
                Backend: ["Node.js", "Git"]
            };
            const categoryNames = Object.keys(skillCategories);
            for (let i = 0; i < extraSkills.length; i++) {
                const skill = extraSkills[i];
                const category = categoryNames.find(function (name) {
                    return skillCategories[name].includes(skill);
                });
                const listItem = document.createElement('li');
                listItem.textContent = skill + ' (' + category + ')';
                skillsList.appendChild(listItem);
            }

            // Chapter 21: Filter dynamically rendered project cards.
            function filterProjects(category) {
                selectedProjectCategory = category;
                visibleProjectCount = 2;
                renderProjects();
            }

            function updateProjectCount() {
                var projectRows = document.querySelectorAll('table tbody tr');
                var projectCount = projectRows.length;
                console.log(projectCount);
                document.getElementById('projectCount').textContent = 'Projects in table: ' + projectCount;
                document.getElementById('projectBadgeCount').textContent = projectCount;
                document.querySelector('tfoot td').textContent = projectCount;
            }
            updateProjectCount();
            var projectTableBody = document.getElementById('projectTableBody');
            new MutationObserver(updateProjectCount).observe(projectTableBody, { childList: true });

            // Chapter 19: Clean up the name before showing it
            function formatName(name) {
                name = name.trim();
                name = name.replace(/[0-9]/g, '');
                name = name.toLowerCase();

                let words = name.split(' ');
                let fixedName = '';

                for (let i = 0; i < words.length; i++) {
                    if (words[i] !== '') {
                        fixedName = fixedName + words[i].charAt(0).toUpperCase() + words[i].slice(1) + ' ';
                    }
                }

                return fixedName.trim();
            }

            // Chapter 19: Check and format the contact form input
            function validateForm() {
                var name = formatName(document.getElementById('name').value);
                var email = document.getElementById('email').value.trim().toLowerCase();
                var confirmation = document.getElementById('formConfirmation');

                document.getElementById('name').value = name;
                document.getElementById('email').value = email;

                if (name === '' || email === '') {
                    alert('Please fill in all fields');
                    confirmation.textContent = 'Please fill in all fields.';
                    return false;
                }

                if (!/^[a-zA-Z ]+$/.test(name)) {
                    alert('Please use only letters and spaces in your name.');
                    confirmation.textContent = 'Please use only letters and spaces in your name.';
                    return false;
                }

                if (!email.includes('@') || !email.includes('.')) {
                    alert('Please enter a valid email address.');
                    confirmation.textContent = 'Please enter a valid email address.';
                    return false;
                }

                alert('Message sent!');
                confirmation.textContent = 'Thanks, ' + name + '! This demo form does not send messages yet.';
                return false;
            }
            function getCurrentYear() {
               return new Date().getFullYear();
            }
            console.log(getCurrentYear());
            var year = document.getElementById('year');
            year.textContent = getCurrentYear();
            document.getElementById('formTimestamp').value = Date.now();
            document.getElementById('helloButton').addEventListener('click', function () {
                alert('Thanks for visiting!');
            });
            document.getElementById('clearConsoleButton').addEventListener('click', function () {
                console.clear();
            });
            document.getElementById('clearFormButton').addEventListener('click', function () {
                document.getElementById('contactForm').reset();
            });
            document.getElementById('contactForm').addEventListener('reset', function () {
                document.getElementById('formTimestamp').value = Date.now();
                document.getElementById('formConfirmation').textContent = '';
            });
            document.getElementById('newsletterButton').addEventListener('click', function () {
                alert('Coming soon!');
            });
            document.getElementById('contactForm').addEventListener('submit', function (event) {
                event.preventDefault();
                validateForm();
            });
            var contactSection = document.getElementById('contact');
            var toggleContact = document.getElementById('toggleContact');
            toggleContact.addEventListener('click', function () {
                contactSection.hidden = !contactSection.hidden;
                toggleContact.textContent = contactSection.hidden ? 'Show Contact Section' : 'Hide Contact Section';
            });
            var backToTop = document.getElementById('backToTop');
            var navigation = document.querySelector('nav');
            window.addEventListener('scroll', function () {
                var scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
                var scrollProgress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
                backToTop.style.display = window.scrollY > 300 ? 'block' : 'none';
                backToTop.style.setProperty('--scroll-progress', scrollProgress + '%');
                navigation.classList.toggle('nav-scrolled', window.scrollY > 0);
            });
            backToTop.addEventListener('click', function () {
                window.scrollTo({ top: 0, behavior: 'smooth' });
            });
            var experienceStartDate = new Date(2020, 6, 1);
            var currentDate = new Date();
            var experienceMonths =
                (currentDate.getFullYear() - experienceStartDate.getFullYear()) * 12 +
                currentDate.getMonth() - experienceStartDate.getMonth();
            if (currentDate.getDate() < experienceStartDate.getDate()) {
                experienceMonths--;
            }
            var experienceYears = Math.floor(experienceMonths / 12);
            var remainingMonths = experienceMonths % 12;
            document.getElementById('expDuration').textContent =
                experienceYears + (experienceYears === 1 ? ' year, ' : ' years, ') +
                remainingMonths + (remainingMonths === 1 ? ' month' : ' months');

                let isDark = false;

                function toggleTheme() {
                    if (!isDark) {
                        document.body.style.background = '#1e293b';
                        document.body.style.color = '#f8fafc';
                    }
                    else {
                        document.body.style.background = '#ffffff';
                        document.body.style.color = '#000000';
                    }
                    isDark = !isDark;
                }
                
                const projects = [
                    {
                        title: 'Travel Destination Showcase',
                        tech: ['HTML', 'CSS'],
                        image: 'images/Travel-Destination-Showcase-Image.png',
                        description: 'A showcase of destinations and places around the world.',
                        category: 'web',
                        featured: true,
                        links: {
                            github: "https://github.com/AedennW/OCVTS-Mini-Project-5",
                            live: "https://aedennw.github.io/OCVTS-Mini-Project-5/"
                        }
                    },
                    {
                        title: 'Product Landing Page',
                        tech: ['HTML','CSS'],
                        image: 'images/Product-Landing-Page-Image.png',
                        description: 'A landing page that presents a restaurant online.',
                        category: 'web',
                        featured: true,
                        links: {
                            github: "https://github.com/AedennW/OCVTS-Mini-Project-3",
                            live: "https://aedennw.github.io/OCVTS-Mini-Project-3/"
                        }
                    },
                    {
                        title: 'Quiz Builder',
                        tech: ['HTML','CSS','JS'],
                        image: 'images/Quiz-Builder-Website-Image.png',
                        description: 'A multiple-choice quiz website built with JavaScript.',
                        category: 'app',
                        featured: false,
                        links: {
                            github: "https://github.com/AedennW/Mini-Project-6",
                            live: "https://aedennw.github.io/Mini-Project-6/"
                        }
                    }
                ];

                // Chapter 21: Show projects on the page
                const projectsContainer = document.getElementById('projectsContainer');
                const loadMoreButton = document.getElementById('loadMoreProjects');
                const projectLoadStatus = document.getElementById('projectLoadStatus');

                let visibleProjectCount = 2;
                let selectedProjectCategory = 'all';

                function renderProjects() {
                    projectsContainer.innerHTML = '';

                    let shownProjects = [];

                    for (let i = 0; i < projects.length; i++) {
                        if (selectedProjectCategory === 'all' || projects[i].category === selectedProjectCategory) {
                            shownProjects.push(projects[i]);
                        }
                    }

                    for (let i = 0; i < visibleProjectCount && i < shownProjects.length; i++) {
                        let project = shownProjects[i];

                        let card = document.createElement('div');
                        card.className = 'project-card';

                        let image = document.createElement('img');
                        image.src = project.image;
                        image.alt = project.title;

                        let title = document.createElement('h3');
                        title.textContent = project.title;

                        let description = document.createElement('p');
                        description.textContent = project.description;

                        let technologies = document.createElement('p');
                        technologies.textContent = 'Built with: ' + project.tech.join(', ');

                        let githubLink = document.createElement('a');
                        githubLink.href = project.links.github;
                        githubLink.textContent = 'GitHub';
                        githubLink.target = '_blank';

                        let liveLink = document.createElement('a');
                        liveLink.href = project.links.live;
                        liveLink.textContent = 'Live Website';
                        liveLink.target = '_blank';

                        card.appendChild(image);
                        card.appendChild(title);
                        card.appendChild(description);
                        card.appendChild(technologies);
                        card.appendChild(githubLink);
                        card.appendChild(document.createTextNode(' | '));
                        card.appendChild(liveLink);

                        projectsContainer.appendChild(card);
                    }

                    projectLoadStatus.textContent = 'Showing ' + Math.min(visibleProjectCount, shownProjects.length) + ' of ' + shownProjects.length + ' projects.';

                    if (visibleProjectCount >= shownProjects.length) {
                        loadMoreButton.hidden = true;
                    } else {
                        loadMoreButton.hidden = false;
                    }
                }

                loadMoreButton.addEventListener('click', function () {
                    visibleProjectCount = visibleProjectCount + 3;
                    renderProjects();
                });

                renderProjects();

                const skills = {
                    frontend: ["HTML", "CSS", "JS"],
                    backend: ["Node.js"],
                    tools: ["Git", "VS Code", "Google Classroom"],
                    listAll() {
                        return Object.values(skills)
                            .filter(Array.isArray)
                            .flat();
                    }
                };

                console.log(skills.frontend.length);
                console.log(projects);
                console.log(projects[1].title);
                skills.backend.push("Skidding");
                console.log(skills.listAll());

                
            // Make the navigation links scroll smoothly
            const anchorLinks = document.querySelectorAll('nav a[href^="#"]');

            anchorLinks.forEach(function (link) {
                link.addEventListener('click', function (event) {
                    let target = document.querySelector(link.getAttribute('href'));

                    if (target) {
                        event.preventDefault();
                        let navHeight = navigation.offsetHeight;
                        let position = target.offsetTop - navHeight - 12;

                        window.scrollTo({
                            top: position,
                            behavior: 'smooth'
                        });
                    }
                });
            });

            // Chapter 21: Highlight the navigation link for the section on screen
            const pageSections = document.querySelectorAll('main section[id]');
            const navLinks = document.querySelectorAll('nav a[href^="#"]');

            function highlightNavigation() {
                let currentSection = '';

                for (let i = 0; i < pageSections.length; i++) {
                    let sectionTop = pageSections[i].offsetTop - 120;

                    if (window.scrollY >= sectionTop) {
                        currentSection = pageSections[i].id;
                    }
                }

                navLinks.forEach(function (link) {
                    link.classList.remove('active-nav-link');

                    if (link.getAttribute('href') === '#' + currentSection) {
                        link.classList.add('active-nav-link');
                    }
                });
            }

            window.addEventListener('scroll', highlightNavigation);
            highlightNavigation();
        
