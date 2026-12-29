;(function() {
  function Tablesort(el, options) {
    if (!(this instanceof Tablesort)) return new Tablesort(el, options);

    if (el === null || el === undefined) {
      throw new Error('Element must not be null or undefined');
    }
    if (!el || el.tagName !== 'TABLE') {
      throw new Error('Element must be a table');
    }
    this.init(el, options || {});
  }

  var sortOptions = [];

  var createEvent = function(name) {
    var evt,
        cancelable = name === 'beforeSort';

    if (!window.CustomEvent || typeof window.CustomEvent !== 'function') {
      evt = document.createEvent('CustomEvent');
      evt.initCustomEvent(name, false, cancelable, undefined);
    } else {
      evt = new CustomEvent(name, { cancelable: cancelable });
    }

    return evt;
  };
  
  var getInnerText = function(el, options) {
    var sortAttribute = options.sortAttribute || 'data-sort';
    if (el.hasAttribute(sortAttribute)) {
      return el.getAttribute(sortAttribute);
    }
    return el.textContent || el.innerText || '';
  };

  // Default sort method if no better sort method is found
  var caseInsensitiveSort = function(a, b) {
    a = a.trim().toLowerCase();
    b = b.trim().toLowerCase();

    if (a === b) return 0;
    if (a < b) return 1;

    return -1;
  };

  var getCellByKey = function(cells, key) {
    return [].slice.call(cells).find(function(cell) {
      return cell.getAttribute('data-sort-column-key') === key;
    });
  };

  var highlightColumn = function(table, header, columnKey, className) {
    [].slice.call(table.getElementsByClassName(className)).forEach(function(cell) {
      if (cell.matches('td, th') && cell.closest('table') === table) cell.classList.remove(className);
    });
    header.classList.add(className);
    [].forEach.call(table.tBodies, function(body) {
      [].forEach.call(body.rows, function(row) {
        if (row === header.parentNode) return;
        var cell = columnKey ? getCellByKey(row.cells, columnKey) : row.cells[header.cellIndex];
        if (cell) cell.classList.add(className);
      });
    });
  };

  // Stable sort function
  // If two elements are equal under the original sort function,
  // then their relative order is preserved.
  // Sort functions order descending; ascending negates them.
  var stabilize = function(sort, descending) {
    return function(a, b) {
      var unstableResult = sort(a.td, b.td);

      if (unstableResult === 0) {
        return a.index - b.index;
      }

      return descending ? unstableResult : -unstableResult;
    };
  };

  Tablesort.extend = function(name, pattern, sort) {
    if (typeof pattern !== 'function' || typeof sort !== 'function') {
      throw new Error('Pattern and sort must be a function');
    }

    sortOptions.push({
      name: name,
      pattern: pattern,
      sort: sort
    });
  };

  Tablesort.prototype = {

    init: function(el, options) {
      var that = this,
          firstRow,
          defaultSort,
          i,
          cell;

      that.table = el;
      that.thead = false;
      that.options = options;

      if (el.rows && el.rows.length > 0) {
        if (el.tHead && el.tHead.rows.length > 0) {
          for (i = 0; i < el.tHead.rows.length; i++) {
            if (el.tHead.rows[i].getAttribute('data-sort-method') === 'thead') {
              firstRow = el.tHead.rows[i];
              break;
            }
          }
          if (!firstRow) {
            firstRow = el.tHead.rows[el.tHead.rows.length - 1];
          }
          that.thead = true;
        } else {
          firstRow = el.rows[0];
        }
      }

      that.headerRow = firstRow;
      if (!firstRow) return;

      var onClick = function() {
        that.sortTable(this);
      };

      // Assume first row is the header and attach a click handler to each.
      for (i = 0; i < firstRow.cells.length; i++) {
        cell = firstRow.cells[i];
        cell.setAttribute('role','columnheader');
        if (cell.getAttribute('data-sort-method') !== 'none') {
          cell.tabIndex = 0;
          cell.addEventListener('click', onClick, false);

          cell.addEventListener('keydown', function (event) {
            if (event.key === "Enter") {
                event.preventDefault();
                onClick.call(this);
            }
          });

          if (cell.getAttribute('data-sort-default') !== null) {
            defaultSort = cell;
          }
        }
      }

      if (defaultSort) {
        that.sortTable(defaultSort);
      }
    },

    sortTable: function(header, update) {
      var that = this,
          columnKey = header.getAttribute('data-sort-column-key'),
          column = header.cellIndex,
          sortFunction = caseInsensitiveSort,
          item = '',
          items = [],
          i = that.thead ? 0 : 1,
          sortMethod = header.getAttribute('data-sort-method'),
          sortReverse = header.hasAttribute('data-sort-reverse'),
          sortEmpty = that.options.sortEmpty,
          sortOrder = header.getAttribute('aria-sort');

      if (!that.table.dispatchEvent(createEvent('beforeSort'))) return;

      // If updating an existing sort, direction should remain unchanged.
      if (!update) {
        if (that.current && that.current !== header) {
          that.current.removeAttribute('aria-sort');
        }
        that.current = header;

        if (sortOrder === 'ascending') {
          sortOrder = 'descending';
        } else if (sortOrder === 'descending') {
          sortOrder = 'ascending';
        } else {
          sortOrder = !!that.options.descending != sortReverse ? 'descending' : 'ascending';
        }

        header.setAttribute('aria-sort', sortOrder);
      }

      if (that.options.sortColumnClass) {
        highlightColumn(that.table, header, columnKey, that.options.sortColumnClass);
      }

      if (that.table.rows.length < 2) return;

      // If we force a sort method, it is not necessary to check rows
      if (!sortMethod) {
        var cell;
        while (items.length < 3 && i < that.table.tBodies[0].rows.length) {
          var row = that.table.tBodies[0].rows[i++];
          if (row.getAttribute('data-sort-method') === 'none') continue;

          if (columnKey) {
            cell = getCellByKey(row.cells, columnKey);
          } else {
            cell = row.cells[column];
          }

          // Treat missing cells as empty cells
          item = cell ? getInnerText(cell,that.options) : "";

          item = item.trim();

          if (item.length > 0) {
            items.push(item);
          }
        }

        if (!items) return;
      }

      for (i = 0; i < sortOptions.length; i++) {
        item = sortOptions[i];

        if (sortMethod) {
          if (item.name === sortMethod) {
            sortFunction = item.sort;
            break;
          }
        } else if (items.every(item.pattern)) {
          sortFunction = item.sort;
          break;
        }
      }

      that.col = column;

      for (i = 0; i < that.table.tBodies.length; i++) {
        var newRows = [],
            emptyRows = sortEmpty === 'first' || sortEmpty === 'last' ? [] : null,
            noSorts = {},
            j,
            totalRows = 0,
            noSortsSoFar = 0;

        if (that.table.tBodies[i].rows.length < 2) continue;

        for (j = 0; j < that.table.tBodies[i].rows.length; j++) {
          var cell;

          item = that.table.tBodies[i].rows[j];
          if (item === that.headerRow) continue;
          if (item.getAttribute('data-sort-method') === 'none') {
            // keep no-sorts in separate list to be able to insert
            // them back at their original position later
            noSorts[totalRows] = item;
          } else {
            if (columnKey) {
              cell = getCellByKey(item.cells, columnKey);
            } else {
              cell = item.cells[that.col];
            }
            var entry = {
              tr: item,
              td: cell ? getInnerText(cell, that.options) : '',
              index: totalRows
            };

            // Keep empty keys in input order and out of type-specific comparators.
            if (emptyRows && !entry.td.trim()) {
              emptyRows.push(entry);
            } else {
              newRows.push(entry);
            }
          }
          totalRows++;
        }
        newRows.sort(stabilize(sortFunction, sortOrder === 'descending'));

        // Merge before restoring fixed rows so their positions don't change.
        if (emptyRows && emptyRows.length) {
          newRows = sortEmpty === 'first' ?
            emptyRows.concat(newRows) : newRows.concat(emptyRows);
        }

        // append rows that already exist rather than creating new ones
        for (j = 0; j < totalRows; j++) {
          if (noSorts[j]) {
            // We have a no-sort row for this position, insert it here.
            item = noSorts[j];
            noSortsSoFar++;
          } else {
            item = newRows[j - noSortsSoFar].tr;
          }

          // appendChild(x) moves x if already present somewhere else in the DOM
          that.table.tBodies[i].appendChild(item);
        }
      }

      that.table.dispatchEvent(createEvent('afterSort'));
    },

    refresh: function() {
      if (this.current !== undefined) {
        this.sortTable(this.current, true);
      }
    }
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = Tablesort;
  } else {
    window.Tablesort = Tablesort;
  }
})();
