tape('sorts insensitive', function(t) {
  var el = table.querySelector('th:nth-child(8)');
  var event = document.createEvent('HTMLEvents');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  // Test that more than one table cell is evaluated
  // to determine sort type.
  t.equal(table.rows[1].cells[7].innerHTML, '1');
  t.equal(table.rows[2].cells[7].innerHTML, 'A');
  t.equal(table.rows[3].cells[7].innerHTML, 'B');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(table.rows[1].cells[7].innerHTML, 'B');
  t.equal(table.rows[2].cells[7].innerHTML, 'A');
  t.equal(table.rows[3].cells[7].innerHTML, '1');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(table.rows[1].cells[7].innerHTML, '1');
  t.equal(table.rows[2].cells[7].innerHTML, 'A');
  t.equal(table.rows[3].cells[7].innerHTML, 'B');

  t.end();
});

tape('uses data-sort', function(t) {
  var el = table.querySelector('th:nth-child(9)');
  var event = document.createEvent('HTMLEvents');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  // Test that more than one table cell is evaluated
  // to determine sort type.
  t.equal(table.rows[1].cells[8].innerHTML, '2', 'cell is 2 but data-sort is a');
  t.equal(table.rows[2].cells[8].innerHTML, '3', 'cell is 3 but data-sort is b');
  t.equal(table.rows[3].cells[8].innerHTML, '1', 'cell is 1 but data-sort is c');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(table.rows[1].cells[8].innerHTML, '1', 'cell is 1 but data-sort is c');
  t.equal(table.rows[2].cells[8].innerHTML, '3', 'cell is 3 but data-sort is b');
  t.equal(table.rows[3].cells[8].innerHTML, '2', 'cell is 2 but data-sort is a');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(table.rows[1].cells[8].innerHTML, '2', 'cell is 2 but data-sort is a');
  t.equal(table.rows[2].cells[8].innerHTML, '3', 'cell is 3 but data-sort is b');
  t.equal(table.rows[3].cells[8].innerHTML, '1', 'cell is 1 but data-sort is c');

  t.end();
});

tape('uses data-sort-order', function(t) {
  // Ascending table, descending column.
  var el1 = table.querySelector('th:nth-child(11)');
  // Descending table, ascending column.
  var el2 = tableDescend.querySelector('th:nth-child(2)');
  var event = document.createEvent('HTMLEvents');

  event.initEvent('click', true, false);
  el1.dispatchEvent(event);

  t.equal(table.rows[1].cells[0].innerHTML, '1');
  t.equal(table.rows[2].cells[0].innerHTML, '2');
  t.equal(table.rows[3].cells[0].innerHTML, '3');

  event.initEvent('click', true, false);
  el1.dispatchEvent(event);

  t.equal(table.rows[1].cells[0].innerHTML, '3');
  t.equal(table.rows[2].cells[0].innerHTML, '2');
  t.equal(table.rows[3].cells[0].innerHTML, '1');

  event.initEvent('click', true, false);
  el2.dispatchEvent(event);

  t.equal(tableDescend.rows[1].cells[0].innerHTML, '3');
  t.equal(tableDescend.rows[2].cells[0].innerHTML, '2');
  t.equal(tableDescend.rows[3].cells[0].innerHTML, '1');

  event.initEvent('click', true, false);
  el2.dispatchEvent(event);

  t.equal(tableDescend.rows[1].cells[0].innerHTML, '1');
  t.equal(tableDescend.rows[2].cells[0].innerHTML, '2');
  t.equal(tableDescend.rows[3].cells[0].innerHTML, '3');

  t.end();
});

