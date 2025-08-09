// 墨韵 - 中国书法文化展示平台轮播图脚本

class Slider {
    constructor(containerId, options = {}) {
        // 获取轮播容器
        this.container = document.getElementById(containerId);
        if (!this.container) {
            throw new Error('Slider container not found');
        }

        // 默认配置
        this.options = {
            autoplay: true,
            interval: 5000,
            duration: 500,
            ...options
        };

        // 初始化状态
        this.currentIndex = 0;
        this.items = Array.from(this.container.getElementsByClassName('slider-item'));
        this.isAnimating = false;
        this.isPaused = false;

        // 创建控制按钮
        this.createControls();
        
        // 创建指示器
        this.createIndicators();

        // 初始化显示
        this.showSlide(0);

        // 自动播放
        if (this.options.autoplay) {
            this.startAutoplay();
        }

        // 绑定事件
        this.bindEvents();
    }

    // 创建控制按钮
    createControls() {
        // 上一张按钮
        this.prevBtn = document.createElement('button');
        this.prevBtn.className = 'slider-control prev';
        this.prevBtn.innerHTML = '❮';
        
        // 下一张按钮
        this.nextBtn = document.createElement('button');
        this.nextBtn.className = 'slider-control next';
        this.nextBtn.innerHTML = '❯';

        // 添加到容器
        this.container.appendChild(this.prevBtn);
        this.container.appendChild(this.nextBtn);

        // 添加样式
        const controlStyle = `
            position: absolute;
            top: 50%;
            transform: translateY(-50%);
            background: rgba(0, 0, 0, 0.5);
            color: white;
            border: none;
            padding: 15px;
            cursor: pointer;
            font-size: 20px;
            z-index: 2;
            transition: background 0.3s;
        `;
        
        this.prevBtn.style.cssText = controlStyle + 'left: 10px;';
        this.nextBtn.style.cssText = controlStyle + 'right: 10px;';
    }

    // 创建指示器
    createIndicators() {
        this.indicators = document.createElement('div');
        this.indicators.className = 'slider-indicators';
        this.indicators.style.cssText = `
            position: absolute;
            bottom: 20px;
            left: 50%;
            transform: translateX(-50%);
            display: flex;
            gap: 10px;
            z-index: 2;
        `;

        this.items.forEach((_, index) => {
            const dot = document.createElement('button');
            dot.className = 'slider-indicator';
            dot.style.cssText = `
                width: 12px;
                height: 12px;
                border-radius: 50%;
                border: 2px solid white;
                background: transparent;
                cursor: pointer;
                padding: 0;
                transition: background 0.3s;
            `;
            
            dot.addEventListener('click', () => this.goToSlide(index));
            this.indicators.appendChild(dot);
        });

        this.container.appendChild(this.indicators);
    }

    // 绑定事件
    bindEvents() {
        // 控制按钮点击事件
        this.prevBtn.addEventListener('click', () => this.prevSlide());
        this.nextBtn.addEventListener('click', () => this.nextSlide());

        // 鼠标悬停暂停自动播放
        this.container.addEventListener('mouseenter', () => this.pause());
        this.container.addEventListener('mouseleave', () => this.resume());

        // 触摸事件支持
        let touchStartX = 0;
        let touchEndX = 0;

        this.container.addEventListener('touchstart', (e) => {
            touchStartX = e.touches[0].clientX;
        });

        this.container.addEventListener('touchend', (e) => {
            touchEndX = e.changedTouches[0].clientX;
            if (touchEndX - touchStartX > 50) {
                this.prevSlide();
            } else if (touchStartX - touchEndX > 50) {
                this.nextSlide();
            }
        });
    }

    // 显示指定幻灯片
    showSlide(index) {
        if (this.isAnimating) return;
        this.isAnimating = true;

        // 更新指示器
        const dots = this.indicators.getElementsByClassName('slider-indicator');
        Array.from(dots).forEach((dot, i) => {
            dot.style.background = i === index ? 'white' : 'transparent';
        });

        // 更新幻灯片
        this.items.forEach((item, i) => {
            item.style.opacity = i === index ? '1' : '0';
        });

        this.currentIndex = index;
        setTimeout(() => {
            this.isAnimating = false;
        }, this.options.duration);
    }

    // 下一张幻灯片
    nextSlide() {
        const nextIndex = (this.currentIndex + 1) % this.items.length;
        this.goToSlide(nextIndex);
    }

    // 上一张幻灯片
    prevSlide() {
        const prevIndex = (this.currentIndex - 1 + this.items.length) % this.items.length;
        this.goToSlide(prevIndex);
    }

    // 跳转到指定幻灯片
    goToSlide(index) {
        if (index === this.currentIndex || this.isAnimating) return;
        this.showSlide(index);
    }

    // 开始自动播放
    startAutoplay() {
        this.autoplayInterval = setInterval(() => {
            if (!this.isPaused) {
                this.nextSlide();
            }
        }, this.options.interval);
    }

    // 暂停自动播放
    pause() {
        this.isPaused = true;
    }

    // 恢复自动播放
    resume() {
        this.isPaused = false;
    }

    // 销毁实例
    destroy() {
        clearInterval(this.autoplayInterval);
        this.container.innerHTML = '';
    }
}