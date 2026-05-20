/* ============================================================
   宙斯盾反作弊 — Shared JavaScript
   AEGIS Anti-Cheat Platform
   ============================================================ */

/* ----- Project Switcher Config ----- */
var projConfig = {
  gac: {
    name:'电脑查验', decoL:'ANTI-CHEAT SYSTEM', decoR:'FAIR PLAY GUARDIAN',
    heroTag:'专业反作弊服务',
    heroTitle:'让每一局都<br/><span class="accent">经得起检验</span>',
    heroDesc:'面向陪玩店与电竞俱乐部的远程查挂服务——专人远程连接设备，逐项排查作弊痕迹，出具可追溯的检测报告。',
    heroBtns:'<button class="btn btn-primary" onclick="openBookingModal()">预约检测</button><a class="btn btn-outline-light" href="query.html">结果查询</a>',
    heroCard: function(){
      return '<div class="hero-glow"></div>'+
        '<div class="cert-card"><div class="cert-shine"></div>'+
        '<div class="cert-header"><div class="cert-title">宙斯盾反作弊检测报告</div><div class="cert-subtitle">AEGIS Anti-Cheat Inspection Certificate</div></div>'+
        '<div class="cert-result">✓ 未检出作弊痕迹</div>'+
        '<div class="cert-body">'+
        [['昵称','宙斯盾用户'],['微信号','AEGIS_ANTICHEAT'],['检测游戏','三角洲行动'],['检测时间','2025-10-01 10:00']].map(function(r){return '<div class="cert-row"><span class="cert-label">'+r[0]+'</span><span class="cert-val">'+r[1]+'</span></div>';}).join('')+
        '<div class="cert-divider"></div>'+
        [['操作系统','Windows 11 Pro 24H2'],['CPU','i7-13700K'],['GPU','RTX 4070 Ti Super'],['主板','ASUS ROG STRIX Z790-A']].map(function(r){return '<div class="cert-row"><span class="cert-label">'+r[0]+'</span><span class="cert-val">'+r[1]+'</span></div>';}).join('')+
        '</div><div class="cert-footer"><div class="cert-id">NO. AEGISDEMO00001</div>'+
        '<div class="cert-seal"><svg height="48" viewBox="0 0 100 100" width="48"><circle cx="50" cy="50" fill="none" opacity=".75" r="46" stroke="#0071e3" stroke-width="3"/><circle cx="50" cy="50" fill="none" opacity=".4" r="38" stroke="#0071e3" stroke-width="1"/><text fill="#0071e3" font-size="11" font-weight="700" opacity=".8" text-anchor="middle" x="50" y="36">宙斯盾</text><text fill="#0071e3" font-size="14" font-weight="700" opacity=".85" text-anchor="middle" x="50" y="52">认证</text><text fill="#0071e3" font-size="7" opacity=".6" text-anchor="middle" x="50" y="66">CERTIFIED</text></svg></div></div></div>';
    }
  },
  optimize: {
    name:'电脑优化', decoL:'PC OPTIMIZATION', decoR:'PERFORMANCE BOOST',
    heroTag:'专业系统与游戏优化',
    heroTitle:'系统更轻快<br/><span class="accent">游戏更顺帧</span>',
    heroDesc:'同一套优化思路，覆盖两条主线：日常侧重清理冗余、启动项、驱动与电源策略；游戏侧重帧率、输入延迟与稳定性。',
    heroBtns:'<span class="btn btn-coming-soon">敬请期待</span>',
    heroCard: function(){
      var sb='<div class="opt-sidebar">'+
        '<div class="opt-sb-item active" data-page="0" onclick="switchOptPage(0)">⚡</div>'+
        '<div class="opt-sb-item" data-page="1" onclick="switchOptPage(1)">🎮</div>'+
        '<div class="opt-sb-item" data-page="2" onclick="switchOptPage(2)">🎚</div>'+
        '<div class="opt-sb-item" data-page="3" onclick="switchOptPage(3)">💻</div></div>';
      var p0='<div class="opt-page active" data-page="0"><div class="opt-tasks-hd">优化任务 <span class="badge">6 / 8 完成</span></div>'+
        '<div class="task-item"><div class="task-icon green">✓</div><div class="task-info"><div class="task-name">系统垃圾清理</div><div class="task-desc">临时文件 / 缓存 / 日志 — 释放 2.4 GB</div></div><span class="task-status done">已完成</span></div>'+
        '<div class="task-item"><div class="task-icon green">✓</div><div class="task-info"><div class="task-name">启动项精简</div><div class="task-desc">禁用 12 项非必要自启程序</div></div><span class="task-status done">已完成</span></div>'+
        '<div class="task-item"><div class="task-icon green">✓</div><div class="task-info"><div class="task-name">电源策略调优</div><div class="task-desc">切换至高性能方案 + 核心调度</div></div><span class="task-status done">已完成</span></div>'+
        '<div class="task-item"><div class="task-icon blue">↻</div><div class="task-info"><div class="task-name">显卡驱动更新</div><div class="task-desc">NVIDIA 576.40 → 576.80 WHQL</div></div><span class="task-status running">进行中</span></div>'+
        '<div class="task-item"><div class="task-icon orange">◷</div><div class="task-info"><div class="task-name">游戏模式配置</div><div class="task-desc">输入延迟优化 / 帧率稳定策略</div></div><span class="task-status pending">等待中</span></div>'+
        '<div class="task-item"><div class="task-icon purple">⬡</div><div class="task-info"><div class="task-name">内存释放与优化</div><div class="task-desc">Standby 清理 / 工作集整理</div></div><span class="task-status pending">等待中</span></div>'+
        '</div><div class="opt-dash"><div class="score-card"><div class="score-ring"><svg viewBox="0 0 72 72"><circle class="ring-bg" cx="36" cy="36" r="32"/><circle class="ring-fg" cx="36" cy="36" r="32"/></svg><div class="score-num"><strong>85</strong><small>综合评分</small></div></div><span class="score-label">系统状态良好</span></div>'+
        '<div class="mini-cards"><div class="mini-card"><div class="mini-card-icon" style="color:#22c55e">⬡</div><div class="mini-card-val">23%</div><div class="mini-card-label">CPU</div></div><div class="mini-card"><div class="mini-card-icon" style="color:#f59e0b">⬡</div><div class="mini-card-val">61%</div><div class="mini-card-label">内存</div></div><div class="mini-card"><div class="mini-card-icon" style="color:#22c55e">🌡</div><div class="mini-card-val">41°C</div><div class="mini-card-label">温度</div></div><div class="mini-card"><div class="mini-card-icon" style="color:#3b82f6">⚡</div><div class="mini-card-val">8.2s</div><div class="mini-card-label">启动</div></div></div>'+
        '<div class="opt-progress-card"><div class="opt-progress-hd"><span>磁盘 C:</span><strong>68% 已用</strong></div><div class="progress-bar"><div class="progress-fill blue" style="width:68%"></div></div></div>'+
        '<div class="opt-progress-card"><div class="opt-progress-hd"><span>优化进度</span><strong>75%</strong></div><div class="progress-bar"><div class="progress-fill green" style="width:75%"></div></div></div></div></div>';
      var p1='<div class="opt-page" data-page="1"><div class="opt-tasks-hd" style="padding:0 0 4px">选择游戏 <span class="badge">针对性优化</span></div>'+
        '<div class="game-item"><div class="game-icon" style="background:rgba(239,68,68,.12);color:#ef4444">🎯</div><div class="game-info"><div class="game-name">三角洲行动</div><div class="game-desc">帧率锁定 / 输入延迟优化</div></div><span class="game-btn done">✓ 已优化</span></div>'+
        '<div class="game-item"><div class="game-icon" style="background:rgba(59,130,246,.12);color:#3b82f6">🔫</div><div class="game-info"><div class="game-name">CS2</div><div class="game-desc">启动参数 / 网络优化</div></div><span class="game-btn go">一键优化</span></div>'+
        '<div class="game-item"><div class="game-icon" style="background:rgba(168,85,247,.12);color:#a855f7">💎</div><div class="game-info"><div class="game-name">VALORANT</div><div class="game-desc">Vanguard 兼容 / 低延迟</div></div><span class="game-btn go">一键优化</span></div>'+
        '</div><div class="opt-dash"><div class="opt-progress-card"><div class="opt-progress-hd"><span>GPU 利用率</span><strong>78%</strong></div><div class="progress-bar"><div class="progress-fill blue" style="width:78%"></div></div></div></div></div>';
      var p2='<div class="opt-page" data-page="2"><div class="opt-tasks-hd" style="padding:0 0 4px">自选优化项 <span class="badge">勾选需要的项目</span></div>'+
        '<div class="chk-item checked" onclick="this.classList.toggle(\'checked\')"><div class="chk-box">✓</div><span>清理系统临时文件与缓存</span><span class="chk-tag safe">推荐</span></div>'+
        '<div class="chk-item checked" onclick="this.classList.toggle(\'checked\')"><div class="chk-box">✓</div><span>禁用非必要启动项</span><span class="chk-tag safe">推荐</span></div>'+
        '<div class="chk-item checked" onclick="this.classList.toggle(\'checked\')"><div class="chk-box">✓</div><span>切换高性能电源方案</span><span class="chk-tag safe">推荐</span></div>'+
        '<div class="chk-item" onclick="this.classList.toggle(\'checked\')"><div class="chk-box">✓</div><span>关闭 Windows 视觉特效</span><span class="chk-tag safe">安全</span></div>'+
        '<div class="chk-item" onclick="this.classList.toggle(\'checked\')"><div class="chk-box">✓</div><span>网络 TCP/IP 协议栈调优</span><span class="chk-tag warn">谨慎</span></div>'+
        '</div><div class="opt-dash"><button style="width:100%;padding:8px;font-size:10px;border-radius:8px;background:#0071e3;color:#fff;border:none;cursor:pointer">⚡ 执行选中优化</button></div></div>';
      var p3='<div class="opt-page" data-page="3"><div class="opt-tasks-hd" style="padding:0 0 4px">预制系统镜像 <span class="badge">即装即用</span></div>'+
        '<div class="sys-card"><div class="sys-card-hd"><div class="sys-card-icon" style="background:rgba(59,130,246,.12);color:#3b82f6">💿</div><div><div class="sys-card-title">宙斯盾竞技系统 · 精简版</div><div class="sys-card-desc">基于 Win11 24H2 LTSC — 极致精简</div></div></div><div style="font-size:9px;color:#8b949e">大小 4.2 GB · 启动 ≈ 6s</div><button class="sys-card-btn primary">远程部署</button></div>'+
        '<div class="sys-card"><div class="sys-card-hd"><div class="sys-card-icon" style="background:rgba(34,197,94,.12);color:#22c55e">💿</div><div><div class="sys-card-title">宙斯盾竞技系统 · 标准版</div><div class="sys-card-desc">基于 Win11 24H2 — 平衡日用与游戏</div></div></div><div style="font-size:9px;color:#8b949e">大小 6.8 GB · 启动 ≈ 7s</div><button class="sys-card-btn primary">远程部署</button></div>'+
        '<div class="sys-card"><div class="sys-card-hd"><div class="sys-card-icon" style="background:rgba(168,85,247,.12);color:#a855f7">💿</div><div><div class="sys-card-title">宙斯盾竞技系统 · 旗舰版</div><div class="sys-card-desc">基于 Win11 24H2 — 全驱动预集成</div></div></div><div style="font-size:9px;color:#8b949e">大小 9.1 GB · 启动 ≈ 7s</div><button class="sys-card-btn ghost">即将上线</button></div>'+
        '</div><div class="opt-dash"><div class="opt-progress-card"><div class="opt-progress-hd"><span>磁盘可用</span><strong>186 GB</strong></div><div class="progress-bar"><div class="progress-fill green" style="width:62%"></div></div></div></div></div>';
      var bt='<div class="opt-bottombar"><span class="live-dot"></span><span>实时监控中</span><span style="margin-left:auto">CPU 41°C &nbsp;|&nbsp; GPU 52°C &nbsp;|&nbsp; 风扇 1200 RPM</span></div>';
      return '<div class="monitor"><div class="monitor-bezel"><div class="monitor-screen"><div class="opt-ui">'+sb+'<div class="opt-main"><div class="opt-topbar"><span>宙斯盾设备优化</span></div>'+p0+p1+p2+p3+bt+'</div></div></div></div><div class="monitor-neck"></div><div class="monitor-base"></div></div>';
    }
  },
  'club-order': {
    name:'店铺报单', decoL:'CLUB MANAGEMENT', decoR:'ORDER TRACKING',
    heroTag:'俱乐部运营管理',
    heroTitle:'高效报单<br/><span class="accent">一键管理</span>',
    heroDesc:'为电竞俱乐部打造的报单管理平台——陪玩报单、业绩统计、订单追踪、结算对账，让俱乐部运营更高效透明。',
    heroBtns:'<span class="btn btn-coming-soon">敬请期待</span>',
    heroCard: function(){
      return '<div class="order-card"><div class="order-hd"><div class="order-title">宙斯盾订单报单</div><div class="order-subtitle">AEGIS Club Order Report</div></div>'+
        '<div class="order-status-bar completed">✓ 已完成</div>'+
        '<div class="order-section"><div class="order-section-title">老板信息</div>'+
        '<div class="order-row"><span class="order-label">姓名</span><span class="order-val">张总</span></div>'+
        '<div class="order-row"><span class="order-label">游戏 ID</span><span class="order-val">ZhangBoss#8866</span></div></div>'+
        '<div class="order-divider"></div>'+
        '<div class="order-section"><div class="order-section-title">打手信息</div>'+
        '<div class="order-players">'+
        '<div class="order-player-card"><div class="order-player-role">打手 A</div><div class="order-player-name">小明</div><div class="order-player-game">XiaoM_Pro#CN1</div></div>'+
        '<div class="order-player-card"><div class="order-player-role">打手 B</div><div class="order-player-name">阿杰</div><div class="order-player-game">AJie_Elite#2077</div></div>'+
        '</div></div>'+
        '<div class="order-divider"></div>'+
        '<div class="order-section"><div class="order-section-title">订单详情</div>'+
        '<div class="order-row"><span class="order-label">类型</span><span class="order-val">BingGO小游戏</span></div>'+
        '<div class="order-row"><span class="order-label">金额</span><span class="order-val" style="color:#34c759;font-weight:700">888R</span></div></div>'+
        '<div class="order-footer"><div class="order-id">NO. ORD25120300001</div></div></div>';
    }
  },
  'club-game': {
    name:'店铺游戏', decoL:'CLUB ENTERTAINMENT', decoR:'FUN & REWARDS',
    heroTag:'趣味互动平台',
    heroTitle:'俱乐部专属<br/><span class="accent">趣味小游戏</span>',
    heroDesc:'为俱乐部成员打造的互动娱乐平台——幸运转盘、积分竞猜、每日签到、排行挑战，增强俱乐部凝聚力与活跃度。',
    heroBtns:'<span class="btn btn-coming-soon">敬请期待</span>',
    heroCard: function(){
      var games=[{icon:'🎰',name:'幸运转盘',desc:'每日免费抽奖，赢取积分和优惠券',players:'1.2k 参与',color:'#ef4444'},{icon:'🎲',name:'积分竞猜',desc:'竞猜赛事结果，赢取双倍积分',players:'856 参与',color:'#8b5cf6'},{icon:'✅',name:'每日签到',desc:'连续签到获取丰厚奖励',players:'2.1k 参与',color:'#22c55e'},{icon:'🏆',name:'排行挑战',desc:'周榜月榜，争夺荣誉称号',players:'634 参与',color:'#f59e0b'}];
      return '<div class="hero-glow"></div><div class="proj-card"><div class="proj-card-header">🎮 热门游戏</div><div class="proj-game-grid">'+games.map(function(g){return '<div class="proj-game-item"><div class="proj-game-icon" style="background:'+g.color+'15;color:'+g.color+'">'+g.icon+'</div><div class="proj-game-info"><div class="proj-game-name">'+g.name+'</div><div class="proj-game-desc">'+g.desc+'</div></div><div class="proj-game-players">'+g.players+'</div></div>';}).join('')+'</div></div>';
    }
  }
};

