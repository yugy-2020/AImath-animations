/**
 * 高中数学工具库
 * 提供数学计算、坐标转换、函数求值等核心功能
 */

class MathUtils {
    /**
     * 数值计算精度设置
     */
    static EPSILON = 1e-10;
    
    /**
     * 常用数学常量
     */
    static PI = Math.PI;
    static E = Math.E;
    
    /**
     * 角度转弧度
     * @param {number} degrees - 角度值
     * @returns {number} 弧度值
     */
    static toRadians(degrees) {
        return degrees * Math.PI / 180;
    }
    
    /**
     * 弧度转角度
     * @param {number} radians - 弧度值
     * @returns {number} 角度值
     */
    static toDegrees(radians) {
        return radians * 180 / Math.PI;
    }
    
    /**
     * 线性插值
     * @param {number} a - 起始值
     * @param {number} b - 结束值
     * @param {number} t - 插值因子 (0-1)
     * @returns {number} 插值结果
     */
    static lerp(a, b, t) {
        return a + (b - a) * t;
    }
    
    /**
     * 限制数值在范围内
     * @param {number} value - 输入值
     * @param {number} min - 最小值
     * @param {number} max - 最大值
     * @returns {number} 限制后的值
     */
    static clamp(value, min, max) {
        return Math.min(Math.max(value, min), max);
    }
    
    /**
     * 判断两个数值是否近似相等
     * @param {number} a - 数值a
     * @param {number} b - 数值b
     * @param {number} epsilon - 精度阈值
     * @returns {boolean} 是否近似相等
     */
    static approxEqual(a, b, epsilon = MathUtils.EPSILON) {
        return Math.abs(a - b) < epsilon;
    }
    
    /**
     * 求解一元二次方程 ax² + bx + c = 0
     * @param {number} a - 二次项系数
     * @param {number} b - 一次项系数
     * @param {number} c - 常数项
     * @returns {Array|null} 解的数组，无实数解返回null
     */
    static solveQuadratic(a, b, c) {
        const discriminant = b * b - 4 * a * c;
        
        if (discriminant < 0) {
            return null; // 无实数解
        }
        
        if (MathUtils.approxEqual(discriminant, 0)) {
            return [-b / (2 * a)]; // 唯一解
        }
        
        const sqrtDisc = Math.sqrt(discriminant);
        return [
            (-b + sqrtDisc) / (2 * a),
            (-b - sqrtDisc) / (2 * a)
        ];
    }
    
    /**
     * 计算两点间距离
     * @param {Object} p1 - 点1 {x, y}
     * @param {Object} p2 - 点2 {x, y}
     * @returns {number} 距离
     */
    static distance(p1, p2) {
        const dx = p2.x - p1.x;
        const dy = p2.y - p1.y;
        return Math.sqrt(dx * dx + dy * dy);
    }
    
    /**
     * 计算两点间中点
     * @param {Object} p1 - 点1 {x, y}
     * @param {Object} p2 - 点2 {x, y}
     * @returns {Object} 中点 {x, y}
     */
    static midpoint(p1, p2) {
        return {
            x: (p1.x + p2.x) / 2,
            y: (p1.y + p2.y) / 2
        };
    }
    
    /**
     * 生成等差数列
     * @param {number} start - 起始值
     * @param {number} end - 结束值
     * @param {number} step - 步长
     * @returns {Array} 数列数组
     */
    static range(start, end, step = 1) {
        const result = [];
        const count = Math.floor((end - start) / step);
        for (let i = 0; i <= count; i++) {
            result.push(start + i * step);
        }
        return result;
    }
    
    /**
     * 格式化数值显示
     * @param {number} value - 数值
     * @param {number} decimals - 小数位数
     * @returns {string} 格式化后的字符串
     */
    static formatNumber(value, decimals = 2) {
        if (Math.abs(value) < MathUtils.EPSILON) {
            return '0';
        }
        return value.toFixed(decimals).replace(/\.?0+$/, '');
    }
}

/**
 * 函数求值器
 * 支持多种数学函数的求值
 */
