document.querySelector('.nav-btn[data-target="workerSection"]')?.remove();
document.querySelector('.nav-btn[data-target="prepSection"]')?.remove();
document.querySelector('#workerSection')?.remove();
document.querySelector('#prepSection')?.remove();
document.querySelector('#workerSearch')?.remove();

const navButtons = document.querySelectorAll('.nav-btn');
const pageSections = document.querySelectorAll('[data-page-section]');
const dayTabs = document.querySelectorAll('.day-tab');
const dayPanels = document.querySelectorAll('[data-day-panel]');
const filterNames = ['政彥', '威廷', '典儒', '黃嶸', 'Melody', '朗敬', 'Willy', '卉庭', '珈薇', '羿文', '煜頡', '濬祺', '冠瑜', '程翔'];
let activeNameFilter = '';

const nameFilter = document.createElement('div');
nameFilter.className = 'name-filter';
nameFilter.setAttribute('aria-label', '依工人姓名篩選工作');
nameFilter.innerHTML = '<span class="name-filter-label">依姓名篩選工作</span><div class="name-filter-buttons"></div><button class="name-filter-clear" type="button">清除</button>';
const nameFilterButtons = nameFilter.querySelector('.name-filter-buttons');
filterNames.forEach((name) => {
  const button = document.createElement('button');
  button.className = 'name-filter-button';
  button.type = 'button';
  button.textContent = name;
  button.setAttribute('aria-pressed', 'false');
  button.addEventListener('click', () => setNameFilter(activeNameFilter === name ? '' : name));
  nameFilterButtons.append(button);
});
const lazyButton = document.createElement('button');
lazyButton.className = 'name-filter-button lazy-filter-button';
lazyButton.type = 'button';
lazyButton.textContent = '迷ㄆㄥˊ';
lazyButton.setAttribute('aria-pressed', 'false');
nameFilterButtons.append(lazyButton);
nameFilter.querySelector('.name-filter-clear').addEventListener('click', () => setNameFilter(''));
document.querySelector('#dayTabs')?.insertAdjacentElement('afterend', nameFilter);
const lazyPanel = document.createElement('div');
lazyPanel.className = 'lazy-filter-message';
lazyPanel.hidden = true;
lazyPanel.innerHTML = '<div class="lazy-message-content"><strong>當然是負責偷懶</strong><button class="lazy-return-button" type="button">按我回去工作</button></div>';
nameFilter.insertAdjacentElement('afterend', lazyPanel);
lazyButton.addEventListener('click', () => {
  const activate = !lazyButton.classList.contains('active');
  lazyButton.classList.toggle('active', activate);
  lazyButton.setAttribute('aria-pressed', String(activate));
  lazyPanel.hidden = !activate;
});
lazyPanel.addEventListener('click', () => {
  lazyPanel.hidden = true;
  lazyButton.classList.remove('active');
  lazyButton.setAttribute('aria-pressed', 'false');
});
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && !lazyPanel.hidden) lazyPanel.click();
});
const workerButtons = document.querySelectorAll('.worker-btn');
const workerPanels = document.querySelectorAll('[data-worker-panel]');
const search = document.querySelector('#workerSearch');

