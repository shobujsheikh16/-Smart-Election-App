// 1. Candidate database (2 people per station)
const geoData = {
    "Dhaka": {
        "Savar": [{n: "Aminul Islam", s: "🚤"}, {n: "Hasan Mahmud", s: "🌾"}],
        "Mirpur": [{n: "Dr. Selim", s: "🚜"}, {n: "Eng. Asad", s: "🍎"}]
    },
    "Bogura": {
        "Sadar": [{n: "Golam Mohammad", s: "🚤"}, {n: "Nurul Islam", s: "🚜"}],
        "Sherpur": [{n: "Abdur Rashid", s: "🌾"}, {n: "M.A. Aziz", s: "🍎"}]
    },
    "Rangpur": {
        "Sadar": [{n: "Nasrin Mohammad", s: "🚤"}, {n: "Nurul Islam", s: "🚜"}],
        "Sherpur": [{n: " Rashid", s: "🌾"}, {n: "M.A. Aziz", s: "🍎"}]
    },
    "Rajshahi": {
        "Sadar": [{n: "Golam Mohammad", s: "🚤"}, {n: "Nurul Islam", s: "🚜"}],
        "Sherpur": [{n: "Abdur Rashid", s: "🌾"}, {n: "M.A. Aziz", s: "🍎"}]
    },
    "Sylhet": {
        "Sadar": [{n: "Anwar Ali", s: "🚤"}, {n: "M. Ahmed", s: "🌾"}],
        "Beanibazar": [{n: "Faruk Khan", s: "🚜"}, {n: "J. Uddin", s: "🍎"}]
    }
};

// 2. Detailed data of 64 districts
const distDetails = {
    "Dhaka": { info: "Capital of Bangladesh. Known for Parliament House, Ahsan Manzil and busy streets.", img: "https://images.unsplash.com/photo-1599074850041-356c9d06873b?w=600" },
    "Bogura": { info: "Historical city known for Mahasthangarh and the famous Bogura Curd (Doi).", img: "https://images.unsplash.com/photo-1623059863435-09f7a731458e?w=600" },
    "Sylhet": { info: "Land of tea gardens and shrines. Famous for Jaflong and Hazrat Shahjalal Mazar.", img: "https://images.unsplash.com/photo-1583253810459-7f55152862d2?w=600" },
    "Cox's Bazar": { info: "World's longest natural sandy sea beach and a top tourist destination.", img: "https://images.unsplash.com/photo-1608958435020-e8369799cdce?w=600" }
};

const allDistricts = ["Dhaka", "Bogura", "Sylhet", "Cox's Bazar", "Rajshahi", "Khulna", "Barishal", "Rangpur", "Cumilla", "Gazipur", "Feni", "Noakhali", "Jessore", "Pabna", "Tangail", "Mymensingh", "Dinajpur", "Kushtia", "Brahmanbaria", "Chandpur", "Laxmipur", "Narayanganj", "Munshiganj", "Manikganj", "Narsingdi", "Faridpur", "Gopalganj", "Madaripur", "Rajbari", "Shariatpur", "Kishoreganj", "Sherpur", "Jamalpur", "Netrokona", "Sirajganj", "Joypurhat", "Naogaon", "Natore", "Chapai Nawabganj", "Kurigram", "Nilphamari", "Gaibandha", "Lalmonirhat", "Thakurgaon", "Panchagarh", "Jhenaidah", "Magura", "Narail", "Satkhira", "Bagerhat", "Chuadanga", "Meherpur", "Bhola", "Patuakhali", "Pirojpur", "Jhalokati", "Barguna", "Sunamganj", "Habiganj", "Moulvibazar", "Rangamati", "Bandarban", "Khagrachari"];

// 3. Voter Data Generator
const firstParts = ["Md.", "Abdur", "Sabbir", "Arif", "Nasrin", "Sultana", "Hasan", "Rakib", "Tania", "Limon", "Sumon", "Rina", "Kamal", "Jamal", "Babul", "Farhana", "Jashim", "Moushumi", "Anwar", "Sajid"];
const lastParts = ["Rahman", "Khan", "Ahmed", "Hossain", "Ali", "Islam", "Akter", "Uddin", "Chowdhury", "Haque", "Sarker", "Patwary", "Miah", "Talukder", "Biswas", "Bhuiyan"];

const voters = [];
const dKeys = Object.keys(geoData);

for(let i = 1; i <= 2000; i++) {
    const dist = dKeys[i % dKeys.length];
    const thanas = Object.keys(geoData[dist]);
    const thana = thanas[i % thanas.length];

    
    const randomFirst = firstParts[Math.floor(Math.random() * firstParts.length)];
    const randomLast = lastParts[Math.floor(Math.random() * lastParts.length)];
    const uniqueName = `${randomFirst} ${randomLast} (${i})`; 

    voters.push({
        nid: (1000 + i).toString(),
        dob: "1990-01-01",
        name: uniqueName, 
        dist: dist,
        thana: thana,
        center: thana + " High School"
    });
}

// Navigation
function showSubSection(id, title) {
    document.querySelectorAll('.content-section').forEach(s => s.classList.remove('active-section'));
    document.getElementById(id).classList.add('active-section');
    document.getElementById('header-title').innerText = title;
    document.getElementById('back-btn').classList.remove('hidden');
}

function goBack() {
    showSubSection('home-menu', 'EC Bangladesh');
    document.getElementById('back-btn').classList.add('hidden');
}

//  Voter (NID + DOB)