/* ----- Monitor Ticker ----- */
var monTick=null;
function startMonTicker(){
  if(monTick)clearInterval(monTick);
  monTick=setInterval(function(){
    var el=document.querySelector('.opt-bottombar');
    if(!el||!el.offsetParent)return clearInterval(monTick);
    var spans=el.querySelectorAll('span');
    if(spans.length<3)return;
    var cpuT=38+Math.floor(Math.random()*8),gpuT=48+Math.floor(Math.random()*9),fan=1100+Math.floor(Math.random()*200);
    spans[spans.length-1].innerHTML='CPU '+cpuT+'°C &nbsp;|&nbsp; GPU '+gpuT+'°C &nbsp;|&nbsp; 风扇 '+fan+' RPM';
    var mc=document.querySelectorAll('.mini-card-val');
    if(mc.length>=3){mc[0].textContent=(18+Math.floor(Math.random()*15))+'%';mc[1].textContent=(55+Math.floor(Math.random()*14))+'%';mc[2].textContent=cpuT+'°C'}
  },3000+Math.floor(Math.random()*2000));
}

/* ----- Opt Page Switcher ----- */
function switchOptPage(idx){
  var bs=document.querySelectorAll('.opt-sb-item'),ps=document.querySelectorAll('.opt-page');
  bs.forEach(function(b){b.classList.remove('active')});
  ps.forEach(function(p){p.classList.remove('active','fade-in')});
  if(bs[idx])bs[idx].classList.add('active');
  var t=ps[idx];if(t){t.classList.add('active');void t.offsetWidth;t.classList.add('fade-in');}
}

