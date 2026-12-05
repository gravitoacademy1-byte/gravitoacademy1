'use strict';
const $ = s => document.querySelector(s); const $$ = s => [...document.querySelectorAll(s)];
const slides = [
    { tag: 'ADMISSIONS OPEN · CLASSES 8–12', title: 'Big dreams.<br>Strong foundations.<br><em>Your future starts here.</em>', description: 'From your first “I get it!” to your next big achievement. Learn, practise, and grow with a team that knows you by name.', image: 'students.webp', alt: 'Representative image of Indian students holding notebooks', cta: 'Find your batch ↗', href: '#enquire', score: '96.24 <span>percentile</span>', label: 'Gunja Ramesh Yadav · MHT-CET' },
    { tag: 'RESULTS THAT SPEAK', title: 'Their hard work.<br>Our proud moments.<br><em>Your inspiration.</em>', description: 'Celebrate the achievements of our students—from Maharashtra Board results to MHT-CET milestones. Every step forward matters.', image: 'study.webp', alt: 'Representative image of a student revising; not a pictured topper', cta: 'View student results ↗', href: '#results', score: '93<span>% in SSC</span>', label: 'Sharma Rishabh Virendra · Math: 98' },
    { tag: 'MHT-CET · JEE · NEET', title: 'Your ambition.<br>A focused plan.<br><em>Get exam ready.</em>', description: 'Build clear concepts, practise purposefully, and prepare with confidence. Explore CET computer-based mock tests and entrance exam guidance.', image: 'computers.webp', alt: 'Representative students practising on laptops', cta: 'Explore exam preparation ↗', href: '#cet', score: 'PCM <span>/ PCB</span>', label: 'Concepts · Practice · Computer-based mocks' },
    { tag: 'CLASSES 8–12 · ACADEMIC JOURNEY', title: 'Start strong.<br>Keep growing.<br><em>Go further.</em>', description: 'Foundation and boards in Classes 8–10. Advanced concepts in Class 11. HSC, revision, and entrance preparation in Class 12.', image: 'students.webp', alt: 'Representative Indian students with books', cta: 'Explore your programs ↗', href: '#programs', score: '8–12 <span>classes</span>', label: 'A connected path from foundations to exams' },
    { tag: 'MORE THAN JUST CLASSES', title: 'A question today.<br>Confidence tomorrow.<br><em>We’re with you.</em>', description: 'Small batches, faculty guidance, regular assessments, and parent updates. A support system that helps every student move forward.', image: 'classroom.webp', alt: 'Representative teacher helping students with their work', cta: 'Discover our support ↗', href: '#support', score: '25 <span>students</span>', label: 'Small batches. Focused personal attention.' }
];
const reduceMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;
const HERO_DELAY = 4000;
let slideIndex = 0; let paused = reduceMotion; let heroTimer = null; const hero = $('.hero');
function setSlide(i) { slideIndex = (i + slides.length) % slides.length; const s = slides[slideIndex]; $('#hero-tag').textContent = s.tag; $('#hero-title').innerHTML = s.title; $('#hero-description').textContent = s.description; $('#hero-image').src = s.image; $('#hero-image').alt = s.alt; $('#hero-cta').textContent = s.cta; $('#hero-cta').href = s.href; $('#hero-float').innerHTML = s.score; $('#hero-float-label').textContent = s.label; $$('[data-slide]').forEach(b => { let active = +b.dataset.slide === slideIndex; b.classList.toggle('selected', active); if (active) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); }); $('#hero-stage').classList.remove('changing'); void $('#hero-stage').offsetWidth; $('#hero-stage').classList.add('changing'); }
function updatePlay() { $('#hero-play').textContent = paused ? '▷' : 'Ⅱ'; $('#hero-play').setAttribute('aria-label', paused ? 'Play slideshow' : 'Pause slideshow'); }
function restartHeroTimer() { clearTimeout(heroTimer); if (paused || document.hidden) return; heroTimer = setTimeout(() => { setSlide(slideIndex + 1); restartHeroTimer(); }, HERO_DELAY); }
function goToHeroSlide(i) { setSlide(i); restartHeroTimer(); }
updatePlay();
$('#hero-prev').addEventListener('click', () => goToHeroSlide(slideIndex - 1)); $('#hero-next').addEventListener('click', () => goToHeroSlide(slideIndex + 1)); $('#hero-play').addEventListener('click', () => { paused = !paused; updatePlay(); restartHeroTimer(); }); $$('[data-slide]').forEach(b => b.addEventListener('click', () => goToHeroSlide(+b.dataset.slide))); document.addEventListener('visibilitychange', restartHeroTimer); restartHeroTimer();
let touchX = null; $('#hero-stage').addEventListener('touchstart', e => touchX = e.changedTouches[0].clientX, { passive: true }); $('#hero-stage').addEventListener('touchend', e => { if (touchX !== null) { const d = e.changedTouches[0].clientX - touchX; if (Math.abs(d) > 65) goToHeroSlide(slideIndex + (d < 0 ? 1 : -1)); touchX = null; } }, { passive: true });
const courses = [
    { name: 'Foundation & Board Preparation', group: 'school', tag: 'CLASSES 8–10', image: 'students.webp', description: 'Build strong fundamentals, regular study habits, and confidence for Maharashtra State Board examinations.', enquiry: 'Classes 8–10 · Foundation & Boards', meta: 'Pre-foundation', detail: 'For Classes 8, 9 and 10. Concept building, chapter-wise tests, and a steady study routine help students prepare for their Class 10 board examinations.' },
    { name: '11th & 12th Academic Preparation', group: 'hsc', tag: 'CLASSES 11–12', image: 'classroom.webp', description: 'Go deeper into subject concepts with consistent practice and focused preparation for HSC examinations.', enquiry: 'Classes 11–12 · Academic Preparation', meta: 'HSC / Maharashtra Board', detail: 'Class 11 develops advanced concepts and problem-solving. Class 12 focuses on HSC board preparation, revision and JEE/CET readiness. Ask us about available subjects and batch timings.' },
    { name: 'CET, JEE & NEET Preparation', group: 'exam', tag: 'COMPETITIVE EXAMS', image: 'computers.webp', description: 'Build concepts, sharpen problem-solving, and practise with an exam-focused approach.', enquiry: 'MHT-CET Preparation', meta: 'PCM / PCB pathways', detail: 'MHT-CET preparation covers Physics, Chemistry, Mathematics (PCM) or Biology (PCB), as applicable. Chapter-wise tests, study guidance, doubt-solving, and computer-based CET mocks on laptops support exam readiness. Board + CET preparation begins in July, with dedicated CET focus from October to March. Ask for current JEE and NEET batch details, materials, fees, and dates.' },
    { name: 'Advanced Batch', group: 'exam', tag: 'CLASS 12 PASSED', image: 'computers.webp', description: 'Specialized coaching for students taking the next step into competitive entrance preparation.', enquiry: 'Advanced Batch · Class 12 Passed', meta: 'Entrance preparation', detail: 'For Class 12 passed students planning competitive entrance preparation. Discuss your target examination with the academy for subjects, schedule, eligibility, and the appropriate batch.' },
    { name: 'Crash Course', group: 'exam', tag: 'CLASS 12 PASSED', image: 'study.webp', description: 'Focused revision and exam strategy for students preparing in the final stretch.', enquiry: 'Crash Course', meta: 'Revision & exam strategy', detail: 'Quick revision, prioritised practice, and exam strategy for last-minute preparation. The academy can confirm the current course duration, available subjects, and entrance exams covered.' },
    { name: 'Scholarship Opportunities', group: 'school', tag: 'GSAT & GNAT', image: 'students.webp', description: 'Let your preparation open new doors with merit-based scholarship assessments.', enquiry: 'GSAT Scholarship Test', meta: 'Assessment & guidance', detail: 'GSAT is for school students in Classes 8–12. GNAT is for Class 12 passed students planning competitive preparation. Ask the academy for current test dates, criteria, scholarship slabs, and registration details.' }
];
function renderCourses(filter) { $('#course-grid').innerHTML = courses.map((c, i) => ({ c, i })).filter(({ c }) => filter === 'all' || c.group === filter).map(({ c, i }) => `<article class="course-card"><div class="course-image"><img src="${c.image}" alt="Representative learning image" loading="lazy" width="400" height="220"><span>${c.tag}</span></div><div class="course-body"><h3>${c.name}</h3><p>${c.description}</p><div class="course-bottom"><span>${c.meta}</span><button class="text-link" data-course="${i}">View details ↗</button></div></div></article>`).join(''); }
$$('[data-course-filter]').forEach(b => b.addEventListener('click', () => { $$('[data-course-filter]').forEach(x => { const a = x === b; x.classList.toggle('active', a); x.setAttribute('aria-pressed', String(a)); }); renderCourses(b.dataset.courseFilter); })); renderCourses('all');
const results = { cet: [['Gunja Ramesh Yadav', '96.24', 'Class 12 · HSC'], ['Koiri Sayali Janardan', '94.82', 'Class 12 · HSC'], ['Varma Shalu Sunil', '90.89', 'Class 12 · HSC']], ssc: [['Sharma Rishabh Virendra', '93', 'Math: 98 · Science: 93'], ['Ayush Promod Pandey', '91', 'Math: 96 · Science: 91'], ['Sujal', '90', 'Class 10 · Maharashtra Board']] };
const RESULTS_DELAY = 4000;
let resultKey = 'cet'; let resultsVisible = false; let resultsTimer = null;
const resultsSection = $('#results'); const resultGrid = $('#result-grid');
function showResults(key) { resultKey = key; $$('[data-result]').forEach(b => { b.classList.toggle('active', b.dataset.result === key); b.setAttribute('aria-pressed', String(b.dataset.result === key)); }); resultGrid.innerHTML = results[key].map(r => `<article class="result-card"><span class="result-kicker">${key === 'cet' ? 'MHT-CET' : 'SSC · MAHARASHTRA BOARD'}</span><div class="result-medal" aria-hidden="true">★</div><div class="result-score">${r[1]}${key === 'ssc' ? '%' : ''}</div><p class="result-unit">${key === 'cet' ? 'PERCENTILE' : 'OVERALL PERCENTAGE'}</p><h3>${r[0]}</h3><small>${r[2]}</small></article>`).join(''); resultGrid.scrollLeft = 0; resultGrid.classList.remove('changing'); void resultGrid.offsetWidth; resultGrid.classList.add('changing'); }
function restartResultsTimer() { clearTimeout(resultsTimer); if (reduceMotion || !resultsVisible || document.hidden) return; resultsTimer = setTimeout(() => { showResults(resultKey === 'cet' ? 'ssc' : 'cet'); restartResultsTimer(); }, RESULTS_DELAY); }
function goToResults(key) { showResults(key); restartResultsTimer(); }
$$('[data-result]').forEach(b => b.addEventListener('click', () => goToResults(b.dataset.result)));['#results-prev', '#results-next'].forEach(id => $(id).addEventListener('click', () => goToResults(resultKey === 'cet' ? 'ssc' : 'cet')));
document.addEventListener('visibilitychange', restartResultsTimer);
if ('IntersectionObserver' in window) { new IntersectionObserver(entries => { resultsVisible = entries[0].isIntersecting; restartResultsTimer(); }, { threshold: 0.25 }).observe(resultsSection); } else { resultsVisible = true; }
showResults('cet'); restartResultsTimer();
const track = $('#facility-track'); $('#facility-prev').addEventListener('click', () => track.scrollBy({ left: -(track.firstElementChild.getBoundingClientRect().width + 22), behavior: 'smooth' })); $('#facility-next').addEventListener('click', () => track.scrollBy({ left: track.firstElementChild.getBoundingClientRect().width + 22, behavior: 'smooth' }));
const menu = $('#menu'), nav = $('#nav'); function closeMenu() { nav.classList.remove('open'); menu.setAttribute('aria-expanded', 'false'); menu.setAttribute('aria-label', 'Open menu'); } menu.addEventListener('click', () => { let open = nav.classList.toggle('open'); menu.setAttribute('aria-expanded', String(open)); menu.setAttribute('aria-label', open ? 'Close menu' : 'Open menu'); }); nav.querySelectorAll('a').forEach(a => a.addEventListener('click', closeMenu)); document.addEventListener('keydown', e => { if (e.key === 'Escape' && nav.classList.contains('open')) { closeMenu(); menu.focus(); } }); document.addEventListener('click', e => { if (!e.target.closest('header')) closeMenu(); });
const dialog = $('#info-dialog'); function openDialog(html) { $('#dialog-content').innerHTML = html; dialog.showModal(); } $('.dialog-close').addEventListener('click', () => dialog.close()); dialog.addEventListener('click', e => { if (e.target === dialog) { const r = dialog.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) dialog.close(); } });
const articles = { revision: { title: 'How to build a 30-day revision routine', body: '<h3>Days 1–3: Know your starting point</h3><p>List your chapters. Mark each as confident, needs practice, or needs help. Use a short self-test rather than guessing.</p><h3>Days 4–15: Build understanding</h3><p>Plan achievable daily study blocks. Mix a difficult topic with a familiar one. Solve questions without your notes, then check and record mistakes.</p><h3>Days 16–23: Connect and practise</h3><p>Work through mixed chapter questions and timed sections. Ask your teacher about recurring errors. Keep a short revision notebook.</p><h3>Days 24–28: Rehearse</h3><p>Practise full papers in a timed setting where possible. Review each paper carefully before attempting the next one.</p><h3>Days 29–30: Consolidate</h3><p>Revisit key concepts and your error log. Keep breaks, meals, and sleep consistent. Adjust this plan with your faculty to suit your actual exam date and syllabus.</p>' }, mistakes: { title: 'Top 7 mistakes students make before exams', body: '<ol><li><b>Only rereading:</b> Close the book and try to recall or solve something.</li><li><b>Avoiding difficult chapters:</b> Break them into small topics and ask for help.</li><li><b>Ignoring mistakes:</b> Keep an error log and revisit it.</li><li><b>Skipping timed practice:</b> Learn how much time each section needs.</li><li><b>Making unrealistic timetables:</b> Leave room for breaks and revision.</li><li><b>Changing resources constantly:</b> Finish and review a manageable set.</li><li><b>Leaving the exam-day plan to chance:</b> Check the official instructions, required documents, and travel arrangements beforehand.</li></ol>' }, doubts: { title: 'Doubt-solving strategies that actually work', body: '<h3>Show where you got stuck</h3><p>Bring the question, your working, and the exact step you could not explain. This helps your teacher address the underlying gap.</p><h3>Ask about the reason</h3><p>Instead of only asking for the answer, ask why a method applies and when it would not work.</p><h3>Try a similar problem</h3><p>After the explanation, solve another example on your own. If you still need the same hint, revisit the concept.</p><h3>Keep a doubt notebook</h3><p>Write down the question, the idea you missed, and one example. Review recurring doubts before tests.</p>' } };
document.addEventListener('click', e => { const course = e.target.closest('[data-course]'); if (course) { let c = courses[+course.dataset.course]; openDialog(`<span class="eyebrow">${c.tag}</span><h2>${c.name}</h2><p>${c.detail}</p><a href="#enquire" class="btn primary" data-interest="${c.enquiry}">Enquire about this course ↗</a>`); } const article = e.target.closest('[data-article]'); if (article) { let a = articles[article.dataset.article]; openDialog(`<span class="eyebrow">STUDY GUIDE</span><h2>${a.title}</h2>${a.body}`); } const interest = e.target.closest('[data-interest]'); if (interest) { $('#interest').value = interest.dataset.interest; if (dialog.open) dialog.close(); } const policy = e.target.closest('[data-policy]'); if (policy) { const name = policy.dataset.policy; let body = name === 'Privacy Policy' ? 'This website uses Netlify Forms to receive enquiry details. Submitted information may be stored in the site’s Netlify form submissions area and may be included in configured form-notification emails to the academy. Contact the academy for its current policy on handling received student and parent information.' : name === 'Disclaimer' ? 'Selected results and institutional figures are supplied by the academy and the earlier website. Exact result years are not supplied. Individual results do not guarantee future outcomes. Classroom and student photographs on this site are representative generated imagery, not photographs of named toppers, faculty, or academy premises. Confirm course schedules, facilities, fees, and scholarship criteria directly with the academy.' : `The reference website lists ${name.toLowerCase()} but does not provide the full policy text. Please request the academy’s current written ${name.toLowerCase()} before admission or payment. No payments or confirmed registrations are collected through this website.`; openDialog(`<h2>${name}</h2><p>${body}</p><a href="mailto:gravitoacademy1@gmail.com?subject=${encodeURIComponent('Request for ' + name)}" class="btn primary">Request details by email ↗</a>`); } });
const form = $('#enquiry-form');
const submitButton = $('#send-enquiry');
const emailField = form.elements.email;
const phoneField = form.elements.phone;
const emailRequiredMark = $('#email-required');

