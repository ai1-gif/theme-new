/**
 * WBC247 终极防冲突 JS (Auto-Scanner Version) + Sidebar Toggle
 * 无论 HTML 是直接写死还是 Fetch 异步加载，都能自动识别并启动动画，且互不干扰。
 */

// ================================================================
//  1. 全局数据池 (彻底解决 ReferenceError)
// ================================================================
const wordList = [
    "Diamond", "Victory", "Freedom", "Shadow", "Hunter",
    "Dragon", "Spirit", "Cosmos", "Master", "Player",
    "Winner", "Golden", "Silver", "Crypto", "Strike",
    "Fortune", "Breeze", "Velvet", "Summit", "Legend",
    "Thunder", "Phoenix", "Empire", "Castle", "Knight",
    "Warrior", "Magic", "Power", "Energy", "Force",
    "Storm", "Ocean", "River", "Forest", "Winter",
    "Summer", "Spring", "Autumn", "Night", "Dream",
    "Vision", "Secret", "Mystery", "Galaxy", "Planet"
];
const gameList = ["벳이스트", "파워볼", "바카라", "슬롯", "블랙잭", "룰렛"];

// ================================================================
//  2. 独立模块封装 (各自为战，互不牵连)
// ================================================================

// [模块 A]：底部横向实时出金
function initHorizontalWithdrawal() {
    const track = document.getElementById('withdrawalTrack');
    if (!track || track.dataset.init === 'true') return;
    track.dataset.init = 'true';

    function getWithdrawalName() {
        const word = wordList[Math.floor(Math.random() * wordList.length)];
        return word.length <= 3 ? "***" : word.slice(0, -3) + "***";
    }
    function getWithdrawalAmount() {
        const num = Math.floor(Math.random() * (5000000 - 10000 + 1)) + 10000;
        return num.toLocaleString() + "원";
    }
    function createNewCard() {
        const div = document.createElement('div');
        div.className = 'withdrawal-card';
        div.innerHTML = `
            <img src="assets/img/withdrawal/Pic1.svg" class="withdrawal-avatar" alt="Avatar">
            <span class="withdrawal-name">${getWithdrawalName()}</span>
            <span class="withdrawal-amount">${getWithdrawalAmount()}</span>
        `;
        return div;
    }
    setInterval(() => {
        const moveDistance = 280;
        track.style.transition = "transform 0.5s ease-in-out";
        track.style.transform = `translateX(-${moveDistance}px)`;
        setTimeout(() => {
            track.style.transition = "none";
            track.style.transform = "translateX(0)";
            if (track.firstElementChild) track.firstElementChild.remove();
            track.appendChild(createNewCard());
        }, 500);
    }, 5000);
}

// [模块 B]：中间金卡翻转特效
function initWinnerCardFlip() {
    const winnerCardBox = document.querySelector('.winner-card-box');
    const winnerContent = document.querySelector('.winner-inner-content');
    if (!winnerCardBox || !winnerContent || winnerCardBox.dataset.init === 'true') return;
    winnerCardBox.dataset.init = 'true';

    const heroNames = ["석양공주님", "승리의여신", "행운의주인", "대박인생", "골든핑거"];
    const heroGames = ["버추얼 잉글랜드", "프라그마틱 슬롯", "에볼루션 바카라", "파워볼 엔트리"];

    function triggerFlip() {
        winnerCardBox.classList.add('flipping-out');
        setTimeout(() => {
            const nameEl = winnerContent.querySelector('.winner-name');
            const mainAmtEl = winnerContent.querySelector('.winner-amount-main');
            if (nameEl) nameEl.textContent = heroNames[Math.floor(Math.random() * heroNames.length)];
            if (mainAmtEl) mainAmtEl.textContent = (Math.floor(Math.random() * 89000000000) + 10000000000).toLocaleString() + "원";

            winnerCardBox.classList.remove('flipping-out');
            winnerCardBox.classList.add('flipping-in-start');
            void winnerCardBox.offsetWidth;
            winnerCardBox.classList.remove('flipping-in-start');

            setTimeout(() => {
                winnerCardBox.classList.add('shining');
                setTimeout(() => winnerCardBox.classList.remove('shining'), 800);
            }, 300);
        }, 600);
    }

    function startHeroLoop() {
        setTimeout(() => {
            triggerFlip();
            startHeroLoop();
        }, Math.floor(Math.random() * (6000 - 2500 + 1)) + 2500);
    }
    startHeroLoop();
}

// [模块 C]：侧边栏实时出金 (以前消失的那个)
function initSidebarWithdraw() {
    const sidebarTrack = document.getElementById('sidebarWithdrawTrack');
    if (!sidebarTrack || sidebarTrack.dataset.init === 'true') return;
    sidebarTrack.dataset.init = 'true';

    function createSidebarItemHTML() {
        const word = wordList[Math.floor(Math.random() * wordList.length)];
        const name = word.length <= 3 ? "***" : word.slice(0, -3) + "***";
        const amt = (Math.floor(Math.random() * (5000000 - 10000 + 1)) + 10000).toLocaleString() + "원";
        const time = String(Math.floor(Math.random() * 24)).padStart(2, '0') + ":" + String(Math.floor(Math.random() * 60)).padStart(2, '0');

        return `
            <div class="withdraw-item">
                <div class="withdraw-avatar-wrap">
                    <img src="assets/img/icons/nav/nav-user.svg" class="withdraw-avatar-img" alt="User">
                </div>
                <div class="withdraw-info">
                    <span class="withdraw-user">${name}</span>
                    <span class="withdraw-time">${time}</span>
                    <span class="withdraw-amount">${amt}</span>
                </div>
            </div>
        `;
    }

    let content = '';
    for (let i = 0; i < 5; i++) content += createSidebarItemHTML();
    sidebarTrack.innerHTML = content;

    setInterval(() => {
        const firstItem = sidebarTrack.firstElementChild;
        if (!firstItem) return;
        const moveHeight = firstItem.offsetHeight + 16;
        sidebarTrack.style.transition = "transform 0.5s ease-in-out";
        sidebarTrack.style.transform = `translateY(-${moveHeight}px)`;

        setTimeout(() => {
            sidebarTrack.style.transition = "none";
            sidebarTrack.style.transform = "translateY(0)";
            sidebarTrack.appendChild(firstItem);
        }, 500);
    }, 5000);
}