/* ----- Project Switcher ----- */
function switchProject(el){
  document.querySelectorAll('.proj-btn').forEach(function(t){t.classList.remove('active')});
  el.classList.add('active');
  var proj=el.getAttribute('data-proj'), cfg=projConfig[proj];
  if(!cfg)return;
  var ht=document.getElementById('heroText');
  if(!ht)return;
  ht.style.opacity='0';ht.style.transform='translateY(12px)';
  setTimeout(function(){
    ht.innerHTML='<div class="proj-bar" id="projGrid">'+Array.from(document.querySelectorAll('.proj-btn')).map(function(b){return b.outerHTML}).join('')+'</div>'+
      '<div class="hero-tag"><span class="tag-dot"></span>'+cfg.heroTag+'</div>'+
      '<h1>'+cfg.heroTitle+'</h1><p>'+cfg.heroDesc+'</p>'+
      '<div class="hero-btns">'+cfg.heroBtns+'</div>';
    ht.style.opacity='1';ht.style.transform='translateY(0)';
  },200);
  var hv=document.getElementById('heroVisual');
  if(!hv)return;
  hv.style.opacity='0';hv.style.transform='translateY(12px)';
  setTimeout(function(){
    hv.innerHTML=cfg.heroCard();
    hv.style.opacity='1';hv.style.transform='translateY(0)';
    if(proj==='optimize')setTimeout(startMonTicker,500);
    else{if(monTick)clearInterval(monTick)}
  },250);
  var dl=document.getElementById('heroDecoL'),dr=document.getElementById('heroDecoR');
  if(dl)dl.textContent=cfg.decoL;
  if(dr)dr.textContent=cfg.decoR;
  document.title=cfg.name+' — 宙斯盾反作弊';
}

