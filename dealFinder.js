// Sample listings data (from your CSV)
const listings = [
    {
        "title": "2014 Honda CR-V",
        "trim": "EX-L",
        "miles": "106K mi",
        "dealer": "Sponsored by Faulkner Cadillac Mechanicsburg",
        "distance": 66.79,
        "phone": "(717) 610-4902",
        "price": 15150,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782475954"
    },
    {
        "title": "2014 Toyota RAV4",
        "trim": "XLE",
        "miles": "109K mi",
        "dealer": "Sponsored by Hazleton Honda",
        "distance": 69.46,
        "phone": "(570) 599-2727",
        "price": 15513,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781561775"
    },
    {
        "title": "2016 Toyota RAV4",
        "trim": "LE",
        "miles": "105K mi",
        "dealer": "Sponsored by Delaney Toyota of DuBois",
        "distance": 74.07,
        "phone": "(814) 374-2077",
        "price": 17489,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781192450"
    },
    {
        "title": "2014 Toyota RAV4",
        "trim": "LE",
        "miles": "93K mi",
        "dealer": "Blaise Alexander Subaru of Lewistown",
        "distance": 40.95,
        "phone": "(717) 437-8288",
        "price": 16490,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782116231"
    },
    {
        "title": "2016 Toyota RAV4",
        "trim": "XLE",
        "miles": "64K mi",
        "dealer": "Blaise Alexander Subaru of Lewistown",
        "distance": 40.95,
        "phone": "(717) 437-8288",
        "price": 20990,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782838992"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "EX-L",
        "miles": "196K mi",
        "dealer": "Murray Motors",
        "distance": 28.59,
        "phone": "(570) 308-2327",
        "price": 10139,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/780774690"
    },
    {
        "title": "2014 Toyota RAV4",
        "trim": "LE",
        "miles": "125K mi",
        "dealer": "Bob Ruth Ford",
        "distance": 75.02,
        "phone": "(717) 638-5035",
        "price": 13378,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781551360"
    },
    {
        "title": "2016 Toyota RAV4",
        "trim": "Limited",
        "miles": "160K mi",
        "dealer": "Faulkner Chrysler Dodge Jeep Ram Fiat",
        "distance": 66.79,
        "phone": "(717) 516-0506",
        "price": 14389,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781115091"
    },
    {
        "title": "2014 Honda CR-V",
        "trim": "EX-L",
        "miles": "106K mi",
        "dealer": "Faulkner Cadillac Mechanicsburg",
        "distance": 66.79,
        "phone": "(717) 610-4902",
        "price": 15150,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782475954"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "LX",
        "miles": "56K mi",
        "dealer": "Faulkner Honda",
        "distance": 68.78,
        "phone": "(717) 461-8070",
        "price": 17990,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783688209"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "EX",
        "miles": "87K mi",
        "dealer": "Faulkner Honda",
        "distance": 68.78,
        "phone": "(717) 461-8070",
        "price": 20490,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783977775"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "EX-L",
        "miles": "91K mi",
        "dealer": "Bob Ruth Ford",
        "distance": 75.02,
        "phone": "(717) 638-5035",
        "price": 18978,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/780755980"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "LE",
        "miles": "115K mi",
        "dealer": "Ciocca Toyota of Williamsport",
        "distance": 26.45,
        "phone": "(570) 940-7068",
        "price": 15988,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783119545"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "EX",
        "miles": "104K mi",
        "dealer": "Bobby Rahal Honda of State College",
        "distance": 41.52,
        "phone": "(582) 203-1133",
        "price": 17149,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781244013"
    },
    {
        "title": "2014 Toyota RAV4",
        "trim": "XLE",
        "miles": "135K mi",
        "dealer": "Faulkner Nissan Mechanicsburg",
        "distance": 66.73,
        "phone": "(717) 516-0385",
        "price": 14485,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783929566"
    },
    {
        "title": "2016 Toyota RAV4",
        "trim": "LE",
        "miles": "67K mi",
        "dealer": "Murray Motors Milton",
        "distance": 26.76,
        "phone": "(570) 989-5888",
        "price": 20535,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/780158649"
    },
    {
        "title": "2014 Toyota RAV4",
        "trim": "XLE",
        "miles": "109K mi",
        "dealer": "Hazleton Honda",
        "distance": 69.46,
        "phone": "(570) 599-2727",
        "price": 15513,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781561775"
    },
    {
        "title": "2016 Toyota RAV4",
        "trim": "Limited",
        "miles": "96K mi",
        "dealer": "Lion Country Kia",
        "distance": 35.4,
        "phone": "(814) 409-7495",
        "price": 18486,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/778478101"
    },
    {
        "title": "2016 Toyota RAV4",
        "trim": "LE",
        "miles": "105K mi",
        "dealer": "Delaney Toyota of DuBois",
        "distance": 74.07,
        "phone": "(814) 374-2077",
        "price": 17489,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781192450"
    },
    {
        "title": "2014 Toyota RAV4",
        "trim": "XLE",
        "miles": "160K mi",
        "dealer": "Spitzer Chrysler Dodge Jeep RAM St. Marys",
        "distance": 66.49,
        "phone": "(814) 971-1007",
        "price": 11946,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782562917"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "EX-L",
        "miles": "87K mi",
        "dealer": "Hasic Auto Sales LLC",
        "distance": 70.36,
        "phone": "(717) 775-6605",
        "price": 13990,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/775811166"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "EX-L",
        "miles": "54K mi",
        "dealer": "KEY FORD OF HAZLETON",
        "distance": 71.07,
        "phone": "(272) 315-8387",
        "price": 19999,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/779524889"
    },
    {
        "title": "2015 Toyota RAV4",
        "trim": "Limited",
        "miles": "125K mi",
        "dealer": "Ciocca Chrysler Dodge Jeep RAM of Duncannon",
        "distance": 58.21,
        "phone": "(717) 904-3660",
        "price": 16490,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783452818"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "EX-L",
        "miles": "91K mi",
        "dealer": "Fred Beans KIA of Mechanicsburg",
        "distance": 67.08,
        "phone": "(717) 516-8155",
        "price": 19525,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/780852558"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "EX",
        "miles": "90K mi",
        "dealer": "I-Deal Cars LLC",
        "distance": 65.86,
        "phone": "(223) 369-7043",
        "price": 15990,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/778758477"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "EX-L",
        "miles": "107K mi",
        "dealer": "Auto First",
        "distance": 66.99,
        "phone": "(223) 285-6974",
        "price": 16590,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/778107270"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "EX",
        "miles": "160K mi",
        "dealer": "Keiser's Automotive",
        "distance": 68.67,
        "phone": "(223) 895-3238",
        "price": 11100,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/780078645"
    },
    {
        "title": "2016 Toyota RAV4",
        "trim": "LE",
        "miles": "167K mi",
        "dealer": "LeadCar Toyota Hazleton",
        "distance": 69,
        "phone": "(272) 315-8472",
        "price": 14489,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781331852"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "LE",
        "miles": "92K mi",
        "dealer": "Sponsored by Toyota of Scranton",
        "distance": 88.75,
        "phone": "(570) 906-8438",
        "price": 18489,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783836749"
    },
    {
        "title": "2014 Honda CR-V",
        "trim": "EX-L",
        "miles": "106K mi",
        "dealer": "Sponsored by Faulkner Cadillac Mechanicsburg",
        "distance": 66.79,
        "phone": "(717) 610-4902",
        "price": 15150,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782475954"
    },
    {
        "title": "2014 Toyota RAV4",
        "trim": "XLE",
        "miles": "109K mi",
        "dealer": "Sponsored by Hazleton Honda",
        "distance": 69.46,
        "phone": "(570) 599-2727",
        "price": 15513,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781561775"
    },
    {
        "title": "2016 Toyota RAV4",
        "trim": "LE",
        "miles": "105K mi",
        "dealer": "Sponsored by Delaney Toyota of DuBois",
        "distance": 74.07,
        "phone": "(814) 374-2077",
        "price": 17489,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781192450"
    },
    {
        "title": "2014 Honda CR-V",
        "trim": "EX",
        "miles": "64K mi",
        "dealer": "Fred Beans Mazda of Mechanicsburg",
        "distance": 67.18,
        "phone": "(267) 810-1305",
        "price": 17378,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783790224"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "EX",
        "miles": "98K mi",
        "dealer": "Auto First",
        "distance": 66.99,
        "phone": "(223) 285-6974",
        "price": 15890,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/776202469"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "EX-L",
        "miles": "170K mi",
        "dealer": "Sheffield's Auto Sales",
        "distance": 67.26,
        "phone": "(814) 907-4008",
        "price": 10900,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/775691966"
    },
    {
        "title": "2015 Toyota RAV4",
        "trim": "XLE",
        "miles": "139K mi",
        "dealer": "Sam's Auto Repair and Sales LLC",
        "distance": 69.54,
        "phone": "(223) 225-7090",
        "price": 14199,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/779206027"
    },
    {
        "title": "2014 Toyota RAV4",
        "trim": "Limited",
        "miles": "95K mi",
        "dealer": "Auto First",
        "distance": 66.99,
        "phone": "(223) 285-6974",
        "price": 16990,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783650349"
    },
    {
        "title": "2014 Honda CR-V",
        "trim": "EX-L",
        "miles": "139K mi",
        "dealer": "I-Deal Cars LLC",
        "distance": 65.86,
        "phone": "(223) 369-7043",
        "price": 11990,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783460938"
    },
    {
        "title": "2014 Honda CR-V",
        "trim": "EX-L",
        "miles": "122K mi",
        "dealer": "I-Deal Cars 2",
        "distance": 68.66,
        "phone": "(223) 249-0002",
        "price": 12990,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783578837"
    },
    {
        "title": "2015 Toyota RAV4",
        "trim": "LE",
        "miles": "154K mi",
        "dealer": "Sam's Auto Repair and Sales LLC",
        "distance": 69.54,
        "phone": "(223) 225-7090",
        "price": 14389,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782358031"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "EX",
        "miles": "85K mi",
        "dealer": "Worley Motors",
        "distance": 65.1,
        "phone": "(717) 213-8416",
        "price": 16995,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/768335511"
    },
    {
        "title": "2014 Honda CR-V",
        "trim": "EX-L",
        "miles": "68K mi",
        "dealer": "Worley Motors",
        "distance": 65.1,
        "phone": "(717) 213-8416",
        "price": 17995,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/770170449"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "EX-L",
        "miles": "87K mi",
        "dealer": "Masic Motors, INC",
        "distance": 66.73,
        "phone": "(717) 678-6097",
        "price": 16990,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/777429188"
    },
    {
        "title": "2014 Honda CR-V",
        "trim": "EX-L",
        "miles": "171K mi",
        "dealer": "Masic Motors, INC",
        "distance": 66.73,
        "phone": "(717) 678-6097",
        "price": 9990,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/776531552"
    },
    {
        "title": "2015 Toyota RAV4",
        "trim": "LE",
        "miles": "139K mi",
        "dealer": "Masic Motors, INC",
        "distance": 66.73,
        "phone": "(717) 678-6097",
        "price": 11990,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/779564856"
    },
    {
        "title": "2014 Honda CR-V",
        "trim": "EX",
        "miles": "122K mi",
        "dealer": "I-Deal Cars 2",
        "distance": 68.66,
        "phone": "(223) 249-0002",
        "price": 11990,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783246017"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "EX-L",
        "miles": "136K mi",
        "dealer": "Small Town Auto Sales",
        "distance": 71.19,
        "phone": "(570) 535-4938",
        "price": 13999,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/774060466"
    },
    {
        "title": "2014 Toyota RAV4",
        "trim": "XLE",
        "miles": "155K mi",
        "dealer": "Small Town Auto Sales",
        "distance": 71.19,
        "phone": "(570) 535-4938",
        "price": 14999,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/778261612"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "Limited",
        "miles": "109K mi",
        "dealer": "CARMIX INC",
        "distance": 72.52,
        "phone": "(570) 901-4221",
        "price": 19878,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781501486"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "Touring",
        "miles": "66K mi",
        "dealer": "Independence Honda",
        "distance": 47.18,
        "phone": "(570) 316-4005",
        "price": 21997,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782210279"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "EX",
        "miles": "90K mi",
        "dealer": "Altoona Honda",
        "distance": 73.4,
        "phone": "(814) 515-9058",
        "price": 20480,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782937531"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "EX",
        "miles": "135K mi",
        "dealer": "CARMIX INC",
        "distance": 72.52,
        "phone": "(570) 901-4221",
        "price": 15585,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783874242"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "LX",
        "miles": "78K mi",
        "dealer": "Williams Toyota of Elmira",
        "distance": 70.81,
        "phone": "Get seller's phone number",
        "price": 15999,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783563675"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "EX-L",
        "miles": "29K mi",
        "dealer": "Dealer",
        "distance": 26.4,
        "phone": "Get seller's phone number",
        "price": 19095,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/547881007"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "EX",
        "miles": "50K mi",
        "dealer": "Bergey's Kia Mazda VW of Wilkes-Barre",
        "distance": 72.82,
        "phone": "(272) 322-2516",
        "price": 0,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783940050"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "LE",
        "miles": "62K mi",
        "dealer": "Kernersville Chrysler Dodge Jeep RAM",
        "distance": 380.89,
        "phone": "(336) 310-0883",
        "price": 21384,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/780374470"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "LX",
        "miles": "105K mi",
        "dealer": "DeLacy Ford",
        "distance": 135.06,
        "phone": "(585) 805-6083",
        "price": 14624,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/777863759"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "LE",
        "miles": "92K mi",
        "dealer": "Toyota of Scranton",
        "distance": 88.75,
        "phone": "(570) 906-8438",
        "price": 18489,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783836749"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "EX",
        "miles": "77K mi",
        "dealer": "Montrose Westside Auto Campus",
        "distance": 230.78,
        "phone": "(216) 877-8465",
        "price": 18895,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781820575"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "LX",
        "miles": "79K mi",
        "dealer": "Upstate Chevrolet",
        "distance": 126.07,
        "phone": "(585) 708-7844",
        "price": 15798,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781052420"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "LX",
        "miles": "92K mi",
        "dealer": "Kernersville Chrysler Dodge Jeep RAM",
        "distance": 380.89,
        "phone": "(336) 310-0883",
        "price": 16484,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783053658"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "EX",
        "miles": "82K mi",
        "dealer": "Dan Cummins Chevrolet Buick of Paris",
        "distance": 423.4,
        "phone": "(859) 340-1315",
        "price": 17686,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783528361"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "EX",
        "miles": "93K mi",
        "dealer": "DePaula Chevrolet",
        "distance": 208.63,
        "phone": "(518) 888-3955",
        "price": 16208,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782038273"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "EX",
        "miles": "77K mi",
        "dealer": "Pearson Chrysler Jeep Dodge",
        "distance": 245.92,
        "phone": "(804) 215-8904",
        "price": 17926,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/779533914"
    },
    {
        "title": "2014 Toyota RAV4",
        "trim": "LE",
        "miles": "125K mi",
        "dealer": "Bob Ruth Ford",
        "distance": 75.02,
        "phone": "(717) 638-5035",
        "price": 13378,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781551360"
    },
    {
        "title": "2016 Toyota RAV4",
        "trim": "XLE",
        "miles": "76K mi",
        "dealer": "Priority Toyota Springfield",
        "distance": 168.24,
        "phone": "(571) 624-2817",
        "price": 20400,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783186200"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "EX-L",
        "miles": "74K mi",
        "dealer": "Honda of Chantilly",
        "distance": 158.18,
        "phone": "(571) 748-5593",
        "price": 20574,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783658428"
    },
    {
        "title": "2015 Toyota RAV4",
        "trim": "XLE",
        "miles": "131K mi",
        "dealer": "Dan Cummins Chrysler Dodge Jeep RAM Of Paris",
        "distance": 423.3,
        "phone": "(859) 340-1871",
        "price": 15286,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/784018849"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "Limited",
        "miles": "209K mi",
        "dealer": "Leith Acura",
        "distance": 372.2,
        "phone": "(984) 204-1394",
        "price": 10791,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781312373"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "LE",
        "miles": "123K mi",
        "dealer": "Colonial Motors Inc",
        "distance": 158.71,
        "phone": "(302) 508-0733",
        "price": 15665,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782206885"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "EX",
        "miles": "52K mi",
        "dealer": "Impex Auto Sales",
        "distance": 382.31,
        "phone": "(336) 383-1299",
        "price": 17794,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782575686"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "EX",
        "miles": "96K mi",
        "dealer": "Baglier Buick GMC",
        "distance": 137.71,
        "phone": "(724) 256-4294",
        "price": 17990,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782914325"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "EX-L",
        "miles": "72K mi",
        "dealer": "Matthews Hyundai Of Greece",
        "distance": 141.83,
        "phone": "(585) 212-4039",
        "price": 19365,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781880730"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "Limited",
        "miles": "24K mi",
        "dealer": "Bill Page Toyota",
        "distance": 160.1,
        "phone": "(703) 584-7953",
        "price": 26217,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781113937"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "EX-L",
        "miles": "122K mi",
        "dealer": "Pearson Chrysler Jeep Dodge",
        "distance": 245.92,
        "phone": "(804) 215-8904",
        "price": 15585,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782735334"
    },
    {
        "title": "2015 Toyota RAV4",
        "trim": "LE",
        "miles": "65K mi",
        "dealer": "Gale Toyota Scion",
        "distance": 251.4,
        "phone": "(860) 698-3148",
        "price": 18648,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783717504"
    },
    {
        "title": "2015 Toyota RAV4",
        "trim": "LE",
        "miles": "147K mi",
        "dealer": "Rock Hill Ford",
        "distance": 475.22,
        "phone": "(803) 992-8175",
        "price": 12953,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/780078956"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "EX-L",
        "miles": "117K mi",
        "dealer": "SERPENTINI CHRYSLER DODGE JEEP RAM OF NORTH OLMSTED",
        "distance": 239.79,
        "phone": "(440) 580-1204",
        "price": 15243,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782237144"
    },
    {
        "title": "2014 Honda CR-V",
        "trim": "EX",
        "miles": "97K mi",
        "dealer": "McGonigal Buick GMC Cadillac",
        "distance": 461.18,
        "phone": "(765) 450-1283",
        "price": 15245,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/778562599"
    },
    {
        "title": "2014 Toyota RAV4",
        "trim": "XLE",
        "miles": "96K mi",
        "dealer": "Toyota of Batavia",
        "distance": 134.18,
        "phone": "(585) 250-0593",
        "price": 15846,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783142951"
    },
    {
        "title": "2015 Toyota RAV4",
        "trim": "Limited",
        "miles": "102K mi",
        "dealer": "Union County KIA",
        "distance": 460.24,
        "phone": "(980) 699-4886",
        "price": 16518,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783701675"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "LX",
        "miles": "73K mi",
        "dealer": "Lancaster Toyota",
        "distance": 91.18,
        "phone": "(223) 271-3282",
        "price": 16920,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782211607"
    },
    {
        "title": "2014 Honda CR-V",
        "trim": "EX-L",
        "miles": "80K mi",
        "dealer": "Spitzer Honda",
        "distance": 76.06,
        "phone": "(814) 372-9022",
        "price": 17453,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782271223"
    },
    {
        "title": "2015 Toyota RAV4",
        "trim": "XLE",
        "miles": "68K mi",
        "dealer": "Lexus of Freeport",
        "distance": 198.21,
        "phone": "(516) 886-5307",
        "price": 17675,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782494575"
    },
    {
        "title": "2014 Honda CR-V",
        "trim": "LX",
        "miles": "47K mi",
        "dealer": "Serpentini Chevrolet Medina",
        "distance": 236.37,
        "phone": "(330) 662-6024",
        "price": 17947,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783539795"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "Touring",
        "miles": "70K mi",
        "dealer": "SERPENTINI CHRYSLER DODGE JEEP RAM OF NORTH OLMSTED",
        "distance": 239.79,
        "phone": "(440) 580-1204",
        "price": 18243,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/777879403"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "EX-L",
        "miles": "91K mi",
        "dealer": "Bob Ruth Ford",
        "distance": 75.02,
        "phone": "(717) 638-5035",
        "price": 18978,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/780755980"
    },
    {
        "title": "2016 Toyota RAV4",
        "trim": "Limited",
        "miles": "85K mi",
        "dealer": "Nick Mayer Ford Mayfield",
        "distance": 215.87,
        "phone": "(216) 239-3159",
        "price": 19266,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/779950066"
    },
    {
        "title": "2015 Toyota RAV4",
        "trim": "XLE",
        "miles": "197K mi",
        "dealer": "Kernersville Chrysler Dodge Jeep RAM",
        "distance": 380.89,
        "phone": "(336) 310-0883",
        "price": 10884,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783053721"
    },
    {
        "title": "2016 Toyota RAV4",
        "trim": "LE",
        "miles": "52K mi",
        "dealer": "Bob Johnson Lexus",
        "distance": 131.78,
        "phone": "(585) 358-0112",
        "price": 20320,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781502751"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "LX",
        "miles": "97K mi",
        "dealer": "Fairway Ford",
        "distance": 180.18,
        "phone": "(234) 414-1027",
        "price": 15398,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/780210860"
    },
    {
        "title": "2016 Toyota RAV4",
        "trim": "LE",
        "miles": "112K mi",
        "dealer": "Montrose Ford Fairlawn",
        "distance": 225,
        "phone": "(234) 274-6374",
        "price": 16847,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783116333"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "EX",
        "miles": "73K mi",
        "dealer": "Diehl Chrysler Dodge Jeep Ram Toyota VW of Butler",
        "distance": 138.59,
        "phone": "(878) 877-1348",
        "price": 18951,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782622820"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "EX",
        "miles": "89K mi",
        "dealer": "Bill Page Toyota",
        "distance": 160.1,
        "phone": "(703) 584-7953",
        "price": 19310,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782538896"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "LX",
        "miles": "56K mi",
        "dealer": "Fitzgerald Chambersburg Toyota Nissan",
        "distance": 88.53,
        "phone": "(717) 496-0362",
        "price": 20378,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783214672"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "Touring",
        "miles": "98K mi",
        "dealer": "Guess Ford GMC",
        "distance": 200.55,
        "phone": "1 (866) 256-3489",
        "price": 20657,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782815522"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "LE",
        "miles": "63K mi",
        "dealer": "Bill Page Toyota",
        "distance": 160.1,
        "phone": "(703) 584-7953",
        "price": 23311,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/779876172"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "Limited",
        "miles": "151K mi",
        "dealer": "Buchanan Subaru Inc",
        "distance": 235.74,
        "phone": "(443) 437-4346",
        "price": 14798,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781015466"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "EX",
        "miles": "96K mi",
        "dealer": "Towne Hyundai",
        "distance": 133.21,
        "phone": "(716) 261-3713",
        "price": 16920,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/778005830"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "LX",
        "miles": "191K mi",
        "dealer": "Fox Subaru of Macomb",
        "distance": 302.36,
        "phone": "(586) 239-8807",
        "price": 7903,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/778774199"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "EX",
        "miles": "171K mi",
        "dealer": "Faulkner Subaru Easton",
        "distance": 111.15,
        "phone": "(833) 630-7271",
        "price": 11489,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/779158717"
    },
    {
        "title": "2014 Honda CR-V",
        "trim": "LX",
        "miles": "115K mi",
        "dealer": "Don Wood Ford Lincoln Inc.",
        "distance": 279.66,
        "phone": "(740) 249-1806",
        "price": 13159,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782887144"
    },
    {
        "title": "2014 Toyota RAV4",
        "trim": "Limited",
        "miles": "137K mi",
        "dealer": "Serpentini Chevrolet Strongsville",
        "distance": 233.19,
        "phone": "(216) 478-6264",
        "price": 13443,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783352617"
    },
    {
        "title": "2015 Toyota RAV4",
        "trim": "LE",
        "miles": "109K mi",
        "dealer": "Pohanka Honda of Fredericksburg",
        "distance": 196.59,
        "phone": "(540) 654-7018",
        "price": 16314,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781658055"
    },
    {
        "title": "2015 Toyota RAV4",
        "trim": "Limited",
        "miles": "82K mi",
        "dealer": "Ford Lincoln of Morgantown",
        "distance": 176.89,
        "phone": "(833) 952-7199",
        "price": 18288,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/778172914"
    },
    {
        "title": "2016 Toyota RAV4",
        "trim": "Limited",
        "miles": "95K mi",
        "dealer": "BMW of Stratham",
        "distance": 351.29,
        "phone": "(603) 686-8242",
        "price": 20454,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781357579"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "Limited",
        "miles": "39K mi",
        "dealer": "Toyota of Woodbridge",
        "distance": 175.79,
        "phone": "(703) 636-2436",
        "price": 24999,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783670341"
    },
    {
        "title": "2015 Toyota RAV4",
        "trim": "Limited",
        "miles": "65K mi",
        "dealer": "Jordan Lexus",
        "distance": 460.66,
        "phone": "(574) 292-7997",
        "price": 19250,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783853327"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "EX-L",
        "miles": "121K mi",
        "dealer": "Bob Johnson Lexus",
        "distance": 131.78,
        "phone": "(585) 358-0112",
        "price": 19295,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/779919381"
    },
    {
        "title": "2014 Honda CR-V",
        "trim": "LX",
        "miles": "134K mi",
        "dealer": "Diehl Toyota Chevrolet of Hermitage",
        "distance": 163.34,
        "phone": "(724) 308-2037",
        "price": 11968,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782359765"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "XLE",
        "miles": "150K mi",
        "dealer": "MONTROSE NISSAN",
        "distance": 162.98,
        "phone": "1 (800) 701-7042",
        "price": 14489,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781209907"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "SE",
        "miles": "123K mi",
        "dealer": "Impex Auto Sales",
        "distance": 382.31,
        "phone": "(336) 383-1299",
        "price": 15394,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781533359"
    },
    {
        "title": "2014 Toyota RAV4",
        "trim": "XLE",
        "miles": "109K mi",
        "dealer": "Hazleton Honda",
        "distance": 69.46,
        "phone": "(570) 599-2727",
        "price": 15513,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781561775"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "EX-L",
        "miles": "118K mi",
        "dealer": "Impex Auto Sales",
        "distance": 382.31,
        "phone": "(336) 383-1299",
        "price": 15789,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783413952"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "EX",
        "miles": "104K mi",
        "dealer": "Bobby Rahal Honda of State College",
        "distance": 41.52,
        "phone": "(582) 203-1133",
        "price": 17149,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781244013"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "XLE",
        "miles": "123K mi",
        "dealer": "Colonial Motors Inc",
        "distance": 158.71,
        "phone": "(302) 508-0733",
        "price": 18865,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/780897687"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "EX-L",
        "miles": "113K mi",
        "dealer": "Johnson Volvo Cars Charlotte",
        "distance": 455.69,
        "phone": "(980) 467-0286",
        "price": 19685,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781764647"
    },
    {
        "title": "2016 Toyota RAV4",
        "trim": "LE",
        "miles": "79K mi",
        "dealer": "Dean Carter Chevrolet",
        "distance": 101.22,
        "phone": "1 (855) 669-9685",
        "price": 18978,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/778968011"
    },
    {
        "title": "2014 Honda CR-V",
        "trim": "EX",
        "miles": "167K mi",
        "dealer": "Pohanka Honda of Fredericksburg",
        "distance": 196.59,
        "phone": "(540) 654-7018",
        "price": 12966,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781448399"
    },
    {
        "title": "2016 Toyota RAV4",
        "trim": "LE",
        "miles": "127K mi",
        "dealer": "Stone Road Auto",
        "distance": 140.83,
        "phone": "(585) 822-1277",
        "price": 14739,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783333590"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "EX-L",
        "miles": "121K mi",
        "dealer": "IRA Toyota of Manchester",
        "distance": 325.17,
        "phone": "(603) 945-6051",
        "price": 17346,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781007972"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "XLE",
        "miles": "110K mi",
        "dealer": "Pohanka Honda of Fredericksburg",
        "distance": 196.59,
        "phone": "(540) 654-7018",
        "price": 17915,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781909169"
    },
    {
        "title": "2016 Toyota RAV4",
        "trim": "LE",
        "miles": "75K mi",
        "dealer": "Serpentini Chevrolet Willoughby Hills",
        "distance": 217.63,
        "phone": "1 (800) 961-8609",
        "price": 17998,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/776699249"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "EX-L",
        "miles": "96K mi",
        "dealer": "Parkway Honda",
        "distance": 222.79,
        "phone": "(234) 801-1023",
        "price": 18323,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782898349"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "XLE",
        "miles": "104K mi",
        "dealer": "Alexandria Toyota",
        "distance": 162.78,
        "phone": "(703) 822-4604",
        "price": 18970,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782582379"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "Limited",
        "miles": "96K mi",
        "dealer": "Kenny Ross Subaru",
        "distance": 137.62,
        "phone": "(412) 357-2865",
        "price": 19912,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/780950055"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "Limited",
        "miles": "71K mi",
        "dealer": "Fox Toyota Subaru",
        "distance": 127.91,
        "phone": "(315) 961-9174",
        "price": 20745,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/780877790"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "XLE",
        "miles": "77K mi",
        "dealer": "Toyota of Batavia",
        "distance": 134.18,
        "phone": "(585) 250-0593",
        "price": 21225,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781160294"
    },
    {
        "title": "2015 Toyota RAV4",
        "trim": "XLE",
        "miles": "163K mi",
        "dealer": "Marshal Mize Ford",
        "distance": 599.86,
        "phone": "(423) 874-9926",
        "price": 11402,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781402043"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "LX",
        "miles": "108K mi",
        "dealer": "Autos Direct of Fredericksburg",
        "distance": 202.58,
        "phone": "(540) 735-0775",
        "price": 13495,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/777151462"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "SE",
        "miles": "108K mi",
        "dealer": "Adventure Subaru",
        "distance": 208.56,
        "phone": "(440) 709-8718",
        "price": 15605,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782447205"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "EX",
        "miles": "98K mi",
        "dealer": "Michael's Auto Plaza",
        "distance": 209.59,
        "phone": "(518) 730-1798",
        "price": 15997,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/778970741"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "XLE",
        "miles": "116K mi",
        "dealer": "Baglier Mazda",
        "distance": 140.44,
        "phone": "(724) 602-4783",
        "price": 17489,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/779136343"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "EX",
        "miles": "74K mi",
        "dealer": "Cars Well Certified Pre-Owned",
        "distance": 495.26,
        "phone": "(865) 392-8190",
        "price": 17637,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783517018"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "EX-L",
        "miles": "69K mi",
        "dealer": "Onslow County Motor Company",
        "distance": 445.11,
        "phone": "(910) 459-4347",
        "price": 19900,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783359556"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "XLE",
        "miles": "143K mi",
        "dealer": "Leith Toyota",
        "distance": 372.02,
        "phone": "(984) 326-3565",
        "price": 15011,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781440549"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "LX",
        "miles": "101K mi",
        "dealer": "Prestige Auto Mall",
        "distance": 218.06,
        "phone": "(234) 255-4571",
        "price": 15426,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/780470765"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "XLE",
        "miles": "159K mi",
        "dealer": "Dan Cummins Chevrolet Buick of Paris",
        "distance": 423.4,
        "phone": "(859) 340-1315",
        "price": 15686,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783204719"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "EX-L",
        "miles": "144K mi",
        "dealer": "Rohrich Lexus",
        "distance": 162.22,
        "phone": "(412) 219-3410",
        "price": 13477,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783100222"
    },
    {
        "title": "2014 Honda CR-V",
        "trim": "EX-L",
        "miles": "222K mi",
        "dealer": "SARCHIONE FORD ALLIANCE",
        "distance": 200.85,
        "phone": "(234) 225-4770",
        "price": 8448,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/775323142"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "EX-L",
        "miles": "118K mi",
        "dealer": "Gaughan Auto Store",
        "distance": 83.27,
        "phone": "(570) 543-2009",
        "price": 15498,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/775817408"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "Touring",
        "miles": "127K mi",
        "dealer": "Stone Road Auto",
        "distance": 140.83,
        "phone": "(585) 822-1277",
        "price": 16995,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/779424707"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "EX-L",
        "miles": "114K mi",
        "dealer": "Jeff Kies Auto Sales",
        "distance": 86.38,
        "phone": "(607) 258-2528",
        "price": 16995,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782619749"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "Touring",
        "miles": "75K mi",
        "dealer": "Criswell Honda",
        "distance": 138.94,
        "phone": "(240) 454-0983",
        "price": 20689,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/783142805"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "Platinum",
        "miles": "88K mi",
        "dealer": "Transitowne Chrysler Jeep Dodge of West Seneca",
        "distance": 135.25,
        "phone": "1 (855) 658-3141",
        "price": 21912,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/780108519"
    },
    {
        "title": "2014 Toyota RAV4",
        "trim": "XLE",
        "miles": "160K mi",
        "dealer": "Spitzer Chrysler Dodge Jeep RAM St. Marys",
        "distance": 66.49,
        "phone": "(814) 971-1007",
        "price": 11946,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782562917"
    },
    {
        "title": "2016 Honda CR-V",
        "trim": "EX",
        "miles": "128K mi",
        "dealer": "Marshal Mize Ford",
        "distance": 599.86,
        "phone": "(423) 874-9926",
        "price": 13660,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781402045"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "LX",
        "miles": "78K mi",
        "dealer": "Wedekind Motors",
        "distance": 206.92,
        "phone": "(518) 952-2423",
        "price": 16500,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/777392284"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "Touring",
        "miles": "170K mi",
        "dealer": "Leith Acura of Cary",
        "distance": 384.89,
        "phone": "(919) 415-6688",
        "price": 16802,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/780229517"
    },
    {
        "title": "2016 Toyota RAV4",
        "trim": "Limited",
        "miles": "96K mi",
        "dealer": "Lion Country Kia",
        "distance": 35.4,
        "phone": "(814) 409-7495",
        "price": 18486,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/778478101"
    },
    {
        "title": "2015 Honda CR-V",
        "trim": "EX-L",
        "miles": "76K mi",
        "dealer": "Hare Chevrolet",
        "distance": 462.12,
        "phone": "(317) 922-1571",
        "price": 19466,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782814815"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "Limited",
        "miles": "62K mi",
        "dealer": "Autos Direct of Fredericksburg",
        "distance": 202.58,
        "phone": "(540) 735-0775",
        "price": 19495,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/773945278"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "EX-L",
        "miles": "74K mi",
        "dealer": "The Ricart Used Car Factory",
        "distance": 305.8,
        "phone": "(614) 808-6399",
        "price": 19585,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/782385202"
    },
    {
        "title": "2017 Honda CR-V",
        "trim": "EX",
        "miles": "72K mi",
        "dealer": "Autos Direct Manassas",
        "distance": 167.81,
        "phone": "(540) 300-2843",
        "price": 20495,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/780590992"
    },
    {
        "title": "2017 Toyota RAV4",
        "trim": "Limited",
        "miles": "140K mi",
        "dealer": "LEITH GMC",
        "distance": 376.5,
        "phone": "(984) 788-6536",
        "price": 15791,
        "link": "https://www.autotrader.com/cars-for-sale/vehicle/781955280"
    }
];

