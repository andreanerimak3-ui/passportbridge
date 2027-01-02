const {inspect,canonical}=require('./scanner');
const assert=require('node:assert/strict');
const base={id:'demo',type:'Battery',name:'Synthetic battery',capacity:50};
const tests={
 'valid object':()=>assert.equal(inspect(JSON.stringify(base)).valid,true),
 'malformed JSON':()=>assert.equal(inspect('{').valid,false),
 'array rejected':()=>assert.equal(inspect('[]').valid,false),
 'null rejected':()=>assert.equal(inspect('null').valid,false),
 'missing identifier':()=>assert.ok(inspect('{"type":"Battery","name":"Demo"}').issues.includes('heuristic_missing:identifier')),
 'key order stable':()=>assert.equal(canonical(base),canonical({capacity:50,name:'Synthetic battery',type:'Battery',id:'demo'})),
 'changed capacity':()=>assert.notEqual(canonical(base),canonical({...base,capacity:51})),
 'removed field':()=>assert.notEqual(canonical(base),canonical({id:'demo',type:'Battery',name:'Synthetic battery'})),
 'size limit':()=>assert.deepEqual(inspect(' '.repeat(131073)).issues,['body_limit']),
 'JSON-LD array type flagged':()=>assert.ok(inspect(JSON.stringify({'@id':'demo','@type':['Battery'],name:'Demo'})).issues.includes('heuristic_missing:type')),
 'duplicate key silently collapsed':()=>assert.equal(inspect('{"id":"a","id":"b"}').canonical,canonical({id:'b'}))
};
for(const [name,test] of Object.entries(tests)){test();console.log('PASS '+name)}
console.log(Object.keys(tests).length+' assertions passed');