/* ----- Mobile Menu ----- */
function toggleMobileMenu(){document.getElementById('mobileMenu').classList.toggle('open')}

/* ----- Booking Modal ----- */
var currentStep=0, selectedSvc=null, selectedSvcName='';
var uploadedImages=[[],[],[],[]];
var selectedTimeSlot='', selectedDay=0;

function openBookingModal(){
  var overlay=document.getElementById('bookingOverlay');
  if(!overlay)return;
  overlay.classList.add('open');document.body.style.overflow='hidden';
  initTimeSlots();updateBookingPreview();goStep(0);
}

function closeBookingModal(){
  var overlay=document.getElementById('bookingOverlay');
  if(!overlay)return;
  overlay.classList.remove('open');document.body.style.overflow='';
  currentStep=0;resetBookingSteps();
  document.getElementById('successOverlay')&&document.getElementById('successOverlay').classList.remove('show');
  if(document.getElementById('panel3'))document.getElementById('panel3').style.display='';
  if(document.getElementById('summaryContent'))document.getElementById('summaryContent').style.display='';
  var cardTitle=document.querySelector('#panel3 .card-title');if(cardTitle)cardTitle.style.display='';
  var btnRow=document.querySelector('#panel3 .btn-row');if(btnRow)btnRow.style.display='';
}

