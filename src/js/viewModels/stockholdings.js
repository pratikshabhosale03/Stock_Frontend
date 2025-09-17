define([
  'knockout',
  'ojs/ojarraydataprovider',
  'ojs/ojformlayout',
  'ojs/ojinputnumber',
  'ojs/ojbutton',
  'ojs/ojtable',
  'ojs/ojinputtext'
], function (ko, ArrayDataProvider) {

  function StockholdingsViewModel() {
    let self = this;

    self.dmatAccNo = ko.observable('');
    self.stockName = ko.observable('');
    self.stockPrice = ko.observable('');
    self.stockId = ko.observable('');
    self.quantity = ko.observable(0);
    self.holdings = ko.observableArray([]);
    self.holdingsDP = new ArrayDataProvider(self.holdings, { keyAttributes: 'stockId' });

    // Load holdings with valuation
    self.loadHoldings = () => {
      fetch(`http://localhost:7000/stockholdings/valuation/${self.dmatAccNo()}`)
        .then(res => res.json())
        .then(data => self.holdings(data))
        .catch(err => console.error(err));
    };

    // Buy shares
    self.buyShares = () => {
      fetch('http://localhost:7000/stockholdings/buy', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dmatAccNo: self.dmatAccNo(),
          stockId: self.stockId(),
          quantity: self.quantity()
        })
      })
        .then(() => {
          alert("Shares bought successfully!");
          self.loadHoldings();
        });
    };

    // Sell shares
    self.sellShares = () => {
      fetch('http://localhost:7000/stockholdings/sell', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          dmatAccNo: self.dmatAccNo(),
          stockId: self.stockId(),
          quantity: self.quantity()
        })
      })
        .then(res => res.text())
        .then(msg => {
          alert(msg);
          self.loadHoldings();
        });
    };
  }

  return StockholdingsViewModel;
});