tape('sorts descending', function(t) {
  var el = tableDescend.querySelector('th:nth-child(1)');
  var event = document.createEvent('HTMLEvents');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(tableDescend.rows[1].cells[0].innerHTML, '3');
  t.equal(tableDescend.rows[2].cells[0].innerHTML, '2');
  t.equal(tableDescend.rows[3].cells[0].innerHTML, '1');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(tableDescend.rows[1].cells[0].innerHTML, '1');
  t.equal(tableDescend.rows[2].cells[0].innerHTML, '2');
  t.equal(tableDescend.rows[3].cells[0].innerHTML, '3');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(tableDescend.rows[1].cells[0].innerHTML, '3');
  t.equal(tableDescend.rows[2].cells[0].innerHTML, '2');
  t.equal(tableDescend.rows[3].cells[0].innerHTML, '1');

  t.end();
});

tape('sorts with exclusion', function(t) {
  var colA = tableExclude.querySelector('th:nth-child(1)');
  var colB = tableExclude.querySelector('th:nth-child(2)');
  var event = document.createEvent('HTMLEvents');

  event.initEvent('click', true, false);
  colA.dispatchEvent(event);

  t.equal(tableExclude.rows[1].cells[0].innerHTML, '2', 'row does not change');
  t.equal(tableExclude.rows[2].cells[0].innerHTML, '1', 'row does not change');
  t.equal(tableExclude.rows[3].cells[0].innerHTML, '3', 'row does not change');

  event.initEvent('click', true, false);
  colB.dispatchEvent(event);

  t.equal(tableExclude.rows[1].cells[0].innerHTML, '2', 'row does not change');
  t.equal(tableExclude.rows[2].cells[0].innerHTML, '1', 'row remains fixed');
  t.equal(tableExclude.rows[3].cells[0].innerHTML, '3', 'row does not change');

  event.initEvent('click', true, false);
  colB.dispatchEvent(event);

  t.equal(tableExclude.rows[1].cells[0].innerHTML, '3', 'row sorts');
  t.equal(tableExclude.rows[2].cells[0].innerHTML, '1', 'row remains fixed');
  t.equal(tableExclude.rows[3].cells[0].innerHTML, '2', 'row sorts');

  t.end();
});

tape('sorts on initialization', function(t) {
  t.equal(tableDefault.rows[1].cells[0].innerHTML, '1', 'was 2');
  t.equal(tableDefault.rows[2].cells[0].innerHTML, '2', 'was 1');
  t.equal(tableDefault.rows[3].cells[0].innerHTML, '3', 'was 3');

  t.end();
});

tape('Appended row is sorted on refresh', function(t) {
  t.equal(tableRefresh.rows[1].cells[0].innerHTML, '0');
  t.equal(tableRefresh.rows[2].cells[0].innerHTML, '1');
  t.equal(tableRefresh.rows[3].cells[0].innerHTML, '2');
  t.equal(tableRefresh.rows[4].cells[0].innerHTML, '3');

  t.end();
});

tape('sort row is first', function(t) {
  t.equal(tableSortRowSet.querySelector("[role=columnheader]").innerHTML, 'Sort Row');
  t.end();
});

tape('sort row is last', function(t) {
  t.equal(tableSortRowAuto.querySelector("[role=columnheader]").innerHTML, 'Sort Row');
  t.end();
});

tape('sorts with column keys', function(t) {
  console.log(tableSortColumnKeys.rows[0].cells[0].innerHTML);
  var el = tableSortColumnKeys.querySelector('th:nth-child(2)');
  var event = document.createEvent('HTMLEvents');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(tableSortColumnKeys.rows[1].cells[1].innerHTML, '1', 'was 1');
  t.equal(tableSortColumnKeys.rows[2].cells[1].innerHTML, '2', 'was 2');
  t.equal(tableSortColumnKeys.rows[3].cells[1].innerHTML, '3', 'was 3');
  t.end();
})

