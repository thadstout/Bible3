exports.handler = async function () {
  return {
    statusCode: 200,
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ ok:true, app:'Bible 3.0', function:'health', time:new Date().toISOString() })
  };
};
