const{test}=require('node:test'),assert=require('node:assert/strict'),{validProduct,lineTotal}=require('../src');
test('shared validation and integer pricing',()=>{assert.equal(validProduct({name:'Notebook',price_cents:1299}),true);assert.equal(validProduct({name:' ',price_cents:1299}),false);assert.equal(lineTotal(1299,3),3897);assert.throws(()=>lineTotal(1299,0),RangeError)});
