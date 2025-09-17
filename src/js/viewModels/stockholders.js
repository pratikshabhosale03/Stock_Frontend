define([
  'knockout',
  'ojs/ojarraydataprovider',
  'ojs/ojformlayout',
  'ojs/ojinputtext',
  'ojs/ojbutton',
  'ojs/ojtable',
  'ojs/ojdialog'
], function (ko, ArrayDataProvider) {

  function StockholdersViewModel() {
    let self = this;

    // Observables
    self.holderUid = ko.observable('');
    self.holderPwd = ko.observable('');
    self.dmatAccNo = ko.observable('');
    self.holders = ko.observableArray([]);

    // Data provider for table
    self.holdersDP = new ArrayDataProvider(self.holders, { keyAttributes: 'id' });

    // Load all stockholders
    self.loadHolders = () => {
      fetch('http://localhost:7000/stockholders')
        .then(res => res.json())
        .then(data => self.holders(data))
        .catch(err => console.error(err));
    };

    // Login
    self.login = () => {
      fetch('http://localhost:7000/stockholders/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          holderUid: self.holderUid(),
          holderPwd: self.holderPwd()
        })
      })
        .then(res => res.text())
        .then(data => {
          if (data.includes("Invalid")) {
            alert("Login failed!");
          } else {
            self.dmatAccNo(data);
            alert("Login successful! DMAT: " + data);
          }
        });
    };

    // Add a stockholder
    self.newHolderName = ko.observable('');
    self.newHolderUid = ko.observable('');
    self.newHolderPwd = ko.observable('');
    self.createHolder = () => {
      fetch('http://localhost:7000/stockholders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          holderName: self.newHolderName(),
          holderUid: self.newHolderUid(),
          holderPwd: self.newHolderPwd()
        })
      })
        .then(() => {
          self.loadHolders();
          self.newHolderName('');
          self.newHolderUid('');
          self.newHolderPwd('');
        });
    };

    // Delete holder
    self.deleteHolder = (event, context) => {
      let id = context.item.data.id;
      fetch(`http://localhost:7000/stockholders/${id}`, { method: 'DELETE' })
        .then(() => self.loadHolders());
    };

    // Load initially
    self.loadHolders();
  }

  return StockholdersViewModel;
});
