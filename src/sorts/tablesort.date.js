// Basic dates in dd/mm/yy or dd-mm-yy format.
// Years can be 4 digits. Days and Months can be 1 or 2 digits.
// Two-digit years 00-49 map to 2000-2049 and 50-99 to 1950-1999.
(function(){
  var parseDate = function(date) {
    date = date.trim();
    // Keep ISO date-only values intact before converting day-first dates.
    if (/^\d{4}-\d{2}-\d{2}$/.test(date)) {
      return new Date(date).getTime();
    }

    date = date.replace(/\-/g, '/');
    date = date.replace(/(^|[^\d])(\d{1,2})[\/\-](\d{1,2})[\/\-](\d{2,4})/, function(match, prefix, day, month, year) {
      if (year.length === 2) {
        return prefix + (year < 50 ? '20' : '19') + year + '/' + month + '/' + day;
      }
      return prefix + year + '-' + month + '-' + day;
    });

    return new Date(date).getTime();
  };

  Tablesort.extend('date', function(item) {
    return (
      item.search(/\b(Mon|Tue|Wed|Thu|Fri|Sat|Sun)\.?\,?\s*/i) !== -1 ||
      item.search(/\d{1,2}[\/\-]\d{1,2}[\/\-]\d{2,4}/) !== -1 ||
      item.search(/(Jan|Feb|Mar|Apr|May|Jun|Jul|Aug|Sep|Oct|Nov|Dec)/i) !== -1
    ) && !isNaN(parseDate(item));
  }, function(a, b) {
    a = a.toLowerCase();
    b = b.toLowerCase();

    var aTime = parseDate(a);
    var bTime = parseDate(b);

    return (isNaN(bTime) ? -1 : bTime) - (isNaN(aTime) ? -1 : aTime);
  });
}());
