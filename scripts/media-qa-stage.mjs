import sharp from 'sharp';
import { createHash } from 'node:crypto';
import { writeFile } from 'node:fs/promises';
import { makePNG } from './media-qa-fixtures.mjs';
if (process.env.VERCEL_ENV !== 'preview' || process.env.VERCEL_GIT_COMMIT_REF !== 'qa/media-854ed340e1d6') throw Error('Fixture build targets this preview only');
const target = new URL(process.env.SUPABASE_URL);
if (target.origin !== 'https://pohsefmowgthjskmbkyg.supabase.co') throw Error('Separate Preview Storage not configured for this test');
const prefix='qa-isolated/media-854ed340e1d6/', manifest=[];
async function upload(key,data,type){
  const url=target.origin+'/storage/v1/object/website-media/'+key;
  const token=process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!token) throw Error('Preview Storage unavailable');
  const result=await fetch(url,{method:'POST',headers:{apikey:token,Authorization:'Bearer '+token,'Content-Type':type,'cache-control':'86400','x-upsert':'false'},body:data});
  if (!result.ok) {
    const detail=await result.json().catch(()=>({}));
    if (![409,'409'].includes(detail.statusCode) && detail.error!=='Duplicate' && result.status!==409) throw Error('Fixture write failed, HTTP '+result.status+' '+JSON.stringify(detail.error));
  }
}
for(let n=0;n<3;n++){
  const key=prefix+'test-'+(n+1)+'.png',img=makePNG(n);
  const thumb=await sharp(img).rotate().resize(240,180,{fit:'contain',background:{r:0,g:0,b:0,alpha:0}}).webp({quality:75}).toBuffer();
  await upload(key,img,'image/png');await upload('admin-thumbnails/v1/'+key+'.webp',thumb,'image/webp');
  manifest.push({key,bytes:img.length,sha256:createHash('sha256').update(img).digest('hex'),thumbnailBytes:thumb.length});
}
await writeFile('public/media-qa-manifest.json',JSON.stringify(manifest));
console.log('Prepared three isolated QA originals and three thumbnails.');