(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))s(o);new MutationObserver(o=>{for(const u of o)if(u.type==="childList")for(const c of u.addedNodes)c.tagName==="LINK"&&c.rel==="modulepreload"&&s(c)}).observe(document,{childList:!0,subtree:!0});function n(o){const u={};return o.integrity&&(u.integrity=o.integrity),o.referrerPolicy&&(u.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?u.credentials="include":o.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(o){if(o.ep)return;o.ep=!0;const u=n(o);fetch(o.href,u)}})();function Vx(i){return i&&i.__esModule&&Object.prototype.hasOwnProperty.call(i,"default")?i.default:i}var jh={exports:{}},nl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var __;function tb(){if(__)return nl;__=1;var i=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function n(s,o,u){var c=null;if(u!==void 0&&(c=""+u),o.key!==void 0&&(c=""+o.key),"key"in o){u={};for(var h in o)h!=="key"&&(u[h]=o[h])}else u=o;return o=u.ref,{$$typeof:i,type:s,key:c,ref:o!==void 0?o:null,props:u}}return nl.Fragment=t,nl.jsx=n,nl.jsxs=n,nl}var y_;function eb(){return y_||(y_=1,jh.exports=tb()),jh.exports}var oe=eb(),Kh={exports:{}},ce={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var x_;function nb(){if(x_)return ce;x_=1;var i=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),n=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),o=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),c=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),d=Symbol.for("react.memo"),g=Symbol.for("react.lazy"),v=Symbol.iterator;function _(L){return L===null||typeof L!="object"?null:(L=v&&L[v]||L["@@iterator"],typeof L=="function"?L:null)}var x={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},E=Object.assign,A={};function S(L,Z,pt){this.props=L,this.context=Z,this.refs=A,this.updater=pt||x}S.prototype.isReactComponent={},S.prototype.setState=function(L,Z){if(typeof L!="object"&&typeof L!="function"&&L!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,L,Z,"setState")},S.prototype.forceUpdate=function(L){this.updater.enqueueForceUpdate(this,L,"forceUpdate")};function y(){}y.prototype=S.prototype;function N(L,Z,pt){this.props=L,this.context=Z,this.refs=A,this.updater=pt||x}var U=N.prototype=new y;U.constructor=N,E(U,S.prototype),U.isPureReactComponent=!0;var w=Array.isArray,P={H:null,A:null,T:null,S:null,V:null},F=Object.prototype.hasOwnProperty;function z(L,Z,pt,xt,wt,Vt){return pt=Vt.ref,{$$typeof:i,type:L,key:Z,ref:pt!==void 0?pt:null,props:Vt}}function G(L,Z){return z(L.type,Z,void 0,void 0,void 0,L.props)}function D(L){return typeof L=="object"&&L!==null&&L.$$typeof===i}function C(L){var Z={"=":"=0",":":"=2"};return"$"+L.replace(/[=:]/g,function(pt){return Z[pt]})}var H=/\/+/g;function $(L,Z){return typeof L=="object"&&L!==null&&L.key!=null?C(""+L.key):Z.toString(36)}function lt(){}function ht(L){switch(L.status){case"fulfilled":return L.value;case"rejected":throw L.reason;default:switch(typeof L.status=="string"?L.then(lt,lt):(L.status="pending",L.then(function(Z){L.status==="pending"&&(L.status="fulfilled",L.value=Z)},function(Z){L.status==="pending"&&(L.status="rejected",L.reason=Z)})),L.status){case"fulfilled":return L.value;case"rejected":throw L.reason}}throw L}function ot(L,Z,pt,xt,wt){var Vt=typeof L;(Vt==="undefined"||Vt==="boolean")&&(L=null);var et=!1;if(L===null)et=!0;else switch(Vt){case"bigint":case"string":case"number":et=!0;break;case"object":switch(L.$$typeof){case i:case t:et=!0;break;case g:return et=L._init,ot(et(L._payload),Z,pt,xt,wt)}}if(et)return wt=wt(L),et=xt===""?"."+$(L,0):xt,w(wt)?(pt="",et!=null&&(pt=et.replace(H,"$&/")+"/"),ot(wt,Z,pt,"",function(Zt){return Zt})):wt!=null&&(D(wt)&&(wt=G(wt,pt+(wt.key==null||L&&L.key===wt.key?"":(""+wt.key).replace(H,"$&/")+"/")+et)),Z.push(wt)),1;et=0;var _t=xt===""?".":xt+":";if(w(L))for(var bt=0;bt<L.length;bt++)xt=L[bt],Vt=_t+$(xt,bt),et+=ot(xt,Z,pt,Vt,wt);else if(bt=_(L),typeof bt=="function")for(L=bt.call(L),bt=0;!(xt=L.next()).done;)xt=xt.value,Vt=_t+$(xt,bt++),et+=ot(xt,Z,pt,Vt,wt);else if(Vt==="object"){if(typeof L.then=="function")return ot(ht(L),Z,pt,xt,wt);throw Z=String(L),Error("Objects are not valid as a React child (found: "+(Z==="[object Object]"?"object with keys {"+Object.keys(L).join(", ")+"}":Z)+"). If you meant to render a collection of children, use an array instead.")}return et}function B(L,Z,pt){if(L==null)return L;var xt=[],wt=0;return ot(L,xt,"","",function(Vt){return Z.call(pt,Vt,wt++)}),xt}function q(L){if(L._status===-1){var Z=L._result;Z=Z(),Z.then(function(pt){(L._status===0||L._status===-1)&&(L._status=1,L._result=pt)},function(pt){(L._status===0||L._status===-1)&&(L._status=2,L._result=pt)}),L._status===-1&&(L._status=0,L._result=Z)}if(L._status===1)return L._result.default;throw L._result}var W=typeof reportError=="function"?reportError:function(L){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var Z=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof L=="object"&&L!==null&&typeof L.message=="string"?String(L.message):String(L),error:L});if(!window.dispatchEvent(Z))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",L);return}console.error(L)};function mt(){}return ce.Children={map:B,forEach:function(L,Z,pt){B(L,function(){Z.apply(this,arguments)},pt)},count:function(L){var Z=0;return B(L,function(){Z++}),Z},toArray:function(L){return B(L,function(Z){return Z})||[]},only:function(L){if(!D(L))throw Error("React.Children.only expected to receive a single React element child.");return L}},ce.Component=S,ce.Fragment=n,ce.Profiler=o,ce.PureComponent=N,ce.StrictMode=s,ce.Suspense=p,ce.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=P,ce.__COMPILER_RUNTIME={__proto__:null,c:function(L){return P.H.useMemoCache(L)}},ce.cache=function(L){return function(){return L.apply(null,arguments)}},ce.cloneElement=function(L,Z,pt){if(L==null)throw Error("The argument must be a React element, but you passed "+L+".");var xt=E({},L.props),wt=L.key,Vt=void 0;if(Z!=null)for(et in Z.ref!==void 0&&(Vt=void 0),Z.key!==void 0&&(wt=""+Z.key),Z)!F.call(Z,et)||et==="key"||et==="__self"||et==="__source"||et==="ref"&&Z.ref===void 0||(xt[et]=Z[et]);var et=arguments.length-2;if(et===1)xt.children=pt;else if(1<et){for(var _t=Array(et),bt=0;bt<et;bt++)_t[bt]=arguments[bt+2];xt.children=_t}return z(L.type,wt,void 0,void 0,Vt,xt)},ce.createContext=function(L){return L={$$typeof:c,_currentValue:L,_currentValue2:L,_threadCount:0,Provider:null,Consumer:null},L.Provider=L,L.Consumer={$$typeof:u,_context:L},L},ce.createElement=function(L,Z,pt){var xt,wt={},Vt=null;if(Z!=null)for(xt in Z.key!==void 0&&(Vt=""+Z.key),Z)F.call(Z,xt)&&xt!=="key"&&xt!=="__self"&&xt!=="__source"&&(wt[xt]=Z[xt]);var et=arguments.length-2;if(et===1)wt.children=pt;else if(1<et){for(var _t=Array(et),bt=0;bt<et;bt++)_t[bt]=arguments[bt+2];wt.children=_t}if(L&&L.defaultProps)for(xt in et=L.defaultProps,et)wt[xt]===void 0&&(wt[xt]=et[xt]);return z(L,Vt,void 0,void 0,null,wt)},ce.createRef=function(){return{current:null}},ce.forwardRef=function(L){return{$$typeof:h,render:L}},ce.isValidElement=D,ce.lazy=function(L){return{$$typeof:g,_payload:{_status:-1,_result:L},_init:q}},ce.memo=function(L,Z){return{$$typeof:d,type:L,compare:Z===void 0?null:Z}},ce.startTransition=function(L){var Z=P.T,pt={};P.T=pt;try{var xt=L(),wt=P.S;wt!==null&&wt(pt,xt),typeof xt=="object"&&xt!==null&&typeof xt.then=="function"&&xt.then(mt,W)}catch(Vt){W(Vt)}finally{P.T=Z}},ce.unstable_useCacheRefresh=function(){return P.H.useCacheRefresh()},ce.use=function(L){return P.H.use(L)},ce.useActionState=function(L,Z,pt){return P.H.useActionState(L,Z,pt)},ce.useCallback=function(L,Z){return P.H.useCallback(L,Z)},ce.useContext=function(L){return P.H.useContext(L)},ce.useDebugValue=function(){},ce.useDeferredValue=function(L,Z){return P.H.useDeferredValue(L,Z)},ce.useEffect=function(L,Z,pt){var xt=P.H;if(typeof pt=="function")throw Error("useEffect CRUD overload is not enabled in this build of React.");return xt.useEffect(L,Z)},ce.useId=function(){return P.H.useId()},ce.useImperativeHandle=function(L,Z,pt){return P.H.useImperativeHandle(L,Z,pt)},ce.useInsertionEffect=function(L,Z){return P.H.useInsertionEffect(L,Z)},ce.useLayoutEffect=function(L,Z){return P.H.useLayoutEffect(L,Z)},ce.useMemo=function(L,Z){return P.H.useMemo(L,Z)},ce.useOptimistic=function(L,Z){return P.H.useOptimistic(L,Z)},ce.useReducer=function(L,Z,pt){return P.H.useReducer(L,Z,pt)},ce.useRef=function(L){return P.H.useRef(L)},ce.useState=function(L){return P.H.useState(L)},ce.useSyncExternalStore=function(L,Z,pt){return P.H.useSyncExternalStore(L,Z,pt)},ce.useTransition=function(){return P.H.useTransition()},ce.version="19.1.1",ce}var S_;function im(){return S_||(S_=1,Kh.exports=nb()),Kh.exports}var Ft=im();const ib=Vx(Ft);var Zh={exports:{}},il={},Qh={exports:{}},Jh={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var M_;function ab(){return M_||(M_=1,(function(i){function t(B,q){var W=B.length;B.push(q);t:for(;0<W;){var mt=W-1>>>1,L=B[mt];if(0<o(L,q))B[mt]=q,B[W]=L,W=mt;else break t}}function n(B){return B.length===0?null:B[0]}function s(B){if(B.length===0)return null;var q=B[0],W=B.pop();if(W!==q){B[0]=W;t:for(var mt=0,L=B.length,Z=L>>>1;mt<Z;){var pt=2*(mt+1)-1,xt=B[pt],wt=pt+1,Vt=B[wt];if(0>o(xt,W))wt<L&&0>o(Vt,xt)?(B[mt]=Vt,B[wt]=W,mt=wt):(B[mt]=xt,B[pt]=W,mt=pt);else if(wt<L&&0>o(Vt,W))B[mt]=Vt,B[wt]=W,mt=wt;else break t}}return q}function o(B,q){var W=B.sortIndex-q.sortIndex;return W!==0?W:B.id-q.id}if(i.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;i.unstable_now=function(){return u.now()}}else{var c=Date,h=c.now();i.unstable_now=function(){return c.now()-h}}var p=[],d=[],g=1,v=null,_=3,x=!1,E=!1,A=!1,S=!1,y=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,U=typeof setImmediate<"u"?setImmediate:null;function w(B){for(var q=n(d);q!==null;){if(q.callback===null)s(d);else if(q.startTime<=B)s(d),q.sortIndex=q.expirationTime,t(p,q);else break;q=n(d)}}function P(B){if(A=!1,w(B),!E)if(n(p)!==null)E=!0,F||(F=!0,$());else{var q=n(d);q!==null&&ot(P,q.startTime-B)}}var F=!1,z=-1,G=5,D=-1;function C(){return S?!0:!(i.unstable_now()-D<G)}function H(){if(S=!1,F){var B=i.unstable_now();D=B;var q=!0;try{t:{E=!1,A&&(A=!1,N(z),z=-1),x=!0;var W=_;try{e:{for(w(B),v=n(p);v!==null&&!(v.expirationTime>B&&C());){var mt=v.callback;if(typeof mt=="function"){v.callback=null,_=v.priorityLevel;var L=mt(v.expirationTime<=B);if(B=i.unstable_now(),typeof L=="function"){v.callback=L,w(B),q=!0;break e}v===n(p)&&s(p),w(B)}else s(p);v=n(p)}if(v!==null)q=!0;else{var Z=n(d);Z!==null&&ot(P,Z.startTime-B),q=!1}}break t}finally{v=null,_=W,x=!1}q=void 0}}finally{q?$():F=!1}}}var $;if(typeof U=="function")$=function(){U(H)};else if(typeof MessageChannel<"u"){var lt=new MessageChannel,ht=lt.port2;lt.port1.onmessage=H,$=function(){ht.postMessage(null)}}else $=function(){y(H,0)};function ot(B,q){z=y(function(){B(i.unstable_now())},q)}i.unstable_IdlePriority=5,i.unstable_ImmediatePriority=1,i.unstable_LowPriority=4,i.unstable_NormalPriority=3,i.unstable_Profiling=null,i.unstable_UserBlockingPriority=2,i.unstable_cancelCallback=function(B){B.callback=null},i.unstable_forceFrameRate=function(B){0>B||125<B?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):G=0<B?Math.floor(1e3/B):5},i.unstable_getCurrentPriorityLevel=function(){return _},i.unstable_next=function(B){switch(_){case 1:case 2:case 3:var q=3;break;default:q=_}var W=_;_=q;try{return B()}finally{_=W}},i.unstable_requestPaint=function(){S=!0},i.unstable_runWithPriority=function(B,q){switch(B){case 1:case 2:case 3:case 4:case 5:break;default:B=3}var W=_;_=B;try{return q()}finally{_=W}},i.unstable_scheduleCallback=function(B,q,W){var mt=i.unstable_now();switch(typeof W=="object"&&W!==null?(W=W.delay,W=typeof W=="number"&&0<W?mt+W:mt):W=mt,B){case 1:var L=-1;break;case 2:L=250;break;case 5:L=1073741823;break;case 4:L=1e4;break;default:L=5e3}return L=W+L,B={id:g++,callback:q,priorityLevel:B,startTime:W,expirationTime:L,sortIndex:-1},W>mt?(B.sortIndex=W,t(d,B),n(p)===null&&B===n(d)&&(A?(N(z),z=-1):A=!0,ot(P,W-mt))):(B.sortIndex=L,t(p,B),E||x||(E=!0,F||(F=!0,$()))),B},i.unstable_shouldYield=C,i.unstable_wrapCallback=function(B){var q=_;return function(){var W=_;_=q;try{return B.apply(this,arguments)}finally{_=W}}}})(Jh)),Jh}var E_;function sb(){return E_||(E_=1,Qh.exports=ab()),Qh.exports}var $h={exports:{}},Nn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var T_;function rb(){if(T_)return Nn;T_=1;var i=im();function t(p){var d="https://react.dev/errors/"+p;if(1<arguments.length){d+="?args[]="+encodeURIComponent(arguments[1]);for(var g=2;g<arguments.length;g++)d+="&args[]="+encodeURIComponent(arguments[g])}return"Minified React error #"+p+"; visit "+d+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function n(){}var s={d:{f:n,r:function(){throw Error(t(522))},D:n,C:n,L:n,m:n,X:n,S:n,M:n},p:0,findDOMNode:null},o=Symbol.for("react.portal");function u(p,d,g){var v=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:o,key:v==null?null:""+v,children:p,containerInfo:d,implementation:g}}var c=i.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function h(p,d){if(p==="font")return"";if(typeof d=="string")return d==="use-credentials"?d:""}return Nn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Nn.createPortal=function(p,d){var g=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!d||d.nodeType!==1&&d.nodeType!==9&&d.nodeType!==11)throw Error(t(299));return u(p,d,null,g)},Nn.flushSync=function(p){var d=c.T,g=s.p;try{if(c.T=null,s.p=2,p)return p()}finally{c.T=d,s.p=g,s.d.f()}},Nn.preconnect=function(p,d){typeof p=="string"&&(d?(d=d.crossOrigin,d=typeof d=="string"?d==="use-credentials"?d:"":void 0):d=null,s.d.C(p,d))},Nn.prefetchDNS=function(p){typeof p=="string"&&s.d.D(p)},Nn.preinit=function(p,d){if(typeof p=="string"&&d&&typeof d.as=="string"){var g=d.as,v=h(g,d.crossOrigin),_=typeof d.integrity=="string"?d.integrity:void 0,x=typeof d.fetchPriority=="string"?d.fetchPriority:void 0;g==="style"?s.d.S(p,typeof d.precedence=="string"?d.precedence:void 0,{crossOrigin:v,integrity:_,fetchPriority:x}):g==="script"&&s.d.X(p,{crossOrigin:v,integrity:_,fetchPriority:x,nonce:typeof d.nonce=="string"?d.nonce:void 0})}},Nn.preinitModule=function(p,d){if(typeof p=="string")if(typeof d=="object"&&d!==null){if(d.as==null||d.as==="script"){var g=h(d.as,d.crossOrigin);s.d.M(p,{crossOrigin:g,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0})}}else d==null&&s.d.M(p)},Nn.preload=function(p,d){if(typeof p=="string"&&typeof d=="object"&&d!==null&&typeof d.as=="string"){var g=d.as,v=h(g,d.crossOrigin);s.d.L(p,g,{crossOrigin:v,integrity:typeof d.integrity=="string"?d.integrity:void 0,nonce:typeof d.nonce=="string"?d.nonce:void 0,type:typeof d.type=="string"?d.type:void 0,fetchPriority:typeof d.fetchPriority=="string"?d.fetchPriority:void 0,referrerPolicy:typeof d.referrerPolicy=="string"?d.referrerPolicy:void 0,imageSrcSet:typeof d.imageSrcSet=="string"?d.imageSrcSet:void 0,imageSizes:typeof d.imageSizes=="string"?d.imageSizes:void 0,media:typeof d.media=="string"?d.media:void 0})}},Nn.preloadModule=function(p,d){if(typeof p=="string")if(d){var g=h(d.as,d.crossOrigin);s.d.m(p,{as:typeof d.as=="string"&&d.as!=="script"?d.as:void 0,crossOrigin:g,integrity:typeof d.integrity=="string"?d.integrity:void 0})}else s.d.m(p)},Nn.requestFormReset=function(p){s.d.r(p)},Nn.unstable_batchedUpdates=function(p,d){return p(d)},Nn.useFormState=function(p,d,g){return c.H.useFormState(p,d,g)},Nn.useFormStatus=function(){return c.H.useHostTransitionStatus()},Nn.version="19.1.1",Nn}var b_;function Hx(){if(b_)return $h.exports;b_=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(t){console.error(t)}}return i(),$h.exports=rb(),$h.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var A_;function ob(){if(A_)return il;A_=1;var i=sb(),t=im(),n=Hx();function s(e){var a="https://react.dev/errors/"+e;if(1<arguments.length){a+="?args[]="+encodeURIComponent(arguments[1]);for(var r=2;r<arguments.length;r++)a+="&args[]="+encodeURIComponent(arguments[r])}return"Minified React error #"+e+"; visit "+a+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function o(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){var a=e,r=e;if(e.alternate)for(;a.return;)a=a.return;else{e=a;do a=e,(a.flags&4098)!==0&&(r=a.return),e=a.return;while(e)}return a.tag===3?r:null}function c(e){if(e.tag===13){var a=e.memoizedState;if(a===null&&(e=e.alternate,e!==null&&(a=e.memoizedState)),a!==null)return a.dehydrated}return null}function h(e){if(u(e)!==e)throw Error(s(188))}function p(e){var a=e.alternate;if(!a){if(a=u(e),a===null)throw Error(s(188));return a!==e?null:e}for(var r=e,l=a;;){var f=r.return;if(f===null)break;var m=f.alternate;if(m===null){if(l=f.return,l!==null){r=l;continue}break}if(f.child===m.child){for(m=f.child;m;){if(m===r)return h(f),e;if(m===l)return h(f),a;m=m.sibling}throw Error(s(188))}if(r.return!==l.return)r=f,l=m;else{for(var M=!1,b=f.child;b;){if(b===r){M=!0,r=f,l=m;break}if(b===l){M=!0,l=f,r=m;break}b=b.sibling}if(!M){for(b=m.child;b;){if(b===r){M=!0,r=m,l=f;break}if(b===l){M=!0,l=m,r=f;break}b=b.sibling}if(!M)throw Error(s(189))}}if(r.alternate!==l)throw Error(s(190))}if(r.tag!==3)throw Error(s(188));return r.stateNode.current===r?e:a}function d(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e;for(e=e.child;e!==null;){if(a=d(e),a!==null)return a;e=e.sibling}return null}var g=Object.assign,v=Symbol.for("react.element"),_=Symbol.for("react.transitional.element"),x=Symbol.for("react.portal"),E=Symbol.for("react.fragment"),A=Symbol.for("react.strict_mode"),S=Symbol.for("react.profiler"),y=Symbol.for("react.provider"),N=Symbol.for("react.consumer"),U=Symbol.for("react.context"),w=Symbol.for("react.forward_ref"),P=Symbol.for("react.suspense"),F=Symbol.for("react.suspense_list"),z=Symbol.for("react.memo"),G=Symbol.for("react.lazy"),D=Symbol.for("react.activity"),C=Symbol.for("react.memo_cache_sentinel"),H=Symbol.iterator;function $(e){return e===null||typeof e!="object"?null:(e=H&&e[H]||e["@@iterator"],typeof e=="function"?e:null)}var lt=Symbol.for("react.client.reference");function ht(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===lt?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case E:return"Fragment";case S:return"Profiler";case A:return"StrictMode";case P:return"Suspense";case F:return"SuspenseList";case D:return"Activity"}if(typeof e=="object")switch(e.$$typeof){case x:return"Portal";case U:return(e.displayName||"Context")+".Provider";case N:return(e._context.displayName||"Context")+".Consumer";case w:var a=e.render;return e=e.displayName,e||(e=a.displayName||a.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case z:return a=e.displayName||null,a!==null?a:ht(e.type)||"Memo";case G:a=e._payload,e=e._init;try{return ht(e(a))}catch{}}return null}var ot=Array.isArray,B=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,q=n.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,W={pending:!1,data:null,method:null,action:null},mt=[],L=-1;function Z(e){return{current:e}}function pt(e){0>L||(e.current=mt[L],mt[L]=null,L--)}function xt(e,a){L++,mt[L]=e.current,e.current=a}var wt=Z(null),Vt=Z(null),et=Z(null),_t=Z(null);function bt(e,a){switch(xt(et,a),xt(Vt,e),xt(wt,null),a.nodeType){case 9:case 11:e=(e=a.documentElement)&&(e=e.namespaceURI)?W0(e):0;break;default:if(e=a.tagName,a=a.namespaceURI)a=W0(a),e=Y0(a,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}pt(wt),xt(wt,e)}function Zt(){pt(wt),pt(Vt),pt(et)}function Wt(e){e.memoizedState!==null&&xt(_t,e);var a=wt.current,r=Y0(a,e.type);a!==r&&(xt(Vt,e),xt(wt,r))}function me(e){Vt.current===e&&(pt(wt),pt(Vt)),_t.current===e&&(pt(_t),Qo._currentValue=W)}var on=Object.prototype.hasOwnProperty,V=i.unstable_scheduleCallback,Ue=i.unstable_cancelCallback,re=i.unstable_shouldYield,ne=i.unstable_requestPaint,Nt=i.unstable_now,He=i.unstable_getCurrentPriorityLevel,Gt=i.unstable_ImmediatePriority,le=i.unstable_UserBlockingPriority,Ye=i.unstable_NormalPriority,je=i.unstable_LowPriority,O=i.unstable_IdlePriority,T=i.log,tt=i.unstable_setDisableYieldValue,ct=null,gt=null;function ut(e){if(typeof T=="function"&&tt(e),gt&&typeof gt.setStrictMode=="function")try{gt.setStrictMode(ct,e)}catch{}}var Ot=Math.clz32?Math.clz32:Yt,At=Math.log,Xt=Math.LN2;function Yt(e){return e>>>=0,e===0?32:31-(At(e)/Xt|0)|0}var St=256,Ut=4194304;function Kt(e){var a=e&42;if(a!==0)return a;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return e&4194048;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function kt(e,a,r){var l=e.pendingLanes;if(l===0)return 0;var f=0,m=e.suspendedLanes,M=e.pingedLanes;e=e.warmLanes;var b=l&134217727;return b!==0?(l=b&~m,l!==0?f=Kt(l):(M&=b,M!==0?f=Kt(M):r||(r=b&~e,r!==0&&(f=Kt(r))))):(b=l&~m,b!==0?f=Kt(b):M!==0?f=Kt(M):r||(r=l&~e,r!==0&&(f=Kt(r)))),f===0?0:a!==0&&a!==f&&(a&m)===0&&(m=f&-f,r=a&-a,m>=r||m===32&&(r&4194048)!==0)?a:f}function Ct(e,a){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&a)===0}function ue(e,a){switch(e){case 1:case 2:case 4:case 8:case 64:return a+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return a+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function X(){var e=St;return St<<=1,(St&4194048)===0&&(St=256),e}function Tt(){var e=Ut;return Ut<<=1,(Ut&62914560)===0&&(Ut=4194304),e}function Rt(e){for(var a=[],r=0;31>r;r++)a.push(e);return a}function Bt(e,a){e.pendingLanes|=a,a!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function Mt(e,a,r,l,f,m){var M=e.pendingLanes;e.pendingLanes=r,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=r,e.entangledLanes&=r,e.errorRecoveryDisabledLanes&=r,e.shellSuspendCounter=0;var b=e.entanglements,I=e.expirationTimes,J=e.hiddenUpdates;for(r=M&~r;0<r;){var ft=31-Ot(r),vt=1<<ft;b[ft]=0,I[ft]=-1;var nt=J[ft];if(nt!==null)for(J[ft]=null,ft=0;ft<nt.length;ft++){var it=nt[ft];it!==null&&(it.lane&=-536870913)}r&=~vt}l!==0&&yt(e,l,0),m!==0&&f===0&&e.tag!==0&&(e.suspendedLanes|=m&~(M&~a))}function yt(e,a,r){e.pendingLanes|=a,e.suspendedLanes&=~a;var l=31-Ot(a);e.entangledLanes|=a,e.entanglements[l]=e.entanglements[l]|1073741824|r&4194090}function Ht(e,a){var r=e.entangledLanes|=a;for(e=e.entanglements;r;){var l=31-Ot(r),f=1<<l;f&a|e[l]&a&&(e[l]|=a),r&=~f}}function se(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function Ce(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Ee(){var e=q.p;return e!==0?e:(e=window.event,e===void 0?32:h_(e.type))}function Si(e,a){var r=q.p;try{return q.p=e,a()}finally{q.p=r}}var dn=Math.random().toString(36).slice(2),pn="__reactFiber$"+dn,Qe="__reactProps$"+dn,Li="__reactContainer$"+dn,Ws="__reactEvents$"+dn,Vl="__reactListeners$"+dn,Ys="__reactHandles$"+dn,lo="__reactResources$"+dn,Pi="__reactMarker$"+dn;function js(e){delete e[pn],delete e[Qe],delete e[Ws],delete e[Vl],delete e[Ys]}function Yi(e){var a=e[pn];if(a)return a;for(var r=e.parentNode;r;){if(a=r[Li]||r[pn]){if(r=a.alternate,a.child!==null||r!==null&&r.child!==null)for(e=Q0(e);e!==null;){if(r=e[pn])return r;e=Q0(e)}return a}e=r,r=e.parentNode}return null}function Ea(e){if(e=e[pn]||e[Li]){var a=e.tag;if(a===5||a===6||a===13||a===26||a===27||a===3)return e}return null}function rs(e){var a=e.tag;if(a===5||a===26||a===27||a===6)return e.stateNode;throw Error(s(33))}function Ta(e){var a=e[lo];return a||(a=e[lo]={hoistableStyles:new Map,hoistableScripts:new Map}),a}function ln(e){e[Pi]=!0}var Hl=new Set,Gl={};function R(e,a){Y(e,a),Y(e+"Capture",a)}function Y(e,a){for(Gl[e]=a,e=0;e<a.length;e++)Hl.add(a[e])}var at=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),st={},K={};function Et(e){return on.call(K,e)?!0:on.call(st,e)?!1:at.test(e)?K[e]=!0:(st[e]=!0,!1)}function Dt(e,a,r){if(Et(a))if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":e.removeAttribute(a);return;case"boolean":var l=a.toLowerCase().slice(0,5);if(l!=="data-"&&l!=="aria-"){e.removeAttribute(a);return}}e.setAttribute(a,""+r)}}function It(e,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttribute(a,""+r)}}function Lt(e,a,r,l){if(l===null)e.removeAttribute(r);else{switch(typeof l){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(r);return}e.setAttributeNS(a,r,""+l)}}var Jt,te;function qt(e){if(Jt===void 0)try{throw Error()}catch(r){var a=r.stack.trim().match(/\n( *(at )?)/);Jt=a&&a[1]||"",te=-1<r.stack.indexOf(`
    at`)?" (<anonymous>)":-1<r.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Jt+e+te}var he=!1;function Te(e,a){if(!e||he)return"";he=!0;var r=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var l={DetermineComponentFrameRoot:function(){try{if(a){var vt=function(){throw Error()};if(Object.defineProperty(vt.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(vt,[])}catch(it){var nt=it}Reflect.construct(e,[],vt)}else{try{vt.call()}catch(it){nt=it}e.call(vt.prototype)}}else{try{throw Error()}catch(it){nt=it}(vt=e())&&typeof vt.catch=="function"&&vt.catch(function(){})}}catch(it){if(it&&nt&&typeof it.stack=="string")return[it.stack,nt.stack]}return[null,null]}};l.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var f=Object.getOwnPropertyDescriptor(l.DetermineComponentFrameRoot,"name");f&&f.configurable&&Object.defineProperty(l.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var m=l.DetermineComponentFrameRoot(),M=m[0],b=m[1];if(M&&b){var I=M.split(`
`),J=b.split(`
`);for(f=l=0;l<I.length&&!I[l].includes("DetermineComponentFrameRoot");)l++;for(;f<J.length&&!J[f].includes("DetermineComponentFrameRoot");)f++;if(l===I.length||f===J.length)for(l=I.length-1,f=J.length-1;1<=l&&0<=f&&I[l]!==J[f];)f--;for(;1<=l&&0<=f;l--,f--)if(I[l]!==J[f]){if(l!==1||f!==1)do if(l--,f--,0>f||I[l]!==J[f]){var ft=`
`+I[l].replace(" at new "," at ");return e.displayName&&ft.includes("<anonymous>")&&(ft=ft.replace("<anonymous>",e.displayName)),ft}while(1<=l&&0<=f);break}}}finally{he=!1,Error.prepareStackTrace=r}return(r=e?e.displayName||e.name:"")?qt(r):""}function qe(e){switch(e.tag){case 26:case 27:case 5:return qt(e.type);case 16:return qt("Lazy");case 13:return qt("Suspense");case 19:return qt("SuspenseList");case 0:case 15:return Te(e.type,!1);case 11:return Te(e.type.render,!1);case 1:return Te(e.type,!0);case 31:return qt("Activity");default:return""}}function Le(e){try{var a="";do a+=qe(e),e=e.return;while(e);return a}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}function de(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function Qt(e){var a=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(a==="checkbox"||a==="radio")}function Xe(e){var a=Qt(e)?"checked":"value",r=Object.getOwnPropertyDescriptor(e.constructor.prototype,a),l=""+e[a];if(!e.hasOwnProperty(a)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var f=r.get,m=r.set;return Object.defineProperty(e,a,{configurable:!0,get:function(){return f.call(this)},set:function(M){l=""+M,m.call(this,M)}}),Object.defineProperty(e,a,{enumerable:r.enumerable}),{getValue:function(){return l},setValue:function(M){l=""+M},stopTracking:function(){e._valueTracker=null,delete e[a]}}}}function _e(e){e._valueTracker||(e._valueTracker=Xe(e))}function Un(e){if(!e)return!1;var a=e._valueTracker;if(!a)return!0;var r=a.getValue(),l="";return e&&(l=Qt(e)?e.checked?"true":"false":e.value),e=l,e!==r?(a.setValue(e),!0):!1}function Mi(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}var In=/[\n"\\]/g;function xn(e){return e.replace(In,function(a){return"\\"+a.charCodeAt(0).toString(16)+" "})}function ze(e,a,r,l,f,m,M,b){e.name="",M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"?e.type=M:e.removeAttribute("type"),a!=null?M==="number"?(a===0&&e.value===""||e.value!=a)&&(e.value=""+de(a)):e.value!==""+de(a)&&(e.value=""+de(a)):M!=="submit"&&M!=="reset"||e.removeAttribute("value"),a!=null?Ln(e,M,de(a)):r!=null?Ln(e,M,de(r)):l!=null&&e.removeAttribute("value"),f==null&&m!=null&&(e.defaultChecked=!!m),f!=null&&(e.checked=f&&typeof f!="function"&&typeof f!="symbol"),b!=null&&typeof b!="function"&&typeof b!="symbol"&&typeof b!="boolean"?e.name=""+de(b):e.removeAttribute("name")}function Fn(e,a,r,l,f,m,M,b){if(m!=null&&typeof m!="function"&&typeof m!="symbol"&&typeof m!="boolean"&&(e.type=m),a!=null||r!=null){if(!(m!=="submit"&&m!=="reset"||a!=null))return;r=r!=null?""+de(r):"",a=a!=null?""+de(a):r,b||a===e.value||(e.value=a),e.defaultValue=a}l=l??f,l=typeof l!="function"&&typeof l!="symbol"&&!!l,e.checked=b?e.checked:!!l,e.defaultChecked=!!l,M!=null&&typeof M!="function"&&typeof M!="symbol"&&typeof M!="boolean"&&(e.name=M)}function Ln(e,a,r){a==="number"&&Mi(e.ownerDocument)===e||e.defaultValue===""+r||(e.defaultValue=""+r)}function Je(e,a,r,l){if(e=e.options,a){a={};for(var f=0;f<r.length;f++)a["$"+r[f]]=!0;for(r=0;r<e.length;r++)f=a.hasOwnProperty("$"+e[r].value),e[r].selected!==f&&(e[r].selected=f),f&&l&&(e[r].defaultSelected=!0)}else{for(r=""+de(r),a=null,f=0;f<e.length;f++){if(e[f].value===r){e[f].selected=!0,l&&(e[f].defaultSelected=!0);return}a!==null||e[f].disabled||(a=e[f])}a!==null&&(a.selected=!0)}}function An(e,a,r){if(a!=null&&(a=""+de(a),a!==e.value&&(e.value=a),r==null)){e.defaultValue!==a&&(e.defaultValue=a);return}e.defaultValue=r!=null?""+de(r):""}function Ks(e,a,r,l){if(a==null){if(l!=null){if(r!=null)throw Error(s(92));if(ot(l)){if(1<l.length)throw Error(s(93));l=l[0]}r=l}r==null&&(r=""),a=r}r=de(a),e.defaultValue=r,l=e.textContent,l===r&&l!==""&&l!==null&&(e.value=l)}function kn(e,a){if(a){var r=e.firstChild;if(r&&r===e.lastChild&&r.nodeType===3){r.nodeValue=a;return}}e.textContent=a}var QM=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Wm(e,a,r){var l=a.indexOf("--")===0;r==null||typeof r=="boolean"||r===""?l?e.setProperty(a,""):a==="float"?e.cssFloat="":e[a]="":l?e.setProperty(a,r):typeof r!="number"||r===0||QM.has(a)?a==="float"?e.cssFloat=r:e[a]=(""+r).trim():e[a]=r+"px"}function Ym(e,a,r){if(a!=null&&typeof a!="object")throw Error(s(62));if(e=e.style,r!=null){for(var l in r)!r.hasOwnProperty(l)||a!=null&&a.hasOwnProperty(l)||(l.indexOf("--")===0?e.setProperty(l,""):l==="float"?e.cssFloat="":e[l]="");for(var f in a)l=a[f],a.hasOwnProperty(f)&&r[f]!==l&&Wm(e,f,l)}else for(var m in a)a.hasOwnProperty(m)&&Wm(e,m,a[m])}function Wc(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var JM=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),$M=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function kl(e){return $M.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}var Yc=null;function jc(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var Zs=null,Qs=null;function jm(e){var a=Ea(e);if(a&&(e=a.stateNode)){var r=e[Qe]||null;t:switch(e=a.stateNode,a.type){case"input":if(ze(e,r.value,r.defaultValue,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name),a=r.name,r.type==="radio"&&a!=null){for(r=e;r.parentNode;)r=r.parentNode;for(r=r.querySelectorAll('input[name="'+xn(""+a)+'"][type="radio"]'),a=0;a<r.length;a++){var l=r[a];if(l!==e&&l.form===e.form){var f=l[Qe]||null;if(!f)throw Error(s(90));ze(l,f.value,f.defaultValue,f.defaultValue,f.checked,f.defaultChecked,f.type,f.name)}}for(a=0;a<r.length;a++)l=r[a],l.form===e.form&&Un(l)}break t;case"textarea":An(e,r.value,r.defaultValue);break t;case"select":a=r.value,a!=null&&Je(e,!!r.multiple,a,!1)}}}var Kc=!1;function Km(e,a,r){if(Kc)return e(a,r);Kc=!0;try{var l=e(a);return l}finally{if(Kc=!1,(Zs!==null||Qs!==null)&&(Cu(),Zs&&(a=Zs,e=Qs,Qs=Zs=null,jm(a),e)))for(a=0;a<e.length;a++)jm(e[a])}}function uo(e,a){var r=e.stateNode;if(r===null)return null;var l=r[Qe]||null;if(l===null)return null;r=l[a];t:switch(a){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(l=!l.disabled)||(e=e.type,l=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!l;break t;default:e=!1}if(e)return null;if(r&&typeof r!="function")throw Error(s(231,a,typeof r));return r}var ji=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Zc=!1;if(ji)try{var co={};Object.defineProperty(co,"passive",{get:function(){Zc=!0}}),window.addEventListener("test",co,co),window.removeEventListener("test",co,co)}catch{Zc=!1}var ba=null,Qc=null,Xl=null;function Zm(){if(Xl)return Xl;var e,a=Qc,r=a.length,l,f="value"in ba?ba.value:ba.textContent,m=f.length;for(e=0;e<r&&a[e]===f[e];e++);var M=r-e;for(l=1;l<=M&&a[r-l]===f[m-l];l++);return Xl=f.slice(e,1<l?1-l:void 0)}function ql(e){var a=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&a===13&&(e=13)):e=a,e===10&&(e=13),32<=e||e===13?e:0}function Wl(){return!0}function Qm(){return!1}function Xn(e){function a(r,l,f,m,M){this._reactName=r,this._targetInst=f,this.type=l,this.nativeEvent=m,this.target=M,this.currentTarget=null;for(var b in e)e.hasOwnProperty(b)&&(r=e[b],this[b]=r?r(m):m[b]);return this.isDefaultPrevented=(m.defaultPrevented!=null?m.defaultPrevented:m.returnValue===!1)?Wl:Qm,this.isPropagationStopped=Qm,this}return g(a.prototype,{preventDefault:function(){this.defaultPrevented=!0;var r=this.nativeEvent;r&&(r.preventDefault?r.preventDefault():typeof r.returnValue!="unknown"&&(r.returnValue=!1),this.isDefaultPrevented=Wl)},stopPropagation:function(){var r=this.nativeEvent;r&&(r.stopPropagation?r.stopPropagation():typeof r.cancelBubble!="unknown"&&(r.cancelBubble=!0),this.isPropagationStopped=Wl)},persist:function(){},isPersistent:Wl}),a}var os={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},Yl=Xn(os),fo=g({},os,{view:0,detail:0}),tE=Xn(fo),Jc,$c,ho,jl=g({},fo,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:ef,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==ho&&(ho&&e.type==="mousemove"?(Jc=e.screenX-ho.screenX,$c=e.screenY-ho.screenY):$c=Jc=0,ho=e),Jc)},movementY:function(e){return"movementY"in e?e.movementY:$c}}),Jm=Xn(jl),eE=g({},jl,{dataTransfer:0}),nE=Xn(eE),iE=g({},fo,{relatedTarget:0}),tf=Xn(iE),aE=g({},os,{animationName:0,elapsedTime:0,pseudoElement:0}),sE=Xn(aE),rE=g({},os,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),oE=Xn(rE),lE=g({},os,{data:0}),$m=Xn(lE),uE={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},cE={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},fE={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function hE(e){var a=this.nativeEvent;return a.getModifierState?a.getModifierState(e):(e=fE[e])?!!a[e]:!1}function ef(){return hE}var dE=g({},fo,{key:function(e){if(e.key){var a=uE[e.key]||e.key;if(a!=="Unidentified")return a}return e.type==="keypress"?(e=ql(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?cE[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:ef,charCode:function(e){return e.type==="keypress"?ql(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?ql(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),pE=Xn(dE),mE=g({},jl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),tg=Xn(mE),gE=g({},fo,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:ef}),vE=Xn(gE),_E=g({},os,{propertyName:0,elapsedTime:0,pseudoElement:0}),yE=Xn(_E),xE=g({},jl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),SE=Xn(xE),ME=g({},os,{newState:0,oldState:0}),EE=Xn(ME),TE=[9,13,27,32],nf=ji&&"CompositionEvent"in window,po=null;ji&&"documentMode"in document&&(po=document.documentMode);var bE=ji&&"TextEvent"in window&&!po,eg=ji&&(!nf||po&&8<po&&11>=po),ng=" ",ig=!1;function ag(e,a){switch(e){case"keyup":return TE.indexOf(a.keyCode)!==-1;case"keydown":return a.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function sg(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var Js=!1;function AE(e,a){switch(e){case"compositionend":return sg(a);case"keypress":return a.which!==32?null:(ig=!0,ng);case"textInput":return e=a.data,e===ng&&ig?null:e;default:return null}}function RE(e,a){if(Js)return e==="compositionend"||!nf&&ag(e,a)?(e=Zm(),Xl=Qc=ba=null,Js=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(a.ctrlKey||a.altKey||a.metaKey)||a.ctrlKey&&a.altKey){if(a.char&&1<a.char.length)return a.char;if(a.which)return String.fromCharCode(a.which)}return null;case"compositionend":return eg&&a.locale!=="ko"?null:a.data;default:return null}}var CE={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function rg(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a==="input"?!!CE[e.type]:a==="textarea"}function og(e,a,r,l){Zs?Qs?Qs.push(l):Qs=[l]:Zs=l,a=Nu(a,"onChange"),0<a.length&&(r=new Yl("onChange","change",null,r,l),e.push({event:r,listeners:a}))}var mo=null,go=null;function wE(e){H0(e,0)}function Kl(e){var a=rs(e);if(Un(a))return e}function lg(e,a){if(e==="change")return a}var ug=!1;if(ji){var af;if(ji){var sf="oninput"in document;if(!sf){var cg=document.createElement("div");cg.setAttribute("oninput","return;"),sf=typeof cg.oninput=="function"}af=sf}else af=!1;ug=af&&(!document.documentMode||9<document.documentMode)}function fg(){mo&&(mo.detachEvent("onpropertychange",hg),go=mo=null)}function hg(e){if(e.propertyName==="value"&&Kl(go)){var a=[];og(a,go,e,jc(e)),Km(wE,a)}}function DE(e,a,r){e==="focusin"?(fg(),mo=a,go=r,mo.attachEvent("onpropertychange",hg)):e==="focusout"&&fg()}function UE(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return Kl(go)}function LE(e,a){if(e==="click")return Kl(a)}function PE(e,a){if(e==="input"||e==="change")return Kl(a)}function NE(e,a){return e===a&&(e!==0||1/e===1/a)||e!==e&&a!==a}var Qn=typeof Object.is=="function"?Object.is:NE;function vo(e,a){if(Qn(e,a))return!0;if(typeof e!="object"||e===null||typeof a!="object"||a===null)return!1;var r=Object.keys(e),l=Object.keys(a);if(r.length!==l.length)return!1;for(l=0;l<r.length;l++){var f=r[l];if(!on.call(a,f)||!Qn(e[f],a[f]))return!1}return!0}function dg(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function pg(e,a){var r=dg(e);e=0;for(var l;r;){if(r.nodeType===3){if(l=e+r.textContent.length,e<=a&&l>=a)return{node:r,offset:a-e};e=l}t:{for(;r;){if(r.nextSibling){r=r.nextSibling;break t}r=r.parentNode}r=void 0}r=dg(r)}}function mg(e,a){return e&&a?e===a?!0:e&&e.nodeType===3?!1:a&&a.nodeType===3?mg(e,a.parentNode):"contains"in e?e.contains(a):e.compareDocumentPosition?!!(e.compareDocumentPosition(a)&16):!1:!1}function gg(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var a=Mi(e.document);a instanceof e.HTMLIFrameElement;){try{var r=typeof a.contentWindow.location.href=="string"}catch{r=!1}if(r)e=a.contentWindow;else break;a=Mi(e.document)}return a}function rf(e){var a=e&&e.nodeName&&e.nodeName.toLowerCase();return a&&(a==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||a==="textarea"||e.contentEditable==="true")}var OE=ji&&"documentMode"in document&&11>=document.documentMode,$s=null,of=null,_o=null,lf=!1;function vg(e,a,r){var l=r.window===r?r.document:r.nodeType===9?r:r.ownerDocument;lf||$s==null||$s!==Mi(l)||(l=$s,"selectionStart"in l&&rf(l)?l={start:l.selectionStart,end:l.selectionEnd}:(l=(l.ownerDocument&&l.ownerDocument.defaultView||window).getSelection(),l={anchorNode:l.anchorNode,anchorOffset:l.anchorOffset,focusNode:l.focusNode,focusOffset:l.focusOffset}),_o&&vo(_o,l)||(_o=l,l=Nu(of,"onSelect"),0<l.length&&(a=new Yl("onSelect","select",null,a,r),e.push({event:a,listeners:l}),a.target=$s)))}function ls(e,a){var r={};return r[e.toLowerCase()]=a.toLowerCase(),r["Webkit"+e]="webkit"+a,r["Moz"+e]="moz"+a,r}var tr={animationend:ls("Animation","AnimationEnd"),animationiteration:ls("Animation","AnimationIteration"),animationstart:ls("Animation","AnimationStart"),transitionrun:ls("Transition","TransitionRun"),transitionstart:ls("Transition","TransitionStart"),transitioncancel:ls("Transition","TransitionCancel"),transitionend:ls("Transition","TransitionEnd")},uf={},_g={};ji&&(_g=document.createElement("div").style,"AnimationEvent"in window||(delete tr.animationend.animation,delete tr.animationiteration.animation,delete tr.animationstart.animation),"TransitionEvent"in window||delete tr.transitionend.transition);function us(e){if(uf[e])return uf[e];if(!tr[e])return e;var a=tr[e],r;for(r in a)if(a.hasOwnProperty(r)&&r in _g)return uf[e]=a[r];return e}var yg=us("animationend"),xg=us("animationiteration"),Sg=us("animationstart"),BE=us("transitionrun"),IE=us("transitionstart"),FE=us("transitioncancel"),Mg=us("transitionend"),Eg=new Map,cf="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");cf.push("scrollEnd");function Ei(e,a){Eg.set(e,a),R(a,[e])}var Tg=new WeakMap;function oi(e,a){if(typeof e=="object"&&e!==null){var r=Tg.get(e);return r!==void 0?r:(a={value:e,source:a,stack:Le(a)},Tg.set(e,a),a)}return{value:e,source:a,stack:Le(a)}}var li=[],er=0,ff=0;function Zl(){for(var e=er,a=ff=er=0;a<e;){var r=li[a];li[a++]=null;var l=li[a];li[a++]=null;var f=li[a];li[a++]=null;var m=li[a];if(li[a++]=null,l!==null&&f!==null){var M=l.pending;M===null?f.next=f:(f.next=M.next,M.next=f),l.pending=f}m!==0&&bg(r,f,m)}}function Ql(e,a,r,l){li[er++]=e,li[er++]=a,li[er++]=r,li[er++]=l,ff|=l,e.lanes|=l,e=e.alternate,e!==null&&(e.lanes|=l)}function hf(e,a,r,l){return Ql(e,a,r,l),Jl(e)}function nr(e,a){return Ql(e,null,null,a),Jl(e)}function bg(e,a,r){e.lanes|=r;var l=e.alternate;l!==null&&(l.lanes|=r);for(var f=!1,m=e.return;m!==null;)m.childLanes|=r,l=m.alternate,l!==null&&(l.childLanes|=r),m.tag===22&&(e=m.stateNode,e===null||e._visibility&1||(f=!0)),e=m,m=m.return;return e.tag===3?(m=e.stateNode,f&&a!==null&&(f=31-Ot(r),e=m.hiddenUpdates,l=e[f],l===null?e[f]=[a]:l.push(a),a.lane=r|536870912),m):null}function Jl(e){if(50<ko)throw ko=0,_h=null,Error(s(185));for(var a=e.return;a!==null;)e=a,a=e.return;return e.tag===3?e.stateNode:null}var ir={};function zE(e,a,r,l){this.tag=e,this.key=r,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=a,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=l,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function Jn(e,a,r,l){return new zE(e,a,r,l)}function df(e){return e=e.prototype,!(!e||!e.isReactComponent)}function Ki(e,a){var r=e.alternate;return r===null?(r=Jn(e.tag,a,e.key,e.mode),r.elementType=e.elementType,r.type=e.type,r.stateNode=e.stateNode,r.alternate=e,e.alternate=r):(r.pendingProps=a,r.type=e.type,r.flags=0,r.subtreeFlags=0,r.deletions=null),r.flags=e.flags&65011712,r.childLanes=e.childLanes,r.lanes=e.lanes,r.child=e.child,r.memoizedProps=e.memoizedProps,r.memoizedState=e.memoizedState,r.updateQueue=e.updateQueue,a=e.dependencies,r.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext},r.sibling=e.sibling,r.index=e.index,r.ref=e.ref,r.refCleanup=e.refCleanup,r}function Ag(e,a){e.flags&=65011714;var r=e.alternate;return r===null?(e.childLanes=0,e.lanes=a,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=r.childLanes,e.lanes=r.lanes,e.child=r.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=r.memoizedProps,e.memoizedState=r.memoizedState,e.updateQueue=r.updateQueue,e.type=r.type,a=r.dependencies,e.dependencies=a===null?null:{lanes:a.lanes,firstContext:a.firstContext}),e}function $l(e,a,r,l,f,m){var M=0;if(l=e,typeof e=="function")df(e)&&(M=1);else if(typeof e=="string")M=HT(e,r,wt.current)?26:e==="html"||e==="head"||e==="body"?27:5;else t:switch(e){case D:return e=Jn(31,r,a,f),e.elementType=D,e.lanes=m,e;case E:return cs(r.children,f,m,a);case A:M=8,f|=24;break;case S:return e=Jn(12,r,a,f|2),e.elementType=S,e.lanes=m,e;case P:return e=Jn(13,r,a,f),e.elementType=P,e.lanes=m,e;case F:return e=Jn(19,r,a,f),e.elementType=F,e.lanes=m,e;default:if(typeof e=="object"&&e!==null)switch(e.$$typeof){case y:case U:M=10;break t;case N:M=9;break t;case w:M=11;break t;case z:M=14;break t;case G:M=16,l=null;break t}M=29,r=Error(s(130,e===null?"null":typeof e,"")),l=null}return a=Jn(M,r,a,f),a.elementType=e,a.type=l,a.lanes=m,a}function cs(e,a,r,l){return e=Jn(7,e,l,a),e.lanes=r,e}function pf(e,a,r){return e=Jn(6,e,null,a),e.lanes=r,e}function mf(e,a,r){return a=Jn(4,e.children!==null?e.children:[],e.key,a),a.lanes=r,a.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},a}var ar=[],sr=0,tu=null,eu=0,ui=[],ci=0,fs=null,Zi=1,Qi="";function hs(e,a){ar[sr++]=eu,ar[sr++]=tu,tu=e,eu=a}function Rg(e,a,r){ui[ci++]=Zi,ui[ci++]=Qi,ui[ci++]=fs,fs=e;var l=Zi;e=Qi;var f=32-Ot(l)-1;l&=~(1<<f),r+=1;var m=32-Ot(a)+f;if(30<m){var M=f-f%5;m=(l&(1<<M)-1).toString(32),l>>=M,f-=M,Zi=1<<32-Ot(a)+f|r<<f|l,Qi=m+e}else Zi=1<<m|r<<f|l,Qi=e}function gf(e){e.return!==null&&(hs(e,1),Rg(e,1,0))}function vf(e){for(;e===tu;)tu=ar[--sr],ar[sr]=null,eu=ar[--sr],ar[sr]=null;for(;e===fs;)fs=ui[--ci],ui[ci]=null,Qi=ui[--ci],ui[ci]=null,Zi=ui[--ci],ui[ci]=null}var zn=null,$e=null,Re=!1,ds=null,Ni=!1,_f=Error(s(519));function ps(e){var a=Error(s(418,""));throw So(oi(a,e)),_f}function Cg(e){var a=e.stateNode,r=e.type,l=e.memoizedProps;switch(a[pn]=e,a[Qe]=l,r){case"dialog":xe("cancel",a),xe("close",a);break;case"iframe":case"object":case"embed":xe("load",a);break;case"video":case"audio":for(r=0;r<qo.length;r++)xe(qo[r],a);break;case"source":xe("error",a);break;case"img":case"image":case"link":xe("error",a),xe("load",a);break;case"details":xe("toggle",a);break;case"input":xe("invalid",a),Fn(a,l.value,l.defaultValue,l.checked,l.defaultChecked,l.type,l.name,!0),_e(a);break;case"select":xe("invalid",a);break;case"textarea":xe("invalid",a),Ks(a,l.value,l.defaultValue,l.children),_e(a)}r=l.children,typeof r!="string"&&typeof r!="number"&&typeof r!="bigint"||a.textContent===""+r||l.suppressHydrationWarning===!0||q0(a.textContent,r)?(l.popover!=null&&(xe("beforetoggle",a),xe("toggle",a)),l.onScroll!=null&&xe("scroll",a),l.onScrollEnd!=null&&xe("scrollend",a),l.onClick!=null&&(a.onclick=Ou),a=!0):a=!1,a||ps(e)}function wg(e){for(zn=e.return;zn;)switch(zn.tag){case 5:case 13:Ni=!1;return;case 27:case 3:Ni=!0;return;default:zn=zn.return}}function yo(e){if(e!==zn)return!1;if(!Re)return wg(e),Re=!0,!1;var a=e.tag,r;if((r=a!==3&&a!==27)&&((r=a===5)&&(r=e.type,r=!(r!=="form"&&r!=="button")||Nh(e.type,e.memoizedProps)),r=!r),r&&$e&&ps(e),wg(e),a===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));t:{for(e=e.nextSibling,a=0;e;){if(e.nodeType===8)if(r=e.data,r==="/$"){if(a===0){$e=bi(e.nextSibling);break t}a--}else r!=="$"&&r!=="$!"&&r!=="$?"||a++;e=e.nextSibling}$e=null}}else a===27?(a=$e,Ha(e.type)?(e=Fh,Fh=null,$e=e):$e=a):$e=zn?bi(e.stateNode.nextSibling):null;return!0}function xo(){$e=zn=null,Re=!1}function Dg(){var e=ds;return e!==null&&(Yn===null?Yn=e:Yn.push.apply(Yn,e),ds=null),e}function So(e){ds===null?ds=[e]:ds.push(e)}var yf=Z(null),ms=null,Ji=null;function Aa(e,a,r){xt(yf,a._currentValue),a._currentValue=r}function $i(e){e._currentValue=yf.current,pt(yf)}function xf(e,a,r){for(;e!==null;){var l=e.alternate;if((e.childLanes&a)!==a?(e.childLanes|=a,l!==null&&(l.childLanes|=a)):l!==null&&(l.childLanes&a)!==a&&(l.childLanes|=a),e===r)break;e=e.return}}function Sf(e,a,r,l){var f=e.child;for(f!==null&&(f.return=e);f!==null;){var m=f.dependencies;if(m!==null){var M=f.child;m=m.firstContext;t:for(;m!==null;){var b=m;m=f;for(var I=0;I<a.length;I++)if(b.context===a[I]){m.lanes|=r,b=m.alternate,b!==null&&(b.lanes|=r),xf(m.return,r,e),l||(M=null);break t}m=b.next}}else if(f.tag===18){if(M=f.return,M===null)throw Error(s(341));M.lanes|=r,m=M.alternate,m!==null&&(m.lanes|=r),xf(M,r,e),M=null}else M=f.child;if(M!==null)M.return=f;else for(M=f;M!==null;){if(M===e){M=null;break}if(f=M.sibling,f!==null){f.return=M.return,M=f;break}M=M.return}f=M}}function Mo(e,a,r,l){e=null;for(var f=a,m=!1;f!==null;){if(!m){if((f.flags&524288)!==0)m=!0;else if((f.flags&262144)!==0)break}if(f.tag===10){var M=f.alternate;if(M===null)throw Error(s(387));if(M=M.memoizedProps,M!==null){var b=f.type;Qn(f.pendingProps.value,M.value)||(e!==null?e.push(b):e=[b])}}else if(f===_t.current){if(M=f.alternate,M===null)throw Error(s(387));M.memoizedState.memoizedState!==f.memoizedState.memoizedState&&(e!==null?e.push(Qo):e=[Qo])}f=f.return}e!==null&&Sf(a,e,r,l),a.flags|=262144}function nu(e){for(e=e.firstContext;e!==null;){if(!Qn(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function gs(e){ms=e,Ji=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Pn(e){return Ug(ms,e)}function iu(e,a){return ms===null&&gs(e),Ug(e,a)}function Ug(e,a){var r=a._currentValue;if(a={context:a,memoizedValue:r,next:null},Ji===null){if(e===null)throw Error(s(308));Ji=a,e.dependencies={lanes:0,firstContext:a},e.flags|=524288}else Ji=Ji.next=a;return r}var VE=typeof AbortController<"u"?AbortController:function(){var e=[],a=this.signal={aborted:!1,addEventListener:function(r,l){e.push(l)}};this.abort=function(){a.aborted=!0,e.forEach(function(r){return r()})}},HE=i.unstable_scheduleCallback,GE=i.unstable_NormalPriority,mn={$$typeof:U,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Mf(){return{controller:new VE,data:new Map,refCount:0}}function Eo(e){e.refCount--,e.refCount===0&&HE(GE,function(){e.controller.abort()})}var To=null,Ef=0,rr=0,or=null;function kE(e,a){if(To===null){var r=To=[];Ef=0,rr=bh(),or={status:"pending",value:void 0,then:function(l){r.push(l)}}}return Ef++,a.then(Lg,Lg),a}function Lg(){if(--Ef===0&&To!==null){or!==null&&(or.status="fulfilled");var e=To;To=null,rr=0,or=null;for(var a=0;a<e.length;a++)(0,e[a])()}}function XE(e,a){var r=[],l={status:"pending",value:null,reason:null,then:function(f){r.push(f)}};return e.then(function(){l.status="fulfilled",l.value=a;for(var f=0;f<r.length;f++)(0,r[f])(a)},function(f){for(l.status="rejected",l.reason=f,f=0;f<r.length;f++)(0,r[f])(void 0)}),l}var Pg=B.S;B.S=function(e,a){typeof a=="object"&&a!==null&&typeof a.then=="function"&&kE(e,a),Pg!==null&&Pg(e,a)};var vs=Z(null);function Tf(){var e=vs.current;return e!==null?e:Ge.pooledCache}function au(e,a){a===null?xt(vs,vs.current):xt(vs,a.pool)}function Ng(){var e=Tf();return e===null?null:{parent:mn._currentValue,pool:e}}var bo=Error(s(460)),Og=Error(s(474)),su=Error(s(542)),bf={then:function(){}};function Bg(e){return e=e.status,e==="fulfilled"||e==="rejected"}function ru(){}function Ig(e,a,r){switch(r=e[r],r===void 0?e.push(a):r!==a&&(a.then(ru,ru),a=r),a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,zg(e),e;default:if(typeof a.status=="string")a.then(ru,ru);else{if(e=Ge,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=a,e.status="pending",e.then(function(l){if(a.status==="pending"){var f=a;f.status="fulfilled",f.value=l}},function(l){if(a.status==="pending"){var f=a;f.status="rejected",f.reason=l}})}switch(a.status){case"fulfilled":return a.value;case"rejected":throw e=a.reason,zg(e),e}throw Ao=a,bo}}var Ao=null;function Fg(){if(Ao===null)throw Error(s(459));var e=Ao;return Ao=null,e}function zg(e){if(e===bo||e===su)throw Error(s(483))}var Ra=!1;function Af(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Rf(e,a){e=e.updateQueue,a.updateQueue===e&&(a.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Ca(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function wa(e,a,r){var l=e.updateQueue;if(l===null)return null;if(l=l.shared,(we&2)!==0){var f=l.pending;return f===null?a.next=a:(a.next=f.next,f.next=a),l.pending=a,a=Jl(e),bg(e,null,r),a}return Ql(e,l,a,r),Jl(e)}function Ro(e,a,r){if(a=a.updateQueue,a!==null&&(a=a.shared,(r&4194048)!==0)){var l=a.lanes;l&=e.pendingLanes,r|=l,a.lanes=r,Ht(e,r)}}function Cf(e,a){var r=e.updateQueue,l=e.alternate;if(l!==null&&(l=l.updateQueue,r===l)){var f=null,m=null;if(r=r.firstBaseUpdate,r!==null){do{var M={lane:r.lane,tag:r.tag,payload:r.payload,callback:null,next:null};m===null?f=m=M:m=m.next=M,r=r.next}while(r!==null);m===null?f=m=a:m=m.next=a}else f=m=a;r={baseState:l.baseState,firstBaseUpdate:f,lastBaseUpdate:m,shared:l.shared,callbacks:l.callbacks},e.updateQueue=r;return}e=r.lastBaseUpdate,e===null?r.firstBaseUpdate=a:e.next=a,r.lastBaseUpdate=a}var wf=!1;function Co(){if(wf){var e=or;if(e!==null)throw e}}function wo(e,a,r,l){wf=!1;var f=e.updateQueue;Ra=!1;var m=f.firstBaseUpdate,M=f.lastBaseUpdate,b=f.shared.pending;if(b!==null){f.shared.pending=null;var I=b,J=I.next;I.next=null,M===null?m=J:M.next=J,M=I;var ft=e.alternate;ft!==null&&(ft=ft.updateQueue,b=ft.lastBaseUpdate,b!==M&&(b===null?ft.firstBaseUpdate=J:b.next=J,ft.lastBaseUpdate=I))}if(m!==null){var vt=f.baseState;M=0,ft=J=I=null,b=m;do{var nt=b.lane&-536870913,it=nt!==b.lane;if(it?(Me&nt)===nt:(l&nt)===nt){nt!==0&&nt===rr&&(wf=!0),ft!==null&&(ft=ft.next={lane:0,tag:b.tag,payload:b.payload,callback:null,next:null});t:{var ie=e,$t=b;nt=a;var Oe=r;switch($t.tag){case 1:if(ie=$t.payload,typeof ie=="function"){vt=ie.call(Oe,vt,nt);break t}vt=ie;break t;case 3:ie.flags=ie.flags&-65537|128;case 0:if(ie=$t.payload,nt=typeof ie=="function"?ie.call(Oe,vt,nt):ie,nt==null)break t;vt=g({},vt,nt);break t;case 2:Ra=!0}}nt=b.callback,nt!==null&&(e.flags|=64,it&&(e.flags|=8192),it=f.callbacks,it===null?f.callbacks=[nt]:it.push(nt))}else it={lane:nt,tag:b.tag,payload:b.payload,callback:b.callback,next:null},ft===null?(J=ft=it,I=vt):ft=ft.next=it,M|=nt;if(b=b.next,b===null){if(b=f.shared.pending,b===null)break;it=b,b=it.next,it.next=null,f.lastBaseUpdate=it,f.shared.pending=null}}while(!0);ft===null&&(I=vt),f.baseState=I,f.firstBaseUpdate=J,f.lastBaseUpdate=ft,m===null&&(f.shared.lanes=0),Ia|=M,e.lanes=M,e.memoizedState=vt}}function Vg(e,a){if(typeof e!="function")throw Error(s(191,e));e.call(a)}function Hg(e,a){var r=e.callbacks;if(r!==null)for(e.callbacks=null,e=0;e<r.length;e++)Vg(r[e],a)}var lr=Z(null),ou=Z(0);function Gg(e,a){e=ra,xt(ou,e),xt(lr,a),ra=e|a.baseLanes}function Df(){xt(ou,ra),xt(lr,lr.current)}function Uf(){ra=ou.current,pt(lr),pt(ou)}var Da=0,ge=null,Pe=null,un=null,lu=!1,ur=!1,_s=!1,uu=0,Do=0,cr=null,qE=0;function nn(){throw Error(s(321))}function Lf(e,a){if(a===null)return!1;for(var r=0;r<a.length&&r<e.length;r++)if(!Qn(e[r],a[r]))return!1;return!0}function Pf(e,a,r,l,f,m){return Da=m,ge=a,a.memoizedState=null,a.updateQueue=null,a.lanes=0,B.H=e===null||e.memoizedState===null?bv:Av,_s=!1,m=r(l,f),_s=!1,ur&&(m=Xg(a,r,l,f)),kg(e),m}function kg(e){B.H=mu;var a=Pe!==null&&Pe.next!==null;if(Da=0,un=Pe=ge=null,lu=!1,Do=0,cr=null,a)throw Error(s(300));e===null||Sn||(e=e.dependencies,e!==null&&nu(e)&&(Sn=!0))}function Xg(e,a,r,l){ge=e;var f=0;do{if(ur&&(cr=null),Do=0,ur=!1,25<=f)throw Error(s(301));if(f+=1,un=Pe=null,e.updateQueue!=null){var m=e.updateQueue;m.lastEffect=null,m.events=null,m.stores=null,m.memoCache!=null&&(m.memoCache.index=0)}B.H=JE,m=a(r,l)}while(ur);return m}function WE(){var e=B.H,a=e.useState()[0];return a=typeof a.then=="function"?Uo(a):a,e=e.useState()[0],(Pe!==null?Pe.memoizedState:null)!==e&&(ge.flags|=1024),a}function Nf(){var e=uu!==0;return uu=0,e}function Of(e,a,r){a.updateQueue=e.updateQueue,a.flags&=-2053,e.lanes&=~r}function Bf(e){if(lu){for(e=e.memoizedState;e!==null;){var a=e.queue;a!==null&&(a.pending=null),e=e.next}lu=!1}Da=0,un=Pe=ge=null,ur=!1,Do=uu=0,cr=null}function qn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return un===null?ge.memoizedState=un=e:un=un.next=e,un}function cn(){if(Pe===null){var e=ge.alternate;e=e!==null?e.memoizedState:null}else e=Pe.next;var a=un===null?ge.memoizedState:un.next;if(a!==null)un=a,Pe=e;else{if(e===null)throw ge.alternate===null?Error(s(467)):Error(s(310));Pe=e,e={memoizedState:Pe.memoizedState,baseState:Pe.baseState,baseQueue:Pe.baseQueue,queue:Pe.queue,next:null},un===null?ge.memoizedState=un=e:un=un.next=e}return un}function If(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Uo(e){var a=Do;return Do+=1,cr===null&&(cr=[]),e=Ig(cr,e,a),a=ge,(un===null?a.memoizedState:un.next)===null&&(a=a.alternate,B.H=a===null||a.memoizedState===null?bv:Av),e}function cu(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Uo(e);if(e.$$typeof===U)return Pn(e)}throw Error(s(438,String(e)))}function Ff(e){var a=null,r=ge.updateQueue;if(r!==null&&(a=r.memoCache),a==null){var l=ge.alternate;l!==null&&(l=l.updateQueue,l!==null&&(l=l.memoCache,l!=null&&(a={data:l.data.map(function(f){return f.slice()}),index:0})))}if(a==null&&(a={data:[],index:0}),r===null&&(r=If(),ge.updateQueue=r),r.memoCache=a,r=a.data[a.index],r===void 0)for(r=a.data[a.index]=Array(e),l=0;l<e;l++)r[l]=C;return a.index++,r}function ta(e,a){return typeof a=="function"?a(e):a}function fu(e){var a=cn();return zf(a,Pe,e)}function zf(e,a,r){var l=e.queue;if(l===null)throw Error(s(311));l.lastRenderedReducer=r;var f=e.baseQueue,m=l.pending;if(m!==null){if(f!==null){var M=f.next;f.next=m.next,m.next=M}a.baseQueue=f=m,l.pending=null}if(m=e.baseState,f===null)e.memoizedState=m;else{a=f.next;var b=M=null,I=null,J=a,ft=!1;do{var vt=J.lane&-536870913;if(vt!==J.lane?(Me&vt)===vt:(Da&vt)===vt){var nt=J.revertLane;if(nt===0)I!==null&&(I=I.next={lane:0,revertLane:0,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null}),vt===rr&&(ft=!0);else if((Da&nt)===nt){J=J.next,nt===rr&&(ft=!0);continue}else vt={lane:0,revertLane:J.revertLane,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},I===null?(b=I=vt,M=m):I=I.next=vt,ge.lanes|=nt,Ia|=nt;vt=J.action,_s&&r(m,vt),m=J.hasEagerState?J.eagerState:r(m,vt)}else nt={lane:vt,revertLane:J.revertLane,action:J.action,hasEagerState:J.hasEagerState,eagerState:J.eagerState,next:null},I===null?(b=I=nt,M=m):I=I.next=nt,ge.lanes|=vt,Ia|=vt;J=J.next}while(J!==null&&J!==a);if(I===null?M=m:I.next=b,!Qn(m,e.memoizedState)&&(Sn=!0,ft&&(r=or,r!==null)))throw r;e.memoizedState=m,e.baseState=M,e.baseQueue=I,l.lastRenderedState=m}return f===null&&(l.lanes=0),[e.memoizedState,l.dispatch]}function Vf(e){var a=cn(),r=a.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=e;var l=r.dispatch,f=r.pending,m=a.memoizedState;if(f!==null){r.pending=null;var M=f=f.next;do m=e(m,M.action),M=M.next;while(M!==f);Qn(m,a.memoizedState)||(Sn=!0),a.memoizedState=m,a.baseQueue===null&&(a.baseState=m),r.lastRenderedState=m}return[m,l]}function qg(e,a,r){var l=ge,f=cn(),m=Re;if(m){if(r===void 0)throw Error(s(407));r=r()}else r=a();var M=!Qn((Pe||f).memoizedState,r);M&&(f.memoizedState=r,Sn=!0),f=f.queue;var b=jg.bind(null,l,f,e);if(Lo(2048,8,b,[e]),f.getSnapshot!==a||M||un!==null&&un.memoizedState.tag&1){if(l.flags|=2048,fr(9,hu(),Yg.bind(null,l,f,r,a),null),Ge===null)throw Error(s(349));m||(Da&124)!==0||Wg(l,a,r)}return r}function Wg(e,a,r){e.flags|=16384,e={getSnapshot:a,value:r},a=ge.updateQueue,a===null?(a=If(),ge.updateQueue=a,a.stores=[e]):(r=a.stores,r===null?a.stores=[e]:r.push(e))}function Yg(e,a,r,l){a.value=r,a.getSnapshot=l,Kg(a)&&Zg(e)}function jg(e,a,r){return r(function(){Kg(a)&&Zg(e)})}function Kg(e){var a=e.getSnapshot;e=e.value;try{var r=a();return!Qn(e,r)}catch{return!0}}function Zg(e){var a=nr(e,2);a!==null&&ii(a,e,2)}function Hf(e){var a=qn();if(typeof e=="function"){var r=e;if(e=r(),_s){ut(!0);try{r()}finally{ut(!1)}}}return a.memoizedState=a.baseState=e,a.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:ta,lastRenderedState:e},a}function Qg(e,a,r,l){return e.baseState=r,zf(e,Pe,typeof l=="function"?l:ta)}function YE(e,a,r,l,f){if(pu(e))throw Error(s(485));if(e=a.action,e!==null){var m={payload:f,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(M){m.listeners.push(M)}};B.T!==null?r(!0):m.isTransition=!1,l(m),r=a.pending,r===null?(m.next=a.pending=m,Jg(a,m)):(m.next=r.next,a.pending=r.next=m)}}function Jg(e,a){var r=a.action,l=a.payload,f=e.state;if(a.isTransition){var m=B.T,M={};B.T=M;try{var b=r(f,l),I=B.S;I!==null&&I(M,b),$g(e,a,b)}catch(J){Gf(e,a,J)}finally{B.T=m}}else try{m=r(f,l),$g(e,a,m)}catch(J){Gf(e,a,J)}}function $g(e,a,r){r!==null&&typeof r=="object"&&typeof r.then=="function"?r.then(function(l){tv(e,a,l)},function(l){return Gf(e,a,l)}):tv(e,a,r)}function tv(e,a,r){a.status="fulfilled",a.value=r,ev(a),e.state=r,a=e.pending,a!==null&&(r=a.next,r===a?e.pending=null:(r=r.next,a.next=r,Jg(e,r)))}function Gf(e,a,r){var l=e.pending;if(e.pending=null,l!==null){l=l.next;do a.status="rejected",a.reason=r,ev(a),a=a.next;while(a!==l)}e.action=null}function ev(e){e=e.listeners;for(var a=0;a<e.length;a++)(0,e[a])()}function nv(e,a){return a}function iv(e,a){if(Re){var r=Ge.formState;if(r!==null){t:{var l=ge;if(Re){if($e){e:{for(var f=$e,m=Ni;f.nodeType!==8;){if(!m){f=null;break e}if(f=bi(f.nextSibling),f===null){f=null;break e}}m=f.data,f=m==="F!"||m==="F"?f:null}if(f){$e=bi(f.nextSibling),l=f.data==="F!";break t}}ps(l)}l=!1}l&&(a=r[0])}}return r=qn(),r.memoizedState=r.baseState=a,l={pending:null,lanes:0,dispatch:null,lastRenderedReducer:nv,lastRenderedState:a},r.queue=l,r=Mv.bind(null,ge,l),l.dispatch=r,l=Hf(!1),m=Yf.bind(null,ge,!1,l.queue),l=qn(),f={state:a,dispatch:null,action:e,pending:null},l.queue=f,r=YE.bind(null,ge,f,m,r),f.dispatch=r,l.memoizedState=e,[a,r,!1]}function av(e){var a=cn();return sv(a,Pe,e)}function sv(e,a,r){if(a=zf(e,a,nv)[0],e=fu(ta)[0],typeof a=="object"&&a!==null&&typeof a.then=="function")try{var l=Uo(a)}catch(M){throw M===bo?su:M}else l=a;a=cn();var f=a.queue,m=f.dispatch;return r!==a.memoizedState&&(ge.flags|=2048,fr(9,hu(),jE.bind(null,f,r),null)),[l,m,e]}function jE(e,a){e.action=a}function rv(e){var a=cn(),r=Pe;if(r!==null)return sv(a,r,e);cn(),a=a.memoizedState,r=cn();var l=r.queue.dispatch;return r.memoizedState=e,[a,l,!1]}function fr(e,a,r,l){return e={tag:e,create:r,deps:l,inst:a,next:null},a=ge.updateQueue,a===null&&(a=If(),ge.updateQueue=a),r=a.lastEffect,r===null?a.lastEffect=e.next=e:(l=r.next,r.next=e,e.next=l,a.lastEffect=e),e}function hu(){return{destroy:void 0,resource:void 0}}function ov(){return cn().memoizedState}function du(e,a,r,l){var f=qn();l=l===void 0?null:l,ge.flags|=e,f.memoizedState=fr(1|a,hu(),r,l)}function Lo(e,a,r,l){var f=cn();l=l===void 0?null:l;var m=f.memoizedState.inst;Pe!==null&&l!==null&&Lf(l,Pe.memoizedState.deps)?f.memoizedState=fr(a,m,r,l):(ge.flags|=e,f.memoizedState=fr(1|a,m,r,l))}function lv(e,a){du(8390656,8,e,a)}function uv(e,a){Lo(2048,8,e,a)}function cv(e,a){return Lo(4,2,e,a)}function fv(e,a){return Lo(4,4,e,a)}function hv(e,a){if(typeof a=="function"){e=e();var r=a(e);return function(){typeof r=="function"?r():a(null)}}if(a!=null)return e=e(),a.current=e,function(){a.current=null}}function dv(e,a,r){r=r!=null?r.concat([e]):null,Lo(4,4,hv.bind(null,a,e),r)}function kf(){}function pv(e,a){var r=cn();a=a===void 0?null:a;var l=r.memoizedState;return a!==null&&Lf(a,l[1])?l[0]:(r.memoizedState=[e,a],e)}function mv(e,a){var r=cn();a=a===void 0?null:a;var l=r.memoizedState;if(a!==null&&Lf(a,l[1]))return l[0];if(l=e(),_s){ut(!0);try{e()}finally{ut(!1)}}return r.memoizedState=[l,a],l}function Xf(e,a,r){return r===void 0||(Da&1073741824)!==0?e.memoizedState=a:(e.memoizedState=r,e=_0(),ge.lanes|=e,Ia|=e,r)}function gv(e,a,r,l){return Qn(r,a)?r:lr.current!==null?(e=Xf(e,r,l),Qn(e,a)||(Sn=!0),e):(Da&42)===0?(Sn=!0,e.memoizedState=r):(e=_0(),ge.lanes|=e,Ia|=e,a)}function vv(e,a,r,l,f){var m=q.p;q.p=m!==0&&8>m?m:8;var M=B.T,b={};B.T=b,Yf(e,!1,a,r);try{var I=f(),J=B.S;if(J!==null&&J(b,I),I!==null&&typeof I=="object"&&typeof I.then=="function"){var ft=XE(I,l);Po(e,a,ft,ni(e))}else Po(e,a,l,ni(e))}catch(vt){Po(e,a,{then:function(){},status:"rejected",reason:vt},ni())}finally{q.p=m,B.T=M}}function KE(){}function qf(e,a,r,l){if(e.tag!==5)throw Error(s(476));var f=_v(e).queue;vv(e,f,a,W,r===null?KE:function(){return yv(e),r(l)})}function _v(e){var a=e.memoizedState;if(a!==null)return a;a={memoizedState:W,baseState:W,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ta,lastRenderedState:W},next:null};var r={};return a.next={memoizedState:r,baseState:r,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:ta,lastRenderedState:r},next:null},e.memoizedState=a,e=e.alternate,e!==null&&(e.memoizedState=a),a}function yv(e){var a=_v(e).next.queue;Po(e,a,{},ni())}function Wf(){return Pn(Qo)}function xv(){return cn().memoizedState}function Sv(){return cn().memoizedState}function ZE(e){for(var a=e.return;a!==null;){switch(a.tag){case 24:case 3:var r=ni();e=Ca(r);var l=wa(a,e,r);l!==null&&(ii(l,a,r),Ro(l,a,r)),a={cache:Mf()},e.payload=a;return}a=a.return}}function QE(e,a,r){var l=ni();r={lane:l,revertLane:0,action:r,hasEagerState:!1,eagerState:null,next:null},pu(e)?Ev(a,r):(r=hf(e,a,r,l),r!==null&&(ii(r,e,l),Tv(r,a,l)))}function Mv(e,a,r){var l=ni();Po(e,a,r,l)}function Po(e,a,r,l){var f={lane:l,revertLane:0,action:r,hasEagerState:!1,eagerState:null,next:null};if(pu(e))Ev(a,f);else{var m=e.alternate;if(e.lanes===0&&(m===null||m.lanes===0)&&(m=a.lastRenderedReducer,m!==null))try{var M=a.lastRenderedState,b=m(M,r);if(f.hasEagerState=!0,f.eagerState=b,Qn(b,M))return Ql(e,a,f,0),Ge===null&&Zl(),!1}catch{}finally{}if(r=hf(e,a,f,l),r!==null)return ii(r,e,l),Tv(r,a,l),!0}return!1}function Yf(e,a,r,l){if(l={lane:2,revertLane:bh(),action:l,hasEagerState:!1,eagerState:null,next:null},pu(e)){if(a)throw Error(s(479))}else a=hf(e,r,l,2),a!==null&&ii(a,e,2)}function pu(e){var a=e.alternate;return e===ge||a!==null&&a===ge}function Ev(e,a){ur=lu=!0;var r=e.pending;r===null?a.next=a:(a.next=r.next,r.next=a),e.pending=a}function Tv(e,a,r){if((r&4194048)!==0){var l=a.lanes;l&=e.pendingLanes,r|=l,a.lanes=r,Ht(e,r)}}var mu={readContext:Pn,use:cu,useCallback:nn,useContext:nn,useEffect:nn,useImperativeHandle:nn,useLayoutEffect:nn,useInsertionEffect:nn,useMemo:nn,useReducer:nn,useRef:nn,useState:nn,useDebugValue:nn,useDeferredValue:nn,useTransition:nn,useSyncExternalStore:nn,useId:nn,useHostTransitionStatus:nn,useFormState:nn,useActionState:nn,useOptimistic:nn,useMemoCache:nn,useCacheRefresh:nn},bv={readContext:Pn,use:cu,useCallback:function(e,a){return qn().memoizedState=[e,a===void 0?null:a],e},useContext:Pn,useEffect:lv,useImperativeHandle:function(e,a,r){r=r!=null?r.concat([e]):null,du(4194308,4,hv.bind(null,a,e),r)},useLayoutEffect:function(e,a){return du(4194308,4,e,a)},useInsertionEffect:function(e,a){du(4,2,e,a)},useMemo:function(e,a){var r=qn();a=a===void 0?null:a;var l=e();if(_s){ut(!0);try{e()}finally{ut(!1)}}return r.memoizedState=[l,a],l},useReducer:function(e,a,r){var l=qn();if(r!==void 0){var f=r(a);if(_s){ut(!0);try{r(a)}finally{ut(!1)}}}else f=a;return l.memoizedState=l.baseState=f,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:f},l.queue=e,e=e.dispatch=QE.bind(null,ge,e),[l.memoizedState,e]},useRef:function(e){var a=qn();return e={current:e},a.memoizedState=e},useState:function(e){e=Hf(e);var a=e.queue,r=Mv.bind(null,ge,a);return a.dispatch=r,[e.memoizedState,r]},useDebugValue:kf,useDeferredValue:function(e,a){var r=qn();return Xf(r,e,a)},useTransition:function(){var e=Hf(!1);return e=vv.bind(null,ge,e.queue,!0,!1),qn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,a,r){var l=ge,f=qn();if(Re){if(r===void 0)throw Error(s(407));r=r()}else{if(r=a(),Ge===null)throw Error(s(349));(Me&124)!==0||Wg(l,a,r)}f.memoizedState=r;var m={value:r,getSnapshot:a};return f.queue=m,lv(jg.bind(null,l,m,e),[e]),l.flags|=2048,fr(9,hu(),Yg.bind(null,l,m,r,a),null),r},useId:function(){var e=qn(),a=Ge.identifierPrefix;if(Re){var r=Qi,l=Zi;r=(l&~(1<<32-Ot(l)-1)).toString(32)+r,a="«"+a+"R"+r,r=uu++,0<r&&(a+="H"+r.toString(32)),a+="»"}else r=qE++,a="«"+a+"r"+r.toString(32)+"»";return e.memoizedState=a},useHostTransitionStatus:Wf,useFormState:iv,useActionState:iv,useOptimistic:function(e){var a=qn();a.memoizedState=a.baseState=e;var r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return a.queue=r,a=Yf.bind(null,ge,!0,r),r.dispatch=a,[e,a]},useMemoCache:Ff,useCacheRefresh:function(){return qn().memoizedState=ZE.bind(null,ge)}},Av={readContext:Pn,use:cu,useCallback:pv,useContext:Pn,useEffect:uv,useImperativeHandle:dv,useInsertionEffect:cv,useLayoutEffect:fv,useMemo:mv,useReducer:fu,useRef:ov,useState:function(){return fu(ta)},useDebugValue:kf,useDeferredValue:function(e,a){var r=cn();return gv(r,Pe.memoizedState,e,a)},useTransition:function(){var e=fu(ta)[0],a=cn().memoizedState;return[typeof e=="boolean"?e:Uo(e),a]},useSyncExternalStore:qg,useId:xv,useHostTransitionStatus:Wf,useFormState:av,useActionState:av,useOptimistic:function(e,a){var r=cn();return Qg(r,Pe,e,a)},useMemoCache:Ff,useCacheRefresh:Sv},JE={readContext:Pn,use:cu,useCallback:pv,useContext:Pn,useEffect:uv,useImperativeHandle:dv,useInsertionEffect:cv,useLayoutEffect:fv,useMemo:mv,useReducer:Vf,useRef:ov,useState:function(){return Vf(ta)},useDebugValue:kf,useDeferredValue:function(e,a){var r=cn();return Pe===null?Xf(r,e,a):gv(r,Pe.memoizedState,e,a)},useTransition:function(){var e=Vf(ta)[0],a=cn().memoizedState;return[typeof e=="boolean"?e:Uo(e),a]},useSyncExternalStore:qg,useId:xv,useHostTransitionStatus:Wf,useFormState:rv,useActionState:rv,useOptimistic:function(e,a){var r=cn();return Pe!==null?Qg(r,Pe,e,a):(r.baseState=e,[e,r.queue.dispatch])},useMemoCache:Ff,useCacheRefresh:Sv},hr=null,No=0;function gu(e){var a=No;return No+=1,hr===null&&(hr=[]),Ig(hr,e,a)}function Oo(e,a){a=a.props.ref,e.ref=a!==void 0?a:null}function vu(e,a){throw a.$$typeof===v?Error(s(525)):(e=Object.prototype.toString.call(a),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(a).join(", ")+"}":e)))}function Rv(e){var a=e._init;return a(e._payload)}function Cv(e){function a(j,k){if(e){var Q=j.deletions;Q===null?(j.deletions=[k],j.flags|=16):Q.push(k)}}function r(j,k){if(!e)return null;for(;k!==null;)a(j,k),k=k.sibling;return null}function l(j){for(var k=new Map;j!==null;)j.key!==null?k.set(j.key,j):k.set(j.index,j),j=j.sibling;return k}function f(j,k){return j=Ki(j,k),j.index=0,j.sibling=null,j}function m(j,k,Q){return j.index=Q,e?(Q=j.alternate,Q!==null?(Q=Q.index,Q<k?(j.flags|=67108866,k):Q):(j.flags|=67108866,k)):(j.flags|=1048576,k)}function M(j){return e&&j.alternate===null&&(j.flags|=67108866),j}function b(j,k,Q,dt){return k===null||k.tag!==6?(k=pf(Q,j.mode,dt),k.return=j,k):(k=f(k,Q),k.return=j,k)}function I(j,k,Q,dt){var zt=Q.type;return zt===E?ft(j,k,Q.props.children,dt,Q.key):k!==null&&(k.elementType===zt||typeof zt=="object"&&zt!==null&&zt.$$typeof===G&&Rv(zt)===k.type)?(k=f(k,Q.props),Oo(k,Q),k.return=j,k):(k=$l(Q.type,Q.key,Q.props,null,j.mode,dt),Oo(k,Q),k.return=j,k)}function J(j,k,Q,dt){return k===null||k.tag!==4||k.stateNode.containerInfo!==Q.containerInfo||k.stateNode.implementation!==Q.implementation?(k=mf(Q,j.mode,dt),k.return=j,k):(k=f(k,Q.children||[]),k.return=j,k)}function ft(j,k,Q,dt,zt){return k===null||k.tag!==7?(k=cs(Q,j.mode,dt,zt),k.return=j,k):(k=f(k,Q),k.return=j,k)}function vt(j,k,Q){if(typeof k=="string"&&k!==""||typeof k=="number"||typeof k=="bigint")return k=pf(""+k,j.mode,Q),k.return=j,k;if(typeof k=="object"&&k!==null){switch(k.$$typeof){case _:return Q=$l(k.type,k.key,k.props,null,j.mode,Q),Oo(Q,k),Q.return=j,Q;case x:return k=mf(k,j.mode,Q),k.return=j,k;case G:var dt=k._init;return k=dt(k._payload),vt(j,k,Q)}if(ot(k)||$(k))return k=cs(k,j.mode,Q,null),k.return=j,k;if(typeof k.then=="function")return vt(j,gu(k),Q);if(k.$$typeof===U)return vt(j,iu(j,k),Q);vu(j,k)}return null}function nt(j,k,Q,dt){var zt=k!==null?k.key:null;if(typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint")return zt!==null?null:b(j,k,""+Q,dt);if(typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case _:return Q.key===zt?I(j,k,Q,dt):null;case x:return Q.key===zt?J(j,k,Q,dt):null;case G:return zt=Q._init,Q=zt(Q._payload),nt(j,k,Q,dt)}if(ot(Q)||$(Q))return zt!==null?null:ft(j,k,Q,dt,null);if(typeof Q.then=="function")return nt(j,k,gu(Q),dt);if(Q.$$typeof===U)return nt(j,k,iu(j,Q),dt);vu(j,Q)}return null}function it(j,k,Q,dt,zt){if(typeof dt=="string"&&dt!==""||typeof dt=="number"||typeof dt=="bigint")return j=j.get(Q)||null,b(k,j,""+dt,zt);if(typeof dt=="object"&&dt!==null){switch(dt.$$typeof){case _:return j=j.get(dt.key===null?Q:dt.key)||null,I(k,j,dt,zt);case x:return j=j.get(dt.key===null?Q:dt.key)||null,J(k,j,dt,zt);case G:var ve=dt._init;return dt=ve(dt._payload),it(j,k,Q,dt,zt)}if(ot(dt)||$(dt))return j=j.get(Q)||null,ft(k,j,dt,zt,null);if(typeof dt.then=="function")return it(j,k,Q,gu(dt),zt);if(dt.$$typeof===U)return it(j,k,Q,iu(k,dt),zt);vu(k,dt)}return null}function ie(j,k,Q,dt){for(var zt=null,ve=null,jt=k,ee=k=0,En=null;jt!==null&&ee<Q.length;ee++){jt.index>ee?(En=jt,jt=null):En=jt.sibling;var be=nt(j,jt,Q[ee],dt);if(be===null){jt===null&&(jt=En);break}e&&jt&&be.alternate===null&&a(j,jt),k=m(be,k,ee),ve===null?zt=be:ve.sibling=be,ve=be,jt=En}if(ee===Q.length)return r(j,jt),Re&&hs(j,ee),zt;if(jt===null){for(;ee<Q.length;ee++)jt=vt(j,Q[ee],dt),jt!==null&&(k=m(jt,k,ee),ve===null?zt=jt:ve.sibling=jt,ve=jt);return Re&&hs(j,ee),zt}for(jt=l(jt);ee<Q.length;ee++)En=it(jt,j,ee,Q[ee],dt),En!==null&&(e&&En.alternate!==null&&jt.delete(En.key===null?ee:En.key),k=m(En,k,ee),ve===null?zt=En:ve.sibling=En,ve=En);return e&&jt.forEach(function(Wa){return a(j,Wa)}),Re&&hs(j,ee),zt}function $t(j,k,Q,dt){if(Q==null)throw Error(s(151));for(var zt=null,ve=null,jt=k,ee=k=0,En=null,be=Q.next();jt!==null&&!be.done;ee++,be=Q.next()){jt.index>ee?(En=jt,jt=null):En=jt.sibling;var Wa=nt(j,jt,be.value,dt);if(Wa===null){jt===null&&(jt=En);break}e&&jt&&Wa.alternate===null&&a(j,jt),k=m(Wa,k,ee),ve===null?zt=Wa:ve.sibling=Wa,ve=Wa,jt=En}if(be.done)return r(j,jt),Re&&hs(j,ee),zt;if(jt===null){for(;!be.done;ee++,be=Q.next())be=vt(j,be.value,dt),be!==null&&(k=m(be,k,ee),ve===null?zt=be:ve.sibling=be,ve=be);return Re&&hs(j,ee),zt}for(jt=l(jt);!be.done;ee++,be=Q.next())be=it(jt,j,ee,be.value,dt),be!==null&&(e&&be.alternate!==null&&jt.delete(be.key===null?ee:be.key),k=m(be,k,ee),ve===null?zt=be:ve.sibling=be,ve=be);return e&&jt.forEach(function($T){return a(j,$T)}),Re&&hs(j,ee),zt}function Oe(j,k,Q,dt){if(typeof Q=="object"&&Q!==null&&Q.type===E&&Q.key===null&&(Q=Q.props.children),typeof Q=="object"&&Q!==null){switch(Q.$$typeof){case _:t:{for(var zt=Q.key;k!==null;){if(k.key===zt){if(zt=Q.type,zt===E){if(k.tag===7){r(j,k.sibling),dt=f(k,Q.props.children),dt.return=j,j=dt;break t}}else if(k.elementType===zt||typeof zt=="object"&&zt!==null&&zt.$$typeof===G&&Rv(zt)===k.type){r(j,k.sibling),dt=f(k,Q.props),Oo(dt,Q),dt.return=j,j=dt;break t}r(j,k);break}else a(j,k);k=k.sibling}Q.type===E?(dt=cs(Q.props.children,j.mode,dt,Q.key),dt.return=j,j=dt):(dt=$l(Q.type,Q.key,Q.props,null,j.mode,dt),Oo(dt,Q),dt.return=j,j=dt)}return M(j);case x:t:{for(zt=Q.key;k!==null;){if(k.key===zt)if(k.tag===4&&k.stateNode.containerInfo===Q.containerInfo&&k.stateNode.implementation===Q.implementation){r(j,k.sibling),dt=f(k,Q.children||[]),dt.return=j,j=dt;break t}else{r(j,k);break}else a(j,k);k=k.sibling}dt=mf(Q,j.mode,dt),dt.return=j,j=dt}return M(j);case G:return zt=Q._init,Q=zt(Q._payload),Oe(j,k,Q,dt)}if(ot(Q))return ie(j,k,Q,dt);if($(Q)){if(zt=$(Q),typeof zt!="function")throw Error(s(150));return Q=zt.call(Q),$t(j,k,Q,dt)}if(typeof Q.then=="function")return Oe(j,k,gu(Q),dt);if(Q.$$typeof===U)return Oe(j,k,iu(j,Q),dt);vu(j,Q)}return typeof Q=="string"&&Q!==""||typeof Q=="number"||typeof Q=="bigint"?(Q=""+Q,k!==null&&k.tag===6?(r(j,k.sibling),dt=f(k,Q),dt.return=j,j=dt):(r(j,k),dt=pf(Q,j.mode,dt),dt.return=j,j=dt),M(j)):r(j,k)}return function(j,k,Q,dt){try{No=0;var zt=Oe(j,k,Q,dt);return hr=null,zt}catch(jt){if(jt===bo||jt===su)throw jt;var ve=Jn(29,jt,null,j.mode);return ve.lanes=dt,ve.return=j,ve}finally{}}}var dr=Cv(!0),wv=Cv(!1),fi=Z(null),Oi=null;function Ua(e){var a=e.alternate;xt(gn,gn.current&1),xt(fi,e),Oi===null&&(a===null||lr.current!==null||a.memoizedState!==null)&&(Oi=e)}function Dv(e){if(e.tag===22){if(xt(gn,gn.current),xt(fi,e),Oi===null){var a=e.alternate;a!==null&&a.memoizedState!==null&&(Oi=e)}}else La()}function La(){xt(gn,gn.current),xt(fi,fi.current)}function ea(e){pt(fi),Oi===e&&(Oi=null),pt(gn)}var gn=Z(0);function _u(e){for(var a=e;a!==null;){if(a.tag===13){var r=a.memoizedState;if(r!==null&&(r=r.dehydrated,r===null||r.data==="$?"||Ih(r)))return a}else if(a.tag===19&&a.memoizedProps.revealOrder!==void 0){if((a.flags&128)!==0)return a}else if(a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return null;a=a.return}a.sibling.return=a.return,a=a.sibling}return null}function jf(e,a,r,l){a=e.memoizedState,r=r(l,a),r=r==null?a:g({},a,r),e.memoizedState=r,e.lanes===0&&(e.updateQueue.baseState=r)}var Kf={enqueueSetState:function(e,a,r){e=e._reactInternals;var l=ni(),f=Ca(l);f.payload=a,r!=null&&(f.callback=r),a=wa(e,f,l),a!==null&&(ii(a,e,l),Ro(a,e,l))},enqueueReplaceState:function(e,a,r){e=e._reactInternals;var l=ni(),f=Ca(l);f.tag=1,f.payload=a,r!=null&&(f.callback=r),a=wa(e,f,l),a!==null&&(ii(a,e,l),Ro(a,e,l))},enqueueForceUpdate:function(e,a){e=e._reactInternals;var r=ni(),l=Ca(r);l.tag=2,a!=null&&(l.callback=a),a=wa(e,l,r),a!==null&&(ii(a,e,r),Ro(a,e,r))}};function Uv(e,a,r,l,f,m,M){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(l,m,M):a.prototype&&a.prototype.isPureReactComponent?!vo(r,l)||!vo(f,m):!0}function Lv(e,a,r,l){e=a.state,typeof a.componentWillReceiveProps=="function"&&a.componentWillReceiveProps(r,l),typeof a.UNSAFE_componentWillReceiveProps=="function"&&a.UNSAFE_componentWillReceiveProps(r,l),a.state!==e&&Kf.enqueueReplaceState(a,a.state,null)}function ys(e,a){var r=a;if("ref"in a){r={};for(var l in a)l!=="ref"&&(r[l]=a[l])}if(e=e.defaultProps){r===a&&(r=g({},r));for(var f in e)r[f]===void 0&&(r[f]=e[f])}return r}var yu=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var a=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(a))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)};function Pv(e){yu(e)}function Nv(e){console.error(e)}function Ov(e){yu(e)}function xu(e,a){try{var r=e.onUncaughtError;r(a.value,{componentStack:a.stack})}catch(l){setTimeout(function(){throw l})}}function Bv(e,a,r){try{var l=e.onCaughtError;l(r.value,{componentStack:r.stack,errorBoundary:a.tag===1?a.stateNode:null})}catch(f){setTimeout(function(){throw f})}}function Zf(e,a,r){return r=Ca(r),r.tag=3,r.payload={element:null},r.callback=function(){xu(e,a)},r}function Iv(e){return e=Ca(e),e.tag=3,e}function Fv(e,a,r,l){var f=r.type.getDerivedStateFromError;if(typeof f=="function"){var m=l.value;e.payload=function(){return f(m)},e.callback=function(){Bv(a,r,l)}}var M=r.stateNode;M!==null&&typeof M.componentDidCatch=="function"&&(e.callback=function(){Bv(a,r,l),typeof f!="function"&&(Fa===null?Fa=new Set([this]):Fa.add(this));var b=l.stack;this.componentDidCatch(l.value,{componentStack:b!==null?b:""})})}function $E(e,a,r,l,f){if(r.flags|=32768,l!==null&&typeof l=="object"&&typeof l.then=="function"){if(a=r.alternate,a!==null&&Mo(a,r,f,!0),r=fi.current,r!==null){switch(r.tag){case 13:return Oi===null?xh():r.alternate===null&&tn===0&&(tn=3),r.flags&=-257,r.flags|=65536,r.lanes=f,l===bf?r.flags|=16384:(a=r.updateQueue,a===null?r.updateQueue=new Set([l]):a.add(l),Mh(e,l,f)),!1;case 22:return r.flags|=65536,l===bf?r.flags|=16384:(a=r.updateQueue,a===null?(a={transitions:null,markerInstances:null,retryQueue:new Set([l])},r.updateQueue=a):(r=a.retryQueue,r===null?a.retryQueue=new Set([l]):r.add(l)),Mh(e,l,f)),!1}throw Error(s(435,r.tag))}return Mh(e,l,f),xh(),!1}if(Re)return a=fi.current,a!==null?((a.flags&65536)===0&&(a.flags|=256),a.flags|=65536,a.lanes=f,l!==_f&&(e=Error(s(422),{cause:l}),So(oi(e,r)))):(l!==_f&&(a=Error(s(423),{cause:l}),So(oi(a,r))),e=e.current.alternate,e.flags|=65536,f&=-f,e.lanes|=f,l=oi(l,r),f=Zf(e.stateNode,l,f),Cf(e,f),tn!==4&&(tn=2)),!1;var m=Error(s(520),{cause:l});if(m=oi(m,r),Go===null?Go=[m]:Go.push(m),tn!==4&&(tn=2),a===null)return!0;l=oi(l,r),r=a;do{switch(r.tag){case 3:return r.flags|=65536,e=f&-f,r.lanes|=e,e=Zf(r.stateNode,l,e),Cf(r,e),!1;case 1:if(a=r.type,m=r.stateNode,(r.flags&128)===0&&(typeof a.getDerivedStateFromError=="function"||m!==null&&typeof m.componentDidCatch=="function"&&(Fa===null||!Fa.has(m))))return r.flags|=65536,f&=-f,r.lanes|=f,f=Iv(f),Fv(f,e,r,l),Cf(r,f),!1}r=r.return}while(r!==null);return!1}var zv=Error(s(461)),Sn=!1;function Rn(e,a,r,l){a.child=e===null?wv(a,null,r,l):dr(a,e.child,r,l)}function Vv(e,a,r,l,f){r=r.render;var m=a.ref;if("ref"in l){var M={};for(var b in l)b!=="ref"&&(M[b]=l[b])}else M=l;return gs(a),l=Pf(e,a,r,M,m,f),b=Nf(),e!==null&&!Sn?(Of(e,a,f),na(e,a,f)):(Re&&b&&gf(a),a.flags|=1,Rn(e,a,l,f),a.child)}function Hv(e,a,r,l,f){if(e===null){var m=r.type;return typeof m=="function"&&!df(m)&&m.defaultProps===void 0&&r.compare===null?(a.tag=15,a.type=m,Gv(e,a,m,l,f)):(e=$l(r.type,null,l,a,a.mode,f),e.ref=a.ref,e.return=a,a.child=e)}if(m=e.child,!ah(e,f)){var M=m.memoizedProps;if(r=r.compare,r=r!==null?r:vo,r(M,l)&&e.ref===a.ref)return na(e,a,f)}return a.flags|=1,e=Ki(m,l),e.ref=a.ref,e.return=a,a.child=e}function Gv(e,a,r,l,f){if(e!==null){var m=e.memoizedProps;if(vo(m,l)&&e.ref===a.ref)if(Sn=!1,a.pendingProps=l=m,ah(e,f))(e.flags&131072)!==0&&(Sn=!0);else return a.lanes=e.lanes,na(e,a,f)}return Qf(e,a,r,l,f)}function kv(e,a,r){var l=a.pendingProps,f=l.children,m=e!==null?e.memoizedState:null;if(l.mode==="hidden"){if((a.flags&128)!==0){if(l=m!==null?m.baseLanes|r:r,e!==null){for(f=a.child=e.child,m=0;f!==null;)m=m|f.lanes|f.childLanes,f=f.sibling;a.childLanes=m&~l}else a.childLanes=0,a.child=null;return Xv(e,a,l,r)}if((r&536870912)!==0)a.memoizedState={baseLanes:0,cachePool:null},e!==null&&au(a,m!==null?m.cachePool:null),m!==null?Gg(a,m):Df(),Dv(a);else return a.lanes=a.childLanes=536870912,Xv(e,a,m!==null?m.baseLanes|r:r,r)}else m!==null?(au(a,m.cachePool),Gg(a,m),La(),a.memoizedState=null):(e!==null&&au(a,null),Df(),La());return Rn(e,a,f,r),a.child}function Xv(e,a,r,l){var f=Tf();return f=f===null?null:{parent:mn._currentValue,pool:f},a.memoizedState={baseLanes:r,cachePool:f},e!==null&&au(a,null),Df(),Dv(a),e!==null&&Mo(e,a,l,!0),null}function Su(e,a){var r=a.ref;if(r===null)e!==null&&e.ref!==null&&(a.flags|=4194816);else{if(typeof r!="function"&&typeof r!="object")throw Error(s(284));(e===null||e.ref!==r)&&(a.flags|=4194816)}}function Qf(e,a,r,l,f){return gs(a),r=Pf(e,a,r,l,void 0,f),l=Nf(),e!==null&&!Sn?(Of(e,a,f),na(e,a,f)):(Re&&l&&gf(a),a.flags|=1,Rn(e,a,r,f),a.child)}function qv(e,a,r,l,f,m){return gs(a),a.updateQueue=null,r=Xg(a,l,r,f),kg(e),l=Nf(),e!==null&&!Sn?(Of(e,a,m),na(e,a,m)):(Re&&l&&gf(a),a.flags|=1,Rn(e,a,r,m),a.child)}function Wv(e,a,r,l,f){if(gs(a),a.stateNode===null){var m=ir,M=r.contextType;typeof M=="object"&&M!==null&&(m=Pn(M)),m=new r(l,m),a.memoizedState=m.state!==null&&m.state!==void 0?m.state:null,m.updater=Kf,a.stateNode=m,m._reactInternals=a,m=a.stateNode,m.props=l,m.state=a.memoizedState,m.refs={},Af(a),M=r.contextType,m.context=typeof M=="object"&&M!==null?Pn(M):ir,m.state=a.memoizedState,M=r.getDerivedStateFromProps,typeof M=="function"&&(jf(a,r,M,l),m.state=a.memoizedState),typeof r.getDerivedStateFromProps=="function"||typeof m.getSnapshotBeforeUpdate=="function"||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(M=m.state,typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount(),M!==m.state&&Kf.enqueueReplaceState(m,m.state,null),wo(a,l,m,f),Co(),m.state=a.memoizedState),typeof m.componentDidMount=="function"&&(a.flags|=4194308),l=!0}else if(e===null){m=a.stateNode;var b=a.memoizedProps,I=ys(r,b);m.props=I;var J=m.context,ft=r.contextType;M=ir,typeof ft=="object"&&ft!==null&&(M=Pn(ft));var vt=r.getDerivedStateFromProps;ft=typeof vt=="function"||typeof m.getSnapshotBeforeUpdate=="function",b=a.pendingProps!==b,ft||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(b||J!==M)&&Lv(a,m,l,M),Ra=!1;var nt=a.memoizedState;m.state=nt,wo(a,l,m,f),Co(),J=a.memoizedState,b||nt!==J||Ra?(typeof vt=="function"&&(jf(a,r,vt,l),J=a.memoizedState),(I=Ra||Uv(a,r,I,l,nt,J,M))?(ft||typeof m.UNSAFE_componentWillMount!="function"&&typeof m.componentWillMount!="function"||(typeof m.componentWillMount=="function"&&m.componentWillMount(),typeof m.UNSAFE_componentWillMount=="function"&&m.UNSAFE_componentWillMount()),typeof m.componentDidMount=="function"&&(a.flags|=4194308)):(typeof m.componentDidMount=="function"&&(a.flags|=4194308),a.memoizedProps=l,a.memoizedState=J),m.props=l,m.state=J,m.context=M,l=I):(typeof m.componentDidMount=="function"&&(a.flags|=4194308),l=!1)}else{m=a.stateNode,Rf(e,a),M=a.memoizedProps,ft=ys(r,M),m.props=ft,vt=a.pendingProps,nt=m.context,J=r.contextType,I=ir,typeof J=="object"&&J!==null&&(I=Pn(J)),b=r.getDerivedStateFromProps,(J=typeof b=="function"||typeof m.getSnapshotBeforeUpdate=="function")||typeof m.UNSAFE_componentWillReceiveProps!="function"&&typeof m.componentWillReceiveProps!="function"||(M!==vt||nt!==I)&&Lv(a,m,l,I),Ra=!1,nt=a.memoizedState,m.state=nt,wo(a,l,m,f),Co();var it=a.memoizedState;M!==vt||nt!==it||Ra||e!==null&&e.dependencies!==null&&nu(e.dependencies)?(typeof b=="function"&&(jf(a,r,b,l),it=a.memoizedState),(ft=Ra||Uv(a,r,ft,l,nt,it,I)||e!==null&&e.dependencies!==null&&nu(e.dependencies))?(J||typeof m.UNSAFE_componentWillUpdate!="function"&&typeof m.componentWillUpdate!="function"||(typeof m.componentWillUpdate=="function"&&m.componentWillUpdate(l,it,I),typeof m.UNSAFE_componentWillUpdate=="function"&&m.UNSAFE_componentWillUpdate(l,it,I)),typeof m.componentDidUpdate=="function"&&(a.flags|=4),typeof m.getSnapshotBeforeUpdate=="function"&&(a.flags|=1024)):(typeof m.componentDidUpdate!="function"||M===e.memoizedProps&&nt===e.memoizedState||(a.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||M===e.memoizedProps&&nt===e.memoizedState||(a.flags|=1024),a.memoizedProps=l,a.memoizedState=it),m.props=l,m.state=it,m.context=I,l=ft):(typeof m.componentDidUpdate!="function"||M===e.memoizedProps&&nt===e.memoizedState||(a.flags|=4),typeof m.getSnapshotBeforeUpdate!="function"||M===e.memoizedProps&&nt===e.memoizedState||(a.flags|=1024),l=!1)}return m=l,Su(e,a),l=(a.flags&128)!==0,m||l?(m=a.stateNode,r=l&&typeof r.getDerivedStateFromError!="function"?null:m.render(),a.flags|=1,e!==null&&l?(a.child=dr(a,e.child,null,f),a.child=dr(a,null,r,f)):Rn(e,a,r,f),a.memoizedState=m.state,e=a.child):e=na(e,a,f),e}function Yv(e,a,r,l){return xo(),a.flags|=256,Rn(e,a,r,l),a.child}var Jf={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function $f(e){return{baseLanes:e,cachePool:Ng()}}function th(e,a,r){return e=e!==null?e.childLanes&~r:0,a&&(e|=hi),e}function jv(e,a,r){var l=a.pendingProps,f=!1,m=(a.flags&128)!==0,M;if((M=m)||(M=e!==null&&e.memoizedState===null?!1:(gn.current&2)!==0),M&&(f=!0,a.flags&=-129),M=(a.flags&32)!==0,a.flags&=-33,e===null){if(Re){if(f?Ua(a):La(),Re){var b=$e,I;if(I=b){t:{for(I=b,b=Ni;I.nodeType!==8;){if(!b){b=null;break t}if(I=bi(I.nextSibling),I===null){b=null;break t}}b=I}b!==null?(a.memoizedState={dehydrated:b,treeContext:fs!==null?{id:Zi,overflow:Qi}:null,retryLane:536870912,hydrationErrors:null},I=Jn(18,null,null,0),I.stateNode=b,I.return=a,a.child=I,zn=a,$e=null,I=!0):I=!1}I||ps(a)}if(b=a.memoizedState,b!==null&&(b=b.dehydrated,b!==null))return Ih(b)?a.lanes=32:a.lanes=536870912,null;ea(a)}return b=l.children,l=l.fallback,f?(La(),f=a.mode,b=Mu({mode:"hidden",children:b},f),l=cs(l,f,r,null),b.return=a,l.return=a,b.sibling=l,a.child=b,f=a.child,f.memoizedState=$f(r),f.childLanes=th(e,M,r),a.memoizedState=Jf,l):(Ua(a),eh(a,b))}if(I=e.memoizedState,I!==null&&(b=I.dehydrated,b!==null)){if(m)a.flags&256?(Ua(a),a.flags&=-257,a=nh(e,a,r)):a.memoizedState!==null?(La(),a.child=e.child,a.flags|=128,a=null):(La(),f=l.fallback,b=a.mode,l=Mu({mode:"visible",children:l.children},b),f=cs(f,b,r,null),f.flags|=2,l.return=a,f.return=a,l.sibling=f,a.child=l,dr(a,e.child,null,r),l=a.child,l.memoizedState=$f(r),l.childLanes=th(e,M,r),a.memoizedState=Jf,a=f);else if(Ua(a),Ih(b)){if(M=b.nextSibling&&b.nextSibling.dataset,M)var J=M.dgst;M=J,l=Error(s(419)),l.stack="",l.digest=M,So({value:l,source:null,stack:null}),a=nh(e,a,r)}else if(Sn||Mo(e,a,r,!1),M=(r&e.childLanes)!==0,Sn||M){if(M=Ge,M!==null&&(l=r&-r,l=(l&42)!==0?1:se(l),l=(l&(M.suspendedLanes|r))!==0?0:l,l!==0&&l!==I.retryLane))throw I.retryLane=l,nr(e,l),ii(M,e,l),zv;b.data==="$?"||xh(),a=nh(e,a,r)}else b.data==="$?"?(a.flags|=192,a.child=e.child,a=null):(e=I.treeContext,$e=bi(b.nextSibling),zn=a,Re=!0,ds=null,Ni=!1,e!==null&&(ui[ci++]=Zi,ui[ci++]=Qi,ui[ci++]=fs,Zi=e.id,Qi=e.overflow,fs=a),a=eh(a,l.children),a.flags|=4096);return a}return f?(La(),f=l.fallback,b=a.mode,I=e.child,J=I.sibling,l=Ki(I,{mode:"hidden",children:l.children}),l.subtreeFlags=I.subtreeFlags&65011712,J!==null?f=Ki(J,f):(f=cs(f,b,r,null),f.flags|=2),f.return=a,l.return=a,l.sibling=f,a.child=l,l=f,f=a.child,b=e.child.memoizedState,b===null?b=$f(r):(I=b.cachePool,I!==null?(J=mn._currentValue,I=I.parent!==J?{parent:J,pool:J}:I):I=Ng(),b={baseLanes:b.baseLanes|r,cachePool:I}),f.memoizedState=b,f.childLanes=th(e,M,r),a.memoizedState=Jf,l):(Ua(a),r=e.child,e=r.sibling,r=Ki(r,{mode:"visible",children:l.children}),r.return=a,r.sibling=null,e!==null&&(M=a.deletions,M===null?(a.deletions=[e],a.flags|=16):M.push(e)),a.child=r,a.memoizedState=null,r)}function eh(e,a){return a=Mu({mode:"visible",children:a},e.mode),a.return=e,e.child=a}function Mu(e,a){return e=Jn(22,e,null,a),e.lanes=0,e.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null},e}function nh(e,a,r){return dr(a,e.child,null,r),e=eh(a,a.pendingProps.children),e.flags|=2,a.memoizedState=null,e}function Kv(e,a,r){e.lanes|=a;var l=e.alternate;l!==null&&(l.lanes|=a),xf(e.return,a,r)}function ih(e,a,r,l,f){var m=e.memoizedState;m===null?e.memoizedState={isBackwards:a,rendering:null,renderingStartTime:0,last:l,tail:r,tailMode:f}:(m.isBackwards=a,m.rendering=null,m.renderingStartTime=0,m.last=l,m.tail=r,m.tailMode=f)}function Zv(e,a,r){var l=a.pendingProps,f=l.revealOrder,m=l.tail;if(Rn(e,a,l.children,r),l=gn.current,(l&2)!==0)l=l&1|2,a.flags|=128;else{if(e!==null&&(e.flags&128)!==0)t:for(e=a.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Kv(e,r,a);else if(e.tag===19)Kv(e,r,a);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===a)break t;for(;e.sibling===null;){if(e.return===null||e.return===a)break t;e=e.return}e.sibling.return=e.return,e=e.sibling}l&=1}switch(xt(gn,l),f){case"forwards":for(r=a.child,f=null;r!==null;)e=r.alternate,e!==null&&_u(e)===null&&(f=r),r=r.sibling;r=f,r===null?(f=a.child,a.child=null):(f=r.sibling,r.sibling=null),ih(a,!1,f,r,m);break;case"backwards":for(r=null,f=a.child,a.child=null;f!==null;){if(e=f.alternate,e!==null&&_u(e)===null){a.child=f;break}e=f.sibling,f.sibling=r,r=f,f=e}ih(a,!0,r,null,m);break;case"together":ih(a,!1,null,null,void 0);break;default:a.memoizedState=null}return a.child}function na(e,a,r){if(e!==null&&(a.dependencies=e.dependencies),Ia|=a.lanes,(r&a.childLanes)===0)if(e!==null){if(Mo(e,a,r,!1),(r&a.childLanes)===0)return null}else return null;if(e!==null&&a.child!==e.child)throw Error(s(153));if(a.child!==null){for(e=a.child,r=Ki(e,e.pendingProps),a.child=r,r.return=a;e.sibling!==null;)e=e.sibling,r=r.sibling=Ki(e,e.pendingProps),r.return=a;r.sibling=null}return a.child}function ah(e,a){return(e.lanes&a)!==0?!0:(e=e.dependencies,!!(e!==null&&nu(e)))}function tT(e,a,r){switch(a.tag){case 3:bt(a,a.stateNode.containerInfo),Aa(a,mn,e.memoizedState.cache),xo();break;case 27:case 5:Wt(a);break;case 4:bt(a,a.stateNode.containerInfo);break;case 10:Aa(a,a.type,a.memoizedProps.value);break;case 13:var l=a.memoizedState;if(l!==null)return l.dehydrated!==null?(Ua(a),a.flags|=128,null):(r&a.child.childLanes)!==0?jv(e,a,r):(Ua(a),e=na(e,a,r),e!==null?e.sibling:null);Ua(a);break;case 19:var f=(e.flags&128)!==0;if(l=(r&a.childLanes)!==0,l||(Mo(e,a,r,!1),l=(r&a.childLanes)!==0),f){if(l)return Zv(e,a,r);a.flags|=128}if(f=a.memoizedState,f!==null&&(f.rendering=null,f.tail=null,f.lastEffect=null),xt(gn,gn.current),l)break;return null;case 22:case 23:return a.lanes=0,kv(e,a,r);case 24:Aa(a,mn,e.memoizedState.cache)}return na(e,a,r)}function Qv(e,a,r){if(e!==null)if(e.memoizedProps!==a.pendingProps)Sn=!0;else{if(!ah(e,r)&&(a.flags&128)===0)return Sn=!1,tT(e,a,r);Sn=(e.flags&131072)!==0}else Sn=!1,Re&&(a.flags&1048576)!==0&&Rg(a,eu,a.index);switch(a.lanes=0,a.tag){case 16:t:{e=a.pendingProps;var l=a.elementType,f=l._init;if(l=f(l._payload),a.type=l,typeof l=="function")df(l)?(e=ys(l,e),a.tag=1,a=Wv(null,a,l,e,r)):(a.tag=0,a=Qf(null,a,l,e,r));else{if(l!=null){if(f=l.$$typeof,f===w){a.tag=11,a=Vv(null,a,l,e,r);break t}else if(f===z){a.tag=14,a=Hv(null,a,l,e,r);break t}}throw a=ht(l)||l,Error(s(306,a,""))}}return a;case 0:return Qf(e,a,a.type,a.pendingProps,r);case 1:return l=a.type,f=ys(l,a.pendingProps),Wv(e,a,l,f,r);case 3:t:{if(bt(a,a.stateNode.containerInfo),e===null)throw Error(s(387));l=a.pendingProps;var m=a.memoizedState;f=m.element,Rf(e,a),wo(a,l,null,r);var M=a.memoizedState;if(l=M.cache,Aa(a,mn,l),l!==m.cache&&Sf(a,[mn],r,!0),Co(),l=M.element,m.isDehydrated)if(m={element:l,isDehydrated:!1,cache:M.cache},a.updateQueue.baseState=m,a.memoizedState=m,a.flags&256){a=Yv(e,a,l,r);break t}else if(l!==f){f=oi(Error(s(424)),a),So(f),a=Yv(e,a,l,r);break t}else{switch(e=a.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for($e=bi(e.firstChild),zn=a,Re=!0,ds=null,Ni=!0,r=wv(a,null,l,r),a.child=r;r;)r.flags=r.flags&-3|4096,r=r.sibling}else{if(xo(),l===f){a=na(e,a,r);break t}Rn(e,a,l,r)}a=a.child}return a;case 26:return Su(e,a),e===null?(r=e_(a.type,null,a.pendingProps,null))?a.memoizedState=r:Re||(r=a.type,e=a.pendingProps,l=Bu(et.current).createElement(r),l[pn]=a,l[Qe]=e,wn(l,r,e),ln(l),a.stateNode=l):a.memoizedState=e_(a.type,e.memoizedProps,a.pendingProps,e.memoizedState),null;case 27:return Wt(a),e===null&&Re&&(l=a.stateNode=J0(a.type,a.pendingProps,et.current),zn=a,Ni=!0,f=$e,Ha(a.type)?(Fh=f,$e=bi(l.firstChild)):$e=f),Rn(e,a,a.pendingProps.children,r),Su(e,a),e===null&&(a.flags|=4194304),a.child;case 5:return e===null&&Re&&((f=l=$e)&&(l=CT(l,a.type,a.pendingProps,Ni),l!==null?(a.stateNode=l,zn=a,$e=bi(l.firstChild),Ni=!1,f=!0):f=!1),f||ps(a)),Wt(a),f=a.type,m=a.pendingProps,M=e!==null?e.memoizedProps:null,l=m.children,Nh(f,m)?l=null:M!==null&&Nh(f,M)&&(a.flags|=32),a.memoizedState!==null&&(f=Pf(e,a,WE,null,null,r),Qo._currentValue=f),Su(e,a),Rn(e,a,l,r),a.child;case 6:return e===null&&Re&&((e=r=$e)&&(r=wT(r,a.pendingProps,Ni),r!==null?(a.stateNode=r,zn=a,$e=null,e=!0):e=!1),e||ps(a)),null;case 13:return jv(e,a,r);case 4:return bt(a,a.stateNode.containerInfo),l=a.pendingProps,e===null?a.child=dr(a,null,l,r):Rn(e,a,l,r),a.child;case 11:return Vv(e,a,a.type,a.pendingProps,r);case 7:return Rn(e,a,a.pendingProps,r),a.child;case 8:return Rn(e,a,a.pendingProps.children,r),a.child;case 12:return Rn(e,a,a.pendingProps.children,r),a.child;case 10:return l=a.pendingProps,Aa(a,a.type,l.value),Rn(e,a,l.children,r),a.child;case 9:return f=a.type._context,l=a.pendingProps.children,gs(a),f=Pn(f),l=l(f),a.flags|=1,Rn(e,a,l,r),a.child;case 14:return Hv(e,a,a.type,a.pendingProps,r);case 15:return Gv(e,a,a.type,a.pendingProps,r);case 19:return Zv(e,a,r);case 31:return l=a.pendingProps,r=a.mode,l={mode:l.mode,children:l.children},e===null?(r=Mu(l,r),r.ref=a.ref,a.child=r,r.return=a,a=r):(r=Ki(e.child,l),r.ref=a.ref,a.child=r,r.return=a,a=r),a;case 22:return kv(e,a,r);case 24:return gs(a),l=Pn(mn),e===null?(f=Tf(),f===null&&(f=Ge,m=Mf(),f.pooledCache=m,m.refCount++,m!==null&&(f.pooledCacheLanes|=r),f=m),a.memoizedState={parent:l,cache:f},Af(a),Aa(a,mn,f)):((e.lanes&r)!==0&&(Rf(e,a),wo(a,null,null,r),Co()),f=e.memoizedState,m=a.memoizedState,f.parent!==l?(f={parent:l,cache:l},a.memoizedState=f,a.lanes===0&&(a.memoizedState=a.updateQueue.baseState=f),Aa(a,mn,l)):(l=m.cache,Aa(a,mn,l),l!==f.cache&&Sf(a,[mn],r,!0))),Rn(e,a,a.pendingProps.children,r),a.child;case 29:throw a.pendingProps}throw Error(s(156,a.tag))}function ia(e){e.flags|=4}function Jv(e,a){if(a.type!=="stylesheet"||(a.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!r_(a)){if(a=fi.current,a!==null&&((Me&4194048)===Me?Oi!==null:(Me&62914560)!==Me&&(Me&536870912)===0||a!==Oi))throw Ao=bf,Og;e.flags|=8192}}function Eu(e,a){a!==null&&(e.flags|=4),e.flags&16384&&(a=e.tag!==22?Tt():536870912,e.lanes|=a,vr|=a)}function Bo(e,a){if(!Re)switch(e.tailMode){case"hidden":a=e.tail;for(var r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?e.tail=null:r.sibling=null;break;case"collapsed":r=e.tail;for(var l=null;r!==null;)r.alternate!==null&&(l=r),r=r.sibling;l===null?a||e.tail===null?e.tail=null:e.tail.sibling=null:l.sibling=null}}function Ke(e){var a=e.alternate!==null&&e.alternate.child===e.child,r=0,l=0;if(a)for(var f=e.child;f!==null;)r|=f.lanes|f.childLanes,l|=f.subtreeFlags&65011712,l|=f.flags&65011712,f.return=e,f=f.sibling;else for(f=e.child;f!==null;)r|=f.lanes|f.childLanes,l|=f.subtreeFlags,l|=f.flags,f.return=e,f=f.sibling;return e.subtreeFlags|=l,e.childLanes=r,a}function eT(e,a,r){var l=a.pendingProps;switch(vf(a),a.tag){case 31:case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return Ke(a),null;case 1:return Ke(a),null;case 3:return r=a.stateNode,l=null,e!==null&&(l=e.memoizedState.cache),a.memoizedState.cache!==l&&(a.flags|=2048),$i(mn),Zt(),r.pendingContext&&(r.context=r.pendingContext,r.pendingContext=null),(e===null||e.child===null)&&(yo(a)?ia(a):e===null||e.memoizedState.isDehydrated&&(a.flags&256)===0||(a.flags|=1024,Dg())),Ke(a),null;case 26:return r=a.memoizedState,e===null?(ia(a),r!==null?(Ke(a),Jv(a,r)):(Ke(a),a.flags&=-16777217)):r?r!==e.memoizedState?(ia(a),Ke(a),Jv(a,r)):(Ke(a),a.flags&=-16777217):(e.memoizedProps!==l&&ia(a),Ke(a),a.flags&=-16777217),null;case 27:me(a),r=et.current;var f=a.type;if(e!==null&&a.stateNode!=null)e.memoizedProps!==l&&ia(a);else{if(!l){if(a.stateNode===null)throw Error(s(166));return Ke(a),null}e=wt.current,yo(a)?Cg(a):(e=J0(f,l,r),a.stateNode=e,ia(a))}return Ke(a),null;case 5:if(me(a),r=a.type,e!==null&&a.stateNode!=null)e.memoizedProps!==l&&ia(a);else{if(!l){if(a.stateNode===null)throw Error(s(166));return Ke(a),null}if(e=wt.current,yo(a))Cg(a);else{switch(f=Bu(et.current),e){case 1:e=f.createElementNS("http://www.w3.org/2000/svg",r);break;case 2:e=f.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;default:switch(r){case"svg":e=f.createElementNS("http://www.w3.org/2000/svg",r);break;case"math":e=f.createElementNS("http://www.w3.org/1998/Math/MathML",r);break;case"script":e=f.createElement("div"),e.innerHTML="<script><\/script>",e=e.removeChild(e.firstChild);break;case"select":e=typeof l.is=="string"?f.createElement("select",{is:l.is}):f.createElement("select"),l.multiple?e.multiple=!0:l.size&&(e.size=l.size);break;default:e=typeof l.is=="string"?f.createElement(r,{is:l.is}):f.createElement(r)}}e[pn]=a,e[Qe]=l;t:for(f=a.child;f!==null;){if(f.tag===5||f.tag===6)e.appendChild(f.stateNode);else if(f.tag!==4&&f.tag!==27&&f.child!==null){f.child.return=f,f=f.child;continue}if(f===a)break t;for(;f.sibling===null;){if(f.return===null||f.return===a)break t;f=f.return}f.sibling.return=f.return,f=f.sibling}a.stateNode=e;t:switch(wn(e,r,l),r){case"button":case"input":case"select":case"textarea":e=!!l.autoFocus;break t;case"img":e=!0;break t;default:e=!1}e&&ia(a)}}return Ke(a),a.flags&=-16777217,null;case 6:if(e&&a.stateNode!=null)e.memoizedProps!==l&&ia(a);else{if(typeof l!="string"&&a.stateNode===null)throw Error(s(166));if(e=et.current,yo(a)){if(e=a.stateNode,r=a.memoizedProps,l=null,f=zn,f!==null)switch(f.tag){case 27:case 5:l=f.memoizedProps}e[pn]=a,e=!!(e.nodeValue===r||l!==null&&l.suppressHydrationWarning===!0||q0(e.nodeValue,r)),e||ps(a)}else e=Bu(e).createTextNode(l),e[pn]=a,a.stateNode=e}return Ke(a),null;case 13:if(l=a.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(f=yo(a),l!==null&&l.dehydrated!==null){if(e===null){if(!f)throw Error(s(318));if(f=a.memoizedState,f=f!==null?f.dehydrated:null,!f)throw Error(s(317));f[pn]=a}else xo(),(a.flags&128)===0&&(a.memoizedState=null),a.flags|=4;Ke(a),f=!1}else f=Dg(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=f),f=!0;if(!f)return a.flags&256?(ea(a),a):(ea(a),null)}if(ea(a),(a.flags&128)!==0)return a.lanes=r,a;if(r=l!==null,e=e!==null&&e.memoizedState!==null,r){l=a.child,f=null,l.alternate!==null&&l.alternate.memoizedState!==null&&l.alternate.memoizedState.cachePool!==null&&(f=l.alternate.memoizedState.cachePool.pool);var m=null;l.memoizedState!==null&&l.memoizedState.cachePool!==null&&(m=l.memoizedState.cachePool.pool),m!==f&&(l.flags|=2048)}return r!==e&&r&&(a.child.flags|=8192),Eu(a,a.updateQueue),Ke(a),null;case 4:return Zt(),e===null&&wh(a.stateNode.containerInfo),Ke(a),null;case 10:return $i(a.type),Ke(a),null;case 19:if(pt(gn),f=a.memoizedState,f===null)return Ke(a),null;if(l=(a.flags&128)!==0,m=f.rendering,m===null)if(l)Bo(f,!1);else{if(tn!==0||e!==null&&(e.flags&128)!==0)for(e=a.child;e!==null;){if(m=_u(e),m!==null){for(a.flags|=128,Bo(f,!1),e=m.updateQueue,a.updateQueue=e,Eu(a,e),a.subtreeFlags=0,e=r,r=a.child;r!==null;)Ag(r,e),r=r.sibling;return xt(gn,gn.current&1|2),a.child}e=e.sibling}f.tail!==null&&Nt()>Au&&(a.flags|=128,l=!0,Bo(f,!1),a.lanes=4194304)}else{if(!l)if(e=_u(m),e!==null){if(a.flags|=128,l=!0,e=e.updateQueue,a.updateQueue=e,Eu(a,e),Bo(f,!0),f.tail===null&&f.tailMode==="hidden"&&!m.alternate&&!Re)return Ke(a),null}else 2*Nt()-f.renderingStartTime>Au&&r!==536870912&&(a.flags|=128,l=!0,Bo(f,!1),a.lanes=4194304);f.isBackwards?(m.sibling=a.child,a.child=m):(e=f.last,e!==null?e.sibling=m:a.child=m,f.last=m)}return f.tail!==null?(a=f.tail,f.rendering=a,f.tail=a.sibling,f.renderingStartTime=Nt(),a.sibling=null,e=gn.current,xt(gn,l?e&1|2:e&1),a):(Ke(a),null);case 22:case 23:return ea(a),Uf(),l=a.memoizedState!==null,e!==null?e.memoizedState!==null!==l&&(a.flags|=8192):l&&(a.flags|=8192),l?(r&536870912)!==0&&(a.flags&128)===0&&(Ke(a),a.subtreeFlags&6&&(a.flags|=8192)):Ke(a),r=a.updateQueue,r!==null&&Eu(a,r.retryQueue),r=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),l=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(l=a.memoizedState.cachePool.pool),l!==r&&(a.flags|=2048),e!==null&&pt(vs),null;case 24:return r=null,e!==null&&(r=e.memoizedState.cache),a.memoizedState.cache!==r&&(a.flags|=2048),$i(mn),Ke(a),null;case 25:return null;case 30:return null}throw Error(s(156,a.tag))}function nT(e,a){switch(vf(a),a.tag){case 1:return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 3:return $i(mn),Zt(),e=a.flags,(e&65536)!==0&&(e&128)===0?(a.flags=e&-65537|128,a):null;case 26:case 27:case 5:return me(a),null;case 13:if(ea(a),e=a.memoizedState,e!==null&&e.dehydrated!==null){if(a.alternate===null)throw Error(s(340));xo()}return e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 19:return pt(gn),null;case 4:return Zt(),null;case 10:return $i(a.type),null;case 22:case 23:return ea(a),Uf(),e!==null&&pt(vs),e=a.flags,e&65536?(a.flags=e&-65537|128,a):null;case 24:return $i(mn),null;case 25:return null;default:return null}}function $v(e,a){switch(vf(a),a.tag){case 3:$i(mn),Zt();break;case 26:case 27:case 5:me(a);break;case 4:Zt();break;case 13:ea(a);break;case 19:pt(gn);break;case 10:$i(a.type);break;case 22:case 23:ea(a),Uf(),e!==null&&pt(vs);break;case 24:$i(mn)}}function Io(e,a){try{var r=a.updateQueue,l=r!==null?r.lastEffect:null;if(l!==null){var f=l.next;r=f;do{if((r.tag&e)===e){l=void 0;var m=r.create,M=r.inst;l=m(),M.destroy=l}r=r.next}while(r!==f)}}catch(b){Ve(a,a.return,b)}}function Pa(e,a,r){try{var l=a.updateQueue,f=l!==null?l.lastEffect:null;if(f!==null){var m=f.next;l=m;do{if((l.tag&e)===e){var M=l.inst,b=M.destroy;if(b!==void 0){M.destroy=void 0,f=a;var I=r,J=b;try{J()}catch(ft){Ve(f,I,ft)}}}l=l.next}while(l!==m)}}catch(ft){Ve(a,a.return,ft)}}function t0(e){var a=e.updateQueue;if(a!==null){var r=e.stateNode;try{Hg(a,r)}catch(l){Ve(e,e.return,l)}}}function e0(e,a,r){r.props=ys(e.type,e.memoizedProps),r.state=e.memoizedState;try{r.componentWillUnmount()}catch(l){Ve(e,a,l)}}function Fo(e,a){try{var r=e.ref;if(r!==null){switch(e.tag){case 26:case 27:case 5:var l=e.stateNode;break;case 30:l=e.stateNode;break;default:l=e.stateNode}typeof r=="function"?e.refCleanup=r(l):r.current=l}}catch(f){Ve(e,a,f)}}function Bi(e,a){var r=e.ref,l=e.refCleanup;if(r!==null)if(typeof l=="function")try{l()}catch(f){Ve(e,a,f)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof r=="function")try{r(null)}catch(f){Ve(e,a,f)}else r.current=null}function n0(e){var a=e.type,r=e.memoizedProps,l=e.stateNode;try{t:switch(a){case"button":case"input":case"select":case"textarea":r.autoFocus&&l.focus();break t;case"img":r.src?l.src=r.src:r.srcSet&&(l.srcset=r.srcSet)}}catch(f){Ve(e,e.return,f)}}function sh(e,a,r){try{var l=e.stateNode;ET(l,e.type,r,a),l[Qe]=a}catch(f){Ve(e,e.return,f)}}function i0(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&Ha(e.type)||e.tag===4}function rh(e){t:for(;;){for(;e.sibling===null;){if(e.return===null||i0(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&Ha(e.type)||e.flags&2||e.child===null||e.tag===4)continue t;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function oh(e,a,r){var l=e.tag;if(l===5||l===6)e=e.stateNode,a?(r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r).insertBefore(e,a):(a=r.nodeType===9?r.body:r.nodeName==="HTML"?r.ownerDocument.body:r,a.appendChild(e),r=r._reactRootContainer,r!=null||a.onclick!==null||(a.onclick=Ou));else if(l!==4&&(l===27&&Ha(e.type)&&(r=e.stateNode,a=null),e=e.child,e!==null))for(oh(e,a,r),e=e.sibling;e!==null;)oh(e,a,r),e=e.sibling}function Tu(e,a,r){var l=e.tag;if(l===5||l===6)e=e.stateNode,a?r.insertBefore(e,a):r.appendChild(e);else if(l!==4&&(l===27&&Ha(e.type)&&(r=e.stateNode),e=e.child,e!==null))for(Tu(e,a,r),e=e.sibling;e!==null;)Tu(e,a,r),e=e.sibling}function a0(e){var a=e.stateNode,r=e.memoizedProps;try{for(var l=e.type,f=a.attributes;f.length;)a.removeAttributeNode(f[0]);wn(a,l,r),a[pn]=e,a[Qe]=r}catch(m){Ve(e,e.return,m)}}var aa=!1,an=!1,lh=!1,s0=typeof WeakSet=="function"?WeakSet:Set,Mn=null;function iT(e,a){if(e=e.containerInfo,Lh=Gu,e=gg(e),rf(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else t:{r=(r=e.ownerDocument)&&r.defaultView||window;var l=r.getSelection&&r.getSelection();if(l&&l.rangeCount!==0){r=l.anchorNode;var f=l.anchorOffset,m=l.focusNode;l=l.focusOffset;try{r.nodeType,m.nodeType}catch{r=null;break t}var M=0,b=-1,I=-1,J=0,ft=0,vt=e,nt=null;e:for(;;){for(var it;vt!==r||f!==0&&vt.nodeType!==3||(b=M+f),vt!==m||l!==0&&vt.nodeType!==3||(I=M+l),vt.nodeType===3&&(M+=vt.nodeValue.length),(it=vt.firstChild)!==null;)nt=vt,vt=it;for(;;){if(vt===e)break e;if(nt===r&&++J===f&&(b=M),nt===m&&++ft===l&&(I=M),(it=vt.nextSibling)!==null)break;vt=nt,nt=vt.parentNode}vt=it}r=b===-1||I===-1?null:{start:b,end:I}}else r=null}r=r||{start:0,end:0}}else r=null;for(Ph={focusedElem:e,selectionRange:r},Gu=!1,Mn=a;Mn!==null;)if(a=Mn,e=a.child,(a.subtreeFlags&1024)!==0&&e!==null)e.return=a,Mn=e;else for(;Mn!==null;){switch(a=Mn,m=a.alternate,e=a.flags,a.tag){case 0:break;case 11:case 15:break;case 1:if((e&1024)!==0&&m!==null){e=void 0,r=a,f=m.memoizedProps,m=m.memoizedState,l=r.stateNode;try{var ie=ys(r.type,f,r.elementType===r.type);e=l.getSnapshotBeforeUpdate(ie,m),l.__reactInternalSnapshotBeforeUpdate=e}catch($t){Ve(r,r.return,$t)}}break;case 3:if((e&1024)!==0){if(e=a.stateNode.containerInfo,r=e.nodeType,r===9)Bh(e);else if(r===1)switch(e.nodeName){case"HEAD":case"HTML":case"BODY":Bh(e);break;default:e.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;default:if((e&1024)!==0)throw Error(s(163))}if(e=a.sibling,e!==null){e.return=a.return,Mn=e;break}Mn=a.return}}function r0(e,a,r){var l=r.flags;switch(r.tag){case 0:case 11:case 15:Na(e,r),l&4&&Io(5,r);break;case 1:if(Na(e,r),l&4)if(e=r.stateNode,a===null)try{e.componentDidMount()}catch(M){Ve(r,r.return,M)}else{var f=ys(r.type,a.memoizedProps);a=a.memoizedState;try{e.componentDidUpdate(f,a,e.__reactInternalSnapshotBeforeUpdate)}catch(M){Ve(r,r.return,M)}}l&64&&t0(r),l&512&&Fo(r,r.return);break;case 3:if(Na(e,r),l&64&&(e=r.updateQueue,e!==null)){if(a=null,r.child!==null)switch(r.child.tag){case 27:case 5:a=r.child.stateNode;break;case 1:a=r.child.stateNode}try{Hg(e,a)}catch(M){Ve(r,r.return,M)}}break;case 27:a===null&&l&4&&a0(r);case 26:case 5:Na(e,r),a===null&&l&4&&n0(r),l&512&&Fo(r,r.return);break;case 12:Na(e,r);break;case 13:Na(e,r),l&4&&u0(e,r),l&64&&(e=r.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(r=hT.bind(null,r),DT(e,r))));break;case 22:if(l=r.memoizedState!==null||aa,!l){a=a!==null&&a.memoizedState!==null||an,f=aa;var m=an;aa=l,(an=a)&&!m?Oa(e,r,(r.subtreeFlags&8772)!==0):Na(e,r),aa=f,an=m}break;case 30:break;default:Na(e,r)}}function o0(e){var a=e.alternate;a!==null&&(e.alternate=null,o0(a)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(a=e.stateNode,a!==null&&js(a)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var We=null,Wn=!1;function sa(e,a,r){for(r=r.child;r!==null;)l0(e,a,r),r=r.sibling}function l0(e,a,r){if(gt&&typeof gt.onCommitFiberUnmount=="function")try{gt.onCommitFiberUnmount(ct,r)}catch{}switch(r.tag){case 26:an||Bi(r,a),sa(e,a,r),r.memoizedState?r.memoizedState.count--:r.stateNode&&(r=r.stateNode,r.parentNode.removeChild(r));break;case 27:an||Bi(r,a);var l=We,f=Wn;Ha(r.type)&&(We=r.stateNode,Wn=!1),sa(e,a,r),Yo(r.stateNode),We=l,Wn=f;break;case 5:an||Bi(r,a);case 6:if(l=We,f=Wn,We=null,sa(e,a,r),We=l,Wn=f,We!==null)if(Wn)try{(We.nodeType===9?We.body:We.nodeName==="HTML"?We.ownerDocument.body:We).removeChild(r.stateNode)}catch(m){Ve(r,a,m)}else try{We.removeChild(r.stateNode)}catch(m){Ve(r,a,m)}break;case 18:We!==null&&(Wn?(e=We,Z0(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,r.stateNode),el(e)):Z0(We,r.stateNode));break;case 4:l=We,f=Wn,We=r.stateNode.containerInfo,Wn=!0,sa(e,a,r),We=l,Wn=f;break;case 0:case 11:case 14:case 15:an||Pa(2,r,a),an||Pa(4,r,a),sa(e,a,r);break;case 1:an||(Bi(r,a),l=r.stateNode,typeof l.componentWillUnmount=="function"&&e0(r,a,l)),sa(e,a,r);break;case 21:sa(e,a,r);break;case 22:an=(l=an)||r.memoizedState!==null,sa(e,a,r),an=l;break;default:sa(e,a,r)}}function u0(e,a){if(a.memoizedState===null&&(e=a.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{el(e)}catch(r){Ve(a,a.return,r)}}function aT(e){switch(e.tag){case 13:case 19:var a=e.stateNode;return a===null&&(a=e.stateNode=new s0),a;case 22:return e=e.stateNode,a=e._retryCache,a===null&&(a=e._retryCache=new s0),a;default:throw Error(s(435,e.tag))}}function uh(e,a){var r=aT(e);a.forEach(function(l){var f=dT.bind(null,e,l);r.has(l)||(r.add(l),l.then(f,f))})}function $n(e,a){var r=a.deletions;if(r!==null)for(var l=0;l<r.length;l++){var f=r[l],m=e,M=a,b=M;t:for(;b!==null;){switch(b.tag){case 27:if(Ha(b.type)){We=b.stateNode,Wn=!1;break t}break;case 5:We=b.stateNode,Wn=!1;break t;case 3:case 4:We=b.stateNode.containerInfo,Wn=!0;break t}b=b.return}if(We===null)throw Error(s(160));l0(m,M,f),We=null,Wn=!1,m=f.alternate,m!==null&&(m.return=null),f.return=null}if(a.subtreeFlags&13878)for(a=a.child;a!==null;)c0(a,e),a=a.sibling}var Ti=null;function c0(e,a){var r=e.alternate,l=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:$n(a,e),ti(e),l&4&&(Pa(3,e,e.return),Io(3,e),Pa(5,e,e.return));break;case 1:$n(a,e),ti(e),l&512&&(an||r===null||Bi(r,r.return)),l&64&&aa&&(e=e.updateQueue,e!==null&&(l=e.callbacks,l!==null&&(r=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=r===null?l:r.concat(l))));break;case 26:var f=Ti;if($n(a,e),ti(e),l&512&&(an||r===null||Bi(r,r.return)),l&4){var m=r!==null?r.memoizedState:null;if(l=e.memoizedState,r===null)if(l===null)if(e.stateNode===null){t:{l=e.type,r=e.memoizedProps,f=f.ownerDocument||f;e:switch(l){case"title":m=f.getElementsByTagName("title")[0],(!m||m[Pi]||m[pn]||m.namespaceURI==="http://www.w3.org/2000/svg"||m.hasAttribute("itemprop"))&&(m=f.createElement(l),f.head.insertBefore(m,f.querySelector("head > title"))),wn(m,l,r),m[pn]=e,ln(m),l=m;break t;case"link":var M=a_("link","href",f).get(l+(r.href||""));if(M){for(var b=0;b<M.length;b++)if(m=M[b],m.getAttribute("href")===(r.href==null||r.href===""?null:r.href)&&m.getAttribute("rel")===(r.rel==null?null:r.rel)&&m.getAttribute("title")===(r.title==null?null:r.title)&&m.getAttribute("crossorigin")===(r.crossOrigin==null?null:r.crossOrigin)){M.splice(b,1);break e}}m=f.createElement(l),wn(m,l,r),f.head.appendChild(m);break;case"meta":if(M=a_("meta","content",f).get(l+(r.content||""))){for(b=0;b<M.length;b++)if(m=M[b],m.getAttribute("content")===(r.content==null?null:""+r.content)&&m.getAttribute("name")===(r.name==null?null:r.name)&&m.getAttribute("property")===(r.property==null?null:r.property)&&m.getAttribute("http-equiv")===(r.httpEquiv==null?null:r.httpEquiv)&&m.getAttribute("charset")===(r.charSet==null?null:r.charSet)){M.splice(b,1);break e}}m=f.createElement(l),wn(m,l,r),f.head.appendChild(m);break;default:throw Error(s(468,l))}m[pn]=e,ln(m),l=m}e.stateNode=l}else s_(f,e.type,e.stateNode);else e.stateNode=i_(f,l,e.memoizedProps);else m!==l?(m===null?r.stateNode!==null&&(r=r.stateNode,r.parentNode.removeChild(r)):m.count--,l===null?s_(f,e.type,e.stateNode):i_(f,l,e.memoizedProps)):l===null&&e.stateNode!==null&&sh(e,e.memoizedProps,r.memoizedProps)}break;case 27:$n(a,e),ti(e),l&512&&(an||r===null||Bi(r,r.return)),r!==null&&l&4&&sh(e,e.memoizedProps,r.memoizedProps);break;case 5:if($n(a,e),ti(e),l&512&&(an||r===null||Bi(r,r.return)),e.flags&32){f=e.stateNode;try{kn(f,"")}catch(it){Ve(e,e.return,it)}}l&4&&e.stateNode!=null&&(f=e.memoizedProps,sh(e,f,r!==null?r.memoizedProps:f)),l&1024&&(lh=!0);break;case 6:if($n(a,e),ti(e),l&4){if(e.stateNode===null)throw Error(s(162));l=e.memoizedProps,r=e.stateNode;try{r.nodeValue=l}catch(it){Ve(e,e.return,it)}}break;case 3:if(zu=null,f=Ti,Ti=Iu(a.containerInfo),$n(a,e),Ti=f,ti(e),l&4&&r!==null&&r.memoizedState.isDehydrated)try{el(a.containerInfo)}catch(it){Ve(e,e.return,it)}lh&&(lh=!1,f0(e));break;case 4:l=Ti,Ti=Iu(e.stateNode.containerInfo),$n(a,e),ti(e),Ti=l;break;case 12:$n(a,e),ti(e);break;case 13:$n(a,e),ti(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(mh=Nt()),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,uh(e,l)));break;case 22:f=e.memoizedState!==null;var I=r!==null&&r.memoizedState!==null,J=aa,ft=an;if(aa=J||f,an=ft||I,$n(a,e),an=ft,aa=J,ti(e),l&8192)t:for(a=e.stateNode,a._visibility=f?a._visibility&-2:a._visibility|1,f&&(r===null||I||aa||an||xs(e)),r=null,a=e;;){if(a.tag===5||a.tag===26){if(r===null){I=r=a;try{if(m=I.stateNode,f)M=m.style,typeof M.setProperty=="function"?M.setProperty("display","none","important"):M.display="none";else{b=I.stateNode;var vt=I.memoizedProps.style,nt=vt!=null&&vt.hasOwnProperty("display")?vt.display:null;b.style.display=nt==null||typeof nt=="boolean"?"":(""+nt).trim()}}catch(it){Ve(I,I.return,it)}}}else if(a.tag===6){if(r===null){I=a;try{I.stateNode.nodeValue=f?"":I.memoizedProps}catch(it){Ve(I,I.return,it)}}}else if((a.tag!==22&&a.tag!==23||a.memoizedState===null||a===e)&&a.child!==null){a.child.return=a,a=a.child;continue}if(a===e)break t;for(;a.sibling===null;){if(a.return===null||a.return===e)break t;r===a&&(r=null),a=a.return}r===a&&(r=null),a.sibling.return=a.return,a=a.sibling}l&4&&(l=e.updateQueue,l!==null&&(r=l.retryQueue,r!==null&&(l.retryQueue=null,uh(e,r))));break;case 19:$n(a,e),ti(e),l&4&&(l=e.updateQueue,l!==null&&(e.updateQueue=null,uh(e,l)));break;case 30:break;case 21:break;default:$n(a,e),ti(e)}}function ti(e){var a=e.flags;if(a&2){try{for(var r,l=e.return;l!==null;){if(i0(l)){r=l;break}l=l.return}if(r==null)throw Error(s(160));switch(r.tag){case 27:var f=r.stateNode,m=rh(e);Tu(e,m,f);break;case 5:var M=r.stateNode;r.flags&32&&(kn(M,""),r.flags&=-33);var b=rh(e);Tu(e,b,M);break;case 3:case 4:var I=r.stateNode.containerInfo,J=rh(e);oh(e,J,I);break;default:throw Error(s(161))}}catch(ft){Ve(e,e.return,ft)}e.flags&=-3}a&4096&&(e.flags&=-4097)}function f0(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var a=e;f0(a),a.tag===5&&a.flags&1024&&a.stateNode.reset(),e=e.sibling}}function Na(e,a){if(a.subtreeFlags&8772)for(a=a.child;a!==null;)r0(e,a.alternate,a),a=a.sibling}function xs(e){for(e=e.child;e!==null;){var a=e;switch(a.tag){case 0:case 11:case 14:case 15:Pa(4,a,a.return),xs(a);break;case 1:Bi(a,a.return);var r=a.stateNode;typeof r.componentWillUnmount=="function"&&e0(a,a.return,r),xs(a);break;case 27:Yo(a.stateNode);case 26:case 5:Bi(a,a.return),xs(a);break;case 22:a.memoizedState===null&&xs(a);break;case 30:xs(a);break;default:xs(a)}e=e.sibling}}function Oa(e,a,r){for(r=r&&(a.subtreeFlags&8772)!==0,a=a.child;a!==null;){var l=a.alternate,f=e,m=a,M=m.flags;switch(m.tag){case 0:case 11:case 15:Oa(f,m,r),Io(4,m);break;case 1:if(Oa(f,m,r),l=m,f=l.stateNode,typeof f.componentDidMount=="function")try{f.componentDidMount()}catch(J){Ve(l,l.return,J)}if(l=m,f=l.updateQueue,f!==null){var b=l.stateNode;try{var I=f.shared.hiddenCallbacks;if(I!==null)for(f.shared.hiddenCallbacks=null,f=0;f<I.length;f++)Vg(I[f],b)}catch(J){Ve(l,l.return,J)}}r&&M&64&&t0(m),Fo(m,m.return);break;case 27:a0(m);case 26:case 5:Oa(f,m,r),r&&l===null&&M&4&&n0(m),Fo(m,m.return);break;case 12:Oa(f,m,r);break;case 13:Oa(f,m,r),r&&M&4&&u0(f,m);break;case 22:m.memoizedState===null&&Oa(f,m,r),Fo(m,m.return);break;case 30:break;default:Oa(f,m,r)}a=a.sibling}}function ch(e,a){var r=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(r=e.memoizedState.cachePool.pool),e=null,a.memoizedState!==null&&a.memoizedState.cachePool!==null&&(e=a.memoizedState.cachePool.pool),e!==r&&(e!=null&&e.refCount++,r!=null&&Eo(r))}function fh(e,a){e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&Eo(e))}function Ii(e,a,r,l){if(a.subtreeFlags&10256)for(a=a.child;a!==null;)h0(e,a,r,l),a=a.sibling}function h0(e,a,r,l){var f=a.flags;switch(a.tag){case 0:case 11:case 15:Ii(e,a,r,l),f&2048&&Io(9,a);break;case 1:Ii(e,a,r,l);break;case 3:Ii(e,a,r,l),f&2048&&(e=null,a.alternate!==null&&(e=a.alternate.memoizedState.cache),a=a.memoizedState.cache,a!==e&&(a.refCount++,e!=null&&Eo(e)));break;case 12:if(f&2048){Ii(e,a,r,l),e=a.stateNode;try{var m=a.memoizedProps,M=m.id,b=m.onPostCommit;typeof b=="function"&&b(M,a.alternate===null?"mount":"update",e.passiveEffectDuration,-0)}catch(I){Ve(a,a.return,I)}}else Ii(e,a,r,l);break;case 13:Ii(e,a,r,l);break;case 23:break;case 22:m=a.stateNode,M=a.alternate,a.memoizedState!==null?m._visibility&2?Ii(e,a,r,l):zo(e,a):m._visibility&2?Ii(e,a,r,l):(m._visibility|=2,pr(e,a,r,l,(a.subtreeFlags&10256)!==0)),f&2048&&ch(M,a);break;case 24:Ii(e,a,r,l),f&2048&&fh(a.alternate,a);break;default:Ii(e,a,r,l)}}function pr(e,a,r,l,f){for(f=f&&(a.subtreeFlags&10256)!==0,a=a.child;a!==null;){var m=e,M=a,b=r,I=l,J=M.flags;switch(M.tag){case 0:case 11:case 15:pr(m,M,b,I,f),Io(8,M);break;case 23:break;case 22:var ft=M.stateNode;M.memoizedState!==null?ft._visibility&2?pr(m,M,b,I,f):zo(m,M):(ft._visibility|=2,pr(m,M,b,I,f)),f&&J&2048&&ch(M.alternate,M);break;case 24:pr(m,M,b,I,f),f&&J&2048&&fh(M.alternate,M);break;default:pr(m,M,b,I,f)}a=a.sibling}}function zo(e,a){if(a.subtreeFlags&10256)for(a=a.child;a!==null;){var r=e,l=a,f=l.flags;switch(l.tag){case 22:zo(r,l),f&2048&&ch(l.alternate,l);break;case 24:zo(r,l),f&2048&&fh(l.alternate,l);break;default:zo(r,l)}a=a.sibling}}var Vo=8192;function mr(e){if(e.subtreeFlags&Vo)for(e=e.child;e!==null;)d0(e),e=e.sibling}function d0(e){switch(e.tag){case 26:mr(e),e.flags&Vo&&e.memoizedState!==null&&kT(Ti,e.memoizedState,e.memoizedProps);break;case 5:mr(e);break;case 3:case 4:var a=Ti;Ti=Iu(e.stateNode.containerInfo),mr(e),Ti=a;break;case 22:e.memoizedState===null&&(a=e.alternate,a!==null&&a.memoizedState!==null?(a=Vo,Vo=16777216,mr(e),Vo=a):mr(e));break;default:mr(e)}}function p0(e){var a=e.alternate;if(a!==null&&(e=a.child,e!==null)){a.child=null;do a=e.sibling,e.sibling=null,e=a;while(e!==null)}}function Ho(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];Mn=l,g0(l,e)}p0(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)m0(e),e=e.sibling}function m0(e){switch(e.tag){case 0:case 11:case 15:Ho(e),e.flags&2048&&Pa(9,e,e.return);break;case 3:Ho(e);break;case 12:Ho(e);break;case 22:var a=e.stateNode;e.memoizedState!==null&&a._visibility&2&&(e.return===null||e.return.tag!==13)?(a._visibility&=-3,bu(e)):Ho(e);break;default:Ho(e)}}function bu(e){var a=e.deletions;if((e.flags&16)!==0){if(a!==null)for(var r=0;r<a.length;r++){var l=a[r];Mn=l,g0(l,e)}p0(e)}for(e=e.child;e!==null;){switch(a=e,a.tag){case 0:case 11:case 15:Pa(8,a,a.return),bu(a);break;case 22:r=a.stateNode,r._visibility&2&&(r._visibility&=-3,bu(a));break;default:bu(a)}e=e.sibling}}function g0(e,a){for(;Mn!==null;){var r=Mn;switch(r.tag){case 0:case 11:case 15:Pa(8,r,a);break;case 23:case 22:if(r.memoizedState!==null&&r.memoizedState.cachePool!==null){var l=r.memoizedState.cachePool.pool;l!=null&&l.refCount++}break;case 24:Eo(r.memoizedState.cache)}if(l=r.child,l!==null)l.return=r,Mn=l;else t:for(r=e;Mn!==null;){l=Mn;var f=l.sibling,m=l.return;if(o0(l),l===r){Mn=null;break t}if(f!==null){f.return=m,Mn=f;break t}Mn=m}}}var sT={getCacheForType:function(e){var a=Pn(mn),r=a.data.get(e);return r===void 0&&(r=e(),a.data.set(e,r)),r}},rT=typeof WeakMap=="function"?WeakMap:Map,we=0,Ge=null,ye=null,Me=0,De=0,ei=null,Ba=!1,gr=!1,hh=!1,ra=0,tn=0,Ia=0,Ss=0,dh=0,hi=0,vr=0,Go=null,Yn=null,ph=!1,mh=0,Au=1/0,Ru=null,Fa=null,Cn=0,za=null,_r=null,yr=0,gh=0,vh=null,v0=null,ko=0,_h=null;function ni(){if((we&2)!==0&&Me!==0)return Me&-Me;if(B.T!==null){var e=rr;return e!==0?e:bh()}return Ee()}function _0(){hi===0&&(hi=(Me&536870912)===0||Re?X():536870912);var e=fi.current;return e!==null&&(e.flags|=32),hi}function ii(e,a,r){(e===Ge&&(De===2||De===9)||e.cancelPendingCommit!==null)&&(xr(e,0),Va(e,Me,hi,!1)),Bt(e,r),((we&2)===0||e!==Ge)&&(e===Ge&&((we&2)===0&&(Ss|=r),tn===4&&Va(e,Me,hi,!1)),Fi(e))}function y0(e,a,r){if((we&6)!==0)throw Error(s(327));var l=!r&&(a&124)===0&&(a&e.expiredLanes)===0||Ct(e,a),f=l?uT(e,a):Sh(e,a,!0),m=l;do{if(f===0){gr&&!l&&Va(e,a,0,!1);break}else{if(r=e.current.alternate,m&&!oT(r)){f=Sh(e,a,!1),m=!1;continue}if(f===2){if(m=a,e.errorRecoveryDisabledLanes&m)var M=0;else M=e.pendingLanes&-536870913,M=M!==0?M:M&536870912?536870912:0;if(M!==0){a=M;t:{var b=e;f=Go;var I=b.current.memoizedState.isDehydrated;if(I&&(xr(b,M).flags|=256),M=Sh(b,M,!1),M!==2){if(hh&&!I){b.errorRecoveryDisabledLanes|=m,Ss|=m,f=4;break t}m=Yn,Yn=f,m!==null&&(Yn===null?Yn=m:Yn.push.apply(Yn,m))}f=M}if(m=!1,f!==2)continue}}if(f===1){xr(e,0),Va(e,a,0,!0);break}t:{switch(l=e,m=f,m){case 0:case 1:throw Error(s(345));case 4:if((a&4194048)!==a)break;case 6:Va(l,a,hi,!Ba);break t;case 2:Yn=null;break;case 3:case 5:break;default:throw Error(s(329))}if((a&62914560)===a&&(f=mh+300-Nt(),10<f)){if(Va(l,a,hi,!Ba),kt(l,0,!0)!==0)break t;l.timeoutHandle=j0(x0.bind(null,l,r,Yn,Ru,ph,a,hi,Ss,vr,Ba,m,2,-0,0),f);break t}x0(l,r,Yn,Ru,ph,a,hi,Ss,vr,Ba,m,0,-0,0)}}break}while(!0);Fi(e)}function x0(e,a,r,l,f,m,M,b,I,J,ft,vt,nt,it){if(e.timeoutHandle=-1,vt=a.subtreeFlags,(vt&8192||(vt&16785408)===16785408)&&(Zo={stylesheets:null,count:0,unsuspend:GT},d0(a),vt=XT(),vt!==null)){e.cancelPendingCommit=vt(R0.bind(null,e,a,m,r,l,f,M,b,I,ft,1,nt,it)),Va(e,m,M,!J);return}R0(e,a,m,r,l,f,M,b,I)}function oT(e){for(var a=e;;){var r=a.tag;if((r===0||r===11||r===15)&&a.flags&16384&&(r=a.updateQueue,r!==null&&(r=r.stores,r!==null)))for(var l=0;l<r.length;l++){var f=r[l],m=f.getSnapshot;f=f.value;try{if(!Qn(m(),f))return!1}catch{return!1}}if(r=a.child,a.subtreeFlags&16384&&r!==null)r.return=a,a=r;else{if(a===e)break;for(;a.sibling===null;){if(a.return===null||a.return===e)return!0;a=a.return}a.sibling.return=a.return,a=a.sibling}}return!0}function Va(e,a,r,l){a&=~dh,a&=~Ss,e.suspendedLanes|=a,e.pingedLanes&=~a,l&&(e.warmLanes|=a),l=e.expirationTimes;for(var f=a;0<f;){var m=31-Ot(f),M=1<<m;l[m]=-1,f&=~M}r!==0&&yt(e,r,a)}function Cu(){return(we&6)===0?(Xo(0),!1):!0}function yh(){if(ye!==null){if(De===0)var e=ye.return;else e=ye,Ji=ms=null,Bf(e),hr=null,No=0,e=ye;for(;e!==null;)$v(e.alternate,e),e=e.return;ye=null}}function xr(e,a){var r=e.timeoutHandle;r!==-1&&(e.timeoutHandle=-1,bT(r)),r=e.cancelPendingCommit,r!==null&&(e.cancelPendingCommit=null,r()),yh(),Ge=e,ye=r=Ki(e.current,null),Me=a,De=0,ei=null,Ba=!1,gr=Ct(e,a),hh=!1,vr=hi=dh=Ss=Ia=tn=0,Yn=Go=null,ph=!1,(a&8)!==0&&(a|=a&32);var l=e.entangledLanes;if(l!==0)for(e=e.entanglements,l&=a;0<l;){var f=31-Ot(l),m=1<<f;a|=e[f],l&=~m}return ra=a,Zl(),r}function S0(e,a){ge=null,B.H=mu,a===bo||a===su?(a=Fg(),De=3):a===Og?(a=Fg(),De=4):De=a===zv?8:a!==null&&typeof a=="object"&&typeof a.then=="function"?6:1,ei=a,ye===null&&(tn=1,xu(e,oi(a,e.current)))}function M0(){var e=B.H;return B.H=mu,e===null?mu:e}function E0(){var e=B.A;return B.A=sT,e}function xh(){tn=4,Ba||(Me&4194048)!==Me&&fi.current!==null||(gr=!0),(Ia&134217727)===0&&(Ss&134217727)===0||Ge===null||Va(Ge,Me,hi,!1)}function Sh(e,a,r){var l=we;we|=2;var f=M0(),m=E0();(Ge!==e||Me!==a)&&(Ru=null,xr(e,a)),a=!1;var M=tn;t:do try{if(De!==0&&ye!==null){var b=ye,I=ei;switch(De){case 8:yh(),M=6;break t;case 3:case 2:case 9:case 6:fi.current===null&&(a=!0);var J=De;if(De=0,ei=null,Sr(e,b,I,J),r&&gr){M=0;break t}break;default:J=De,De=0,ei=null,Sr(e,b,I,J)}}lT(),M=tn;break}catch(ft){S0(e,ft)}while(!0);return a&&e.shellSuspendCounter++,Ji=ms=null,we=l,B.H=f,B.A=m,ye===null&&(Ge=null,Me=0,Zl()),M}function lT(){for(;ye!==null;)T0(ye)}function uT(e,a){var r=we;we|=2;var l=M0(),f=E0();Ge!==e||Me!==a?(Ru=null,Au=Nt()+500,xr(e,a)):gr=Ct(e,a);t:do try{if(De!==0&&ye!==null){a=ye;var m=ei;e:switch(De){case 1:De=0,ei=null,Sr(e,a,m,1);break;case 2:case 9:if(Bg(m)){De=0,ei=null,b0(a);break}a=function(){De!==2&&De!==9||Ge!==e||(De=7),Fi(e)},m.then(a,a);break t;case 3:De=7;break t;case 4:De=5;break t;case 7:Bg(m)?(De=0,ei=null,b0(a)):(De=0,ei=null,Sr(e,a,m,7));break;case 5:var M=null;switch(ye.tag){case 26:M=ye.memoizedState;case 5:case 27:var b=ye;if(!M||r_(M)){De=0,ei=null;var I=b.sibling;if(I!==null)ye=I;else{var J=b.return;J!==null?(ye=J,wu(J)):ye=null}break e}}De=0,ei=null,Sr(e,a,m,5);break;case 6:De=0,ei=null,Sr(e,a,m,6);break;case 8:yh(),tn=6;break t;default:throw Error(s(462))}}cT();break}catch(ft){S0(e,ft)}while(!0);return Ji=ms=null,B.H=l,B.A=f,we=r,ye!==null?0:(Ge=null,Me=0,Zl(),tn)}function cT(){for(;ye!==null&&!re();)T0(ye)}function T0(e){var a=Qv(e.alternate,e,ra);e.memoizedProps=e.pendingProps,a===null?wu(e):ye=a}function b0(e){var a=e,r=a.alternate;switch(a.tag){case 15:case 0:a=qv(r,a,a.pendingProps,a.type,void 0,Me);break;case 11:a=qv(r,a,a.pendingProps,a.type.render,a.ref,Me);break;case 5:Bf(a);default:$v(r,a),a=ye=Ag(a,ra),a=Qv(r,a,ra)}e.memoizedProps=e.pendingProps,a===null?wu(e):ye=a}function Sr(e,a,r,l){Ji=ms=null,Bf(a),hr=null,No=0;var f=a.return;try{if($E(e,f,a,r,Me)){tn=1,xu(e,oi(r,e.current)),ye=null;return}}catch(m){if(f!==null)throw ye=f,m;tn=1,xu(e,oi(r,e.current)),ye=null;return}a.flags&32768?(Re||l===1?e=!0:gr||(Me&536870912)!==0?e=!1:(Ba=e=!0,(l===2||l===9||l===3||l===6)&&(l=fi.current,l!==null&&l.tag===13&&(l.flags|=16384))),A0(a,e)):wu(a)}function wu(e){var a=e;do{if((a.flags&32768)!==0){A0(a,Ba);return}e=a.return;var r=eT(a.alternate,a,ra);if(r!==null){ye=r;return}if(a=a.sibling,a!==null){ye=a;return}ye=a=e}while(a!==null);tn===0&&(tn=5)}function A0(e,a){do{var r=nT(e.alternate,e);if(r!==null){r.flags&=32767,ye=r;return}if(r=e.return,r!==null&&(r.flags|=32768,r.subtreeFlags=0,r.deletions=null),!a&&(e=e.sibling,e!==null)){ye=e;return}ye=e=r}while(e!==null);tn=6,ye=null}function R0(e,a,r,l,f,m,M,b,I){e.cancelPendingCommit=null;do Du();while(Cn!==0);if((we&6)!==0)throw Error(s(327));if(a!==null){if(a===e.current)throw Error(s(177));if(m=a.lanes|a.childLanes,m|=ff,Mt(e,r,m,M,b,I),e===Ge&&(ye=Ge=null,Me=0),_r=a,za=e,yr=r,gh=m,vh=f,v0=l,(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?(e.callbackNode=null,e.callbackPriority=0,pT(Ye,function(){return L0(),null})):(e.callbackNode=null,e.callbackPriority=0),l=(a.flags&13878)!==0,(a.subtreeFlags&13878)!==0||l){l=B.T,B.T=null,f=q.p,q.p=2,M=we,we|=4;try{iT(e,a,r)}finally{we=M,q.p=f,B.T=l}}Cn=1,C0(),w0(),D0()}}function C0(){if(Cn===1){Cn=0;var e=za,a=_r,r=(a.flags&13878)!==0;if((a.subtreeFlags&13878)!==0||r){r=B.T,B.T=null;var l=q.p;q.p=2;var f=we;we|=4;try{c0(a,e);var m=Ph,M=gg(e.containerInfo),b=m.focusedElem,I=m.selectionRange;if(M!==b&&b&&b.ownerDocument&&mg(b.ownerDocument.documentElement,b)){if(I!==null&&rf(b)){var J=I.start,ft=I.end;if(ft===void 0&&(ft=J),"selectionStart"in b)b.selectionStart=J,b.selectionEnd=Math.min(ft,b.value.length);else{var vt=b.ownerDocument||document,nt=vt&&vt.defaultView||window;if(nt.getSelection){var it=nt.getSelection(),ie=b.textContent.length,$t=Math.min(I.start,ie),Oe=I.end===void 0?$t:Math.min(I.end,ie);!it.extend&&$t>Oe&&(M=Oe,Oe=$t,$t=M);var j=pg(b,$t),k=pg(b,Oe);if(j&&k&&(it.rangeCount!==1||it.anchorNode!==j.node||it.anchorOffset!==j.offset||it.focusNode!==k.node||it.focusOffset!==k.offset)){var Q=vt.createRange();Q.setStart(j.node,j.offset),it.removeAllRanges(),$t>Oe?(it.addRange(Q),it.extend(k.node,k.offset)):(Q.setEnd(k.node,k.offset),it.addRange(Q))}}}}for(vt=[],it=b;it=it.parentNode;)it.nodeType===1&&vt.push({element:it,left:it.scrollLeft,top:it.scrollTop});for(typeof b.focus=="function"&&b.focus(),b=0;b<vt.length;b++){var dt=vt[b];dt.element.scrollLeft=dt.left,dt.element.scrollTop=dt.top}}Gu=!!Lh,Ph=Lh=null}finally{we=f,q.p=l,B.T=r}}e.current=a,Cn=2}}function w0(){if(Cn===2){Cn=0;var e=za,a=_r,r=(a.flags&8772)!==0;if((a.subtreeFlags&8772)!==0||r){r=B.T,B.T=null;var l=q.p;q.p=2;var f=we;we|=4;try{r0(e,a.alternate,a)}finally{we=f,q.p=l,B.T=r}}Cn=3}}function D0(){if(Cn===4||Cn===3){Cn=0,ne();var e=za,a=_r,r=yr,l=v0;(a.subtreeFlags&10256)!==0||(a.flags&10256)!==0?Cn=5:(Cn=0,_r=za=null,U0(e,e.pendingLanes));var f=e.pendingLanes;if(f===0&&(Fa=null),Ce(r),a=a.stateNode,gt&&typeof gt.onCommitFiberRoot=="function")try{gt.onCommitFiberRoot(ct,a,void 0,(a.current.flags&128)===128)}catch{}if(l!==null){a=B.T,f=q.p,q.p=2,B.T=null;try{for(var m=e.onRecoverableError,M=0;M<l.length;M++){var b=l[M];m(b.value,{componentStack:b.stack})}}finally{B.T=a,q.p=f}}(yr&3)!==0&&Du(),Fi(e),f=e.pendingLanes,(r&4194090)!==0&&(f&42)!==0?e===_h?ko++:(ko=0,_h=e):ko=0,Xo(0)}}function U0(e,a){(e.pooledCacheLanes&=a)===0&&(a=e.pooledCache,a!=null&&(e.pooledCache=null,Eo(a)))}function Du(e){return C0(),w0(),D0(),L0()}function L0(){if(Cn!==5)return!1;var e=za,a=gh;gh=0;var r=Ce(yr),l=B.T,f=q.p;try{q.p=32>r?32:r,B.T=null,r=vh,vh=null;var m=za,M=yr;if(Cn=0,_r=za=null,yr=0,(we&6)!==0)throw Error(s(331));var b=we;if(we|=4,m0(m.current),h0(m,m.current,M,r),we=b,Xo(0,!1),gt&&typeof gt.onPostCommitFiberRoot=="function")try{gt.onPostCommitFiberRoot(ct,m)}catch{}return!0}finally{q.p=f,B.T=l,U0(e,a)}}function P0(e,a,r){a=oi(r,a),a=Zf(e.stateNode,a,2),e=wa(e,a,2),e!==null&&(Bt(e,2),Fi(e))}function Ve(e,a,r){if(e.tag===3)P0(e,e,r);else for(;a!==null;){if(a.tag===3){P0(a,e,r);break}else if(a.tag===1){var l=a.stateNode;if(typeof a.type.getDerivedStateFromError=="function"||typeof l.componentDidCatch=="function"&&(Fa===null||!Fa.has(l))){e=oi(r,e),r=Iv(2),l=wa(a,r,2),l!==null&&(Fv(r,l,a,e),Bt(l,2),Fi(l));break}}a=a.return}}function Mh(e,a,r){var l=e.pingCache;if(l===null){l=e.pingCache=new rT;var f=new Set;l.set(a,f)}else f=l.get(a),f===void 0&&(f=new Set,l.set(a,f));f.has(r)||(hh=!0,f.add(r),e=fT.bind(null,e,a,r),a.then(e,e))}function fT(e,a,r){var l=e.pingCache;l!==null&&l.delete(a),e.pingedLanes|=e.suspendedLanes&r,e.warmLanes&=~r,Ge===e&&(Me&r)===r&&(tn===4||tn===3&&(Me&62914560)===Me&&300>Nt()-mh?(we&2)===0&&xr(e,0):dh|=r,vr===Me&&(vr=0)),Fi(e)}function N0(e,a){a===0&&(a=Tt()),e=nr(e,a),e!==null&&(Bt(e,a),Fi(e))}function hT(e){var a=e.memoizedState,r=0;a!==null&&(r=a.retryLane),N0(e,r)}function dT(e,a){var r=0;switch(e.tag){case 13:var l=e.stateNode,f=e.memoizedState;f!==null&&(r=f.retryLane);break;case 19:l=e.stateNode;break;case 22:l=e.stateNode._retryCache;break;default:throw Error(s(314))}l!==null&&l.delete(a),N0(e,r)}function pT(e,a){return V(e,a)}var Uu=null,Mr=null,Eh=!1,Lu=!1,Th=!1,Ms=0;function Fi(e){e!==Mr&&e.next===null&&(Mr===null?Uu=Mr=e:Mr=Mr.next=e),Lu=!0,Eh||(Eh=!0,gT())}function Xo(e,a){if(!Th&&Lu){Th=!0;do for(var r=!1,l=Uu;l!==null;){if(e!==0){var f=l.pendingLanes;if(f===0)var m=0;else{var M=l.suspendedLanes,b=l.pingedLanes;m=(1<<31-Ot(42|e)+1)-1,m&=f&~(M&~b),m=m&201326741?m&201326741|1:m?m|2:0}m!==0&&(r=!0,F0(l,m))}else m=Me,m=kt(l,l===Ge?m:0,l.cancelPendingCommit!==null||l.timeoutHandle!==-1),(m&3)===0||Ct(l,m)||(r=!0,F0(l,m));l=l.next}while(r);Th=!1}}function mT(){O0()}function O0(){Lu=Eh=!1;var e=0;Ms!==0&&(TT()&&(e=Ms),Ms=0);for(var a=Nt(),r=null,l=Uu;l!==null;){var f=l.next,m=B0(l,a);m===0?(l.next=null,r===null?Uu=f:r.next=f,f===null&&(Mr=r)):(r=l,(e!==0||(m&3)!==0)&&(Lu=!0)),l=f}Xo(e)}function B0(e,a){for(var r=e.suspendedLanes,l=e.pingedLanes,f=e.expirationTimes,m=e.pendingLanes&-62914561;0<m;){var M=31-Ot(m),b=1<<M,I=f[M];I===-1?((b&r)===0||(b&l)!==0)&&(f[M]=ue(b,a)):I<=a&&(e.expiredLanes|=b),m&=~b}if(a=Ge,r=Me,r=kt(e,e===a?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l=e.callbackNode,r===0||e===a&&(De===2||De===9)||e.cancelPendingCommit!==null)return l!==null&&l!==null&&Ue(l),e.callbackNode=null,e.callbackPriority=0;if((r&3)===0||Ct(e,r)){if(a=r&-r,a===e.callbackPriority)return a;switch(l!==null&&Ue(l),Ce(r)){case 2:case 8:r=le;break;case 32:r=Ye;break;case 268435456:r=O;break;default:r=Ye}return l=I0.bind(null,e),r=V(r,l),e.callbackPriority=a,e.callbackNode=r,a}return l!==null&&l!==null&&Ue(l),e.callbackPriority=2,e.callbackNode=null,2}function I0(e,a){if(Cn!==0&&Cn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var r=e.callbackNode;if(Du()&&e.callbackNode!==r)return null;var l=Me;return l=kt(e,e===Ge?l:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),l===0?null:(y0(e,l,a),B0(e,Nt()),e.callbackNode!=null&&e.callbackNode===r?I0.bind(null,e):null)}function F0(e,a){if(Du())return null;y0(e,a,!0)}function gT(){AT(function(){(we&6)!==0?V(Gt,mT):O0()})}function bh(){return Ms===0&&(Ms=X()),Ms}function z0(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:kl(""+e)}function V0(e,a){var r=a.ownerDocument.createElement("input");return r.name=a.name,r.value=a.value,e.id&&r.setAttribute("form",e.id),a.parentNode.insertBefore(r,a),e=new FormData(e),r.parentNode.removeChild(r),e}function vT(e,a,r,l,f){if(a==="submit"&&r&&r.stateNode===f){var m=z0((f[Qe]||null).action),M=l.submitter;M&&(a=(a=M[Qe]||null)?z0(a.formAction):M.getAttribute("formAction"),a!==null&&(m=a,M=null));var b=new Yl("action","action",null,l,f);e.push({event:b,listeners:[{instance:null,listener:function(){if(l.defaultPrevented){if(Ms!==0){var I=M?V0(f,M):new FormData(f);qf(r,{pending:!0,data:I,method:f.method,action:m},null,I)}}else typeof m=="function"&&(b.preventDefault(),I=M?V0(f,M):new FormData(f),qf(r,{pending:!0,data:I,method:f.method,action:m},m,I))},currentTarget:f}]})}}for(var Ah=0;Ah<cf.length;Ah++){var Rh=cf[Ah],_T=Rh.toLowerCase(),yT=Rh[0].toUpperCase()+Rh.slice(1);Ei(_T,"on"+yT)}Ei(yg,"onAnimationEnd"),Ei(xg,"onAnimationIteration"),Ei(Sg,"onAnimationStart"),Ei("dblclick","onDoubleClick"),Ei("focusin","onFocus"),Ei("focusout","onBlur"),Ei(BE,"onTransitionRun"),Ei(IE,"onTransitionStart"),Ei(FE,"onTransitionCancel"),Ei(Mg,"onTransitionEnd"),Y("onMouseEnter",["mouseout","mouseover"]),Y("onMouseLeave",["mouseout","mouseover"]),Y("onPointerEnter",["pointerout","pointerover"]),Y("onPointerLeave",["pointerout","pointerover"]),R("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),R("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),R("onBeforeInput",["compositionend","keypress","textInput","paste"]),R("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),R("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),R("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var qo="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),xT=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(qo));function H0(e,a){a=(a&4)!==0;for(var r=0;r<e.length;r++){var l=e[r],f=l.event;l=l.listeners;t:{var m=void 0;if(a)for(var M=l.length-1;0<=M;M--){var b=l[M],I=b.instance,J=b.currentTarget;if(b=b.listener,I!==m&&f.isPropagationStopped())break t;m=b,f.currentTarget=J;try{m(f)}catch(ft){yu(ft)}f.currentTarget=null,m=I}else for(M=0;M<l.length;M++){if(b=l[M],I=b.instance,J=b.currentTarget,b=b.listener,I!==m&&f.isPropagationStopped())break t;m=b,f.currentTarget=J;try{m(f)}catch(ft){yu(ft)}f.currentTarget=null,m=I}}}}function xe(e,a){var r=a[Ws];r===void 0&&(r=a[Ws]=new Set);var l=e+"__bubble";r.has(l)||(G0(a,e,2,!1),r.add(l))}function Ch(e,a,r){var l=0;a&&(l|=4),G0(r,e,l,a)}var Pu="_reactListening"+Math.random().toString(36).slice(2);function wh(e){if(!e[Pu]){e[Pu]=!0,Hl.forEach(function(r){r!=="selectionchange"&&(xT.has(r)||Ch(r,!1,e),Ch(r,!0,e))});var a=e.nodeType===9?e:e.ownerDocument;a===null||a[Pu]||(a[Pu]=!0,Ch("selectionchange",!1,a))}}function G0(e,a,r,l){switch(h_(a)){case 2:var f=YT;break;case 8:f=jT;break;default:f=kh}r=f.bind(null,a,r,e),f=void 0,!Zc||a!=="touchstart"&&a!=="touchmove"&&a!=="wheel"||(f=!0),l?f!==void 0?e.addEventListener(a,r,{capture:!0,passive:f}):e.addEventListener(a,r,!0):f!==void 0?e.addEventListener(a,r,{passive:f}):e.addEventListener(a,r,!1)}function Dh(e,a,r,l,f){var m=l;if((a&1)===0&&(a&2)===0&&l!==null)t:for(;;){if(l===null)return;var M=l.tag;if(M===3||M===4){var b=l.stateNode.containerInfo;if(b===f)break;if(M===4)for(M=l.return;M!==null;){var I=M.tag;if((I===3||I===4)&&M.stateNode.containerInfo===f)return;M=M.return}for(;b!==null;){if(M=Yi(b),M===null)return;if(I=M.tag,I===5||I===6||I===26||I===27){l=m=M;continue t}b=b.parentNode}}l=l.return}Km(function(){var J=m,ft=jc(r),vt=[];t:{var nt=Eg.get(e);if(nt!==void 0){var it=Yl,ie=e;switch(e){case"keypress":if(ql(r)===0)break t;case"keydown":case"keyup":it=pE;break;case"focusin":ie="focus",it=tf;break;case"focusout":ie="blur",it=tf;break;case"beforeblur":case"afterblur":it=tf;break;case"click":if(r.button===2)break t;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":it=Jm;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":it=nE;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":it=vE;break;case yg:case xg:case Sg:it=sE;break;case Mg:it=yE;break;case"scroll":case"scrollend":it=tE;break;case"wheel":it=SE;break;case"copy":case"cut":case"paste":it=oE;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":it=tg;break;case"toggle":case"beforetoggle":it=EE}var $t=(a&4)!==0,Oe=!$t&&(e==="scroll"||e==="scrollend"),j=$t?nt!==null?nt+"Capture":null:nt;$t=[];for(var k=J,Q;k!==null;){var dt=k;if(Q=dt.stateNode,dt=dt.tag,dt!==5&&dt!==26&&dt!==27||Q===null||j===null||(dt=uo(k,j),dt!=null&&$t.push(Wo(k,dt,Q))),Oe)break;k=k.return}0<$t.length&&(nt=new it(nt,ie,null,r,ft),vt.push({event:nt,listeners:$t}))}}if((a&7)===0){t:{if(nt=e==="mouseover"||e==="pointerover",it=e==="mouseout"||e==="pointerout",nt&&r!==Yc&&(ie=r.relatedTarget||r.fromElement)&&(Yi(ie)||ie[Li]))break t;if((it||nt)&&(nt=ft.window===ft?ft:(nt=ft.ownerDocument)?nt.defaultView||nt.parentWindow:window,it?(ie=r.relatedTarget||r.toElement,it=J,ie=ie?Yi(ie):null,ie!==null&&(Oe=u(ie),$t=ie.tag,ie!==Oe||$t!==5&&$t!==27&&$t!==6)&&(ie=null)):(it=null,ie=J),it!==ie)){if($t=Jm,dt="onMouseLeave",j="onMouseEnter",k="mouse",(e==="pointerout"||e==="pointerover")&&($t=tg,dt="onPointerLeave",j="onPointerEnter",k="pointer"),Oe=it==null?nt:rs(it),Q=ie==null?nt:rs(ie),nt=new $t(dt,k+"leave",it,r,ft),nt.target=Oe,nt.relatedTarget=Q,dt=null,Yi(ft)===J&&($t=new $t(j,k+"enter",ie,r,ft),$t.target=Q,$t.relatedTarget=Oe,dt=$t),Oe=dt,it&&ie)e:{for($t=it,j=ie,k=0,Q=$t;Q;Q=Er(Q))k++;for(Q=0,dt=j;dt;dt=Er(dt))Q++;for(;0<k-Q;)$t=Er($t),k--;for(;0<Q-k;)j=Er(j),Q--;for(;k--;){if($t===j||j!==null&&$t===j.alternate)break e;$t=Er($t),j=Er(j)}$t=null}else $t=null;it!==null&&k0(vt,nt,it,$t,!1),ie!==null&&Oe!==null&&k0(vt,Oe,ie,$t,!0)}}t:{if(nt=J?rs(J):window,it=nt.nodeName&&nt.nodeName.toLowerCase(),it==="select"||it==="input"&&nt.type==="file")var zt=lg;else if(rg(nt))if(ug)zt=PE;else{zt=UE;var ve=DE}else it=nt.nodeName,!it||it.toLowerCase()!=="input"||nt.type!=="checkbox"&&nt.type!=="radio"?J&&Wc(J.elementType)&&(zt=lg):zt=LE;if(zt&&(zt=zt(e,J))){og(vt,zt,r,ft);break t}ve&&ve(e,nt,J),e==="focusout"&&J&&nt.type==="number"&&J.memoizedProps.value!=null&&Ln(nt,"number",nt.value)}switch(ve=J?rs(J):window,e){case"focusin":(rg(ve)||ve.contentEditable==="true")&&($s=ve,of=J,_o=null);break;case"focusout":_o=of=$s=null;break;case"mousedown":lf=!0;break;case"contextmenu":case"mouseup":case"dragend":lf=!1,vg(vt,r,ft);break;case"selectionchange":if(OE)break;case"keydown":case"keyup":vg(vt,r,ft)}var jt;if(nf)t:{switch(e){case"compositionstart":var ee="onCompositionStart";break t;case"compositionend":ee="onCompositionEnd";break t;case"compositionupdate":ee="onCompositionUpdate";break t}ee=void 0}else Js?ag(e,r)&&(ee="onCompositionEnd"):e==="keydown"&&r.keyCode===229&&(ee="onCompositionStart");ee&&(eg&&r.locale!=="ko"&&(Js||ee!=="onCompositionStart"?ee==="onCompositionEnd"&&Js&&(jt=Zm()):(ba=ft,Qc="value"in ba?ba.value:ba.textContent,Js=!0)),ve=Nu(J,ee),0<ve.length&&(ee=new $m(ee,e,null,r,ft),vt.push({event:ee,listeners:ve}),jt?ee.data=jt:(jt=sg(r),jt!==null&&(ee.data=jt)))),(jt=bE?AE(e,r):RE(e,r))&&(ee=Nu(J,"onBeforeInput"),0<ee.length&&(ve=new $m("onBeforeInput","beforeinput",null,r,ft),vt.push({event:ve,listeners:ee}),ve.data=jt)),vT(vt,e,J,r,ft)}H0(vt,a)})}function Wo(e,a,r){return{instance:e,listener:a,currentTarget:r}}function Nu(e,a){for(var r=a+"Capture",l=[];e!==null;){var f=e,m=f.stateNode;if(f=f.tag,f!==5&&f!==26&&f!==27||m===null||(f=uo(e,r),f!=null&&l.unshift(Wo(e,f,m)),f=uo(e,a),f!=null&&l.push(Wo(e,f,m))),e.tag===3)return l;e=e.return}return[]}function Er(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function k0(e,a,r,l,f){for(var m=a._reactName,M=[];r!==null&&r!==l;){var b=r,I=b.alternate,J=b.stateNode;if(b=b.tag,I!==null&&I===l)break;b!==5&&b!==26&&b!==27||J===null||(I=J,f?(J=uo(r,m),J!=null&&M.unshift(Wo(r,J,I))):f||(J=uo(r,m),J!=null&&M.push(Wo(r,J,I)))),r=r.return}M.length!==0&&e.push({event:a,listeners:M})}var ST=/\r\n?/g,MT=/\u0000|\uFFFD/g;function X0(e){return(typeof e=="string"?e:""+e).replace(ST,`
`).replace(MT,"")}function q0(e,a){return a=X0(a),X0(e)===a}function Ou(){}function Ne(e,a,r,l,f,m){switch(r){case"children":typeof l=="string"?a==="body"||a==="textarea"&&l===""||kn(e,l):(typeof l=="number"||typeof l=="bigint")&&a!=="body"&&kn(e,""+l);break;case"className":It(e,"class",l);break;case"tabIndex":It(e,"tabindex",l);break;case"dir":case"role":case"viewBox":case"width":case"height":It(e,r,l);break;case"style":Ym(e,l,m);break;case"data":if(a!=="object"){It(e,"data",l);break}case"src":case"href":if(l===""&&(a!=="a"||r!=="href")){e.removeAttribute(r);break}if(l==null||typeof l=="function"||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(r);break}l=kl(""+l),e.setAttribute(r,l);break;case"action":case"formAction":if(typeof l=="function"){e.setAttribute(r,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof m=="function"&&(r==="formAction"?(a!=="input"&&Ne(e,a,"name",f.name,f,null),Ne(e,a,"formEncType",f.formEncType,f,null),Ne(e,a,"formMethod",f.formMethod,f,null),Ne(e,a,"formTarget",f.formTarget,f,null)):(Ne(e,a,"encType",f.encType,f,null),Ne(e,a,"method",f.method,f,null),Ne(e,a,"target",f.target,f,null)));if(l==null||typeof l=="symbol"||typeof l=="boolean"){e.removeAttribute(r);break}l=kl(""+l),e.setAttribute(r,l);break;case"onClick":l!=null&&(e.onclick=Ou);break;case"onScroll":l!=null&&xe("scroll",e);break;case"onScrollEnd":l!=null&&xe("scrollend",e);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(s(61));if(r=l.__html,r!=null){if(f.children!=null)throw Error(s(60));e.innerHTML=r}}break;case"multiple":e.multiple=l&&typeof l!="function"&&typeof l!="symbol";break;case"muted":e.muted=l&&typeof l!="function"&&typeof l!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(l==null||typeof l=="function"||typeof l=="boolean"||typeof l=="symbol"){e.removeAttribute("xlink:href");break}r=kl(""+l),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",r);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(r,""+l):e.removeAttribute(r);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":l&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(r,""):e.removeAttribute(r);break;case"capture":case"download":l===!0?e.setAttribute(r,""):l!==!1&&l!=null&&typeof l!="function"&&typeof l!="symbol"?e.setAttribute(r,l):e.removeAttribute(r);break;case"cols":case"rows":case"size":case"span":l!=null&&typeof l!="function"&&typeof l!="symbol"&&!isNaN(l)&&1<=l?e.setAttribute(r,l):e.removeAttribute(r);break;case"rowSpan":case"start":l==null||typeof l=="function"||typeof l=="symbol"||isNaN(l)?e.removeAttribute(r):e.setAttribute(r,l);break;case"popover":xe("beforetoggle",e),xe("toggle",e),Dt(e,"popover",l);break;case"xlinkActuate":Lt(e,"http://www.w3.org/1999/xlink","xlink:actuate",l);break;case"xlinkArcrole":Lt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",l);break;case"xlinkRole":Lt(e,"http://www.w3.org/1999/xlink","xlink:role",l);break;case"xlinkShow":Lt(e,"http://www.w3.org/1999/xlink","xlink:show",l);break;case"xlinkTitle":Lt(e,"http://www.w3.org/1999/xlink","xlink:title",l);break;case"xlinkType":Lt(e,"http://www.w3.org/1999/xlink","xlink:type",l);break;case"xmlBase":Lt(e,"http://www.w3.org/XML/1998/namespace","xml:base",l);break;case"xmlLang":Lt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",l);break;case"xmlSpace":Lt(e,"http://www.w3.org/XML/1998/namespace","xml:space",l);break;case"is":Dt(e,"is",l);break;case"innerText":case"textContent":break;default:(!(2<r.length)||r[0]!=="o"&&r[0]!=="O"||r[1]!=="n"&&r[1]!=="N")&&(r=JM.get(r)||r,Dt(e,r,l))}}function Uh(e,a,r,l,f,m){switch(r){case"style":Ym(e,l,m);break;case"dangerouslySetInnerHTML":if(l!=null){if(typeof l!="object"||!("__html"in l))throw Error(s(61));if(r=l.__html,r!=null){if(f.children!=null)throw Error(s(60));e.innerHTML=r}}break;case"children":typeof l=="string"?kn(e,l):(typeof l=="number"||typeof l=="bigint")&&kn(e,""+l);break;case"onScroll":l!=null&&xe("scroll",e);break;case"onScrollEnd":l!=null&&xe("scrollend",e);break;case"onClick":l!=null&&(e.onclick=Ou);break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":break;case"innerText":case"textContent":break;default:if(!Gl.hasOwnProperty(r))t:{if(r[0]==="o"&&r[1]==="n"&&(f=r.endsWith("Capture"),a=r.slice(2,f?r.length-7:void 0),m=e[Qe]||null,m=m!=null?m[r]:null,typeof m=="function"&&e.removeEventListener(a,m,f),typeof l=="function")){typeof m!="function"&&m!==null&&(r in e?e[r]=null:e.hasAttribute(r)&&e.removeAttribute(r)),e.addEventListener(a,l,f);break t}r in e?e[r]=l:l===!0?e.setAttribute(r,""):Dt(e,r,l)}}}function wn(e,a,r){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":xe("error",e),xe("load",e);var l=!1,f=!1,m;for(m in r)if(r.hasOwnProperty(m)){var M=r[m];if(M!=null)switch(m){case"src":l=!0;break;case"srcSet":f=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,a));default:Ne(e,a,m,M,r,null)}}f&&Ne(e,a,"srcSet",r.srcSet,r,null),l&&Ne(e,a,"src",r.src,r,null);return;case"input":xe("invalid",e);var b=m=M=f=null,I=null,J=null;for(l in r)if(r.hasOwnProperty(l)){var ft=r[l];if(ft!=null)switch(l){case"name":f=ft;break;case"type":M=ft;break;case"checked":I=ft;break;case"defaultChecked":J=ft;break;case"value":m=ft;break;case"defaultValue":b=ft;break;case"children":case"dangerouslySetInnerHTML":if(ft!=null)throw Error(s(137,a));break;default:Ne(e,a,l,ft,r,null)}}Fn(e,m,b,I,J,M,f,!1),_e(e);return;case"select":xe("invalid",e),l=M=m=null;for(f in r)if(r.hasOwnProperty(f)&&(b=r[f],b!=null))switch(f){case"value":m=b;break;case"defaultValue":M=b;break;case"multiple":l=b;default:Ne(e,a,f,b,r,null)}a=m,r=M,e.multiple=!!l,a!=null?Je(e,!!l,a,!1):r!=null&&Je(e,!!l,r,!0);return;case"textarea":xe("invalid",e),m=f=l=null;for(M in r)if(r.hasOwnProperty(M)&&(b=r[M],b!=null))switch(M){case"value":l=b;break;case"defaultValue":f=b;break;case"children":m=b;break;case"dangerouslySetInnerHTML":if(b!=null)throw Error(s(91));break;default:Ne(e,a,M,b,r,null)}Ks(e,l,f,m),_e(e);return;case"option":for(I in r)if(r.hasOwnProperty(I)&&(l=r[I],l!=null))switch(I){case"selected":e.selected=l&&typeof l!="function"&&typeof l!="symbol";break;default:Ne(e,a,I,l,r,null)}return;case"dialog":xe("beforetoggle",e),xe("toggle",e),xe("cancel",e),xe("close",e);break;case"iframe":case"object":xe("load",e);break;case"video":case"audio":for(l=0;l<qo.length;l++)xe(qo[l],e);break;case"image":xe("error",e),xe("load",e);break;case"details":xe("toggle",e);break;case"embed":case"source":case"link":xe("error",e),xe("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for(J in r)if(r.hasOwnProperty(J)&&(l=r[J],l!=null))switch(J){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,a));default:Ne(e,a,J,l,r,null)}return;default:if(Wc(a)){for(ft in r)r.hasOwnProperty(ft)&&(l=r[ft],l!==void 0&&Uh(e,a,ft,l,r,void 0));return}}for(b in r)r.hasOwnProperty(b)&&(l=r[b],l!=null&&Ne(e,a,b,l,r,null))}function ET(e,a,r,l){switch(a){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var f=null,m=null,M=null,b=null,I=null,J=null,ft=null;for(it in r){var vt=r[it];if(r.hasOwnProperty(it)&&vt!=null)switch(it){case"checked":break;case"value":break;case"defaultValue":I=vt;default:l.hasOwnProperty(it)||Ne(e,a,it,null,l,vt)}}for(var nt in l){var it=l[nt];if(vt=r[nt],l.hasOwnProperty(nt)&&(it!=null||vt!=null))switch(nt){case"type":m=it;break;case"name":f=it;break;case"checked":J=it;break;case"defaultChecked":ft=it;break;case"value":M=it;break;case"defaultValue":b=it;break;case"children":case"dangerouslySetInnerHTML":if(it!=null)throw Error(s(137,a));break;default:it!==vt&&Ne(e,a,nt,it,l,vt)}}ze(e,M,b,I,J,ft,m,f);return;case"select":it=M=b=nt=null;for(m in r)if(I=r[m],r.hasOwnProperty(m)&&I!=null)switch(m){case"value":break;case"multiple":it=I;default:l.hasOwnProperty(m)||Ne(e,a,m,null,l,I)}for(f in l)if(m=l[f],I=r[f],l.hasOwnProperty(f)&&(m!=null||I!=null))switch(f){case"value":nt=m;break;case"defaultValue":b=m;break;case"multiple":M=m;default:m!==I&&Ne(e,a,f,m,l,I)}a=b,r=M,l=it,nt!=null?Je(e,!!r,nt,!1):!!l!=!!r&&(a!=null?Je(e,!!r,a,!0):Je(e,!!r,r?[]:"",!1));return;case"textarea":it=nt=null;for(b in r)if(f=r[b],r.hasOwnProperty(b)&&f!=null&&!l.hasOwnProperty(b))switch(b){case"value":break;case"children":break;default:Ne(e,a,b,null,l,f)}for(M in l)if(f=l[M],m=r[M],l.hasOwnProperty(M)&&(f!=null||m!=null))switch(M){case"value":nt=f;break;case"defaultValue":it=f;break;case"children":break;case"dangerouslySetInnerHTML":if(f!=null)throw Error(s(91));break;default:f!==m&&Ne(e,a,M,f,l,m)}An(e,nt,it);return;case"option":for(var ie in r)if(nt=r[ie],r.hasOwnProperty(ie)&&nt!=null&&!l.hasOwnProperty(ie))switch(ie){case"selected":e.selected=!1;break;default:Ne(e,a,ie,null,l,nt)}for(I in l)if(nt=l[I],it=r[I],l.hasOwnProperty(I)&&nt!==it&&(nt!=null||it!=null))switch(I){case"selected":e.selected=nt&&typeof nt!="function"&&typeof nt!="symbol";break;default:Ne(e,a,I,nt,l,it)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var $t in r)nt=r[$t],r.hasOwnProperty($t)&&nt!=null&&!l.hasOwnProperty($t)&&Ne(e,a,$t,null,l,nt);for(J in l)if(nt=l[J],it=r[J],l.hasOwnProperty(J)&&nt!==it&&(nt!=null||it!=null))switch(J){case"children":case"dangerouslySetInnerHTML":if(nt!=null)throw Error(s(137,a));break;default:Ne(e,a,J,nt,l,it)}return;default:if(Wc(a)){for(var Oe in r)nt=r[Oe],r.hasOwnProperty(Oe)&&nt!==void 0&&!l.hasOwnProperty(Oe)&&Uh(e,a,Oe,void 0,l,nt);for(ft in l)nt=l[ft],it=r[ft],!l.hasOwnProperty(ft)||nt===it||nt===void 0&&it===void 0||Uh(e,a,ft,nt,l,it);return}}for(var j in r)nt=r[j],r.hasOwnProperty(j)&&nt!=null&&!l.hasOwnProperty(j)&&Ne(e,a,j,null,l,nt);for(vt in l)nt=l[vt],it=r[vt],!l.hasOwnProperty(vt)||nt===it||nt==null&&it==null||Ne(e,a,vt,nt,l,it)}var Lh=null,Ph=null;function Bu(e){return e.nodeType===9?e:e.ownerDocument}function W0(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function Y0(e,a){if(e===0)switch(a){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&a==="foreignObject"?0:e}function Nh(e,a){return e==="textarea"||e==="noscript"||typeof a.children=="string"||typeof a.children=="number"||typeof a.children=="bigint"||typeof a.dangerouslySetInnerHTML=="object"&&a.dangerouslySetInnerHTML!==null&&a.dangerouslySetInnerHTML.__html!=null}var Oh=null;function TT(){var e=window.event;return e&&e.type==="popstate"?e===Oh?!1:(Oh=e,!0):(Oh=null,!1)}var j0=typeof setTimeout=="function"?setTimeout:void 0,bT=typeof clearTimeout=="function"?clearTimeout:void 0,K0=typeof Promise=="function"?Promise:void 0,AT=typeof queueMicrotask=="function"?queueMicrotask:typeof K0<"u"?function(e){return K0.resolve(null).then(e).catch(RT)}:j0;function RT(e){setTimeout(function(){throw e})}function Ha(e){return e==="head"}function Z0(e,a){var r=a,l=0,f=0;do{var m=r.nextSibling;if(e.removeChild(r),m&&m.nodeType===8)if(r=m.data,r==="/$"){if(0<l&&8>l){r=l;var M=e.ownerDocument;if(r&1&&Yo(M.documentElement),r&2&&Yo(M.body),r&4)for(r=M.head,Yo(r),M=r.firstChild;M;){var b=M.nextSibling,I=M.nodeName;M[Pi]||I==="SCRIPT"||I==="STYLE"||I==="LINK"&&M.rel.toLowerCase()==="stylesheet"||r.removeChild(M),M=b}}if(f===0){e.removeChild(m),el(a);return}f--}else r==="$"||r==="$?"||r==="$!"?f++:l=r.charCodeAt(0)-48;else l=0;r=m}while(r);el(a)}function Bh(e){var a=e.firstChild;for(a&&a.nodeType===10&&(a=a.nextSibling);a;){var r=a;switch(a=a.nextSibling,r.nodeName){case"HTML":case"HEAD":case"BODY":Bh(r),js(r);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(r.rel.toLowerCase()==="stylesheet")continue}e.removeChild(r)}}function CT(e,a,r,l){for(;e.nodeType===1;){var f=r;if(e.nodeName.toLowerCase()!==a.toLowerCase()){if(!l&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(l){if(!e[Pi])switch(a){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(m=e.getAttribute("rel"),m==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(m!==f.rel||e.getAttribute("href")!==(f.href==null||f.href===""?null:f.href)||e.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin)||e.getAttribute("title")!==(f.title==null?null:f.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(m=e.getAttribute("src"),(m!==(f.src==null?null:f.src)||e.getAttribute("type")!==(f.type==null?null:f.type)||e.getAttribute("crossorigin")!==(f.crossOrigin==null?null:f.crossOrigin))&&m&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(a==="input"&&e.type==="hidden"){var m=f.name==null?null:""+f.name;if(f.type==="hidden"&&e.getAttribute("name")===m)return e}else return e;if(e=bi(e.nextSibling),e===null)break}return null}function wT(e,a,r){if(a==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!r||(e=bi(e.nextSibling),e===null))return null;return e}function Ih(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState==="complete"}function DT(e,a){var r=e.ownerDocument;if(e.data!=="$?"||r.readyState==="complete")a();else{var l=function(){a(),r.removeEventListener("DOMContentLoaded",l)};r.addEventListener("DOMContentLoaded",l),e._reactRetry=l}}function bi(e){for(;e!=null;e=e.nextSibling){var a=e.nodeType;if(a===1||a===3)break;if(a===8){if(a=e.data,a==="$"||a==="$!"||a==="$?"||a==="F!"||a==="F")break;if(a==="/$")return null}}return e}var Fh=null;function Q0(e){e=e.previousSibling;for(var a=0;e;){if(e.nodeType===8){var r=e.data;if(r==="$"||r==="$!"||r==="$?"){if(a===0)return e;a--}else r==="/$"&&a++}e=e.previousSibling}return null}function J0(e,a,r){switch(a=Bu(r),e){case"html":if(e=a.documentElement,!e)throw Error(s(452));return e;case"head":if(e=a.head,!e)throw Error(s(453));return e;case"body":if(e=a.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function Yo(e){for(var a=e.attributes;a.length;)e.removeAttributeNode(a[0]);js(e)}var di=new Map,$0=new Set;function Iu(e){return typeof e.getRootNode=="function"?e.getRootNode():e.nodeType===9?e:e.ownerDocument}var oa=q.d;q.d={f:UT,r:LT,D:PT,C:NT,L:OT,m:BT,X:FT,S:IT,M:zT};function UT(){var e=oa.f(),a=Cu();return e||a}function LT(e){var a=Ea(e);a!==null&&a.tag===5&&a.type==="form"?yv(a):oa.r(e)}var Tr=typeof document>"u"?null:document;function t_(e,a,r){var l=Tr;if(l&&typeof a=="string"&&a){var f=xn(a);f='link[rel="'+e+'"][href="'+f+'"]',typeof r=="string"&&(f+='[crossorigin="'+r+'"]'),$0.has(f)||($0.add(f),e={rel:e,crossOrigin:r,href:a},l.querySelector(f)===null&&(a=l.createElement("link"),wn(a,"link",e),ln(a),l.head.appendChild(a)))}}function PT(e){oa.D(e),t_("dns-prefetch",e,null)}function NT(e,a){oa.C(e,a),t_("preconnect",e,a)}function OT(e,a,r){oa.L(e,a,r);var l=Tr;if(l&&e&&a){var f='link[rel="preload"][as="'+xn(a)+'"]';a==="image"&&r&&r.imageSrcSet?(f+='[imagesrcset="'+xn(r.imageSrcSet)+'"]',typeof r.imageSizes=="string"&&(f+='[imagesizes="'+xn(r.imageSizes)+'"]')):f+='[href="'+xn(e)+'"]';var m=f;switch(a){case"style":m=br(e);break;case"script":m=Ar(e)}di.has(m)||(e=g({rel:"preload",href:a==="image"&&r&&r.imageSrcSet?void 0:e,as:a},r),di.set(m,e),l.querySelector(f)!==null||a==="style"&&l.querySelector(jo(m))||a==="script"&&l.querySelector(Ko(m))||(a=l.createElement("link"),wn(a,"link",e),ln(a),l.head.appendChild(a)))}}function BT(e,a){oa.m(e,a);var r=Tr;if(r&&e){var l=a&&typeof a.as=="string"?a.as:"script",f='link[rel="modulepreload"][as="'+xn(l)+'"][href="'+xn(e)+'"]',m=f;switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":m=Ar(e)}if(!di.has(m)&&(e=g({rel:"modulepreload",href:e},a),di.set(m,e),r.querySelector(f)===null)){switch(l){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(r.querySelector(Ko(m)))return}l=r.createElement("link"),wn(l,"link",e),ln(l),r.head.appendChild(l)}}}function IT(e,a,r){oa.S(e,a,r);var l=Tr;if(l&&e){var f=Ta(l).hoistableStyles,m=br(e);a=a||"default";var M=f.get(m);if(!M){var b={loading:0,preload:null};if(M=l.querySelector(jo(m)))b.loading=5;else{e=g({rel:"stylesheet",href:e,"data-precedence":a},r),(r=di.get(m))&&zh(e,r);var I=M=l.createElement("link");ln(I),wn(I,"link",e),I._p=new Promise(function(J,ft){I.onload=J,I.onerror=ft}),I.addEventListener("load",function(){b.loading|=1}),I.addEventListener("error",function(){b.loading|=2}),b.loading|=4,Fu(M,a,l)}M={type:"stylesheet",instance:M,count:1,state:b},f.set(m,M)}}}function FT(e,a){oa.X(e,a);var r=Tr;if(r&&e){var l=Ta(r).hoistableScripts,f=Ar(e),m=l.get(f);m||(m=r.querySelector(Ko(f)),m||(e=g({src:e,async:!0},a),(a=di.get(f))&&Vh(e,a),m=r.createElement("script"),ln(m),wn(m,"link",e),r.head.appendChild(m)),m={type:"script",instance:m,count:1,state:null},l.set(f,m))}}function zT(e,a){oa.M(e,a);var r=Tr;if(r&&e){var l=Ta(r).hoistableScripts,f=Ar(e),m=l.get(f);m||(m=r.querySelector(Ko(f)),m||(e=g({src:e,async:!0,type:"module"},a),(a=di.get(f))&&Vh(e,a),m=r.createElement("script"),ln(m),wn(m,"link",e),r.head.appendChild(m)),m={type:"script",instance:m,count:1,state:null},l.set(f,m))}}function e_(e,a,r,l){var f=(f=et.current)?Iu(f):null;if(!f)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof r.precedence=="string"&&typeof r.href=="string"?(a=br(r.href),r=Ta(f).hoistableStyles,l=r.get(a),l||(l={type:"style",instance:null,count:0,state:null},r.set(a,l)),l):{type:"void",instance:null,count:0,state:null};case"link":if(r.rel==="stylesheet"&&typeof r.href=="string"&&typeof r.precedence=="string"){e=br(r.href);var m=Ta(f).hoistableStyles,M=m.get(e);if(M||(f=f.ownerDocument||f,M={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},m.set(e,M),(m=f.querySelector(jo(e)))&&!m._p&&(M.instance=m,M.state.loading=5),di.has(e)||(r={rel:"preload",as:"style",href:r.href,crossOrigin:r.crossOrigin,integrity:r.integrity,media:r.media,hrefLang:r.hrefLang,referrerPolicy:r.referrerPolicy},di.set(e,r),m||VT(f,e,r,M.state))),a&&l===null)throw Error(s(528,""));return M}if(a&&l!==null)throw Error(s(529,""));return null;case"script":return a=r.async,r=r.src,typeof r=="string"&&a&&typeof a!="function"&&typeof a!="symbol"?(a=Ar(r),r=Ta(f).hoistableScripts,l=r.get(a),l||(l={type:"script",instance:null,count:0,state:null},r.set(a,l)),l):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function br(e){return'href="'+xn(e)+'"'}function jo(e){return'link[rel="stylesheet"]['+e+"]"}function n_(e){return g({},e,{"data-precedence":e.precedence,precedence:null})}function VT(e,a,r,l){e.querySelector('link[rel="preload"][as="style"]['+a+"]")?l.loading=1:(a=e.createElement("link"),l.preload=a,a.addEventListener("load",function(){return l.loading|=1}),a.addEventListener("error",function(){return l.loading|=2}),wn(a,"link",r),ln(a),e.head.appendChild(a))}function Ar(e){return'[src="'+xn(e)+'"]'}function Ko(e){return"script[async]"+e}function i_(e,a,r){if(a.count++,a.instance===null)switch(a.type){case"style":var l=e.querySelector('style[data-href~="'+xn(r.href)+'"]');if(l)return a.instance=l,ln(l),l;var f=g({},r,{"data-href":r.href,"data-precedence":r.precedence,href:null,precedence:null});return l=(e.ownerDocument||e).createElement("style"),ln(l),wn(l,"style",f),Fu(l,r.precedence,e),a.instance=l;case"stylesheet":f=br(r.href);var m=e.querySelector(jo(f));if(m)return a.state.loading|=4,a.instance=m,ln(m),m;l=n_(r),(f=di.get(f))&&zh(l,f),m=(e.ownerDocument||e).createElement("link"),ln(m);var M=m;return M._p=new Promise(function(b,I){M.onload=b,M.onerror=I}),wn(m,"link",l),a.state.loading|=4,Fu(m,r.precedence,e),a.instance=m;case"script":return m=Ar(r.src),(f=e.querySelector(Ko(m)))?(a.instance=f,ln(f),f):(l=r,(f=di.get(m))&&(l=g({},r),Vh(l,f)),e=e.ownerDocument||e,f=e.createElement("script"),ln(f),wn(f,"link",l),e.head.appendChild(f),a.instance=f);case"void":return null;default:throw Error(s(443,a.type))}else a.type==="stylesheet"&&(a.state.loading&4)===0&&(l=a.instance,a.state.loading|=4,Fu(l,r.precedence,e));return a.instance}function Fu(e,a,r){for(var l=r.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),f=l.length?l[l.length-1]:null,m=f,M=0;M<l.length;M++){var b=l[M];if(b.dataset.precedence===a)m=b;else if(m!==f)break}m?m.parentNode.insertBefore(e,m.nextSibling):(a=r.nodeType===9?r.head:r,a.insertBefore(e,a.firstChild))}function zh(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.title==null&&(e.title=a.title)}function Vh(e,a){e.crossOrigin==null&&(e.crossOrigin=a.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=a.referrerPolicy),e.integrity==null&&(e.integrity=a.integrity)}var zu=null;function a_(e,a,r){if(zu===null){var l=new Map,f=zu=new Map;f.set(r,l)}else f=zu,l=f.get(r),l||(l=new Map,f.set(r,l));if(l.has(e))return l;for(l.set(e,null),r=r.getElementsByTagName(e),f=0;f<r.length;f++){var m=r[f];if(!(m[Pi]||m[pn]||e==="link"&&m.getAttribute("rel")==="stylesheet")&&m.namespaceURI!=="http://www.w3.org/2000/svg"){var M=m.getAttribute(a)||"";M=e+M;var b=l.get(M);b?b.push(m):l.set(M,[m])}}return l}function s_(e,a,r){e=e.ownerDocument||e,e.head.insertBefore(r,a==="title"?e.querySelector("head > title"):null)}function HT(e,a,r){if(r===1||a.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof a.precedence!="string"||typeof a.href!="string"||a.href==="")break;return!0;case"link":if(typeof a.rel!="string"||typeof a.href!="string"||a.href===""||a.onLoad||a.onError)break;switch(a.rel){case"stylesheet":return e=a.disabled,typeof a.precedence=="string"&&e==null;default:return!0}case"script":if(a.async&&typeof a.async!="function"&&typeof a.async!="symbol"&&!a.onLoad&&!a.onError&&a.src&&typeof a.src=="string")return!0}return!1}function r_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}var Zo=null;function GT(){}function kT(e,a,r){if(Zo===null)throw Error(s(475));var l=Zo;if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var f=br(r.href),m=e.querySelector(jo(f));if(m){e=m._p,e!==null&&typeof e=="object"&&typeof e.then=="function"&&(l.count++,l=Vu.bind(l),e.then(l,l)),a.state.loading|=4,a.instance=m,ln(m);return}m=e.ownerDocument||e,r=n_(r),(f=di.get(f))&&zh(r,f),m=m.createElement("link"),ln(m);var M=m;M._p=new Promise(function(b,I){M.onload=b,M.onerror=I}),wn(m,"link",r),a.instance=m}l.stylesheets===null&&(l.stylesheets=new Map),l.stylesheets.set(a,e),(e=a.state.preload)&&(a.state.loading&3)===0&&(l.count++,a=Vu.bind(l),e.addEventListener("load",a),e.addEventListener("error",a))}}function XT(){if(Zo===null)throw Error(s(475));var e=Zo;return e.stylesheets&&e.count===0&&Hh(e,e.stylesheets),0<e.count?function(a){var r=setTimeout(function(){if(e.stylesheets&&Hh(e,e.stylesheets),e.unsuspend){var l=e.unsuspend;e.unsuspend=null,l()}},6e4);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r)}}:null}function Vu(){if(this.count--,this.count===0){if(this.stylesheets)Hh(this,this.stylesheets);else if(this.unsuspend){var e=this.unsuspend;this.unsuspend=null,e()}}}var Hu=null;function Hh(e,a){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Hu=new Map,a.forEach(qT,e),Hu=null,Vu.call(e))}function qT(e,a){if(!(a.state.loading&4)){var r=Hu.get(e);if(r)var l=r.get(null);else{r=new Map,Hu.set(e,r);for(var f=e.querySelectorAll("link[data-precedence],style[data-precedence]"),m=0;m<f.length;m++){var M=f[m];(M.nodeName==="LINK"||M.getAttribute("media")!=="not all")&&(r.set(M.dataset.precedence,M),l=M)}l&&r.set(null,l)}f=a.instance,M=f.getAttribute("data-precedence"),m=r.get(M)||l,m===l&&r.set(null,f),r.set(M,f),this.count++,l=Vu.bind(this),f.addEventListener("load",l),f.addEventListener("error",l),m?m.parentNode.insertBefore(f,m.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(f,e.firstChild)),a.state.loading|=4}}var Qo={$$typeof:U,Provider:null,Consumer:null,_currentValue:W,_currentValue2:W,_threadCount:0};function WT(e,a,r,l,f,m,M,b){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=Rt(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=Rt(0),this.hiddenUpdates=Rt(null),this.identifierPrefix=l,this.onUncaughtError=f,this.onCaughtError=m,this.onRecoverableError=M,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=b,this.incompleteTransitions=new Map}function o_(e,a,r,l,f,m,M,b,I,J,ft,vt){return e=new WT(e,a,r,M,b,I,J,vt),a=1,m===!0&&(a|=24),m=Jn(3,null,null,a),e.current=m,m.stateNode=e,a=Mf(),a.refCount++,e.pooledCache=a,a.refCount++,m.memoizedState={element:l,isDehydrated:r,cache:a},Af(m),e}function l_(e){return e?(e=ir,e):ir}function u_(e,a,r,l,f,m){f=l_(f),l.context===null?l.context=f:l.pendingContext=f,l=Ca(a),l.payload={element:r},m=m===void 0?null:m,m!==null&&(l.callback=m),r=wa(e,l,a),r!==null&&(ii(r,e,a),Ro(r,e,a))}function c_(e,a){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var r=e.retryLane;e.retryLane=r!==0&&r<a?r:a}}function Gh(e,a){c_(e,a),(e=e.alternate)&&c_(e,a)}function f_(e){if(e.tag===13){var a=nr(e,67108864);a!==null&&ii(a,e,67108864),Gh(e,67108864)}}var Gu=!0;function YT(e,a,r,l){var f=B.T;B.T=null;var m=q.p;try{q.p=2,kh(e,a,r,l)}finally{q.p=m,B.T=f}}function jT(e,a,r,l){var f=B.T;B.T=null;var m=q.p;try{q.p=8,kh(e,a,r,l)}finally{q.p=m,B.T=f}}function kh(e,a,r,l){if(Gu){var f=Xh(l);if(f===null)Dh(e,a,l,ku,r),d_(e,l);else if(ZT(f,e,a,r,l))l.stopPropagation();else if(d_(e,l),a&4&&-1<KT.indexOf(e)){for(;f!==null;){var m=Ea(f);if(m!==null)switch(m.tag){case 3:if(m=m.stateNode,m.current.memoizedState.isDehydrated){var M=Kt(m.pendingLanes);if(M!==0){var b=m;for(b.pendingLanes|=2,b.entangledLanes|=2;M;){var I=1<<31-Ot(M);b.entanglements[1]|=I,M&=~I}Fi(m),(we&6)===0&&(Au=Nt()+500,Xo(0))}}break;case 13:b=nr(m,2),b!==null&&ii(b,m,2),Cu(),Gh(m,2)}if(m=Xh(l),m===null&&Dh(e,a,l,ku,r),m===f)break;f=m}f!==null&&l.stopPropagation()}else Dh(e,a,l,null,r)}}function Xh(e){return e=jc(e),qh(e)}var ku=null;function qh(e){if(ku=null,e=Yi(e),e!==null){var a=u(e);if(a===null)e=null;else{var r=a.tag;if(r===13){if(e=c(a),e!==null)return e;e=null}else if(r===3){if(a.stateNode.current.memoizedState.isDehydrated)return a.tag===3?a.stateNode.containerInfo:null;e=null}else a!==e&&(e=null)}}return ku=e,null}function h_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"resize":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(He()){case Gt:return 2;case le:return 8;case Ye:case je:return 32;case O:return 268435456;default:return 32}default:return 32}}var Wh=!1,Ga=null,ka=null,Xa=null,Jo=new Map,$o=new Map,qa=[],KT="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function d_(e,a){switch(e){case"focusin":case"focusout":Ga=null;break;case"dragenter":case"dragleave":ka=null;break;case"mouseover":case"mouseout":Xa=null;break;case"pointerover":case"pointerout":Jo.delete(a.pointerId);break;case"gotpointercapture":case"lostpointercapture":$o.delete(a.pointerId)}}function tl(e,a,r,l,f,m){return e===null||e.nativeEvent!==m?(e={blockedOn:a,domEventName:r,eventSystemFlags:l,nativeEvent:m,targetContainers:[f]},a!==null&&(a=Ea(a),a!==null&&f_(a)),e):(e.eventSystemFlags|=l,a=e.targetContainers,f!==null&&a.indexOf(f)===-1&&a.push(f),e)}function ZT(e,a,r,l,f){switch(a){case"focusin":return Ga=tl(Ga,e,a,r,l,f),!0;case"dragenter":return ka=tl(ka,e,a,r,l,f),!0;case"mouseover":return Xa=tl(Xa,e,a,r,l,f),!0;case"pointerover":var m=f.pointerId;return Jo.set(m,tl(Jo.get(m)||null,e,a,r,l,f)),!0;case"gotpointercapture":return m=f.pointerId,$o.set(m,tl($o.get(m)||null,e,a,r,l,f)),!0}return!1}function p_(e){var a=Yi(e.target);if(a!==null){var r=u(a);if(r!==null){if(a=r.tag,a===13){if(a=c(r),a!==null){e.blockedOn=a,Si(e.priority,function(){if(r.tag===13){var l=ni();l=se(l);var f=nr(r,l);f!==null&&ii(f,r,l),Gh(r,l)}});return}}else if(a===3&&r.stateNode.current.memoizedState.isDehydrated){e.blockedOn=r.tag===3?r.stateNode.containerInfo:null;return}}}e.blockedOn=null}function Xu(e){if(e.blockedOn!==null)return!1;for(var a=e.targetContainers;0<a.length;){var r=Xh(e.nativeEvent);if(r===null){r=e.nativeEvent;var l=new r.constructor(r.type,r);Yc=l,r.target.dispatchEvent(l),Yc=null}else return a=Ea(r),a!==null&&f_(a),e.blockedOn=r,!1;a.shift()}return!0}function m_(e,a,r){Xu(e)&&r.delete(a)}function QT(){Wh=!1,Ga!==null&&Xu(Ga)&&(Ga=null),ka!==null&&Xu(ka)&&(ka=null),Xa!==null&&Xu(Xa)&&(Xa=null),Jo.forEach(m_),$o.forEach(m_)}function qu(e,a){e.blockedOn===a&&(e.blockedOn=null,Wh||(Wh=!0,i.unstable_scheduleCallback(i.unstable_NormalPriority,QT)))}var Wu=null;function g_(e){Wu!==e&&(Wu=e,i.unstable_scheduleCallback(i.unstable_NormalPriority,function(){Wu===e&&(Wu=null);for(var a=0;a<e.length;a+=3){var r=e[a],l=e[a+1],f=e[a+2];if(typeof l!="function"){if(qh(l||r)===null)continue;break}var m=Ea(r);m!==null&&(e.splice(a,3),a-=3,qf(m,{pending:!0,data:f,method:r.method,action:l},l,f))}}))}function el(e){function a(I){return qu(I,e)}Ga!==null&&qu(Ga,e),ka!==null&&qu(ka,e),Xa!==null&&qu(Xa,e),Jo.forEach(a),$o.forEach(a);for(var r=0;r<qa.length;r++){var l=qa[r];l.blockedOn===e&&(l.blockedOn=null)}for(;0<qa.length&&(r=qa[0],r.blockedOn===null);)p_(r),r.blockedOn===null&&qa.shift();if(r=(e.ownerDocument||e).$$reactFormReplay,r!=null)for(l=0;l<r.length;l+=3){var f=r[l],m=r[l+1],M=f[Qe]||null;if(typeof m=="function")M||g_(r);else if(M){var b=null;if(m&&m.hasAttribute("formAction")){if(f=m,M=m[Qe]||null)b=M.formAction;else if(qh(f)!==null)continue}else b=M.action;typeof b=="function"?r[l+1]=b:(r.splice(l,3),l-=3),g_(r)}}}function Yh(e){this._internalRoot=e}Yu.prototype.render=Yh.prototype.render=function(e){var a=this._internalRoot;if(a===null)throw Error(s(409));var r=a.current,l=ni();u_(r,l,e,a,null,null)},Yu.prototype.unmount=Yh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var a=e.containerInfo;u_(e.current,2,null,e,null,null),Cu(),a[Li]=null}};function Yu(e){this._internalRoot=e}Yu.prototype.unstable_scheduleHydration=function(e){if(e){var a=Ee();e={blockedOn:null,target:e,priority:a};for(var r=0;r<qa.length&&a!==0&&a<qa[r].priority;r++);qa.splice(r,0,e),r===0&&p_(e)}};var v_=t.version;if(v_!=="19.1.1")throw Error(s(527,v_,"19.1.1"));q.findDOMNode=function(e){var a=e._reactInternals;if(a===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=p(a),e=e!==null?d(e):null,e=e===null?null:e.stateNode,e};var JT={bundleType:0,version:"19.1.1",rendererPackageName:"react-dom",currentDispatcherRef:B,reconcilerVersion:"19.1.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var ju=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!ju.isDisabled&&ju.supportsFiber)try{ct=ju.inject(JT),gt=ju}catch{}}return il.createRoot=function(e,a){if(!o(e))throw Error(s(299));var r=!1,l="",f=Pv,m=Nv,M=Ov,b=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(l=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(m=a.onCaughtError),a.onRecoverableError!==void 0&&(M=a.onRecoverableError),a.unstable_transitionCallbacks!==void 0&&(b=a.unstable_transitionCallbacks)),a=o_(e,1,!1,null,null,r,l,f,m,M,b,null),e[Li]=a.current,wh(e),new Yh(a)},il.hydrateRoot=function(e,a,r){if(!o(e))throw Error(s(299));var l=!1,f="",m=Pv,M=Nv,b=Ov,I=null,J=null;return r!=null&&(r.unstable_strictMode===!0&&(l=!0),r.identifierPrefix!==void 0&&(f=r.identifierPrefix),r.onUncaughtError!==void 0&&(m=r.onUncaughtError),r.onCaughtError!==void 0&&(M=r.onCaughtError),r.onRecoverableError!==void 0&&(b=r.onRecoverableError),r.unstable_transitionCallbacks!==void 0&&(I=r.unstable_transitionCallbacks),r.formState!==void 0&&(J=r.formState)),a=o_(e,1,!0,a,r??null,l,f,m,M,b,I,J),a.context=l_(null),r=a.current,l=ni(),l=se(l),f=Ca(l),f.callback=null,wa(r,f,l),r=l,a.current.lanes=r,Bt(a,r),Fi(a),e[Li]=a.current,wh(e),new Yu(a)},il.version="19.1.1",il}var R_;function lb(){if(R_)return Zh.exports;R_=1;function i(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(i)}catch(t){console.error(t)}}return i(),Zh.exports=ob(),Zh.exports}var ub=lb();const cb=Vx(ub),fb=({children:i,onClick:t,width:n=200,height:s=80,borderRadius:o=40,borderWidth:u=.05,brightness:c=30,opacity:h=.75,blur:p=15,displace:d=.3,backgroundOpacity:g=.1,saturation:v=1.2,distortionScale:_=-60,redOffset:x=2,greenOffset:E=4,blueOffset:A=6,xChannel:S="R",yChannel:y="G",mixBlendMode:N="difference",className:U="",style:w={},...P})=>{const F=Ft.useId().replace(/:/g,"-"),z=`glass-filter-${F}`,G=`red-grad-${F}`,D=`blue-grad-${F}`,C=Ft.useRef(null),H=Ft.useRef(null),$=Ft.useRef(null),lt=Ft.useRef(null),ht=Ft.useRef(null),ot=Ft.useRef(null),B=()=>{const L=C.current?.getBoundingClientRect(),Z=L?.width||(typeof n=="number"?n:400),pt=L?.height||(typeof s=="number"?s:200),xt=Math.min(Z,pt)*(u*.5),wt=`
      <svg viewBox="0 0 ${Z} ${pt}" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="${G}" x1="100%" y1="0%" x2="0%" y2="0%">
            <stop offset="0%" stop-color="#0000"/>
            <stop offset="100%" stop-color="red"/>
          </linearGradient>
          <linearGradient id="${D}" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stop-color="#0000"/>
            <stop offset="100%" stop-color="blue"/>
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="${Z}" height="${pt}" fill="black"></rect>
        <rect x="0" y="0" width="${Z}" height="${pt}" rx="${o}" fill="url(#${G})" />
        <rect x="0" y="0" width="${Z}" height="${pt}" rx="${o}" fill="url(#${D})" style="mix-blend-mode: ${N}" />
        <rect x="${xt}" y="${xt}" width="${Z-xt*2}" height="${pt-xt*2}" rx="${o}" fill="hsl(0 0% ${c}% / ${h})" style="filter:blur(${p}px)" />
      </svg>
    `;return`data:image/svg+xml,${encodeURIComponent(wt)}`},q=()=>{H.current&&H.current.setAttribute("href",B())};Ft.useEffect(()=>{q(),[{ref:$,offset:x},{ref:lt,offset:E},{ref:ht,offset:A}].forEach(({ref:L,offset:Z})=>{L.current&&(L.current.setAttribute("scale",(_+Z).toString()),L.current.setAttribute("xChannelSelector",S),L.current.setAttribute("yChannelSelector",y))}),ot.current&&ot.current.setAttribute("stdDeviation",d.toString())},[n,s,o,u,c,h,p,d,_,x,E,A,S,y,N]),Ft.useEffect(()=>{if(!C.current)return;const L=new ResizeObserver(()=>setTimeout(q,0));return L.observe(C.current),()=>L.disconnect()},[]),Ft.useEffect(()=>{setTimeout(q,0)},[n,s]);const W=()=>{const L=/Safari/.test(navigator.userAgent)&&!/Chrome/.test(navigator.userAgent),Z=/Firefox/.test(navigator.userAgent);if(L||Z)return!1;const pt=document.createElement("div");return pt.style.backdropFilter=`url(#${z})`,pt.style.backdropFilter!==""},mt={...w,width:typeof n=="number"?`${n}px`:n,height:typeof s=="number"?`${s}px`:s,borderRadius:`${o}px`,"--glass-frost":g,"--glass-saturation":v,"--filter-id":`url(#${z})`};return oe.jsxs("div",{ref:C,onClick:t,className:`glass-surface ${W()?"glass-surface--svg":"glass-surface--fallback"} ${U}`,style:{...mt,display:"block",textAlign:"initial"},...P,children:[oe.jsx("svg",{className:"glass-surface__filter",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:oe.jsx("defs",{children:oe.jsxs("filter",{id:z,colorInterpolationFilters:"sRGB",x:"0%",y:"0%",width:"100%",height:"100%",children:[oe.jsx("feImage",{ref:H,x:"0",y:"0",width:"100%",height:"100%",preserveAspectRatio:"none",result:"map"}),oe.jsx("feDisplacementMap",{ref:$,in:"SourceGraphic",in2:"map",id:"redchannel",result:"dispRed"}),oe.jsx("feColorMatrix",{in:"dispRed",type:"matrix",values:`1 0 0 0 0
                      0 0 0 0 0
                      0 0 0 0 0
                      0 0 0 1 0`,result:"red"}),oe.jsx("feDisplacementMap",{ref:lt,in:"SourceGraphic",in2:"map",id:"greenchannel",result:"dispGreen"}),oe.jsx("feColorMatrix",{in:"dispGreen",type:"matrix",values:`0 0 0 0 0
                      0 1 0 0 0
                      0 0 0 0 0
                      0 0 0 1 0`,result:"green"}),oe.jsx("feDisplacementMap",{ref:ht,in:"SourceGraphic",in2:"map",id:"bluechannel",result:"dispBlue"}),oe.jsx("feColorMatrix",{in:"dispBlue",type:"matrix",values:`0 0 0 0 0
                      0 0 0 0 0
                      0 0 1 0 0
                      0 0 0 1 0`,result:"blue"}),oe.jsx("feBlend",{in:"red",in2:"green",mode:"screen",result:"rg"}),oe.jsx("feBlend",{in:"rg",in2:"blue",mode:"screen",result:"output"}),oe.jsx("feGaussianBlur",{ref:ot,in:"output",stdDeviation:"0.7"})]})})}),oe.jsx("div",{className:"glass-surface__content",children:i})]})};/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const am="180",hb=0,C_=1,db=2,Gx=1,pb=2,da=3,is=0,Zn=1,pa=2,es=0,jr=1,w_=2,D_=3,U_=4,mb=5,Ps=100,gb=101,vb=102,_b=103,yb=104,xb=200,Sb=201,Mb=202,Eb=203,Yd=204,jd=205,Tb=206,bb=207,Ab=208,Rb=209,Cb=210,wb=211,Db=212,Ub=213,Lb=214,Kd=0,Zd=1,Qd=2,Qr=3,Jd=4,$d=5,tp=6,ep=7,kx=0,Pb=1,Nb=2,ns=0,Ob=1,Bb=2,Ib=3,Fb=4,zb=5,Vb=6,Hb=7,Xx=300,Jr=301,$r=302,np=303,ip=304,Fc=306,ap=1e3,Os=1001,sp=1002,yi=1003,Gb=1004,Ku=1005,Vi=1006,td=1007,Bs=1008,va=1009,qx=1010,Wx=1011,yl=1012,sm=1013,Gs=1014,ma=1015,Dl=1016,rm=1017,om=1018,xl=1020,Yx=35902,jx=35899,Kx=1021,Zx=1022,Ui=1023,Sl=1026,Ml=1027,Qx=1028,lm=1029,Jx=1030,um=1031,cm=1033,Sc=33776,Mc=33777,Ec=33778,Tc=33779,rp=35840,op=35841,lp=35842,up=35843,cp=36196,fp=37492,hp=37496,dp=37808,pp=37809,mp=37810,gp=37811,vp=37812,_p=37813,yp=37814,xp=37815,Sp=37816,Mp=37817,Ep=37818,Tp=37819,bp=37820,Ap=37821,Rp=36492,Cp=36494,wp=36495,Dp=36283,Up=36284,Lp=36285,Pp=36286,kb=3200,Xb=3201,qb=0,Wb=1,ts="",vi="srgb",to="srgb-linear",Dc="linear",Be="srgb",Rr=7680,L_=519,Yb=512,jb=513,Kb=514,$x=515,Zb=516,Qb=517,Jb=518,$b=519,P_=35044,N_="300 es",Hi=2e3,Uc=2001;class io{addEventListener(t,n){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(n)===-1&&s[t].push(n)}hasEventListener(t,n){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(n)!==-1}removeEventListener(t,n){const s=this._listeners;if(s===void 0)return;const o=s[t];if(o!==void 0){const u=o.indexOf(n);u!==-1&&o.splice(u,1)}}dispatchEvent(t){const n=this._listeners;if(n===void 0)return;const s=n[t.type];if(s!==void 0){t.target=this;const o=s.slice(0);for(let u=0,c=o.length;u<c;u++)o[u].call(this,t);t.target=null}}}const On=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ed=Math.PI/180,Np=180/Math.PI;function Ul(){const i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(On[i&255]+On[i>>8&255]+On[i>>16&255]+On[i>>24&255]+"-"+On[t&255]+On[t>>8&255]+"-"+On[t>>16&15|64]+On[t>>24&255]+"-"+On[n&63|128]+On[n>>8&255]+"-"+On[n>>16&255]+On[n>>24&255]+On[s&255]+On[s>>8&255]+On[s>>16&255]+On[s>>24&255]).toLowerCase()}function Se(i,t,n){return Math.max(t,Math.min(n,i))}function tA(i,t){return(i%t+t)%t}function nd(i,t,n){return(1-n)*i+n*t}function al(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function jn(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}class Fe{constructor(t=0,n=0){Fe.prototype.isVector2=!0,this.x=t,this.y=n}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,n){return this.x=t,this.y=n,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const n=this.x,s=this.y,o=t.elements;return this.x=o[0]*n+o[3]*s+o[6],this.y=o[1]*n+o[4]*s+o[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,n){return this.x=Se(this.x,t.x,n.x),this.y=Se(this.y,t.y,n.y),this}clampScalar(t,n){return this.x=Se(this.x,t,n),this.y=Se(this.y,t,n),this}clampLength(t,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Se(s,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const s=this.dot(t)/n;return Math.acos(Se(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,s=this.y-t.y;return n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this}rotateAround(t,n){const s=Math.cos(n),o=Math.sin(n),u=this.x-t.x,c=this.y-t.y;return this.x=u*s-c*o+t.x,this.y=u*o+c*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ll{constructor(t=0,n=0,s=0,o=1){this.isQuaternion=!0,this._x=t,this._y=n,this._z=s,this._w=o}static slerpFlat(t,n,s,o,u,c,h){let p=s[o+0],d=s[o+1],g=s[o+2],v=s[o+3];const _=u[c+0],x=u[c+1],E=u[c+2],A=u[c+3];if(h===0){t[n+0]=p,t[n+1]=d,t[n+2]=g,t[n+3]=v;return}if(h===1){t[n+0]=_,t[n+1]=x,t[n+2]=E,t[n+3]=A;return}if(v!==A||p!==_||d!==x||g!==E){let S=1-h;const y=p*_+d*x+g*E+v*A,N=y>=0?1:-1,U=1-y*y;if(U>Number.EPSILON){const P=Math.sqrt(U),F=Math.atan2(P,y*N);S=Math.sin(S*F)/P,h=Math.sin(h*F)/P}const w=h*N;if(p=p*S+_*w,d=d*S+x*w,g=g*S+E*w,v=v*S+A*w,S===1-h){const P=1/Math.sqrt(p*p+d*d+g*g+v*v);p*=P,d*=P,g*=P,v*=P}}t[n]=p,t[n+1]=d,t[n+2]=g,t[n+3]=v}static multiplyQuaternionsFlat(t,n,s,o,u,c){const h=s[o],p=s[o+1],d=s[o+2],g=s[o+3],v=u[c],_=u[c+1],x=u[c+2],E=u[c+3];return t[n]=h*E+g*v+p*x-d*_,t[n+1]=p*E+g*_+d*v-h*x,t[n+2]=d*E+g*x+h*_-p*v,t[n+3]=g*E-h*v-p*_-d*x,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,n,s,o){return this._x=t,this._y=n,this._z=s,this._w=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,n=!0){const s=t._x,o=t._y,u=t._z,c=t._order,h=Math.cos,p=Math.sin,d=h(s/2),g=h(o/2),v=h(u/2),_=p(s/2),x=p(o/2),E=p(u/2);switch(c){case"XYZ":this._x=_*g*v+d*x*E,this._y=d*x*v-_*g*E,this._z=d*g*E+_*x*v,this._w=d*g*v-_*x*E;break;case"YXZ":this._x=_*g*v+d*x*E,this._y=d*x*v-_*g*E,this._z=d*g*E-_*x*v,this._w=d*g*v+_*x*E;break;case"ZXY":this._x=_*g*v-d*x*E,this._y=d*x*v+_*g*E,this._z=d*g*E+_*x*v,this._w=d*g*v-_*x*E;break;case"ZYX":this._x=_*g*v-d*x*E,this._y=d*x*v+_*g*E,this._z=d*g*E-_*x*v,this._w=d*g*v+_*x*E;break;case"YZX":this._x=_*g*v+d*x*E,this._y=d*x*v+_*g*E,this._z=d*g*E-_*x*v,this._w=d*g*v-_*x*E;break;case"XZY":this._x=_*g*v-d*x*E,this._y=d*x*v-_*g*E,this._z=d*g*E+_*x*v,this._w=d*g*v+_*x*E;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+c)}return n===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,n){const s=n/2,o=Math.sin(s);return this._x=t.x*o,this._y=t.y*o,this._z=t.z*o,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const n=t.elements,s=n[0],o=n[4],u=n[8],c=n[1],h=n[5],p=n[9],d=n[2],g=n[6],v=n[10],_=s+h+v;if(_>0){const x=.5/Math.sqrt(_+1);this._w=.25/x,this._x=(g-p)*x,this._y=(u-d)*x,this._z=(c-o)*x}else if(s>h&&s>v){const x=2*Math.sqrt(1+s-h-v);this._w=(g-p)/x,this._x=.25*x,this._y=(o+c)/x,this._z=(u+d)/x}else if(h>v){const x=2*Math.sqrt(1+h-s-v);this._w=(u-d)/x,this._x=(o+c)/x,this._y=.25*x,this._z=(p+g)/x}else{const x=2*Math.sqrt(1+v-s-h);this._w=(c-o)/x,this._x=(u+d)/x,this._y=(p+g)/x,this._z=.25*x}return this._onChangeCallback(),this}setFromUnitVectors(t,n){let s=t.dot(n)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*n.z-t.z*n.y,this._y=t.z*n.x-t.x*n.z,this._z=t.x*n.y-t.y*n.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Se(this.dot(t),-1,1)))}rotateTowards(t,n){const s=this.angleTo(t);if(s===0)return this;const o=Math.min(1,n/s);return this.slerp(t,o),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,n){const s=t._x,o=t._y,u=t._z,c=t._w,h=n._x,p=n._y,d=n._z,g=n._w;return this._x=s*g+c*h+o*d-u*p,this._y=o*g+c*p+u*h-s*d,this._z=u*g+c*d+s*p-o*h,this._w=c*g-s*h-o*p-u*d,this._onChangeCallback(),this}slerp(t,n){if(n===0)return this;if(n===1)return this.copy(t);const s=this._x,o=this._y,u=this._z,c=this._w;let h=c*t._w+s*t._x+o*t._y+u*t._z;if(h<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,h=-h):this.copy(t),h>=1)return this._w=c,this._x=s,this._y=o,this._z=u,this;const p=1-h*h;if(p<=Number.EPSILON){const x=1-n;return this._w=x*c+n*this._w,this._x=x*s+n*this._x,this._y=x*o+n*this._y,this._z=x*u+n*this._z,this.normalize(),this}const d=Math.sqrt(p),g=Math.atan2(d,h),v=Math.sin((1-n)*g)/d,_=Math.sin(n*g)/d;return this._w=c*v+this._w*_,this._x=s*v+this._x*_,this._y=o*v+this._y*_,this._z=u*v+this._z*_,this._onChangeCallback(),this}slerpQuaternions(t,n,s){return this.copy(t).slerp(n,s)}random(){const t=2*Math.PI*Math.random(),n=2*Math.PI*Math.random(),s=Math.random(),o=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(o*Math.sin(t),o*Math.cos(t),u*Math.sin(n),u*Math.cos(n))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,n=0){return this._x=t[n],this._y=t[n+1],this._z=t[n+2],this._w=t[n+3],this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._w,t}fromBufferAttribute(t,n){return this._x=t.getX(n),this._y=t.getY(n),this._z=t.getZ(n),this._w=t.getW(n),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class rt{constructor(t=0,n=0,s=0){rt.prototype.isVector3=!0,this.x=t,this.y=n,this.z=s}set(t,n,s){return s===void 0&&(s=this.z),this.x=t,this.y=n,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,n){return this.x=t.x*n.x,this.y=t.y*n.y,this.z=t.z*n.z,this}applyEuler(t){return this.applyQuaternion(O_.setFromEuler(t))}applyAxisAngle(t,n){return this.applyQuaternion(O_.setFromAxisAngle(t,n))}applyMatrix3(t){const n=this.x,s=this.y,o=this.z,u=t.elements;return this.x=u[0]*n+u[3]*s+u[6]*o,this.y=u[1]*n+u[4]*s+u[7]*o,this.z=u[2]*n+u[5]*s+u[8]*o,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const n=this.x,s=this.y,o=this.z,u=t.elements,c=1/(u[3]*n+u[7]*s+u[11]*o+u[15]);return this.x=(u[0]*n+u[4]*s+u[8]*o+u[12])*c,this.y=(u[1]*n+u[5]*s+u[9]*o+u[13])*c,this.z=(u[2]*n+u[6]*s+u[10]*o+u[14])*c,this}applyQuaternion(t){const n=this.x,s=this.y,o=this.z,u=t.x,c=t.y,h=t.z,p=t.w,d=2*(c*o-h*s),g=2*(h*n-u*o),v=2*(u*s-c*n);return this.x=n+p*d+c*v-h*g,this.y=s+p*g+h*d-u*v,this.z=o+p*v+u*g-c*d,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const n=this.x,s=this.y,o=this.z,u=t.elements;return this.x=u[0]*n+u[4]*s+u[8]*o,this.y=u[1]*n+u[5]*s+u[9]*o,this.z=u[2]*n+u[6]*s+u[10]*o,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,n){return this.x=Se(this.x,t.x,n.x),this.y=Se(this.y,t.y,n.y),this.z=Se(this.z,t.z,n.z),this}clampScalar(t,n){return this.x=Se(this.x,t,n),this.y=Se(this.y,t,n),this.z=Se(this.z,t,n),this}clampLength(t,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Se(s,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this.z=t.z+(n.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,n){const s=t.x,o=t.y,u=t.z,c=n.x,h=n.y,p=n.z;return this.x=o*p-u*h,this.y=u*c-s*p,this.z=s*h-o*c,this}projectOnVector(t){const n=t.lengthSq();if(n===0)return this.set(0,0,0);const s=t.dot(this)/n;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return id.copy(this).projectOnVector(t),this.sub(id)}reflect(t){return this.sub(id.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const n=Math.sqrt(this.lengthSq()*t.lengthSq());if(n===0)return Math.PI/2;const s=this.dot(t)/n;return Math.acos(Se(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const n=this.x-t.x,s=this.y-t.y,o=this.z-t.z;return n*n+s*s+o*o}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,n,s){const o=Math.sin(n)*t;return this.x=o*Math.sin(s),this.y=Math.cos(n)*t,this.z=o*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,n,s){return this.x=t*Math.sin(n),this.y=s,this.z=t*Math.cos(n),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this}setFromMatrixScale(t){const n=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),o=this.setFromMatrixColumn(t,2).length();return this.x=n,this.y=s,this.z=o,this}setFromMatrixColumn(t,n){return this.fromArray(t.elements,n*4)}setFromMatrix3Column(t,n){return this.fromArray(t.elements,n*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,n=Math.random()*2-1,s=Math.sqrt(1-n*n);return this.x=s*Math.cos(t),this.y=n,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const id=new rt,O_=new Ll;class fe{constructor(t,n,s,o,u,c,h,p,d){fe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,n,s,o,u,c,h,p,d)}set(t,n,s,o,u,c,h,p,d){const g=this.elements;return g[0]=t,g[1]=o,g[2]=h,g[3]=n,g[4]=u,g[5]=p,g[6]=s,g[7]=c,g[8]=d,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const n=this.elements,s=t.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],this}extractBasis(t,n,s){return t.setFromMatrix3Column(this,0),n.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const n=t.elements;return this.set(n[0],n[4],n[8],n[1],n[5],n[9],n[2],n[6],n[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const s=t.elements,o=n.elements,u=this.elements,c=s[0],h=s[3],p=s[6],d=s[1],g=s[4],v=s[7],_=s[2],x=s[5],E=s[8],A=o[0],S=o[3],y=o[6],N=o[1],U=o[4],w=o[7],P=o[2],F=o[5],z=o[8];return u[0]=c*A+h*N+p*P,u[3]=c*S+h*U+p*F,u[6]=c*y+h*w+p*z,u[1]=d*A+g*N+v*P,u[4]=d*S+g*U+v*F,u[7]=d*y+g*w+v*z,u[2]=_*A+x*N+E*P,u[5]=_*S+x*U+E*F,u[8]=_*y+x*w+E*z,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[3]*=t,n[6]*=t,n[1]*=t,n[4]*=t,n[7]*=t,n[2]*=t,n[5]*=t,n[8]*=t,this}determinant(){const t=this.elements,n=t[0],s=t[1],o=t[2],u=t[3],c=t[4],h=t[5],p=t[6],d=t[7],g=t[8];return n*c*g-n*h*d-s*u*g+s*h*p+o*u*d-o*c*p}invert(){const t=this.elements,n=t[0],s=t[1],o=t[2],u=t[3],c=t[4],h=t[5],p=t[6],d=t[7],g=t[8],v=g*c-h*d,_=h*p-g*u,x=d*u-c*p,E=n*v+s*_+o*x;if(E===0)return this.set(0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=v*A,t[1]=(o*d-g*s)*A,t[2]=(h*s-o*c)*A,t[3]=_*A,t[4]=(g*n-o*p)*A,t[5]=(o*u-h*n)*A,t[6]=x*A,t[7]=(s*p-d*n)*A,t[8]=(c*n-s*u)*A,this}transpose(){let t;const n=this.elements;return t=n[1],n[1]=n[3],n[3]=t,t=n[2],n[2]=n[6],n[6]=t,t=n[5],n[5]=n[7],n[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const n=this.elements;return t[0]=n[0],t[1]=n[3],t[2]=n[6],t[3]=n[1],t[4]=n[4],t[5]=n[7],t[6]=n[2],t[7]=n[5],t[8]=n[8],this}setUvTransform(t,n,s,o,u,c,h){const p=Math.cos(u),d=Math.sin(u);return this.set(s*p,s*d,-s*(p*c+d*h)+c+t,-o*d,o*p,-o*(-d*c+p*h)+h+n,0,0,1),this}scale(t,n){return this.premultiply(ad.makeScale(t,n)),this}rotate(t){return this.premultiply(ad.makeRotation(-t)),this}translate(t,n){return this.premultiply(ad.makeTranslation(t,n)),this}makeTranslation(t,n){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,n,0,0,1),this}makeRotation(t){const n=Math.cos(t),s=Math.sin(t);return this.set(n,-s,0,s,n,0,0,0,1),this}makeScale(t,n){return this.set(t,0,0,0,n,0,0,0,1),this}equals(t){const n=this.elements,s=t.elements;for(let o=0;o<9;o++)if(n[o]!==s[o])return!1;return!0}fromArray(t,n=0){for(let s=0;s<9;s++)this.elements[s]=t[s+n];return this}toArray(t=[],n=0){const s=this.elements;return t[n]=s[0],t[n+1]=s[1],t[n+2]=s[2],t[n+3]=s[3],t[n+4]=s[4],t[n+5]=s[5],t[n+6]=s[6],t[n+7]=s[7],t[n+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const ad=new fe;function tS(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Lc(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function eA(){const i=Lc("canvas");return i.style.display="block",i}const B_={};function El(i){i in B_||(B_[i]=!0,console.warn(i))}function nA(i,t,n){return new Promise(function(s,o){function u(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:o();break;case i.TIMEOUT_EXPIRED:setTimeout(u,n);break;default:s()}}setTimeout(u,n)})}const I_=new fe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),F_=new fe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function iA(){const i={enabled:!0,workingColorSpace:to,spaces:{},convert:function(o,u,c){return this.enabled===!1||u===c||!u||!c||(this.spaces[u].transfer===Be&&(o.r=ga(o.r),o.g=ga(o.g),o.b=ga(o.b)),this.spaces[u].primaries!==this.spaces[c].primaries&&(o.applyMatrix3(this.spaces[u].toXYZ),o.applyMatrix3(this.spaces[c].fromXYZ)),this.spaces[c].transfer===Be&&(o.r=Kr(o.r),o.g=Kr(o.g),o.b=Kr(o.b))),o},workingToColorSpace:function(o,u){return this.convert(o,this.workingColorSpace,u)},colorSpaceToWorking:function(o,u){return this.convert(o,u,this.workingColorSpace)},getPrimaries:function(o){return this.spaces[o].primaries},getTransfer:function(o){return o===ts?Dc:this.spaces[o].transfer},getToneMappingMode:function(o){return this.spaces[o].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(o,u=this.workingColorSpace){return o.fromArray(this.spaces[u].luminanceCoefficients)},define:function(o){Object.assign(this.spaces,o)},_getMatrix:function(o,u,c){return o.copy(this.spaces[u].toXYZ).multiply(this.spaces[c].fromXYZ)},_getDrawingBufferColorSpace:function(o){return this.spaces[o].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(o=this.workingColorSpace){return this.spaces[o].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(o,u){return El("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(o,u)},toWorkingColorSpace:function(o,u){return El("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(o,u)}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],s=[.3127,.329];return i.define({[to]:{primaries:t,whitePoint:s,transfer:Dc,toXYZ:I_,fromXYZ:F_,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vi},outputColorSpaceConfig:{drawingBufferColorSpace:vi}},[vi]:{primaries:t,whitePoint:s,transfer:Be,toXYZ:I_,fromXYZ:F_,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vi}}}),i}const Ae=iA();function ga(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Kr(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}let Cr;class aA{static getDataURL(t,n="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{Cr===void 0&&(Cr=Lc("canvas")),Cr.width=t.width,Cr.height=t.height;const o=Cr.getContext("2d");t instanceof ImageData?o.putImageData(t,0,0):o.drawImage(t,0,0,t.width,t.height),s=Cr}return s.toDataURL(n)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const n=Lc("canvas");n.width=t.width,n.height=t.height;const s=n.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const o=s.getImageData(0,0,t.width,t.height),u=o.data;for(let c=0;c<u.length;c++)u[c]=ga(u[c]/255)*255;return s.putImageData(o,0,0),n}else if(t.data){const n=t.data.slice(0);for(let s=0;s<n.length;s++)n instanceof Uint8Array||n instanceof Uint8ClampedArray?n[s]=Math.floor(ga(n[s]/255)*255):n[s]=ga(n[s]);return{data:n,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let sA=0;class fm{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:sA++}),this.uuid=Ul(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const n=this.data;return typeof HTMLVideoElement<"u"&&n instanceof HTMLVideoElement?t.set(n.videoWidth,n.videoHeight,0):n instanceof VideoFrame?t.set(n.displayHeight,n.displayWidth,0):n!==null?t.set(n.width,n.height,n.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},o=this.data;if(o!==null){let u;if(Array.isArray(o)){u=[];for(let c=0,h=o.length;c<h;c++)o[c].isDataTexture?u.push(sd(o[c].image)):u.push(sd(o[c]))}else u=sd(o);s.url=u}return n||(t.images[this.uuid]=s),s}}function sd(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?aA.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let rA=0;const rd=new rt;class Gn extends io{constructor(t=Gn.DEFAULT_IMAGE,n=Gn.DEFAULT_MAPPING,s=Os,o=Os,u=Vi,c=Bs,h=Ui,p=va,d=Gn.DEFAULT_ANISOTROPY,g=ts){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rA++}),this.uuid=Ul(),this.name="",this.source=new fm(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=s,this.wrapT=o,this.magFilter=u,this.minFilter=c,this.anisotropy=d,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new fe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=g,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(rd).x}get height(){return this.source.getSize(rd).y}get depth(){return this.source.getSize(rd).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const n in t){const s=t[n];if(s===void 0){console.warn(`THREE.Texture.setValues(): parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Texture.setValues(): property '${n}' does not exist.`);continue}o&&s&&o.isVector2&&s.isVector2||o&&s&&o.isVector3&&s.isVector3||o&&s&&o.isMatrix3&&s.isMatrix3?o.copy(s):this[n]=s}}toJSON(t){const n=t===void 0||typeof t=="string";if(!n&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),n||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Xx)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ap:t.x=t.x-Math.floor(t.x);break;case Os:t.x=t.x<0?0:1;break;case sp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ap:t.y=t.y-Math.floor(t.y);break;case Os:t.y=t.y<0?0:1;break;case sp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Gn.DEFAULT_IMAGE=null;Gn.DEFAULT_MAPPING=Xx;Gn.DEFAULT_ANISOTROPY=1;class rn{constructor(t=0,n=0,s=0,o=1){rn.prototype.isVector4=!0,this.x=t,this.y=n,this.z=s,this.w=o}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,n,s,o){return this.x=t,this.y=n,this.z=s,this.w=o,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,n){switch(t){case 0:this.x=n;break;case 1:this.y=n;break;case 2:this.z=n;break;case 3:this.w=n;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,n){return this.x=t.x+n.x,this.y=t.y+n.y,this.z=t.z+n.z,this.w=t.w+n.w,this}addScaledVector(t,n){return this.x+=t.x*n,this.y+=t.y*n,this.z+=t.z*n,this.w+=t.w*n,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,n){return this.x=t.x-n.x,this.y=t.y-n.y,this.z=t.z-n.z,this.w=t.w-n.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const n=this.x,s=this.y,o=this.z,u=this.w,c=t.elements;return this.x=c[0]*n+c[4]*s+c[8]*o+c[12]*u,this.y=c[1]*n+c[5]*s+c[9]*o+c[13]*u,this.z=c[2]*n+c[6]*s+c[10]*o+c[14]*u,this.w=c[3]*n+c[7]*s+c[11]*o+c[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const n=Math.sqrt(1-t.w*t.w);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/n,this.y=t.y/n,this.z=t.z/n),this}setAxisAngleFromRotationMatrix(t){let n,s,o,u;const p=t.elements,d=p[0],g=p[4],v=p[8],_=p[1],x=p[5],E=p[9],A=p[2],S=p[6],y=p[10];if(Math.abs(g-_)<.01&&Math.abs(v-A)<.01&&Math.abs(E-S)<.01){if(Math.abs(g+_)<.1&&Math.abs(v+A)<.1&&Math.abs(E+S)<.1&&Math.abs(d+x+y-3)<.1)return this.set(1,0,0,0),this;n=Math.PI;const U=(d+1)/2,w=(x+1)/2,P=(y+1)/2,F=(g+_)/4,z=(v+A)/4,G=(E+S)/4;return U>w&&U>P?U<.01?(s=0,o=.707106781,u=.707106781):(s=Math.sqrt(U),o=F/s,u=z/s):w>P?w<.01?(s=.707106781,o=0,u=.707106781):(o=Math.sqrt(w),s=F/o,u=G/o):P<.01?(s=.707106781,o=.707106781,u=0):(u=Math.sqrt(P),s=z/u,o=G/u),this.set(s,o,u,n),this}let N=Math.sqrt((S-E)*(S-E)+(v-A)*(v-A)+(_-g)*(_-g));return Math.abs(N)<.001&&(N=1),this.x=(S-E)/N,this.y=(v-A)/N,this.z=(_-g)/N,this.w=Math.acos((d+x+y-1)/2),this}setFromMatrixPosition(t){const n=t.elements;return this.x=n[12],this.y=n[13],this.z=n[14],this.w=n[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,n){return this.x=Se(this.x,t.x,n.x),this.y=Se(this.y,t.y,n.y),this.z=Se(this.z,t.z,n.z),this.w=Se(this.w,t.w,n.w),this}clampScalar(t,n){return this.x=Se(this.x,t,n),this.y=Se(this.y,t,n),this.z=Se(this.z,t,n),this.w=Se(this.w,t,n),this}clampLength(t,n){const s=this.length();return this.divideScalar(s||1).multiplyScalar(Se(s,t,n))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,n){return this.x+=(t.x-this.x)*n,this.y+=(t.y-this.y)*n,this.z+=(t.z-this.z)*n,this.w+=(t.w-this.w)*n,this}lerpVectors(t,n,s){return this.x=t.x+(n.x-t.x)*s,this.y=t.y+(n.y-t.y)*s,this.z=t.z+(n.z-t.z)*s,this.w=t.w+(n.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,n=0){return this.x=t[n],this.y=t[n+1],this.z=t[n+2],this.w=t[n+3],this}toArray(t=[],n=0){return t[n]=this.x,t[n+1]=this.y,t[n+2]=this.z,t[n+3]=this.w,t}fromBufferAttribute(t,n){return this.x=t.getX(n),this.y=t.getY(n),this.z=t.getZ(n),this.w=t.getW(n),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class oA extends io{constructor(t=1,n=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Vi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},s),this.isRenderTarget=!0,this.width=t,this.height=n,this.depth=s.depth,this.scissor=new rn(0,0,t,n),this.scissorTest=!1,this.viewport=new rn(0,0,t,n);const o={width:t,height:n,depth:s.depth},u=new Gn(o);this.textures=[];const c=s.count;for(let h=0;h<c;h++)this.textures[h]=u.clone(),this.textures[h].isRenderTargetTexture=!0,this.textures[h].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview}_setTextureOptions(t={}){const n={minFilter:Vi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(n.mapping=t.mapping),t.wrapS!==void 0&&(n.wrapS=t.wrapS),t.wrapT!==void 0&&(n.wrapT=t.wrapT),t.wrapR!==void 0&&(n.wrapR=t.wrapR),t.magFilter!==void 0&&(n.magFilter=t.magFilter),t.minFilter!==void 0&&(n.minFilter=t.minFilter),t.format!==void 0&&(n.format=t.format),t.type!==void 0&&(n.type=t.type),t.anisotropy!==void 0&&(n.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(n.colorSpace=t.colorSpace),t.flipY!==void 0&&(n.flipY=t.flipY),t.generateMipmaps!==void 0&&(n.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(n.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(n)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,n,s=1){if(this.width!==t||this.height!==n||this.depth!==s){this.width=t,this.height=n,this.depth=s;for(let o=0,u=this.textures.length;o<u;o++)this.textures[o].image.width=t,this.textures[o].image.height=n,this.textures[o].image.depth=s,this.textures[o].isArrayTexture=this.textures[o].image.depth>1;this.dispose()}this.viewport.set(0,0,t,n),this.scissor.set(0,0,t,n)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++){this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0,this.textures[n].renderTarget=this;const o=Object.assign({},t.textures[n].image);this.textures[n].source=new fm(o)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ks extends oA{constructor(t=1,n=1,s={}){super(t,n,s),this.isWebGLRenderTarget=!0}}class eS extends Gn{constructor(t=null,n=1,s=1,o=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:n,height:s,depth:o},this.magFilter=yi,this.minFilter=yi,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class lA extends Gn{constructor(t=null,n=1,s=1,o=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:n,height:s,depth:o},this.magFilter=yi,this.minFilter=yi,this.wrapR=Os,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Pl{constructor(t=new rt(1/0,1/0,1/0),n=new rt(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=n}set(t,n){return this.min.copy(t),this.max.copy(n),this}setFromArray(t){this.makeEmpty();for(let n=0,s=t.length;n<s;n+=3)this.expandByPoint(Ai.fromArray(t,n));return this}setFromBufferAttribute(t){this.makeEmpty();for(let n=0,s=t.count;n<s;n++)this.expandByPoint(Ai.fromBufferAttribute(t,n));return this}setFromPoints(t){this.makeEmpty();for(let n=0,s=t.length;n<s;n++)this.expandByPoint(t[n]);return this}setFromCenterAndSize(t,n){const s=Ai.copy(n).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,n=!1){return this.makeEmpty(),this.expandByObject(t,n)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,n=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const u=s.getAttribute("position");if(n===!0&&u!==void 0&&t.isInstancedMesh!==!0)for(let c=0,h=u.count;c<h;c++)t.isMesh===!0?t.getVertexPosition(c,Ai):Ai.fromBufferAttribute(u,c),Ai.applyMatrix4(t.matrixWorld),this.expandByPoint(Ai);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Zu.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),Zu.copy(s.boundingBox)),Zu.applyMatrix4(t.matrixWorld),this.union(Zu)}const o=t.children;for(let u=0,c=o.length;u<c;u++)this.expandByObject(o[u],n);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,n){return n.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ai),Ai.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let n,s;return t.normal.x>0?(n=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(n=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(n+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(n+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(n+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(n+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),n<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(sl),Qu.subVectors(this.max,sl),wr.subVectors(t.a,sl),Dr.subVectors(t.b,sl),Ur.subVectors(t.c,sl),Ya.subVectors(Dr,wr),ja.subVectors(Ur,Dr),Es.subVectors(wr,Ur);let n=[0,-Ya.z,Ya.y,0,-ja.z,ja.y,0,-Es.z,Es.y,Ya.z,0,-Ya.x,ja.z,0,-ja.x,Es.z,0,-Es.x,-Ya.y,Ya.x,0,-ja.y,ja.x,0,-Es.y,Es.x,0];return!od(n,wr,Dr,Ur,Qu)||(n=[1,0,0,0,1,0,0,0,1],!od(n,wr,Dr,Ur,Qu))?!1:(Ju.crossVectors(Ya,ja),n=[Ju.x,Ju.y,Ju.z],od(n,wr,Dr,Ur,Qu))}clampPoint(t,n){return n.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ai).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ai).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(la[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),la[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),la[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),la[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),la[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),la[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),la[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),la[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(la),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const la=[new rt,new rt,new rt,new rt,new rt,new rt,new rt,new rt],Ai=new rt,Zu=new Pl,wr=new rt,Dr=new rt,Ur=new rt,Ya=new rt,ja=new rt,Es=new rt,sl=new rt,Qu=new rt,Ju=new rt,Ts=new rt;function od(i,t,n,s,o){for(let u=0,c=i.length-3;u<=c;u+=3){Ts.fromArray(i,u);const h=o.x*Math.abs(Ts.x)+o.y*Math.abs(Ts.y)+o.z*Math.abs(Ts.z),p=t.dot(Ts),d=n.dot(Ts),g=s.dot(Ts);if(Math.max(-Math.max(p,d,g),Math.min(p,d,g))>h)return!1}return!0}const uA=new Pl,rl=new rt,ld=new rt;class hm{constructor(t=new rt,n=-1){this.isSphere=!0,this.center=t,this.radius=n}set(t,n){return this.center.copy(t),this.radius=n,this}setFromPoints(t,n){const s=this.center;n!==void 0?s.copy(n):uA.setFromPoints(t).getCenter(s);let o=0;for(let u=0,c=t.length;u<c;u++)o=Math.max(o,s.distanceToSquared(t[u]));return this.radius=Math.sqrt(o),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const n=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=n*n}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,n){const s=this.center.distanceToSquared(t);return n.copy(t),s>this.radius*this.radius&&(n.sub(this.center).normalize(),n.multiplyScalar(this.radius).add(this.center)),n}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;rl.subVectors(t,this.center);const n=rl.lengthSq();if(n>this.radius*this.radius){const s=Math.sqrt(n),o=(s-this.radius)*.5;this.center.addScaledVector(rl,o/s),this.radius+=o}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ld.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(rl.copy(t.center).add(ld)),this.expandByPoint(rl.copy(t.center).sub(ld))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}const ua=new rt,ud=new rt,$u=new rt,Ka=new rt,cd=new rt,tc=new rt,fd=new rt;class cA{constructor(t=new rt,n=new rt(0,0,-1)){this.origin=t,this.direction=n}set(t,n){return this.origin.copy(t),this.direction.copy(n),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,n){return n.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ua)),this}closestPointToPoint(t,n){n.subVectors(t,this.origin);const s=n.dot(this.direction);return s<0?n.copy(this.origin):n.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const n=ua.subVectors(t,this.origin).dot(this.direction);return n<0?this.origin.distanceToSquared(t):(ua.copy(this.origin).addScaledVector(this.direction,n),ua.distanceToSquared(t))}distanceSqToSegment(t,n,s,o){ud.copy(t).add(n).multiplyScalar(.5),$u.copy(n).sub(t).normalize(),Ka.copy(this.origin).sub(ud);const u=t.distanceTo(n)*.5,c=-this.direction.dot($u),h=Ka.dot(this.direction),p=-Ka.dot($u),d=Ka.lengthSq(),g=Math.abs(1-c*c);let v,_,x,E;if(g>0)if(v=c*p-h,_=c*h-p,E=u*g,v>=0)if(_>=-E)if(_<=E){const A=1/g;v*=A,_*=A,x=v*(v+c*_+2*h)+_*(c*v+_+2*p)+d}else _=u,v=Math.max(0,-(c*_+h)),x=-v*v+_*(_+2*p)+d;else _=-u,v=Math.max(0,-(c*_+h)),x=-v*v+_*(_+2*p)+d;else _<=-E?(v=Math.max(0,-(-c*u+h)),_=v>0?-u:Math.min(Math.max(-u,-p),u),x=-v*v+_*(_+2*p)+d):_<=E?(v=0,_=Math.min(Math.max(-u,-p),u),x=_*(_+2*p)+d):(v=Math.max(0,-(c*u+h)),_=v>0?u:Math.min(Math.max(-u,-p),u),x=-v*v+_*(_+2*p)+d);else _=c>0?-u:u,v=Math.max(0,-(c*_+h)),x=-v*v+_*(_+2*p)+d;return s&&s.copy(this.origin).addScaledVector(this.direction,v),o&&o.copy(ud).addScaledVector($u,_),x}intersectSphere(t,n){ua.subVectors(t.center,this.origin);const s=ua.dot(this.direction),o=ua.dot(ua)-s*s,u=t.radius*t.radius;if(o>u)return null;const c=Math.sqrt(u-o),h=s-c,p=s+c;return p<0?null:h<0?this.at(p,n):this.at(h,n)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const n=t.normal.dot(this.direction);if(n===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/n;return s>=0?s:null}intersectPlane(t,n){const s=this.distanceToPlane(t);return s===null?null:this.at(s,n)}intersectsPlane(t){const n=t.distanceToPoint(this.origin);return n===0||t.normal.dot(this.direction)*n<0}intersectBox(t,n){let s,o,u,c,h,p;const d=1/this.direction.x,g=1/this.direction.y,v=1/this.direction.z,_=this.origin;return d>=0?(s=(t.min.x-_.x)*d,o=(t.max.x-_.x)*d):(s=(t.max.x-_.x)*d,o=(t.min.x-_.x)*d),g>=0?(u=(t.min.y-_.y)*g,c=(t.max.y-_.y)*g):(u=(t.max.y-_.y)*g,c=(t.min.y-_.y)*g),s>c||u>o||((u>s||isNaN(s))&&(s=u),(c<o||isNaN(o))&&(o=c),v>=0?(h=(t.min.z-_.z)*v,p=(t.max.z-_.z)*v):(h=(t.max.z-_.z)*v,p=(t.min.z-_.z)*v),s>p||h>o)||((h>s||s!==s)&&(s=h),(p<o||o!==o)&&(o=p),o<0)?null:this.at(s>=0?s:o,n)}intersectsBox(t){return this.intersectBox(t,ua)!==null}intersectTriangle(t,n,s,o,u){cd.subVectors(n,t),tc.subVectors(s,t),fd.crossVectors(cd,tc);let c=this.direction.dot(fd),h;if(c>0){if(o)return null;h=1}else if(c<0)h=-1,c=-c;else return null;Ka.subVectors(this.origin,t);const p=h*this.direction.dot(tc.crossVectors(Ka,tc));if(p<0)return null;const d=h*this.direction.dot(cd.cross(Ka));if(d<0||p+d>c)return null;const g=-h*Ka.dot(fd);return g<0?null:this.at(g/c,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class vn{constructor(t,n,s,o,u,c,h,p,d,g,v,_,x,E,A,S){vn.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,n,s,o,u,c,h,p,d,g,v,_,x,E,A,S)}set(t,n,s,o,u,c,h,p,d,g,v,_,x,E,A,S){const y=this.elements;return y[0]=t,y[4]=n,y[8]=s,y[12]=o,y[1]=u,y[5]=c,y[9]=h,y[13]=p,y[2]=d,y[6]=g,y[10]=v,y[14]=_,y[3]=x,y[7]=E,y[11]=A,y[15]=S,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vn().fromArray(this.elements)}copy(t){const n=this.elements,s=t.elements;return n[0]=s[0],n[1]=s[1],n[2]=s[2],n[3]=s[3],n[4]=s[4],n[5]=s[5],n[6]=s[6],n[7]=s[7],n[8]=s[8],n[9]=s[9],n[10]=s[10],n[11]=s[11],n[12]=s[12],n[13]=s[13],n[14]=s[14],n[15]=s[15],this}copyPosition(t){const n=this.elements,s=t.elements;return n[12]=s[12],n[13]=s[13],n[14]=s[14],this}setFromMatrix3(t){const n=t.elements;return this.set(n[0],n[3],n[6],0,n[1],n[4],n[7],0,n[2],n[5],n[8],0,0,0,0,1),this}extractBasis(t,n,s){return t.setFromMatrixColumn(this,0),n.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this}makeBasis(t,n,s){return this.set(t.x,n.x,s.x,0,t.y,n.y,s.y,0,t.z,n.z,s.z,0,0,0,0,1),this}extractRotation(t){const n=this.elements,s=t.elements,o=1/Lr.setFromMatrixColumn(t,0).length(),u=1/Lr.setFromMatrixColumn(t,1).length(),c=1/Lr.setFromMatrixColumn(t,2).length();return n[0]=s[0]*o,n[1]=s[1]*o,n[2]=s[2]*o,n[3]=0,n[4]=s[4]*u,n[5]=s[5]*u,n[6]=s[6]*u,n[7]=0,n[8]=s[8]*c,n[9]=s[9]*c,n[10]=s[10]*c,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromEuler(t){const n=this.elements,s=t.x,o=t.y,u=t.z,c=Math.cos(s),h=Math.sin(s),p=Math.cos(o),d=Math.sin(o),g=Math.cos(u),v=Math.sin(u);if(t.order==="XYZ"){const _=c*g,x=c*v,E=h*g,A=h*v;n[0]=p*g,n[4]=-p*v,n[8]=d,n[1]=x+E*d,n[5]=_-A*d,n[9]=-h*p,n[2]=A-_*d,n[6]=E+x*d,n[10]=c*p}else if(t.order==="YXZ"){const _=p*g,x=p*v,E=d*g,A=d*v;n[0]=_+A*h,n[4]=E*h-x,n[8]=c*d,n[1]=c*v,n[5]=c*g,n[9]=-h,n[2]=x*h-E,n[6]=A+_*h,n[10]=c*p}else if(t.order==="ZXY"){const _=p*g,x=p*v,E=d*g,A=d*v;n[0]=_-A*h,n[4]=-c*v,n[8]=E+x*h,n[1]=x+E*h,n[5]=c*g,n[9]=A-_*h,n[2]=-c*d,n[6]=h,n[10]=c*p}else if(t.order==="ZYX"){const _=c*g,x=c*v,E=h*g,A=h*v;n[0]=p*g,n[4]=E*d-x,n[8]=_*d+A,n[1]=p*v,n[5]=A*d+_,n[9]=x*d-E,n[2]=-d,n[6]=h*p,n[10]=c*p}else if(t.order==="YZX"){const _=c*p,x=c*d,E=h*p,A=h*d;n[0]=p*g,n[4]=A-_*v,n[8]=E*v+x,n[1]=v,n[5]=c*g,n[9]=-h*g,n[2]=-d*g,n[6]=x*v+E,n[10]=_-A*v}else if(t.order==="XZY"){const _=c*p,x=c*d,E=h*p,A=h*d;n[0]=p*g,n[4]=-v,n[8]=d*g,n[1]=_*v+A,n[5]=c*g,n[9]=x*v-E,n[2]=E*v-x,n[6]=h*g,n[10]=A*v+_}return n[3]=0,n[7]=0,n[11]=0,n[12]=0,n[13]=0,n[14]=0,n[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fA,t,hA)}lookAt(t,n,s){const o=this.elements;return ai.subVectors(t,n),ai.lengthSq()===0&&(ai.z=1),ai.normalize(),Za.crossVectors(s,ai),Za.lengthSq()===0&&(Math.abs(s.z)===1?ai.x+=1e-4:ai.z+=1e-4,ai.normalize(),Za.crossVectors(s,ai)),Za.normalize(),ec.crossVectors(ai,Za),o[0]=Za.x,o[4]=ec.x,o[8]=ai.x,o[1]=Za.y,o[5]=ec.y,o[9]=ai.y,o[2]=Za.z,o[6]=ec.z,o[10]=ai.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,n){const s=t.elements,o=n.elements,u=this.elements,c=s[0],h=s[4],p=s[8],d=s[12],g=s[1],v=s[5],_=s[9],x=s[13],E=s[2],A=s[6],S=s[10],y=s[14],N=s[3],U=s[7],w=s[11],P=s[15],F=o[0],z=o[4],G=o[8],D=o[12],C=o[1],H=o[5],$=o[9],lt=o[13],ht=o[2],ot=o[6],B=o[10],q=o[14],W=o[3],mt=o[7],L=o[11],Z=o[15];return u[0]=c*F+h*C+p*ht+d*W,u[4]=c*z+h*H+p*ot+d*mt,u[8]=c*G+h*$+p*B+d*L,u[12]=c*D+h*lt+p*q+d*Z,u[1]=g*F+v*C+_*ht+x*W,u[5]=g*z+v*H+_*ot+x*mt,u[9]=g*G+v*$+_*B+x*L,u[13]=g*D+v*lt+_*q+x*Z,u[2]=E*F+A*C+S*ht+y*W,u[6]=E*z+A*H+S*ot+y*mt,u[10]=E*G+A*$+S*B+y*L,u[14]=E*D+A*lt+S*q+y*Z,u[3]=N*F+U*C+w*ht+P*W,u[7]=N*z+U*H+w*ot+P*mt,u[11]=N*G+U*$+w*B+P*L,u[15]=N*D+U*lt+w*q+P*Z,this}multiplyScalar(t){const n=this.elements;return n[0]*=t,n[4]*=t,n[8]*=t,n[12]*=t,n[1]*=t,n[5]*=t,n[9]*=t,n[13]*=t,n[2]*=t,n[6]*=t,n[10]*=t,n[14]*=t,n[3]*=t,n[7]*=t,n[11]*=t,n[15]*=t,this}determinant(){const t=this.elements,n=t[0],s=t[4],o=t[8],u=t[12],c=t[1],h=t[5],p=t[9],d=t[13],g=t[2],v=t[6],_=t[10],x=t[14],E=t[3],A=t[7],S=t[11],y=t[15];return E*(+u*p*v-o*d*v-u*h*_+s*d*_+o*h*x-s*p*x)+A*(+n*p*x-n*d*_+u*c*_-o*c*x+o*d*g-u*p*g)+S*(+n*d*v-n*h*x-u*c*v+s*c*x+u*h*g-s*d*g)+y*(-o*h*g-n*p*v+n*h*_+o*c*v-s*c*_+s*p*g)}transpose(){const t=this.elements;let n;return n=t[1],t[1]=t[4],t[4]=n,n=t[2],t[2]=t[8],t[8]=n,n=t[6],t[6]=t[9],t[9]=n,n=t[3],t[3]=t[12],t[12]=n,n=t[7],t[7]=t[13],t[13]=n,n=t[11],t[11]=t[14],t[14]=n,this}setPosition(t,n,s){const o=this.elements;return t.isVector3?(o[12]=t.x,o[13]=t.y,o[14]=t.z):(o[12]=t,o[13]=n,o[14]=s),this}invert(){const t=this.elements,n=t[0],s=t[1],o=t[2],u=t[3],c=t[4],h=t[5],p=t[6],d=t[7],g=t[8],v=t[9],_=t[10],x=t[11],E=t[12],A=t[13],S=t[14],y=t[15],N=v*S*d-A*_*d+A*p*x-h*S*x-v*p*y+h*_*y,U=E*_*d-g*S*d-E*p*x+c*S*x+g*p*y-c*_*y,w=g*A*d-E*v*d+E*h*x-c*A*x-g*h*y+c*v*y,P=E*v*p-g*A*p-E*h*_+c*A*_+g*h*S-c*v*S,F=n*N+s*U+o*w+u*P;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const z=1/F;return t[0]=N*z,t[1]=(A*_*u-v*S*u-A*o*x+s*S*x+v*o*y-s*_*y)*z,t[2]=(h*S*u-A*p*u+A*o*d-s*S*d-h*o*y+s*p*y)*z,t[3]=(v*p*u-h*_*u-v*o*d+s*_*d+h*o*x-s*p*x)*z,t[4]=U*z,t[5]=(g*S*u-E*_*u+E*o*x-n*S*x-g*o*y+n*_*y)*z,t[6]=(E*p*u-c*S*u-E*o*d+n*S*d+c*o*y-n*p*y)*z,t[7]=(c*_*u-g*p*u+g*o*d-n*_*d-c*o*x+n*p*x)*z,t[8]=w*z,t[9]=(E*v*u-g*A*u-E*s*x+n*A*x+g*s*y-n*v*y)*z,t[10]=(c*A*u-E*h*u+E*s*d-n*A*d-c*s*y+n*h*y)*z,t[11]=(g*h*u-c*v*u-g*s*d+n*v*d+c*s*x-n*h*x)*z,t[12]=P*z,t[13]=(g*A*o-E*v*o+E*s*_-n*A*_-g*s*S+n*v*S)*z,t[14]=(E*h*o-c*A*o-E*s*p+n*A*p+c*s*S-n*h*S)*z,t[15]=(c*v*o-g*h*o+g*s*p-n*v*p-c*s*_+n*h*_)*z,this}scale(t){const n=this.elements,s=t.x,o=t.y,u=t.z;return n[0]*=s,n[4]*=o,n[8]*=u,n[1]*=s,n[5]*=o,n[9]*=u,n[2]*=s,n[6]*=o,n[10]*=u,n[3]*=s,n[7]*=o,n[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,n=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],o=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(n,s,o))}makeTranslation(t,n,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,n,0,0,1,s,0,0,0,1),this}makeRotationX(t){const n=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,n,-s,0,0,s,n,0,0,0,0,1),this}makeRotationY(t){const n=Math.cos(t),s=Math.sin(t);return this.set(n,0,s,0,0,1,0,0,-s,0,n,0,0,0,0,1),this}makeRotationZ(t){const n=Math.cos(t),s=Math.sin(t);return this.set(n,-s,0,0,s,n,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,n){const s=Math.cos(n),o=Math.sin(n),u=1-s,c=t.x,h=t.y,p=t.z,d=u*c,g=u*h;return this.set(d*c+s,d*h-o*p,d*p+o*h,0,d*h+o*p,g*h+s,g*p-o*c,0,d*p-o*h,g*p+o*c,u*p*p+s,0,0,0,0,1),this}makeScale(t,n,s){return this.set(t,0,0,0,0,n,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,n,s,o,u,c){return this.set(1,s,u,0,t,1,c,0,n,o,1,0,0,0,0,1),this}compose(t,n,s){const o=this.elements,u=n._x,c=n._y,h=n._z,p=n._w,d=u+u,g=c+c,v=h+h,_=u*d,x=u*g,E=u*v,A=c*g,S=c*v,y=h*v,N=p*d,U=p*g,w=p*v,P=s.x,F=s.y,z=s.z;return o[0]=(1-(A+y))*P,o[1]=(x+w)*P,o[2]=(E-U)*P,o[3]=0,o[4]=(x-w)*F,o[5]=(1-(_+y))*F,o[6]=(S+N)*F,o[7]=0,o[8]=(E+U)*z,o[9]=(S-N)*z,o[10]=(1-(_+A))*z,o[11]=0,o[12]=t.x,o[13]=t.y,o[14]=t.z,o[15]=1,this}decompose(t,n,s){const o=this.elements;let u=Lr.set(o[0],o[1],o[2]).length();const c=Lr.set(o[4],o[5],o[6]).length(),h=Lr.set(o[8],o[9],o[10]).length();this.determinant()<0&&(u=-u),t.x=o[12],t.y=o[13],t.z=o[14],Ri.copy(this);const d=1/u,g=1/c,v=1/h;return Ri.elements[0]*=d,Ri.elements[1]*=d,Ri.elements[2]*=d,Ri.elements[4]*=g,Ri.elements[5]*=g,Ri.elements[6]*=g,Ri.elements[8]*=v,Ri.elements[9]*=v,Ri.elements[10]*=v,n.setFromRotationMatrix(Ri),s.x=u,s.y=c,s.z=h,this}makePerspective(t,n,s,o,u,c,h=Hi,p=!1){const d=this.elements,g=2*u/(n-t),v=2*u/(s-o),_=(n+t)/(n-t),x=(s+o)/(s-o);let E,A;if(p)E=u/(c-u),A=c*u/(c-u);else if(h===Hi)E=-(c+u)/(c-u),A=-2*c*u/(c-u);else if(h===Uc)E=-c/(c-u),A=-c*u/(c-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return d[0]=g,d[4]=0,d[8]=_,d[12]=0,d[1]=0,d[5]=v,d[9]=x,d[13]=0,d[2]=0,d[6]=0,d[10]=E,d[14]=A,d[3]=0,d[7]=0,d[11]=-1,d[15]=0,this}makeOrthographic(t,n,s,o,u,c,h=Hi,p=!1){const d=this.elements,g=2/(n-t),v=2/(s-o),_=-(n+t)/(n-t),x=-(s+o)/(s-o);let E,A;if(p)E=1/(c-u),A=c/(c-u);else if(h===Hi)E=-2/(c-u),A=-(c+u)/(c-u);else if(h===Uc)E=-1/(c-u),A=-u/(c-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return d[0]=g,d[4]=0,d[8]=0,d[12]=_,d[1]=0,d[5]=v,d[9]=0,d[13]=x,d[2]=0,d[6]=0,d[10]=E,d[14]=A,d[3]=0,d[7]=0,d[11]=0,d[15]=1,this}equals(t){const n=this.elements,s=t.elements;for(let o=0;o<16;o++)if(n[o]!==s[o])return!1;return!0}fromArray(t,n=0){for(let s=0;s<16;s++)this.elements[s]=t[s+n];return this}toArray(t=[],n=0){const s=this.elements;return t[n]=s[0],t[n+1]=s[1],t[n+2]=s[2],t[n+3]=s[3],t[n+4]=s[4],t[n+5]=s[5],t[n+6]=s[6],t[n+7]=s[7],t[n+8]=s[8],t[n+9]=s[9],t[n+10]=s[10],t[n+11]=s[11],t[n+12]=s[12],t[n+13]=s[13],t[n+14]=s[14],t[n+15]=s[15],t}}const Lr=new rt,Ri=new vn,fA=new rt(0,0,0),hA=new rt(1,1,1),Za=new rt,ec=new rt,ai=new rt,z_=new vn,V_=new Ll;class _a{constructor(t=0,n=0,s=0,o=_a.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=s,this._order=o}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,n,s,o=this._order){return this._x=t,this._y=n,this._z=s,this._order=o,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,n=this._order,s=!0){const o=t.elements,u=o[0],c=o[4],h=o[8],p=o[1],d=o[5],g=o[9],v=o[2],_=o[6],x=o[10];switch(n){case"XYZ":this._y=Math.asin(Se(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-g,x),this._z=Math.atan2(-c,u)):(this._x=Math.atan2(_,d),this._z=0);break;case"YXZ":this._x=Math.asin(-Se(g,-1,1)),Math.abs(g)<.9999999?(this._y=Math.atan2(h,x),this._z=Math.atan2(p,d)):(this._y=Math.atan2(-v,u),this._z=0);break;case"ZXY":this._x=Math.asin(Se(_,-1,1)),Math.abs(_)<.9999999?(this._y=Math.atan2(-v,x),this._z=Math.atan2(-c,d)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-Se(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(_,x),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-c,d));break;case"YZX":this._z=Math.asin(Se(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-g,d),this._y=Math.atan2(-v,u)):(this._x=0,this._y=Math.atan2(h,x));break;case"XZY":this._z=Math.asin(-Se(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(_,d),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-g,x),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+n)}return this._order=n,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,n,s){return z_.makeRotationFromQuaternion(t),this.setFromRotationMatrix(z_,n,s)}setFromVector3(t,n=this._order){return this.set(t.x,t.y,t.z,n)}reorder(t){return V_.setFromEuler(this),this.setFromQuaternion(V_,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],n=0){return t[n]=this._x,t[n+1]=this._y,t[n+2]=this._z,t[n+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}_a.DEFAULT_ORDER="XYZ";class nS{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let dA=0;const H_=new rt,Pr=new Ll,ca=new vn,nc=new rt,ol=new rt,pA=new rt,mA=new Ll,G_=new rt(1,0,0),k_=new rt(0,1,0),X_=new rt(0,0,1),q_={type:"added"},gA={type:"removed"},Nr={type:"childadded",child:null},hd={type:"childremoved",child:null};class ri extends io{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dA++}),this.uuid=Ul(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=ri.DEFAULT_UP.clone();const t=new rt,n=new _a,s=new Ll,o=new rt(1,1,1);function u(){s.setFromEuler(n,!1)}function c(){n.setFromQuaternion(s,void 0,!1)}n._onChange(u),s._onChange(c),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:o},modelViewMatrix:{value:new vn},normalMatrix:{value:new fe}}),this.matrix=new vn,this.matrixWorld=new vn,this.matrixAutoUpdate=ri.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=ri.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new nS,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,n){this.quaternion.setFromAxisAngle(t,n)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,n){return Pr.setFromAxisAngle(t,n),this.quaternion.multiply(Pr),this}rotateOnWorldAxis(t,n){return Pr.setFromAxisAngle(t,n),this.quaternion.premultiply(Pr),this}rotateX(t){return this.rotateOnAxis(G_,t)}rotateY(t){return this.rotateOnAxis(k_,t)}rotateZ(t){return this.rotateOnAxis(X_,t)}translateOnAxis(t,n){return H_.copy(t).applyQuaternion(this.quaternion),this.position.add(H_.multiplyScalar(n)),this}translateX(t){return this.translateOnAxis(G_,t)}translateY(t){return this.translateOnAxis(k_,t)}translateZ(t){return this.translateOnAxis(X_,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ca.copy(this.matrixWorld).invert())}lookAt(t,n,s){t.isVector3?nc.copy(t):nc.set(t,n,s);const o=this.parent;this.updateWorldMatrix(!0,!1),ol.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ca.lookAt(ol,nc,this.up):ca.lookAt(nc,ol,this.up),this.quaternion.setFromRotationMatrix(ca),o&&(ca.extractRotation(o.matrixWorld),Pr.setFromRotationMatrix(ca),this.quaternion.premultiply(Pr.invert()))}add(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.add(arguments[n]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(q_),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const n=this.children.indexOf(t);return n!==-1&&(t.parent=null,this.children.splice(n,1),t.dispatchEvent(gA),hd.child=t,this.dispatchEvent(hd),hd.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ca.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ca.multiply(t.parent.matrixWorld)),t.applyMatrix4(ca),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(q_),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,n){if(this[t]===n)return this;for(let s=0,o=this.children.length;s<o;s++){const c=this.children[s].getObjectByProperty(t,n);if(c!==void 0)return c}}getObjectsByProperty(t,n,s=[]){this[t]===n&&s.push(this);const o=this.children;for(let u=0,c=o.length;u<c;u++)o[u].getObjectsByProperty(t,n,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,t,pA),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ol,mA,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const n=this.matrixWorld.elements;return t.set(n[8],n[9],n[10]).normalize()}raycast(){}traverse(t){t(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].traverseVisible(t)}traverseAncestors(t){const n=this.parent;n!==null&&(t(n),n.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const n=this.children;for(let s=0,o=n.length;s<o;s++)n[s].updateMatrixWorld(t)}updateWorldMatrix(t,n){const s=this.parent;if(t===!0&&s!==null&&s.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),n===!0){const o=this.children;for(let u=0,c=o.length;u<c;u++)o[u].updateWorldMatrix(!1,!0)}}toJSON(t){const n=t===void 0||typeof t=="string",s={};n&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const o={};o.uuid=this.uuid,o.type=this.type,this.name!==""&&(o.name=this.name),this.castShadow===!0&&(o.castShadow=!0),this.receiveShadow===!0&&(o.receiveShadow=!0),this.visible===!1&&(o.visible=!1),this.frustumCulled===!1&&(o.frustumCulled=!1),this.renderOrder!==0&&(o.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(o.userData=this.userData),o.layers=this.layers.mask,o.matrix=this.matrix.toArray(),o.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(o.matrixAutoUpdate=!1),this.isInstancedMesh&&(o.type="InstancedMesh",o.count=this.count,o.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(o.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(o.type="BatchedMesh",o.perObjectFrustumCulled=this.perObjectFrustumCulled,o.sortObjects=this.sortObjects,o.drawRanges=this._drawRanges,o.reservedRanges=this._reservedRanges,o.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),o.instanceInfo=this._instanceInfo.map(h=>({...h})),o.availableInstanceIds=this._availableInstanceIds.slice(),o.availableGeometryIds=this._availableGeometryIds.slice(),o.nextIndexStart=this._nextIndexStart,o.nextVertexStart=this._nextVertexStart,o.geometryCount=this._geometryCount,o.maxInstanceCount=this._maxInstanceCount,o.maxVertexCount=this._maxVertexCount,o.maxIndexCount=this._maxIndexCount,o.geometryInitialized=this._geometryInitialized,o.matricesTexture=this._matricesTexture.toJSON(t),o.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(o.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(o.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(o.boundingBox=this.boundingBox.toJSON()));function u(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?o.background=this.background.toJSON():this.background.isTexture&&(o.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(o.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){o.geometry=u(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let d=0,g=p.length;d<g;d++){const v=p[d];u(t.shapes,v)}else u(t.shapes,p)}}if(this.isSkinnedMesh&&(o.bindMode=this.bindMode,o.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),o.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,d=this.material.length;p<d;p++)h.push(u(t.materials,this.material[p]));o.material=h}else o.material=u(t.materials,this.material);if(this.children.length>0){o.children=[];for(let h=0;h<this.children.length;h++)o.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){o.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];o.animations.push(u(t.animations,p))}}if(n){const h=c(t.geometries),p=c(t.materials),d=c(t.textures),g=c(t.images),v=c(t.shapes),_=c(t.skeletons),x=c(t.animations),E=c(t.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),d.length>0&&(s.textures=d),g.length>0&&(s.images=g),v.length>0&&(s.shapes=v),_.length>0&&(s.skeletons=_),x.length>0&&(s.animations=x),E.length>0&&(s.nodes=E)}return s.object=o,s;function c(h){const p=[];for(const d in h){const g=h[d];delete g.metadata,p.push(g)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,n=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),n===!0)for(let s=0;s<t.children.length;s++){const o=t.children[s];this.add(o.clone())}return this}}ri.DEFAULT_UP=new rt(0,1,0);ri.DEFAULT_MATRIX_AUTO_UPDATE=!0;ri.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const Ci=new rt,fa=new rt,dd=new rt,ha=new rt,Or=new rt,Br=new rt,W_=new rt,pd=new rt,md=new rt,gd=new rt,vd=new rn,_d=new rn,yd=new rn;class Di{constructor(t=new rt,n=new rt,s=new rt){this.a=t,this.b=n,this.c=s}static getNormal(t,n,s,o){o.subVectors(s,n),Ci.subVectors(t,n),o.cross(Ci);const u=o.lengthSq();return u>0?o.multiplyScalar(1/Math.sqrt(u)):o.set(0,0,0)}static getBarycoord(t,n,s,o,u){Ci.subVectors(o,n),fa.subVectors(s,n),dd.subVectors(t,n);const c=Ci.dot(Ci),h=Ci.dot(fa),p=Ci.dot(dd),d=fa.dot(fa),g=fa.dot(dd),v=c*d-h*h;if(v===0)return u.set(0,0,0),null;const _=1/v,x=(d*p-h*g)*_,E=(c*g-h*p)*_;return u.set(1-x-E,E,x)}static containsPoint(t,n,s,o){return this.getBarycoord(t,n,s,o,ha)===null?!1:ha.x>=0&&ha.y>=0&&ha.x+ha.y<=1}static getInterpolation(t,n,s,o,u,c,h,p){return this.getBarycoord(t,n,s,o,ha)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,ha.x),p.addScaledVector(c,ha.y),p.addScaledVector(h,ha.z),p)}static getInterpolatedAttribute(t,n,s,o,u,c){return vd.setScalar(0),_d.setScalar(0),yd.setScalar(0),vd.fromBufferAttribute(t,n),_d.fromBufferAttribute(t,s),yd.fromBufferAttribute(t,o),c.setScalar(0),c.addScaledVector(vd,u.x),c.addScaledVector(_d,u.y),c.addScaledVector(yd,u.z),c}static isFrontFacing(t,n,s,o){return Ci.subVectors(s,n),fa.subVectors(t,n),Ci.cross(fa).dot(o)<0}set(t,n,s){return this.a.copy(t),this.b.copy(n),this.c.copy(s),this}setFromPointsAndIndices(t,n,s,o){return this.a.copy(t[n]),this.b.copy(t[s]),this.c.copy(t[o]),this}setFromAttributeAndIndices(t,n,s,o){return this.a.fromBufferAttribute(t,n),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,o),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ci.subVectors(this.c,this.b),fa.subVectors(this.a,this.b),Ci.cross(fa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return Di.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return Di.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,s,o,u){return Di.getInterpolation(t,this.a,this.b,this.c,n,s,o,u)}containsPoint(t){return Di.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return Di.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,n){const s=this.a,o=this.b,u=this.c;let c,h;Or.subVectors(o,s),Br.subVectors(u,s),pd.subVectors(t,s);const p=Or.dot(pd),d=Br.dot(pd);if(p<=0&&d<=0)return n.copy(s);md.subVectors(t,o);const g=Or.dot(md),v=Br.dot(md);if(g>=0&&v<=g)return n.copy(o);const _=p*v-g*d;if(_<=0&&p>=0&&g<=0)return c=p/(p-g),n.copy(s).addScaledVector(Or,c);gd.subVectors(t,u);const x=Or.dot(gd),E=Br.dot(gd);if(E>=0&&x<=E)return n.copy(u);const A=x*d-p*E;if(A<=0&&d>=0&&E<=0)return h=d/(d-E),n.copy(s).addScaledVector(Br,h);const S=g*E-x*v;if(S<=0&&v-g>=0&&x-E>=0)return W_.subVectors(u,o),h=(v-g)/(v-g+(x-E)),n.copy(o).addScaledVector(W_,h);const y=1/(S+A+_);return c=A*y,h=_*y,n.copy(s).addScaledVector(Or,c).addScaledVector(Br,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const iS={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Qa={h:0,s:0,l:0},ic={h:0,s:0,l:0};function xd(i,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?i+(t-i)*6*n:n<1/2?t:n<2/3?i+(t-i)*6*(2/3-n):i}class Ie{constructor(t,n,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,n,s)}set(t,n,s){if(n===void 0&&s===void 0){const o=t;o&&o.isColor?this.copy(o):typeof o=="number"?this.setHex(o):typeof o=="string"&&this.setStyle(o)}else this.setRGB(t,n,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,n=vi){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ae.colorSpaceToWorking(this,n),this}setRGB(t,n,s,o=Ae.workingColorSpace){return this.r=t,this.g=n,this.b=s,Ae.colorSpaceToWorking(this,o),this}setHSL(t,n,s,o=Ae.workingColorSpace){if(t=tA(t,1),n=Se(n,0,1),s=Se(s,0,1),n===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+n):s+n-s*n,c=2*s-u;this.r=xd(c,u,t+1/3),this.g=xd(c,u,t),this.b=xd(c,u,t-1/3)}return Ae.colorSpaceToWorking(this,o),this}setStyle(t,n=vi){function s(u){u!==void 0&&parseFloat(u)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let o;if(o=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const c=o[1],h=o[2];switch(c){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,n);if(u=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(100,parseInt(u[1],10))/100,Math.min(100,parseInt(u[2],10))/100,Math.min(100,parseInt(u[3],10))/100,n);break;case"hsl":case"hsla":if(u=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(h))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,n);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(o=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=o[1],c=u.length;if(c===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,n);if(c===6)return this.setHex(parseInt(u,16),n);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,n);return this}setColorName(t,n=vi){const s=iS[t.toLowerCase()];return s!==void 0?this.setHex(s,n):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ga(t.r),this.g=ga(t.g),this.b=ga(t.b),this}copyLinearToSRGB(t){return this.r=Kr(t.r),this.g=Kr(t.g),this.b=Kr(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=vi){return Ae.workingToColorSpace(Bn.copy(this),t),Math.round(Se(Bn.r*255,0,255))*65536+Math.round(Se(Bn.g*255,0,255))*256+Math.round(Se(Bn.b*255,0,255))}getHexString(t=vi){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,n=Ae.workingColorSpace){Ae.workingToColorSpace(Bn.copy(this),n);const s=Bn.r,o=Bn.g,u=Bn.b,c=Math.max(s,o,u),h=Math.min(s,o,u);let p,d;const g=(h+c)/2;if(h===c)p=0,d=0;else{const v=c-h;switch(d=g<=.5?v/(c+h):v/(2-c-h),c){case s:p=(o-u)/v+(o<u?6:0);break;case o:p=(u-s)/v+2;break;case u:p=(s-o)/v+4;break}p/=6}return t.h=p,t.s=d,t.l=g,t}getRGB(t,n=Ae.workingColorSpace){return Ae.workingToColorSpace(Bn.copy(this),n),t.r=Bn.r,t.g=Bn.g,t.b=Bn.b,t}getStyle(t=vi){Ae.workingToColorSpace(Bn.copy(this),t);const n=Bn.r,s=Bn.g,o=Bn.b;return t!==vi?`color(${t} ${n.toFixed(3)} ${s.toFixed(3)} ${o.toFixed(3)})`:`rgb(${Math.round(n*255)},${Math.round(s*255)},${Math.round(o*255)})`}offsetHSL(t,n,s){return this.getHSL(Qa),this.setHSL(Qa.h+t,Qa.s+n,Qa.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,n){return this.r=t.r+n.r,this.g=t.g+n.g,this.b=t.b+n.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,n){return this.r+=(t.r-this.r)*n,this.g+=(t.g-this.g)*n,this.b+=(t.b-this.b)*n,this}lerpColors(t,n,s){return this.r=t.r+(n.r-t.r)*s,this.g=t.g+(n.g-t.g)*s,this.b=t.b+(n.b-t.b)*s,this}lerpHSL(t,n){this.getHSL(Qa),t.getHSL(ic);const s=nd(Qa.h,ic.h,n),o=nd(Qa.s,ic.s,n),u=nd(Qa.l,ic.l,n);return this.setHSL(s,o,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const n=this.r,s=this.g,o=this.b,u=t.elements;return this.r=u[0]*n+u[3]*s+u[6]*o,this.g=u[1]*n+u[4]*s+u[7]*o,this.b=u[2]*n+u[5]*s+u[8]*o,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,n=0){return this.r=t[n],this.g=t[n+1],this.b=t[n+2],this}toArray(t=[],n=0){return t[n]=this.r,t[n+1]=this.g,t[n+2]=this.b,t}fromBufferAttribute(t,n){return this.r=t.getX(n),this.g=t.getY(n),this.b=t.getZ(n),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Bn=new Ie;Ie.NAMES=iS;let vA=0;class zc extends io{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:vA++}),this.uuid=Ul(),this.name="",this.type="Material",this.blending=jr,this.side=is,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Yd,this.blendDst=jd,this.blendEquation=Ps,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ie(0,0,0),this.blendAlpha=0,this.depthFunc=Qr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=L_,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Rr,this.stencilZFail=Rr,this.stencilZPass=Rr,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const n in t){const s=t[n];if(s===void 0){console.warn(`THREE.Material: parameter '${n}' has value of undefined.`);continue}const o=this[n];if(o===void 0){console.warn(`THREE.Material: '${n}' is not a property of THREE.${this.type}.`);continue}o&&o.isColor?o.set(s):o&&o.isVector3&&s&&s.isVector3?o.copy(s):this[n]=s}}toJSON(t){const n=t===void 0||typeof t=="string";n&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(s.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.shadowSide!==null&&(s.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),this.blending!==jr&&(s.blending=this.blending),this.side!==is&&(s.side=this.side),this.vertexColors===!0&&(s.vertexColors=!0),this.opacity<1&&(s.opacity=this.opacity),this.transparent===!0&&(s.transparent=!0),this.blendSrc!==Yd&&(s.blendSrc=this.blendSrc),this.blendDst!==jd&&(s.blendDst=this.blendDst),this.blendEquation!==Ps&&(s.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(s.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(s.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(s.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(s.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(s.blendAlpha=this.blendAlpha),this.depthFunc!==Qr&&(s.depthFunc=this.depthFunc),this.depthTest===!1&&(s.depthTest=this.depthTest),this.depthWrite===!1&&(s.depthWrite=this.depthWrite),this.colorWrite===!1&&(s.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(s.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==L_&&(s.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(s.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(s.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Rr&&(s.stencilFail=this.stencilFail),this.stencilZFail!==Rr&&(s.stencilZFail=this.stencilZFail),this.stencilZPass!==Rr&&(s.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(s.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(s.rotation=this.rotation),this.polygonOffset===!0&&(s.polygonOffset=!0),this.polygonOffsetFactor!==0&&(s.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(s.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(s.linewidth=this.linewidth),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.dithering===!0&&(s.dithering=!0),this.alphaTest>0&&(s.alphaTest=this.alphaTest),this.alphaHash===!0&&(s.alphaHash=!0),this.alphaToCoverage===!0&&(s.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(s.premultipliedAlpha=!0),this.forceSinglePass===!0&&(s.forceSinglePass=!0),this.wireframe===!0&&(s.wireframe=!0),this.wireframeLinewidth>1&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(s.flatShading=!0),this.visible===!1&&(s.visible=!1),this.toneMapped===!1&&(s.toneMapped=!1),this.fog===!1&&(s.fog=!1),Object.keys(this.userData).length>0&&(s.userData=this.userData);function o(u){const c=[];for(const h in u){const p=u[h];delete p.metadata,c.push(p)}return c}if(n){const u=o(t.textures),c=o(t.images);u.length>0&&(s.textures=u),c.length>0&&(s.images=c)}return s}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const n=t.clippingPlanes;let s=null;if(n!==null){const o=n.length;s=new Array(o);for(let u=0;u!==o;++u)s[u]=n[u].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}class aS extends zc{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ie(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new _a,this.combine=kx,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const fn=new rt,ac=new Fe;let _A=0;class ki{constructor(t,n,s=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:_A++}),this.name="",this.array=t,this.itemSize=n,this.count=t!==void 0?t.length/n:0,this.normalized=s,this.usage=P_,this.updateRanges=[],this.gpuType=ma,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,n){this.updateRanges.push({start:t,count:n})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,n,s){t*=this.itemSize,s*=n.itemSize;for(let o=0,u=this.itemSize;o<u;o++)this.array[t+o]=n.array[s+o];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let n=0,s=this.count;n<s;n++)ac.fromBufferAttribute(this,n),ac.applyMatrix3(t),this.setXY(n,ac.x,ac.y);else if(this.itemSize===3)for(let n=0,s=this.count;n<s;n++)fn.fromBufferAttribute(this,n),fn.applyMatrix3(t),this.setXYZ(n,fn.x,fn.y,fn.z);return this}applyMatrix4(t){for(let n=0,s=this.count;n<s;n++)fn.fromBufferAttribute(this,n),fn.applyMatrix4(t),this.setXYZ(n,fn.x,fn.y,fn.z);return this}applyNormalMatrix(t){for(let n=0,s=this.count;n<s;n++)fn.fromBufferAttribute(this,n),fn.applyNormalMatrix(t),this.setXYZ(n,fn.x,fn.y,fn.z);return this}transformDirection(t){for(let n=0,s=this.count;n<s;n++)fn.fromBufferAttribute(this,n),fn.transformDirection(t),this.setXYZ(n,fn.x,fn.y,fn.z);return this}set(t,n=0){return this.array.set(t,n),this}getComponent(t,n){let s=this.array[t*this.itemSize+n];return this.normalized&&(s=al(s,this.array)),s}setComponent(t,n,s){return this.normalized&&(s=jn(s,this.array)),this.array[t*this.itemSize+n]=s,this}getX(t){let n=this.array[t*this.itemSize];return this.normalized&&(n=al(n,this.array)),n}setX(t,n){return this.normalized&&(n=jn(n,this.array)),this.array[t*this.itemSize]=n,this}getY(t){let n=this.array[t*this.itemSize+1];return this.normalized&&(n=al(n,this.array)),n}setY(t,n){return this.normalized&&(n=jn(n,this.array)),this.array[t*this.itemSize+1]=n,this}getZ(t){let n=this.array[t*this.itemSize+2];return this.normalized&&(n=al(n,this.array)),n}setZ(t,n){return this.normalized&&(n=jn(n,this.array)),this.array[t*this.itemSize+2]=n,this}getW(t){let n=this.array[t*this.itemSize+3];return this.normalized&&(n=al(n,this.array)),n}setW(t,n){return this.normalized&&(n=jn(n,this.array)),this.array[t*this.itemSize+3]=n,this}setXY(t,n,s){return t*=this.itemSize,this.normalized&&(n=jn(n,this.array),s=jn(s,this.array)),this.array[t+0]=n,this.array[t+1]=s,this}setXYZ(t,n,s,o){return t*=this.itemSize,this.normalized&&(n=jn(n,this.array),s=jn(s,this.array),o=jn(o,this.array)),this.array[t+0]=n,this.array[t+1]=s,this.array[t+2]=o,this}setXYZW(t,n,s,o,u){return t*=this.itemSize,this.normalized&&(n=jn(n,this.array),s=jn(s,this.array),o=jn(o,this.array),u=jn(u,this.array)),this.array[t+0]=n,this.array[t+1]=s,this.array[t+2]=o,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==P_&&(t.usage=this.usage),t}}class sS extends ki{constructor(t,n,s){super(new Uint16Array(t),n,s)}}class rS extends ki{constructor(t,n,s){super(new Uint32Array(t),n,s)}}class zs extends ki{constructor(t,n,s){super(new Float32Array(t),n,s)}}let yA=0;const pi=new vn,Sd=new ri,Ir=new rt,si=new Pl,ll=new Pl,Tn=new rt;class qs extends io{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yA++}),this.uuid=Ul(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(tS(t)?rS:sS)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,n){return this.attributes[t]=n,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,n,s=0){this.groups.push({start:t,count:n,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,n){this.drawRange.start=t,this.drawRange.count=n}applyMatrix4(t){const n=this.attributes.position;n!==void 0&&(n.applyMatrix4(t),n.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new fe().getNormalMatrix(t);s.applyNormalMatrix(u),s.needsUpdate=!0}const o=this.attributes.tangent;return o!==void 0&&(o.transformDirection(t),o.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return pi.makeRotationFromQuaternion(t),this.applyMatrix4(pi),this}rotateX(t){return pi.makeRotationX(t),this.applyMatrix4(pi),this}rotateY(t){return pi.makeRotationY(t),this.applyMatrix4(pi),this}rotateZ(t){return pi.makeRotationZ(t),this.applyMatrix4(pi),this}translate(t,n,s){return pi.makeTranslation(t,n,s),this.applyMatrix4(pi),this}scale(t,n,s){return pi.makeScale(t,n,s),this.applyMatrix4(pi),this}lookAt(t){return Sd.lookAt(t),Sd.updateMatrix(),this.applyMatrix4(Sd.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ir).negate(),this.translate(Ir.x,Ir.y,Ir.z),this}setFromPoints(t){const n=this.getAttribute("position");if(n===void 0){const s=[];for(let o=0,u=t.length;o<u;o++){const c=t[o];s.push(c.x,c.y,c.z||0)}this.setAttribute("position",new zs(s,3))}else{const s=Math.min(t.length,n.count);for(let o=0;o<s;o++){const u=t[o];n.setXYZ(o,u.x,u.y,u.z||0)}t.length>n.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),n.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Pl);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new rt(-1/0,-1/0,-1/0),new rt(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),n)for(let s=0,o=n.length;s<o;s++){const u=n[s];si.setFromBufferAttribute(u),this.morphTargetsRelative?(Tn.addVectors(this.boundingBox.min,si.min),this.boundingBox.expandByPoint(Tn),Tn.addVectors(this.boundingBox.max,si.max),this.boundingBox.expandByPoint(Tn)):(this.boundingBox.expandByPoint(si.min),this.boundingBox.expandByPoint(si.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hm);const t=this.attributes.position,n=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new rt,1/0);return}if(t){const s=this.boundingSphere.center;if(si.setFromBufferAttribute(t),n)for(let u=0,c=n.length;u<c;u++){const h=n[u];ll.setFromBufferAttribute(h),this.morphTargetsRelative?(Tn.addVectors(si.min,ll.min),si.expandByPoint(Tn),Tn.addVectors(si.max,ll.max),si.expandByPoint(Tn)):(si.expandByPoint(ll.min),si.expandByPoint(ll.max))}si.getCenter(s);let o=0;for(let u=0,c=t.count;u<c;u++)Tn.fromBufferAttribute(t,u),o=Math.max(o,s.distanceToSquared(Tn));if(n)for(let u=0,c=n.length;u<c;u++){const h=n[u],p=this.morphTargetsRelative;for(let d=0,g=h.count;d<g;d++)Tn.fromBufferAttribute(h,d),p&&(Ir.fromBufferAttribute(t,d),Tn.add(Ir)),o=Math.max(o,s.distanceToSquared(Tn))}this.boundingSphere.radius=Math.sqrt(o),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,n=this.attributes;if(t===null||n.position===void 0||n.normal===void 0||n.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=n.position,o=n.normal,u=n.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ki(new Float32Array(4*s.count),4));const c=this.getAttribute("tangent"),h=[],p=[];for(let G=0;G<s.count;G++)h[G]=new rt,p[G]=new rt;const d=new rt,g=new rt,v=new rt,_=new Fe,x=new Fe,E=new Fe,A=new rt,S=new rt;function y(G,D,C){d.fromBufferAttribute(s,G),g.fromBufferAttribute(s,D),v.fromBufferAttribute(s,C),_.fromBufferAttribute(u,G),x.fromBufferAttribute(u,D),E.fromBufferAttribute(u,C),g.sub(d),v.sub(d),x.sub(_),E.sub(_);const H=1/(x.x*E.y-E.x*x.y);isFinite(H)&&(A.copy(g).multiplyScalar(E.y).addScaledVector(v,-x.y).multiplyScalar(H),S.copy(v).multiplyScalar(x.x).addScaledVector(g,-E.x).multiplyScalar(H),h[G].add(A),h[D].add(A),h[C].add(A),p[G].add(S),p[D].add(S),p[C].add(S))}let N=this.groups;N.length===0&&(N=[{start:0,count:t.count}]);for(let G=0,D=N.length;G<D;++G){const C=N[G],H=C.start,$=C.count;for(let lt=H,ht=H+$;lt<ht;lt+=3)y(t.getX(lt+0),t.getX(lt+1),t.getX(lt+2))}const U=new rt,w=new rt,P=new rt,F=new rt;function z(G){P.fromBufferAttribute(o,G),F.copy(P);const D=h[G];U.copy(D),U.sub(P.multiplyScalar(P.dot(D))).normalize(),w.crossVectors(F,D);const H=w.dot(p[G])<0?-1:1;c.setXYZW(G,U.x,U.y,U.z,H)}for(let G=0,D=N.length;G<D;++G){const C=N[G],H=C.start,$=C.count;for(let lt=H,ht=H+$;lt<ht;lt+=3)z(t.getX(lt+0)),z(t.getX(lt+1)),z(t.getX(lt+2))}}computeVertexNormals(){const t=this.index,n=this.getAttribute("position");if(n!==void 0){let s=this.getAttribute("normal");if(s===void 0)s=new ki(new Float32Array(n.count*3),3),this.setAttribute("normal",s);else for(let _=0,x=s.count;_<x;_++)s.setXYZ(_,0,0,0);const o=new rt,u=new rt,c=new rt,h=new rt,p=new rt,d=new rt,g=new rt,v=new rt;if(t)for(let _=0,x=t.count;_<x;_+=3){const E=t.getX(_+0),A=t.getX(_+1),S=t.getX(_+2);o.fromBufferAttribute(n,E),u.fromBufferAttribute(n,A),c.fromBufferAttribute(n,S),g.subVectors(c,u),v.subVectors(o,u),g.cross(v),h.fromBufferAttribute(s,E),p.fromBufferAttribute(s,A),d.fromBufferAttribute(s,S),h.add(g),p.add(g),d.add(g),s.setXYZ(E,h.x,h.y,h.z),s.setXYZ(A,p.x,p.y,p.z),s.setXYZ(S,d.x,d.y,d.z)}else for(let _=0,x=n.count;_<x;_+=3)o.fromBufferAttribute(n,_+0),u.fromBufferAttribute(n,_+1),c.fromBufferAttribute(n,_+2),g.subVectors(c,u),v.subVectors(o,u),g.cross(v),s.setXYZ(_+0,g.x,g.y,g.z),s.setXYZ(_+1,g.x,g.y,g.z),s.setXYZ(_+2,g.x,g.y,g.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let n=0,s=t.count;n<s;n++)Tn.fromBufferAttribute(t,n),Tn.normalize(),t.setXYZ(n,Tn.x,Tn.y,Tn.z)}toNonIndexed(){function t(h,p){const d=h.array,g=h.itemSize,v=h.normalized,_=new d.constructor(p.length*g);let x=0,E=0;for(let A=0,S=p.length;A<S;A++){h.isInterleavedBufferAttribute?x=p[A]*h.data.stride+h.offset:x=p[A]*g;for(let y=0;y<g;y++)_[E++]=d[x++]}return new ki(_,g,v)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const n=new qs,s=this.index.array,o=this.attributes;for(const h in o){const p=o[h],d=t(p,s);n.setAttribute(h,d)}const u=this.morphAttributes;for(const h in u){const p=[],d=u[h];for(let g=0,v=d.length;g<v;g++){const _=d[g],x=t(_,s);p.push(x)}n.morphAttributes[h]=p}n.morphTargetsRelative=this.morphTargetsRelative;const c=this.groups;for(let h=0,p=c.length;h<p;h++){const d=c[h];n.addGroup(d.start,d.count,d.materialIndex)}return n}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const p=this.parameters;for(const d in p)p[d]!==void 0&&(t[d]=p[d]);return t}t.data={attributes:{}};const n=this.index;n!==null&&(t.data.index={type:n.array.constructor.name,array:Array.prototype.slice.call(n.array)});const s=this.attributes;for(const p in s){const d=s[p];t.data.attributes[p]=d.toJSON(t.data)}const o={};let u=!1;for(const p in this.morphAttributes){const d=this.morphAttributes[p],g=[];for(let v=0,_=d.length;v<_;v++){const x=d[v];g.push(x.toJSON(t.data))}g.length>0&&(o[p]=g,u=!0)}u&&(t.data.morphAttributes=o,t.data.morphTargetsRelative=this.morphTargetsRelative);const c=this.groups;c.length>0&&(t.data.groups=JSON.parse(JSON.stringify(c)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const n={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const o=t.attributes;for(const d in o){const g=o[d];this.setAttribute(d,g.clone(n))}const u=t.morphAttributes;for(const d in u){const g=[],v=u[d];for(let _=0,x=v.length;_<x;_++)g.push(v[_].clone(n));this.morphAttributes[d]=g}this.morphTargetsRelative=t.morphTargetsRelative;const c=t.groups;for(let d=0,g=c.length;d<g;d++){const v=c[d];this.addGroup(v.start,v.count,v.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Y_=new vn,bs=new cA,sc=new hm,j_=new rt,rc=new rt,oc=new rt,lc=new rt,Md=new rt,uc=new rt,K_=new rt,cc=new rt;class Gi extends ri{constructor(t=new qs,n=new aS){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=n,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,n){return super.copy(t,n),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const n=this.geometry.morphAttributes,s=Object.keys(n);if(s.length>0){const o=n[s[0]];if(o!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,c=o.length;u<c;u++){const h=o[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(t,n){const s=this.geometry,o=s.attributes.position,u=s.morphAttributes.position,c=s.morphTargetsRelative;n.fromBufferAttribute(o,t);const h=this.morphTargetInfluences;if(u&&h){uc.set(0,0,0);for(let p=0,d=u.length;p<d;p++){const g=h[p],v=u[p];g!==0&&(Md.fromBufferAttribute(v,t),c?uc.addScaledVector(Md,g):uc.addScaledVector(Md.sub(n),g))}n.add(uc)}return n}raycast(t,n){const s=this.geometry,o=this.material,u=this.matrixWorld;o!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),sc.copy(s.boundingSphere),sc.applyMatrix4(u),bs.copy(t.ray).recast(t.near),!(sc.containsPoint(bs.origin)===!1&&(bs.intersectSphere(sc,j_)===null||bs.origin.distanceToSquared(j_)>(t.far-t.near)**2))&&(Y_.copy(u).invert(),bs.copy(t.ray).applyMatrix4(Y_),!(s.boundingBox!==null&&bs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,n,bs)))}_computeIntersections(t,n,s){let o;const u=this.geometry,c=this.material,h=u.index,p=u.attributes.position,d=u.attributes.uv,g=u.attributes.uv1,v=u.attributes.normal,_=u.groups,x=u.drawRange;if(h!==null)if(Array.isArray(c))for(let E=0,A=_.length;E<A;E++){const S=_[E],y=c[S.materialIndex],N=Math.max(S.start,x.start),U=Math.min(h.count,Math.min(S.start+S.count,x.start+x.count));for(let w=N,P=U;w<P;w+=3){const F=h.getX(w),z=h.getX(w+1),G=h.getX(w+2);o=fc(this,y,t,s,d,g,v,F,z,G),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=S.materialIndex,n.push(o))}}else{const E=Math.max(0,x.start),A=Math.min(h.count,x.start+x.count);for(let S=E,y=A;S<y;S+=3){const N=h.getX(S),U=h.getX(S+1),w=h.getX(S+2);o=fc(this,c,t,s,d,g,v,N,U,w),o&&(o.faceIndex=Math.floor(S/3),n.push(o))}}else if(p!==void 0)if(Array.isArray(c))for(let E=0,A=_.length;E<A;E++){const S=_[E],y=c[S.materialIndex],N=Math.max(S.start,x.start),U=Math.min(p.count,Math.min(S.start+S.count,x.start+x.count));for(let w=N,P=U;w<P;w+=3){const F=w,z=w+1,G=w+2;o=fc(this,y,t,s,d,g,v,F,z,G),o&&(o.faceIndex=Math.floor(w/3),o.face.materialIndex=S.materialIndex,n.push(o))}}else{const E=Math.max(0,x.start),A=Math.min(p.count,x.start+x.count);for(let S=E,y=A;S<y;S+=3){const N=S,U=S+1,w=S+2;o=fc(this,c,t,s,d,g,v,N,U,w),o&&(o.faceIndex=Math.floor(S/3),n.push(o))}}}}function xA(i,t,n,s,o,u,c,h){let p;if(t.side===Zn?p=s.intersectTriangle(c,u,o,!0,h):p=s.intersectTriangle(o,u,c,t.side===is,h),p===null)return null;cc.copy(h),cc.applyMatrix4(i.matrixWorld);const d=n.ray.origin.distanceTo(cc);return d<n.near||d>n.far?null:{distance:d,point:cc.clone(),object:i}}function fc(i,t,n,s,o,u,c,h,p,d){i.getVertexPosition(h,rc),i.getVertexPosition(p,oc),i.getVertexPosition(d,lc);const g=xA(i,t,n,s,rc,oc,lc,K_);if(g){const v=new rt;Di.getBarycoord(K_,rc,oc,lc,v),o&&(g.uv=Di.getInterpolatedAttribute(o,h,p,d,v,new Fe)),u&&(g.uv1=Di.getInterpolatedAttribute(u,h,p,d,v,new Fe)),c&&(g.normal=Di.getInterpolatedAttribute(c,h,p,d,v,new rt),g.normal.dot(s.direction)>0&&g.normal.multiplyScalar(-1));const _={a:h,b:p,c:d,normal:new rt,materialIndex:0};Di.getNormal(rc,oc,lc,_.normal),g.face=_,g.barycoord=v}return g}class Nl extends qs{constructor(t=1,n=1,s=1,o=1,u=1,c=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:n,depth:s,widthSegments:o,heightSegments:u,depthSegments:c};const h=this;o=Math.floor(o),u=Math.floor(u),c=Math.floor(c);const p=[],d=[],g=[],v=[];let _=0,x=0;E("z","y","x",-1,-1,s,n,t,c,u,0),E("z","y","x",1,-1,s,n,-t,c,u,1),E("x","z","y",1,1,t,s,n,o,c,2),E("x","z","y",1,-1,t,s,-n,o,c,3),E("x","y","z",1,-1,t,n,s,o,u,4),E("x","y","z",-1,-1,t,n,-s,o,u,5),this.setIndex(p),this.setAttribute("position",new zs(d,3)),this.setAttribute("normal",new zs(g,3)),this.setAttribute("uv",new zs(v,2));function E(A,S,y,N,U,w,P,F,z,G,D){const C=w/z,H=P/G,$=w/2,lt=P/2,ht=F/2,ot=z+1,B=G+1;let q=0,W=0;const mt=new rt;for(let L=0;L<B;L++){const Z=L*H-lt;for(let pt=0;pt<ot;pt++){const xt=pt*C-$;mt[A]=xt*N,mt[S]=Z*U,mt[y]=ht,d.push(mt.x,mt.y,mt.z),mt[A]=0,mt[S]=0,mt[y]=F>0?1:-1,g.push(mt.x,mt.y,mt.z),v.push(pt/z),v.push(1-L/G),q+=1}}for(let L=0;L<G;L++)for(let Z=0;Z<z;Z++){const pt=_+Z+ot*L,xt=_+Z+ot*(L+1),wt=_+(Z+1)+ot*(L+1),Vt=_+(Z+1)+ot*L;p.push(pt,xt,Vt),p.push(xt,wt,Vt),W+=6}h.addGroup(x,W,D),x+=W,_+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Nl(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function eo(i){const t={};for(const n in i){t[n]={};for(const s in i[n]){const o=i[n][s];o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)?o.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[n][s]=null):t[n][s]=o.clone():Array.isArray(o)?t[n][s]=o.slice():t[n][s]=o}}return t}function Vn(i){const t={};for(let n=0;n<i.length;n++){const s=eo(i[n]);for(const o in s)t[o]=s[o]}return t}function SA(i){const t=[];for(let n=0;n<i.length;n++)t.push(i[n].clone());return t}function oS(i){const t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ae.workingColorSpace}const MA={clone:eo,merge:Vn};var EA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,TA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ya extends zc{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=EA,this.fragmentShader=TA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=eo(t.uniforms),this.uniformsGroups=SA(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const n=super.toJSON(t);n.glslVersion=this.glslVersion,n.uniforms={};for(const o in this.uniforms){const c=this.uniforms[o].value;c&&c.isTexture?n.uniforms[o]={type:"t",value:c.toJSON(t).uuid}:c&&c.isColor?n.uniforms[o]={type:"c",value:c.getHex()}:c&&c.isVector2?n.uniforms[o]={type:"v2",value:c.toArray()}:c&&c.isVector3?n.uniforms[o]={type:"v3",value:c.toArray()}:c&&c.isVector4?n.uniforms[o]={type:"v4",value:c.toArray()}:c&&c.isMatrix3?n.uniforms[o]={type:"m3",value:c.toArray()}:c&&c.isMatrix4?n.uniforms[o]={type:"m4",value:c.toArray()}:n.uniforms[o]={value:c}}Object.keys(this.defines).length>0&&(n.defines=this.defines),n.vertexShader=this.vertexShader,n.fragmentShader=this.fragmentShader,n.lights=this.lights,n.clipping=this.clipping;const s={};for(const o in this.extensions)this.extensions[o]===!0&&(s[o]=!0);return Object.keys(s).length>0&&(n.extensions=s),n}}class lS extends ri{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vn,this.projectionMatrix=new vn,this.projectionMatrixInverse=new vn,this.coordinateSystem=Hi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,n){return super.copy(t,n),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,n){super.updateWorldMatrix(t,n),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const Ja=new rt,Z_=new Fe,Q_=new Fe;class _i extends lS{constructor(t=50,n=1,s=.1,o=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=o,this.focus=10,this.aspect=n,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const n=.5*this.getFilmHeight()/t;this.fov=Np*2*Math.atan(n),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(ed*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Np*2*Math.atan(Math.tan(ed*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,n,s){Ja.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ja.x,Ja.y).multiplyScalar(-t/Ja.z),Ja.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ja.x,Ja.y).multiplyScalar(-t/Ja.z)}getViewSize(t,n){return this.getViewBounds(t,Z_,Q_),n.subVectors(Q_,Z_)}setViewOffset(t,n,s,o,u,c){this.aspect=t/n,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=o,this.view.width=u,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let n=t*Math.tan(ed*.5*this.fov)/this.zoom,s=2*n,o=this.aspect*s,u=-.5*o;const c=this.view;if(this.view!==null&&this.view.enabled){const p=c.fullWidth,d=c.fullHeight;u+=c.offsetX*o/p,n-=c.offsetY*s/d,o*=c.width/p,s*=c.height/d}const h=this.filmOffset;h!==0&&(u+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+o,n,n-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.fov=this.fov,n.object.zoom=this.zoom,n.object.near=this.near,n.object.far=this.far,n.object.focus=this.focus,n.object.aspect=this.aspect,this.view!==null&&(n.object.view=Object.assign({},this.view)),n.object.filmGauge=this.filmGauge,n.object.filmOffset=this.filmOffset,n}}const Fr=-90,zr=1;class bA extends ri{constructor(t,n,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const o=new _i(Fr,zr,t,n);o.layers=this.layers,this.add(o);const u=new _i(Fr,zr,t,n);u.layers=this.layers,this.add(u);const c=new _i(Fr,zr,t,n);c.layers=this.layers,this.add(c);const h=new _i(Fr,zr,t,n);h.layers=this.layers,this.add(h);const p=new _i(Fr,zr,t,n);p.layers=this.layers,this.add(p);const d=new _i(Fr,zr,t,n);d.layers=this.layers,this.add(d)}updateCoordinateSystem(){const t=this.coordinateSystem,n=this.children.concat(),[s,o,u,c,h,p]=n;for(const d of n)this.remove(d);if(t===Hi)s.up.set(0,1,0),s.lookAt(1,0,0),o.up.set(0,1,0),o.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),c.up.set(0,0,1),c.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Uc)s.up.set(0,-1,0),s.lookAt(-1,0,0),o.up.set(0,-1,0),o.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),c.up.set(0,0,-1),c.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const d of n)this.add(d),d.updateMatrixWorld()}update(t,n){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:o}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,c,h,p,d,g]=this.children,v=t.getRenderTarget(),_=t.getActiveCubeFace(),x=t.getActiveMipmapLevel(),E=t.xr.enabled;t.xr.enabled=!1;const A=s.texture.generateMipmaps;s.texture.generateMipmaps=!1,t.setRenderTarget(s,0,o),t.render(n,u),t.setRenderTarget(s,1,o),t.render(n,c),t.setRenderTarget(s,2,o),t.render(n,h),t.setRenderTarget(s,3,o),t.render(n,p),t.setRenderTarget(s,4,o),t.render(n,d),s.texture.generateMipmaps=A,t.setRenderTarget(s,5,o),t.render(n,g),t.setRenderTarget(v,_,x),t.xr.enabled=E,s.texture.needsPMREMUpdate=!0}}class uS extends Gn{constructor(t=[],n=Jr,s,o,u,c,h,p,d,g){super(t,n,s,o,u,c,h,p,d,g),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class AA extends ks{constructor(t=1,n={}){super(t,t,n),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},o=[s,s,s,s,s,s];this.texture=new uS(o),this._setTextureOptions(n),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,n){this.texture.type=n.type,this.texture.colorSpace=n.colorSpace,this.texture.generateMipmaps=n.generateMipmaps,this.texture.minFilter=n.minFilter,this.texture.magFilter=n.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},o=new Nl(5,5,5),u=new ya({name:"CubemapFromEquirect",uniforms:eo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:Zn,blending:es});u.uniforms.tEquirect.value=n;const c=new Gi(o,u),h=n.minFilter;return n.minFilter===Bs&&(n.minFilter=Vi),new bA(1,10,this).update(t,c),n.minFilter=h,c.geometry.dispose(),c.material.dispose(),this}clear(t,n=!0,s=!0,o=!0){const u=t.getRenderTarget();for(let c=0;c<6;c++)t.setRenderTarget(this,c),t.clear(n,s,o);t.setRenderTarget(u)}}class hc extends ri{constructor(){super(),this.isGroup=!0,this.type="Group"}}const RA={type:"move"};class Ed{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new hc,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new hc,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new rt,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new rt),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new hc,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new rt,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new rt),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const n=this._hand;if(n)for(const s of t.hand.values())this._getHandJoint(n,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,n,s){let o=null,u=null,c=null;const h=this._targetRay,p=this._grip,d=this._hand;if(t&&n.session.visibilityState!=="visible-blurred"){if(d&&t.hand){c=!0;for(const A of t.hand.values()){const S=n.getJointPose(A,s),y=this._getHandJoint(d,A);S!==null&&(y.matrix.fromArray(S.transform.matrix),y.matrix.decompose(y.position,y.rotation,y.scale),y.matrixWorldNeedsUpdate=!0,y.jointRadius=S.radius),y.visible=S!==null}const g=d.joints["index-finger-tip"],v=d.joints["thumb-tip"],_=g.position.distanceTo(v.position),x=.02,E=.005;d.inputState.pinching&&_>x+E?(d.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!d.inputState.pinching&&_<=x-E&&(d.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(u=n.getPose(t.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1));h!==null&&(o=n.getPose(t.targetRaySpace,s),o===null&&u!==null&&(o=u),o!==null&&(h.matrix.fromArray(o.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,o.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(o.linearVelocity)):h.hasLinearVelocity=!1,o.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(o.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(RA)))}return h!==null&&(h.visible=o!==null),p!==null&&(p.visible=u!==null),d!==null&&(d.visible=c!==null),this}_getHandJoint(t,n){if(t.joints[n.jointName]===void 0){const s=new hc;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[n.jointName]=s,t.add(s)}return t.joints[n.jointName]}}class CA extends ri{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new _a,this.environmentIntensity=1,this.environmentRotation=new _a,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,n){return super.copy(t,n),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const n=super.toJSON(t);return this.fog!==null&&(n.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(n.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(n.object.backgroundIntensity=this.backgroundIntensity),n.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(n.object.environmentIntensity=this.environmentIntensity),n.object.environmentRotation=this.environmentRotation.toArray(),n}}const Td=new rt,wA=new rt,DA=new fe;class Ds{constructor(t=new rt(1,0,0),n=0){this.isPlane=!0,this.normal=t,this.constant=n}set(t,n){return this.normal.copy(t),this.constant=n,this}setComponents(t,n,s,o){return this.normal.set(t,n,s),this.constant=o,this}setFromNormalAndCoplanarPoint(t,n){return this.normal.copy(t),this.constant=-n.dot(this.normal),this}setFromCoplanarPoints(t,n,s){const o=Td.subVectors(s,n).cross(wA.subVectors(t,n)).normalize();return this.setFromNormalAndCoplanarPoint(o,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,n){return n.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,n){const s=t.delta(Td),o=this.normal.dot(s);if(o===0)return this.distanceToPoint(t.start)===0?n.copy(t.start):null;const u=-(t.start.dot(this.normal)+this.constant)/o;return u<0||u>1?null:n.copy(t.start).addScaledVector(s,u)}intersectsLine(t){const n=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return n<0&&s>0||s<0&&n>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,n){const s=n||DA.getNormalMatrix(t),o=this.coplanarPoint(Td).applyMatrix4(t),u=this.normal.applyMatrix3(s).normalize();return this.constant=-o.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const As=new hm,UA=new Fe(.5,.5),dc=new rt;class cS{constructor(t=new Ds,n=new Ds,s=new Ds,o=new Ds,u=new Ds,c=new Ds){this.planes=[t,n,s,o,u,c]}set(t,n,s,o,u,c){const h=this.planes;return h[0].copy(t),h[1].copy(n),h[2].copy(s),h[3].copy(o),h[4].copy(u),h[5].copy(c),this}copy(t){const n=this.planes;for(let s=0;s<6;s++)n[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,n=Hi,s=!1){const o=this.planes,u=t.elements,c=u[0],h=u[1],p=u[2],d=u[3],g=u[4],v=u[5],_=u[6],x=u[7],E=u[8],A=u[9],S=u[10],y=u[11],N=u[12],U=u[13],w=u[14],P=u[15];if(o[0].setComponents(d-c,x-g,y-E,P-N).normalize(),o[1].setComponents(d+c,x+g,y+E,P+N).normalize(),o[2].setComponents(d+h,x+v,y+A,P+U).normalize(),o[3].setComponents(d-h,x-v,y-A,P-U).normalize(),s)o[4].setComponents(p,_,S,w).normalize(),o[5].setComponents(d-p,x-_,y-S,P-w).normalize();else if(o[4].setComponents(d-p,x-_,y-S,P-w).normalize(),n===Hi)o[5].setComponents(d+p,x+_,y+S,P+w).normalize();else if(n===Uc)o[5].setComponents(p,_,S,w).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+n);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),As.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const n=t.geometry;n.boundingSphere===null&&n.computeBoundingSphere(),As.copy(n.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(As)}intersectsSprite(t){As.center.set(0,0,0);const n=UA.distanceTo(t.center);return As.radius=.7071067811865476+n,As.applyMatrix4(t.matrixWorld),this.intersectsSphere(As)}intersectsSphere(t){const n=this.planes,s=t.center,o=-t.radius;for(let u=0;u<6;u++)if(n[u].distanceToPoint(s)<o)return!1;return!0}intersectsBox(t){const n=this.planes;for(let s=0;s<6;s++){const o=n[s];if(dc.x=o.normal.x>0?t.max.x:t.min.x,dc.y=o.normal.y>0?t.max.y:t.min.y,dc.z=o.normal.z>0?t.max.z:t.min.z,o.distanceToPoint(dc)<0)return!1}return!0}containsPoint(t){const n=this.planes;for(let s=0;s<6;s++)if(n[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class LA extends Gn{constructor(t,n,s,o,u,c,h,p,d){super(t,n,s,o,u,c,h,p,d),this.isCanvasTexture=!0,this.needsUpdate=!0}}class fS extends Gn{constructor(t,n,s=Gs,o,u,c,h=yi,p=yi,d,g=Sl,v=1){if(g!==Sl&&g!==Ml)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const _={width:t,height:n,depth:v};super(_,o,u,c,h,p,g,s,d),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new fm(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const n=super.toJSON(t);return this.compareFunction!==null&&(n.compareFunction=this.compareFunction),n}}class hS extends Gn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Ol extends qs{constructor(t=1,n=1,s=1,o=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:n,widthSegments:s,heightSegments:o};const u=t/2,c=n/2,h=Math.floor(s),p=Math.floor(o),d=h+1,g=p+1,v=t/h,_=n/p,x=[],E=[],A=[],S=[];for(let y=0;y<g;y++){const N=y*_-c;for(let U=0;U<d;U++){const w=U*v-u;E.push(w,-N,0),A.push(0,0,1),S.push(U/h),S.push(1-y/p)}}for(let y=0;y<p;y++)for(let N=0;N<h;N++){const U=N+d*y,w=N+d*(y+1),P=N+1+d*(y+1),F=N+1+d*y;x.push(U,w,F),x.push(w,P,F)}this.setIndex(x),this.setAttribute("position",new zs(E,3)),this.setAttribute("normal",new zs(A,3)),this.setAttribute("uv",new zs(S,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ol(t.width,t.height,t.widthSegments,t.heightSegments)}}class PA extends zc{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=kb,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class NA extends zc{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}class OA extends lS{constructor(t=-1,n=1,s=1,o=-1,u=.1,c=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=n,this.top=s,this.bottom=o,this.near=u,this.far=c,this.updateProjectionMatrix()}copy(t,n){return super.copy(t,n),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,n,s,o,u,c){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=n,this.view.offsetX=s,this.view.offsetY=o,this.view.width=u,this.view.height=c,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),n=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,o=(this.top+this.bottom)/2;let u=s-t,c=s+t,h=o+n,p=o-n;if(this.view!==null&&this.view.enabled){const d=(this.right-this.left)/this.view.fullWidth/this.zoom,g=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=d*this.view.offsetX,c=u+d*this.view.width,h-=g*this.view.offsetY,p=h-g*this.view.height}this.projectionMatrix.makeOrthographic(u,c,h,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const n=super.toJSON(t);return n.object.zoom=this.zoom,n.object.left=this.left,n.object.right=this.right,n.object.top=this.top,n.object.bottom=this.bottom,n.object.near=this.near,n.object.far=this.far,this.view!==null&&(n.object.view=Object.assign({},this.view)),n}}class BA extends _i{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}}function J_(i,t,n,s){const o=IA(s);switch(n){case Kx:return i*t;case Qx:return i*t/o.components*o.byteLength;case lm:return i*t/o.components*o.byteLength;case Jx:return i*t*2/o.components*o.byteLength;case um:return i*t*2/o.components*o.byteLength;case Zx:return i*t*3/o.components*o.byteLength;case Ui:return i*t*4/o.components*o.byteLength;case cm:return i*t*4/o.components*o.byteLength;case Sc:case Mc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ec:case Tc:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case op:case up:return Math.max(i,16)*Math.max(t,8)/4;case rp:case lp:return Math.max(i,8)*Math.max(t,8)/2;case cp:case fp:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hp:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case dp:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case pp:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case mp:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case gp:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case vp:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case _p:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case yp:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case xp:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Sp:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Mp:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Ep:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Tp:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case bp:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Ap:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Rp:case Cp:case wp:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Dp:case Up:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Lp:case Pp:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${n} format.`)}function IA(i){switch(i){case va:case qx:return{byteLength:1,components:1};case yl:case Wx:case Dl:return{byteLength:2,components:1};case rm:case om:return{byteLength:2,components:4};case Gs:case sm:case ma:return{byteLength:4,components:1};case Yx:case jx:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:am}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=am);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function dS(){let i=null,t=!1,n=null,s=null;function o(u,c){n(u,c),s=i.requestAnimationFrame(o)}return{start:function(){t!==!0&&n!==null&&(s=i.requestAnimationFrame(o),t=!0)},stop:function(){i.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(u){n=u},setContext:function(u){i=u}}}function FA(i){const t=new WeakMap;function n(h,p){const d=h.array,g=h.usage,v=d.byteLength,_=i.createBuffer();i.bindBuffer(p,_),i.bufferData(p,d,g),h.onUploadCallback();let x;if(d instanceof Float32Array)x=i.FLOAT;else if(typeof Float16Array<"u"&&d instanceof Float16Array)x=i.HALF_FLOAT;else if(d instanceof Uint16Array)h.isFloat16BufferAttribute?x=i.HALF_FLOAT:x=i.UNSIGNED_SHORT;else if(d instanceof Int16Array)x=i.SHORT;else if(d instanceof Uint32Array)x=i.UNSIGNED_INT;else if(d instanceof Int32Array)x=i.INT;else if(d instanceof Int8Array)x=i.BYTE;else if(d instanceof Uint8Array)x=i.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)x=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:x,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:v}}function s(h,p,d){const g=p.array,v=p.updateRanges;if(i.bindBuffer(d,h),v.length===0)i.bufferSubData(d,0,g);else{v.sort((x,E)=>x.start-E.start);let _=0;for(let x=1;x<v.length;x++){const E=v[_],A=v[x];A.start<=E.start+E.count+1?E.count=Math.max(E.count,A.start+A.count-E.start):(++_,v[_]=A)}v.length=_+1;for(let x=0,E=v.length;x<E;x++){const A=v[x];i.bufferSubData(d,A.start*g.BYTES_PER_ELEMENT,g,A.start,A.count)}p.clearUpdateRanges()}p.onUploadCallback()}function o(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=t.get(h);p&&(i.deleteBuffer(p.buffer),t.delete(h))}function c(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const g=t.get(h);(!g||g.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const d=t.get(h);if(d===void 0)t.set(h,n(h,p));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(d.buffer,h,p),d.version=h.version}}return{get:o,remove:u,update:c}}var zA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,VA=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,HA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,GA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,kA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,XA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qA=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,WA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,YA=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,jA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,KA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,ZA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,QA=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,JA=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,$A=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,t1=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,e1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,n1=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,i1=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,a1=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,s1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,r1=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,o1=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,l1=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,u1=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,c1=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,f1=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,h1=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,d1=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,p1=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,m1="gl_FragColor = linearToOutputTexel( gl_FragColor );",g1=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,v1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,_1=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,y1=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,x1=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,S1=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,M1=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,E1=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,T1=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,b1=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,A1=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,R1=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,C1=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,w1=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,D1=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,U1=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,L1=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,P1=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,N1=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,O1=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,B1=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,I1=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,F1=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,z1=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,V1=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,H1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,G1=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,k1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,X1=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,q1=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,W1=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Y1=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,j1=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,K1=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Z1=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Q1=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,J1=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$1=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,tR=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,eR=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,nR=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,iR=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,aR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rR=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,oR=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,lR=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,uR=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,fR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dR=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,pR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,mR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,gR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,vR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_R=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,yR=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,xR=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,SR=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,MR=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ER=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,TR=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bR=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,AR=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,RR=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,CR=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wR=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,DR=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,UR=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,LR=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,PR=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,NR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,OR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,BR=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,IR=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const FR=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,zR=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,VR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,HR=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,GR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,kR=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,XR=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,qR=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,WR=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,YR=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,jR=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,KR=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZR=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,QR=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,JR=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,$R=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,tC=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,eC=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,nC=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,iC=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,aC=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,sC=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,rC=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,oC=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lC=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,uC=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,cC=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,fC=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,hC=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,dC=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,pC=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,mC=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,gC=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,vC=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,pe={alphahash_fragment:zA,alphahash_pars_fragment:VA,alphamap_fragment:HA,alphamap_pars_fragment:GA,alphatest_fragment:kA,alphatest_pars_fragment:XA,aomap_fragment:qA,aomap_pars_fragment:WA,batching_pars_vertex:YA,batching_vertex:jA,begin_vertex:KA,beginnormal_vertex:ZA,bsdfs:QA,iridescence_fragment:JA,bumpmap_pars_fragment:$A,clipping_planes_fragment:t1,clipping_planes_pars_fragment:e1,clipping_planes_pars_vertex:n1,clipping_planes_vertex:i1,color_fragment:a1,color_pars_fragment:s1,color_pars_vertex:r1,color_vertex:o1,common:l1,cube_uv_reflection_fragment:u1,defaultnormal_vertex:c1,displacementmap_pars_vertex:f1,displacementmap_vertex:h1,emissivemap_fragment:d1,emissivemap_pars_fragment:p1,colorspace_fragment:m1,colorspace_pars_fragment:g1,envmap_fragment:v1,envmap_common_pars_fragment:_1,envmap_pars_fragment:y1,envmap_pars_vertex:x1,envmap_physical_pars_fragment:U1,envmap_vertex:S1,fog_vertex:M1,fog_pars_vertex:E1,fog_fragment:T1,fog_pars_fragment:b1,gradientmap_pars_fragment:A1,lightmap_pars_fragment:R1,lights_lambert_fragment:C1,lights_lambert_pars_fragment:w1,lights_pars_begin:D1,lights_toon_fragment:L1,lights_toon_pars_fragment:P1,lights_phong_fragment:N1,lights_phong_pars_fragment:O1,lights_physical_fragment:B1,lights_physical_pars_fragment:I1,lights_fragment_begin:F1,lights_fragment_maps:z1,lights_fragment_end:V1,logdepthbuf_fragment:H1,logdepthbuf_pars_fragment:G1,logdepthbuf_pars_vertex:k1,logdepthbuf_vertex:X1,map_fragment:q1,map_pars_fragment:W1,map_particle_fragment:Y1,map_particle_pars_fragment:j1,metalnessmap_fragment:K1,metalnessmap_pars_fragment:Z1,morphinstance_vertex:Q1,morphcolor_vertex:J1,morphnormal_vertex:$1,morphtarget_pars_vertex:tR,morphtarget_vertex:eR,normal_fragment_begin:nR,normal_fragment_maps:iR,normal_pars_fragment:aR,normal_pars_vertex:sR,normal_vertex:rR,normalmap_pars_fragment:oR,clearcoat_normal_fragment_begin:lR,clearcoat_normal_fragment_maps:uR,clearcoat_pars_fragment:cR,iridescence_pars_fragment:fR,opaque_fragment:hR,packing:dR,premultiplied_alpha_fragment:pR,project_vertex:mR,dithering_fragment:gR,dithering_pars_fragment:vR,roughnessmap_fragment:_R,roughnessmap_pars_fragment:yR,shadowmap_pars_fragment:xR,shadowmap_pars_vertex:SR,shadowmap_vertex:MR,shadowmask_pars_fragment:ER,skinbase_vertex:TR,skinning_pars_vertex:bR,skinning_vertex:AR,skinnormal_vertex:RR,specularmap_fragment:CR,specularmap_pars_fragment:wR,tonemapping_fragment:DR,tonemapping_pars_fragment:UR,transmission_fragment:LR,transmission_pars_fragment:PR,uv_pars_fragment:NR,uv_pars_vertex:OR,uv_vertex:BR,worldpos_vertex:IR,background_vert:FR,background_frag:zR,backgroundCube_vert:VR,backgroundCube_frag:HR,cube_vert:GR,cube_frag:kR,depth_vert:XR,depth_frag:qR,distanceRGBA_vert:WR,distanceRGBA_frag:YR,equirect_vert:jR,equirect_frag:KR,linedashed_vert:ZR,linedashed_frag:QR,meshbasic_vert:JR,meshbasic_frag:$R,meshlambert_vert:tC,meshlambert_frag:eC,meshmatcap_vert:nC,meshmatcap_frag:iC,meshnormal_vert:aC,meshnormal_frag:sC,meshphong_vert:rC,meshphong_frag:oC,meshphysical_vert:lC,meshphysical_frag:uC,meshtoon_vert:cC,meshtoon_frag:fC,points_vert:hC,points_frag:dC,shadow_vert:pC,shadow_frag:mC,sprite_vert:gC,sprite_frag:vC},Pt={common:{diffuse:{value:new Ie(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new fe}},envmap:{envMap:{value:null},envMapRotation:{value:new fe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new fe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new fe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new fe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new fe},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new fe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new fe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new fe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new fe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ie(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ie(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0},uvTransform:{value:new fe}},sprite:{diffuse:{value:new Ie(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new fe},alphaMap:{value:null},alphaMapTransform:{value:new fe},alphaTest:{value:0}}},zi={basic:{uniforms:Vn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.fog]),vertexShader:pe.meshbasic_vert,fragmentShader:pe.meshbasic_frag},lambert:{uniforms:Vn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ie(0)}}]),vertexShader:pe.meshlambert_vert,fragmentShader:pe.meshlambert_frag},phong:{uniforms:Vn([Pt.common,Pt.specularmap,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,Pt.lights,{emissive:{value:new Ie(0)},specular:{value:new Ie(1118481)},shininess:{value:30}}]),vertexShader:pe.meshphong_vert,fragmentShader:pe.meshphong_frag},standard:{uniforms:Vn([Pt.common,Pt.envmap,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.roughnessmap,Pt.metalnessmap,Pt.fog,Pt.lights,{emissive:{value:new Ie(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag},toon:{uniforms:Vn([Pt.common,Pt.aomap,Pt.lightmap,Pt.emissivemap,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.gradientmap,Pt.fog,Pt.lights,{emissive:{value:new Ie(0)}}]),vertexShader:pe.meshtoon_vert,fragmentShader:pe.meshtoon_frag},matcap:{uniforms:Vn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,Pt.fog,{matcap:{value:null}}]),vertexShader:pe.meshmatcap_vert,fragmentShader:pe.meshmatcap_frag},points:{uniforms:Vn([Pt.points,Pt.fog]),vertexShader:pe.points_vert,fragmentShader:pe.points_frag},dashed:{uniforms:Vn([Pt.common,Pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:pe.linedashed_vert,fragmentShader:pe.linedashed_frag},depth:{uniforms:Vn([Pt.common,Pt.displacementmap]),vertexShader:pe.depth_vert,fragmentShader:pe.depth_frag},normal:{uniforms:Vn([Pt.common,Pt.bumpmap,Pt.normalmap,Pt.displacementmap,{opacity:{value:1}}]),vertexShader:pe.meshnormal_vert,fragmentShader:pe.meshnormal_frag},sprite:{uniforms:Vn([Pt.sprite,Pt.fog]),vertexShader:pe.sprite_vert,fragmentShader:pe.sprite_frag},background:{uniforms:{uvTransform:{value:new fe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:pe.background_vert,fragmentShader:pe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new fe}},vertexShader:pe.backgroundCube_vert,fragmentShader:pe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:pe.cube_vert,fragmentShader:pe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:pe.equirect_vert,fragmentShader:pe.equirect_frag},distanceRGBA:{uniforms:Vn([Pt.common,Pt.displacementmap,{referencePosition:{value:new rt},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:pe.distanceRGBA_vert,fragmentShader:pe.distanceRGBA_frag},shadow:{uniforms:Vn([Pt.lights,Pt.fog,{color:{value:new Ie(0)},opacity:{value:1}}]),vertexShader:pe.shadow_vert,fragmentShader:pe.shadow_frag}};zi.physical={uniforms:Vn([zi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new fe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new fe},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new fe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new fe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new fe},sheen:{value:0},sheenColor:{value:new Ie(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new fe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new fe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new fe},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new fe},attenuationDistance:{value:0},attenuationColor:{value:new Ie(0)},specularColor:{value:new Ie(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new fe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new fe},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new fe}}]),vertexShader:pe.meshphysical_vert,fragmentShader:pe.meshphysical_frag};const pc={r:0,b:0,g:0},Rs=new _a,_C=new vn;function yC(i,t,n,s,o,u,c){const h=new Ie(0);let p=u===!0?0:1,d,g,v=null,_=0,x=null;function E(U){let w=U.isScene===!0?U.background:null;return w&&w.isTexture&&(w=(U.backgroundBlurriness>0?n:t).get(w)),w}function A(U){let w=!1;const P=E(U);P===null?y(h,p):P&&P.isColor&&(y(P,1),w=!0);const F=i.xr.getEnvironmentBlendMode();F==="additive"?s.buffers.color.setClear(0,0,0,1,c):F==="alpha-blend"&&s.buffers.color.setClear(0,0,0,0,c),(i.autoClear||w)&&(s.buffers.depth.setTest(!0),s.buffers.depth.setMask(!0),s.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function S(U,w){const P=E(w);P&&(P.isCubeTexture||P.mapping===Fc)?(g===void 0&&(g=new Gi(new Nl(1,1,1),new ya({name:"BackgroundCubeMaterial",uniforms:eo(zi.backgroundCube.uniforms),vertexShader:zi.backgroundCube.vertexShader,fragmentShader:zi.backgroundCube.fragmentShader,side:Zn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(F,z,G){this.matrixWorld.copyPosition(G.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),o.update(g)),Rs.copy(w.backgroundRotation),Rs.x*=-1,Rs.y*=-1,Rs.z*=-1,P.isCubeTexture&&P.isRenderTargetTexture===!1&&(Rs.y*=-1,Rs.z*=-1),g.material.uniforms.envMap.value=P,g.material.uniforms.flipEnvMap.value=P.isCubeTexture&&P.isRenderTargetTexture===!1?-1:1,g.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4(_C.makeRotationFromEuler(Rs)),g.material.toneMapped=Ae.getTransfer(P.colorSpace)!==Be,(v!==P||_!==P.version||x!==i.toneMapping)&&(g.material.needsUpdate=!0,v=P,_=P.version,x=i.toneMapping),g.layers.enableAll(),U.unshift(g,g.geometry,g.material,0,0,null)):P&&P.isTexture&&(d===void 0&&(d=new Gi(new Ol(2,2),new ya({name:"BackgroundMaterial",uniforms:eo(zi.background.uniforms),vertexShader:zi.background.vertexShader,fragmentShader:zi.background.fragmentShader,side:is,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),Object.defineProperty(d.material,"map",{get:function(){return this.uniforms.t2D.value}}),o.update(d)),d.material.uniforms.t2D.value=P,d.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,d.material.toneMapped=Ae.getTransfer(P.colorSpace)!==Be,P.matrixAutoUpdate===!0&&P.updateMatrix(),d.material.uniforms.uvTransform.value.copy(P.matrix),(v!==P||_!==P.version||x!==i.toneMapping)&&(d.material.needsUpdate=!0,v=P,_=P.version,x=i.toneMapping),d.layers.enableAll(),U.unshift(d,d.geometry,d.material,0,0,null))}function y(U,w){U.getRGB(pc,oS(i)),s.buffers.color.setClear(pc.r,pc.g,pc.b,w,c)}function N(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0)}return{getClearColor:function(){return h},setClearColor:function(U,w=1){h.set(U),p=w,y(h,p)},getClearAlpha:function(){return p},setClearAlpha:function(U){p=U,y(h,p)},render:A,addToRenderList:S,dispose:N}}function xC(i,t){const n=i.getParameter(i.MAX_VERTEX_ATTRIBS),s={},o=_(null);let u=o,c=!1;function h(C,H,$,lt,ht){let ot=!1;const B=v(lt,$,H);u!==B&&(u=B,d(u.object)),ot=x(C,lt,$,ht),ot&&E(C,lt,$,ht),ht!==null&&t.update(ht,i.ELEMENT_ARRAY_BUFFER),(ot||c)&&(c=!1,w(C,H,$,lt),ht!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(ht).buffer))}function p(){return i.createVertexArray()}function d(C){return i.bindVertexArray(C)}function g(C){return i.deleteVertexArray(C)}function v(C,H,$){const lt=$.wireframe===!0;let ht=s[C.id];ht===void 0&&(ht={},s[C.id]=ht);let ot=ht[H.id];ot===void 0&&(ot={},ht[H.id]=ot);let B=ot[lt];return B===void 0&&(B=_(p()),ot[lt]=B),B}function _(C){const H=[],$=[],lt=[];for(let ht=0;ht<n;ht++)H[ht]=0,$[ht]=0,lt[ht]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:H,enabledAttributes:$,attributeDivisors:lt,object:C,attributes:{},index:null}}function x(C,H,$,lt){const ht=u.attributes,ot=H.attributes;let B=0;const q=$.getAttributes();for(const W in q)if(q[W].location>=0){const L=ht[W];let Z=ot[W];if(Z===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(Z=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(Z=C.instanceColor)),L===void 0||L.attribute!==Z||Z&&L.data!==Z.data)return!0;B++}return u.attributesNum!==B||u.index!==lt}function E(C,H,$,lt){const ht={},ot=H.attributes;let B=0;const q=$.getAttributes();for(const W in q)if(q[W].location>=0){let L=ot[W];L===void 0&&(W==="instanceMatrix"&&C.instanceMatrix&&(L=C.instanceMatrix),W==="instanceColor"&&C.instanceColor&&(L=C.instanceColor));const Z={};Z.attribute=L,L&&L.data&&(Z.data=L.data),ht[W]=Z,B++}u.attributes=ht,u.attributesNum=B,u.index=lt}function A(){const C=u.newAttributes;for(let H=0,$=C.length;H<$;H++)C[H]=0}function S(C){y(C,0)}function y(C,H){const $=u.newAttributes,lt=u.enabledAttributes,ht=u.attributeDivisors;$[C]=1,lt[C]===0&&(i.enableVertexAttribArray(C),lt[C]=1),ht[C]!==H&&(i.vertexAttribDivisor(C,H),ht[C]=H)}function N(){const C=u.newAttributes,H=u.enabledAttributes;for(let $=0,lt=H.length;$<lt;$++)H[$]!==C[$]&&(i.disableVertexAttribArray($),H[$]=0)}function U(C,H,$,lt,ht,ot,B){B===!0?i.vertexAttribIPointer(C,H,$,ht,ot):i.vertexAttribPointer(C,H,$,lt,ht,ot)}function w(C,H,$,lt){A();const ht=lt.attributes,ot=$.getAttributes(),B=H.defaultAttributeValues;for(const q in ot){const W=ot[q];if(W.location>=0){let mt=ht[q];if(mt===void 0&&(q==="instanceMatrix"&&C.instanceMatrix&&(mt=C.instanceMatrix),q==="instanceColor"&&C.instanceColor&&(mt=C.instanceColor)),mt!==void 0){const L=mt.normalized,Z=mt.itemSize,pt=t.get(mt);if(pt===void 0)continue;const xt=pt.buffer,wt=pt.type,Vt=pt.bytesPerElement,et=wt===i.INT||wt===i.UNSIGNED_INT||mt.gpuType===sm;if(mt.isInterleavedBufferAttribute){const _t=mt.data,bt=_t.stride,Zt=mt.offset;if(_t.isInstancedInterleavedBuffer){for(let Wt=0;Wt<W.locationSize;Wt++)y(W.location+Wt,_t.meshPerAttribute);C.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=_t.meshPerAttribute*_t.count)}else for(let Wt=0;Wt<W.locationSize;Wt++)S(W.location+Wt);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let Wt=0;Wt<W.locationSize;Wt++)U(W.location+Wt,Z/W.locationSize,wt,L,bt*Vt,(Zt+Z/W.locationSize*Wt)*Vt,et)}else{if(mt.isInstancedBufferAttribute){for(let _t=0;_t<W.locationSize;_t++)y(W.location+_t,mt.meshPerAttribute);C.isInstancedMesh!==!0&&lt._maxInstanceCount===void 0&&(lt._maxInstanceCount=mt.meshPerAttribute*mt.count)}else for(let _t=0;_t<W.locationSize;_t++)S(W.location+_t);i.bindBuffer(i.ARRAY_BUFFER,xt);for(let _t=0;_t<W.locationSize;_t++)U(W.location+_t,Z/W.locationSize,wt,L,Z*Vt,Z/W.locationSize*_t*Vt,et)}}else if(B!==void 0){const L=B[q];if(L!==void 0)switch(L.length){case 2:i.vertexAttrib2fv(W.location,L);break;case 3:i.vertexAttrib3fv(W.location,L);break;case 4:i.vertexAttrib4fv(W.location,L);break;default:i.vertexAttrib1fv(W.location,L)}}}}N()}function P(){G();for(const C in s){const H=s[C];for(const $ in H){const lt=H[$];for(const ht in lt)g(lt[ht].object),delete lt[ht];delete H[$]}delete s[C]}}function F(C){if(s[C.id]===void 0)return;const H=s[C.id];for(const $ in H){const lt=H[$];for(const ht in lt)g(lt[ht].object),delete lt[ht];delete H[$]}delete s[C.id]}function z(C){for(const H in s){const $=s[H];if($[C.id]===void 0)continue;const lt=$[C.id];for(const ht in lt)g(lt[ht].object),delete lt[ht];delete $[C.id]}}function G(){D(),c=!0,u!==o&&(u=o,d(u.object))}function D(){o.geometry=null,o.program=null,o.wireframe=!1}return{setup:h,reset:G,resetDefaultState:D,dispose:P,releaseStatesOfGeometry:F,releaseStatesOfProgram:z,initAttributes:A,enableAttribute:S,disableUnusedAttributes:N}}function SC(i,t,n){let s;function o(d){s=d}function u(d,g){i.drawArrays(s,d,g),n.update(g,s,1)}function c(d,g,v){v!==0&&(i.drawArraysInstanced(s,d,g,v),n.update(g,s,v))}function h(d,g,v){if(v===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,d,0,g,0,v);let x=0;for(let E=0;E<v;E++)x+=g[E];n.update(x,s,1)}function p(d,g,v,_){if(v===0)return;const x=t.get("WEBGL_multi_draw");if(x===null)for(let E=0;E<d.length;E++)c(d[E],g[E],_[E]);else{x.multiDrawArraysInstancedWEBGL(s,d,0,g,0,_,0,v);let E=0;for(let A=0;A<v;A++)E+=g[A]*_[A];n.update(E,s,1)}}this.setMode=o,this.render=u,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=p}function MC(i,t,n,s){let o;function u(){if(o!==void 0)return o;if(t.has("EXT_texture_filter_anisotropic")===!0){const z=t.get("EXT_texture_filter_anisotropic");o=i.getParameter(z.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else o=0;return o}function c(z){return!(z!==Ui&&s.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(z){const G=z===Dl&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(z!==va&&s.convert(z)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&z!==ma&&!G)}function p(z){if(z==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";z="mediump"}return z==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let d=n.precision!==void 0?n.precision:"highp";const g=p(d);g!==d&&(console.warn("THREE.WebGLRenderer:",d,"not supported, using",g,"instead."),d=g);const v=n.logarithmicDepthBuffer===!0,_=n.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),E=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),S=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),y=i.getParameter(i.MAX_VERTEX_ATTRIBS),N=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),U=i.getParameter(i.MAX_VARYING_VECTORS),w=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=E>0,F=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:c,textureTypeReadable:h,precision:d,logarithmicDepthBuffer:v,reversedDepthBuffer:_,maxTextures:x,maxVertexTextures:E,maxTextureSize:A,maxCubemapSize:S,maxAttributes:y,maxVertexUniforms:N,maxVaryings:U,maxFragmentUniforms:w,vertexTextures:P,maxSamples:F}}function EC(i){const t=this;let n=null,s=0,o=!1,u=!1;const c=new Ds,h=new fe,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,_){const x=v.length!==0||_||s!==0||o;return o=_,s=v.length,x},this.beginShadows=function(){u=!0,g(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(v,_){n=g(v,_,0)},this.setState=function(v,_,x){const E=v.clippingPlanes,A=v.clipIntersection,S=v.clipShadows,y=i.get(v);if(!o||E===null||E.length===0||u&&!S)u?g(null):d();else{const N=u?0:s,U=N*4;let w=y.clippingState||null;p.value=w,w=g(E,_,U,x);for(let P=0;P!==U;++P)w[P]=n[P];y.clippingState=w,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=N}};function d(){p.value!==n&&(p.value=n,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function g(v,_,x,E){const A=v!==null?v.length:0;let S=null;if(A!==0){if(S=p.value,E!==!0||S===null){const y=x+A*4,N=_.matrixWorldInverse;h.getNormalMatrix(N),(S===null||S.length<y)&&(S=new Float32Array(y));for(let U=0,w=x;U!==A;++U,w+=4)c.copy(v[U]).applyMatrix4(N,h),c.normal.toArray(S,w),S[w+3]=c.constant}p.value=S,p.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,S}}function TC(i){let t=new WeakMap;function n(c,h){return h===np?c.mapping=Jr:h===ip&&(c.mapping=$r),c}function s(c){if(c&&c.isTexture){const h=c.mapping;if(h===np||h===ip)if(t.has(c)){const p=t.get(c).texture;return n(p,c.mapping)}else{const p=c.image;if(p&&p.height>0){const d=new AA(p.height);return d.fromEquirectangularTexture(i,c),t.set(c,d),c.addEventListener("dispose",o),n(d.texture,c.mapping)}else return null}}return c}function o(c){const h=c.target;h.removeEventListener("dispose",o);const p=t.get(h);p!==void 0&&(t.delete(h),p.dispose())}function u(){t=new WeakMap}return{get:s,dispose:u}}const Hr=4,$_=[.125,.215,.35,.446,.526,.582],Ns=20,bd=new OA,ty=new Ie;let Ad=null,Rd=0,Cd=0,wd=!1;const Us=(1+Math.sqrt(5))/2,Vr=1/Us,ey=[new rt(-Us,Vr,0),new rt(Us,Vr,0),new rt(-Vr,0,Us),new rt(Vr,0,Us),new rt(0,Us,-Vr),new rt(0,Us,Vr),new rt(-1,1,-1),new rt(1,1,-1),new rt(-1,1,1),new rt(1,1,1)],bC=new rt;class ny{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,n=0,s=.1,o=100,u={}){const{size:c=256,position:h=bC}=u;Ad=this._renderer.getRenderTarget(),Rd=this._renderer.getActiveCubeFace(),Cd=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(c);const p=this._allocateTargets();return p.depthBuffer=!0,this._sceneToCubeUV(t,s,o,p,h),n>0&&this._blur(p,0,0,n),this._applyPMREM(p),this._cleanup(p),p}fromEquirectangular(t,n=null){return this._fromTexture(t,n)}fromCubemap(t,n=null){return this._fromTexture(t,n)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sy(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ay(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ad,Rd,Cd),this._renderer.xr.enabled=wd,t.scissorTest=!1,mc(t,0,0,t.width,t.height)}_fromTexture(t,n){t.mapping===Jr||t.mapping===$r?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ad=this._renderer.getRenderTarget(),Rd=this._renderer.getActiveCubeFace(),Cd=this._renderer.getActiveMipmapLevel(),wd=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const s=n||this._allocateTargets();return this._textureToCubeUV(t,s),this._applyPMREM(s),this._cleanup(s),s}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),n=4*this._cubeSize,s={magFilter:Vi,minFilter:Vi,generateMipmaps:!1,type:Dl,format:Ui,colorSpace:to,depthBuffer:!1},o=iy(t,n,s);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==n){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=iy(t,n,s);const{_lodMax:u}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=AC(u)),this._blurMaterial=RC(u,t,n)}return o}_compileMaterial(t){const n=new Gi(this._lodPlanes[0],t);this._renderer.compile(n,bd)}_sceneToCubeUV(t,n,s,o,u){const p=new _i(90,1,n,s),d=[1,-1,1,1,1,1],g=[1,1,1,-1,-1,-1],v=this._renderer,_=v.autoClear,x=v.toneMapping;v.getClearColor(ty),v.toneMapping=ns,v.autoClear=!1,v.state.buffers.depth.getReversed()&&(v.setRenderTarget(o),v.clearDepth(),v.setRenderTarget(null));const A=new aS({name:"PMREM.Background",side:Zn,depthWrite:!1,depthTest:!1}),S=new Gi(new Nl,A);let y=!1;const N=t.background;N?N.isColor&&(A.color.copy(N),t.background=null,y=!0):(A.color.copy(ty),y=!0);for(let U=0;U<6;U++){const w=U%3;w===0?(p.up.set(0,d[U],0),p.position.set(u.x,u.y,u.z),p.lookAt(u.x+g[U],u.y,u.z)):w===1?(p.up.set(0,0,d[U]),p.position.set(u.x,u.y,u.z),p.lookAt(u.x,u.y+g[U],u.z)):(p.up.set(0,d[U],0),p.position.set(u.x,u.y,u.z),p.lookAt(u.x,u.y,u.z+g[U]));const P=this._cubeSize;mc(o,w*P,U>2?P:0,P,P),v.setRenderTarget(o),y&&v.render(S,p),v.render(t,p)}S.geometry.dispose(),S.material.dispose(),v.toneMapping=x,v.autoClear=_,t.background=N}_textureToCubeUV(t,n){const s=this._renderer,o=t.mapping===Jr||t.mapping===$r;o?(this._cubemapMaterial===null&&(this._cubemapMaterial=sy()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ay());const u=o?this._cubemapMaterial:this._equirectMaterial,c=new Gi(this._lodPlanes[0],u),h=u.uniforms;h.envMap.value=t;const p=this._cubeSize;mc(n,0,0,3*p,2*p),s.setRenderTarget(n),s.render(c,bd)}_applyPMREM(t){const n=this._renderer,s=n.autoClear;n.autoClear=!1;const o=this._lodPlanes.length;for(let u=1;u<o;u++){const c=Math.sqrt(this._sigmas[u]*this._sigmas[u]-this._sigmas[u-1]*this._sigmas[u-1]),h=ey[(o-u-1)%ey.length];this._blur(t,u-1,u,c,h)}n.autoClear=s}_blur(t,n,s,o,u){const c=this._pingPongRenderTarget;this._halfBlur(t,c,n,s,o,"latitudinal",u),this._halfBlur(c,t,s,s,o,"longitudinal",u)}_halfBlur(t,n,s,o,u,c,h){const p=this._renderer,d=this._blurMaterial;c!=="latitudinal"&&c!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const g=3,v=new Gi(this._lodPlanes[o],d),_=d.uniforms,x=this._sizeLods[s]-1,E=isFinite(u)?Math.PI/(2*x):2*Math.PI/(2*Ns-1),A=u/E,S=isFinite(u)?1+Math.floor(g*A):Ns;S>Ns&&console.warn(`sigmaRadians, ${u}, is too large and will clip, as it requested ${S} samples when the maximum is set to ${Ns}`);const y=[];let N=0;for(let z=0;z<Ns;++z){const G=z/A,D=Math.exp(-G*G/2);y.push(D),z===0?N+=D:z<S&&(N+=2*D)}for(let z=0;z<y.length;z++)y[z]=y[z]/N;_.envMap.value=t.texture,_.samples.value=S,_.weights.value=y,_.latitudinal.value=c==="latitudinal",h&&(_.poleAxis.value=h);const{_lodMax:U}=this;_.dTheta.value=E,_.mipInt.value=U-s;const w=this._sizeLods[o],P=3*w*(o>U-Hr?o-U+Hr:0),F=4*(this._cubeSize-w);mc(n,P,F,3*w,2*w),p.setRenderTarget(n),p.render(v,bd)}}function AC(i){const t=[],n=[],s=[];let o=i;const u=i-Hr+1+$_.length;for(let c=0;c<u;c++){const h=Math.pow(2,o);n.push(h);let p=1/h;c>i-Hr?p=$_[c-i+Hr-1]:c===0&&(p=0),s.push(p);const d=1/(h-2),g=-d,v=1+d,_=[g,g,v,g,v,v,g,g,v,v,g,v],x=6,E=6,A=3,S=2,y=1,N=new Float32Array(A*E*x),U=new Float32Array(S*E*x),w=new Float32Array(y*E*x);for(let F=0;F<x;F++){const z=F%3*2/3-1,G=F>2?0:-1,D=[z,G,0,z+2/3,G,0,z+2/3,G+1,0,z,G,0,z+2/3,G+1,0,z,G+1,0];N.set(D,A*E*F),U.set(_,S*E*F);const C=[F,F,F,F,F,F];w.set(C,y*E*F)}const P=new qs;P.setAttribute("position",new ki(N,A)),P.setAttribute("uv",new ki(U,S)),P.setAttribute("faceIndex",new ki(w,y)),t.push(P),o>Hr&&o--}return{lodPlanes:t,sizeLods:n,sigmas:s}}function iy(i,t,n){const s=new ks(i,t,n);return s.texture.mapping=Fc,s.texture.name="PMREM.cubeUv",s.scissorTest=!0,s}function mc(i,t,n,s,o){i.viewport.set(t,n,s,o),i.scissor.set(t,n,s,o)}function RC(i,t,n){const s=new Float32Array(Ns),o=new rt(0,1,0);return new ya({name:"SphericalGaussianBlur",defines:{n:Ns,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/n,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:s},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:o}},vertexShader:dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function ay(){return new ya({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function sy(){return new ya({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:dm(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:es,depthTest:!1,depthWrite:!1})}function dm(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function CC(i){let t=new WeakMap,n=null;function s(h){if(h&&h.isTexture){const p=h.mapping,d=p===np||p===ip,g=p===Jr||p===$r;if(d||g){let v=t.get(h);const _=v!==void 0?v.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==_)return n===null&&(n=new ny(i)),v=d?n.fromEquirectangular(h,v):n.fromCubemap(h,v),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),v.texture;if(v!==void 0)return v.texture;{const x=h.image;return d&&x&&x.height>0||g&&x&&o(x)?(n===null&&(n=new ny(i)),v=d?n.fromEquirectangular(h):n.fromCubemap(h),v.texture.pmremVersion=h.pmremVersion,t.set(h,v),h.addEventListener("dispose",u),v.texture):null}}}return h}function o(h){let p=0;const d=6;for(let g=0;g<d;g++)h[g]!==void 0&&p++;return p===d}function u(h){const p=h.target;p.removeEventListener("dispose",u);const d=t.get(p);d!==void 0&&(t.delete(p),d.dispose())}function c(){t=new WeakMap,n!==null&&(n.dispose(),n=null)}return{get:s,dispose:c}}function wC(i){const t={};function n(s){if(t[s]!==void 0)return t[s];let o;switch(s){case"WEBGL_depth_texture":o=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":o=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":o=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":o=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:o=i.getExtension(s)}return t[s]=o,o}return{has:function(s){return n(s)!==null},init:function(){n("EXT_color_buffer_float"),n("WEBGL_clip_cull_distance"),n("OES_texture_float_linear"),n("EXT_color_buffer_half_float"),n("WEBGL_multisampled_render_to_texture"),n("WEBGL_render_shared_exponent")},get:function(s){const o=n(s);return o===null&&El("THREE.WebGLRenderer: "+s+" extension not supported."),o}}}function DC(i,t,n,s){const o={},u=new WeakMap;function c(v){const _=v.target;_.index!==null&&t.remove(_.index);for(const E in _.attributes)t.remove(_.attributes[E]);_.removeEventListener("dispose",c),delete o[_.id];const x=u.get(_);x&&(t.remove(x),u.delete(_)),s.releaseStatesOfGeometry(_),_.isInstancedBufferGeometry===!0&&delete _._maxInstanceCount,n.memory.geometries--}function h(v,_){return o[_.id]===!0||(_.addEventListener("dispose",c),o[_.id]=!0,n.memory.geometries++),_}function p(v){const _=v.attributes;for(const x in _)t.update(_[x],i.ARRAY_BUFFER)}function d(v){const _=[],x=v.index,E=v.attributes.position;let A=0;if(x!==null){const N=x.array;A=x.version;for(let U=0,w=N.length;U<w;U+=3){const P=N[U+0],F=N[U+1],z=N[U+2];_.push(P,F,F,z,z,P)}}else if(E!==void 0){const N=E.array;A=E.version;for(let U=0,w=N.length/3-1;U<w;U+=3){const P=U+0,F=U+1,z=U+2;_.push(P,F,F,z,z,P)}}else return;const S=new(tS(_)?rS:sS)(_,1);S.version=A;const y=u.get(v);y&&t.remove(y),u.set(v,S)}function g(v){const _=u.get(v);if(_){const x=v.index;x!==null&&_.version<x.version&&d(v)}else d(v);return u.get(v)}return{get:h,update:p,getWireframeAttribute:g}}function UC(i,t,n){let s;function o(_){s=_}let u,c;function h(_){u=_.type,c=_.bytesPerElement}function p(_,x){i.drawElements(s,x,u,_*c),n.update(x,s,1)}function d(_,x,E){E!==0&&(i.drawElementsInstanced(s,x,u,_*c,E),n.update(x,s,E))}function g(_,x,E){if(E===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,x,0,u,_,0,E);let S=0;for(let y=0;y<E;y++)S+=x[y];n.update(S,s,1)}function v(_,x,E,A){if(E===0)return;const S=t.get("WEBGL_multi_draw");if(S===null)for(let y=0;y<_.length;y++)d(_[y]/c,x[y],A[y]);else{S.multiDrawElementsInstancedWEBGL(s,x,0,u,_,0,A,0,E);let y=0;for(let N=0;N<E;N++)y+=x[N]*A[N];n.update(y,s,1)}}this.setMode=o,this.setIndex=h,this.render=p,this.renderInstances=d,this.renderMultiDraw=g,this.renderMultiDrawInstances=v}function LC(i){const t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,c,h){switch(n.calls++,c){case i.TRIANGLES:n.triangles+=h*(u/3);break;case i.LINES:n.lines+=h*(u/2);break;case i.LINE_STRIP:n.lines+=h*(u-1);break;case i.LINE_LOOP:n.lines+=h*u;break;case i.POINTS:n.points+=h*u;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",c);break}}function o(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:o,update:s}}function PC(i,t,n){const s=new WeakMap,o=new rn;function u(c,h,p){const d=c.morphTargetInfluences,g=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=g!==void 0?g.length:0;let _=s.get(h);if(_===void 0||_.count!==v){let C=function(){G.dispose(),s.delete(h),h.removeEventListener("dispose",C)};var x=C;_!==void 0&&_.texture.dispose();const E=h.morphAttributes.position!==void 0,A=h.morphAttributes.normal!==void 0,S=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],N=h.morphAttributes.normal||[],U=h.morphAttributes.color||[];let w=0;E===!0&&(w=1),A===!0&&(w=2),S===!0&&(w=3);let P=h.attributes.position.count*w,F=1;P>t.maxTextureSize&&(F=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);const z=new Float32Array(P*F*4*v),G=new eS(z,P,F,v);G.type=ma,G.needsUpdate=!0;const D=w*4;for(let H=0;H<v;H++){const $=y[H],lt=N[H],ht=U[H],ot=P*F*4*H;for(let B=0;B<$.count;B++){const q=B*D;E===!0&&(o.fromBufferAttribute($,B),z[ot+q+0]=o.x,z[ot+q+1]=o.y,z[ot+q+2]=o.z,z[ot+q+3]=0),A===!0&&(o.fromBufferAttribute(lt,B),z[ot+q+4]=o.x,z[ot+q+5]=o.y,z[ot+q+6]=o.z,z[ot+q+7]=0),S===!0&&(o.fromBufferAttribute(ht,B),z[ot+q+8]=o.x,z[ot+q+9]=o.y,z[ot+q+10]=o.z,z[ot+q+11]=ht.itemSize===4?o.w:1)}}_={count:v,texture:G,size:new Fe(P,F)},s.set(h,_),h.addEventListener("dispose",C)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)p.getUniforms().setValue(i,"morphTexture",c.morphTexture,n);else{let E=0;for(let S=0;S<d.length;S++)E+=d[S];const A=h.morphTargetsRelative?1:1-E;p.getUniforms().setValue(i,"morphTargetBaseInfluence",A),p.getUniforms().setValue(i,"morphTargetInfluences",d)}p.getUniforms().setValue(i,"morphTargetsTexture",_.texture,n),p.getUniforms().setValue(i,"morphTargetsTextureSize",_.size)}return{update:u}}function NC(i,t,n,s){let o=new WeakMap;function u(p){const d=s.render.frame,g=p.geometry,v=t.get(p,g);if(o.get(v)!==d&&(t.update(v),o.set(v,d)),p.isInstancedMesh&&(p.hasEventListener("dispose",h)===!1&&p.addEventListener("dispose",h),o.get(p)!==d&&(n.update(p.instanceMatrix,i.ARRAY_BUFFER),p.instanceColor!==null&&n.update(p.instanceColor,i.ARRAY_BUFFER),o.set(p,d))),p.isSkinnedMesh){const _=p.skeleton;o.get(_)!==d&&(_.update(),o.set(_,d))}return v}function c(){o=new WeakMap}function h(p){const d=p.target;d.removeEventListener("dispose",h),n.remove(d.instanceMatrix),d.instanceColor!==null&&n.remove(d.instanceColor)}return{update:u,dispose:c}}const pS=new Gn,ry=new fS(1,1),mS=new eS,gS=new lA,vS=new uS,oy=[],ly=[],uy=new Float32Array(16),cy=new Float32Array(9),fy=new Float32Array(4);function ao(i,t,n){const s=i[0];if(s<=0||s>0)return i;const o=t*n;let u=oy[o];if(u===void 0&&(u=new Float32Array(o),oy[o]=u),t!==0){s.toArray(u,0);for(let c=1,h=0;c!==t;++c)h+=n,i[c].toArray(u,h)}return u}function _n(i,t){if(i.length!==t.length)return!1;for(let n=0,s=i.length;n<s;n++)if(i[n]!==t[n])return!1;return!0}function yn(i,t){for(let n=0,s=t.length;n<s;n++)i[n]=t[n]}function Vc(i,t){let n=ly[t];n===void 0&&(n=new Int32Array(t),ly[t]=n);for(let s=0;s!==t;++s)n[s]=i.allocateTextureUnit();return n}function OC(i,t){const n=this.cache;n[0]!==t&&(i.uniform1f(this.addr,t),n[0]=t)}function BC(i,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_n(n,t))return;i.uniform2fv(this.addr,t),yn(n,t)}}function IC(i,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(_n(n,t))return;i.uniform3fv(this.addr,t),yn(n,t)}}function FC(i,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_n(n,t))return;i.uniform4fv(this.addr,t),yn(n,t)}}function zC(i,t){const n=this.cache,s=t.elements;if(s===void 0){if(_n(n,t))return;i.uniformMatrix2fv(this.addr,!1,t),yn(n,t)}else{if(_n(n,s))return;fy.set(s),i.uniformMatrix2fv(this.addr,!1,fy),yn(n,s)}}function VC(i,t){const n=this.cache,s=t.elements;if(s===void 0){if(_n(n,t))return;i.uniformMatrix3fv(this.addr,!1,t),yn(n,t)}else{if(_n(n,s))return;cy.set(s),i.uniformMatrix3fv(this.addr,!1,cy),yn(n,s)}}function HC(i,t){const n=this.cache,s=t.elements;if(s===void 0){if(_n(n,t))return;i.uniformMatrix4fv(this.addr,!1,t),yn(n,t)}else{if(_n(n,s))return;uy.set(s),i.uniformMatrix4fv(this.addr,!1,uy),yn(n,s)}}function GC(i,t){const n=this.cache;n[0]!==t&&(i.uniform1i(this.addr,t),n[0]=t)}function kC(i,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_n(n,t))return;i.uniform2iv(this.addr,t),yn(n,t)}}function XC(i,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_n(n,t))return;i.uniform3iv(this.addr,t),yn(n,t)}}function qC(i,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_n(n,t))return;i.uniform4iv(this.addr,t),yn(n,t)}}function WC(i,t){const n=this.cache;n[0]!==t&&(i.uniform1ui(this.addr,t),n[0]=t)}function YC(i,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(_n(n,t))return;i.uniform2uiv(this.addr,t),yn(n,t)}}function jC(i,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(_n(n,t))return;i.uniform3uiv(this.addr,t),yn(n,t)}}function KC(i,t){const n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(_n(n,t))return;i.uniform4uiv(this.addr,t),yn(n,t)}}function ZC(i,t,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(i.uniform1i(this.addr,o),s[0]=o);let u;this.type===i.SAMPLER_2D_SHADOW?(ry.compareFunction=$x,u=ry):u=pS,n.setTexture2D(t||u,o)}function QC(i,t,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(i.uniform1i(this.addr,o),s[0]=o),n.setTexture3D(t||gS,o)}function JC(i,t,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(i.uniform1i(this.addr,o),s[0]=o),n.setTextureCube(t||vS,o)}function $C(i,t,n){const s=this.cache,o=n.allocateTextureUnit();s[0]!==o&&(i.uniform1i(this.addr,o),s[0]=o),n.setTexture2DArray(t||mS,o)}function tw(i){switch(i){case 5126:return OC;case 35664:return BC;case 35665:return IC;case 35666:return FC;case 35674:return zC;case 35675:return VC;case 35676:return HC;case 5124:case 35670:return GC;case 35667:case 35671:return kC;case 35668:case 35672:return XC;case 35669:case 35673:return qC;case 5125:return WC;case 36294:return YC;case 36295:return jC;case 36296:return KC;case 35678:case 36198:case 36298:case 36306:case 35682:return ZC;case 35679:case 36299:case 36307:return QC;case 35680:case 36300:case 36308:case 36293:return JC;case 36289:case 36303:case 36311:case 36292:return $C}}function ew(i,t){i.uniform1fv(this.addr,t)}function nw(i,t){const n=ao(t,this.size,2);i.uniform2fv(this.addr,n)}function iw(i,t){const n=ao(t,this.size,3);i.uniform3fv(this.addr,n)}function aw(i,t){const n=ao(t,this.size,4);i.uniform4fv(this.addr,n)}function sw(i,t){const n=ao(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,n)}function rw(i,t){const n=ao(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,n)}function ow(i,t){const n=ao(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,n)}function lw(i,t){i.uniform1iv(this.addr,t)}function uw(i,t){i.uniform2iv(this.addr,t)}function cw(i,t){i.uniform3iv(this.addr,t)}function fw(i,t){i.uniform4iv(this.addr,t)}function hw(i,t){i.uniform1uiv(this.addr,t)}function dw(i,t){i.uniform2uiv(this.addr,t)}function pw(i,t){i.uniform3uiv(this.addr,t)}function mw(i,t){i.uniform4uiv(this.addr,t)}function gw(i,t,n){const s=this.cache,o=t.length,u=Vc(n,o);_n(s,u)||(i.uniform1iv(this.addr,u),yn(s,u));for(let c=0;c!==o;++c)n.setTexture2D(t[c]||pS,u[c])}function vw(i,t,n){const s=this.cache,o=t.length,u=Vc(n,o);_n(s,u)||(i.uniform1iv(this.addr,u),yn(s,u));for(let c=0;c!==o;++c)n.setTexture3D(t[c]||gS,u[c])}function _w(i,t,n){const s=this.cache,o=t.length,u=Vc(n,o);_n(s,u)||(i.uniform1iv(this.addr,u),yn(s,u));for(let c=0;c!==o;++c)n.setTextureCube(t[c]||vS,u[c])}function yw(i,t,n){const s=this.cache,o=t.length,u=Vc(n,o);_n(s,u)||(i.uniform1iv(this.addr,u),yn(s,u));for(let c=0;c!==o;++c)n.setTexture2DArray(t[c]||mS,u[c])}function xw(i){switch(i){case 5126:return ew;case 35664:return nw;case 35665:return iw;case 35666:return aw;case 35674:return sw;case 35675:return rw;case 35676:return ow;case 5124:case 35670:return lw;case 35667:case 35671:return uw;case 35668:case 35672:return cw;case 35669:case 35673:return fw;case 5125:return hw;case 36294:return dw;case 36295:return pw;case 36296:return mw;case 35678:case 36198:case 36298:case 36306:case 35682:return gw;case 35679:case 36299:case 36307:return vw;case 35680:case 36300:case 36308:case 36293:return _w;case 36289:case 36303:case 36311:case 36292:return yw}}class Sw{constructor(t,n,s){this.id=t,this.addr=s,this.cache=[],this.type=n.type,this.setValue=tw(n.type)}}class Mw{constructor(t,n,s){this.id=t,this.addr=s,this.cache=[],this.type=n.type,this.size=n.size,this.setValue=xw(n.type)}}class Ew{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,n,s){const o=this.seq;for(let u=0,c=o.length;u!==c;++u){const h=o[u];h.setValue(t,n[h.id],s)}}}const Dd=/(\w+)(\])?(\[|\.)?/g;function hy(i,t){i.seq.push(t),i.map[t.id]=t}function Tw(i,t,n){const s=i.name,o=s.length;for(Dd.lastIndex=0;;){const u=Dd.exec(s),c=Dd.lastIndex;let h=u[1];const p=u[2]==="]",d=u[3];if(p&&(h=h|0),d===void 0||d==="["&&c+2===o){hy(n,d===void 0?new Sw(h,i,t):new Mw(h,i,t));break}else{let v=n.map[h];v===void 0&&(v=new Ew(h),hy(n,v)),n=v}}}class bc{constructor(t,n){this.seq=[],this.map={};const s=t.getProgramParameter(n,t.ACTIVE_UNIFORMS);for(let o=0;o<s;++o){const u=t.getActiveUniform(n,o),c=t.getUniformLocation(n,u.name);Tw(u,c,this)}}setValue(t,n,s,o){const u=this.map[n];u!==void 0&&u.setValue(t,s,o)}setOptional(t,n,s){const o=n[s];o!==void 0&&this.setValue(t,s,o)}static upload(t,n,s,o){for(let u=0,c=n.length;u!==c;++u){const h=n[u],p=s[h.id];p.needsUpdate!==!1&&h.setValue(t,p.value,o)}}static seqWithValue(t,n){const s=[];for(let o=0,u=t.length;o!==u;++o){const c=t[o];c.id in n&&s.push(c)}return s}}function dy(i,t,n){const s=i.createShader(t);return i.shaderSource(s,n),i.compileShader(s),s}const bw=37297;let Aw=0;function Rw(i,t){const n=i.split(`
`),s=[],o=Math.max(t-6,0),u=Math.min(t+6,n.length);for(let c=o;c<u;c++){const h=c+1;s.push(`${h===t?">":" "} ${h}: ${n[c]}`)}return s.join(`
`)}const py=new fe;function Cw(i){Ae._getMatrix(py,Ae.workingColorSpace,i);const t=`mat3( ${py.elements.map(n=>n.toFixed(4))} )`;switch(Ae.getTransfer(i)){case Dc:return[t,"LinearTransferOETF"];case Be:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function my(i,t,n){const s=i.getShaderParameter(t,i.COMPILE_STATUS),u=(i.getShaderInfoLog(t)||"").trim();if(s&&u==="")return"";const c=/ERROR: 0:(\d+)/.exec(u);if(c){const h=parseInt(c[1]);return n.toUpperCase()+`

`+u+`

`+Rw(i.getShaderSource(t),h)}else return u}function ww(i,t){const n=Cw(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${n[1]}( vec4( value.rgb * ${n[0]}, value.a ) );`,"}"].join(`
`)}function Dw(i,t){let n;switch(t){case Ob:n="Linear";break;case Bb:n="Reinhard";break;case Ib:n="Cineon";break;case Fb:n="ACESFilmic";break;case Vb:n="AgX";break;case Hb:n="Neutral";break;case zb:n="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),n="Linear"}return"vec3 "+i+"( vec3 color ) { return "+n+"ToneMapping( color ); }"}const gc=new rt;function Uw(){Ae.getLuminanceCoefficients(gc);const i=gc.x.toFixed(4),t=gc.y.toFixed(4),n=gc.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${n} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Lw(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(fl).join(`
`)}function Pw(i){const t=[];for(const n in i){const s=i[n];s!==!1&&t.push("#define "+n+" "+s)}return t.join(`
`)}function Nw(i,t){const n={},s=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let o=0;o<s;o++){const u=i.getActiveAttrib(t,o),c=u.name;let h=1;u.type===i.FLOAT_MAT2&&(h=2),u.type===i.FLOAT_MAT3&&(h=3),u.type===i.FLOAT_MAT4&&(h=4),n[c]={type:u.type,location:i.getAttribLocation(t,c),locationSize:h}}return n}function fl(i){return i!==""}function gy(i,t){const n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function vy(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Ow=/^[ \t]*#include +<([\w\d./]+)>/gm;function Op(i){return i.replace(Ow,Iw)}const Bw=new Map;function Iw(i,t){let n=pe[t];if(n===void 0){const s=Bw.get(t);if(s!==void 0)n=pe[s],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,s);else throw new Error("Can not resolve #include <"+t+">")}return Op(n)}const Fw=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function _y(i){return i.replace(Fw,zw)}function zw(i,t,n,s){let o="";for(let u=parseInt(t);u<parseInt(n);u++)o+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return o}function yy(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Vw(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Gx?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===pb?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===da&&(t="SHADOWMAP_TYPE_VSM"),t}function Hw(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Jr:case $r:t="ENVMAP_TYPE_CUBE";break;case Fc:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Gw(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case $r:t="ENVMAP_MODE_REFRACTION";break}return t}function kw(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case kx:t="ENVMAP_BLENDING_MULTIPLY";break;case Pb:t="ENVMAP_BLENDING_MIX";break;case Nb:t="ENVMAP_BLENDING_ADD";break}return t}function Xw(i){const t=i.envMapCubeUVHeight;if(t===null)return null;const n=Math.log2(t)-2,s=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,n),112)),texelHeight:s,maxMip:n}}function qw(i,t,n,s){const o=i.getContext(),u=n.defines;let c=n.vertexShader,h=n.fragmentShader;const p=Vw(n),d=Hw(n),g=Gw(n),v=kw(n),_=Xw(n),x=Lw(n),E=Pw(u),A=o.createProgram();let S,y,N=n.glslVersion?"#version "+n.glslVersion+`
`:"";n.isRawShaderMaterial?(S=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(fl).join(`
`),S.length>0&&(S+=`
`),y=["#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E].filter(fl).join(`
`),y.length>0&&(y+=`
`)):(S=[yy(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",n.batching?"#define USE_BATCHING":"",n.batchingColor?"#define USE_BATCHING_COLOR":"",n.instancing?"#define USE_INSTANCING":"",n.instancingColor?"#define USE_INSTANCING_COLOR":"",n.instancingMorph?"#define USE_INSTANCING_MORPH":"",n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.map?"#define USE_MAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+g:"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.displacementMap?"#define USE_DISPLACEMENTMAP":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.mapUv?"#define MAP_UV "+n.mapUv:"",n.alphaMapUv?"#define ALPHAMAP_UV "+n.alphaMapUv:"",n.lightMapUv?"#define LIGHTMAP_UV "+n.lightMapUv:"",n.aoMapUv?"#define AOMAP_UV "+n.aoMapUv:"",n.emissiveMapUv?"#define EMISSIVEMAP_UV "+n.emissiveMapUv:"",n.bumpMapUv?"#define BUMPMAP_UV "+n.bumpMapUv:"",n.normalMapUv?"#define NORMALMAP_UV "+n.normalMapUv:"",n.displacementMapUv?"#define DISPLACEMENTMAP_UV "+n.displacementMapUv:"",n.metalnessMapUv?"#define METALNESSMAP_UV "+n.metalnessMapUv:"",n.roughnessMapUv?"#define ROUGHNESSMAP_UV "+n.roughnessMapUv:"",n.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+n.anisotropyMapUv:"",n.clearcoatMapUv?"#define CLEARCOATMAP_UV "+n.clearcoatMapUv:"",n.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+n.clearcoatNormalMapUv:"",n.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+n.clearcoatRoughnessMapUv:"",n.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+n.iridescenceMapUv:"",n.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+n.iridescenceThicknessMapUv:"",n.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+n.sheenColorMapUv:"",n.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+n.sheenRoughnessMapUv:"",n.specularMapUv?"#define SPECULARMAP_UV "+n.specularMapUv:"",n.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+n.specularColorMapUv:"",n.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+n.specularIntensityMapUv:"",n.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+n.transmissionMapUv:"",n.thicknessMapUv?"#define THICKNESSMAP_UV "+n.thicknessMapUv:"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.flatShading?"#define FLAT_SHADED":"",n.skinning?"#define USE_SKINNING":"",n.morphTargets?"#define USE_MORPHTARGETS":"",n.morphNormals&&n.flatShading===!1?"#define USE_MORPHNORMALS":"",n.morphColors?"#define USE_MORPHCOLORS":"",n.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+n.morphTextureStride:"",n.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+n.morphTargetsCount:"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.sizeAttenuation?"#define USE_SIZEATTENUATION":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(fl).join(`
`),y=[yy(n),"#define SHADER_TYPE "+n.shaderType,"#define SHADER_NAME "+n.shaderName,E,n.useFog&&n.fog?"#define USE_FOG":"",n.useFog&&n.fogExp2?"#define FOG_EXP2":"",n.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",n.map?"#define USE_MAP":"",n.matcap?"#define USE_MATCAP":"",n.envMap?"#define USE_ENVMAP":"",n.envMap?"#define "+d:"",n.envMap?"#define "+g:"",n.envMap?"#define "+v:"",_?"#define CUBEUV_TEXEL_WIDTH "+_.texelWidth:"",_?"#define CUBEUV_TEXEL_HEIGHT "+_.texelHeight:"",_?"#define CUBEUV_MAX_MIP "+_.maxMip+".0":"",n.lightMap?"#define USE_LIGHTMAP":"",n.aoMap?"#define USE_AOMAP":"",n.bumpMap?"#define USE_BUMPMAP":"",n.normalMap?"#define USE_NORMALMAP":"",n.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",n.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",n.emissiveMap?"#define USE_EMISSIVEMAP":"",n.anisotropy?"#define USE_ANISOTROPY":"",n.anisotropyMap?"#define USE_ANISOTROPYMAP":"",n.clearcoat?"#define USE_CLEARCOAT":"",n.clearcoatMap?"#define USE_CLEARCOATMAP":"",n.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",n.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",n.dispersion?"#define USE_DISPERSION":"",n.iridescence?"#define USE_IRIDESCENCE":"",n.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",n.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",n.specularMap?"#define USE_SPECULARMAP":"",n.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",n.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",n.roughnessMap?"#define USE_ROUGHNESSMAP":"",n.metalnessMap?"#define USE_METALNESSMAP":"",n.alphaMap?"#define USE_ALPHAMAP":"",n.alphaTest?"#define USE_ALPHATEST":"",n.alphaHash?"#define USE_ALPHAHASH":"",n.sheen?"#define USE_SHEEN":"",n.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",n.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",n.transmission?"#define USE_TRANSMISSION":"",n.transmissionMap?"#define USE_TRANSMISSIONMAP":"",n.thicknessMap?"#define USE_THICKNESSMAP":"",n.vertexTangents&&n.flatShading===!1?"#define USE_TANGENT":"",n.vertexColors||n.instancingColor||n.batchingColor?"#define USE_COLOR":"",n.vertexAlphas?"#define USE_COLOR_ALPHA":"",n.vertexUv1s?"#define USE_UV1":"",n.vertexUv2s?"#define USE_UV2":"",n.vertexUv3s?"#define USE_UV3":"",n.pointsUvs?"#define USE_POINTS_UV":"",n.gradientMap?"#define USE_GRADIENTMAP":"",n.flatShading?"#define FLAT_SHADED":"",n.doubleSided?"#define DOUBLE_SIDED":"",n.flipSided?"#define FLIP_SIDED":"",n.shadowMapEnabled?"#define USE_SHADOWMAP":"",n.shadowMapEnabled?"#define "+p:"",n.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",n.numLightProbes>0?"#define USE_LIGHT_PROBES":"",n.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",n.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",n.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",n.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",n.toneMapping!==ns?"#define TONE_MAPPING":"",n.toneMapping!==ns?pe.tonemapping_pars_fragment:"",n.toneMapping!==ns?Dw("toneMapping",n.toneMapping):"",n.dithering?"#define DITHERING":"",n.opaque?"#define OPAQUE":"",pe.colorspace_pars_fragment,ww("linearToOutputTexel",n.outputColorSpace),Uw(),n.useDepthPacking?"#define DEPTH_PACKING "+n.depthPacking:"",`
`].filter(fl).join(`
`)),c=Op(c),c=gy(c,n),c=vy(c,n),h=Op(h),h=gy(h,n),h=vy(h,n),c=_y(c),h=_y(h),n.isRawShaderMaterial!==!0&&(N=`#version 300 es
`,S=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+S,y=["#define varying in",n.glslVersion===N_?"":"layout(location = 0) out highp vec4 pc_fragColor;",n.glslVersion===N_?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);const U=N+S+c,w=N+y+h,P=dy(o,o.VERTEX_SHADER,U),F=dy(o,o.FRAGMENT_SHADER,w);o.attachShader(A,P),o.attachShader(A,F),n.index0AttributeName!==void 0?o.bindAttribLocation(A,0,n.index0AttributeName):n.morphTargets===!0&&o.bindAttribLocation(A,0,"position"),o.linkProgram(A);function z(H){if(i.debug.checkShaderErrors){const $=o.getProgramInfoLog(A)||"",lt=o.getShaderInfoLog(P)||"",ht=o.getShaderInfoLog(F)||"",ot=$.trim(),B=lt.trim(),q=ht.trim();let W=!0,mt=!0;if(o.getProgramParameter(A,o.LINK_STATUS)===!1)if(W=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(o,A,P,F);else{const L=my(o,P,"vertex"),Z=my(o,F,"fragment");console.error("THREE.WebGLProgram: Shader Error "+o.getError()+" - VALIDATE_STATUS "+o.getProgramParameter(A,o.VALIDATE_STATUS)+`

Material Name: `+H.name+`
Material Type: `+H.type+`

Program Info Log: `+ot+`
`+L+`
`+Z)}else ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ot):(B===""||q==="")&&(mt=!1);mt&&(H.diagnostics={runnable:W,programLog:ot,vertexShader:{log:B,prefix:S},fragmentShader:{log:q,prefix:y}})}o.deleteShader(P),o.deleteShader(F),G=new bc(o,A),D=Nw(o,A)}let G;this.getUniforms=function(){return G===void 0&&z(this),G};let D;this.getAttributes=function(){return D===void 0&&z(this),D};let C=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=o.getProgramParameter(A,bw)),C},this.destroy=function(){s.releaseStatesOfProgram(this),o.deleteProgram(A),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=Aw++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=P,this.fragmentShader=F,this}let Ww=0;class Yw{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const n=t.vertexShader,s=t.fragmentShader,o=this._getShaderStage(n),u=this._getShaderStage(s),c=this._getShaderCacheForMaterial(t);return c.has(o)===!1&&(c.add(o),o.usedTimes++),c.has(u)===!1&&(c.add(u),u.usedTimes++),this}remove(t){const n=this.materialCache.get(t);for(const s of n)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const n=this.materialCache;let s=n.get(t);return s===void 0&&(s=new Set,n.set(t,s)),s}_getShaderStage(t){const n=this.shaderCache;let s=n.get(t);return s===void 0&&(s=new jw(t),n.set(t,s)),s}}class jw{constructor(t){this.id=Ww++,this.code=t,this.usedTimes=0}}function Kw(i,t,n,s,o,u,c){const h=new nS,p=new Yw,d=new Set,g=[],v=o.logarithmicDepthBuffer,_=o.vertexTextures;let x=o.precision;const E={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(D){return d.add(D),D===0?"uv":`uv${D}`}function S(D,C,H,$,lt){const ht=$.fog,ot=lt.geometry,B=D.isMeshStandardMaterial?$.environment:null,q=(D.isMeshStandardMaterial?n:t).get(D.envMap||B),W=q&&q.mapping===Fc?q.image.height:null,mt=E[D.type];D.precision!==null&&(x=o.getMaxPrecision(D.precision),x!==D.precision&&console.warn("THREE.WebGLProgram.getParameters:",D.precision,"not supported, using",x,"instead."));const L=ot.morphAttributes.position||ot.morphAttributes.normal||ot.morphAttributes.color,Z=L!==void 0?L.length:0;let pt=0;ot.morphAttributes.position!==void 0&&(pt=1),ot.morphAttributes.normal!==void 0&&(pt=2),ot.morphAttributes.color!==void 0&&(pt=3);let xt,wt,Vt,et;if(mt){const Ee=zi[mt];xt=Ee.vertexShader,wt=Ee.fragmentShader}else xt=D.vertexShader,wt=D.fragmentShader,p.update(D),Vt=p.getVertexShaderID(D),et=p.getFragmentShaderID(D);const _t=i.getRenderTarget(),bt=i.state.buffers.depth.getReversed(),Zt=lt.isInstancedMesh===!0,Wt=lt.isBatchedMesh===!0,me=!!D.map,on=!!D.matcap,V=!!q,Ue=!!D.aoMap,re=!!D.lightMap,ne=!!D.bumpMap,Nt=!!D.normalMap,He=!!D.displacementMap,Gt=!!D.emissiveMap,le=!!D.metalnessMap,Ye=!!D.roughnessMap,je=D.anisotropy>0,O=D.clearcoat>0,T=D.dispersion>0,tt=D.iridescence>0,ct=D.sheen>0,gt=D.transmission>0,ut=je&&!!D.anisotropyMap,Ot=O&&!!D.clearcoatMap,At=O&&!!D.clearcoatNormalMap,Xt=O&&!!D.clearcoatRoughnessMap,Yt=tt&&!!D.iridescenceMap,St=tt&&!!D.iridescenceThicknessMap,Ut=ct&&!!D.sheenColorMap,Kt=ct&&!!D.sheenRoughnessMap,kt=!!D.specularMap,Ct=!!D.specularColorMap,ue=!!D.specularIntensityMap,X=gt&&!!D.transmissionMap,Tt=gt&&!!D.thicknessMap,Rt=!!D.gradientMap,Bt=!!D.alphaMap,Mt=D.alphaTest>0,yt=!!D.alphaHash,Ht=!!D.extensions;let se=ns;D.toneMapped&&(_t===null||_t.isXRRenderTarget===!0)&&(se=i.toneMapping);const Ce={shaderID:mt,shaderType:D.type,shaderName:D.name,vertexShader:xt,fragmentShader:wt,defines:D.defines,customVertexShaderID:Vt,customFragmentShaderID:et,isRawShaderMaterial:D.isRawShaderMaterial===!0,glslVersion:D.glslVersion,precision:x,batching:Wt,batchingColor:Wt&&lt._colorsTexture!==null,instancing:Zt,instancingColor:Zt&&lt.instanceColor!==null,instancingMorph:Zt&&lt.morphTexture!==null,supportsVertexTextures:_,outputColorSpace:_t===null?i.outputColorSpace:_t.isXRRenderTarget===!0?_t.texture.colorSpace:to,alphaToCoverage:!!D.alphaToCoverage,map:me,matcap:on,envMap:V,envMapMode:V&&q.mapping,envMapCubeUVHeight:W,aoMap:Ue,lightMap:re,bumpMap:ne,normalMap:Nt,displacementMap:_&&He,emissiveMap:Gt,normalMapObjectSpace:Nt&&D.normalMapType===Wb,normalMapTangentSpace:Nt&&D.normalMapType===qb,metalnessMap:le,roughnessMap:Ye,anisotropy:je,anisotropyMap:ut,clearcoat:O,clearcoatMap:Ot,clearcoatNormalMap:At,clearcoatRoughnessMap:Xt,dispersion:T,iridescence:tt,iridescenceMap:Yt,iridescenceThicknessMap:St,sheen:ct,sheenColorMap:Ut,sheenRoughnessMap:Kt,specularMap:kt,specularColorMap:Ct,specularIntensityMap:ue,transmission:gt,transmissionMap:X,thicknessMap:Tt,gradientMap:Rt,opaque:D.transparent===!1&&D.blending===jr&&D.alphaToCoverage===!1,alphaMap:Bt,alphaTest:Mt,alphaHash:yt,combine:D.combine,mapUv:me&&A(D.map.channel),aoMapUv:Ue&&A(D.aoMap.channel),lightMapUv:re&&A(D.lightMap.channel),bumpMapUv:ne&&A(D.bumpMap.channel),normalMapUv:Nt&&A(D.normalMap.channel),displacementMapUv:He&&A(D.displacementMap.channel),emissiveMapUv:Gt&&A(D.emissiveMap.channel),metalnessMapUv:le&&A(D.metalnessMap.channel),roughnessMapUv:Ye&&A(D.roughnessMap.channel),anisotropyMapUv:ut&&A(D.anisotropyMap.channel),clearcoatMapUv:Ot&&A(D.clearcoatMap.channel),clearcoatNormalMapUv:At&&A(D.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Xt&&A(D.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&A(D.iridescenceMap.channel),iridescenceThicknessMapUv:St&&A(D.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&A(D.sheenColorMap.channel),sheenRoughnessMapUv:Kt&&A(D.sheenRoughnessMap.channel),specularMapUv:kt&&A(D.specularMap.channel),specularColorMapUv:Ct&&A(D.specularColorMap.channel),specularIntensityMapUv:ue&&A(D.specularIntensityMap.channel),transmissionMapUv:X&&A(D.transmissionMap.channel),thicknessMapUv:Tt&&A(D.thicknessMap.channel),alphaMapUv:Bt&&A(D.alphaMap.channel),vertexTangents:!!ot.attributes.tangent&&(Nt||je),vertexColors:D.vertexColors,vertexAlphas:D.vertexColors===!0&&!!ot.attributes.color&&ot.attributes.color.itemSize===4,pointsUvs:lt.isPoints===!0&&!!ot.attributes.uv&&(me||Bt),fog:!!ht,useFog:D.fog===!0,fogExp2:!!ht&&ht.isFogExp2,flatShading:D.flatShading===!0&&D.wireframe===!1,sizeAttenuation:D.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:bt,skinning:lt.isSkinnedMesh===!0,morphTargets:ot.morphAttributes.position!==void 0,morphNormals:ot.morphAttributes.normal!==void 0,morphColors:ot.morphAttributes.color!==void 0,morphTargetsCount:Z,morphTextureStride:pt,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:c.numPlanes,numClipIntersection:c.numIntersection,dithering:D.dithering,shadowMapEnabled:i.shadowMap.enabled&&H.length>0,shadowMapType:i.shadowMap.type,toneMapping:se,decodeVideoTexture:me&&D.map.isVideoTexture===!0&&Ae.getTransfer(D.map.colorSpace)===Be,decodeVideoTextureEmissive:Gt&&D.emissiveMap.isVideoTexture===!0&&Ae.getTransfer(D.emissiveMap.colorSpace)===Be,premultipliedAlpha:D.premultipliedAlpha,doubleSided:D.side===pa,flipSided:D.side===Zn,useDepthPacking:D.depthPacking>=0,depthPacking:D.depthPacking||0,index0AttributeName:D.index0AttributeName,extensionClipCullDistance:Ht&&D.extensions.clipCullDistance===!0&&s.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ht&&D.extensions.multiDraw===!0||Wt)&&s.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:s.has("KHR_parallel_shader_compile"),customProgramCacheKey:D.customProgramCacheKey()};return Ce.vertexUv1s=d.has(1),Ce.vertexUv2s=d.has(2),Ce.vertexUv3s=d.has(3),d.clear(),Ce}function y(D){const C=[];if(D.shaderID?C.push(D.shaderID):(C.push(D.customVertexShaderID),C.push(D.customFragmentShaderID)),D.defines!==void 0)for(const H in D.defines)C.push(H),C.push(D.defines[H]);return D.isRawShaderMaterial===!1&&(N(C,D),U(C,D),C.push(i.outputColorSpace)),C.push(D.customProgramCacheKey),C.join()}function N(D,C){D.push(C.precision),D.push(C.outputColorSpace),D.push(C.envMapMode),D.push(C.envMapCubeUVHeight),D.push(C.mapUv),D.push(C.alphaMapUv),D.push(C.lightMapUv),D.push(C.aoMapUv),D.push(C.bumpMapUv),D.push(C.normalMapUv),D.push(C.displacementMapUv),D.push(C.emissiveMapUv),D.push(C.metalnessMapUv),D.push(C.roughnessMapUv),D.push(C.anisotropyMapUv),D.push(C.clearcoatMapUv),D.push(C.clearcoatNormalMapUv),D.push(C.clearcoatRoughnessMapUv),D.push(C.iridescenceMapUv),D.push(C.iridescenceThicknessMapUv),D.push(C.sheenColorMapUv),D.push(C.sheenRoughnessMapUv),D.push(C.specularMapUv),D.push(C.specularColorMapUv),D.push(C.specularIntensityMapUv),D.push(C.transmissionMapUv),D.push(C.thicknessMapUv),D.push(C.combine),D.push(C.fogExp2),D.push(C.sizeAttenuation),D.push(C.morphTargetsCount),D.push(C.morphAttributeCount),D.push(C.numDirLights),D.push(C.numPointLights),D.push(C.numSpotLights),D.push(C.numSpotLightMaps),D.push(C.numHemiLights),D.push(C.numRectAreaLights),D.push(C.numDirLightShadows),D.push(C.numPointLightShadows),D.push(C.numSpotLightShadows),D.push(C.numSpotLightShadowsWithMaps),D.push(C.numLightProbes),D.push(C.shadowMapType),D.push(C.toneMapping),D.push(C.numClippingPlanes),D.push(C.numClipIntersection),D.push(C.depthPacking)}function U(D,C){h.disableAll(),C.supportsVertexTextures&&h.enable(0),C.instancing&&h.enable(1),C.instancingColor&&h.enable(2),C.instancingMorph&&h.enable(3),C.matcap&&h.enable(4),C.envMap&&h.enable(5),C.normalMapObjectSpace&&h.enable(6),C.normalMapTangentSpace&&h.enable(7),C.clearcoat&&h.enable(8),C.iridescence&&h.enable(9),C.alphaTest&&h.enable(10),C.vertexColors&&h.enable(11),C.vertexAlphas&&h.enable(12),C.vertexUv1s&&h.enable(13),C.vertexUv2s&&h.enable(14),C.vertexUv3s&&h.enable(15),C.vertexTangents&&h.enable(16),C.anisotropy&&h.enable(17),C.alphaHash&&h.enable(18),C.batching&&h.enable(19),C.dispersion&&h.enable(20),C.batchingColor&&h.enable(21),C.gradientMap&&h.enable(22),D.push(h.mask),h.disableAll(),C.fog&&h.enable(0),C.useFog&&h.enable(1),C.flatShading&&h.enable(2),C.logarithmicDepthBuffer&&h.enable(3),C.reversedDepthBuffer&&h.enable(4),C.skinning&&h.enable(5),C.morphTargets&&h.enable(6),C.morphNormals&&h.enable(7),C.morphColors&&h.enable(8),C.premultipliedAlpha&&h.enable(9),C.shadowMapEnabled&&h.enable(10),C.doubleSided&&h.enable(11),C.flipSided&&h.enable(12),C.useDepthPacking&&h.enable(13),C.dithering&&h.enable(14),C.transmission&&h.enable(15),C.sheen&&h.enable(16),C.opaque&&h.enable(17),C.pointsUvs&&h.enable(18),C.decodeVideoTexture&&h.enable(19),C.decodeVideoTextureEmissive&&h.enable(20),C.alphaToCoverage&&h.enable(21),D.push(h.mask)}function w(D){const C=E[D.type];let H;if(C){const $=zi[C];H=MA.clone($.uniforms)}else H=D.uniforms;return H}function P(D,C){let H;for(let $=0,lt=g.length;$<lt;$++){const ht=g[$];if(ht.cacheKey===C){H=ht,++H.usedTimes;break}}return H===void 0&&(H=new qw(i,C,D,u),g.push(H)),H}function F(D){if(--D.usedTimes===0){const C=g.indexOf(D);g[C]=g[g.length-1],g.pop(),D.destroy()}}function z(D){p.remove(D)}function G(){p.dispose()}return{getParameters:S,getProgramCacheKey:y,getUniforms:w,acquireProgram:P,releaseProgram:F,releaseShaderCache:z,programs:g,dispose:G}}function Zw(){let i=new WeakMap;function t(c){return i.has(c)}function n(c){let h=i.get(c);return h===void 0&&(h={},i.set(c,h)),h}function s(c){i.delete(c)}function o(c,h,p){i.get(c)[h]=p}function u(){i=new WeakMap}return{has:t,get:n,remove:s,update:o,dispose:u}}function Qw(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function xy(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Sy(){const i=[];let t=0;const n=[],s=[],o=[];function u(){t=0,n.length=0,s.length=0,o.length=0}function c(v,_,x,E,A,S){let y=i[t];return y===void 0?(y={id:v.id,object:v,geometry:_,material:x,groupOrder:E,renderOrder:v.renderOrder,z:A,group:S},i[t]=y):(y.id=v.id,y.object=v,y.geometry=_,y.material=x,y.groupOrder=E,y.renderOrder=v.renderOrder,y.z=A,y.group=S),t++,y}function h(v,_,x,E,A,S){const y=c(v,_,x,E,A,S);x.transmission>0?s.push(y):x.transparent===!0?o.push(y):n.push(y)}function p(v,_,x,E,A,S){const y=c(v,_,x,E,A,S);x.transmission>0?s.unshift(y):x.transparent===!0?o.unshift(y):n.unshift(y)}function d(v,_){n.length>1&&n.sort(v||Qw),s.length>1&&s.sort(_||xy),o.length>1&&o.sort(_||xy)}function g(){for(let v=t,_=i.length;v<_;v++){const x=i[v];if(x.id===null)break;x.id=null,x.object=null,x.geometry=null,x.material=null,x.group=null}}return{opaque:n,transmissive:s,transparent:o,init:u,push:h,unshift:p,finish:g,sort:d}}function Jw(){let i=new WeakMap;function t(s,o){const u=i.get(s);let c;return u===void 0?(c=new Sy,i.set(s,[c])):o>=u.length?(c=new Sy,u.push(c)):c=u[o],c}function n(){i=new WeakMap}return{get:t,dispose:n}}function $w(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let n;switch(t.type){case"DirectionalLight":n={direction:new rt,color:new Ie};break;case"SpotLight":n={position:new rt,direction:new rt,color:new Ie,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":n={position:new rt,color:new Ie,distance:0,decay:0};break;case"HemisphereLight":n={direction:new rt,skyColor:new Ie,groundColor:new Ie};break;case"RectAreaLight":n={color:new Ie,position:new rt,halfWidth:new rt,halfHeight:new rt};break}return i[t.id]=n,n}}}function tD(){const i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let n;switch(t.type){case"DirectionalLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=n,n}}}let eD=0;function nD(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function iD(i){const t=new $w,n=tD(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let d=0;d<9;d++)s.probe.push(new rt);const o=new rt,u=new vn,c=new vn;function h(d){let g=0,v=0,_=0;for(let D=0;D<9;D++)s.probe[D].set(0,0,0);let x=0,E=0,A=0,S=0,y=0,N=0,U=0,w=0,P=0,F=0,z=0;d.sort(nD);for(let D=0,C=d.length;D<C;D++){const H=d[D],$=H.color,lt=H.intensity,ht=H.distance,ot=H.shadow&&H.shadow.map?H.shadow.map.texture:null;if(H.isAmbientLight)g+=$.r*lt,v+=$.g*lt,_+=$.b*lt;else if(H.isLightProbe){for(let B=0;B<9;B++)s.probe[B].addScaledVector(H.sh.coefficients[B],lt);z++}else if(H.isDirectionalLight){const B=t.get(H);if(B.color.copy(H.color).multiplyScalar(H.intensity),H.castShadow){const q=H.shadow,W=n.get(H);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,s.directionalShadow[x]=W,s.directionalShadowMap[x]=ot,s.directionalShadowMatrix[x]=H.shadow.matrix,N++}s.directional[x]=B,x++}else if(H.isSpotLight){const B=t.get(H);B.position.setFromMatrixPosition(H.matrixWorld),B.color.copy($).multiplyScalar(lt),B.distance=ht,B.coneCos=Math.cos(H.angle),B.penumbraCos=Math.cos(H.angle*(1-H.penumbra)),B.decay=H.decay,s.spot[A]=B;const q=H.shadow;if(H.map&&(s.spotLightMap[P]=H.map,P++,q.updateMatrices(H),H.castShadow&&F++),s.spotLightMatrix[A]=q.matrix,H.castShadow){const W=n.get(H);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,s.spotShadow[A]=W,s.spotShadowMap[A]=ot,w++}A++}else if(H.isRectAreaLight){const B=t.get(H);B.color.copy($).multiplyScalar(lt),B.halfWidth.set(H.width*.5,0,0),B.halfHeight.set(0,H.height*.5,0),s.rectArea[S]=B,S++}else if(H.isPointLight){const B=t.get(H);if(B.color.copy(H.color).multiplyScalar(H.intensity),B.distance=H.distance,B.decay=H.decay,H.castShadow){const q=H.shadow,W=n.get(H);W.shadowIntensity=q.intensity,W.shadowBias=q.bias,W.shadowNormalBias=q.normalBias,W.shadowRadius=q.radius,W.shadowMapSize=q.mapSize,W.shadowCameraNear=q.camera.near,W.shadowCameraFar=q.camera.far,s.pointShadow[E]=W,s.pointShadowMap[E]=ot,s.pointShadowMatrix[E]=H.shadow.matrix,U++}s.point[E]=B,E++}else if(H.isHemisphereLight){const B=t.get(H);B.skyColor.copy(H.color).multiplyScalar(lt),B.groundColor.copy(H.groundColor).multiplyScalar(lt),s.hemi[y]=B,y++}}S>0&&(i.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=Pt.LTC_FLOAT_1,s.rectAreaLTC2=Pt.LTC_FLOAT_2):(s.rectAreaLTC1=Pt.LTC_HALF_1,s.rectAreaLTC2=Pt.LTC_HALF_2)),s.ambient[0]=g,s.ambient[1]=v,s.ambient[2]=_;const G=s.hash;(G.directionalLength!==x||G.pointLength!==E||G.spotLength!==A||G.rectAreaLength!==S||G.hemiLength!==y||G.numDirectionalShadows!==N||G.numPointShadows!==U||G.numSpotShadows!==w||G.numSpotMaps!==P||G.numLightProbes!==z)&&(s.directional.length=x,s.spot.length=A,s.rectArea.length=S,s.point.length=E,s.hemi.length=y,s.directionalShadow.length=N,s.directionalShadowMap.length=N,s.pointShadow.length=U,s.pointShadowMap.length=U,s.spotShadow.length=w,s.spotShadowMap.length=w,s.directionalShadowMatrix.length=N,s.pointShadowMatrix.length=U,s.spotLightMatrix.length=w+P-F,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=F,s.numLightProbes=z,G.directionalLength=x,G.pointLength=E,G.spotLength=A,G.rectAreaLength=S,G.hemiLength=y,G.numDirectionalShadows=N,G.numPointShadows=U,G.numSpotShadows=w,G.numSpotMaps=P,G.numLightProbes=z,s.version=eD++)}function p(d,g){let v=0,_=0,x=0,E=0,A=0;const S=g.matrixWorldInverse;for(let y=0,N=d.length;y<N;y++){const U=d[y];if(U.isDirectionalLight){const w=s.directional[v];w.direction.setFromMatrixPosition(U.matrixWorld),o.setFromMatrixPosition(U.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(S),v++}else if(U.isSpotLight){const w=s.spot[x];w.position.setFromMatrixPosition(U.matrixWorld),w.position.applyMatrix4(S),w.direction.setFromMatrixPosition(U.matrixWorld),o.setFromMatrixPosition(U.target.matrixWorld),w.direction.sub(o),w.direction.transformDirection(S),x++}else if(U.isRectAreaLight){const w=s.rectArea[E];w.position.setFromMatrixPosition(U.matrixWorld),w.position.applyMatrix4(S),c.identity(),u.copy(U.matrixWorld),u.premultiply(S),c.extractRotation(u),w.halfWidth.set(U.width*.5,0,0),w.halfHeight.set(0,U.height*.5,0),w.halfWidth.applyMatrix4(c),w.halfHeight.applyMatrix4(c),E++}else if(U.isPointLight){const w=s.point[_];w.position.setFromMatrixPosition(U.matrixWorld),w.position.applyMatrix4(S),_++}else if(U.isHemisphereLight){const w=s.hemi[A];w.direction.setFromMatrixPosition(U.matrixWorld),w.direction.transformDirection(S),A++}}}return{setup:h,setupView:p,state:s}}function My(i){const t=new iD(i),n=[],s=[];function o(g){d.camera=g,n.length=0,s.length=0}function u(g){n.push(g)}function c(g){s.push(g)}function h(){t.setup(n)}function p(g){t.setupView(n,g)}const d={lightsArray:n,shadowsArray:s,camera:null,lights:t,transmissionRenderTarget:{}};return{init:o,state:d,setupLights:h,setupLightsView:p,pushLight:u,pushShadow:c}}function aD(i){let t=new WeakMap;function n(o,u=0){const c=t.get(o);let h;return c===void 0?(h=new My(i),t.set(o,[h])):u>=c.length?(h=new My(i),c.push(h)):h=c[u],h}function s(){t=new WeakMap}return{get:n,dispose:s}}const sD=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,rD=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function oD(i,t,n){let s=new cS;const o=new Fe,u=new Fe,c=new rn,h=new PA({depthPacking:Xb}),p=new NA,d={},g=n.maxTextureSize,v={[is]:Zn,[Zn]:is,[pa]:pa},_=new ya({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:sD,fragmentShader:rD}),x=_.clone();x.defines.HORIZONTAL_PASS=1;const E=new qs;E.setAttribute("position",new ki(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const A=new Gi(E,_),S=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gx;let y=this.type;this.render=function(F,z,G){if(S.enabled===!1||S.autoUpdate===!1&&S.needsUpdate===!1||F.length===0)return;const D=i.getRenderTarget(),C=i.getActiveCubeFace(),H=i.getActiveMipmapLevel(),$=i.state;$.setBlending(es),$.buffers.depth.getReversed()===!0?$.buffers.color.setClear(0,0,0,0):$.buffers.color.setClear(1,1,1,1),$.buffers.depth.setTest(!0),$.setScissorTest(!1);const lt=y!==da&&this.type===da,ht=y===da&&this.type!==da;for(let ot=0,B=F.length;ot<B;ot++){const q=F[ot],W=q.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;o.copy(W.mapSize);const mt=W.getFrameExtents();if(o.multiply(mt),u.copy(W.mapSize),(o.x>g||o.y>g)&&(o.x>g&&(u.x=Math.floor(g/mt.x),o.x=u.x*mt.x,W.mapSize.x=u.x),o.y>g&&(u.y=Math.floor(g/mt.y),o.y=u.y*mt.y,W.mapSize.y=u.y)),W.map===null||lt===!0||ht===!0){const Z=this.type!==da?{minFilter:yi,magFilter:yi}:{};W.map!==null&&W.map.dispose(),W.map=new ks(o.x,o.y,Z),W.map.texture.name=q.name+".shadowMap",W.camera.updateProjectionMatrix()}i.setRenderTarget(W.map),i.clear();const L=W.getViewportCount();for(let Z=0;Z<L;Z++){const pt=W.getViewport(Z);c.set(u.x*pt.x,u.y*pt.y,u.x*pt.z,u.y*pt.w),$.viewport(c),W.updateMatrices(q,Z),s=W.getFrustum(),w(z,G,W.camera,q,this.type)}W.isPointLightShadow!==!0&&this.type===da&&N(W,G),W.needsUpdate=!1}y=this.type,S.needsUpdate=!1,i.setRenderTarget(D,C,H)};function N(F,z){const G=t.update(A);_.defines.VSM_SAMPLES!==F.blurSamples&&(_.defines.VSM_SAMPLES=F.blurSamples,x.defines.VSM_SAMPLES=F.blurSamples,_.needsUpdate=!0,x.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new ks(o.x,o.y)),_.uniforms.shadow_pass.value=F.map.texture,_.uniforms.resolution.value=F.mapSize,_.uniforms.radius.value=F.radius,i.setRenderTarget(F.mapPass),i.clear(),i.renderBufferDirect(z,null,G,_,A,null),x.uniforms.shadow_pass.value=F.mapPass.texture,x.uniforms.resolution.value=F.mapSize,x.uniforms.radius.value=F.radius,i.setRenderTarget(F.map),i.clear(),i.renderBufferDirect(z,null,G,x,A,null)}function U(F,z,G,D){let C=null;const H=G.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(H!==void 0)C=H;else if(C=G.isPointLight===!0?p:h,i.localClippingEnabled&&z.clipShadows===!0&&Array.isArray(z.clippingPlanes)&&z.clippingPlanes.length!==0||z.displacementMap&&z.displacementScale!==0||z.alphaMap&&z.alphaTest>0||z.map&&z.alphaTest>0||z.alphaToCoverage===!0){const $=C.uuid,lt=z.uuid;let ht=d[$];ht===void 0&&(ht={},d[$]=ht);let ot=ht[lt];ot===void 0&&(ot=C.clone(),ht[lt]=ot,z.addEventListener("dispose",P)),C=ot}if(C.visible=z.visible,C.wireframe=z.wireframe,D===da?C.side=z.shadowSide!==null?z.shadowSide:z.side:C.side=z.shadowSide!==null?z.shadowSide:v[z.side],C.alphaMap=z.alphaMap,C.alphaTest=z.alphaToCoverage===!0?.5:z.alphaTest,C.map=z.map,C.clipShadows=z.clipShadows,C.clippingPlanes=z.clippingPlanes,C.clipIntersection=z.clipIntersection,C.displacementMap=z.displacementMap,C.displacementScale=z.displacementScale,C.displacementBias=z.displacementBias,C.wireframeLinewidth=z.wireframeLinewidth,C.linewidth=z.linewidth,G.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const $=i.properties.get(C);$.light=G}return C}function w(F,z,G,D,C){if(F.visible===!1)return;if(F.layers.test(z.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&C===da)&&(!F.frustumCulled||s.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,F.matrixWorld);const lt=t.update(F),ht=F.material;if(Array.isArray(ht)){const ot=lt.groups;for(let B=0,q=ot.length;B<q;B++){const W=ot[B],mt=ht[W.materialIndex];if(mt&&mt.visible){const L=U(F,mt,D,C);F.onBeforeShadow(i,F,z,G,lt,L,W),i.renderBufferDirect(G,null,lt,L,F,W),F.onAfterShadow(i,F,z,G,lt,L,W)}}}else if(ht.visible){const ot=U(F,ht,D,C);F.onBeforeShadow(i,F,z,G,lt,ot,null),i.renderBufferDirect(G,null,lt,ot,F,null),F.onAfterShadow(i,F,z,G,lt,ot,null)}}const $=F.children;for(let lt=0,ht=$.length;lt<ht;lt++)w($[lt],z,G,D,C)}function P(F){F.target.removeEventListener("dispose",P);for(const G in d){const D=d[G],C=F.target.uuid;C in D&&(D[C].dispose(),delete D[C])}}}const lD={[Kd]:Zd,[Qd]:tp,[Jd]:ep,[Qr]:$d,[Zd]:Kd,[tp]:Qd,[ep]:Jd,[$d]:Qr};function uD(i,t){function n(){let X=!1;const Tt=new rn;let Rt=null;const Bt=new rn(0,0,0,0);return{setMask:function(Mt){Rt!==Mt&&!X&&(i.colorMask(Mt,Mt,Mt,Mt),Rt=Mt)},setLocked:function(Mt){X=Mt},setClear:function(Mt,yt,Ht,se,Ce){Ce===!0&&(Mt*=se,yt*=se,Ht*=se),Tt.set(Mt,yt,Ht,se),Bt.equals(Tt)===!1&&(i.clearColor(Mt,yt,Ht,se),Bt.copy(Tt))},reset:function(){X=!1,Rt=null,Bt.set(-1,0,0,0)}}}function s(){let X=!1,Tt=!1,Rt=null,Bt=null,Mt=null;return{setReversed:function(yt){if(Tt!==yt){const Ht=t.get("EXT_clip_control");yt?Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.ZERO_TO_ONE_EXT):Ht.clipControlEXT(Ht.LOWER_LEFT_EXT,Ht.NEGATIVE_ONE_TO_ONE_EXT),Tt=yt;const se=Mt;Mt=null,this.setClear(se)}},getReversed:function(){return Tt},setTest:function(yt){yt?_t(i.DEPTH_TEST):bt(i.DEPTH_TEST)},setMask:function(yt){Rt!==yt&&!X&&(i.depthMask(yt),Rt=yt)},setFunc:function(yt){if(Tt&&(yt=lD[yt]),Bt!==yt){switch(yt){case Kd:i.depthFunc(i.NEVER);break;case Zd:i.depthFunc(i.ALWAYS);break;case Qd:i.depthFunc(i.LESS);break;case Qr:i.depthFunc(i.LEQUAL);break;case Jd:i.depthFunc(i.EQUAL);break;case $d:i.depthFunc(i.GEQUAL);break;case tp:i.depthFunc(i.GREATER);break;case ep:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Bt=yt}},setLocked:function(yt){X=yt},setClear:function(yt){Mt!==yt&&(Tt&&(yt=1-yt),i.clearDepth(yt),Mt=yt)},reset:function(){X=!1,Rt=null,Bt=null,Mt=null,Tt=!1}}}function o(){let X=!1,Tt=null,Rt=null,Bt=null,Mt=null,yt=null,Ht=null,se=null,Ce=null;return{setTest:function(Ee){X||(Ee?_t(i.STENCIL_TEST):bt(i.STENCIL_TEST))},setMask:function(Ee){Tt!==Ee&&!X&&(i.stencilMask(Ee),Tt=Ee)},setFunc:function(Ee,Si,dn){(Rt!==Ee||Bt!==Si||Mt!==dn)&&(i.stencilFunc(Ee,Si,dn),Rt=Ee,Bt=Si,Mt=dn)},setOp:function(Ee,Si,dn){(yt!==Ee||Ht!==Si||se!==dn)&&(i.stencilOp(Ee,Si,dn),yt=Ee,Ht=Si,se=dn)},setLocked:function(Ee){X=Ee},setClear:function(Ee){Ce!==Ee&&(i.clearStencil(Ee),Ce=Ee)},reset:function(){X=!1,Tt=null,Rt=null,Bt=null,Mt=null,yt=null,Ht=null,se=null,Ce=null}}}const u=new n,c=new s,h=new o,p=new WeakMap,d=new WeakMap;let g={},v={},_=new WeakMap,x=[],E=null,A=!1,S=null,y=null,N=null,U=null,w=null,P=null,F=null,z=new Ie(0,0,0),G=0,D=!1,C=null,H=null,$=null,lt=null,ht=null;const ot=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,q=0;const W=i.getParameter(i.VERSION);W.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(W)[1]),B=q>=1):W.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),B=q>=2);let mt=null,L={};const Z=i.getParameter(i.SCISSOR_BOX),pt=i.getParameter(i.VIEWPORT),xt=new rn().fromArray(Z),wt=new rn().fromArray(pt);function Vt(X,Tt,Rt,Bt){const Mt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(X,yt),i.texParameteri(X,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(X,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Ht=0;Ht<Rt;Ht++)X===i.TEXTURE_3D||X===i.TEXTURE_2D_ARRAY?i.texImage3D(Tt,0,i.RGBA,1,1,Bt,0,i.RGBA,i.UNSIGNED_BYTE,Mt):i.texImage2D(Tt+Ht,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Mt);return yt}const et={};et[i.TEXTURE_2D]=Vt(i.TEXTURE_2D,i.TEXTURE_2D,1),et[i.TEXTURE_CUBE_MAP]=Vt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),et[i.TEXTURE_2D_ARRAY]=Vt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),et[i.TEXTURE_3D]=Vt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),u.setClear(0,0,0,1),c.setClear(1),h.setClear(0),_t(i.DEPTH_TEST),c.setFunc(Qr),ne(!1),Nt(C_),_t(i.CULL_FACE),Ue(es);function _t(X){g[X]!==!0&&(i.enable(X),g[X]=!0)}function bt(X){g[X]!==!1&&(i.disable(X),g[X]=!1)}function Zt(X,Tt){return v[X]!==Tt?(i.bindFramebuffer(X,Tt),v[X]=Tt,X===i.DRAW_FRAMEBUFFER&&(v[i.FRAMEBUFFER]=Tt),X===i.FRAMEBUFFER&&(v[i.DRAW_FRAMEBUFFER]=Tt),!0):!1}function Wt(X,Tt){let Rt=x,Bt=!1;if(X){Rt=_.get(Tt),Rt===void 0&&(Rt=[],_.set(Tt,Rt));const Mt=X.textures;if(Rt.length!==Mt.length||Rt[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Ht=Mt.length;yt<Ht;yt++)Rt[yt]=i.COLOR_ATTACHMENT0+yt;Rt.length=Mt.length,Bt=!0}}else Rt[0]!==i.BACK&&(Rt[0]=i.BACK,Bt=!0);Bt&&i.drawBuffers(Rt)}function me(X){return E!==X?(i.useProgram(X),E=X,!0):!1}const on={[Ps]:i.FUNC_ADD,[gb]:i.FUNC_SUBTRACT,[vb]:i.FUNC_REVERSE_SUBTRACT};on[_b]=i.MIN,on[yb]=i.MAX;const V={[xb]:i.ZERO,[Sb]:i.ONE,[Mb]:i.SRC_COLOR,[Yd]:i.SRC_ALPHA,[Cb]:i.SRC_ALPHA_SATURATE,[Ab]:i.DST_COLOR,[Tb]:i.DST_ALPHA,[Eb]:i.ONE_MINUS_SRC_COLOR,[jd]:i.ONE_MINUS_SRC_ALPHA,[Rb]:i.ONE_MINUS_DST_COLOR,[bb]:i.ONE_MINUS_DST_ALPHA,[wb]:i.CONSTANT_COLOR,[Db]:i.ONE_MINUS_CONSTANT_COLOR,[Ub]:i.CONSTANT_ALPHA,[Lb]:i.ONE_MINUS_CONSTANT_ALPHA};function Ue(X,Tt,Rt,Bt,Mt,yt,Ht,se,Ce,Ee){if(X===es){A===!0&&(bt(i.BLEND),A=!1);return}if(A===!1&&(_t(i.BLEND),A=!0),X!==mb){if(X!==S||Ee!==D){if((y!==Ps||w!==Ps)&&(i.blendEquation(i.FUNC_ADD),y=Ps,w=Ps),Ee)switch(X){case jr:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case w_:i.blendFunc(i.ONE,i.ONE);break;case D_:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case U_:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}else switch(X){case jr:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case w_:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case D_:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case U_:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",X);break}N=null,U=null,P=null,F=null,z.set(0,0,0),G=0,S=X,D=Ee}return}Mt=Mt||Tt,yt=yt||Rt,Ht=Ht||Bt,(Tt!==y||Mt!==w)&&(i.blendEquationSeparate(on[Tt],on[Mt]),y=Tt,w=Mt),(Rt!==N||Bt!==U||yt!==P||Ht!==F)&&(i.blendFuncSeparate(V[Rt],V[Bt],V[yt],V[Ht]),N=Rt,U=Bt,P=yt,F=Ht),(se.equals(z)===!1||Ce!==G)&&(i.blendColor(se.r,se.g,se.b,Ce),z.copy(se),G=Ce),S=X,D=!1}function re(X,Tt){X.side===pa?bt(i.CULL_FACE):_t(i.CULL_FACE);let Rt=X.side===Zn;Tt&&(Rt=!Rt),ne(Rt),X.blending===jr&&X.transparent===!1?Ue(es):Ue(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),c.setFunc(X.depthFunc),c.setTest(X.depthTest),c.setMask(X.depthWrite),u.setMask(X.colorWrite);const Bt=X.stencilWrite;h.setTest(Bt),Bt&&(h.setMask(X.stencilWriteMask),h.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),h.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),Gt(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?_t(i.SAMPLE_ALPHA_TO_COVERAGE):bt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ne(X){C!==X&&(X?i.frontFace(i.CW):i.frontFace(i.CCW),C=X)}function Nt(X){X!==hb?(_t(i.CULL_FACE),X!==H&&(X===C_?i.cullFace(i.BACK):X===db?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):bt(i.CULL_FACE),H=X}function He(X){X!==$&&(B&&i.lineWidth(X),$=X)}function Gt(X,Tt,Rt){X?(_t(i.POLYGON_OFFSET_FILL),(lt!==Tt||ht!==Rt)&&(i.polygonOffset(Tt,Rt),lt=Tt,ht=Rt)):bt(i.POLYGON_OFFSET_FILL)}function le(X){X?_t(i.SCISSOR_TEST):bt(i.SCISSOR_TEST)}function Ye(X){X===void 0&&(X=i.TEXTURE0+ot-1),mt!==X&&(i.activeTexture(X),mt=X)}function je(X,Tt,Rt){Rt===void 0&&(mt===null?Rt=i.TEXTURE0+ot-1:Rt=mt);let Bt=L[Rt];Bt===void 0&&(Bt={type:void 0,texture:void 0},L[Rt]=Bt),(Bt.type!==X||Bt.texture!==Tt)&&(mt!==Rt&&(i.activeTexture(Rt),mt=Rt),i.bindTexture(X,Tt||et[X]),Bt.type=X,Bt.texture=Tt)}function O(){const X=L[mt];X!==void 0&&X.type!==void 0&&(i.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function T(){try{i.compressedTexImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function tt(){try{i.compressedTexImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ct(){try{i.texSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function gt(){try{i.texSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function ut(){try{i.compressedTexSubImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ot(){try{i.compressedTexSubImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function At(){try{i.texStorage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Xt(){try{i.texStorage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Yt(){try{i.texImage2D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function St(){try{i.texImage3D(...arguments)}catch(X){console.error("THREE.WebGLState:",X)}}function Ut(X){xt.equals(X)===!1&&(i.scissor(X.x,X.y,X.z,X.w),xt.copy(X))}function Kt(X){wt.equals(X)===!1&&(i.viewport(X.x,X.y,X.z,X.w),wt.copy(X))}function kt(X,Tt){let Rt=d.get(Tt);Rt===void 0&&(Rt=new WeakMap,d.set(Tt,Rt));let Bt=Rt.get(X);Bt===void 0&&(Bt=i.getUniformBlockIndex(Tt,X.name),Rt.set(X,Bt))}function Ct(X,Tt){const Bt=d.get(Tt).get(X);p.get(Tt)!==Bt&&(i.uniformBlockBinding(Tt,Bt,X.__bindingPointIndex),p.set(Tt,Bt))}function ue(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),c.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),g={},mt=null,L={},v={},_=new WeakMap,x=[],E=null,A=!1,S=null,y=null,N=null,U=null,w=null,P=null,F=null,z=new Ie(0,0,0),G=0,D=!1,C=null,H=null,$=null,lt=null,ht=null,xt.set(0,0,i.canvas.width,i.canvas.height),wt.set(0,0,i.canvas.width,i.canvas.height),u.reset(),c.reset(),h.reset()}return{buffers:{color:u,depth:c,stencil:h},enable:_t,disable:bt,bindFramebuffer:Zt,drawBuffers:Wt,useProgram:me,setBlending:Ue,setMaterial:re,setFlipSided:ne,setCullFace:Nt,setLineWidth:He,setPolygonOffset:Gt,setScissorTest:le,activeTexture:Ye,bindTexture:je,unbindTexture:O,compressedTexImage2D:T,compressedTexImage3D:tt,texImage2D:Yt,texImage3D:St,updateUBOMapping:kt,uniformBlockBinding:Ct,texStorage2D:At,texStorage3D:Xt,texSubImage2D:ct,texSubImage3D:gt,compressedTexSubImage2D:ut,compressedTexSubImage3D:Ot,scissor:Ut,viewport:Kt,reset:ue}}function cD(i,t,n,s,o,u,c){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),d=new Fe,g=new WeakMap;let v;const _=new WeakMap;let x=!1;try{x=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(O,T){return x?new OffscreenCanvas(O,T):Lc("canvas")}function A(O,T,tt){let ct=1;const gt=je(O);if((gt.width>tt||gt.height>tt)&&(ct=tt/Math.max(gt.width,gt.height)),ct<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){const ut=Math.floor(ct*gt.width),Ot=Math.floor(ct*gt.height);v===void 0&&(v=E(ut,Ot));const At=T?E(ut,Ot):v;return At.width=ut,At.height=Ot,At.getContext("2d").drawImage(O,0,0,ut,Ot),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+gt.width+"x"+gt.height+") to ("+ut+"x"+Ot+")."),At}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+gt.width+"x"+gt.height+")."),O;return O}function S(O){return O.generateMipmaps}function y(O){i.generateMipmap(O)}function N(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function U(O,T,tt,ct,gt=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let ut=T;if(T===i.RED&&(tt===i.FLOAT&&(ut=i.R32F),tt===i.HALF_FLOAT&&(ut=i.R16F),tt===i.UNSIGNED_BYTE&&(ut=i.R8)),T===i.RED_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ut=i.R8UI),tt===i.UNSIGNED_SHORT&&(ut=i.R16UI),tt===i.UNSIGNED_INT&&(ut=i.R32UI),tt===i.BYTE&&(ut=i.R8I),tt===i.SHORT&&(ut=i.R16I),tt===i.INT&&(ut=i.R32I)),T===i.RG&&(tt===i.FLOAT&&(ut=i.RG32F),tt===i.HALF_FLOAT&&(ut=i.RG16F),tt===i.UNSIGNED_BYTE&&(ut=i.RG8)),T===i.RG_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ut=i.RG8UI),tt===i.UNSIGNED_SHORT&&(ut=i.RG16UI),tt===i.UNSIGNED_INT&&(ut=i.RG32UI),tt===i.BYTE&&(ut=i.RG8I),tt===i.SHORT&&(ut=i.RG16I),tt===i.INT&&(ut=i.RG32I)),T===i.RGB_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ut=i.RGB8UI),tt===i.UNSIGNED_SHORT&&(ut=i.RGB16UI),tt===i.UNSIGNED_INT&&(ut=i.RGB32UI),tt===i.BYTE&&(ut=i.RGB8I),tt===i.SHORT&&(ut=i.RGB16I),tt===i.INT&&(ut=i.RGB32I)),T===i.RGBA_INTEGER&&(tt===i.UNSIGNED_BYTE&&(ut=i.RGBA8UI),tt===i.UNSIGNED_SHORT&&(ut=i.RGBA16UI),tt===i.UNSIGNED_INT&&(ut=i.RGBA32UI),tt===i.BYTE&&(ut=i.RGBA8I),tt===i.SHORT&&(ut=i.RGBA16I),tt===i.INT&&(ut=i.RGBA32I)),T===i.RGB&&(tt===i.UNSIGNED_INT_5_9_9_9_REV&&(ut=i.RGB9_E5),tt===i.UNSIGNED_INT_10F_11F_11F_REV&&(ut=i.R11F_G11F_B10F)),T===i.RGBA){const Ot=gt?Dc:Ae.getTransfer(ct);tt===i.FLOAT&&(ut=i.RGBA32F),tt===i.HALF_FLOAT&&(ut=i.RGBA16F),tt===i.UNSIGNED_BYTE&&(ut=Ot===Be?i.SRGB8_ALPHA8:i.RGBA8),tt===i.UNSIGNED_SHORT_4_4_4_4&&(ut=i.RGBA4),tt===i.UNSIGNED_SHORT_5_5_5_1&&(ut=i.RGB5_A1)}return(ut===i.R16F||ut===i.R32F||ut===i.RG16F||ut===i.RG32F||ut===i.RGBA16F||ut===i.RGBA32F)&&t.get("EXT_color_buffer_float"),ut}function w(O,T){let tt;return O?T===null||T===Gs||T===xl?tt=i.DEPTH24_STENCIL8:T===ma?tt=i.DEPTH32F_STENCIL8:T===yl&&(tt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):T===null||T===Gs||T===xl?tt=i.DEPTH_COMPONENT24:T===ma?tt=i.DEPTH_COMPONENT32F:T===yl&&(tt=i.DEPTH_COMPONENT16),tt}function P(O,T){return S(O)===!0||O.isFramebufferTexture&&O.minFilter!==yi&&O.minFilter!==Vi?Math.log2(Math.max(T.width,T.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?T.mipmaps.length:1}function F(O){const T=O.target;T.removeEventListener("dispose",F),G(T),T.isVideoTexture&&g.delete(T)}function z(O){const T=O.target;T.removeEventListener("dispose",z),C(T)}function G(O){const T=s.get(O);if(T.__webglInit===void 0)return;const tt=O.source,ct=_.get(tt);if(ct){const gt=ct[T.__cacheKey];gt.usedTimes--,gt.usedTimes===0&&D(O),Object.keys(ct).length===0&&_.delete(tt)}s.remove(O)}function D(O){const T=s.get(O);i.deleteTexture(T.__webglTexture);const tt=O.source,ct=_.get(tt);delete ct[T.__cacheKey],c.memory.textures--}function C(O){const T=s.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),s.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let ct=0;ct<6;ct++){if(Array.isArray(T.__webglFramebuffer[ct]))for(let gt=0;gt<T.__webglFramebuffer[ct].length;gt++)i.deleteFramebuffer(T.__webglFramebuffer[ct][gt]);else i.deleteFramebuffer(T.__webglFramebuffer[ct]);T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer[ct])}else{if(Array.isArray(T.__webglFramebuffer))for(let ct=0;ct<T.__webglFramebuffer.length;ct++)i.deleteFramebuffer(T.__webglFramebuffer[ct]);else i.deleteFramebuffer(T.__webglFramebuffer);if(T.__webglDepthbuffer&&i.deleteRenderbuffer(T.__webglDepthbuffer),T.__webglMultisampledFramebuffer&&i.deleteFramebuffer(T.__webglMultisampledFramebuffer),T.__webglColorRenderbuffer)for(let ct=0;ct<T.__webglColorRenderbuffer.length;ct++)T.__webglColorRenderbuffer[ct]&&i.deleteRenderbuffer(T.__webglColorRenderbuffer[ct]);T.__webglDepthRenderbuffer&&i.deleteRenderbuffer(T.__webglDepthRenderbuffer)}const tt=O.textures;for(let ct=0,gt=tt.length;ct<gt;ct++){const ut=s.get(tt[ct]);ut.__webglTexture&&(i.deleteTexture(ut.__webglTexture),c.memory.textures--),s.remove(tt[ct])}s.remove(O)}let H=0;function $(){H=0}function lt(){const O=H;return O>=o.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+o.maxTextures),H+=1,O}function ht(O){const T=[];return T.push(O.wrapS),T.push(O.wrapT),T.push(O.wrapR||0),T.push(O.magFilter),T.push(O.minFilter),T.push(O.anisotropy),T.push(O.internalFormat),T.push(O.format),T.push(O.type),T.push(O.generateMipmaps),T.push(O.premultiplyAlpha),T.push(O.flipY),T.push(O.unpackAlignment),T.push(O.colorSpace),T.join()}function ot(O,T){const tt=s.get(O);if(O.isVideoTexture&&le(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&tt.__version!==O.version){const ct=O.image;if(ct===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(ct.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{et(tt,O,T);return}}else O.isExternalTexture&&(tt.__webglTexture=O.sourceTexture?O.sourceTexture:null);n.bindTexture(i.TEXTURE_2D,tt.__webglTexture,i.TEXTURE0+T)}function B(O,T){const tt=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&tt.__version!==O.version){et(tt,O,T);return}n.bindTexture(i.TEXTURE_2D_ARRAY,tt.__webglTexture,i.TEXTURE0+T)}function q(O,T){const tt=s.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&tt.__version!==O.version){et(tt,O,T);return}n.bindTexture(i.TEXTURE_3D,tt.__webglTexture,i.TEXTURE0+T)}function W(O,T){const tt=s.get(O);if(O.version>0&&tt.__version!==O.version){_t(tt,O,T);return}n.bindTexture(i.TEXTURE_CUBE_MAP,tt.__webglTexture,i.TEXTURE0+T)}const mt={[ap]:i.REPEAT,[Os]:i.CLAMP_TO_EDGE,[sp]:i.MIRRORED_REPEAT},L={[yi]:i.NEAREST,[Gb]:i.NEAREST_MIPMAP_NEAREST,[Ku]:i.NEAREST_MIPMAP_LINEAR,[Vi]:i.LINEAR,[td]:i.LINEAR_MIPMAP_NEAREST,[Bs]:i.LINEAR_MIPMAP_LINEAR},Z={[Yb]:i.NEVER,[$b]:i.ALWAYS,[jb]:i.LESS,[$x]:i.LEQUAL,[Kb]:i.EQUAL,[Jb]:i.GEQUAL,[Zb]:i.GREATER,[Qb]:i.NOTEQUAL};function pt(O,T){if(T.type===ma&&t.has("OES_texture_float_linear")===!1&&(T.magFilter===Vi||T.magFilter===td||T.magFilter===Ku||T.magFilter===Bs||T.minFilter===Vi||T.minFilter===td||T.minFilter===Ku||T.minFilter===Bs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,mt[T.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,mt[T.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,mt[T.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,L[T.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,L[T.minFilter]),T.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,Z[T.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(T.magFilter===yi||T.minFilter!==Ku&&T.minFilter!==Bs||T.type===ma&&t.has("OES_texture_float_linear")===!1)return;if(T.anisotropy>1||s.get(T).__currentAnisotropy){const tt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,tt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(T.anisotropy,o.getMaxAnisotropy())),s.get(T).__currentAnisotropy=T.anisotropy}}}function xt(O,T){let tt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,T.addEventListener("dispose",F));const ct=T.source;let gt=_.get(ct);gt===void 0&&(gt={},_.set(ct,gt));const ut=ht(T);if(ut!==O.__cacheKey){gt[ut]===void 0&&(gt[ut]={texture:i.createTexture(),usedTimes:0},c.memory.textures++,tt=!0),gt[ut].usedTimes++;const Ot=gt[O.__cacheKey];Ot!==void 0&&(gt[O.__cacheKey].usedTimes--,Ot.usedTimes===0&&D(T)),O.__cacheKey=ut,O.__webglTexture=gt[ut].texture}return tt}function wt(O,T,tt){return Math.floor(Math.floor(O/tt)/T)}function Vt(O,T,tt,ct){const ut=O.updateRanges;if(ut.length===0)n.texSubImage2D(i.TEXTURE_2D,0,0,0,T.width,T.height,tt,ct,T.data);else{ut.sort((St,Ut)=>St.start-Ut.start);let Ot=0;for(let St=1;St<ut.length;St++){const Ut=ut[Ot],Kt=ut[St],kt=Ut.start+Ut.count,Ct=wt(Kt.start,T.width,4),ue=wt(Ut.start,T.width,4);Kt.start<=kt+1&&Ct===ue&&wt(Kt.start+Kt.count-1,T.width,4)===Ct?Ut.count=Math.max(Ut.count,Kt.start+Kt.count-Ut.start):(++Ot,ut[Ot]=Kt)}ut.length=Ot+1;const At=i.getParameter(i.UNPACK_ROW_LENGTH),Xt=i.getParameter(i.UNPACK_SKIP_PIXELS),Yt=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,T.width);for(let St=0,Ut=ut.length;St<Ut;St++){const Kt=ut[St],kt=Math.floor(Kt.start/4),Ct=Math.ceil(Kt.count/4),ue=kt%T.width,X=Math.floor(kt/T.width),Tt=Ct,Rt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ue),i.pixelStorei(i.UNPACK_SKIP_ROWS,X),n.texSubImage2D(i.TEXTURE_2D,0,ue,X,Tt,Rt,tt,ct,T.data)}O.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,At),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Xt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Yt)}}function et(O,T,tt){let ct=i.TEXTURE_2D;(T.isDataArrayTexture||T.isCompressedArrayTexture)&&(ct=i.TEXTURE_2D_ARRAY),T.isData3DTexture&&(ct=i.TEXTURE_3D);const gt=xt(O,T),ut=T.source;n.bindTexture(ct,O.__webglTexture,i.TEXTURE0+tt);const Ot=s.get(ut);if(ut.version!==Ot.__version||gt===!0){n.activeTexture(i.TEXTURE0+tt);const At=Ae.getPrimaries(Ae.workingColorSpace),Xt=T.colorSpace===ts?null:Ae.getPrimaries(T.colorSpace),Yt=T.colorSpace===ts||At===Xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Yt);let St=A(T.image,!1,o.maxTextureSize);St=Ye(T,St);const Ut=u.convert(T.format,T.colorSpace),Kt=u.convert(T.type);let kt=U(T.internalFormat,Ut,Kt,T.colorSpace,T.isVideoTexture);pt(ct,T);let Ct;const ue=T.mipmaps,X=T.isVideoTexture!==!0,Tt=Ot.__version===void 0||gt===!0,Rt=ut.dataReady,Bt=P(T,St);if(T.isDepthTexture)kt=w(T.format===Ml,T.type),Tt&&(X?n.texStorage2D(i.TEXTURE_2D,1,kt,St.width,St.height):n.texImage2D(i.TEXTURE_2D,0,kt,St.width,St.height,0,Ut,Kt,null));else if(T.isDataTexture)if(ue.length>0){X&&Tt&&n.texStorage2D(i.TEXTURE_2D,Bt,kt,ue[0].width,ue[0].height);for(let Mt=0,yt=ue.length;Mt<yt;Mt++)Ct=ue[Mt],X?Rt&&n.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Ct.width,Ct.height,Ut,Kt,Ct.data):n.texImage2D(i.TEXTURE_2D,Mt,kt,Ct.width,Ct.height,0,Ut,Kt,Ct.data);T.generateMipmaps=!1}else X?(Tt&&n.texStorage2D(i.TEXTURE_2D,Bt,kt,St.width,St.height),Rt&&Vt(T,St,Ut,Kt)):n.texImage2D(i.TEXTURE_2D,0,kt,St.width,St.height,0,Ut,Kt,St.data);else if(T.isCompressedTexture)if(T.isCompressedArrayTexture){X&&Tt&&n.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,kt,ue[0].width,ue[0].height,St.depth);for(let Mt=0,yt=ue.length;Mt<yt;Mt++)if(Ct=ue[Mt],T.format!==Ui)if(Ut!==null)if(X){if(Rt)if(T.layerUpdates.size>0){const Ht=J_(Ct.width,Ct.height,T.format,T.type);for(const se of T.layerUpdates){const Ce=Ct.data.subarray(se*Ht/Ct.data.BYTES_PER_ELEMENT,(se+1)*Ht/Ct.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,se,Ct.width,Ct.height,1,Ut,Ce)}T.clearLayerUpdates()}else n.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,Ct.width,Ct.height,St.depth,Ut,Ct.data)}else n.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Mt,kt,Ct.width,Ct.height,St.depth,0,Ct.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else X?Rt&&n.texSubImage3D(i.TEXTURE_2D_ARRAY,Mt,0,0,0,Ct.width,Ct.height,St.depth,Ut,Kt,Ct.data):n.texImage3D(i.TEXTURE_2D_ARRAY,Mt,kt,Ct.width,Ct.height,St.depth,0,Ut,Kt,Ct.data)}else{X&&Tt&&n.texStorage2D(i.TEXTURE_2D,Bt,kt,ue[0].width,ue[0].height);for(let Mt=0,yt=ue.length;Mt<yt;Mt++)Ct=ue[Mt],T.format!==Ui?Ut!==null?X?Rt&&n.compressedTexSubImage2D(i.TEXTURE_2D,Mt,0,0,Ct.width,Ct.height,Ut,Ct.data):n.compressedTexImage2D(i.TEXTURE_2D,Mt,kt,Ct.width,Ct.height,0,Ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):X?Rt&&n.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Ct.width,Ct.height,Ut,Kt,Ct.data):n.texImage2D(i.TEXTURE_2D,Mt,kt,Ct.width,Ct.height,0,Ut,Kt,Ct.data)}else if(T.isDataArrayTexture)if(X){if(Tt&&n.texStorage3D(i.TEXTURE_2D_ARRAY,Bt,kt,St.width,St.height,St.depth),Rt)if(T.layerUpdates.size>0){const Mt=J_(St.width,St.height,T.format,T.type);for(const yt of T.layerUpdates){const Ht=St.data.subarray(yt*Mt/St.data.BYTES_PER_ELEMENT,(yt+1)*Mt/St.data.BYTES_PER_ELEMENT);n.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,yt,St.width,St.height,1,Ut,Kt,Ht)}T.clearLayerUpdates()}else n.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,St.width,St.height,St.depth,Ut,Kt,St.data)}else n.texImage3D(i.TEXTURE_2D_ARRAY,0,kt,St.width,St.height,St.depth,0,Ut,Kt,St.data);else if(T.isData3DTexture)X?(Tt&&n.texStorage3D(i.TEXTURE_3D,Bt,kt,St.width,St.height,St.depth),Rt&&n.texSubImage3D(i.TEXTURE_3D,0,0,0,0,St.width,St.height,St.depth,Ut,Kt,St.data)):n.texImage3D(i.TEXTURE_3D,0,kt,St.width,St.height,St.depth,0,Ut,Kt,St.data);else if(T.isFramebufferTexture){if(Tt)if(X)n.texStorage2D(i.TEXTURE_2D,Bt,kt,St.width,St.height);else{let Mt=St.width,yt=St.height;for(let Ht=0;Ht<Bt;Ht++)n.texImage2D(i.TEXTURE_2D,Ht,kt,Mt,yt,0,Ut,Kt,null),Mt>>=1,yt>>=1}}else if(ue.length>0){if(X&&Tt){const Mt=je(ue[0]);n.texStorage2D(i.TEXTURE_2D,Bt,kt,Mt.width,Mt.height)}for(let Mt=0,yt=ue.length;Mt<yt;Mt++)Ct=ue[Mt],X?Rt&&n.texSubImage2D(i.TEXTURE_2D,Mt,0,0,Ut,Kt,Ct):n.texImage2D(i.TEXTURE_2D,Mt,kt,Ut,Kt,Ct);T.generateMipmaps=!1}else if(X){if(Tt){const Mt=je(St);n.texStorage2D(i.TEXTURE_2D,Bt,kt,Mt.width,Mt.height)}Rt&&n.texSubImage2D(i.TEXTURE_2D,0,0,0,Ut,Kt,St)}else n.texImage2D(i.TEXTURE_2D,0,kt,Ut,Kt,St);S(T)&&y(ct),Ot.__version=ut.version,T.onUpdate&&T.onUpdate(T)}O.__version=T.version}function _t(O,T,tt){if(T.image.length!==6)return;const ct=xt(O,T),gt=T.source;n.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+tt);const ut=s.get(gt);if(gt.version!==ut.__version||ct===!0){n.activeTexture(i.TEXTURE0+tt);const Ot=Ae.getPrimaries(Ae.workingColorSpace),At=T.colorSpace===ts?null:Ae.getPrimaries(T.colorSpace),Xt=T.colorSpace===ts||Ot===At?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,T.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,T.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,T.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Xt);const Yt=T.isCompressedTexture||T.image[0].isCompressedTexture,St=T.image[0]&&T.image[0].isDataTexture,Ut=[];for(let yt=0;yt<6;yt++)!Yt&&!St?Ut[yt]=A(T.image[yt],!0,o.maxCubemapSize):Ut[yt]=St?T.image[yt].image:T.image[yt],Ut[yt]=Ye(T,Ut[yt]);const Kt=Ut[0],kt=u.convert(T.format,T.colorSpace),Ct=u.convert(T.type),ue=U(T.internalFormat,kt,Ct,T.colorSpace),X=T.isVideoTexture!==!0,Tt=ut.__version===void 0||ct===!0,Rt=gt.dataReady;let Bt=P(T,Kt);pt(i.TEXTURE_CUBE_MAP,T);let Mt;if(Yt){X&&Tt&&n.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,ue,Kt.width,Kt.height);for(let yt=0;yt<6;yt++){Mt=Ut[yt].mipmaps;for(let Ht=0;Ht<Mt.length;Ht++){const se=Mt[Ht];T.format!==Ui?kt!==null?X?Rt&&n.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht,0,0,se.width,se.height,kt,se.data):n.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht,ue,se.width,se.height,0,se.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?Rt&&n.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht,0,0,se.width,se.height,kt,Ct,se.data):n.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht,ue,se.width,se.height,0,kt,Ct,se.data)}}}else{if(Mt=T.mipmaps,X&&Tt){Mt.length>0&&Bt++;const yt=je(Ut[0]);n.texStorage2D(i.TEXTURE_CUBE_MAP,Bt,ue,yt.width,yt.height)}for(let yt=0;yt<6;yt++)if(St){X?Rt&&n.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,Ut[yt].width,Ut[yt].height,kt,Ct,Ut[yt].data):n.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ue,Ut[yt].width,Ut[yt].height,0,kt,Ct,Ut[yt].data);for(let Ht=0;Ht<Mt.length;Ht++){const Ce=Mt[Ht].image[yt].image;X?Rt&&n.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht+1,0,0,Ce.width,Ce.height,kt,Ct,Ce.data):n.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht+1,ue,Ce.width,Ce.height,0,kt,Ct,Ce.data)}}else{X?Rt&&n.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,0,0,kt,Ct,Ut[yt]):n.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,0,ue,kt,Ct,Ut[yt]);for(let Ht=0;Ht<Mt.length;Ht++){const se=Mt[Ht];X?Rt&&n.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht+1,0,0,kt,Ct,se.image[yt]):n.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+yt,Ht+1,ue,kt,Ct,se.image[yt])}}}S(T)&&y(i.TEXTURE_CUBE_MAP),ut.__version=gt.version,T.onUpdate&&T.onUpdate(T)}O.__version=T.version}function bt(O,T,tt,ct,gt,ut){const Ot=u.convert(tt.format,tt.colorSpace),At=u.convert(tt.type),Xt=U(tt.internalFormat,Ot,At,tt.colorSpace),Yt=s.get(T),St=s.get(tt);if(St.__renderTarget=T,!Yt.__hasExternalTextures){const Ut=Math.max(1,T.width>>ut),Kt=Math.max(1,T.height>>ut);gt===i.TEXTURE_3D||gt===i.TEXTURE_2D_ARRAY?n.texImage3D(gt,ut,Xt,Ut,Kt,T.depth,0,Ot,At,null):n.texImage2D(gt,ut,Xt,Ut,Kt,0,Ot,At,null)}n.bindFramebuffer(i.FRAMEBUFFER,O),Gt(T)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,ct,gt,St.__webglTexture,0,He(T)):(gt===i.TEXTURE_2D||gt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&gt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,ct,gt,St.__webglTexture,ut),n.bindFramebuffer(i.FRAMEBUFFER,null)}function Zt(O,T,tt){if(i.bindRenderbuffer(i.RENDERBUFFER,O),T.depthBuffer){const ct=T.depthTexture,gt=ct&&ct.isDepthTexture?ct.type:null,ut=w(T.stencilBuffer,gt),Ot=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=He(T);Gt(T)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,At,ut,T.width,T.height):tt?i.renderbufferStorageMultisample(i.RENDERBUFFER,At,ut,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,ut,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ot,i.RENDERBUFFER,O)}else{const ct=T.textures;for(let gt=0;gt<ct.length;gt++){const ut=ct[gt],Ot=u.convert(ut.format,ut.colorSpace),At=u.convert(ut.type),Xt=U(ut.internalFormat,Ot,At,ut.colorSpace),Yt=He(T);tt&&Gt(T)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Yt,Xt,T.width,T.height):Gt(T)?h.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Yt,Xt,T.width,T.height):i.renderbufferStorage(i.RENDERBUFFER,Xt,T.width,T.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Wt(O,T){if(T&&T.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(n.bindFramebuffer(i.FRAMEBUFFER,O),!(T.depthTexture&&T.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const ct=s.get(T.depthTexture);ct.__renderTarget=T,(!ct.__webglTexture||T.depthTexture.image.width!==T.width||T.depthTexture.image.height!==T.height)&&(T.depthTexture.image.width=T.width,T.depthTexture.image.height=T.height,T.depthTexture.needsUpdate=!0),ot(T.depthTexture,0);const gt=ct.__webglTexture,ut=He(T);if(T.depthTexture.format===Sl)Gt(T)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,gt,0);else if(T.depthTexture.format===Ml)Gt(T)?h.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0,ut):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,gt,0);else throw new Error("Unknown depthTexture format")}function me(O){const T=s.get(O),tt=O.isWebGLCubeRenderTarget===!0;if(T.__boundDepthTexture!==O.depthTexture){const ct=O.depthTexture;if(T.__depthDisposeCallback&&T.__depthDisposeCallback(),ct){const gt=()=>{delete T.__boundDepthTexture,delete T.__depthDisposeCallback,ct.removeEventListener("dispose",gt)};ct.addEventListener("dispose",gt),T.__depthDisposeCallback=gt}T.__boundDepthTexture=ct}if(O.depthTexture&&!T.__autoAllocateDepthBuffer){if(tt)throw new Error("target.depthTexture not supported in Cube render targets");const ct=O.texture.mipmaps;ct&&ct.length>0?Wt(T.__webglFramebuffer[0],O):Wt(T.__webglFramebuffer,O)}else if(tt){T.__webglDepthbuffer=[];for(let ct=0;ct<6;ct++)if(n.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[ct]),T.__webglDepthbuffer[ct]===void 0)T.__webglDepthbuffer[ct]=i.createRenderbuffer(),Zt(T.__webglDepthbuffer[ct],O,!1);else{const gt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer[ct];i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,ut)}}else{const ct=O.texture.mipmaps;if(ct&&ct.length>0?n.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer[0]):n.bindFramebuffer(i.FRAMEBUFFER,T.__webglFramebuffer),T.__webglDepthbuffer===void 0)T.__webglDepthbuffer=i.createRenderbuffer(),Zt(T.__webglDepthbuffer,O,!1);else{const gt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=T.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,ut),i.framebufferRenderbuffer(i.FRAMEBUFFER,gt,i.RENDERBUFFER,ut)}}n.bindFramebuffer(i.FRAMEBUFFER,null)}function on(O,T,tt){const ct=s.get(O);T!==void 0&&bt(ct.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),tt!==void 0&&me(O)}function V(O){const T=O.texture,tt=s.get(O),ct=s.get(T);O.addEventListener("dispose",z);const gt=O.textures,ut=O.isWebGLCubeRenderTarget===!0,Ot=gt.length>1;if(Ot||(ct.__webglTexture===void 0&&(ct.__webglTexture=i.createTexture()),ct.__version=T.version,c.memory.textures++),ut){tt.__webglFramebuffer=[];for(let At=0;At<6;At++)if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer[At]=[];for(let Xt=0;Xt<T.mipmaps.length;Xt++)tt.__webglFramebuffer[At][Xt]=i.createFramebuffer()}else tt.__webglFramebuffer[At]=i.createFramebuffer()}else{if(T.mipmaps&&T.mipmaps.length>0){tt.__webglFramebuffer=[];for(let At=0;At<T.mipmaps.length;At++)tt.__webglFramebuffer[At]=i.createFramebuffer()}else tt.__webglFramebuffer=i.createFramebuffer();if(Ot)for(let At=0,Xt=gt.length;At<Xt;At++){const Yt=s.get(gt[At]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=i.createTexture(),c.memory.textures++)}if(O.samples>0&&Gt(O)===!1){tt.__webglMultisampledFramebuffer=i.createFramebuffer(),tt.__webglColorRenderbuffer=[],n.bindFramebuffer(i.FRAMEBUFFER,tt.__webglMultisampledFramebuffer);for(let At=0;At<gt.length;At++){const Xt=gt[At];tt.__webglColorRenderbuffer[At]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,tt.__webglColorRenderbuffer[At]);const Yt=u.convert(Xt.format,Xt.colorSpace),St=u.convert(Xt.type),Ut=U(Xt.internalFormat,Yt,St,Xt.colorSpace,O.isXRRenderTarget===!0),Kt=He(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,Ut,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+At,i.RENDERBUFFER,tt.__webglColorRenderbuffer[At])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(tt.__webglDepthRenderbuffer=i.createRenderbuffer(),Zt(tt.__webglDepthRenderbuffer,O,!0)),n.bindFramebuffer(i.FRAMEBUFFER,null)}}if(ut){n.bindTexture(i.TEXTURE_CUBE_MAP,ct.__webglTexture),pt(i.TEXTURE_CUBE_MAP,T);for(let At=0;At<6;At++)if(T.mipmaps&&T.mipmaps.length>0)for(let Xt=0;Xt<T.mipmaps.length;Xt++)bt(tt.__webglFramebuffer[At][Xt],O,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,Xt);else bt(tt.__webglFramebuffer[At],O,T,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+At,0);S(T)&&y(i.TEXTURE_CUBE_MAP),n.unbindTexture()}else if(Ot){for(let At=0,Xt=gt.length;At<Xt;At++){const Yt=gt[At],St=s.get(Yt);let Ut=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(Ut=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),n.bindTexture(Ut,St.__webglTexture),pt(Ut,Yt),bt(tt.__webglFramebuffer,O,Yt,i.COLOR_ATTACHMENT0+At,Ut,0),S(Yt)&&y(Ut)}n.unbindTexture()}else{let At=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(At=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),n.bindTexture(At,ct.__webglTexture),pt(At,T),T.mipmaps&&T.mipmaps.length>0)for(let Xt=0;Xt<T.mipmaps.length;Xt++)bt(tt.__webglFramebuffer[Xt],O,T,i.COLOR_ATTACHMENT0,At,Xt);else bt(tt.__webglFramebuffer,O,T,i.COLOR_ATTACHMENT0,At,0);S(T)&&y(At),n.unbindTexture()}O.depthBuffer&&me(O)}function Ue(O){const T=O.textures;for(let tt=0,ct=T.length;tt<ct;tt++){const gt=T[tt];if(S(gt)){const ut=N(O),Ot=s.get(gt).__webglTexture;n.bindTexture(ut,Ot),y(ut),n.unbindTexture()}}}const re=[],ne=[];function Nt(O){if(O.samples>0){if(Gt(O)===!1){const T=O.textures,tt=O.width,ct=O.height;let gt=i.COLOR_BUFFER_BIT;const ut=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ot=s.get(O),At=T.length>1;if(At)for(let Yt=0;Yt<T.length;Yt++)n.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,null),n.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,null,0);n.bindFramebuffer(i.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer);const Xt=O.texture.mipmaps;Xt&&Xt.length>0?n.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer[0]):n.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let Yt=0;Yt<T.length;Yt++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(gt|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(gt|=i.STENCIL_BUFFER_BIT)),At){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Yt]);const St=s.get(T[Yt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,St,0)}i.blitFramebuffer(0,0,tt,ct,0,0,tt,ct,gt,i.NEAREST),p===!0&&(re.length=0,ne.length=0,re.push(i.COLOR_ATTACHMENT0+Yt),O.depthBuffer&&O.resolveDepthBuffer===!1&&(re.push(ut),ne.push(ut),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ne)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(n.bindFramebuffer(i.READ_FRAMEBUFFER,null),n.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),At)for(let Yt=0;Yt<T.length;Yt++){n.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.RENDERBUFFER,Ot.__webglColorRenderbuffer[Yt]);const St=s.get(T[Yt]).__webglTexture;n.bindFramebuffer(i.FRAMEBUFFER,Ot.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+Yt,i.TEXTURE_2D,St,0)}n.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&p){const T=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[T])}}}function He(O){return Math.min(o.maxSamples,O.samples)}function Gt(O){const T=s.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&T.__useRenderToTexture!==!1}function le(O){const T=c.render.frame;g.get(O)!==T&&(g.set(O,T),O.update())}function Ye(O,T){const tt=O.colorSpace,ct=O.format,gt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||tt!==to&&tt!==ts&&(Ae.getTransfer(tt)===Be?(ct!==Ui||gt!==va)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",tt)),T}function je(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(d.width=O.naturalWidth||O.width,d.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(d.width=O.displayWidth,d.height=O.displayHeight):(d.width=O.width,d.height=O.height),d}this.allocateTextureUnit=lt,this.resetTextureUnits=$,this.setTexture2D=ot,this.setTexture2DArray=B,this.setTexture3D=q,this.setTextureCube=W,this.rebindTextures=on,this.setupRenderTarget=V,this.updateRenderTargetMipmap=Ue,this.updateMultisampleRenderTarget=Nt,this.setupDepthRenderbuffer=me,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=Gt}function fD(i,t){function n(s,o=ts){let u;const c=Ae.getTransfer(o);if(s===va)return i.UNSIGNED_BYTE;if(s===rm)return i.UNSIGNED_SHORT_4_4_4_4;if(s===om)return i.UNSIGNED_SHORT_5_5_5_1;if(s===Yx)return i.UNSIGNED_INT_5_9_9_9_REV;if(s===jx)return i.UNSIGNED_INT_10F_11F_11F_REV;if(s===qx)return i.BYTE;if(s===Wx)return i.SHORT;if(s===yl)return i.UNSIGNED_SHORT;if(s===sm)return i.INT;if(s===Gs)return i.UNSIGNED_INT;if(s===ma)return i.FLOAT;if(s===Dl)return i.HALF_FLOAT;if(s===Kx)return i.ALPHA;if(s===Zx)return i.RGB;if(s===Ui)return i.RGBA;if(s===Sl)return i.DEPTH_COMPONENT;if(s===Ml)return i.DEPTH_STENCIL;if(s===Qx)return i.RED;if(s===lm)return i.RED_INTEGER;if(s===Jx)return i.RG;if(s===um)return i.RG_INTEGER;if(s===cm)return i.RGBA_INTEGER;if(s===Sc||s===Mc||s===Ec||s===Tc)if(c===Be)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Sc)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Mc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Ec)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Tc)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Sc)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Mc)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Ec)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Tc)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===rp||s===op||s===lp||s===up)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===rp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===op)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===lp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===up)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===cp||s===fp||s===hp)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(s===cp||s===fp)return c===Be?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===hp)return c===Be?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(s===dp||s===pp||s===mp||s===gp||s===vp||s===_p||s===yp||s===xp||s===Sp||s===Mp||s===Ep||s===Tp||s===bp||s===Ap)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(s===dp)return c===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===pp)return c===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===mp)return c===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===gp)return c===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===vp)return c===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===_p)return c===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===yp)return c===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===xp)return c===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===Sp)return c===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===Mp)return c===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===Ep)return c===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===Tp)return c===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===bp)return c===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===Ap)return c===Be?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===Rp||s===Cp||s===wp)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(s===Rp)return c===Be?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===Cp)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===wp)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===Dp||s===Up||s===Lp||s===Pp)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(s===Dp)return u.COMPRESSED_RED_RGTC1_EXT;if(s===Up)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Lp)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===Pp)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===xl?i.UNSIGNED_INT_24_8:i[s]!==void 0?i[s]:null}return{convert:n}}const hD=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,dD=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class pD{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,n){if(this.texture===null){const s=new hS(t.texture);(t.depthNear!==n.depthNear||t.depthFar!==n.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const n=t.cameras[0].viewport,s=new ya({vertexShader:hD,fragmentShader:dD,uniforms:{depthColor:{value:this.texture},depthWidth:{value:n.z},depthHeight:{value:n.w}}});this.mesh=new Gi(new Ol(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class mD extends io{constructor(t,n){super();const s=this;let o=null,u=1,c=null,h="local-floor",p=1,d=null,g=null,v=null,_=null,x=null,E=null;const A=typeof XRWebGLBinding<"u",S=new pD,y={},N=n.getContextAttributes();let U=null,w=null;const P=[],F=[],z=new Fe;let G=null;const D=new _i;D.viewport=new rn;const C=new _i;C.viewport=new rn;const H=[D,C],$=new BA;let lt=null,ht=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(et){let _t=P[et];return _t===void 0&&(_t=new Ed,P[et]=_t),_t.getTargetRaySpace()},this.getControllerGrip=function(et){let _t=P[et];return _t===void 0&&(_t=new Ed,P[et]=_t),_t.getGripSpace()},this.getHand=function(et){let _t=P[et];return _t===void 0&&(_t=new Ed,P[et]=_t),_t.getHandSpace()};function ot(et){const _t=F.indexOf(et.inputSource);if(_t===-1)return;const bt=P[_t];bt!==void 0&&(bt.update(et.inputSource,et.frame,d||c),bt.dispatchEvent({type:et.type,data:et.inputSource}))}function B(){o.removeEventListener("select",ot),o.removeEventListener("selectstart",ot),o.removeEventListener("selectend",ot),o.removeEventListener("squeeze",ot),o.removeEventListener("squeezestart",ot),o.removeEventListener("squeezeend",ot),o.removeEventListener("end",B),o.removeEventListener("inputsourceschange",q);for(let et=0;et<P.length;et++){const _t=F[et];_t!==null&&(F[et]=null,P[et].disconnect(_t))}lt=null,ht=null,S.reset();for(const et in y)delete y[et];t.setRenderTarget(U),x=null,_=null,v=null,o=null,w=null,Vt.stop(),s.isPresenting=!1,t.setPixelRatio(G),t.setSize(z.width,z.height,!1),s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(et){u=et,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(et){h=et,s.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return d||c},this.setReferenceSpace=function(et){d=et},this.getBaseLayer=function(){return _!==null?_:x},this.getBinding=function(){return v===null&&A&&(v=new XRWebGLBinding(o,n)),v},this.getFrame=function(){return E},this.getSession=function(){return o},this.setSession=async function(et){if(o=et,o!==null){if(U=t.getRenderTarget(),o.addEventListener("select",ot),o.addEventListener("selectstart",ot),o.addEventListener("selectend",ot),o.addEventListener("squeeze",ot),o.addEventListener("squeezestart",ot),o.addEventListener("squeezeend",ot),o.addEventListener("end",B),o.addEventListener("inputsourceschange",q),N.xrCompatible!==!0&&await n.makeXRCompatible(),G=t.getPixelRatio(),t.getSize(z),A&&"createProjectionLayer"in XRWebGLBinding.prototype){let bt=null,Zt=null,Wt=null;N.depth&&(Wt=N.stencil?n.DEPTH24_STENCIL8:n.DEPTH_COMPONENT24,bt=N.stencil?Ml:Sl,Zt=N.stencil?xl:Gs);const me={colorFormat:n.RGBA8,depthFormat:Wt,scaleFactor:u};v=this.getBinding(),_=v.createProjectionLayer(me),o.updateRenderState({layers:[_]}),t.setPixelRatio(1),t.setSize(_.textureWidth,_.textureHeight,!1),w=new ks(_.textureWidth,_.textureHeight,{format:Ui,type:va,depthTexture:new fS(_.textureWidth,_.textureHeight,Zt,void 0,void 0,void 0,void 0,void 0,void 0,bt),stencilBuffer:N.stencil,colorSpace:t.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:_.ignoreDepthValues===!1,resolveStencilBuffer:_.ignoreDepthValues===!1})}else{const bt={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:u};x=new XRWebGLLayer(o,n,bt),o.updateRenderState({baseLayer:x}),t.setPixelRatio(1),t.setSize(x.framebufferWidth,x.framebufferHeight,!1),w=new ks(x.framebufferWidth,x.framebufferHeight,{format:Ui,type:va,colorSpace:t.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1})}w.isXRRenderTarget=!0,this.setFoveation(p),d=null,c=await o.requestReferenceSpace(h),Vt.setContext(o),Vt.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(o!==null)return o.environmentBlendMode},this.getDepthTexture=function(){return S.getDepthTexture()};function q(et){for(let _t=0;_t<et.removed.length;_t++){const bt=et.removed[_t],Zt=F.indexOf(bt);Zt>=0&&(F[Zt]=null,P[Zt].disconnect(bt))}for(let _t=0;_t<et.added.length;_t++){const bt=et.added[_t];let Zt=F.indexOf(bt);if(Zt===-1){for(let me=0;me<P.length;me++)if(me>=F.length){F.push(bt),Zt=me;break}else if(F[me]===null){F[me]=bt,Zt=me;break}if(Zt===-1)break}const Wt=P[Zt];Wt&&Wt.connect(bt)}}const W=new rt,mt=new rt;function L(et,_t,bt){W.setFromMatrixPosition(_t.matrixWorld),mt.setFromMatrixPosition(bt.matrixWorld);const Zt=W.distanceTo(mt),Wt=_t.projectionMatrix.elements,me=bt.projectionMatrix.elements,on=Wt[14]/(Wt[10]-1),V=Wt[14]/(Wt[10]+1),Ue=(Wt[9]+1)/Wt[5],re=(Wt[9]-1)/Wt[5],ne=(Wt[8]-1)/Wt[0],Nt=(me[8]+1)/me[0],He=on*ne,Gt=on*Nt,le=Zt/(-ne+Nt),Ye=le*-ne;if(_t.matrixWorld.decompose(et.position,et.quaternion,et.scale),et.translateX(Ye),et.translateZ(le),et.matrixWorld.compose(et.position,et.quaternion,et.scale),et.matrixWorldInverse.copy(et.matrixWorld).invert(),Wt[10]===-1)et.projectionMatrix.copy(_t.projectionMatrix),et.projectionMatrixInverse.copy(_t.projectionMatrixInverse);else{const je=on+le,O=V+le,T=He-Ye,tt=Gt+(Zt-Ye),ct=Ue*V/O*je,gt=re*V/O*je;et.projectionMatrix.makePerspective(T,tt,ct,gt,je,O),et.projectionMatrixInverse.copy(et.projectionMatrix).invert()}}function Z(et,_t){_t===null?et.matrixWorld.copy(et.matrix):et.matrixWorld.multiplyMatrices(_t.matrixWorld,et.matrix),et.matrixWorldInverse.copy(et.matrixWorld).invert()}this.updateCamera=function(et){if(o===null)return;let _t=et.near,bt=et.far;S.texture!==null&&(S.depthNear>0&&(_t=S.depthNear),S.depthFar>0&&(bt=S.depthFar)),$.near=C.near=D.near=_t,$.far=C.far=D.far=bt,(lt!==$.near||ht!==$.far)&&(o.updateRenderState({depthNear:$.near,depthFar:$.far}),lt=$.near,ht=$.far),$.layers.mask=et.layers.mask|6,D.layers.mask=$.layers.mask&3,C.layers.mask=$.layers.mask&5;const Zt=et.parent,Wt=$.cameras;Z($,Zt);for(let me=0;me<Wt.length;me++)Z(Wt[me],Zt);Wt.length===2?L($,D,C):$.projectionMatrix.copy(D.projectionMatrix),pt(et,$,Zt)};function pt(et,_t,bt){bt===null?et.matrix.copy(_t.matrixWorld):(et.matrix.copy(bt.matrixWorld),et.matrix.invert(),et.matrix.multiply(_t.matrixWorld)),et.matrix.decompose(et.position,et.quaternion,et.scale),et.updateMatrixWorld(!0),et.projectionMatrix.copy(_t.projectionMatrix),et.projectionMatrixInverse.copy(_t.projectionMatrixInverse),et.isPerspectiveCamera&&(et.fov=Np*2*Math.atan(1/et.projectionMatrix.elements[5]),et.zoom=1)}this.getCamera=function(){return $},this.getFoveation=function(){if(!(_===null&&x===null))return p},this.setFoveation=function(et){p=et,_!==null&&(_.fixedFoveation=et),x!==null&&x.fixedFoveation!==void 0&&(x.fixedFoveation=et)},this.hasDepthSensing=function(){return S.texture!==null},this.getDepthSensingMesh=function(){return S.getMesh($)},this.getCameraTexture=function(et){return y[et]};let xt=null;function wt(et,_t){if(g=_t.getViewerPose(d||c),E=_t,g!==null){const bt=g.views;x!==null&&(t.setRenderTargetFramebuffer(w,x.framebuffer),t.setRenderTarget(w));let Zt=!1;bt.length!==$.cameras.length&&($.cameras.length=0,Zt=!0);for(let V=0;V<bt.length;V++){const Ue=bt[V];let re=null;if(x!==null)re=x.getViewport(Ue);else{const Nt=v.getViewSubImage(_,Ue);re=Nt.viewport,V===0&&(t.setRenderTargetTextures(w,Nt.colorTexture,Nt.depthStencilTexture),t.setRenderTarget(w))}let ne=H[V];ne===void 0&&(ne=new _i,ne.layers.enable(V),ne.viewport=new rn,H[V]=ne),ne.matrix.fromArray(Ue.transform.matrix),ne.matrix.decompose(ne.position,ne.quaternion,ne.scale),ne.projectionMatrix.fromArray(Ue.projectionMatrix),ne.projectionMatrixInverse.copy(ne.projectionMatrix).invert(),ne.viewport.set(re.x,re.y,re.width,re.height),V===0&&($.matrix.copy(ne.matrix),$.matrix.decompose($.position,$.quaternion,$.scale)),Zt===!0&&$.cameras.push(ne)}const Wt=o.enabledFeatures;if(Wt&&Wt.includes("depth-sensing")&&o.depthUsage=="gpu-optimized"&&A){v=s.getBinding();const V=v.getDepthInformation(bt[0]);V&&V.isValid&&V.texture&&S.init(V,o.renderState)}if(Wt&&Wt.includes("camera-access")&&A){t.state.unbindTexture(),v=s.getBinding();for(let V=0;V<bt.length;V++){const Ue=bt[V].camera;if(Ue){let re=y[Ue];re||(re=new hS,y[Ue]=re);const ne=v.getCameraImage(Ue);re.sourceTexture=ne}}}}for(let bt=0;bt<P.length;bt++){const Zt=F[bt],Wt=P[bt];Zt!==null&&Wt!==void 0&&Wt.update(Zt,_t,d||c)}xt&&xt(et,_t),_t.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:_t}),E=null}const Vt=new dS;Vt.setAnimationLoop(wt),this.setAnimationLoop=function(et){xt=et},this.dispose=function(){}}}const Cs=new _a,gD=new vn;function vD(i,t){function n(S,y){S.matrixAutoUpdate===!0&&S.updateMatrix(),y.value.copy(S.matrix)}function s(S,y){y.color.getRGB(S.fogColor.value,oS(i)),y.isFog?(S.fogNear.value=y.near,S.fogFar.value=y.far):y.isFogExp2&&(S.fogDensity.value=y.density)}function o(S,y,N,U,w){y.isMeshBasicMaterial||y.isMeshLambertMaterial?u(S,y):y.isMeshToonMaterial?(u(S,y),v(S,y)):y.isMeshPhongMaterial?(u(S,y),g(S,y)):y.isMeshStandardMaterial?(u(S,y),_(S,y),y.isMeshPhysicalMaterial&&x(S,y,w)):y.isMeshMatcapMaterial?(u(S,y),E(S,y)):y.isMeshDepthMaterial?u(S,y):y.isMeshDistanceMaterial?(u(S,y),A(S,y)):y.isMeshNormalMaterial?u(S,y):y.isLineBasicMaterial?(c(S,y),y.isLineDashedMaterial&&h(S,y)):y.isPointsMaterial?p(S,y,N,U):y.isSpriteMaterial?d(S,y):y.isShadowMaterial?(S.color.value.copy(y.color),S.opacity.value=y.opacity):y.isShaderMaterial&&(y.uniformsNeedUpdate=!1)}function u(S,y){S.opacity.value=y.opacity,y.color&&S.diffuse.value.copy(y.color),y.emissive&&S.emissive.value.copy(y.emissive).multiplyScalar(y.emissiveIntensity),y.map&&(S.map.value=y.map,n(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,n(y.alphaMap,S.alphaMapTransform)),y.bumpMap&&(S.bumpMap.value=y.bumpMap,n(y.bumpMap,S.bumpMapTransform),S.bumpScale.value=y.bumpScale,y.side===Zn&&(S.bumpScale.value*=-1)),y.normalMap&&(S.normalMap.value=y.normalMap,n(y.normalMap,S.normalMapTransform),S.normalScale.value.copy(y.normalScale),y.side===Zn&&S.normalScale.value.negate()),y.displacementMap&&(S.displacementMap.value=y.displacementMap,n(y.displacementMap,S.displacementMapTransform),S.displacementScale.value=y.displacementScale,S.displacementBias.value=y.displacementBias),y.emissiveMap&&(S.emissiveMap.value=y.emissiveMap,n(y.emissiveMap,S.emissiveMapTransform)),y.specularMap&&(S.specularMap.value=y.specularMap,n(y.specularMap,S.specularMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest);const N=t.get(y),U=N.envMap,w=N.envMapRotation;U&&(S.envMap.value=U,Cs.copy(w),Cs.x*=-1,Cs.y*=-1,Cs.z*=-1,U.isCubeTexture&&U.isRenderTargetTexture===!1&&(Cs.y*=-1,Cs.z*=-1),S.envMapRotation.value.setFromMatrix4(gD.makeRotationFromEuler(Cs)),S.flipEnvMap.value=U.isCubeTexture&&U.isRenderTargetTexture===!1?-1:1,S.reflectivity.value=y.reflectivity,S.ior.value=y.ior,S.refractionRatio.value=y.refractionRatio),y.lightMap&&(S.lightMap.value=y.lightMap,S.lightMapIntensity.value=y.lightMapIntensity,n(y.lightMap,S.lightMapTransform)),y.aoMap&&(S.aoMap.value=y.aoMap,S.aoMapIntensity.value=y.aoMapIntensity,n(y.aoMap,S.aoMapTransform))}function c(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,y.map&&(S.map.value=y.map,n(y.map,S.mapTransform))}function h(S,y){S.dashSize.value=y.dashSize,S.totalSize.value=y.dashSize+y.gapSize,S.scale.value=y.scale}function p(S,y,N,U){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.size.value=y.size*N,S.scale.value=U*.5,y.map&&(S.map.value=y.map,n(y.map,S.uvTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,n(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function d(S,y){S.diffuse.value.copy(y.color),S.opacity.value=y.opacity,S.rotation.value=y.rotation,y.map&&(S.map.value=y.map,n(y.map,S.mapTransform)),y.alphaMap&&(S.alphaMap.value=y.alphaMap,n(y.alphaMap,S.alphaMapTransform)),y.alphaTest>0&&(S.alphaTest.value=y.alphaTest)}function g(S,y){S.specular.value.copy(y.specular),S.shininess.value=Math.max(y.shininess,1e-4)}function v(S,y){y.gradientMap&&(S.gradientMap.value=y.gradientMap)}function _(S,y){S.metalness.value=y.metalness,y.metalnessMap&&(S.metalnessMap.value=y.metalnessMap,n(y.metalnessMap,S.metalnessMapTransform)),S.roughness.value=y.roughness,y.roughnessMap&&(S.roughnessMap.value=y.roughnessMap,n(y.roughnessMap,S.roughnessMapTransform)),y.envMap&&(S.envMapIntensity.value=y.envMapIntensity)}function x(S,y,N){S.ior.value=y.ior,y.sheen>0&&(S.sheenColor.value.copy(y.sheenColor).multiplyScalar(y.sheen),S.sheenRoughness.value=y.sheenRoughness,y.sheenColorMap&&(S.sheenColorMap.value=y.sheenColorMap,n(y.sheenColorMap,S.sheenColorMapTransform)),y.sheenRoughnessMap&&(S.sheenRoughnessMap.value=y.sheenRoughnessMap,n(y.sheenRoughnessMap,S.sheenRoughnessMapTransform))),y.clearcoat>0&&(S.clearcoat.value=y.clearcoat,S.clearcoatRoughness.value=y.clearcoatRoughness,y.clearcoatMap&&(S.clearcoatMap.value=y.clearcoatMap,n(y.clearcoatMap,S.clearcoatMapTransform)),y.clearcoatRoughnessMap&&(S.clearcoatRoughnessMap.value=y.clearcoatRoughnessMap,n(y.clearcoatRoughnessMap,S.clearcoatRoughnessMapTransform)),y.clearcoatNormalMap&&(S.clearcoatNormalMap.value=y.clearcoatNormalMap,n(y.clearcoatNormalMap,S.clearcoatNormalMapTransform),S.clearcoatNormalScale.value.copy(y.clearcoatNormalScale),y.side===Zn&&S.clearcoatNormalScale.value.negate())),y.dispersion>0&&(S.dispersion.value=y.dispersion),y.iridescence>0&&(S.iridescence.value=y.iridescence,S.iridescenceIOR.value=y.iridescenceIOR,S.iridescenceThicknessMinimum.value=y.iridescenceThicknessRange[0],S.iridescenceThicknessMaximum.value=y.iridescenceThicknessRange[1],y.iridescenceMap&&(S.iridescenceMap.value=y.iridescenceMap,n(y.iridescenceMap,S.iridescenceMapTransform)),y.iridescenceThicknessMap&&(S.iridescenceThicknessMap.value=y.iridescenceThicknessMap,n(y.iridescenceThicknessMap,S.iridescenceThicknessMapTransform))),y.transmission>0&&(S.transmission.value=y.transmission,S.transmissionSamplerMap.value=N.texture,S.transmissionSamplerSize.value.set(N.width,N.height),y.transmissionMap&&(S.transmissionMap.value=y.transmissionMap,n(y.transmissionMap,S.transmissionMapTransform)),S.thickness.value=y.thickness,y.thicknessMap&&(S.thicknessMap.value=y.thicknessMap,n(y.thicknessMap,S.thicknessMapTransform)),S.attenuationDistance.value=y.attenuationDistance,S.attenuationColor.value.copy(y.attenuationColor)),y.anisotropy>0&&(S.anisotropyVector.value.set(y.anisotropy*Math.cos(y.anisotropyRotation),y.anisotropy*Math.sin(y.anisotropyRotation)),y.anisotropyMap&&(S.anisotropyMap.value=y.anisotropyMap,n(y.anisotropyMap,S.anisotropyMapTransform))),S.specularIntensity.value=y.specularIntensity,S.specularColor.value.copy(y.specularColor),y.specularColorMap&&(S.specularColorMap.value=y.specularColorMap,n(y.specularColorMap,S.specularColorMapTransform)),y.specularIntensityMap&&(S.specularIntensityMap.value=y.specularIntensityMap,n(y.specularIntensityMap,S.specularIntensityMapTransform))}function E(S,y){y.matcap&&(S.matcap.value=y.matcap)}function A(S,y){const N=t.get(y).light;S.referencePosition.value.setFromMatrixPosition(N.matrixWorld),S.nearDistance.value=N.shadow.camera.near,S.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:o}}function _D(i,t,n,s){let o={},u={},c=[];const h=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function p(N,U){const w=U.program;s.uniformBlockBinding(N,w)}function d(N,U){let w=o[N.id];w===void 0&&(E(N),w=g(N),o[N.id]=w,N.addEventListener("dispose",S));const P=U.program;s.updateUBOMapping(N,P);const F=t.render.frame;u[N.id]!==F&&(_(N),u[N.id]=F)}function g(N){const U=v();N.__bindingPointIndex=U;const w=i.createBuffer(),P=N.__size,F=N.usage;return i.bindBuffer(i.UNIFORM_BUFFER,w),i.bufferData(i.UNIFORM_BUFFER,P,F),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,U,w),w}function v(){for(let N=0;N<h;N++)if(c.indexOf(N)===-1)return c.push(N),N;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function _(N){const U=o[N.id],w=N.uniforms,P=N.__cache;i.bindBuffer(i.UNIFORM_BUFFER,U);for(let F=0,z=w.length;F<z;F++){const G=Array.isArray(w[F])?w[F]:[w[F]];for(let D=0,C=G.length;D<C;D++){const H=G[D];if(x(H,F,D,P)===!0){const $=H.__offset,lt=Array.isArray(H.value)?H.value:[H.value];let ht=0;for(let ot=0;ot<lt.length;ot++){const B=lt[ot],q=A(B);typeof B=="number"||typeof B=="boolean"?(H.__data[0]=B,i.bufferSubData(i.UNIFORM_BUFFER,$+ht,H.__data)):B.isMatrix3?(H.__data[0]=B.elements[0],H.__data[1]=B.elements[1],H.__data[2]=B.elements[2],H.__data[3]=0,H.__data[4]=B.elements[3],H.__data[5]=B.elements[4],H.__data[6]=B.elements[5],H.__data[7]=0,H.__data[8]=B.elements[6],H.__data[9]=B.elements[7],H.__data[10]=B.elements[8],H.__data[11]=0):(B.toArray(H.__data,ht),ht+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,$,H.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function x(N,U,w,P){const F=N.value,z=U+"_"+w;if(P[z]===void 0)return typeof F=="number"||typeof F=="boolean"?P[z]=F:P[z]=F.clone(),!0;{const G=P[z];if(typeof F=="number"||typeof F=="boolean"){if(G!==F)return P[z]=F,!0}else if(G.equals(F)===!1)return G.copy(F),!0}return!1}function E(N){const U=N.uniforms;let w=0;const P=16;for(let z=0,G=U.length;z<G;z++){const D=Array.isArray(U[z])?U[z]:[U[z]];for(let C=0,H=D.length;C<H;C++){const $=D[C],lt=Array.isArray($.value)?$.value:[$.value];for(let ht=0,ot=lt.length;ht<ot;ht++){const B=lt[ht],q=A(B),W=w%P,mt=W%q.boundary,L=W+mt;w+=mt,L!==0&&P-L<q.storage&&(w+=P-L),$.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),$.__offset=w,w+=q.storage}}}const F=w%P;return F>0&&(w+=P-F),N.__size=w,N.__cache={},this}function A(N){const U={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(U.boundary=4,U.storage=4):N.isVector2?(U.boundary=8,U.storage=8):N.isVector3||N.isColor?(U.boundary=16,U.storage=12):N.isVector4?(U.boundary=16,U.storage=16):N.isMatrix3?(U.boundary=48,U.storage=48):N.isMatrix4?(U.boundary=64,U.storage=64):N.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",N),U}function S(N){const U=N.target;U.removeEventListener("dispose",S);const w=c.indexOf(U.__bindingPointIndex);c.splice(w,1),i.deleteBuffer(o[U.id]),delete o[U.id],delete u[U.id]}function y(){for(const N in o)i.deleteBuffer(o[N]);c=[],o={},u={}}return{bind:p,update:d,dispose:y}}class yD{constructor(t={}){const{canvas:n=eA(),context:s=null,depth:o=!0,stencil:u=!1,alpha:c=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:d=!1,powerPreference:g="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:_=!1}=t;this.isWebGLRenderer=!0;let x;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");x=s.getContextAttributes().alpha}else x=c;const E=new Uint32Array(4),A=new Int32Array(4);let S=null,y=null;const N=[],U=[];this.domElement=n,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ns,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let P=!1;this._outputColorSpace=vi;let F=0,z=0,G=null,D=-1,C=null;const H=new rn,$=new rn;let lt=null;const ht=new Ie(0);let ot=0,B=n.width,q=n.height,W=1,mt=null,L=null;const Z=new rn(0,0,B,q),pt=new rn(0,0,B,q);let xt=!1;const wt=new cS;let Vt=!1,et=!1;const _t=new vn,bt=new rt,Zt=new rn,Wt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let me=!1;function on(){return G===null?W:1}let V=s;function Ue(R,Y){return n.getContext(R,Y)}try{const R={alpha:!0,depth:o,stencil:u,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:d,powerPreference:g,failIfMajorPerformanceCaveat:v};if("setAttribute"in n&&n.setAttribute("data-engine",`three.js r${am}`),n.addEventListener("webglcontextlost",Rt,!1),n.addEventListener("webglcontextrestored",Bt,!1),n.addEventListener("webglcontextcreationerror",Mt,!1),V===null){const Y="webgl2";if(V=Ue(Y,R),V===null)throw Ue(Y)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(R){throw console.error("THREE.WebGLRenderer: "+R.message),R}let re,ne,Nt,He,Gt,le,Ye,je,O,T,tt,ct,gt,ut,Ot,At,Xt,Yt,St,Ut,Kt,kt,Ct,ue;function X(){re=new wC(V),re.init(),kt=new fD(V,re),ne=new MC(V,re,t,kt),Nt=new uD(V,re),ne.reversedDepthBuffer&&_&&Nt.buffers.depth.setReversed(!0),He=new LC(V),Gt=new Zw,le=new cD(V,re,Nt,Gt,ne,kt,He),Ye=new TC(w),je=new CC(w),O=new FA(V),Ct=new xC(V,O),T=new DC(V,O,He,Ct),tt=new NC(V,T,O,He),St=new PC(V,ne,le),At=new EC(Gt),ct=new Kw(w,Ye,je,re,ne,Ct,At),gt=new vD(w,Gt),ut=new Jw,Ot=new aD(re),Yt=new yC(w,Ye,je,Nt,tt,x,p),Xt=new oD(w,tt,ne),ue=new _D(V,He,ne,Nt),Ut=new SC(V,re,He),Kt=new UC(V,re,He),He.programs=ct.programs,w.capabilities=ne,w.extensions=re,w.properties=Gt,w.renderLists=ut,w.shadowMap=Xt,w.state=Nt,w.info=He}X();const Tt=new mD(w,V);this.xr=Tt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){const R=re.get("WEBGL_lose_context");R&&R.loseContext()},this.forceContextRestore=function(){const R=re.get("WEBGL_lose_context");R&&R.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(R){R!==void 0&&(W=R,this.setSize(B,q,!1))},this.getSize=function(R){return R.set(B,q)},this.setSize=function(R,Y,at=!0){if(Tt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=R,q=Y,n.width=Math.floor(R*W),n.height=Math.floor(Y*W),at===!0&&(n.style.width=R+"px",n.style.height=Y+"px"),this.setViewport(0,0,R,Y)},this.getDrawingBufferSize=function(R){return R.set(B*W,q*W).floor()},this.setDrawingBufferSize=function(R,Y,at){B=R,q=Y,W=at,n.width=Math.floor(R*at),n.height=Math.floor(Y*at),this.setViewport(0,0,R,Y)},this.getCurrentViewport=function(R){return R.copy(H)},this.getViewport=function(R){return R.copy(Z)},this.setViewport=function(R,Y,at,st){R.isVector4?Z.set(R.x,R.y,R.z,R.w):Z.set(R,Y,at,st),Nt.viewport(H.copy(Z).multiplyScalar(W).round())},this.getScissor=function(R){return R.copy(pt)},this.setScissor=function(R,Y,at,st){R.isVector4?pt.set(R.x,R.y,R.z,R.w):pt.set(R,Y,at,st),Nt.scissor($.copy(pt).multiplyScalar(W).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(R){Nt.setScissorTest(xt=R)},this.setOpaqueSort=function(R){mt=R},this.setTransparentSort=function(R){L=R},this.getClearColor=function(R){return R.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor(...arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha(...arguments)},this.clear=function(R=!0,Y=!0,at=!0){let st=0;if(R){let K=!1;if(G!==null){const Et=G.texture.format;K=Et===cm||Et===um||Et===lm}if(K){const Et=G.texture.type,Dt=Et===va||Et===Gs||Et===yl||Et===xl||Et===rm||Et===om,It=Yt.getClearColor(),Lt=Yt.getClearAlpha(),Jt=It.r,te=It.g,qt=It.b;Dt?(E[0]=Jt,E[1]=te,E[2]=qt,E[3]=Lt,V.clearBufferuiv(V.COLOR,0,E)):(A[0]=Jt,A[1]=te,A[2]=qt,A[3]=Lt,V.clearBufferiv(V.COLOR,0,A))}else st|=V.COLOR_BUFFER_BIT}Y&&(st|=V.DEPTH_BUFFER_BIT),at&&(st|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(st)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){n.removeEventListener("webglcontextlost",Rt,!1),n.removeEventListener("webglcontextrestored",Bt,!1),n.removeEventListener("webglcontextcreationerror",Mt,!1),Yt.dispose(),ut.dispose(),Ot.dispose(),Gt.dispose(),Ye.dispose(),je.dispose(),tt.dispose(),Ct.dispose(),ue.dispose(),ct.dispose(),Tt.dispose(),Tt.removeEventListener("sessionstart",dn),Tt.removeEventListener("sessionend",pn),Qe.stop()};function Rt(R){R.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function Bt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;const R=He.autoReset,Y=Xt.enabled,at=Xt.autoUpdate,st=Xt.needsUpdate,K=Xt.type;X(),He.autoReset=R,Xt.enabled=Y,Xt.autoUpdate=at,Xt.needsUpdate=st,Xt.type=K}function Mt(R){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",R.statusMessage)}function yt(R){const Y=R.target;Y.removeEventListener("dispose",yt),Ht(Y)}function Ht(R){se(R),Gt.remove(R)}function se(R){const Y=Gt.get(R).programs;Y!==void 0&&(Y.forEach(function(at){ct.releaseProgram(at)}),R.isShaderMaterial&&ct.releaseShaderCache(R))}this.renderBufferDirect=function(R,Y,at,st,K,Et){Y===null&&(Y=Wt);const Dt=K.isMesh&&K.matrixWorld.determinant()<0,It=Ea(R,Y,at,st,K);Nt.setMaterial(st,Dt);let Lt=at.index,Jt=1;if(st.wireframe===!0){if(Lt=T.getWireframeAttribute(at),Lt===void 0)return;Jt=2}const te=at.drawRange,qt=at.attributes.position;let he=te.start*Jt,Te=(te.start+te.count)*Jt;Et!==null&&(he=Math.max(he,Et.start*Jt),Te=Math.min(Te,(Et.start+Et.count)*Jt)),Lt!==null?(he=Math.max(he,0),Te=Math.min(Te,Lt.count)):qt!=null&&(he=Math.max(he,0),Te=Math.min(Te,qt.count));const qe=Te-he;if(qe<0||qe===1/0)return;Ct.setup(K,st,It,at,Lt);let Le,de=Ut;if(Lt!==null&&(Le=O.get(Lt),de=Kt,de.setIndex(Le)),K.isMesh)st.wireframe===!0?(Nt.setLineWidth(st.wireframeLinewidth*on()),de.setMode(V.LINES)):de.setMode(V.TRIANGLES);else if(K.isLine){let Qt=st.linewidth;Qt===void 0&&(Qt=1),Nt.setLineWidth(Qt*on()),K.isLineSegments?de.setMode(V.LINES):K.isLineLoop?de.setMode(V.LINE_LOOP):de.setMode(V.LINE_STRIP)}else K.isPoints?de.setMode(V.POINTS):K.isSprite&&de.setMode(V.TRIANGLES);if(K.isBatchedMesh)if(K._multiDrawInstances!==null)El("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),de.renderMultiDrawInstances(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount,K._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))de.renderMultiDraw(K._multiDrawStarts,K._multiDrawCounts,K._multiDrawCount);else{const Qt=K._multiDrawStarts,Xe=K._multiDrawCounts,_e=K._multiDrawCount,Un=Lt?O.get(Lt).bytesPerElement:1,Mi=Gt.get(st).currentProgram.getUniforms();for(let In=0;In<_e;In++)Mi.setValue(V,"_gl_DrawID",In),de.render(Qt[In]/Un,Xe[In])}else if(K.isInstancedMesh)de.renderInstances(he,qe,K.count);else if(at.isInstancedBufferGeometry){const Qt=at._maxInstanceCount!==void 0?at._maxInstanceCount:1/0,Xe=Math.min(at.instanceCount,Qt);de.renderInstances(he,qe,Xe)}else de.render(he,qe)};function Ce(R,Y,at){R.transparent===!0&&R.side===pa&&R.forceSinglePass===!1?(R.side=Zn,R.needsUpdate=!0,Pi(R,Y,at),R.side=is,R.needsUpdate=!0,Pi(R,Y,at),R.side=pa):Pi(R,Y,at)}this.compile=function(R,Y,at=null){at===null&&(at=R),y=Ot.get(at),y.init(Y),U.push(y),at.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),R!==at&&R.traverseVisible(function(K){K.isLight&&K.layers.test(Y.layers)&&(y.pushLight(K),K.castShadow&&y.pushShadow(K))}),y.setupLights();const st=new Set;return R.traverse(function(K){if(!(K.isMesh||K.isPoints||K.isLine||K.isSprite))return;const Et=K.material;if(Et)if(Array.isArray(Et))for(let Dt=0;Dt<Et.length;Dt++){const It=Et[Dt];Ce(It,at,K),st.add(It)}else Ce(Et,at,K),st.add(Et)}),y=U.pop(),st},this.compileAsync=function(R,Y,at=null){const st=this.compile(R,Y,at);return new Promise(K=>{function Et(){if(st.forEach(function(Dt){Gt.get(Dt).currentProgram.isReady()&&st.delete(Dt)}),st.size===0){K(R);return}setTimeout(Et,10)}re.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let Ee=null;function Si(R){Ee&&Ee(R)}function dn(){Qe.stop()}function pn(){Qe.start()}const Qe=new dS;Qe.setAnimationLoop(Si),typeof self<"u"&&Qe.setContext(self),this.setAnimationLoop=function(R){Ee=R,Tt.setAnimationLoop(R),R===null?Qe.stop():Qe.start()},Tt.addEventListener("sessionstart",dn),Tt.addEventListener("sessionend",pn),this.render=function(R,Y){if(Y!==void 0&&Y.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(R.matrixWorldAutoUpdate===!0&&R.updateMatrixWorld(),Y.parent===null&&Y.matrixWorldAutoUpdate===!0&&Y.updateMatrixWorld(),Tt.enabled===!0&&Tt.isPresenting===!0&&(Tt.cameraAutoUpdate===!0&&Tt.updateCamera(Y),Y=Tt.getCamera()),R.isScene===!0&&R.onBeforeRender(w,R,Y,G),y=Ot.get(R,U.length),y.init(Y),U.push(y),_t.multiplyMatrices(Y.projectionMatrix,Y.matrixWorldInverse),wt.setFromProjectionMatrix(_t,Hi,Y.reversedDepth),et=this.localClippingEnabled,Vt=At.init(this.clippingPlanes,et),S=ut.get(R,N.length),S.init(),N.push(S),Tt.enabled===!0&&Tt.isPresenting===!0){const Et=w.xr.getDepthSensingMesh();Et!==null&&Li(Et,Y,-1/0,w.sortObjects)}Li(R,Y,0,w.sortObjects),S.finish(),w.sortObjects===!0&&S.sort(mt,L),me=Tt.enabled===!1||Tt.isPresenting===!1||Tt.hasDepthSensing()===!1,me&&Yt.addToRenderList(S,R),this.info.render.frame++,Vt===!0&&At.beginShadows();const at=y.state.shadowsArray;Xt.render(at,R,Y),Vt===!0&&At.endShadows(),this.info.autoReset===!0&&this.info.reset();const st=S.opaque,K=S.transmissive;if(y.setupLights(),Y.isArrayCamera){const Et=Y.cameras;if(K.length>0)for(let Dt=0,It=Et.length;Dt<It;Dt++){const Lt=Et[Dt];Vl(st,K,R,Lt)}me&&Yt.render(R);for(let Dt=0,It=Et.length;Dt<It;Dt++){const Lt=Et[Dt];Ws(S,R,Lt,Lt.viewport)}}else K.length>0&&Vl(st,K,R,Y),me&&Yt.render(R),Ws(S,R,Y);G!==null&&z===0&&(le.updateMultisampleRenderTarget(G),le.updateRenderTargetMipmap(G)),R.isScene===!0&&R.onAfterRender(w,R,Y),Ct.resetDefaultState(),D=-1,C=null,U.pop(),U.length>0?(y=U[U.length-1],Vt===!0&&At.setGlobalState(w.clippingPlanes,y.state.camera)):y=null,N.pop(),N.length>0?S=N[N.length-1]:S=null};function Li(R,Y,at,st){if(R.visible===!1)return;if(R.layers.test(Y.layers)){if(R.isGroup)at=R.renderOrder;else if(R.isLOD)R.autoUpdate===!0&&R.update(Y);else if(R.isLight)y.pushLight(R),R.castShadow&&y.pushShadow(R);else if(R.isSprite){if(!R.frustumCulled||wt.intersectsSprite(R)){st&&Zt.setFromMatrixPosition(R.matrixWorld).applyMatrix4(_t);const Dt=tt.update(R),It=R.material;It.visible&&S.push(R,Dt,It,at,Zt.z,null)}}else if((R.isMesh||R.isLine||R.isPoints)&&(!R.frustumCulled||wt.intersectsObject(R))){const Dt=tt.update(R),It=R.material;if(st&&(R.boundingSphere!==void 0?(R.boundingSphere===null&&R.computeBoundingSphere(),Zt.copy(R.boundingSphere.center)):(Dt.boundingSphere===null&&Dt.computeBoundingSphere(),Zt.copy(Dt.boundingSphere.center)),Zt.applyMatrix4(R.matrixWorld).applyMatrix4(_t)),Array.isArray(It)){const Lt=Dt.groups;for(let Jt=0,te=Lt.length;Jt<te;Jt++){const qt=Lt[Jt],he=It[qt.materialIndex];he&&he.visible&&S.push(R,Dt,he,at,Zt.z,qt)}}else It.visible&&S.push(R,Dt,It,at,Zt.z,null)}}const Et=R.children;for(let Dt=0,It=Et.length;Dt<It;Dt++)Li(Et[Dt],Y,at,st)}function Ws(R,Y,at,st){const K=R.opaque,Et=R.transmissive,Dt=R.transparent;y.setupLightsView(at),Vt===!0&&At.setGlobalState(w.clippingPlanes,at),st&&Nt.viewport(H.copy(st)),K.length>0&&Ys(K,Y,at),Et.length>0&&Ys(Et,Y,at),Dt.length>0&&Ys(Dt,Y,at),Nt.buffers.depth.setTest(!0),Nt.buffers.depth.setMask(!0),Nt.buffers.color.setMask(!0),Nt.setPolygonOffset(!1)}function Vl(R,Y,at,st){if((at.isScene===!0?at.overrideMaterial:null)!==null)return;y.state.transmissionRenderTarget[st.id]===void 0&&(y.state.transmissionRenderTarget[st.id]=new ks(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Dl:va,minFilter:Bs,samples:4,stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ae.workingColorSpace}));const Et=y.state.transmissionRenderTarget[st.id],Dt=st.viewport||H;Et.setSize(Dt.z*w.transmissionResolutionScale,Dt.w*w.transmissionResolutionScale);const It=w.getRenderTarget(),Lt=w.getActiveCubeFace(),Jt=w.getActiveMipmapLevel();w.setRenderTarget(Et),w.getClearColor(ht),ot=w.getClearAlpha(),ot<1&&w.setClearColor(16777215,.5),w.clear(),me&&Yt.render(at);const te=w.toneMapping;w.toneMapping=ns;const qt=st.viewport;if(st.viewport!==void 0&&(st.viewport=void 0),y.setupLightsView(st),Vt===!0&&At.setGlobalState(w.clippingPlanes,st),Ys(R,at,st),le.updateMultisampleRenderTarget(Et),le.updateRenderTargetMipmap(Et),re.has("WEBGL_multisampled_render_to_texture")===!1){let he=!1;for(let Te=0,qe=Y.length;Te<qe;Te++){const Le=Y[Te],de=Le.object,Qt=Le.geometry,Xe=Le.material,_e=Le.group;if(Xe.side===pa&&de.layers.test(st.layers)){const Un=Xe.side;Xe.side=Zn,Xe.needsUpdate=!0,lo(de,at,st,Qt,Xe,_e),Xe.side=Un,Xe.needsUpdate=!0,he=!0}}he===!0&&(le.updateMultisampleRenderTarget(Et),le.updateRenderTargetMipmap(Et))}w.setRenderTarget(It,Lt,Jt),w.setClearColor(ht,ot),qt!==void 0&&(st.viewport=qt),w.toneMapping=te}function Ys(R,Y,at){const st=Y.isScene===!0?Y.overrideMaterial:null;for(let K=0,Et=R.length;K<Et;K++){const Dt=R[K],It=Dt.object,Lt=Dt.geometry,Jt=Dt.group;let te=Dt.material;te.allowOverride===!0&&st!==null&&(te=st),It.layers.test(at.layers)&&lo(It,Y,at,Lt,te,Jt)}}function lo(R,Y,at,st,K,Et){R.onBeforeRender(w,Y,at,st,K,Et),R.modelViewMatrix.multiplyMatrices(at.matrixWorldInverse,R.matrixWorld),R.normalMatrix.getNormalMatrix(R.modelViewMatrix),K.onBeforeRender(w,Y,at,st,R,Et),K.transparent===!0&&K.side===pa&&K.forceSinglePass===!1?(K.side=Zn,K.needsUpdate=!0,w.renderBufferDirect(at,Y,st,K,R,Et),K.side=is,K.needsUpdate=!0,w.renderBufferDirect(at,Y,st,K,R,Et),K.side=pa):w.renderBufferDirect(at,Y,st,K,R,Et),R.onAfterRender(w,Y,at,st,K,Et)}function Pi(R,Y,at){Y.isScene!==!0&&(Y=Wt);const st=Gt.get(R),K=y.state.lights,Et=y.state.shadowsArray,Dt=K.state.version,It=ct.getParameters(R,K.state,Et,Y,at),Lt=ct.getProgramCacheKey(It);let Jt=st.programs;st.environment=R.isMeshStandardMaterial?Y.environment:null,st.fog=Y.fog,st.envMap=(R.isMeshStandardMaterial?je:Ye).get(R.envMap||st.environment),st.envMapRotation=st.environment!==null&&R.envMap===null?Y.environmentRotation:R.envMapRotation,Jt===void 0&&(R.addEventListener("dispose",yt),Jt=new Map,st.programs=Jt);let te=Jt.get(Lt);if(te!==void 0){if(st.currentProgram===te&&st.lightsStateVersion===Dt)return Yi(R,It),te}else It.uniforms=ct.getUniforms(R),R.onBeforeCompile(It,w),te=ct.acquireProgram(It,Lt),Jt.set(Lt,te),st.uniforms=It.uniforms;const qt=st.uniforms;return(!R.isShaderMaterial&&!R.isRawShaderMaterial||R.clipping===!0)&&(qt.clippingPlanes=At.uniform),Yi(R,It),st.needsLights=Ta(R),st.lightsStateVersion=Dt,st.needsLights&&(qt.ambientLightColor.value=K.state.ambient,qt.lightProbe.value=K.state.probe,qt.directionalLights.value=K.state.directional,qt.directionalLightShadows.value=K.state.directionalShadow,qt.spotLights.value=K.state.spot,qt.spotLightShadows.value=K.state.spotShadow,qt.rectAreaLights.value=K.state.rectArea,qt.ltc_1.value=K.state.rectAreaLTC1,qt.ltc_2.value=K.state.rectAreaLTC2,qt.pointLights.value=K.state.point,qt.pointLightShadows.value=K.state.pointShadow,qt.hemisphereLights.value=K.state.hemi,qt.directionalShadowMap.value=K.state.directionalShadowMap,qt.directionalShadowMatrix.value=K.state.directionalShadowMatrix,qt.spotShadowMap.value=K.state.spotShadowMap,qt.spotLightMatrix.value=K.state.spotLightMatrix,qt.spotLightMap.value=K.state.spotLightMap,qt.pointShadowMap.value=K.state.pointShadowMap,qt.pointShadowMatrix.value=K.state.pointShadowMatrix),st.currentProgram=te,st.uniformsList=null,te}function js(R){if(R.uniformsList===null){const Y=R.currentProgram.getUniforms();R.uniformsList=bc.seqWithValue(Y.seq,R.uniforms)}return R.uniformsList}function Yi(R,Y){const at=Gt.get(R);at.outputColorSpace=Y.outputColorSpace,at.batching=Y.batching,at.batchingColor=Y.batchingColor,at.instancing=Y.instancing,at.instancingColor=Y.instancingColor,at.instancingMorph=Y.instancingMorph,at.skinning=Y.skinning,at.morphTargets=Y.morphTargets,at.morphNormals=Y.morphNormals,at.morphColors=Y.morphColors,at.morphTargetsCount=Y.morphTargetsCount,at.numClippingPlanes=Y.numClippingPlanes,at.numIntersection=Y.numClipIntersection,at.vertexAlphas=Y.vertexAlphas,at.vertexTangents=Y.vertexTangents,at.toneMapping=Y.toneMapping}function Ea(R,Y,at,st,K){Y.isScene!==!0&&(Y=Wt),le.resetTextureUnits();const Et=Y.fog,Dt=st.isMeshStandardMaterial?Y.environment:null,It=G===null?w.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:to,Lt=(st.isMeshStandardMaterial?je:Ye).get(st.envMap||Dt),Jt=st.vertexColors===!0&&!!at.attributes.color&&at.attributes.color.itemSize===4,te=!!at.attributes.tangent&&(!!st.normalMap||st.anisotropy>0),qt=!!at.morphAttributes.position,he=!!at.morphAttributes.normal,Te=!!at.morphAttributes.color;let qe=ns;st.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(qe=w.toneMapping);const Le=at.morphAttributes.position||at.morphAttributes.normal||at.morphAttributes.color,de=Le!==void 0?Le.length:0,Qt=Gt.get(st),Xe=y.state.lights;if(Vt===!0&&(et===!0||R!==C)){const Je=R===C&&st.id===D;At.setState(st,R,Je)}let _e=!1;st.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==Xe.state.version||Qt.outputColorSpace!==It||K.isBatchedMesh&&Qt.batching===!1||!K.isBatchedMesh&&Qt.batching===!0||K.isBatchedMesh&&Qt.batchingColor===!0&&K.colorTexture===null||K.isBatchedMesh&&Qt.batchingColor===!1&&K.colorTexture!==null||K.isInstancedMesh&&Qt.instancing===!1||!K.isInstancedMesh&&Qt.instancing===!0||K.isSkinnedMesh&&Qt.skinning===!1||!K.isSkinnedMesh&&Qt.skinning===!0||K.isInstancedMesh&&Qt.instancingColor===!0&&K.instanceColor===null||K.isInstancedMesh&&Qt.instancingColor===!1&&K.instanceColor!==null||K.isInstancedMesh&&Qt.instancingMorph===!0&&K.morphTexture===null||K.isInstancedMesh&&Qt.instancingMorph===!1&&K.morphTexture!==null||Qt.envMap!==Lt||st.fog===!0&&Qt.fog!==Et||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==At.numPlanes||Qt.numIntersection!==At.numIntersection)||Qt.vertexAlphas!==Jt||Qt.vertexTangents!==te||Qt.morphTargets!==qt||Qt.morphNormals!==he||Qt.morphColors!==Te||Qt.toneMapping!==qe||Qt.morphTargetsCount!==de)&&(_e=!0):(_e=!0,Qt.__version=st.version);let Un=Qt.currentProgram;_e===!0&&(Un=Pi(st,Y,K));let Mi=!1,In=!1,xn=!1;const ze=Un.getUniforms(),Fn=Qt.uniforms;if(Nt.useProgram(Un.program)&&(Mi=!0,In=!0,xn=!0),st.id!==D&&(D=st.id,In=!0),Mi||C!==R){Nt.buffers.depth.getReversed()&&R.reversedDepth!==!0&&(R._reversedDepth=!0,R.updateProjectionMatrix()),ze.setValue(V,"projectionMatrix",R.projectionMatrix),ze.setValue(V,"viewMatrix",R.matrixWorldInverse);const An=ze.map.cameraPosition;An!==void 0&&An.setValue(V,bt.setFromMatrixPosition(R.matrixWorld)),ne.logarithmicDepthBuffer&&ze.setValue(V,"logDepthBufFC",2/(Math.log(R.far+1)/Math.LN2)),(st.isMeshPhongMaterial||st.isMeshToonMaterial||st.isMeshLambertMaterial||st.isMeshBasicMaterial||st.isMeshStandardMaterial||st.isShaderMaterial)&&ze.setValue(V,"isOrthographic",R.isOrthographicCamera===!0),C!==R&&(C=R,In=!0,xn=!0)}if(K.isSkinnedMesh){ze.setOptional(V,K,"bindMatrix"),ze.setOptional(V,K,"bindMatrixInverse");const Je=K.skeleton;Je&&(Je.boneTexture===null&&Je.computeBoneTexture(),ze.setValue(V,"boneTexture",Je.boneTexture,le))}K.isBatchedMesh&&(ze.setOptional(V,K,"batchingTexture"),ze.setValue(V,"batchingTexture",K._matricesTexture,le),ze.setOptional(V,K,"batchingIdTexture"),ze.setValue(V,"batchingIdTexture",K._indirectTexture,le),ze.setOptional(V,K,"batchingColorTexture"),K._colorsTexture!==null&&ze.setValue(V,"batchingColorTexture",K._colorsTexture,le));const Ln=at.morphAttributes;if((Ln.position!==void 0||Ln.normal!==void 0||Ln.color!==void 0)&&St.update(K,at,Un),(In||Qt.receiveShadow!==K.receiveShadow)&&(Qt.receiveShadow=K.receiveShadow,ze.setValue(V,"receiveShadow",K.receiveShadow)),st.isMeshGouraudMaterial&&st.envMap!==null&&(Fn.envMap.value=Lt,Fn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),st.isMeshStandardMaterial&&st.envMap===null&&Y.environment!==null&&(Fn.envMapIntensity.value=Y.environmentIntensity),In&&(ze.setValue(V,"toneMappingExposure",w.toneMappingExposure),Qt.needsLights&&rs(Fn,xn),Et&&st.fog===!0&&gt.refreshFogUniforms(Fn,Et),gt.refreshMaterialUniforms(Fn,st,W,q,y.state.transmissionRenderTarget[R.id]),bc.upload(V,js(Qt),Fn,le)),st.isShaderMaterial&&st.uniformsNeedUpdate===!0&&(bc.upload(V,js(Qt),Fn,le),st.uniformsNeedUpdate=!1),st.isSpriteMaterial&&ze.setValue(V,"center",K.center),ze.setValue(V,"modelViewMatrix",K.modelViewMatrix),ze.setValue(V,"normalMatrix",K.normalMatrix),ze.setValue(V,"modelMatrix",K.matrixWorld),st.isShaderMaterial||st.isRawShaderMaterial){const Je=st.uniformsGroups;for(let An=0,Ks=Je.length;An<Ks;An++){const kn=Je[An];ue.update(kn,Un),ue.bind(kn,Un)}}return Un}function rs(R,Y){R.ambientLightColor.needsUpdate=Y,R.lightProbe.needsUpdate=Y,R.directionalLights.needsUpdate=Y,R.directionalLightShadows.needsUpdate=Y,R.pointLights.needsUpdate=Y,R.pointLightShadows.needsUpdate=Y,R.spotLights.needsUpdate=Y,R.spotLightShadows.needsUpdate=Y,R.rectAreaLights.needsUpdate=Y,R.hemisphereLights.needsUpdate=Y}function Ta(R){return R.isMeshLambertMaterial||R.isMeshToonMaterial||R.isMeshPhongMaterial||R.isMeshStandardMaterial||R.isShadowMaterial||R.isShaderMaterial&&R.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return z},this.getRenderTarget=function(){return G},this.setRenderTargetTextures=function(R,Y,at){const st=Gt.get(R);st.__autoAllocateDepthBuffer=R.resolveDepthBuffer===!1,st.__autoAllocateDepthBuffer===!1&&(st.__useRenderToTexture=!1),Gt.get(R.texture).__webglTexture=Y,Gt.get(R.depthTexture).__webglTexture=st.__autoAllocateDepthBuffer?void 0:at,st.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(R,Y){const at=Gt.get(R);at.__webglFramebuffer=Y,at.__useDefaultFramebuffer=Y===void 0};const ln=V.createFramebuffer();this.setRenderTarget=function(R,Y=0,at=0){G=R,F=Y,z=at;let st=!0,K=null,Et=!1,Dt=!1;if(R){const Lt=Gt.get(R);if(Lt.__useDefaultFramebuffer!==void 0)Nt.bindFramebuffer(V.FRAMEBUFFER,null),st=!1;else if(Lt.__webglFramebuffer===void 0)le.setupRenderTarget(R);else if(Lt.__hasExternalTextures)le.rebindTextures(R,Gt.get(R.texture).__webglTexture,Gt.get(R.depthTexture).__webglTexture);else if(R.depthBuffer){const qt=R.depthTexture;if(Lt.__boundDepthTexture!==qt){if(qt!==null&&Gt.has(qt)&&(R.width!==qt.image.width||R.height!==qt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");le.setupDepthRenderbuffer(R)}}const Jt=R.texture;(Jt.isData3DTexture||Jt.isDataArrayTexture||Jt.isCompressedArrayTexture)&&(Dt=!0);const te=Gt.get(R).__webglFramebuffer;R.isWebGLCubeRenderTarget?(Array.isArray(te[Y])?K=te[Y][at]:K=te[Y],Et=!0):R.samples>0&&le.useMultisampledRTT(R)===!1?K=Gt.get(R).__webglMultisampledFramebuffer:Array.isArray(te)?K=te[at]:K=te,H.copy(R.viewport),$.copy(R.scissor),lt=R.scissorTest}else H.copy(Z).multiplyScalar(W).floor(),$.copy(pt).multiplyScalar(W).floor(),lt=xt;if(at!==0&&(K=ln),Nt.bindFramebuffer(V.FRAMEBUFFER,K)&&st&&Nt.drawBuffers(R,K),Nt.viewport(H),Nt.scissor($),Nt.setScissorTest(lt),Et){const Lt=Gt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+Y,Lt.__webglTexture,at)}else if(Dt){const Lt=Y;for(let Jt=0;Jt<R.textures.length;Jt++){const te=Gt.get(R.textures[Jt]);V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0+Jt,te.__webglTexture,at,Lt)}}else if(R!==null&&at!==0){const Lt=Gt.get(R.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Lt.__webglTexture,at)}D=-1},this.readRenderTargetPixels=function(R,Y,at,st,K,Et,Dt,It=0){if(!(R&&R.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Dt!==void 0&&(Lt=Lt[Dt]),Lt){Nt.bindFramebuffer(V.FRAMEBUFFER,Lt);try{const Jt=R.textures[It],te=Jt.format,qt=Jt.type;if(!ne.textureFormatReadable(te)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ne.textureTypeReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}Y>=0&&Y<=R.width-st&&at>=0&&at<=R.height-K&&(R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+It),V.readPixels(Y,at,st,K,kt.convert(te),kt.convert(qt),Et))}finally{const Jt=G!==null?Gt.get(G).__webglFramebuffer:null;Nt.bindFramebuffer(V.FRAMEBUFFER,Jt)}}},this.readRenderTargetPixelsAsync=async function(R,Y,at,st,K,Et,Dt,It=0){if(!(R&&R.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=Gt.get(R).__webglFramebuffer;if(R.isWebGLCubeRenderTarget&&Dt!==void 0&&(Lt=Lt[Dt]),Lt)if(Y>=0&&Y<=R.width-st&&at>=0&&at<=R.height-K){Nt.bindFramebuffer(V.FRAMEBUFFER,Lt);const Jt=R.textures[It],te=Jt.format,qt=Jt.type;if(!ne.textureFormatReadable(te))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ne.textureTypeReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const he=V.createBuffer();V.bindBuffer(V.PIXEL_PACK_BUFFER,he),V.bufferData(V.PIXEL_PACK_BUFFER,Et.byteLength,V.STREAM_READ),R.textures.length>1&&V.readBuffer(V.COLOR_ATTACHMENT0+It),V.readPixels(Y,at,st,K,kt.convert(te),kt.convert(qt),0);const Te=G!==null?Gt.get(G).__webglFramebuffer:null;Nt.bindFramebuffer(V.FRAMEBUFFER,Te);const qe=V.fenceSync(V.SYNC_GPU_COMMANDS_COMPLETE,0);return V.flush(),await nA(V,qe,4),V.bindBuffer(V.PIXEL_PACK_BUFFER,he),V.getBufferSubData(V.PIXEL_PACK_BUFFER,0,Et),V.deleteBuffer(he),V.deleteSync(qe),Et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(R,Y=null,at=0){const st=Math.pow(2,-at),K=Math.floor(R.image.width*st),Et=Math.floor(R.image.height*st),Dt=Y!==null?Y.x:0,It=Y!==null?Y.y:0;le.setTexture2D(R,0),V.copyTexSubImage2D(V.TEXTURE_2D,at,0,0,Dt,It,K,Et),Nt.unbindTexture()};const Hl=V.createFramebuffer(),Gl=V.createFramebuffer();this.copyTextureToTexture=function(R,Y,at=null,st=null,K=0,Et=null){Et===null&&(K!==0?(El("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Et=K,K=0):Et=0);let Dt,It,Lt,Jt,te,qt,he,Te,qe;const Le=R.isCompressedTexture?R.mipmaps[Et]:R.image;if(at!==null)Dt=at.max.x-at.min.x,It=at.max.y-at.min.y,Lt=at.isBox3?at.max.z-at.min.z:1,Jt=at.min.x,te=at.min.y,qt=at.isBox3?at.min.z:0;else{const Ln=Math.pow(2,-K);Dt=Math.floor(Le.width*Ln),It=Math.floor(Le.height*Ln),R.isDataArrayTexture?Lt=Le.depth:R.isData3DTexture?Lt=Math.floor(Le.depth*Ln):Lt=1,Jt=0,te=0,qt=0}st!==null?(he=st.x,Te=st.y,qe=st.z):(he=0,Te=0,qe=0);const de=kt.convert(Y.format),Qt=kt.convert(Y.type);let Xe;Y.isData3DTexture?(le.setTexture3D(Y,0),Xe=V.TEXTURE_3D):Y.isDataArrayTexture||Y.isCompressedArrayTexture?(le.setTexture2DArray(Y,0),Xe=V.TEXTURE_2D_ARRAY):(le.setTexture2D(Y,0),Xe=V.TEXTURE_2D),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Y.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Y.unpackAlignment);const _e=V.getParameter(V.UNPACK_ROW_LENGTH),Un=V.getParameter(V.UNPACK_IMAGE_HEIGHT),Mi=V.getParameter(V.UNPACK_SKIP_PIXELS),In=V.getParameter(V.UNPACK_SKIP_ROWS),xn=V.getParameter(V.UNPACK_SKIP_IMAGES);V.pixelStorei(V.UNPACK_ROW_LENGTH,Le.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Le.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Jt),V.pixelStorei(V.UNPACK_SKIP_ROWS,te),V.pixelStorei(V.UNPACK_SKIP_IMAGES,qt);const ze=R.isDataArrayTexture||R.isData3DTexture,Fn=Y.isDataArrayTexture||Y.isData3DTexture;if(R.isDepthTexture){const Ln=Gt.get(R),Je=Gt.get(Y),An=Gt.get(Ln.__renderTarget),Ks=Gt.get(Je.__renderTarget);Nt.bindFramebuffer(V.READ_FRAMEBUFFER,An.__webglFramebuffer),Nt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Ks.__webglFramebuffer);for(let kn=0;kn<Lt;kn++)ze&&(V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Gt.get(R).__webglTexture,K,qt+kn),V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Gt.get(Y).__webglTexture,Et,qe+kn)),V.blitFramebuffer(Jt,te,Dt,It,he,Te,Dt,It,V.DEPTH_BUFFER_BIT,V.NEAREST);Nt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else if(K!==0||R.isRenderTargetTexture||Gt.has(R)){const Ln=Gt.get(R),Je=Gt.get(Y);Nt.bindFramebuffer(V.READ_FRAMEBUFFER,Hl),Nt.bindFramebuffer(V.DRAW_FRAMEBUFFER,Gl);for(let An=0;An<Lt;An++)ze?V.framebufferTextureLayer(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ln.__webglTexture,K,qt+An):V.framebufferTexture2D(V.READ_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Ln.__webglTexture,K),Fn?V.framebufferTextureLayer(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,Je.__webglTexture,Et,qe+An):V.framebufferTexture2D(V.DRAW_FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_2D,Je.__webglTexture,Et),K!==0?V.blitFramebuffer(Jt,te,Dt,It,he,Te,Dt,It,V.COLOR_BUFFER_BIT,V.NEAREST):Fn?V.copyTexSubImage3D(Xe,Et,he,Te,qe+An,Jt,te,Dt,It):V.copyTexSubImage2D(Xe,Et,he,Te,Jt,te,Dt,It);Nt.bindFramebuffer(V.READ_FRAMEBUFFER,null),Nt.bindFramebuffer(V.DRAW_FRAMEBUFFER,null)}else Fn?R.isDataTexture||R.isData3DTexture?V.texSubImage3D(Xe,Et,he,Te,qe,Dt,It,Lt,de,Qt,Le.data):Y.isCompressedArrayTexture?V.compressedTexSubImage3D(Xe,Et,he,Te,qe,Dt,It,Lt,de,Le.data):V.texSubImage3D(Xe,Et,he,Te,qe,Dt,It,Lt,de,Qt,Le):R.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,Et,he,Te,Dt,It,de,Qt,Le.data):R.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,Et,he,Te,Le.width,Le.height,de,Le.data):V.texSubImage2D(V.TEXTURE_2D,Et,he,Te,Dt,It,de,Qt,Le);V.pixelStorei(V.UNPACK_ROW_LENGTH,_e),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Un),V.pixelStorei(V.UNPACK_SKIP_PIXELS,Mi),V.pixelStorei(V.UNPACK_SKIP_ROWS,In),V.pixelStorei(V.UNPACK_SKIP_IMAGES,xn),Et===0&&Y.generateMipmaps&&V.generateMipmap(Xe),Nt.unbindTexture()},this.initRenderTarget=function(R){Gt.get(R).__webglFramebuffer===void 0&&le.setupRenderTarget(R)},this.initTexture=function(R){R.isCubeTexture?le.setTextureCube(R,0):R.isData3DTexture?le.setTexture3D(R,0):R.isDataArrayTexture||R.isCompressedArrayTexture?le.setTexture2DArray(R,0):le.setTexture2D(R,0),Nt.unbindTexture()},this.resetState=function(){F=0,z=0,G=null,Nt.reset(),Ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const n=this.getContext();n.drawingBufferColorSpace=Ae._getDrawingBufferColorSpace(t),n.unpackColorSpace=Ae._getUnpackColorSpace()}}const xD=`
varying vec2 vUv;
uniform float uTime;
uniform float mouse;
uniform float uEnableWaves;

void main() {
    vUv = uv;
    float time = uTime * 5.;

    float waveFactor = uEnableWaves;

    vec3 transformed = position;

    transformed.x += sin(time + position.y) * 0.5 * waveFactor;
    transformed.y += cos(time + position.z) * 0.15 * waveFactor;
    transformed.z += sin(time + position.x) * waveFactor;

    gl_Position = projectionMatrix * modelViewMatrix * vec4(transformed, 1.0);
}
`,SD=`
varying vec2 vUv;
uniform float mouse;
uniform float uTime;
uniform sampler2D uTexture;

void main() {
    float time = uTime;
    vec2 pos = vUv;
    
    float move = sin(time + mouse) * 0.01;
    float r = texture2D(uTexture, pos + cos(time * 2. - time + pos.x) * .01).r;
    float g = texture2D(uTexture, pos + tan(time * .5 + pos.x - time) * .01).g;
    float b = texture2D(uTexture, pos - cos(time * 2. + time + pos.y) * .01).b;
    float a = texture2D(uTexture, pos).a;
    gl_FragColor = vec4(r, g, b, a);
}
`;Math.map=function(i,t,n,s,o){return(i-t)/(n-t)*(o-s)+s};const Ey=typeof window<"u"?window.devicePixelRatio:1;class MD{constructor(t,{fontSize:n,fontFamily:s,charset:o,invert:u}={}){this.renderer=t,this.domElement=document.createElement("div"),this.domElement.style.position="absolute",this.domElement.style.top="0",this.domElement.style.left="0",this.domElement.style.width="100%",this.domElement.style.height="100%",this.pre=document.createElement("pre"),this.domElement.appendChild(this.pre),this.canvas=document.createElement("canvas"),this.context=this.canvas.getContext("2d"),this.domElement.appendChild(this.canvas),this.deg=0,this.invert=u??!0,this.fontSize=n??12,this.fontFamily=s??"'Courier New', monospace",this.charset=o??" .'`^\",:;Il!i~+_-?][}{1)(|/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$",this.context.webkitImageSmoothingEnabled=!1,this.context.mozImageSmoothingEnabled=!1,this.context.msImageSmoothingEnabled=!1,this.context.imageSmoothingEnabled=!1,this.onMouseMove=this.onMouseMove.bind(this),document.addEventListener("mousemove",this.onMouseMove)}setSize(t,n){this.width=t,this.height=n,this.renderer.setSize(t,n),this.reset(),this.center={x:t/2,y:n/2},this.mouse={x:this.center.x,y:this.center.y}}reset(){this.context.font=`${this.fontSize}px ${this.fontFamily}`;const t=this.context.measureText("A").width;this.cols=Math.floor(this.width/(this.fontSize*(t/this.fontSize))),this.rows=Math.floor(this.height/this.fontSize),this.canvas.width=this.cols,this.canvas.height=this.rows,this.pre.style.fontFamily=this.fontFamily,this.pre.style.fontSize=`${this.fontSize}px`,this.pre.style.margin="0",this.pre.style.padding="0",this.pre.style.lineHeight="1em",this.pre.style.position="absolute",this.pre.style.left="50%",this.pre.style.top="50%",this.pre.style.transform="translate(-50%, -50%)",this.pre.style.zIndex="9",this.pre.style.backgroundAttachment="fixed",this.pre.style.mixBlendMode="difference"}render(t,n){this.renderer.render(t,n);const s=this.canvas.width,o=this.canvas.height;this.context.clearRect(0,0,s,o),this.context&&s&&o&&this.context.drawImage(this.renderer.domElement,0,0,s,o),this.asciify(this.context,s,o),this.hue()}onMouseMove(t){this.mouse={x:t.clientX*Ey,y:t.clientY*Ey}}get dx(){return this.mouse.x-this.center.x}get dy(){return this.mouse.y-this.center.y}hue(){const t=Math.atan2(this.dy,this.dx)*180/Math.PI;this.deg+=(t-this.deg)*.075,this.domElement.style.filter=`hue-rotate(${this.deg.toFixed(1)}deg)`}asciify(t,n,s){if(n&&s){const o=t.getImageData(0,0,n,s).data;let u="";for(let c=0;c<s;c++){for(let h=0;h<n;h++){const p=h*4+c*4*n,[d,g,v,_]=[o[p],o[p+1],o[p+2],o[p+3]];if(_===0){u+=" ";continue}let x=(.3*d+.6*g+.1*v)/255,E=Math.floor((1-x)*(this.charset.length-1));this.invert&&(E=this.charset.length-E-1),u+=this.charset[E]}u+=`
`}this.pre.innerHTML=u}}dispose(){document.removeEventListener("mousemove",this.onMouseMove)}}class ED{constructor(t,{fontSize:n=200,fontFamily:s="Arial",color:o="#fdf9f3"}={}){this.canvas=document.createElement("canvas"),this.context=this.canvas.getContext("2d"),this.txt=t,this.fontSize=n,this.fontFamily=s,this.color=o,this.font=`600 ${this.fontSize}px ${this.fontFamily}`}resize(){this.context.font=this.font;const t=this.context.measureText(this.txt),n=Math.ceil(t.width)+20,s=Math.ceil(t.actualBoundingBoxAscent+t.actualBoundingBoxDescent)+20;this.canvas.width=n,this.canvas.height=s}render(){this.context.clearRect(0,0,this.canvas.width,this.canvas.height),this.context.fillStyle=this.color,this.context.font=this.font;const n=10+this.context.measureText(this.txt).actualBoundingBoxAscent;this.context.fillText(this.txt,10,n)}get width(){return this.canvas.width}get height(){return this.canvas.height}get texture(){return this.canvas}}class Ty{constructor({text:t,asciiFontSize:n,textFontSize:s,textColor:o,planeBaseHeight:u,enableWaves:c},h,p,d){this.textString=t,this.asciiFontSize=n,this.textFontSize=s,this.textColor=o,this.planeBaseHeight=u,this.container=h,this.width=p,this.height=d,this.enableWaves=c,this.camera=new _i(45,this.width/this.height,1,1e3),this.camera.position.z=30,this.scene=new CA,this.mouse={x:0,y:0},this.onMouseMove=this.onMouseMove.bind(this),this.setMesh(),this.setRenderer()}setMesh(){this.textCanvas=new ED(this.textString,{fontSize:this.textFontSize,fontFamily:"IBM Plex Mono",color:this.textColor}),this.textCanvas.resize(),this.textCanvas.render(),this.texture=new LA(this.textCanvas.texture),this.texture.minFilter=yi;const t=this.textCanvas.width/this.textCanvas.height,n=this.planeBaseHeight,s=n*t,o=n;this.geometry=new Ol(s,o,36,36),this.material=new ya({vertexShader:xD,fragmentShader:SD,transparent:!0,uniforms:{uTime:{value:0},mouse:{value:1},uTexture:{value:this.texture},uEnableWaves:{value:this.enableWaves?1:0}}}),this.mesh=new Gi(this.geometry,this.material),this.scene.add(this.mesh)}setRenderer(){this.renderer=new yD({antialias:!1,alpha:!0}),this.renderer.setPixelRatio(1),this.renderer.setClearColor(0,0),this.filter=new MD(this.renderer,{fontFamily:"IBM Plex Mono",fontSize:this.asciiFontSize,invert:!0}),this.container.appendChild(this.filter.domElement),this.setSize(this.width,this.height),this.container.addEventListener("mousemove",this.onMouseMove),this.container.addEventListener("touchmove",this.onMouseMove)}setSize(t,n){this.width=t,this.height=n,this.camera.aspect=t/n,this.camera.updateProjectionMatrix(),this.filter.setSize(t,n),this.center={x:t/2,y:n/2}}load(){this.animate()}onMouseMove(t){const n=t.touches?t.touches[0]:t,s=this.container.getBoundingClientRect(),o=n.clientX-s.left,u=n.clientY-s.top;this.mouse={x:o,y:u}}animate(){const t=()=>{this.animationFrameId=requestAnimationFrame(t),this.render()};t()}render(){const t=new Date().getTime()*.001;this.textCanvas.render(),this.texture.needsUpdate=!0,this.mesh.material.uniforms.uTime.value=Math.sin(t),this.updateRotation(),this.filter.render(this.scene,this.camera)}updateRotation(){const t=Math.map(this.mouse.y,0,this.height,.5,-.5),n=Math.map(this.mouse.x,0,this.width,-.5,.5);this.mesh.rotation.x+=(t-this.mesh.rotation.x)*.05,this.mesh.rotation.y+=(n-this.mesh.rotation.y)*.05}clear(){this.scene.traverse(t=>{t.isMesh&&typeof t.material=="object"&&t.material!==null&&(Object.keys(t.material).forEach(n=>{const s=t.material[n];s!==null&&typeof s=="object"&&typeof s.dispose=="function"&&s.dispose()}),t.material.dispose(),t.geometry.dispose())}),this.scene.clear()}dispose(){cancelAnimationFrame(this.animationFrameId),this.filter.dispose(),this.container.removeChild(this.filter.domElement),this.container.removeEventListener("mousemove",this.onMouseMove),this.container.removeEventListener("touchmove",this.onMouseMove),this.clear(),this.renderer.dispose()}}function TD({text:i="David!",asciiFontSize:t=8,textFontSize:n=200,textColor:s="#ffffffff",planeBaseHeight:o=8,enableWaves:u=!0,width:c=130,height:h=130}){const p=Ft.useRef(null),d=Ft.useRef(null);return Ft.useEffect(()=>{if(!p.current)return;const{width:g,height:v}=p.current.getBoundingClientRect();if(g===0||v===0){const x=new IntersectionObserver(([E])=>{if(E.isIntersecting&&E.boundingClientRect.width>0&&E.boundingClientRect.height>0){const{width:A,height:S}=E.boundingClientRect;d.current=new Ty({text:i,asciiFontSize:t,textFontSize:n,textColor:s,planeBaseHeight:o,enableWaves:u},p.current,A,S),d.current.load(),x.disconnect()}},{threshold:.1});return x.observe(p.current),()=>{x.disconnect(),d.current&&d.current.dispose()}}d.current=new Ty({text:i,asciiFontSize:t,textFontSize:n,textColor:s,planeBaseHeight:o,enableWaves:u},p.current,g,v),d.current.load();const _=new ResizeObserver(x=>{if(!x[0]||!d.current)return;const{width:E,height:A}=x[0].contentRect;E>0&&A>0&&d.current.setSize(E,A)});return _.observe(p.current),()=>{_.disconnect(),d.current&&d.current.dispose()}},[i,t,n,s,o,u]),oe.jsx("div",{ref:p,className:"ascii-text-container",style:{position:"absolute",width:`${c}px`,height:`${h}px`},children:oe.jsx("style",{children:`
        @import url('https://fonts.googleapis.com/css2?family=IBM+Plex+Mono:wght@500&display=swap');

        .ascii-text-container canvas {
          position: absolute;
          left: 0;
          top: 0;
          width: 100%;
          height: 100%;
          image-rendering: optimizeSpeed;
          image-rendering: -moz-crisp-edges;
          image-rendering: -o-crisp-edges;
          image-rendering: -webkit-optimize-contrast;
          image-rendering: optimize-contrast;
          image-rendering: crisp-edges;
          image-rendering: pixelated;
        }

        .ascii-text-container pre {
          margin: 0;
          user-select: none;
          padding: 0;
          line-height: 1em;
          text-align: left;
          position: absolute;
          left: 0;
          top: 0;
          background-image: radial-gradient(circle, #ffffffff 0%, #ff4d4dff 50%, #2b72ffff 100%);
          background-attachment: fixed;
          -webkit-text-fill-color: transparent;
          -webkit-background-clip: text;
          z-index: 9;
          mix-blend-mode: difference;
        }
      `})})}const _S=Ft.createContext({});function pm(i){const t=Ft.useRef(null);return t.current===null&&(t.current=i()),t.current}const mm=typeof window<"u",yS=mm?Ft.useLayoutEffect:Ft.useEffect,gm=Ft.createContext(null);function vm(i,t){i.indexOf(t)===-1&&i.push(t)}function _m(i,t){const n=i.indexOf(t);n>-1&&i.splice(n,1)}const xa=(i,t,n)=>n>t?t:n<i?i:n;let ym=()=>{};const Sa={},xS=i=>/^-?(?:\d+(?:\.\d+)?|\.\d+)$/u.test(i);function SS(i){return typeof i=="object"&&i!==null}const MS=i=>/^0[^.\s]+$/u.test(i);function xm(i){let t;return()=>(t===void 0&&(t=i()),t)}const xi=i=>i,bD=(i,t)=>n=>t(i(n)),Bl=(...i)=>i.reduce(bD),Tl=(i,t,n)=>{const s=t-i;return s===0?1:(n-i)/s};class Sm{constructor(){this.subscriptions=[]}add(t){return vm(this.subscriptions,t),()=>_m(this.subscriptions,t)}notify(t,n,s){const o=this.subscriptions.length;if(o)if(o===1)this.subscriptions[0](t,n,s);else for(let u=0;u<o;u++){const c=this.subscriptions[u];c&&c(t,n,s)}}getSize(){return this.subscriptions.length}clear(){this.subscriptions.length=0}}const Xi=i=>i*1e3,qi=i=>i/1e3;function ES(i,t){return t?i*(1e3/t):0}const TS=(i,t,n)=>(((1-3*n+3*t)*i+(3*n-6*t))*i+3*t)*i,AD=1e-7,RD=12;function CD(i,t,n,s,o){let u,c,h=0;do c=t+(n-t)/2,u=TS(c,s,o)-i,u>0?n=c:t=c;while(Math.abs(u)>AD&&++h<RD);return c}function Il(i,t,n,s){if(i===t&&n===s)return xi;const o=u=>CD(u,0,1,i,n);return u=>u===0||u===1?u:TS(o(u),t,s)}const bS=i=>t=>t<=.5?i(2*t)/2:(2-i(2*(1-t)))/2,AS=i=>t=>1-i(1-t),RS=Il(.33,1.53,.69,.99),Mm=AS(RS),CS=bS(Mm),wS=i=>(i*=2)<1?.5*Mm(i):.5*(2-Math.pow(2,-10*(i-1))),Em=i=>1-Math.sin(Math.acos(i)),DS=AS(Em),US=bS(Em),wD=Il(.42,0,1,1),DD=Il(0,0,.58,1),LS=Il(.42,0,.58,1),UD=i=>Array.isArray(i)&&typeof i[0]!="number",PS=i=>Array.isArray(i)&&typeof i[0]=="number",LD={linear:xi,easeIn:wD,easeInOut:LS,easeOut:DD,circIn:Em,circInOut:US,circOut:DS,backIn:Mm,backInOut:CS,backOut:RS,anticipate:wS},PD=i=>typeof i=="string",by=i=>{if(PS(i)){ym(i.length===4);const[t,n,s,o]=i;return Il(t,n,s,o)}else if(PD(i))return LD[i];return i},vc=["setup","read","resolveKeyframes","preUpdate","update","preRender","render","postRender"];function ND(i,t){let n=new Set,s=new Set,o=!1,u=!1;const c=new WeakSet;let h={delta:0,timestamp:0,isProcessing:!1};function p(g){c.has(g)&&(d.schedule(g),i()),g(h)}const d={schedule:(g,v=!1,_=!1)=>{const E=_&&o?n:s;return v&&c.add(g),E.has(g)||E.add(g),g},cancel:g=>{s.delete(g),c.delete(g)},process:g=>{if(h=g,o){u=!0;return}o=!0,[n,s]=[s,n],n.forEach(p),n.clear(),o=!1,u&&(u=!1,d.process(g))}};return d}const OD=40;function NS(i,t){let n=!1,s=!0;const o={delta:0,timestamp:0,isProcessing:!1},u=()=>n=!0,c=vc.reduce((U,w)=>(U[w]=ND(u),U),{}),{setup:h,read:p,resolveKeyframes:d,preUpdate:g,update:v,preRender:_,render:x,postRender:E}=c,A=()=>{const U=Sa.useManualTiming?o.timestamp:performance.now();n=!1,Sa.useManualTiming||(o.delta=s?1e3/60:Math.max(Math.min(U-o.timestamp,OD),1)),o.timestamp=U,o.isProcessing=!0,h.process(o),p.process(o),d.process(o),g.process(o),v.process(o),_.process(o),x.process(o),E.process(o),o.isProcessing=!1,n&&t&&(s=!1,i(A))},S=()=>{n=!0,s=!0,o.isProcessing||i(A)};return{schedule:vc.reduce((U,w)=>{const P=c[w];return U[w]=(F,z=!1,G=!1)=>(n||S(),P.schedule(F,z,G)),U},{}),cancel:U=>{for(let w=0;w<vc.length;w++)c[vc[w]].cancel(U)},state:o,steps:c}}const{schedule:ke,cancel:Ma,state:Dn,steps:Ud}=NS(typeof requestAnimationFrame<"u"?requestAnimationFrame:xi,!0);let Ac;function BD(){Ac=void 0}const Kn={now:()=>(Ac===void 0&&Kn.set(Dn.isProcessing||Sa.useManualTiming?Dn.timestamp:performance.now()),Ac),set:i=>{Ac=i,queueMicrotask(BD)}},OS=i=>t=>typeof t=="string"&&t.startsWith(i),Tm=OS("--"),ID=OS("var(--"),bm=i=>ID(i)?FD.test(i.split("/*")[0].trim()):!1,FD=/var\(--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)$/iu,so={test:i=>typeof i=="number",parse:parseFloat,transform:i=>i},bl={...so,transform:i=>xa(0,1,i)},_c={...so,default:1},dl=i=>Math.round(i*1e5)/1e5,Am=/-?(?:\d+(?:\.\d+)?|\.\d+)/gu;function zD(i){return i==null}const VD=/^(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))$/iu,Rm=(i,t)=>n=>!!(typeof n=="string"&&VD.test(n)&&n.startsWith(i)||t&&!zD(n)&&Object.prototype.hasOwnProperty.call(n,t)),BS=(i,t,n)=>s=>{if(typeof s!="string")return s;const[o,u,c,h]=s.match(Am);return{[i]:parseFloat(o),[t]:parseFloat(u),[n]:parseFloat(c),alpha:h!==void 0?parseFloat(h):1}},HD=i=>xa(0,255,i),Ld={...so,transform:i=>Math.round(HD(i))},Is={test:Rm("rgb","red"),parse:BS("red","green","blue"),transform:({red:i,green:t,blue:n,alpha:s=1})=>"rgba("+Ld.transform(i)+", "+Ld.transform(t)+", "+Ld.transform(n)+", "+dl(bl.transform(s))+")"};function GD(i){let t="",n="",s="",o="";return i.length>5?(t=i.substring(1,3),n=i.substring(3,5),s=i.substring(5,7),o=i.substring(7,9)):(t=i.substring(1,2),n=i.substring(2,3),s=i.substring(3,4),o=i.substring(4,5),t+=t,n+=n,s+=s,o+=o),{red:parseInt(t,16),green:parseInt(n,16),blue:parseInt(s,16),alpha:o?parseInt(o,16)/255:1}}const Bp={test:Rm("#"),parse:GD,transform:Is.transform},Fl=i=>({test:t=>typeof t=="string"&&t.endsWith(i)&&t.split(" ").length===1,parse:parseFloat,transform:t=>`${t}${i}`}),$a=Fl("deg"),Wi=Fl("%"),ae=Fl("px"),kD=Fl("vh"),XD=Fl("vw"),Ay={...Wi,parse:i=>Wi.parse(i)/100,transform:i=>Wi.transform(i*100)},Gr={test:Rm("hsl","hue"),parse:BS("hue","saturation","lightness"),transform:({hue:i,saturation:t,lightness:n,alpha:s=1})=>"hsla("+Math.round(i)+", "+Wi.transform(dl(t))+", "+Wi.transform(dl(n))+", "+dl(bl.transform(s))+")"},hn={test:i=>Is.test(i)||Bp.test(i)||Gr.test(i),parse:i=>Is.test(i)?Is.parse(i):Gr.test(i)?Gr.parse(i):Bp.parse(i),transform:i=>typeof i=="string"?i:i.hasOwnProperty("red")?Is.transform(i):Gr.transform(i),getAnimatableNone:i=>{const t=hn.parse(i);return t.alpha=0,hn.transform(t)}},qD=/(?:#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\))/giu;function WD(i){return isNaN(i)&&typeof i=="string"&&(i.match(Am)?.length||0)+(i.match(qD)?.length||0)>0}const IS="number",FS="color",YD="var",jD="var(",Ry="${}",KD=/var\s*\(\s*--(?:[\w-]+\s*|[\w-]+\s*,(?:\s*[^)(\s]|\s*\((?:[^)(]|\([^)(]*\))*\))+\s*)\)|#[\da-f]{3,8}|(?:rgb|hsl)a?\((?:-?[\d.]+%?[,\s]+){2}-?[\d.]+%?\s*(?:[,/]\s*)?(?:\b\d+(?:\.\d+)?|\.\d+)?%?\)|-?(?:\d+(?:\.\d+)?|\.\d+)/giu;function Al(i){const t=i.toString(),n=[],s={color:[],number:[],var:[]},o=[];let u=0;const h=t.replace(KD,p=>(hn.test(p)?(s.color.push(u),o.push(FS),n.push(hn.parse(p))):p.startsWith(jD)?(s.var.push(u),o.push(YD),n.push(p)):(s.number.push(u),o.push(IS),n.push(parseFloat(p))),++u,Ry)).split(Ry);return{values:n,split:h,indexes:s,types:o}}function zS(i){return Al(i).values}function VS(i){const{split:t,types:n}=Al(i),s=t.length;return o=>{let u="";for(let c=0;c<s;c++)if(u+=t[c],o[c]!==void 0){const h=n[c];h===IS?u+=dl(o[c]):h===FS?u+=hn.transform(o[c]):u+=o[c]}return u}}const ZD=i=>typeof i=="number"?0:hn.test(i)?hn.getAnimatableNone(i):i;function QD(i){const t=zS(i);return VS(i)(t.map(ZD))}const as={test:WD,parse:zS,createTransformer:VS,getAnimatableNone:QD};function Pd(i,t,n){return n<0&&(n+=1),n>1&&(n-=1),n<1/6?i+(t-i)*6*n:n<1/2?t:n<2/3?i+(t-i)*(2/3-n)*6:i}function JD({hue:i,saturation:t,lightness:n,alpha:s}){i/=360,t/=100,n/=100;let o=0,u=0,c=0;if(!t)o=u=c=n;else{const h=n<.5?n*(1+t):n+t-n*t,p=2*n-h;o=Pd(p,h,i+1/3),u=Pd(p,h,i),c=Pd(p,h,i-1/3)}return{red:Math.round(o*255),green:Math.round(u*255),blue:Math.round(c*255),alpha:s}}function Pc(i,t){return n=>n>0?t:i}const Ze=(i,t,n)=>i+(t-i)*n,Nd=(i,t,n)=>{const s=i*i,o=n*(t*t-s)+s;return o<0?0:Math.sqrt(o)},$D=[Bp,Is,Gr],t2=i=>$D.find(t=>t.test(i));function Cy(i){const t=t2(i);if(!t)return!1;let n=t.parse(i);return t===Gr&&(n=JD(n)),n}const wy=(i,t)=>{const n=Cy(i),s=Cy(t);if(!n||!s)return Pc(i,t);const o={...n};return u=>(o.red=Nd(n.red,s.red,u),o.green=Nd(n.green,s.green,u),o.blue=Nd(n.blue,s.blue,u),o.alpha=Ze(n.alpha,s.alpha,u),Is.transform(o))},Ip=new Set(["none","hidden"]);function e2(i,t){return Ip.has(i)?n=>n<=0?i:t:n=>n>=1?t:i}function n2(i,t){return n=>Ze(i,t,n)}function Cm(i){return typeof i=="number"?n2:typeof i=="string"?bm(i)?Pc:hn.test(i)?wy:s2:Array.isArray(i)?HS:typeof i=="object"?hn.test(i)?wy:i2:Pc}function HS(i,t){const n=[...i],s=n.length,o=i.map((u,c)=>Cm(u)(u,t[c]));return u=>{for(let c=0;c<s;c++)n[c]=o[c](u);return n}}function i2(i,t){const n={...i,...t},s={};for(const o in n)i[o]!==void 0&&t[o]!==void 0&&(s[o]=Cm(i[o])(i[o],t[o]));return o=>{for(const u in s)n[u]=s[u](o);return n}}function a2(i,t){const n=[],s={color:0,var:0,number:0};for(let o=0;o<t.values.length;o++){const u=t.types[o],c=i.indexes[u][s[u]],h=i.values[c]??0;n[o]=h,s[u]++}return n}const s2=(i,t)=>{const n=as.createTransformer(t),s=Al(i),o=Al(t);return s.indexes.var.length===o.indexes.var.length&&s.indexes.color.length===o.indexes.color.length&&s.indexes.number.length>=o.indexes.number.length?Ip.has(i)&&!o.values.length||Ip.has(t)&&!s.values.length?e2(i,t):Bl(HS(a2(s,o),o.values),n):Pc(i,t)};function GS(i,t,n){return typeof i=="number"&&typeof t=="number"&&typeof n=="number"?Ze(i,t,n):Cm(i)(i,t)}const r2=i=>{const t=({timestamp:n})=>i(n);return{start:(n=!0)=>ke.update(t,n),stop:()=>Ma(t),now:()=>Dn.isProcessing?Dn.timestamp:Kn.now()}},kS=(i,t,n=10)=>{let s="";const o=Math.max(Math.round(t/n),2);for(let u=0;u<o;u++)s+=Math.round(i(u/(o-1))*1e4)/1e4+", ";return`linear(${s.substring(0,s.length-2)})`},Nc=2e4;function wm(i){let t=0;const n=50;let s=i.next(t);for(;!s.done&&t<Nc;)t+=n,s=i.next(t);return t>=Nc?1/0:t}function o2(i,t=100,n){const s=n({...i,keyframes:[0,t]}),o=Math.min(wm(s),Nc);return{type:"keyframes",ease:u=>s.next(o*u).value/t,duration:qi(o)}}const l2=5;function XS(i,t,n){const s=Math.max(t-l2,0);return ES(n-i(s),t-s)}const en={stiffness:100,damping:10,mass:1,velocity:0,duration:800,bounce:.3,visualDuration:.3,restSpeed:{granular:.01,default:2},restDelta:{granular:.005,default:.5},minDuration:.01,maxDuration:10,minDamping:.05,maxDamping:1},Od=.001;function u2({duration:i=en.duration,bounce:t=en.bounce,velocity:n=en.velocity,mass:s=en.mass}){let o,u,c=1-t;c=xa(en.minDamping,en.maxDamping,c),i=xa(en.minDuration,en.maxDuration,qi(i)),c<1?(o=d=>{const g=d*c,v=g*i,_=g-n,x=Fp(d,c),E=Math.exp(-v);return Od-_/x*E},u=d=>{const v=d*c*i,_=v*n+n,x=Math.pow(c,2)*Math.pow(d,2)*i,E=Math.exp(-v),A=Fp(Math.pow(d,2),c);return(-o(d)+Od>0?-1:1)*((_-x)*E)/A}):(o=d=>{const g=Math.exp(-d*i),v=(d-n)*i+1;return-Od+g*v},u=d=>{const g=Math.exp(-d*i),v=(n-d)*(i*i);return g*v});const h=5/i,p=f2(o,u,h);if(i=Xi(i),isNaN(p))return{stiffness:en.stiffness,damping:en.damping,duration:i};{const d=Math.pow(p,2)*s;return{stiffness:d,damping:c*2*Math.sqrt(s*d),duration:i}}}const c2=12;function f2(i,t,n){let s=n;for(let o=1;o<c2;o++)s=s-i(s)/t(s);return s}function Fp(i,t){return i*Math.sqrt(1-t*t)}const h2=["duration","bounce"],d2=["stiffness","damping","mass"];function Dy(i,t){return t.some(n=>i[n]!==void 0)}function p2(i){let t={velocity:en.velocity,stiffness:en.stiffness,damping:en.damping,mass:en.mass,isResolvedFromDuration:!1,...i};if(!Dy(i,d2)&&Dy(i,h2))if(i.visualDuration){const n=i.visualDuration,s=2*Math.PI/(n*1.2),o=s*s,u=2*xa(.05,1,1-(i.bounce||0))*Math.sqrt(o);t={...t,mass:en.mass,stiffness:o,damping:u}}else{const n=u2(i);t={...t,...n,mass:en.mass},t.isResolvedFromDuration=!0}return t}function Oc(i=en.visualDuration,t=en.bounce){const n=typeof i!="object"?{visualDuration:i,keyframes:[0,1],bounce:t}:i;let{restSpeed:s,restDelta:o}=n;const u=n.keyframes[0],c=n.keyframes[n.keyframes.length-1],h={done:!1,value:u},{stiffness:p,damping:d,mass:g,duration:v,velocity:_,isResolvedFromDuration:x}=p2({...n,velocity:-qi(n.velocity||0)}),E=_||0,A=d/(2*Math.sqrt(p*g)),S=c-u,y=qi(Math.sqrt(p/g)),N=Math.abs(S)<5;s||(s=N?en.restSpeed.granular:en.restSpeed.default),o||(o=N?en.restDelta.granular:en.restDelta.default);let U;if(A<1){const P=Fp(y,A);U=F=>{const z=Math.exp(-A*y*F);return c-z*((E+A*y*S)/P*Math.sin(P*F)+S*Math.cos(P*F))}}else if(A===1)U=P=>c-Math.exp(-y*P)*(S+(E+y*S)*P);else{const P=y*Math.sqrt(A*A-1);U=F=>{const z=Math.exp(-A*y*F),G=Math.min(P*F,300);return c-z*((E+A*y*S)*Math.sinh(G)+P*S*Math.cosh(G))/P}}const w={calculatedDuration:x&&v||null,next:P=>{const F=U(P);if(x)h.done=P>=v;else{let z=P===0?E:0;A<1&&(z=P===0?Xi(E):XS(U,P,F));const G=Math.abs(z)<=s,D=Math.abs(c-F)<=o;h.done=G&&D}return h.value=h.done?c:F,h},toString:()=>{const P=Math.min(wm(w),Nc),F=kS(z=>w.next(P*z).value,P,30);return P+"ms "+F},toTransition:()=>{}};return w}Oc.applyToOptions=i=>{const t=o2(i,100,Oc);return i.ease=t.ease,i.duration=Xi(t.duration),i.type="keyframes",i};function zp({keyframes:i,velocity:t=0,power:n=.8,timeConstant:s=325,bounceDamping:o=10,bounceStiffness:u=500,modifyTarget:c,min:h,max:p,restDelta:d=.5,restSpeed:g}){const v=i[0],_={done:!1,value:v},x=G=>h!==void 0&&G<h||p!==void 0&&G>p,E=G=>h===void 0?p:p===void 0||Math.abs(h-G)<Math.abs(p-G)?h:p;let A=n*t;const S=v+A,y=c===void 0?S:c(S);y!==S&&(A=y-v);const N=G=>-A*Math.exp(-G/s),U=G=>y+N(G),w=G=>{const D=N(G),C=U(G);_.done=Math.abs(D)<=d,_.value=_.done?y:C};let P,F;const z=G=>{x(_.value)&&(P=G,F=Oc({keyframes:[_.value,E(_.value)],velocity:XS(U,G,_.value),damping:o,stiffness:u,restDelta:d,restSpeed:g}))};return z(0),{calculatedDuration:null,next:G=>{let D=!1;return!F&&P===void 0&&(D=!0,w(G),z(G)),P!==void 0&&G>=P?F.next(G-P):(!D&&w(G),_)}}}function m2(i,t,n){const s=[],o=n||Sa.mix||GS,u=i.length-1;for(let c=0;c<u;c++){let h=o(i[c],i[c+1]);if(t){const p=Array.isArray(t)?t[c]||xi:t;h=Bl(p,h)}s.push(h)}return s}function qS(i,t,{clamp:n=!0,ease:s,mixer:o}={}){const u=i.length;if(ym(u===t.length),u===1)return()=>t[0];if(u===2&&t[0]===t[1])return()=>t[1];const c=i[0]===i[1];i[0]>i[u-1]&&(i=[...i].reverse(),t=[...t].reverse());const h=m2(t,s,o),p=h.length,d=g=>{if(c&&g<i[0])return t[0];let v=0;if(p>1)for(;v<i.length-2&&!(g<i[v+1]);v++);const _=Tl(i[v],i[v+1],g);return h[v](_)};return n?g=>d(xa(i[0],i[u-1],g)):d}function g2(i,t){const n=i[i.length-1];for(let s=1;s<=t;s++){const o=Tl(0,t,s);i.push(Ze(n,1,o))}}function v2(i){const t=[0];return g2(t,i.length-1),t}function _2(i,t){return i.map(n=>n*t)}function y2(i,t){return i.map(()=>t||LS).splice(0,i.length-1)}function pl({duration:i=300,keyframes:t,times:n,ease:s="easeInOut"}){const o=UD(s)?s.map(by):by(s),u={done:!1,value:t[0]},c=_2(n&&n.length===t.length?n:v2(t),i),h=qS(c,t,{ease:Array.isArray(o)?o:y2(t,o)});return{calculatedDuration:i,next:p=>(u.value=h(p),u.done=p>=i,u)}}const x2=i=>i!==null;function Dm(i,{repeat:t,repeatType:n="loop"},s,o=1){const u=i.filter(x2),h=o<0||t&&n!=="loop"&&t%2===1?0:u.length-1;return!h||s===void 0?u[h]:s}const S2={decay:zp,inertia:zp,tween:pl,keyframes:pl,spring:Oc};function WS(i){typeof i.type=="string"&&(i.type=S2[i.type])}class Um{constructor(){this.updateFinished()}get finished(){return this._finished}updateFinished(){this._finished=new Promise(t=>{this.resolve=t})}notifyFinished(){this.resolve()}then(t,n){return this.finished.then(t,n)}}const M2=i=>i/100;class Hc extends Um{constructor(t){super(),this.state="idle",this.startTime=null,this.isStopped=!1,this.currentTime=0,this.holdTime=null,this.playbackSpeed=1,this.stop=()=>{const{motionValue:n}=this.options;n&&n.updatedAt!==Kn.now()&&this.tick(Kn.now()),this.isStopped=!0,this.state!=="idle"&&(this.teardown(),this.options.onStop?.())},this.options=t,this.initAnimation(),this.play(),t.autoplay===!1&&this.pause()}initAnimation(){const{options:t}=this;WS(t);const{type:n=pl,repeat:s=0,repeatDelay:o=0,repeatType:u,velocity:c=0}=t;let{keyframes:h}=t;const p=n||pl;p!==pl&&typeof h[0]!="number"&&(this.mixKeyframes=Bl(M2,GS(h[0],h[1])),h=[0,100]);const d=p({...t,keyframes:h});u==="mirror"&&(this.mirroredGenerator=p({...t,keyframes:[...h].reverse(),velocity:-c})),d.calculatedDuration===null&&(d.calculatedDuration=wm(d));const{calculatedDuration:g}=d;this.calculatedDuration=g,this.resolvedDuration=g+o,this.totalDuration=this.resolvedDuration*(s+1)-o,this.generator=d}updateTime(t){const n=Math.round(t-this.startTime)*this.playbackSpeed;this.holdTime!==null?this.currentTime=this.holdTime:this.currentTime=n}tick(t,n=!1){const{generator:s,totalDuration:o,mixKeyframes:u,mirroredGenerator:c,resolvedDuration:h,calculatedDuration:p}=this;if(this.startTime===null)return s.next(0);const{delay:d=0,keyframes:g,repeat:v,repeatType:_,repeatDelay:x,type:E,onUpdate:A,finalKeyframe:S}=this.options;this.speed>0?this.startTime=Math.min(this.startTime,t):this.speed<0&&(this.startTime=Math.min(t-o/this.speed,this.startTime)),n?this.currentTime=t:this.updateTime(t);const y=this.currentTime-d*(this.playbackSpeed>=0?1:-1),N=this.playbackSpeed>=0?y<0:y>o;this.currentTime=Math.max(y,0),this.state==="finished"&&this.holdTime===null&&(this.currentTime=o);let U=this.currentTime,w=s;if(v){const G=Math.min(this.currentTime,o)/h;let D=Math.floor(G),C=G%1;!C&&G>=1&&(C=1),C===1&&D--,D=Math.min(D,v+1),!!(D%2)&&(_==="reverse"?(C=1-C,x&&(C-=x/h)):_==="mirror"&&(w=c)),U=xa(0,1,C)*h}const P=N?{done:!1,value:g[0]}:w.next(U);u&&(P.value=u(P.value));let{done:F}=P;!N&&p!==null&&(F=this.playbackSpeed>=0?this.currentTime>=o:this.currentTime<=0);const z=this.holdTime===null&&(this.state==="finished"||this.state==="running"&&F);return z&&E!==zp&&(P.value=Dm(g,this.options,S,this.speed)),A&&A(P.value),z&&this.finish(),P}then(t,n){return this.finished.then(t,n)}get duration(){return qi(this.calculatedDuration)}get time(){return qi(this.currentTime)}set time(t){t=Xi(t),this.currentTime=t,this.startTime===null||this.holdTime!==null||this.playbackSpeed===0?this.holdTime=t:this.driver&&(this.startTime=this.driver.now()-t/this.playbackSpeed),this.driver?.start(!1)}get speed(){return this.playbackSpeed}set speed(t){this.updateTime(Kn.now());const n=this.playbackSpeed!==t;this.playbackSpeed=t,n&&(this.time=qi(this.currentTime))}play(){if(this.isStopped)return;const{driver:t=r2,startTime:n}=this.options;this.driver||(this.driver=t(o=>this.tick(o))),this.options.onPlay?.();const s=this.driver.now();this.state==="finished"?(this.updateFinished(),this.startTime=s):this.holdTime!==null?this.startTime=s-this.holdTime:this.startTime||(this.startTime=n??s),this.state==="finished"&&this.speed<0&&(this.startTime+=this.calculatedDuration),this.holdTime=null,this.state="running",this.driver.start()}pause(){this.state="paused",this.updateTime(Kn.now()),this.holdTime=this.currentTime}complete(){this.state!=="running"&&this.play(),this.state="finished",this.holdTime=null}finish(){this.notifyFinished(),this.teardown(),this.state="finished",this.options.onComplete?.()}cancel(){this.holdTime=null,this.startTime=0,this.tick(0),this.teardown(),this.options.onCancel?.()}teardown(){this.state="idle",this.stopDriver(),this.startTime=this.holdTime=null}stopDriver(){this.driver&&(this.driver.stop(),this.driver=void 0)}sample(t){return this.startTime=0,this.tick(t,!0)}attachTimeline(t){return this.options.allowFlatten&&(this.options.type="keyframes",this.options.ease="linear",this.initAnimation()),this.driver?.stop(),t.observe(this)}}function E2(i){for(let t=1;t<i.length;t++)i[t]??(i[t]=i[t-1])}const Fs=i=>i*180/Math.PI,Vp=i=>{const t=Fs(Math.atan2(i[1],i[0]));return Hp(t)},T2={x:4,y:5,translateX:4,translateY:5,scaleX:0,scaleY:3,scale:i=>(Math.abs(i[0])+Math.abs(i[3]))/2,rotate:Vp,rotateZ:Vp,skewX:i=>Fs(Math.atan(i[1])),skewY:i=>Fs(Math.atan(i[2])),skew:i=>(Math.abs(i[1])+Math.abs(i[2]))/2},Hp=i=>(i=i%360,i<0&&(i+=360),i),Uy=Vp,Ly=i=>Math.sqrt(i[0]*i[0]+i[1]*i[1]),Py=i=>Math.sqrt(i[4]*i[4]+i[5]*i[5]),b2={x:12,y:13,z:14,translateX:12,translateY:13,translateZ:14,scaleX:Ly,scaleY:Py,scale:i=>(Ly(i)+Py(i))/2,rotateX:i=>Hp(Fs(Math.atan2(i[6],i[5]))),rotateY:i=>Hp(Fs(Math.atan2(-i[2],i[0]))),rotateZ:Uy,rotate:Uy,skewX:i=>Fs(Math.atan(i[4])),skewY:i=>Fs(Math.atan(i[1])),skew:i=>(Math.abs(i[1])+Math.abs(i[4]))/2};function Gp(i){return i.includes("scale")?1:0}function kp(i,t){if(!i||i==="none")return Gp(t);const n=i.match(/^matrix3d\(([-\d.e\s,]+)\)$/u);let s,o;if(n)s=b2,o=n;else{const h=i.match(/^matrix\(([-\d.e\s,]+)\)$/u);s=T2,o=h}if(!o)return Gp(t);const u=s[t],c=o[1].split(",").map(R2);return typeof u=="function"?u(c):c[u]}const A2=(i,t)=>{const{transform:n="none"}=getComputedStyle(i);return kp(n,t)};function R2(i){return parseFloat(i.trim())}const ro=["transformPerspective","x","y","z","translateX","translateY","translateZ","scale","scaleX","scaleY","rotate","rotateX","rotateY","rotateZ","skew","skewX","skewY"],oo=new Set(ro),Ny=i=>i===so||i===ae,C2=new Set(["x","y","z"]),w2=ro.filter(i=>!C2.has(i));function D2(i){const t=[];return w2.forEach(n=>{const s=i.getValue(n);s!==void 0&&(t.push([n,s.get()]),s.set(n.startsWith("scale")?1:0))}),t}const Vs={width:({x:i},{paddingLeft:t="0",paddingRight:n="0"})=>i.max-i.min-parseFloat(t)-parseFloat(n),height:({y:i},{paddingTop:t="0",paddingBottom:n="0"})=>i.max-i.min-parseFloat(t)-parseFloat(n),top:(i,{top:t})=>parseFloat(t),left:(i,{left:t})=>parseFloat(t),bottom:({y:i},{top:t})=>parseFloat(t)+(i.max-i.min),right:({x:i},{left:t})=>parseFloat(t)+(i.max-i.min),x:(i,{transform:t})=>kp(t,"x"),y:(i,{transform:t})=>kp(t,"y")};Vs.translateX=Vs.x;Vs.translateY=Vs.y;const Hs=new Set;let Xp=!1,qp=!1,Wp=!1;function YS(){if(qp){const i=Array.from(Hs).filter(s=>s.needsMeasurement),t=new Set(i.map(s=>s.element)),n=new Map;t.forEach(s=>{const o=D2(s);o.length&&(n.set(s,o),s.render())}),i.forEach(s=>s.measureInitialState()),t.forEach(s=>{s.render();const o=n.get(s);o&&o.forEach(([u,c])=>{s.getValue(u)?.set(c)})}),i.forEach(s=>s.measureEndState()),i.forEach(s=>{s.suspendedScrollY!==void 0&&window.scrollTo(0,s.suspendedScrollY)})}qp=!1,Xp=!1,Hs.forEach(i=>i.complete(Wp)),Hs.clear()}function jS(){Hs.forEach(i=>{i.readKeyframes(),i.needsMeasurement&&(qp=!0)})}function U2(){Wp=!0,jS(),YS(),Wp=!1}class Lm{constructor(t,n,s,o,u,c=!1){this.state="pending",this.isAsync=!1,this.needsMeasurement=!1,this.unresolvedKeyframes=[...t],this.onComplete=n,this.name=s,this.motionValue=o,this.element=u,this.isAsync=c}scheduleResolve(){this.state="scheduled",this.isAsync?(Hs.add(this),Xp||(Xp=!0,ke.read(jS),ke.resolveKeyframes(YS))):(this.readKeyframes(),this.complete())}readKeyframes(){const{unresolvedKeyframes:t,name:n,element:s,motionValue:o}=this;if(t[0]===null){const u=o?.get(),c=t[t.length-1];if(u!==void 0)t[0]=u;else if(s&&n){const h=s.readValue(n,c);h!=null&&(t[0]=h)}t[0]===void 0&&(t[0]=c),o&&u===void 0&&o.set(t[0])}E2(t)}setFinalKeyframe(){}measureInitialState(){}renderEndStyles(){}measureEndState(){}complete(t=!1){this.state="complete",this.onComplete(this.unresolvedKeyframes,this.finalKeyframe,t),Hs.delete(this)}cancel(){this.state==="scheduled"&&(Hs.delete(this),this.state="pending")}resume(){this.state==="pending"&&this.scheduleResolve()}}const L2=i=>i.startsWith("--");function P2(i,t,n){L2(t)?i.style.setProperty(t,n):i.style[t]=n}const N2=xm(()=>window.ScrollTimeline!==void 0),O2={};function B2(i,t){const n=xm(i);return()=>O2[t]??n()}const KS=B2(()=>{try{document.createElement("div").animate({opacity:0},{easing:"linear(0, 1)"})}catch{return!1}return!0},"linearEasing"),hl=([i,t,n,s])=>`cubic-bezier(${i}, ${t}, ${n}, ${s})`,Oy={linear:"linear",ease:"ease",easeIn:"ease-in",easeOut:"ease-out",easeInOut:"ease-in-out",circIn:hl([0,.65,.55,1]),circOut:hl([.55,0,1,.45]),backIn:hl([.31,.01,.66,-.59]),backOut:hl([.33,1.53,.69,.99])};function ZS(i,t){if(i)return typeof i=="function"?KS()?kS(i,t):"ease-out":PS(i)?hl(i):Array.isArray(i)?i.map(n=>ZS(n,t)||Oy.easeOut):Oy[i]}function I2(i,t,n,{delay:s=0,duration:o=300,repeat:u=0,repeatType:c="loop",ease:h="easeOut",times:p}={},d=void 0){const g={[t]:n};p&&(g.offset=p);const v=ZS(h,o);Array.isArray(v)&&(g.easing=v);const _={delay:s,duration:o,easing:Array.isArray(v)?"linear":v,fill:"both",iterations:u+1,direction:c==="reverse"?"alternate":"normal"};return d&&(_.pseudoElement=d),i.animate(g,_)}function QS(i){return typeof i=="function"&&"applyToOptions"in i}function F2({type:i,...t}){return QS(i)&&KS()?i.applyToOptions(t):(t.duration??(t.duration=300),t.ease??(t.ease="easeOut"),t)}class z2 extends Um{constructor(t){if(super(),this.finishedTime=null,this.isStopped=!1,!t)return;const{element:n,name:s,keyframes:o,pseudoElement:u,allowFlatten:c=!1,finalKeyframe:h,onComplete:p}=t;this.isPseudoElement=!!u,this.allowFlatten=c,this.options=t,ym(typeof t.type!="string");const d=F2(t);this.animation=I2(n,s,o,d,u),d.autoplay===!1&&this.animation.pause(),this.animation.onfinish=()=>{if(this.finishedTime=this.time,!u){const g=Dm(o,this.options,h,this.speed);this.updateMotionValue?this.updateMotionValue(g):P2(n,s,g),this.animation.cancel()}p?.(),this.notifyFinished()}}play(){this.isStopped||(this.animation.play(),this.state==="finished"&&this.updateFinished())}pause(){this.animation.pause()}complete(){this.animation.finish?.()}cancel(){try{this.animation.cancel()}catch{}}stop(){if(this.isStopped)return;this.isStopped=!0;const{state:t}=this;t==="idle"||t==="finished"||(this.updateMotionValue?this.updateMotionValue():this.commitStyles(),this.isPseudoElement||this.cancel())}commitStyles(){this.isPseudoElement||this.animation.commitStyles?.()}get duration(){const t=this.animation.effect?.getComputedTiming?.().duration||0;return qi(Number(t))}get time(){return qi(Number(this.animation.currentTime)||0)}set time(t){this.finishedTime=null,this.animation.currentTime=Xi(t)}get speed(){return this.animation.playbackRate}set speed(t){t<0&&(this.finishedTime=null),this.animation.playbackRate=t}get state(){return this.finishedTime!==null?"finished":this.animation.playState}get startTime(){return Number(this.animation.startTime)}set startTime(t){this.animation.startTime=t}attachTimeline({timeline:t,observe:n}){return this.allowFlatten&&this.animation.effect?.updateTiming({easing:"linear"}),this.animation.onfinish=null,t&&N2()?(this.animation.timeline=t,xi):n(this)}}const JS={anticipate:wS,backInOut:CS,circInOut:US};function V2(i){return i in JS}function H2(i){typeof i.ease=="string"&&V2(i.ease)&&(i.ease=JS[i.ease])}const By=10;class G2 extends z2{constructor(t){H2(t),WS(t),super(t),t.startTime&&(this.startTime=t.startTime),this.options=t}updateMotionValue(t){const{motionValue:n,onUpdate:s,onComplete:o,element:u,...c}=this.options;if(!n)return;if(t!==void 0){n.set(t);return}const h=new Hc({...c,autoplay:!1}),p=Xi(this.finishedTime??this.time);n.setWithVelocity(h.sample(p-By).value,h.sample(p).value,By),h.stop()}}const Iy=(i,t)=>t==="zIndex"?!1:!!(typeof i=="number"||Array.isArray(i)||typeof i=="string"&&(as.test(i)||i==="0")&&!i.startsWith("url("));function k2(i){const t=i[0];if(i.length===1)return!0;for(let n=0;n<i.length;n++)if(i[n]!==t)return!0}function X2(i,t,n,s){const o=i[0];if(o===null)return!1;if(t==="display"||t==="visibility")return!0;const u=i[i.length-1],c=Iy(o,t),h=Iy(u,t);return!c||!h?!1:k2(i)||(n==="spring"||QS(n))&&s}function Yp(i){i.duration=0,i.type}const q2=new Set(["opacity","clipPath","filter","transform"]),W2=xm(()=>Object.hasOwnProperty.call(Element.prototype,"animate"));function Y2(i){const{motionValue:t,name:n,repeatDelay:s,repeatType:o,damping:u,type:c}=i;if(!(t?.owner?.current instanceof HTMLElement))return!1;const{onUpdate:p,transformTemplate:d}=t.owner.getProps();return W2()&&n&&q2.has(n)&&(n!=="transform"||!d)&&!p&&!s&&o!=="mirror"&&u!==0&&c!=="inertia"}const j2=40;class K2 extends Um{constructor({autoplay:t=!0,delay:n=0,type:s="keyframes",repeat:o=0,repeatDelay:u=0,repeatType:c="loop",keyframes:h,name:p,motionValue:d,element:g,...v}){super(),this.stop=()=>{this._animation&&(this._animation.stop(),this.stopTimeline?.()),this.keyframeResolver?.cancel()},this.createdAt=Kn.now();const _={autoplay:t,delay:n,type:s,repeat:o,repeatDelay:u,repeatType:c,name:p,motionValue:d,element:g,...v},x=g?.KeyframeResolver||Lm;this.keyframeResolver=new x(h,(E,A,S)=>this.onKeyframesResolved(E,A,_,!S),p,d,g),this.keyframeResolver?.scheduleResolve()}onKeyframesResolved(t,n,s,o){this.keyframeResolver=void 0;const{name:u,type:c,velocity:h,delay:p,isHandoff:d,onUpdate:g}=s;this.resolvedAt=Kn.now(),X2(t,u,c,h)||((Sa.instantAnimations||!p)&&g?.(Dm(t,s,n)),t[0]=t[t.length-1],Yp(s),s.repeat=0);const _={startTime:o?this.resolvedAt?this.resolvedAt-this.createdAt>j2?this.resolvedAt:this.createdAt:this.createdAt:void 0,finalKeyframe:n,...s,keyframes:t},x=!d&&Y2(_)?new G2({..._,element:_.motionValue.owner.current}):new Hc(_);x.finished.then(()=>this.notifyFinished()).catch(xi),this.pendingTimeline&&(this.stopTimeline=x.attachTimeline(this.pendingTimeline),this.pendingTimeline=void 0),this._animation=x}get finished(){return this._animation?this.animation.finished:this._finished}then(t,n){return this.finished.finally(t).then(()=>{})}get animation(){return this._animation||(this.keyframeResolver?.resume(),U2()),this._animation}get duration(){return this.animation.duration}get time(){return this.animation.time}set time(t){this.animation.time=t}get speed(){return this.animation.speed}get state(){return this.animation.state}set speed(t){this.animation.speed=t}get startTime(){return this.animation.startTime}attachTimeline(t){return this._animation?this.stopTimeline=this.animation.attachTimeline(t):this.pendingTimeline=t,()=>this.stop()}play(){this.animation.play()}pause(){this.animation.pause()}complete(){this.animation.complete()}cancel(){this._animation&&this.animation.cancel(),this.keyframeResolver?.cancel()}}const Z2=/^var\(--(?:([\w-]+)|([\w-]+), ?([a-zA-Z\d ()%#.,-]+))\)/u;function Q2(i){const t=Z2.exec(i);if(!t)return[,];const[,n,s,o]=t;return[`--${n??s}`,o]}function $S(i,t,n=1){const[s,o]=Q2(i);if(!s)return;const u=window.getComputedStyle(t).getPropertyValue(s);if(u){const c=u.trim();return xS(c)?parseFloat(c):c}return bm(o)?$S(o,t,n+1):o}function Pm(i,t){return i?.[t]??i?.default??i}const tM=new Set(["width","height","top","left","right","bottom",...ro]),J2={test:i=>i==="auto",parse:i=>i},eM=i=>t=>t.test(i),nM=[so,ae,Wi,$a,XD,kD,J2],Fy=i=>nM.find(eM(i));function $2(i){return typeof i=="number"?i===0:i!==null?i==="none"||i==="0"||MS(i):!0}const tU=new Set(["brightness","contrast","saturate","opacity"]);function eU(i){const[t,n]=i.slice(0,-1).split("(");if(t==="drop-shadow")return i;const[s]=n.match(Am)||[];if(!s)return i;const o=n.replace(s,"");let u=tU.has(t)?1:0;return s!==n&&(u*=100),t+"("+u+o+")"}const nU=/\b([a-z-]*)\(.*?\)/gu,jp={...as,getAnimatableNone:i=>{const t=i.match(nU);return t?t.map(eU).join(" "):i}},zy={...so,transform:Math.round},iU={rotate:$a,rotateX:$a,rotateY:$a,rotateZ:$a,scale:_c,scaleX:_c,scaleY:_c,scaleZ:_c,skew:$a,skewX:$a,skewY:$a,distance:ae,translateX:ae,translateY:ae,translateZ:ae,x:ae,y:ae,z:ae,perspective:ae,transformPerspective:ae,opacity:bl,originX:Ay,originY:Ay,originZ:ae},Nm={borderWidth:ae,borderTopWidth:ae,borderRightWidth:ae,borderBottomWidth:ae,borderLeftWidth:ae,borderRadius:ae,radius:ae,borderTopLeftRadius:ae,borderTopRightRadius:ae,borderBottomRightRadius:ae,borderBottomLeftRadius:ae,width:ae,maxWidth:ae,height:ae,maxHeight:ae,top:ae,right:ae,bottom:ae,left:ae,padding:ae,paddingTop:ae,paddingRight:ae,paddingBottom:ae,paddingLeft:ae,margin:ae,marginTop:ae,marginRight:ae,marginBottom:ae,marginLeft:ae,backgroundPositionX:ae,backgroundPositionY:ae,...iU,zIndex:zy,fillOpacity:bl,strokeOpacity:bl,numOctaves:zy},aU={...Nm,color:hn,backgroundColor:hn,outlineColor:hn,fill:hn,stroke:hn,borderColor:hn,borderTopColor:hn,borderRightColor:hn,borderBottomColor:hn,borderLeftColor:hn,filter:jp,WebkitFilter:jp},iM=i=>aU[i];function aM(i,t){let n=iM(i);return n!==jp&&(n=as),n.getAnimatableNone?n.getAnimatableNone(t):void 0}const sU=new Set(["auto","none","0"]);function rU(i,t,n){let s=0,o;for(;s<i.length&&!o;){const u=i[s];typeof u=="string"&&!sU.has(u)&&Al(u).values.length&&(o=i[s]),s++}if(o&&n)for(const u of t)i[u]=aM(n,o)}class oU extends Lm{constructor(t,n,s,o,u){super(t,n,s,o,u,!0)}readKeyframes(){const{unresolvedKeyframes:t,element:n,name:s}=this;if(!n||!n.current)return;super.readKeyframes();for(let p=0;p<t.length;p++){let d=t[p];if(typeof d=="string"&&(d=d.trim(),bm(d))){const g=$S(d,n.current);g!==void 0&&(t[p]=g),p===t.length-1&&(this.finalKeyframe=d)}}if(this.resolveNoneKeyframes(),!tM.has(s)||t.length!==2)return;const[o,u]=t,c=Fy(o),h=Fy(u);if(c!==h)if(Ny(c)&&Ny(h))for(let p=0;p<t.length;p++){const d=t[p];typeof d=="string"&&(t[p]=parseFloat(d))}else Vs[s]&&(this.needsMeasurement=!0)}resolveNoneKeyframes(){const{unresolvedKeyframes:t,name:n}=this,s=[];for(let o=0;o<t.length;o++)(t[o]===null||$2(t[o]))&&s.push(o);s.length&&rU(t,s,n)}measureInitialState(){const{element:t,unresolvedKeyframes:n,name:s}=this;if(!t||!t.current)return;s==="height"&&(this.suspendedScrollY=window.pageYOffset),this.measuredOrigin=Vs[s](t.measureViewportBox(),window.getComputedStyle(t.current)),n[0]=this.measuredOrigin;const o=n[n.length-1];o!==void 0&&t.getValue(s,o).jump(o,!1)}measureEndState(){const{element:t,name:n,unresolvedKeyframes:s}=this;if(!t||!t.current)return;const o=t.getValue(n);o&&o.jump(this.measuredOrigin,!1);const u=s.length-1,c=s[u];s[u]=Vs[n](t.measureViewportBox(),window.getComputedStyle(t.current)),c!==null&&this.finalKeyframe===void 0&&(this.finalKeyframe=c),this.removedTransforms?.length&&this.removedTransforms.forEach(([h,p])=>{t.getValue(h).set(p)}),this.resolveNoneKeyframes()}}function lU(i,t,n){if(i instanceof EventTarget)return[i];if(typeof i=="string"){let s=document;const o=n?.[i]??s.querySelectorAll(i);return o?Array.from(o):[]}return Array.from(i)}const sM=(i,t)=>t&&typeof i=="number"?t.transform(i):i;function uU(i){return SS(i)&&"offsetHeight"in i}const Vy=30,cU=i=>!isNaN(parseFloat(i)),ml={current:void 0};class fU{constructor(t,n={}){this.canTrackVelocity=null,this.events={},this.updateAndNotify=s=>{const o=Kn.now();if(this.updatedAt!==o&&this.setPrevFrameValue(),this.prev=this.current,this.setCurrent(s),this.current!==this.prev&&(this.events.change?.notify(this.current),this.dependents))for(const u of this.dependents)u.dirty()},this.hasAnimated=!1,this.setCurrent(t),this.owner=n.owner}setCurrent(t){this.current=t,this.updatedAt=Kn.now(),this.canTrackVelocity===null&&t!==void 0&&(this.canTrackVelocity=cU(this.current))}setPrevFrameValue(t=this.current){this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt}onChange(t){return this.on("change",t)}on(t,n){this.events[t]||(this.events[t]=new Sm);const s=this.events[t].add(n);return t==="change"?()=>{s(),ke.read(()=>{this.events.change.getSize()||this.stop()})}:s}clearListeners(){for(const t in this.events)this.events[t].clear()}attach(t,n){this.passiveEffect=t,this.stopPassiveEffect=n}set(t){this.passiveEffect?this.passiveEffect(t,this.updateAndNotify):this.updateAndNotify(t)}setWithVelocity(t,n,s){this.set(n),this.prev=void 0,this.prevFrameValue=t,this.prevUpdatedAt=this.updatedAt-s}jump(t,n=!0){this.updateAndNotify(t),this.prev=t,this.prevUpdatedAt=this.prevFrameValue=void 0,n&&this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}dirty(){this.events.change?.notify(this.current)}addDependent(t){this.dependents||(this.dependents=new Set),this.dependents.add(t)}removeDependent(t){this.dependents&&this.dependents.delete(t)}get(){return ml.current&&ml.current.push(this),this.current}getPrevious(){return this.prev}getVelocity(){const t=Kn.now();if(!this.canTrackVelocity||this.prevFrameValue===void 0||t-this.updatedAt>Vy)return 0;const n=Math.min(this.updatedAt-this.prevUpdatedAt,Vy);return ES(parseFloat(this.current)-parseFloat(this.prevFrameValue),n)}start(t){return this.stop(),new Promise(n=>{this.hasAnimated=!0,this.animation=t(n),this.events.animationStart&&this.events.animationStart.notify()}).then(()=>{this.events.animationComplete&&this.events.animationComplete.notify(),this.clearAnimation()})}stop(){this.animation&&(this.animation.stop(),this.events.animationCancel&&this.events.animationCancel.notify()),this.clearAnimation()}isAnimating(){return!!this.animation}clearAnimation(){delete this.animation}destroy(){this.dependents?.clear(),this.events.destroy?.notify(),this.clearListeners(),this.stop(),this.stopPassiveEffect&&this.stopPassiveEffect()}}function Xs(i,t){return new fU(i,t)}const{schedule:Om}=NS(queueMicrotask,!1),wi={x:!1,y:!1};function rM(){return wi.x||wi.y}function hU(i){return i==="x"||i==="y"?wi[i]?null:(wi[i]=!0,()=>{wi[i]=!1}):wi.x||wi.y?null:(wi.x=wi.y=!0,()=>{wi.x=wi.y=!1})}function oM(i,t){const n=lU(i),s=new AbortController,o={passive:!0,...t,signal:s.signal};return[n,o,()=>s.abort()]}function Hy(i){return!(i.pointerType==="touch"||rM())}function dU(i,t,n={}){const[s,o,u]=oM(i,n),c=h=>{if(!Hy(h))return;const{target:p}=h,d=t(p,h);if(typeof d!="function"||!p)return;const g=v=>{Hy(v)&&(d(v),p.removeEventListener("pointerleave",g))};p.addEventListener("pointerleave",g,o)};return s.forEach(h=>{h.addEventListener("pointerenter",c,o)}),u}const lM=(i,t)=>t?i===t?!0:lM(i,t.parentElement):!1,Bm=i=>i.pointerType==="mouse"?typeof i.button!="number"||i.button<=0:i.isPrimary!==!1,pU=new Set(["BUTTON","INPUT","SELECT","TEXTAREA","A"]);function mU(i){return pU.has(i.tagName)||i.tabIndex!==-1}const Rc=new WeakSet;function Gy(i){return t=>{t.key==="Enter"&&i(t)}}function Bd(i,t){i.dispatchEvent(new PointerEvent("pointer"+t,{isPrimary:!0,bubbles:!0}))}const gU=(i,t)=>{const n=i.currentTarget;if(!n)return;const s=Gy(()=>{if(Rc.has(n))return;Bd(n,"down");const o=Gy(()=>{Bd(n,"up")}),u=()=>Bd(n,"cancel");n.addEventListener("keyup",o,t),n.addEventListener("blur",u,t)});n.addEventListener("keydown",s,t),n.addEventListener("blur",()=>n.removeEventListener("keydown",s),t)};function ky(i){return Bm(i)&&!rM()}function vU(i,t,n={}){const[s,o,u]=oM(i,n),c=h=>{const p=h.currentTarget;if(!ky(h))return;Rc.add(p);const d=t(p,h),g=(x,E)=>{window.removeEventListener("pointerup",v),window.removeEventListener("pointercancel",_),Rc.has(p)&&Rc.delete(p),ky(x)&&typeof d=="function"&&d(x,{success:E})},v=x=>{g(x,p===window||p===document||n.useGlobalTarget||lM(p,x.target))},_=x=>{g(x,!1)};window.addEventListener("pointerup",v,o),window.addEventListener("pointercancel",_,o)};return s.forEach(h=>{(n.useGlobalTarget?window:h).addEventListener("pointerdown",c,o),uU(h)&&(h.addEventListener("focus",d=>gU(d,o)),!mU(h)&&!h.hasAttribute("tabindex")&&(h.tabIndex=0))}),u}function uM(i){return SS(i)&&"ownerSVGElement"in i}function _U(i){return uM(i)&&i.tagName==="svg"}function yU(...i){const t=!Array.isArray(i[0]),n=t?0:-1,s=i[0+n],o=i[1+n],u=i[2+n],c=i[3+n],h=qS(o,u,c);return t?h(s):h}const bn=i=>!!(i&&i.getVelocity);function xU(i,t,n){const s=i.get();let o=null,u=s,c;const h=typeof s=="string"?s.replace(/[\d.-]/g,""):void 0,p=()=>{o&&(o.stop(),o=null)},d=()=>{p(),o=new Hc({keyframes:[qy(i.get()),qy(u)],velocity:i.getVelocity(),type:"spring",restDelta:.001,restSpeed:.01,...n,onUpdate:c})};if(i.attach((g,v)=>(u=g,c=_=>v(Xy(_,h)),ke.postRender(d),i.get()),p),bn(t)){const g=t.on("change",_=>i.set(Xy(_,h))),v=i.on("destroy",g);return()=>{g(),v()}}return p}function Xy(i,t){return t?i+t:i}function qy(i){return typeof i=="number"?i:parseFloat(i)}const SU=[...nM,hn,as],MU=i=>SU.find(eM(i)),Gc=Ft.createContext({transformPagePoint:i=>i,isStatic:!1,reducedMotion:"never"});function EU(i=!0){const t=Ft.useContext(gm);if(t===null)return[!0,null];const{isPresent:n,onExitComplete:s,register:o}=t,u=Ft.useId();Ft.useEffect(()=>{if(i)return o(u)},[i]);const c=Ft.useCallback(()=>i&&s&&s(u),[u,s,i]);return!n&&s?[!1,c]:[!0]}const cM=Ft.createContext({strict:!1}),Wy={animation:["animate","variants","whileHover","whileTap","exit","whileInView","whileFocus","whileDrag"],exit:["exit"],drag:["drag","dragControls"],focus:["whileFocus"],hover:["whileHover","onHoverStart","onHoverEnd"],tap:["whileTap","onTap","onTapStart","onTapCancel"],pan:["onPan","onPanStart","onPanSessionStart","onPanEnd"],inView:["whileInView","onViewportEnter","onViewportLeave"],layout:["layout","layoutId"]},no={};for(const i in Wy)no[i]={isEnabled:t=>Wy[i].some(n=>!!t[n])};function TU(i){for(const t in i)no[t]={...no[t],...i[t]}}const bU=new Set(["animate","exit","variants","initial","style","values","variants","transition","transformTemplate","custom","inherit","onBeforeLayoutMeasure","onAnimationStart","onAnimationComplete","onUpdate","onDragStart","onDrag","onDragEnd","onMeasureDragConstraints","onDirectionLock","onDragTransitionEnd","_dragX","_dragY","onHoverStart","onHoverEnd","onViewportEnter","onViewportLeave","globalTapTarget","ignoreStrict","viewport"]);function Bc(i){return i.startsWith("while")||i.startsWith("drag")&&i!=="draggable"||i.startsWith("layout")||i.startsWith("onTap")||i.startsWith("onPan")||i.startsWith("onLayout")||bU.has(i)}let fM=i=>!Bc(i);function AU(i){typeof i=="function"&&(fM=t=>t.startsWith("on")?!Bc(t):i(t))}try{AU(require("@emotion/is-prop-valid").default)}catch{}function RU(i,t,n){const s={};for(const o in i)o==="values"&&typeof i.values=="object"||(fM(o)||n===!0&&Bc(o)||!t&&!Bc(o)||i.draggable&&o.startsWith("onDrag"))&&(s[o]=i[o]);return s}const kc=Ft.createContext({});function Xc(i){return i!==null&&typeof i=="object"&&typeof i.start=="function"}function Rl(i){return typeof i=="string"||Array.isArray(i)}const Im=["animate","whileInView","whileFocus","whileHover","whileTap","whileDrag","exit"],Fm=["initial",...Im];function qc(i){return Xc(i.animate)||Fm.some(t=>Rl(i[t]))}function hM(i){return!!(qc(i)||i.variants)}function CU(i,t){if(qc(i)){const{initial:n,animate:s}=i;return{initial:n===!1||Rl(n)?n:void 0,animate:Rl(s)?s:void 0}}return i.inherit!==!1?t:{}}function wU(i){const{initial:t,animate:n}=CU(i,Ft.useContext(kc));return Ft.useMemo(()=>({initial:t,animate:n}),[Yy(t),Yy(n)])}function Yy(i){return Array.isArray(i)?i.join(" "):i}const Cl={};function DU(i){for(const t in i)Cl[t]=i[t],Tm(t)&&(Cl[t].isCSSVariable=!0)}function dM(i,{layout:t,layoutId:n}){return oo.has(i)||i.startsWith("origin")||(t||n!==void 0)&&(!!Cl[i]||i==="opacity")}const UU={x:"translateX",y:"translateY",z:"translateZ",transformPerspective:"perspective"},LU=ro.length;function PU(i,t,n){let s="",o=!0;for(let u=0;u<LU;u++){const c=ro[u],h=i[c];if(h===void 0)continue;let p=!0;if(typeof h=="number"?p=h===(c.startsWith("scale")?1:0):p=parseFloat(h)===0,!p||n){const d=sM(h,Nm[c]);if(!p){o=!1;const g=UU[c]||c;s+=`${g}(${d}) `}n&&(t[c]=d)}}return s=s.trim(),n?s=n(t,o?"":s):o&&(s="none"),s}function zm(i,t,n){const{style:s,vars:o,transformOrigin:u}=i;let c=!1,h=!1;for(const p in t){const d=t[p];if(oo.has(p)){c=!0;continue}else if(Tm(p)){o[p]=d;continue}else{const g=sM(d,Nm[p]);p.startsWith("origin")?(h=!0,u[p]=g):s[p]=g}}if(t.transform||(c||n?s.transform=PU(t,i.transform,n):s.transform&&(s.transform="none")),h){const{originX:p="50%",originY:d="50%",originZ:g=0}=u;s.transformOrigin=`${p} ${d} ${g}`}}const Vm=()=>({style:{},transform:{},transformOrigin:{},vars:{}});function pM(i,t,n){for(const s in t)!bn(t[s])&&!dM(s,n)&&(i[s]=t[s])}function NU({transformTemplate:i},t){return Ft.useMemo(()=>{const n=Vm();return zm(n,t,i),Object.assign({},n.vars,n.style)},[t])}function OU(i,t){const n=i.style||{},s={};return pM(s,n,i),Object.assign(s,NU(i,t)),s}function BU(i,t){const n={},s=OU(i,t);return i.drag&&i.dragListener!==!1&&(n.draggable=!1,s.userSelect=s.WebkitUserSelect=s.WebkitTouchCallout="none",s.touchAction=i.drag===!0?"none":`pan-${i.drag==="x"?"y":"x"}`),i.tabIndex===void 0&&(i.onTap||i.onTapStart||i.whileTap)&&(n.tabIndex=0),n.style=s,n}const IU={offset:"stroke-dashoffset",array:"stroke-dasharray"},FU={offset:"strokeDashoffset",array:"strokeDasharray"};function zU(i,t,n=1,s=0,o=!0){i.pathLength=1;const u=o?IU:FU;i[u.offset]=ae.transform(-s);const c=ae.transform(t),h=ae.transform(n);i[u.array]=`${c} ${h}`}function mM(i,{attrX:t,attrY:n,attrScale:s,pathLength:o,pathSpacing:u=1,pathOffset:c=0,...h},p,d,g){if(zm(i,h,d),p){i.style.viewBox&&(i.attrs.viewBox=i.style.viewBox);return}i.attrs=i.style,i.style={};const{attrs:v,style:_}=i;v.transform&&(_.transform=v.transform,delete v.transform),(_.transform||v.transformOrigin)&&(_.transformOrigin=v.transformOrigin??"50% 50%",delete v.transformOrigin),_.transform&&(_.transformBox=g?.transformBox??"fill-box",delete v.transformBox),t!==void 0&&(v.x=t),n!==void 0&&(v.y=n),s!==void 0&&(v.scale=s),o!==void 0&&zU(v,o,u,c,!1)}const gM=()=>({...Vm(),attrs:{}}),vM=i=>typeof i=="string"&&i.toLowerCase()==="svg";function VU(i,t,n,s){const o=Ft.useMemo(()=>{const u=gM();return mM(u,t,vM(s),i.transformTemplate,i.style),{...u.attrs,style:{...u.style}}},[t]);if(i.style){const u={};pM(u,i.style,i),o.style={...u,...o.style}}return o}const HU=["animate","circle","defs","desc","ellipse","g","image","line","filter","marker","mask","metadata","path","pattern","polygon","polyline","rect","stop","switch","symbol","svg","text","tspan","use","view"];function Hm(i){return typeof i!="string"||i.includes("-")?!1:!!(HU.indexOf(i)>-1||/[A-Z]/u.test(i))}function GU(i,t,n,{latestValues:s},o,u=!1){const h=(Hm(i)?VU:BU)(t,s,o,i),p=RU(t,typeof i=="string",u),d=i!==Ft.Fragment?{...p,...h,ref:n}:{},{children:g}=t,v=Ft.useMemo(()=>bn(g)?g.get():g,[g]);return Ft.createElement(i,{...d,children:v})}function jy(i){const t=[{},{}];return i?.values.forEach((n,s)=>{t[0][s]=n.get(),t[1][s]=n.getVelocity()}),t}function Gm(i,t,n,s){if(typeof t=="function"){const[o,u]=jy(s);t=t(n!==void 0?n:i.custom,o,u)}if(typeof t=="string"&&(t=i.variants&&i.variants[t]),typeof t=="function"){const[o,u]=jy(s);t=t(n!==void 0?n:i.custom,o,u)}return t}function Cc(i){return bn(i)?i.get():i}function kU({scrapeMotionValuesFromProps:i,createRenderState:t},n,s,o){return{latestValues:XU(n,s,o,i),renderState:t()}}function XU(i,t,n,s){const o={},u=s(i,{});for(const _ in u)o[_]=Cc(u[_]);let{initial:c,animate:h}=i;const p=qc(i),d=hM(i);t&&d&&!p&&i.inherit!==!1&&(c===void 0&&(c=t.initial),h===void 0&&(h=t.animate));let g=n?n.initial===!1:!1;g=g||c===!1;const v=g?h:c;if(v&&typeof v!="boolean"&&!Xc(v)){const _=Array.isArray(v)?v:[v];for(let x=0;x<_.length;x++){const E=Gm(i,_[x]);if(E){const{transitionEnd:A,transition:S,...y}=E;for(const N in y){let U=y[N];if(Array.isArray(U)){const w=g?U.length-1:0;U=U[w]}U!==null&&(o[N]=U)}for(const N in A)o[N]=A[N]}}}return o}const _M=i=>(t,n)=>{const s=Ft.useContext(kc),o=Ft.useContext(gm),u=()=>kU(i,t,s,o);return n?u():pm(u)};function km(i,t,n){const{style:s}=i,o={};for(const u in s)(bn(s[u])||t.style&&bn(t.style[u])||dM(u,i)||n?.getValue(u)?.liveStyle!==void 0)&&(o[u]=s[u]);return o}const qU=_M({scrapeMotionValuesFromProps:km,createRenderState:Vm});function yM(i,t,n){const s=km(i,t,n);for(const o in i)if(bn(i[o])||bn(t[o])){const u=ro.indexOf(o)!==-1?"attr"+o.charAt(0).toUpperCase()+o.substring(1):o;s[u]=i[o]}return s}const WU=_M({scrapeMotionValuesFromProps:yM,createRenderState:gM}),YU=Symbol.for("motionComponentSymbol");function kr(i){return i&&typeof i=="object"&&Object.prototype.hasOwnProperty.call(i,"current")}function jU(i,t,n){const s=Ft.useRef(null);return Ft.useCallback(o=>{const u=s.current;s.current=o,o!==u&&(o&&i.onMount&&i.onMount(o),t&&(o?t.mount(o):t.unmount())),n&&(typeof n=="function"?n(o):kr(n)&&(n.current=o))},[t,n])}const Xm=i=>i.replace(/([a-z])([A-Z])/gu,"$1-$2").toLowerCase(),KU="framerAppearId",xM="data-"+Xm(KU),SM=Ft.createContext({});function ZU(i,t,n,s,o){const{visualElement:u}=Ft.useContext(kc),c=Ft.useContext(cM),h=Ft.useContext(gm),p=Ft.useContext(Gc).reducedMotion,d=Ft.useRef(null);s=s||c.renderer,!d.current&&s&&(d.current=s(i,{visualState:t,parent:u,props:n,presenceContext:h,blockInitialAnimation:h?h.initial===!1:!1,reducedMotionConfig:p}));const g=d.current,v=Ft.useContext(SM);g&&!g.projection&&o&&(g.type==="html"||g.type==="svg")&&QU(d.current,n,o,v);const _=Ft.useRef(!1);Ft.useInsertionEffect(()=>{g&&_.current&&g.update(n,h)});const x=n[xM],E=Ft.useRef(!!x&&!window.MotionHandoffIsComplete?.(x)&&window.MotionHasOptimisedAnimation?.(x));return yS(()=>{g&&(_.current=!0,window.MotionIsMounted=!0,g.updateFeatures(),g.scheduleRenderMicrotask(),E.current&&g.animationState&&g.animationState.animateChanges())}),Ft.useEffect(()=>{g&&(!E.current&&g.animationState&&g.animationState.animateChanges(),E.current&&(queueMicrotask(()=>{window.MotionHandoffMarkAsComplete?.(x)}),E.current=!1),g.enteringChildren=void 0)}),g}function QU(i,t,n,s){const{layoutId:o,layout:u,drag:c,dragConstraints:h,layoutScroll:p,layoutRoot:d,layoutCrossfade:g}=t;i.projection=new n(i.latestValues,t["data-framer-portal-id"]?void 0:MM(i.parent)),i.projection.setOptions({layoutId:o,layout:u,alwaysMeasureLayout:!!c||h&&kr(h),visualElement:i,animationType:typeof u=="string"?u:"both",initialPromotionConfig:s,crossfade:g,layoutScroll:p,layoutRoot:d})}function MM(i){if(i)return i.options.allowProjection!==!1?i.projection:MM(i.parent)}function Id(i,{forwardMotionProps:t=!1}={},n,s){n&&TU(n);const o=Hm(i)?WU:qU;function u(h,p){let d;const g={...Ft.useContext(Gc),...h,layoutId:JU(h)},{isStatic:v}=g,_=wU(h),x=o(h,v);if(!v&&mm){$U();const E=t3(g);d=E.MeasureLayout,_.visualElement=ZU(i,x,g,s,E.ProjectionNode)}return oe.jsxs(kc.Provider,{value:_,children:[d&&_.visualElement?oe.jsx(d,{visualElement:_.visualElement,...g}):null,GU(i,h,jU(x,_.visualElement,p),x,v,t)]})}u.displayName=`motion.${typeof i=="string"?i:`create(${i.displayName??i.name??""})`}`;const c=Ft.forwardRef(u);return c[YU]=i,c}function JU({layoutId:i}){const t=Ft.useContext(_S).id;return t&&i!==void 0?t+"-"+i:i}function $U(i,t){Ft.useContext(cM).strict}function t3(i){const{drag:t,layout:n}=no;if(!t&&!n)return{};const s={...t,...n};return{MeasureLayout:t?.isEnabled(i)||n?.isEnabled(i)?s.MeasureLayout:void 0,ProjectionNode:s.ProjectionNode}}function e3(i,t){if(typeof Proxy>"u")return Id;const n=new Map,s=(u,c)=>Id(u,c,i,t),o=(u,c)=>s(u,c);return new Proxy(o,{get:(u,c)=>c==="create"?s:(n.has(c)||n.set(c,Id(c,void 0,i,t)),n.get(c))})}function EM({top:i,left:t,right:n,bottom:s}){return{x:{min:t,max:n},y:{min:i,max:s}}}function n3({x:i,y:t}){return{top:t.min,right:i.max,bottom:t.max,left:i.min}}function i3(i,t){if(!t)return i;const n=t({x:i.left,y:i.top}),s=t({x:i.right,y:i.bottom});return{top:n.y,left:n.x,bottom:s.y,right:s.x}}function Fd(i){return i===void 0||i===1}function Kp({scale:i,scaleX:t,scaleY:n}){return!Fd(i)||!Fd(t)||!Fd(n)}function Ls(i){return Kp(i)||TM(i)||i.z||i.rotate||i.rotateX||i.rotateY||i.skewX||i.skewY}function TM(i){return Ky(i.x)||Ky(i.y)}function Ky(i){return i&&i!=="0%"}function Ic(i,t,n){const s=i-n,o=t*s;return n+o}function Zy(i,t,n,s,o){return o!==void 0&&(i=Ic(i,o,s)),Ic(i,n,s)+t}function Zp(i,t=0,n=1,s,o){i.min=Zy(i.min,t,n,s,o),i.max=Zy(i.max,t,n,s,o)}function bM(i,{x:t,y:n}){Zp(i.x,t.translate,t.scale,t.originPoint),Zp(i.y,n.translate,n.scale,n.originPoint)}const Qy=.999999999999,Jy=1.0000000000001;function a3(i,t,n,s=!1){const o=n.length;if(!o)return;t.x=t.y=1;let u,c;for(let h=0;h<o;h++){u=n[h],c=u.projectionDelta;const{visualElement:p}=u.options;p&&p.props.style&&p.props.style.display==="contents"||(s&&u.options.layoutScroll&&u.scroll&&u!==u.root&&qr(i,{x:-u.scroll.offset.x,y:-u.scroll.offset.y}),c&&(t.x*=c.x.scale,t.y*=c.y.scale,bM(i,c)),s&&Ls(u.latestValues)&&qr(i,u.latestValues))}t.x<Jy&&t.x>Qy&&(t.x=1),t.y<Jy&&t.y>Qy&&(t.y=1)}function Xr(i,t){i.min=i.min+t,i.max=i.max+t}function $y(i,t,n,s,o=.5){const u=Ze(i.min,i.max,o);Zp(i,t,n,u,s)}function qr(i,t){$y(i.x,t.x,t.scaleX,t.scale,t.originX),$y(i.y,t.y,t.scaleY,t.scale,t.originY)}function AM(i,t){return EM(i3(i.getBoundingClientRect(),t))}function s3(i,t,n){const s=AM(i,n),{scroll:o}=t;return o&&(Xr(s.x,o.offset.x),Xr(s.y,o.offset.y)),s}const tx=()=>({translate:0,scale:1,origin:0,originPoint:0}),Wr=()=>({x:tx(),y:tx()}),ex=()=>({min:0,max:0}),sn=()=>({x:ex(),y:ex()}),Qp={current:null},RM={current:!1};function r3(){if(RM.current=!0,!!mm)if(window.matchMedia){const i=window.matchMedia("(prefers-reduced-motion)"),t=()=>Qp.current=i.matches;i.addEventListener("change",t),t()}else Qp.current=!1}const o3=new WeakMap;function l3(i,t,n){for(const s in t){const o=t[s],u=n[s];if(bn(o))i.addValue(s,o);else if(bn(u))i.addValue(s,Xs(o,{owner:i}));else if(u!==o)if(i.hasValue(s)){const c=i.getValue(s);c.liveStyle===!0?c.jump(o):c.hasAnimated||c.set(o)}else{const c=i.getStaticValue(s);i.addValue(s,Xs(c!==void 0?c:o,{owner:i}))}}for(const s in n)t[s]===void 0&&i.removeValue(s);return t}const nx=["AnimationStart","AnimationComplete","Update","BeforeLayoutMeasure","LayoutMeasure","LayoutAnimationStart","LayoutAnimationComplete"];class u3{scrapeMotionValuesFromProps(t,n,s){return{}}constructor({parent:t,props:n,presenceContext:s,reducedMotionConfig:o,blockInitialAnimation:u,visualState:c},h={}){this.current=null,this.children=new Set,this.isVariantNode=!1,this.isControllingVariants=!1,this.shouldReduceMotion=null,this.values=new Map,this.KeyframeResolver=Lm,this.features={},this.valueSubscriptions=new Map,this.prevMotionValues={},this.events={},this.propEventSubscriptions={},this.notifyUpdate=()=>this.notify("Update",this.latestValues),this.render=()=>{this.current&&(this.triggerBuild(),this.renderInstance(this.current,this.renderState,this.props.style,this.projection))},this.renderScheduledAt=0,this.scheduleRender=()=>{const _=Kn.now();this.renderScheduledAt<_&&(this.renderScheduledAt=_,ke.render(this.render,!1,!0))};const{latestValues:p,renderState:d}=c;this.latestValues=p,this.baseTarget={...p},this.initialValues=n.initial?{...p}:{},this.renderState=d,this.parent=t,this.props=n,this.presenceContext=s,this.depth=t?t.depth+1:0,this.reducedMotionConfig=o,this.options=h,this.blockInitialAnimation=!!u,this.isControllingVariants=qc(n),this.isVariantNode=hM(n),this.isVariantNode&&(this.variantChildren=new Set),this.manuallyAnimateOnMount=!!(t&&t.current);const{willChange:g,...v}=this.scrapeMotionValuesFromProps(n,{},this);for(const _ in v){const x=v[_];p[_]!==void 0&&bn(x)&&x.set(p[_])}}mount(t){this.current=t,o3.set(t,this),this.projection&&!this.projection.instance&&this.projection.mount(t),this.parent&&this.isVariantNode&&!this.isControllingVariants&&(this.removeFromVariantTree=this.parent.addVariantChild(this)),this.values.forEach((n,s)=>this.bindToMotionValue(s,n)),RM.current||r3(),this.shouldReduceMotion=this.reducedMotionConfig==="never"?!1:this.reducedMotionConfig==="always"?!0:Qp.current,this.parent?.addChild(this),this.update(this.props,this.presenceContext)}unmount(){this.projection&&this.projection.unmount(),Ma(this.notifyUpdate),Ma(this.render),this.valueSubscriptions.forEach(t=>t()),this.valueSubscriptions.clear(),this.removeFromVariantTree&&this.removeFromVariantTree(),this.parent?.removeChild(this);for(const t in this.events)this.events[t].clear();for(const t in this.features){const n=this.features[t];n&&(n.unmount(),n.isMounted=!1)}this.current=null}addChild(t){this.children.add(t),this.enteringChildren??(this.enteringChildren=new Set),this.enteringChildren.add(t)}removeChild(t){this.children.delete(t),this.enteringChildren&&this.enteringChildren.delete(t)}bindToMotionValue(t,n){this.valueSubscriptions.has(t)&&this.valueSubscriptions.get(t)();const s=oo.has(t);s&&this.onBindTransform&&this.onBindTransform();const o=n.on("change",c=>{this.latestValues[t]=c,this.props.onUpdate&&ke.preRender(this.notifyUpdate),s&&this.projection&&(this.projection.isTransformDirty=!0),this.scheduleRender()});let u;window.MotionCheckAppearSync&&(u=window.MotionCheckAppearSync(this,t,n)),this.valueSubscriptions.set(t,()=>{o(),u&&u(),n.owner&&n.stop()})}sortNodePosition(t){return!this.current||!this.sortInstanceNodePosition||this.type!==t.type?0:this.sortInstanceNodePosition(this.current,t.current)}updateFeatures(){let t="animation";for(t in no){const n=no[t];if(!n)continue;const{isEnabled:s,Feature:o}=n;if(!this.features[t]&&o&&s(this.props)&&(this.features[t]=new o(this)),this.features[t]){const u=this.features[t];u.isMounted?u.update():(u.mount(),u.isMounted=!0)}}}triggerBuild(){this.build(this.renderState,this.latestValues,this.props)}measureViewportBox(){return this.current?this.measureInstanceViewportBox(this.current,this.props):sn()}getStaticValue(t){return this.latestValues[t]}setStaticValue(t,n){this.latestValues[t]=n}update(t,n){(t.transformTemplate||this.props.transformTemplate)&&this.scheduleRender(),this.prevProps=this.props,this.props=t,this.prevPresenceContext=this.presenceContext,this.presenceContext=n;for(let s=0;s<nx.length;s++){const o=nx[s];this.propEventSubscriptions[o]&&(this.propEventSubscriptions[o](),delete this.propEventSubscriptions[o]);const u="on"+o,c=t[u];c&&(this.propEventSubscriptions[o]=this.on(o,c))}this.prevMotionValues=l3(this,this.scrapeMotionValuesFromProps(t,this.prevProps,this),this.prevMotionValues),this.handleChildMotionValue&&this.handleChildMotionValue()}getProps(){return this.props}getVariant(t){return this.props.variants?this.props.variants[t]:void 0}getDefaultTransition(){return this.props.transition}getTransformPagePoint(){return this.props.transformPagePoint}getClosestVariantNode(){return this.isVariantNode?this:this.parent?this.parent.getClosestVariantNode():void 0}addVariantChild(t){const n=this.getClosestVariantNode();if(n)return n.variantChildren&&n.variantChildren.add(t),()=>n.variantChildren.delete(t)}addValue(t,n){const s=this.values.get(t);n!==s&&(s&&this.removeValue(t),this.bindToMotionValue(t,n),this.values.set(t,n),this.latestValues[t]=n.get())}removeValue(t){this.values.delete(t);const n=this.valueSubscriptions.get(t);n&&(n(),this.valueSubscriptions.delete(t)),delete this.latestValues[t],this.removeValueFromRenderState(t,this.renderState)}hasValue(t){return this.values.has(t)}getValue(t,n){if(this.props.values&&this.props.values[t])return this.props.values[t];let s=this.values.get(t);return s===void 0&&n!==void 0&&(s=Xs(n===null?void 0:n,{owner:this}),this.addValue(t,s)),s}readValue(t,n){let s=this.latestValues[t]!==void 0||!this.current?this.latestValues[t]:this.getBaseTargetFromProps(this.props,t)??this.readValueFromInstance(this.current,t,this.options);return s!=null&&(typeof s=="string"&&(xS(s)||MS(s))?s=parseFloat(s):!MU(s)&&as.test(n)&&(s=aM(t,n)),this.setBaseTarget(t,bn(s)?s.get():s)),bn(s)?s.get():s}setBaseTarget(t,n){this.baseTarget[t]=n}getBaseTarget(t){const{initial:n}=this.props;let s;if(typeof n=="string"||typeof n=="object"){const u=Gm(this.props,n,this.presenceContext?.custom);u&&(s=u[t])}if(n&&s!==void 0)return s;const o=this.getBaseTargetFromProps(this.props,t);return o!==void 0&&!bn(o)?o:this.initialValues[t]!==void 0&&s===void 0?void 0:this.baseTarget[t]}on(t,n){return this.events[t]||(this.events[t]=new Sm),this.events[t].add(n)}notify(t,...n){this.events[t]&&this.events[t].notify(...n)}scheduleRenderMicrotask(){Om.render(this.render)}}class CM extends u3{constructor(){super(...arguments),this.KeyframeResolver=oU}sortInstanceNodePosition(t,n){return t.compareDocumentPosition(n)&2?1:-1}getBaseTargetFromProps(t,n){return t.style?t.style[n]:void 0}removeValueFromRenderState(t,{vars:n,style:s}){delete n[t],delete s[t]}handleChildMotionValue(){this.childSubscription&&(this.childSubscription(),delete this.childSubscription);const{children:t}=this.props;bn(t)&&(this.childSubscription=t.on("change",n=>{this.current&&(this.current.textContent=`${n}`)}))}}function wM(i,{style:t,vars:n},s,o){const u=i.style;let c;for(c in t)u[c]=t[c];o?.applyProjectionStyles(u,s);for(c in n)u.setProperty(c,n[c])}function c3(i){return window.getComputedStyle(i)}class f3 extends CM{constructor(){super(...arguments),this.type="html",this.renderInstance=wM}readValueFromInstance(t,n){if(oo.has(n))return this.projection?.isProjecting?Gp(n):A2(t,n);{const s=c3(t),o=(Tm(n)?s.getPropertyValue(n):s[n])||0;return typeof o=="string"?o.trim():o}}measureInstanceViewportBox(t,{transformPagePoint:n}){return AM(t,n)}build(t,n,s){zm(t,n,s.transformTemplate)}scrapeMotionValuesFromProps(t,n,s){return km(t,n,s)}}const DM=new Set(["baseFrequency","diffuseConstant","kernelMatrix","kernelUnitLength","keySplines","keyTimes","limitingConeAngle","markerHeight","markerWidth","numOctaves","targetX","targetY","surfaceScale","specularConstant","specularExponent","stdDeviation","tableValues","viewBox","gradientTransform","pathLength","startOffset","textLength","lengthAdjust"]);function h3(i,t,n,s){wM(i,t,void 0,s);for(const o in t.attrs)i.setAttribute(DM.has(o)?o:Xm(o),t.attrs[o])}class d3 extends CM{constructor(){super(...arguments),this.type="svg",this.isSVGTag=!1,this.measureInstanceViewportBox=sn}getBaseTargetFromProps(t,n){return t[n]}readValueFromInstance(t,n){if(oo.has(n)){const s=iM(n);return s&&s.default||0}return n=DM.has(n)?n:Xm(n),t.getAttribute(n)}scrapeMotionValuesFromProps(t,n,s){return yM(t,n,s)}build(t,n,s){mM(t,n,this.isSVGTag,s.transformTemplate,s.style)}renderInstance(t,n,s,o){h3(t,n,s,o)}mount(t){this.isSVGTag=vM(t.tagName),super.mount(t)}}const p3=(i,t)=>Hm(i)?new d3(t):new f3(t,{allowProjection:i!==Ft.Fragment});function Zr(i,t,n){const s=i.getProps();return Gm(s,t,n!==void 0?n:s.custom,i)}const Jp=i=>Array.isArray(i);function m3(i,t,n){i.hasValue(t)?i.getValue(t).set(n):i.addValue(t,Xs(n))}function g3(i){return Jp(i)?i[i.length-1]||0:i}function v3(i,t){const n=Zr(i,t);let{transitionEnd:s={},transition:o={},...u}=n||{};u={...u,...s};for(const c in u){const h=g3(u[c]);m3(i,c,h)}}function _3(i){return!!(bn(i)&&i.add)}function $p(i,t){const n=i.getValue("willChange");if(_3(n))return n.add(t);if(!n&&Sa.WillChange){const s=new Sa.WillChange("auto");i.addValue("willChange",s),s.add(t)}}function UM(i){return i.props[xM]}const y3=i=>i!==null;function x3(i,{repeat:t,repeatType:n="loop"},s){const o=i.filter(y3),u=t&&n!=="loop"&&t%2===1?0:o.length-1;return o[u]}const S3={type:"spring",stiffness:500,damping:25,restSpeed:10},M3=i=>({type:"spring",stiffness:550,damping:i===0?2*Math.sqrt(550):30,restSpeed:10}),E3={type:"keyframes",duration:.8},T3={type:"keyframes",ease:[.25,.1,.35,1],duration:.3},b3=(i,{keyframes:t})=>t.length>2?E3:oo.has(i)?i.startsWith("scale")?M3(t[1]):S3:T3;function A3({when:i,delay:t,delayChildren:n,staggerChildren:s,staggerDirection:o,repeat:u,repeatType:c,repeatDelay:h,from:p,elapsed:d,...g}){return!!Object.keys(g).length}const qm=(i,t,n,s={},o,u)=>c=>{const h=Pm(s,i)||{},p=h.delay||s.delay||0;let{elapsed:d=0}=s;d=d-Xi(p);const g={keyframes:Array.isArray(n)?n:[null,n],ease:"easeOut",velocity:t.getVelocity(),...h,delay:-d,onUpdate:_=>{t.set(_),h.onUpdate&&h.onUpdate(_)},onComplete:()=>{c(),h.onComplete&&h.onComplete()},name:i,motionValue:t,element:u?void 0:o};A3(h)||Object.assign(g,b3(i,g)),g.duration&&(g.duration=Xi(g.duration)),g.repeatDelay&&(g.repeatDelay=Xi(g.repeatDelay)),g.from!==void 0&&(g.keyframes[0]=g.from);let v=!1;if((g.type===!1||g.duration===0&&!g.repeatDelay)&&(Yp(g),g.delay===0&&(v=!0)),(Sa.instantAnimations||Sa.skipAnimations)&&(v=!0,Yp(g),g.delay=0),g.allowFlatten=!h.type&&!h.ease,v&&!u&&t.get()!==void 0){const _=x3(g.keyframes,h);if(_!==void 0){ke.update(()=>{g.onUpdate(_),g.onComplete()});return}}return h.isSync?new Hc(g):new K2(g)};function R3({protectedKeys:i,needsAnimating:t},n){const s=i.hasOwnProperty(n)&&t[n]!==!0;return t[n]=!1,s}function LM(i,t,{delay:n=0,transitionOverride:s,type:o}={}){let{transition:u=i.getDefaultTransition(),transitionEnd:c,...h}=t;s&&(u=s);const p=[],d=o&&i.animationState&&i.animationState.getState()[o];for(const g in h){const v=i.getValue(g,i.latestValues[g]??null),_=h[g];if(_===void 0||d&&R3(d,g))continue;const x={delay:n,...Pm(u||{},g)},E=v.get();if(E!==void 0&&!v.isAnimating&&!Array.isArray(_)&&_===E&&!x.velocity)continue;let A=!1;if(window.MotionHandoffAnimation){const y=UM(i);if(y){const N=window.MotionHandoffAnimation(y,g,ke);N!==null&&(x.startTime=N,A=!0)}}$p(i,g),v.start(qm(g,v,_,i.shouldReduceMotion&&tM.has(g)?{type:!1}:x,i,A));const S=v.animation;S&&p.push(S)}return c&&Promise.all(p).then(()=>{ke.update(()=>{c&&v3(i,c)})}),p}function PM(i,t,n,s=0,o=1){const u=Array.from(i).sort((d,g)=>d.sortNodePosition(g)).indexOf(t),c=i.size,h=(c-1)*s;return typeof n=="function"?n(u,c):o===1?u*s:h-u*s}function tm(i,t,n={}){const s=Zr(i,t,n.type==="exit"?i.presenceContext?.custom:void 0);let{transition:o=i.getDefaultTransition()||{}}=s||{};n.transitionOverride&&(o=n.transitionOverride);const u=s?()=>Promise.all(LM(i,s,n)):()=>Promise.resolve(),c=i.variantChildren&&i.variantChildren.size?(p=0)=>{const{delayChildren:d=0,staggerChildren:g,staggerDirection:v}=o;return C3(i,t,p,d,g,v,n)}:()=>Promise.resolve(),{when:h}=o;if(h){const[p,d]=h==="beforeChildren"?[u,c]:[c,u];return p().then(()=>d())}else return Promise.all([u(),c(n.delay)])}function C3(i,t,n=0,s=0,o=0,u=1,c){const h=[];for(const p of i.variantChildren)p.notify("AnimationStart",t),h.push(tm(p,t,{...c,delay:n+(typeof s=="function"?0:s)+PM(i.variantChildren,p,s,o,u)}).then(()=>p.notify("AnimationComplete",t)));return Promise.all(h)}function w3(i,t,n={}){i.notify("AnimationStart",t);let s;if(Array.isArray(t)){const o=t.map(u=>tm(i,u,n));s=Promise.all(o)}else if(typeof t=="string")s=tm(i,t,n);else{const o=typeof t=="function"?Zr(i,t,n.custom):t;s=Promise.all(LM(i,o,n))}return s.then(()=>{i.notify("AnimationComplete",t)})}function NM(i,t){if(!Array.isArray(t))return!1;const n=t.length;if(n!==i.length)return!1;for(let s=0;s<n;s++)if(t[s]!==i[s])return!1;return!0}const D3=Fm.length;function OM(i){if(!i)return;if(!i.isControllingVariants){const n=i.parent?OM(i.parent)||{}:{};return i.props.initial!==void 0&&(n.initial=i.props.initial),n}const t={};for(let n=0;n<D3;n++){const s=Fm[n],o=i.props[s];(Rl(o)||o===!1)&&(t[s]=o)}return t}const U3=[...Im].reverse(),L3=Im.length;function P3(i){return t=>Promise.all(t.map(({animation:n,options:s})=>w3(i,n,s)))}function N3(i){let t=P3(i),n=ix(),s=!0;const o=p=>(d,g)=>{const v=Zr(i,g,p==="exit"?i.presenceContext?.custom:void 0);if(v){const{transition:_,transitionEnd:x,...E}=v;d={...d,...E,...x}}return d};function u(p){t=p(i)}function c(p){const{props:d}=i,g=OM(i.parent)||{},v=[],_=new Set;let x={},E=1/0;for(let S=0;S<L3;S++){const y=U3[S],N=n[y],U=d[y]!==void 0?d[y]:g[y],w=Rl(U),P=y===p?N.isActive:null;P===!1&&(E=S);let F=U===g[y]&&U!==d[y]&&w;if(F&&s&&i.manuallyAnimateOnMount&&(F=!1),N.protectedKeys={...x},!N.isActive&&P===null||!U&&!N.prevProp||Xc(U)||typeof U=="boolean")continue;const z=O3(N.prevProp,U);let G=z||y===p&&N.isActive&&!F&&w||S>E&&w,D=!1;const C=Array.isArray(U)?U:[U];let H=C.reduce(o(y),{});P===!1&&(H={});const{prevResolvedValues:$={}}=N,lt={...$,...H},ht=q=>{G=!0,_.has(q)&&(D=!0,_.delete(q)),N.needsAnimating[q]=!0;const W=i.getValue(q);W&&(W.liveStyle=!1)};for(const q in lt){const W=H[q],mt=$[q];if(x.hasOwnProperty(q))continue;let L=!1;Jp(W)&&Jp(mt)?L=!NM(W,mt):L=W!==mt,L?W!=null?ht(q):_.add(q):W!==void 0&&_.has(q)?ht(q):N.protectedKeys[q]=!0}N.prevProp=U,N.prevResolvedValues=H,N.isActive&&(x={...x,...H}),s&&i.blockInitialAnimation&&(G=!1);const ot=F&&z;G&&(!ot||D)&&v.push(...C.map(q=>{const W={type:y};if(typeof q=="string"&&s&&!ot&&i.manuallyAnimateOnMount&&i.parent){const{parent:mt}=i,L=Zr(mt,q);if(mt.enteringChildren&&L){const{delayChildren:Z}=L.transition||{};W.delay=PM(mt.enteringChildren,i,Z)}}return{animation:q,options:W}}))}if(_.size){const S={};if(typeof d.initial!="boolean"){const y=Zr(i,Array.isArray(d.initial)?d.initial[0]:d.initial);y&&y.transition&&(S.transition=y.transition)}_.forEach(y=>{const N=i.getBaseTarget(y),U=i.getValue(y);U&&(U.liveStyle=!0),S[y]=N??null}),v.push({animation:S})}let A=!!v.length;return s&&(d.initial===!1||d.initial===d.animate)&&!i.manuallyAnimateOnMount&&(A=!1),s=!1,A?t(v):Promise.resolve()}function h(p,d){if(n[p].isActive===d)return Promise.resolve();i.variantChildren?.forEach(v=>v.animationState?.setActive(p,d)),n[p].isActive=d;const g=c(p);for(const v in n)n[v].protectedKeys={};return g}return{animateChanges:c,setActive:h,setAnimateFunction:u,getState:()=>n,reset:()=>{n=ix(),s=!0}}}function O3(i,t){return typeof t=="string"?t!==i:Array.isArray(t)?!NM(t,i):!1}function ws(i=!1){return{isActive:i,protectedKeys:{},needsAnimating:{},prevResolvedValues:{}}}function ix(){return{animate:ws(!0),whileInView:ws(),whileHover:ws(),whileTap:ws(),whileDrag:ws(),whileFocus:ws(),exit:ws()}}class ss{constructor(t){this.isMounted=!1,this.node=t}update(){}}class B3 extends ss{constructor(t){super(t),t.animationState||(t.animationState=N3(t))}updateAnimationControlsSubscription(){const{animate:t}=this.node.getProps();Xc(t)&&(this.unmountControls=t.subscribe(this.node))}mount(){this.updateAnimationControlsSubscription()}update(){const{animate:t}=this.node.getProps(),{animate:n}=this.node.prevProps||{};t!==n&&this.updateAnimationControlsSubscription()}unmount(){this.node.animationState.reset(),this.unmountControls?.()}}let I3=0;class F3 extends ss{constructor(){super(...arguments),this.id=I3++}update(){if(!this.node.presenceContext)return;const{isPresent:t,onExitComplete:n}=this.node.presenceContext,{isPresent:s}=this.node.prevPresenceContext||{};if(!this.node.animationState||t===s)return;const o=this.node.animationState.setActive("exit",!t);n&&!t&&o.then(()=>{n(this.id)})}mount(){const{register:t,onExitComplete:n}=this.node.presenceContext||{};n&&n(this.id),t&&(this.unmount=t(this.id))}unmount(){}}const z3={animation:{Feature:B3},exit:{Feature:F3}};function wl(i,t,n,s={passive:!0}){return i.addEventListener(t,n,s),()=>i.removeEventListener(t,n)}function zl(i){return{point:{x:i.pageX,y:i.pageY}}}const V3=i=>t=>Bm(t)&&i(t,zl(t));function gl(i,t,n,s){return wl(i,t,V3(n),s)}const BM=1e-4,H3=1-BM,G3=1+BM,IM=.01,k3=0-IM,X3=0+IM;function Hn(i){return i.max-i.min}function q3(i,t,n){return Math.abs(i-t)<=n}function ax(i,t,n,s=.5){i.origin=s,i.originPoint=Ze(t.min,t.max,i.origin),i.scale=Hn(n)/Hn(t),i.translate=Ze(n.min,n.max,i.origin)-i.originPoint,(i.scale>=H3&&i.scale<=G3||isNaN(i.scale))&&(i.scale=1),(i.translate>=k3&&i.translate<=X3||isNaN(i.translate))&&(i.translate=0)}function vl(i,t,n,s){ax(i.x,t.x,n.x,s?s.originX:void 0),ax(i.y,t.y,n.y,s?s.originY:void 0)}function sx(i,t,n){i.min=n.min+t.min,i.max=i.min+Hn(t)}function W3(i,t,n){sx(i.x,t.x,n.x),sx(i.y,t.y,n.y)}function rx(i,t,n){i.min=t.min-n.min,i.max=i.min+Hn(t)}function _l(i,t,n){rx(i.x,t.x,n.x),rx(i.y,t.y,n.y)}function gi(i){return[i("x"),i("y")]}const FM=({current:i})=>i?i.ownerDocument.defaultView:null,ox=(i,t)=>Math.abs(i-t);function Y3(i,t){const n=ox(i.x,t.x),s=ox(i.y,t.y);return Math.sqrt(n**2+s**2)}class zM{constructor(t,n,{transformPagePoint:s,contextWindow:o=window,dragSnapToOrigin:u=!1,distanceThreshold:c=3}={}){if(this.startEvent=null,this.lastMoveEvent=null,this.lastMoveEventInfo=null,this.handlers={},this.contextWindow=window,this.updatePoint=()=>{if(!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const _=Vd(this.lastMoveEventInfo,this.history),x=this.startEvent!==null,E=Y3(_.offset,{x:0,y:0})>=this.distanceThreshold;if(!x&&!E)return;const{point:A}=_,{timestamp:S}=Dn;this.history.push({...A,timestamp:S});const{onStart:y,onMove:N}=this.handlers;x||(y&&y(this.lastMoveEvent,_),this.startEvent=this.lastMoveEvent),N&&N(this.lastMoveEvent,_)},this.handlePointerMove=(_,x)=>{this.lastMoveEvent=_,this.lastMoveEventInfo=zd(x,this.transformPagePoint),ke.update(this.updatePoint,!0)},this.handlePointerUp=(_,x)=>{this.end();const{onEnd:E,onSessionEnd:A,resumeAnimation:S}=this.handlers;if(this.dragSnapToOrigin&&S&&S(),!(this.lastMoveEvent&&this.lastMoveEventInfo))return;const y=Vd(_.type==="pointercancel"?this.lastMoveEventInfo:zd(x,this.transformPagePoint),this.history);this.startEvent&&E&&E(_,y),A&&A(_,y)},!Bm(t))return;this.dragSnapToOrigin=u,this.handlers=n,this.transformPagePoint=s,this.distanceThreshold=c,this.contextWindow=o||window;const h=zl(t),p=zd(h,this.transformPagePoint),{point:d}=p,{timestamp:g}=Dn;this.history=[{...d,timestamp:g}];const{onSessionStart:v}=n;v&&v(t,Vd(p,this.history)),this.removeListeners=Bl(gl(this.contextWindow,"pointermove",this.handlePointerMove),gl(this.contextWindow,"pointerup",this.handlePointerUp),gl(this.contextWindow,"pointercancel",this.handlePointerUp))}updateHandlers(t){this.handlers=t}end(){this.removeListeners&&this.removeListeners(),Ma(this.updatePoint)}}function zd(i,t){return t?{point:t(i.point)}:i}function lx(i,t){return{x:i.x-t.x,y:i.y-t.y}}function Vd({point:i},t){return{point:i,delta:lx(i,VM(t)),offset:lx(i,j3(t)),velocity:K3(t,.1)}}function j3(i){return i[0]}function VM(i){return i[i.length-1]}function K3(i,t){if(i.length<2)return{x:0,y:0};let n=i.length-1,s=null;const o=VM(i);for(;n>=0&&(s=i[n],!(o.timestamp-s.timestamp>Xi(t)));)n--;if(!s)return{x:0,y:0};const u=qi(o.timestamp-s.timestamp);if(u===0)return{x:0,y:0};const c={x:(o.x-s.x)/u,y:(o.y-s.y)/u};return c.x===1/0&&(c.x=0),c.y===1/0&&(c.y=0),c}function Z3(i,{min:t,max:n},s){return t!==void 0&&i<t?i=s?Ze(t,i,s.min):Math.max(i,t):n!==void 0&&i>n&&(i=s?Ze(n,i,s.max):Math.min(i,n)),i}function ux(i,t,n){return{min:t!==void 0?i.min+t:void 0,max:n!==void 0?i.max+n-(i.max-i.min):void 0}}function Q3(i,{top:t,left:n,bottom:s,right:o}){return{x:ux(i.x,n,o),y:ux(i.y,t,s)}}function cx(i,t){let n=t.min-i.min,s=t.max-i.max;return t.max-t.min<i.max-i.min&&([n,s]=[s,n]),{min:n,max:s}}function J3(i,t){return{x:cx(i.x,t.x),y:cx(i.y,t.y)}}function $3(i,t){let n=.5;const s=Hn(i),o=Hn(t);return o>s?n=Tl(t.min,t.max-s,i.min):s>o&&(n=Tl(i.min,i.max-o,t.min)),xa(0,1,n)}function tL(i,t){const n={};return t.min!==void 0&&(n.min=t.min-i.min),t.max!==void 0&&(n.max=t.max-i.min),n}const em=.35;function eL(i=em){return i===!1?i=0:i===!0&&(i=em),{x:fx(i,"left","right"),y:fx(i,"top","bottom")}}function fx(i,t,n){return{min:hx(i,t),max:hx(i,n)}}function hx(i,t){return typeof i=="number"?i:i[t]||0}const nL=new WeakMap;class iL{constructor(t){this.openDragLock=null,this.isDragging=!1,this.currentDirection=null,this.originPoint={x:0,y:0},this.constraints=!1,this.hasMutatedConstraints=!1,this.elastic=sn(),this.latestPointerEvent=null,this.latestPanInfo=null,this.visualElement=t}start(t,{snapToCursor:n=!1,distanceThreshold:s}={}){const{presenceContext:o}=this.visualElement;if(o&&o.isPresent===!1)return;const u=v=>{const{dragSnapToOrigin:_}=this.getProps();_?this.pauseAnimation():this.stopAnimation(),n&&this.snapToCursor(zl(v).point)},c=(v,_)=>{const{drag:x,dragPropagation:E,onDragStart:A}=this.getProps();if(x&&!E&&(this.openDragLock&&this.openDragLock(),this.openDragLock=hU(x),!this.openDragLock))return;this.latestPointerEvent=v,this.latestPanInfo=_,this.isDragging=!0,this.currentDirection=null,this.resolveConstraints(),this.visualElement.projection&&(this.visualElement.projection.isAnimationBlocked=!0,this.visualElement.projection.target=void 0),gi(y=>{let N=this.getAxisMotionValue(y).get()||0;if(Wi.test(N)){const{projection:U}=this.visualElement;if(U&&U.layout){const w=U.layout.layoutBox[y];w&&(N=Hn(w)*(parseFloat(N)/100))}}this.originPoint[y]=N}),A&&ke.postRender(()=>A(v,_)),$p(this.visualElement,"transform");const{animationState:S}=this.visualElement;S&&S.setActive("whileDrag",!0)},h=(v,_)=>{this.latestPointerEvent=v,this.latestPanInfo=_;const{dragPropagation:x,dragDirectionLock:E,onDirectionLock:A,onDrag:S}=this.getProps();if(!x&&!this.openDragLock)return;const{offset:y}=_;if(E&&this.currentDirection===null){this.currentDirection=aL(y),this.currentDirection!==null&&A&&A(this.currentDirection);return}this.updateAxis("x",_.point,y),this.updateAxis("y",_.point,y),this.visualElement.render(),S&&S(v,_)},p=(v,_)=>{this.latestPointerEvent=v,this.latestPanInfo=_,this.stop(v,_),this.latestPointerEvent=null,this.latestPanInfo=null},d=()=>gi(v=>this.getAnimationState(v)==="paused"&&this.getAxisMotionValue(v).animation?.play()),{dragSnapToOrigin:g}=this.getProps();this.panSession=new zM(t,{onSessionStart:u,onStart:c,onMove:h,onSessionEnd:p,resumeAnimation:d},{transformPagePoint:this.visualElement.getTransformPagePoint(),dragSnapToOrigin:g,distanceThreshold:s,contextWindow:FM(this.visualElement)})}stop(t,n){const s=t||this.latestPointerEvent,o=n||this.latestPanInfo,u=this.isDragging;if(this.cancel(),!u||!o||!s)return;const{velocity:c}=o;this.startAnimation(c);const{onDragEnd:h}=this.getProps();h&&ke.postRender(()=>h(s,o))}cancel(){this.isDragging=!1;const{projection:t,animationState:n}=this.visualElement;t&&(t.isAnimationBlocked=!1),this.panSession&&this.panSession.end(),this.panSession=void 0;const{dragPropagation:s}=this.getProps();!s&&this.openDragLock&&(this.openDragLock(),this.openDragLock=null),n&&n.setActive("whileDrag",!1)}updateAxis(t,n,s){const{drag:o}=this.getProps();if(!s||!yc(t,o,this.currentDirection))return;const u=this.getAxisMotionValue(t);let c=this.originPoint[t]+s[t];this.constraints&&this.constraints[t]&&(c=Z3(c,this.constraints[t],this.elastic[t])),u.set(c)}resolveConstraints(){const{dragConstraints:t,dragElastic:n}=this.getProps(),s=this.visualElement.projection&&!this.visualElement.projection.layout?this.visualElement.projection.measure(!1):this.visualElement.projection?.layout,o=this.constraints;t&&kr(t)?this.constraints||(this.constraints=this.resolveRefConstraints()):t&&s?this.constraints=Q3(s.layoutBox,t):this.constraints=!1,this.elastic=eL(n),o!==this.constraints&&s&&this.constraints&&!this.hasMutatedConstraints&&gi(u=>{this.constraints!==!1&&this.getAxisMotionValue(u)&&(this.constraints[u]=tL(s.layoutBox[u],this.constraints[u]))})}resolveRefConstraints(){const{dragConstraints:t,onMeasureDragConstraints:n}=this.getProps();if(!t||!kr(t))return!1;const s=t.current,{projection:o}=this.visualElement;if(!o||!o.layout)return!1;const u=s3(s,o.root,this.visualElement.getTransformPagePoint());let c=J3(o.layout.layoutBox,u);if(n){const h=n(n3(c));this.hasMutatedConstraints=!!h,h&&(c=EM(h))}return c}startAnimation(t){const{drag:n,dragMomentum:s,dragElastic:o,dragTransition:u,dragSnapToOrigin:c,onDragTransitionEnd:h}=this.getProps(),p=this.constraints||{},d=gi(g=>{if(!yc(g,n,this.currentDirection))return;let v=p&&p[g]||{};c&&(v={min:0,max:0});const _=o?200:1e6,x=o?40:1e7,E={type:"inertia",velocity:s?t[g]:0,bounceStiffness:_,bounceDamping:x,timeConstant:750,restDelta:1,restSpeed:10,...u,...v};return this.startAxisValueAnimation(g,E)});return Promise.all(d).then(h)}startAxisValueAnimation(t,n){const s=this.getAxisMotionValue(t);return $p(this.visualElement,t),s.start(qm(t,s,0,n,this.visualElement,!1))}stopAnimation(){gi(t=>this.getAxisMotionValue(t).stop())}pauseAnimation(){gi(t=>this.getAxisMotionValue(t).animation?.pause())}getAnimationState(t){return this.getAxisMotionValue(t).animation?.state}getAxisMotionValue(t){const n=`_drag${t.toUpperCase()}`,s=this.visualElement.getProps(),o=s[n];return o||this.visualElement.getValue(t,(s.initial?s.initial[t]:void 0)||0)}snapToCursor(t){gi(n=>{const{drag:s}=this.getProps();if(!yc(n,s,this.currentDirection))return;const{projection:o}=this.visualElement,u=this.getAxisMotionValue(n);if(o&&o.layout){const{min:c,max:h}=o.layout.layoutBox[n];u.set(t[n]-Ze(c,h,.5))}})}scalePositionWithinConstraints(){if(!this.visualElement.current)return;const{drag:t,dragConstraints:n}=this.getProps(),{projection:s}=this.visualElement;if(!kr(n)||!s||!this.constraints)return;this.stopAnimation();const o={x:0,y:0};gi(c=>{const h=this.getAxisMotionValue(c);if(h&&this.constraints!==!1){const p=h.get();o[c]=$3({min:p,max:p},this.constraints[c])}});const{transformTemplate:u}=this.visualElement.getProps();this.visualElement.current.style.transform=u?u({},""):"none",s.root&&s.root.updateScroll(),s.updateLayout(),this.resolveConstraints(),gi(c=>{if(!yc(c,t,null))return;const h=this.getAxisMotionValue(c),{min:p,max:d}=this.constraints[c];h.set(Ze(p,d,o[c]))})}addListeners(){if(!this.visualElement.current)return;nL.set(this.visualElement,this);const t=this.visualElement.current,n=gl(t,"pointerdown",p=>{const{drag:d,dragListener:g=!0}=this.getProps();d&&g&&this.start(p)}),s=()=>{const{dragConstraints:p}=this.getProps();kr(p)&&p.current&&(this.constraints=this.resolveRefConstraints())},{projection:o}=this.visualElement,u=o.addEventListener("measure",s);o&&!o.layout&&(o.root&&o.root.updateScroll(),o.updateLayout()),ke.read(s);const c=wl(window,"resize",()=>this.scalePositionWithinConstraints()),h=o.addEventListener("didUpdate",(({delta:p,hasLayoutChanged:d})=>{this.isDragging&&d&&(gi(g=>{const v=this.getAxisMotionValue(g);v&&(this.originPoint[g]+=p[g].translate,v.set(v.get()+p[g].translate))}),this.visualElement.render())}));return()=>{c(),n(),u(),h&&h()}}getProps(){const t=this.visualElement.getProps(),{drag:n=!1,dragDirectionLock:s=!1,dragPropagation:o=!1,dragConstraints:u=!1,dragElastic:c=em,dragMomentum:h=!0}=t;return{...t,drag:n,dragDirectionLock:s,dragPropagation:o,dragConstraints:u,dragElastic:c,dragMomentum:h}}}function yc(i,t,n){return(t===!0||t===i)&&(n===null||n===i)}function aL(i,t=10){let n=null;return Math.abs(i.y)>t?n="y":Math.abs(i.x)>t&&(n="x"),n}class sL extends ss{constructor(t){super(t),this.removeGroupControls=xi,this.removeListeners=xi,this.controls=new iL(t)}mount(){const{dragControls:t}=this.node.getProps();t&&(this.removeGroupControls=t.subscribe(this.controls)),this.removeListeners=this.controls.addListeners()||xi}unmount(){this.removeGroupControls(),this.removeListeners()}}const dx=i=>(t,n)=>{i&&ke.postRender(()=>i(t,n))};class rL extends ss{constructor(){super(...arguments),this.removePointerDownListener=xi}onPointerDown(t){this.session=new zM(t,this.createPanHandlers(),{transformPagePoint:this.node.getTransformPagePoint(),contextWindow:FM(this.node)})}createPanHandlers(){const{onPanSessionStart:t,onPanStart:n,onPan:s,onPanEnd:o}=this.node.getProps();return{onSessionStart:dx(t),onStart:dx(n),onMove:s,onEnd:(u,c)=>{delete this.session,o&&ke.postRender(()=>o(u,c))}}}mount(){this.removePointerDownListener=gl(this.node.current,"pointerdown",t=>this.onPointerDown(t))}update(){this.session&&this.session.updateHandlers(this.createPanHandlers())}unmount(){this.removePointerDownListener(),this.session&&this.session.end()}}const wc={hasAnimatedSinceResize:!0,hasEverUpdated:!1};function px(i,t){return t.max===t.min?0:i/(t.max-t.min)*100}const ul={correct:(i,t)=>{if(!t.target)return i;if(typeof i=="string")if(ae.test(i))i=parseFloat(i);else return i;const n=px(i,t.target.x),s=px(i,t.target.y);return`${n}% ${s}%`}},oL={correct:(i,{treeScale:t,projectionDelta:n})=>{const s=i,o=as.parse(i);if(o.length>5)return s;const u=as.createTransformer(i),c=typeof o[0]!="number"?1:0,h=n.x.scale*t.x,p=n.y.scale*t.y;o[0+c]/=h,o[1+c]/=p;const d=Ze(h,p,.5);return typeof o[2+c]=="number"&&(o[2+c]/=d),typeof o[3+c]=="number"&&(o[3+c]/=d),u(o)}};let Hd=!1;class lL extends Ft.Component{componentDidMount(){const{visualElement:t,layoutGroup:n,switchLayoutGroup:s,layoutId:o}=this.props,{projection:u}=t;DU(uL),u&&(n.group&&n.group.add(u),s&&s.register&&o&&s.register(u),Hd&&u.root.didUpdate(),u.addEventListener("animationComplete",()=>{this.safeToRemove()}),u.setOptions({...u.options,onExitComplete:()=>this.safeToRemove()})),wc.hasEverUpdated=!0}getSnapshotBeforeUpdate(t){const{layoutDependency:n,visualElement:s,drag:o,isPresent:u}=this.props,{projection:c}=s;return c&&(c.isPresent=u,Hd=!0,o||t.layoutDependency!==n||n===void 0||t.isPresent!==u?c.willUpdate():this.safeToRemove(),t.isPresent!==u&&(u?c.promote():c.relegate()||ke.postRender(()=>{const h=c.getStack();(!h||!h.members.length)&&this.safeToRemove()}))),null}componentDidUpdate(){const{projection:t}=this.props.visualElement;t&&(t.root.didUpdate(),Om.postRender(()=>{!t.currentAnimation&&t.isLead()&&this.safeToRemove()}))}componentWillUnmount(){const{visualElement:t,layoutGroup:n,switchLayoutGroup:s}=this.props,{projection:o}=t;Hd=!0,o&&(o.scheduleCheckAfterUnmount(),n&&n.group&&n.group.remove(o),s&&s.deregister&&s.deregister(o))}safeToRemove(){const{safeToRemove:t}=this.props;t&&t()}render(){return null}}function HM(i){const[t,n]=EU(),s=Ft.useContext(_S);return oe.jsx(lL,{...i,layoutGroup:s,switchLayoutGroup:Ft.useContext(SM),isPresent:t,safeToRemove:n})}const uL={borderRadius:{...ul,applyTo:["borderTopLeftRadius","borderTopRightRadius","borderBottomLeftRadius","borderBottomRightRadius"]},borderTopLeftRadius:ul,borderTopRightRadius:ul,borderBottomLeftRadius:ul,borderBottomRightRadius:ul,boxShadow:oL};function cL(i,t,n){const s=bn(i)?i:Xs(i);return s.start(qm("",s,t,n)),s.animation}const fL=(i,t)=>i.depth-t.depth;class hL{constructor(){this.children=[],this.isDirty=!1}add(t){vm(this.children,t),this.isDirty=!0}remove(t){_m(this.children,t),this.isDirty=!0}forEach(t){this.isDirty&&this.children.sort(fL),this.isDirty=!1,this.children.forEach(t)}}function dL(i,t){const n=Kn.now(),s=({timestamp:o})=>{const u=o-n;u>=t&&(Ma(s),i(u-t))};return ke.setup(s,!0),()=>Ma(s)}const GM=["TopLeft","TopRight","BottomLeft","BottomRight"],pL=GM.length,mx=i=>typeof i=="string"?parseFloat(i):i,gx=i=>typeof i=="number"||ae.test(i);function mL(i,t,n,s,o,u){o?(i.opacity=Ze(0,n.opacity??1,gL(s)),i.opacityExit=Ze(t.opacity??1,0,vL(s))):u&&(i.opacity=Ze(t.opacity??1,n.opacity??1,s));for(let c=0;c<pL;c++){const h=`border${GM[c]}Radius`;let p=vx(t,h),d=vx(n,h);if(p===void 0&&d===void 0)continue;p||(p=0),d||(d=0),p===0||d===0||gx(p)===gx(d)?(i[h]=Math.max(Ze(mx(p),mx(d),s),0),(Wi.test(d)||Wi.test(p))&&(i[h]+="%")):i[h]=d}(t.rotate||n.rotate)&&(i.rotate=Ze(t.rotate||0,n.rotate||0,s))}function vx(i,t){return i[t]!==void 0?i[t]:i.borderRadius}const gL=kM(0,.5,DS),vL=kM(.5,.95,xi);function kM(i,t,n){return s=>s<i?0:s>t?1:n(Tl(i,t,s))}function _x(i,t){i.min=t.min,i.max=t.max}function mi(i,t){_x(i.x,t.x),_x(i.y,t.y)}function yx(i,t){i.translate=t.translate,i.scale=t.scale,i.originPoint=t.originPoint,i.origin=t.origin}function xx(i,t,n,s,o){return i-=t,i=Ic(i,1/n,s),o!==void 0&&(i=Ic(i,1/o,s)),i}function _L(i,t=0,n=1,s=.5,o,u=i,c=i){if(Wi.test(t)&&(t=parseFloat(t),t=Ze(c.min,c.max,t/100)-c.min),typeof t!="number")return;let h=Ze(u.min,u.max,s);i===u&&(h-=t),i.min=xx(i.min,t,n,h,o),i.max=xx(i.max,t,n,h,o)}function Sx(i,t,[n,s,o],u,c){_L(i,t[n],t[s],t[o],t.scale,u,c)}const yL=["x","scaleX","originX"],xL=["y","scaleY","originY"];function Mx(i,t,n,s){Sx(i.x,t,yL,n?n.x:void 0,s?s.x:void 0),Sx(i.y,t,xL,n?n.y:void 0,s?s.y:void 0)}function Ex(i){return i.translate===0&&i.scale===1}function XM(i){return Ex(i.x)&&Ex(i.y)}function Tx(i,t){return i.min===t.min&&i.max===t.max}function SL(i,t){return Tx(i.x,t.x)&&Tx(i.y,t.y)}function bx(i,t){return Math.round(i.min)===Math.round(t.min)&&Math.round(i.max)===Math.round(t.max)}function qM(i,t){return bx(i.x,t.x)&&bx(i.y,t.y)}function Ax(i){return Hn(i.x)/Hn(i.y)}function Rx(i,t){return i.translate===t.translate&&i.scale===t.scale&&i.originPoint===t.originPoint}class ML{constructor(){this.members=[]}add(t){vm(this.members,t),t.scheduleRender()}remove(t){if(_m(this.members,t),t===this.prevLead&&(this.prevLead=void 0),t===this.lead){const n=this.members[this.members.length-1];n&&this.promote(n)}}relegate(t){const n=this.members.findIndex(o=>t===o);if(n===0)return!1;let s;for(let o=n;o>=0;o--){const u=this.members[o];if(u.isPresent!==!1){s=u;break}}return s?(this.promote(s),!0):!1}promote(t,n){const s=this.lead;if(t!==s&&(this.prevLead=s,this.lead=t,t.show(),s)){s.instance&&s.scheduleRender(),t.scheduleRender(),t.resumeFrom=s,n&&(t.resumeFrom.preserveOpacity=!0),s.snapshot&&(t.snapshot=s.snapshot,t.snapshot.latestValues=s.animationValues||s.latestValues),t.root&&t.root.isUpdating&&(t.isLayoutDirty=!0);const{crossfade:o}=t.options;o===!1&&s.hide()}}exitAnimationComplete(){this.members.forEach(t=>{const{options:n,resumingFrom:s}=t;n.onExitComplete&&n.onExitComplete(),s&&s.options.onExitComplete&&s.options.onExitComplete()})}scheduleRender(){this.members.forEach(t=>{t.instance&&t.scheduleRender(!1)})}removeLeadSnapshot(){this.lead&&this.lead.snapshot&&(this.lead.snapshot=void 0)}}function EL(i,t,n){let s="";const o=i.x.translate/t.x,u=i.y.translate/t.y,c=n?.z||0;if((o||u||c)&&(s=`translate3d(${o}px, ${u}px, ${c}px) `),(t.x!==1||t.y!==1)&&(s+=`scale(${1/t.x}, ${1/t.y}) `),n){const{transformPerspective:d,rotate:g,rotateX:v,rotateY:_,skewX:x,skewY:E}=n;d&&(s=`perspective(${d}px) ${s}`),g&&(s+=`rotate(${g}deg) `),v&&(s+=`rotateX(${v}deg) `),_&&(s+=`rotateY(${_}deg) `),x&&(s+=`skewX(${x}deg) `),E&&(s+=`skewY(${E}deg) `)}const h=i.x.scale*t.x,p=i.y.scale*t.y;return(h!==1||p!==1)&&(s+=`scale(${h}, ${p})`),s||"none"}const Gd=["","X","Y","Z"],TL=1e3;let bL=0;function kd(i,t,n,s){const{latestValues:o}=t;o[i]&&(n[i]=o[i],t.setStaticValue(i,0),s&&(s[i]=0))}function WM(i){if(i.hasCheckedOptimisedAppear=!0,i.root===i)return;const{visualElement:t}=i.options;if(!t)return;const n=UM(t);if(window.MotionHasOptimisedAnimation(n,"transform")){const{layout:o,layoutId:u}=i.options;window.MotionCancelOptimisedAnimation(n,"transform",ke,!(o||u))}const{parent:s}=i;s&&!s.hasCheckedOptimisedAppear&&WM(s)}function YM({attachResizeListener:i,defaultParent:t,measureScroll:n,checkIsScrollRoot:s,resetTransform:o}){return class{constructor(c={},h=t?.()){this.id=bL++,this.animationId=0,this.animationCommitId=0,this.children=new Set,this.options={},this.isTreeAnimating=!1,this.isAnimationBlocked=!1,this.isLayoutDirty=!1,this.isProjectionDirty=!1,this.isSharedProjectionDirty=!1,this.isTransformDirty=!1,this.updateManuallyBlocked=!1,this.updateBlockedByResize=!1,this.isUpdating=!1,this.isSVG=!1,this.needsReset=!1,this.shouldResetTransform=!1,this.hasCheckedOptimisedAppear=!1,this.treeScale={x:1,y:1},this.eventHandlers=new Map,this.hasTreeAnimated=!1,this.updateScheduled=!1,this.scheduleUpdate=()=>this.update(),this.projectionUpdateScheduled=!1,this.checkUpdateFailed=()=>{this.isUpdating&&(this.isUpdating=!1,this.clearAllSnapshots())},this.updateProjection=()=>{this.projectionUpdateScheduled=!1,this.nodes.forEach(CL),this.nodes.forEach(LL),this.nodes.forEach(PL),this.nodes.forEach(wL)},this.resolvedRelativeTargetAt=0,this.hasProjected=!1,this.isVisible=!0,this.animationProgress=0,this.sharedNodes=new Map,this.latestValues=c,this.root=h?h.root||h:this,this.path=h?[...h.path,h]:[],this.parent=h,this.depth=h?h.depth+1:0;for(let p=0;p<this.path.length;p++)this.path[p].shouldResetTransform=!0;this.root===this&&(this.nodes=new hL)}addEventListener(c,h){return this.eventHandlers.has(c)||this.eventHandlers.set(c,new Sm),this.eventHandlers.get(c).add(h)}notifyListeners(c,...h){const p=this.eventHandlers.get(c);p&&p.notify(...h)}hasListeners(c){return this.eventHandlers.has(c)}mount(c){if(this.instance)return;this.isSVG=uM(c)&&!_U(c),this.instance=c;const{layoutId:h,layout:p,visualElement:d}=this.options;if(d&&!d.current&&d.mount(c),this.root.nodes.add(this),this.parent&&this.parent.children.add(this),this.root.hasTreeAnimated&&(p||h)&&(this.isLayoutDirty=!0),i){let g,v=0;const _=()=>this.root.updateBlockedByResize=!1;ke.read(()=>{v=window.innerWidth}),i(c,()=>{const x=window.innerWidth;x!==v&&(v=x,this.root.updateBlockedByResize=!0,g&&g(),g=dL(_,250),wc.hasAnimatedSinceResize&&(wc.hasAnimatedSinceResize=!1,this.nodes.forEach(Dx)))})}h&&this.root.registerSharedNode(h,this),this.options.animate!==!1&&d&&(h||p)&&this.addEventListener("didUpdate",({delta:g,hasLayoutChanged:v,hasRelativeLayoutChanged:_,layout:x})=>{if(this.isTreeAnimationBlocked()){this.target=void 0,this.relativeTarget=void 0;return}const E=this.options.transition||d.getDefaultTransition()||FL,{onLayoutAnimationStart:A,onLayoutAnimationComplete:S}=d.getProps(),y=!this.targetLayout||!qM(this.targetLayout,x),N=!v&&_;if(this.options.layoutRoot||this.resumeFrom||N||v&&(y||!this.currentAnimation)){this.resumeFrom&&(this.resumingFrom=this.resumeFrom,this.resumingFrom.resumingFrom=void 0);const U={...Pm(E,"layout"),onPlay:A,onComplete:S};(d.shouldReduceMotion||this.options.layoutRoot)&&(U.delay=0,U.type=!1),this.startAnimation(U),this.setAnimationOrigin(g,N)}else v||Dx(this),this.isLead()&&this.options.onExitComplete&&this.options.onExitComplete();this.targetLayout=x})}unmount(){this.options.layoutId&&this.willUpdate(),this.root.nodes.remove(this);const c=this.getStack();c&&c.remove(this),this.parent&&this.parent.children.delete(this),this.instance=void 0,this.eventHandlers.clear(),Ma(this.updateProjection)}blockUpdate(){this.updateManuallyBlocked=!0}unblockUpdate(){this.updateManuallyBlocked=!1}isUpdateBlocked(){return this.updateManuallyBlocked||this.updateBlockedByResize}isTreeAnimationBlocked(){return this.isAnimationBlocked||this.parent&&this.parent.isTreeAnimationBlocked()||!1}startUpdate(){this.isUpdateBlocked()||(this.isUpdating=!0,this.nodes&&this.nodes.forEach(NL),this.animationId++)}getTransformTemplate(){const{visualElement:c}=this.options;return c&&c.getProps().transformTemplate}willUpdate(c=!0){if(this.root.hasTreeAnimated=!0,this.root.isUpdateBlocked()){this.options.onExitComplete&&this.options.onExitComplete();return}if(window.MotionCancelOptimisedAnimation&&!this.hasCheckedOptimisedAppear&&WM(this),!this.root.isUpdating&&this.root.startUpdate(),this.isLayoutDirty)return;this.isLayoutDirty=!0;for(let g=0;g<this.path.length;g++){const v=this.path[g];v.shouldResetTransform=!0,v.updateScroll("snapshot"),v.options.layoutRoot&&v.willUpdate(!1)}const{layoutId:h,layout:p}=this.options;if(h===void 0&&!p)return;const d=this.getTransformTemplate();this.prevTransformTemplateValue=d?d(this.latestValues,""):void 0,this.updateSnapshot(),c&&this.notifyListeners("willUpdate")}update(){if(this.updateScheduled=!1,this.isUpdateBlocked()){this.unblockUpdate(),this.clearAllSnapshots(),this.nodes.forEach(Cx);return}if(this.animationId<=this.animationCommitId){this.nodes.forEach(wx);return}this.animationCommitId=this.animationId,this.isUpdating?(this.isUpdating=!1,this.nodes.forEach(UL),this.nodes.forEach(AL),this.nodes.forEach(RL)):this.nodes.forEach(wx),this.clearAllSnapshots();const h=Kn.now();Dn.delta=xa(0,1e3/60,h-Dn.timestamp),Dn.timestamp=h,Dn.isProcessing=!0,Ud.update.process(Dn),Ud.preRender.process(Dn),Ud.render.process(Dn),Dn.isProcessing=!1}didUpdate(){this.updateScheduled||(this.updateScheduled=!0,Om.read(this.scheduleUpdate))}clearAllSnapshots(){this.nodes.forEach(DL),this.sharedNodes.forEach(OL)}scheduleUpdateProjection(){this.projectionUpdateScheduled||(this.projectionUpdateScheduled=!0,ke.preRender(this.updateProjection,!1,!0))}scheduleCheckAfterUnmount(){ke.postRender(()=>{this.isLayoutDirty?this.root.didUpdate():this.root.checkUpdateFailed()})}updateSnapshot(){this.snapshot||!this.instance||(this.snapshot=this.measure(),this.snapshot&&!Hn(this.snapshot.measuredBox.x)&&!Hn(this.snapshot.measuredBox.y)&&(this.snapshot=void 0))}updateLayout(){if(!this.instance||(this.updateScroll(),!(this.options.alwaysMeasureLayout&&this.isLead())&&!this.isLayoutDirty))return;if(this.resumeFrom&&!this.resumeFrom.instance)for(let p=0;p<this.path.length;p++)this.path[p].updateScroll();const c=this.layout;this.layout=this.measure(!1),this.layoutCorrected=sn(),this.isLayoutDirty=!1,this.projectionDelta=void 0,this.notifyListeners("measure",this.layout.layoutBox);const{visualElement:h}=this.options;h&&h.notify("LayoutMeasure",this.layout.layoutBox,c?c.layoutBox:void 0)}updateScroll(c="measure"){let h=!!(this.options.layoutScroll&&this.instance);if(this.scroll&&this.scroll.animationId===this.root.animationId&&this.scroll.phase===c&&(h=!1),h&&this.instance){const p=s(this.instance);this.scroll={animationId:this.root.animationId,phase:c,isRoot:p,offset:n(this.instance),wasRoot:this.scroll?this.scroll.isRoot:p}}}resetTransform(){if(!o)return;const c=this.isLayoutDirty||this.shouldResetTransform||this.options.alwaysMeasureLayout,h=this.projectionDelta&&!XM(this.projectionDelta),p=this.getTransformTemplate(),d=p?p(this.latestValues,""):void 0,g=d!==this.prevTransformTemplateValue;c&&this.instance&&(h||Ls(this.latestValues)||g)&&(o(this.instance,d),this.shouldResetTransform=!1,this.scheduleRender())}measure(c=!0){const h=this.measurePageBox();let p=this.removeElementScroll(h);return c&&(p=this.removeTransform(p)),zL(p),{animationId:this.root.animationId,measuredBox:h,layoutBox:p,latestValues:{},source:this.id}}measurePageBox(){const{visualElement:c}=this.options;if(!c)return sn();const h=c.measureViewportBox();if(!(this.scroll?.wasRoot||this.path.some(VL))){const{scroll:d}=this.root;d&&(Xr(h.x,d.offset.x),Xr(h.y,d.offset.y))}return h}removeElementScroll(c){const h=sn();if(mi(h,c),this.scroll?.wasRoot)return h;for(let p=0;p<this.path.length;p++){const d=this.path[p],{scroll:g,options:v}=d;d!==this.root&&g&&v.layoutScroll&&(g.wasRoot&&mi(h,c),Xr(h.x,g.offset.x),Xr(h.y,g.offset.y))}return h}applyTransform(c,h=!1){const p=sn();mi(p,c);for(let d=0;d<this.path.length;d++){const g=this.path[d];!h&&g.options.layoutScroll&&g.scroll&&g!==g.root&&qr(p,{x:-g.scroll.offset.x,y:-g.scroll.offset.y}),Ls(g.latestValues)&&qr(p,g.latestValues)}return Ls(this.latestValues)&&qr(p,this.latestValues),p}removeTransform(c){const h=sn();mi(h,c);for(let p=0;p<this.path.length;p++){const d=this.path[p];if(!d.instance||!Ls(d.latestValues))continue;Kp(d.latestValues)&&d.updateSnapshot();const g=sn(),v=d.measurePageBox();mi(g,v),Mx(h,d.latestValues,d.snapshot?d.snapshot.layoutBox:void 0,g)}return Ls(this.latestValues)&&Mx(h,this.latestValues),h}setTargetDelta(c){this.targetDelta=c,this.root.scheduleUpdateProjection(),this.isProjectionDirty=!0}setOptions(c){this.options={...this.options,...c,crossfade:c.crossfade!==void 0?c.crossfade:!0}}clearMeasurements(){this.scroll=void 0,this.layout=void 0,this.snapshot=void 0,this.prevTransformTemplateValue=void 0,this.targetDelta=void 0,this.target=void 0,this.isLayoutDirty=!1}forceRelativeParentToResolveTarget(){this.relativeParent&&this.relativeParent.resolvedRelativeTargetAt!==Dn.timestamp&&this.relativeParent.resolveTargetDelta(!0)}resolveTargetDelta(c=!1){const h=this.getLead();this.isProjectionDirty||(this.isProjectionDirty=h.isProjectionDirty),this.isTransformDirty||(this.isTransformDirty=h.isTransformDirty),this.isSharedProjectionDirty||(this.isSharedProjectionDirty=h.isSharedProjectionDirty);const p=!!this.resumingFrom||this!==h;if(!(c||p&&this.isSharedProjectionDirty||this.isProjectionDirty||this.parent?.isProjectionDirty||this.attemptToResolveRelativeTarget||this.root.updateBlockedByResize))return;const{layout:g,layoutId:v}=this.options;if(!(!this.layout||!(g||v))){if(this.resolvedRelativeTargetAt=Dn.timestamp,!this.targetDelta&&!this.relativeTarget){const _=this.getClosestProjectingParent();_&&_.layout&&this.animationProgress!==1?(this.relativeParent=_,this.forceRelativeParentToResolveTarget(),this.relativeTarget=sn(),this.relativeTargetOrigin=sn(),_l(this.relativeTargetOrigin,this.layout.layoutBox,_.layout.layoutBox),mi(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}if(!(!this.relativeTarget&&!this.targetDelta)&&(this.target||(this.target=sn(),this.targetWithTransforms=sn()),this.relativeTarget&&this.relativeTargetOrigin&&this.relativeParent&&this.relativeParent.target?(this.forceRelativeParentToResolveTarget(),W3(this.target,this.relativeTarget,this.relativeParent.target)):this.targetDelta?(this.resumingFrom?this.target=this.applyTransform(this.layout.layoutBox):mi(this.target,this.layout.layoutBox),bM(this.target,this.targetDelta)):mi(this.target,this.layout.layoutBox),this.attemptToResolveRelativeTarget)){this.attemptToResolveRelativeTarget=!1;const _=this.getClosestProjectingParent();_&&!!_.resumingFrom==!!this.resumingFrom&&!_.options.layoutScroll&&_.target&&this.animationProgress!==1?(this.relativeParent=_,this.forceRelativeParentToResolveTarget(),this.relativeTarget=sn(),this.relativeTargetOrigin=sn(),_l(this.relativeTargetOrigin,this.target,_.target),mi(this.relativeTarget,this.relativeTargetOrigin)):this.relativeParent=this.relativeTarget=void 0}}}getClosestProjectingParent(){if(!(!this.parent||Kp(this.parent.latestValues)||TM(this.parent.latestValues)))return this.parent.isProjecting()?this.parent:this.parent.getClosestProjectingParent()}isProjecting(){return!!((this.relativeTarget||this.targetDelta||this.options.layoutRoot)&&this.layout)}calcProjection(){const c=this.getLead(),h=!!this.resumingFrom||this!==c;let p=!0;if((this.isProjectionDirty||this.parent?.isProjectionDirty)&&(p=!1),h&&(this.isSharedProjectionDirty||this.isTransformDirty)&&(p=!1),this.resolvedRelativeTargetAt===Dn.timestamp&&(p=!1),p)return;const{layout:d,layoutId:g}=this.options;if(this.isTreeAnimating=!!(this.parent&&this.parent.isTreeAnimating||this.currentAnimation||this.pendingAnimation),this.isTreeAnimating||(this.targetDelta=this.relativeTarget=void 0),!this.layout||!(d||g))return;mi(this.layoutCorrected,this.layout.layoutBox);const v=this.treeScale.x,_=this.treeScale.y;a3(this.layoutCorrected,this.treeScale,this.path,h),c.layout&&!c.target&&(this.treeScale.x!==1||this.treeScale.y!==1)&&(c.target=c.layout.layoutBox,c.targetWithTransforms=sn());const{target:x}=c;if(!x){this.prevProjectionDelta&&(this.createProjectionDeltas(),this.scheduleRender());return}!this.projectionDelta||!this.prevProjectionDelta?this.createProjectionDeltas():(yx(this.prevProjectionDelta.x,this.projectionDelta.x),yx(this.prevProjectionDelta.y,this.projectionDelta.y)),vl(this.projectionDelta,this.layoutCorrected,x,this.latestValues),(this.treeScale.x!==v||this.treeScale.y!==_||!Rx(this.projectionDelta.x,this.prevProjectionDelta.x)||!Rx(this.projectionDelta.y,this.prevProjectionDelta.y))&&(this.hasProjected=!0,this.scheduleRender(),this.notifyListeners("projectionUpdate",x))}hide(){this.isVisible=!1}show(){this.isVisible=!0}scheduleRender(c=!0){if(this.options.visualElement?.scheduleRender(),c){const h=this.getStack();h&&h.scheduleRender()}this.resumingFrom&&!this.resumingFrom.instance&&(this.resumingFrom=void 0)}createProjectionDeltas(){this.prevProjectionDelta=Wr(),this.projectionDelta=Wr(),this.projectionDeltaWithTransform=Wr()}setAnimationOrigin(c,h=!1){const p=this.snapshot,d=p?p.latestValues:{},g={...this.latestValues},v=Wr();(!this.relativeParent||!this.relativeParent.options.layoutRoot)&&(this.relativeTarget=this.relativeTargetOrigin=void 0),this.attemptToResolveRelativeTarget=!h;const _=sn(),x=p?p.source:void 0,E=this.layout?this.layout.source:void 0,A=x!==E,S=this.getStack(),y=!S||S.members.length<=1,N=!!(A&&!y&&this.options.crossfade===!0&&!this.path.some(IL));this.animationProgress=0;let U;this.mixTargetDelta=w=>{const P=w/1e3;Ux(v.x,c.x,P),Ux(v.y,c.y,P),this.setTargetDelta(v),this.relativeTarget&&this.relativeTargetOrigin&&this.layout&&this.relativeParent&&this.relativeParent.layout&&(_l(_,this.layout.layoutBox,this.relativeParent.layout.layoutBox),BL(this.relativeTarget,this.relativeTargetOrigin,_,P),U&&SL(this.relativeTarget,U)&&(this.isProjectionDirty=!1),U||(U=sn()),mi(U,this.relativeTarget)),A&&(this.animationValues=g,mL(g,d,this.latestValues,P,N,y)),this.root.scheduleUpdateProjection(),this.scheduleRender(),this.animationProgress=P},this.mixTargetDelta(this.options.layoutRoot?1e3:0)}startAnimation(c){this.notifyListeners("animationStart"),this.currentAnimation?.stop(),this.resumingFrom?.currentAnimation?.stop(),this.pendingAnimation&&(Ma(this.pendingAnimation),this.pendingAnimation=void 0),this.pendingAnimation=ke.update(()=>{wc.hasAnimatedSinceResize=!0,this.motionValue||(this.motionValue=Xs(0)),this.currentAnimation=cL(this.motionValue,[0,1e3],{...c,velocity:0,isSync:!0,onUpdate:h=>{this.mixTargetDelta(h),c.onUpdate&&c.onUpdate(h)},onStop:()=>{},onComplete:()=>{c.onComplete&&c.onComplete(),this.completeAnimation()}}),this.resumingFrom&&(this.resumingFrom.currentAnimation=this.currentAnimation),this.pendingAnimation=void 0})}completeAnimation(){this.resumingFrom&&(this.resumingFrom.currentAnimation=void 0,this.resumingFrom.preserveOpacity=void 0);const c=this.getStack();c&&c.exitAnimationComplete(),this.resumingFrom=this.currentAnimation=this.animationValues=void 0,this.notifyListeners("animationComplete")}finishAnimation(){this.currentAnimation&&(this.mixTargetDelta&&this.mixTargetDelta(TL),this.currentAnimation.stop()),this.completeAnimation()}applyTransformsToTarget(){const c=this.getLead();let{targetWithTransforms:h,target:p,layout:d,latestValues:g}=c;if(!(!h||!p||!d)){if(this!==c&&this.layout&&d&&jM(this.options.animationType,this.layout.layoutBox,d.layoutBox)){p=this.target||sn();const v=Hn(this.layout.layoutBox.x);p.x.min=c.target.x.min,p.x.max=p.x.min+v;const _=Hn(this.layout.layoutBox.y);p.y.min=c.target.y.min,p.y.max=p.y.min+_}mi(h,p),qr(h,g),vl(this.projectionDeltaWithTransform,this.layoutCorrected,h,g)}}registerSharedNode(c,h){this.sharedNodes.has(c)||this.sharedNodes.set(c,new ML),this.sharedNodes.get(c).add(h);const d=h.options.initialPromotionConfig;h.promote({transition:d?d.transition:void 0,preserveFollowOpacity:d&&d.shouldPreserveFollowOpacity?d.shouldPreserveFollowOpacity(h):void 0})}isLead(){const c=this.getStack();return c?c.lead===this:!0}getLead(){const{layoutId:c}=this.options;return c?this.getStack()?.lead||this:this}getPrevLead(){const{layoutId:c}=this.options;return c?this.getStack()?.prevLead:void 0}getStack(){const{layoutId:c}=this.options;if(c)return this.root.sharedNodes.get(c)}promote({needsReset:c,transition:h,preserveFollowOpacity:p}={}){const d=this.getStack();d&&d.promote(this,p),c&&(this.projectionDelta=void 0,this.needsReset=!0),h&&this.setOptions({transition:h})}relegate(){const c=this.getStack();return c?c.relegate(this):!1}resetSkewAndRotation(){const{visualElement:c}=this.options;if(!c)return;let h=!1;const{latestValues:p}=c;if((p.z||p.rotate||p.rotateX||p.rotateY||p.rotateZ||p.skewX||p.skewY)&&(h=!0),!h)return;const d={};p.z&&kd("z",c,d,this.animationValues);for(let g=0;g<Gd.length;g++)kd(`rotate${Gd[g]}`,c,d,this.animationValues),kd(`skew${Gd[g]}`,c,d,this.animationValues);c.render();for(const g in d)c.setStaticValue(g,d[g]),this.animationValues&&(this.animationValues[g]=d[g]);c.scheduleRender()}applyProjectionStyles(c,h){if(!this.instance||this.isSVG)return;if(!this.isVisible){c.visibility="hidden";return}const p=this.getTransformTemplate();if(this.needsReset){this.needsReset=!1,c.visibility="",c.opacity="",c.pointerEvents=Cc(h?.pointerEvents)||"",c.transform=p?p(this.latestValues,""):"none";return}const d=this.getLead();if(!this.projectionDelta||!this.layout||!d.target){this.options.layoutId&&(c.opacity=this.latestValues.opacity!==void 0?this.latestValues.opacity:1,c.pointerEvents=Cc(h?.pointerEvents)||""),this.hasProjected&&!Ls(this.latestValues)&&(c.transform=p?p({},""):"none",this.hasProjected=!1);return}c.visibility="";const g=d.animationValues||d.latestValues;this.applyTransformsToTarget();let v=EL(this.projectionDeltaWithTransform,this.treeScale,g);p&&(v=p(g,v)),c.transform=v;const{x:_,y:x}=this.projectionDelta;c.transformOrigin=`${_.origin*100}% ${x.origin*100}% 0`,d.animationValues?c.opacity=d===this?g.opacity??this.latestValues.opacity??1:this.preserveOpacity?this.latestValues.opacity:g.opacityExit:c.opacity=d===this?g.opacity!==void 0?g.opacity:"":g.opacityExit!==void 0?g.opacityExit:0;for(const E in Cl){if(g[E]===void 0)continue;const{correct:A,applyTo:S,isCSSVariable:y}=Cl[E],N=v==="none"?g[E]:A(g[E],d);if(S){const U=S.length;for(let w=0;w<U;w++)c[S[w]]=N}else y?this.options.visualElement.renderState.vars[E]=N:c[E]=N}this.options.layoutId&&(c.pointerEvents=d===this?Cc(h?.pointerEvents)||"":"none")}clearSnapshot(){this.resumeFrom=this.snapshot=void 0}resetTree(){this.root.nodes.forEach(c=>c.currentAnimation?.stop()),this.root.nodes.forEach(Cx),this.root.sharedNodes.clear()}}}function AL(i){i.updateLayout()}function RL(i){const t=i.resumeFrom?.snapshot||i.snapshot;if(i.isLead()&&i.layout&&t&&i.hasListeners("didUpdate")){const{layoutBox:n,measuredBox:s}=i.layout,{animationType:o}=i.options,u=t.source!==i.layout.source;o==="size"?gi(g=>{const v=u?t.measuredBox[g]:t.layoutBox[g],_=Hn(v);v.min=n[g].min,v.max=v.min+_}):jM(o,t.layoutBox,n)&&gi(g=>{const v=u?t.measuredBox[g]:t.layoutBox[g],_=Hn(n[g]);v.max=v.min+_,i.relativeTarget&&!i.currentAnimation&&(i.isProjectionDirty=!0,i.relativeTarget[g].max=i.relativeTarget[g].min+_)});const c=Wr();vl(c,n,t.layoutBox);const h=Wr();u?vl(h,i.applyTransform(s,!0),t.measuredBox):vl(h,n,t.layoutBox);const p=!XM(c);let d=!1;if(!i.resumeFrom){const g=i.getClosestProjectingParent();if(g&&!g.resumeFrom){const{snapshot:v,layout:_}=g;if(v&&_){const x=sn();_l(x,t.layoutBox,v.layoutBox);const E=sn();_l(E,n,_.layoutBox),qM(x,E)||(d=!0),g.options.layoutRoot&&(i.relativeTarget=E,i.relativeTargetOrigin=x,i.relativeParent=g)}}}i.notifyListeners("didUpdate",{layout:n,snapshot:t,delta:h,layoutDelta:c,hasLayoutChanged:p,hasRelativeLayoutChanged:d})}else if(i.isLead()){const{onExitComplete:n}=i.options;n&&n()}i.options.transition=void 0}function CL(i){i.parent&&(i.isProjecting()||(i.isProjectionDirty=i.parent.isProjectionDirty),i.isSharedProjectionDirty||(i.isSharedProjectionDirty=!!(i.isProjectionDirty||i.parent.isProjectionDirty||i.parent.isSharedProjectionDirty)),i.isTransformDirty||(i.isTransformDirty=i.parent.isTransformDirty))}function wL(i){i.isProjectionDirty=i.isSharedProjectionDirty=i.isTransformDirty=!1}function DL(i){i.clearSnapshot()}function Cx(i){i.clearMeasurements()}function wx(i){i.isLayoutDirty=!1}function UL(i){const{visualElement:t}=i.options;t&&t.getProps().onBeforeLayoutMeasure&&t.notify("BeforeLayoutMeasure"),i.resetTransform()}function Dx(i){i.finishAnimation(),i.targetDelta=i.relativeTarget=i.target=void 0,i.isProjectionDirty=!0}function LL(i){i.resolveTargetDelta()}function PL(i){i.calcProjection()}function NL(i){i.resetSkewAndRotation()}function OL(i){i.removeLeadSnapshot()}function Ux(i,t,n){i.translate=Ze(t.translate,0,n),i.scale=Ze(t.scale,1,n),i.origin=t.origin,i.originPoint=t.originPoint}function Lx(i,t,n,s){i.min=Ze(t.min,n.min,s),i.max=Ze(t.max,n.max,s)}function BL(i,t,n,s){Lx(i.x,t.x,n.x,s),Lx(i.y,t.y,n.y,s)}function IL(i){return i.animationValues&&i.animationValues.opacityExit!==void 0}const FL={duration:.45,ease:[.4,0,.1,1]},Px=i=>typeof navigator<"u"&&navigator.userAgent&&navigator.userAgent.toLowerCase().includes(i),Nx=Px("applewebkit/")&&!Px("chrome/")?Math.round:xi;function Ox(i){i.min=Nx(i.min),i.max=Nx(i.max)}function zL(i){Ox(i.x),Ox(i.y)}function jM(i,t,n){return i==="position"||i==="preserve-aspect"&&!q3(Ax(t),Ax(n),.2)}function VL(i){return i!==i.root&&i.scroll?.wasRoot}const HL=YM({attachResizeListener:(i,t)=>wl(i,"resize",t),measureScroll:()=>({x:document.documentElement.scrollLeft||document.body.scrollLeft,y:document.documentElement.scrollTop||document.body.scrollTop}),checkIsScrollRoot:()=>!0}),Xd={current:void 0},KM=YM({measureScroll:i=>({x:i.scrollLeft,y:i.scrollTop}),defaultParent:()=>{if(!Xd.current){const i=new HL({});i.mount(window),i.setOptions({layoutScroll:!0}),Xd.current=i}return Xd.current},resetTransform:(i,t)=>{i.style.transform=t!==void 0?t:"none"},checkIsScrollRoot:i=>window.getComputedStyle(i).position==="fixed"}),GL={pan:{Feature:rL},drag:{Feature:sL,ProjectionNode:KM,MeasureLayout:HM}};function Bx(i,t,n){const{props:s}=i;i.animationState&&s.whileHover&&i.animationState.setActive("whileHover",n==="Start");const o="onHover"+n,u=s[o];u&&ke.postRender(()=>u(t,zl(t)))}class kL extends ss{mount(){const{current:t}=this.node;t&&(this.unmount=dU(t,(n,s)=>(Bx(this.node,s,"Start"),o=>Bx(this.node,o,"End"))))}unmount(){}}class XL extends ss{constructor(){super(...arguments),this.isActive=!1}onFocus(){let t=!1;try{t=this.node.current.matches(":focus-visible")}catch{t=!0}!t||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!0),this.isActive=!0)}onBlur(){!this.isActive||!this.node.animationState||(this.node.animationState.setActive("whileFocus",!1),this.isActive=!1)}mount(){this.unmount=Bl(wl(this.node.current,"focus",()=>this.onFocus()),wl(this.node.current,"blur",()=>this.onBlur()))}unmount(){}}function Ix(i,t,n){const{props:s}=i;if(i.current instanceof HTMLButtonElement&&i.current.disabled)return;i.animationState&&s.whileTap&&i.animationState.setActive("whileTap",n==="Start");const o="onTap"+(n==="End"?"":n),u=s[o];u&&ke.postRender(()=>u(t,zl(t)))}class qL extends ss{mount(){const{current:t}=this.node;t&&(this.unmount=vU(t,(n,s)=>(Ix(this.node,s,"Start"),(o,{success:u})=>Ix(this.node,o,u?"End":"Cancel")),{useGlobalTarget:this.node.props.globalTapTarget}))}unmount(){}}const nm=new WeakMap,qd=new WeakMap,WL=i=>{const t=nm.get(i.target);t&&t(i)},YL=i=>{i.forEach(WL)};function jL({root:i,...t}){const n=i||document;qd.has(n)||qd.set(n,{});const s=qd.get(n),o=JSON.stringify(t);return s[o]||(s[o]=new IntersectionObserver(YL,{root:i,...t})),s[o]}function KL(i,t,n){const s=jL(t);return nm.set(i,n),s.observe(i),()=>{nm.delete(i),s.unobserve(i)}}const ZL={some:0,all:1};class QL extends ss{constructor(){super(...arguments),this.hasEnteredView=!1,this.isInView=!1}startObserver(){this.unmount();const{viewport:t={}}=this.node.getProps(),{root:n,margin:s,amount:o="some",once:u}=t,c={root:n?n.current:void 0,rootMargin:s,threshold:typeof o=="number"?o:ZL[o]},h=p=>{const{isIntersecting:d}=p;if(this.isInView===d||(this.isInView=d,u&&!d&&this.hasEnteredView))return;d&&(this.hasEnteredView=!0),this.node.animationState&&this.node.animationState.setActive("whileInView",d);const{onViewportEnter:g,onViewportLeave:v}=this.node.getProps(),_=d?g:v;_&&_(p)};return KL(this.node.current,c,h)}mount(){this.startObserver()}update(){if(typeof IntersectionObserver>"u")return;const{props:t,prevProps:n}=this.node;["amount","margin","root"].some(JL(t,n))&&this.startObserver()}unmount(){}}function JL({viewport:i={}},{viewport:t={}}={}){return n=>i[n]!==t[n]}const $L={inView:{Feature:QL},tap:{Feature:qL},focus:{Feature:XL},hover:{Feature:kL}},tP={layout:{ProjectionNode:KM,MeasureLayout:HM}},eP={...z3,...$L,...GL,...tP},xc=e3(eP,p3);function Yr(i){const t=pm(()=>Xs(i)),{isStatic:n}=Ft.useContext(Gc);if(n){const[,s]=Ft.useState(i);Ft.useEffect(()=>t.on("change",s),[])}return t}function ZM(i,t){const n=Yr(t()),s=()=>n.set(t());return s(),yS(()=>{const o=()=>ke.preRender(s,!1,!0),u=i.map(c=>c.on("change",o));return()=>{u.forEach(c=>c()),Ma(s)}}),n}function nP(i){ml.current=[],i();const t=ZM(ml.current,i);return ml.current=void 0,t}function iP(i,t,n,s){if(typeof i=="function")return nP(i);const o=yU(t,n,s);return Array.isArray(i)?Fx(i,o):Fx([i],([u])=>o(u))}function Fx(i,t){const n=pm(()=>[]);return ZM(i,()=>{n.length=0;const s=i.length;for(let o=0;o<s;o++)n[o]=i[o].get();return t(n)})}function cl(i,t={}){const{isStatic:n}=Ft.useContext(Gc),s=()=>bn(i)?i.get():i;if(n)return iP(s);const o=Yr(s());return Ft.useInsertionEffect(()=>xU(o,i,t),[o,JSON.stringify(t)]),o}const Wd={damping:30,stiffness:100,mass:2};function zx({imageSrc:i,altText:t="Tilted card image",captionText:n="",containerHeight:s="300px",containerWidth:o="100%",imageHeight:u="300px",imageWidth:c="300px",scaleOnHover:h=1.05,rotateAmplitude:p=15,showMobileWarning:d=!0,showTooltip:g=!0,overlayContent:v=null,displayOverlayContent:_=!1}){const x=Ft.useRef(null),E=Yr(),A=Yr(),S=cl(Yr(0),Wd),y=cl(Yr(0),Wd),N=cl(1,Wd),U=cl(0),w=cl(0,{stiffness:350,damping:30,mass:1}),[P,F]=Ft.useState(0);function z(C){if(!x.current)return;const H=x.current.getBoundingClientRect(),$=C.clientX-H.left-H.width/2,lt=C.clientY-H.top-H.height/2,ht=lt/(H.height/2)*-p,ot=$/(H.width/2)*p;S.set(ht),y.set(ot),E.set(C.clientX-H.left),A.set(C.clientY-H.top);const B=lt-P;w.set(-B*.6),F(lt)}function G(){N.set(h),U.set(1)}function D(){U.set(0),N.set(1),S.set(0),y.set(0),w.set(0)}return oe.jsxs("figure",{ref:x,className:"tilted-card-figure",style:{height:s,width:o},onMouseMove:z,onMouseEnter:G,onMouseLeave:D,children:[d&&oe.jsx("div",{className:"tilted-card-mobile-alert",children:"This effect is not optimized for mobile. Check on desktop."}),oe.jsxs(xc.div,{className:"tilted-card-inner",style:{width:c,height:u,rotateX:S,rotateY:y,scale:N},children:[oe.jsx(xc.img,{src:i,alt:t,className:"tilted-card-img",style:{width:c,height:u}}),_&&v&&oe.jsx(xc.div,{className:"tilted-card-overlay",children:v})]}),g&&oe.jsx(xc.figcaption,{className:"tilted-card-caption",style:{x:E,y:A,opacity:U,rotate:w},children:n})]})}var aP=Hx();function sP(){const[i,t]=Ft.useState(!1),[n,s]=Ft.useState(!1),[o,u]=Ft.useState(!1),c=()=>{o||u(!0)},h=p=>{p.target.closest&&p.target.closest("a, button, input, textarea, select, [data-no-toggle]")||s(d=>!d)};return aP.createPortal(oe.jsx("div",{className:"glass-header-wrapper",style:{position:"fixed",top:"10px",left:"50%",transform:"translateX(0%)",zIndex:25,pointerEvents:"auto"},children:oe.jsx(fb,{width:n?"calc(100vw - 40px)":"70vw",height:n?"300px":"100px",borderRadius:80,className:`glass-header ${o?"header-pulse":""}`,style:{position:"relative",width:"88vw",transition:"height 0.5s cubic-bezier(.2,.9,.2,1), width 0.5s cubic-bezier(.2,.9,.2,1), transform 0.2s",overflow:"hidden",cursor:"pointer",display:"flex",flexDirection:"column",alignItems:"center",transform:"translateX(-50%)",justifyContent:"flex-start"},onClick:h,onMouseEnter:c,onAnimationEnd:()=>u(!1),children:oe.jsxs("div",{style:{display:"flex",alignItems:"center",justifyContent:"center",width:"100%",height:"80px",padding:"0 2rem",boxSizing:"border-box",pointerEvents:"auto",gap:"20vw",flexShrink:0},children:[oe.jsx("h2",{className:"header-text",style:{margin:0,padding:0},children:"Products"}),oe.jsx("div",{className:"logo-ascii-wrapper",style:{cursor:"pointer",display:"inline-flex",justifyContent:"center",alignItems:"center",flexShrink:0,transformOrigin:"center",transition:"transform 0.5s ease"},children:oe.jsx(TD,{text:"",enableWaves:i,asciiFontSize:1,width:120,height:120,style:{display:"inline-block"}})}),oe.jsx("h2",{className:"header-text",style:{margin:0,padding:0},children:"Demo"})]})})}),document.body)}function rP(){return oe.jsxs("div",{style:{width:"100%",height:"100vh",background:"black"},children:[oe.jsx(sP,{}),oe.jsxs("div",{style:{display:"flex",gap:"40px",paddingTop:"200px",justifyContent:"center",alignItems:"center",flexWrap:"wrap",zIndex:1},children:[oe.jsx("img",{src:"https://assets.tre.se/images/accessories/se/apple/apple-airpods-pro-3/apple-airpods-pro-3-with-case.png"}),oe.jsx(zx,{imageSrc:"https://i.scdn.co/image/ab67616d0000b273d9985092cd88bffd97653b58",altText:"Kendrick Lamar - GNX Album Cover",captionText:"Kendrick Lamar - GNX",containerHeight:"300px",containerWidth:"300px",imageHeight:"300px",imageWidth:"300px",zIndex:"1",rotateAmplitude:20,scaleOnHover:1.1,showMobileWarning:!1,showTooltip:!0,displayOverlayContent:!0,overlayContent:oe.jsx("p",{className:"tilted-card-demo-text",children:"Kendrick Lamar - GNX"})}),oe.jsx(zx,{imageSrc:"https://m.media-amazon.com/images/I/61fXEwg-lAL._UF1000,1000_QL80_.jpg",altText:"Eminem - Recovery Album Cover",captionText:"Eminem - Recovery",containerHeight:"300px",containerWidth:"300px",imageHeight:"300px",imageWidth:"300px",zIndex:"1",rotateAmplitude:20,scaleOnHover:1.1,showMobileWarning:!1,showTooltip:!0,displayOverlayContent:!0,overlayContent:oe.jsx("p",{className:"tilted-card-demo-text",children:"Eminem - Recovery"})}),oe.jsx("p",{children:"Lorem ipsum, dolor sit amet consectetur adipisicing elit. Ratione velit quod est ut cupiditate reiciendis delectus quis magnam numquam asperiores expedita veritatis autem aut, ullam labore vero suscipit saepe quia. Eos, ducimus tempora. Tenetur aspernatur illum distinctio autem quo ullam, numquam quos quia dicta ipsum eligendi dolor beatae reiciendis a, vitae doloribus similique nobis officia quibusdam minima totam atque? Nobis! Odio quaerat voluptatibus, molestias, modi fugiat repellat, illo consectetur expedita nulla reiciendis explicabo mollitia esse quidem molestiae deserunt soluta vero saepe. Suscipit mollitia rerum libero provident quasi eaque fuga aliquam? Doloribus velit, provident nostrum numquam eius fugit libero, natus expedita, architecto repellendus odit? Eos sequi ullam est ipsam, natus libero corporis deserunt necessitatibus iusto eaque repellendus corrupti consequuntur fuga error. Provident numquam aut magni similique voluptate fugit impedit quia? Qui vitae dolorum sequi, illo blanditiis voluptatibus optio veniam nam ad, dignissimos, earum quis tempora eos atque laudantium voluptates odit unde. Recusandae error sit quaerat dolore totam assumenda, saepe tempore magni ad autem officiis quod facere dignissimos delectus consequuntur. A blanditiis voluptatem soluta cumque laboriosam nulla repellendus in quas! Eum, explicabo! Obcaecati distinctio esse amet maxime recusandae alias harum eligendi aliquid delectus consectetur vitae iusto autem, reprehenderit voluptatem voluptatum pariatur eaque! Autem qui, alias ab quod harum consequuntur nihil reiciendis omnis! Numquam assumenda nobis facere eum debitis quaerat. Porro accusamus modi atque ipsa, quas laboriosam tempore, earum dolorem voluptate temporibus inventore non quibusdam odit in, enim nisi est dolor quae iure. Mollitia consequuntur, quo ullam vitae rem nisi id officiis asperiores dolores quod adipisci atque impedit veniam autem. Magnam corporis, quod aperiam nihil molestias optio odio, vitae eligendi excepturi a id. Nam accusantium explicabo expedita. Odit, cupiditate officia. Perferendis iste minima quaerat recusandae culpa numquam asperiores totam odio. Consectetur dignissimos consequuntur numquam obcaecati pariatur quos praesentium maxime, at soluta iusto accusamus! Id, minus. Alias unde nobis quos optio adipisci impedit tempora ipsam repudiandae saepe harum dicta maxime, sit omnis repellat fugit dolorum voluptas nihil aperiam culpa dolore. At eius facere magnam! Quia quae voluptates animi accusantium, cumque ducimus magnam error temporibus voluptatem sit dolorem eveniet iusto nobis nisi doloribus pariatur inventore aliquid a illo reprehenderit repellat, dolore, ea fuga! Totam, quibusdam? Ea beatae sit quae possimus, fugit eius quidem! Itaque iure facilis ab earum provident aspernatur mollitia iste eum et cum officiis numquam inventore reiciendis debitis, atque in doloribus, velit quisquam? Possimus, saepe eius, vero voluptatem sequi dolor rerum quaerat est, earum culpa veniam. Exercitationem itaque sed nam nemo, accusantium officia suscipit voluptatem alias nihil praesentium, eius consectetur quas dolorum fugiat. Maxime, dicta. Vero amet reprehenderit dicta dolorum, fugiat laborum iste quasi recusandae alias eveniet quaerat odit, accusantium illo! Laborum possimus provident quae sapiente consequatur perspiciatis amet ullam explicabo aperiam accusamus! Quas, accusamus ab sequi nesciunt dolorem ducimus minus iusto, non illum consectetur culpa aliquid doloremque delectus incidunt magnam voluptatum animi? Ut ipsum similique cum. Eius voluptas magni unde explicabo temporibus. Reiciendis nobis ratione dolore molestiae. Quasi repellat molestias ipsam perferendis hic fuga quod dolores esse laboriosam culpa nesciunt, eum ab sapiente quo earum obcaecati eligendi doloremque minima accusantium delectus sunt. Voluptas, qui? Accusantium, repellendus. Illum iusto, id non magni porro pariatur eius rem adipisci ab, sunt, labore exercitationem doloremque! Accusamus eaque sequi voluptas quis reprehenderit optio sint dolorum autem. Non! Pariatur excepturi sunt explicabo tempore dolore! Sequi consectetur alias molestias quibusdam? Distinctio tempora cumque maxime voluptatibus ad magnam libero labore autem minima eaque, ipsa nulla maiores eligendi facere a minus? Aspernatur numquam veritatis ad architecto, nihil autem aperiam iste facilis necessitatibus nobis laborum ex! Dolores incidunt ratione minus sunt tempora laboriosam dignissimos possimus sapiente modi. Maxime porro quidem consectetur corporis. Officia quaerat deserunt iusto, dolor necessitatibus, aliquam ea deleniti explicabo repudiandae nobis eaque fuga illo magni. Voluptate aspernatur libero illum vel maiores nihil maxime, porro consequuntur eius minima! Aspernatur, quibusdam? Ipsa obcaecati laudantium nemo doloribus quisquam atque, odio est tenetur iste aspernatur voluptate exercitationem sint sapiente quis fugiat cum voluptatibus officiis reiciendis suscipit? Amet incidunt numquam eum voluptatibus iusto quidem. Magnam commodi aut, ad architecto harum consequatur, provident exercitationem aperiam quidem assumenda possimus ipsum debitis reprehenderit animi asperiores pariatur eaque fugiat iure veniam numquam facere? Excepturi, commodi explicabo! Possimus, voluptatem? Quia nemo saepe velit architecto veritatis. Laboriosam aliquid, laborum, autem quisquam sequi blanditiis vitae, magni adipisci quaerat sit impedit vero aspernatur veritatis sed odio. Et nostrum accusantium illo corrupti debitis. Dolore iure nostrum eius eveniet unde, aliquam magnam ullam maiores quasi soluta. Minus similique debitis ipsa quae labore ipsum consequuntur, corrupti dolore magnam, quisquam aut amet nostrum, architecto soluta recusandae. Iste vero atque maxime illo vitae cumque temporibus quae itaque quaerat corrupti animi dolorem aut, ducimus veritatis unde ratione earum rem odio natus eos, obcaecati quos quas asperiores? Perspiciatis, quod! Quam nesciunt voluptates adipisci culpa distinctio esse vel eius. Unde enim dolores doloribus inventore voluptates obcaecati rerum officia facere earum eveniet voluptas, veritatis non, a laborum, aliquam est laudantium nemo? Libero odio modi, eius aperiam harum, ipsa placeat nostrum quae cumque molestiae deserunt! Autem beatae nulla ab nihil harum. Blanditiis sapiente mollitia similique assumenda magni officiis a dolore, in natus. Temporibus ad facere nostrum beatae recusandae atque, numquam ullam ipsa nobis ex fuga cumque? Nulla itaque vel inventore sequi cumque beatae vitae, sunt fugit incidunt quae consequuntur minima repellat ullam? Reprehenderit tempora sit adipisci in nisi quia cumque ipsa facere ad, voluptatem illum, assumenda quaerat fuga quis recusandae possimus minima nemo ut iste aliquam. Nostrum explicabo molestias a incidunt ipsa."})]})]})}cb.createRoot(document.getElementById("root")).render(oe.jsx(ib.StrictMode,{children:oe.jsx(rP,{})}));