function goStep(step){
  document.querySelectorAll('.bk-panel').forEach(function(p){p.classList.remove('active')});
  var panel=document.getElementById('panel'+step);if(panel)panel.classList.add('active');
  currentStep=step;updateBookingSteps();updateBookingPreview();
  if(step===2)updatePayAmount();
  if(step===3)updateSummary();
  var main=document.getElementById('bkMain');if(main)main.scrollTop=0;
}

function updateBookingSteps(){
  var dots=document.querySelectorAll('#bkSteps .step-dot'),lines=document.querySelectorAll('#bkSteps .step-line');
  dots.forEach(function(d,i){
    d.classList.remove('active','done');
    if(i<currentStep)d.classList.add('done');
    if(i===currentStep)d.classList.add('active');
  });
  lines.forEach(function(l,i){l.classList.toggle('done',i<currentStep)});
}

function resetBookingSteps(){currentStep=0;updateBookingSteps()}

/* ----- Time Slots ----- */
function initTimeSlots(){
  var daysEl=document.getElementById('tsDays'),gridEl=document.getElementById('tsGrid');
  if(!daysEl||!gridEl)return;
  var days=['今天','明天','后天'];
  daysEl.innerHTML=days.map(function(d,i){return '<div class="ts-day'+(i===0?' active':'')+'" onclick="selectDay(this,'+i+')">'+d+'</div>'}).join('');
  var slots=['09:00-10:00','10:00-11:00','11:00-12:00','14:00-15:00','15:00-16:00','16:00-17:00','17:00-18:00','19:00-20:00','20:00-21:00'];
  gridEl.innerHTML=slots.map(function(s){return '<div class="ts-slot" onclick="selectTimeSlot(this,\''+s+'\')">'+s+'</div>'}).join('');
}