tape('uses custom sort attribute', function(t) {
  var tbl = tableSortCustomAttr;
  var h = tbl.querySelector('th');

  var clickEvent = document.createEvent('HTMLEvents');
  clickEvent.initEvent('click', true, false);
  h.dispatchEvent(clickEvent);

  t.equal(tbl.rows[1].cells[0].innerHTML, 'Black Widow (Natasha Romanoff)');
  t.equal(tbl.rows[2].cells[0].innerHTML, 'Spider-Man (Peter Parker)');
  t.equal(tbl.rows[3].cells[0].innerHTML, 'Captain America (Steve Rogers)');
  t.equal(tbl.rows[4].cells[0].innerHTML, 'Iron Man (Tony Stark)');
  t.end();
})

tape('keeps the order of equal rows across sorts and refresh', function(t) {
  var name = tableTies.querySelector('th:nth-child(1)');
  var group = tableTies.querySelector('th:nth-child(2)');
  var event = document.createEvent('HTMLEvents');
  event.initEvent('click', true, false);
  var names = function() {
    return [].map.call(tableTies.tBodies[0].rows, function(row) { return row.cells[0].innerHTML; });
  };

  name.dispatchEvent(event);
  name.dispatchEvent(event);
  group.dispatchEvent(event);
  t.deepEqual(names(), ['C', 'A', 'D', 'B'], 'group ascending keeps prior name order');
  tiesSort.refresh();
  t.deepEqual(names(), ['C', 'A', 'D', 'B'], 'unchanged after refresh');

  group.dispatchEvent(event);
  t.deepEqual(names(), ['D', 'B', 'C', 'A'], 'group descending keeps prior name order');
  tiesSort.refresh();
  t.deepEqual(names(), ['D', 'B', 'C', 'A'], 'unchanged after refresh');
  t.end();
});

tape('keeps the fallback header above sorted rows', function(t) {
  var fallbackTable = document.createElement('table');
  fallbackTable.innerHTML =
    '<tr><th>Name</th></tr>' +
    '<tr><td>Zoe</td></tr>' +
    '<tr><td>Ada</td></tr>' +
    '<tr><td>Mina</td></tr>';

  document.body.appendChild(fallbackTable);
  var headerRow = fallbackTable.rows[0];
  var header = headerRow.cells[0];
  var sort = new Tablesort(fallbackTable);

  function names() {
    return Array.from(fallbackTable.rows, function(row) { return row.textContent; });
  }

  header.focus();
  header.click();
  t.deepEqual(names(), ['Name', 'Ada', 'Mina', 'Zoe'], 'ascending sort keeps the header first');
  t.equal(fallbackTable.rows[0], headerRow, 'same row stays in place');
  t.equal(document.activeElement, header, 'focus stays on the header');

  header.click();
  t.deepEqual(names(), ['Name', 'Zoe', 'Mina', 'Ada'], 'descending sort keeps the header first');

  fallbackTable.tBodies[0].insertRow().insertCell().textContent = 'Nora';
  sort.refresh();
  t.deepEqual(names(), ['Name', 'Zoe', 'Nora', 'Mina', 'Ada'], 'refresh keeps the header first');
  fallbackTable.remove();
  t.end();
});

tape('only keeps the fallback header fixed in a table with multiple bodies', function(t) {
  var fallbackTable = document.createElement('table');
  fallbackTable.innerHTML =
    '<tbody><tr><th data-sort-default>Name</th></tr><tr><td>Mina</td></tr><tr><td>Ada</td></tr></tbody>' +
    '<tbody><tr><td>Zoe</td></tr><tr><td>Nora</td></tr></tbody>';

  new Tablesort(fallbackTable);

  var bodies = Array.from(fallbackTable.tBodies, function(body) { return body.textContent; });
  t.deepEqual(bodies, ['NameAdaMina', 'NoraZoe'], 'default sort reorders every body independently');
  t.end();
});

