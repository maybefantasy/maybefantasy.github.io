// 技能条动画
class SkillAnimations {
    constructor() {
        this.skillBars = document.querySelectorAll('.skill-level');
        this.observerOptions = {
            threshold: 0.5
        };
        this.init();
    }
    
    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    this.animateSkillBars(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, this.observerOptions);

        document.querySelectorAll('.skill-category').forEach(card => {
            observer.observe(card);
        });
    }
    
    animateSkillBars(container) {
        const skillBars = container.querySelectorAll('.skill-level');
        skillBars.forEach(bar => {
            const level = bar.getAttribute('data-level');
            setTimeout(() => {
                bar.style.width = level + '%';
            }, 100);
        });
    }
}

// 滚动动画
class ScrollAnimations {
    constructor() {
        this.animatedElements = document.querySelectorAll('.fade-in-up');
        this.init();
    }
    
    init() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate');
                }
            });
        }, {
            threshold: 0.1
        });
        
        this.animatedElements.forEach(el => {
            observer.observe(el);
        });
    }
}

// 页面加载动画
class PageAnimations {
    constructor() {
        this.init();
    }
    
    init() {
        // 页面加载完成后添加动画类
        window.addEventListener('load', () => {
            document.body.classList.add('page-loaded');
        });
    }
}

// 初始化动画
document.addEventListener('DOMContentLoaded', function() {
    new SkillAnimations();
    new ScrollAnimations();
    new PageAnimations();
});