
const currency="ر.س";
let products=[
{id:"p1",name:"ندى الورد",category:"زهرية",desc:"نفحات وردية ناعمة بلمسة دافئة.",price:189,photo:"perfume-glass",options:["50 مل","100 مل"]},
{id:"p2",name:"دفء العود",category:"خشبية",desc:"رائحة عود دافئة بطابع خشبي.",price:245,photo:"perfume-oud",options:["50 مل","100 مل"]},
{id:"p3",name:"نسيم الحمضيات",category:"منعشة",desc:"نفحات حمضية مشرقة للاستخدام اليومي.",price:165,photo:"perfume-gold",options:["50 مل","100 مل"]},
{id:"p4",name:"عنبر المساء",category:"شرقية",desc:"نفحات عنبرية غنية للمساء.",price:229,photo:"perfume-oud",options:["50 مل","100 مل"]},
{id:"p5",name:"بتلات الياسمين",category:"زهرية",desc:"رائحة ياسمين هادئة ومشرقة.",price:175,photo:"perfume-glass",options:["50 مل","100 مل"]},
{id:"p6",name:"ظل الصندل",category:"خشبية",desc:"طابع خشبي ناعم بنفحات الصندل.",price:215,photo:"perfume-gold",options:["50 مل","100 مل"]},
{id:"p7",name:"صباح الندى",category:"منعشة",desc:"رائحة خفيفة مستوحاة من نضارة الصباح.",price:159,photo:"perfume-glass",options:["50 مل","100 مل"]},
{id:"p8",name:"مسك الحرير",category:"شرقية",desc:"نفحات مسك دافئة بطابع ناعم.",price:199,photo:"perfume-oud",options:["50 مل","100 مل"]}
];
const $=s=>document.querySelector(s), $$=s=>Array.from(document.querySelectorAll(s));
const esc=value=>String(value??"").replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const money=n=>`${Number(n).toLocaleString("en-US")} ${currency}`;
const photos=["perfume-glass","perfume-oud","perfume-gold"];
let category="all",favorites=new Set(),cart=[],selectedProduct=null,selectedOption="",orderData=null,toastTimer;
