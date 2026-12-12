tape('sorts numbers', function(t) {
  // Number column
  var el = table.querySelector('th:nth-child(1)');
  var event = document.createEvent('HTMLEvents');
  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  // Test that basic numbers sort
  t.equal(table.rows[1].cells[0].innerHTML, '1');
  t.equal(table.rows[2].cells[0].innerHTML, '2');
  t.equal(table.rows[3].cells[0].innerHTML, '3');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(table.rows[1].cells[0].innerHTML, '3');
  t.equal(table.rows[2].cells[0].innerHTML, '2');
  t.equal(table.rows[3].cells[0].innerHTML, '1');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(table.rows[1].cells[0].innerHTML, '1');
  t.equal(table.rows[2].cells[0].innerHTML, '2');
  t.equal(table.rows[3].cells[0].innerHTML, '3');

  t.end();
});

tape('sorts currency', function(t) {
  // Number column
  var el = table.querySelector('th:nth-child(4)');
  var event = document.createEvent('HTMLEvents');
  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  // Test that basic numbers sort
  t.equal(table.rows[1].cells[4].innerHTML, '$0.79');
  t.equal(table.rows[2].cells[4].innerHTML, '£2.79');
  t.equal(table.rows[3].cells[4].innerHTML, '63€');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(table.rows[1].cells[4].innerHTML, '63€');
  t.equal(table.rows[2].cells[4].innerHTML, '£2.79');
  t.equal(table.rows[3].cells[4].innerHTML, '$0.79');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(table.rows[1].cells[4].innerHTML, '$0.79');
  t.equal(table.rows[2].cells[4].innerHTML, '£2.79');
  t.equal(table.rows[3].cells[4].innerHTML, '63€');

  t.end();
});

tape('sorts scientific notation', function(t) {
  var el = tableScientific.querySelector('th:nth-child(1)');
  var event = document.createEvent('HTMLEvents');
  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(tableScientific.rows[1].cells[0].innerHTML, '-1.5e+4');
  t.equal(tableScientific.rows[2].cells[0].innerHTML, '2.5E-2');
  t.equal(tableScientific.rows[3].cells[0].innerHTML, '5');
  t.equal(tableScientific.rows[4].cells[0].innerHTML, '1.2E+2');
  t.equal(tableScientific.rows[5].cells[0].innerHTML, '1e3');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(tableScientific.rows[1].cells[0].innerHTML, '1e3');
  t.equal(tableScientific.rows[2].cells[0].innerHTML, '1.2E+2');
  t.equal(tableScientific.rows[3].cells[0].innerHTML, '5');
  t.equal(tableScientific.rows[4].cells[0].innerHTML, '2.5E-2');
  t.equal(tableScientific.rows[5].cells[0].innerHTML, '-1.5e+4');

  t.end();
});
