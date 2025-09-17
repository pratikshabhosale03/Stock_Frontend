define([
  'knockout',
  'ojs/ojarraydataprovider',
  'ojs/ojformlayout',
  'ojs/ojinputtext',
  'ojs/ojbutton'
], function (ko, ArrayDataProvider) {

  function StockholdersListViewModel() {
    var self = this;

    self.holders = ko.observableArray([]);
    // used if you want to plug into oj-table later
    self.holdersDP = new ArrayDataProvider(self.holders, { keyAttributes: 'id' });

    self.loadHolders = function () {
      fetch('http://localhost:7000/stockholders')
        .then(function (res) { return res.json(); })
        .then(function (data) { self.holders(data || []); })
        .catch(function (err) { console.error('Failed to load stockholders', err); });
    };

    self.deleteHolder = function (item) {
      if (!item || !item.id) return;
      if (!confirm('Delete stockholder ID ' + item.id + '?')) return;
      fetch('http://localhost:7000/stockholders/' + item.id, { method: 'DELETE' })
        .then(function () { self.loadHolders(); })
        .catch(function (err) { console.error(err); });
    };

    // initial load
    self.loadHolders();
  }

  return StockholdersListViewModel;
});
