/* ============================================================
   宙斯盾反作弊 — Admin Panel JavaScript
   AEGIS Anti-Cheat Admin Dashboard
   Data stored in localStorage for demo purposes
   ============================================================ */

/* ----- Auth ----- */
var ADMIN_CRED = {username:'admin',password:'admin123'};

function checkAuth(){
  var session=localStorage.getItem('aegis_admin_session');
  if(!session&&!window.location.pathname.includes('login.html')){
    window.location.href='login.html';
  }
}

function doLogin(){
  var u=document.getElementById('username'),p=document.getElementById('password'),err=document.getElementById('loginError');
  if(u.value===ADMIN_CRED.username&&p.value===ADMIN_CRED.password){
    localStorage.setItem('aegis_admin_session',JSON.stringify({user:u.value,time:Date.now()}));
    window.location.href='index.html';
  }else{
    err.textContent='用户名或密码错误';
    err.classList.add('show');
  }
}

function doLogout(){
  localStorage.removeItem('aegis_admin_session');
  window.location.href='login.html';
}

/* ----- Mock Data Init ----- */
function initMockData(){
  if(!localStorage.getItem('aegis_orders')){
    var orders=[
      {id:'AEG20260501001',nickname:'张玩家',wechat:'Zhang_Pro',club:'星辰电竞俱乐部',service:'深度查挂 - ¥399',time:'2026-05-15 10:00',status:'completed',result:'未检出作弊痕迹',handler:'李工',date:'2026-05-15'},
      {id:'AEG20260502002',nickname:'王玩家',wechat:'Wang_King',club:'巅峰电竞',service:'基础查挂 - ¥199',time:'2026-05-16 14:00',status:'completed',result:'未检出作弊痕迹',handler:'王工',date:'2026-05-16'},
      {id:'AEG20260503003',nickname:'赵玩家',wechat:'Zhao_Elite',club:'王者俱乐部',service:'深度查挂 - ¥399',time:'2026-05-17 09:00',status:'processing',result:'',handler:'李工',date:'2026-05-17'},
      {id:'AEG20260504004',nickname:'刘玩家',wechat:'Liu_Pro',club:'荣耀电竞馆',service:'俱乐部套餐 - ¥999/月',time:'2026-05-18 11:00',status:'pending',result:'',handler:'',date:'2026-05-18'},
      {id:'AEG20260505005',nickname:'陈玩家',wechat:'Chen_GG',club:'极速电竞',service:'电脑优化 - ¥99',time:'2026-05-18 15:00',status:'completed',result:'优化完成',handler:'张工',date:'2026-05-18'},
      {id:'AEG20260506006',nickname:'孙玩家',wechat:'Sun_MVP',club:'战神俱乐部',service:'基础查挂 - ¥199',time:'2026-05-19 08:00',status:'pending',result:'',handler:'',date:'2026-05-19'},
      {id:'AEG20260507007',nickname:'周玩家',wechat:'Zhou_Top',club:'超级玩伴',service:'深度查挂 - ¥399',time:'2026-05-19 10:00',status:'completed',result:'检测到可疑进程',handler:'赵工',date:'2026-05-19'},
      {id:'AEG20260508008',nickname:'吴玩家',wechat:'Wu_Star',club:'银河电竞',service:'基础查挂 - ¥199',time:'2026-05-20 13:00',status:'processing',result:'',handler:'王工',date:'2026-05-20'},
      {id:'AEG20260509009',nickname:'郑玩家',wechat:'Zheng_Ace',club:'龙腾电竞',service:'深度查挂 - ¥399',time:'2026-05-20 16:00',status:'pending',result:'',handler:'',date:'2026-05-20'},
      {id:'AEG20260510010',nickname:'马玩家',wechat:'Ma_Legend',club:'凤凰社',service:'俱乐部套餐 - ¥999/月',time:'2026-05-20 09:00',status:'completed',result:'未检出作弊痕迹',handler:'李工',date:'2026-05-20'},
      {id:'AEG20260511011',nickname:'黄玩家',wechat:'Huang_Pro',club:'星辰电竞俱乐部',service:'电脑优化 - ¥99',time:'2026-05-19 14:00',status:'cancelled',result:'',handler:'',date:'2026-05-19'},
      {id:'AEG20260512012',nickname:'林玩家',wechat:'Lin_King',club:'巅峰电竞',service:'基础查挂 - ¥199',time:'2026-05-18 09:00',status:'completed',result:'未检出作弊痕迹',handler:'张工',date:'2026-05-18'}
    ];
    localStorage.setItem('aegis_orders',JSON.stringify(orders));
  }

  if(!localStorage.getItem('aegis_clubs')){
    var clubs=[{id:1,name:'星辰电竞俱乐部',contact:'张经理',phone:'13800001001',members:45,joined:'2025-01-15',status:'active'},{id:2,name:'巅峰电竞',contact:'李经理',phone:'13800001002',members:32,joined:'2025-03-20',status:'active'},{id:3,name:'王者俱乐部',contact:'王经理',phone:'13800001003',members:28,joined:'2025-06-10',status:'active'},{id:4,name:'荣耀电竞馆',contact:'赵经理',phone:'13800001004',members:56,joined:'2024-11-05',status:'active'},{id:5,name:'极速电竞',contact:'陈经理',phone:'13800001005',members:18,joined:'2025-08-01',status:'inactive'},{id:6,name:'战神俱乐部',contact:'孙经理',phone:'13800001006',members:39,joined:'2025-02-14',status:'active'},{id:7,name:'超级玩伴',contact:'周经理',phone:'13800001007',members:22,joined:'2025-09-01',status:'active'},{id:8,name:'银河电竞',contact:'吴经理',phone:'13800001008',members:41,joined:'2025-04-20',status:'active'}];
    localStorage.setItem('aegis_clubs',JSON.stringify(clubs));
  }

  if(!localStorage.getItem('aegis_reports')){
    var reports=[{id:'RPT20260501001',orderId:'AEG20260501001',nickname:'张玩家',club:'星辰电竞俱乐部',service:'深度查挂',result:'未检出作弊痕迹',handler:'李工',date:'2026-05-15',summary:'经逐项排查，未发现外挂程序、可疑驱动及异常进程。设备硬件指纹已存档。'},{id:'RPT20260502002',orderId:'AEG20260502002',nickname:'王玩家',club:'巅峰电竞',service:'基础查挂',result:'未检出作弊痕迹',handler:'王工',date:'2026-05-16',summary:'进程与驱动扫描通过，外挂特征库匹配无命中。'},{id:'RPT20260505005',orderId:'AEG20260505005',nickname:'陈玩家',club:'极速电竞',service:'电脑优化',result:'优化完成',handler:'张工',date:'2026-05-18',summary:'清理临时文件2.4GB，禁用12项启动项，切换高性能电源方案，更新显卡驱动。系统评分从72提升至85。'},{id:'RPT20260507007',orderId:'AEG20260507007',nickname:'周玩家',club:'超级玩伴',service:'深度查挂',result:'检测到可疑进程',handler:'赵工',date:'2026-05-19',summary:'在系统进程扫描中发现1个可疑注入进程(unknown_injector.dll)，建议进一步人工审核。'},{id:'RPT20260512012',orderId:'AEG20260512012',nickname:'林玩家',club:'巅峰电竞',service:'基础查挂',result:'未检出作弊痕迹',handler:'张工',date:'2026-05-18',summary:'全部检查项通过，未发现作弊行为。'}];
    localStorage.setItem('aegis_reports',JSON.stringify(reports));
  }
}

