
function getListingDivs(){
    // Get all div elements
    const allDivs = document.querySelectorAll('div');

    // Filter divs where the ID contains exactly 9 digits
    const nineDigitDivs = Array.from(allDivs).filter(div => {
        // Check if the ID exists and matches exactly 9 digits
        // ^\d{9}$ means the string is exactly 9 digits long
        // If you want 9 digits anywhere within a longer ID, use: /\d{9}/
        return div.id && /^\d{9}$/.test(div.id);
    });

    // Output the results
    return(nineDigitDivs);   
}

function getTrimAndMiles(ele){
    const text = ele.querySelector('.specifications').innerText;
    const arr = text.split("\n");
    return {trim: arr[0], miles: arr[1]}
}

function getDealerDistanceAndPhone(ele){
    const text = ele.querySelector('.static-height-footer').innerText;
    const arr = text.split("\n")
    return {dealer: arr[0], distance:arr[1], phone:arr[2]}
}

function formatAsCSV(items){
    const headers = ['title', 'trim', 'miles', 'dealer', 'distance', 'phone'];
    const escape = (val) => {
        if (val === undefined || val === null) return '';
        const str = String(val);
        if (str.includes(',') || str.includes('"') || str.includes('\n')) {
            return '"' + str.replace(/"/g, '""') + '"';
        }
        return str;
    };
    const rows = items.map(item => headers.map(h => escape(item[h])).join(','));
    return [headers.join(','), ...rows].join('\n');
}

function copyToClipboard(text){
    navigator.clipboard.writeText(text).then(() => {
        console.log('CSV data copied to clipboard!');
    }).catch(err => {
        console.error('Failed to copy to clipboard:', err);
    });
}

const divs = getListingDivs();

// generate results
const items = [];
divs.forEach((ele)=>{
    let item = {
       title: ele.querySelector('h2').innerText,
       ...getTrimAndMiles(ele),
       ...getDealerDistanceAndPhone(ele)
    }
    items.push(item);
    console.log(item);
});

const csv = formatAsCSV(items);
copyToClipboard(csv);
console.log(csv);
