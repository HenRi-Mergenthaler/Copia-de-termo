const fs = require('fs');

fs.readFile('br-utf8.txt', 'utf8',(err, data) => {
    if (err) {
        console.error(err);
    } else {
        const newArr = data.split('\n').filter((word) => word.length === 5).join("\n");
        fs.writeFile("final.txt", newArr, (err) => console.error(err));
    }
})