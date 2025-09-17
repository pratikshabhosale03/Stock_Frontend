define(
    [
        'knockout',     
        'ojs/ojinputtext',
        'ojs/ojformlayout',
        'ojs/ojinputnumber',
        'oj-c/input-password',
        'ojs/ojradioset',
        'ojs/ojoption',
        'ojs/ojcheckboxset',
        'ojs/ojslider',
        'oj-c/date-picker',
        'ojs/ojdatetimepicker'
    ], 
    function(ko) {
    function StockholdersAddViewModel() {
        var self = this;

        self.newHolderDmatAccNo = ko.observable();
        self.newHolderFname = ko.observable();
        self.newHolderLname = ko.observable();
        self.newHolderEmail = ko.observable();
        self.newHolderMobile = ko.observable();
        self.newHolderDob = ko.observable();
        self.newHolderUid = ko.observable();
        self.newHolderPwd = ko.observable();

        self.createHolder = function() {
        const payload = {
            dmatAccNo: self.newHolderDmatAccNo(),
            holderFname: self.newHolderFname(),
            holderLname: self.newHolderLname(),
            holderEmail: self.newHolderEmail(),
            holderMobile: self.newHolderMobile(),
            holderDob: self.newHolderDob(),
            holderUid: self.newHolderUid(),
            holderPwd: self.newHolderPwd()
        };

        fetch('http://localhost:7000/stockholders', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(payload)
        })
        .then(res => {
            if (!res.ok) throw new Error('Failed to create holder');
            return res.json();
        })
        .then(data => {
            alert('Holder created with DMAT: ' + data.dmatAccNo);
            window.location.hash = 'stockholders-list';
        })
        .catch(err => alert(err.message));
        };
    }

    return StockholdersAddViewModel;
    });
