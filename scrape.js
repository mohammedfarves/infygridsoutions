import https from 'https';
import fs from 'fs';

https.get('https://infygrid.in/assets/index-CxH1MqK3.js', (res) => {
    let data = '';
    res.on('data', (chunk) => data += chunk);
    res.on('end', () => {
        const matches = data.match(/"[A-Z][a-zA-Z0-9\s,\.\-!'\?\(\)&]{30,}"/g);
        if (matches) {
            fs.writeFileSync('scraped_content.txt', matches.join('\n'));
            console.log(`Saved ${matches.length} strings to scraped_content.txt`);
        } else {
            console.log('No matches found.');
        }
    });
}).on('error', (err) => {
    console.error(err);
});
