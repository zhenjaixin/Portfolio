// 主题切换功能
// 检查用户偏好或默认使用深色模式
function checkThemePreference() {
    const savedTheme = localStorage.getItem('theme');
    const themeToggle = document.getElementById('theme-toggle');
    
    if (themeToggle) {
        if (savedTheme === 'light' || (!savedTheme && window.matchMedia('(prefers-color-scheme: light)').matches)) {
            document.body.classList.add('light-mode');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            themeToggle.classList.add('light');
        } else {
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
        }
    }
}

// 切换主题函数
function toggleThemeMode() {
    const body = document.body;
    const themeToggle = document.getElementById('theme-toggle');
    
    if (themeToggle) {
        if (body.classList.contains('light-mode')) {
            body.classList.remove('light-mode');
            themeToggle.innerHTML = '<i class="fas fa-sun"></i>';
            themeToggle.classList.remove('light');
            localStorage.setItem('theme', 'dark');
        } else {
            body.classList.add('light-mode');
            themeToggle.innerHTML = '<i class="fas fa-moon"></i>';
            themeToggle.classList.add('light');
            localStorage.setItem('theme', 'light');
        }
    }
}

// 多语言支持系统
// 语言包定义
const translations = {
    'zh-CN': {
        'siteTitle': '个人作品集 - 创意与技术的结合',
        'logoText': '我的作品集',
        'navHome': '首页',
        'navPersonal': '个人页面',
        'navProjects': '作品展示',
        'navContact': '联系方式',
        'welcome': '欢迎来到我的作品集',
        'hello': '你好，我是',
        'description': '专注于消息中间件开发、实时数据处理系统和高可用架构设计',
        'viewWorks': '查看我的作品',
        'aboutTitle': '个人页面',
        'aboutDesc1': 'Python Developer，专注于消息中间件开发、实时数据处理系统和高可用架构设计。',
        'aboutDesc2': '喜欢装，最爱深夜emo。',
        'skillsTitle': '专业技能',
        'projectsTitle': '作品展示',
        'project1Title': '电商网站设计',
        'project1Desc': '一个现代化的电商平台，具有流畅的用户体验和精美的界面设计。',
        'project2Title': '移动应用界面',
        'project2Desc': '为健康追踪应用设计的直观易用的用户界面。',
        'project3Title': '响应式网站',
        'project3Desc': '适用于各种设备的全响应式网站设计。',
        'projectDetails': '查看详情',
        'contactTitle': '联系方式',
        'contactDesc': '如果您有任何问题或合作意向，请随时联系我。',
        'emailLabel': '邮箱：',
        'socialTitle': '社交媒体',
        'socialLink1': '个人网页',
        'socialLink2': '发送邮箱',
        'formName': '您的姓名',
        'formEmail': '您的邮箱',
        'formMessage': '您的留言',
        'formSubmit': '发送',
        'formSuccess': '留言已发送，感谢您的联系！',
        'footerText': '\u00A9 2023 个人作品集. 保留所有权利.',
        'chinese': '中文',
        'english': 'English'
    },
    'en-US': {
        'siteTitle': 'Personal Portfolio - Creative and Technical Combination',
        'logoText': 'My Portfolio',
        'navHome': 'Home',
        'navPersonal': 'About',
        'navProjects': 'Projects',
        'navContact': 'Contact',
        'welcome': 'Welcome to My Portfolio',
        'hello': 'Hello, I am',
        'description': 'Focused on message middleware development, real-time data processing systems and high-availability architecture design',
        'viewWorks': 'View My Works',
        'aboutTitle': 'About Me',
        'aboutDesc1': 'Python Developer focused on message middleware development, real-time data processing systems and high-availability architecture design.',
        'aboutDesc2': 'Like to pretend, love late night emotions.',
        'skillsTitle': 'Skills',
        'projectsTitle': 'Projects',
        'project1Title': 'E-commerce Website Design',
        'project1Desc': 'A modern e-commerce platform with smooth user experience and exquisite interface design.',
        'project2Title': 'Mobile App Interface',
        'project2Desc': 'Intuitive and user-friendly interface designed for health tracking applications.',
        'project3Title': 'Responsive Website',
        'project3Desc': 'Fully responsive website design suitable for various devices.',
        'projectDetails': 'View Details',
        'contactTitle': 'Contact Me',
        'contactDesc': 'If you have any questions or cooperation intentions, please feel free to contact me.',
        'emailLabel': 'Email: ',
        'socialTitle': 'Social Media',
        'socialLink1': 'Personal Website',
        'socialLink2': 'Send Email',
        'formName': 'Your Name',
        'formEmail': 'Your Email',
        'formMessage': 'Your Message',
        'formSubmit': 'Send',
        'formSuccess': 'Message sent, thank you for contacting!',
        'footerText': '\u00A9 2023 Personal Portfolio. All rights reserved.',
        'chinese': '中文',
        'english': 'English'
    }
};

