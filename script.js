function handleLogin() {
    const email = document.getElementById('email').value;
    if (email) {
        document.getElementById('login-page').classList.add('hidden');
        document.getElementById('main-app').classList.remove('hidden');
        renderContent();
    } else {
        alert("Enter your email to sign in");
    }
}

const categories = [
    { title: "Trending Now", keyword: "thriller" },
    { title: "Top 10 in India Today", keyword: "bollywood" },
    { title: "Action Thrillers", keyword: "adventure" },
    { title: "Award-Winning TV Shows", keyword: "drama" },
    { title: "Comedies", keyword: "funny" },
    { title: "Documentaries", keyword: "nature" }
];

function renderContent() {
    const container = document.getElementById('movie-rows-container');
    
    window.addEventListener('scroll', () => {
        const nav = document.getElementById('navbar');
        if (window.scrollY > 50) nav.classList.add('scrolled');
        else nav.classList.remove('scrolled');
    });

    categories.forEach((cat, rowIndex) => {
        const rowDiv = document.createElement('div');
        rowDiv.className = 'row';
        
        let imagesHTML = '';
        for (let i = 1; i <= 12; i++) {
            const imgUrl = `https://picsum.photos/seed/${cat.keyword}${i}/400/225`;
            imagesHTML += `<img src="${imgUrl}" class="movie-img" alt="movie">`;
        }

        rowDiv.innerHTML = `
            <h2>${cat.title}</h2>
            <div class="posters">${imagesHTML}</div>
        `;
        container.appendChild(rowDiv);
    });
}