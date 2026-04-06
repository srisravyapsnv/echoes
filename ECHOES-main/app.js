// ============================================================
// ECHOES — App Logic
// ============================================================

let cursorChar = null;
let mouseX = 0, mouseY = 0, charX = 0, charY = 0;

// ── Cursor ────────────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  cursorChar = document.getElementById('cursor-character');

  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  (function animateCharacter() {
    const dx = mouseX - charX;
    const dy = mouseY - charY;
    charX += dx * 0.15;
    charY += dy * 0.15;
    cursorChar.style.left      = (charX - 30) + 'px';
    cursorChar.style.top       = (charY - 30) + 'px';
    cursorChar.style.transform = `rotate(${Math.atan2(dy, dx) * (180 / Math.PI) * 0.1}deg)`;
    requestAnimationFrame(animateCharacter);
  })();
});

// ── Travel animation ──────────────────────────────────────────
function travelToElement(el, callback, duration = 850) {
  const rect = el.getBoundingClientRect();
  const tx = rect.left + rect.width / 2;
  const ty = rect.top  + rect.height / 2;

  cursorChar.classList.add('traveling');
  cursorChar.style.left      = (tx - 30) + 'px';
  cursorChar.style.top       = (ty - 30) + 'px';
  cursorChar.style.transform = 'scale(1.3) rotate(720deg)';
  charX = tx; charY = ty;

  setTimeout(() => {
    cursorChar.classList.remove('traveling');
    cursorChar.style.transform = 'scale(1) rotate(0deg)';
    callback();
  }, duration);
}

function showStorySelection() {
  const btn = document.querySelector('.enter-btn');
  travelToElement(btn, () => switchPage('hero-page', 'story-selection'));
}

function backToSelection() {
  if (!storyEngine.currentStory || storyEngine.roundNumber === 0 ||
      confirm('Leave this story? Your progress will be lost.')) {
    storyEngine.reset();
    switchPage('story-page', 'story-selection');
  }
}

function switchPage(hideId, showId) {
  if (hideId) document.getElementById(hideId)?.classList.remove('active');
  document.getElementById(showId).classList.add('active');
}

// ── Start a story ─────────────────────────────────────────────
function startStory(storyId) {
  const card = document.querySelector(`[data-story="${storyId}"]`);
  travelToElement(card, () => {
    storyEngine.initialize(storyId);
    switchPage('story-selection', 'story-page');

    document.getElementById('story-title').textContent = STORIES[storyId].title;
    document.getElementById('story-text').innerHTML   = '';
    document.getElementById('choices-container').innerHTML = '';
    document.getElementById('choices-container').style.display = 'none';

    updateProgress();
    renderNode(storyEngine.getCurrentNode(), false);
  });
}

// ── Render a node ─────────────────────────────────────────────
function renderNode(node, append) {
  if (!node) { console.error('renderNode called with null node'); return; }

  appendStoryText(node.text, append);

  if (storyEngine.isEnding()) {
    // Slight delay so the text fades in before ending appears
    setTimeout(showEnding, 900);
  } else {
    setTimeout(() => renderChoices(node.choices), 600);
  }
}

// ── Append story text ─────────────────────────────────────────
function appendStoryText(raw, clear) {
  const el = document.getElementById('story-text');
  if (clear) el.innerHTML = '';

  const p = document.createElement('p');
  p.style.opacity = '0';
  // Convert *…* to <em>
  p.innerHTML = raw.replace(/\*(.*?)\*/g, '<em>$1</em>');
  el.appendChild(p);

  // Trigger fade-in on next frame
  requestAnimationFrame(() => requestAnimationFrame(() => {
    p.style.transition = 'opacity 0.8s ease-in';
    p.style.opacity    = '1';
  }));

  p.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
}

