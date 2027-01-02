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

tape('ignores fixed rows when detecting a numeric column', function(t) {
  var grid = document.createElement('table');
  grid.innerHTML = '<thead><tr><th>Count</th></tr></thead>' +
    '<tbody><tr data-sort-method="none"><td>Totals</td></tr>' +
    '<tr><td>10</td></tr><tr><td>2</td></tr></tbody>';
  new Tablesort(grid);
  grid.querySelector('th').click();

  t.equal(grid.rows[1].cells[0].textContent, 'Totals');
  t.equal(grid.rows[2].cells[0].textContent, '2');
  t.equal(grid.rows[3].cells[0].textContent, '10');
  t.end();
});

tape('detects whole amounts with a currency prefix', function(t) {
  var grid = document.createElement('table');
  grid.innerHTML = '<thead><tr><th>Price</th></tr></thead>' +
    '<tbody><tr><td>$10</td></tr><tr><td>$2</td></tr><tr><td>$25</td></tr></tbody>';
  new Tablesort(grid);
  var header = grid.querySelector('th');
  header.click();
  t.equal(grid.rows[1].cells[0].textContent, '$2');
  t.equal(grid.rows[2].cells[0].textContent, '$10');
  header.click();
  t.equal(grid.rows[1].cells[0].textContent, '$25');
  t.equal(grid.rows[3].cells[0].textContent, '$2');
  t.end();
});

tape('sorts amounts with a currency prefix or suffix', function(t) {
  // \uFFE5 is the fullwidth yen sign
  ['$', '£', '€', '¢', '¥', '\uFFE5'].forEach(function(symbol) {
    var grid = document.createElement('table');
    grid.innerHTML = '<thead><tr><th>Prefix</th><th>Suffix</th></tr></thead>' +
      '<tbody><tr><td>' + symbol + '1,000</td><td>1,000' + symbol + '</td></tr>' +
      '<tr><td>' + symbol + '200</td><td>200' + symbol + '</td></tr>' +
      '<tr><td>' + symbol + '30</td><td>30' + symbol + '</td></tr></tbody>';
    new Tablesort(grid);

    [0, 1].forEach(function(column) {
      var header = grid.querySelectorAll('th')[column];
      var values = function() {
        return [1, 2, 3].map(function(row) {
          return grid.rows[row].cells[column].textContent.replace(symbol, '');
        }).join(' ');
      };
      header.click();
      t.equal(values(), '30 200 1,000', symbol + ' ascending, ' + header.textContent);
      header.click();
      t.equal(values(), '1,000 200 30', symbol + ' descending, ' + header.textContent);
    });
  });
  t.end();
});
