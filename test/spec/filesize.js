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

