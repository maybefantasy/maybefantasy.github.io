class ContactFormValidator {
    constructor(formId) {
        this.form = document.getElementById(formId);
        this.fields = {
            name: { required: true, minLength: 2 },
            email: { required: true, pattern: /^\S+@\S+\.\S+$/ },
            subject: { required: true, minLength: 3 },
            message: { required: true, minLength: 10 }
        };
        this.init();
    }
    
    init() {
        this.form.addEventListener('submit', (e) => {
            if (!this.validateForm()) {
                e.preventDefault();
                this.showErrors();
            } else {
                this.handleSuccess();
            }
        });
        
        // 实时验证
        Object.keys(this.fields).forEach(fieldName => {
            const field = this.form.querySelector(`[name="${fieldName}"]`);
            field.addEventListener('blur', () => this.validateField(field, this.fields[fieldName]));
            field.addEventListener('input', () => this.clearError(field));
        });
    }
    
    validateForm() {
        let isValid = true;
        Object.keys(this.fields).forEach(fieldName => {
            const field = this.form.querySelector(`[name="${fieldName}"]`);
            if (!this.validateField(field, this.fields[fieldName])) {
                isValid = false;
            }
        });
        return isValid;
    }
    
    validateField(field, rules) {
        const value = field.value.trim();
        let isValid = true;
        
        // 清除之前的错误
        this.clearError(field);
        
        if (rules.required && !value) {
            this.showError(field, '此字段为必填项');
            isValid = false;
        } else if (rules.minLength && value.length < rules.minLength) {
            this.showError(field, `至少需要${rules.minLength}个字符`);
            isValid = false;
        } else if (rules.pattern && !rules.pattern.test(value)) {
            this.showError(field, '格式不正确');
            isValid = false;
        }
        
        return isValid;
    }
    
    showError(field, message) {
        field.classList.add('error');
        
        let errorElement = field.parentNode.querySelector('.error-message');
        if (!errorElement) {
            errorElement = document.createElement('div');
            errorElement.className = 'error-message';
            field.parentNode.appendChild(errorElement);
        }
        errorElement.textContent = message;
    }
    
    clearError(field) {
        field.classList.remove('error');
        const errorElement = field.parentNode.querySelector('.error-message');
        if (errorElement) {
            errorElement.remove();
        }
    }
    
    showErrors() {
        // 可以添加全局错误提示
        console.log('表单验证失败，请检查输入');
    }
    
    handleSuccess() {
        // 表单提交成功处理
        alert('感谢您的留言！我会尽快回复您。');
        this.form.reset();
    }
}

// 初始化表单验证
document.addEventListener('DOMContentLoaded', function() {
    new ContactFormValidator('contactForm');
});