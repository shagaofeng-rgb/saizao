import "server-only";
import { createHash } from "node:crypto";
import { getRetailProductBySlug } from "@/lib/retail-data";
import { translateSeaCopy } from "@/lib/google-reporting";
import { rest } from "@/lib/supabase-server";
import { seaApplications, seaCategories, seaLocales, type SeaContact, type SeaPublication } from "@/lib/sea-publication-types";

const site = "https://szxj6899.id";
const imageHost = "pohsefmowgthjskmbkyg.supabase.co";

export class PublicationError extends Error {}
function record(value: unknown) {
  return (value && typeof value === "object" && !Array.isArray(value) ? value : {}) as Record<string, unknown>;
}
function field(value: unknown, limit: number, required = true) {
  const text = typeof value === "string" ? value.trim() : "";
  if (text.length > limit || (required && !text)) throw new PublicationError("请补齐必填内容，并检查字段长度。");
  return text;
}
function checksum(value: unknown) {
  return createHash("sha256").update(JSON.stringify(value)).digest("hex");
}

async function sourceProduct(slug: string) {
  const product = await getRetailProductBySlug(slug);
  if (!product || product.status !== "published" || product.is_demo) {
    throw new PublicationError("请先在产品管理中发布正式主站产品。");
  }
  const detail = product.detail;
  const images = [...new Set([
    product.cover_url, product.hero_url, ...product.gallery.map(image => image.url),
    ...detail.descriptionImages.map(image => image.url), ...detail.applications.map(item => item.image),
    detail.packagingImage,
  ].filter((value): value is string => Boolean(value)))];
  if (!images.length || images.length > 40 || images.some(image => {
    try {
      const url = new URL(image);
      return url.origin !== "https://" + imageHost || url.username || url.password || url.hash ||
        !url.pathname.startsWith("/storage/v1/object/public/website-media/");
    } catch { return true; }
  })) throw new PublicationError("图片须来自主站媒体库，最多 40 张。");
  const name = (product.title || "").trim().slice(0, 160);
  const description = (detail.overview || product.summary || product.content || "").trim().slice(0, 3000);
  const seoDescription = (product.seo_description || product.summary || description).trim().slice(0, 165);
  if (!name || !description || !seoDescription) throw new PublicationError("主站产品需要完整的名称和介绍。");
  const code = detail.technical.find(row => /^(sku|product code|model|model number|货号|编号|型号)$/i.test(row.label.trim()))?.value || "";
  const main = { id: product.id, slug, images, name, description, seoDescription, code };
  return { ...main, digest: checksum(main) };
}

export async function prepareSeaDraft(slug: string) {
  const source = await sourceProduct(slug);
  const previous = await getSeaPublication(source.id);
  const {name,description,seoDescription}=source;
  const contents = [name,description,seoDescription];
  const reusableCopy = previous?.sourceDigest === source.digest ? previous.copy : undefined;
  const translations = reusableCopy ? [] : await Promise.allSettled((["ms","vi"] as const).map(lang => translateSeaCopy(contents,lang)));
  function copy(index: number) {
    const translation = translations[index];
    const [name="", description="", seoDescription=""] = translation.status === "fulfilled" ? translation.value : [];
    return {name:name.slice(0,160),description:description.slice(0,3000),seoDescription:seoDescription.slice(0,165)};
  }
  const result = {
    sourceSlug:slug, sourceDigest:source.digest,
    sku: previous?.sku || source.code,
    categoryId:previous?.categoryId || "perfumery",
    applicationId:previous?.applicationId || "perfumery",
    images:source.images,
    copy:reusableCopy || {en:{name,description,seoDescription},ms:copy(0),vi:copy(1)},
    contact: previous?.contact || {name:"",email:"",phone:"",whatsapp:""},
    translationReady: translations.every(item => item.status === "fulfilled"),
    publication: previous && { revision:previous.revision, updatedAt:previous.updatedAt, id:previous.id },
  };
  return result;
}

export async function getSeaPublication(productId: string) {
  const { data } = await rest<{ payload: SeaPublication }[]>("regional_sea_publications?select=payload&product_id=eq."+encodeURIComponent(productId)+"&limit=1");
  return data[0]?.payload || null;
}