// Algorithm to score and rank listings
function scoreListings(listings, preferences = {}) {
  // Default weights (adjust these based on what matters to you)
  const weights = {
    trim: preferences.trimWeight || 0.20,    // 20% weight on trim level
    miles: preferences.milesWeight || 0.35,   // 35% weight on miles
    price: preferences.priceWeight || 0.35,   // 35% weight on price
    distance: preferences.distanceWeight || 0.00  // 10% weight on distance
  };

  // Normalize values for fair comparison
  const maxPrice = Math.max(...listings.map(l => l.price));
  const maxMiles = Math.max(...listings.map(l => l.milesNumeric));
  const maxDistance = Math.max(...listings.map(l => l.distance));

  // Trim level scoring (higher score = better trim)
const trimScores = {
  // ──────────────────────────────────────────────
  // TIER 1 — Base (entry-level, price leader)
  //   Honda LX  ≈  Toyota LE
  // ──────────────────────────────────────────────
  'LX':  1,
  'LE':  1,

  // ──────────────────────────────────────────────
  // TIER 2 — Comfort (volume seller / bestseller)
  //   Honda EX  ≈  Toyota XLE
  // ──────────────────────────────────────────────
  'EX':  2,
  'XLE': 2,

  // ──────────────────────────────────────────────
  // TIER 3 — Sport / Feature
  //   Honda Sport  ≈  Toyota SE / TRD
  // ──────────────────────────────────────────────
  'Sport': 3,
  'SE':    3,

  // ──────────────────────────────────────────────
  // TIER 4 — Upper-Mid (leather, premium features)
  //   Honda EX-L  ≈  Toyota XLE Premium / XSE
  // ──────────────────────────────────────────────
  'EX-L':         4,
  'XLE Premium':  4,
  'XSE':          4,

  // ──────────────────────────────────────────────
  // TIER 5 — Premium (near-luxury, most options)
  //   Honda Touring / Sport Touring  ≈  Toyota Limited
  // ──────────────────────────────────────────────
  'Touring':        5,
  'Sport Touring':  5,
  'Limited':        5,

  // ──────────────────────────────────────────────
  // TIER 6 — Ultra-Premium / Flagship
  //   Top of range for most brands
  // ──────────────────────────────────────────────
  'Platinum': 6
};

  // Score each listing
  const scoredListings = listings.map(listing => {
    // Parse miles to numeric
    const milesNum = listing.milesNumeric || parseMiles(listing.miles);
    
    // 1. TRIM SCORE (0-100, higher is better trim)
    const trimScore = (trimScores[listing.trim] || 2) / 7 * 100;
    
    // 2. MILES SCORE (0-100, lower miles = higher score)
    // Using exponential decay - dropping fast after 100k miles
    const milesScore = 100 * Math.exp(-0.000008 * milesNum);
    
    // 3. PRICE SCORE (0-100, lower price = higher score)
    // Comparing to average price for similar vehicles
    const priceScore = 100 * (1 - (listing.price / maxPrice));
    
    // 4. DISTANCE SCORE (0-100, closer = higher score)
    const distanceScore = 100 * (1 - (listing.distance / maxDistance));

    // Calculate weighted total score
    const totalScore = (
      weights.trim * trimScore +
      weights.miles * milesScore +
      weights.price * priceScore +
      weights.distance * distanceScore
    );

    return {
      ...listing,
      milesNumeric: milesNum,
      scores: {
        trim: Math.round(trimScore),
        miles: Math.round(milesScore),
        price: Math.round(priceScore),
        distance: Math.round(distanceScore),
        total: Math.round(totalScore * 100) / 100
      }
    };
  });

  // Sort by total score descending
  return scoredListings.sort((a, b) => b.scores.total - a.scores.total);
}

