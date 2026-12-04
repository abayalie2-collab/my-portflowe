// የቋንቋ ትርጉሞች (Amharic & English)
const translations = {
    en: {
        toggleBtn: "🇪🇹 አማርኛ",
        heroTitle: "Welcome to My Personal Portfolio - Abay Alie",
        heroSubtitle: "4th-Year Computer Science Student & Software Developer",
        navAbout: "About Me",
        navSkills: "My Skill",
        navHistory: "My History",
        navDatabase: "Information Database",
        navCv: "CV",
        navContact: "Contact Us",
        aboutHeading: "About Me",
        aboutText: "Hello! I am <strong>Abay Alie</strong>, a 4th-year Computer Science student at Debark University. I enjoy building practical software and web applications that solve real community challenges.",
        skillsHeading: "My Skill",
        skillBegena: "Traditional Begena",
        historyHeading: "My History",
        historyList: `
            <li><strong>Education:</strong> BSc in Computer Science student (4th Year) at Debark University.</li>
            <li><strong>Internship:</strong> Completed practical training in networking, server administration, and computer maintenance at Debark University.</li>
            <li><strong>Projects:</strong> Built a School Management System and a Campus Security & Theft Prevention System.</li>
        `,
        dbHeading: "My Information & Project Database",
        dbDesc: "Add or manage projects and records in the table below:",
        titlePlaceholder: "Title (e.g., Project Name)",
        categoryPlaceholder: "Category (e.g., Web / Network)",
        detailPlaceholder: "Description",
        dbAddBtn: "Add to Table",
        thId: "ID",
        thTitle: "Title",
        thCategory: "Category",
        thDetail: "Description",
        thAction: "Action",
        deleteBtn: "Delete",
        confirmDelete: "Are you sure you want to delete this record?",
        contactHeading: "Contact Us",
        contactDesc: "Fill out the form below to send a direct message:",
        namePlaceholder: "Your Full Name",
        emailPlaceholder: "Your Email",
        messagePlaceholder: "Write your message here...",
        contactSubmitBtn: "Send Message",
        sendingMsg: "Sending your message...",
        successMsg: (name) => `Thank you, ${name}! Your message has been sent successfully.`,
        failMsg: "Failed to send message. Please try again.",
        networkErrorMsg: "Network or connection error occurred.",
        footerText: "&copy; 2026 Abay Alie. All Rights Reserved. | Hosted on GitHub Pages"
    },
    am: {
        toggleBtn: "🇬🇧 English",
        heroTitle: "Welcome to my first website for us - Abay Alie Website",
        heroSubtitle: "Computer Science Student & Software Developer",
        navAbout: "About Me",
        navSkills: "My Skill",
        navHistory: "My History",
        navDatabase: "Information Database",
        navCv: "CV",
        navContact: "Contact Us",
        aboutHeading: "About Me",
        aboutText: "ሰላም! እኔ <strong>አባይ አሌ (Abay Alie)</strong> እባላለሁ። በደባርቅ ዩኒቨርሲቲ የ4ኛ ዓመት የኮምፒውተር ሳይንስ (Computer Science) ተማሪ ነኝ። ቴክኖሎጂን በመጠቀም የማህበረሰቡን ችግሮች የሚፈቱ ሶፍትዌሮችን እና ድረ-ገጾችን መስራት ያስደስተኛል።",
        skillsHeading: "My Skill",
        skillBegena: "Traditional Begena (በገና)",
        historyHeading: "My History",
        historyList: `
            <li><strong>ትምህርት:</strong> በደባርቅ ዩኒቨርሲቲ የኮምፒውተር ሳይንስ የመጀመሪያ ዲግሪ ተማሪ (4ኛ ዓመት)።</li>
            <li><strong>የስራ ልምምድ (Internship):</strong> በደባርቅ ዩኒቨርሲቲ በኔትወርኪንግ፣ በሰርቨር አስተዳደር እና በኮምፒውተር ጥገና ላይ የተሳካ ልምምድ አድርጌያለሁ።</li>
            <li><strong>ፕሮጀክቶች:</strong> የትምህርት ቤት ማስተዳደሪያ ሲስተም እና የግቢ ውስጥ ደህንነት መቆጣጠሪያ ፕሮጀክቶችን ሰርቻለሁ።</li>
        `,
        dbHeading: "My Information & Project Database",
        dbDesc: "እዚህ ጋር አዲስ መረጃ ወይም ፕሮጀክት በመጨመር በሰንጠረዥ (Table) ውስጥ ማስቀመጥ ይችላሉ፦",
        titlePlaceholder: "ርዕስ (ለምሳሌ: Project Name)",
        categoryPlaceholder: "ምድብ (ለምሳሌ: Web / Network)",
        detailPlaceholder: "ዝርዝር መግለጫ",
        dbAddBtn: "Add to Table",
        thId: "ተ.ቁ (ID)",
        thTitle: "ርዕስ (Title)",
        thCategory: "ምድብ (Category)",
        thDetail: "ዝርዝር መግለጫ (Description)",
        thAction: "ድርጊት (Action)",
        deleteBtn: "Delete",
        confirmDelete: "ይህንን መረጃ ከሰንጠረዡ ማጥፋት ይፈልጋሉ?",
        contactHeading: "Contact Us",
        contactDesc: "በቀጥታ መልዕክት ለመላክ ከታች ያለውን ቅጽ ይሙሉ፦",
        namePlaceholder: "ሙሉ ስምዎ",
        emailPlaceholder: "ኢሜይልዎ",
        messagePlaceholder: "መልዕክትዎን እዚህ ይጻፉ...",
        contactSubmitBtn: "መልዕክት ላክ (Send Message)",
        sendingMsg: "መልዕክትዎ እየተላከ ነው...",
        successMsg: (name) => `አመሰግናለሁ ${name}! መልዕክትዎ በተሳካ ሁኔታ ተልኳል።`,
        failMsg: "መላክ አልተቻለም፤ እባክዎ እንደገና ይሞክሩ።",
        networkErrorMsg: "የኔትወርክ ወይም የግንኙነት ችግር አጋጥሟል።",
        footerText: "&copy; 2026 Abay Alie. All Rights Reserved. | Hosted on GitHub Pages"
    }
};