export async function publishSeaProduct(input: unknown, actorId: string) {
  const values = record(input);
  const source = await sourceProduct(field(values.sourceSlug,120));
  if (source.digest !== values.sourceDigest) throw new PublicationError("源产品已更新，请重新生成草稿。");
  if (values.approved !== true) throw new PublicationError("请先确认三语文案、规格和业务联系方式。");
  const sku = field(values.sku,40).toUpperCase();
  if (!/^[A-Z0-9][A-Z0-9-]*$/.test(sku)) throw new PublicationError("产品编号只接受字母、数字和连字符。");
  const code = source.code.trim();
  if (/^[a-z0-9][a-z0-9-]*$/i.test(code) && code.toUpperCase() !== sku) throw new PublicationError("编号须与主站产品的编号相同。");
  const categoryId = field(values.categoryId,30);
  const applicationId = field(values.applicationId,30);
  if (!Object.hasOwn(seaCategories,categoryId) || !Object.hasOwn(seaApplications,applicationId)) throw new PublicationError("分类或用途无效。");
  const copyValue = record(values.copy);
  const copy = Object.fromEntries(seaLocales.map(locale=>{
    const row = record(copyValue[locale]);
    return [locale,{name:field(row.name,160),description:field(row.description,3000),seoDescription:field(row.seoDescription,165)}];
  })) as SeaPublication["copy"];
  const sourceContact = record(values.contact);
  const contact: SeaContact = {
    name:field(sourceContact.name,80,false),email:field(sourceContact.email,180,false),
    phone:field(sourceContact.phone,30,false),whatsapp:field(sourceContact.whatsapp,30,false),
  };
  if ((contact.email && !/^[^@\s<>]+@[^@\s<>]+\.[^@\s<>]+$/.test(contact.email)) ||
    [contact.phone,contact.whatsapp].some(n=>n&&!/^\+[1-9]\d{6,14}$/.test(n)) ||
    !contact.name || !(contact.email||contact.phone||contact.whatsapp)) throw new PublicationError("请填写产品对应业务员名称和至少一种公开联系方式，并核对邮箱及国际号码。");
  const body = {
    id:sku.toLowerCase(),sku,sourceSlug:source.slug,sourceDigest:source.digest,
    categoryId:categoryId as SeaPublication["categoryId"],applicationId:applicationId as SeaPublication["applicationId"],
    copy,contact,images:source.images,
  };
  const revision = checksum(body);
  const previous = await getSeaPublication(source.id);
  if(previous && previous.id!==body.id)throw new PublicationError("已分发产品的编号用于固定链接，请保留原编号。");
  if(previous && previous.revision !== values.previousRevision && previous.revision !== revision)throw new PublicationError("此产品已被其他操作更新，请重新加载。");
  if(previous?.revision===revision)return previous;
  if(!previous) {
    const page = await fetch(site+"/en/products/"+body.id,{
      method:"HEAD",cache:"no-store",redirect:"error",signal:AbortSignal.timeout(8000),
    }).catch(()=>null);
    if (page?.ok) throw new PublicationError("东南亚站已有该编号。试点只新增商品，请保留已有商品页。");
    if (page?.status !== 404) throw new PublicationError("暂时无法核对东南亚站的现有编号，请稍后重试。");
  }
  const publication = {...body,revision,updatedAt:new Date().toISOString()};
  const where = "regional_sea_publications?product_id=eq."+encodeURIComponent(source.id)+"&revision=eq."+encodeURIComponent(previous?.revision||"");
  const data = {product_id:source.id,sku,revision,payload:publication,published_by:actorId};
  const saved = await rest<{revision:string}[]>(previous?where:"regional_sea_publications",{
    method:previous?"PATCH":"POST",headers:{Prefer:"return=representation"},body:JSON.stringify(data),
  });
  if(saved.data[0]?.revision!==revision)throw new PublicationError("发布记录已变化，请重新生成草稿。");
  return publication;
}

export async function triggerSeaBuild() {
  const configured = process.env.SEA_DEPLOY_HOOK_URL;
  if(!configured)return "not_configured";
  try {
    const url = new URL(configured);
    if(url.origin!=="https://api.vercel.com"||!url.pathname.startsWith("/v1/integrations/deploy/")||url.username||url.password)return "not_configured";
    const response = await fetch(url,{method:"POST",redirect:"error",cache:"no-store",signal:AbortSignal.timeout(10000)});
    return response.ok?"queued":"failed";
  } catch { return "failed"; }
}

export async function publicationIsLive(id: string, revision: string) {
  if(!/^[a-z0-9-]{1,40}$/.test(id)||!/^[a-f0-9]{64}$/.test(revision))throw new PublicationError("发布版本无效。");
  try {
    const responses = await Promise.all(seaLocales.map(lang=>fetch(site+"/"+lang+"/products/"+id,{
      cache:"no-store",redirect:"error",signal:AbortSignal.timeout(12000),
    })));
    return (await Promise.all(responses.map(async response=>
      response.ok && (await response.text()).includes('data-publication-revision="'+revision+'"'),
    ))).every(Boolean);
  } catch { return false; }
}
