const { searchBible } = require('./bibleSearch.cjs');
exports.handler = async function (event) {
  const headers = { 'Content-Type': 'application/json' };
  try {
    const body = event.body ? JSON.parse(event.body) : {};
    const question = body.question || 'salvation';
    const verses = searchBible(question, 10);
    return { statusCode:200, headers, body:JSON.stringify({ ok:true, question, verses }) };
  } catch (err) {
    return { statusCode:500, headers, body:JSON.stringify({ ok:false, message:err.message }) };
  }
};
