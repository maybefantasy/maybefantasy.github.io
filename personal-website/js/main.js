// 导航栏滚动效果
class Navigation {
    constructor() {
        this.navbar = document.querySelector('.navbar');
        this.navLinks = document.querySelectorAll('.nav-links a');
        this.init();
    }
    
    init() {
        window.addEventListener('scroll', () => this.handleScroll());
        this.initSmoothScroll();
    }
    
    handleScroll() {
        if (window.scrollY > 100) {
            this.navbar.style.background = 'rgba(255, 255, 255, 0.98)';
            this.navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
        } else {
            this.navbar.style.background = 'rgba(255, 255, 255, 0.95)';
            this.navbar.style.boxShadow = 'none';
        }
    }
    
    initSmoothScroll() {
        this.navLinks.forEach(anchor => {
            anchor.addEventListener('click', (e) => {
                e.preventDefault();
                const target = document.querySelector(anchor.getAttribute('href'));
                if (target) {
                    target.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            });
        });
    }
}

// 响应式设计管理器
class ResponsiveDesign {
    constructor() {
        this.breakpoints = {
            mobile: 768,
            tablet: 1200,
            desktop: 1201
        };
        this.currentView = this.detectViewport();
        this.init();
    }
    
    detectViewport() {
        const width = window.innerWidth;
        if (width < this.breakpoints.mobile) {
            return 'mobile';
        } else if (width < this.breakpoints.tablet) {
            return 'tablet';
        } else {
            return 'desktop';
        }
    }
    
    init() {
        window.addEventListener('resize', () => {
            const newView = this.detectViewport();
            if (newView !== this.currentView) {
                this.currentView = newView;
                this.onViewportChange(newView);
            }
        });
    }
    
    onViewportChange(view) {
        console.log(`Viewport changed to: ${view}`);
        // 可以在这里添加视图变化时的特定逻辑
    }
}

// 图片懒加载
class LazyLoader {
    constructor() {
        this.observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.loadImage(entry.target);
                    this.observer.unobserve(entry.target);
                }
            });
        });
    }
    
    loadImage(img) {
        const src = img.getAttribute('data-src');
        if (src) {
            img.src = src;
            img.classList.add('loaded');
        }
    }
    
    addImage(img) {
        this.observer.observe(img);
    }
}

// 初始化所有功能
document.addEventListener('DOMContentLoaded', function() {
    // 初始化导航
    new Navigation();
    
    // 初始化响应式设计
    new ResponsiveDesign();
    
    // 初始化懒加载
    const lazyLoader = new LazyLoader();
    document.querySelectorAll('img[data-src]').forEach(img => {
        lazyLoader.addImage(img);
    });
    
    console.log('个人网站初始化完成');
});