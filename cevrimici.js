import {getApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getFirestore,doc,setDoc,deleteDoc,collection,onSnapshot,query,limit,serverTimestamp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-firestore.js";
const db=getFirestore(getApp());
let id=null;
try{id=localStorage.getItem("asure_ziyaretci")}catch(e){}
if(!id){id=Math.random().toString(36).slice(2)+Date.now().toString(36);try{localStorage.setItem("asure_ziyaretci",id)}catch(e){}}
const ref=doc(db,"presence",id);
const nabiz=()=>{if(!document.hidden)setDoc(ref,{t:serverTimestamp()}).catch(()=>{})};
nabiz();
setInterval(nabiz,30000);
document.addEventListener("visibilitychange",nabiz);
let kayitlar=[];
function say(){
  const simdi=Date.now();
  const n=kayitlar.filter(x=>simdi-x.t<90000).length;
  if(window.cevrimiciSayisiniGuncelle)window.cevrimiciSayisiniGuncelle(Math.max(n,1));
  kayitlar.filter(x=>simdi-x.t>600000).forEach(x=>deleteDoc(doc(db,"presence",x.id)).catch(()=>{}));
}
onSnapshot(query(collection(db,"presence"),limit(300)),s=>{
  kayitlar=s.docs.map(d=>{const t=d.data().t;return{id:d.id,t:t?t.toMillis():Date.now()}});
  say();
});
setInterval(say,15000);