const workerAssignments = {
  '卉庭': {
    1: [['08:00–08:45', '報到、紀念品發放'], ['08:45–09:00', '協助處理遲到者'], ['09:00–10:00', '協助準備茶點'], ['11:30 起', '協助放午餐標示（葷素、過敏原）']],
    2: [['08:15–09:00', '樓梯引導來賓至報到桌'], ['09:00–10:00', '協助準備茶點']],
    3: [['全天', '依現場安排協助報到、場務與茶點']]
  },
  '典儒': {
    1: [['08:00–09:00', '報到與開幕拍照；協助轉向 Banner，拍完轉回'], ['09:00–12:10', 'Keynote、平行場次與講者合照紀錄'], ['13:00–13:50', '海報場拍照紀錄'], ['14:00–15:40', '平行場次拍照紀錄']],
    2: [['09:00–10:00', 'Keynote II 拍照'], ['10:30–12:10', '平行場次拍照'], ['13:00–13:50', '海報場拍照紀錄'], ['14:00–15:00', 'Keynote III 拍照'], ['15:10–17:55', '平行場次拍照']],
    3: [['09:00–10:00', 'Keynote IV 拍照'], ['10:30–12:10', 'Special Event 與平行場次拍照'], ['13:00–13:50', '海報場拍照紀錄'], ['14:00–16:45', '平行場次拍照']]
  },
  '旻芃': { 1: [['全天', '工頭']], 2: [['全天', '工頭']], 3: [['全天', '工頭']] },
  '冠瑜': {
    1: [['08:00–08:45', '樓梯引導來賓至報到桌'], ['09:00–10:00', 'B113-2 設備與線上簡報測試'], ['13:00–13:50', '與朗敬清潔 B113-2']],
    2: [['08:15–09:00', '與朗敬確認 B113-2 設備'], ['09:00–10:00', '與朗敬確認 B113-2 電腦、簡報、音訊'], ['13:00–13:50', '與朗敬清潔 B113-2']],
    3: [['09:00–10:00', '與朗敬佈置 B113-2、搬桌並放置垃圾桶與回收桶'], ['13:00–13:50', '與朗敬清潔 B113-2']]
  },
  '威廷': {
    1: [['08:00–08:45', '一樓大門引導來賓入場；08:45 後回樓下'], ['09:00–10:00', 'Keynote QA 遞麥克風'], ['15:40–16:40', '與朗敬收拾 B113-2；提醒與會者集合並帶隊搭車']],
    2: [['08:15–09:00', '樓梯引導來賓至報到桌'], ['09:00–10:00', 'Keynote II QA 遞麥克風']],
    3: [['08:15–09:00', '與羿文檢查第一會議室設備及線上簡報'], ['09:00–10:00', '與羿文佈置第一會議室、搬桌並放置垃圾桶與回收桶'], ['13:00–13:50', '與羿文清潔第一會議室'], ['16:50 後', '協助收拾 B1 會議室垃圾、恢復環境']]
  },
  '政彥': {
    1: [['09:00–10:00', 'Keynote QA 遞麥克風']],
    2: [['08:15–09:00', '與 Annamarie、珈薇協助報到及發放紀念品'], ['09:00–10:00', 'Keynote II QA 遞麥克風']],
    3: [['09:00–10:00', 'Keynote IV QA 遞麥克風'], ['15:30–16:45', '取下 B1 會議室外 agenda、收海報架及桌子，整理第二會議室與 B114'], ['16:50 後', '協助收拾 B1 會議室垃圾、恢復環境']]
  },
  '珈薇': {
    1: [['08:00–08:45', '報到、紀念品發放；08:40 入國際會議廳轉向 Banner'], ['09:00–10:00', '協助準備茶點'], ['13:00–13:50', '與旻芃整理午餐垃圾'], ['14:00–15:40', '協助準備茶點、收好海報架'], ['15:40–16:40', '與 Willy 收拾國際會議廳；提醒與會者集合並帶隊搭車']],
    2: [['08:15–09:00', '與 Annamarie、政彥協助報到及發放紀念品'], ['09:00–10:00', '協助準備茶點'], ['13:00–13:50', '與旻芃整理午餐垃圾'], ['14:00–15:00', '檢查 B1 空間清潔狀況']],
    3: [['13:00–13:50', '檢查 B1 空間；協助處理 JWLLP 與海報時段的動線']]
  },
  '羿文': {
    1: [['08:00–08:45', '一樓大門引導來賓入場；08:45 後回樓下'], ['09:00–10:00', '與 Melody 測試第一會議室及 Google Meet'], ['13:00–13:50', '與 Melody 清潔第一會議室']],
    2: [],
    3: [['08:15–09:00', '與威廷檢查第一會議室設備及線上簡報'], ['09:00–10:00', '與威廷佈置第一會議室、搬桌並放置垃圾桶與回收桶'], ['13:00–13:50', '與威廷清潔第一會議室'], ['16:50 後', '協助收拾 B1 會議室垃圾、恢復環境']]
  },
  '朗敬': {
    1: [['08:00–08:45', '樓梯引導來賓至報到桌'], ['09:00–10:00', '與冠瑜測試 B113-2 電腦、簡報、音訊及線上會議'], ['13:00–13:50', '與濬祺清潔 B113-2'], ['15:40–16:40', '與威廷收拾 B113-2；提醒與會者集合並帶隊搭車']],
    2: [['08:15–09:00', '與冠瑜確認 B113-2 設備'], ['09:00–10:00', '與冠瑜確認 B113-2 電腦、簡報、音訊'], ['13:00–13:50', '與冠瑜清潔 B113-2']],
    3: [['09:00–10:00', '與冠瑜佈置 B113-2、搬桌並放置垃圾桶與回收桶'], ['13:00–13:50', '與冠瑜清潔 B113-2']]
  },
  '程翔': {
    1: [['13:00–13:50', '與煜頡清潔第二會議室、B114'], ['13:50–14:00', '協助撤海報及標籤、整理海報架'], ['15:40–16:40', '與濬祺收拾第二會議室、B114，檢查物品與窗戶；協助收茶點']],
    2: [['08:15–09:00', '與煜頡至樓上會議室佈置桌椅與垃圾回收桶'], ['10:30–12:10', '與煜頡、旻芃拿便當並分放、標示葷素與過敏原'], ['13:00–13:50', '與煜頡、濬祺清潔第二會議室、B114']],
    3: [['10:30–12:10', '與煜頡、旻芃拿便當並分放、標示葷素與過敏原；留意 337 便當需求'], ['14:00–15:15', 'Keynote QA 遞麥克風'], ['15:30–16:45', '收回未發完的紀念品及物資至 339-1 或實驗室']]
  },
  '黃嶸': {
    1: [['08:00–08:45', '報到、紀念品發放'], ['09:00–10:00', '與羿文測試第一會議室及 Google Meet'], ['11:30 起', '協助放午餐標示（葷素、過敏原）'], ['13:00–13:50', '依現場安排協助 B1 場地清潔']],
    2: [['08:15–09:00', '與 Melody 確認第一會議室設備及 Google Meet'], ['09:00–10:00', '與 Melody 確認第一會議室電腦、簡報、音訊及 Google Meet'], ['13:00–13:50', '與 Melody 清潔第一會議室'], ['14:00–15:00', '與 Melody 確認第一會議室設備']],
    3: []
  },
  '煜頡': {
    1: [['08:00–08:45', '樓梯引導來賓至報到桌；08:40 入國際會議廳轉向 Banner'], ['09:00–10:00', '協助準備茶點'], ['10:30–12:10', '與濬祺、旻芃拿便當；協助放午餐標示'], ['13:00–13:50', '與程翔清潔第二會議室、B114'], ['13:50–14:00', '協助撤海報及標籤、整理海報架'], ['15:40–16:40', '與濬祺、程翔協助收茶點及垃圾']],
    2: [['08:15–09:00', '與程翔至樓上會議室佈置桌椅與垃圾回收桶'], ['10:30–12:10', '與程翔、旻芃拿便當並分放、標示葷素與過敏原'], ['13:00–13:50', '與濬祺清潔第二會議室、B114'], ['14:00–15:00', 'Keynote III QA 遞麥克風；與濬祺收海報、海報架']],
    3: [['08:00–09:00', '協助樓上開門，09:00 後下樓；與濬祺準備茶點'], ['10:30–12:10', '與程翔、旻芃拿便當並分放、標示葷素與過敏原；留意 337 便當需求'], ['13:00–13:50', '與濬祺清潔第二會議室、B114'], ['13:50–14:00', '與濬祺撤海報及標籤、整理海報架'], ['15:30–16:45', '與濬祺協助收茶點、架子及 JWLLP 海報架、高腳桌']]
  },
  '濬祺': {
    1: [['08:00–08:45', '樓梯引導來賓至報到桌；08:40 入國際會議廳轉向 Banner'], ['08:00–08:45', '負責報到、紀念品發放'], ['09:00–10:00', '協助準備茶點'], ['10:30–12:10', '與煜頡、旻芃拿便當'], ['13:00–13:50', '與朗敬清潔 B113-2'], ['13:50–14:00', '協助撤海報及標籤、整理海報架'], ['15:40–16:40', '與程翔收拾第二會議室、B114；協助收茶點及垃圾']],
    2: [['08:00–10:00', '與旻芃測試國際會議廳設備、Google Meet、麥克風、投影片及影片'], ['10:30–12:10', '協助海報架佈置'], ['13:00–13:50', '與煜頡清潔第二會議室、B114'], ['13:50–14:00', '與煜頡收海報、海報架'], ['14:00–15:00', 'Keynote III QA 遞麥克風']],
    3: [['08:00–09:00', '與煜頡協助開門；09:00 後下樓'], ['09:00–10:00', '與煜頡協助準備茶點'], ['10:30–12:10', '協助海報架佈置'], ['13:00–13:50', '與煜頡清潔第二會議室、B114'], ['13:50–14:00', '與煜頡撤海報及標籤、整理海報架'], ['15:30–16:45', '與煜頡協助收茶點、架子及 JWLLP 海報架、高腳桌']]
  },
  'Annamarie': { 1: [['全天', '工頭']], 2: [['全天', '工頭']], 3: [['全天', '工頭']] },
  'Melody': {
    1: [['09:00–10:00', '與羿文測試第一會議室及 Google Meet'], ['13:00–13:50', '與羿文清潔第一會議室'], ['15:40–16:40', '與羿文收拾第一會議室']],
    2: [['08:15–10:00', '與黃嶸確認第一會議室設備及 Google Meet'], ['13:00–13:50', '與黃嶸清潔第一會議室'], ['14:00–15:00', '與黃嶸確認第一會議室設備']],
    3: []
  },
  'Willy': {
    1: [['08:45–10:00', '開幕及 Keynote 技術支援；協助 Banner 轉向'], ['10:30–12:10', '國際會議廳平行場次技術支援'], ['14:00–15:40', '國際會議廳平行場次技術支援'], ['15:40–16:40', '與珈薇收拾國際會議廳；提醒與會者集合並帶隊搭車']],
    2: [['10:30–12:10', '國際會議廳平行場次技術支援'], ['13:50–15:00', 'Keynote III 技術支援；與旻芃準備國際會議廳下午線上簡報'], ['15:10–17:55', '國際會議廳平行場次技術支援及結束廣播']],
    3: [['08:00–09:00', '與旻芃測試國際會議廳設備及 Closing 簡報'], ['09:00–10:00', 'Keynote IV 技術支援'], ['10:30–12:10', 'Special Event 技術支援'], ['13:20 起', '與旻芃準備 JWLLP Keynote 與口頭發表；提供技術支援'], ['15:30–16:45', '國際會議廳平行場次技術支援'], ['16:45–17:20', '廣播引導 B1 與 JWLLP 參加者進入 Closing']]
  }
};