/* ----- Helpers ----- */
function getOrders(){return JSON.parse(localStorage.getItem('aegis_orders')||'[]')}
function saveOrders(data){localStorage.setItem('aegis_orders',JSON.stringify(data))}
function getClubs(){return JSON.parse(localStorage.getItem('aegis_clubs')||'[]')}
function saveClubs(data){localStorage.setItem('aegis_clubs',JSON.stringify(data))}
function getReports(){return JSON.parse(localStorage.getItem('aegis_reports')||'[]')}
function saveReports(data){localStorage.setItem('aegis_reports',JSON.stringify(data))}

function formatDate(d){return d?d.split('T')[0]:''}

/* ===== Dashboard ===== */
function renderDashboard(){
  var orders=getOrders(),clubs=getClubs(),reports=getReports();
  var totalOrders=orders.length;
  var pendingOrders=orders.filter(function(o){return o.status==='pending'}).length;
  var completedOrders=orders.filter(function(o){return o.status==='completed'}).length;
  var activeClubs=clubs.filter(function(c){return c.status==='active'}).length;
  var cleanReports=reports.filter(function(r){return r.result.includes('未检出')||r.result.includes('优化')}).length;
  var flaggedReports=reports.filter(function(r){return r.result.includes('可疑')}).length;
  var totalRevenue=orders.filter(function(o){return o.status==='completed'}).reduce(function(s,o){
    var p=o.service;if(p.includes('199'))return s+199;if(p.includes('399'))return s+399;if(p.includes('999'))return s+999;if(p.includes('99'))return s+99;return s;
  },0);

  var statsHtml=
    '<div class="stat-card fade-up"><div class="stat-card-info"><h4>总订单数</h4><div class="stat-card-val">'+totalOrders+'</div><div class="stat-card-change up">↑ 12% 较上月</div></div><div class="stat-card-icon blue">📋</div></div>'+
    '<div class="stat-card fade-up"><div class="stat-card-info"><h4>待处理</h4><div class="stat-card-val">'+pendingOrders+'</div><div class="stat-card-change">需要处理</div></div><div class="stat-card-icon orange">⏳</div></div>'+
    '<div class="stat-card fade-up"><div class="stat-card-info"><h4>已完成</h4><div class="stat-card-val">'+completedOrders+'</div><div class="stat-card-change up">↑ 8% 较上月</div></div><div class="stat-card-icon green">✓</div></div>'+
    '<div class="stat-card fade-up"><div class="stat-card-info"><h4>活跃俱乐部</h4><div class="stat-card-val">'+activeClubs+'</div><div class="stat-card-change">家</div></div><div class="stat-card-icon purple">🏢</div></div>'+
    '<div class="stat-card fade-up"><div class="stat-card-info"><h4>检测准确率</h4><div class="stat-card-val">'+Math.round(cleanReports/Math.max(reports.length,1)*100)+'%</div><div class="stat-card-change up">通过率</div></div><div class="stat-card-icon blue">🛡️</div></div>'+
    '<div class="stat-card fade-up"><div class="stat-card-info"><h4>营收（已完成）</h4><div class="stat-card-val">¥'+totalRevenue.toLocaleString()+'</div><div class="stat-card-change up">↑ 15% 较上月</div></div><div class="stat-card-icon green">💰</div></div>';
  var el=document.getElementById('dashStats');if(el)el.innerHTML=statsHtml;

  // Recent orders
  var recent=orders.slice().reverse().slice(0,8);
  var tableHtml='<table class="data-table"><thead><tr><th>订单号</th><th>客户</th><th>俱乐部</th><th>服务</th><th>状态</th><th>日期</th></tr></thead><tbody>'+
    recent.map(function(o){return '<tr><td style="font-family:monospace;font-size:12px">'+o.id+'</td><td>'+o.nickname+'</td><td>'+o.club+'</td><td>'+o.service+'</td><td><span class="status-badge '+o.status+'">'+({pending:'待处理',processing:'处理中',completed:'已完成',cancelled:'已取消'}[o.status]||o.status)+'</span></td><td>'+formatDate(o.date)+'</td></tr>';}).join('')+
    '</tbody></table>';
  var tel=document.getElementById('dashRecentOrders');if(tel)tel.innerHTML=tableHtml;

  // Bar chart: last 7 days
  var days=[];for(var i=6;i>=0;i--){var d=new Date();d.setDate(d.getDate()-i);days.push(d.toISOString().split('T')[0])}
  var dayCounts=days.map(function(day){return orders.filter(function(o){return formatDate(o.date)===day}).length});
  var maxCount=Math.max.apply(null,dayCounts.concat([1]));
  var chartHtml='<div class="bar-chart">'+dayCounts.map(function(c,i){
    var h=c/maxCount*140;var cls=c>0?'blue':'';
    return '<div class="bar-col"><div class="bar-val">'+c+'</div><div class="bar-fill '+cls+'" style="height:'+Math.max(h,4)+'px"></div><div class="bar-label">'+(i===0?'6天前':i===6?'今天':(6-i)+'天前')+'</div></div>';
  }).join('')+'</div>';
  var cel=document.getElementById('dashChart');if(cel)cel.innerHTML=chartHtml;

  // Status breakdown
  var statuses=['pending','processing','completed','cancelled'],stLabels={pending:'待处理',processing:'处理中',completed:'已完成',cancelled:'已取消'};
  var statusHtml='<div style="display:flex;flex-direction:column;gap:12px">'+statuses.map(function(s){
    var count=orders.filter(function(o){return o.status===s}).length;
    return '<div style="display:flex;align-items:center;gap:10px"><span style="font-size:12px;width:50px;color:#86868b">'+stLabels[s]+'</span><div style="flex:1;height:8px;border-radius:4px;background:#f5f5f7;overflow:hidden"><div style="height:100%;border-radius:4px;background:'+({pending:'#0071e3',processing:'#ff9500',completed:'#34c759',cancelled:'#ff3b30'}[s])+';width:'+(totalOrders?count/totalOrders*100:0)+'%"></div></div><span style="font-size:12px;font-weight:600;width:30px;text-align:right">'+count+'</span></div>';
  }).join('')+'</div>';
  var sel=document.getElementById('dashStatus');if(sel)sel.innerHTML=statusHtml;
}

