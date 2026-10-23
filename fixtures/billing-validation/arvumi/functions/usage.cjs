'use strict';
const {createHash} = require('node:crypto');
const payload = 'v'.repeat(65536);
exports.handler = async (request) => {
  if (request.method !== 'GET') return {status:405, headers:{allow:'GET'}, body:''};
  const memory = Buffer.alloc(8 * 1024 * 1024, 0x61);
  let digest;
  for (let i = 0; i < 24; i++) digest = createHash('sha256').update(memory).digest('hex');
  return {status:200, headers:{'content-type':'text/plain','cache-control':'no-store',
    'x-validation-digest':digest,'x-validation-pid':String(process.pid)}, body:payload};
};