function updateChannel(clearStatus = true) {
    const channel = form.elements.channel.value;
    const isEmail = channel === 'email';

    // Email is required ONLY when Email is selected.
    emailField.required = isEmail;
    emailField.setAttribute('aria-required', String(isEmail));

    // Phone is optional for both WhatsApp and Email.
    phoneField.required = false;
    phoneField.removeAttribute('aria-required');

    // Show/hide the required * beside Email.
    if (emailRequiredMark) {
        emailRequiredMark.hidden = !isEmail;
    }

    // Update button and helper text without changing design.
    if (isEmail) {
        submitButton.textContent = 'Send enquiry by email ↗';

        $('#form-note').textContent =
            'Your enquiry will be sent directly through this website. No email app will open.';
    } else {
        submitButton.textContent = 'Continue on WhatsApp ↗';

        $('#form-note').textContent =
            'Your enquiry will be saved through this website, then WhatsApp will open with the details ready to send.';
    }

    if (clearStatus) {
        $('#form-status').textContent = '';
        $('#form-status').removeAttribute('data-state');
    }
}


function enquiryMessage(data) {
    return `Hello Gravito Academy,

My name: ${data.get('name').trim()}
I am a: ${data.get('role')}
Interested in: ${data.get('course')}
Email: ${data.get('email') || 'Not provided'}
Phone: ${data.get('phone') || 'Not provided'}

${data.get('message').trim() || 'Please share course details, batch timings, fees, and the admission process.'}`;
}