/* ===== Orders Management ===== */
var orderPage=1,orderPerPage=8,orderFilter='all',orderSearch='';

function renderOrders(){
  var orders=getOrders();
  // Filter
  if(orderFilter!=='all')orders=orders.filter(function(o){return o.status===orderFilter});
  if(orderSearch)orders=orders.filter(function(o){return o.id.toLowerCase().includes(orderSearch.toLowerCase())||o.nickname.toLowerCase().includes(orderSearch.toLowerCase())||o.club.toLowerCase().includes(orderSearch.toLowerCase())});
  // Paginate
  var total=orders.length,totalPages=Math.ceil(total/orderPerPage)||1;
  if(orderPage>totalPages)orderPage=totalPages;
  var start=(orderPage-1)*orderPerPage;
  var pageOrders=orders.slice(start,start+orderPerPage);

  var tbody=document.getElementById('ordersTbody');
  if(!tbody)return;
  if(pageOrders.length===0){
    tbody.innerHTML='<tr class="empty-row"><td colspan="9">暂无数据</td></tr>';
  }else{
    tbody.innerHTML=pageOrders.map(function(o){
      return '<tr><td style="font-family:monospace;font-size:11px">'+o.id+'</td><td>'+o.nickname+'</td><td>'+o.club+'</td><td style="max-width:160px;overflow:hidden;text-overflow:ellipsis">'+o.service+'</td><td>'+o.time+'</td><td><span class="status-badge '+o.status+'">'+({pending:'待处理',processing:'处理中',completed:'已完成',cancelled:'已取消'}[o.status]||o.status)+'</span></td><td>'+o.handler+'</td><td>'+formatDate(o.date)+'</td><td><div class="actions-gap"><button class="action-btn edit" onclick="editOrder(\''+o.id+'\')">编辑</button><button class="action-btn delete" onclick="deleteOrder(\''+o.id+'\')">删除</button></div></td></tr>';
    }).join('');
  }
  renderOrderPagination(total,totalPages);
}