// Helper to parse miles string (e.g. "29K mi" → 29000, "150,000 mi" → 150000)
function parseMiles(milesStr) {
  if (!milesStr) return 100000; // Default if missing
  
  // Normalize: lowercase, remove "mi" suffix
  let s = milesStr.toLowerCase().replace(/\bmi\b/g, '').trim();
  
  // Check for "k" suffix (thousands)
  const hasK = /k/.test(s);
  const num = s.replace(/[^0-9.]/g, '');
  const parsed = parseFloat(num);
  
  if (!parsed || isNaN(parsed)) return 100000;
  
  return hasK ? Math.round(parsed * 1000) : Math.round(parsed);
}

// ========================
// USAGE EXAMPLES
// ========================

// Option 1: Default weights (moderate miles focus)
const defaultResults = scoreListings(listings);
console.log("Top 10 with default weights:");
defaultResults.slice(0, 10).forEach((listing, i) => {
  console.log(`\n${i + 1}. ${listing.title} (${listing.trim})`);
  console.log(`   Price: $${listing.price} | Miles: ${listing.miles}`);
  console.log(`   Score: ${listing.scores.total}`);
  console.log(`   (Trim:${listing.scores.trim} Miles:${listing.scores.miles} Price:${listing.scores.price} Dist:${listing.scores.distance})`);
  console.log(`   Dealer: ${listing.dealer} | ${listing.distance}mi`);
});

