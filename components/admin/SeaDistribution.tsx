"use client";

import { useState, type FormEvent } from "react";
import { seaApplications, seaCategories, seaLocales, type SeaContact, type SeaCopy } from "@/lib/sea-publication-types";

type Publication = { id:string; revision:string; updatedAt:string };
type Draft = {
  sourceSlug:string; sourceDigest:string; sku:string; categoryId:string; applicationId:string;
  copy:SeaCopy; contact:SeaContact; images:string[]; translationReady:boolean; publication:Publication|null;
};
const localeNames = {en:"英语",ms:"马来语",vi:"越南语"};
const copyFields = {name:"产品名称",description:"产品介绍",seoDescription:"SEO 描述"};
const contactFields = {name:"业务员姓名",email:"业务邮箱",phone:"电话（含国家区号）",whatsapp:"WhatsApp（含国家区号）"};
const queues: Record<string,string> = {
  queued:"已写入发布记录并请求部署。部署完成后可检查三个语言页面。",
  failed:"已写入发布记录，部署请求失败。重新提交同一个版本可重试。",
  not_configured:"已写入发布记录，东南亚站部署连接待配置。",
};

export function SeaDistribution({defaultSlug}:{defaultSlug:string}) {
  const [slug,setSlug]=useState(defaultSlug);
  const [draft,setDraft]=useState<Draft|null>(null);
  const [approved,setApproved]=useState(false);
  const [working,setWorking]=useState(false);
  const [message,setMessage]=useState("");
  const [publication,setPublication]=useState<Publication|null>(null);

  async function call(payload:Record<string,unknown>) {
    setWorking(true);
    setMessage("");
    try {
      const response=await fetch("/api/admin/regional",{
        method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify(payload),
      });
      const body=await response.json();
      if(!response.ok){setMessage(body.message||"操作失败。");return;}
      return body;
    } catch {setMessage("连接中断，请重试。");}
    finally {setWorking(false);}
  }
  async function prepare(event:FormEvent) {
    event.preventDefault();
    const result=await call({action:"draft",slug:slug.trim().toLowerCase()});
    if(result){
      setApproved(false);
      setDraft(result.draft);
      setPublication(result.draft.publication);
      if(!result.draft.translationReady)setMessage("自动翻译暂不可用。请填写空白译文并核对后发布。");
    }
  }
  function edit(patch:Partial<Draft>) {
    setApproved(false);
    setDraft(current=>current ? {...current,...patch} : null);
  }
  async function publish(event:FormEvent) {
    event.preventDefault();
    if(!draft||!approved)return;
    const {sourceSlug,sourceDigest,sku,categoryId,applicationId,copy,contact}=draft;
    const result=await call({action:"publish",draft:{
      sourceSlug,sourceDigest,sku,categoryId,applicationId,copy,contact,approved,
      previousRevision:publication?.revision,
    }});
    if(result){
      setPublication(result.publication);
      setMessage(queues[result.deployment]||"发布请求已处理。");
    }
  }
  async function verify() {
    if(!publication)return;
    const result=await call({action:"verify",id:publication.id,revision:publication.revision});
    if(result)setMessage(result.live?"英语、马来语和越南语页面均已上线。":"线上尚未显示该版本。");
  }

  return <>
    <form className="regional-dates" onSubmit={prepare}>
      <label>主站产品网址的最后一段<input value={slug} required pattern={"[A-Za-z0-9\\-]+"} maxLength={120} onChange={e=>{setSlug(e.target.value);setDraft(null);setPublication(null);setApproved(false);}}/></label>
      <button type="submit" className="admin-primary" disabled={working}>生成三语草稿</button>
    </form>
    {draft && <form className="regional-draft" onSubmit={publish}>
      <div className="regional-dates">
        <label>商品编号<input required value={draft.sku} pattern={"[A-Za-z0-9][A-Za-z0-9\\-]{0,39}"} onChange={e=>edit({sku:e.target.value})}/></label>
        <label>东南亚分类<select value={draft.categoryId} onChange={e=>edit({categoryId:e.target.value})}>{Object.entries(seaCategories).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label>
        <label>产品用途<select value={draft.applicationId} onChange={e=>edit({applicationId:e.target.value})}>{Object.entries(seaApplications).map(([key,label])=><option key={key} value={key}>{label}</option>)}</select></label>
      </div>
      <details><summary>查看图片来源（{draft.images.length} 张）</summary><ol>{draft.images.map((image,i)=><li key={image}><a href={image} target="_blank" rel="noreferrer">图片 {i+1}</a></li>)}</ol></details>
      <div className="regional-language-grid">{seaLocales.map(locale=><fieldset key={locale}>
        <legend>{localeNames[locale]}</legend>
        {(Object.keys(copyFields) as (keyof typeof copyFields)[]).map(key=><label key={key}>{copyFields[key]}<textarea
          required rows={key==="description"?7:2} maxLength={key==="description"?3000:key==="name"?160:165}
          value={draft.copy[locale][key]} onChange={e=>edit({copy:{...draft.copy,[locale]:{...draft.copy[locale],[key]:e.target.value}}})}
        /></label>)}
      </fieldset>)}</div>
      <fieldset><legend>产品对应业务员</legend><p>请填写该产品的业务员姓名和至少一种可公开的联系方式。</p><div className="regional-dates">
        {(Object.keys(contactFields) as (keyof SeaContact)[]).map(key=><label key={key}>{contactFields[key]}<input
          type={key==="email"?"email":key==="phone"||key==="whatsapp"?"tel":"text"}
          required={key==="name"} autoComplete="off" value={draft.contact[key]} onChange={e=>edit({contact:{...draft.contact,[key]:e.target.value}})}
        /></label>)}
      </div></fieldset>
      <label className="regional-approval"><input type="checkbox" checked={approved} onChange={e=>setApproved(e.target.checked)} />我确认该产品的三语内容、图片和业务员资料可以在东南亚站发布。</label>
      <div className="regional-dates"><button className="admin-primary" type="submit" disabled={!approved||working}>审核并发布</button>
      {publication && <button type="button" disabled={working} onClick={verify}>检查线上版本</button>}</div>
    </form>}
    <p role="status">{working?"正在处理…":message}</p>
  </>;
}
