// ==================== 页面导航系统 ====================
// 这个文件提供页面切换和管理功能
// 后续添加新页面时，只需在配置中添加即可

// 页面配置 - 后续添加新页面时在这里配置
const PAGE_CONFIG = {
    '矩形翻折三角形动态模型.html': {
        title: '矩形翻折三角形模型',
        description: '探索四棱锥Q-ABCP的动态变形过程'
    },
    '平面直角坐标系抛物线动态模型.html': {
        title: '平面直角坐标系抛物线模型',
        description: '观察动点A形成抛物线轨迹，探索几何关系'
    },
    '四面体ABCD与双球动态模型.html': {
        title: '四面体ABCD与双球模型',
        description: '探索四面体的几何结构与双球的空间关系'
    }
};

// 当前页面状态
let currentPage = 'home';

// 初始化导航
function initNavigator() {
    setupNavLinks();
    setupModelCards();
}

// 设置导航链接点击事件
function setupNavLinks() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            
            if (page === 'home') {
                goHome();
            } else {
                openPage(page);
            }
            
            // 更新导航状态
            navLinks.forEach(l => l.classList.remove('active'));
            if (page === 'home') {
                navLinks[0].classList.add('active');
            } else {
                link.classList.add('active');
            }
        });
    });
}

// 设置模型卡片点击事件
function setupModelCards() {
    const modelCards = document.querySelectorAll('.model-card');
    
    modelCards.forEach(card => {
        card.addEventListener('click', () => {
            const page = card.dataset.page;
            openPage(page);
        });
    });
}

// 打开页面
function openPage(pagePath) {
    const pageHome = document.getElementById('page-home');
    const pageIframe = document.getElementById('iframe-container');
    const iframe = document.getElementById('model-iframe');
    const titleEl = document.getElementById('current-model-title');
    
    // 获取页面标题
    const fileName = pagePath.split('/').pop();
    const pageInfo = PAGE_CONFIG[fileName];
    const pageTitle = pageInfo ? pageInfo.title : fileName;
    
    // 更新标题
    titleEl.textContent = pageTitle;
    
    // 切换显示
    pageHome.classList.remove('active');
    pageIframe.classList.add('active');
    
    // 加载iframe
    iframe.src = pagePath;
    
    currentPage = pagePath;
    
    console.log(`[Navigator] 打开页面: ${pageTitle}`);
}

// 返回首页
function goHome() {
    const pageHome = document.getElementById('page-home');
    const pageIframe = document.getElementById('iframe-container');
    const iframe = document.getElementById('model-iframe');
    
    // 切换显示
    pageIframe.classList.remove('active');
    pageHome.classList.add('active');
    
    // 清空iframe
    iframe.src = '';
    
    // 更新导航状态
    const navLinks = document.querySelectorAll('.nav-link');
    navLinks.forEach(l => l.classList.remove('active'));
    navLinks[0].classList.add('active');
    
    currentPage = 'home';
    
    console.log('[Navigator] 返回首页');
}

// 添加新页面配置（后续开发使用）
function addPageConfig(fileName, title, description = '') {
    PAGE_CONFIG[fileName] = {
        title,
        description
    };
    console.log(`[Navigator] 添加新页面配置: ${fileName}`);
}

// 暴露全局函数
window.goHome = goHome;
window.addPageConfig = addPageConfig;
window.initNavigator = initNavigator;

console.log('[Navigator] 导航系统初始化完成');
console.log('[Navigator] 后续添加新页面时，请在 PAGE_CONFIG 中配置');