class FunctionEvaluator {
    /**
     * 支持的函数类型
     */
    static FunctionTypes = {
        LINEAR: 'linear',           // 一次函数: y = kx + b
        QUADRATIC: 'quadratic',     // 二次函数: y = ax² + bx + c
        CUBIC: 'cubic',             // 三次函数: y = ax³ + bx² + cx + d
        SINE: 'sine',               // 正弦函数: y = A·sin(ωx + φ)
        COSINE: 'cosine',           // 余弦函数: y = A·cos(ωx + φ)
        TANGENT: 'tangent',         // 正切函数: y = A·tan(ωx + φ)
        EXPONENTIAL: 'exponential', // 指数函数: y = a·e^(kx)
        LOGARITHMIC: 'logarithmic', // 对数函数: y = a·ln(bx)
        POWER: 'power',             // 幂函数: y = x^a
        ABSOLUTE: 'absolute',       // 绝对值函数: y = a|x - h| + k
        RECIPROCAL: 'reciprocal'    // 反比例函数: y = k/x
    };
    
    /**
     * 求值函数
     * @param {string} type - 函数类型
     * @param {number} x - 自变量
     * @param {Object} params - 函数参数
     * @returns {number} 函数值
     */
    static evaluate(type, x, params = {}) {
        switch (type) {
            case this.FunctionTypes.LINEAR:
                return params.k * x + params.b;
                
            case this.FunctionTypes.QUADRATIC:
                return params.a * x * x + params.b * x + params.c;
                
            case this.FunctionTypes.CUBIC:
                return params.a * x * x * x + params.b * x * x + params.c * x + params.d;
                
            case this.FunctionTypes.SINE:
                return params.A * Math.sin(params.omega * x + params.phi);
                
            case this.FunctionTypes.COSINE:
                return params.A * Math.cos(params.omega * x + params.phi);
                
            case this.FunctionTypes.TANGENT:
                return params.A * Math.tan(params.omega * x + params.phi);
                
            case this.FunctionTypes.EXPONENTIAL:
                return params.a * Math.exp(params.k * x);
                
            case this.FunctionTypes.LOGARITHMIC:
                if (params.b * x <= 0) return NaN;
                return params.a * Math.log(params.b * x);
                
            case this.FunctionTypes.POWER:
                return Math.pow(x, params.a);
                
            case this.FunctionTypes.ABSOLUTE:
                return params.a * Math.abs(x - params.h) + params.k;
                
            case this.FunctionTypes.RECIPROCAL:
                if (MathUtils.approxEqual(x, 0)) return NaN;
                return params.k / x;
                
            default:
                throw new Error(`Unknown function type: ${type}`);
        }
    }
    
    /**
     * 批量求值
     * @param {string} type - 函数类型
     * @param {Array} xValues - 自变量数组
     * @param {Object} params - 函数参数
     * @returns {Array} 函数值数组
     */
    static evaluateBatch(type, xValues, params) {
        return xValues.map(x => this.evaluate(type, x, params));
    }
    
    /**
     * 获取函数的定义域
     * @param {string} type - 函数类型
     * @param {Object} params - 函数参数
     * @returns {Object} 定义域 {min, max}
     */
    static getDomain(type, params = {}) {
        switch (type) {
            case this.FunctionTypes.LOGARITHMIC:
                return { min: 0.01, max: 10 };
            case this.FunctionTypes.RECIPROCAL:
                return { min: -10, max: 10 };
            case this.FunctionTypes.EXPONENTIAL:
                return { min: -5, max: 5 };
            default:
                return { min: -10, max: 10 };
        }
    }
    
    /**
     * 获取函数的表达式字符串
     * @param {string} type - 函数类型
     * @param {Object} params - 函数参数
     * @returns {string} 表达式字符串
     */
    static getExpression(type, params) {
        switch (type) {
            case this.FunctionTypes.LINEAR:
                return `f(x) = ${MathUtils.formatNumber(params.k)}x ${params.b >= 0 ? '+' : ''} ${MathUtils.formatNumber(params.b)}`;
            case this.FunctionTypes.QUADRATIC:
                return `f(x) = ${MathUtils.formatNumber(params.a)}x² ${params.b >= 0 ? '+' : ''} ${MathUtils.formatNumber(params.b)}x ${params.c >= 0 ? '+' : ''} ${MathUtils.formatNumber(params.c)}`;
            case this.FunctionTypes.SINE:
                return `f(x) = ${MathUtils.formatNumber(params.A)}·sin(${MathUtils.formatNumber(params.omega)}x ${params.phi >= 0 ? '+' : ''} ${MathUtils.formatNumber(params.phi)})`;
            case this.FunctionTypes.COSINE:
                return `f(x) = ${MathUtils.formatNumber(params.A)}·cos(${MathUtils.formatNumber(params.omega)}x ${params.phi >= 0 ? '+' : ''} ${MathUtils.formatNumber(params.phi)})`;
            case this.FunctionTypes.EXPONENTIAL:
                return `f(x) = ${MathUtils.formatNumber(params.a)}·e^(${MathUtils.formatNumber(params.k)}x)`;
            case this.FunctionTypes.LOGARITHMIC:
                return `f(x) = ${MathUtils.formatNumber(params.a)}·ln(${MathUtils.formatNumber(params.b)}x)`;
            default:
                return 'f(x) = ...';
        }
    }
}

