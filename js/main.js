// 墨韵 - 中国书法文化展示平台主脚本

// 等待DOM完全加载
document.addEventListener('DOMContentLoaded', function() {
    // 初始化返回顶部按钮
    initBackToTop();
    
    // 初始化导航栏高亮
    highlightCurrentPage();
});

// 返回顶部功能
function initBackToTop() {
    // 创建返回顶部按钮
    const backToTopBtn = document.createElement('button');
    backToTopBtn.id = 'back-to-top';
    backToTopBtn.innerHTML = '↑';
    backToTopBtn.title = '返回顶部';
    backToTopBtn.style.display = 'none';
    document.body.appendChild(backToTopBtn);
    
    // 添加样式
    backToTopBtn.style.position = 'fixed';
    backToTopBtn.style.bottom = '20px';
    backToTopBtn.style.right = '20px';
    backToTopBtn.style.width = '50px';
    backToTopBtn.style.height = '50px';
    backToTopBtn.style.borderRadius = '50%';
    backToTopBtn.style.backgroundColor = '#c41230';
    backToTopBtn.style.color = '#fff';
    backToTopBtn.style.border = 'none';
    backToTopBtn.style.fontSize = '20px';
    backToTopBtn.style.cursor = 'pointer';
    backToTopBtn.style.zIndex = '999';
    
    // 监听滚动事件
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            backToTopBtn.style.display = 'block';
        } else {
            backToTopBtn.style.display = 'none';
        }
    });
    
    // 点击事件
    backToTopBtn.addEventListener('click', function() {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// 导航栏当前页面高亮
function highlightCurrentPage() {
    const currentPage = window.location.pathname.split('/').pop();
    const navLinks = document.querySelectorAll('.nav-links a');
    
    navLinks.forEach(link => {
        const linkHref = link.getAttribute('href');
        if (linkHref === currentPage || 
            (currentPage === '' && linkHref === 'index.html')) {
            link.style.color = '#c41230';
            link.style.fontWeight = 'bold';
        }
    });
}

// 图片放大预览功能
function initImageZoom() {
    const images = document.querySelectorAll('.zoomable');
    
    images.forEach(img => {
        img.addEventListener('click', function() {
            // 创建遮罩层
            const overlay = document.createElement('div');
            overlay.className = 'image-overlay';
            overlay.style.position = 'fixed';
            overlay.style.top = '0';
            overlay.style.left = '0';
            overlay.style.width = '100%';
            overlay.style.height = '100%';
            overlay.style.backgroundColor = 'rgba(0,0,0,0.9)';
            overlay.style.display = 'flex';
            overlay.style.justifyContent = 'center';
            overlay.style.alignItems = 'center';
            overlay.style.zIndex = '1001';
            
            // 创建大图
            const largeImg = document.createElement('img');
            largeImg.src = this.src;
            largeImg.style.maxWidth = '90%';
            largeImg.style.maxHeight = '90%';
            largeImg.style.objectFit = 'contain';
            
            // 添加关闭功能
            overlay.addEventListener('click', function() {
                document.body.removeChild(overlay);
            });
            
            // 添加到页面
            overlay.appendChild(largeImg);
            document.body.appendChild(overlay);
        });
        
        // 添加鼠标悬停效果
        img.style.cursor = 'pointer';
        img.title = '点击放大';
    });
}