tape('sorts dates', function(t) {
  var el = table.querySelector('th:nth-child(2)');
  var event = document.createEvent('HTMLEvents');
  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  // Test that basic numbers sort
  t.equal(table.rows[1].cells[2].innerHTML, '10/11/1969');
  t.equal(table.rows[2].cells[2].innerHTML, '10/11/69');
  t.equal(table.rows[3].cells[2].innerHTML, '12-2-70');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(table.rows[1].cells[2].innerHTML, '12-2-70');
  t.equal(table.rows[2].cells[2].innerHTML, '10/11/69');
  t.equal(table.rows[3].cells[2].innerHTML, '10/11/1969');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(table.rows[1].cells[2].innerHTML, '10/11/1969');
  t.equal(table.rows[2].cells[2].innerHTML, '10/11/69');
  t.equal(table.rows[3].cells[2].innerHTML, '12-2-70');

  t.end();
});

tape('sorts non-date values as plain text', function(t) {
  var el = tableSortNondates.querySelector('th');
  var event = document.createEvent('HTMLEvents');

  // First click sorts ascending.
  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(tableSortNondates.rows[1].cells[0].innerHTML, 'Cookie Monster');
  t.equal(tableSortNondates.rows[2].cells[0].innerHTML, 'Monster Mash');
  t.equal(tableSortNondates.rows[3].cells[0].innerHTML, 'Sunday Driver');

  // Second click sorts descending.
  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(tableSortNondates.rows[1].cells[0].innerHTML, 'Sunday Driver');
  t.equal(tableSortNondates.rows[2].cells[0].innerHTML, 'Monster Mash');
  t.equal(tableSortNondates.rows[3].cells[0].innerHTML, 'Cookie Monster');

  t.end();
});

tape('sorts a date column with an empty cell', function(t) {
  var el = tableSortDatesEmpty.querySelector('th');
  var event = document.createEvent('HTMLEvents');

  // First click sorts ascending. The empty cell parses to NaN, which the
  // sort treats as -1, so it comes before these post-epoch dates.
  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(tableSortDatesEmpty.rows[1].cells[0].innerHTML, '');
  t.equal(tableSortDatesEmpty.rows[2].cells[0].innerHTML, '01/01/2020');
  t.equal(tableSortDatesEmpty.rows[3].cells[0].innerHTML, '02/01/2020');
  t.equal(tableSortDatesEmpty.rows[4].cells[0].innerHTML, '15/06/2021');

  // Second click sorts descending, so the empty cell comes last.
  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(tableSortDatesEmpty.rows[1].cells[0].innerHTML, '15/06/2021');
  t.equal(tableSortDatesEmpty.rows[2].cells[0].innerHTML, '02/01/2020');
  t.equal(tableSortDatesEmpty.rows[3].cells[0].innerHTML, '01/01/2020');
  t.equal(tableSortDatesEmpty.rows[4].cells[0].innerHTML, '');

  t.end();
});

