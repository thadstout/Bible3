const { CONSTITUTION } = require('./constitution.cjs');
const { searchBible } = require('./bibleSearch.cjs');

function getOutputText(data) {
  if (data.output_text) return data.output_text;
  if (Array.isArray(data.output)) {
    return data.output.flatMap(item => item.content || []).map(part => part.text || '').join('\n').trim();
  }
  return '';
}

exports.handler = async function (event) {
  const headers = { 'Content-Type':'application/json' };
  if (event.httpMethod !== 'POST') return { statusCode:405, headers, body:JSON.stringify({ ok:false, message:'Use POST.' }) };
  if (!process.env.OPENAI_API_KEY) return { statusCode:500, headers, body:JSON.stringify({ ok:false, message:'OPENAI_API_KEY is missing in Netlify Environment Variables.' }) };

  try {
    const body = JSON.parse(event.body || '{}');
    const question = String(body.question || '').trim().slice(0, 1000);
    if (!question) return { statusCode:400, headers, body:JSON.stringify({ ok:false, message:'Question is required.' }) };

    const verses = searchBible(question, 10);
    const verseBlock = verses.map(v => `${v.ref} — ${v.text}`).join('\n');

    const prompt = `${CONSTITUTION}\n\nUser question:\n${question}\n\nRelevant KJV Scripture search results:\n${verseBlock}\n\nWrite a concise Bible answer. Use only the Scripture supplied and broad KJV biblical reasoning. Include: 1) direct answer, 2) Scripture support, 3) brief explanation, 4) if needed, a short caution where Scripture does not give a direct command. Do not cite commentaries or outside sources.`;

    const response = await fetch('https://api.openai.com/v1/responses', {
      method:'POST',
      headers:{ 'Content-Type':'application/json', 'Authorization':`Bearer ${process.env.OPENAI_API_KEY}` },
      body:JSON.stringify({ model:'gpt-4.1-mini', input:prompt, temperature:0.2, max_output_tokens:900 })
    });
    const data = await response.json();
    if (!response.ok) return { statusCode:response.status, headers, body:JSON.stringify({ ok:false, message:data.error?.message || 'OpenAI error', raw:data }) };
    const answer = getOutputText(data) || 'AI returned no text.';
    return { statusCode:200, headers, body:JSON.stringify({ ok:true, question, verses, answer }) };
  } catch (err) {
    return { statusCode:500, headers, body:JSON.stringify({ ok:false, message:err.message }) };
  }
};