function findVoter() {
    const nid = document.getElementById('nidInput').value;
    const dob = document.getElementById('dobInput').value;
    const res = document.getElementById('result-box');
    
    const voter = voters.find(v => v.nid === nid && v.dob === dob);
    
    if(voter) {
        const cands = geoData[voter.dist][voter.thana].map(c => `<div class="mini-cand">${c.s} ${c.n}</div>`).join('');
        res.innerHTML = `
            <div class="res-card">
                <h4 style="color:var(--primary)">Voter Found!</h4>
                <p><b>Name:</b> ${voter.name}</p>
                <p><b>Center:</b> ${voter.center}</p>
                <p><b>Area:</b> ${voter.thana}, ${voter.dist}</p>
                <div style="margin-top:10px;"><b>Local Candidates:</b><br>${cands}</div>
                <iframe class="map-frame" src="https://maps.google.com/maps?q=${voter.center}&output=embed"></iframe>
            </div>`;
    } else {
        alert("Incorrect NID or Date of Birth! (Try NID: 1001, DOB: 01-01-1990)");
    }
}

// Distic data Function

function showDist(name) {
    document.getElementById('district-grid').classList.add('hidden');
    const box = document.getElementById('district-detail');
    box.classList.remove('hidden');
    const data = distDetails[name] || { info: `${name} is a beautiful and important district of Bangladesh.`, img: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=600" };
    document.getElementById('dist-content').innerHTML = `
        <h2 style="margin:10px 0;">${name}</h2>
        <img src="${data.img}" class="dist-img">
        <p style="line-height:1.6; color:#444;">${data.info}</p>
    `;
}

function closeDist() {
    document.getElementById('district-grid').classList.remove('hidden');
    document.getElementById('district-detail').classList.add('hidden');
}

// Candidate browser

function updateThana() {
    const d = document.getElementById('distSelect').value;
    const tS = document.getElementById('thanaSelect');
    tS.innerHTML = '<option value="">Select Thana</option>';
    if(geoData[d]) Object.keys(geoData[d]).forEach(t => tS.innerHTML += `<option value="${t}">${t}</option>`);
}

function updateCandidates() {
    const d = document.getElementById('distSelect').value;
    const t = document.getElementById('thanaSelect').value;
    const list = document.getElementById('cand-list');
    list.innerHTML = "";
    if(geoData[d] && geoData[d][t]) {
        geoData[d][t].forEach(c => list.innerHTML += `<div class="law-card" style="border-left-color:var(--primary)"><b>${c.s} ${c.n}</b><br>Official Candidate 2026</div>`);
    }
}

// Loading (20 Laws and Notices)
window.onload = () => {
    const notices = [
        "Training for election observers starts next week.",
        "Voter registration deadline is approaching fast.",
        "New polling stations added in District 5.",
        "Electronic Voting Machine (EVM) demo scheduled for Monday.",
        "Postal ballot applications are now open.",
        "Updated security protocols for poll workers released.",
        "Volunteers needed for election day coordination.",
        "Public holiday declared on the upcoming Election Day.",
        "Strict measures against misinformation on social media.",
        "Special assistance available for elderly and disabled voters.",
        "Candidate nomination forms must be submitted by Friday.",
        "Verification of voter list is currently in progress.",
        "Emergency helpline for voters is now active 24/7.",
        "Guidelines for media coverage during polling issued.",
        "No campaigning allowed within 100 meters of booths.",
        "Identification documents required: NID or Passport.",
        "First-time voter awareness workshop this Saturday.",
        "Counting center location list has been finalized.",
        "Weather advisory: Check polling times for heatwave areas.",
        "Final results will be announced via the official portal."
    ];

  
    const laws = [
        "15th Amendment: Prohibits race-based voting denial.",
        "17th Amendment: Direct election of Senators.",
        "19th Amendment: Guaranteed women's suffrage.",
        "24th Amendment: Abolition of poll taxes.",
        "26th Amendment: Voting age set to 18.",
        "Voting Rights Act 1965: Banned literacy tests.",
        "NVRA 1993: Voter registration at DMVs.",
        "HAVA 2002: Modernized voting equipment.",
        "FECA 1971: Regulates campaign donations.",
        "BCRA 2002: Banned soft money in ads.",
        "ECRA 2022: Clarified certification process.",
        "UOCAVA 1986: Rights for overseas voters.",
        "MOVE Act 2009: Protected military voting.",
        "Civil Rights Act 1870: Federal voting protection.",
        "Civil Rights Act 1957: Established DOJ Division.",
        "Civil Rights Act 1964: Equality in registration.",
        "Voting Accessibility Act 1984: Polling access.",
        "ADA 1990: Accessibility for disabled voters.",
        "18 U.S. Code § 611: No noncitizen voting.",
        "2 U.S. Code § 7: Fixed Federal Election Day."
    ];

    let lawHTML = "";
    let noticeHTML = "";

// Insert the data by looping
    for(let i = 0; i < 20; i++) {
        lawHTML += `<div class="law-card"><b>Law #${i + 1}:</b> ${laws[i]}</div>`;
        noticeHTML += `<div class="notice-card"><b>Notice #${i + 1}:</b> ${notices[i]}</div>`;
    }

    document.getElementById('lawList').innerHTML = lawHTML;
    document.getElementById('noticeList').innerHTML = noticeHTML;

    const grid = document.getElementById('district-grid');
    allDistricts.forEach(d => grid.innerHTML += `<div class="dist-item" onclick="showDist('${d}')">${d}</div>`);
    const dS = document.getElementById('distSelect');
    Object.keys(geoData).forEach(d => dS.innerHTML += `<option value="${d}">${d}</option>`);
};

function toggleDarkMode() { document.body.classList.toggle('dark-mode'); }