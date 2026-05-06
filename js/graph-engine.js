/**
 * 交互式绘图引擎
 * 基于Canvas的专业数学图形绘制工具
 */

class GraphEngine {
    /**
     * @param {string} canvasId - Canvas元素ID
     * @param {Object} options - 配置选项
     */
    constructor(canvasId, options = {}) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) {
            throw new Error(`Canvas element with id '${canvasId}' not found`);
        }
        
        this.ctx = this.canvas.getContext('2d');
        this.options = {
            width: options.width || 800,
            height: options.height || 500,
            padding: options.padding || 50,
            showGrid: options.showGrid !== false,
            showAxes: options.showAxes !== false,
            showArrows: options.showArrows !== false,
            ...options
        };
        
        // 设置Canvas尺寸
        this.canvas.width = this.options.width;
        this.canvas.height = this.options.height;
        
        // 初始化坐标系
        this.coordSystem = new CoordinateSystem({
            width: this.options.width,
            height: this.options.height,
            padding: this.options.padding,
            xMin: options.xMin || -10,
            xMax: options.xMax || 10,
            yMin: options.yMin || -10,
            yMax: options.yMax || 10
        });
        
        // 存储绘制的函数
        this.functions = [];
        this.points = [];
        this.annotations = [];
        
        // 交互状态
        this.isDragging = false;
        this.lastMousePos = null;
        this.hoverPoint = null;
        
        // 绑定事件
        this.bindEvents();
        
        // 初始绘制
        this.draw();
    }
    
    /**
     * 绑定鼠标事件
     */
    bindEvents() {
        // 鼠标移动 - 显示坐标
        this.canvas.addEventListener('mousemove', (e) => {
            const rect = this.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const mathCoord = this.coordSystem.toMath(x, y);
            
            // 平移视图
            if (this.isDragging) {
                const dx = x - this.lastMousePos.x;
                const dy = y - this.lastMousePos.y;
                
                const mathDx = -dx / this.coordSystem.scaleX;
                const mathDy = dy / this.coordSystem.scaleY;
                
                this.coordSystem.setView(
                    this.coordSystem.xMin + mathDx,
                    this.coordSystem.xMax + mathDx,
                    this.coordSystem.yMin + mathDy,
                    this.coordSystem.yMax + mathDy
                );
                
                this.draw();
            }
            
            this.lastMousePos = { x, y };
            
            // 触发坐标更新事件
            this.trigger('coordinateChange', mathCoord);
        });
        
        // 鼠标按下 - 开始拖动
        this.canvas.addEventListener('mousedown', (e) => {
            this.isDragging = true;
            const rect = this.canvas.getBoundingClientRect();
            this.lastMousePos = {
                x: e.clientX - rect.left,
                y: e.clientY - rect.top
            };
            this.canvas.style.cursor = 'grabbing';
        });
        
        // 鼠标释放 - 停止拖动
        this.canvas.addEventListener('mouseup', () => {
            this.isDragging = false;
            this.canvas.style.cursor = 'crosshair';
        });
        
        // 鼠标离开 - 停止拖动
        this.canvas.addEventListener('mouseleave', () => {
            this.isDragging = false;
            this.canvas.style.cursor = 'default';
        });
        
        // 滚轮缩放
        this.canvas.addEventListener('wheel', (e) => {
            e.preventDefault();
            
            const rect = this.canvas.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const zoomFactor = e.deltaY > 0 ? 1.1 : 0.9;
            
            const mathCoord = this.coordSystem.toMath(x, y);
            
            const newXRange = (this.coordSystem.xMax - this.coordSystem.xMin) * zoomFactor;
            const newYRange = (this.coordSystem.yMax - this.coordSystem.yMin) * zoomFactor;
            
            this.coordSystem.setView(
                mathCoord.x - newXRange * (x - this.coordSystem.padding) / (this.canvas.width - 2 * this.coordSystem.padding),
                mathCoord.x + newXRange * (1 - (x - this.coordSystem.padding) / (this.canvas.width - 2 * this.coordSystem.padding)),
                mathCoord.y - newYRange * (1 - (y - this.coordSystem.padding) / (this.canvas.height - 2 * this.coordSystem.padding)),
                mathCoord.y + newYRange * ((y - this.coordSystem.padding) / (this.canvas.height - 2 * this.coordSystem.padding))
            );
            
            this.draw();
        });
        
        this.canvas.style.cursor = 'crosshair';
    }
    
    /**
     * 触发事件
     */
    trigger(eventName, data) {
        const event = new CustomEvent(`graph:${eventName}`, { detail: data });
        this.canvas.dispatchEvent(event);
    }
    
    /**
     * 添加函数
     * @param {Function} func - 函数 y = f(x)
     * @param {Object} options - 绘制选项
     * @returns {number} 函数ID
     */
    addFunction(func, options = {}) {
        const id = this.functions.length;
        this.functions.push({
            id,
            func,
            color: options.color || this.getColor(id),
            width: options.width || 2,
            style: options.style || 'solid',
            showPoints: options.showPoints || false,
            pointInterval: options.pointInterval || 1,
            ...options
        });
        this.draw();
        return id;
    }
    
    /**
     * 移除函数
     * @param {number} id - 函数ID
     */
    removeFunction(id) {
        this.functions = this.functions.filter(f => f.id !== id);
        this.draw();
    }
    
    /**
     * 清除所有函数
     */
    clearFunctions() {
        this.functions = [];
        this.draw();
    }
    
    /**
     * 添加点
     * @param {Object} point - 点坐标 {x, y}
     * @param {Object} options - 绘制选项
     */
    addPoint(point, options = {}) {
        this.points.push({
            x: point.x,
            y: point.y,
            color: options.color || '#f56565',
            size: options.size || 6,
            label: options.label || ''
        });
        this.draw();
    }
    
    /**
     * 清除所有点
     */
    clearPoints() {
        this.points = [];
        this.draw();
    }
    
    /**
     * 添加标注
     * @param {Object} annotation - 标注对象
     */
    addAnnotation(annotation) {
        this.annotations.push(annotation);
        this.draw();
    }
    
    /**
     * 清除所有标注
     */
    clearAnnotations() {
        this.annotations = [];
        this.draw();
    }
    
    /**
     * 获取颜色
     */
    getColor(index) {
        const colors = ['#667eea', '#48bb78', '#ed8936', '#f56565', '#9f7aea', '#38b2ac'];
        return colors[index % colors.length];
    }
    
    /**
     * 绘制网格
     */
    drawGrid() {
        if (!this.options.showGrid) return;
        
        this.ctx.strokeStyle = '#e2e8f0';
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        
        // 垂直网格线
        const xStep = this.calculateStep(this.coordSystem.xMax - this.coordSystem.xMin);
        const xStart = Math.floor(this.coordSystem.xMin / xStep) * xStep;
        
        for (let x = xStart; x <= this.coordSystem.xMax; x += xStep) {
            const screenX = this.coordSystem.toScreen(x, 0).x;
            this.ctx.moveTo(screenX, this.options.padding);
            this.ctx.lineTo(screenX, this.canvas.height - this.options.padding);
        }
        
        // 水平网格线
        const yStep = this.calculateStep(this.coordSystem.yMax - this.coordSystem.yMin);
        const yStart = Math.floor(this.coordSystem.yMin / yStep) * yStep;
        
        for (let y = yStart; y <= this.coordSystem.yMax; y += yStep) {
            const screenY = this.coordSystem.toScreen(0, y).y;
            this.ctx.moveTo(this.options.padding, screenY);
            this.ctx.lineTo(this.canvas.width - this.options.padding, screenY);
        }
        
        this.ctx.stroke();
    }
    
    /**
     * 计算合适的步长
     */
    calculateStep(range) {
        const roughStep = range / 10;
        const magnitude = Math.pow(10, Math.floor(Math.log10(roughStep)));
        const normalizedStep = roughStep / magnitude;
        
        if (normalizedStep < 1.5) return magnitude;
        if (normalizedStep < 3) return 2 * magnitude;
        if (normalizedStep < 7) return 5 * magnitude;
        return 10 * magnitude;
    }
    
    /**
     * 绘制坐标轴
     */
    drawAxes() {
        if (!this.options.showAxes) return;
        
        const origin = this.coordSystem.getOrigin();
        
        this.ctx.strokeStyle = '#2d3748';
        this.ctx.lineWidth = 2;
        this.ctx.beginPath();
        
        // X轴
        this.ctx.moveTo(this.options.padding, origin.y);
        this.ctx.lineTo(this.canvas.width - this.options.padding, origin.y);
        
        // Y轴
        this.ctx.moveTo(origin.x, this.options.padding);
        this.ctx.lineTo(origin.x, this.canvas.height - this.options.padding);
        
        this.ctx.stroke();
        
        // 绘制箭头
        if (this.options.showArrows) {
            this.drawArrow(
                this.canvas.width - this.options.padding - 10,
                origin.y,
                this.canvas.width - this.options.padding,
                origin.y
            );
            this.drawArrow(
                origin.x,
                this.options.padding + 10,
                origin.x,
                this.options.padding
            );
        }
        
        // 绘制刻度和标签
        this.drawTicks();
    }
    
    /**
     * 绘制箭头
     */
    drawArrow(fromX, fromY, toX, toY) {
        const headLength = 10;
        const angle = Math.atan2(toY - fromY, toX - fromX);
        
        this.ctx.beginPath();
        this.ctx.moveTo(toX, toY);
        this.ctx.lineTo(
            toX - headLength * Math.cos(angle - Math.PI / 6),
            toY - headLength * Math.sin(angle - Math.PI / 6)
        );
        this.ctx.moveTo(toX, toY);
        this.ctx.lineTo(
            toX - headLength * Math.cos(angle + Math.PI / 6),
            toY - headLength * Math.sin(angle + Math.PI / 6)
        );
        this.ctx.stroke();
    }
    
    /**
     * 绘制刻度和标签
     */
    drawTicks() {
        this.ctx.fillStyle = '#2d3748';
        this.ctx.font = '12px Arial';
        this.ctx.textAlign = 'center';
        this.ctx.textBaseline = 'top';
        
        const origin = this.coordSystem.getOrigin();
        
        // X轴刻度
        const xStep = this.calculateStep(this.coordSystem.xMax - this.coordSystem.xMin);
        const xStart = Math.floor(this.coordSystem.xMin / xStep) * xStep;
        
        for (let x = xStart; x <= this.coordSystem.xMax; x += xStep) {
            if (Math.abs(x) < 0.0001) continue;
            
            const screenX = this.coordSystem.toScreen(x, 0).x;
            
            // 刻度线
            this.ctx.beginPath();
            this.ctx.moveTo(screenX, origin.y - 5);
            this.ctx.lineTo(screenX, origin.y + 5);
            this.ctx.stroke();
            
            // 标签
            this.ctx.fillText(this.formatLabel(x), screenX, origin.y + 8);
        }
        
        // Y轴刻度
        this.ctx.textAlign = 'right';
        this.ctx.textBaseline = 'middle';
        
        const yStep = this.calculateStep(this.coordSystem.yMax - this.coordSystem.yMin);
        const yStart = Math.floor(this.coordSystem.yMin / yStep) * yStep;
        
        for (let y = yStart; y <= this.coordSystem.yMax; y += yStep) {
            if (Math.abs(y) < 0.0001) continue;
            
            const screenY = this.coordSystem.toScreen(0, y).y;
            
            // 刻度线
            this.ctx.beginPath();
            this.ctx.moveTo(origin.x - 5, screenY);
            this.ctx.lineTo(origin.x + 5, screenY);
            this.ctx.stroke();
            
            // 标签
            this.ctx.fillText(this.formatLabel(y), origin.x - 8, screenY);
        }
        
        // 原点标签
        this.ctx.textAlign = 'right';
        this.ctx.textBaseline = 'top';
        this.ctx.fillText('O', origin.x - 5, origin.y + 5);
    }
    
    /**
     * 格式化标签
     */
    formatLabel(value) {
        if (Math.abs(value) < 0.0001) return '0';
        if (Math.abs(value - Math.round(value)) < 0.0001) {
            return Math.round(value).toString();
        }
        return value.toFixed(2);
    }
    
    /**
     * 绘制函数
     */
    drawFunctions() {
        this.functions.forEach(funcObj => {
            this.drawSingleFunction(funcObj);
        });
    }
    
    /**
     * 绘制单个函数
     */
    drawSingleFunction(funcObj) {
        const { func, color, width, style, showPoints, pointInterval } = funcObj;
        
        this.ctx.strokeStyle = color;
        this.ctx.lineWidth = width;
        this.ctx.beginPath();
        
        // 设置线条样式
        if (style === 'dashed') {
            this.ctx.setLineDash([10, 5]);
        } else if (style === 'dotted') {
            this.ctx.setLineDash([2, 5]);
        } else if (style === 'dashdot') {
            this.ctx.setLineDash([10, 5, 2, 5]);
        } else {
            this.ctx.setLineDash([]);
        }
        
        let firstPoint = true;
        const step = (this.coordSystem.xMax - this.coordSystem.xMin) / 500;
        
        for (let x = this.coordSystem.xMin; x <= this.coordSystem.xMax; x += step) {
            const y = func(x);
            
            if (isNaN(y) || !isFinite(y)) {
                firstPoint = true;
                continue;
            }
            
            const screenPos = this.coordSystem.toScreen(x, y);
            
            if (firstPoint) {
                this.ctx.moveTo(screenPos.x, screenPos.y);
                firstPoint = false;
            } else {
                this.ctx.lineTo(screenPos.x, screenPos.y);
            }
        }
        
        this.ctx.stroke();
        this.ctx.setLineDash([]);
        
        // 绘制数据点
        if (showPoints) {
            this.ctx.fillStyle = color;
            for (let x = Math.ceil(this.coordSystem.xMin); x <= this.coordSystem.xMax; x += pointInterval) {
                const y = func(x);
                if (!isNaN(y) && isFinite(y)) {
                    const screenPos = this.coordSystem.toScreen(x, y);
                    this.ctx.beginPath();
                    this.ctx.arc(screenPos.x, screenPos.y, 4, 0, Math.PI * 2);
                    this.ctx.fill();
                }
            }
        }
    }
    
    /**
     * 绘制点
     */
    drawPoints() {
        this.points.forEach(point => {
            const screenPos = this.coordSystem.toScreen(point.x, point.y);
            
            this.ctx.fillStyle = point.color;
            this.ctx.beginPath();
            this.ctx.arc(screenPos.x, screenPos.y, point.size, 0, Math.PI * 2);
            this.ctx.fill();
            
            // 绘制标签
            if (point.label) {
                this.ctx.fillStyle = '#2d3748';
                this.ctx.font = '12px Arial';
                this.ctx.textAlign = 'left';
                this.ctx.textBaseline = 'bottom';
                this.ctx.fillText(point.label, screenPos.x + 8, screenPos.y - 8);
            }
        });
    }
    
    /**
     * 绘制标注
     */
    drawAnnotations() {
        this.annotations.forEach(annotation => {
            if (annotation.type === 'line') {
                this.drawAnnotationLine(annotation);
            } else if (annotation.type === 'text') {
                this.drawAnnotationText(annotation);
            }
        });
    }
    
    /**
     * 绘制标注线
     */
    drawAnnotationLine(annotation) {
        const start = this.coordSystem.toScreen(annotation.x1, annotation.y1);
        const end = this.coordSystem.toScreen(annotation.x2, annotation.y2);
        
        this.ctx.strokeStyle = annotation.color || '#718096';
        this.ctx.lineWidth = annotation.width || 1;
        this.ctx.setLineDash([5, 5]);
        
        this.ctx.beginPath();
        this.ctx.moveTo(start.x, start.y);
        this.ctx.lineTo(end.x, end.y);
        this.ctx.stroke();
        
        this.ctx.setLineDash([]);
    }
    
    /**
     * 绘制标注文字
     */
    drawAnnotationText(annotation) {
        const pos = this.coordSystem.toScreen(annotation.x, annotation.y);
        
        this.ctx.fillStyle = annotation.color || '#2d3748';
        this.ctx.font = annotation.font || '14px Arial';
        this.ctx.textAlign = annotation.align || 'left';
        this.ctx.textBaseline = annotation.baseline || 'top';
        this.ctx.fillText(annotation.text, pos.x, pos.y);
    }
    
    /**
     * 主绘制函数
     */
    draw() {
        // 清空画布
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 绘制背景
        this.ctx.fillStyle = '#ffffff';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // 绘制网格
        this.drawGrid();
        
        // 绘制坐标轴
        this.drawAxes();
        
        // 绘制函数
        this.drawFunctions();
        
        // 绘制点
        this.drawPoints();
        
        // 绘制标注
        this.drawAnnotations();
    }
    
    /**
     * 导出图像
     * @param {string} filename - 文件名
     */
    exportImage(filename = 'graph.png') {
        const link = document.createElement('a');
        link.download = filename;
        link.href = this.canvas.toDataURL();
        link.click();
    }
    
    /**
     * 重置视图
     */
    resetView() {
        this.coordSystem.setView(-10, 10, -10, 10);
        this.draw();
    }
    
    /**
     * 自适应缩放
     */
    autoScale() {
        const allPoints = [];
        
        // 收集所有函数的点
        this.functions.forEach(funcObj => {
            const step = (this.coordSystem.xMax - this.coordSystem.xMin) / 100;
            for (let x = this.coordSystem.xMin; x <= this.coordSystem.xMax; x += step) {
                const y = funcObj.func(x);
                if (!isNaN(y) && isFinite(y)) {
                    allPoints.push({ x, y });
                }
            }
        });
        
        // 收集所有标注点
        this.points.forEach(point => {
            allPoints.push(point);
        });
        
        if (allPoints.length > 0) {
            this.coordSystem.autoScale(allPoints, 0.1);
            this.draw();
        }
    }
}

// 导出模块
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { GraphEngine };
}
