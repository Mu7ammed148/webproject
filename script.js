// Filter Logic
function filterProjects(category) {
    const projects = document.querySelectorAll('.project-card');
    const btns = document.querySelectorAll('.filter-btn');

    btns.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    projects.forEach(project => {
        if (category === 'all' || project.dataset.category === category) {
            project.style.display = 'block';
        } else {
            project.style.display = 'none';
        }
    });
}

// Modal Logic Updated
function openModal(el){
    document.getElementById('modalImg').src = el.dataset.img;
    document.getElementById('modalTitle').innerText = el.dataset.title;
    document.getElementById('modalDesc').innerText = el.dataset.desc;
    
    // تحديث رابط البيهانس
    document.getElementById('modalLink').href = el.dataset.link || "#";

    document.getElementById('projectModal').classList.add('active');
}
function closeModal(){
    document.getElementById('projectModal').classList.remove('active');
}
function toggleFAQ(el){
    el.classList.toggle('active');
    el.querySelector('span').innerText = el.classList.contains('active') ? '-' : '+';
}
function toggleMenu() {
    var menu = document.getElementById('mobileMenu');
    menu.style.display = (menu.style.display === 'flex') ? 'none' : 'flex';
}