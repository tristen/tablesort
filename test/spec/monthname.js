tape('sorts monthname', function(t) {
  var el = table.querySelector('th:nth-child(10)');

  var event = document.createEvent('HTMLEvents');
  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(table.rows[1].cells[9].innerHTML, 'January');
  t.equal(table.rows[2].cells[9].innerHTML, 'February');
  t.equal(table.rows[3].cells[9].innerHTML, 'April');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(table.rows[1].cells[9].innerHTML, 'April');
  t.equal(table.rows[2].cells[9].innerHTML, 'February');
  t.equal(table.rows[3].cells[9].innerHTML, 'January');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(table.rows[1].cells[9].innerHTML, 'January');
  t.equal(table.rows[2].cells[9].innerHTML, 'February');
  t.equal(table.rows[3].cells[9].innerHTML, 'April');

  t.end();
});

tape('sorts month names regardless of case', function(t) {
  var months = document.createElement('table');
  months.innerHTML = '<thead><tr><th>Month</th></tr></thead>' +
    '<tbody><tr><td>december</td></tr><tr><td>JANUARY</td></tr><tr><td>May</td></tr></tbody>';
  new Tablesort(months);
  months.querySelector('th').click();

  t.equal(months.rows[1].cells[0].textContent, 'JANUARY');
  t.equal(months.rows[2].cells[0].textContent, 'May');
  t.equal(months.rows[3].cells[0].textContent, 'december');
  t.end();
});

tape('sorts month names with surrounding whitespace', function(t) {
  var months = document.createElement('table');
  months.innerHTML = '<thead><tr><th>Month</th></tr></thead>' +
    '<tbody><tr><td>\n  March\n</td></tr><tr><td> January </td></tr><tr><td>February</td></tr></tbody>';
  new Tablesort(months);
  months.querySelector('th').click();

  t.equal(months.rows[1].cells[0].textContent.trim(), 'January');
  t.equal(months.rows[2].cells[0].textContent.trim(), 'February');
  t.equal(months.rows[3].cells[0].textContent.trim(), 'March');
  t.end();
});
