// 数学符号和公式配置
const MathConfig = {
    // MathJax 配置
    mathjax: {
        tex: {
            inlineMath: [['$', '$'], ['\\(', '\\)']],
            processEscapes: true
        },
        svg: {
            fontCache: 'global'
        }
    },
    
    // 画布中数学公式符号的字体设置
    canvas: {
        // 字母字体（斜体）
        letterFont: {
            family: 'Times New Roman',
            style: 'italic',
            weight: 'bold',
            size: 24 // 基础字体大小，会根据缩放比例调整
        },
        // 数字字体（正体）
        numberFont: {
            family: 'Times New Roman',
            style: 'normal',
            weight: 'bold',
            size: 24 // 基础字体大小，会根据缩放比例调整
        }
    },
    
    // 初始化 MathJax
    initMathJax: function() {
        window.MathJax = this.mathjax;
        
        // 加载 MathJax 脚本
        if (!document.getElementById('MathJax-script')) {
            const script = document.createElement('script');
            script.id = 'MathJax-script';
            script.src = 'https://cdn.jsdelivr.net/npm/mathjax@3/es5/tex-mml-chtml.js';
            script.async = true;
            document.head.appendChild(script);
        }
        
        // 页面加载完成后初始化 MathJax
        window.addEventListener('DOMContentLoaded', function() {
            // 确保 MathJax 已经加载
            if (window.MathJax) {
                MathJax.typeset();
            } else {
                // 如果 MathJax 还没有加载，等待一下再尝试
                setTimeout(function() {
                    if (window.MathJax) {
                        MathJax.typeset();
                    }
                }, 1000);
            }
        });
    },
    
    // 获取画布字体设置（字母用斜体）
    getCanvasFont: function(scale = 1) {
        const font = this.canvas.letterFont;
        const size = font.size * scale;
        return `${font.weight} ${font.style} ${size}px ${font.family}`;
    },
    
    // 获取画布数字字体设置（数字用正体）
    getCanvasNumberFont: function(scale = 1) {
        const font = this.canvas.numberFont;
        const size = font.size * scale;
        return `${font.weight} ${font.style} ${size}px ${font.family}`;
    }
};

// 导出配置
if (typeof module !== 'undefined' && module.exports) {
    module.exports = MathConfig;
} else {
    window.MathConfig = MathConfig;
}