// Option 2: Prefer lower price more heavily
const priceFocused = scoreListings(listings, {
  trimWeight: 0.10,
  milesWeight: 0.25,
  priceWeight: 0.55,
  distanceWeight: 0.10
});
console.log("\n\nTop 10 price-focused:");
priceFocused.slice(0, 10).forEach((listing, i) => {
  console.log(`\n${i + 1}. ${listing.title} - $${listing.price} (Score: ${listing.scores.total})`);
});

// Option 3: Prefer lower miles more heavily
const milesFocused = scoreListings(listings, {
  trimWeight: 0.10,
  milesWeight: 0.50,
  priceWeight: 0.30,
  distanceWeight: 0.10
});
console.log("\n\nTop 10 miles-focused:");
milesFocused.slice(0, 10).forEach((listing, i) => {
  console.log(`\n${i + 1}. ${listing.title} - ${listing.miles} (Score: ${listing.scores.total})`);
});

// Option 4: Custom interactive function you can call
function findBestDeal(listings, options = {}) {
  const recommendations = scoreListings(listings, options);
  
  return {
    bestOverall: recommendations[0],
    bestValue: recommendations.filter(l => l.scores.price > 70)[0],
    bestLowMiles: recommendations.filter(l => l.scores.miles > 70)[0],
    top5: recommendations.slice(0, 5),
    allRanked: recommendations
  };
}

// Example usage:
const dealFinder = findBestDeal(listings, {
  milesWeight: 0.40,
  priceWeight: 0.35,
  trimWeight: 0.15,
  distanceWeight: 0.10
});

console.log("\n\n🏆 Best Overall Deal:");
console.log(`${dealFinder.bestOverall.title} (${dealFinder.bestOverall.trim})`);
console.log(`$${dealFinder.bestOverall.price} | ${dealFinder.bestOverall.miles} | ${dealFinder.bestOverall.distance}mi`);
console.log(`Score: ${dealFinder.bestOverall.scores.total}`);