function renderOrderPagination(total,totalPages){
  var el=document.getElementById('ordersPagination');
  if(!el)return;
  var html='<span>共 '+total+' 条</span>';
  html+='<button '+(orderPage<=1?'disabled':'')+' onclick="orderPage=1;renderOrders()">«</button>';
  html+='<button '+(orderPage<=1?'disabled':'')+' onclick="orderPage--;renderOrders()">‹</button>';
  for(var i=Math.max(1,orderPage-2);i<=Math.min(totalPages,orderPage+2);i++){
    html+='<button class="'+(i===orderPage?'active':'')+'" onclick="orderPage='+i+';renderOrders()">'+i+'</button>';
  }
  html+='<button '+(orderPage>=totalPages?'disabled':'')+' onclick="orderPage++;renderOrders()">›</button>';
  html+='<button '+(orderPage>=totalPages?'disabled':'')+' onclick="orderPage='+totalPages+';renderOrders()">»</button>';
  el.innerHTML=html;
}

function searchOrders(){orderSearch=document.getElementById('orderSearchInput').value;orderPage=1;renderOrders()}
function filterOrders(){orderFilter=document.getElementById('orderFilterSelect').value;orderPage=1;renderOrders()}

function openAddOrder(){
  document.getElementById('orderModalTitle').textContent='新增订单';
  document.getElementById('orderForm').reset();
  document.getElementById('orderEditId').value='';
  document.getElementById('orderModal').classList.add('open');
}

