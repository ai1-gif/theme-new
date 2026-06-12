document.addEventListener('DOMContentLoaded', function() {
    
    // 1. 获取元素
    const langToggle = document.getElementById('langToggle');
    const langMenu = document.getElementById('langMenu');

    // 如果页面上没有这个组件，直接结束，避免报错
    if (!langToggle || !langMenu) return;

    const currentFlag = langToggle.querySelector('.lang-flag');
    const currentText = langToggle.querySelector('.lang-text');

    // 2. 核心功能：切换菜单显示/隐藏
    langToggle.addEventListener('click', function(e) {
        e.stopPropagation(); // 阻止点击事件冒泡
        
        // 切换 'show' 类来控制显示
        const isOpen = langMenu.classList.contains('show');
        if (isOpen) {
            closeMenu();
        } else {
            openMenu();
        }
    });

    // 3. 核心功能：选择语言
    const langOptions = langMenu.querySelectorAll('li');
    langOptions.forEach(option => {
        option.addEventListener('click', function(e) {
            e.stopPropagation(); // 阻止冒泡

            // 获取当前点击项的数据
            const selectedLang = this.getAttribute('data-lang'); // e.g., 'en'
            const selectedImg = this.getAttribute('data-img');   // 图片路径
            const selectedText = this.querySelector('span').innerText; // 文字

            // 更新顶部按钮的显示内容
            if (currentFlag) currentFlag.src = selectedImg;
            if (currentText) currentText.innerText = selectedText;

            // 这里可以添加实际的跳转逻辑，例如：
            // window.location.href = '/?lang=' + selectedLang;
            console.log('Language changed to:', selectedLang);

            // 选完后关闭菜单
            closeMenu();
        });
    });

    // 4. 辅助功能：点击页面空白处关闭菜单
    document.addEventListener('click', function(event) {
        const isClickInside = langToggle.contains(event.target) || langMenu.contains(event.target);
        if (!isClickInside) {
            closeMenu();
        }
    });

    // 封装关闭函数
    function closeMenu() {
        langMenu.classList.remove('show');
        langToggle.classList.remove('active');
    }

    // 封装打开函数
    function openMenu() {
        langMenu.classList.add('show');
        langToggle.classList.add('active');
    }
});