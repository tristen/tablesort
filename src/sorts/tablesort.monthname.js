(function(){
  var monthNames = ['january', 'february', 'march', 'april', 'may', 'june', 'july', 'august', 'september', 'october', 'november', 'december'];

  Tablesort.extend('monthname', function(item) {
    return (
      item.search(/(January|February|March|April|May|June|July|August|September|October|November|December)/i) !== -1
    );
  }, function(a, b) {
    return monthNames.indexOf(b.trim().toLowerCase()) - monthNames.indexOf(a.trim().toLowerCase());
  });
}());
