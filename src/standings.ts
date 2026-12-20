import { ar, fmt, initials, playerCount, profileHref, teamHref, text } from './game-client';
import { companyLink, type Destination } from './company-links';

export type Row = Destination & {kind:'team'|'solo'; slug?:string; profile?:string|null; name:string; link?:string|null;
  points:number; place:number; players:number; total?:number; guest?:boolean; mine?:boolean};

export function row(data:Row) {
  const item = document.createElement('li');
  if (data.mine) item.className = 'mine';
  const main = document.createElement('a');
  main.className = 'rowMain';
  if (data.kind === 'team') main.href = teamHref(data.slug!);
  else if (data.profile) main.href = profileHref(data.profile,'board');
  const place = text('b',fmt.format(data.place),{className:'place',dir:'ltr'});
  if (data.place <= 3) place.dataset.medal = String(data.place);
  const badge = text('span',initials(data.name),{className:'chip',ariaHidden:'true'});
  badge.style.background = ['#70f3ed','#ffda79','#a3d5ee','#ffc69b','#beb4fb'][data.place % 5];
  const who = text('span','',{className:'who'});
  who.append(text('bdi',data.name,{className:'name'}));
  if (data.kind === 'team') who.append(text('small',playerCount(data.players)));
  const score = text('b',data.points.toLocaleString('en-US'),{className:'points',dir:'ltr'});
  score.append(text('span',ar?' نقطة':' points',{className:'srOnly'}));
  main.append(place,badge,who,score);
  item.append(main);
  if (data.link) {
    const site = companyLink({startup:data.startup,host:data.host,slug:data.link,name:ar?'الموقع':'Website'},'board');
    site.className = 'site';
    site.append(text('span',' ↗',{ariaHidden:'true'}));
    item.append(site);
  }
  return item;
}
