// 获取所有DOM元素
const avatarInput = document.getElementById('avatar');
const nameInput = document.getElementById('name');
const titleInput = document.getElementById('title');
const bioInput = document.getElementById('bio');
const emailInput = document.getElementById('email');
const locationInput = document.getElementById('location');
const websiteInput = document.getElementById('website');

const cardAvatar = document.getElementById('cardAvatar');
const cardName = document.getElementById('cardName');
const cardTitle = document.getElementById('cardTitle');
const cardBio = document.getElementById('cardBio');
const cardEmail = document.getElementById('cardEmail');
const cardLocation = document.getElementById('cardLocation');
const cardWebsite = document.getElementById('cardWebsite');

const profileCard = document.getElementById('profileCard');
const themeButtons = document.querySelectorAll('.theme-btn');
const downloadBtn = document.getElementById('downloadBtn');

// 实时更新卡片内容
function updateCard() {
    // 更新头像
    if (avatarInput.value.trim()) {
        cardAvatar.src = avatarInput.value;
    }

    // 更新文本内容
    cardName.textContent = nameInput.value || '姓名';
    cardTitle.textContent = titleInput.value || '职位/标题';
    cardBio.textContent = bioInput.value || '个人简介...';
    cardEmail.textContent = emailInput.value || 'email@example.com';
    cardLocation.textContent = locationInput.value || '地点';

    // 处理网站URL显示
    let websiteDisplay = websiteInput.value || 'yourwebsite.com';
    try {
        const url = new URL(websiteInput.value);
        websiteDisplay = url.hostname;
    } catch (e) {
        // 如果不是有效URL，直接显示原文本
    }
    cardWebsite.textContent = websiteDisplay;
}

// 为所有输入添加事件监听
avatarInput.addEventListener('input', updateCard);
nameInput.addEventListener('input', updateCard);
titleInput.addEventListener('input', updateCard);
bioInput.addEventListener('input', updateCard);
emailInput.addEventListener('input', updateCard);
locationInput.addEventListener('input', updateCard);
websiteInput.addEventListener('input', updateCard);

// 处理头像加载错误
cardAvatar.addEventListener('error', function() {
    this.src = 'https://api.dicebear.com/7.x/avataaars/svg?seed=Default';
});

// 主题切换功能
themeButtons.forEach(button => {
    button.addEventListener('click', function() {
        // 移除其他按钮的active类
        themeButtons.forEach(btn => btn.classList.remove('active'));

        // 添加active类到当前按钮
        this.classList.add('active');

        // 获取主题名称
        const theme = this.getAttribute('data-theme');

        // 移除所有主题类
        profileCard.className = 'profile-card';

        // 添加新主题类
        profileCard.classList.add(theme);
    });
});

// 下载卡片功能
downloadBtn.addEventListener('click', async function() {
    try {
        // 显示加载状态
        downloadBtn.textContent = '生成中...';
        downloadBtn.disabled = true;

        // 使用html2canvas生成图片
        const canvas = await html2canvas(profileCard, {
            scale: 3, // 提高清晰度
            backgroundColor: null,
            logging: false,
            useCORS: true, // 允许跨域图片
            allowTaint: true
        });

        // 转换为blob
        canvas.toBlob(function(blob) {
            // 创建下载链接
            const url = URL.createObjectURL(blob);
            const link = document.createElement('a');
            const fileName = `${nameInput.value || 'profile'}-card.png`;

            link.download = fileName;
            link.href = url;
            link.click();

            // 清理
            URL.revokeObjectURL(url);

            // 恢复按钮状态
            downloadBtn.innerHTML = `
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="7 10 12 15 17 10"></polyline>
                    <line x1="12" y1="15" x2="12" y2="3"></line>
                </svg>
                下载卡片
            `;
            downloadBtn.disabled = false;
        });

    } catch (error) {
        console.error('下载失败:', error);
        alert('下载失败，请重试');

        // 恢复按钮状态
        downloadBtn.innerHTML = `
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                <polyline points="7 10 12 15 17 10"></polyline>
                <line x1="12" y1="15" x2="12" y2="3"></line>
            </svg>
            下载卡片
        `;
        downloadBtn.disabled = false;
    }
});

// 键盘快捷键：Ctrl/Cmd + S 下载
document.addEventListener('keydown', function(e) {
    if ((e.ctrlKey || e.metaKey) && e.key === 's') {
        e.preventDefault();
        downloadBtn.click();
    }
});

// 页面加载时初始化
document.addEventListener('DOMContentLoaded', function() {
    updateCard();
});
