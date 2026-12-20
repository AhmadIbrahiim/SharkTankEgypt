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

// Positions for the two formats: a Story (1080×1920) and a feed post (1080×1350).
const layouts = {
  // Story apps draw their own bars over the top and bottom ~250px, so the Story keeps its words between those
  // and gives the bottom band to the rank ladder, which can be covered without losing anything.
  story: { h:1920, art:1060, title:290, titleSize:[88,124], medal:[885,200], name:[1035,62], rank:[1105,34,58], score:[1235,200], points:[1350,38], stats:[1440,100,36], foot:[1515,165,1], cta:52, small:28, ladder:1790 },
  post: { h:1350, art:700, title:105, titleSize:[70,104], medal:[560,170], name:[690,54], rank:[754,30,52], score:[880,160], points:[975,34], stats:[1068,96,33], foot:[1150,170,0], cta:46, small:26, ladder:0 },
};

export async function drawCard(result:Result, story:boolean, ar:boolean) {
  const [sea,medals,logo] = await Promise.all([artwork('/tank.webp'),artwork('/medals.webp'),artwork('/logo.svg'),
    document.fonts.load('800 48px "Alexandria Variable"','تحدي شارك تانك 123 ' + result.name + result.title),
    document.fonts.load('800 48px "Big Shoulders Display Variable"','SHARK 123'),
    document.fonts.load('800 48px "Figtree Variable"','Shark ' + result.name + result.title)]);
  const L = story ? layouts.story : layouts.post;
  const canvas = document.createElement('canvas');
  const h = canvas.height = L.h;
  canvas.width = 1080;
  const c = canvas.getContext('2d')!;
  const gold = '#ffd15b', sun = '#fff200', aqua = '#5dfff3', ink = '#160f2e', white = '#f4faff';
  const loc = locale(ar ? 'ar' : 'en');
  const num = (v:number) => v.toLocaleString(loc);
  const font = (size:number, display=false) => `${display ? 900 : 800} ${size}px "${display && !ar ? 'Big Shoulders Display' : ar ? 'Alexandria' : 'Figtree'} Variable","Alexandria Variable",sans-serif`;
  function text(value:string,y:number,size:number,color=white,x=540,width=930,display=false) {
    c.direction = ar ? 'rtl':'ltr';
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.fillStyle = color;
    c.font = font(size,display);
    c.fillText(value,x,y,width);
  }

  // The shark art fills the top, fading into the dark sea behind the score.
  c.fillStyle = '#02152b';
  c.fillRect(0,0,1080,h);
  const w = L.art*sea.width/sea.height;
  c.save();
  if (ar) { c.translate(1080,0); c.scale(-1,1); }
  c.drawImage(sea,(1080-w)*.78,0,w,L.art);
  c.restore();
  const fade = c.createLinearGradient(0,0,0,L.art);
  fade.addColorStop(0,'#020f24ee');
  fade.addColorStop(.3,'#020f2400');
  fade.addColorStop(.6,'#020f2400');
  fade.addColorStop(1,'#02152b');
  c.fillStyle = fade; c.fillRect(0,0,1080,L.art);
  c.lineWidth = 3; c.strokeStyle = '#64ffee55';
  c.beginPath(); c.roundRect(30,30,1020,h-60,48); c.stroke();

  c.shadowColor = '#0a3a6a'; c.shadowOffsetY = 6;
  text(ar ? 'تحدي شارك تانك' : 'SHARK CHALLENGE',L.title,L.titleSize[ar ? 0 : 1],sun,540,940,true);
  c.shadowColor = '#000c'; c.shadowOffsetY = 12; c.shadowBlur = 24;
  const [my,ms] = L.medal, cell = medals.width/4;
  c.drawImage(medals,result.badge%4*cell,Math.floor(result.badge/4)*cell,cell,cell,540-ms/2,my-ms/2,ms,ms);
  c.shadowColor = 'transparent'; c.shadowOffsetY = 0; c.shadowBlur = 0;

  text(result.name,L.name[0],L.name[1]);
  // Rank in a gold pill sized to its text.
  const [ry,rs,rh] = L.rank;
  c.font = font(rs);
  const rw = Math.min(c.measureText(result.title).width+64,900);
  c.fillStyle = gold; c.beginPath(); c.roundRect(540-rw/2,ry-rh/2,rw,rh,rh/2); c.fill();
  text(result.title,ry+2,rs,ink,540,rw-40);

  c.shadowColor = '#5dfff355'; c.shadowBlur = 60;
  text(num(result.score),L.score[0],L.score[1],aqua,540,900,true);
  c.shadowColor = 'transparent'; c.shadowBlur = 0;
  text(ar ? 'نقطة' : 'POINTS',L.points[0],L.points[1]);

  const [sy,sh,ss] = L.stats;
  c.fillStyle = '#13406099'; c.beginPath(); c.roundRect(105,sy-sh/2,870,sh,30); c.fill();
  c.fillStyle = '#7ed9f855'; c.fillRect(539,sy-sh/4,2,sh/2);
  text(ar ? num(result.hits)+' من '+num(10)+' صحيحة' : num(result.hits)+' / 10 correct',sy,ss,white,ar ? 757 : 323,380);
  text(ar ? 'أطول سلسلة '+num(result.streak) : 'Best streak '+num(result.streak),sy,ss,white,ar ? 323 : 757,380);

  // Yellow panel with the dare, then the date and the address on their own lines: a floating card on the
  // Story, the card's footer on the post.
  const [fy,fh,floating] = L.foot;
  c.fillStyle = sun; c.beginPath();
  if (floating) c.roundRect(105,fy,870,fh,30); else c.roundRect(30,fy,1020,fh,[0,0,48,48]);
  c.fill();
  const inset = floating ? 135 : 65;
  c.drawImage(logo,ar ? 1080-inset-116 : inset,fy+(fh-116)/2,116,116);
  const date = result.day ? new Intl.DateTimeFormat(loc,{dateStyle:'medium',timeZone:'Africa/Cairo'}).format(new Date(result.day)) : '';
  text(ar ? 'هل تتخطى نتيجتي؟' : 'Can you beat my score?',fy+fh*.32,L.cta,ink);
  text(date || (ar ? 'تدريب' : 'Practice'),fy+fh*.62,L.small,ink);
  text('shark-tank-egypt.directory',fy+fh*.82,L.small,ink);

  // Story only: the eight career ranks, the player's own lit and the rest dimmed (all lit for a practice card).
  if (L.ladder) {
    const size = 84, gap = 18, start = 540-(8*size+7*gap)/2;
    for (let i = 0; i < 8; i++) {
      const x = ar ? 1080-start-size-i*(size+gap) : start+i*(size+gap);
      c.globalAlpha = result.badge > 7 || i === result.badge ? 1 : .35;
      c.drawImage(medals,i%4*cell,Math.floor(i/4)*cell,cell,cell,x,L.ladder-size/2,size,size);
    }
    c.globalAlpha = 1;
  }
  const blob = await new Promise<Blob>((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(),'image/png'));
  return new File([blob],story?'shark-story.png':'shark-score.png',{type:blob.type});
}
