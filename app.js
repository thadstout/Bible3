const testOutput = document.getElementById('testOutput');
const answerOutput = document.getElementById('answerOutput');
const form = document.getElementById('questionForm');
const questionBox = document.getElementById('question');

async function callApi(path, options = {}) {
  const res = await fetch(path, options);
  const text = await res.text();
  let data;
  try { data = JSON.parse(text); } catch { data = { ok:false, raw:text }; }
  if (!res.ok) throw new Error(data.message || data.error || `HTTP ${res.status}: ${text}`);
  return data;
}

function show(el, data) {
  el.textContent = typeof data === 'string' ? data : JSON.stringify(data, null, 2);
}

document.getElementById('healthBtn').addEventListener('click', async () => {
  show(testOutput, 'Testing Netlify function...');
  try { show(testOutput, await callApi('/api/health')); }
  catch (err) { show(testOutput, 'FAILED: ' + err.message); }
});

document.getElementById('aiBtn').addEventListener('click', async () => {
  show(testOutput, 'Testing OpenAI key...');
  try { show(testOutput, await callApi('/api/ai-test')); }
  catch (err) { show(testOutput, 'FAILED: ' + err.message); }
});

document.getElementById('searchBtn').addEventListener('click', async () => {
  show(testOutput, 'Testing Bible search...');
  try {
    show(testOutput, await callApi('/api/search', {
      method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ question:'salvation faith grace' })
    }));
  } catch (err) { show(testOutput, 'FAILED: ' + err.message); }
});

form.addEventListener('submit', async (e) => {
  e.preventDefault();
  const question = questionBox.value.trim();
  if (!question) return;
  show(answerOutput, 'Searching Scripture and preparing answer...');
  try {
    const data = await callApi('/api/answer', {
      method:'POST', headers:{'Content-Type':'application/json'}, body:JSON.stringify({ question })
    });
    show(answerOutput, data.answer || data);
  } catch (err) { show(answerOutput, 'FAILED: ' + err.message); }
});
