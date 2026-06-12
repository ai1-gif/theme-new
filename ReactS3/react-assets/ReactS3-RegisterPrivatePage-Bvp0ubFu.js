import{n as e}from"./ReactS3-rolldown-runtime-N6H1J5CU.js";import{S as t,_ as n,n as r,o as i,r as a,t as o}from"./ReactS3-vendor-2gaZ57Wk.js";import"./ReactS3-client-CS-oTrcB.js";import"./ReactS3-LeftNav-Bylqc8E7.js";import{B as s,R as c,q as l,z as u}from"./ReactS3-api-ChjmVEFU.js";import"./ReactS3-mypage-DI1K3nKY.js";import"./ReactS3-coupon-CFqdFTx1.js";import{t as d}from"./ReactS3-AppLayout-Cse-IbDj.js";import{A as f,C as p,D as m,O as h,S as g,T as _,_ as v,a as y,b,c as x,d as S,f as C,g as w,h as T,i as E,j as D,l as O,m as k,n as A,o as j,p as M,r as N,s as P,t as F,u as I,v as L,w as R,x as z,y as B}from"./ReactS3-AuthShared-Bac2tNy0.js";var V=i(),H=e(t(),1),U=o(B,{target:`e18z99xb2`})({name:`1aya9j9`,styles:`padding-left:0;overflow:hidden`}),W=o(m,{target:`e18z99xb1`})({name:`1c03w9x`,styles:`flex:0 0 auto;width:auto;padding:0 12px;border-right:1px solid var(--color-border);border-radius:0`}),G=o(`div`,{target:`e18z99xb0`})({name:`zcv3o7`,styles:`width:1px;height:18px;background:var(--color-border);margin:0 4px`}),K=[`USDT`,`BTC`,`ETH`],q=({cryptoLabel:e,cryptoType:t,walletAddress:n,onCryptoChange:r,onWalletChange:i,walletError:a})=>(0,V.jsxs)(M,{style:{gridColumn:`1 / -1`},children:[(0,V.jsx)(b,{children:e}),(0,V.jsxs)(U,{children:[(0,V.jsx)(W,{as:`select`,value:t,onChange:r,children:K.map(e=>(0,V.jsx)(`option`,{value:e,children:e},e))}),(0,V.jsx)(G,{}),(0,V.jsx)(m,{placeholder:``,value:n,onChange:i,autoComplete:`off`})]}),a&&(0,V.jsx)(O,{children:a})]});function J(){let{t:e}=r([`register`,`common`]),t=n(),[i,o]=(0,H.useState)({userId:``,nickname:``,password:``,passwordConfirm:``,email:``,referrer:``,cryptoType:`USDT`,walletAddress:``}),[m,b]=(0,H.useState)(!1),[O,M]=(0,H.useState)(null),[B,U]=(0,H.useState)({}),W=(0,H.useRef)(null),[G,K]=(0,H.useState)(!1);(0,H.useEffect)(()=>{let e=new IntersectionObserver(([e])=>{K(e.isIntersecting)});return W.current&&e.observe(W.current),()=>e.disconnect()},[]);let J=(e,t,n,r)=>{M({type:e,title:n,message:t,onClose:r})},Y=(t,n=e(`common:alert.error`))=>{J(`alert`,t,n)},X=(t,n=e(`common:alert.success`),r)=>{J(`success`,t,n,r)},Z=()=>{let e=O?.onClose;M(null),e?.()},Q=e=>t=>{o(n=>({...n,[e]:t.target.value})),B[e]&&U(t=>({...t,[e]:``}))},$=()=>{let t={};i.userId.trim()?/^[a-zA-Z0-9]{3,12}$/.test(i.userId)||(t.userId=e(`general.errors.invalidId`)):t.userId=e(`general.errors.required`),i.nickname.trim()?(i.nickname.trim().length<3||i.nickname.trim().length>12)&&(t.nickname=e(`general.errors.invalidNickname`)):t.nickname=e(`general.errors.required`),i.password||(t.password=e(`general.errors.required`)),i.passwordConfirm?i.password!==i.passwordConfirm&&(t.passwordConfirm=e(`general.errors.passwordMismatch`)):t.passwordConfirm=e(`general.errors.required`),i.email&&!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(i.email)&&(t.email=e(`general.errors.invalidEmail`)),i.walletAddress.trim()||(t.walletAddress=e(`general.errors.required`)),U(t);let n=Object.values(t).find(Boolean);return n&&Y(n),!n};return(0,V.jsxs)(d,{children:[(0,V.jsx)(`style`,{children:`
        /* 1. PC STYLE (Inside the form) */
        .pc-submit-container {
          display: none; /* Hidden on mobile */
        }

        @media (min-width: 768px) {
          .pc-submit-container {
            display: flex;
            width: 100%;
            margin-top: 32px;
          }
          .pc-submit-btn {
            display: flex !important;
            width: 100% !important;
            height: 54px !important;
            min-height: 32px !important;
            max-height: 54px !important;
            padding: 16px !important;
            justify-content: center !important;
            align-items: center !important;
            gap: 8px !important;
            align-self: stretch !important;
            border-radius: 8px !important;
            background: var(--green-500) !important;
            border: none;
            cursor: pointer;
            
            /* Figma Typography Specs */
            color: var(--grey-900) !important;
            font-family: Pretendard, -apple-system, sans-serif;
            font-size: 18px !important;
            font-style: normal;
            font-weight: 700 !important;
            line-height: normal;
          }
          .pc-submit-btn:disabled {
            background: var(--grey-200) !important;
            color: rgba(255, 255, 255, 0.5) !important;
            cursor: not-allowed;
          }
        }

        /* 2. MOBILE STYLE (Floating) */
        .mobile-submit-container {
          display: flex;
          position: ${G?`absolute`:`fixed`};
          bottom: ${G?`380px`:`80px`};
          left: 50%;
          transform: translateX(-50%);
          width: calc(100% - 40px);
          max-width: 500px;
          z-index: 12;
          justify-content: center;
        }

        @media (min-width: 768px) {
          .mobile-submit-container {
            display: none; /* Hidden on PC */
          }
        }
      `}),(0,V.jsxs)(p,{style:{paddingBottom:`150px`,position:`relative`},children:[(0,V.jsx)(E,{}),(0,V.jsx)(g,{children:(0,V.jsxs)(j,{children:[(0,V.jsxs)(L,{children:[(0,V.jsx)(f,{children:e(`private.title`)}),(0,V.jsx)(x,{children:e(`private.desc`)})]}),(0,V.jsxs)(y,{children:[(0,V.jsxs)(C,{id:`register-private-form`,onSubmit:async n=>{if(n.preventDefault(),$()){b(!0);try{let n=await l({user_id:i.userId,user_nickname:i.nickname,user_password:i.password,user_email:i.email,regist_partner_code:i.referrer,join_type:`join_private`,coin_type_code:i.cryptoType,coin_address:i.walletAddress});n.RESULT_ST===`PASS`?X(e(`private.alerts.submitSuccess`,{defaultValue:`Registration completed.`}),void 0,()=>t(`/`)):Y(n.RESULT_MSG??n.RESULT_MESSAGE??n.MESSAGE??e(`general.errors.submitFailed`))}catch{Y(e(`general.errors.submitFailed`))}finally{b(!1)}}},children:[(0,V.jsxs)(I,{children:[(0,V.jsx)(F,{id:`id`,label:e(`private.fields.id`),placeholder:e(`private.fields.idPlaceholder`),actionText:e(`general.fields.checkDuplicate`),value:i.userId,onChange:Q(`userId`),onAction:async()=>{if(!i.userId){let t=e(`general.errors.required`);U(e=>({...e,userId:t})),Y(t);return}(await c(i.userId)).RESULT_ST===`PASS`?X(e(`general.alerts.idAvailable`)):Y(e(`general.alerts.idTaken`))},error:B.userId}),(0,V.jsx)(F,{id:`nick`,label:e(`private.fields.nickname`),placeholder:e(`private.fields.nicknamePlaceholder`),actionText:e(`general.fields.checkDuplicate`),value:i.nickname,onChange:Q(`nickname`),onAction:async()=>{if(!i.nickname){let t=e(`general.errors.required`);U(e=>({...e,nickname:t})),Y(t);return}(await u(i.nickname)).RESULT_ST===`PASS`?X(e(`general.alerts.nicknameAvailable`)):Y(e(`general.alerts.nicknameTaken`))},error:B.nickname}),(0,V.jsx)(R,{id:`pw`,label:e(`private.fields.password`),placeholder:``,value:i.password,onChange:Q(`password`),error:B.password}),(0,V.jsx)(R,{id:`pwc`,label:e(`private.fields.passwordConfirm`),placeholder:``,value:i.passwordConfirm,onChange:Q(`passwordConfirm`),error:B.passwordConfirm}),(0,V.jsx)(h,{id:`email`,label:e(`private.fields.email`),placeholder:e(`private.fields.emailPlaceholder`),value:i.email,onChange:Q(`email`),error:B.email}),(0,V.jsx)(F,{id:`ref`,label:e(`private.fields.referrer`),placeholder:e(`private.fields.referrer`),actionText:e(`private.fields.checkCode`),value:i.referrer,onChange:Q(`referrer`),onAction:async()=>{i.referrer&&((await s(i.referrer)).RESULT_ST===`PASS`?X(e(`general.alerts.referrerValid`)):Y(e(`general.alerts.referrerInvalid`)))}}),(0,V.jsx)(q,{cryptoLabel:e(`private.fields.crypto`),cryptoType:i.cryptoType,walletAddress:i.walletAddress,onCryptoChange:Q(`cryptoType`),onWalletChange:Q(`walletAddress`),walletError:B.walletAddress})]}),(0,V.jsxs)(k,{children:[(0,V.jsx)(v,{children:e(`private.guide.title`)}),(0,V.jsx)(w,{children:(0,V.jsx)(T,{children:(0,V.jsx)(a,{i18nKey:`private.guide.emailNotice`,ns:`register`,components:{1:(0,V.jsx)(`span`,{style:{color:`#FF4D4D`}})}})})})]}),(0,V.jsx)(`div`,{className:`pc-submit-container`,children:(0,V.jsx)(`button`,{type:`submit`,className:`pc-submit-btn`,disabled:m,children:m?`...`:e(`private.submitBtn`)})})]}),(0,V.jsx)(`div`,{ref:W,style:{height:`10px`}}),(0,V.jsx)(N,{children:(0,V.jsx)(A,{to:`/register`,children:e(`private.backLink`)})})]})]})}),(0,V.jsxs)(S,{children:[(0,V.jsx)(z,{"aria-hidden":`true`}),(0,V.jsx)(P,{children:e(`page.copyright`)})]}),(0,V.jsx)(`div`,{className:`mobile-submit-container`,children:(0,V.jsx)(_,{type:`submit`,form:`register-private-form`,disabled:m,style:{boxShadow:`0px 4px 12px rgba(0, 0, 0, 0.3)`},children:m?`...`:e(`private.submitBtn`)})}),O&&(0,V.jsx)(D,{type:O.type,title:O.title,message:O.message,buttonLabel:e(`common:alert.confirm`),onClose:Z})]})]})}export{J as RegisterPrivatePage};