function editOrder(id){
  var orders=getOrders(),o=orders.find(function(o){return o.id===id});
  if(!o)return;
  document.getElementById('orderModalTitle').textContent='编辑订单';
  document.getElementById('orderEditId').value=o.id;
  document.getElementById('orderNickname').value=o.nickname;
  document.getElementById('orderWechat').value=o.wechat;
  document.getElementById('orderClub').value=o.club;
  document.getElementById('orderService').value=o.service;
  document.getElementById('orderTime').value=o.time;
  document.getElementById('orderStatus').value=o.status;
  document.getElementById('orderHandler').value=o.handler||'';
  document.getElementById('orderResult').value=o.result||'';
  document.getElementById('orderModal').classList.add('open');
}

function saveOrder(){
  var editId=document.getElementById('orderEditId').value;
  var data={
    id:editId||'AEG'+Date.now().toString(36).toUpperCase(),
    nickname:document.getElementById('orderNickname').value,
    wechat:document.getElementById('orderWechat').value,
    club:document.getElementById('orderClub').value,
    service:document.getElementById('orderService').value,
    time:document.getElementById('orderTime').value,
    status:document.getElementById('orderStatus').value,
    handler:document.getElementById('orderHandler').value,
    result:document.getElementById('orderResult').value,
    date:document.getElementById('orderTime').value.split(' ')[0]||new Date().toISOString().split('T')[0]
  };
  var orders=getOrders();
  if(editId){var idx=orders.findIndex(function(o){return o.id===editId});if(idx>=0)orders[idx]=data}
  else{orders.push(data)}
  saveOrders(orders);
  closeOrderModal();
  renderOrders();
  if(document.getElementById('dashStats'))renderDashboard();
  adminToast('订单保存成功','success');
}

function deleteOrder(id){
  if(!confirm('确定删除订单 '+id+' 吗？'))return;
  var orders=getOrders().filter(function(o){return o.id!==id});
  saveOrders(orders);renderOrders();
  if(document.getElementById('dashStats'))renderDashboard();
  adminToast('订单已删除');
}

function closeOrderModal(){document.getElementById('orderModal').classList.remove('open')}

/* ===== Users / Clubs Management ===== */
var clubPage=1,clubPerPage=6,clubSearch='';

