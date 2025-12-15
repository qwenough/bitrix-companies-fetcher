'use strict';

const axios = require('axios');

function createBitrixClient(webhookBase) {
  if (!webhookBase) throw new Error('BITRIX_WEBHOOK_BASE is missing');

  const base = webhookBase.endsWith('/') ? webhookBase : webhookBase + '/';

  return {
    async call(method, params = {}) {
      const url = `${base}${method}.json`;

      const res = await axios.post(url, params, {
        headers: { 'Content-Type': 'application/json' },
        timeout: 60000,
      });

      if (res.data?.error) {
        throw new Error(`${res.data.error}: ${res.data.error_description || ''}`.trim());
      }

      return res.data;
    },
  };
}

module.exports = { createBitrixClient };