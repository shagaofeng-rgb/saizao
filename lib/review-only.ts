// Storage and records for this review deployment only. Production builds are rejected.
import "server-only";
import { randomUUID } from "node:crypto";
type Row = Record<string, unknown>;
type Upstream = (path: string, init?: RequestInit) => Promise<Response>;
const origin = "https://pohsefmowgthjskmbkyg.supabase.co";
const publicBase = origin + "/storage/v1/object/public/website-media/";
const prefix = "qa-isolated/media-854ed340e1d6/";
const bucket = "qa-media-854ed340e1d6";
const uuid = /^[0-9a-f-]{36}$/i;
const account = {account_id:"3ae54ff0-0358-49ac-8746-f581704165ce",username:"image-preview@example.test",email:"image-preview@example.test",display_name:"图片测试",role:"content_editor",is_active:true,session_version:1,force_password_reset:false};
const seeds: Row[] = [{"id":"5c444838-0358-49ac-8746-f581704165c0","file_name":"test-1.png","storage_path":"qa-isolated/media-854ed340e1d6/test-1.png","public_url":"https://pohsefmowgthjskmbkyg.supabase.co/storage/v1/object/public/website-media/qa-isolated/media-854ed340e1d6/test-1.png","mime_type":"image/png","byte_size":576413,"asset_kind":"image","alt_text":"透明 PNG 1","created_at":"2026-11-29T04:00:00Z","deleted_at":null},{"id":"5c444838-0358-49ac-8746-f581704165c1","file_name":"test-2.png","storage_path":"qa-isolated/media-854ed340e1d6/test-2.png","public_url":"https://pohsefmowgthjskmbkyg.supabase.co/storage/v1/object/public/website-media/qa-isolated/media-854ed340e1d6/test-2.png","mime_type":"image/png","byte_size":638951,"asset_kind":"image","alt_text":"透明 PNG 2","created_at":"2026-11-29T04:00:00Z","deleted_at":null},{"id":"5c444838-0358-49ac-8746-f581704165c2","file_name":"test-3.png","storage_path":"qa-isolated/media-854ed340e1d6/test-3.png","public_url":"https://pohsefmowgthjskmbkyg.supabase.co/storage/v1/object/public/website-media/qa-isolated/media-854ed340e1d6/test-3.png","mime_type":"image/png","byte_size":704609,"asset_kind":"image","alt_text":"透明 PNG 3","created_at":"2026-11-29T04:00:00Z","deleted_at":null}]; 
seeds.push({"id":"90b5475d-46c4-46c1-9cbd-918925124195","file_name":"历史样本-test-1.png","storage_path":"qa-isolated/media-854ed340e1d6/historical/test-1.png","public_url":"https://pohsefmowgthjskmbkyg.supabase.co/storage/v1/object/public/website-media/qa-isolated/media-854ed340e1d6/historical/test-1.png","mime_type":"image/png","byte_size":576413,"asset_kind":"image","alt_text":"历史图片","created_at":"2026-11-28T04:00:00Z","deleted_at":null});
const limits = new Map<string,{at:number,count:number}>();
const json = (data: unknown, total?: number) => Response.json(data,{headers:total===undefined?{}:{"Content-Range":"0-"+Math.max(0,total-1)+"/"+total}});
function isolate(key: string) {
  for (const part of key.split("/")) if(!/^[a-z0-9_.-]+$/i.test(part)||part===".."||part===".") throw Error("Invalid review storage key");
  return key.startsWith(prefix) ? key : prefix + "playground/" + key;
}
export async function reviewRequest(path: string, init: RequestInit, upstream: Upstream) {
  if (process.env.VERCEL_ENV !== "preview" || process.env.VERCEL_GIT_COMMIT_REF !== "qa/media-854ed340e1d6" || process.env.SUPABASE_URL?.replace(/\/$/,"") !== origin) throw Error("Preview scope required");
  const parsed = new URL(path,origin+"/"), pathname=parsed.pathname, method=init.method || "GET";
  const storage=pathname.match(/^\/storage\/v1\/object\/(public\/)?website-media\/(.+)$/);
  if (storage) {
    if(!["GET","HEAD","POST"].includes(method))throw Error("Unsupported review operation");
    const derivative="admin-thumbnails/v1/";
    const key=storage[2].startsWith(derivative) ? derivative+isolate(storage[2].slice(derivative.length)) : isolate(storage[2]);
    return upstream("storage/v1/object/"+(storage[1]||"")+"website-media/"+key,init);
  }
  if (!pathname.startsWith("/rest/v1/")) throw Error("Unsupported review endpoint");
  const name = pathname.slice("/rest/v1/".length);
  const body = typeof init.body==="string" ? JSON.parse(init.body) : {};
  const getRecord=async(group:string,id:string):Promise<Row>=>{
    if (!uuid.test(id)) throw Error("Invalid review ID");
    return (await upstream("storage/v1/object/authenticated/"+bucket+"/"+group+"/"+id+".json")).json();
  };
  const putRecord=async(group:string,record:Row)=>{
    const id=String(record.id);if(!uuid.test(id))throw Error("Invalid review ID");
    await upstream("storage/v1/object/"+bucket+"/"+group+"/"+id+".json",{method:"POST",headers:{"content-type":"application/json","x-upsert":"true","cache-control":"no-store"},body:JSON.stringify(record)});
    return record;
  };
  const rows=async(group:string):Promise<Row[]>=>{
    const list=await upstream("storage/v1/object/list/"+bucket,{method:"POST",body:JSON.stringify({prefix:group,limit:100,sortBy:{column:"created_at",order:"desc"}})});
    const files=await list.json() as {name:string}[];
    return Promise.all(files.filter(f=>/^[a-f0-9-]{36}\.json$/i.test(f.name)).map(f=>getRecord(group,f.name.slice(0,-5))));
  };
  if(name.startsWith("rpc/")){
    if(name==="rpc/admin_get_account") return json(body.p_login===account.username ? [{...account,password_salt:"81c23d2112f0b5e437f00c5e88da09",password_hash:"naoSA4fmDFZ8eeybk-YIKd2o4USz911hwDK5ma2PKUXGp9Gn_QUfac-QGXi3dR-HSejR8p5TFj0Q-qTsLaMoiQ"}] : []);
    if(name==="rpc/admin_get_session_account") return json(body.p_account_id===account.account_id ? [account] : []);
    if(name==="rpc/check_request_limit") {const key=String(body.p_fingerprint),now=Date.now();const item=limits.get(key);const state=!item||now-item.at>900000?{at:now,count:0}:item;state.count++;limits.set(key,state);return json({allowed:state.count<=8});}
    if(name==="rpc/admin_record_login" || name==="rpc/admin_log_audit")return json(null);
    if(name==="rpc/admin_media_usage")return json({products:[],articles:[]});
    if(name==="rpc/admin_save_retail_product_if_current"){
      const current=await getRecord("products",String(body.p_product_id));
      if(current.status!==body.p_expected_status)return json({conflict:true});
      const record=await putRecord("products",{...current,...body.p_payload,id:current.id,status:"draft",retail_enabled:false});
      return json({data:record});
    }
    throw Error("Unsupported review RPC");
  }
  if(!["products","media_assets"].includes(name)){
    if(method==="GET")return json([],0);
    throw Error("Unsupported review write");
  }
  if(method==="POST"){
    const record:Row={...body,id:randomUUID(),created_at:new Date().toISOString()};
    if(name==="products"){record.status="draft";record.is_demo=false;record.retail_enabled=false;}
    else {const key=isolate(String(record.storage_path));record.storage_path=key;record.public_url=publicBase+key;}
    return json([await putRecord(name,record)]);
  }
  const eqId=parsed.searchParams.get("id")?.replace(/^eq\./,"");
  if(method==="PATCH" && eqId) {
    const current=await getRecord(name,eqId);return json([await putRecord(name,{...current,...body,id:eqId})]);
  }
  if(method!=="GET")throw Error("Unsupported review write");
  let records:Row[];
  if(eqId) {const seed=name==="media_assets"&&seeds.find(s=>s.id===eqId);records=seed?[seed]:[await getRecord(name,eqId).catch(()=>null)].filter((x):x is Row=>!!x);}
  else records=[...await rows(name),...(name==="media_assets"?seeds:[])];
  for(const [key,value] of parsed.searchParams){if(value.startsWith("eq."))records=records.filter(x=>String(x[key])===value.slice(3));if(value==="is.null")records=records.filter(x=>x[key]==null);if(value.startsWith("ilike.*"))records=records.filter(x=>String(x[key]||"").toLowerCase().includes(value.slice(7,-1).toLowerCase()));}
  const total=records.length,offset=Number(parsed.searchParams.get("offset")||0),limit=Number(parsed.searchParams.get("limit")||100);
  return json(records.slice(offset,offset+limit),total);
}