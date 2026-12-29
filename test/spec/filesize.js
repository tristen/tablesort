tape('sorts mixed decimal and binary sizes by byte count', function(t) {
  var sizes = document.createElement('table');
  sizes.innerHTML = '<thead><tr><th>Size</th></tr></thead>' +
    '<tbody><tr><td>1 KiB</td></tr><tr><td>1030 B</td></tr>' +
    '<tr><td>1 KB</td></tr><tr><td>1010 B</td></tr></tbody>';
  new Tablesort(sizes);
  var header = sizes.querySelector('th');
  var expected = ['1 KB', '1010 B', '1 KiB', '1030 B'];

  header.click();
  expected.forEach(function(value, i) {
    t.equal(sizes.rows[i + 1].cells[0].textContent, value);
  });

  header.click();
  expected.reverse().forEach(function(value, i) {
    t.equal(sizes.rows[i + 1].cells[0].textContent, value);
  });
  t.end();
});

tape('sorts filesize', function(t) {
  var el = table.querySelector('th:nth-child(7)');
  var event = document.createEvent('HTMLEvents');
  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  // Test the filesize column sorts
  t.equal(table.rows[1].cells[6].innerHTML, '134 B');
  t.equal(table.rows[2].cells[6].innerHTML, '124k');
  t.equal(table.rows[3].cells[6].innerHTML, '134.56 GB');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(table.rows[1].cells[6].innerHTML, '134.56 GB');
  t.equal(table.rows[2].cells[6].innerHTML, '124k');
  t.equal(table.rows[3].cells[6].innerHTML, '134 B');

  event.initEvent('click', true, false);
  el.dispatchEvent(event);

  t.equal(table.rows[1].cells[6].innerHTML, '134 B');
  t.equal(table.rows[2].cells[6].innerHTML, '124k');
  t.equal(table.rows[3].cells[6].innerHTML, '134.56 GB');

  t.end();
});

tape('sorts filesize columns with cells that are not a size', function(t) {
  var sizeTable = document.createElement('table');
  sizeTable.innerHTML = '<thead><tr><th data-sort-method="filesize">Size</th></tr></thead><tbody>' +
    '<tr><td>2 MB</td></tr>' +
    '<tr><td></td></tr>' +
    '<tr><td> 1 GB\n</td></tr>' +
    '<tr><td>3 KB</td></tr>' +
    '<tr><td>-</td></tr>' +
    '<tr><td>0 B</td></tr>' +
    '</tbody>';
  new Tablesort(sizeTable);

  var header = sizeTable.querySelector('th');
  var values = function() {
    return [].map.call(sizeTable.tBodies[0].rows, function(row) {
      return row.cells[0].textContent.trim();
    });
  };

  header.click();
  t.deepEqual(values(), ['', '-', '0 B', '3 KB', '2 MB', '1 GB']);

  header.click();
  t.deepEqual(values(), ['1 GB', '2 MB', '3 KB', '0 B', '', '-']);

  t.end();
});

tape('sorts filesize columns with empty cells', function(t) {
  var sizeTable = document.createElement('table');
  sizeTable.innerHTML = '<thead><tr><th>Size</th></tr></thead><tbody>' +
    '<tr><td>2 MB</td></tr>' +
    '<tr><td></td></tr>' +
    '<tr><td>1 GB</td></tr>' +
    '<tr><td>3 KB</td></tr>' +
    '</tbody>';
  new Tablesort(sizeTable);

  var header = sizeTable.querySelector('th');
  var values = function() {
    return [].map.call(sizeTable.tBodies[0].rows, function(row) {
      return row.cells[0].textContent;
    });
  };

  header.click();
  t.deepEqual(values(), ['', '3 KB', '2 MB', '1 GB']);

  header.click();
  t.deepEqual(values(), ['1 GB', '2 MB', '3 KB', '']);

  t.end();
});