function renderClubs(){
  var clubs=getClubs();
  if(clubSearch)clubs=clubs.filter(function(c){return c.name.toLowerCase().includes(clubSearch.toLowerCase())||c.contact.toLowerCase().includes(clubSearch.toLowerCase())});
  var total=clubs.length,totalPages=Math.ceil(total/clubPerPage)||1;
  if(clubPage>totalPages)clubPage=totalPages;
  var start=(clubPage-1)*clubPerPage;
  var pageClubs=clubs.slice(start,start+clubPerPage);

  var tbody=document.getElementById('clubsTbody');
  if(!tbody)return;
  if(pageClubs.length===0){
    tbody.innerHTML='<tr class="empty-row"><td colspan="8">暂无数据</td></tr>';
  }else{
    tbody.innerHTML=pageClubs.map(function(c){
      return '<tr><td>'+c.id+'</td><td>'+c.name+'</td><td>'+c.contact+'</td><td>'+c.phone+'</td><td>'+c.members+'</td><td>'+c.joined+'</td><td><span class="status-badge '+(c.status==='active'?'completed':'cancelled')+'">'+(c.status==='active'?'活跃':'停用')+'</span></td><td><div class="actions-gap"><button class="action-btn edit" onclick="editClub('+c.id+')">编辑</button><button class="action-btn delete" onclick="deleteClub('+c.id+')">删除</button></div></td></tr>';
    }).join('');
  }
  renderClubPagination(total,totalPages);
}

function renderClubPagination(total,totalPages){
  var el=document.getElementById('clubsPagination');
  if(!el)return;
  var html='<span>共 '+total+' 条</span>';
  html+='<button '+(clubPage<=1?'disabled':'')+' onclick="clubPage=1;renderClubs()">«</button>';
  html+='<button '+(clubPage<=1?'disabled':'')+' onclick="clubPage--;renderClubs()">‹</button>';
  for(var i=Math.max(1,clubPage-2);i<=Math.min(totalPages,clubPage+2);i++){
    html+='<button class="'+(i===clubPage?'active':'')+'" onclick="clubPage='+i+';renderClubs()">'+i+'</button>';
  }
  html+='<button '+(clubPage>=totalPages?'disabled':'')+' onclick="clubPage++;renderClubs()">›</button>';
  html+='<button '+(clubPage>=totalPages?'disabled':'')+' onclick="clubPage='+totalPages+';renderClubs()">»</button>';
  el.innerHTML=html;
}

function searchClubs(){clubSearch=document.getElementById('clubSearchInputEl').value;clubPage=1;renderClubs()}

function openAddClub(){
  document.getElementById('clubModalTitle').textContent='新增俱乐部';
  document.getElementById('clubForm').reset();
  document.getElementById('clubEditId').value='';
  document.getElementById('clubModal').classList.add('open');
}

function editClub(id){
  var clubs=getClubs(),c=clubs.find(function(c){return c.id===id});
  if(!c)return;
  document.getElementById('clubModalTitle').textContent='编辑俱乐部';
  document.getElementById('clubEditId').value=c.id;
  document.getElementById('clubName').value=c.name;
  document.getElementById('clubContact').value=c.contact;
  document.getElementById('clubPhone').value=c.phone;
  document.getElementById('clubMembers').value=c.members;
  document.getElementById('clubJoined').value=c.joined;
  document.getElementById('clubStatus').value=c.status;
  document.getElementById('clubModal').classList.add('open');
}

function saveClub(){
  var editId=document.getElementById('clubEditId').value;
  var data={
    id:editId?parseInt(editId):Math.max.apply(null,getClubs().map(function(c){return c.id}).concat([0]))+1,
    name:document.getElementById('clubName').value,
    contact:document.getElementById('clubContact').value,
    phone:document.getElementById('clubPhone').value,
    members:parseInt(document.getElementById('clubMembers').value)||0,
    joined:document.getElementById('clubJoined').value,
    status:document.getElementById('clubStatus').value
  };
  var clubs=getClubs();
  if(editId){var idx=clubs.findIndex(function(c){return c.id===data.id});if(idx>=0)clubs[idx]=data}
  else{clubs.push(data)}
  saveClubs(clubs);closeClubModal();renderClubs();
  if(document.getElementById('dashStats'))renderDashboard();
  adminToast('俱乐部保存成功','success');
}

