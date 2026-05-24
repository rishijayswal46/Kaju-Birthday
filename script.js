// ── PAGE NAVIGATION ──────────────────────────────────────────────────────────
function goToPage(n) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  const next = document.getElementById('page' + n);
  if (next) next.classList.add('active');

  // re-trigger fade-in animations on page 5
  if (n === 5) {
    document.querySelectorAll('.fade-line, .left-fade').forEach(el => {
      el.style.animation = 'none';
      void el.offsetHeight;
      el.style.animation = '';
    });
  }
}

// ── WIRING UP NAVIGATION ELEMENTS ────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {

  // Page 1: full-page area → page 2 + start music
  document.getElementById('sealBtn').addEventListener('click', () => {
    goToPage(2);
    const music = document.getElementById('bgMusic');
    if (music) {
      music.currentTime = 0;
      music.play().catch(() => {}); // silently ignore autoplay blocks
    }
  });

  // Page 2: double arrow → page 3
  document.getElementById('toPage3').addEventListener('click', () => goToPage(3));

  // Page 3: Press button → page 4
  document.getElementById('toPage4').addEventListener('click', () => goToPage(4));

  // Page 4: clicking anywhere → page 5
  const page4 = document.getElementById('page4');
  if (page4) {
    page4.addEventListener('click', (e) => {
      const uploadLabel = document.getElementById('p4UploadLabel');
      if (uploadLabel && uploadLabel.contains(e.target)) return;
      goToPage(5);
    });
  }
});

// ── IMAGE LOADERS ─────────────────────────────────────────────────────────────

function loadImg(input, imgId, phId) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const img = document.getElementById(imgId);
    if (img) { img.src = e.target.result; img.style.display = 'block'; }
    if (phId) {
      const ph = document.getElementById(phId);
      if (ph) ph.style.display = 'none';
    }
  };
  reader.readAsDataURL(file);
}

function loadP4Collage(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const img = document.getElementById('p4-collage-img');
    if (img) { img.src = e.target.result; img.style.display = 'block'; }
    const ph = document.getElementById('p4-upload-text');
    if (ph) ph.textContent = '✓ collage added';
    const hint = document.getElementById('p4Hint');
    if (hint) hint.style.opacity = '0.6';
  };
  reader.readAsDataURL(file);
}

function loadSlot(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const container = input.closest('.pol-inner, .photo-slot, .car-slot, .spotify-photo-slot, .balloon-photo-slot, .shape-slot, .cake-slice-photo');
    if (!container) return;

    const ph = container.querySelector('.pol-ph, span');
    if (ph) ph.style.display = 'none';

    let img = container.querySelector('img.pol-img') || container.querySelector('img');
    if (!img) {
      img = document.createElement('img');
      img.className = 'pol-img';
      container.appendChild(img);
    }
    img.src = e.target.result;
    img.style.display = 'block';
  };
  reader.readAsDataURL(file);
}

// ── CAKE IMAGE LOADERS ────────────────────────────────────────────────────────

function loadCakeImg(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const img = document.getElementById('cake-bg-img');
    if (img) { img.src = e.target.result; img.style.display = 'block'; }
    const ph = document.getElementById('cake-ph-text');
    if (ph) ph.style.display = 'none';
  };
  reader.readAsDataURL(file);
}

function loadSliceImg(input) {
  const file = input.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = e => {
    const img = document.getElementById('cake-slice-img');
    if (img) { img.src = e.target.result; img.style.display = 'block'; }
    const ph = document.getElementById('slice-ph-text');
    if (ph) ph.style.display = 'none';
  };
  reader.readAsDataURL(file);
}

// ── CAKE SLICE SLIDE ──────────────────────────────────────────────────────────
let cakeSlid = false;

function toggleCakeSlice() {
  const sliceDiv = document.getElementById('cakeSliceDiv');
  const noteDiv  = document.getElementById('cakeNoteDiv');
  if (!sliceDiv || !noteDiv) return;

  cakeSlid = !cakeSlid;
  if (cakeSlid) {
    sliceDiv.classList.add('slid');
    noteDiv.classList.add('slid');
  } else {
    sliceDiv.classList.remove('slid');
    noteDiv.classList.remove('slid');
  }
}