function selectDay(el,day){selectedDay=day;document.querySelectorAll('.ts-day').forEach(function(d){d.classList.remove('active')});el.classList.add('active');selectedTimeSlot='';document.querySelectorAll('.ts-slot').forEach(function(s){s.classList.remove('active')});updateBookingPreview()}
function selectTimeSlot(el,slot){document.querySelectorAll('.ts-slot').forEach(function(s){s.classList.remove('active')});el.classList.add('active');selectedTimeSlot=slot;var ti=document.getElementById('bookingTime');if(ti)ti.value=slot;updateBookingPreview();validateStep1()}

/* ----- Service Select ----- */
function toggleSvcDropdown(){var dd=document.getElementById('svcDropdown');if(dd)dd.classList.toggle('open')}
function selectService(id,name){selectedSvc=id;selectedSvcName=name;var tr=document.getElementById('svcTrigger');if(tr)tr.textContent=name;var dd=document.getElementById('svcDropdown');if(dd)dd.classList.remove('open');updateBookingPreview();validateStep1()}

/* ----- Club Search ----- */
var clubs=['星辰电竞俱乐部','巅峰电竞','王者俱乐部','荣耀电竞馆','极速电竞','战神俱乐部','超级玩伴','银河电竞','龙腾电竞','凤凰社'];
function filterClubs(){
  var q=(document.getElementById('clubSearchInput')||{}).value||'',dd=document.getElementById('clubDropdown');
  if(!dd)return;
  var filtered=clubs.filter(function(c){return c.toLowerCase().includes(q.toLowerCase())});
  dd.innerHTML=filtered.map(function(c){return '<div class="dropdown-item" onclick="selectClub(\''+c+'\')">'+c+'</div>'}).join('');
  dd.classList.add('open');
}
function selectClub(name){document.getElementById('clubSearchInput').value=name;document.getElementById('clubId').value=name;document.getElementById('clubDropdown').classList.remove('open');updateBookingPreview();validateStep1()}
function showClubDropdown(){filterClubs()}

/* ----- Close dropdowns on outside click ----- */
document.addEventListener('click',function(e){
  if(!e.target.closest('.dropdown-wrap')){var dd=document.getElementById('svcDropdown');if(dd)dd.classList.remove('open');var cd=document.getElementById('clubDropdown');if(cd)cd.classList.remove('open')}
});

/* ----- Validation ----- */
function validateStep1(){
  var btn=document.getElementById('btn1next');
  if(!btn)return;
  var wechat=document.getElementById('wechatId'),club=document.getElementById('clubId');
  btn.disabled=!(wechat&&wechat.value.trim()&&club&&club.value&&selectedSvc&&selectedTimeSlot);
}

function validateStep2(){
  var btn=document.getElementById('btn2next');
  if(!btn)return;
  btn.disabled=!uploadedImages.some(function(a){return a.length>0});
}

/* ----- Upload ----- */
var uploadMode='pc';
function switchUploadMode(mode,btn){
  uploadMode=mode;
  document.querySelectorAll('.upload-tab').forEach(function(t){t.classList.remove('active')});
  if(btn)btn.classList.add('active');
  var pcEl=document.getElementById('uploadModePc'),phEl=document.getElementById('uploadModePhone');
  if(pcEl){pcEl.classList.toggle('visible',mode==='pc');pcEl.classList.toggle('hidden',mode!=='pc')}
  if(phEl){phEl.classList.toggle('visible',mode==='phone');phEl.classList.toggle('hidden',mode!=='phone')}
  if(mode==='phone')generateQR();
}

function handleUpload(idx,input){
  var files=input.files;
  for(var i=0;i<files.length;i++){
    var file=files[i];
    if(!file.type.startsWith('image/'))continue;
    var reader=new FileReader();
    reader.onload=(function(idx,file){return function(e){
      uploadedImages[idx].push({name:file.name,data:e.target.result});
      updateUploadBox(idx);updateBookingPreview();validateStep2();
    }})(idx,file);
    reader.readAsDataURL(file);
  }
}