function deleteClub(id){
  if(!confirm('确定删除该俱乐部吗？'))return;
  saveClubs(getClubs().filter(function(c){return c.id!==id}));
  renderClubs();adminToast('俱乐部已删除');
}

function closeClubModal(){document.getElementById('clubModal').classList.remove('open')}

/* ===== Reports Management ===== */
var reportPage=1,reportPerPage=6,reportSearch='';

function renderReports(){
  var reports=getReports();
  if(reportSearch)reports=reports.filter(function(r){return r.id.toLowerCase().includes(reportSearch.toLowerCase())||r.nickname.toLowerCase().includes(reportSearch.toLowerCase())||r.club.toLowerCase().includes(reportSearch.toLowerCase())});
  var total=reports.length,totalPages=Math.ceil(total/reportPerPage)||1;
  if(reportPage>totalPages)reportPage=totalPages;
  var start=(reportPage-1)*reportPerPage;
  var pageReports=reports.slice(start,start+reportPerPage);

  var tbody=document.getElementById('reportsTbody');
  if(!tbody)return;
  if(pageReports.length===0){
    tbody.innerHTML='<tr class="empty-row"><td colspan="7">暂无数据</td></tr>';
  }else{
    tbody.innerHTML=pageReports.map(function(r){
      var isGood=r.result.includes('未检出')||r.result.includes('优化');
      return '<tr><td style="font-family:monospace;font-size:11px">'+r.id+'</td><td style="font-family:monospace;font-size:11px">'+r.orderId+'</td><td>'+r.nickname+'</td><td>'+r.club+'</td><td>'+r.service+'</td><td><span class="status-badge '+(isGood?'clean':'flagged')+'">'+r.result+'</span></td><td>'+r.date+'</td><td><div class="actions-gap"><button class="action-btn view" onclick="viewReport(\''+r.id+'\')">查看</button><button class="action-btn delete" onclick="deleteReport(\''+r.id+'\')">删除</button></div></td></tr>';
    }).join('');
  }
  renderReportPagination(total,totalPages);
}

function renderReportPagination(total,totalPages){
  var el=document.getElementById('reportsPagination');
  if(!el)return;
  var html='<span>共 '+total+' 条</span>';
  for(var i=1;i<=totalPages;i++){
    html+='<button class="'+(i===reportPage?'active':'')+'" onclick="reportPage='+i+';renderReports()">'+i+'</button>';
  }
  el.innerHTML=html;
}

function searchReports(){reportSearch=document.getElementById('reportSearchInput').value;reportPage=1;renderReports()}

function viewReport(id){
  var r=getReports().find(function(r){return r.id===id});
  if(!r)return;
  alert('检测报告详情\n\n报告号：'+r.id+'\n订单号：'+r.orderId+'\n客户：'+r.nickname+'\n俱乐部：'+r.club+'\n服务：'+r.service+'\n结果：'+r.result+'\n检测人：'+r.handler+'\n日期：'+r.date+'\n\n摘要：'+r.summary);
}

function deleteReport(id){
  if(!confirm('确定删除该报告吗？'))return;
  saveReports(getReports().filter(function(r){return r.id!==id}));
  renderReports();adminToast('报告已删除');
}

/* ===== Toast ===== */
function adminToast(msg,type){
  var t=document.getElementById('adminToast');
  if(!t)return;
  t.textContent=msg;t.className='toast '+(type||'')+' show';
  setTimeout(function(){t.classList.remove('show')},2500);
}

/* ===== Sidebar Toggle (Mobile) ===== */
function toggleSidebar(){document.querySelector('.admin-sidebar').classList.toggle('open')}

/* ===== Init ===== */
document.addEventListener('DOMContentLoaded',function(){
  initMockData();
  checkAuth();
  if(document.getElementById('dashStats'))renderDashboard();
  if(document.getElementById('ordersTbody'))renderOrders();
  if(document.getElementById('clubsTbody'))renderClubs();
  if(document.getElementById('reportsTbody'))renderReports();
});