tape('applies the configured class to the active sort column', function(t) {
  var tbl = document.createElement('table');
  tbl.innerHTML = '<thead><tr><th data-sort-default>Name</th><th data-sort-column-key="score">Score</th></tr></thead>' +
    '<tbody><tr><td>Ada</td><td data-sort-column-key="score">2</td></tr>' +
    '<tr><td colspan="2">Zoë</td><td data-sort-column-key="score">1</td></tr></tbody>' +
    '<tbody><tr><td>Mina</td><td data-sort-column-key="score">3</td></tr></tbody>';
  document.body.appendChild(tbl);
  var sort = new Tablesort(tbl, { sortColumnClass: 'sorted-column' });
  var active = function() {
    return Array.from(tbl.querySelectorAll('.sorted-column'), function(cell) { return cell.textContent; });
  };

  t.deepEqual(active(), ['Name', 'Ada', 'Zoë', 'Mina'], 'default sort highlights the first column');
  tbl.tHead.rows[0].cells[1].click();
  t.deepEqual(active(), ['Score', '1', '2', '3'], 'column keys highlight cells in every body');
  tbl.tHead.rows[0].cells[1].click();
  t.deepEqual(active(), ['Score', '2', '1', '3'], 'direction changes keep the active column');
  var row = tbl.tBodies[0].insertRow();
  row.insertCell().textContent = 'New';
  row.insertCell().setAttribute('data-sort-column-key', 'score');
  row.cells[1].textContent = '4';
  sort.refresh();
  t.deepEqual(active(), ['Score', '4', '2', '1', '3'], 'refresh applies the class to new rows');
  tbl.tHead.rows[0].cells[0].click();
  t.deepEqual(active(), ['Name', 'Ada', 'New', 'Zoë', 'Mina'], 'old cells lose the active class');
  tbl.remove();
  t.end();
});

tape('keeps nested table highlights independent of the outer table', function(t) {
  var tbl = document.createElement('table');
  tbl.innerHTML = '<tbody><tr><th data-sort-default>Name</th><th>Score</th></tr>' +
    '<tr><td>Ada<table><thead><tr><th data-sort-default>Nested</th></tr></thead>' +
    '<tbody><tr><td>Value</td></tr></tbody></table></td><td>2</td></tr>' +
    '<tr><td>Mina</td><td>1</td></tr></tbody>';
  document.body.appendChild(tbl);
  var inner = tbl.querySelector('table');
  new Tablesort(inner, { sortColumnClass: 'sorted-column' });
  new Tablesort(tbl, { sortColumnClass: 'sorted-column' });

  tbl.rows[0].cells[1].click();
  t.equal(tbl.rows[0].cells[0].classList.contains('sorted-column'), false, 'old fallback header loses the class');
  t.equal(tbl.rows[0].cells[1].classList.contains('sorted-column'), true, 'new fallback header gets the class');
  t.equal(inner.tHead.rows[0].cells[0].classList.contains('sorted-column'), true, 'nested header keeps its class');
  t.equal(inner.tBodies[0].rows[0].cells[0].classList.contains('sorted-column'), true, 'nested body cell keeps its class');
  tbl.remove();
  t.end();
});

tape('sortEmpty last keeps empty values in order across sorts and refresh', function(t) {
  var tbl = document.createElement('table');
  tbl.innerHTML = '<thead><tr><th>Name</th><th>Score</th></tr></thead><tbody>' +
    '<tr><td>A</td><td> </td></tr>' +
    '<tr data-sort-method="none"><td>B</td><td>Fixed</td></tr>' +
    '<tr><td>C</td><td>10</td></tr>' +
    '<tr><td>D</td><td data-sort="">Unknown</td></tr>' +
    '<tr><td>E</td><td>2</td></tr>' +
    '<tr><td>F</td></tr>' +
    '<tr><td>G</td><td>0</td></tr></tbody>';
  var sort = new Tablesort(tbl, { sortEmpty: 'last' });
  var header = tbl.tHead.rows[0].cells[1];
  var body = tbl.tBodies[0];
  function names() {
    return Array.prototype.map.call(body.rows, function(row) {
      return row.cells[0].textContent;
    }).join('');
  }

  header.click();
  t.equal(names(), 'GBECADF', 'numeric order with zero, a fixed row and three empty values');
  header.click();
  t.equal(names(), 'CBEGADF', 'descending order keeps the same empty rows last');
  body.insertRow().innerHTML = '<td>H</td><td>5</td>';
  sort.refresh();
  t.equal(names(), 'CBHEGADF', 'new values go before the empty rows on refresh');
  t.end();
});