// ── Render choices ─────────────────────────────────────────────
function renderChoices(choices) {
  const container = document.getElementById('choices-container');
  container.innerHTML = '';
  container.style.display = 'flex';

  if (!choices || choices.length === 0) {
    container.style.display = 'none';
    return;
  }

  choices.forEach((choice, i) => {
    const btn = document.createElement('button');
    btn.className   = 'choice-btn';
    btn.style.opacity   = '0';
    btn.style.transform = 'translateY(20px)';
    btn.innerHTML = choice.label +
      (choice.hint
        ? `<br><small style="opacity:0.65;font-size:0.82em;">(${choice.hint})</small>`
        : '');

    btn.addEventListener('click', () => handleChoice(i, choice.label, btn));
    container.appendChild(btn);

    setTimeout(() => {
      btn.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
      btn.style.opacity    = '1';
      btn.style.transform  = 'translateY(0)';
    }, i * 160 + 100);
  });
}

// ── Handle a choice ───────────────────────────────────────────
function handleChoice(idx, label, btn) {
  // Immediately disable all buttons to prevent double-click
  document.querySelectorAll('.choice-btn').forEach(b => {
    b.style.pointerEvents = 'none';
    b.style.opacity       = '0.5';
  });

  travelToElement(btn, () => {
    // Show "you chose" crumb
    addChoiceCrumb(label);

    // Advance the engine
    let nextNode;
    try {
      nextNode = storyEngine.makeChoice(idx);
    } catch (e) {
      console.error('Engine error:', e);
      return;
    }

    updateProgress();

    // Clear old choices
    const container = document.getElementById('choices-container');
    container.innerHTML   = '';
    container.style.display = 'none';

    // Render next node after a short pause
    setTimeout(() => renderNode(nextNode, true), 350);
  }, 700);
}

// ── Choice breadcrumb ─────────────────────────────────────────
function addChoiceCrumb(label) {
  const el    = document.getElementById('story-text');
  const crumb = document.createElement('p');
  crumb.className    = 'choice-crumb';
  crumb.style.opacity = '0';
  crumb.innerHTML = `<strong>you chose:</strong> ${label}`;
  el.appendChild(crumb);
  requestAnimationFrame(() => requestAnimationFrame(() => {
    crumb.style.transition = 'opacity 0.5s ease-in';
    crumb.style.opacity    = '0.75';
  }));
}

// ── Progress bar ──────────────────────────────────────────────
function updateProgress() {
  const p = storyEngine.getProgress();
  document.getElementById('choice-count').textContent = p.current;
  document.getElementById('max-choices').textContent  = p.total;
  document.getElementById('progress-fill').style.width = p.percentage + '%';
}

// ── Ending screen ─────────────────────────────────────────────
function showEnding() {
  document.getElementById('choices-container').style.display = 'none';
  const trail = storyEngine.getChoiceTrail();

  const endDiv = document.createElement('div');
  endDiv.className     = 'ending-block';
  endDiv.style.opacity = '0';

  const trailHTML = trail.length
    ? `<div class="ending-trail">
        <p class="trail-label">your journey — ${trail.length} choices made</p>
        <ol class="trail-list">
          ${trail.map(t => `<li>${t}</li>`).join('')}
        </ol>
      </div>`
    : '';

  endDiv.innerHTML = `
    <h3 class="ending-title">✨ the end ✨</h3>
    ${trailHTML}
    <div style="text-align:center;margin-top:2rem;">
      <button class="back-end-btn" onclick="backToSelection()">explore more stories</button>
    </div>
  `;

  document.getElementById('story-text').appendChild(endDiv);

  requestAnimationFrame(() => requestAnimationFrame(() => {
    endDiv.style.transition = 'opacity 1s ease-in';
    endDiv.style.opacity    = '1';
  }));

  endDiv.scrollIntoView({ behavior: 'smooth', block: 'end' });
}

// ── Guard against accidental reload ──────────────────────────
window.addEventListener('beforeunload', (e) => {
  if (storyEngine.currentStory && storyEngine.roundNumber > 0) {
    e.preventDefault();
    e.returnValue = '';
  }
});