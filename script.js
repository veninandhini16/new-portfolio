
// Hide loader after 3 seconds
window.addEventListener('load', () => {
  setTimeout(() => {
    const loader = document.getElementById('loader');
    loader.style.opacity = '0';
    setTimeout(() => {
      loader.style.display = 'none';
    }, 500); // Match transition time
  }, 3000); // 3 seconds
});




  // Scroll progress bar + skill animation
  window.addEventListener('scroll', () => {
    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrolled = (winScroll / height) * 100;
    document.getElementById("progress-bar").style.width = scrolled + "%";

    const skills = document.querySelectorAll('.progress-bar-fill');
    skills.forEach((skill, index) => {
      const rect = skill.getBoundingClientRect();
      if(rect.top < window.innerHeight - 50 && !skill.classList.contains('filled')){
        setTimeout(() => {
          skill.style.width = skill.getAttribute('data-progress');
          skill.classList.add('filled');
        }, index * 300);
      }
    });
  });
  // Scroll progress bar
  window.addEventListener('scroll', () => {
    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrolled = (winScroll / height) * 100;
    document.getElementById("progress-bar").style.width = scrolled + "%";
  });
 
// Scroll animation for timeline
const timelineItems = document.querySelectorAll('.timeline-item');
function showTimeline() {
    const trigger = window.innerHeight * 0.85;
    timelineItems.forEach(item => {
        const boxTop = item.getBoundingClientRect().top;
        if(boxTop < trigger) item.classList.add('show');
    });
}
window.addEventListener('scroll', showTimeline);
window.addEventListener('load', showTimeline);


// Hamburger Toggle
// Hamburger toggle
const menu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
menu.addEventListener('click', () => {
  navLinks.classList.toggle('active');
  menu.classList.toggle('active');
});

// Scroll progress bar
window.addEventListener('scroll', () => {
  const scrollTop = window.scrollY;
  const docHeight = document.body.scrollHeight - window.innerHeight;
  const scrolled = (scrollTop / docHeight) * 100;
  document.getElementById('progress-bar').style.width = scrolled + "%";
});
