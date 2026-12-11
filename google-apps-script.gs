// Japa Sakhi: резервная копия в вашей Google Таблице.
// 1) Создайте таблицу. Расширения → Apps Script. Вставьте этот код, сохраните.
// 2) Развернуть → Новое развёртывание → Веб-приложение. Выполнять от имени: Я. Доступ: Все.
// 3) Скопируйте адрес (оканчивается на /exec) и вставьте в приложении: Настройки → Копия в Google Таблице.
// Это не защищённый вход: e-mail служит только ключом. Не публикуйте адрес скрипта.
function sheet_(){var ss=SpreadsheetApp.getActiveSpreadsheet();var sh=ss.getSheetByName('data')||ss.insertSheet('data');
  if(sh.getLastRow()==0){sh.appendRow(['email','date','beads','app','counter','mindful','sadhana']);sh.getRange('B:B').setNumberFormat('@');}
  return sh;}
function doPost(e){
  var d=JSON.parse(e.postData.contents);var sh=sheet_();var vals=sh.getDataRange().getValues();var idx={};
  for(var i=1;i<vals.length;i++){idx[vals[i][0]+'|'+vals[i][1]]=i+1;}
  (d.rows||[]).forEach(function(r){
    var row=[d.email,r.d,r.b,r.a,r.c,r.m,(r.s||[]).join(',')];var k=d.email+'|'+r.d;
    if(idx[k]){sh.getRange(idx[k],1,1,7).setValues([row]);}else{sh.appendRow(row);}
  });
  return ContentService.createTextOutput('ok');}
function doGet(e){
  var email=(e.parameter.email||'').toLowerCase();var sh=sheet_();var vals=sh.getDataRange().getValues();var rows=[];
  for(var i=1;i<vals.length;i++){if(String(vals[i][0]).toLowerCase()===email){
    rows.push({d:String(vals[i][1]),b:+vals[i][2]||0,a:+vals[i][3]||0,c:+vals[i][4]||0,m:+vals[i][5]||0,s:String(vals[i][6]||'')});}}
  return ContentService.createTextOutput(JSON.stringify({rows:rows})).setMimeType(ContentService.MimeType.JSON);}
