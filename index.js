const fs = require('fs');
fs.readFile('json.json', function (error, data) {
    if (error) {
        console.log(error);
        return;
    }

    var obj = JSON.parse(data);
    for (var index in obj) {
        const data = obj[index];
        let name = 'data/';
        if (data.number.toString().length == 1) {

            name = name + '00' + data.number;
        } else if (data.number.toString().length == 2) {
            name = name + '0' + data.number;
        } else {
            name = name + data.number.toString();
        }
        fs.copyFile(name + '.mp3', 'result/' + name.toString() + " " + data.name + '.mp3', function (err) {
            if (err) console.log('ERROR: ' + err);
        });
    }

});