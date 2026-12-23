// An avatar can fail before this deferred script runs. Keep the initials visible.
document.querySelectorAll('.avatar img').forEach(image => {
    if (image.complete) {
        if (!image.naturalWidth) image.remove();
    } else {
        image.addEventListener('error', () => image.remove(), {once: true});
    }
});

const printButton = document.querySelector('.print');
printButton.hidden = false;
printButton.addEventListener('click', () => window.print());

// Keep unfinished profile links local. A real URL needs no script changes.
const pending = document.getElementById('profile-pending');
document.querySelectorAll('.person[href="#profile-pending"]').forEach(link => {
    link.title = 'GitHub Pages link pending';
    link.addEventListener('click', event => {
        event.preventDefault();
        pending.querySelector('span').textContent = link.querySelector('.name').textContent.trim() + '’s GitHub Pages link is pending.';
        pending.classList.add('is-open');
    });
});
pending.querySelector('a').addEventListener('click', () => pending.classList.remove('is-open'));

// Keep the active milestone aligned with the reader, including short sections at page end.
const links = Array.from(document.querySelectorAll('.milestones a'));
const sections = links.map(link => document.querySelector(link.hash));
let current = -1;

function markMilestone() {
    const bottom = window.scrollY + innerHeight >= document.documentElement.scrollHeight - 4;
    let selected = 0;
    for (let i = 1; i < sections.length; i++) {
        const top = sections[i].getBoundingClientRect().top;
        if (top <= 100 || (bottom && top < innerHeight)) selected = i;
    }
    if (bottom) {
        const requested = links.findIndex(link => link.hash === location.hash);
        if (requested > 0 && sections[requested].getBoundingClientRect().bottom > 0) selected = requested;
        const reference = document.querySelector('.references :target');
        if (reference && reference.getBoundingClientRect().top >= 0) selected = 0;
    }
    if (selected === current) return;
    links.forEach((link, i) => {
        if (i === selected) link.setAttribute('aria-current', 'location');
        else link.removeAttribute('aria-current');
    });
    current = selected;
}

for (const event of ['scroll', 'resize', 'hashchange', 'pageshow']) {
    window.addEventListener(event, markMilestone, {passive: true});
}
markMilestone();
