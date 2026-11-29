const crcTable = Array.from({length:256}, (_,n) => { let c=n; for(let i=0;i<8;i++) c=c&1?0xedb88320^(c>>>1):c>>>1; return c>>>0; });
function chunk(kind, bytes) {
  const name=Buffer.from(kind), buf=Buffer.alloc(bytes.length+12); buf.writeUInt32BE(bytes.length); name.copy(buf,4); bytes.copy(buf,8); let crc=0xffffffff;
  for (const b of buf.subarray(4,-4)) crc=crcTable[(crc^b)&255]^(crc>>>8);
  buf.writeUInt32BE((crc^0xffffffff)>>>0,buf.length-4); return buf;
}
export function makePNG(i) {
  const w=480+i*30,h=300+i*13,raw=Buffer.alloc((w*4+1)*h);
  for(let y=0;y<h;y++) for(let x=0;x<w;x++){
    const p=y*(1+w*4)+1+4*x; raw[p]=(x*13+y*3+i*21)&255; raw[p+1]=(x+y*5+i*70)&255; raw[p+2]=(x*13+y*11+i*37)&255; raw[p+3]=(x<w/8 || y<h/10)?0:((x+y)%17===0?128:255);
  }
  const ihdr=Buffer.alloc(13);ihdr.writeUInt32BE(w);ihdr.writeUInt32BE(h,4);ihdr[8]=8;ihdr[9]=6;
  // Stored DEFLATE blocks produce identical PNGs on every platform.
  let a=1,b=0;for(const v of raw){a=(a+v)%65521;b=(b+a)%65521;}
  const segments=[Buffer.from([120,1])];
  for(let at=0;at<raw.length;at+=60000){const count=Math.min(60000,raw.length-at),block=Buffer.alloc(5);block[0]=at+count===raw.length?1:0;block.writeUInt16LE(count,1);block.writeUInt16LE(65535-count,3);segments.push(block,raw.subarray(at,at+count));}
  const adler=Buffer.alloc(4);adler.writeUInt32BE((b*65536+a)>>>0);segments.push(adler);
  return Buffer.concat([Buffer.from([137,80,78,71,13,10,26,10]),chunk('IHDR',ihdr),chunk('IDAT',Buffer.concat(segments)),chunk('IEND',Buffer.alloc(0))]);
}
