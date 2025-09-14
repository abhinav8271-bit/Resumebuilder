 document.addEventListener('DOMContentLoaded', () => {
            const $ = (selector) => document.querySelector(selector);
            
           
            const grid = $('#interactive-grid');
            if(grid) {
                window.addEventListener('mousemove', e => {
                    grid.style.setProperty('--mouse-x', `${e.clientX}px`);
                    grid.style.setProperty('--mouse-y', `${e.clientY}px`);
                });
            }
            
            
            const perspectiveCards = document.querySelectorAll('.perspective');
            perspectiveCards.forEach(container => {
                container.addEventListener('mousemove', e => {
                    const cards = container.querySelectorAll('.feature-card, .testimonial-card');
                    cards.forEach(card => {
                        const { left, top, width, height } = card.getBoundingClientRect();
                        const x = e.clientX - left - width / 2;
                        const y = e.clientY - top - height / 2;
                        const rotateX = (y / height) * -15;
                        const rotateY = (x / width) * 15;
                        card.style.setProperty('--rotate-x', `${rotateX}deg`);
                        card.style.setProperty('--rotate-y', `${rotateY}deg`);
                    });
                });
                 container.addEventListener('mouseleave', () => {
                     const cards = container.querySelectorAll('.feature-card, .testimonial-card');
                     cards.forEach(card => {
                        card.style.setProperty('--rotate-x', '0deg');
                        card.style.setProperty('--rotate-y', '0deg');
                     });
                });
            });

            // Page routing 
            const landingPage = $('#landing-page');
            const builderPage = $('#builder-page');
            const startBuildingBtn = $('#start-building-btn');
            const createResumeBtn = $('#create-resume-btn');
            const backToHomeBtn = $('#back-to-home-btn');

            const showBuilder = () => {
                landingPage.classList.add('hidden');
                builderPage.classList.remove('hidden');
                window.scrollTo(0, 0);
            };

            const showLanding = () => {
                builderPage.classList.add('hidden');
                landingPage.classList.remove('hidden');
                window.scrollTo(0, 0);
            };

            startBuildingBtn.addEventListener('click', showBuilder);
            createResumeBtn.addEventListener('click', showBuilder);
            backToHomeBtn.addEventListener('click', showLanding);

            // theme toggling 
            const themeToggleBtn = $('#theme-toggle');
            const sunIcon = $('#sun-icon');
            const moonIcon = $('#moon-icon');
            const themeToggleBtnLanding = $('#theme-toggle-landing');
            const sunIconLanding = $('#sun-icon-landing');
            const moonIconLanding = $('#moon-icon-landing');

            const applyTheme = (theme) => {
                localStorage.setItem('theme', theme);
                if (theme === 'dark') {
                    document.documentElement.setAttribute('data-theme', 'dark');
                    sunIcon.style.display = 'none';
                    moonIcon.style.display = 'block';
                    sunIconLanding.style.display = 'none';
                    moonIconLanding.style.display = 'block';
                } else { // light theme
                    document.documentElement.removeAttribute('data-theme');
                    sunIcon.style.display = 'block';
                    moonIcon.style.display = 'none';
                    sunIconLanding.style.display = 'block';
                    moonIconLanding.style.display = 'none';
                }
            };
            
            const toggleTheme = () => {
                const isDark = document.documentElement.hasAttribute('data-theme');
                applyTheme(isDark ? 'light' : 'dark');
            };

            themeToggleBtn.addEventListener('click', toggleTheme);
            themeToggleBtnLanding.addEventListener('click', toggleTheme);
            
            // On load, check preference
            const currentTheme = localStorage.getItem('theme') || 'dark'; // Default to dark
            applyTheme(currentTheme);

            //  Resume Builder Logic
            const form = $('#builder-form');
            const skillsContainer = $('#skills-container');
            const skillInput = $('#skill-input');
            const addEducationBtn = $('#add-education');
            const educationEntries = $('#education-entries');
            const addExperienceBtn = $('#add-experience');
            const experienceEntries = $('#experience-entries');
            const addProjectBtn = $('#add-project');
            const projectsEntries = $('#projects-entries');
            const resetBtn = $('#reset-btn');
            const sampleBtn = $('#sample-btn');
            const printBtn = $('#print-btn');
            const confirmationModal = $('#confirmation-modal');
            const modalConfirmBtn = $('#modal-confirm-btn');
            const modalCancelBtn = $('#modal-cancel-btn');

            let skills = [];

            const updatePreview = () => {
                // Personal Info
                $('#preview-name').textContent = $('#name').value || "Your Name";
                $('#preview-title').textContent = $('#title').value || "Professional Title";
                
                // Contact Info
                const contactInfo = [
                    { value: $('#email').value, icon: '<svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path><polyline points="22,6 12,13 2,6"></polyline></svg>' },
                    { value: $('#phone').value, icon: '<svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path></svg>' },
                    { value: $('#location').value, icon: '<svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path><circle cx="12" cy="10" r="3"></circle></svg>' },
                    { value: $('#website').value, icon: '<svg class="w-4 h-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.72"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.72-1.72"></path></svg>' }
                ];
                $('#preview-contact').innerHTML = contactInfo
                    .filter(item => item.value)
                    .map(item => `<div class="flex items-center gap-2">${item.icon}<span>${item.value}</span></div>`)
                    .join('');
                $('#preview-contact-section').style.display = contactInfo.some(item => item.value) ? 'block' : 'none';

                // Summary
                const summary = $('#summary').value;
                $('#preview-summary').textContent = summary || "A brief professional summary will appear here. Highlight your skills and achievements.";
                $('#preview-summary-section').style.display = summary ? 'block' : 'none';

                // Skills
                $('#preview-skills').innerHTML = skills.map(s => `<span class="bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium border border-accent/20 animate-scaleUp print-text-dark">${s}</span>`).join('');
                $('#preview-skills-section').style.display = skills.length ? 'block' : 'none';

                // Education
                const eduData = Array.from(educationEntries.children).map(el => ({
                    degree: el.querySelector('.degree').value,
                    institution: el.querySelector('.institution').value,
                    start: el.querySelector('.start').value,
                    end: el.querySelector('.end').value,
                    description: el.querySelector('.description').value
                }));
                $('#preview-education').innerHTML = eduData.filter(e => e.degree || e.institution).map(e => `<div class="print-text-dark"><div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-1"><h3 class="text-base font-semibold text-text_dark print-text-dark">${e.degree || 'Degree'}</h3><p class="text-sm text-text_light print-text-light">${e.start} - ${e.end || 'Present'}</p></div><p class="text-text_light print-text-light font-medium">${e.institution}</p><p class="mt-2 text-text_dark leading-relaxed print-text-dark">${e.description.replace(/\n/g, '<br>')}</p></div>`).join('');
                $('#preview-education-section').style.display = eduData.some(e => e.degree || e.institution) ? 'block' : 'none';

                // Experience
                const expData = Array.from(experienceEntries.children).map(el => ({
                    title: el.querySelector('.job-title').value,
                    company: el.querySelector('.company').value,
                    start: el.querySelector('.start').value,
                    end: el.querySelector('.end').value,
                    description: el.querySelector('.description').value
                }));
                $('#preview-experience').innerHTML = expData.filter(e => e.title || e.company).map(e => `<div><div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-1"><h3 class="text-base font-semibold text-text_dark print-text-dark">${e.title || 'Job Title'}</h3><p class="text-sm text-text_light print-text-light">${e.start} - ${e.end || 'Present'}</p></div><p class="text-text_light print-text-light font-medium">${e.company}</p><ul class="list-disc list-inside mt-2 text-text_dark leading-relaxed space-y-1 print-text-dark">${e.description.split('\n').filter(Boolean).map(bullet => `<li>${bullet}</li>`).join('')}</ul></div>`).join('');
                $('#preview-experience-section').style.display = expData.some(e => e.title || e.company) ? 'block' : 'none';
                
                // Projects
                const projectsData = Array.from(projectsEntries.children).map(el => ({
                    name: el.querySelector('.project-name').value,
                    link: el.querySelector('.project-link').value,
                    description: el.querySelector('.description').value
                }));
                $('#preview-projects').innerHTML = projectsData.filter(p => p.name).map(p => `<div><div class="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-1"><h3 class="text-base font-semibold text-text_dark print-text-dark">${p.name || 'Project Name'}</h3>${p.link ? `<a href="${p.link}" target="_blank" class="text-sm text-accent hover:underline">View Project</a>` : ''}</div><p class="mt-2 text-text_dark leading-relaxed print-text-dark">${p.description.replace(/\n/g, '<br>')}</p></div>`).join('');
                $('#preview-projects-section').style.display = projectsData.some(p => p.name) ? 'block' : 'none';

                saveData();
            };

            const saveData = () => {
                const data = {
                    personal: { name: $('#name').value, title: $('#title').value, email: $('#email').value, phone: $('#phone').value, location: $('#location').value, website: $('#website').value, summary: $('#summary').value },
                    skills: skills,
                    education: Array.from(educationEntries.children).map(el => ({ degree: el.querySelector('.degree').value, institution: el.querySelector('.institution').value, start: el.querySelector('.start').value, end: el.querySelector('.end').value, description: el.querySelector('.description').value })),
                    experience: Array.from(experienceEntries.children).map(el => ({ title: el.querySelector('.job-title').value, company: el.querySelector('.company').value, start: el.querySelector('.start').value, end: el.querySelector('.end').value, description: el.querySelector('.description').value })),
                    projects: Array.from(projectsEntries.children).map(el => ({ name: el.querySelector('.project-name').value, link: el.querySelector('.project-link').value, description: el.querySelector('.description').value }))
                };
                localStorage.setItem('resumeData', JSON.stringify(data));
            };

            const loadData = () => {
                const data = JSON.parse(localStorage.getItem('resumeData'));
                if (data) {
                    $('#name').value = data.personal.name || '';
                    $('#title').value = data.personal.title || '';
                    $('#email').value = data.personal.email || '';
                    $('#phone').value = data.personal.phone || '';
                    $('#location').value = data.personal.location || '';
                    $('#website').value = data.personal.website || '';
                    $('#summary').value = data.personal.summary || '';
                    skills = [];
                    skillsContainer.innerHTML = '';
                    (data.skills || []).forEach(addSkill);
                    educationEntries.innerHTML = '';
                    (data.education || []).forEach(addEducationEntry);
                    if ((data.education || []).length === 0) addEducationEntry();
                    experienceEntries.innerHTML = '';
                    (data.experience || []).forEach(addExperienceEntry);
                    if ((data.experience || []).length === 0) addExperienceEntry();
                    projectsEntries.innerHTML = '';
                    (data.projects || []).forEach(addProjectEntry);
                    if ((data.projects || []).length === 0) addProjectEntry();
                } else {
                    addEducationEntry();
                    addExperienceEntry();
                    addProjectEntry();
                }
                updatePreview();
            };

            const addSkill = (skill) => {
                if (skill && !skills.includes(skill)) {
                    skills.push(skill);
                    const chip = document.createElement('span');
                    chip.className = 'flex items-center space-x-2 bg-accent/10 text-accent px-3 py-1 rounded-full text-sm font-medium border border-accent/20 animate-scaleUp';
                    chip.innerHTML = `<span>${skill}</span><button type="button" class="remove-skill text-accent/50 hover:text-accent transition-colors">&times;</button>`;
                    skillsContainer.appendChild(chip);
                    updatePreview();
                }
            };
            
            const createEntry = (type, data = {}) => {
                const entryDiv = document.createElement('div');
                entryDiv.className = `${type}-entry p-4 rounded-xl space-y-3 border border-border_light bg-background`;
                let innerHTML = `<div class="flex justify-between items-center"><h3 class="font-bold text-text_dark capitalize">${type}</h3><button type="button" class="remove-entry text-accent hover:opacity-90 transition-colors text-sm font-semibold">Remove</button></div>`;
                
                switch(type) {
                    case 'education':
                        innerHTML += `<input type="text" class="degree w-full p-3 rounded-lg focus:ring-2 border border-border_light" placeholder="Degree" value="${data.degree || ''}"><input type="text" class="institution w-full p-3 rounded-lg focus:ring-2 border border-border_light" placeholder="Institution" value="${data.institution || ''}"><div class="grid md:grid-cols-2 gap-4"><input type="month" class="start w-full p-3 rounded-lg focus:ring-2 border border-border_light" value="${data.start || ''}"><input type="month" class="end w-full p-3 rounded-lg focus:ring-2 border border-border_light" value="${data.end || ''}"></div><textarea class="description w-full p-3 rounded-lg focus:ring-2 border border-border_light" rows="3" placeholder="Description or achievements">${data.description || ''}</textarea>`;
                        break;
                    case 'experience':
                        innerHTML += `<input type="text" class="job-title w-full p-3 rounded-lg focus:ring-2 border border-border_light" placeholder="Job Title" value="${data.title || ''}"><input type="text" class="company w-full p-3 rounded-lg focus:ring-2 border border-border_light" placeholder="Company" value="${data.company || ''}"><div class="grid md:grid-cols-2 gap-4"><input type="month" class="start w-full p-3 rounded-lg focus:ring-2 border border-border_light" value="${data.start || ''}"><input type="month" class="end w-full p-3 rounded-lg focus:ring-2 border border-border_light" value="${data.end || ''}"></div><textarea class="description w-full p-3 rounded-lg focus:ring-2 border border-border_light" rows="4" placeholder="Responsibilities (one per line)">${data.description || ''}</textarea>`;
                        break;
                    case 'project':
                        innerHTML += `<input type="text" class="project-name w-full p-3 rounded-lg focus:ring-2 border border-border_light" placeholder="Project Name" value="${data.name || ''}"><input type="url" class="project-link w-full p-3 rounded-lg focus:ring-2 border border-border_light" placeholder="Project Link (Optional)" value="${data.link || ''}"><textarea class="description w-full p-3 rounded-lg focus:ring-2 border border-border_light" rows="4" placeholder="Description and technologies used">${data.description || ''}</textarea>`;
                        break;
                }
                entryDiv.innerHTML = innerHTML;
                return entryDiv;
            };

            const addEducationEntry = (data) => { educationEntries.appendChild(createEntry('education', data)); updatePreview(); };
            const addExperienceEntry = (data) => { experienceEntries.appendChild(createEntry('experience', data)); updatePreview(); };
            const addProjectEntry = (data) => { projectsEntries.appendChild(createEntry('project', data)); updatePreview(); };

            form.addEventListener('input', updatePreview);
            addEducationBtn.addEventListener('click', () => addEducationEntry());
            addExperienceBtn.addEventListener('click', () => addExperienceEntry());
            addProjectBtn.addEventListener('click', () => addProjectEntry());
            
            skillInput.addEventListener('keydown', (e) => {
                if (e.key === 'Enter') {
                    e.preventDefault();
                    addSkill(skillInput.value.trim());
                    skillInput.value = '';
                }
            });

            document.addEventListener('click', (e) => {
                if (e.target.classList.contains('remove-skill') || e.target.parentElement.classList.contains('remove-skill')) {
                    const skillText = e.target.closest('span').querySelector('span').textContent;
                    skills = skills.filter(s => s !== skillText);
                    e.target.closest('span').remove();
                    updatePreview();
                } else if (e.target.classList.contains('remove-entry')) {
                    e.target.closest('.education-entry, .experience-entry, .project-entry').remove();
                    updatePreview();
                }
            });

            resetBtn.addEventListener('click', () => confirmationModal.classList.remove('hidden'));
            modalConfirmBtn.addEventListener('click', () => {
                form.reset();
                skills = [];
                skillsContainer.innerHTML = '';
                educationEntries.innerHTML = '';
                experienceEntries.innerHTML = '';
                projectsEntries.innerHTML = '';
                localStorage.removeItem('resumeData');
                addEducationEntry();
                addExperienceEntry();
                addProjectEntry();
                updatePreview();
                confirmationModal.classList.add('hidden');
            });
            modalCancelBtn.addEventListener('click', () => confirmationModal.classList.add('hidden'));

            sampleBtn.addEventListener('click', () => {
                const sampleData = {
                    personal: { name: 'Abhinav sinha', title: 'Senior Software Engineer', email: 'abhinavsinha8271@gmail.com', phone: '+91xx xx xxx', location: 'bihar india', website: 'abhinav.in', summary: 'Innovative Senior Software Engineer with 100+ years of experience in developing scalable web applications and leading high-performing teams. Proficient in JavaScript, React, and cloud architecture.' },
                    skills: ['JavaScript', 'React', 'Node.js', 'TypeScript', 'AWS', 'Docker', 'SQL', 'Agile Methodologies'],
                    education: [{ degree: 'B.S. in Computer Science', institution: 'University of Technology', start: '2012-09', end: '2016-05', description: 'Graduated with honors, focusing on software development and artificial intelligence.' }],
                    experience: [{ title: 'Senior Software Engineer', company: 'Tech Solutions Inc.', start: '2019-06', end: '2024-01', description: `- Led a team of 5 engineers to develop a new client-facing analytics dashboard.\n- Architected and implemented a microservices-based backend, improving system scalability by 40%.\n- Mentored junior developers, fostering a culture of growth and knowledge sharing.` }, { title: 'Software Engineer', company: 'Web Innovators', start: '2016-06', end: '2019-05', description: `- Developed and maintained front-end features for a high-traffic e-commerce platform using React.\n- Collaborated with designers to create responsive and user-friendly interfaces.` }],
                    projects: [{ name: 'Real-Time Chat Application', link: 'https://github.com', description: 'A full-stack chat application using WebSockets, Node.js, and React for instant messaging.' }]
                };
                form.reset();
                skills = [];
                skillsContainer.innerHTML = '';
                educationEntries.innerHTML = '';
                experienceEntries.innerHTML = '';
                projectsEntries.innerHTML = '';
                $('#name').value = sampleData.personal.name; $('#title').value = sampleData.personal.title; $('#email').value = sampleData.personal.email; $('#phone').value = sampleData.personal.phone; $('#location').value = sampleData.personal.location; $('#website').value = sampleData.personal.website; $('#summary').value = sampleData.personal.summary;
                sampleData.skills.forEach(addSkill);
                sampleData.education.forEach(addEducationEntry);
                sampleData.experience.forEach(addExperienceEntry);
                sampleData.projects.forEach(addProjectEntry);
                updatePreview();
            });

            printBtn.addEventListener('click', () => window.print());
            loadData();
        });