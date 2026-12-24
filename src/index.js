function convert(value,fromBase,toBase){const n=parseInt(String(value),fromBase);
 if(Number.isNaN(n))throw new Error('invalid number for base');
 return n.toString(toBase).toUpperCase();}
module.exports={convert};
