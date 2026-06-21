exports.handler = async function () {
  const headers = { 'Content-Type': 'application/json' };
  if (!process.env.OPENAI_API_KEY) {
    return { statusCode: 500, headers, body: JSON.stringify({ ok:false, message:'OPENAI_API_KEY is missing in Netlify Environment Variables.' }) };
  }
  try {
    const response = await fetch('https://api.openai.com/v1/responses', {
      method: 'POST',
      headers: { 'Content-Type':'application/json', 'Authorization': `Bearer ${process.env.OPENAI_API_KEY}` },
      body: JSON.stringify({ model:'gpt-4.1-mini', input:'Reply with exactly: Bible 3.0 AI test OK' })
    });
    const data = await response.json();
    if (!response.ok) return { statusCode: response.status, headers, body: JSON.stringify({ ok:false, message:data.error?.message || 'OpenAI error', raw:data }) };
    const text = data.output_text || (data.output || []).flatMap(i => i.content || []).map(c => c.text || '').join('\n');
    return { statusCode:200, headers, body:JSON.stringify({ ok:true, message:text || 'OpenAI responded.' }) };
  } catch (err) {
    return { statusCode:500, headers, body:JSON.stringify({ ok:false, message:err.message }) };
  }
};