// 切换语言函数
function setLanguage(lang) {
    document.documentElement.lang = lang;
    document.title = translations[lang]['siteTitle'];
    
    // 更新所有带有data-lang属性的元素
    document.querySelectorAll('[data-lang]').forEach(element => {
        const key = element.getAttribute('data-lang');
        if (translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    // 更新placeholder属性
    document.querySelectorAll('[data-lang-placeholder]').forEach(element => {
        const key = element.getAttribute('data-lang-placeholder');
        if (translations[lang][key]) {
            element.placeholder = translations[lang][key];
        }
    });
    
    // 保存语言设置到本地存储
    localStorage.setItem('preferredLanguage', lang);
}

// DOM元素选择
const mobileMenu = document.getElementById('mobile-menu');
const navLinks = document.querySelector('.nav-links');
const navItems = document.querySelectorAll('.nav-links a');
const contactForm = document.querySelector('.contact-form');
const langToggle = document.getElementById('language-toggle');

// 移动菜单切换功能
mobileMenu.addEventListener('click', () => {
    navLinks.classList.toggle('active');
    
    // 汉堡菜单动画效果
    const bars = document.querySelectorAll('.bar');
    bars[0].classList.toggle('active');
    bars[1].classList.toggle('active');
    bars[2].classList.toggle('active');
});

// 为移动菜单项添加点击事件，点击后关闭菜单
navItems.forEach(item => {
    item.addEventListener('click', () => {
        navLinks.classList.remove('active');
        const bars = document.querySelectorAll('.bar');
        bars.forEach(bar => bar.classList.remove('active'));
    });
});

// 平滑滚动功能
navItems.forEach(item => {
    item.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop - 80, // 减去导航栏高度
                behavior: 'smooth'
            });
        }
    });
});

// 表单提交处理
if (contactForm) {
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // 获取表单数据
        const formData = new FormData(this);
        const formValues = Object.fromEntries(formData.entries());
        
        // 在实际项目中，这里会发送AJAX请求到服务器
        console.log('表单数据:', formValues);
        
        // 简单的成功提示
        const currentLang = document.documentElement.lang;
        alert(translations[currentLang]['formSuccess']);
        
        // 重置表单
        this.reset();
    });
}

// 语言切换功能在DOMContentLoaded中实现

// 滚动监听，实现导航栏样式变化
window.addEventListener('scroll', () => {
    const header = document.querySelector('header');
    const isLightMode = document.body.classList.contains('light-mode');
    
    if (window.scrollY > 50) {
        header.style.backgroundColor = isLightMode ? 'rgba(240, 240, 245, 0.98)' : 'rgba(10, 10, 15, 0.98)';
    } else {
        header.style.backgroundColor = isLightMode ? 'rgba(240, 240, 245, 0.95)' : 'rgba(10, 10, 15, 0.95)';
    }
});

// 页面加载完成后执行
window.addEventListener('DOMContentLoaded', () => {
    // 检查并应用主题偏好
    checkThemePreference();
    
    // 检查本地存储的语言偏好或使用默认语言
    const savedLang = localStorage.getItem('preferredLanguage') || 'zh-CN';
    // 设置页面语言
    setLanguage(savedLang);
    
    // 更新语言切换按钮文本
    const langToggle = document.getElementById('language-toggle');
    if (langToggle) {
        langToggle.textContent = translations[savedLang][savedLang === 'zh-CN' ? 'english' : 'chinese'];
        
        // 语言切换按钮事件监听
        langToggle.addEventListener('click', function() {
            const currentLang = localStorage.getItem('preferredLanguage') || 'zh-CN';
            const newLang = currentLang === 'zh-CN' ? 'en-US' : 'zh-CN';
            setLanguage(newLang);
            localStorage.setItem('preferredLanguage', newLang);
            langToggle.textContent = translations[newLang][newLang === 'zh-CN' ? 'english' : 'chinese'];
        });
    }
    
    // 主题切换按钮事件监听
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        themeToggle.addEventListener('click', toggleThemeMode);
    }
    // 为项目卡片添加进入动画效果
    const projectCards = document.querySelectorAll('.project-card');
    
    // 简单的淡入动画函数
    function fadeInElements() {
        projectCards.forEach((card, index) => {
            setTimeout(() => {
                card.style.opacity = '1';
                card.style.transform = 'translateY(0)';
            }, 100 * index);
        });
    }
    
    // 设置初始样式
    projectCards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // 触发动画
    fadeInElements();
    
    // 添加图片懒加载功能示例
    const images = document.querySelectorAll('img');
    
    const imgOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px 200px 0px"
    };
    
    const imgObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            
            // 这里可以实现图片懒加载的逻辑
            console.log('图片进入视口:', entry.target.src);
            observer.unobserve(entry.target);
        });
    }, imgOptions);
    
    images.forEach(image => {
        imgObserver.observe(image);
    });
});

// 为页面添加简单的加载动画
window.addEventListener('load', () => {
    // 隐藏加载指示器（如果有的话）
    const loader = document.getElementById('loader');
    if (loader) {
        loader.style.display = 'none';
    }
    
    console.log('页面加载完成');
});