// የተቀመጠ ቋንቋ ካለ ማምጣት (ነባሩ Amharic 'am' ነው)
let currentLang = localStorage.getItem('abayLang') || 'am';

function applyLanguage(lang) {
    currentLang = lang;
    localStorage.setItem('abayLang', lang);
    const t = translations[lang];

    document.getElementById('langToggle').textContent = t.toggleBtn;
    document.getElementById('heroTitle').textContent = t.heroTitle;
    document.getElementById('heroSubtitle').textContent = t.heroSubtitle;
    document.getElementById('navAbout').textContent = t.navAbout;
    document.getElementById('navSkills').textContent = t.navSkills;
    document.getElementById('navHistory').textContent = t.navHistory;
    document.getElementById('navDatabase').textContent = t.navDatabase;
    document.getElementById('navCv').textContent = t.navCv;
    document.getElementById('navContact').textContent = t.navContact;

    document.getElementById('aboutHeading').textContent = t.aboutHeading;
    document.getElementById('aboutText').innerHTML = t.aboutText;
    document.getElementById('skillsHeading').textContent = t.skillsHeading;
    document.getElementById('skillBegena').textContent = t.skillBegena;
    document.getElementById('historyHeading').textContent = t.historyHeading;
    document.getElementById('historyList').innerHTML = t.historyList;

    document.getElementById('dbHeading').textContent = t.dbHeading;
    document.getElementById('dbDesc').textContent = t.dbDesc;
    document.getElementById('infoTitle').placeholder = t.titlePlaceholder;
    document.getElementById('infoCategory').placeholder = t.categoryPlaceholder;
    document.getElementById('infoDetail').placeholder = t.detailPlaceholder;
    document.getElementById('dbAddBtn').textContent = t.dbAddBtn;

    document.getElementById('thId').textContent = t.thId;
    document.getElementById('thTitle').textContent = t.thTitle;
    document.getElementById('thCategory').textContent = t.thCategory;
    document.getElementById('thDetail').textContent = t.thDetail;
    document.getElementById('thAction').textContent = t.thAction;

    document.getElementById('contactHeading').textContent = t.contactHeading;
    document.getElementById('contactDesc').textContent = t.contactDesc;
    document.getElementById('senderName').placeholder = t.namePlaceholder;
    document.getElementById('senderEmail').placeholder = t.emailPlaceholder;
    document.getElementById('senderMessage').placeholder = t.messagePlaceholder;
    document.getElementById('contactSubmitBtn').textContent = t.contactSubmitBtn;
    document.getElementById('footerText').innerHTML = t.footerText;

    renderTable();
}