function openWhatsApp(data) {
    const message = enquiryMessage(data);

    const whatsappURL =
        'https://wa.me/919372792949?text=' +
        encodeURIComponent(message);

    window.location.href = whatsappURL;
}


form.addEventListener('change', e => {
    if (e.target.name === 'channel') {
        updateChannel();
    }
});


form.addEventListener('submit', async e => {
    e.preventDefault();

    // Apply correct validation rules first.
    updateChannel(false);

    if (!form.reportValidity()) {
        return;
    }

    const formData = new FormData(form);
    const selectedChannel = formData.get('channel');

    submitButton.disabled = true;

    $('#form-status').textContent = '';
    $('#form-status').removeAttribute('data-state');

    if (selectedChannel === 'email') {
        submitButton.textContent = 'Sending enquiry…';
    } else {
        submitButton.textContent = 'Saving enquiry…';
    }

    try {
        // Send to Netlify.
        const response = await fetch('/', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/x-www-form-urlencoded'
            },
            body: new URLSearchParams(formData).toString()
        });

        if (!response.ok) {
            throw new Error(
                `Submission failed with status ${response.status}`
            );
        }

        // =========================
        // EMAIL SUCCESS
        // =========================
        if (selectedChannel === 'email') {
            $('#form-status').textContent =
                '✓ Thank you! Your enquiry has been sent successfully. We’ll get back to you soon.';

            $('#form-status').setAttribute(
                'data-state',
                'success'
            );

            // Reset all entered fields.
            form.reset();

            // Restore default validation/button state.
            updateChannel(false);
        }

        // =========================
        // WHATSAPP SUCCESS
        // =========================
        else {
            $('#form-status').textContent =
                '✓ Enquiry saved successfully. Opening WhatsApp…';

            $('#form-status').setAttribute(
                'data-state',
                'success'
            );

            // Keep the submitted values inside formData,
            // then reset the visible form.
            form.reset();
            updateChannel(false);

            // Give visitor a moment to see success message,
            // then open WhatsApp with submitted details.
            setTimeout(() => {
                openWhatsApp(formData);
            }, 700);
        }

    } catch (error) {
        console.error('Enquiry submission failed:', error);

        if (selectedChannel === 'email') {
            $('#form-status').textContent =
                'We could not send your enquiry right now. Please check your connection and try again.';

            $('#form-status').setAttribute(
                'data-state',
                'error'
            );
        } else {
            $('#form-status').textContent =
                'We could not save the enquiry on the website, but WhatsApp will still open so you can send it directly.';

            $('#form-status').setAttribute(
                'data-state',
                'error'
            );

            // Don't reset on failure.
            setTimeout(() => {
                openWhatsApp(formData);
            }, 700);
        }

    } finally {
        submitButton.disabled = false;

        // Restore correct button text.
        updateChannel(false);
    }
});


updateChannel(); $('#year').textContent = new Date().getFullYear();