tape('sortEmpty first uses the sort key and applies to each body separately', function(t) {
  var tbl = document.createElement('table');
  tbl.innerHTML = '<thead><tr><th data-sort-default data-sort-column-key="k">Value</th></tr></thead>' +
    '<tbody><tr><td data-sort-column-key="k">A</td></tr>' +
    '<tr><td data-sort-column-key="k" data-value="">B</td></tr>' +
    '<tr><td data-sort-column-key="k">C</td></tr></tbody>' +
    '<tbody><tr><td data-sort-column-key="k">D</td></tr>' +
    '<tr><td>E</td></tr></tbody>';

  new Tablesort(tbl, { sortEmpty: 'first', sortAttribute: 'data-value', descending: true });
  t.equal(tbl.tBodies[0].textContent, 'BCA', 'uses the empty custom attribute on initial sort');
  t.equal(tbl.tBodies[1].textContent, 'ED', 'a missing column key counts as empty');
  tbl.tHead.rows[0].cells[0].click();
  t.equal(tbl.tBodies[0].textContent, 'BAC', 'ascending keeps empty values first');
  t.equal(tbl.tBodies[1].textContent, 'ED', 'the second body stays independent');
  t.end();
});

tape('empty values still follow the comparator by default', function(t) {
  var tbl = document.createElement('table');
  tbl.innerHTML = '<thead><tr><th>Value</th></tr></thead>' +
    '<tbody><tr><td>Alpha</td></tr><tr><td></td></tr></tbody>';
  new Tablesort(tbl);
  var header = tbl.tHead.rows[0].cells[0];
  header.click();
  t.equal(tbl.rows[1].textContent, '');
  header.click();
  t.equal(tbl.rows[2].textContent, '');
  t.end();
});
  
tape('beforeSort can cancel a column change', function(t) {
  var tbl = document.createElement('table');
  tbl.innerHTML = '<thead><tr><th data-sort-default>Name</th><th>Rank</th></tr></thead>' +
    '<tbody><tr><td>Ada</td><td>2</td></tr><tr><td>Zoe</td><td>1</td></tr></tbody>';
  var sort = new Tablesort(tbl);
  var headers = tbl.tHead.rows[0].cells;
  var after = 0;
  tbl.addEventListener('afterSort', function() { after++; });
  tbl.addEventListener('beforeSort', function(e) { e.preventDefault(); }, { once: true });

  headers[1].click();
  t.equal(after, 0, 'canceled sort skips afterSort');
  t.equal(sort.current, headers[0], 'original column stays active');
  t.equal(headers[0].getAttribute('aria-sort'), 'ascending', 'original direction stays set');
  t.equal(headers[1].hasAttribute('aria-sort'), false, 'new column has no direction');
  t.equal(tbl.rows[1].cells[0].textContent, 'Ada', 'rows stay in place');

  headers[1].click();
  t.equal(after, 1, 'next sort fires afterSort');
  t.equal(tbl.rows[1].cells[0].textContent, 'Zoe', 'next sort starts ascending');
  t.end();
});

tape('throws distinct errors for missing and non-table elements', function(t) {
  t.throws(function() { new Tablesort(null); }, /null or undefined/, 'null throws missing element error');
  t.throws(function() { new Tablesort(undefined); }, /null or undefined/, 'undefined throws missing element error');
  t.throws(function() { new Tablesort(document.createElement('div')); }, /^Error: Element must be a table$/, 'non-table element throws table error');
  t.end();
});