function updateUploadBox(idx){
  var box=document.getElementById('uploadBox'+idx);
  if(!box)return;
  var imgs=uploadedImages[idx];
  if(imgs.length>0){
    var img=box.querySelector('img');
    if(!img){img=document.createElement('img');box.appendChild(img)}
    img.src=imgs[imgs.length-1].data;
    box.classList.add('has-image');
  }else{box.classList.remove('has-image');var ei=box.querySelector('img');if(ei)ei.remove()}
}

function removeImage(idx){uploadedImages[idx]=[];updateUploadBox(idx);updateBookingPreview();validateStep2()}

function openImageManager(idx){
  var overlay=document.getElementById('imgManagerOverlay'),content=document.getElementById('imgManagerContent');
  if(!overlay||!content)return;
  var imgs=uploadedImages[idx];
  content.innerHTML='<h3>管理图片 - '+(idx+1)+'号位 ('+imgs.length+'张)</h3><div class="img-manager-grid">'+
    imgs.map(function(img,i){return '<div class="img-manager-item"><img src="'+img.data+'"/><span>'+img.name+'</span><button class="btn btn-danger btn-sm" onclick="deleteManagedImage('+idx+','+i+')">删除</button></div>'}).join('')+
    '</div><button class="btn btn-secondary" style="margin-top:12px;width:100%;justify-content:center" onclick="closeImageManager()">关闭</button>';
  overlay.classList.add('open');
}

function closeImageManager(){var o=document.getElementById('imgManagerOverlay');if(o)o.classList.remove('open')}

function deleteManagedImage(idx,i){uploadedImages[idx].splice(i,1);updateUploadBox(idx);updateBookingPreview();validateStep2();openImageManager(idx)}

/* ----- QR ----- */
function generateQR(){
  var box=document.getElementById('qrCodeBox');
  if(box)box.innerHTML='<div style="width:150px;height:150px;background:#000;border-radius:12px;display:flex;align-items:center;justify-content:center;color:#fff;font-size:12px;text-align:center;padding:16px">QR Code<br/>扫码上传</div>';
}
function refreshQRSession(){generateQR();toastMsg('二维码已刷新')}

/* ----- Payment ----- */
function selectPayMethod(el){
  document.querySelectorAll('.pay-card').forEach(function(c){c.classList.remove('selected')});
  if(el)el.classList.add('selected');
  validatePayCode();
}

function validatePayCode(){
  var code=document.getElementById('payCode'),btn=document.getElementById('btn3next');
  if(btn)btn.disabled=!(code&&code.value.length===16);
}
document.addEventListener('input',function(e){if(e.target&&e.target.id==='payCode')validatePayCode()});

function updatePayAmount(){
  var prices={basic:'¥199',deep:'¥399',club:'¥999/月',optimize:'¥99'};
  var el=document.getElementById('payAmountText');
  if(el)el.textContent='检测费用：'+(prices[selectedSvc]||'待选择')+' （支付码验证后确认）';
}

/* ----- Summary & Submit ----- */
function updateSummary(){
  var content=document.getElementById('summaryContent');
  if(!content)return;
  var d=['今天','明天','后天'][selectedDay]||'';
  var n=document.getElementById('nickname'),w=document.getElementById('wechatId'),c=document.getElementById('contactInfo'),cl=document.getElementById('clubId');
  content.innerHTML='<div class="field"><label>称呼</label><div style="padding:8px 0">'+(n?n.value||'—':'—')+'</div></div>'+
    '<div class="field"><label>微信账号</label><div style="padding:8px 0">'+(w?w.value||'—':'—')+'</div></div>'+
    '<div class="field"><label>联系方式</label><div style="padding:8px 0">'+(c?c.value||'—':'—')+'</div></div>'+
    '<div class="field"><label>俱乐部</label><div style="padding:8px 0">'+(cl?cl.value||'—':'—')+'</div></div>'+
    '<div class="field"><label>服务类型</label><div style="padding:8px 0">'+selectedSvcName+'</div></div>'+
    '<div class="field"><label>预约时段</label><div style="padding:8px 0">'+d+' '+selectedTimeSlot+'</div></div>';
}