/**
 * 坐标系转换工具
 * 处理数学坐标与屏幕坐标的转换
 */
class CoordinateSystem {
    /**
     * @param {Object} config - 配置对象
     * @param {number} config.width - 画布宽度
     * @param {number} config.height - 画布高度
     * @param {number} config.xMin - X轴最小值
     * @param {number} config.xMax - X轴最大值
     * @param {number} config.yMin - Y轴最小值
     * @param {number} config.yMax - Y轴最大值
     * @param {number} config.padding - 边距
     */
    constructor(config) {
        this.width = config.width || 800;
        this.height = config.height || 500;
        this.xMin = config.xMin || -10;
        this.xMax = config.xMax || 10;
        this.yMin = config.yMin || -10;
        this.yMax = config.yMax || 10;
        this.padding = config.padding || 50;
        
        this.updateScales();
    }
    
    /**
     * 更新缩放比例
     */
    updateScales() {
        const graphWidth = this.width - 2 * this.padding;
        const graphHeight = this.height - 2 * this.padding;
        
        this.scaleX = graphWidth / (this.xMax - this.xMin);
        this.scaleY = graphHeight / (this.yMax - this.yMin);
        
        this.originX = this.padding - this.xMin * this.scaleX;
        this.originY = this.height - this.padding + this.yMin * this.scaleY;
    }
    
    /**
     * 数学坐标转屏幕坐标
     * @param {number} x - 数学X坐标
     * @param {number} y - 数学Y坐标
     * @returns {Object} 屏幕坐标 {x, y}
     */
    toScreen(x, y) {
        return {
            x: this.originX + x * this.scaleX,
            y: this.originY - y * this.scaleY
        };
    }
    
    /**
     * 屏幕坐标转数学坐标
     * @param {number} screenX - 屏幕X坐标
     * @param {number} screenY - 屏幕Y坐标
     * @returns {Object} 数学坐标 {x, y}
     */
    toMath(screenX, screenY) {
        return {
            x: (screenX - this.originX) / this.scaleX,
            y: (this.originY - screenY) / this.scaleY
        };
    }
    
    /**
     * 获取坐标轴位置
     * @returns {Object} 原点位置 {x, y}
     */
    getOrigin() {
        return {
            x: this.originX,
            y: this.originY
        };
    }
    
    /**
     * 设置视窗范围
     * @param {number} xMin - X轴最小值
     * @param {number} xMax - X轴最大值
     * @param {number} yMin - Y轴最小值
     * @param {number} yMax - Y轴最大值
     */
    setView(xMin, xMax, yMin, yMax) {
        this.xMin = xMin;
        this.xMax = xMax;
        this.yMin = yMin;
        this.yMax = yMax;
        this.updateScales();
    }
    
    /**
     * 自适应缩放以显示所有点
     * @param {Array} points - 点数组 [{x, y}, ...]
     * @param {number} margin - 边距比例
     */
    autoScale(points, margin = 0.1) {
        if (points.length === 0) return;
        
        let xMin = Infinity, xMax = -Infinity;
        let yMin = Infinity, yMax = -Infinity;
        
        points.forEach(p => {
            xMin = Math.min(xMin, p.x);
            xMax = Math.max(xMax, p.x);
            yMin = Math.min(yMin, p.y);
            yMax = Math.max(yMax, p.y);
        });
        
        const xRange = xMax - xMin;
        const yRange = yMax - yMin;
        
        this.setView(
            xMin - xRange * margin,
            xMax + xRange * margin,
            yMin - yRange * margin,
            yMax + yRange * margin
        );
    }
}

/**
 * 几何工具
 * 提供几何计算功能
 */
class GeometryUtils {
    /**
     * 计算三角形面积（海伦公式）
     * @param {number} a - 边长a
     * @param {number} b - 边长b
     * @param {number} c - 边长c
     * @returns {number} 面积
     */
    static triangleArea(a, b, c) {
        const s = (a + b + c) / 2;
        return Math.sqrt(s * (s - a) * (s - b) * (s - c));
    }
    
