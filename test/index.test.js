const {convert}=require('../src');const a=require('node:assert');const t=require('node:test');
t('base',()=>{a.strictEqual(convert('1010',2,10),'10');a.strictEqual(convert(255,10,16),'FF');a.strictEqual(convert('FF',16,2),'11111111');});
