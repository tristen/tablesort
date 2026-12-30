(function(){
  var cleanNumber = function(i) {
    var exp = i.match(/([\-+]?\d*\.?\d+)[eE]([\-+]?\d+)/); // Scientific notation
    if (exp) return exp[1] + 'e' + exp[2];

    return i.replace(/[^\-?0-9.]/g, '');
  },

  compareNumber = function(a, b) {
    a = parseFloat(a);
    b = parseFloat(b);

    a = isNaN(a) ? 0 : a;
    b = isNaN(b) ? 0 : b;

    return a - b;
  };

  Tablesort.extend('number', function(item) {
    return /^[-+]?\d+(?:\.\d+)?\s+(?:mm|cm|m|km|in|ft|yd|mi|mg|g|kg|lb|oz|ms|s|min|h|ml|l)$/.test(item) ||
      item.match(/^[-+]?[£\x24Û¢´€]\d+$/) || // Whole amounts with a currency prefix
      item.match(/^[-+]?[£\x24Û¢´€]?\d+\s*([,\.]\d{0,2})/) || // Prefixed currency
      item.match(/^[-+]?\d+\s*([,\.]\d{0,2})?[£\x24Û¢´€]/) || // Suffixed currency
      item.match(/^[-+]?(\d)*-?([,\.]){0,1}-?(\d)+([eE][\-+]?[\d]+)?%?$/); // Number
  }, function(a, b) {
    a = cleanNumber(a);
    b = cleanNumber(b);

    return compareNumber(b, a);
  });
}());
