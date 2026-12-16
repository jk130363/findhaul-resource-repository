const assert=require('node:assert/strict');
const {readFileSync}=require('node:fs');
const {cents,matches,total}=require('../docs/quote-check/math.js');
const read=name=>readFileSync(__dirname+'/../docs/quote-check/'+name,'utf8');
const rows=JSON.parse(read('records.js').slice('const sourceRows = '.length).trim().slice(0,-1));
const ids=new Set();
for(const [brand,items] of Object.entries(rows)){
  assert.equal(items.length,50);
  const csv=read(brand.toLowerCase()+'-spreadsheet-sample.csv').trim().split('\n');
  assert.equal(csv.length,51);
  for(const item of items){
    assert.equal(item.checked,'2026-11-23');
    assert.equal(item.record,'https://findhaul.com/products/'+item.item);
    assert.ok(csv.some(line=>line.startsWith(item.item+',')));
    assert.ok(cents(item.price)>0);
    ids.add(item.item);
  }
}
assert.equal(ids.size,200);
const one={...rows.KakoBuy[0],brand:'KakoBuy'};
assert.ok(matches(one,'HOODIE 757198','99'));
assert.ok(!matches(one,'','98.99'));
assert.ok(!matches(one,'','-1'));
assert.equal(total(['99','6','0']),10500);
assert.equal(total(['94.80','23.20','0']),11800);
assert.equal(total(['1.01','0.99','0.10']),210);
for(const invalid of ['', ' ', '-1','1e3','0.123','5.','NaN']) assert.equal(total([1,invalid,0]),null);
console.log('PASS 200 distinct records, four CSV files, filters, decimals, zero and missing charges');
const table=read('records.html');
assert.equal((table.match(/<th scope="row">/g)||[]).length,200);
for(const row of Object.values(rows).flat()){
  assert.ok(table.includes('href="'+row.record+'">'+row.item+'</a></td><td>'+row.seller+'</td><td>'+row.price.toFixed(2)+'</td>'));
}
assert.equal((table.match(/pubhtml\?gid=/g)||[]).length,4);
assert.ok(read('index.html').includes('href="records.html"'));
console.log('PASS 200 visible table rows with matched seller, price and record URL');
assert.equal((table.match(/pubhtml\?gid=\d{8,10}&amp;single=true/g)||[]).length,4);