    /**
     * 计算圆的面积
     * @param {number} r - 半径
     * @returns {number} 面积
     */
    static circleArea(r) {
        return Math.PI * r * r;
    }
    
    /**
     * 计算圆的周长
     * @param {number} r - 半径
     * @returns {number} 周长
     */
    static circleCircumference(r) {
        return 2 * Math.PI * r;
    }
    
    /**
     * 判断点是否在圆内
     * @param {Object} point - 点 {x, y}
     * @param {Object} center - 圆心 {x, y}
     * @param {number} radius - 半径
     * @returns {boolean} 是否在圆内
     */
    static isPointInCircle(point, center, radius) {
        return MathUtils.distance(point, center) <= radius;
    }
    
    /**
     * 计算直线斜率
     * @param {Object} p1 - 点1 {x, y}
     * @param {Object} p2 - 点2 {x, y}
     * @returns {number} 斜率
     */
    static slope(p1, p2) {
        if (MathUtils.approxEqual(p2.x, p1.x)) {
            return Infinity;
        }
        return (p2.y - p1.y) / (p2.x - p1.x);
    }
    
    /**
     * 计算直线方程 (Ax + By + C = 0)
     * @param {Object} p1 - 点1 {x, y}
     * @param {Object} p2 - 点2 {x, y}
     * @returns {Object} {A, B, C}
     */
    static lineEquation(p1, p2) {
        const A = p2.y - p1.y;
        const B = p1.x - p2.x;
        const C = p2.x * p1.y - p1.x * p2.y;
        return { A, B, C };
    }
    
    /**
     * 计算点到直线的距离
     * @param {Object} point - 点 {x, y}
     * @param {Object} line - 直线 {A, B, C}
     * @returns {number} 距离
     */
    static pointToLineDistance(point, line) {
        return Math.abs(line.A * point.x + line.B * point.y + line.C) / 
               Math.sqrt(line.A * line.A + line.B * line.B);
    }
}

/**
 * 统计工具
 * 提供统计分析功能
 */
class StatisticsUtils {
    /**
     * 计算平均值
     * @param {Array} data - 数据数组
     * @returns {number} 平均值
     */
    static mean(data) {
        return data.reduce((sum, val) => sum + val, 0) / data.length;
    }
    
    /**
     * 计算方差
     * @param {Array} data - 数据数组
     * @returns {number} 方差
     */
    static variance(data) {
        const m = this.mean(data);
        return data.reduce((sum, val) => sum + Math.pow(val - m, 2), 0) / data.length;
    }
    
    /**
     * 计算标准差
     * @param {Array} data - 数据数组
     * @returns {number} 标准差
     */
    static standardDeviation(data) {
        return Math.sqrt(this.variance(data));
    }
    
    /**
     * 计算中位数
     * @param {Array} data - 数据数组
     * @returns {number} 中位数
     */
    static median(data) {
        const sorted = [...data].sort((a, b) => a - b);
        const mid = Math.floor(sorted.length / 2);
        return sorted.length % 2 !== 0 
            ? sorted[mid] 
            : (sorted[mid - 1] + sorted[mid]) / 2;
    }
    
    /**
     * 计算线性回归 y = ax + b
     * @param {Array} points - 点数组 [{x, y}, ...]
     * @returns {Object} {a, b, r} 斜率、截距、相关系数
     */
    static linearRegression(points) {
        const n = points.length;
        const sumX = points.reduce((sum, p) => sum + p.x, 0);
        const sumY = points.reduce((sum, p) => sum + p.y, 0);
        const sumXY = points.reduce((sum, p) => sum + p.x * p.y, 0);
        const sumX2 = points.reduce((sum, p) => sum + p.x * p.x, 0);
        const sumY2 = points.reduce((sum, p) => sum + p.y * p.y, 0);
        
        const a = (n * sumXY - sumX * sumY) / (n * sumX2 - sumX * sumX);
        const b = (sumY - a * sumX) / n;
        
        // 计算相关系数
        const r = (n * sumXY - sumX * sumY) / 
                  Math.sqrt((n * sumX2 - sumX * sumX) * (n * sumY2 - sumY * sumY));
        
        return { a, b, r };
    }
}

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        MathUtils,
        FunctionEvaluator,
        CoordinateSystem,
        GeometryUtils,
        StatisticsUtils
    };
}
