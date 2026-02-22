// 1. Dữ liệu Kỹ năng
const skills = [
    "🔪 Kỹ thuật Dao",
    "🔥 Sauté & Grill",
    "🧼 Food Safety",
    "⏱️ Time Management",
    "🤝 Teamwork",
    "🗣️ English (CLB 7)"
];

// 2. Dữ liệu Hình ảnh
const portfolioItems = [
    {
        img: "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=500",
        desc: "Salad Ức Gà Sous-vide"
    },
    {
        img: "https://images.unsplash.com/photo-1600891964092-43fc78d33753?w=500",
        desc: "Thăn bò áp chảo sốt rượu vang"
    }
];

// 3. Render dữ liệu ra giao diện
document.addEventListener('DOMContentLoaded', () => {
    // Render Skills
    const skillsContainer = document.getElementById('skills-container');
    skills.forEach(skill => {
        const div = document.createElement('div');
        div.className = 'skill-item';
        div.innerText = skill;
        skillsContainer.appendChild(div);
    });

    // Render Portfolio
    const portfolioContainer = document.getElementById('portfolio-container');
    portfolioItems.forEach(item => {
        const html = `
            <div class="portfolio-item">
                <img src="${item.img}" alt="${item.desc}">
                <div style="padding: 10px; text-align: center; font-size: 0.9em;">${item.desc}</div>
            </div>
        `;
        portfolioContainer.insertAdjacentHTML('beforeend', html);
    });

    // Xử lý nút In
    document.getElementById('printBtn').addEventListener('click', () => {
        window.print();
    });
});