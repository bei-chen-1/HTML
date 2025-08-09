// 墨韵 - 中国书法文化展示平台表单验证脚本

class FormValidator {
    constructor(formId, options = {}) {
        this.form = document.getElementById(formId);
        if (!this.form) {
            throw new Error('Form not found');
        }

        // 默认配置
        this.options = {
            liveValidation: true, // 实时验证
            showSuccess: true,    // 显示成功提示
            ...options
        };

        // 验证规则
        this.rules = {
            username: {
                required: true,
                minLength: 3,
                maxLength: 20,
                pattern: /^[a-zA-Z0-9_\u4e00-\u9fa5]+$/,
                messages: {
                    required: '请输入用户名',
                    minLength: '用户名至少3个字符',
                    maxLength: '用户名不能超过20个字符',
                    pattern: '用户名只能包含字母、数字、下划线和汉字'
                }
            },
            email: {
                required: true,
                pattern: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                messages: {
                    required: '请输入邮箱地址',
                    pattern: '请输入有效的邮箱地址'
                }
            },
            password: {
                required: true,
                minLength: 6,
                pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[a-zA-Z\d]{6,}$/,
                messages: {
                    required: '请输入密码',
                    minLength: '密码至少6个字符',
                    pattern: '密码必须包含大小写字母和数字'
                }
            },
            confirmPassword: {
                required: true,
                match: 'password',
                messages: {
                    required: '请确认密码',
                    match: '两次输入的密码不一致'
                }
            }
        };

        this.init();
    }

    // 初始化表单验证
    init() {
        // 添加表单提交事件监听
        this.form.addEventListener('submit', (e) => this.handleSubmit(e));

        // 如果启用实时验证，添加输入事件监听
        if (this.options.liveValidation) {
            this.form.querySelectorAll('input, select, textarea').forEach(input => {
                input.addEventListener('input', () => this.validateField(input));
                input.addEventListener('blur', () => this.validateField(input));
            });
        }

        // 为每个输入字段添加验证提示容器
        this.form.querySelectorAll('input, select, textarea').forEach(input => {
            const feedbackDiv = document.createElement('div');
            feedbackDiv.className = 'form-feedback';
            feedbackDiv.style.cssText = `
                font-size: 12px;
                margin-top: 5px;
                display: none;
            `;
            input.parentNode.appendChild(feedbackDiv);
        });
    }

    // 验证单个字段
    validateField(input) {
        const fieldName = input.name;
        const rules = this.rules[fieldName];
        
        if (!rules) return true;

        const value = input.value.trim();
        const feedbackDiv = input.parentNode.querySelector('.form-feedback');

        // 重置验证状态
        input.classList.remove('is-valid', 'is-invalid');
        feedbackDiv.style.display = 'none';
        feedbackDiv.style.color = '';

        // 验证规则
        if (rules.required && !value) {
            this.showError(input, feedbackDiv, rules.messages.required);
            return false;
        }

        if (rules.minLength && value.length < rules.minLength) {
            this.showError(input, feedbackDiv, rules.messages.minLength);
            return false;
        }

        if (rules.maxLength && value.length > rules.maxLength) {
            this.showError(input, feedbackDiv, rules.messages.maxLength);
            return false;
        }

        if (rules.pattern && !rules.pattern.test(value)) {
            this.showError(input, feedbackDiv, rules.messages.pattern);
            return false;
        }

        if (rules.match) {
            const matchInput = this.form.querySelector(`[name="${rules.match}"]`);
            if (matchInput && value !== matchInput.value) {
                this.showError(input, feedbackDiv, rules.messages.match);
                return false;
            }
        }

        // 验证通过
        if (this.options.showSuccess) {
            this.showSuccess(input, feedbackDiv);
        }
        return true;
    }

    // 显示错误信息
    showError(input, feedbackDiv, message) {
        input.classList.add('is-invalid');
        feedbackDiv.textContent = message;
        feedbackDiv.style.display = 'block';
        feedbackDiv.style.color = '#dc3545';
    }

    // 显示成功提示
    showSuccess(input, feedbackDiv) {
        input.classList.add('is-valid');
        feedbackDiv.textContent = '验证通过';
        feedbackDiv.style.display = 'block';
        feedbackDiv.style.color = '#28a745';
    }

    // 处理表单提交
    handleSubmit(e) {
        e.preventDefault();
        
        let isValid = true;
        
        // 验证所有字段
        this.form.querySelectorAll('input, select, textarea').forEach(input => {
            if (!this.validateField(input)) {
                isValid = false;
            }
        });

        // 如果验证通过，可以提交表单
        if (isValid) {
            // 这里可以添加表单提交逻辑
            console.log('表单验证通过，准备提交');
            // this.form.submit(); // 实际提交表单
            
            // 显示成功提示
            const successMessage = document.createElement('div');
            successMessage.className = 'alert alert-success';
            successMessage.textContent = '注册成功！';
            successMessage.style.cssText = `
                background-color: #d4edda;
                color: #155724;
                padding: 15px;
                margin-bottom: 20px;
                border: 1px solid #c3e6cb;
                border-radius: 4px;
            `;
            this.form.insertBefore(successMessage, this.form.firstChild);

            // 3秒后移除成功提示
            setTimeout(() => {
                successMessage.remove();
            }, 3000);
        }
    }
}

// 添加自定义验证规则
FormValidator.prototype.addRule = function(fieldName, rule) {
    this.rules[fieldName] = { ...this.rules[fieldName], ...rule };
};