function submitBooking(){
  var code='AEG'+Date.now().toString(36).toUpperCase()+Math.random().toString(36).substring(2,6).toUpperCase();
  var el=document.getElementById('successOrderCode');if(el)el.textContent=code;
  var panel3=document.getElementById('panel3');
  if(panel3){
    var ct=panel3.querySelector('.card-title');if(ct)ct.style.display='none';
    var sc=document.getElementById('summaryContent');if(sc)sc.style.display='none';
    var br=panel3.querySelector('.btn-row');if(br)br.style.display='none';
  }
  var so=document.getElementById('successOverlay');if(so)so.classList.add('show');

  // Save to localStorage for admin demo
  var bookings=JSON.parse(localStorage.getItem('aegis_bookings')||'[]');
  bookings.push({
    id:code,
    nickname:(document.getElementById('nickname')||{}).value||'',
    wechat:(document.getElementById('wechatId')||{}).value||'',
    contact:(document.getElementById('contactInfo')||{}).value||'',
    club:(document.getElementById('clubId')||{}).value||'',
    service:selectedSvcName,
    time:selectedTimeSlot,
    day:['今天','明天','后天'][selectedDay],
    status:'待处理',
    createdAt:new Date().toISOString()
  });
  localStorage.setItem('aegis_bookings',JSON.stringify(bookings));
}

/* ----- Update Preview Sidebar ----- */
function updateBookingPreview(){
  var n=document.getElementById('nickname'),w=document.getElementById('wechatId'),c=document.getElementById('contactInfo'),cl=document.getElementById('clubId');
  var pv=function(id,val){var el=document.getElementById(id);if(el){el.textContent=val||'未填写';el.classList.toggle('empty',!val)}};
  pv('pvNick',n?n.value:'');
  pv('pvWechat',w?w.value:'');
  pv('pvContact',c?c.value:'');
  pv('pvClub',cl?cl.value:'');
  pv('pvSvc',selectedSvcName);
  var d=selectedTimeSlot?(['今天','明天','后天'][selectedDay]+' '+selectedTimeSlot):'';
  pv('pvTime',d);
  for(var i=0;i<4;i++){
    var el=document.getElementById('pvImg'+i);
    if(!el)continue;
    if(uploadedImages[i].length>0){
      var img=el.querySelector('img');
      if(!img){img=document.createElement('img');el.appendChild(img)}
      img.src=uploadedImages[i][uploadedImages[i].length-1].data;
      var ph=el.querySelector('.pv-ph');if(ph)ph.style.display='none';
    }else{var ei2=el.querySelector('img');if(ei2)ei2.remove();var ph2=el.querySelector('.pv-ph');if(ph2)ph2.style.display=''}
  }
}

/* ----- Toast ----- */
function toastMsg(msg,type){
  var t=document.getElementById('toast');
  if(!t)return;
  t.textContent=msg;t.className='toast '+(type||'')+' show';
  setTimeout(function(){t.classList.remove('show')},2500);
}

/* ----- Scroll Animations ----- */
function initScrollAnimations(){
  var observer=new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting)entry.target.classList.add('visible');
    });
  },{threshold:0.15});
  document.querySelectorAll('.fade-up,.fade-left,.fade-right,.zoom-in').forEach(function(el){observer.observe(el)});
}

/* ----- Stats Counter ----- */
function initStatsCounter(){
  var observed=false;
  var bar=document.querySelector('.stats-bar');
  if(!bar)return;
  var observer=new IntersectionObserver(function(entries){
    if(entries[0].isIntersecting&&!observed){
      observed=true;
      document.querySelectorAll('.stat-num').forEach(function(el){
        var target=parseInt(el.getAttribute('data-target')),suffix=el.getAttribute('data-suffix')||'',duration=2000;
        var startTime=null;
        function animate(ts){
          if(!startTime)startTime=ts;
          var progress=Math.min((ts-startTime)/duration,1);
          var eased=1-Math.pow(1-progress,3);
          el.textContent=Math.floor(target*eased)+suffix;
          if(progress<1)requestAnimationFrame(animate);
        }
        requestAnimationFrame(animate);
      });
    }
  },{threshold:0.3});
  observer.observe(bar);
}

/* ----- Nav Scroll Effect ----- */
function initNavScroll(){
  var nav=document.querySelector('.nav');
  if(!nav)return;
  window.addEventListener('scroll',function(){
    nav.classList.toggle('scrolled',window.scrollY>50);
  });
}

/* ----- Keyboard ----- */
document.addEventListener('keydown',function(e){
  var overlay=document.getElementById('bookingOverlay');
  if(e.key==='Escape'&&overlay&&overlay.classList.contains('open'))closeBookingModal();
});

/* ----- Init ----- */
document.addEventListener('DOMContentLoaded',function(){
  initScrollAnimations();
  initStatsCounter();
  initNavScroll();
  if(typeof initTimeSlots==='function')initTimeSlots();
});
