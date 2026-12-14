function getBaseUrl() {
  return (process.env.BASE_URL || 'https://www.scriptedqa.com').replace(/\/$/, '');
}

module.exports = { getBaseUrl };
