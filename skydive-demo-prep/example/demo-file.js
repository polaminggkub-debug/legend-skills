// Private demo copy only: a "choose a file" or "take a photo" button takes a made-up picture at once, so nobody has to use the computer's file window.
(()=>{const real=HTMLInputElement.prototype.click
const bg=(x,a,b)=>{const g=x.createLinearGradient(0,0,0,600);g.addColorStop(0,a);g.addColorStop(1,b);x.fillStyle=g;x.fillRect(0,0,800,600)}
const box=(x,c,l,t,w,h,r=10)=>{x.fillStyle=c;x.beginPath();x.roundRect(l,t,w,h,r);x.fill()}
const dot=(x,c,l,t,r)=>{x.fillStyle=c;x.beginPath();x.arc(l,t,r,0,7);x.fill()}
const txt=(x,s,l,t,z,c)=>{x.fillStyle=c;x.font=`bold ${z}px "Noto Sans Thai",Thonburi,sans-serif`;x.fillText(s,l,t)}
const DRAW={
 machine(x){bg(x,'#c9d3dc','#7d8894');box(x,'#e9edf0',90,60,620,470,18);box(x,'#1b2b3a',130,110,350,230,8);txt(x,'CNC 07',160,175,46,'#7fe3ff');txt(x,'READY',160,240,46,'#74f29a');txt(x,'6.0 bar',160,300,38,'#ffe08a');dot(x,'#2fbf5b',570,160,34);dot(x,'#e0a31a',570,250,34);dot(x,'#c9252d',570,340,42);for(let i=0;i<6;i++)box(x,'#aab4bd',130+i*60,390,44,44,6)},
 gauge(x){bg(x,'#d8cfc0','#9c917f');box(x,'#c3cbd2',60,250,680,46,4);box(x,'#c3cbd2',110,160,40,190,4);box(x,'#d6dde2',330,190,230,170,10);box(x,'#dfe9d2',360,220,170,70,6);txt(x,'25.00',376,272,52,'#1d2a1d');box(x,'#8f9aa3',340,150,40,180,4)},
 hole(x,t='10.20'){bg(x,'#b9c0c6','#878f97');box(x,'#dfe4e8',130,110,540,380,12);for(let i=0;i<18;i++){x.fillStyle='rgba(255,255,255,.35)';x.fillRect(130,120+i*20,540,3)}dot(x,'#8c959d',400,300,112);dot(x,'#23292f',400,300,96);x.strokeStyle='#d10027';x.lineWidth=5;x.beginPath();x.moveTo(304,300);x.lineTo(496,300);x.stroke();box(x,'#fff',300,430,200,54,8);txt(x,t+' mm',314,470,34,'#d10027')},
 area(x){bg(x,'#dfe6ea','#a9b4bb');box(x,'#7f9a86',0,360,800,240,0);x.fillStyle='#f2c21a';x.fillRect(0,372,800,14);x.fillRect(0,560,800,14);for(let i=0;i<3;i++){box(x,'#48637c',60+i*245,170,190,190,8);box(x,'#fff',85+i*245,195,140,54,6);txt(x,'CNC 0'+(i+5),98+i*245,234,32,'#1b2b3a')}},
 jig(x){bg(x,'#c4b69e','#8d7f66');box(x,'#5f6b76',120,330,560,120,8);box(x,'#8995a0',190,210,120,140,6);box(x,'#8995a0',490,210,120,140,6);box(x,'#dfe4e8',310,260,180,80,4);dot(x,'#2b343c',250,280,18);dot(x,'#2b343c',550,280,18)},
 sheet(x){bg(x,'#9aa4ad','#76808a');box(x,'#fff',190,40,420,530,4);txt(x,'ใบตรวจ',230,110,44,'#1b2b3a');for(let i=0;i<6;i++){x.fillStyle='#c3cbd2';x.fillRect(230,160+i*62,250,14);txt(x,'✓',520,178+i*62,38,'#0a7a35')}}}
HTMLInputElement.prototype.click=function(){if(this.type!=='file')return real.call(this)
 const o=[...document.querySelectorAll('[role=dialog]')].map(e=>e.innerText).join('\n'),has=(...w)=>w.some(k=>o.includes(k)),first=has('A-100','ล็อต 001')&&!has('ลูกค้าเคลม')
 const k=has('ลูกค้าเคลม')||first?'hole':has('เครื่องมือวัด')?'gauge':has('รับลูกค้า')?'area':has('รูปใบตรวจ','ใบตรวจชิ้นงาน','แบบชิ้นงาน','ผลตรวจให้ลูกค้า')?'sheet':has('ชิ้นงานอ้างอิง')?'hole':has('จิ๊ก','วัตถุดิบ','เครื่องมือตัด')?'jig':'machine'
 const c=document.createElement('canvas');c.width=800;c.height=600;let x=c.getContext('2d');DRAW[k](x,has('ลูกค้าเคลม')?'10.70':'10.20');let name=k+'.jpg',out=c
 // the first photo of the "first piece" job is blurred on purpose: the head sends it back
 if((first||localStorage.demoBlur)&&!has('รูปไม่ชัด')){out=document.createElement('canvas');out.width=800;out.height=600;x=out.getContext('2d');x.filter='blur(22px)';x.drawImage(c,-30,-20,860,640);name=k+'-blur.jpg'}
 out.toBlob(b=>{const d=new DataTransfer();d.items.add(new File([b],name,{type:'image/jpeg'}));this.files=d.files;this.dispatchEvent(new Event('change',{bubbles:true}))},'image/jpeg',.9)}})()

