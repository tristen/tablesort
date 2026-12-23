;(function() {
  function Tablesort(el, options) {
    if (!(this instanceof Tablesort)) return new Tablesort(el, options);

    if (!el || el.tagName !== 'TABLE') {
      throw new Error('Element must be a table');
    }
    this.init(el, options || {});
  }

  var sortOptions = [];

  var createEvent = function(name, detail) {
    var evt;

    if (!window.CustomEvent || typeof window.CustomEvent !== 'function') { // IE
      evt = document.createEvent('CustomEvent');
      evt.initCustomEvent(name, /*canBubble:*/ false, /*cancelable:*/ false, detail);
    } else {
      evt = new CustomEvent(name, { detail: detail });
    }

    return evt;
  };

  var getInnerText = function(el,options) {
    return el.getAttribute(options.sortAttribute || 'data-sort') || el.textContent || el.innerText || ''; // TODO: Based on MDN's advice re: hidden text and <script>/<style> elements, I think `innerText` should be preferred over `.textContent`: https://developer.mozilla.org/en-US/docs/Web/API/Node/textContent#differences_from_innertext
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

  // Stable sort function
  // If two elements are equal under the original sort function,
  // then their relative order is reversed
  var stabilize = function(sort, antiStabilize) {
    return function(a, b) {
      var unstableResult = sort(a.td, b.td);

      if (unstableResult === 0) {
        if (antiStabilize) return b.index - a.index;
        return a.index - b.index;
      }

      return unstableResult;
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

      if (!firstRow) return;

      var onClick = function() {
        if (that.current && that.current !== this) {
          that.current.removeAttribute('aria-sort');
        }

        that.current = this;
        that.sortTable(this);
      };

      // Assume first row is the header and attach a click handler to each.
      for (i = 0; i < firstRow.cells.length; i++) {
        cell = firstRow.cells[i];
        cell.setAttribute('role','columnheader');
        if (cell.getAttribute('data-sort-method') !== 'none') {
          cell.tabindex = 0;
          cell.addEventListener('click', onClick, false);

          if (cell.getAttribute('data-sort-default') !== null) {
            defaultSort = cell;
          }
        }
      }

      if (defaultSort) {
        that.current = defaultSort;
        that.sortTable(defaultSort);
      }
    },

    inferSortMethod(sampleSize, column, columnKey) {

        function* allTBodyRows() {
            for (const tBody of this.table.tBodies) {
              yield* tBody.rows;
            }
        }
      
        const sampleItems = []; // String[]

        for (const tr of allTBodyRows(this.table)) {
          const cell = columnKey ? getCellByKey(tr.cells, columnKey) : tr.cells[column];
          const item = cell ? getInnerText(cell,that.options).trim() : '';
          if (item && sampleItems.push(item) >= sampleSize) break; // `Array.push()` returns the Array's new length, btw.
        }
      
        while (sampleItems.length < sampleSize && i < that.table.tBodies[0].rows.length) {


          

          if (item.length > 0) {
            items.push(item);
          }

          i++;
        }

        if (items.length < 2) {
          that.table.dispatchEvent(createEvent('sortCanceled', { header, update, reason: 'tooFewSortableItems' }));
          return;
        }
    },

    sortTable: function(header, update) {
      // `header` is a <td> or <th> : HTMLTableCellElement
      // `update` is either true, false, or undefined.
      var that = this,
          sortFunction = caseInsensitiveSort,
          item  = '',
          items = [], // Array of 
          i     = that.thead ? 0 : 1, // If <thead> is present, then 

          column             = header.cellIndex, // TODO: This isn't robust w.r.t. rowspan="" and colspan=""
          columnKey          = header.getAttribute('data-sort-column-key'),
          sortMethod         = header.getAttribute('data-sort-method'), // The name of the sort comparison function to use; these are defined by calls to `TableSort.extend()`.
          sortMethodInferred = header.getAttribute('data-sort-method-inferred'),
          sortOrder          = header.getAttribute('aria-sort'); // Will be "ascending" or "descending" or null.

      that.table.dispatchEvent(createEvent('beforeSort', { header, update }));

      // If updating an existing sort, direction should remain unchanged.
      if (!update) {
        if (sortOrder === 'ascending') {
          sortOrder = 'descending';
        } else if (sortOrder === 'descending') {
          sortOrder = 'ascending';
        } else {
          sortOrder = that.options.descending ? 'descending' : 'ascending';
        }

        header.setAttribute('aria-sort', sortOrder);
      }

      if (that.table.rows.length < 2) {
        that.table.dispatchEvent(createEvent('sortCanceled', { header, update, reason: 'tooFewRows' }));
        return;
      }

      // If the `data-sort-method` is not set, then we pick a sortFunction that seems valid for all non-empty cells in the column (or a subset thereof); this is done with the `pattern` RegExp property.
      // e.g. If all cells' .textContent contain numeric values (as text) *and* if the `tablesort.number.js` is also loaded, then its regex will succeed for all rows.
      // TODO: This can be significantly optimized; for example: after matching a sortOption, memoize it by storing it in <th data-sort-method-inferred="">
      if (!sortMethod) {

      }

      for (i = 0; i < sortOptions.length; i++) {
        const opt = sortOptions[i];

        if (sortMethod) {
          if (opt.name === sortMethod) {
            sortFunction = opt.sort;
            break;
          }
        } else if (items.every(opt.pattern)) {
          sortFunction = opt.sort;
          break;
        }
      }

      that.col = column;

      for (i = 0; i < that.table.tBodies.length; i++) {
        var newRows = [],
            noSorts = {},
            j,
            totalRows = 0,
            noSortsSoFar = 0;

        if (that.table.tBodies[i].rows.length < 2) continue;

        for (j = 0; j < that.table.tBodies[i].rows.length; j++) {
          var cell;

          item = that.table.tBodies[i].rows[j];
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
            // Save the index for stable sorting
            newRows.push({
              tr: item,
              td: cell ? getInnerText(cell,that.options) : '',
              index: totalRows
            });
          }
          totalRows++;
        }
        // Before we append should we reverse the new array or not?
        // If we reverse, the sort needs to be `anti-stable` so that
        // the double negatives cancel out
        if (sortOrder === 'descending') {
          newRows.sort(stabilize(sortFunction, /*antiStabilize:*/ true));
        } else {
          newRows.sort(stabilize(sortFunction, /*antiStabilize:*/ false));
          newRows.reverse();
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

      that.table.dispatchEvent(createEvent('afterSort', { header, update }));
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
