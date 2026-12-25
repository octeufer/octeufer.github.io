// The same 100 illustrative outcomes appear in both views.
const toggle = document.querySelector('#toggle');
const plot = document.querySelector('#plot');
const stat = document.querySelector('#stat');
const mistakes = new Set([5, 22, 54, 71, 80, 83, 85, 89, 93, 96]);
let grouped = false;

function drawResults() {
  let marks = '';
  for (let i = 0; i < 100; i++) {
    // Permute the observations for the overall view, keeping all 100 distinct.
    const pos = grouped ? i : (i * 37 + 19) % 100;
    const x = 10 + (pos % 20) * 20;
    const row = Math.floor(pos / 20);
    const y = grouped ? 13 + row * 26 + (pos >= 80 ? 57 : 0) : 22 + row * 34;
    marks += mistakes.has(i)
      ? `<rect width="10" height="10" x="-5" y="-5" fill="#ae4627" transform="translate(${x},${y}) rotate(45)"/>`
      : `<circle cx="${x}" cy="${y}" fill="#006d61" r="5.8"/>`;
  }
  if (grouped) {
    marks += `<g fill="#142f32" font-size="15" font-weight="500">
      <text x="3" y="117">Group A · 76 of 80 correct (95%)</text>
      <path d="M3 128H397" stroke="#9ebcb2"/>
      <text x="3" y="149">Group B · 14 of 20 correct (70%)</text>
    </g>`;
  }
  plot.innerHTML = marks;
  toggle.textContent = grouped ? 'Show overall' : 'Show groups';
  stat.textContent = grouped ? 'Group A 95% · Group B 70%' : '90 of 100 correct';
}

drawResults();
document.querySelectorAll('#research [hidden]').forEach(el => el.removeAttribute('hidden'));
toggle.addEventListener('click', () => {
  grouped = !grouped;
  drawResults();
});
