/* Correction des réponses libres : tolère accents, articles, nom de famille seul et petites fautes.
   ALIAS : autres réponses acceptées, par réponse officielle. */
const ALIAS={
"Napoléon Ier":"napoleon;bonaparte;napoleon bonaparte;napoleon 1er;napoleon 1;napoleon premier",
"Louis XIV":"louis 14","Les Égyptiens":"egypte;egyptien","Christophe Colomb":"columbus",
"Cléopâtre":"cleopatre 7;cleopatre VII","Hannibal":"hannibal barca;annibal","Ibn Battûta":"ibn batouta;batouta",
"En Amérique du Sud":"amerique latine","L'Everest":"mont everest","Le Vatican":"cite du vatican;etat du vatican",
"Oulan-Bator":"ulaanbaatar","Astana":"noursoultan","Le Kilimandjaro":"kilimanjaro",
"Le dioxyde de carbone (CO2)":"co2;gaz carbonique","La baleine bleue":"baleine;rorqual bleu",
"L'azote":"diazote;n2","Gengis Khan":"gengis;genghis khan","Marie Curie":"marie sklodowska curie","Al-Khwârizmî":"khawarizmi;al khawarizmi;khwarizmi;khuwarizmi",
"L'ohm":"ohms","Léonard de Vinci":"leonardo da vinci;leonard","Les Mille et Une Nuits":"1001 nuits",
"Au Louvre":"musee du louvre","Kateb Yacine":"kateb;yacine kateb","Tous les quatre ans":"4;4 annees;chaque 4 ans",
"Le basket-ball":"basket","90 minutes":"1h30;1 heure 30;2 fois 45 minutes;2 x 45","42,195 km":"42;42 km;42.2;42.2 km;42 kilometres;42.195 kilometres",
"206":"200;201;202;203;204;205;207;208;209;210","Nouria Mérah-Benida":"merah;nouria merah",
"Oum Kalthoum":"oum kalsoum;kalsoum;om kalthoum;oum koulthoum;oum keltoum","Khaled":"cheb khaled",
"Mohammed Ali":"cassius clay","H2O":"h 2 o","La boxe":"boxe anglaise","100 °C":"100 degres celsius;100 degres"
};
const STOP=new Set("le la les l un une des du de d da en au aux a et the c est ce sont".split(" "));
const NUM={deux:2,trois:3,quatre:4,cinq:5,six:6,sept:7,huit:8,neuf:9,dix:10,onze:11,douze:12,treize:13,quatorze:14,quinze:15,seize:16,vingt:20,cent:100};
function words(s){
  let t=String(s).toLowerCase().replace(/œ/g,"oe").normalize("NFD").replace(/[\u0300-\u036f]/g,"")
    .replace(/quatre[ -]vingt[ -]dix/g,"90").replace(/quarante[ -]deux/g,"42").replace(/[^a-z0-9]+/g," ").trim().split(" ").filter(Boolean);
  const k=t.filter(w=>!STOP.has(w));
  return (k.length?k:t).map(w=>Object.hasOwn(NUM,w)?String(NUM[w]):w);
}
function dist(a,b){
  let p=Array.from({length:b.length+1},(_,i)=>i),q=null;
  for(let i=1;i<=a.length;i++){
    const c=[i];
    for(let j=1;j<=b.length;j++)c[j]=Math.min(p[j]+1,c[j-1]+1,p[j-1]+(a[i-1]===b[j-1]?0:1),q&&j>1&&a[i-1]===b[j-2]&&a[i-2]===b[j-1]?q[j-2]+1:99);
    q=p;p=c;
  }
  return p[b.length];
}
const digits=s=>s.replace(/\D/g,"");
/* distance si la réponse est assez proche, sinon Infinity */
function near(t,c){
  if(digits(t)!==digits(c))return Infinity;
  const d=dist(t,c),max=c.length<=4?0:c.length<=8?1:2;
  return d<=max?d:Infinity;
}
function closeness(t,cand,tail){
  const w=words(cand.replace(/\(.*?\)/g,""));let best=Infinity;
  for(let i=0;i<(tail?w.length:1);i++)best=Math.min(best,near(t,w.slice(i).join("")));
  return best;
}
function isRight(x,typed){
  typed=String(typed).replace(/(\S)\s*\(.*?\)/g,"$1");const w=words(typed),t=w.join("");if(!t)return false;
  if(x.a.includes(", ")) /* liste : il faut tous les éléments, dans n'importe quel ordre */
    return x.a.split(", ").every(it=>words(it).filter(k=>k!=="open").some(k=>w.some(z=>near(z,k)<Infinity)));
  const alias=(Object.hasOwn(ALIAS,x.a)?ALIAS[x.a].split(";"):[]);
  if(alias.some(a=>words(a).join("")===t))return true;
  const a=words(x.a);
  if(/^\d+$/.test(a[0])){
    const nums=w.filter(k=>/^\d+$/.test(k)),an=a.filter(k=>/^\d+$/.test(k));
    if(an.length===1)return nums.length>0&&nums[nums.length-1]===an[0];
    return nums.join()===an.join();
  }
  const good=Math.min(closeness(t,x.a,x.a!=="Le Tour de France"),...alias.map(k=>closeness(t,k,false)));
  const bad=Math.min(...x.w.map(k=>closeness(t,k,true)));
  return good<bad; /* à égalité avec une mauvaise réponse connue, c'est trop vague */
}
