import {getApp} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-app.js";
import {getAuth,onAuthStateChanged,reauthenticateWithCredential,EmailAuthProvider,updatePassword} from "https://www.gstatic.com/firebasejs/10.14.1/firebase-auth.js";
const auth=getAuth(getApp());
const kutu=document.querySelector("#girisOverlay > div");
if(kutu){
  const b=document.createElement("button");
  b.type="button";b.textContent="Şifre değiştir";
  b.style.cssText="background:#e2e8f0;color:#334155;border:none;padding:8px;border-radius:8px;font-weight:600;cursor:pointer;display:none";
  b.onclick=async()=>{
    const u=auth.currentUser;if(!u)return;
    const eski=prompt("Şu anki şifren:");if(!eski)return;
    const yeni=prompt("Yeni şifre (en az 10 karakter, sadece harf ve rakam):");
    if(!yeni||yeni.length<10)return alert("Yeni şifre en az 10 karakter olmalı.");
    if(yeni!==prompt("Yeni şifreyi tekrar yaz:"))return alert("İki şifre aynı değil.");
    try{
      await reauthenticateWithCredential(u,EmailAuthProvider.credential(u.email,eski));
      await updatePassword(u,yeni);
      alert("Şifren değişti.");
    }catch(e){alert(e.code==="auth/invalid-credential"?"Şu anki şifre yanlış.":"Hata: "+e.code)}
  };
  kutu.insertBefore(b,kutu.lastChild);
  onAuthStateChanged(auth,u=>{b.style.display=u?"block":"none"});
}