// [模块 D]：侧边栏高额中奖 (以前消失的另一个)
function initRankTrack() {
    const rankTrack = document.getElementById('rankTrack');
    if (!rankTrack || rankTrack.dataset.init === 'true') return;
    rankTrack.dataset.init = 'true';

    function createWinnerCardHTML() {
        const word = wordList[Math.floor(Math.random() * wordList.length)];
        const name = word.length <= 4 ? word + "****1" : word.slice(0, -4) + "****1";
        const amt = (Math.floor(Math.random() * (50000000 - 10000 + 1)) + 10000).toLocaleString() + "원";
        const game = gameList[Math.floor(Math.random() * gameList.length)];
        const img = `assets/img/games/ranking/game${Math.floor(Math.random() * 3) + 1}.svg`;
        const odds = (Math.random() * 1 + 1).toFixed(2) + " 배당";

        return `
            <div class="rank-item">
                <div class="rank-top">
                    <img src="${img}" class="rank-img">
                    <div class="rank-info">
                        <span class="rank-game">${game}</span>
                        <span class="rank-user">${name}</span>
                    </div>
                </div>
                <div class="rank-bottom">
                    <span class="rank-odds">${odds}</span>
                    <span class="rank-amount">${amt}</span>
                </div>
            </div>
        `;
    }

    function updateCardData(cardElement) {
        const word = wordList[Math.floor(Math.random() * wordList.length)];
        cardElement.querySelector('.rank-user').textContent = word.length <= 4 ? word + "****1" : word.slice(0, -4) + "****1";
        cardElement.querySelector('.rank-amount').textContent = (Math.floor(Math.random() * (50000000 - 10000 + 1)) + 10000).toLocaleString() + "원";
        cardElement.querySelector('.rank-game').textContent = gameList[Math.floor(Math.random() * gameList.length)];
        cardElement.querySelector('.rank-odds').textContent = (Math.random() * 1 + 1).toFixed(2) + " 배당";
        cardElement.querySelector('.rank-img').src = `assets/img/games/ranking/game${Math.floor(Math.random() * 3) + 1}.svg`;
    }

    let htmlStr = '';
    for (let i = 0; i < 4; i++) htmlStr += createWinnerCardHTML();
    rankTrack.innerHTML = htmlStr;

    function scrollRankUp() {
        const firstItem = rankTrack.firstElementChild;
        const nextItem = rankTrack.lastElementChild;
        if (!firstItem || !nextItem) return;

        updateCardData(nextItem);
        nextItem.classList.remove('flashing');

        const moveHeight = firstItem.offsetHeight + 16;
        rankTrack.style.transition = "transform 0.5s ease-in-out";
        rankTrack.style.transform = `translateY(-${moveHeight}px)`;

        setTimeout(() => {
            rankTrack.style.transition = "none";
            rankTrack.style.transform = "translateY(0)";
            nextItem.classList.add('flashing');
            rankTrack.appendChild(firstItem);
            startRandomScrollLoop();
        }, 500);
    }

    function startRandomScrollLoop() {
        setTimeout(scrollRankUp, Math.floor(Math.random() * (6000 - 3000 + 1)) + 3000);
    }
    startRandomScrollLoop();
}

// [模块 E]：PC端侧边栏折叠交互 (Hamburger Toggle)
function initSidebarToggle() {
    const sidebarToggleBtn = document.querySelector('.sidebar-toggle');
    // 如果按钮存在，且尚未绑定事件，则绑定
    if (sidebarToggleBtn && sidebarToggleBtn.dataset.bound !== 'true') {
        sidebarToggleBtn.addEventListener('click', () => {
            document.body.classList.toggle('sidebar-collapsed');
        });
        sidebarToggleBtn.dataset.bound = 'true';
    }
}

// ================================================================
//  3. 终极启动器 (自动扫描 + 轮询，无视任何异步和先后顺序)
// ================================================================
function scanAndInitAll() {
    initHorizontalWithdrawal();
    initWinnerCardFlip();
    initSidebarWithdraw();
    initRankTrack();
    initSidebarToggle(); // 添加折叠按钮的初始化
}

// 第一波启动：页面DOM加载完立刻试一次
document.addEventListener('DOMContentLoaded', scanAndInitAll);

// 第二波启动：开启“狗皮膏药”扫描模式（每500毫秒扫一次，持续5秒）。
// 专治 fetch 异步加载慢、图片加载卡顿导致的找不到 ID 问题！
const scanner = setInterval(scanAndInitAll, 500);
setTimeout(() => { clearInterval(scanner); }, 5000);