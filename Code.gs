/** BERKAH BENDA - Google Apps Script API
 * 1) Buat satu Google Spreadsheet kosong.
 * 2) Extensions > Apps Script, tempel file ini.
 * 3) Jalankan setupBerkahBenda() sekali, izinkan akses.
 * 4) Hubungkan setiap Google Form ke spreadsheet ini (Responses > Link to Sheets).
 * 5) Deploy > New deployment > Web app; Execute as: Me; access: Anyone.
 */
const TAB_REVENUE = 'BB_Omzet';
const TAB_REPORTS = 'BB_Laporan';
const HEADERS = {
  [TAB_REVENUE]: ['id','date','amount','note','source','created'],
  [TAB_REPORTS]: ['id','type','name','date','title','quantity','detail','status','priority','adminNote','source','created','updated']
};
function setupBerkahBenda(){
  const ss=SpreadsheetApp.getActiveSpreadsheet();
  Object.keys(HEADERS).forEach(n=>{let sh=ss.getSheetByName(n);if(!sh){sh=ss.insertSheet(n);sh.getRange(1,1,1,HEADERS[n].length).setValues([HEADERS[n]]);}sh.setFrozenRows(1);});
  PropertiesService.getScriptProperties().setProperty('BB_SHEET_ID',ss.getId());
  return 'Siap. Spreadsheet ID tersimpan: '+ss.getId();
}
function sheet_(name){const id=PropertiesService.getScriptProperties().getProperty('BB_SHEET_ID');if(!id)throw new Error('Jalankan setupBerkahBenda() terlebih dahulu.');const ss=SpreadsheetApp.openById(id);let sh=ss.getSheetByName(name);if(!sh){sh=ss.insertSheet(name);sh.appendRow(HEADERS[name]);}return sh;}
function rows_(name){const sh=sheet_(name),v=sh.getDataRange().getValues();if(v.length<2)return [];const h=v[0].map(String);return v.slice(1).filter(r=>r.some(x=>x!==''&&x!==null)).map(r=>Object.fromEntries(h.map((k,i)=>[k,r[i] instanceof Date?Utilities.formatDate(r[i],Session.getScriptTimeZone(),'yyyy-MM-dd'):r[i]])));}
function write_(name,items){const sh=sheet_(name),h=HEADERS[name];sh.clearContents();sh.getRange(1,1,1,h.length).setValues([h]);if(items&&items.length){const values=items.map(o=>h.map(k=>o[k]??''));sh.getRange(2,1,values.length,h.length).setValues(values);}sh.setFrozenRows(1);}
function json_(obj,callback){const s=JSON.stringify(obj);if(callback&&/^[A-Za-z_$][\w$]*$/.test(callback))return ContentService.createTextOutput(callback+'('+s+');').setMimeType(ContentService.MimeType.JAVASCRIPT);return ContentService.createTextOutput(s).setMimeType(ContentService.MimeType.JSON);}
function doGet(e){try{const data={ok:true,revenues:rows_(TAB_REVENUE),reports:rows_(TAB_REPORTS),updatedAt:new Date().toISOString()};return json_(data,e&&e.parameter&&e.parameter.callback);}catch(err){return json_({ok:false,error:String(err)} ,e&&e.parameter&&e.parameter.callback);}}
function doPost(e){try{const p=JSON.parse((e.postData&&e.postData.contents)||'{}');if(p.action==='saveAll'){write_(TAB_REVENUE,p.data.revenues||[]);write_(TAB_REPORTS,p.data.reports||[]);return json_({ok:true,message:'Data tersimpan'});}if(p.action==='upsertRevenue'){upsert_(TAB_REVENUE,p.item);return json_({ok:true});}if(p.action==='upsertReport'){upsert_(TAB_REPORTS,p.item);return json_({ok:true});}if(p.action==='delete'){remove_(p.type==='revenue'?TAB_REVENUE:TAB_REPORTS,p.id);return json_({ok:true});}return json_({ok:false,error:'Action tidak dikenal'});}catch(err){return json_({ok:false,error:String(err)});}}
function upsert_(tab,item){const sh=sheet_(tab),h=HEADERS[tab],data=sh.getDataRange().getValues(),id=String(item.id||'');let row=data.findIndex((r,i)=>i>0&&String(r[0])===id);const values=h.map(k=>item[k]??'');if(row>0)sh.getRange(row+1,1,1,h.length).setValues([values]);else sh.appendRow(values);}
function remove_(tab,id){const sh=sheet_(tab),v=sh.getDataRange().getValues();for(let i=v.length-1;i>=1;i--)if(String(v[i][0])===String(id))sh.deleteRow(i+1);}
