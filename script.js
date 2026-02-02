const menuBtn = document.querySelector('#menuBtn');
const sidebar = document.querySelector('#sidebar');

const mq = window.matchMedia('(max-width: 600px)');

function applyResponsiveState(m) {
  // if small screen, start hidden; if large, ensure shown
  if (m.matches) {
    sidebar.classList.add('hidden'); // CSS must define .hidden { display: none; }
  } else {
    sidebar.classList.remove('hidden');
  }
}

// initial run
applyResponsiveState(mq);

// listen for changes (modern browsers)
mq.addEventListener('change', e => applyResponsiveState(e.target));

// toggle on click — works regardless of current media state
menuBtn.addEventListener('click', () => sidebar.classList.toggle('hidden'));
