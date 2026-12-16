const track = document.querySelector('#project-track');
const controls = document.querySelector('.project-controls');
const projects = [...track.querySelectorAll('.project')];
const [previous, next] = controls.querySelectorAll('button');
let requestedPosition;

function scrollLimit() {
  return track.scrollWidth - track.clientWidth;
}

function updateControls() {
  if (requestedPosition !== undefined && Math.abs(track.scrollLeft - requestedPosition) < 2) {
    requestedPosition = undefined;
  }

  previous.setAttribute('aria-disabled', track.scrollLeft < 2);
  next.setAttribute('aria-disabled', track.scrollLeft >= scrollLimit() - 2);
}

function goTo(position) {
  requestedPosition = Math.min(scrollLimit(), Math.max(0, position));
  track.scrollTo({ left: requestedPosition });
  updateControls();
}

function move(direction) {
  const current = requestedPosition ?? track.scrollLeft;
  const step = projects[1].offsetLeft - projects[0].offsetLeft;
  goTo((Math.round(current / step) + direction) * step);
}

function clearRequestedPosition() {
  requestedPosition = undefined;
}

track.classList.add('project-track--scrollable');
track.tabIndex = 0;
track.setAttribute('role', 'group');
track.setAttribute('aria-label', 'Projects carousel');
controls.hidden = false;
updateControls();

controls.addEventListener('click', (event) => {
  const button = event.target.closest('button');

  if (button && button.getAttribute('aria-disabled') === 'false') {
    move(Number(button.dataset.direction));
  }
});

track.addEventListener('keydown', (event) => {
  if (event.target !== track || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) {
    return;
  }

  switch (event.key) {
    case 'ArrowLeft':
      move(-1);
      break;
    case 'ArrowRight':
      move(1);
      break;
    case 'Home':
      goTo(0);
      break;
    case 'End':
      goTo(scrollLimit());
      break;
    default:
      return;
  }

  event.preventDefault();
});

track.addEventListener('scroll', updateControls, { passive: true });
track.addEventListener('scrollend', clearRequestedPosition);
track.addEventListener('pointerdown', clearRequestedPosition, { passive: true });
track.addEventListener('wheel', clearRequestedPosition, { passive: true });
window.addEventListener('resize', () => {
  clearRequestedPosition();
  updateControls();
});
