import { locale } from './locale.mjs';

export type Result = {
  name:string; score:number; hits:number; streak:number; title:string;
  badge:number; day?:string;
};

const artwork = async (url:string) => {
  const image = new Image();
  image.src = url;
  await image.decode();
  return image;
};

export async function drawCard(result:Result, story:boolean, ar:boolean) {
  const [sea,medals] = await Promise.all([artwork('/tank.webp'),artwork('/medals.webp'),
    document.fonts.load('800 48px "Alexandria Variable"','تحدي شارك تانك 123 ' + result.name),
    document.fonts.load('800 48px "Big Shoulders Display Variable"','SHARK 123'),
    document.fonts.load('800 48px "Figtree Variable"','Shark ' + result.name)]);
  const canvas = document.createElement('canvas');
  const h = canvas.height = story ? 1920 : 1350;
  canvas.width = 1080;
  const c = canvas.getContext('2d')!;
  const gold = '#ffda66', aqua = '#63fff1', white = '#f4faff';
  const loc = locale(ar ? 'ar' : 'en');
  const num = (v:number) => v.toLocaleString(loc);
  function text(value:string,y:number,size:number,color=white,x=540,width=930,display=false) {
    c.direction = ar ? 'rtl':'ltr';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = color;
    c.font = `800 ${size}px "${ar?'Alexandria':display?'Big Shoulders Display':'Figtree'} Variable","Alexandria Variable",sans-serif`;
    c.fillText(value,x,y,width);
  }
  c.fillStyle='#02152b';
  c.fillRect(0,0,1080,h);
  const horizon = story?925:595;
  const w = story?1710:1300;
  c.save();
  if(ar){c.translate(1080,0);c.scale(-1,1)}
  c.drawImage(sea,1080-w,horizon-w*sea.height/sea.width,w,w*sea.height/sea.width);
  c.restore();
  const fade=c.createLinearGradient(0,0,0,horizon);
  fade.addColorStop(0,'#001229ee');
  fade.addColorStop(.42,'#00122900');
  fade.addColorStop(.62,'#02152b22');
  fade.addColorStop(1,'#02152b');
  c.fillStyle=fade;c.fillRect(0,0,1080,horizon);
  const glow=c.createRadialGradient(540,horizon,10,540,horizon,640);
  glow.addColorStop(0,'#00a7be40');glow.addColorStop(1,'#00a7be00');
  c.fillStyle=glow;c.fillRect(0,0,1080,h);
  c.lineWidth=3;c.strokeStyle='#64ffee65';
  c.beginPath();c.roundRect(30,30,1020,h-60,48);c.stroke();
  const top=story?215:93;
  c.shadowColor='#00152e';c.shadowBlur=18;
  text(ar?'تحدي شارك تانك':'SHARK CHALLENGE',top,ar?68:86,gold,540,940,true);
  const y=horizon-100;
  const cell=medals.width/4;
  c.drawImage(medals,result.badge%4*cell,Math.floor(result.badge/4)*cell,cell,cell,430,y-110,220,220);
  text(result.name,y+163,62);
  text(result.title,y+231,37,gold);
  text(num(result.score),y+365,ar?150:182,aqua,540,900,true);
  text(ar?'النقاط':'POINTS',y+485,38);
  c.shadowBlur=0;
  const stats=y+(story?630:580);
  c.fillStyle='#13406099';c.beginPath();c.roundRect(105,stats-56,870,112,30);c.fill();
  c.fillStyle='#7ed9f877';c.fillRect(539,stats-30,2,60);
  text(ar?num(result.hits)+' من '+num(10)+' صحيحة':num(result.hits)+' / 10 correct',stats,37,white,ar?755:325,380);
  text(ar?'أطول سلسلة '+num(result.streak):'Best streak '+num(result.streak),stats,37,white,ar?325:755,380);
  const foot=story?h-260:h-75;
  text(ar?'هل تتخطى نتيجتي؟':'Can you beat my score?',foot-80,50,gold);
  const date = result.day ? new Intl.DateTimeFormat(loc,{dateStyle:'medium',timeZone:'Africa/Cairo'}).format(new Date(result.day)) : '';
  text(date || (ar?'تدريب':'Practice'),foot-23,32,'#bde9ff');
  text('shark-tank-egypt.directory',foot+20,29,'#bde9ff');
  const blob = await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(),'image/png'));
  return new File([blob],story?'shark-story.png':'shark-score.png',{type:blob.type});
}