function showPage(target) {
  navButtons.forEach((button) => button.classList.toggle('active', button.dataset.target === target));
  pageSections.forEach((section) => { section.hidden = section.dataset.pageSection !== target; });
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function showDay(day) {
  dayTabs.forEach((tab) => tab.classList.toggle('active', tab.dataset.day === day));
  dayPanels.forEach((panel) => {
    panel.hidden = panel.dataset.dayPanel !== day;
    panel.classList.toggle('active', panel.dataset.dayPanel === day);
  });
}

function setNameFilter(name) {
  activeNameFilter = name;
  nameFilter.querySelectorAll('.name-filter-button').forEach((button) => {
    const selected = button.textContent === name;
    button.classList.toggle('active', selected);
    button.setAttribute('aria-pressed', String(selected));
  });

  document.querySelectorAll('.detail-box').forEach((box) => {
    box.querySelectorAll('mark.worker-highlight').forEach((mark) => mark.replaceWith(document.createTextNode(mark.textContent)));
    box.normalize();
    const matches = !name || box.textContent.includes(name);
    box.hidden = !matches;
    if (!name || !matches) return;

    const walker = document.createTreeWalker(box, NodeFilter.SHOW_TEXT);
    const textNodes = [];
    while (walker.nextNode()) textNodes.push(walker.currentNode);
    textNodes.forEach((node) => {
      if (!node.nodeValue.includes(name)) return;
      const parts = node.nodeValue.split(name);
      const fragment = document.createDocumentFragment();
      parts.forEach((part, index) => {
        if (part) fragment.append(document.createTextNode(part));
        if (index < parts.length - 1) {
          const mark = document.createElement('mark');
          mark.className = 'worker-highlight';
          mark.textContent = name;
          fragment.append(mark);
        }
      });
      node.replaceWith(fragment);
    });
  });

  document.querySelectorAll('.event').forEach((event) => {
    const boxes = [...event.querySelectorAll('.detail-box')];
    event.hidden = Boolean(name) && (boxes.length === 0 || boxes.every((box) => box.hidden));
  });
}

function showWorker(name) {
  workerButtons.forEach((button) => button.classList.toggle('selected', button.dataset.worker === name));
  workerPanels.forEach((panel) => {
    const selected = panel.dataset.workerPanel === name;
    panel.hidden = !selected;
    if (!selected) return;
    const assignments = workerAssignments[name] || {};
    if (name === '旻芃' || name === 'Annamarie') {
      panel.innerHTML = '<h3>' + name + '</h3><div class="task"><div class="task-work">工頭</div></div>';
      return;
    }
    const categories = ['會議前', '上午會議', '午餐', '海報時間', '下午會議', '下午會議後'];
    const grouped = Object.fromEntries(categories.map((category) => [category, []]));
    Object.entries(assignments).forEach(([day, tasks]) => {
      tasks.forEach(([time, work]) => {
        const match = time.match(/(\d{1,2}):(\d{2})/);
        const hour = match ? Number(match[1]) : 0;
        const minute = match ? Number(match[2]) : 0;
        let category = '會議前';
        if (hour >= 17 && (hour > 17 || minute >= 20)) category = '下午會議後';
        else if (hour >= 14) category = '下午會議';
        else if (hour === 13) category = '海報時間';
        else if (hour === 12) category = '午餐';
        else if (hour >= 9) category = '上午會議';
        grouped[category].push('<div class="task"><div class="task-meta">Day ' + day + '</div><div class="task-work">' + work + '</div></div>');
      });
    });
    const groups = categories.map((category) =>
      '<div class="task-group"><h4>' + category + '</h4>' + (grouped[category].join('') || '<div class="task"><div class="task-work"></div></div>') + '</div>'
    ).join('');
    panel.innerHTML = '<h3>' + name + '</h3>' + groups;
  });
}

function filterWorkers(query) {
  const normalized = query.trim().toLowerCase();
  const visible = [];
  workerPanels.forEach((panel) => {
    const name = panel.dataset.workerPanel;
    const assignmentText = JSON.stringify(workerAssignments[name] || {}).toLowerCase();
    const matches = !normalized || (name + assignmentText).includes(normalized);
    const button = document.querySelector('[data-worker="' + CSS.escape(name) + '"]');
    if (button) button.hidden = !matches;
    if (matches) visible.push(name);
    panel.hidden = !matches && panel.dataset.workerPanel !== document.querySelector('.worker-btn.selected')?.dataset.worker;
  });
  const selected = document.querySelector('.worker-btn.selected')?.dataset.worker;
  if (!visible.includes(selected)) showWorker(visible[0] || '');
}

dayTabs.forEach((tab) => tab.addEventListener('click', () => showDay(tab.dataset.day)));
workerButtons.forEach((button) => button.addEventListener('click', () => showWorker(button.dataset.worker)));
search?.addEventListener('input', () => filterWorkers(search.value));
navButtons.forEach((button) => button.addEventListener('click', () => showPage(button.dataset.target)));
showPage('timelineSection');
showDay('1');
setNameFilter('');
showWorker(workerButtons[0]?.dataset.worker || '');
