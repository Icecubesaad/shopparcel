const{test}=require('node:test');
const assert=require('node:assert/strict');
const{catalogUrl}=require('../src/lib/api');
test('catalog URL removes trailing slash',()=>assert.equal(catalogUrl('http://localhost:4100/'),'http://localhost:4100/api/products'));
