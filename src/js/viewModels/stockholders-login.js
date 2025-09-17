define([
  'knockout',
  'ojs/ojformlayout',
  'oj-c/input-password',
  'ojs/ojinputtext',
  'ojs/ojbutton'
], function (ko) {

  function StockholdersLoginViewModel() {
    var self = this;

    self.holderUid = ko.observable('');
    self.holderPwd = ko.observable('');
    self.dmatAccNo = ko.observable('');

    self.login = function () {
      var payload = { holderUid: self.holderUid(), holderPwd: self.holderPwd() };

      fetch('http://localhost:7000/stockholders/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      })
        .then(function (res) {
          if (res.status === 401) {
            throw new Error('Invalid credentials');
          }
          return res.text();
        })
        .then(function (data) {
          // server returns DMAT account number on success
          self.dmatAccNo(data);
          alert('Login successful. DMAT: ' + data);
        })
        .catch(function (err) {
          console.error(err);
          alert('Login failed: ' + err.message);
        });
    };
  }

  return StockholdersLoginViewModel;
});