document.getElementById('langToggle').addEventListener('click', function () {
    const nextLang = currentLang === 'am' ? 'en' : 'am';
    applyLanguage(nextLang);
});

// መጀመሪያ ገጹ ሲከፈት የሚታዩ ነባር መረጃዎች (Default Database Records)
const defaultData = [
    { id: 1, title: "Campus Security System", category: "Final Year Project", detail: "የተማሪዎችን ንብረት ስርቆት የሚከላከል ሲስተም" },
    { id: 2, title: "School Management System", category: "Web & Database", detail: "ለደባርቅ ዩኒቨርሲቲ ማህበረሰብ ት/ቤት የተሰራ" },
    { id: 3, title: "Personal Portfolio", category: "HTML/CSS/JS", detail: "በ GitHub Pages ላይ የተለቀቀ የግል ድረ-ገጽ" }
];

let database = JSON.parse(localStorage.getItem('abayDatabase')) || defaultData;

const tableBody = document.getElementById('tableBody');
const dbForm = document.getElementById('dbForm');

function renderTable() {
    const deleteLabel = translations[currentLang].deleteBtn;
    tableBody.innerHTML = '';
    database.forEach((item, index) => {
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${index + 1}</td>
            <td><strong>${item.title}</strong></td>
            <td>${item.category}</td>
            <td>${item.detail}</td>
            <td><button class="delete-btn" onclick="deleteRecord(${index})">${deleteLabel}</button></td>
        `;
        tableBody.appendChild(row);
    });
    localStorage.setItem('abayDatabase', JSON.stringify(database));
}

dbForm.addEventListener('submit', function(e) {
    e.preventDefault();
    const title = document.getElementById('infoTitle').value;
    const category = document.getElementById('infoCategory').value;
    const detail = document.getElementById('infoDetail').value;

    database.push({
        id: database.length + 1,
        title: title,
        category: category,
        detail: detail
    });

    renderTable();
    dbForm.reset();
});

function deleteRecord(index) {
    if (confirm(translations[currentLang].confirmDelete)) {
        database.splice(index, 1);
        renderTable();
    }
}

// Contact Form መልዕክት መላኪያ (Web3Forms)
document.getElementById('contactForm').addEventListener('submit', async function(e) {
    e.preventDefault();
    const name = document.getElementById('senderName').value;
    const statusMsg = document.getElementById('contactStatus');
    const formData = new FormData(this);
    const t = translations[currentLang];

    statusMsg.textContent = t.sendingMsg;

    try {
        const response = await fetch('https://api.web3forms.com/submit', {
            method: 'POST',
            body: formData
        });
        const result = await response.json();

        if (result.success) {
            statusMsg.textContent = t.successMsg(name);
            this.reset();
        } else {
            statusMsg.textContent = t.failMsg;
        }
    } catch (error) {
        statusMsg.textContent = t.networkErrorMsg;
    }
});

// ገጹ ሲከፈት የተቀመጠውን ቋንቋ እና ሰንጠረዡን አሳይ
applyLanguage(currentLang);