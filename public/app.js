// 网站数据 - 可以在这里添加或修改网站信息
const sitesData = [
    {
        name: '看看视频',
        url: 'https://video.20000507.xyz/',
        icon: 'https://video.20000507.xyz/image/logo.png'
    }
];

// 渲染网站卡片
function renderSites() {
    const sitesGrid = document.getElementById('sitesGrid');
    
    if (!sitesGrid) {
        console.error('找不到 sitesGrid 元素');
        return;
    }

    sitesGrid.innerHTML = '';

    sitesData.forEach((site, index) => {
        const card = document.createElement('a');
        card.className = 'site-card';
        card.href = site.url;
        card.target = '_blank';
        card.rel = 'noopener noreferrer';
        card.style.opacity = '0';

        // 创建图标
        const iconContainer = document.createElement('div');
        if (site.icon) {
            const iconImg = document.createElement('img');
            iconImg.src = site.icon;
            iconImg.alt = `${site.name} 图标`;
            iconImg.className = 'site-icon';
            iconImg.onerror = function() {
                // 如果图标加载失败，显示占位符
                this.style.display = 'none';
                const placeholder = document.createElement('div');
                placeholder.className = 'site-icon-placeholder';
                placeholder.textContent = site.name.charAt(0).toUpperCase();
                iconContainer.appendChild(placeholder);
            };
            iconContainer.appendChild(iconImg);
        } else {
            // 没有图标时显示占位符
            const placeholder = document.createElement('div');
            placeholder.className = 'site-icon-placeholder';
            placeholder.textContent = site.name.charAt(0).toUpperCase();
            iconContainer.appendChild(placeholder);
        }

        // 创建网站名称
        const nameElement = document.createElement('div');
        nameElement.className = 'site-name';
        nameElement.textContent = site.name;

        card.appendChild(iconContainer);
        card.appendChild(nameElement);

        sitesGrid.appendChild(card);
    });
}

// 页面加载完成后渲染
document.addEventListener('DOMContentLoaded', () => {
    renderSites();
});

