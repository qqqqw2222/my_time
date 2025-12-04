// 获取DOM元素
const daysCountEl = document.getElementById('daysCount');
const startDateEl = document.getElementById('startDate');
const todayDateEl = document.getElementById('todayDate');
const loveDateInput = document.getElementById('loveDateInput');
const saveDateBtn = document.getElementById('saveDateBtn');
const setupBox = document.getElementById('setupBox');

// 纪念日在 localStorage 中的存储键名
const STORAGE_KEY = 'ourLoveStartDate';

// 页面加载时立即执行
document.addEventListener('DOMContentLoaded', function() {
    // 1. 先设置今天的日期显示
    const today = new Date();
    todayDateEl.textContent = formatDateForDisplay(today);

    // 2. 尝试从本地读取保存的纪念日
    const savedDate = localStorage.getItem(STORAGE_KEY);

    if (savedDate) {
        // 如果已有保存的日期，直接计算并显示
        const startDate = new Date(savedDate);
        updateDisplay(startDate);
        // 隐藏设置框
        setupBox.style.display = 'none';
    } else {
        // 如果没有保存过，显示设置框
        // 将输入框默认值设为今天（方便选择）
        loveDateInput.valueAsDate = today;
        setupBox.style.display = 'block';
    }
});

// 为“保存”按钮添加点击事件
saveDateBtn.addEventListener('click', function() {
    const selectedDate = loveDateInput.value;

    if (!selectedDate) {
        alert('请先选择一个日期哦！');
        return;
    }

    // 保存到本地存储
    localStorage.setItem(STORAGE_KEY, selectedDate);

    // 重新计算并显示
    const startDate = new Date(selectedDate);
    updateDisplay(startDate);

    // 隐藏设置框
    setupBox.style.display = 'none';

    // 给一个成功反馈
    alert('纪念日保存成功！💖 以后每次打开都会自动计算天数。');
});

// 核心函数：更新所有显示
function updateDisplay(startDate) {
    // 计算天数差
    const days = calculateDays(startDate);

    // 更新天数显示（使用动态增长效果）
    animateNumber(daysCountEl, days);

    // 更新纪念日日期显示
    startDateEl.textContent = formatDateForDisplay(startDate);
}

// 核心函数：计算从开始日期到今天的天数
function calculateDays(startDate) {
    const today = new Date();
    // 将时间都归零到午夜，只计算纯日期差
    const start = new Date(startDate.getFullYear(), startDate.getMonth(), startDate.getDate());
    const end = new Date(today.getFullYear(), today.getMonth(), today.getDate());

    // 计算毫秒差并转换为天数
    const timeDiff = end.getTime() - start.getTime();
    const dayDiff = Math.floor(timeDiff / (1000 * 60 * 60 * 24));

    // 确保至少是第1天（如果是同一天）
    return Math.max(1, dayDiff);
}

// 格式化日期为中文显示（如：2023年8月4日）
function formatDateForDisplay(date) {
    const year = date.getFullYear();
    const month = date.getMonth() + 1; // 月份从0开始
    const day = date.getDate();
    return `${year}年${month}月${day}日`;
}

// 简单的数字增长动画
function animateNumber(element, targetNumber) {
    let current = 0;
    const increment = targetNumber > 100 ? Math.ceil(targetNumber / 50) : 1;
    const stepTime = targetNumber > 100 ? 10 : 20;

    const timer = setInterval(() => {
        current += increment;
        if (current >= targetNumber) {
            current = targetNumber;
            clearInterval(timer);
        }
        element.textContent = current.toLocaleString(); // 添加千位分隔符
    }, stepTime);
}

// 可选：每天午夜自动刷新天数（当页面一直打开时）
setInterval(() => {
    const savedDate = localStorage.getItem(STORAGE_KEY);
    if (savedDate) {
        const startDate = new Date(savedDate);
        const today = new Date();
        todayDateEl.textContent = formatDateForDisplay(today);
        
        const days = calculateDays(startDate);
        daysCountEl.textContent = days.toLocaleString();
    }
}, 60000); // 每分钟检查一次（用于处理跨天）