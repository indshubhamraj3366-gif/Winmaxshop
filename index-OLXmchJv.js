import{u as xe,r as s,j as e}from"./index-BY8dZYVM.js";import{u as de,i as pe,o as fe,r as y,d as w,g as R,a as W}from"./security.functions-Yi7NIvCR.js";import{g as ue,a as be}from"./device-fingerprint-BUfoRoR6.js";const J=n=>{if(n==null)return null;if(typeof n=="number")return n<1e12?n*1e3:n;const a=Number(n);if(!Number.isNaN(a)&&a>0)return a<1e12?a*1e3:a;const t=Date.parse(n);return Number.isNaN(t)?null:t};function H(n,a,t){const i=J(a.createdAt??a.created_at)??t;let o=J(a.expiresAt??a.expires_at??a.expiry);if(o==null){const l=typeof a.durationMs=="number"?a.durationMs:typeof(a.durationDays??a.duration_days??a.validityDays)=="number"?(a.durationDays??a.duration_days??a.validityDays)*864e5:null;l!=null&&(o=i+l)}return{keyId:n,code:a.code??"",username:a.username??"Nexora User",userId:a.userId??a.user_id??a.uid??n.slice(0,8).toUpperCase(),subscription:a.subscription??a.plan??a.tier??"Premium",createdAt:i,expiresAt:o,loginAt:t}}async function me(n,a){const t=n.trim();if(!t)return{ok:!1,message:"Please enter your access key"};try{const o=(await R(y(w,"keys"))).val()??{},l=Object.entries(o).find(([,v])=>{if(v.code!==t)return!1;const m=v.status??"active";return m!=="disabled"&&m!=="inactive"});if(!l)return{ok:!1,message:"Invalid Access Key"};const[d,g]=l,u=H(d,g,a);return u.expiresAt!=null&&u.expiresAt<=a?{ok:!1,message:"Subscription Expired",expired:!0,session:u}:(await W(y(w,`keys/${d}`),{lastLoginAt:a}),{ok:!0,session:u})}catch(i){return console.error("[login] validation error:",i),{ok:!1,message:"Invalid Access Key"}}}async function ge(n,a){try{const i=(await R(y(w,`keys/${n.keyId}`))).val();if(!i||i.code!==n.code)return{ok:!1,expired:!1};const o=i.status??"active";if(o==="disabled"||o==="inactive")return{ok:!1,expired:!1};const l=H(n.keyId,i,n.loginAt);return l.expiresAt!=null&&l.expiresAt<=a?{ok:!1,expired:!0}:{ok:!0,session:l}}catch(t){return console.error("[session] revalidation error:",t),{ok:!1,expired:!1}}}const G=["Hello 👋","Welcome Back ✨","Ready to continue?","Let's go 🚀"];function he(){const n=s.useRef(0),[,a]=s.useState(0);return s.useEffect(()=>{const t=fe(y(w,".info/serverTimeOffset"),i=>{const o=i.val();typeof o=="number"&&(n.current=o,a(l=>l+1))});return()=>t()},[]),()=>Date.now()+n.current}function ke(n){if(n<=0)return{d:0,h:0,m:0,s:0,label:"Expired"};const a=Math.floor(n/1e3),t=Math.floor(a/86400),i=Math.floor(a%86400/3600),o=Math.floor(a%3600/60),l=a%60,d=u=>u.toString().padStart(2,"0"),g=t>0?`${t}d ${d(i)}:${d(o)}:${d(l)}`:`${d(i)}:${d(o)}:${d(l)}`;return{d:t,h:i,m:o,s:l,label:g}}function U(n){if(n==null)return"—";try{return new Date(n).toLocaleString(void 0,{year:"numeric",month:"short",day:"2-digit",hour:"2-digit",minute:"2-digit"})}catch{return"—"}}function Se(){const n=xe(),a=de(pe),t=he(),[i,o]=s.useState(""),[l,d]=s.useState(!0),[g,u]=s.useState(!1),[v,m]=s.useState(null),[O,$]=s.useState(0),[q,ee]=s.useState(0),[ae,X]=s.useState(!0),[ne,T]=s.useState(!1),[D,j]=s.useState(!1),[se,E]=s.useState(!1),[c,I]=s.useState(null),[te,Y]=s.useState(!1),P=s.useRef(!1);s.useEffect(()=>{try{const x=new URLSearchParams(window.location.search).get("revoked"),b=sessionStorage.getItem("nx_logout_reason");if(x||b){m({ok:!1,message:b||"Your access key has been revoked, deleted, or expired. Please contact support or obtain a valid key."}),x==="expired"&&j(!0);try{sessionStorage.removeItem("nx_logout_reason")}catch{}try{localStorage.removeItem("nx_session"),localStorage.removeItem("loggedIn")}catch{}const p=new URL(window.location.href);p.searchParams.delete("revoked"),window.history.replaceState({},"",p.pathname+p.search)}}catch{}},[]),s.useEffect(()=>{if(P.current)return;P.current=!0;let r=null;try{r=localStorage.getItem("nx_session")}catch{}if(!r)return;let x=null;try{x=JSON.parse(r)}catch{try{localStorage.removeItem("nx_session")}catch{}return}x?.keyId&&(I(x),Y(!0),(async()=>{await new Promise(S=>setTimeout(S,250));const b=await ge(x,t());if(b.ok){try{localStorage.setItem("nx_session",JSON.stringify(b.session)),localStorage.setItem("loggedIn","true")}catch{}I(b.session),Y(!1),n({to:"/home"})}else{Y(!1),b.expired&&j(!0);try{localStorage.removeItem("nx_session"),localStorage.removeItem("loggedIn")}catch{}I(null)}})())},[]);const[L,Q]=s.useState(null),[ie,re]=s.useState(0);s.useEffect(()=>{const r=setInterval(()=>re(x=>x+1),1e3);return()=>clearInterval(r)},[]),s.useEffect(()=>{const r=setInterval(()=>{X(!1),setTimeout(()=>{ee(x=>(x+1)%G.length),X(!0)},450)},3800);return()=>clearInterval(r)},[]);const N=s.useMemo(()=>c?.expiresAt?c.expiresAt-t():null,[c,ie]);s.useEffect(()=>{c?.expiresAt&&N!=null&&N<=0&&!D&&(j(!0),T(!1),localStorage.removeItem("loggedIn"),localStorage.removeItem("nx_session"))},[N,c,D]);const oe=async r=>{if(r.preventDefault(),g)return;if(!l){m({ok:!1,message:"Please accept the agreements first"}),$(f=>f+1);return}const b=r.currentTarget.querySelector(".nx-submit");if(b){const f=b.getBoundingClientRect();Q({x:f.width/2,y:f.height/2,k:Date.now()}),setTimeout(()=>Q(null),650)}u(!0),m(null);const S=t(),p=await me(i,S);if(p.ok){const f=ue(),z=be();let _=null,h=null;try{_=(await a({data:{keyId:p.session.keyId,code:p.session.code,deviceId:f,ua:z.ua,platform:z.platform}})).sessionId}catch(A){const k=A instanceof Error?A.message:"";if(k==="device_limit_reached"||k==="expired"||k==="disabled"||k==="invalid_key"||k==="rate_limited")h=k;else{console.warn("[login] issueSession fallback:",A);try{const C=`keys/${p.session.keyId}`,B=(await R(y(w,C))).val()??{},F=B.devices??{},ce=typeof B.maxDevices=="number"?B.maxDevices:2;if(!F[f]&&Object.keys(F).length>=ce)h="device_limit_reached";else{const Z=typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`${Date.now()}-${Math.random().toString(36).slice(2)}`;await W(y(w,`${C}/devices/${f}`),{ts:S,ua:z.ua,platform:z.platform}),await W(y(w,`${C}/activeSessions/${Z}`),{deviceId:f,ts:S,ua:z.ua}),_=Z}}catch(C){console.error("[login] fallback write failed:",C),_=typeof crypto<"u"&&"randomUUID"in crypto?crypto.randomUUID():`${Date.now()}-${Math.random().toString(36).slice(2)}`}}}if(h){m({ok:!1,message:h==="device_limit_reached"?"Device limit reached. Contact admin to remove a device.":h==="expired"?"Subscription Expired":h==="disabled"?"This key has been disabled.":h==="rate_limited"?"Too many attempts. Please wait a moment.":"Invalid Access Key"}),$(k=>k+1),h==="expired"&&j(!0),u(!1);return}const V={...p.session,sessionId:_};m({ok:!0,message:"Access granted"}),I(V);try{localStorage.setItem("loggedIn","true"),localStorage.setItem("nx_session",JSON.stringify(V))}catch{}T(!0),setTimeout(()=>{n({to:"/home"})},2600)}else m({ok:!1,message:p.message}),$(f=>f+1),p.expired&&j(!0),u(!1)},le=i.length>0,M=N!=null?ke(N):null,K=c?c.expiresAt==null||(N??1)>0:!1;return e.jsxs(e.Fragment,{children:[e.jsx("style",{children:ye}),e.jsxs("main",{className:"nx-screen",children:[e.jsxs("div",{className:"nx-bg","aria-hidden":"true",children:[e.jsx("div",{className:"nx-blob nx-blob-1"}),e.jsx("div",{className:"nx-blob nx-blob-2"}),e.jsx("div",{className:"nx-blob nx-blob-3"}),e.jsx("div",{className:"nx-circle nx-c1"}),e.jsx("div",{className:"nx-circle nx-c2"}),e.jsx("div",{className:"nx-circle nx-c3"}),e.jsx("div",{className:"nx-circle nx-c4"}),e.jsx("span",{className:"nx-particle nx-p1"}),e.jsx("span",{className:"nx-particle nx-p2"}),e.jsx("span",{className:"nx-particle nx-p3"}),e.jsx("span",{className:"nx-particle nx-p4"}),e.jsx("span",{className:"nx-particle nx-p5"}),e.jsx("span",{className:"nx-particle nx-p6"}),e.jsx("span",{className:"nx-particle nx-p7"}),e.jsx("span",{className:"nx-particle nx-p8"}),e.jsx("div",{className:"nx-aurora"})]}),e.jsxs("button",{type:"button",className:"nx-info-btn","aria-label":"Account info",onClick:()=>E(r=>!r),children:[e.jsx("span",{className:"nx-info-pulse","aria-hidden":"true"}),e.jsxs("svg",{viewBox:"0 0 24 24",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"2.2",strokeLinecap:"round",strokeLinejoin:"round","aria-hidden":"true",children:[e.jsx("circle",{cx:"12",cy:"12",r:"9"}),e.jsx("path",{d:"M12 8h.01"}),e.jsx("path",{d:"M11 12h1v4h1"})]})]}),e.jsxs("section",{className:`nx-card ${O===0?"":O%2?"nx-shake-a":"nx-shake-b"}`,children:[e.jsxs("div",{className:"nx-avatar-stage",children:[e.jsxs("div",{className:`nx-bubble ${ae?"show":""}`,"aria-live":"polite",children:[G[q],e.jsx("span",{className:"nx-bubble-tail","aria-hidden":"true"})]}),e.jsxs("div",{className:"nx-avatar-wrap",children:[e.jsx("span",{className:"nx-avatar-ring","aria-hidden":"true"}),e.jsx("span",{className:"nx-avatar-ring nx-avatar-ring-2","aria-hidden":"true"}),e.jsx("div",{className:"nx-avatar-glow","aria-hidden":"true"}),e.jsxs("svg",{className:"nx-avatar",viewBox:"0 0 200 200",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[e.jsx("defs",{children:e.jsxs("radialGradient",{id:"ring",cx:"50%",cy:"50%",r:"50%",children:[e.jsx("stop",{offset:"80%",stopColor:"rgba(255,255,255,0.65)"}),e.jsx("stop",{offset:"100%",stopColor:"rgba(255,255,255,0.15)"})]})}),e.jsx("circle",{cx:"100",cy:"100",r:"92",fill:"url(#ring)"}),e.jsx("path",{d:"M55 95 Q60 45 100 45 Q140 45 145 95 Q140 78 120 75 Q110 70 100 72 Q85 70 80 78 Q65 80 55 95 Z",fill:"#1f1f24"}),e.jsx("ellipse",{cx:"100",cy:"105",rx:"34",ry:"38",fill:"#f6d3b3"}),e.jsxs("g",{className:"nx-eyes",children:[e.jsx("circle",{cx:"88",cy:"105",r:"2.6",fill:"#1f1f24"}),e.jsx("circle",{cx:"112",cy:"105",r:"2.6",fill:"#1f1f24"})]}),e.jsx("path",{d:"M88 122 Q100 132 112 122",stroke:"#9b3d3d",strokeWidth:"2.4",fill:"none",strokeLinecap:"round"}),e.jsx("path",{d:"M40 200 Q45 150 80 142 L120 142 Q155 150 160 200 Z",fill:"#2f5fd8"}),e.jsx("path",{d:"M92 142 L100 168 L108 142 Z",fill:"#ffffff",opacity:"0.95"}),e.jsx("path",{d:"M70 150 Q60 160 60 175",stroke:"#ffffff",strokeWidth:"2",fill:"none"}),e.jsx("g",{className:"nx-hand",children:e.jsx("path",{d:"M130 150 Q140 160 140 175",stroke:"#ffffff",strokeWidth:"2",fill:"none"})})]})]})]}),e.jsxs("header",{className:"nx-welcome",children:[e.jsxs("h1",{className:"nx-title",children:["Welcome Back ",e.jsx("span",{className:"nx-sparkle",children:"✨"})]}),e.jsx("p",{className:"nx-subtitle",children:"Enter your access key to continue"})]}),e.jsxs("form",{onSubmit:oe,className:"nx-form",noValidate:!0,children:[e.jsxs("label",{className:`nx-input-wrap ${le?"filled":""}`,children:[e.jsx("span",{className:"nx-input-icon","aria-hidden":"true",children:e.jsxs("svg",{viewBox:"0 0 24 24",width:"20",height:"20",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("circle",{cx:"8",cy:"15",r:"4"}),e.jsx("path",{d:"M10.85 12.15 19 4"}),e.jsx("path",{d:"m18 5 3 3"}),e.jsx("path",{d:"m15 8 3 3"})]})}),e.jsxs("div",{className:"nx-input-field",children:[e.jsx("span",{className:"nx-float-label",children:"Access Key"}),e.jsx("input",{type:"text",value:i,onChange:r=>o(r.target.value),placeholder:" ",autoComplete:"off",spellCheck:!1,className:"nx-input","aria-label":"Access key"})]}),e.jsx("span",{className:"nx-input-shimmer","aria-hidden":"true"})]}),e.jsxs("label",{className:"nx-check",children:[e.jsx("input",{type:"checkbox",checked:l,onChange:r=>d(r.target.checked)}),e.jsx("span",{className:"nx-check-box","aria-hidden":"true",children:e.jsx("svg",{viewBox:"0 0 24 24",width:"14",height:"14",fill:"none",stroke:"currentColor",strokeWidth:"3",strokeLinecap:"round",strokeLinejoin:"round",children:e.jsx("polyline",{points:"20 6 9 17 4 12"})})}),e.jsx("span",{className:"nx-check-text",children:"I accept all agreements"})]}),e.jsxs("button",{type:"submit",className:`nx-submit ${g?"loading":""}`,disabled:g,children:[e.jsx("span",{className:"nx-submit-glow","aria-hidden":"true"}),e.jsx("span",{className:"nx-submit-shine","aria-hidden":"true"}),L&&e.jsx("span",{className:"nx-ripple",style:{left:L.x,top:L.y},"aria-hidden":"true"},L.k),e.jsx("span",{className:"nx-submit-label",children:g?e.jsxs("span",{className:"nx-loader","aria-hidden":"true",children:[e.jsx("span",{}),e.jsx("span",{}),e.jsx("span",{})]}):"Submit"})]}),v&&e.jsx("p",{className:`nx-status ${v.ok?"ok":"err"}`,role:"status",children:v.message})]}),e.jsxs("div",{className:"nx-socials","aria-label":"Social links",children:[e.jsx("a",{href:"https://instagram.com",target:"_blank",rel:"noreferrer noopener",className:"nx-social","aria-label":"Instagram",children:e.jsxs("svg",{viewBox:"0 0 24 24",width:"22",height:"22",fill:"none",stroke:"currentColor",strokeWidth:"2",strokeLinecap:"round",strokeLinejoin:"round",children:[e.jsx("rect",{x:"3",y:"3",width:"18",height:"18",rx:"5"}),e.jsx("circle",{cx:"12",cy:"12",r:"4"}),e.jsx("circle",{cx:"17.5",cy:"6.5",r:"1",fill:"currentColor",stroke:"none"})]})}),e.jsx("a",{href:"https://t.me/+zJVib-Id65c0N2Nl",target:"_blank",rel:"noreferrer noopener",className:"nx-social nx-social-tg","aria-label":"Telegram",children:e.jsx("svg",{viewBox:"0 0 24 24",width:"22",height:"22",fill:"currentColor","aria-hidden":"true",children:e.jsx("path",{d:"M21.7 3.3 2.6 10.7c-1 .4-1 1.8.1 2.1l4.7 1.5 1.8 5.7c.2.7 1.1 1 1.6.4l2.6-2.7 4.8 3.5c.7.5 1.7.1 1.9-.7l3.3-15.4c.2-1-.8-1.9-1.7-1.6Zm-3.4 4.4-7.9 7.1c-.3.3-.5.6-.5 1l-.3 2.4-1.4-4.5 9.7-6.4c.5-.3 1 .3.4.4Z"})})})]})]}),te&&e.jsx("div",{className:"nx-modal-overlay",role:"dialog","aria-modal":"true","aria-label":"Verifying access",children:e.jsxs("div",{className:"nx-modal",style:{textAlign:"center"},children:[e.jsxs("div",{className:"nx-loader","aria-hidden":"true",style:{margin:"8px auto 14px"},children:[e.jsx("span",{}),e.jsx("span",{}),e.jsx("span",{})]}),e.jsx("h3",{className:"nx-modal-title",children:"Verifying Access…"}),e.jsx("p",{className:"nx-modal-sub",children:"Checking your session"})]})}),ne&&c&&e.jsx("div",{className:"nx-modal-overlay",role:"dialog","aria-modal":"true","aria-label":"Access granted",children:e.jsxs("div",{className:"nx-modal",children:[e.jsxs("div",{className:"nx-success-ring","aria-hidden":"true",children:[e.jsx("div",{className:"nx-success-pulse"}),e.jsx("div",{className:"nx-success-pulse nx-success-pulse-2"}),e.jsxs("svg",{viewBox:"0 0 52 52",className:"nx-success-check","aria-hidden":"true",children:[e.jsx("circle",{cx:"26",cy:"26",r:"24",fill:"none",stroke:"url(#nxg)",strokeWidth:"2.5"}),e.jsx("path",{d:"M14 27 L23 36 L39 18",fill:"none",stroke:"#ffffff",strokeWidth:"3.5",strokeLinecap:"round",strokeLinejoin:"round"}),e.jsx("defs",{children:e.jsxs("linearGradient",{id:"nxg",x1:"0",x2:"1",y1:"0",y2:"1",children:[e.jsx("stop",{offset:"0%",stopColor:"#5aa9ff"}),e.jsx("stop",{offset:"100%",stopColor:"#b06bff"})]})})]})]}),e.jsx("h2",{className:"nx-modal-title",children:"Login Success"}),e.jsx("p",{className:"nx-modal-sub",children:"Secure Access Granted • Connecting to Nexus AI Core…"}),e.jsxs("div",{className:"nx-info-grid",children:[e.jsxs("div",{className:"nx-info-row",children:[e.jsx("span",{children:"User"}),e.jsx("b",{children:c.username})]}),e.jsxs("div",{className:"nx-info-row",children:[e.jsx("span",{children:"Subscription"}),e.jsx("b",{children:c.subscription})]}),e.jsxs("div",{className:"nx-info-row",children:[e.jsx("span",{children:"Status"}),e.jsx("b",{className:"nx-badge nx-badge-ok",children:"Active"})]}),e.jsxs("div",{className:"nx-info-row",children:[e.jsx("span",{children:"Expires in"}),e.jsx("b",{className:"nx-countdown",children:M?M.label:"Lifetime"})]})]}),e.jsx("div",{className:"nx-progress",children:e.jsx("span",{})}),e.jsxs("div",{className:"nx-ai-dots","aria-hidden":"true",children:[e.jsx("span",{}),e.jsx("span",{}),e.jsx("span",{})]})]})}),D&&e.jsx("div",{className:"nx-modal-overlay",role:"dialog","aria-modal":"true","aria-label":"Subscription expired",children:e.jsxs("div",{className:"nx-modal nx-modal-err",children:[e.jsx("div",{className:"nx-success-ring","aria-hidden":"true",children:e.jsxs("svg",{viewBox:"0 0 52 52",className:"nx-success-check","aria-hidden":"true",children:[e.jsx("circle",{cx:"26",cy:"26",r:"24",fill:"none",stroke:"#ff8aa5",strokeWidth:"2.5"}),e.jsx("path",{d:"M18 18 L34 34 M34 18 L18 34",stroke:"#ffffff",strokeWidth:"3.5",strokeLinecap:"round"})]})}),e.jsx("h2",{className:"nx-modal-title",children:"Subscription Expired"}),e.jsx("p",{className:"nx-modal-sub",children:"Your access key has reached its expiry. Please renew to continue."}),e.jsxs("button",{type:"button",className:"nx-submit",style:{marginTop:8},onClick:()=>{j(!1),I(null),o("")},children:[e.jsx("span",{className:"nx-submit-glow","aria-hidden":"true"}),e.jsx("span",{className:"nx-submit-label",children:"Close"})]})]})}),se&&e.jsx("div",{className:"nx-modal-overlay",role:"dialog","aria-modal":"true","aria-label":"Account info",onClick:()=>E(!1),children:e.jsxs("div",{className:"nx-panel",onClick:r=>r.stopPropagation(),children:[e.jsxs("div",{className:"nx-panel-head",children:[e.jsxs("div",{className:"nx-panel-title",children:[e.jsx("span",{className:"nx-panel-dot"}),"Account Overview"]}),e.jsx("button",{className:"nx-panel-x",onClick:()=>E(!1),"aria-label":"Close",children:"×"})]}),c?e.jsxs("div",{className:"nx-info-grid",children:[e.jsxs("div",{className:"nx-info-row",children:[e.jsx("span",{children:"Username"}),e.jsx("b",{children:c.username})]}),e.jsxs("div",{className:"nx-info-row",children:[e.jsx("span",{children:"User ID"}),e.jsx("b",{className:"nx-mono",children:c.userId})]}),e.jsxs("div",{className:"nx-info-row",children:[e.jsx("span",{children:"Subscription"}),e.jsx("b",{children:c.subscription})]}),e.jsxs("div",{className:"nx-info-row",children:[e.jsx("span",{children:"Status"}),e.jsx("b",{className:`nx-badge ${K?"nx-badge-ok":"nx-badge-err"}`,children:K?"Active":"Expired"})]}),e.jsxs("div",{className:"nx-info-row",children:[e.jsx("span",{children:"Login"}),e.jsx("b",{children:U(c.loginAt)})]}),e.jsxs("div",{className:"nx-info-row",children:[e.jsx("span",{children:"Key Created"}),e.jsx("b",{children:U(c.createdAt)})]}),e.jsxs("div",{className:"nx-info-row",children:[e.jsx("span",{children:"Key Expires"}),e.jsx("b",{children:U(c.expiresAt)})]}),e.jsxs("div",{className:"nx-info-row nx-info-row-hero",children:[e.jsx("span",{children:"Remaining"}),e.jsx("b",{className:"nx-countdown",children:M?M.label:"Lifetime"})]})]}):e.jsx("p",{className:"nx-modal-sub",style:{padding:"8px 4px 4px"},children:"No active session. Enter a valid access key to view account details."})]})})]})]})}const ye=`
.nx-screen {
  position: relative;
  min-height: 100vh;
  min-height: 100svh;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 28px 22px;
  overflow: hidden;
  font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", sans-serif;
  color: #2a2348;
  background: linear-gradient(160deg, #c9d2ff 0%, #b4b9ff 45%, #a9b1ff 100%);
  -webkit-tap-highlight-color: transparent;
}

.nx-bg {
  position: absolute;
  inset: 0;
  z-index: 0;
  pointer-events: none;
  background:
    radial-gradient(1200px 700px at 10% 110%, rgba(255,255,255,0.45), transparent 60%),
    radial-gradient(900px 600px at 110% -10%, rgba(255,255,255,0.35), transparent 60%),
    linear-gradient(160deg, #cdd5ff 0%, #b6bcff 50%, #a6adff 100%);
  animation: nx-bg-shift 18s ease-in-out infinite alternate;
}

@keyframes nx-bg-shift {
  0%   { filter: hue-rotate(0deg) saturate(1); }
  100% { filter: hue-rotate(14deg) saturate(1.05); }
}

.nx-blob {
  position: absolute;
  border-radius: 50%;
  filter: blur(38px);
  opacity: 0.55;
  mix-blend-mode: screen;
  will-change: transform;
}
.nx-blob-1 { width: 340px; height: 340px; left: -110px; top: -80px; background: #e6e9ff; animation: nx-float 14s ease-in-out infinite; }
.nx-blob-2 { width: 280px; height: 280px; right: -90px; top: 38%; background: #c8cfff; animation: nx-float 18s ease-in-out infinite reverse; }
.nx-blob-3 { width: 260px; height: 260px; left: 18%; bottom: -110px; background: #d8ddff; animation: nx-float 20s ease-in-out infinite; }

.nx-circle {
  position: absolute;
  border-radius: 50%;
  background: rgba(255,255,255,0.22);
  box-shadow: inset 0 0 0 1px rgba(255,255,255,0.35);
  will-change: transform;
}
.nx-c1 { width: 100px; height: 100px; right: 12%; bottom: 22%; animation: nx-float 11s ease-in-out infinite; }
.nx-c2 { width: 150px; height: 150px; left: 28%; bottom: 6%; animation: nx-float 13s ease-in-out infinite reverse; opacity: 0.7; }
.nx-c3 { width: 64px; height: 64px; right: 26%; bottom: 14%; animation: nx-float 9s ease-in-out infinite; opacity: 0.8; }
.nx-c4 { width: 48px; height: 48px; left: 10%; top: 24%; animation: nx-float 12s ease-in-out infinite reverse; }

.nx-particle {
  position: absolute;
  width: 6px; height: 6px;
  border-radius: 50%;
  background: rgba(255,255,255,0.85);
  box-shadow: 0 0 12px rgba(255,255,255,0.9);
  opacity: 0;
  will-change: transform, opacity;
}
.nx-p1 { left: 18%; top: 80%; animation: nx-rise 9s ease-in infinite; }
.nx-p2 { left: 70%; top: 88%; animation: nx-rise 11s ease-in infinite 1.4s; }
.nx-p3 { left: 40%; top: 92%; animation: nx-rise 13s ease-in infinite 2.2s; }
.nx-p4 { left: 85%; top: 78%; animation: nx-rise 10s ease-in infinite 3.1s; }
.nx-p5 { left: 8%; top: 70%; animation: nx-rise 12s ease-in infinite 4s; }

@keyframes nx-rise {
  0%   { transform: translateY(0) scale(0.6); opacity: 0; }
  20%  { opacity: 0.9; }
  100% { transform: translateY(-360px) scale(1); opacity: 0; }
}

@keyframes nx-float {
  0%, 100% { transform: translate3d(0,0,0); }
  50%      { transform: translate3d(8px,-16px,0); }
}

.nx-card {
  position: relative;
  z-index: 1;
  width: 100%;
  max-width: 420px;
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 18px;
  animation: nx-fade-up 0.7s cubic-bezier(.2,.8,.2,1) both;
}

@keyframes nx-fade-up {
  from { opacity: 0; transform: translateY(16px); }
  to   { opacity: 1; transform: translateY(0); }
}

/* Avatar stage */
.nx-avatar-stage {
  position: relative;
  display: flex;
  justify-content: center;
  margin: 4px 0 2px;
}
.nx-bubble {
  position: absolute;
  top: -6px;
  right: 50%;
  transform: translateX(78px) translateY(-6px);
  background: rgba(255,255,255,0.85);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border: 1px solid rgba(255,255,255,0.9);
  color: #3a3370;
  font-size: 13px;
  font-weight: 600;
  padding: 8px 12px;
  border-radius: 14px;
  box-shadow: 0 12px 28px -14px rgba(90,80,200,0.55);
  opacity: 0;
  transition: opacity .5s ease, transform .5s cubic-bezier(.2,.8,.2,1);
  pointer-events: none;
  white-space: nowrap;
}
.nx-bubble.show {
  opacity: 1;
  transform: translateX(78px) translateY(-12px);
}
.nx-bubble-tail {
  position: absolute;
  left: 14px; bottom: -6px;
  width: 12px; height: 12px;
  background: rgba(255,255,255,0.85);
  border-right: 1px solid rgba(255,255,255,0.9);
  border-bottom: 1px solid rgba(255,255,255,0.9);
  transform: rotate(45deg);
}

.nx-avatar-wrap {
  position: relative;
  width: 130px;
  height: 130px;
  animation: nx-breathe 4.5s ease-in-out infinite;
  will-change: transform;
}
@keyframes nx-breathe {
  0%, 100% { transform: translateY(0) scale(1); }
  50%      { transform: translateY(-6px) scale(1.025); }
}
.nx-avatar-glow {
  position: absolute;
  inset: -16px;
  border-radius: 50%;
  background: radial-gradient(closest-side, rgba(255,255,255,0.75), rgba(255,255,255,0));
  filter: blur(8px);
}
.nx-avatar-ring,
.nx-avatar-ring-2 {
  position: absolute;
  inset: -8px;
  border-radius: 50%;
  border: 1.5px solid rgba(255,255,255,0.6);
  opacity: 0;
  animation: nx-ring 3.2s ease-out infinite;
}
.nx-avatar-ring-2 { animation-delay: 1.6s; }
@keyframes nx-ring {
  0%   { transform: scale(0.9); opacity: 0.7; }
  100% { transform: scale(1.35); opacity: 0; }
}
.nx-avatar {
  position: relative;
  width: 100%;
  height: 100%;
  border-radius: 50%;
  overflow: hidden;
  box-shadow: 0 14px 34px -12px rgba(60, 60, 130, 0.5);
  background: rgba(255,255,255,0.5);
}
.nx-eyes { animation: nx-blink 5s infinite; transform-origin: center; transform-box: fill-box; }
@keyframes nx-blink {
  0%, 92%, 100% { transform: scaleY(1); }
  95%           { transform: scaleY(0.1); }
}
.nx-hand { transform-origin: 130px 175px; animation: nx-wave 6s ease-in-out infinite; }
@keyframes nx-wave {
  0%, 80%, 100% { transform: rotate(0deg); }
  85%           { transform: rotate(-18deg); }
  90%           { transform: rotate(8deg); }
  95%           { transform: rotate(-10deg); }
}

/* Welcome */
.nx-welcome { text-align: center; margin-top: 2px; }
.nx-title {
  font-size: 26px;
  font-weight: 700;
  letter-spacing: -0.4px;
  margin: 0;
  background: linear-gradient(95deg, #2a2348 0%, #5a4ad0 60%, #7a5bff 100%);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}
.nx-sparkle {
  display: inline-block;
  animation: nx-sparkle 2.6s ease-in-out infinite;
}
@keyframes nx-sparkle {
  0%, 100% { transform: scale(1) rotate(0); opacity: 1; }
  50%      { transform: scale(1.15) rotate(8deg); opacity: 0.85; }
}
.nx-subtitle {
  font-size: 14px;
  margin: 6px 0 0;
  color: rgba(58, 51, 112, 0.72);
  font-weight: 500;
}

.nx-form { display: flex; flex-direction: column; gap: 14px; margin-top: 4px; }

/* Input */
.nx-input-wrap {
  position: relative;
  display: flex;
  align-items: center;
  border-radius: 18px;
  background: linear-gradient(135deg, rgba(255,255,255,0.6), rgba(255,255,255,0.28));
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  border: 1px solid rgba(255,255,255,0.7);
  box-shadow:
    0 10px 30px -14px rgba(80, 90, 200, 0.45),
    inset 0 1px 0 rgba(255,255,255,0.7);
  transition: box-shadow .3s ease, border-color .3s ease, transform .3s ease;
  overflow: hidden;
}
.nx-input-wrap:focus-within {
  border-color: rgba(150, 130, 255, 0.9);
  box-shadow:
    0 0 0 4px rgba(150, 130, 255, 0.18),
    0 16px 38px -12px rgba(120, 90, 240, 0.55),
    inset 0 1px 0 rgba(255,255,255,0.8);
  transform: translateY(-1px);
}
.nx-input-icon {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 46px;
  height: 56px;
  color: #6a5bff;
  animation: nx-key-jiggle 5s ease-in-out infinite;
}
@keyframes nx-key-jiggle {
  0%, 88%, 100% { transform: rotate(0); }
  92%           { transform: rotate(-10deg); }
  96%           { transform: rotate(8deg); }
}
.nx-input-field {
  position: relative;
  flex: 1;
  display: flex;
  align-items: stretch;
  height: 56px;
}
.nx-float-label {
  position: absolute;
  left: 2px;
  top: 50%;
  transform: translateY(-50%);
  font-size: 15px;
  color: rgba(60, 60, 110, 0.6);
  font-weight: 500;
  pointer-events: none;
  transition: all .25s cubic-bezier(.2,.8,.2,1);
}
.nx-input-wrap:focus-within .nx-float-label,
.nx-input-wrap.filled .nx-float-label {
  top: 10px;
  transform: translateY(0);
  font-size: 11px;
  color: #6a5bff;
  letter-spacing: 0.3px;
  text-transform: uppercase;
  font-weight: 700;
}
.nx-input {
  flex: 1;
  background: transparent;
  border: 0;
  outline: 0;
  font-size: 16px;
  padding: 22px 18px 8px 0;
  color: #2a2348;
  font-weight: 500;
}
.nx-input-shimmer {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  background: linear-gradient(110deg, transparent 30%, rgba(255,255,255,0.45) 50%, transparent 70%);
  transform: translateX(-100%);
  pointer-events: none;
  opacity: 0;
  transition: opacity .3s ease;
}
.nx-input-wrap:focus-within .nx-input-shimmer {
  opacity: 1;
  animation: nx-shimmer 2.4s ease-in-out infinite;
}
@keyframes nx-shimmer {
  0%   { transform: translateX(-100%); }
  100% { transform: translateX(100%); }
}

/* Checkbox */
.nx-check {
  display: flex;
  align-items: center;
  gap: 10px;
  padding: 2px 6px;
  font-size: 14px;
  color: #3b3a72;
  user-select: none;
  cursor: pointer;
}
.nx-check input { position: absolute; opacity: 0; pointer-events: none; }
.nx-check-box {
  width: 22px;
  height: 22px;
  border-radius: 7px;
  background: linear-gradient(135deg, #5aa9ff, #7c5bff);
  display: inline-flex;
  align-items: center;
  justify-content: center;
  color: #ffffff;
  box-shadow: 0 6px 16px -6px rgba(110, 90, 240, 0.7);
  transition: transform .2s cubic-bezier(.2,.8,.2,1), box-shadow .2s ease, opacity .2s ease;
  opacity: 0.35;
}
.nx-check-box svg { opacity: 0; transform: scale(0.6); transition: opacity .2s ease, transform .25s cubic-bezier(.2,.8,.2,1); }
.nx-check input:checked + .nx-check-box {
  opacity: 1;
  box-shadow: 0 8px 22px -6px rgba(110, 90, 240, 0.9), 0 0 0 4px rgba(120, 90, 240, 0.15);
  transform: scale(1.05);
}
.nx-check input:checked + .nx-check-box svg { opacity: 1; transform: scale(1); }
.nx-check-text { font-weight: 500; }

/* Submit */
.nx-submit {
  position: relative;
  margin-top: 6px;
  border: 0;
  border-radius: 16px;
  padding: 16px 20px;
  font-size: 17px;
  font-weight: 600;
  color: #fff;
  letter-spacing: 0.2px;
  cursor: pointer;
  background: linear-gradient(95deg, #5aa9ff 0%, #7a6bff 55%, #b06bff 100%);
  background-size: 200% 100%;
  box-shadow:
    0 18px 40px -14px rgba(120, 90, 240, 0.7),
    inset 0 1px 0 rgba(255,255,255,0.45);
  overflow: hidden;
  transition: transform .15s ease, box-shadow .2s ease, filter .2s ease;
  animation: nx-grad-shift 6s ease-in-out infinite;
  -webkit-tap-highlight-color: transparent;
}
@keyframes nx-grad-shift {
  0%, 100% { background-position: 0% 50%; }
  50%      { background-position: 100% 50%; }
}
.nx-submit:active { transform: scale(0.97); }
.nx-submit:disabled { cursor: not-allowed; }
.nx-submit.loading { filter: brightness(0.95); }
.nx-submit-shine {
  position: absolute;
  top: 0; left: -40%;
  width: 40%; height: 100%;
  background: linear-gradient(120deg, transparent, rgba(255,255,255,0.5), transparent);
  transform: skewX(-20deg);
  animation: nx-shine 3.6s ease-in-out infinite;
  pointer-events: none;
}
.nx-submit-label { position: relative; z-index: 1; display: inline-flex; align-items: center; justify-content: center; min-height: 22px; }

@keyframes nx-shine {
  0%   { left: -40%; }
  60%  { left: 120%; }
  100% { left: 120%; }
}

.nx-loader { display: inline-flex; gap: 6px; align-items: center; }
.nx-loader span {
  width: 8px; height: 8px; border-radius: 50%;
  background: #fff;
  animation: nx-dot 1s ease-in-out infinite;
}
.nx-loader span:nth-child(2) { animation-delay: .15s; }
.nx-loader span:nth-child(3) { animation-delay: .3s; }
@keyframes nx-dot {
  0%, 80%, 100% { transform: scale(0.6); opacity: 0.5; }
  40%           { transform: scale(1); opacity: 1; }
}

.nx-status {
  text-align: center;
  font-size: 13px;
  margin: 4px 0 0;
  font-weight: 600;
  animation: nx-fade-up 0.3s ease-out both;
}
.nx-status.ok  { color: #1f7a4d; }
.nx-status.err { color: #b53a4a; }

/* Socials */
.nx-socials {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 18px;
  margin-top: 6px;
}
.nx-social {
  width: 48px;
  height: 48px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  border-radius: 16px;
  background: linear-gradient(135deg, rgba(255,255,255,0.6), rgba(255,255,255,0.22));
  color: #6a5bff;
  border: 1px solid rgba(255,255,255,0.6);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  box-shadow: 0 10px 24px -10px rgba(90, 100, 200, 0.55);
  transition: transform .25s cubic-bezier(.2,.8,.2,1), box-shadow .25s ease, color .25s ease;
  animation: nx-float 6s ease-in-out infinite;
  -webkit-tap-highlight-color: transparent;
}
.nx-social:nth-child(2) { animation-delay: 0.8s; }
.nx-social:active { transform: scale(0.92); }
.nx-social:hover {
  color: #6a4bff;
  transform: translateY(-3px) scale(1.05);
  box-shadow: 0 16px 30px -10px rgba(120, 90, 240, 0.7);
}
.nx-social-tg { color: #4aa3ff; }

@media (max-width: 380px) {
  .nx-avatar-wrap { width: 116px; height: 116px; }
  .nx-title { font-size: 23px; }
  .nx-input { font-size: 15px; }
  .nx-submit { font-size: 16px; padding: 14px 18px; }
}

@media (prefers-reduced-motion: reduce) {
  .nx-bg, .nx-blob, .nx-circle, .nx-particle, .nx-avatar-wrap, .nx-avatar-ring, .nx-avatar-ring-2,
  .nx-submit, .nx-submit-shine, .nx-social, .nx-eyes, .nx-hand, .nx-input-icon, .nx-sparkle {
    animation: none !important;
  }
}

/* Aurora + extra particles */
.nx-aurora {
  position: absolute;
  inset: -20%;
  background:
    radial-gradient(40% 30% at 20% 30%, rgba(122,107,255,0.35), transparent 60%),
    radial-gradient(35% 28% at 80% 70%, rgba(90,169,255,0.32), transparent 60%),
    radial-gradient(30% 25% at 60% 20%, rgba(176,107,255,0.28), transparent 60%);
  filter: blur(40px);
  opacity: 0.7;
  animation: nx-aurora-shift 16s ease-in-out infinite alternate;
  pointer-events: none;
}
@keyframes nx-aurora-shift {
  0%   { transform: translate3d(0,0,0) scale(1); }
  100% { transform: translate3d(-3%,2%,0) scale(1.08); }
}
.nx-p6 { left: 55%; top: 84%; width: 4px; height: 4px; background: rgba(180,160,255,0.95); box-shadow: 0 0 14px rgba(160,140,255,0.95); animation: nx-rise 14s ease-in infinite 1s; }
.nx-p7 { left: 25%; top: 90%; width: 5px; height: 5px; background: rgba(150,200,255,0.95); box-shadow: 0 0 14px rgba(150,200,255,0.95); animation: nx-rise 11s ease-in infinite 2.6s; }
.nx-p8 { left: 92%; top: 86%; width: 3px; height: 3px; background: rgba(200,180,255,0.95); box-shadow: 0 0 12px rgba(200,180,255,0.95); animation: nx-rise 13s ease-in infinite 3.4s; }

/* Welcome glow */
.nx-title { text-shadow: 0 0 24px rgba(122,107,255,0.25); }

/* Avatar premium aura */
.nx-avatar-wrap::before {
  content: "";
  position: absolute;
  inset: -22px;
  border-radius: 50%;
  background: conic-gradient(from 0deg, rgba(90,169,255,0.0), rgba(122,107,255,0.55), rgba(176,107,255,0.45), rgba(90,169,255,0.0));
  filter: blur(14px);
  opacity: 0.7;
  animation: nx-spin 8s linear infinite;
  z-index: -1;
}
@keyframes nx-spin { to { transform: rotate(360deg); } }

/* Input premium neon */
.nx-input-wrap::after {
  content: "";
  position: absolute;
  inset: -1px;
  border-radius: inherit;
  pointer-events: none;
  box-shadow: 0 0 0 0 rgba(122,107,255,0);
  transition: box-shadow .35s ease;
}
.nx-input-wrap:focus-within::after {
  box-shadow: 0 0 28px 2px rgba(122,107,255,0.45), 0 0 60px -10px rgba(90,169,255,0.5);
}
.nx-input-icon { filter: drop-shadow(0 0 6px rgba(122,107,255,0.55)); }

/* Checkbox glow when checked */
.nx-check input:checked + .nx-check-box {
  filter: drop-shadow(0 0 10px rgba(122,107,255,0.6));
}

/* Submit premium glow + ripple */
.nx-submit-glow {
  position: absolute;
  inset: -2px;
  border-radius: inherit;
  background: linear-gradient(95deg, #5aa9ff, #7a6bff, #b06bff);
  filter: blur(18px);
  opacity: 0.55;
  z-index: 0;
  animation: nx-pulse-glow 2.6s ease-in-out infinite;
  pointer-events: none;
}
@keyframes nx-pulse-glow {
  0%, 100% { opacity: 0.45; transform: scale(1); }
  50%      { opacity: 0.75; transform: scale(1.02); }
}
.nx-submit:active { transform: scale(0.96); }
.nx-ripple {
  position: absolute;
  width: 8px; height: 8px;
  border-radius: 50%;
  background: rgba(255,255,255,0.55);
  transform: translate(-50%, -50%) scale(0);
  animation: nx-ripple 0.65s ease-out forwards;
  pointer-events: none;
  z-index: 2;
}
@keyframes nx-ripple {
  to { transform: translate(-50%, -50%) scale(60); opacity: 0; }
}

/* Success modal */
.nx-modal-overlay {
  position: fixed;
  inset: 0;
  z-index: 50;
  background: radial-gradient(60% 60% at 50% 50%, rgba(30,20,80,0.45), rgba(20,10,60,0.7));
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 24px;
  animation: nx-fade .3s ease both;
}
@keyframes nx-fade { from { opacity: 0; } to { opacity: 1; } }
.nx-modal {
  position: relative;
  width: 100%;
  max-width: 340px;
  border-radius: 26px;
  padding: 28px 22px 22px;
  background: linear-gradient(160deg, rgba(255,255,255,0.18), rgba(255,255,255,0.06));
  border: 1px solid rgba(255,255,255,0.35);
  box-shadow:
    0 30px 80px -20px rgba(60,40,180,0.6),
    inset 0 1px 0 rgba(255,255,255,0.4),
    0 0 60px rgba(122,107,255,0.35);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
  text-align: center;
  color: #fff;
  animation: nx-modal-in .5s cubic-bezier(.2,.8,.2,1) both;
}
@keyframes nx-modal-in {
  from { opacity: 0; transform: translateY(10px) scale(0.92); }
  to   { opacity: 1; transform: translateY(0) scale(1); }
}
.nx-success-ring {
  position: relative;
  width: 88px; height: 88px;
  margin: 4px auto 14px;
  display: flex; align-items: center; justify-content: center;
}
.nx-success-check {
  width: 88px; height: 88px;
  filter: drop-shadow(0 0 18px rgba(122,107,255,0.85));
  animation: nx-pop .5s cubic-bezier(.2,.8,.2,1) both .15s;
}
@keyframes nx-pop {
  from { opacity: 0; transform: scale(0.6); }
  to   { opacity: 1; transform: scale(1); }
}
.nx-success-pulse, .nx-success-pulse-2 {
  position: absolute;
  inset: 0;
  border-radius: 50%;
  border: 2px solid rgba(122,107,255,0.6);
  animation: nx-success-pulse 1.8s ease-out infinite;
}
.nx-success-pulse-2 { animation-delay: .9s; }
@keyframes nx-success-pulse {
  0%   { transform: scale(0.85); opacity: 0.8; }
  100% { transform: scale(1.6); opacity: 0; }
}
.nx-modal-title {
  margin: 6px 0 4px;
  font-size: 22px;
  font-weight: 700;
  letter-spacing: 0.2px;
  background: linear-gradient(95deg, #ffffff, #c9d2ff);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
  text-shadow: 0 0 24px rgba(122,107,255,0.35);
}
.nx-modal-sub {
  margin: 0 0 16px;
  font-size: 13px;
  font-weight: 500;
  color: rgba(230,225,255,0.8);
  letter-spacing: 0.2px;
}
.nx-progress {
  position: relative;
  width: 100%;
  height: 4px;
  border-radius: 999px;
  background: rgba(255,255,255,0.12);
  overflow: hidden;
  margin-bottom: 14px;
}
.nx-progress span {
  position: absolute;
  inset: 0;
  width: 40%;
  background: linear-gradient(95deg, #5aa9ff, #7a6bff, #b06bff);
  border-radius: 999px;
  box-shadow: 0 0 14px rgba(122,107,255,0.8);
  animation: nx-prog 1.6s ease-in-out infinite;
}
@keyframes nx-prog {
  0%   { transform: translateX(-110%); }
  100% { transform: translateX(260%); }
}
.nx-ai-dots {
  display: inline-flex;
  gap: 6px;
  align-items: center;
  justify-content: center;
}
.nx-ai-dots span {
  width: 6px; height: 6px; border-radius: 50%;
  background: #c8d0ff;
  box-shadow: 0 0 10px rgba(122,107,255,0.9);
  animation: nx-dot 1s ease-in-out infinite;
}
.nx-ai-dots span:nth-child(2) { animation-delay: .15s; }
.nx-ai-dots span:nth-child(3) { animation-delay: .3s; }

/* Shake on error */
@keyframes nx-shake {
  0%, 100% { transform: translateX(0); }
  20%      { transform: translateX(-8px); }
  40%      { transform: translateX(7px); }
  60%      { transform: translateX(-5px); }
  80%      { transform: translateX(4px); }
}
.nx-shake-a { animation: nx-shake .5s cubic-bezier(.36,.07,.19,.97) both; }
.nx-shake-b { animation: nx-shake .5s cubic-bezier(.36,.07,.19,.97) both; }

/* Info icon top-right */
.nx-info-btn {
  position: fixed;
  top: max(16px, env(safe-area-inset-top));
  right: 16px;
  z-index: 40;
  width: 44px; height: 44px;
  border-radius: 50%;
  border: 1px solid rgba(255,255,255,0.55);
  background: linear-gradient(135deg, rgba(255,255,255,0.55), rgba(255,255,255,0.18));
  backdrop-filter: blur(14px);
  -webkit-backdrop-filter: blur(14px);
  color: #5a4ad0;
  display: inline-flex; align-items: center; justify-content: center;
  box-shadow:
    0 10px 28px -10px rgba(120,90,240,0.7),
    0 0 0 0 rgba(122,107,255,0.5),
    inset 0 1px 0 rgba(255,255,255,0.7);
  cursor: pointer;
  transition: transform .2s ease, box-shadow .25s ease;
  -webkit-tap-highlight-color: transparent;
}
.nx-info-btn:hover { transform: translateY(-2px) scale(1.04); }
.nx-info-btn:active { transform: scale(0.94); }
.nx-info-pulse {
  position: absolute;
  inset: -2px;
  border-radius: 50%;
  border: 2px solid rgba(122,107,255,0.6);
  animation: nx-info-pulse 2s ease-out infinite;
  pointer-events: none;
}
@keyframes nx-info-pulse {
  0%   { transform: scale(0.9); opacity: 0.8; }
  100% { transform: scale(1.6); opacity: 0; }
}

/* Account panel */
.nx-panel {
  position: relative;
  width: 100%;
  max-width: 360px;
  border-radius: 24px;
  padding: 18px 18px 16px;
  background: linear-gradient(160deg, rgba(255,255,255,0.22), rgba(255,255,255,0.08));
  border: 1px solid rgba(255,255,255,0.4);
  box-shadow:
    0 30px 80px -20px rgba(60,40,180,0.55),
    inset 0 1px 0 rgba(255,255,255,0.45),
    0 0 60px rgba(122,107,255,0.3);
  backdrop-filter: blur(22px);
  -webkit-backdrop-filter: blur(22px);
  color: #fff;
  animation: nx-modal-in .45s cubic-bezier(.2,.8,.2,1) both;
}
.nx-panel-head {
  display: flex; align-items: center; justify-content: space-between;
  margin-bottom: 10px;
}
.nx-panel-title {
  display: inline-flex; align-items: center; gap: 8px;
  font-weight: 700; font-size: 15px; letter-spacing: 0.2px;
  background: linear-gradient(95deg, #ffffff, #c9d2ff);
  -webkit-background-clip: text; background-clip: text; color: transparent;
}
.nx-panel-dot {
  width: 8px; height: 8px; border-radius: 50%;
  background: #6affb0;
  box-shadow: 0 0 10px #6affb0;
  animation: nx-pulse-dot 1.6s ease-in-out infinite;
}
@keyframes nx-pulse-dot {
  0%, 100% { transform: scale(1); opacity: 1; }
  50%      { transform: scale(1.3); opacity: 0.6; }
}
.nx-panel-x {
  background: rgba(255,255,255,0.12);
  border: 1px solid rgba(255,255,255,0.25);
  color: #fff;
  width: 28px; height: 28px;
  border-radius: 50%;
  font-size: 18px; line-height: 1;
  cursor: pointer;
  display: inline-flex; align-items: center; justify-content: center;
  transition: transform .2s ease, background .2s ease;
}
.nx-panel-x:hover { background: rgba(255,255,255,0.22); transform: rotate(90deg); }

/* Info grid */
.nx-info-grid {
  display: flex; flex-direction: column;
  gap: 6px;
  margin: 10px 0 14px;
  padding: 10px;
  border-radius: 14px;
  background: rgba(255,255,255,0.07);
  border: 1px solid rgba(255,255,255,0.18);
}
.nx-info-row {
  display: flex; align-items: center; justify-content: space-between;
  font-size: 13px;
  padding: 4px 2px;
  color: rgba(230,225,255,0.78);
}
.nx-info-row b {
  color: #fff;
  font-weight: 600;
  font-size: 13.5px;
}
.nx-info-row-hero {
  margin-top: 4px;
  padding-top: 8px;
  border-top: 1px dashed rgba(255,255,255,0.18);
}
.nx-info-row-hero b { font-size: 15px; }
.nx-mono { font-family: ui-monospace, SFMono-Regular, Menlo, monospace; font-size: 12.5px !important; }
.nx-countdown {
  font-variant-numeric: tabular-nums;
  background: linear-gradient(95deg, #9fc6ff, #c9b6ff);
  -webkit-background-clip: text; background-clip: text; color: transparent;
  text-shadow: 0 0 18px rgba(122,107,255,0.5);
}
.nx-badge {
  font-size: 11.5px !important;
  font-weight: 700 !important;
  padding: 3px 9px;
  border-radius: 999px;
  letter-spacing: 0.4px;
  text-transform: uppercase;
}
.nx-badge-ok {
  color: #0c3b22 !important;
  background: linear-gradient(135deg, #7dffb1, #4ee59a);
  box-shadow: 0 0 14px rgba(78,229,154,0.55);
}
.nx-badge-err {
  color: #4a0c1a !important;
  background: linear-gradient(135deg, #ff9eb2, #ff6b86);
  box-shadow: 0 0 14px rgba(255,107,134,0.55);
}
.nx-modal-err { box-shadow: 0 30px 80px -20px rgba(180,40,80,0.6), inset 0 1px 0 rgba(255,255,255,0.4), 0 0 60px rgba(255,107,134,0.35); }
`;export{Se as component};
