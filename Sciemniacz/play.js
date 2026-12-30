'use strict';

function setupPicker(picker) {
  // The visible tables are also the source of the draw, including translated hints.
  const groups = Array.from(document.querySelectorAll('.word-table tbody'), body =>
    Array.from(body.rows, row => [row.cells[0].textContent, row.cells[1].textContent]));
  const category = picker.querySelector('select');
  const reveal = picker.querySelector('#reveal');
  const revealLabel = reveal.textContent;
  const secret = picker.querySelector('#secret');
  const hint = picker.querySelector('#draw-hint');
  const word = picker.querySelector('#draw-word');
  let remaining = [];

  function showSecret(visible) {
    secret.hidden = !visible;
    reveal.textContent = visible ? reveal.dataset.hide : revealLabel;
    reveal.setAttribute('aria-expanded', String(visible));
  }

  function draw() {
    if (!remaining.length) {
      remaining = category.value === 'all' ? groups.flat() : groups[Number(category.value)].slice();
    }
    let index = Math.floor(Math.random() * remaining.length);
    if (remaining.length > 1 && remaining[index][0] === word.textContent) {
      index = (index + 1) % remaining.length;
    }
    const [pair] = remaining.splice(index, 1);
    showSecret(false);
    word.textContent = pair[0];
    hint.textContent = pair[1];
  }

  category.addEventListener('change', () => {
    remaining = [];
    draw();
  });
  reveal.addEventListener('click', () => showSecret(secret.hidden));
  picker.querySelector('#draw').addEventListener('click', draw);
  draw();
  picker.hidden = false;
}

function setupChallenge(quiz) {
  const rounds = JSON.parse(quiz.querySelector('#rounds').textContent);
  const choices = Array.from(quiz.querySelectorAll('.suspect'));
  const verdict = quiz.querySelector('.verdict');
  const next = quiz.querySelector('#next-round');
  const install = quiz.querySelector('.play-round');
  const copy = quiz.querySelector('.copy-link');
  const copyLabel = copy.textContent;
  const fallback = quiz.querySelector('input');
  const page = document.querySelector('link[rel="canonical"]').href;
  let current;

  function display(index) {
    current = index;
    verdict.textContent = '';
    next.hidden = true;
    install.hidden = true;
    copy.textContent = copyLabel;
    fallback.hidden = true;
    choices.forEach((choice, i) => {
      choice.querySelector('.clues').textContent = rounds[current].clues[i];
      choice.disabled = false;
      choice.classList.remove('solution');
    });
  }

  function openRound() {
    const requested = Number(location.hash.match(/^#quiz-(\d+)$/)?.[1]) - 1;
    display(rounds[requested] ? requested : 0);
    if (location.hash === '#quiz' || rounds[requested]) quiz.scrollIntoView();
  }

  choices.forEach((choice, i) => choice.addEventListener('click', () => {
    const { answer, explanation } = rounds[current];
    choices.forEach(button => { button.disabled = true; });
    choices[answer].classList.add('solution');
    verdict.textContent = (answer === i ? verdict.dataset.right : verdict.dataset.wrong) + ' ' + explanation;
    next.hidden = false;
    install.hidden = false;
    next.focus({ preventScroll: true });
  }));
  next.addEventListener('click', () => {
    display((current + 1) % rounds.length);
    history.replaceState(null, '', '#quiz-' + (current + 1));
    choices[0].focus({ preventScroll: true });
  });
  copy.addEventListener('click', async () => {
    const link = page + '#quiz-' + (current + 1);
    try {
      await navigator.clipboard.writeText(link);
      copy.textContent = copy.dataset.copied;
    } catch {
      fallback.value = link;
      fallback.hidden = false;
      fallback.select();
    }
  });
  quiz.hidden = false;
  openRound();
  window.addEventListener('hashchange', openRound);
}

const picker = document.querySelector('.picker');
const quiz = document.querySelector('.challenge');
if (picker) setupPicker(picker);
if (quiz) setupChallenge(quiz);

// Only known campaign sources can replace the default website attribution.
const source = new URLSearchParams(location.search).get('utm_source');
if (['tiktok', 'instagram', 'youtube'].includes(source)) {
  for (const link of document.querySelectorAll('a[href^="https://play.google.com/"]')) {
    const url = new URL(link.href);
    url.searchParams.set('utm_source', source);
    url.searchParams.set('utm_campaign', 'impostor_' + document.documentElement.lang);
    link.href = url.href;
  }
}
