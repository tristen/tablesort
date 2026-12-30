tablesort
---

A small & simple sorting component for tables written in JavaScript

[![Build Status](https://app.travis-ci.com/tripu/tablesort.svg?branch=master)](https://app.travis-ci.com/tripu/tablesort)
[![npm version](http://img.shields.io/npm/v/tablesort.svg)](https://npmjs.org/package/tablesort)

### Quick start

``` html
<script src='tablesort.min.js'></script>

<!-- Include sort types you need -->
<script src='tablesort.number.js'></script>
<script src='tablesort.date.js'></script>

<script>
  new Tablesort(document.getElementById('table-id'));
</script>
```

**[See usage and demos for more](http://tristen.ca/tablesort/demo/)**

---

### Browser Support

| <img src="http://i.imgur.com/dJC1GUv.png" width="48px" height="48px" alt="Chrome logo"> | <img src="http://i.imgur.com/o1m5RcQ.png" width="48px" height="48px" alt="Firefox logo"> | <img src="http://i.imgur.com/8h3iz5H.png" width="48px" height="48px" alt="Internet Explorer logo"> | <img src="http://i.imgur.com/iQV4nmJ.png" width="48px" height="48px" alt="Opera logo"> | <img src="http://i.imgur.com/j3tgNKJ.png" width="48px" height="48px" alt="Safari logo"> |
|:---:|:---:|:---:|:---:|:---:|
| 8+ ✔ | 3.6+ ✔ | 10+ ✔ | 11.50+ ✔ | 5.1+ ✔ |

### Node/Browserify

``` js
import tablesort from 'tablesort';

tablesort(el, options);
```

### Default CSS
Add the styling from [tablesort.css](tablesort.css) file to your CSS or roll with your own.


### Sorting measurements

The number extension recognizes a number followed by whitespace and a unit,
such as `2 m`, `10 ft` or `-3.5 kg`. Use the same unit throughout a column.
The comparison uses the numeric value without converting between units.

Supported suffixes are `mm`, `cm`, `m`, `km`, `in`, `ft`, `yd`, `mi`, `mg`, `g`,
`kg`, `lb`, `oz`, `ms`, `s`, `min`, `h`, `ml` and `l`.

### Sorting empty cells

Set `sortEmpty` to `'first'` or `'last'` to keep empty values at the top or bottom of each table body in both sort directions.

```js
new Tablesort(document.getElementById('table-id'), { sortEmpty: 'last' });
```

A missing cell or a sort value containing only whitespace counts as empty. This includes an empty `data-sort` value even if the cell displays text. Empty rows keep their relative order. Omit `sortEmpty` to let the sort method compare empty values as usual.

### Highlighting the sorted column

Set `sortColumnClass` to a CSS class name to mark the active sort header and its cells in the table body. For example:

```js
new Tablesort(document.getElementById('table-id'), { sortColumnClass: 'sorted-column' });
```

```css
.sorted-column { background-color: #e6f0ff; }
```

The class moves when another column is sorted and is also applied to new rows when `refresh()` is called.

### Extending Tablesort

If you require a sort operation that does not exist
in the [sorts](https://github.com/tristen/tablesort/tree/gh-pages/src/sorts/)
directory, you can add your own.

``` js
Tablesort.extend('name', item => {

  // Regular expression to test against.
  // `item` is a table value to evaluate.
  return /foo/.test(item);
}, (a, b) => {

  // Custom sort functionality goes here.
  // e.g var n = (a > b) ? -1 : 1;
  return n;
});
```

If you've made an extend function that others would benefit from pull requests
are gladly accepted!

### Contributing
Dependencies: Node.js 22.

Tablesort relies on [Grunt](http://gruntjs.com) as its build tool. Simply run
`npm run build` to package code from any contributions you make to `src/tablesort.js`
before submitting pull requests.

Tests are run via:

```sh
npm test
```

Running the demo locally

```sh
jekyll serve
```

Then open http://localhost:4000/demo/ (or whatever port it uses).

### Licence

MIT

### Bugs?

[Create an issue](https://github.com/tristen/tablesort/issues)
