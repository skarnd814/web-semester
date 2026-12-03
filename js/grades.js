const students = [
  { name: '남궁동우', score: 92 },
  { name: '이웹프', score: 78 },
  { name: '박코딩', score: 85 },
  { name: '최자바', score: 64 },
];

const form = document.getElementById('grade-form');
const body = document.getElementById('grade-body');
const summary = document.getElementById('summary');

function gradeOf(score) {
  if (score >= 90) return 'A';
  if (score >= 80) return 'B';
  if (score >= 70) return 'C';
  if (score >= 60) return 'D';
  return 'F';
}

function render() {
  const sorted = [...students].sort((a, b) => b.score - a.score);
  body.innerHTML = '';
  sorted.forEach((s, i) => {
    const tr = document.createElement('tr');
    [i + 1, s.name, s.score, gradeOf(s.score)].forEach((v) => {
      const td = document.createElement('td');
      td.textContent = v;
      tr.appendChild(td);
    });
    body.appendChild(tr);
  });

  const total = students.reduce((sum, s) => sum + s.score, 0);
  const avg = students.length ? (total / students.length).toFixed(1) : 0;
  const passed = students.filter((s) => s.score >= 60).length;
  summary.textContent = `학생 ${students.length}명 · 평균 ${avg}점 · 통과 ${passed}명`;
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('name').value.trim();
  const score = Number(document.getElementById('score').value);
  if (!name || Number.isNaN(score)) return;
  students.push({ name, score });
  form.reset();
  render();
});

render();
