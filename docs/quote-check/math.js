'use strict';
function cents(value) {
  const x = String(value).trim();
  if (!/^\d{1,8}(\.\d{1,2})?$/.test(x)) return null;
  return Math.round(Number(x) * 100);
}
function total(values) {
  const amounts = values.map(cents);
  if (amounts.length !== 3 || amounts.includes(null)) return null;
  return amounts.reduce((sum,v)=>sum+v,0);
}
function matches(row, query, max) {
  const label = [row.type, row.item, row.seller, row.brand].join(' ').toLowerCase();
  return query.trim().toLowerCase().split(/\s+/).every(term=>label.includes(term)) &&
    (!max.trim() || (cents(max) !== null && cents(row.price) <= cents(max)));
}
if(typeof module !== 'undefined') module.exports = {cents,total,matches};
