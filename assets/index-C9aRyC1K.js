(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))s(l);new MutationObserver(l=>{for(const u of l)if(u.type==="childList")for(const d of u.addedNodes)d.tagName==="LINK"&&d.rel==="modulepreload"&&s(d)}).observe(document,{childList:!0,subtree:!0});function i(l){const u={};return l.integrity&&(u.integrity=l.integrity),l.referrerPolicy&&(u.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?u.credentials="include":l.crossOrigin==="anonymous"?u.credentials="omit":u.credentials="same-origin",u}function s(l){if(l.ep)return;l.ep=!0;const u=i(l);fetch(l.href,u)}})();function xm(o){return o&&o.__esModule&&Object.prototype.hasOwnProperty.call(o,"default")?o.default:o}var ph={exports:{}},vl={};/**
 * @license React
 * react-jsx-runtime.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var j_;function fE(){if(j_)return vl;j_=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.fragment");function i(s,l,u){var d=null;if(u!==void 0&&(d=""+u),l.key!==void 0&&(d=""+l.key),"key"in l){u={};for(var h in l)h!=="key"&&(u[h]=l[h])}else u=l;return l=u.ref,{$$typeof:o,type:s,key:d,ref:l!==void 0?l:null,props:u}}return vl.Fragment=t,vl.jsx=i,vl.jsxs=i,vl}var Y_;function dE(){return Y_||(Y_=1,ph.exports=fE()),ph.exports}var y=dE(),mh={exports:{}},ct={};/**
 * @license React
 * react.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Z_;function hE(){if(Z_)return ct;Z_=1;var o=Symbol.for("react.transitional.element"),t=Symbol.for("react.portal"),i=Symbol.for("react.fragment"),s=Symbol.for("react.strict_mode"),l=Symbol.for("react.profiler"),u=Symbol.for("react.consumer"),d=Symbol.for("react.context"),h=Symbol.for("react.forward_ref"),p=Symbol.for("react.suspense"),g=Symbol.for("react.memo"),S=Symbol.for("react.lazy"),v=Symbol.for("react.activity"),x=Symbol.for("react.view_transition"),M=Symbol.iterator;function T(U){return U===null||typeof U!="object"?null:(U=M&&U[M]||U["@@iterator"],typeof U=="function"?U:null)}var D={isMounted:function(){return!1},enqueueForceUpdate:function(){},enqueueReplaceState:function(){},enqueueSetState:function(){}},b=Object.assign,E={};function N(U,ee,ve){this.props=U,this.context=ee,this.refs=E,this.updater=ve||D}N.prototype.isReactComponent={},N.prototype.setState=function(U,ee){if(typeof U!="object"&&typeof U!="function"&&U!=null)throw Error("takes an object of state variables to update or a function which returns an object of state variables.");this.updater.enqueueSetState(this,U,ee,"setState")},N.prototype.forceUpdate=function(U){this.updater.enqueueForceUpdate(this,U,"forceUpdate")};function I(){}I.prototype=N.prototype;function L(U,ee,ve){this.props=U,this.context=ee,this.refs=E,this.updater=ve||D}var F=L.prototype=new I;F.constructor=L,b(F,N.prototype),F.isPureReactComponent=!0;var O=Array.isArray;function m(){}var A={H:null,A:null,T:null,S:null},B=Object.prototype.hasOwnProperty;function z(U,ee,ve){var ye=ve.ref;return{$$typeof:o,type:U,key:ee,ref:ye!==void 0?ye:null,props:ve}}function H(U,ee){return z(U.type,ee,U.props)}function X(U){return typeof U=="object"&&U!==null&&U.$$typeof===o}function K(U){var ee={"=":"=0",":":"=2"};return"$"+U.replace(/[=:]/g,function(ve){return ee[ve]})}var G=/\/+/g;function te(U,ee){return typeof U=="object"&&U!==null&&U.key!=null?K(""+U.key):ee.toString(36)}function Z(U){switch(U.status){case"fulfilled":return U.value;case"rejected":throw U.reason;default:switch(typeof U.status=="string"?U.then(m,m):(U.status="pending",U.then(function(ee){U.status==="pending"&&(U.status="fulfilled",U.value=ee)},function(ee){U.status==="pending"&&(U.status="rejected",U.reason=ee)})),U.status){case"fulfilled":return U.value;case"rejected":throw U.reason}}throw U}function Y(U,ee,ve,ye,Me){var Le=typeof U;(Le==="undefined"||Le==="boolean")&&(U=null);var Je=!1;if(U===null)Je=!0;else switch(Le){case"bigint":case"string":case"number":Je=!0;break;case"object":switch(U.$$typeof){case o:case t:Je=!0;break;case S:return Je=U._init,Y(Je(U._payload),ee,ve,ye,Me)}}if(Je)return Me=Me(U),Je=ye===""?"."+te(U,0):ye,O(Me)?(ve="",Je!=null&&(ve=Je.replace(G,"$&/")+"/"),Y(Me,ee,ve,"",function(at){return at})):Me!=null&&(X(Me)&&(Me=H(Me,ve+(Me.key==null||U&&U.key===Me.key?"":(""+Me.key).replace(G,"$&/")+"/")+Je)),ee.push(Me)),1;Je=0;var Te=ye===""?".":ye+":";if(O(U))for(var ze=0;ze<U.length;ze++)ye=U[ze],Le=Te+te(ye,ze),Je+=Y(ye,ee,ve,Le,Me);else if(ze=T(U),typeof ze=="function")for(U=ze.call(U),ze=0;!(ye=U.next()).done;)ye=ye.value,Le=Te+te(ye,ze++),Je+=Y(ye,ee,ve,Le,Me);else if(Le==="object"){if(typeof U.then=="function")return Y(Z(U),ee,ve,ye,Me);throw ee=String(U),Error("Objects are not valid as a React child (found: "+(ee==="[object Object]"?"object with keys {"+Object.keys(U).join(", ")+"}":ee)+"). If you meant to render a collection of children, use an array instead.")}return Je}function he(U,ee,ve){if(U==null)return U;var ye=[],Me=0;return Y(U,ye,"","",function(Le){return ee.call(ve,Le,Me++)}),ye}function re(U){if(U._status===-1){var ee=U._result,ve=ee();ve.then(function(ye){(U._status===0||U._status===-1)&&(U._status=1,U._result=ye,ve.status===void 0&&(ve.status="fulfilled",ve.value=ye))},function(ye){(U._status===0||U._status===-1)&&(U._status=2,U._result=ye,ve.status===void 0&&(ve.status="rejected",ve.reason=ye))}),U._status===-1&&(U._status=0,U._result=ve)}if(U._status===1)return U._result.default;throw U._result}var fe=typeof reportError=="function"?reportError:function(U){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var ee=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof U=="object"&&U!==null&&typeof U.message=="string"?String(U.message):String(U),error:U});if(!window.dispatchEvent(ee))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",U);return}console.error(U)};function Ee(U){var ee=A.T,ve={};ve.types=ee!==null?ee.types:null,A.T=ve;try{var ye=U(),Me=A.S;Me!==null&&Me(ve,ye),typeof ye=="object"&&ye!==null&&typeof ye.then=="function"&&ye.then(m,fe)}catch(Le){fe(Le)}finally{ee!==null&&ve.types!==null&&(ee.types=ve.types),A.T=ee}}function Ve(U){var ee=A.T;if(ee!==null){var ve=ee.types;ve===null?ee.types=[U]:ve.indexOf(U)===-1&&ve.push(U)}else Ee(Ve.bind(null,U))}var $e={map:he,forEach:function(U,ee,ve){he(U,function(){ee.apply(this,arguments)},ve)},count:function(U){var ee=0;return he(U,function(){ee++}),ee},toArray:function(U){return he(U,function(ee){return ee})||[]},only:function(U){if(!X(U))throw Error("React.Children.only expected to receive a single React element child.");return U}};return ct.Activity=v,ct.Children=$e,ct.Component=N,ct.Fragment=i,ct.Profiler=l,ct.PureComponent=L,ct.StrictMode=s,ct.Suspense=p,ct.ViewTransition=x,ct.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=A,ct.__COMPILER_RUNTIME={__proto__:null,c:function(U){return A.H.useMemoCache(U)}},ct.addTransitionType=Ve,ct.cache=function(U){return function(){return U.apply(null,arguments)}},ct.cacheSignal=function(){return null},ct.cloneElement=function(U,ee,ve){if(U==null)throw Error("The argument must be a React element, but you passed "+U+".");var ye=b({},U.props),Me=U.key;if(ee!=null)for(Le in ee.key!==void 0&&(Me=""+ee.key),ee)!B.call(ee,Le)||Le==="key"||Le==="__self"||Le==="__source"||Le==="ref"&&ee.ref===void 0||(ye[Le]=ee[Le]);var Le=arguments.length-2;if(Le===1)ye.children=ve;else if(1<Le){for(var Je=Array(Le),Te=0;Te<Le;Te++)Je[Te]=arguments[Te+2];ye.children=Je}return z(U.type,Me,ye)},ct.createContext=function(U){return U={$$typeof:d,_currentValue:U,_currentValue2:U,_threadCount:0,Provider:null,Consumer:null},U.Provider=U,U.Consumer={$$typeof:u,_context:U},U},ct.createElement=function(U,ee,ve){var ye,Me={},Le=null;if(ee!=null)for(ye in ee.key!==void 0&&(Le=""+ee.key),ee)B.call(ee,ye)&&ye!=="key"&&ye!=="__self"&&ye!=="__source"&&(Me[ye]=ee[ye]);var Je=arguments.length-2;if(Je===1)Me.children=ve;else if(1<Je){for(var Te=Array(Je),ze=0;ze<Je;ze++)Te[ze]=arguments[ze+2];Me.children=Te}if(U&&U.defaultProps)for(ye in Je=U.defaultProps,Je)Me[ye]===void 0&&(Me[ye]=Je[ye]);return z(U,Le,Me)},ct.createRef=function(){return{current:null}},ct.forwardRef=function(U){return{$$typeof:h,render:U}},ct.isValidElement=X,ct.lazy=function(U){return{$$typeof:S,_payload:{_status:-1,_result:U},_init:re}},ct.memo=function(U,ee){return{$$typeof:g,type:U,compare:ee===void 0?null:ee}},ct.startTransition=Ee,ct.unstable_useCacheRefresh=function(){return A.H.useCacheRefresh()},ct.use=function(U){return A.H.use(U)},ct.useActionState=function(U,ee,ve){return A.H.useActionState(U,ee,ve)},ct.useCallback=function(U,ee){return A.H.useCallback(U,ee)},ct.useContext=function(U){return A.H.useContext(U)},ct.useDebugValue=function(){},ct.useDeferredValue=function(U,ee){return A.H.useDeferredValue(U,ee)},ct.useEffect=function(U,ee){return A.H.useEffect(U,ee)},ct.useEffectEvent=function(U){return A.H.useEffectEvent(U)},ct.useId=function(){return A.H.useId()},ct.useImperativeHandle=function(U,ee,ve){return A.H.useImperativeHandle(U,ee,ve)},ct.useInsertionEffect=function(U,ee){return A.H.useInsertionEffect(U,ee)},ct.useLayoutEffect=function(U,ee){return A.H.useLayoutEffect(U,ee)},ct.useMemo=function(U,ee){return A.H.useMemo(U,ee)},ct.useOptimistic=function(U,ee){return A.H.useOptimistic(U,ee)},ct.useReducer=function(U,ee,ve){return A.H.useReducer(U,ee,ve)},ct.useRef=function(U){return A.H.useRef(U)},ct.useState=function(U){return A.H.useState(U)},ct.useSyncExternalStore=function(U,ee,ve){return A.H.useSyncExternalStore(U,ee,ve)},ct.useTransition=function(){return A.H.useTransition()},ct.version="19.3.1",ct}var K_;function Sm(){return K_||(K_=1,mh.exports=hE()),mh.exports}var Lt=Sm();const pE=xm(Lt);var gh={exports:{}},_l={},vh={exports:{}},_h={};/**
 * @license React
 * scheduler.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var Q_;function mE(){return Q_||(Q_=1,(function(o){function t(Z,Y){var he=Z.length;Z.push(Y);e:for(;0<he;){var re=he-1>>>1,fe=Z[re];if(0<l(fe,Y))Z[re]=Y,Z[he]=fe,he=re;else break e}}function i(Z){return Z.length===0?null:Z[0]}function s(Z){if(Z.length===0)return null;var Y=Z[0],he=Z.pop();if(he!==Y){Z[0]=he;e:for(var re=0,fe=Z.length,Ee=fe>>>1;re<Ee;){var Ve=2*(re+1)-1,$e=Z[Ve],U=Ve+1,ee=Z[U];if(0>l($e,he))U<fe&&0>l(ee,$e)?(Z[re]=ee,Z[U]=he,re=U):(Z[re]=$e,Z[Ve]=he,re=Ve);else if(U<fe&&0>l(ee,he))Z[re]=ee,Z[U]=he,re=U;else break e}}return Y}function l(Z,Y){var he=Z.sortIndex-Y.sortIndex;return he!==0?he:Z.id-Y.id}if(o.unstable_now=void 0,typeof performance=="object"&&typeof performance.now=="function"){var u=performance;o.unstable_now=function(){return u.now()}}else{var d=Date,h=d.now();o.unstable_now=function(){return d.now()-h}}var p=[],g=[],S=1,v=null,x=3,M=!1,T=!1,D=!1,b=!1,E=typeof setTimeout=="function"?setTimeout:null,N=typeof clearTimeout=="function"?clearTimeout:null,I=typeof setImmediate<"u"?setImmediate:null;function L(Z){for(var Y=i(g);Y!==null;){if(Y.callback===null)s(g);else if(Y.startTime<=Z)s(g),Y.sortIndex=Y.expirationTime,t(p,Y);else break;Y=i(g)}}function F(Z){if(D=!1,L(Z),!T)if(i(p)!==null)T=!0,O||(O=!0,X());else{var Y=i(g);Y!==null&&te(F,Y.startTime-Z)}}var O=!1,m=-1,A=5,B=-1;function z(){return b?!0:!(o.unstable_now()-B<A)}function H(){if(b=!1,O){var Z=o.unstable_now();B=Z;var Y=!0;try{e:{T=!1,D&&(D=!1,N(m),m=-1),M=!0;var he=x;try{t:{for(L(Z),v=i(p);v!==null&&!(v.expirationTime>Z&&z());){var re=v.callback;if(typeof re=="function"){v.callback=null,x=v.priorityLevel;var fe=re(v.expirationTime<=Z);if(Z=o.unstable_now(),typeof fe=="function"){v.callback=fe,L(Z),Y=!0;break t}v===i(p)&&s(p),L(Z)}else s(p);v=i(p)}if(v!==null)Y=!0;else{var Ee=i(g);Ee!==null&&te(F,Ee.startTime-Z),Y=!1}}break e}finally{v=null,x=he,M=!1}Y=void 0}}finally{Y?X():O=!1}}}var X;if(typeof I=="function")X=function(){I(H)};else if(typeof MessageChannel<"u"){var K=new MessageChannel,G=K.port2;K.port1.onmessage=H,X=function(){G.postMessage(null)}}else X=function(){E(H,0)};function te(Z,Y){m=E(function(){Z(o.unstable_now())},Y)}o.unstable_IdlePriority=5,o.unstable_ImmediatePriority=1,o.unstable_LowPriority=4,o.unstable_NormalPriority=3,o.unstable_Profiling=null,o.unstable_UserBlockingPriority=2,o.unstable_cancelCallback=function(Z){Z.callback=null},o.unstable_forceFrameRate=function(Z){0>Z||125<Z?console.error("forceFrameRate takes a positive int between 0 and 125, forcing frame rates higher than 125 fps is not supported"):A=0<Z?Math.floor(1e3/Z):5},o.unstable_getCurrentPriorityLevel=function(){return x},o.unstable_next=function(Z){switch(x){case 1:case 2:case 3:var Y=3;break;default:Y=x}var he=x;x=Y;try{return Z()}finally{x=he}},o.unstable_requestPaint=function(){b=!0},o.unstable_runWithPriority=function(Z,Y){switch(Z){case 1:case 2:case 3:case 4:case 5:break;default:Z=3}var he=x;x=Z;try{return Y()}finally{x=he}},o.unstable_scheduleCallback=function(Z,Y,he){var re=o.unstable_now();switch(typeof he=="object"&&he!==null?(he=he.delay,he=typeof he=="number"&&0<he?re+he:re):he=re,Z){case 1:var fe=-1;break;case 2:fe=250;break;case 5:fe=1073741823;break;case 4:fe=1e4;break;default:fe=5e3}return fe=he+fe,Z={id:S++,callback:Y,priorityLevel:Z,startTime:he,expirationTime:fe,sortIndex:-1},he>re?(Z.sortIndex=he,t(g,Z),i(p)===null&&Z===i(g)&&(D?(N(m),m=-1):D=!0,te(F,he-re))):(Z.sortIndex=fe,t(p,Z),T||M||(T=!0,O||(O=!0,X()))),Z},o.unstable_shouldYield=z,o.unstable_wrapCallback=function(Z){var Y=x;return function(){var he=x;x=Y;try{return Z.apply(this,arguments)}finally{x=he}}}})(_h)),_h}var J_;function gE(){return J_||(J_=1,vh.exports=mE()),vh.exports}var xh={exports:{}},Hn={};/**
 * @license React
 * react-dom.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var $_;function vE(){if($_)return Hn;$_=1;var o=Sm();function t(S){var v="https://react.dev/errors/"+S;if(1<arguments.length){v+="?args[]="+encodeURIComponent(arguments[1]);for(var x=2;x<arguments.length;x++)v+="&args[]="+encodeURIComponent(arguments[x])}return"Minified React error #"+S+"; visit "+v+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function i(){}var s={d:{f:i,r:function(){throw Error(t(522))},D:i,C:i,L:i,m:i,X:i,S:i,M:i},p:0,findDOMNode:null},l=Symbol.for("react.portal"),u=Symbol.for("react.recoverable"),d=Symbol.for("react.optimistic_key");function h(S,v,x){var M=3<arguments.length&&arguments[3]!==void 0?arguments[3]:null;return{$$typeof:l,key:M==null?null:M===d?d:""+M,children:S,containerInfo:v,implementation:x}}var p=o.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE;function g(S,v){if(S==="font")return"";if(typeof v=="string")return v==="use-credentials"?v:""}return Hn.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE=s,Hn.browser=function(S){return{$$typeof:u,_reason:S}},Hn.createPortal=function(S,v){var x=2<arguments.length&&arguments[2]!==void 0?arguments[2]:null;if(!v||v.nodeType!==1&&v.nodeType!==9&&v.nodeType!==11)throw Error(t(299));return h(S,v,null,x)},Hn.flushSync=function(S){var v=p.T,x=s.p;try{if(p.T=null,s.p=2,S)return S()}finally{p.T=v,s.p=x,s.d.f()}},Hn.preconnect=function(S,v){typeof S=="string"&&(v?(v=v.crossOrigin,v=typeof v=="string"?v==="use-credentials"?v:"":void 0):v=null,s.d.C(S,v))},Hn.prefetchDNS=function(S){typeof S=="string"&&s.d.D(S)},Hn.preinit=function(S,v){if(typeof S=="string"&&v&&typeof v.as=="string"){var x=v.as,M=g(x,v.crossOrigin),T=typeof v.integrity=="string"?v.integrity:void 0,D=typeof v.fetchPriority=="string"?v.fetchPriority:void 0;x==="style"?s.d.S(S,typeof v.precedence=="string"?v.precedence:void 0,{crossOrigin:M,integrity:T,fetchPriority:D}):x==="script"&&s.d.X(S,{crossOrigin:M,integrity:T,fetchPriority:D,nonce:typeof v.nonce=="string"?v.nonce:void 0})}},Hn.preinitModule=function(S,v){if(typeof S=="string")if(typeof v=="object"&&v!==null){if(v.as==null||v.as==="script"){var x=g(v.as,v.crossOrigin);s.d.M(S,{crossOrigin:x,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}}else v==null&&s.d.M(S)},Hn.preload=function(S,v){if(typeof S=="string"&&typeof v=="object"&&v!==null&&typeof v.as=="string"){var x=v.as,M=g(x,v.crossOrigin);s.d.L(S,x,{crossOrigin:M,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,type:typeof v.type=="string"?v.type:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0,referrerPolicy:typeof v.referrerPolicy=="string"?v.referrerPolicy:void 0,imageSrcSet:typeof v.imageSrcSet=="string"?v.imageSrcSet:void 0,imageSizes:typeof v.imageSizes=="string"?v.imageSizes:void 0,media:typeof v.media=="string"?v.media:void 0})}},Hn.preloadModule=function(S,v){if(typeof S=="string")if(v){var x=g(v.as,v.crossOrigin);s.d.m(S,{as:typeof v.as=="string"&&v.as!=="script"?v.as:void 0,crossOrigin:x,integrity:typeof v.integrity=="string"?v.integrity:void 0,nonce:typeof v.nonce=="string"?v.nonce:void 0,fetchPriority:typeof v.fetchPriority=="string"?v.fetchPriority:void 0})}else s.d.m(S)},Hn.requestFormReset=function(S){s.d.r(S)},Hn.unstable_batchedUpdates=function(S,v){return S(v)},Hn.useFormState=function(S,v,x){return p.H.useFormState(S,v,x)},Hn.useFormStatus=function(){return p.H.useHostTransitionStatus()},Hn.version="19.3.1",Hn}var ex;function _E(){if(ex)return xh.exports;ex=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),xh.exports=vE(),xh.exports}/**
 * @license React
 * react-dom-client.production.js
 *
 * Copyright (c) Meta Platforms, Inc. and affiliates.
 *
 * This source code is licensed under the MIT license found in the
 * LICENSE file in the root directory of this source tree.
 */var tx;function xE(){if(tx)return _l;tx=1;var o=gE(),t=Sm(),i=_E();function s(e){var n="https://react.dev/errors/"+e;if(1<arguments.length){n+="?args[]="+encodeURIComponent(arguments[1]);for(var a=2;a<arguments.length;a++)n+="&args[]="+encodeURIComponent(arguments[a])}return"Minified React error #"+e+"; visit "+n+" for the full message or use the non-minified dev environment for full errors and additional helpful warnings."}function l(e){return!(!e||e.nodeType!==1&&e.nodeType!==9&&e.nodeType!==11)}function u(e){for(var n=e,a=n;a&&!a.alternate;)n=a,(n.flags&4098)!==0&&(e=n.return),a=n.return;for(;n.return;)n=n.return;return n.tag===3?e:null}function d(e){if(e.tag===13){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function h(e){if(e.tag===31){var n=e.memoizedState;if(n===null&&(e=e.alternate,e!==null&&(n=e.memoizedState)),n!==null)return n.dehydrated}return null}function p(e){if(u(e)!==e)throw Error(s(188))}function g(e){var n=e.alternate;if(!n){if(n=u(e),n===null)throw Error(s(188));return n!==e?null:e}for(var a=e,r=n;;){var c=a.return;if(c===null)break;var f=c.alternate;if(f===null){if(r=c.return,r!==null){a=r;continue}break}if(c.child===f.child){for(f=c.child;f;){if(f===a)return p(c),e;if(f===r)return p(c),n;f=f.sibling}throw Error(s(188))}if(a.return!==r.return)a=c,r=f;else{for(var _=!1,C=c.child;C;){if(C===a){_=!0,a=c,r=f;break}if(C===r){_=!0,r=c,a=f;break}C=C.sibling}if(!_){for(C=f.child;C;){if(C===a){_=!0,a=f,r=c;break}if(C===r){_=!0,r=f,a=c;break}C=C.sibling}if(!_)throw Error(s(189))}}if(a.alternate!==r)throw Error(s(190))}if(a.tag!==3)throw Error(s(188));return a.stateNode.current===a?e:n}function S(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e;for(e=e.child;e!==null;){if(n=S(e),n!==null)return n;e=e.sibling}return null}function v(e,n,a,r,c,f){for(;e!==null;){if((e.tag===5||e.tag===27||e.tag===6)&&a(e,r,c,f)||(e.tag!==22||e.memoizedState===null)&&(n||e.tag!==5&&e.tag!==27)&&v(e.child,n,a,r,c,f))return!0;e=e.sibling}return!1}function x(e){for(e=e.return;e!==null;){if(e.tag===3||e.tag===5||e.tag===27)return e;e=e.return}return null}function M(e){var n=!1;for(e=e.return;e!==null&&(e.tag===4&&(n=!0),!(e.tag===3||e.tag===5||e.tag===27));)e=e.return;return n}function T(e){var n=[null,null],a=x(e);return a===null||D(n,e,a.child,{foundSelf:!1}),n}function D(e,n,a,r){for(;a!==null;){if(a===n)r.foundSelf=!0;else if(a.tag===5||a.tag===27||a.tag===6){if(r.foundSelf)return e[1]=a,!0;e[0]=a}else if((a.tag!==22||a.memoizedState===null)&&D(e,n,a.child,r))return!0;a=a.sibling}return!1}function b(e){switch(e.tag){case 5:case 27:case 6:return e.stateNode;case 3:return e.stateNode.containerInfo;default:throw Error(s(559))}}var E=null,N=null;function I(e,n,a){return e===a?!0:e===n?(E=e,!0):!1}function L(e,n,a){return e===a?(N=e,!1):e===n?(N!==null&&(E=e),!0):!1}function F(e){if(e===null)return null;do e=e===null?null:e.return;while(e&&e.tag!==5&&e.tag!==27&&e.tag!==3);return e||null}function O(e,n,a){for(var r=0,c=e;c;c=a(c))r++;c=0;for(var f=n;f;f=a(f))c++;for(;0<r-c;)e=a(e),r--;for(;0<c-r;)n=a(n),c--;for(;r--;){if(e===n||n!==null&&e===n.alternate)return e;e=a(e),n=a(n)}return null}var m=Object.assign,A=Symbol.for("react.element"),B=Symbol.for("react.transitional.element"),z=Symbol.for("react.portal"),H=Symbol.for("react.fragment"),X=Symbol.for("react.strict_mode"),K=Symbol.for("react.profiler"),G=Symbol.for("react.consumer"),te=Symbol.for("react.context"),Z=Symbol.for("react.forward_ref"),Y=Symbol.for("react.suspense"),he=Symbol.for("react.suspense_list"),re=Symbol.for("react.memo"),fe=Symbol.for("react.lazy"),Ee=Symbol.for("react.activity"),Ve=Symbol.for("react.legacy_hidden"),$e=Symbol.for("react.memo_cache_sentinel"),U=Symbol.for("react.view_transition"),ee=Symbol.for("react.recoverable"),ve=Symbol.iterator;function ye(e){return e===null||typeof e!="object"?null:(e=ve&&e[ve]||e["@@iterator"],typeof e=="function"?e:null)}var Me=Symbol.for("react.client.reference");function Le(e){if(e==null)return null;if(typeof e=="function")return e.$$typeof===Me?null:e.displayName||e.name||null;if(typeof e=="string")return e;switch(e){case H:return"Fragment";case K:return"Profiler";case X:return"StrictMode";case Y:return"Suspense";case he:return"SuspenseList";case Ee:return"Activity";case U:return"ViewTransition"}if(typeof e=="object")switch(e.$$typeof){case z:return"Portal";case te:return e.displayName||"Context";case G:return(e._context.displayName||"Context")+".Consumer";case Z:var n=e.render;return e=e.displayName,e||(e=n.displayName||n.name||"",e=e!==""?"ForwardRef("+e+")":"ForwardRef"),e;case re:return n=e.displayName||null,n!==null?n:Le(e.type)||"Memo";case fe:n=e._payload,e=e._init;try{return Le(e(n))}catch{}}return null}var Je=Array.isArray,Te=t.__CLIENT_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,ze=i.__DOM_INTERNALS_DO_NOT_USE_OR_WARN_USERS_THEY_CANNOT_UPGRADE,at={pending:!1,data:null,method:null,action:null},ft=[],Qt=-1;function Ut(e){return{current:e}}function wt(e){0>Qt||(e.current=ft[Qt],ft[Qt]=null,Qt--)}function nt(e,n){Qt++,ft[Qt]=e.current,e.current=n}var an=Ut(null),$t=Ut(null),jt=Ut(null),vn=Ut(null);function hn(e,n){switch(nt(jt,n),nt($t,e),nt(an,null),n.nodeType){case 9:case 11:e=(e=n.documentElement)&&(e=e.namespaceURI)?n_(e):0;break;default:if(e=n.tagName,n=n.namespaceURI)n=n_(n),e=i_(n,e);else switch(e){case"svg":e=1;break;case"math":e=2;break;default:e=0}}wt(an),nt(an,e)}function q(){wt(an),wt($t),wt(jt)}function xn(e){var n=e.memoizedState;n!==null&&(Yr._currentValue=n.memoizedState,nt(vn,e)),n=an.current;var a=i_(n,e.type);n!==a&&(nt($t,e),nt(an,a))}function Pt(e){$t.current===e&&(wt(an),wt($t)),vn.current===e&&(wt(vn),Yr._currentValue=at)}var Ot,Pe;function Bt(e){if(Ot===void 0)try{throw Error()}catch(a){var n=a.stack.trim().match(/\n( *(at )?)/);Ot=n&&n[1]||"",Pe=-1<a.stack.indexOf(`
    at`)?" (<anonymous>)":-1<a.stack.indexOf("@")?"@unknown:0:0":""}return`
`+Ot+e+Pe}var Qe=!1;function it(e,n){if(!e||Qe)return"";Qe=!0;var a=Error.prepareStackTrace;Error.prepareStackTrace=void 0;try{var r={DetermineComponentFrameRoot:function(){try{if(n){var Se=function(){throw Error()};if(Object.defineProperty(Se.prototype,"props",{set:function(){throw Error()}}),typeof Reflect=="object"&&Reflect.construct){try{Reflect.construct(Se,[])}catch(He){var Q=He}Reflect.construct(e,[],Se)}else{try{Se.call()}catch(He){Q=He}Se=!1;try{var le=Object.getOwnPropertyDescriptor(e.prototype,"props");Object.defineProperty(e.prototype,"props",{configurable:!0,set:function(){throw Error()}}),Se=!0,new e}finally{Se&&(le!==void 0?Object.defineProperty(e.prototype,"props",le):delete e.prototype.props)}}}else{try{throw Error()}catch(He){Q=He}(Se=e())&&typeof Se.catch=="function"&&Se.catch(function(){})}}catch(He){if(He&&Q&&typeof He.stack=="string")return[He.stack,Q.stack]}return[null,null]}};r.DetermineComponentFrameRoot.displayName="DetermineComponentFrameRoot";var c=Object.getOwnPropertyDescriptor(r.DetermineComponentFrameRoot,"name");c&&c.configurable&&Object.defineProperty(r.DetermineComponentFrameRoot,"name",{value:"DetermineComponentFrameRoot"});var f=r.DetermineComponentFrameRoot(),_=f[0],C=f[1];if(_&&C){var V=_.split(`
`),$=C.split(`
`);for(c=r=0;r<V.length&&!V[r].includes("DetermineComponentFrameRoot");)r++;for(;c<$.length&&!$[c].includes("DetermineComponentFrameRoot");)c++;if(r===V.length||c===$.length)for(r=V.length-1,c=$.length-1;1<=r&&0<=c&&V[r]!==$[c];)c--;for(;1<=r&&0<=c;r--,c--)if(V[r]!==$[c]){if(r!==1||c!==1)do if(r--,c--,0>c||V[r]!==$[c]){var ce=`
`+V[r].replace(" at new "," at ");return e.displayName&&ce.includes("<anonymous>")&&(ce=ce.replace("<anonymous>",e.displayName)),ce}while(1<=r&&0<=c);break}}}finally{Qe=!1,Error.prepareStackTrace=a}return(a=e?e.displayName||e.name:"")?Bt(a):""}function P(e,n){switch(e.tag){case 26:case 27:case 5:return Bt(e.type);case 16:return Bt("Lazy");case 13:return e.child!==n&&n!==null?Bt("Suspense Fallback"):Bt("Suspense");case 19:return Bt("SuspenseList");case 0:case 15:return it(e.type,!1);case 11:return it(e.type.render,!1);case 1:return it(e.type,!0);case 31:return Bt("Activity");case 30:return Bt("ViewTransition");default:return""}}function R(e){try{var n="",a=null;do n+=P(e,a),a=e,e=e.return;while(e);return n}catch(r){return`
Error generating stack: `+r.message+`
`+r.stack}}var ne=Object.prototype.hasOwnProperty,Ce=o.unstable_scheduleCallback,_e=o.unstable_cancelCallback,De=o.unstable_shouldYield,Ie=o.unstable_requestPaint,pe=o.unstable_now,me=o.unstable_getCurrentPriorityLevel,Ne=o.unstable_ImmediatePriority,k=o.unstable_UserBlockingPriority,ge=o.unstable_NormalPriority,ie=o.unstable_LowPriority,be=o.unstable_IdlePriority,Ae=o.log,Re=o.unstable_setDisableYieldValue,Ke=null,tt=null;function we(e){if(typeof Ae=="function"&&Re(e),tt&&typeof tt.setStrictMode=="function")try{tt.setStrictMode(Ke,e)}catch{}}var qe=Math.clz32?Math.clz32:zt,dt=Math.log,Ge=Math.LN2;function zt(e){return e>>>=0,e===0?32:31-(dt(e)/Ge|0)|0}var ln=256,ci=262144,Rs=4194304;function Oi(e){var n=e&42;if(n!==0)return n;switch(e&-e){case 1:return 1;case 2:return 2;case 4:return 4;case 8:return 8;case 16:return 16;case 32:return 32;case 64:return 64;case 128:return 128;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:return e&-e;case 262144:case 524288:case 1048576:case 2097152:return e&3932160;case 4194304:case 8388608:case 16777216:case 33554432:return e&62914560;case 67108864:return 67108864;case 134217728:return 134217728;case 268435456:return 268435456;case 536870912:return 536870912;case 1073741824:return 0;default:return e}}function or(e,n,a){var r=e.pendingLanes;if(r===0)return 0;var c=0,f=e.suspendedLanes,_=e.pingedLanes;e=e.warmLanes;var C=r&134217727;return C!==0?(r=C&~f,r!==0?c=Oi(r):(_&=C,_!==0?c=Oi(_):a||(a=C&~e,a!==0&&(c=Oi(a))))):(C=r&~f,C!==0?c=Oi(C):_!==0?c=Oi(_):a||(a=r&~e,a!==0&&(c=Oi(a)))),c===0?0:n!==0&&n!==c&&(n&f)===0&&(f=c&-c,a=n&-n,f>=a||f===32&&(a&4194048)!==0)?n:c}function Ha(e,n){return(e.pendingLanes&~(e.suspendedLanes&~e.pingedLanes)&n)===0}function bo(e,n){(n&8)!==0&&(n|=n&32);var a=e.entangledLanes;if(a!==0)for(e=e.entanglements,a&=n;0<a;){var r=31-qe(a),c=1<<r;n|=e[r],a&=~c}return n}function ha(e,n){switch(e){case 1:case 2:case 4:case 8:case 64:return n+250;case 16:case 32:case 128:case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:return n+5e3;case 4194304:case 8388608:case 16777216:case 33554432:return-1;case 67108864:case 134217728:case 268435456:case 536870912:case 1073741824:return-1;default:return-1}}function lr(){var e=Rs;return Rs<<=1,(Rs&62914560)===0&&(Rs=4194304),e}function cr(e){for(var n=[],a=0;31>a;a++)n.push(e);return n}function Ga(e,n){e.pendingLanes|=n,n!==268435456&&(e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0)}function ur(e,n,a,r,c,f){var _=e.pendingLanes;e.pendingLanes=a,e.suspendedLanes=0,e.pingedLanes=0,e.warmLanes=0,e.expiredLanes&=a,e.entangledLanes&=a,e.errorRecoveryDisabledLanes&=a,e.shellSuspendCounter=0;var C=e.entanglements,V=e.expirationTimes,$=e.hiddenUpdates;for(a=_&~a;0<a;){var ce=31-qe(a),Se=1<<ce;C[ce]=0,V[ce]=-1;var Q=$[ce];if(Q!==null)for($[ce]=null,ce=0;ce<Q.length;ce++){var le=Q[ce];le!==null&&(le.lane&=-536870913)}a&=~Se}r!==0&&To(e,r,0),f!==0&&c===0&&e.tag!==0&&(e.suspendedLanes|=f&~(_&~n))}function To(e,n,a){e.pendingLanes|=n,e.suspendedLanes&=~n;var r=31-qe(n);e.entangledLanes|=n,e.entanglements[r]=e.entanglements[r]|1073741824|a&261930}function Ao(e,n){var a=e.entangledLanes|=n;for(e=e.entanglements;a;){var r=31-qe(a),c=1<<r;c&n|e[r]&n&&(e[r]|=n),a&=~c}}function Va(e,n){var a=n&-n;return a=(a&42)!==0?1:Ro(a),(a&(e.suspendedLanes|n))!==0?0:a}function Ro(e){switch(e){case 2:e=1;break;case 8:e=4;break;case 32:e=16;break;case 256:case 512:case 1024:case 2048:case 4096:case 8192:case 16384:case 32768:case 65536:case 131072:case 262144:case 524288:case 1048576:case 2097152:case 4194304:case 8388608:case 16777216:case 33554432:e=128;break;case 268435456:e=134217728;break;default:e=0}return e}function fr(e){return e&=-e,2<e?8<e?(e&134217727)!==0?32:268435456:8:2}function Co(){var e=ze.p;return e!==0?e:(e=window.event,e===void 0?32:H_(e.type))}function Fl(e,n){var a=ze.p;try{return ze.p=e,n()}finally{ze.p=a}}var Pi=Math.random().toString(36).slice(2),Tn="__reactFiber$"+Pi,On="__reactProps$"+Pi,w="__reactContainer$"+Pi,W="__reactEvents$"+Pi,de="__reactListeners$"+Pi,se="__reactHandles$"+Pi,oe="__reactResources$"+Pi,Ue="__reactMarker$"+Pi,Xe="__reactLoad$"+Pi;function Oe(e){delete e[Tn],delete e[On],delete e[de],delete e[se]}function Fe(e){var n;if(n=e[Tn])return n;for(var a=e.parentNode;a;){if(n=a[w]||a[Tn]){if(a=n.alternate,n.child!==null||a!==null&&a.child!==null)for(e=S_(e);e!==null;){if(a=e[Tn])return a;e=S_(e)}return n}e=a,a=e.parentNode}return null}function je(e){if(e=e[Tn]||e[w]){var n=e.tag;if(n===5||n===6||n===13||n===31||n===26||n===27||n===3)return e}return null}function st(e){var n=e.tag;if(n===5||n===26||n===27||n===6)return e.stateNode;throw Error(s(33))}function ht(e){var n=e[oe];return n||(n=e[oe]={hoistableStyles:new Map,hoistableScripts:new Map}),n}function Be(e){e[Ue]=!0}function _t(e){e[Xe]=void 0}var cn=new Set,Vt={};function Rt(e,n){un(e,n),un(e+"Capture",n)}function un(e,n){for(Vt[e]=n,e=0;e<n.length;e++)cn.add(n[e])}var Ye=RegExp("^[:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD][:A-Z_a-z\\u00C0-\\u00D6\\u00D8-\\u00F6\\u00F8-\\u02FF\\u0370-\\u037D\\u037F-\\u1FFF\\u200C-\\u200D\\u2070-\\u218F\\u2C00-\\u2FEF\\u3001-\\uD7FF\\uF900-\\uFDCF\\uFDF0-\\uFFFD\\-.0-9\\u00B7\\u0300-\\u036F\\u203F-\\u2040]*$"),wn={},Nt={};function pa(e){return ne.call(Nt,e)?!0:ne.call(wn,e)?!1:Ye.test(e)?Nt[e]=!0:(wn[e]=!0,!1)}var ot=!1;function Cs(){var e=ot;return ot=!1,e}function ui(e,n,a){if(pa(n))if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":e.removeAttribute(n);return;case"boolean":var r=n.toLowerCase().slice(0,5);if(r!=="data-"&&r!=="aria-"){e.removeAttribute(n);return}}e.setAttribute(n,a)}}function yi(e,n,a){if(a===null)e.removeAttribute(n);else{switch(typeof a){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(n);return}e.setAttribute(n,a)}}function pt(e,n,a,r){if(r===null)e.removeAttribute(a);else{switch(typeof r){case"undefined":case"function":case"symbol":case"boolean":e.removeAttribute(a);return}e.setAttributeNS(n,a,r)}}function Ft(e){switch(typeof e){case"bigint":case"boolean":case"number":case"string":case"undefined":return e;case"object":return e;default:return""}}function ti(e){var n=e.type;return(e=e.nodeName)&&e.toLowerCase()==="input"&&(n==="checkbox"||n==="radio")}function nn(e,n,a){var r=Object.getOwnPropertyDescriptor(e.constructor.prototype,n);if(!e.hasOwnProperty(n)&&typeof r<"u"&&typeof r.get=="function"&&typeof r.set=="function"){var c=r.get,f=r.set;return Object.defineProperty(e,n,{configurable:!0,get:function(){return c.call(this)},set:function(_){a=""+_,f.call(this,_)}}),Object.defineProperty(e,n,{enumerable:r.enumerable}),{getValue:function(){return a},setValue:function(_){a=""+_},stopTracking:function(){e._valueTracker=null,delete e[n]}}}}function pn(e){if(!e._valueTracker){var n=ti(e)?"checked":"value";e._valueTracker=nn(e,n,""+e[n])}}function Mi(e){if(!e)return!1;var n=e._valueTracker;if(!n)return!0;var a=n.getValue(),r="";return e&&(r=ti(e)?e.checked?"true":"false":e.value),e=r,e!==a?(n.setValue(e),!0):!1}var Hl=/[\n"\\]/g;function Ei(e){return e.replace(Hl,function(n){return"\\"+n.charCodeAt(0).toString(16)+" "})}function Xu(e,n,a,r,c,f,_,C){e.name="",_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"?e.type=_:e.removeAttribute("type"),n!=null?_==="number"?(n===0&&e.value===""||e.value!=n)&&(e.value=""+Ft(n)):e.value!==""+Ft(n)&&(e.value=""+Ft(n)):_!=="submit"&&_!=="reset"||e.removeAttribute("value"),n!=null?_==="number"&&e.value==n?qu(e,Ft(e.value)):qu(e,Ft(n)):a!=null?qu(e,Ft(a)):r!=null&&e.removeAttribute("value"),c==null&&f!=null&&(e.defaultChecked=!!f),c!=null&&(e.checked=c&&typeof c!="function"&&typeof c!="symbol"),C!=null&&typeof C!="function"&&typeof C!="symbol"&&typeof C!="boolean"?e.name=""+Ft(C):e.removeAttribute("name")}function qm(e,n,a,r,c,f,_,C){if(f!=null&&typeof f!="function"&&typeof f!="symbol"&&typeof f!="boolean"&&(e.type=f),n!=null||a!=null){if(!(f!=="submit"&&f!=="reset"||n!=null)){pn(e);return}a=a!=null?""+Ft(a):"",n=n!=null?""+Ft(n):a,C||n===e.value||(e.value=n),e.defaultValue=n}r=r??c,r=typeof r!="function"&&typeof r!="symbol"&&!!r,e.checked=C?e.checked:!!r,e.defaultChecked=!!r,_!=null&&typeof _!="function"&&typeof _!="symbol"&&typeof _!="boolean"&&(e.name=_),pn(e)}function qu(e,n){e.defaultValue!==""+n&&(e.defaultValue=""+n)}function dr(e,n,a,r){if(e=e.options,n){n={};for(var c=0;c<a.length;c++)n["$"+a[c]]=!0;for(a=0;a<e.length;a++)c=n.hasOwnProperty("$"+e[a].value),e[a].selected!==c&&(e[a].selected=c),c&&r&&(e[a].defaultSelected=!0)}else{for(a=""+Ft(a),n=null,c=0;c<e.length;c++){if(e[c].value===a){e[c].selected=!0,r&&(e[c].defaultSelected=!0);return}n!==null||e[c].disabled||(n=e[c])}n!==null&&(n.selected=!0)}}function Wm(e,n,a){if(n!=null&&(n=""+Ft(n),n!==e.value&&(e.value=n),a==null)){e.defaultValue!==n&&(e.defaultValue=n);return}e.defaultValue=a!=null?""+Ft(a):""}function jm(e,n,a,r){if(n==null){if(r!=null){if(a!=null)throw Error(s(92));if(Je(r)){if(1<r.length)throw Error(s(93));r=r[0]}a=r}a==null&&(a=""),n=a}a=Ft(n),e.defaultValue=a,r=e.textContent,r===a&&r!==""&&r!==null&&(e.value=r),pn(e)}function hr(e,n){if(n){var a=e.firstChild;if(a&&a===e.lastChild&&a.nodeType===3){a.nodeValue=n;return}}e.textContent=n}var Uy=new Set("animationIterationCount aspectRatio borderImageOutset borderImageSlice borderImageWidth boxFlex boxFlexGroup boxOrdinalGroup columnCount columns flex flexGrow flexPositive flexShrink flexNegative flexOrder gridArea gridRow gridRowEnd gridRowSpan gridRowStart gridColumn gridColumnEnd gridColumnSpan gridColumnStart fontWeight lineClamp lineHeight opacity order orphans scale tabSize widows zIndex zoom fillOpacity floodOpacity stopOpacity strokeDasharray strokeDashoffset strokeMiterlimit strokeOpacity strokeWidth MozAnimationIterationCount MozBoxFlex MozBoxFlexGroup MozLineClamp msAnimationIterationCount msFlex msZoom msFlexGrow msFlexNegative msFlexOrder msFlexPositive msFlexShrink msGridColumn msGridColumnSpan msGridRow msGridRowSpan WebkitAnimationIterationCount WebkitBoxFlex WebKitBoxFlexGroup WebkitBoxOrdinalGroup WebkitColumnCount WebkitColumns WebkitFlex WebkitFlexGrow WebkitFlexPositive WebkitFlexShrink WebkitLineClamp".split(" "));function Ym(e,n,a){var r=n.indexOf("--")===0;a==null||typeof a=="boolean"||a===""?r?e.setProperty(n,""):n==="float"?e.cssFloat="":e[n]="":r?e.setProperty(n,a):typeof a!="number"||a===0||Uy.has(n)?n==="float"?e.cssFloat=a:e[n]=(""+a).trim():e[n]=a+"px"}function Zm(e,n,a){if(n!=null&&typeof n!="object")throw Error(s(62));if(e=e.style,a!=null){for(var r in a)!a.hasOwnProperty(r)||n!=null&&n.hasOwnProperty(r)||(r.indexOf("--")===0?e.setProperty(r,""):r==="float"?e.cssFloat="":e[r]="",ot=!0);for(var c in n)r=n[c],n.hasOwnProperty(c)&&a[c]!==r&&(Ym(e,c,r),ot=!0)}else for(var f in n)n.hasOwnProperty(f)&&Ym(e,f,n[f])}function Wu(e){if(e.indexOf("-")===-1)return!1;switch(e){case"annotation-xml":case"color-profile":case"font-face":case"font-face-src":case"font-face-uri":case"font-face-format":case"font-face-name":case"missing-glyph":return!1;default:return!0}}var Oy=new Map([["acceptCharset","accept-charset"],["htmlFor","for"],["httpEquiv","http-equiv"],["crossOrigin","crossorigin"],["accentHeight","accent-height"],["alignmentBaseline","alignment-baseline"],["arabicForm","arabic-form"],["baselineShift","baseline-shift"],["capHeight","cap-height"],["clipPath","clip-path"],["clipRule","clip-rule"],["colorInterpolation","color-interpolation"],["colorInterpolationFilters","color-interpolation-filters"],["colorProfile","color-profile"],["colorRendering","color-rendering"],["dominantBaseline","dominant-baseline"],["enableBackground","enable-background"],["fillOpacity","fill-opacity"],["fillRule","fill-rule"],["floodColor","flood-color"],["floodOpacity","flood-opacity"],["fontFamily","font-family"],["fontSize","font-size"],["fontSizeAdjust","font-size-adjust"],["fontStretch","font-stretch"],["fontStyle","font-style"],["fontVariant","font-variant"],["fontWeight","font-weight"],["glyphName","glyph-name"],["glyphOrientationHorizontal","glyph-orientation-horizontal"],["glyphOrientationVertical","glyph-orientation-vertical"],["horizAdvX","horiz-adv-x"],["horizOriginX","horiz-origin-x"],["imageRendering","image-rendering"],["letterSpacing","letter-spacing"],["lightingColor","lighting-color"],["markerEnd","marker-end"],["markerMid","marker-mid"],["markerStart","marker-start"],["maskType","mask-type"],["overlinePosition","overline-position"],["overlineThickness","overline-thickness"],["paintOrder","paint-order"],["panose-1","panose-1"],["pointerEvents","pointer-events"],["renderingIntent","rendering-intent"],["shapeRendering","shape-rendering"],["stopColor","stop-color"],["stopOpacity","stop-opacity"],["strikethroughPosition","strikethrough-position"],["strikethroughThickness","strikethrough-thickness"],["strokeDasharray","stroke-dasharray"],["strokeDashoffset","stroke-dashoffset"],["strokeLinecap","stroke-linecap"],["strokeLinejoin","stroke-linejoin"],["strokeMiterlimit","stroke-miterlimit"],["strokeOpacity","stroke-opacity"],["strokeWidth","stroke-width"],["textAnchor","text-anchor"],["textDecoration","text-decoration"],["textRendering","text-rendering"],["transformOrigin","transform-origin"],["underlinePosition","underline-position"],["underlineThickness","underline-thickness"],["unicodeBidi","unicode-bidi"],["unicodeRange","unicode-range"],["unitsPerEm","units-per-em"],["vAlphabetic","v-alphabetic"],["vHanging","v-hanging"],["vIdeographic","v-ideographic"],["vMathematical","v-mathematical"],["vectorEffect","vector-effect"],["vertAdvY","vert-adv-y"],["vertOriginX","vert-origin-x"],["vertOriginY","vert-origin-y"],["wordSpacing","word-spacing"],["writingMode","writing-mode"],["xmlnsXlink","xmlns:xlink"],["xHeight","x-height"]]),Py=/^[\u0000-\u001F ]*j[\r\n\t]*a[\r\n\t]*v[\r\n\t]*a[\r\n\t]*s[\r\n\t]*c[\r\n\t]*r[\r\n\t]*i[\r\n\t]*p[\r\n\t]*t[\r\n\t]*:/i;function Gl(e){return Py.test(""+e)?"javascript:throw new Error('React has blocked a javascript: URL as a security precaution.')":e}function ji(){}var ju=null;function Yu(e){return e=e.target||e.srcElement||window,e.correspondingUseElement&&(e=e.correspondingUseElement),e.nodeType===3?e.parentNode:e}var pr=null,mr=null;function Km(e){var n=je(e);if(n&&(e=n.stateNode)){var a=e[On]||null;e:switch(e=n.stateNode,n.type){case"input":if(Xu(e,a.value,a.defaultValue,a.defaultValue,a.checked,a.defaultChecked,a.type,a.name),n=a.name,a.type==="radio"&&n!=null){for(a=e;a.parentNode;)a=a.parentNode;for(a=a.querySelectorAll('input[name="'+Ei(""+n)+'"][type="radio"]'),n=0;n<a.length;n++){var r=a[n];if(r!==e&&r.form===e.form){var c=r[On]||null;if(!c)throw Error(s(90));Xu(r,c.value,c.defaultValue,c.defaultValue,c.checked,c.defaultChecked,c.type,c.name)}}for(n=0;n<a.length;n++)r=a[n],r.form===e.form&&Mi(r)}break e;case"textarea":Wm(e,a.value,a.defaultValue);break e;case"select":n=a.value,n!=null&&dr(e,!!a.multiple,n,!1)}}}var Zu=!1;function Qm(e,n,a){if(Zu)return e(n,a);Zu=!0;try{var r=e(n);return r}finally{if(Zu=!1,(pr!==null||mr!==null)&&(Gc(),pr&&(n=pr,e=mr,mr=pr=null,Km(n),e)))for(n=0;n<e.length;n++)Km(e[n])}}function wo(e,n){var a=e.stateNode;if(a===null)return null;var r=a[On]||null;if(r===null)return null;a=r[n];e:switch(n){case"onClick":case"onClickCapture":case"onDoubleClick":case"onDoubleClickCapture":case"onMouseDown":case"onMouseDownCapture":case"onMouseMove":case"onMouseMoveCapture":case"onMouseUp":case"onMouseUpCapture":case"onMouseEnter":(r=!r.disabled)||(e=e.type,r=!(e==="button"||e==="input"||e==="select"||e==="textarea")),e=!r;break e;default:e=!1}if(e)return null;if(a&&typeof a!="function")throw Error(s(231,n,typeof a));return a}var ma=!(typeof window>"u"||typeof window.document>"u"||typeof window.document.createElement>"u"),Ku=!1;if(ma)try{var No={};Object.defineProperty(No,"passive",{get:function(){Ku=!0}}),window.addEventListener("test",No,No),window.removeEventListener("test",No,No)}catch{Ku=!1}var ka=null,Qu=null,Vl=null;function Jm(){if(Vl)return Vl;var e,n=Qu,a=n.length,r,c="value"in ka?ka.value:ka.textContent,f=c.length;for(e=0;e<a&&n[e]===c[e];e++);var _=a-e;for(r=1;r<=_&&n[a-r]===c[f-r];r++);return Vl=c.slice(e,1<r?1-r:void 0)}function kl(e){var n=e.keyCode;return"charCode"in e?(e=e.charCode,e===0&&n===13&&(e=13)):e=n,e===10&&(e=13),32<=e||e===13?e:0}function Xl(){return!0}function $m(){return!1}function jn(e){function n(a,r,c,f,_){this._reactName=a,this._targetInst=c,this.type=r,this.nativeEvent=f,this.target=_,this.currentTarget=null;for(var C in e)e.hasOwnProperty(C)&&(a=e[C],this[C]=a?a(f):f[C]);return this.isDefaultPrevented=(f.defaultPrevented!=null?f.defaultPrevented:f.returnValue===!1)?Xl:$m,this.isPropagationStopped=$m,this}return m(n.prototype,{preventDefault:function(){this.defaultPrevented=!0;var a=this.nativeEvent;a&&(a.preventDefault?a.preventDefault():typeof a.returnValue!="unknown"&&(a.returnValue=!1),this.isDefaultPrevented=Xl)},stopPropagation:function(){var a=this.nativeEvent;a&&(a.stopPropagation?a.stopPropagation():typeof a.cancelBubble!="unknown"&&(a.cancelBubble=!0),this.isPropagationStopped=Xl)},persist:function(){},isPersistent:Xl}),n}var Xa={eventPhase:0,bubbles:0,cancelable:0,timeStamp:function(e){return e.timeStamp||Date.now()},defaultPrevented:0,isTrusted:0},ql=jn(Xa),Do=m({},Xa,{view:0,detail:0}),Iy=jn(Do),Ju,$u,Lo,Wl=m({},Do,{screenX:0,screenY:0,clientX:0,clientY:0,pageX:0,pageY:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,getModifierState:tf,button:0,buttons:0,relatedTarget:function(e){return e.relatedTarget===void 0?e.fromElement===e.srcElement?e.toElement:e.fromElement:e.relatedTarget},movementX:function(e){return"movementX"in e?e.movementX:(e!==Lo&&(Lo&&e.type==="mousemove"?(Ju=e.screenX-Lo.screenX,$u=e.screenY-Lo.screenY):$u=Ju=0,Lo=e),Ju)},movementY:function(e){return"movementY"in e?e.movementY:$u}}),eg=jn(Wl),By=m({},Wl,{dataTransfer:0}),zy=jn(By),Fy=m({},Do,{relatedTarget:0}),ef=jn(Fy),Hy=m({},Xa,{animationName:0,elapsedTime:0,pseudoElement:0}),Gy=jn(Hy),Vy=m({},Xa,{clipboardData:function(e){return"clipboardData"in e?e.clipboardData:window.clipboardData}}),ky=jn(Vy),Xy=m({},Xa,{data:0}),tg=jn(Xy),qy={Esc:"Escape",Spacebar:" ",Left:"ArrowLeft",Up:"ArrowUp",Right:"ArrowRight",Down:"ArrowDown",Del:"Delete",Win:"OS",Menu:"ContextMenu",Apps:"ContextMenu",Scroll:"ScrollLock",MozPrintableKey:"Unidentified"},Wy={8:"Backspace",9:"Tab",12:"Clear",13:"Enter",16:"Shift",17:"Control",18:"Alt",19:"Pause",20:"CapsLock",27:"Escape",32:" ",33:"PageUp",34:"PageDown",35:"End",36:"Home",37:"ArrowLeft",38:"ArrowUp",39:"ArrowRight",40:"ArrowDown",45:"Insert",46:"Delete",112:"F1",113:"F2",114:"F3",115:"F4",116:"F5",117:"F6",118:"F7",119:"F8",120:"F9",121:"F10",122:"F11",123:"F12",144:"NumLock",145:"ScrollLock",224:"Meta"},jy={Alt:"altKey",Control:"ctrlKey",Meta:"metaKey",Shift:"shiftKey"};function Yy(e){var n=this.nativeEvent;return n.getModifierState?n.getModifierState(e):(e=jy[e])?!!n[e]:!1}function tf(){return Yy}var Zy=m({},Do,{key:function(e){if(e.key){var n=qy[e.key]||e.key;if(n!=="Unidentified")return n}return e.type==="keypress"?(e=kl(e),e===13?"Enter":String.fromCharCode(e)):e.type==="keydown"||e.type==="keyup"?Wy[e.keyCode]||"Unidentified":""},code:0,location:0,ctrlKey:0,shiftKey:0,altKey:0,metaKey:0,repeat:0,locale:0,getModifierState:tf,charCode:function(e){return e.type==="keypress"?kl(e):0},keyCode:function(e){return e.type==="keydown"||e.type==="keyup"?e.keyCode:0},which:function(e){return e.type==="keypress"?kl(e):e.type==="keydown"||e.type==="keyup"?e.keyCode:0}}),Ky=jn(Zy),Qy=m({},Wl,{pointerId:0,width:0,height:0,pressure:0,tangentialPressure:0,tiltX:0,tiltY:0,twist:0,pointerType:0,isPrimary:0}),ng=jn(Qy),Jy=m({},Xa,{submitter:0}),$y=jn(Jy),eM=m({},Do,{touches:0,targetTouches:0,changedTouches:0,altKey:0,metaKey:0,ctrlKey:0,shiftKey:0,getModifierState:tf}),tM=jn(eM),nM=m({},Xa,{propertyName:0,elapsedTime:0,pseudoElement:0}),iM=jn(nM),aM=m({},Wl,{deltaX:function(e){return"deltaX"in e?e.deltaX:"wheelDeltaX"in e?-e.wheelDeltaX:0},deltaY:function(e){return"deltaY"in e?e.deltaY:"wheelDeltaY"in e?-e.wheelDeltaY:"wheelDelta"in e?-e.wheelDelta:0},deltaZ:0,deltaMode:0}),sM=jn(aM),rM=m({},Xa,{newState:0,oldState:0,source:0}),oM=jn(rM),lM=[9,13,27,32],nf=ma&&"CompositionEvent"in window,Uo=null;ma&&"documentMode"in document&&(Uo=document.documentMode);var cM=ma&&"TextEvent"in window&&!Uo,ig=ma&&(!nf||Uo&&8<Uo&&11>=Uo),ag=" ",sg=!1;function rg(e,n){switch(e){case"keyup":return lM.indexOf(n.keyCode)!==-1;case"keydown":return n.keyCode!==229;case"keypress":case"mousedown":case"focusout":return!0;default:return!1}}function og(e){return e=e.detail,typeof e=="object"&&"data"in e?e.data:null}var gr=!1;function uM(e,n){switch(e){case"compositionend":return og(n);case"keypress":return n.which!==32?null:(sg=!0,ag);case"textInput":return e=n.data,e===ag&&sg?null:e;default:return null}}function fM(e,n){if(gr)return e==="compositionend"||!nf&&rg(e,n)?(e=Jm(),Vl=Qu=ka=null,gr=!1,e):null;switch(e){case"paste":return null;case"keypress":if(!(n.ctrlKey||n.altKey||n.metaKey)||n.ctrlKey&&n.altKey){if(n.char&&1<n.char.length)return n.char;if(n.which)return String.fromCharCode(n.which)}return null;case"compositionend":return ig&&n.locale!=="ko"?null:n.data;default:return null}}var dM={color:!0,date:!0,datetime:!0,"datetime-local":!0,email:!0,month:!0,number:!0,password:!0,range:!0,search:!0,tel:!0,text:!0,time:!0,url:!0,week:!0};function lg(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n==="input"?!!dM[e.type]:n==="textarea"}function cg(e,n,a,r){pr?mr?mr.push(r):mr=[r]:pr=r,n=jc(n,"onChange"),0<n.length&&(a=new ql("onChange","change",null,a,r),e.push({event:a,listeners:n}))}var Oo=null,Po=null;function hM(e){Kv(e,0)}function jl(e){var n=st(e);if(Mi(n))return e}function ug(e,n){if(e==="change")return n}var fg=!1;if(ma){var af;if(ma){var sf="oninput"in document;if(!sf){var dg=document.createElement("div");dg.setAttribute("oninput","return;"),sf=typeof dg.oninput=="function"}af=sf}else af=!1;fg=af&&(!document.documentMode||9<document.documentMode)}function hg(){Oo&&(Oo.detachEvent("onpropertychange",pg),Po=Oo=null)}function pg(e){if(e.propertyName==="value"&&jl(Po)){var n=[];cg(n,Po,e,Yu(e)),Qm(hM,n)}}function pM(e,n,a){e==="focusin"?(hg(),Oo=n,Po=a,Oo.attachEvent("onpropertychange",pg)):e==="focusout"&&hg()}function mM(e){if(e==="selectionchange"||e==="keyup"||e==="keydown")return jl(Po)}function gM(e,n){if(e==="click")return jl(n)}function vM(e,n){if(e==="input"||e==="change")return jl(n)}function _M(e,n){return e===n&&(e!==0||1/e===1/n)||e!==e&&n!==n}var fi=typeof Object.is=="function"?Object.is:_M;function Io(e,n){if(fi(e,n))return!0;if(typeof e!="object"||e===null||typeof n!="object"||n===null)return!1;var a=Object.keys(e),r=Object.keys(n);if(a.length!==r.length)return!1;for(r=0;r<a.length;r++){var c=a[r];if(!ne.call(n,c)||!fi(e[c],n[c]))return!1}return!0}function rf(e){if(e=e||(typeof document<"u"?document:void 0),typeof e>"u")return null;try{return e.activeElement||e.body}catch{return e.body}}function mg(e){for(;e&&e.firstChild;)e=e.firstChild;return e}function gg(e,n){var a=mg(e);e=0;for(var r;a;){if(a.nodeType===3){if(r=e+a.textContent.length,e<=n&&r>=n)return{node:a,offset:n-e};e=r}e:{for(;a;){if(a.nextSibling){a=a.nextSibling;break e}a=a.parentNode}a=void 0}a=mg(a)}}function vg(e,n){return e&&n?e===n?!0:e&&e.nodeType===3?!1:n&&n.nodeType===3?vg(e,n.parentNode):"contains"in e?e.contains(n):e.compareDocumentPosition?!!(e.compareDocumentPosition(n)&16):!1:!1}function _g(e){e=e!=null&&e.ownerDocument!=null&&e.ownerDocument.defaultView!=null?e.ownerDocument.defaultView:window;for(var n=rf(e.document);n instanceof e.HTMLIFrameElement;){try{var a=typeof n.contentWindow.location.href=="string"}catch{a=!1}if(a)e=n.contentWindow;else break;n=rf(e.document)}return n}function of(e){var n=e&&e.nodeName&&e.nodeName.toLowerCase();return n&&(n==="input"&&(e.type==="text"||e.type==="search"||e.type==="tel"||e.type==="url"||e.type==="password")||n==="textarea"||e.contentEditable==="true")}var xM=ma&&"documentMode"in document&&11>=document.documentMode,vr=null,lf=null,Bo=null,cf=!1;function xg(e,n,a){var r=a.window===a?a.document:a.nodeType===9?a:a.ownerDocument;cf||vr==null||vr!==rf(r)||(r=vr,"selectionStart"in r&&of(r)?r={start:r.selectionStart,end:r.selectionEnd}:(r=(r.ownerDocument&&r.ownerDocument.defaultView||window).getSelection(),r={anchorNode:r.anchorNode,anchorOffset:r.anchorOffset,focusNode:r.focusNode,focusOffset:r.focusOffset}),Bo&&Io(Bo,r)||(Bo=r,r=jc(lf,"onSelect"),0<r.length&&(n=new ql("onSelect","select",null,n,a),e.push({event:n,listeners:r}),n.target=vr)))}function ws(e,n){var a={};return a[e.toLowerCase()]=n.toLowerCase(),a["Webkit"+e]="webkit"+n,a["Moz"+e]="moz"+n,a}var _r={animationend:ws("Animation","AnimationEnd"),animationiteration:ws("Animation","AnimationIteration"),animationstart:ws("Animation","AnimationStart"),transitionrun:ws("Transition","TransitionRun"),transitionstart:ws("Transition","TransitionStart"),transitioncancel:ws("Transition","TransitionCancel"),transitionend:ws("Transition","TransitionEnd")},uf={},Sg={};ma&&(Sg=document.createElement("div").style,"AnimationEvent"in window||(delete _r.animationend.animation,delete _r.animationiteration.animation,delete _r.animationstart.animation),"TransitionEvent"in window||delete _r.transitionend.transition);function Ns(e){if(uf[e])return uf[e];if(!_r[e])return e;var n=_r[e],a;for(a in n)if(n.hasOwnProperty(a)&&a in Sg)return uf[e]=n[a];return e}var yg=Ns("animationend"),Mg=Ns("animationiteration"),Eg=Ns("animationstart"),SM=Ns("transitionrun"),yM=Ns("transitionstart"),MM=Ns("transitioncancel"),bg=Ns("transitionend"),Tg=new Map,ff="abort auxClick beforeToggle cancel canPlay canPlayThrough click close contextMenu copy cut drag dragEnd dragEnter dragExit dragLeave dragOver dragStart drop durationChange emptied encrypted ended error fullscreenChange fullscreenError gotPointerCapture input invalid keyDown keyPress keyUp load loadedData loadedMetadata loadStart lostPointerCapture mouseDown mouseMove mouseOut mouseOver mouseUp paste pause play playing pointerCancel pointerDown pointerMove pointerOut pointerOver pointerUp progress rateChange reset resize seeked seeking stalled submit suspend timeUpdate touchCancel touchEnd touchStart volumeChange scroll toggle touchMove waiting wheel".split(" ");ff.push("scrollEnd");function Ii(e,n){Tg.set(e,n),Rt(n,[e])}var EM=0;function ga(e,n){if(e.name!=null&&e.name!=="auto")return e.name;if(n.autoName!==null)return n.autoName;e=Hi.identifierPrefix;var a=EM++;return e="_"+e+"t_"+a.toString(32)+"_",n.autoName=e}function Ag(e){if(e==null||typeof e=="string")return e;var n=null,a=zr;if(a!==null)for(var r=0;r<a.length;r++){var c=e[a[r]];if(c!=null){if(c==="none")return"none";n=n==null?c:n+(" "+c)}}return n??e.default}function va(e,n){return e=Ag(e),n=Ag(n),n==null?e==="auto"?null:e:n==="auto"?null:n}var Yl=typeof reportError=="function"?reportError:function(e){if(typeof window=="object"&&typeof window.ErrorEvent=="function"){var n=new window.ErrorEvent("error",{bubbles:!0,cancelable:!0,message:typeof e=="object"&&e!==null&&typeof e.message=="string"?String(e.message):String(e),error:e});if(!window.dispatchEvent(n))return}else if(typeof process=="object"&&typeof process.emit=="function"){process.emit("uncaughtException",e);return}console.error(e)},bi=[],xr=0,df=0;function Zl(){for(var e=xr,n=df=xr=0;n<e;){var a=bi[n];bi[n++]=null;var r=bi[n];bi[n++]=null;var c=bi[n];bi[n++]=null;var f=bi[n];if(bi[n++]=null,r!==null&&c!==null){var _=r.pending;_===null?c.next=c:(c.next=_.next,_.next=c),r.pending=c}f!==0&&Rg(a,c,f)}}function Kl(e,n,a,r){bi[xr++]=e,bi[xr++]=n,bi[xr++]=a,bi[xr++]=r,df|=r,e.lanes|=r,e=e.alternate,e!==null&&(e.lanes|=r)}function hf(e,n,a,r){return Kl(e,n,a,r),Ql(e)}function Ds(e,n){return Kl(e,null,null,n),Ql(e)}function Rg(e,n,a){e.lanes|=a;var r=e.alternate;r!==null&&(r.lanes|=a);for(var c=!1,f=e.return;f!==null;)f.childLanes|=a,r=f.alternate,r!==null&&(r.childLanes|=a),f.tag===22&&(e=f.stateNode,e===null||e._visibility&1||(c=!0)),e=f,f=f.return;return e.tag===3?(f=e.stateNode,c&&n!==null&&(c=31-qe(a),e=f.hiddenUpdates,r=e[c],r===null?e[c]=[n]:r.push(n),n.lane=a|536870912),f):null}function Ql(e){if(50<sl)throw sl=0,Hc=null,Error(s(185));for(var n=e.return;n!==null;)e=n,n=e.return;return e.tag===3?e.stateNode:null}var Sr={};function bM(e,n,a,r){this.tag=e,this.key=a,this.sibling=this.child=this.return=this.stateNode=this.type=this.elementType=null,this.index=0,this.refCleanup=this.ref=null,this.pendingProps=n,this.dependencies=this.memoizedState=this.updateQueue=this.memoizedProps=null,this.mode=r,this.subtreeFlags=this.flags=0,this.deletions=null,this.childLanes=this.lanes=0,this.alternate=null}function ni(e,n,a,r){return new bM(e,n,a,r)}function pf(e){return e=e.prototype,!(!e||!e.isReactComponent)}function _a(e,n){var a=e.alternate;return a===null?(a=ni(e.tag,n,e.key,e.mode),a.elementType=e.elementType,a.type=e.type,a.stateNode=e.stateNode,a.alternate=e,e.alternate=a):(a.pendingProps=n,a.type=e.type,a.flags=0,a.subtreeFlags=0,a.deletions=null),a.flags=e.flags&1206910976,a.childLanes=e.childLanes,a.lanes=e.lanes,a.child=e.child,a.memoizedProps=e.memoizedProps,a.memoizedState=e.memoizedState,a.updateQueue=e.updateQueue,n=e.dependencies,a.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext},a.sibling=e.sibling,a.index=e.index,a.ref=e.ref,a.refCleanup=e.refCleanup,a}function Cg(e,n){e.flags&=1206910978;var a=e.alternate;return a===null?(e.childLanes=0,e.lanes=n,e.child=null,e.subtreeFlags=0,e.memoizedProps=null,e.memoizedState=null,e.updateQueue=null,e.dependencies=null,e.stateNode=null):(e.childLanes=a.childLanes,e.lanes=a.lanes,e.child=a.child,e.subtreeFlags=0,e.deletions=null,e.memoizedProps=a.memoizedProps,e.memoizedState=a.memoizedState,e.updateQueue=a.updateQueue,e.type=a.type,n=a.dependencies,e.dependencies=n===null?null:{lanes:n.lanes,firstContext:n.firstContext}),e}function Jl(e,n,a,r,c,f){var _=0;if(r=e,typeof r=="function")pf(r)&&(_=1);else if(typeof r=="string")_=J1(e,a,an.current)?26:e==="html"||e==="head"||e==="body"?27:5;else e:switch(r){case Ee:return e=ni(31,a,n,c),e.elementType=Ee,e.lanes=f,e;case H:return Ls(a.children,c,f,n);case X:_=8,c|=24;break;case K:return e=ni(12,a,n,c|2),e.elementType=K,e.lanes=f,e;case Y:return e=ni(13,a,n,c),e.elementType=Y,e.lanes=f,e;case he:return e=ni(19,a,n,c),e.elementType=he,e.lanes=f,e;case Ve:case U:return e=c|32,e=ni(30,a,n,e),e.elementType=U,e.lanes=f,e.stateNode={autoName:null,paired:null,clones:null,ref:null},e;default:if(typeof r=="object"&&r!==null)switch(r.$$typeof){case te:_=10;break e;case G:_=9;break e;case Z:_=11;break e;case re:_=14;break e;case fe:_=16,r=null;break e}_=29,a=Error(s(130,e===null?"null":typeof e,"")),r=null}return n=ni(_,a,n,c),n.elementType=e,n.type=r,n.lanes=f,n}function Ls(e,n,a,r){return e=ni(7,e,r,n),e.lanes=a,e}function mf(e,n,a){return e=ni(6,e,null,n),e.lanes=a,e}function wg(e){var n=ni(18,null,null,0);return n.stateNode=e,n}function gf(e,n,a){return n=ni(4,e.children!==null?e.children:[],e.key,n),n.lanes=a,n.stateNode={containerInfo:e.containerInfo,pendingChildren:null,implementation:e.implementation},n}var Ng=new WeakMap;function Ti(e,n){if(typeof e=="object"&&e!==null){var a=Ng.get(e);return a!==void 0?a:(n={value:e,source:n,stack:R(n)},Ng.set(e,n),n)}return{value:e,source:n,stack:R(n)}}var yr=[],Mr=0,$l=null,zo=0,Ai=[],Ri=0,qa=null,Yi=1,Zi="";function xa(e,n){yr[Mr++]=zo,yr[Mr++]=$l,$l=e,zo=n}function Dg(e,n,a){Ai[Ri++]=Yi,Ai[Ri++]=Zi,Ai[Ri++]=qa,qa=e;var r=Yi;e=Zi;var c=32-qe(r)-1;r&=~(1<<c),a+=1;var f=32-qe(n)+c;if(30<f){var _=c-c%5;f=(r&(1<<_)-1).toString(32),r>>=_,c-=_,Yi=1<<32-qe(n)+c|a<<c|r,Zi=f+e}else Yi=1<<f|a<<c|r,Zi=e}function ec(e){e.return!==null&&(xa(e,1),Dg(e,1,0))}function vf(e){for(;e===$l;)$l=yr[--Mr],yr[Mr]=null,zo=yr[--Mr],yr[Mr]=null;for(;e===qa;)qa=Ai[--Ri],Ai[Ri]=null,Zi=Ai[--Ri],Ai[Ri]=null,Yi=Ai[--Ri],Ai[Ri]=null}function Lg(e,n){Ai[Ri++]=Yi,Ai[Ri++]=Zi,Ai[Ri++]=qa,Yi=n.id,Zi=n.overflow,qa=e}var Nn=null,en=null,xt=!1,Wa=null,Ci=!1,_f=Error(s(519));function ja(e){var n=Error(s(418,1<arguments.length&&arguments[1]!==void 0&&arguments[1]?"text":"HTML",""));throw Fo(Ti(n,e)),_f}function Ug(e){var n=e.stateNode,a=e.type,r=e.memoizedProps;switch(n[Tn]=e,n[On]=r,a){case"dialog":yt("cancel",n),yt("close",n);break;case"iframe":case"object":case"embed":yt("load",n);break;case"video":case"audio":for(a=0;a<ol.length;a++)yt(ol[a],n);break;case"source":yt("error",n);break;case"img":case"image":case"link":yt("error",n),yt("load",n);break;case"details":yt("toggle",n);break;case"input":yt("invalid",n),qm(n,r.value,r.defaultValue,r.checked,r.defaultChecked,r.type,r.name,!0);break;case"select":yt("invalid",n);break;case"textarea":yt("invalid",n),jm(n,r.value,r.defaultValue,r.children)}a=r.children,typeof a!="string"&&typeof a!="number"&&typeof a!="bigint"||n.textContent===""+a||r.suppressHydrationWarning===!0||e_(n.textContent,a)?(r.popover!=null&&(yt("beforetoggle",n),yt("toggle",n)),r.onScroll!=null&&yt("scroll",n),r.onScrollEnd!=null&&yt("scrollend",n),r.onClick!=null&&(n.onclick=ji),n=!0):n=!1,n||ja(e,!0)}function tc(e){for(Nn=e.return;Nn;)switch(Nn.tag){case 5:case 31:case 13:Ci=!1;return;case 27:case 3:Ci=!0;return;default:Nn=Nn.return}}function Er(e){if(e!==Nn)return!1;if(!xt)return tc(e),xt=!0,!1;var n=e.tag,a;if((a=n!==3&&n!==27)&&((a=n===5)&&(a=e.type,a=!(a!=="form"&&a!=="button")||Yd(e.type,e.memoizedProps)),a=!a),a&&en&&ja(e),tc(e),n===13){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));en=x_(e)}else if(n===31){if(e=e.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(317));en=x_(e)}else n===27?(n=en,cs(e.type)?(e=ih,ih=null,en=e):en=n):en=Nn?Ni(e.stateNode.nextSibling):null;return!0}function Us(){en=Nn=null,xt=!1}function xf(){var e=Wa;return e!==null&&(si===null?si=e:si.push.apply(si,e),Wa=null),e}function Fo(e){Wa===null?Wa=[e]:Wa.push(e)}var Sf=Ut(null),Os=null,Sa=null;function Ya(e,n,a){nt(Sf,n._currentValue),n._currentValue=a}function ya(e){e._currentValue=Sf.current,wt(Sf)}function nc(e,n,a){for(;e!==null;){var r=e.alternate;if((e.childLanes&n)!==n?(e.childLanes|=n,r!==null&&(r.childLanes|=n)):r!==null&&(r.childLanes&n)!==n&&(r.childLanes|=n),e===a)break;e=e.return}}function yf(e,n,a,r){var c=e.child;for(c!==null&&(c.return=e);c!==null;){var f=c.dependencies;if(f!==null){var _=c.child;f=f.firstContext;e:for(;f!==null;){var C=f;f=c;for(var V=0;V<n.length;V++)if(C.context===n[V]){f.lanes|=a,C=f.alternate,C!==null&&(C.lanes|=a),nc(f.return,a,e),r||(_=null);break e}f=C.next}}else if(c.tag===18){if(_=c.return,_===null)throw Error(s(341));_.lanes|=a,f=_.alternate,f!==null&&(f.lanes|=a),nc(_,a,e),_=null}else c.tag===13&&c.memoizedState!==null&&c.memoizedState.dehydrated===null?(c.lanes|=a,_=c.alternate,_!==null&&(_.lanes|=a),nc(c.return,a,e),_=c.child,_=_!==null?_.sibling:null):_=c.child;if(_!==null)_.return=c;else for(_=c;_!==null;){if(_===e){_=null;break}if(c=_.sibling,c!==null){c.return=_.return,_=c;break}_=_.return}c=_}}function Ps(e,n,a,r){e=null;for(var c=n,f=!1;c!==null;){if(!f){if((c.flags&524288)!==0)f=!0;else if((c.flags&262144)!==0)break}if(c.tag===10){var _=c.alternate;if(_===null)throw Error(s(387));if(_=_.memoizedProps,_!==null){var C=c.type;fi(c.pendingProps.value,_.value)||(e!==null?e.push(C):e=[C])}}else if(c===vn.current){if(_=c.alternate,_===null)throw Error(s(387));_.memoizedState.memoizedState!==c.memoizedState.memoizedState&&(e!==null?e.push(Yr):e=[Yr])}c=c.return}return e!==null&&yf(n,e,a,r),n.flags|=262144,e!==null}function ic(e){for(e=e.firstContext;e!==null;){if(!fi(e.context._currentValue,e.memoizedValue))return!0;e=e.next}return!1}function Is(e){Os=e,Sa=null,e=e.dependencies,e!==null&&(e.firstContext=null)}function Pn(e){return Og(Os,e)}function ac(e,n){return Os===null&&Is(e),Og(e,n)}function Og(e,n){var a=n._currentValue;if(n={context:n,memoizedValue:a,next:null},Sa===null){if(e===null)throw Error(s(308));Sa=n,e.dependencies={lanes:0,firstContext:n},e.flags|=524288}else Sa=Sa.next=n;return a}var TM=typeof AbortController<"u"?AbortController:function(){var e=[],n=this.signal={aborted:!1,addEventListener:function(a,r){e.push(r)}};this.abort=function(){n.aborted=!0,e.forEach(function(a){return a()})}},AM=o.unstable_scheduleCallback,RM=o.unstable_NormalPriority,Sn={$$typeof:te,Consumer:null,Provider:null,_currentValue:null,_currentValue2:null,_threadCount:0};function Mf(){return{controller:new TM,data:new Map,refCount:0}}function Ho(e){e.refCount--,e.refCount===0&&AM(RM,function(){e.controller.abort()})}function Pg(e,n){if((e.pendingLanes&4194048)!==0){var a=e.transitionTypes;for(a===null&&(a=e.transitionTypes=[]),e=0;e<n.length;e++){var r=n[e];a.indexOf(r)===-1&&a.push(r)}}}var Go=null;function CM(e){var n=e.transitionTypes;return e.transitionTypes=null,n}var Vo=null,Ef=0,Bs=0,br=null;function wM(e,n){if(Vo===null){var a=Vo=[];Ef=0,Bs=Fd(),br={status:"pending",value:void 0,then:function(r){a.push(r)}}}return Ef++,n.then(Ig,Ig),n}function Ig(){if(--Ef===0&&(Go=null,Vo!==null)){br!==null&&(br.status="fulfilled");var e=Vo;Vo=null,Bs=0,br=null;for(var n=0;n<e.length;n++)(0,e[n])()}}function NM(e,n){var a=[],r={status:"pending",value:null,reason:null,then:function(c){a.push(c)}};return e.then(function(){r.status="fulfilled",r.value=n;for(var c=0;c<a.length;c++)(0,a[c])(n)},function(c){for(r.status="rejected",r.reason=c,c=0;c<a.length;c++)(0,a[c])(void 0)}),r}var Bg=Te.S;Te.S=function(e,n){if(wv=pe(),typeof n=="object"&&n!==null&&typeof n.then=="function"&&wM(e,n),Go!==null)for(var a=Vr;a!==null;)Pg(a,Go),a=a.next;if(a=e.types,a!==null){for(var r=Vr;r!==null;)Pg(r,a),r=r.next;if(Bs!==0){r=Go,r===null&&(r=Go=[]);for(var c=0;c<a.length;c++){var f=a[c];r.indexOf(f)===-1&&r.push(f)}}}Bg!==null&&Bg(e,n)};var zs=Ut(null);function bf(){var e=zs.current;return e!==null?e:Jt.pooledCache}function sc(e,n){n===null?nt(zs,zs.current):nt(zs,n.pool)}function zg(){var e=bf();return e===null?null:{parent:Sn._currentValue,pool:e}}var Tr=Error(s(460)),Tf=Error(s(474)),rc=Error(s(542)),oc={then:function(){}};function Fg(e){return e=e.status,e==="fulfilled"||e==="rejected"}function Hg(e,n,a){switch(a=e[a],a===void 0?e.push(n):a!==n&&(n.then(ji,ji),n=a),n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Vg(e),e===void 0&&!("reason"in n)?Error(s(600)):e;default:if(typeof n.status=="string")n.then(ji,ji);else{if(e=Jt,e!==null&&100<e.shellSuspendCounter)throw Error(s(482));e=n,e.status="pending",e.then(function(r){if(n.status==="pending"){var c=n;c.status="fulfilled",c.value=r}},function(r){if(n.status==="pending"){var c=n;c.status="rejected",c.reason=r}})}switch(n.status){case"fulfilled":return n.value;case"rejected":throw e=n.reason,Vg(e),e}throw Hs=n,Tr}}function Fs(e){try{var n=e._init;return n(e._payload)}catch(a){throw a!==null&&typeof a=="object"&&typeof a.then=="function"?(Hs=a,Tr):a}}var Hs=null;function Gg(){if(Hs===null)throw Error(s(459));var e=Hs;return Hs=null,e}function Vg(e){if(e===Tr||e===rc)throw Error(s(483))}var Ar=null,ko=0;function lc(e){var n=ko;return ko+=1,Ar===null&&(Ar=[]),Hg(Ar,e,n)}function Za(e,n){n=n.props.ref,e.ref=n!==void 0?n:null}function cc(e,n){throw n.$$typeof===A?Error(s(525)):(e=Object.prototype.toString.call(n),Error(s(31,e==="[object Object]"?"object with keys {"+Object.keys(n).join(", ")+"}":e)))}function kg(e){function n(J,j){if(e){var ae=J.deletions;ae===null?(J.deletions=[j],J.flags|=16):ae.push(j)}}function a(J,j){if(!e)return null;for(;j!==null;)n(J,j),j=j.sibling;return null}function r(J){for(var j=new Map;J!==null;)J.key===null?j.set(J.index,J):j.set(J.key,J),J=J.sibling;return j}function c(J,j){return J=_a(J,j),J.index=0,J.sibling=null,J}function f(J,j,ae){return J.index=ae,e?(ae=J.alternate,ae!==null?(ae=ae.index,ae<j?(J.flags|=2,j):ae):(J.flags|=134217730,j)):(J.flags|=1048576,j)}function _(J){return e&&J.alternate===null&&(J.flags|=134217730),J}function C(J,j,ae,xe){return j===null||j.tag!==6?(j=mf(ae,J.mode,xe),j.return=J,j):(j=c(j,ae),j.return=J,j)}function V(J,j,ae,xe){var We=ae.type;return We===H?(J=ce(J,j,ae.props.children,xe,ae.key),Za(J,ae),J):j!==null&&(j.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===fe&&Fs(We)===j.type)?(j=c(j,ae.props),Za(j,ae),j.return=J,j):(j=Jl(ae.type,ae.key,ae.props,null,J.mode,xe),Za(j,ae),j.return=J,j)}function $(J,j,ae,xe){return j===null||j.tag!==4||j.stateNode.containerInfo!==ae.containerInfo||j.stateNode.implementation!==ae.implementation?(j=gf(ae,J.mode,xe),j.return=J,j):(j=c(j,ae.children||[]),j.return=J,j)}function ce(J,j,ae,xe,We){return j===null||j.tag!==7?(j=Ls(ae,J.mode,xe,We),j.return=J,j):(j=c(j,ae),j.return=J,j)}function Se(J,j,ae){if(typeof j=="string"&&j!==""||typeof j=="number"||typeof j=="bigint")return j=mf(""+j,J.mode,ae),j.return=J,j;if(typeof j=="object"&&j!==null){switch(j.$$typeof){case B:return ae=Jl(j.type,j.key,j.props,null,J.mode,ae),Za(ae,j),ae.return=J,ae;case z:return j=gf(j,J.mode,ae),j.return=J,j;case fe:return j=Fs(j),Se(J,j,ae)}if(Je(j)||ye(j))return j=Ls(j,J.mode,ae,null),j.return=J,j;if(typeof j.then=="function")return Se(J,lc(j),ae);if(j.$$typeof===te)return Se(J,ac(J,j),ae);cc(J,j)}return null}function Q(J,j,ae,xe){var We=j!==null?j.key:null;if(typeof ae=="string"&&ae!==""||typeof ae=="number"||typeof ae=="bigint")return We!==null?null:C(J,j,""+ae,xe);if(typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case B:return ae.key===We?V(J,j,ae,xe):null;case z:return ae.key===We?$(J,j,ae,xe):null;case fe:return ae=Fs(ae),Q(J,j,ae,xe)}if(Je(ae)||ye(ae))return We!==null?null:ce(J,j,ae,xe,null);if(typeof ae.then=="function")return Q(J,j,lc(ae),xe);if(ae.$$typeof===te)return Q(J,j,ac(J,ae),xe);cc(J,ae)}return null}function le(J,j,ae,xe,We){if(typeof xe=="string"&&xe!==""||typeof xe=="number"||typeof xe=="bigint")return J=J.get(ae)||null,C(j,J,""+xe,We);if(typeof xe=="object"&&xe!==null){switch(xe.$$typeof){case B:return J=J.get(xe.key===null?ae:xe.key)||null,V(j,J,xe,We);case z:return J=J.get(xe.key===null?ae:xe.key)||null,$(j,J,xe,We);case fe:return xe=Fs(xe),le(J,j,ae,xe,We)}if(Je(xe)||ye(xe))return J=J.get(ae)||null,ce(j,J,xe,We,null);if(typeof xe.then=="function")return le(J,j,ae,lc(xe),We);if(xe.$$typeof===te)return le(J,j,ae,ac(j,xe),We);cc(j,xe)}return null}function He(J,j,ae,xe){for(var We=null,Tt=null,et=j,rt=j=0,En=null;et!==null&&rt<ae.length;rt++){et.index>rt?(En=et,et=null):En=et.sibling;var Dt=Q(J,et,ae[rt],xe);if(Dt===null){et===null&&(et=En);break}e&&et&&Dt.alternate===null&&n(J,et),j=f(Dt,j,rt),Tt===null?We=Dt:Tt.sibling=Dt,Tt=Dt,et=En}if(rt===ae.length)return a(J,et),xt&&xa(J,rt),We;if(et===null){for(;rt<ae.length;rt++)et=Se(J,ae[rt],xe),et!==null&&(j=f(et,j,rt),Tt===null?We=et:Tt.sibling=et,Tt=et);return xt&&xa(J,rt),We}for(et=r(et);rt<ae.length;rt++)En=le(et,J,rt,ae[rt],xe),En!==null&&(e&&(Dt=En.alternate,Dt!==null&&et.delete(Dt.key===null?rt:Dt.key)),j=f(En,j,rt),Tt===null?We=En:Tt.sibling=En,Tt=En);return e&&et.forEach(function(ps){return n(J,ps)}),xt&&xa(J,rt),We}function Ze(J,j,ae,xe){if(ae==null)throw Error(s(151));for(var We=null,Tt=null,et=j,rt=j=0,En=null,Dt=ae.next();et!==null&&!Dt.done;rt++,Dt=ae.next()){et.index>rt?(En=et,et=null):En=et.sibling;var ps=Q(J,et,Dt.value,xe);if(ps===null){et===null&&(et=En);break}e&&et&&ps.alternate===null&&n(J,et),j=f(ps,j,rt),Tt===null?We=ps:Tt.sibling=ps,Tt=ps,et=En}if(Dt.done)return a(J,et),xt&&xa(J,rt),We;if(et===null){for(;!Dt.done;rt++,Dt=ae.next())Dt=Se(J,Dt.value,xe),Dt!==null&&(j=f(Dt,j,rt),Tt===null?We=Dt:Tt.sibling=Dt,Tt=Dt);return xt&&xa(J,rt),We}for(et=r(et);!Dt.done;rt++,Dt=ae.next())Dt=le(et,J,rt,Dt.value,xe),Dt!==null&&(e&&(En=Dt.alternate,En!==null&&et.delete(En.key===null?rt:En.key)),j=f(Dt,j,rt),Tt===null?We=Dt:Tt.sibling=Dt,Tt=Dt);return e&&et.forEach(function(uE){return n(J,uE)}),xt&&xa(J,rt),We}function gt(J,j,ae,xe){if(typeof ae=="object"&&ae!==null&&ae.type===H&&ae.key===null&&ae.props.ref===void 0&&(ae=ae.props.children),typeof ae=="object"&&ae!==null){switch(ae.$$typeof){case B:e:{for(var We=ae.key;j!==null;){if(j.key===We){if(We=ae.type,We===H){if(j.tag===7){a(J,j.sibling),xe=c(j,ae.props.children),Za(xe,ae),xe.return=J,J=xe;break e}}else if(j.elementType===We||typeof We=="object"&&We!==null&&We.$$typeof===fe&&Fs(We)===j.type){a(J,j.sibling),xe=c(j,ae.props),Za(xe,ae),xe.return=J,J=xe;break e}a(J,j);break}else n(J,j);j=j.sibling}ae.type===H?(xe=Ls(ae.props.children,J.mode,xe,ae.key),Za(xe,ae),xe.return=J,J=xe):(xe=Jl(ae.type,ae.key,ae.props,null,J.mode,xe),Za(xe,ae),xe.return=J,J=xe)}return _(J);case z:e:{for(We=ae.key;j!==null;){if(j.key===We)if(j.tag===4&&j.stateNode.containerInfo===ae.containerInfo&&j.stateNode.implementation===ae.implementation){a(J,j.sibling),xe=c(j,ae.children||[]),xe.return=J,J=xe;break e}else{a(J,j);break}else n(J,j);j=j.sibling}xe=gf(ae,J.mode,xe),xe.return=J,J=xe}return _(J);case fe:return ae=Fs(ae),gt(J,j,ae,xe)}if(Je(ae))return He(J,j,ae,xe);if(ye(ae)){if(We=ye(ae),typeof We!="function")throw Error(s(150));return ae=We.call(ae),Ze(J,j,ae,xe)}if(typeof ae.then=="function")return gt(J,j,lc(ae),xe);if(ae.$$typeof===te)return gt(J,j,ac(J,ae),xe);cc(J,ae)}return typeof ae=="string"&&ae!==""||typeof ae=="number"||typeof ae=="bigint"?(ae=""+ae,j!==null&&j.tag===6?(a(J,j.sibling),xe=c(j,ae),xe.return=J,J=xe):(a(J,j),xe=mf(ae,J.mode,xe),xe.return=J,J=xe),_(J)):a(J,j)}return function(J,j,ae,xe){try{ko=0;var We=gt(J,j,ae,xe);return Ar=null,We}catch(et){if(et===Tr||et===rc)throw et;var Tt=ni(29,et,null,J.mode);return Tt.lanes=xe,Tt.return=J,Tt}finally{}}}var Gs=kg(!0),Xg=kg(!1),Ka=!1;function Af(e){e.updateQueue={baseState:e.memoizedState,firstBaseUpdate:null,lastBaseUpdate:null,shared:{pending:null,lanes:0,hiddenCallbacks:null},callbacks:null}}function Rf(e,n){e=e.updateQueue,n.updateQueue===e&&(n.updateQueue={baseState:e.baseState,firstBaseUpdate:e.firstBaseUpdate,lastBaseUpdate:e.lastBaseUpdate,shared:e.shared,callbacks:null})}function Qa(e){return{lane:e,tag:0,payload:null,callback:null,next:null}}function Ja(e,n,a){var r=e.updateQueue;if(r===null)return null;if(r=r.shared,(Ht&2)!==0){var c=r.pending;return c===null?n.next=n:(n.next=c.next,c.next=n),r.pending=n,n=Ql(e),Rg(e,null,a),n}return Kl(e,r,n,a),Ql(e)}function Xo(e,n,a){if(n=n.updateQueue,n!==null&&(n=n.shared,(a&4194048)!==0)){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Ao(e,a)}}function Cf(e,n){var a=e.updateQueue,r=e.alternate;if(r!==null&&(r=r.updateQueue,a===r)){var c=null,f=null;if(a=a.firstBaseUpdate,a!==null){do{var _={lane:a.lane,tag:a.tag,payload:a.payload,callback:null,next:null};f===null?c=f=_:f=f.next=_,a=a.next}while(a!==null);f===null?c=f=n:f=f.next=n}else c=f=n;a={baseState:r.baseState,firstBaseUpdate:c,lastBaseUpdate:f,shared:r.shared,callbacks:r.callbacks},e.updateQueue=a;return}e=a.lastBaseUpdate,e===null?a.firstBaseUpdate=n:e.next=n,a.lastBaseUpdate=n}var wf=!1;function qo(){if(wf){var e=br;if(e!==null)throw e}}function Wo(e,n,a,r){wf=!1;var c=e.updateQueue;Ka=!1;var f=c.firstBaseUpdate,_=c.lastBaseUpdate,C=c.shared.pending;if(C!==null){c.shared.pending=null;var V=C,$=V.next;V.next=null,_===null?f=$:_.next=$,_=V;var ce=e.alternate;ce!==null&&(ce=ce.updateQueue,C=ce.lastBaseUpdate,C!==_&&(C===null?ce.firstBaseUpdate=$:C.next=$,ce.lastBaseUpdate=V))}if(f!==null){var Se=c.baseState;_=0,ce=$=V=null,C=f;do{var Q=C.lane&-536870913,le=Q!==C.lane;if(le?(bt&Q)===Q:(r&Q)===Q){Q!==0&&Q===Bs&&(wf=!0),ce!==null&&(ce=ce.next={lane:0,tag:C.tag,payload:C.payload,callback:null,next:null});e:{var He=e,Ze=C;Q=n;var gt=a;switch(Ze.tag){case 1:if(He=Ze.payload,typeof He=="function"){Se=He.call(gt,Se,Q);break e}Se=He;break e;case 3:He.flags=He.flags&-65537|128;case 0:if(He=Ze.payload,Q=typeof He=="function"?He.call(gt,Se,Q):He,Q==null)break e;Se=m({},Se,Q);break e;case 2:Ka=!0}}Q=C.callback,Q!==null&&(e.flags|=64,le&&(e.flags|=8192),le=c.callbacks,le===null?c.callbacks=[Q]:le.push(Q))}else le={lane:Q,tag:C.tag,payload:C.payload,callback:C.callback,next:null},ce===null?($=ce=le,V=Se):ce=ce.next=le,_|=Q;if(C=C.next,C===null){if(C=c.shared.pending,C===null)break;le=C,C=le.next,le.next=null,c.lastBaseUpdate=le,c.shared.pending=null}}while(!0);ce===null&&(V=Se),c.baseState=V,c.firstBaseUpdate=$,c.lastBaseUpdate=ce,f===null&&(c.shared.lanes=0),ss|=_,e.lanes=_,e.memoizedState=Se}}function qg(e,n){if(typeof e!="function")throw Error(s(191,e));e.call(n)}function Wg(e,n){var a=e.callbacks;if(a!==null)for(e.callbacks=null,e=0;e<a.length;e++)qg(a[e],n)}var $a=Ut(null),uc=Ut(0);function jg(e,n){e=Aa,nt(uc,e),nt($a,n),Aa=e|n.baseLanes}function Nf(){nt(uc,Aa),nt($a,$a.current)}function Df(){Aa=uc.current,wt($a),wt(uc)}var In=Ut(null),kn=null;function es(e){var n=e.alternate;nt(Bn,Bn.current&1),nt(In,e),kn===null&&(n===null||$a.current!==null||n.memoizedState!==null)&&(kn=e)}function Lf(e){nt(Bn,Bn.current),nt(In,e),kn===null&&(kn=e)}function Yg(e){e.tag===22?(nt(Bn,Bn.current),nt(In,e),kn===null&&(kn=e)):ts()}function ts(){nt(Bn,Bn.current),nt(In,In.current)}function di(e){wt(In),kn===e&&(kn=null),wt(Bn)}var Bn=Ut(0);function jo(e,n){nt(In,In.current),nt(Bn,n)}function Uf(e){wt(Bn),wt(In),kn===e&&(kn=null)}function fc(e){for(var n=e;n!==null;){if(n.tag===13){var a=n.memoizedState;if(a!==null&&(a=a.dehydrated,a===null||th(a)||nh(a)))return n}else if(n.tag===19&&n.memoizedProps.revealOrder!=="independent"){if((n.flags&128)!==0)return n}else if(n.child!==null){n.child.return=n,n=n.child;continue}if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return null;n=n.return}n.sibling.return=n.return,n=n.sibling}return null}var Ma=0,mt=null,Yt=null,yn=null,dc=!1,Rr=!1,Vs=!1,hc=0,Yo=0,Cr=null,DM=0;function mn(){throw Error(s(321))}function Of(e,n){if(n===null)return!1;for(var a=0;a<n.length&&a<e.length;a++)if(!fi(e[a],n[a]))return!1;return!0}function Pf(e,n,a,r,c,f){return Ma=f,mt=n,n.memoizedState=null,n.updateQueue=null,n.lanes=0,Te.H=e===null||e.memoizedState===null?D0:L0,Vs=!1,f=a(r,c),Vs=!1,Rr&&(f=Kg(n,a,r,c)),Zg(e),f}function Zg(e){Te.H=Sc;var n=Yt!==null&&Yt.next!==null;if(Ma=0,yn=Yt=mt=null,dc=!1,Yo=0,Cr=null,n)throw Error(s(300));e===null||Mn||(e=e.dependencies,e!==null&&ic(e)&&(Mn=!0))}function Kg(e,n,a,r){mt=e;var c=0;do{if(Rr&&(Cr=null),Yo=0,Rr=!1,25<=c)throw Error(s(301));if(c+=1,yn=Yt=null,e.updateQueue!=null){var f=e.updateQueue;f.lastEffect=null,f.events=null,f.stores=null,f.memoCache!=null&&(f.memoCache.index=0)}Te.H=FM,f=n(a,r)}while(Rr);return f}function LM(){var e=Te.H,n=e.useState()[0];return n=typeof n.then=="function"?Zo(n):n,e=e.useState()[0],(Yt!==null?Yt.memoizedState:null)!==e&&(mt.flags|=1024),n}function If(){var e=hc!==0;return hc=0,e}function Bf(e,n,a){n.updateQueue=e.updateQueue,n.flags&=-2053,e.lanes&=~a}function zf(e){if(dc){for(e=e.memoizedState;e!==null;){var n=e.queue;n!==null&&(n.pending=null),e=e.next}dc=!1}Ma=0,yn=Yt=mt=null,Rr=!1,Yo=hc=0,Cr=null}function Yn(){var e={memoizedState:null,baseState:null,baseQueue:null,queue:null,next:null};return yn===null?mt.memoizedState=yn=e:yn=yn.next=e,yn}function _n(){if(Yt===null){var e=mt.alternate;e=e!==null?e.memoizedState:null}else e=Yt.next;var n=yn===null?mt.memoizedState:yn.next;if(n!==null)yn=n,Yt=e;else{if(e===null)throw mt.alternate===null?Error(s(467)):Error(s(310));Yt=e,e={memoizedState:Yt.memoizedState,baseState:Yt.baseState,baseQueue:Yt.baseQueue,queue:Yt.queue,next:null},yn===null?mt.memoizedState=yn=e:yn=yn.next=e}return yn}function pc(){return{lastEffect:null,events:null,stores:null,memoCache:null}}function Zo(e){var n=Yo;return Yo+=1,Cr===null&&(Cr=[]),e=Hg(Cr,e,n),n=mt,(yn===null?n.memoizedState:yn.next)===null&&(n=n.alternate,Te.H=n===null||n.memoizedState===null?D0:L0),e}function mc(e){if(e!==null&&typeof e=="object"){if(typeof e.then=="function")return Zo(e);if(e.$$typeof===ee)return;if(e.$$typeof===te)return Pn(e)}throw Error(s(438,String(e)))}function Ff(e){var n=null,a=mt.updateQueue;if(a!==null&&(n=a.memoCache),n==null){var r=mt.alternate;r!==null&&(r=r.updateQueue,r!==null&&(r=r.memoCache,r!=null&&(n={data:r.data.map(function(c){return c.slice()}),index:0})))}if(n==null&&(n={data:[],index:0}),a===null&&(a=pc(),mt.updateQueue=a),a.memoCache=n,a=n.data[n.index],a===void 0)for(a=n.data[n.index]=Array(e),r=0;r<e;r++)a[r]=$e;return n.index++,a}function Ea(e,n){return typeof n=="function"?n(e):n}function gc(e){var n=_n();return Hf(n,Yt,e)}function Hf(e,n,a){var r=e.queue;if(r===null)throw Error(s(311));r.lastRenderedReducer=a;var c=e.baseQueue,f=r.pending;if(f!==null){if(c!==null){var _=c.next;c.next=f.next,f.next=_}n.baseQueue=c=f,r.pending=null}if(f=e.baseState,c===null)e.memoizedState=f;else{n=c.next;var C=_=null,V=null,$=n,ce=!1;do{var Se=$.lane&-536870913;if(Se!==$.lane?(bt&Se)===Se:(Ma&Se)===Se){var Q=$.revertLane;if(Q===0)V!==null&&(V=V.next={lane:0,revertLane:0,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null}),Se===Bs&&(ce=!0);else if((Ma&Q)===Q){$=$.next,Q===Bs&&(ce=!0);continue}else Se={lane:0,revertLane:$.revertLane,gesture:null,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},V===null?(C=V=Se,_=f):V=V.next=Se,mt.lanes|=Q,ss|=Q;Se=$.action,Vs&&a(f,Se),f=$.hasEagerState?$.eagerState:a(f,Se)}else Q={lane:Se,revertLane:$.revertLane,gesture:$.gesture,action:$.action,hasEagerState:$.hasEagerState,eagerState:$.eagerState,next:null},V===null?(C=V=Q,_=f):V=V.next=Q,mt.lanes|=Se,ss|=Se;$=$.next}while($!==null&&$!==n);if(V===null?_=f:V.next=C,!fi(f,e.memoizedState)&&(Mn=!0,ce&&(a=br,a!==null)))throw a;e.memoizedState=f,e.baseState=_,e.baseQueue=V,r.lastRenderedState=f}return c===null&&(r.lanes=0),[e.memoizedState,r.dispatch]}function Gf(e){var n=_n(),a=n.queue;if(a===null)throw Error(s(311));a.lastRenderedReducer=e;var r=a.dispatch,c=a.pending,f=n.memoizedState;if(c!==null){a.pending=null;var _=c=c.next;do f=e(f,_.action),_=_.next;while(_!==c);fi(f,n.memoizedState)||(Mn=!0),n.memoizedState=f,n.baseQueue===null&&(n.baseState=f),a.lastRenderedState=f}return[f,r]}function Qg(e,n,a){var r=mt,c=_n(),f=xt;if(f){if(a===void 0)throw Error(s(407));a=a()}else a=n();var _=!fi((Yt||c).memoizedState,a);if(_&&(c.memoizedState=a,Mn=!0),c=c.queue,Xf(e0.bind(null,r,c,e),[e]),e=c.getSnapshot!==n||_||yn!==null&&(yn.memoizedState.tag&1)!==0,wr(e?9:8,{destroy:void 0},$g.bind(null,r,c,a,n),null),e){if(r.flags|=2048,Jt===null)throw Error(s(349));f||(Ma&127)!==0||Jg(r,n,a)}return a}function Jg(e,n,a){e.flags|=16384,e={getSnapshot:n,value:a},n=mt.updateQueue,n===null?(n=pc(),mt.updateQueue=n,n.stores=[e]):(a=n.stores,a===null?n.stores=[e]:a.push(e))}function $g(e,n,a,r){n.value=a,n.getSnapshot=r,t0(n)&&n0(e)}function e0(e,n,a){return a(function(){t0(n)&&n0(e)})}function t0(e){var n=e.getSnapshot;e=e.value;try{var a=n();return!fi(e,a)}catch{return!0}}function n0(e){var n=Ds(e,2);n!==null&&ri(n,e,2)}function Vf(e){var n=Yn();if(typeof e=="function"){var a=e;if(e=a(),Vs){we(!0);try{a()}finally{we(!1)}}}return n.memoizedState=n.baseState=e,n.queue={pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:e},n}function i0(e,n,a,r){return e.baseState=a,Hf(e,Yt,typeof r=="function"?r:Ea)}function UM(e,n,a,r,c){if(xc(e))throw Error(s(485));if(e=n.action,e!==null){var f={payload:c,action:e,next:null,isTransition:!0,status:"pending",value:null,reason:null,listeners:[],then:function(_){f.listeners.push(_)}};Te.T!==null?a(!0):f.isTransition=!1,r(f),a=n.pending,a===null?(f.next=n.pending=f,a0(n,f)):(f.next=a.next,n.pending=a.next=f)}}function a0(e,n){var a=n.action,r=n.payload,c=e.state;if(n.isTransition){var f=Te.T,_={};_.types=f!==null?f.types:null,Te.T=_;try{var C=a(c,r),V=Te.S;V!==null&&V(_,C),s0(e,n,C)}catch($){kf(e,n,$)}finally{f!==null&&_.types!==null&&(f.types=_.types),Te.T=f}}else try{f=a(c,r),s0(e,n,f)}catch($){kf(e,n,$)}}function s0(e,n,a){a!==null&&typeof a=="object"&&typeof a.then=="function"?a.then(function(r){r0(e,n,r)},function(r){return kf(e,n,r)}):r0(e,n,a)}function r0(e,n,a){n.status="fulfilled",n.value=a,o0(n),e.state=a,n=e.pending,n!==null&&(a=n.next,a===n?e.pending=null:(a=a.next,n.next=a,a0(e,a)))}function kf(e,n,a){var r=e.pending;if(e.pending=null,r!==null){r=r.next;do n.status="rejected",n.reason=a,o0(n),n=n.next;while(n!==r)}e.action=null}function o0(e){e=e.listeners;for(var n=0;n<e.length;n++)(0,e[n])()}function l0(e,n){return n}function c0(e,n){if(xt){var a=Jt.formState;if(a!==null){e:{var r=mt;if(xt){if(en){t:{for(var c=en,f=Ci;c.nodeType!==8;){if(!f){c=null;break t}if(c=Ni(c.nextSibling),c===null){c=null;break t}}f=c.data,c=f==="F!"||f==="F"?c:null}if(c){en=Ni(c.nextSibling),r=c.data==="F!";break e}}ja(r)}r=!1}r&&(n=a[0])}}return a=Yn(),a.memoizedState=a.baseState=n,r={pending:null,lanes:0,dispatch:null,lastRenderedReducer:l0,lastRenderedState:n},a.queue=r,a=C0.bind(null,mt,r),r.dispatch=a,r=Vf(!1),f=Zf.bind(null,mt,!1,r.queue),r=Yn(),c={state:n,dispatch:null,action:e,pending:null},r.queue=c,a=UM.bind(null,mt,c,f,a),c.dispatch=a,r.memoizedState=e,[n,a,!1]}function u0(e){var n=_n();return f0(n,Yt,e)}function f0(e,n,a){if(n=Hf(e,n,l0)[0],e=gc(Ea)[0],typeof n=="object"&&n!==null&&typeof n.then=="function")try{var r=Zo(n)}catch(_){throw _===Tr?rc:_}else r=n;n=_n();var c=n.queue,f=c.dispatch;return a!==n.memoizedState&&(mt.flags|=2048,wr(9,{destroy:void 0},OM.bind(null,c,a),null)),[r,f,e]}function OM(e,n){e.action=n}function d0(e){var n=_n(),a=Yt;if(a!==null)return f0(n,a,e);_n(),n=n.memoizedState,a=_n();var r=a.queue.dispatch;return a.memoizedState=e,[n,r,!1]}function wr(e,n,a,r){return e={tag:e,create:a,deps:r,inst:n,next:null},n=mt.updateQueue,n===null&&(n=pc(),mt.updateQueue=n),a=n.lastEffect,a===null?n.lastEffect=e.next=e:(r=a.next,a.next=e,e.next=r,n.lastEffect=e),e}function h0(){return _n().memoizedState}function vc(e,n,a,r){var c=Yn();mt.flags|=e,c.memoizedState=wr(1|n,{destroy:void 0},a,r===void 0?null:r)}function _c(e,n,a,r){var c=_n();r=r===void 0?null:r;var f=c.memoizedState.inst;Yt!==null&&r!==null&&Of(r,Yt.memoizedState.deps)?c.memoizedState=wr(n,f,a,r):(mt.flags|=e,c.memoizedState=wr(1|n,f,a,r))}function p0(e,n){vc(8390656,8,e,n)}function Xf(e,n){_c(2048,8,e,n)}function PM(e){mt.flags|=4;var n=mt.updateQueue;if(n===null)n=pc(),mt.updateQueue=n,n.events=[e];else{var a=n.events;a===null?n.events=[e]:a.push(e)}}function m0(e){var n=_n().memoizedState;return PM({ref:n,nextImpl:e}),function(){if((Ht&2)!==0)throw Error(s(440));return n.impl.apply(void 0,arguments)}}function g0(e,n){return _c(4,2,e,n)}function v0(e,n){return _c(4,4,e,n)}function _0(e,n){if(typeof n=="function"){e=e();var a=n(e);return function(){typeof a=="function"?a():n(null)}}if(n!=null)return e=e(),n.current=e,function(){n.current=null}}function x0(e,n,a){a=a!=null?a.concat([e]):null,_c(4,4,_0.bind(null,n,e),a)}function qf(){}function S0(e,n){var a=_n();n=n===void 0?null:n;var r=a.memoizedState;return n!==null&&Of(n,r[1])?r[0]:(a.memoizedState=[e,n],e)}function y0(e,n){var a=_n();n=n===void 0?null:n;var r=a.memoizedState;if(n!==null&&Of(n,r[1]))return r[0];if(r=e(),Vs){we(!0);try{e()}finally{we(!1)}}return a.memoizedState=[r,n],r}function Wf(e,n,a){return a===void 0||(Ma&1073741824)!==0&&(bt&261930)===0?e.memoizedState=n:(e.memoizedState=a,e=Dv(),mt.lanes|=e,ss|=e,a)}function M0(e,n,a,r){return fi(a,n)?a:$a.current!==null?(e=Wf(e,a,r),fi(e,n)||(Mn=!0),e):(Ma&106)===0||(Ma&1073741824)!==0&&(bt&261930)===0?(Mn=!0,e.memoizedState=a):(e=Dv(),mt.lanes|=e,ss|=e,n)}function E0(e,n,a,r,c){var f=ze.p;ze.p=f!==0&&8>f?f:8;var _=Te.T,C={};C.types=_!==null?_.types:null,Te.T=C,Zf(e,!1,n,a);try{var V=c(),$=Te.S;if($!==null&&$(C,V),V!==null&&typeof V=="object"&&typeof V.then=="function"){var ce=NM(V,r);Ko(e,n,ce,gi(e))}else Ko(e,n,r,gi(e))}catch(Se){Ko(e,n,{then:function(){},status:"rejected",reason:Se},gi())}finally{ze.p=f,_!==null&&C.types!==null&&(_.types=C.types),Te.T=_}}function IM(){}function jf(e,n,a,r){if(e.tag!==5)throw Error(s(476));var c=b0(e).queue;E0(e,c,n,at,a===null?IM:function(){return T0(e),a(r)})}function b0(e){var n=e.memoizedState;if(n!==null)return n;n={memoizedState:at,baseState:at,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:at},next:null};var a={};return n.next={memoizedState:a,baseState:a,baseQueue:null,queue:{pending:null,lanes:0,dispatch:null,lastRenderedReducer:Ea,lastRenderedState:a},next:null},e.memoizedState=n,e=e.alternate,e!==null&&(e.memoizedState=n),n}function T0(e){var n=b0(e);n.next===null&&(n=e.alternate.memoizedState),Ko(e,n.next.queue,{},gi())}function Yf(){return Pn(Yr)}function A0(){return _n().memoizedState}function R0(){return _n().memoizedState}function BM(e){for(var n=e.return;n!==null;){switch(n.tag){case 24:case 3:var a=gi();e=Qa(a);var r=Ja(n,e,a);r!==null&&(ri(r,n,a),Xo(r,n,a)),n={cache:Mf()},e.payload=n;return}n=n.return}}function zM(e,n,a){var r=gi();a={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null},xc(e)?w0(n,a):(a=hf(e,n,a,r),a!==null&&(ri(a,e,r),N0(a,n,r)))}function C0(e,n,a){var r=gi();Ko(e,n,a,r)}function Ko(e,n,a,r){var c={lane:r,revertLane:0,gesture:null,action:a,hasEagerState:!1,eagerState:null,next:null};if(xc(e))w0(n,c);else{var f=e.alternate;if(e.lanes===0&&(f===null||f.lanes===0)&&(f=n.lastRenderedReducer,f!==null))try{var _=n.lastRenderedState,C=f(_,a);if(c.hasEagerState=!0,c.eagerState=C,fi(C,_))return Kl(e,n,c,0),Jt===null&&Zl(),!1}catch{}finally{}if(a=hf(e,n,c,r),a!==null)return ri(a,e,r),N0(a,n,r),!0}return!1}function Zf(e,n,a,r){if(r={lane:2,revertLane:Fd(),gesture:null,action:r,hasEagerState:!1,eagerState:null,next:null},xc(e)){if(n)throw Error(s(479))}else n=hf(e,a,r,2),n!==null&&ri(n,e,2)}function xc(e){var n=e.alternate;return e===mt||n!==null&&n===mt}function w0(e,n){Rr=dc=!0;var a=e.pending;a===null?n.next=n:(n.next=a.next,a.next=n),e.pending=n}function N0(e,n,a){if((a&4194048)!==0){var r=n.lanes;r&=e.pendingLanes,a|=r,n.lanes=a,Ao(e,a)}}var Sc={readContext:Pn,use:mc,useCallback:mn,useContext:mn,useEffect:mn,useImperativeHandle:mn,useLayoutEffect:mn,useInsertionEffect:mn,useMemo:mn,useReducer:mn,useRef:mn,useState:mn,useDebugValue:mn,useDeferredValue:mn,useTransition:mn,useSyncExternalStore:mn,useId:mn,useHostTransitionStatus:mn,useFormState:mn,useActionState:mn,useOptimistic:mn,useMemoCache:mn,useCacheRefresh:mn,useEffectEvent:mn},D0={readContext:Pn,use:mc,useCallback:function(e,n){return Yn().memoizedState=[e,n===void 0?null:n],e},useContext:Pn,useEffect:p0,useImperativeHandle:function(e,n,a){a=a!=null?a.concat([e]):null,vc(4194308,4,_0.bind(null,n,e),a)},useLayoutEffect:function(e,n){return vc(4194308,4,e,n)},useInsertionEffect:function(e,n){vc(4,2,e,n)},useMemo:function(e,n){var a=Yn();n=n===void 0?null:n;var r=e();if(Vs){we(!0);try{e()}finally{we(!1)}}return a.memoizedState=[r,n],r},useReducer:function(e,n,a){var r=Yn();if(a!==void 0){var c=a(n);if(Vs){we(!0);try{a(n)}finally{we(!1)}}}else c=n;return r.memoizedState=r.baseState=c,e={pending:null,lanes:0,dispatch:null,lastRenderedReducer:e,lastRenderedState:c},r.queue=e,e=e.dispatch=zM.bind(null,mt,e),[r.memoizedState,e]},useRef:function(e){var n=Yn();return e={current:e},n.memoizedState=e},useState:function(e){e=Vf(e);var n=e.queue,a=C0.bind(null,mt,n);return n.dispatch=a,[e.memoizedState,a]},useDebugValue:qf,useDeferredValue:function(e,n){var a=Yn();return Wf(a,e,n)},useTransition:function(){var e=Vf(!1);return e=E0.bind(null,mt,e.queue,!0,!1),Yn().memoizedState=e,[!1,e]},useSyncExternalStore:function(e,n,a){var r=mt,c=Yn();if(xt){if(a===void 0)throw Error(s(407));a=a()}else{if(a=n(),Jt===null)throw Error(s(349));(bt&127)!==0||Jg(r,n,a)}c.memoizedState=a;var f={value:a,getSnapshot:n};return c.queue=f,p0(e0.bind(null,r,f,e),[e]),r.flags|=2048,wr(9,{destroy:void 0},$g.bind(null,r,f,a,n),null),a},useId:function(){var e=Yn(),n=Jt.identifierPrefix;if(xt){var a=Zi,r=Yi;a=(r&~(1<<32-qe(r)-1)).toString(32)+a,n="_"+n+"R_"+a,a=hc++,0<a&&(n+="H"+a.toString(32)),n+="_"}else a=DM++,n="_"+n+"r_"+a.toString(32)+"_";return e.memoizedState=n},useHostTransitionStatus:Yf,useFormState:c0,useActionState:c0,useOptimistic:function(e){var n=Yn();n.memoizedState=n.baseState=e;var a={pending:null,lanes:0,dispatch:null,lastRenderedReducer:null,lastRenderedState:null};return n.queue=a,n=Zf.bind(null,mt,!0,a),a.dispatch=n,[e,n]},useMemoCache:Ff,useCacheRefresh:function(){return Yn().memoizedState=BM.bind(null,mt)},useEffectEvent:function(e){var n=Yn(),a={impl:e};return n.memoizedState=a,function(){if((Ht&2)!==0)throw Error(s(440));return a.impl.apply(void 0,arguments)}}},L0={readContext:Pn,use:mc,useCallback:S0,useContext:Pn,useEffect:Xf,useImperativeHandle:x0,useInsertionEffect:g0,useLayoutEffect:v0,useMemo:y0,useReducer:gc,useRef:h0,useState:function(){return gc(Ea)},useDebugValue:qf,useDeferredValue:function(e,n){var a=_n();return M0(a,Yt.memoizedState,e,n)},useTransition:function(){var e=gc(Ea)[0],n=_n().memoizedState;return[typeof e=="boolean"?e:Zo(e),n]},useSyncExternalStore:Qg,useId:A0,useHostTransitionStatus:Yf,useFormState:u0,useActionState:u0,useOptimistic:function(e,n){var a=_n();return i0(a,Yt,e,n)},useMemoCache:Ff,useCacheRefresh:R0,useEffectEvent:m0},FM={readContext:Pn,use:mc,useCallback:S0,useContext:Pn,useEffect:Xf,useImperativeHandle:x0,useInsertionEffect:g0,useLayoutEffect:v0,useMemo:y0,useReducer:Gf,useRef:h0,useState:function(){return Gf(Ea)},useDebugValue:qf,useDeferredValue:function(e,n){var a=_n();return Yt===null?Wf(a,e,n):M0(a,Yt.memoizedState,e,n)},useTransition:function(){var e=Gf(Ea)[0],n=_n().memoizedState;return[typeof e=="boolean"?e:Zo(e),n]},useSyncExternalStore:Qg,useId:A0,useHostTransitionStatus:Yf,useFormState:d0,useActionState:d0,useOptimistic:function(e,n){var a=_n();return Yt!==null?i0(a,Yt,e,n):(a.baseState=e,[e,a.queue.dispatch])},useMemoCache:Ff,useCacheRefresh:R0,useEffectEvent:m0};function Kf(e,n,a,r){n=e.memoizedState,a=a(r,n),a=a==null?n:m({},n,a),e.memoizedState=a,e.lanes===0&&(e.updateQueue.baseState=a)}var Qf={enqueueSetState:function(e,n,a){e=e._reactInternals;var r=gi(),c=Qa(r);c.payload=n,a!=null&&(c.callback=a),n=Ja(e,c,r),n!==null&&(ri(n,e,r),Xo(n,e,r))},enqueueReplaceState:function(e,n,a){e=e._reactInternals;var r=gi(),c=Qa(r);c.tag=1,c.payload=n,a!=null&&(c.callback=a),n=Ja(e,c,r),n!==null&&(ri(n,e,r),Xo(n,e,r))},enqueueForceUpdate:function(e,n){e=e._reactInternals;var a=gi(),r=Qa(a);r.tag=2,n!=null&&(r.callback=n),n=Ja(e,r,a),n!==null&&(ri(n,e,a),Xo(n,e,a))}};function U0(e,n,a,r,c,f,_){return e=e.stateNode,typeof e.shouldComponentUpdate=="function"?e.shouldComponentUpdate(r,f,_):n.prototype&&n.prototype.isPureReactComponent?!Io(a,r)||!Io(c,f):!0}function O0(e,n,a,r){e=n.state,typeof n.componentWillReceiveProps=="function"&&n.componentWillReceiveProps(a,r),typeof n.UNSAFE_componentWillReceiveProps=="function"&&n.UNSAFE_componentWillReceiveProps(a,r),n.state!==e&&Qf.enqueueReplaceState(n,n.state,null)}function ks(e,n){var a=n;if("ref"in n){a={};for(var r in n)r!=="ref"&&(a[r]=n[r])}if(e=e.defaultProps){a===n&&(a=m({},a));for(var c in e)a[c]===void 0&&(a[c]=e[c])}return a}function P0(e){Yl(e)}function I0(e){console.error(e)}function B0(e){Yl(e)}function yc(e,n){try{var a=e.onUncaughtError;a(n.value,{componentStack:n.stack})}catch(r){setTimeout(function(){throw r})}}function z0(e,n,a){try{var r=e.onCaughtError;r(a.value,{componentStack:a.stack,errorBoundary:n.tag===1?n.stateNode:null})}catch(c){setTimeout(function(){throw c})}}function Jf(e,n,a){return a=Qa(a),a.tag=3,a.payload={element:null},a.callback=function(){yc(e,n)},a}function F0(e){return e=Qa(e),e.tag=3,e}function H0(e,n,a,r){var c=a.type.getDerivedStateFromError;if(typeof c=="function"){var f=r.value;e.payload=function(){return c(f)},e.callback=function(){z0(n,a,r)}}var _=a.stateNode;_!==null&&typeof _.componentDidCatch=="function"&&(e.callback=function(){z0(n,a,r),typeof c!="function"&&(rs===null?rs=new Set([this]):rs.add(this));var C=r.stack;this.componentDidCatch(r.value,{componentStack:C!==null?C:""})})}function HM(e,n,a,r,c){if(a.flags|=32768,r!==null&&typeof r=="object"&&typeof r.then=="function"){if(n=a.alternate,n!==null&&Ps(n,a,c,!0),a=In.current,a!==null){switch(a.tag){case 31:case 13:case 19:return kn===null?Vc():a.alternate===null&&gn===0&&(gn=3),a.flags&=-257,a.flags|=65536,a.lanes=c,r===oc?a.flags|=16384:(n=a.updateQueue,n===null?a.updateQueue=new Set([r]):n.add(r),Id(e,r,c)),!1;case 22:return a.flags|=65536,r===oc?a.flags|=16384:(n=a.updateQueue,n===null?(n={transitions:null,markerInstances:null,retryQueue:new Set([r])},a.updateQueue=n):(a=n.retryQueue,a===null?n.retryQueue=new Set([r]):a.add(r)),Id(e,r,c)),!1}throw Error(s(435,a.tag))}return Id(e,r,c),Vc(),!1}if(xt)return n=In.current,n!==null?((n.flags&65536)===0&&(n.flags|=256),n.flags|=65536,n.lanes=c,r!==_f&&(e=Error(s(422),{cause:r}),Fo(Ti(e,a)))):(r!==_f&&(n=Error(s(423),{cause:r}),Fo(Ti(n,a))),e=e.current.alternate,e.flags|=65536,c&=-c,e.lanes|=c,r=Ti(r,a),c=Jf(e.stateNode,r,c),Cf(e,c),gn!==4&&(gn=2)),!1;var f=Error(s(520),{cause:r});if(f=Ti(f,a),al===null?al=[f]:al.push(f),gn!==4&&(gn=2),n===null)return!0;r=Ti(r,a),a=n;do{switch(a.tag){case 3:return a.flags|=65536,e=c&-c,a.lanes|=e,e=Jf(a.stateNode,r,e),Cf(a,e),!1;case 1:if(n=a.type,f=a.stateNode,(a.flags&128)===0&&(typeof n.getDerivedStateFromError=="function"||f!==null&&typeof f.componentDidCatch=="function"&&(rs===null||!rs.has(f))))return a.flags|=65536,c&=-c,a.lanes|=c,c=F0(c),H0(c,e,a,r),Cf(a,c),!1;break;case 22:if(a.memoizedState!==null)return a.flags|=65536,!1}a=a.return}while(a!==null);return!1}var $f=Error(s(461)),Mn=!1;function An(e,n,a,r){n.child=e===null?Xg(n,null,a,r):Gs(n,e.child,a,r)}function G0(e,n,a,r,c){a=a.render;var f=n.ref;if("ref"in r){var _={};for(var C in r)C!=="ref"&&(_[C]=r[C])}else _=r;return Is(n),r=Pf(e,n,a,_,f,c),C=If(),e!==null&&!Mn?(Bf(e,n,c),ba(e,n,c)):(xt&&C&&ec(n),n.flags|=1,An(e,n,r,c),n.child)}function V0(e,n,a,r,c){if(e===null){var f=a.type;return typeof f=="function"&&!pf(f)&&f.defaultProps===void 0&&a.compare===null?(n.tag=15,n.type=f,k0(e,n,f,r,c)):(e=Jl(a.type,null,r,n,n.mode,c),e.ref=n.ref,e.return=n,n.child=e)}if(f=e.child,!od(e,c)){var _=f.memoizedProps;if(a=a.compare,a=a!==null?a:Io,a(_,r)&&e.ref===n.ref)return ba(e,n,c)}return n.flags|=1,e=_a(f,r),e.ref=n.ref,e.return=n,n.child=e}function k0(e,n,a,r,c){if(e!==null){var f=e.memoizedProps;if(Io(f,r)&&e.ref===n.ref)if(Mn=!1,n.pendingProps=r=f,od(e,c))(e.flags&131072)!==0&&(Mn=!0);else return n.lanes=e.lanes,ba(e,n,c)}return ed(e,n,a,r,c)}function X0(e,n,a,r){var c=r.children,f=e!==null?e.memoizedState:null;if(e===null&&n.stateNode===null&&(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),r.mode==="hidden"){if((n.flags&128)!==0){if(f=f!==null?f.baseLanes|a:a,e!==null){for(r=n.child=e.child,c=0;r!==null;)c=c|r.lanes|r.childLanes,r=r.sibling;r=c&~f}else r=0,n.child=null;return q0(e,n,f,a,r)}if((a&536870912)!==0)n.memoizedState={baseLanes:0,cachePool:null},e!==null&&sc(n,f!==null?f.cachePool:null),f!==null?jg(n,f):Nf(),Yg(n);else return r=n.lanes=536870912,q0(e,n,f!==null?f.baseLanes|a:a,a,r)}else f!==null?(sc(n,f.cachePool),jg(n,f),ts(),n.memoizedState=null):(e!==null&&sc(n,null),Nf(),ts());return An(e,n,c,a),n.child}function Qo(e,n){return e!==null&&e.tag===22||n.stateNode!==null||(n.stateNode={_visibility:1,_pendingMarkers:null,_retryCache:null,_transitions:null}),n.sibling}function q0(e,n,a,r,c){var f=bf();return f=f===null?null:{parent:Sn._currentValue,pool:f},n.memoizedState={baseLanes:a,cachePool:f},e!==null&&sc(n,null),Nf(),Yg(n),e!==null&&Ps(e,n,r,!0),n.childLanes=c,null}function Mc(e,n){return n=Ec({mode:n.mode,children:n.children},e.mode),n.ref=e.ref,e.child=n,n.return=e,n}function W0(e,n,a){return Gs(n,e.child,null,a),e=Mc(n,n.pendingProps),e.flags|=2,di(n),n.memoizedState=null,e}function GM(e,n,a){var r=n.pendingProps,c=(n.flags&128)!==0;if(n.flags&=-129,e===null){if(xt){if(r.mode==="hidden")return e=Mc(n,r),n.lanes=536870912,e.memoizedState={baseLanes:0,cachePool:null},Qo(null,e);if(Lf(n),(e=en)?(e=__(e,Ci),e=e!==null&&e.data==="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:qa!==null?{id:Yi,overflow:Zi}:null,retryLane:536870912,hydrationErrors:null},a=wg(e),a.return=n,n.child=a,Nn=n,en=null)):e=null,e===null)throw ja(n);return n.lanes=536870912,null}return Mc(n,r)}var f=e.memoizedState;if(f!==null){var _=f.dehydrated;if(Lf(n),c)if(n.flags&256)n.flags&=-257,n=W0(e,n,a);else if(n.memoizedState!==null)n.child=e.child,n.flags|=128,n=null;else throw Error(s(558));else if(Mn||Ps(e,n,a,!1),c=(a&e.childLanes)!==0,Mn||c){if($a.current===null){if(r=Jt,r!==null&&(_=Va(r,a),_!==0&&_!==f.retryLane))throw f.retryLane=_,Ds(e,_),ri(r,e,_),$f;Vc()}n=W0(e,n,a)}else e=f.treeContext,en=Ni(_.nextSibling),Nn=n,xt=!0,Wa=null,Ci=!1,e!==null&&Lg(n,e),n=Mc(n,r),n.flags|=134221824;return n}return e=_a(e.child,{mode:r.mode,children:r.children}),e.ref=n.ref,n.child=e,e.return=n,e}function Nr(e,n){var a=n.ref;if(a===null)e!==null&&e.ref!==null&&(n.flags|=4194816);else{if(typeof a!="function"&&typeof a!="object")throw Error(s(284));(e===null||e.ref!==a)&&(n.flags|=4194816)}}function ed(e,n,a,r,c){return Is(n),a=Pf(e,n,a,r,void 0,c),r=If(),e!==null&&!Mn?(Bf(e,n,c),ba(e,n,c)):(xt&&r&&ec(n),n.flags|=1,An(e,n,a,c),n.child)}function j0(e,n,a,r,c,f){return Is(n),n.updateQueue=null,a=Kg(n,r,a,c),Zg(e),r=If(),e!==null&&!Mn?(Bf(e,n,f),ba(e,n,f)):(xt&&r&&ec(n),n.flags|=1,An(e,n,a,f),n.child)}function Y0(e,n,a,r,c){if(Is(n),n.stateNode===null){var f=Sr,_=a.contextType;typeof _=="object"&&_!==null&&(f=Pn(_)),f=new a(r,f),n.memoizedState=f.state!==null&&f.state!==void 0?f.state:null,f.updater=Qf,n.stateNode=f,f._reactInternals=n,f=n.stateNode,f.props=r,f.state=n.memoizedState,f.refs={},Af(n),_=a.contextType,f.context=typeof _=="object"&&_!==null?Pn(_):Sr,f.state=n.memoizedState,_=a.getDerivedStateFromProps,typeof _=="function"&&(Kf(n,a,_,r),f.state=n.memoizedState),typeof a.getDerivedStateFromProps=="function"||typeof f.getSnapshotBeforeUpdate=="function"||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(_=f.state,typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount(),_!==f.state&&Qf.enqueueReplaceState(f,f.state,null),Wo(n,r,f,c),qo(),f.state=n.memoizedState),typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!0}else if(e===null){f=n.stateNode;var C=n.memoizedProps,V=ks(a,C);f.props=V;var $=f.context,ce=a.contextType;_=Sr,typeof ce=="object"&&ce!==null&&(_=Pn(ce));var Se=a.getDerivedStateFromProps;ce=typeof Se=="function"||typeof f.getSnapshotBeforeUpdate=="function",C=n.pendingProps!==C,ce||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(C||$!==_)&&O0(n,f,r,_),Ka=!1;var Q=n.memoizedState;f.state=Q,Wo(n,r,f,c),qo(),$=n.memoizedState,C||Q!==$||Ka?(typeof Se=="function"&&(Kf(n,a,Se,r),$=n.memoizedState),(V=Ka||U0(n,a,V,r,Q,$,_))?(ce||typeof f.UNSAFE_componentWillMount!="function"&&typeof f.componentWillMount!="function"||(typeof f.componentWillMount=="function"&&f.componentWillMount(),typeof f.UNSAFE_componentWillMount=="function"&&f.UNSAFE_componentWillMount()),typeof f.componentDidMount=="function"&&(n.flags|=4194308)):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),n.memoizedProps=r,n.memoizedState=$),f.props=r,f.state=$,f.context=_,r=V):(typeof f.componentDidMount=="function"&&(n.flags|=4194308),r=!1)}else{f=n.stateNode,Rf(e,n),_=n.memoizedProps,ce=ks(a,_),f.props=ce,Se=n.pendingProps,Q=f.context,$=a.contextType,V=Sr,typeof $=="object"&&$!==null&&(V=Pn($)),C=a.getDerivedStateFromProps,($=typeof C=="function"||typeof f.getSnapshotBeforeUpdate=="function")||typeof f.UNSAFE_componentWillReceiveProps!="function"&&typeof f.componentWillReceiveProps!="function"||(_!==Se||Q!==V)&&O0(n,f,r,V),Ka=!1,Q=n.memoizedState,f.state=Q,Wo(n,r,f,c),qo();var le=n.memoizedState;_!==Se||Q!==le||Ka||e!==null&&e.dependencies!==null&&ic(e.dependencies)?(typeof C=="function"&&(Kf(n,a,C,r),le=n.memoizedState),(ce=Ka||U0(n,a,ce,r,Q,le,V)||e!==null&&e.dependencies!==null&&ic(e.dependencies))?($||typeof f.UNSAFE_componentWillUpdate!="function"&&typeof f.componentWillUpdate!="function"||(typeof f.componentWillUpdate=="function"&&f.componentWillUpdate(r,le,V),typeof f.UNSAFE_componentWillUpdate=="function"&&f.UNSAFE_componentWillUpdate(r,le,V)),typeof f.componentDidUpdate=="function"&&(n.flags|=4),typeof f.getSnapshotBeforeUpdate=="function"&&(n.flags|=1024)):(typeof f.componentDidUpdate!="function"||_===e.memoizedProps&&Q===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&Q===e.memoizedState||(n.flags|=1024),n.memoizedProps=r,n.memoizedState=le),f.props=r,f.state=le,f.context=V,r=ce):(typeof f.componentDidUpdate!="function"||_===e.memoizedProps&&Q===e.memoizedState||(n.flags|=4),typeof f.getSnapshotBeforeUpdate!="function"||_===e.memoizedProps&&Q===e.memoizedState||(n.flags|=1024),r=!1)}return f=r,Nr(e,n),r=(n.flags&128)!==0,f||r?(f=n.stateNode,a=r&&typeof a.getDerivedStateFromError!="function"?null:f.render(),n.flags|=1,e!==null&&r?(n.child=Gs(n,e.child,null,c),n.child=Gs(n,null,a,c)):An(e,n,a,c),n.memoizedState=f.state,e=n.child):e=ba(e,n,c),e}function Z0(e,n,a,r){return Us(),n.flags|=256,An(e,n,a,r),n.child}var td={dehydrated:null,treeContext:null,retryLane:0,hydrationErrors:null};function nd(e){return{baseLanes:e,cachePool:zg()}}function id(e,n,a){return e=e!==null?e.childLanes&~a:0,n&&(e|=mi),e}function K0(e,n,a){var r=n.pendingProps,c=!1,f=(n.flags&128)!==0,_;if((_=f)||(_=e!==null&&e.memoizedState===null?!1:(Bn.current&2)!==0),_&&(c=!0,n.flags&=-129),_=(n.flags&32)!==0,n.flags&=-33,e===null){if(xt){if(c?es(n):ts(),(e=en)?(e=__(e,Ci),e=e!==null&&e.data!=="&"?e:null,e!==null&&(n.memoizedState={dehydrated:e,treeContext:qa!==null?{id:Yi,overflow:Zi}:null,retryLane:536870912,hydrationErrors:null},a=wg(e),a.return=n,n.child=a,Nn=n,en=null)):e=null,e===null)throw ja(n);return nh(e)?n.lanes=32:n.lanes=536870912,null}return f=r.children,r=r.fallback,c?(ts(),c=n.mode,f=Ec({mode:"hidden",children:f},c),r=Ls(r,c,a,null),f.return=n,r.return=n,f.sibling=r,n.child=f,r=n.child,r.memoizedState=nd(a),r.childLanes=id(e,_,a),n.memoizedState=td,Qo(null,r)):(es(n),ad(n,f))}var C=e.memoizedState;if(C!==null){var V=C.dehydrated;if(V!==null)return VM(e,n,f,_,r,V,C,a)}return c?(ts(),c=r.fallback,f=n.mode,C=e.child,V=C.sibling,r=_a(C,{mode:"hidden",children:r.children}),r.subtreeFlags=C.subtreeFlags&1206910976,V!==null?c=_a(V,c):(c=Ls(c,f,a,null),c.flags|=2),c.return=n,r.return=n,r.sibling=c,n.child=r,Qo(null,r),r=n.child,c=e.child.memoizedState,c===null?c=nd(a):(f=c.cachePool,f!==null?(C=Sn._currentValue,f=f.parent!==C?{parent:C,pool:C}:f):f=zg(),c={baseLanes:c.baseLanes|a,cachePool:f}),r.memoizedState=c,r.childLanes=id(e,_,a),n.memoizedState=td,Qo(e.child,r)):(es(n),a=e.child,e=a.sibling,a=_a(a,{mode:"visible",children:r.children}),a.return=n,a.sibling=null,e!==null&&(_=n.deletions,_===null?(n.deletions=[e],n.flags|=16):_.push(e)),n.child=a,n.memoizedState=null,a)}function ad(e,n){return n=Ec({mode:"visible",children:n},e.mode),n.return=e,e.child=n}function Ec(e,n){return e=ni(22,e,null,n),e.lanes=0,e}function bc(e,n,a){return Gs(n,e.child,null,a),e=ad(n,n.pendingProps.children),e.flags|=2,n.memoizedState=null,e}function VM(e,n,a,r,c,f,_,C){if(a)return n.flags&256?(es(n),n.flags&=-257,bc(e,n,C)):n.memoizedState!==null?(ts(),n.child=e.child,n.flags|=128,null):(ts(),f=c.fallback,_=n.mode,c=Ec({mode:"visible",children:c.children},_),f=Ls(f,_,C,null),f.flags|=2,c.return=n,f.return=n,c.sibling=f,n.child=c,Gs(n,e.child,null,C),c=n.child,c.memoizedState=nd(C),c.childLanes=id(e,r,C),n.memoizedState=td,Qo(null,c));if(es(n),nh(f)){if(r=f.nextSibling&&f.nextSibling.dataset,r)var V=r.dgst;return r=V,r!==""&&(c=Error(s(419)),c.stack="",c.digest=r,Fo({value:c,source:null,stack:null})),bc(e,n,C)}if(Mn||Ps(e,n,C,!1),r=(C&e.childLanes)!==0,Mn||r){if($a.current!==null)return bc(e,n,C);if(r=Jt,r!==null&&(c=Va(r,C),c!==0&&c!==_.retryLane))throw _.retryLane=c,Ds(e,c),ri(r,e,c),$f;return th(f)||Vc(),bc(e,n,C)}return th(f)?(n.flags|=192,n.child=e.child,null):(e=_.treeContext,en=Ni(f.nextSibling),Nn=n,xt=!0,Wa=null,Ci=!1,e!==null&&Lg(n,e),n=ad(n,c.children),n.flags|=134221824,n)}function Q0(e,n,a){e.lanes|=n;var r=e.alternate;r!==null&&(r.lanes|=n),nc(e.return,n,a)}function J0(e){for(var n=null;e!==null;){var a=e.alternate;a!==null&&fc(a)===null&&(n=e),e=e.sibling}return n}function Tc(e,n,a,r,c,f){var _=e.memoizedState;_===null?e.memoizedState={isBackwards:n,rendering:null,renderingStartTime:0,last:r,tail:a,tailMode:c,treeForkCount:f}:(_.isBackwards=n,_.rendering=null,_.renderingStartTime=0,_.last=r,_.tail=a,_.tailMode=c,_.treeForkCount=f)}function sd(e){var n=e.child;for(e.child=null;n!==null;){var a=n.sibling;n.sibling=e.child,e.child=n,n=a}}function rd(e,n,a){var r=n.pendingProps,c=r.revealOrder,f=r.tail;r=r.children;var _=Bn.current;if(n.flags&128)return jo(n,_),null;var C=(_&2)!==0;if(C?(_=_&1|2,n.flags|=128):_&=1,jo(n,_),c==="backwards"&&e!==null?(sd(e),An(e,n,r,a),sd(e)):An(e,n,r,a),r=xt?zo:0,!C&&e!==null&&(e.flags&128)!==0)e:for(e=n.child;e!==null;){if(e.tag===13)e.memoizedState!==null&&Q0(e,a,n);else if(e.tag===19)Q0(e,a,n);else if(e.child!==null){e.child.return=e,e=e.child;continue}if(e===n)break e;for(;e.sibling===null;){if(e.return===null||e.return===n)break e;e=e.return}e.sibling.return=e.return,e=e.sibling}switch(c){case"backwards":a=J0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null,sd(n)),Tc(n,!0,c,null,f,r);break;case"unstable_legacy-backwards":for(a=null,c=n.child,n.child=null;c!==null;){if(e=c.alternate,e!==null&&fc(e)===null){n.child=c;break}e=c.sibling,c.sibling=a,a=c,c=e}Tc(n,!0,a,null,f,r);break;case"together":Tc(n,!1,null,null,void 0,r);break;case"independent":n.memoizedState=null;break;default:a=J0(n.child),a===null?(c=n.child,n.child=null):(c=a.sibling,a.sibling=null),Tc(n,!1,c,a,f,r)}return n.child}function $0(e,n,a){var r=n.pendingProps;return Ya(n,n.type,r.value),An(e,n,r.children,a),n.child}function ba(e,n,a){if(e!==null&&(n.dependencies=e.dependencies),ss|=n.lanes,(a&n.childLanes)===0)if(e!==null){if(Ps(e,n,a,!1),(a&n.childLanes)===0)return null}else return null;if(e!==null&&n.child!==e.child)throw Error(s(153));if(n.child!==null){for(e=n.child,a=_a(e,e.pendingProps),n.child=a,a.return=n;e.sibling!==null;)e=e.sibling,a=a.sibling=_a(e,e.pendingProps),a.return=n;a.sibling=null}return n.child}function od(e,n){return(e.lanes&n)!==0?!0:(e=e.dependencies,!!(e!==null&&ic(e)))}function kM(e,n,a){switch(n.tag){case 3:hn(n,n.stateNode.containerInfo),Ya(n,Sn,e.memoizedState.cache),Us();break;case 27:case 5:xn(n);break;case 4:hn(n,n.stateNode.containerInfo);break;case 10:Ya(n,n.type,n.memoizedProps.value);break;case 31:if(n.memoizedState!==null)return n.flags|=128,Lf(n),null;break;case 13:var r=n.memoizedState;if(r!==null){if(r.dehydrated!==null)return es(n),n.flags|=128,null;r=Ps(e,n,a,!1);var c=n.child.childLanes;return r||(a&c)!==0?K0(e,n,a):(es(n),e=ba(e,n,a),e!==null?e.sibling:null)}es(n);break;case 19:if(n.flags&128)return rd(e,n,a);if(c=(e.flags&128)!==0,r=(a&n.childLanes)!==0,r||(Ps(e,n,a,!1),r=(a&n.childLanes)!==0),c){if(r)return rd(e,n,a);n.flags|=128}if(c=n.memoizedState,c!==null&&(c.rendering=null,c.tail=null,c.lastEffect=null),jo(n,Bn.current),r)break;return null;case 22:return n.lanes=0,X0(e,n,a,n.pendingProps);case 24:Ya(n,Sn,e.memoizedState.cache)}return ba(e,n,a)}function ev(e,n,a){if(e!==null)if(e.memoizedProps!==n.pendingProps)Mn=!0;else{if(!od(e,a)&&(n.flags&128)===0)return Mn=!1,kM(e,n,a);Mn=(e.flags&131072)!==0}else Mn=!1,xt&&(n.flags&1048576)!==0&&Dg(n,zo,n.index);switch(n.lanes=0,n.tag){case 16:e:{var r=n.pendingProps;if(e=Fs(n.elementType),n.type=e,typeof e=="function")pf(e)?(r=ks(e,r),n.tag=1,n=Y0(null,n,e,r,a)):(n.tag=0,n=ed(null,n,e,r,a));else{if(e!=null){var c=e.$$typeof;if(c===Z){n.tag=11,n=G0(null,n,e,r,a);break e}else if(c===re){n.tag=14,n=V0(null,n,e,r,a);break e}else if(c===te){n.tag=10,n.type=e,n=$0(null,n,a);break e}}throw n=Le(e)||e,Error(s(306,n,""))}}return n;case 0:return ed(e,n,n.type,n.pendingProps,a);case 1:return r=n.type,c=ks(r,n.pendingProps),Y0(e,n,r,c,a);case 3:e:{if(hn(n,n.stateNode.containerInfo),e===null)throw Error(s(387));r=n.pendingProps;var f=n.memoizedState;c=f.element,Rf(e,n),Wo(n,r,null,a);var _=n.memoizedState;if(r=_.cache,Ya(n,Sn,r),r!==f.cache&&yf(n,[Sn],a,!0),qo(),r=_.element,f.isDehydrated)if(f={element:r,isDehydrated:!1,cache:_.cache},n.updateQueue.baseState=f,n.memoizedState=f,n.flags&256){n=Z0(e,n,r,a);break e}else if(r!==c){c=Ti(Error(s(424)),n),Fo(c),n=Z0(e,n,r,a);break e}else{switch(e=n.stateNode.containerInfo,e.nodeType){case 9:e=e.body;break;default:e=e.nodeName==="HTML"?e.ownerDocument.body:e}for(en=Ni(e.firstChild),Nn=n,xt=!0,Wa=null,Ci=!0,a=Xg(n,null,r,a),n.child=a;a;)a.flags=a.flags&-3|134221824,a=a.sibling}else{if(Us(),r===c){n=ba(e,n,a);break e}An(e,n,r,a)}n=n.child}return n;case 26:return Nr(e,n),e===null?(a=T_(n.type,null,n.pendingProps,null))?n.memoizedState=a:xt||(n.stateNode=a_(n.type,n.pendingProps,jt.current,n)):n.memoizedState=T_(n.type,e.memoizedProps,n.pendingProps,e.memoizedState),null;case 27:return xn(n),e===null&&xt&&(r=n.stateNode=y_(n.type,n.pendingProps,jt.current),Nn=n,Ci=!0,c=en,cs(n.type)?(ih=c,en=Ni(r.firstChild)):en=c),An(e,n,n.pendingProps.children,a),Nr(e,n),e===null&&(n.flags|=4194304),n.child;case 5:return e===null&&xt&&((c=r=en)&&(r=B1(r,n.type,n.pendingProps,Ci),r!==null?(n.stateNode=r,Nn=n,en=Ni(r.firstChild),Ci=!1,c=!0):c=!1),c||ja(n)),xn(n),c=n.type,f=n.pendingProps,_=e!==null?e.memoizedProps:null,r=f.children,Yd(c,f)?r=null:_!==null&&Yd(c,_)&&(n.flags|=32),n.memoizedState!==null&&(c=Pf(e,n,LM,null,null,a),Yr._currentValue=c),Nr(e,n),An(e,n,r,a),n.child;case 6:return e===null&&xt&&((e=a=en)&&(a=z1(a,n.pendingProps,Ci),a!==null?(n.stateNode=a,Nn=n,en=null,e=!0):e=!1),e||ja(n)),null;case 13:return K0(e,n,a);case 4:return hn(n,n.stateNode.containerInfo),r=n.pendingProps,e===null?n.child=Gs(n,null,r,a):An(e,n,r,a),n.child;case 11:return G0(e,n,n.type,n.pendingProps,a);case 7:return r=n.pendingProps,Nr(e,n),An(e,n,r,a),n.child;case 8:return An(e,n,n.pendingProps.children,a),n.child;case 12:return An(e,n,n.pendingProps.children,a),n.child;case 10:return $0(e,n,a);case 9:return c=n.type._context,r=n.pendingProps.children,Is(n),c=Pn(c),r=r(c),n.flags|=1,An(e,n,r,a),n.child;case 14:return V0(e,n,n.type,n.pendingProps,a);case 15:return k0(e,n,n.type,n.pendingProps,a);case 19:return rd(e,n,a);case 31:return GM(e,n,a);case 22:return X0(e,n,a,n.pendingProps);case 24:return Is(n),r=Pn(Sn),e===null?(c=bf(),c===null&&(c=Jt,f=Mf(),c.pooledCache=f,f.refCount++,f!==null&&(c.pooledCacheLanes|=a),c=f),n.memoizedState={parent:r,cache:c},Af(n),Ya(n,Sn,c)):((e.lanes&a)!==0&&(Rf(e,n),Wo(n,null,null,a),qo()),c=e.memoizedState,f=n.memoizedState,c.parent!==r?(c={parent:r,cache:r},n.memoizedState=c,n.lanes===0&&(n.memoizedState=n.updateQueue.baseState=c),Ya(n,Sn,r)):(r=f.cache,Ya(n,Sn,r),r!==c.cache&&yf(n,[Sn],a,!0))),An(e,n,n.pendingProps.children,a),n.child;case 30:return n.stateNode===null&&(n.stateNode={autoName:null,paired:null,clones:null,ref:null}),r=n.pendingProps,r.name!=null&&r.name!=="auto"?n.flags|=e===null?18882560:18874368:xt&&ec(n),e!==null&&e.memoizedProps.name!==r.name?n.flags|=4194816:Nr(e,n),An(e,n,r.children,a),n.child;case 29:throw n.pendingProps}throw Error(s(156,n.tag))}function Ta(e){e.flags|=4}function ld(e,n,a,r,c){var f;if((f=(e.mode&32)!==0)&&(f=a===null?w_(n,r):w_(n,r)&&(r.src!==a.src||r.srcSet!==a.srcSet)),f){if(e.flags|=16777216,(c&335544128)===c)if(e.stateNode.complete)e.flags|=8192;else if(Pv())e.flags|=8192;else throw Hs=oc,Tf}else e.flags&=-16777217}function tv(e,n){if(n.type!=="stylesheet"||(n.state.loading&4)!==0)e.flags&=-16777217;else if(e.flags|=16777216,!N_(n))if(Pv())e.flags|=8192;else throw Hs=oc,Tf}function Ac(e,n){n!==null&&(e.flags|=4),e.flags&16384&&(n=e.tag!==22?lr():536870912,e.lanes|=n,Pr|=n)}function Jo(e,n){if(!xt)switch(e.tailMode){case"visible":break;case"collapsed":for(var a=e.tail,r=null;a!==null;)a.alternate!==null&&(r=a),a=a.sibling;r===null?n||e.tail===null?e.tail=null:e.tail.sibling=null:r.sibling=null;break;default:for(n=e.tail,a=null;n!==null;)n.alternate!==null&&(a=n),n=n.sibling;a===null?e.tail=null:a.sibling=null}}function tn(e){var n=e.alternate!==null&&e.alternate.child===e.child,a=0,r=0;if(n)for(var c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags&1206910976,r|=c.flags&1206910976,c.return=e,c=c.sibling;else for(c=e.child;c!==null;)a|=c.lanes|c.childLanes,r|=c.subtreeFlags,r|=c.flags,c.return=e,c=c.sibling;return e.subtreeFlags|=r,e.childLanes=a,n}function XM(e,n,a){var r=n.pendingProps;switch(vf(n),n.tag){case 16:case 15:case 0:case 11:case 7:case 8:case 12:case 9:case 14:return tn(n),null;case 1:return tn(n),null;case 3:return a=n.stateNode,r=null,e!==null&&(r=e.memoizedState.cache),n.memoizedState.cache!==r&&(n.flags|=2048),ya(Sn),q(),a.pendingContext&&(a.context=a.pendingContext,a.pendingContext=null),(e===null||e.child===null)&&(Er(n)?Ta(n):e===null||e.memoizedState.isDehydrated&&(n.flags&256)===0||(n.flags|=1024,xf())),tn(n),null;case 26:var c=n.type,f=n.memoizedState;return e===null?(Ta(n),f!==null?(tn(n),tv(n,f)):(tn(n),ld(n,c,null,r,a))):f?f!==e.memoizedState?(Ta(n),tn(n),tv(n,f)):(tn(n),n.flags&=-16777217):(e=e.memoizedProps,e!==r&&Ta(n),tn(n),ld(n,c,e,r,a)),null;case 27:if(Pt(n),a=jt.current,c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ta(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return tn(n),n.subtreeFlags&=-33554433,null}e=an.current,Er(n)?Ug(n):(e=y_(c,r,a),n.stateNode=e,Ta(n))}return tn(n),n.subtreeFlags&=-33554433,null;case 5:if(Pt(n),c=n.type,e!==null&&n.stateNode!=null)e.memoizedProps!==r&&Ta(n);else{if(!r){if(n.stateNode===null)throw Error(s(166));return tn(n),n.subtreeFlags&=-33554433,null}if(f=an.current,Er(n))Ug(n);else{var _=cl(jt.current);switch(f){case 1:f=_.createElementNS("http://www.w3.org/2000/svg",c);break;case 2:f=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;default:switch(c){case"svg":f=_.createElementNS("http://www.w3.org/2000/svg",c);break;case"math":f=_.createElementNS("http://www.w3.org/1998/Math/MathML",c);break;case"script":f=_.createElement("div"),f.innerHTML="<script><\/script>",f=f.removeChild(f.firstChild);break;case"select":f=typeof r.is=="string"?_.createElement("select",{is:r.is}):_.createElement("select"),r.multiple?f.multiple=!0:r.size&&(f.size=r.size);break;default:f=typeof r.is=="string"?_.createElement(c,{is:r.is}):_.createElement(c)}}f[Tn]=n,f[On]=r;e:for(_=n.child;_!==null;){if(_.tag===5||_.tag===6)f.appendChild(_.stateNode);else if(_.tag!==4&&_.tag!==27&&_.child!==null){_.child.return=_,_=_.child;continue}if(_===n)break e;for(;_.sibling===null;){if(_.return===null||_.return===n)break e;_=_.return}_.sibling.return=_.return,_=_.sibling}n.stateNode=f;e:switch(Fn(f,c,r),c){case"button":case"input":case"select":case"textarea":r=!!r.autoFocus;break e;case"img":r=!0;break e;default:r=!1}r&&Ta(n)}}return tn(n),n.subtreeFlags&=-33554433,ld(n,n.type,e===null?null:e.memoizedProps,n.pendingProps,a),null;case 6:if(e&&n.stateNode!=null)e.memoizedProps!==r&&Ta(n);else{if(typeof r!="string"&&n.stateNode===null)throw Error(s(166));if(e=jt.current,Er(n)){if(e=n.stateNode,a=n.memoizedProps,r=null,c=Nn,c!==null)switch(c.tag){case 27:case 5:r=c.memoizedProps}e[Tn]=n,e=!!(e.nodeValue===a||r!==null&&r.suppressHydrationWarning===!0||e_(e.nodeValue,a)),e||ja(n,!0)}else e=cl(e).createTextNode(r),e[Tn]=n,n.stateNode=e}return tn(n),null;case 31:if(a=n.memoizedState,e===null||e.memoizedState!==null){if(r=Er(n),a!==null){if(e===null){if(!r)throw Error(s(318));if(e=n.memoizedState,e=e!==null?e.dehydrated:null,!e)throw Error(s(557));e[Tn]=n}else Us(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;tn(n),e=!1}else a=xf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=a),e=!0;if(!e)return n.flags&256?(di(n),n):(di(n),null);if((n.flags&128)!==0)throw Error(s(558))}return tn(n),null;case 13:if(r=n.memoizedState,e===null||e.memoizedState!==null&&e.memoizedState.dehydrated!==null){if(c=Er(n),r!==null&&r.dehydrated!==null){if(e===null){if(!c)throw Error(s(318));if(c=n.memoizedState,c=c!==null?c.dehydrated:null,!c)throw Error(s(317));c[Tn]=n}else Us(),(n.flags&128)===0&&(n.memoizedState=null),n.flags|=4;tn(n),c=!1}else c=xf(),e!==null&&e.memoizedState!==null&&(e.memoizedState.hydrationErrors=c),c=!0;if(!c)return n.flags&256?(di(n),n):(di(n),null)}return di(n),(n.flags&128)!==0?(n.lanes=a,n):(a=r!==null,e=e!==null&&e.memoizedState!==null,a&&(r=n.child,c=null,r.alternate!==null&&r.alternate.memoizedState!==null&&r.alternate.memoizedState.cachePool!==null&&(c=r.alternate.memoizedState.cachePool.pool),f=null,r.memoizedState!==null&&r.memoizedState.cachePool!==null&&(f=r.memoizedState.cachePool.pool),f!==c&&(r.flags|=2048)),a!==e&&a&&(n.child.flags|=8192),Ac(n,n.updateQueue),tn(n),null);case 4:return q(),e===null&&kd(n.stateNode.containerInfo),n.flags|=67108864,tn(n),null;case 10:return ya(n.type),tn(n),null;case 19:if(Uf(n),r=n.memoizedState,r===null)return tn(n),null;if(c=(n.flags&128)!==0,f=r.rendering,f===null)if(c)Jo(r,!1);else{if(gn!==0||e!==null&&(e.flags&128)!==0)for(e=n.child;e!==null;){if(f=fc(e),f!==null){for(n.flags|=128,Jo(r,!1),e=f.updateQueue,n.updateQueue=e,Ac(n,e),n.subtreeFlags=0,e=a,a=n.child;a!==null;)Cg(a,e),a=a.sibling;return jo(n,Bn.current&1|2),xt&&xa(n,r.treeForkCount),n.child}e=e.sibling}r.tail!==null&&pe()>zc&&(n.flags|=128,c=!0,Jo(r,!1),n.lanes=4194304)}else{if(!c)if(e=fc(f),e!==null){if(n.flags|=128,c=!0,e=e.updateQueue,n.updateQueue=e,Ac(n,e),Jo(r,!0),r.tail===null&&r.tailMode!=="collapsed"&&r.tailMode!=="visible"&&!f.alternate&&!xt)return tn(n),null}else 2*pe()-r.renderingStartTime>zc&&a!==536870912&&(n.flags|=128,c=!0,Jo(r,!1),n.lanes=4194304);r.isBackwards?(f.sibling=n.child,n.child=f):(e=r.last,e!==null?e.sibling=f:n.child=f,r.last=f)}if(r.tail!==null){e=r.tail;e:{for(a=e;a!==null;){if(a.alternate!==null){a=!1;break e}a=a.sibling}a=!0}return r.rendering=e,r.tail=e.sibling,r.renderingStartTime=pe(),e.sibling=null,f=Bn.current,f=c?f&1|2:f&1,r.tailMode==="visible"||r.tailMode==="collapsed"||!a||xt?jo(n,f):(a=f,nt(In,n),nt(Bn,a),kn===null&&(kn=n)),xt&&xa(n,r.treeForkCount),e}return tn(n),null;case 22:case 23:return di(n),Df(),r=n.memoizedState!==null,e!==null?e.memoizedState!==null!==r&&(n.flags|=8192):r&&(n.flags|=8192),r?(a&536870912)!==0&&(n.flags&128)===0&&(tn(n),n.subtreeFlags&6&&(n.flags|=8192)):tn(n),a=n.updateQueue,a!==null&&Ac(n,a.retryQueue),a=null,e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),r=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(r=n.memoizedState.cachePool.pool),r!==a&&(n.flags|=2048),e!==null&&wt(zs),null;case 24:return a=null,e!==null&&(a=e.memoizedState.cache),n.memoizedState.cache!==a&&(n.flags|=2048),ya(Sn),tn(n),null;case 25:return null;case 30:return n.flags|=33554432,tn(n),null}throw Error(s(156,n.tag))}function qM(e,n){switch(vf(n),n.tag){case 1:return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 3:return ya(Sn),q(),e=n.flags,(e&65536)!==0&&(e&128)===0?(n.flags=e&-65537|128,n):null;case 26:case 27:case 5:return Pt(n),null;case 31:if(n.memoizedState!==null){if(di(n),n.alternate===null)throw Error(s(340));Us()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 13:if(di(n),e=n.memoizedState,e!==null&&e.dehydrated!==null){if(n.alternate===null)throw Error(s(340));Us()}return e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 19:return Uf(n),e=n.flags,e&65536?(n.flags=e&-65537|128,e=n.memoizedState,e!==null&&(e.rendering=null,e.tail=null),n.flags|=4,n):null;case 4:return q(),null;case 10:return ya(n.type),null;case 22:case 23:return di(n),Df(),e!==null&&wt(zs),e=n.flags,e&65536?(n.flags=e&-65537|128,n):null;case 24:return ya(Sn),null;case 25:return null;default:return null}}function nv(e,n){switch(vf(n),n.tag){case 3:ya(Sn),q();break;case 26:case 27:case 5:Pt(n);break;case 4:q();break;case 31:n.memoizedState!==null&&di(n);break;case 13:di(n);break;case 19:Uf(n);break;case 10:ya(n.type);break;case 22:case 23:di(n),Df(),e!==null&&wt(zs);break;case 24:ya(Sn)}}function $o(e,n){try{var a=n.updateQueue,r=a!==null?a.lastEffect:null;if(r!==null){var c=r.next;a=c;do{if((a.tag&e)===e){r=void 0;var f=a.create,_=a.inst;r=f(),_.destroy=r}a=a.next}while(a!==c)}}catch(C){Xt(n,n.return,C)}}function ns(e,n,a){try{var r=n.updateQueue,c=r!==null?r.lastEffect:null;if(c!==null){var f=c.next;r=f;do{if((r.tag&e)===e){var _=r.inst,C=_.destroy;if(C!==void 0){_.destroy=void 0,c=n;var V=a,$=C;try{$()}catch(ce){Xt(c,V,ce)}}}r=r.next}while(r!==f)}}catch(ce){Xt(n,n.return,ce)}}function iv(e){var n=e.updateQueue;if(n!==null){var a=e.stateNode;try{Wg(n,a)}catch(r){Xt(e,e.return,r)}}}function av(e,n,a){a.props=ks(e.type,e.memoizedProps),a.state=e.memoizedState;try{a.componentWillUnmount()}catch(r){Xt(e,n,r)}}function Ki(e,n){try{var a=e.ref;if(a!==null){switch(e.tag){case 26:case 27:case 5:var r=e.stateNode;break;case 30:var c=e.stateNode,f=ga(e.memoizedProps,c);(c.ref===null||c.ref.name!==f)&&(c.ref=f_(f)),r=c.ref;break;case 7:if(e.stateNode===null){var _=new vi(e);v(e.child,!1,P1,_,void 0,void 0),e.stateNode=_}r=e.stateNode;break;default:r=e.stateNode}typeof a=="function"?e.refCleanup=a(r):a.current=r}}catch(C){Xt(e,n,C)}}function zn(e,n){var a=e.ref,r=e.refCleanup;if(a!==null)if(typeof r=="function")try{r()}catch(c){Xt(e,n,c)}finally{e.refCleanup=null,e=e.alternate,e!=null&&(e.refCleanup=null)}else if(typeof a=="function")try{a(null)}catch(c){Xt(e,n,c)}else a.current=null}function Rc(e,n){if((e.tag===5||e.tag===27||e.tag===6)&&e.alternate===null&&n!==null)for(var a=0;a<n.length;a++)v_(e.stateNode,n[a])}function sv(e){for(var n=e.return;n!==null&&(ud(n)&&v_(e.stateNode,n.stateNode),!cd(n));)n=n.return}function el(e){for(var n=e.return;n!==null&&(ud(n)&&I1(e.stateNode,n.stateNode),!cd(n));)n=n.return}function cd(e){return e.tag===5||e.tag===3||e.tag===27}function ud(e){return e&&e.tag===7&&e.stateNode!==null}function fd(e){var n=e.type,a=e.memoizedProps,r=e.stateNode;try{e:switch(n){case"button":case"input":case"select":case"textarea":a.autoFocus&&r.focus();break e;case"img":a.src?r.src=a.src:a.srcSet&&(r.srcset=a.srcSet)}}catch(c){Xt(e,e.return,c)}}function dd(e,n,a){try{var r=e.stateNode;v1(r,e.type,a,n),r[On]=n}catch(c){Xt(e,e.return,c)}}function rv(e){return e.tag===5||e.tag===3||e.tag===26||e.tag===27&&cs(e.type)||e.tag===4}function hd(e){e:for(;;){for(;e.sibling===null;){if(e.return===null||rv(e.return))return null;e=e.return}for(e.sibling.return=e.return,e=e.sibling;e.tag!==5&&e.tag!==6&&e.tag!==18;){if(e.tag===27&&cs(e.type)||e.flags&2||e.child===null||e.tag===4)continue e;e.child.return=e,e=e.child}if(!(e.flags&2))return e.stateNode}}function pd(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?(a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a).insertBefore(c,n):(n=a.nodeType===9?a.body:a.nodeName==="HTML"?a.ownerDocument.body:a,n.appendChild(c),a=a._reactRootContainer,a!=null||n.onclick!==null||(n.onclick=ji)),Rc(e,r),ot=!0;else if(c!==4&&(c===27&&(Rc(e,r),r=null,cs(e.type)&&(a=e.stateNode,n=null)),e=e.child,e!==null))for(pd(e,n,a,r),e=e.sibling;e!==null;)pd(e,n,a,r),e=e.sibling}function Cc(e,n,a,r){var c=e.tag;if(c===5||c===6)c=e.stateNode,n?a.insertBefore(c,n):a.appendChild(c),Rc(e,r),ot=!0;else if(c!==4&&(c===27&&(Rc(e,r),r=null,cs(e.type)&&(a=e.stateNode)),e=e.child,e!==null))for(Cc(e,n,a,r),e=e.sibling;e!==null;)Cc(e,n,a,r),e=e.sibling}function ov(e){var n=e.stateNode,a=e.memoizedProps;try{for(var r=e.type,c=n.attributes;c.length;)n.removeAttributeNode(c[0]);Fn(n,r,a),n[Tn]=e,n[On]=a}catch(f){Xt(e,e.return,f)}}var wc=!1,hi=null;function lv(e){(e.tag===30||(e.subtreeFlags&33554432)!==0)&&(wc=!0)}var Qi=null;function cv(){var e=Qi;return Qi=null,e}var ii=0;function Dr(e,n,a,r,c){return ii=0,uv(e.child,n,a,r,c)}function uv(e,n,a,r,c){for(var f=!1;e!==null;){if(e.tag===5){var _=e.stateNode;if(r!==null){var C=Qd(_);r.push(C),C.view&&(f=!0)}else f||Qd(_).view&&(f=!0);wc=!0,c_(_,ii===0?n:n+"_"+ii,a),ii++}else(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&c||uv(e.child,n,a,r,c)&&(f=!0));e=e.sibling}return f}function Ji(e,n){for(;e!==null;)e.tag===5?u_(e.stateNode,e.memoizedProps):(e.tag!==22||e.memoizedState===null)&&(e.tag===30&&n||Ji(e.child,n)),e=e.sibling}function Nc(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if((e.tag!==22||e.memoizedState===null)&&(Nc(e),e.tag===30&&(e.flags&18874368)!==0&&e.stateNode.paired)){var n=e.memoizedProps;if(n.name==null||n.name==="auto")throw Error(s(544));var a=n.name;n=va(n.default,n.share),n!=="none"&&(Dr(e,a,n,null,!1)||Ji(e.child,!1))}e=e.sibling}}function md(e,n){if(e.tag===30){var a=e.stateNode,r=e.memoizedProps,c=ga(r,a),f=va(r.default,a.paired?r.share:r.enter);f!=="none"?Dr(e,c,f,null,!1)?(Nc(e),a.paired||n||Fr(e,r.onEnter)):Ji(e.child,!1):Nc(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)md(e,n),e=e.sibling;else Nc(e)}function gd(e){if(hi!==null&&hi.size!==0){var n=hi;if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var a=e.memoizedProps,r=a.name;if(r!=null&&r!=="auto"){var c=n.get(r);if(c!==void 0){var f=va(a.default,a.share);if(f!=="none"&&(Dr(e,r,f,null,!1)?(f=e.stateNode,c.paired=f,f.paired=c,Fr(e,a.onShare)):Ji(e.child,!1)),n.delete(r),n.size===0)break}}}gd(e)}e=e.sibling}}}function vd(e){if(e.tag===30){var n=e.memoizedProps,a=ga(n,e.stateNode),r=hi!==null?hi.get(a):void 0,c=va(n.default,r!==void 0?n.share:n.exit);c!=="none"&&(Dr(e,a,c,null,!1)?r!==void 0?(c=e.stateNode,r.paired=c,c.paired=r,hi.delete(a),Fr(e,n.onShare)):Fr(e,n.onExit):Ji(e.child,!1)),hi!==null&&gd(e)}else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)vd(e),e=e.sibling;else hi!==null&&gd(e)}function fv(e){for(e=e.child;e!==null;){if(e.tag===30){var n=e.memoizedProps,a=ga(n,e.stateNode);n=va(n.default,n.update),e.flags&=-5,n!=="none"&&Dr(e,a,n,e.memoizedState=[],!1)}else(e.subtreeFlags&33554432)!==0&&fv(e);e=e.sibling}}function _d(e){if((e.subtreeFlags&18874368)!==0)for(e=e.child;e!==null;){if(e.tag!==22||e.memoizedState===null){if(e.tag===30&&(e.flags&18874368)!==0){var n=e.stateNode;n.paired!==null&&(n.paired=null,Ji(e.child,!1))}_d(e)}e=e.sibling}}function Dc(e){if(e.tag===30)e.stateNode.paired=null,Ji(e.child,!1),_d(e);else if((e.subtreeFlags&33554432)!==0)for(e=e.child;e!==null;)Dc(e),e=e.sibling;else _d(e)}function dv(e){for(e=e.child;e!==null;)e.tag===30?Ji(e.child,!1):(e.subtreeFlags&33554432)!==0&&dv(e),e=e.sibling}function xd(e,n,a,r,c,f,_){for(var C=!1;n!==null;){if(n.tag===5){var V=n.stateNode;if(f!==null&&ii<f.length){var $=f[ii],ce=Qd(V);($.view||ce.view)&&(C=!0);var Se;if(Se=(e.flags&4)===0)if(ce.clip)Se=!0;else{Se=$.rect;var Q=ce.rect;Se=Se.y!==Q.y||Se.x!==Q.x||Se.height!==Q.height||Se.width!==Q.width}Se&&(e.flags|=4),ce.abs?ce=!$.abs:($=$.rect,ce=ce.rect,ce=$.height!==ce.height||$.width!==ce.width),ce&&(e.flags|=32)}else e.flags|=32;(e.flags&4)!==0&&c_(V,ii===0?a:a+"_"+ii,c),C&&(e.flags&4)!==0||(Qi===null&&(Qi=[]),Qi.push(V,ii===0?r:r+"_"+ii,n.memoizedProps)),ii++}else(n.tag!==22||n.memoizedState===null)&&(n.tag===30&&_?e.flags|=n.flags&32:xd(e,n.child,a,r,c,f,_)&&(C=!0));n=n.sibling}return C}function hv(e,n){for(e=e.child;e!==null;){if(e.tag===30){var a=e.memoizedProps,r=e.stateNode,c=ga(a,r),f=va(a.default,a.update),_;_=e.memoizedState,e.memoizedState=null,r=e;var C=e.child;ii=0,c=xd(r,C,c,c,f,_,!1),(e.flags&4)!==0&&c&&Fr(e,a.onUpdate)}else(e.subtreeFlags&33554432)!==0&&hv(e);e=e.sibling}}var Dn=!1,Gt=!1,$i=!1,Sd=!1,pv=typeof WeakSet=="function"?WeakSet:Set,Ln=null,ea=!1,tl=!1,Lc=!1,yd=!1;function WM(e,n,a){if(e=e.containerInfo,Wd=Zr,e=_g(e),of(e)){if("selectionStart"in e)var r={start:e.selectionStart,end:e.selectionEnd};else e:{r=(r=e.ownerDocument)&&r.defaultView||window;var c=r.getSelection&&r.getSelection();if(c&&c.rangeCount!==0){r=c.anchorNode;var f=c.anchorOffset,_=c.focusNode;c=c.focusOffset;try{r.nodeType,_.nodeType}catch{r=null;break e}var C=0,V=-1,$=-1,ce=0,Se=0,Q=e,le=null;t:for(;;){for(var He;Q!==r||f!==0&&Q.nodeType!==3||(V=C+f),Q!==_||c!==0&&Q.nodeType!==3||($=C+c),Q.nodeType===3&&(C+=Q.nodeValue.length),(He=Q.firstChild)!==null;)le=Q,Q=He;for(;;){if(Q===e)break t;if(le===r&&++ce===f&&(V=C),le===_&&++Se===c&&($=C),(He=Q.nextSibling)!==null)break;Q=le,le=Q.parentNode}Q=He}r=V===-1||$===-1?null:{start:V,end:$}}else r=null}r=r||{start:0,end:0}}else r=null;for(jd={focusedElem:e,selectionRange:r},Zr=!1,a=(a&335544064)===a,Ln=n,n=a?9270:1024;Ln!==null;){if(e=Ln,a&&(r=e.deletions,r!==null))for(f=0;f<r.length;f++)a&&vd(r[f]);if(e.alternate===null&&(e.flags&2)!==0)a&&lv(e),Uc(a);else{if(e.tag===22){if(r=e.alternate,e.memoizedState!==null){r!==null&&r.memoizedState===null&&a&&vd(r),Uc(a);continue}else if(r!==null&&r.memoizedState!==null){a&&lv(e),Uc(a);continue}}r=e.child,(e.subtreeFlags&n)!==0&&r!==null?(r.return=e,Ln=r):(a&&fv(e),Uc(a))}}hi=null}function Uc(e){for(;Ln!==null;){var n=Ln,a=e,r=n.alternate,c=n.flags;switch(n.tag){case 0:case 11:case 15:break;case 1:if((c&1024)!==0&&r!==null){a=void 0,c=r.memoizedProps,r=r.memoizedState;var f=n.stateNode;try{var _=ks(n.type,c);a=f.getSnapshotBeforeUpdate(_,r),f.__reactInternalSnapshotBeforeUpdate=a}catch(C){Xt(n,n.return,C)}}break;case 3:if((c&1024)!==0){if(r=n.stateNode.containerInfo,a=r.nodeType,a===9)eh(r);else if(a===1)switch(r.nodeName){case"HEAD":case"HTML":case"BODY":eh(r);break;default:r.textContent=""}}break;case 5:case 26:case 27:case 6:case 4:case 17:break;case 30:a&&r!==null&&(a=ga(r.memoizedProps,r.stateNode),c=n.memoizedProps,c=va(c.default,c.update),c!=="none"&&Dr(r,a,c,r.memoizedState=[],!0));break;default:if((c&1024)!==0)throw Error(s(163))}if(r=n.sibling,r!==null){r.return=n.return,Ln=r;break}Ln=n.return}}function mv(e,n,a){var r=a.flags;switch(a.tag){case 0:case 11:case 15:ta(e,a),r&4&&$o(5,a);break;case 1:if(ta(e,a),r&4)if(e=a.stateNode,n===null)try{e.componentDidMount()}catch(_){Xt(a,a.return,_)}else{var c=ks(a.type,n.memoizedProps);n=n.memoizedState;try{e.componentDidUpdate(c,n,e.__reactInternalSnapshotBeforeUpdate)}catch(_){Xt(a,a.return,_)}}r&64&&iv(a),r&512&&Ki(a,a.return);break;case 3:if(ta(e,a),r&64&&(e=a.updateQueue,e!==null)){if(n=null,a.child!==null)switch(a.child.tag){case 27:case 5:n=a.child.stateNode;break;case 1:n=a.child.stateNode}try{Wg(e,n)}catch(_){Xt(a,a.return,_)}}break;case 27:n===null&&r&4&&ov(a);case 26:case 5:ta(e,a),n===null&&r&4&&fd(a),r&512&&Ki(a,a.return);break;case 12:ta(e,a);break;case 31:ta(e,a),r&4&&xv(e,a);break;case 13:ta(e,a),r&4&&Sv(e,a),r&64&&(e=a.memoizedState,e!==null&&(e=e.dehydrated,e!==null&&(a=a1.bind(null,a),F1(e,a))));break;case 22:if(r=a.memoizedState!==null||Dn,!r){var f=n!==null&&n.memoizedState!==null||Gt;n=Dn,c=Gt,Dn=r,(Gt=f)&&!c?(r=2,(a.subtreeFlags&8772)!==0&&(r|=1),Fi(e,a,r)):ta(e,a),Dn=n,Gt=c}break;case 30:ta(e,a),r&512&&Ki(a,a.return);break;case 7:r&512&&Ki(a,a.return);default:ta(e,a)}}function Md(e,n){for(e=e.child;e!==null;)gv(e,n),e=e.sibling}function gv(e,n){switch(e.tag){case 5:case 26:try{var a=e.stateNode;if(n){var r=a.style;typeof r.setProperty=="function"?r.setProperty("display","none","important"):r.display="none"}else{var c=e.stateNode,f=e.memoizedProps.style,_=f!=null&&f.hasOwnProperty("display")?f.display:null;c.style.display=_==null||typeof _=="boolean"?"":(""+_).trim()}}catch(V){Xt(e,e.return,V)}Ed(e,n);break;case 6:try{e.stateNode.nodeValue=n?"":e.memoizedProps,ot=!0}catch(V){Xt(e,e.return,V)}break;case 18:try{var C=e.stateNode;n?l_(C,!0):l_(e.stateNode,!1)}catch(V){Xt(e,e.return,V)}break;case 22:case 23:e.memoizedState===null&&Md(e,n);break;default:Md(e,n)}}function Ed(e,n){if(e.subtreeFlags&67108864)for(e=e.child;e!==null;){e:{var a=e,r=n;switch(a.tag){case 4:gv(a,r);break e;case 22:a.memoizedState===null&&Ed(a,r);break e;default:Ed(a,r)}}e=e.sibling}}function vv(e){var n=e.alternate;n!==null&&(e.alternate=null,vv(n)),e.child=null,e.deletions=null,e.sibling=null,e.tag===5&&(n=e.stateNode,n!==null&&Oe(n)),e.stateNode=null,e.return=null,e.dependencies=null,e.memoizedProps=null,e.memoizedState=null,e.pendingProps=null,e.stateNode=null,e.updateQueue=null}var sn=null,ai=!1;function Bi(e,n,a){for(a=a.child;a!==null;)_v(e,n,a),a=a.sibling}function _v(e,n,a){if(tt&&typeof tt.onCommitFiberUnmount=="function")try{tt.onCommitFiberUnmount(Ke,a)}catch{}switch(a.tag){case 26:Gt||zn(a,n),Bi(e,n,a),a.memoizedState?a.memoizedState.count--:a.stateNode&&!Gt&&(a=a.stateNode,a.parentNode.removeChild(a));break;case 27:Gt||zn(a,n),el(a);var r=sn,c=ai;cs(a.type)&&(sn=a.stateNode,ai=!1),Bi(e,n,a),M_(a.stateNode,a.type,a.memoizedProps),sn=r,ai=c;break;case 5:Gt||zn(a,n),el(a);case 6:if(a.tag===6&&el(a),r=sn,c=ai,sn=null,Bi(e,n,a),sn=r,ai=c,sn!==null)if(ai)try{(sn.nodeType===9?sn.body:sn.nodeName==="HTML"?sn.ownerDocument.body:sn).removeChild(a.stateNode),ot=!0}catch(f){Xt(a,n,f)}else try{sn.removeChild(a.stateNode),ot=!0}catch(f){Xt(a,n,f)}break;case 18:sn!==null&&(ai?(e=sn,o_(e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,a.stateNode),Kr(e)):o_(sn,a.stateNode));break;case 4:r=sn,c=ai,sn=a.stateNode.containerInfo,ai=!0,Bi(e,n,a),sn=r,ai=c;break;case 0:case 11:case 14:case 15:ns(2,a,n),Gt||ns(4,a,n),Bi(e,n,a);break;case 1:Gt||(zn(a,n),r=a.stateNode,typeof r.componentWillUnmount=="function"&&av(a,n,r)),Bi(e,n,a);break;case 21:Bi(e,n,a);break;case 22:Gt=(r=Gt)||a.memoizedState!==null,Bi(e,n,a),Gt=r;break;case 30:zn(a,n),Bi(e,n,a);break;case 7:Gt||zn(a,n),Bi(e,n,a);break;default:Bi(e,n,a)}}function xv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null))){e=e.dehydrated;try{Kr(e)}catch(a){Xt(n,n.return,a)}}}function Sv(e,n){if(n.memoizedState===null&&(e=n.alternate,e!==null&&(e=e.memoizedState,e!==null&&(e=e.dehydrated,e!==null))))try{Kr(e)}catch(a){Xt(n,n.return,a)}}function jM(e){switch(e.tag){case 31:case 13:case 19:var n=e.stateNode;return n===null&&(n=e.stateNode=new pv),n;case 22:return e=e.stateNode,n=e._retryCache,n===null&&(n=e._retryCache=new pv),n;default:throw Error(s(435,e.tag))}}function Oc(e,n){var a=jM(e);n.forEach(function(r){if(!a.has(r)){a.add(r);var c=s1.bind(null,e,r);r.then(c,c)}})}function Zn(e,n,a){var r=n.deletions;if(r!==null)for(var c=0;c<r.length;c++){var f=r[c],_=e,C=n,V=C;e:for(;V!==null;){switch(V.tag){case 27:if(cs(V.type)){sn=V.stateNode,ai=!1;break e}break;case 5:sn=V.stateNode,ai=!1;break e;case 3:case 4:sn=V.stateNode.containerInfo,ai=!0;break e}V=V.return}if(sn===null)throw Error(s(160));_v(_,C,f),sn=null,ai=!1,_=f.alternate,_!==null&&(_.return=null),f.return=null}if(n.subtreeFlags&13886)for(n=n.child;n!==null;)yv(n,e,a),n=n.sibling}var zi=null;function yv(e,n,a){var r=e.alternate,c=e.flags;switch(e.tag){case 0:case 11:case 14:case 15:if(c&4&&(r=e.updateQueue,r=r!==null?r.events:null,r!==null))for(var f=0;f<r.length;f++){var _=r[f];_.ref.impl=_.nextImpl}Zn(n,e,a),Kn(e),c&4&&(ns(3,e,e.return),$o(3,e),ns(5,e,e.return));break;case 1:Zn(n,e,a),Kn(e),c&512&&(Gt||r===null||zn(r,r.return)),c&64&&Dn&&(e=e.updateQueue,e!==null&&(n=e.callbacks,n!==null&&(a=e.shared.hiddenCallbacks,e.shared.hiddenCallbacks=a===null?n:a.concat(n))));break;case 26:if(f=zi,Zn(n,e,a),Kn(e),c&512&&(Gt||r===null||zn(r,r.return)),c&4)if(c=r!==null?r.memoizedState:null,a=e.memoizedState,r===null)if(a===null)if(e.stateNode===null)if(Dn)e.stateNode=a_(e.type,e.memoizedProps,n.containerInfo,e);else{e:{n=e.type,a=e.memoizedProps,c=f.ownerDocument||f;t:switch(n){case"title":r=c.getElementsByTagName("title")[0],(!r||r[Ue]||r[Tn]||r.namespaceURI==="http://www.w3.org/2000/svg"||r.hasAttribute("itemprop"))&&(r=c.createElement(n),c.head.insertBefore(r,c.querySelector("head > title"))),Fn(r,n,a),r[Tn]=e,Be(r),n=r;break e;case"link":if(f=C_("link","href",c).get(n+(a.href||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("href")===(a.href==null||a.href===""?null:a.href)&&r.getAttribute("rel")===(a.rel==null?null:a.rel)&&r.getAttribute("title")===(a.title==null?null:a.title)&&r.getAttribute("crossorigin")===(a.crossOrigin==null?null:a.crossOrigin)){f.splice(_,1);break t}}r=c.createElement(n),Fn(r,n,a),c.head.appendChild(r);break;case"meta":if(f=C_("meta","content",c).get(n+(a.content||""))){for(_=0;_<f.length;_++)if(r=f[_],r.getAttribute("content")===(a.content==null?null:""+a.content)&&r.getAttribute("name")===(a.name==null?null:a.name)&&r.getAttribute("property")===(a.property==null?null:a.property)&&r.getAttribute("http-equiv")===(a.httpEquiv==null?null:a.httpEquiv)&&r.getAttribute("charset")===(a.charSet==null?null:a.charSet)){f.splice(_,1);break t}}r=c.createElement(n),Fn(r,n,a),c.head.appendChild(r);break;default:throw Error(s(468,n))}r[Tn]=e,Be(r),n=r}e.stateNode=n}else Dn||oh(f,e.type,e.stateNode);else e.stateNode=R_(f,a,e.memoizedProps);else c!==a?(c===null?(n=r.stateNode,n===null||Gt||n.parentNode.removeChild(n)):c.count--,a===null?Dn||oh(f,e.type,e.stateNode):R_(f,a,e.memoizedProps)):a===null&&e.stateNode!==null&&dd(e,e.memoizedProps,r.memoizedProps);break;case 27:Zn(n,e,a),Kn(e),c&512&&(Gt||r===null||zn(r,r.return)),r!==null&&c&4&&dd(e,e.memoizedProps,r.memoizedProps);break;case 5:if(f=$i,$i=!1,Zn(n,e,a),$i=f,Kn(e),c&512&&(Gt||r===null||zn(r,r.return)),e.flags&32){n=e.stateNode;try{hr(n,""),ot=!0}catch(ce){Xt(e,e.return,ce)}}c&4&&e.stateNode!=null&&(n=e.memoizedProps,dd(e,n,r!==null?r.memoizedProps:n)),c&1024&&(Sd=!0);break;case 6:if(Zn(n,e,a),Kn(e),c&4){if(e.stateNode===null)throw Error(s(162));n=e.memoizedProps,a=e.stateNode;try{a.nodeValue=n,ot=!0}catch(ce){Xt(e,e.return,ce)}}break;case 3:if(ot=!1,Zc=null,f=zi,zi=ul(n.containerInfo),Zn(n,e,a),zi=f,Kn(e),c&4&&r!==null&&r.memoizedState.isDehydrated)try{Kr(n.containerInfo)}catch(ce){Xt(e,e.return,ce)}Sd&&(Sd=!1,Mv(e)),ot=!1;break;case 4:c=$i,$i=Dn,r=Cs(),f=zi,zi=ul(e.stateNode.containerInfo),Zn(n,e,a),Kn(e),zi=f,ot&&tl&&(Lc=!0),ot=r,$i=c;break;case 12:Zn(n,e,a),Kn(e);break;case 31:Zn(n,e,a),Kn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Oc(e,n)));break;case 13:Zn(n,e,a),Kn(e),e.child.flags&8192&&e.memoizedState!==null!=(r!==null&&r.memoizedState!==null)&&(Bc=pe()),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Oc(e,n)));break;case 22:f=e.memoizedState!==null,_=r!==null&&r.memoizedState!==null;var C=Dn,V=Gt,$=$i;Dn=C||f,$i=$||f,Gt=V||_,Zn(n,e,a),Gt=V,$i=$,Dn=C,Kn(e),c&8192&&(n=e.stateNode,n._visibility=f?n._visibility&-2:n._visibility|1,!f||r===null||_||Dn||Gt||(n=_||Gt,a=Dn,r=Gt,Dn=f||Dn,Gt=n,is(e,2),Dn=a,Gt=r),!f&&$i||Md(e,f)),c&4&&(n=e.updateQueue,n!==null&&(a=n.retryQueue,a!==null&&(n.retryQueue=null,Oc(e,a))));break;case 19:Zn(n,e,a),Kn(e),c&4&&(n=e.updateQueue,n!==null&&(e.updateQueue=null,Oc(e,n)));break;case 30:c&512&&(Gt||r===null||zn(r,r.return)),c=Cs(),f=tl,_=(a&335544064)===a,C=e.memoizedProps,tl=_&&va(C.default,C.update)!=="none",Zn(n,e,a),Kn(e),_&&r!==null&&ot&&(e.flags|=4),tl=f,ot=c;break;case 21:break;case 7:c&512&&(Gt||r===null||zn(r,r.return)),r&&r.stateNode!==null&&(r.stateNode._fragmentFiber=e);default:Zn(n,e,a),Kn(e)}}function Kn(e){var n=e.flags;if(n&2){try{for(var a,r=e.return;r!==null;){if(rv(r)){a=r;break}r=r.return}r=null;for(var c=e.return;c!==null;){if(ud(c)){var f=c.stateNode;r===null?r=[f]:r.push(f)}if(cd(c))break;c=c.return}var _=r;if(a==null)throw Error(s(160));switch(a.tag){case 27:var C=a.stateNode,V=hd(e);Cc(e,V,C,_);break;case 5:var $=a.stateNode;a.flags&32&&(hr($,""),a.flags&=-33);var ce=hd(e);Cc(e,ce,$,_);break;case 3:case 4:var Se=a.stateNode.containerInfo,Q=hd(e);pd(e,Q,Se,_);break;default:throw Error(s(161))}}catch(le){Xt(e,e.return,le)}e.flags&=-3}n&4096&&(e.flags&=-4097)}function Mv(e){if(e.subtreeFlags&1024)for(e=e.child;e!==null;){var n=e;Mv(n),n.tag===5&&n.flags&1024&&(n=n.stateNode,Zr=!0,n.reset(),Zr=!1),e=e.sibling}}function Lr(e,n){if(n.subtreeFlags&9270)for(n=n.child;n!==null;)Ev(n,e),n=n.sibling;else hv(n)}function Ev(e,n){var a=e.alternate;if(a===null)md(e,!1);else switch(e.tag){case 3:if(yd=ea=!1,cv(),Lr(n,e),!ea&&!Lc){if(e=Qi,e!==null)for(var r=0;r<e.length;r+=3){a=e[r];var c=e[r+1];u_(a,e[r+2]),a=a.ownerDocument.documentElement,a!==null&&a.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group("+c+")"})}e=n.containerInfo,e=e.nodeType===9?e.documentElement:e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName===""&&(e.style.viewTransitionName="none",e.animate({opacity:[0,0],pointerEvents:["none","none"]},{duration:0,fill:"forwards",pseudoElement:"::view-transition-group(root)"}),e.animate({width:[0,0],height:[0,0]},{duration:0,fill:"forwards",pseudoElement:"::view-transition"})),yd=!0}Qi=null;break;case 5:Lr(n,e);break;case 4:r=ea,ea=!1,Lr(n,e),ea&&(Lc=!0),ea=r;break;case 22:e.memoizedState===null&&(a.memoizedState!==null?md(e,!1):Lr(n,e));break;case 30:r=ea,c=cv(),ea=!1,Lr(n,e),ea&&(e.flags|=4);var f=e.memoizedProps,_=e.stateNode;n=ga(f,_),_=ga(a.memoizedProps,_);var C=va(f.default,f.update);C==="none"?n=!1:(f=a.memoizedState,a.memoizedState=null,a=e.child,ii=0,n=xd(e,a,n,_,C,f,!0),ii!==(f===null?0:f.length)&&(e.flags|=32)),(e.flags&4)!==0&&n?(Fr(e,e.memoizedProps.onUpdate),Qi=c):c!==null&&(c.push.apply(c,Qi),Qi=c),ea=(e.flags&32)!==0?!0:r;break;default:Lr(n,e)}}function ta(e,n){if(n.subtreeFlags&8772)for(n=n.child;n!==null;)mv(e,n.alternate,n),n=n.sibling}function is(e,n){for(e=e.child;e!==null;){var a=e,r=n;switch(a.tag){case 0:case 11:case 14:case 15:ns(4,a,a.return),is(a,r);break;case 1:zn(a,a.return);var c=a.stateNode;typeof c.componentWillUnmount=="function"&&av(a,a.return,c),is(a,r);break;case 27:(r&2)!==0&&M_(a.stateNode,a.type,a.memoizedProps);case 5:zn(a,a.return),a.tag!==5&&a.tag!==27||el(a),is(a,r);break;case 6:el(a);break;case 26:zn(a,a.return),c=a.stateNode,a.memoizedState!==null||c===null||Gt||c.parentNode.removeChild(c),is(a,r);break;case 22:a.memoizedState===null&&is(a,r);break;case 30:zn(a,a.return),is(a,r);break;case 7:zn(a,a.return);default:is(a,r)}e=e.sibling}}function Fi(e,n,a){for(a=(n.subtreeFlags&8772)!==0?a:a&-2,n=n.child;n!==null;){var r=n.alternate,c=e,f=n,_=f.flags,C=(a&1)!==0;switch(f.tag){case 0:case 11:case 15:Fi(c,f,a),$o(4,f);break;case 1:if(Fi(c,f,a),r=f,c=r.stateNode,typeof c.componentDidMount=="function")try{c.componentDidMount()}catch(ce){Xt(r,r.return,ce)}if(r=f,c=r.updateQueue,c!==null){var V=r.stateNode;try{var $=c.shared.hiddenCallbacks;if($!==null)for(c.shared.hiddenCallbacks=null,c=0;c<$.length;c++)qg($[c],V)}catch(ce){Xt(r,r.return,ce)}}C&&_&64&&iv(f),Ki(f,f.return);break;case 27:(a&2)!==0&&ov(f);case 5:f.tag!==5&&f.tag!==27||sv(f),Fi(c,f,a),C&&r===null&&_&4&&fd(f),Ki(f,f.return);break;case 6:sv(f);break;case 26:V=f.stateNode,f.memoizedState!==null||V===null||Dn||oh(ul(V.ownerDocument),f.type,V),Fi(c,f,a),C&&r===null&&_&4&&fd(f),Ki(f,f.return);break;case 12:Fi(c,f,a);break;case 31:Fi(c,f,a),C&&_&4&&xv(c,f);break;case 13:Fi(c,f,a),C&&_&4&&Sv(c,f);break;case 22:f.memoizedState===null&&Fi(c,f,a),Ki(f,f.return);break;case 30:Fi(c,f,a),Ki(f,f.return);break;case 7:Ki(f,f.return);default:Fi(c,f,a)}n=n.sibling}}function bd(e,n){var a=null;e!==null&&e.memoizedState!==null&&e.memoizedState.cachePool!==null&&(a=e.memoizedState.cachePool.pool),e=null,n.memoizedState!==null&&n.memoizedState.cachePool!==null&&(e=n.memoizedState.cachePool.pool),e!==a&&(e!=null&&e.refCount++,a!=null&&Ho(a))}function Td(e,n){e=null,n.alternate!==null&&(e=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==e&&(n.refCount++,e!=null&&Ho(e))}function wi(e,n,a,r){var c=(a&335544064)===a;if(n.subtreeFlags&(c?10262:10256))for(n=n.child;n!==null;)bv(e,n,a,r),n=n.sibling;else c&&dv(n)}function bv(e,n,a,r){var c=(a&335544064)===a;c&&n.alternate===null&&n.return!==null&&n.return.alternate!==null&&Dc(n);var f=n.flags;switch(n.tag){case 0:case 11:case 15:wi(e,n,a,r),f&2048&&$o(9,n);break;case 1:wi(e,n,a,r);break;case 3:wi(e,n,a,r),c&&yd&&(e=e.containerInfo,e=e.nodeType===9?e.body:e.nodeName==="HTML"?e.ownerDocument.body:e,e.style.viewTransitionName==="root"&&(e.style.viewTransitionName=""),e=e.ownerDocument.documentElement,e!==null&&e.style.viewTransitionName==="none"&&(e.style.viewTransitionName="")),f&2048&&(f=null,n.alternate!==null&&(f=n.alternate.memoizedState.cache),n=n.memoizedState.cache,n!==f&&(n.refCount++,f!=null&&Ho(f)));break;case 12:if(f&2048){wi(e,n,a,r),f=n.stateNode;try{var _=n.memoizedProps,C=_.id,V=_.onPostCommit;typeof V=="function"&&V(C,n.alternate===null?"mount":"update",f.passiveEffectDuration,-0)}catch($){Xt(n,n.return,$)}}else wi(e,n,a,r);break;case 31:wi(e,n,a,r);break;case 13:wi(e,n,a,r);break;case 23:break;case 22:_=n.stateNode,C=n.alternate,n.memoizedState!==null?(c&&C!==null&&C.memoizedState===null&&Dc(C),_._visibility&2?wi(e,n,a,r):nl(e,n)):(c&&C!==null&&C.memoizedState!==null&&Dc(n),_._visibility&2?wi(e,n,a,r):(_._visibility|=2,Ur(e,n,a,r,(n.subtreeFlags&10256)!==0||!1))),f&2048&&bd(C,n);break;case 24:wi(e,n,a,r),f&2048&&Td(n.alternate,n);break;case 30:c&&(f=n.alternate,f!==null&&(Ji(f.child,!0),Ji(n.child,!0))),wi(e,n,a,r);break;default:wi(e,n,a,r)}}function Ur(e,n,a,r,c){for(c=c&&((n.subtreeFlags&10256)!==0||!1),n=n.child;n!==null;){var f=e,_=n,C=a,V=r,$=_.flags;switch(_.tag){case 0:case 11:case 15:Ur(f,_,C,V,c),$o(8,_);break;case 23:break;case 22:var ce=_.stateNode;_.memoizedState!==null?ce._visibility&2?Ur(f,_,C,V,c):nl(f,_):(ce._visibility|=2,Ur(f,_,C,V,c)),c&&$&2048&&bd(_.alternate,_);break;case 24:Ur(f,_,C,V,c),c&&$&2048&&Td(_.alternate,_);break;default:Ur(f,_,C,V,c)}n=n.sibling}}function nl(e,n){if(n.subtreeFlags&10256)for(n=n.child;n!==null;){var a=e,r=n,c=r.flags;switch(r.tag){case 22:nl(a,r),c&2048&&bd(r.alternate,r);break;case 24:nl(a,r),c&2048&&Td(r.alternate,r);break;default:nl(a,r)}n=n.sibling}}var Xs=8192;function qs(e,n,a){if(e.subtreeFlags&Xs)for(e=e.child;e!==null;)Tv(e,n,a),e=e.sibling}function Tv(e,n,a){switch(e.tag){case 26:qs(e,n,a),e.flags&Xs&&(e.memoizedState!==null?$1(a,zi,e.memoizedState,e.memoizedProps):(e=e.stateNode,(n&335544128)===n&&L_(a,e)));break;case 5:qs(e,n,a),e.flags&Xs&&(e=e.stateNode,(n&335544128)===n&&L_(a,e));break;case 3:case 4:var r=zi;zi=ul(e.stateNode.containerInfo),qs(e,n,a),zi=r;break;case 22:e.memoizedState===null&&(r=e.alternate,r!==null&&r.memoizedState!==null?(r=Xs,Xs=16777216,qs(e,n,a),Xs=r):qs(e,n,a));break;case 30:if((e.flags&Xs)!==0&&(r=e.memoizedProps.name,r!=null&&r!=="auto")){var c=e.stateNode;c.paired=null,hi===null&&(hi=new Map),hi.set(r,c)}qs(e,n,a);break;default:qs(e,n,a)}}function Av(e){var n=e.alternate;if(n!==null&&(e=n.child,e!==null)){n.child=null;do n=e.sibling,e.sibling=null,e=n;while(e!==null)}}function il(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Ln=r,Cv(r,e)}Av(e)}if(e.subtreeFlags&10256)for(e=e.child;e!==null;)Rv(e),e=e.sibling}function Rv(e){switch(e.tag){case 0:case 11:case 15:il(e),e.flags&2048&&ns(9,e,e.return);break;case 3:il(e);break;case 12:il(e);break;case 22:var n=e.stateNode;e.memoizedState!==null&&n._visibility&2&&(e.return===null||e.return.tag!==13)?(n._visibility&=-3,Pc(e)):il(e);break;default:il(e)}}function Pc(e){var n=e.deletions;if((e.flags&16)!==0){if(n!==null)for(var a=0;a<n.length;a++){var r=n[a];Ln=r,Cv(r,e)}Av(e)}for(e=e.child;e!==null;){switch(n=e,n.tag){case 0:case 11:case 15:ns(8,n,n.return),Pc(n);break;case 22:a=n.stateNode,a._visibility&2&&(a._visibility&=-3,Pc(n));break;default:Pc(n)}e=e.sibling}}function Cv(e,n){for(;Ln!==null;){var a=Ln;switch(a.tag){case 0:case 11:case 15:ns(8,a,n);break;case 23:case 22:if(a.memoizedState!==null&&a.memoizedState.cachePool!==null){var r=a.memoizedState.cachePool.pool;r!=null&&r.refCount++}break;case 24:Ho(a.memoizedState.cache)}if(r=a.child,r!==null)r.return=a,Ln=r;else e:for(a=e;Ln!==null;){r=Ln;var c=r.sibling,f=r.return;if(vv(r),r===a){Ln=null;break e}if(c!==null){c.return=f,Ln=c;break e}Ln=f}}}var YM={getCacheForType:function(e){var n=Pn(Sn),a=n.data.get(e);return a===void 0&&(a=e(),n.data.set(e,a)),a},cacheSignal:function(){return Pn(Sn).controller.signal}},ZM=typeof WeakMap=="function"?WeakMap:Map,Ht=0,Jt=null,St=null,bt=0,kt=0,pi=null,as=!1,Or=!1,Ad=!1,Aa=0,gn=0,ss=0,Ws=0,Ic=0,mi=0,Pr=0,al=null,si=null,Rd=!1,Bc=0,wv=0,zc=1/0,Fc=null,rs=null,fn=0,Hi=null,js=null,na=0,Cd=0,wd=null,Nv=null,Ir=null,Br=null,zr=null,sl=0,Hc=null;function gi(){return(Ht&2)!==0&&bt!==0?bt&-bt:Te.T!==null?Fd():Co()}function Dv(){if(mi===0)if((bt&536870912)===0||xt){var e=ci;ci<<=1,(ci&3932160)===0&&(ci=262144),mi=e}else mi=536870912;return e=In.current,e!==null&&(e.flags|=32),mi}function Fr(e,n){if(n!=null){var a=e.stateNode,r=a.ref;r===null&&(r=a.ref=f_(ga(e.memoizedProps,a))),Br===null&&(Br=[]),Br.push(n.bind(null,r))}}function ri(e,n,a){(e===Jt&&(kt===2||kt===9)||e.cancelPendingCommit!==null)&&(Hr(e,0),os(e,bt,mi,!1)),Ga(e,a),((Ht&2)===0||e!==Jt)&&(e===Jt&&((Ht&2)===0&&(Ws|=a),gn===4&&os(e,bt,mi,!1)),ia(e))}function Lv(e,n,a){if((Ht&6)!==0)throw Error(s(327));var r=!a&&(n&127)===0&&(n&e.expiredLanes)===0||Ha(e,n),c=r?JM(e,n):Dd(e,n,!0),f=r;do{if(c===0){Or&&!r&&os(e,n,0,!1);break}else{if(a=e.current.alternate,f&&!KM(a)){c=Dd(e,n,!1),f=!1;continue}if(c===2){if(f=n,e.errorRecoveryDisabledLanes&f)var _=0;else _=e.pendingLanes&-536870913,_=_!==0?_:_&536870912?536870912:0;if(_!==0){n=_;e:{var C=e;c=al;var V=C.current.memoizedState.isDehydrated;if(V&&(Hr(C,_).flags|=256),_=Dd(C,_,!1),_!==2&&_!==6){if(Ad&&!V){C.errorRecoveryDisabledLanes|=f,Ws|=f,c=4;break e}f=si,si=c,f!==null&&(si===null?si=f:si.push.apply(si,f))}c=_}if(f=!1,c!==2)continue}}if(c===1){Hr(e,0),os(e,n,0,!0);break}e:{switch(r=e,f=c,f){case 0:case 1:throw Error(s(345));case 4:if((n&4194048)!==n&&(n&62914560)!==n)break;case 6:os(r,n,mi,!as);break e;case 2:si=null;break;case 3:case 5:break;default:throw Error(s(329))}if((n&62914560)===n&&(c=Bc+300-pe(),10<c)){if(os(r,n,mi,!as),or(r,0,!0)!==0)break e;na=n,r.timeoutHandle=Kd(Uv.bind(null,r,a,si,Fc,Rd,n,mi,Ws,Pr,as,f,"Throttled",-0,0),c);break e}Uv(r,a,si,Fc,Rd,n,mi,Ws,Pr,as,f,null,-0,0)}}break}while(!0);ia(e)}function Uv(e,n,a,r,c,f,_,C,V,$,ce,Se,Q,le){e.timeoutHandle=-1;var He=n.subtreeFlags,Ze=(f&335544064)===f;if(Se=null,(Ze||He&8192||(He&16785408)===16785408)&&(Se={stylesheets:null,count:0,imgCount:0,imgBytes:0,suspenseyImages:[],waitingForImages:!0,waitingForViewTransition:!1,unsuspend:ji},hi=null,Tv(n,f,Se),Ze&&(He=Se,Ze=e.containerInfo,Ze=(Ze.nodeType===9?Ze:Ze.ownerDocument).__reactViewTransition,Ze!=null&&(He.count++,He.waitingForViewTransition=!0,He=hl.bind(He),Ze.finished.then(He,He))),He=(f&62914560)===f?Bc-pe():(f&4194048)===f?wv-pe():0,He=eE(Se,He),He!==null)){na=f,e.cancelPendingCommit=He(Gv.bind(null,e,n,f,a,r,c,_,C,V,$,ce,Se,null,Q,le)),os(e,f,_,!$);return}Gv(e,n,f,a,r,c,_,C,V,$,ce,Se)}function KM(e){for(var n=e;;){var a=n.tag;if((a===0||a===11||a===15)&&n.flags&16384&&(a=n.updateQueue,a!==null&&(a=a.stores,a!==null)))for(var r=0;r<a.length;r++){var c=a[r],f=c.getSnapshot;c=c.value;try{if(!fi(f(),c))return!1}catch{return!1}}if(a=n.child,n.subtreeFlags&16384&&a!==null)a.return=n,n=a;else{if(n===e)break;for(;n.sibling===null;){if(n.return===null||n.return===e)return!0;n=n.return}n.sibling.return=n.return,n=n.sibling}}return!0}function os(e,n,a,r){n=bo(e,n),n&=~Ic,n&=~Ws,e.suspendedLanes|=n,e.pingedLanes&=~n,r&&(e.warmLanes|=n),r=e.expirationTimes;for(var c=n;0<c;){var f=31-qe(c),_=1<<f;r[f]=-1,c&=~_}a!==0&&To(e,a,n)}function Gc(){return(Ht&6)===0?(rl(0),!1):!0}function Nd(){if(St!==null){if(kt===0)var e=St.return;else e=St,Sa=Os=null,zf(e),Ar=null,ko=0,e=St;for(;e!==null;)nv(e.alternate,e),e=e.return;St=null}}function Hr(e,n){var a=e.timeoutHandle;return a!==-1&&(e.timeoutHandle=-1,S1(a)),a=e.cancelPendingCommit,a!==null&&(e.cancelPendingCommit=null,a()),na=0,Nd(),Jt=e,St=a=_a(e.current,null),bt=n,kt=0,pi=null,as=!1,Or=Ha(e,n),Ad=!1,Pr=mi=Ic=Ws=ss=gn=0,si=al=null,Rd=!1,Aa=bo(e,n),Zl(),a}function Ov(e,n){mt=null,Te.H=Sc,n===Tr||n===rc?(n=Gg(),kt=3):n===Tf?(n=Gg(),kt=4):kt=n===$f?8:n!==null&&typeof n=="object"&&typeof n.then=="function"?6:1,pi=n,St===null&&(gn=1,yc(e,Ti(n,e.current)))}function Pv(){var e=In.current;return e===null?!0:(bt&4194048)===bt?kn===null:(bt&62914560)===bt||(bt&536870912)!==0?e===kn:!1}function Iv(){var e=Te.H;return Te.H=Sc,e===null?Sc:e}function Bv(){var e=Te.A;return Te.A=YM,e}function Vc(){gn=4,as||(bt&4194048)!==bt&&In.current!==null||(Or=!0),(ss&134217727)===0&&(Ws&134217727)===0||Jt===null||os(Jt,bt,mi,!1)}function Dd(e,n,a){var r=Ht;Ht|=2;var c=Iv(),f=Bv();(Jt!==e||bt!==n)&&(Fc=null,Hr(e,n)),n=!1;var _=gn;e:do try{if(kt!==0&&St!==null){var C=St,V=pi;switch(kt){case 8:Nd(),_=6;break e;case 3:case 2:case 9:case 6:In.current===null&&(n=!0);var $=kt;if(kt=0,pi=null,Gr(e,C,V,$),a&&Or){_=0;break e}break;default:$=kt,kt=0,pi=null,Gr(e,C,V,$)}}QM(),_=gn;break}catch(ce){Ov(e,ce)}while(!0);return n&&e.shellSuspendCounter++,Sa=Os=null,Ht=r,Te.H=c,Te.A=f,St===null&&(Jt=null,bt=0,Zl()),_}function QM(){for(;St!==null;)zv(St)}function JM(e,n){var a=Ht;Ht|=2;var r=Iv(),c=Bv();Jt!==e||bt!==n?(Fc=null,zc=pe()+500,Hr(e,n)):Or=Ha(e,n);e:do try{if(kt!==0&&St!==null){n=St;var f=pi;t:switch(kt){case 1:kt=0,pi=null,Gr(e,n,f,1);break;case 2:case 9:if(Fg(f)){kt=0,pi=null,Fv(n);break}n=function(){kt!==2&&kt!==9||Jt!==e||(kt=7),ia(e)},f.then(n,n);break e;case 3:kt=7;break e;case 4:kt=5;break e;case 7:Fg(f)?(kt=0,pi=null,Fv(n)):(kt=0,pi=null,Gr(e,n,f,7));break;case 5:var _=null;switch(St.tag){case 26:_=St.memoizedState;case 5:case 27:var C=St;if(_?N_(_):C.stateNode.complete){kt=0,pi=null;var V=C.sibling;if(V!==null)St=V;else{var $=C.return;$!==null?(St=$,kc($)):St=null}break t}}kt=0,pi=null,Gr(e,n,f,5);break;case 6:kt=0,pi=null,Gr(e,n,f,6);break;case 8:Nd(),gn=6;break e;default:throw Error(s(462))}}$M();break}catch(ce){Ov(e,ce)}while(!0);return Sa=Os=null,Te.H=r,Te.A=c,Ht=a,St!==null?0:(Jt=null,bt=0,Zl(),gn)}function $M(){for(;St!==null&&!De();)zv(St)}function zv(e){var n=ev(e.alternate,e,Aa);e.memoizedProps=e.pendingProps,n===null?kc(e):St=n}function Fv(e){var n=e,a=n.alternate;switch(n.tag){case 15:case 0:n=j0(a,n,n.pendingProps,n.type,void 0,bt);break;case 11:n=j0(a,n,n.pendingProps,n.type.render,n.ref,bt);break;case 5:zf(n);var r=n;r===Nn&&(xt?(tc(r),r.tag===5&&r.stateNode!=null&&(en=r.stateNode)):(tc(r),xt=!0));default:nv(a,n),n=St=Cg(n,Aa),n=ev(a,n,Aa)}e.memoizedProps=e.pendingProps,n===null?kc(e):St=n}function Gr(e,n,a,r){Sa=Os=null,zf(n),Ar=null,ko=0;var c=n.return;try{if(HM(e,c,n,a,bt)){gn=1,yc(e,Ti(a,e.current)),St=null;return}}catch(f){if(c!==null)throw St=c,f;gn=1,yc(e,Ti(a,e.current)),St=null;return}n.flags&32768?(xt||r===1?e=!0:Or||(bt&536870912)!==0?e=!1:(as=e=!0,(r===2||r===9||r===3||r===6)&&(r=In.current,r!==null&&r.tag===13&&(r.flags|=16384))),Hv(n,e)):kc(n)}function kc(e){var n=e;do{if((n.flags&32768)!==0){Hv(n,as);return}e=n.return;var a=XM(n.alternate,n,Aa);if(a!==null){St=a;return}if(n=n.sibling,n!==null){St=n;return}St=n=e}while(n!==null);gn===0&&(gn=5)}function Hv(e,n){do{var a=qM(e.alternate,e);if(a!==null){a.flags&=32767,St=a;return}if(a=e.return,a!==null&&(a.flags|=32768,a.subtreeFlags=0,a.deletions=null),!n&&(e=e.sibling,e!==null)){St=e;return}St=e=a}while(e!==null);gn=6,St=null}function Gv(e,n,a,r,c,f,_,C,V,$,ce,Se){e.cancelPendingCommit=null;do Xc();while(fn!==0);if((Ht&6)!==0)throw Error(s(327));if(n!==null){if(n===e.current)throw Error(s(177));e===Jt&&(St=Jt=null,bt=0),js=n,Hi=e,na=a,wd=c,Nv=r,e1(e,n,a,_,C,V,Se)}}function e1(e,n,a,r,c,f,_){var C=n.lanes|n.childLanes;if(Cd=C,C|=df,ur(e,a,C,r,c,f),Br=null,(a&335544064)===a?(zr=CM(e),r=10262):(zr=null,r=10256),(n.subtreeFlags&r)!==0||(n.flags&r)!==0?(e.callbackNode=null,e.callbackPriority=0,r1(ge,function(){return Pd(),null})):(e.callbackNode=null,e.callbackPriority=0),wc=!1,r=(n.flags&13878)!==0,(n.subtreeFlags&13878)!==0||r){r=Te.T,Te.T=null,c=ze.p,ze.p=2,f=Ht,Ht|=4;try{WM(e,n,a)}finally{Ht=f,ze.p=c,Te.T=r}}fn=1,wc?Ir=A1(_,e.containerInfo,zr,Ld,Ud,n1,Od,Pd,t1):(Ld(),Ud(),Od())}function t1(e){if(fn!==0){var n=Hi.onRecoverableError;n(e,{componentStack:null})}}function n1(){fn===3&&(fn=0,Ev(js,Hi),fn=4)}function Ld(){if(fn===1){fn=0;var e=Hi,n=js,a=na,r=(n.flags&13878)!==0;if((n.subtreeFlags&13878)!==0||r){r=Te.T,Te.T=null;var c=ze.p;ze.p=2;var f=Ht;Ht|=4;try{tl=Lc=!1,yv(n,e,a),a=jd;var _=_g(e.containerInfo),C=a.focusedElem,V=a.selectionRange;if(_!==C&&C&&C.ownerDocument&&vg(C.ownerDocument.documentElement,C)){if(V!==null&&of(C)){var $=V.start,ce=V.end;if(ce===void 0&&(ce=$),"selectionStart"in C)C.selectionStart=$,C.selectionEnd=Math.min(ce,C.value.length);else{var Se=C.ownerDocument||document,Q=Se&&Se.defaultView||window;if(Q.getSelection){var le=Q.getSelection(),He=C.textContent.length,Ze=Math.min(V.start,He),gt=V.end===void 0?Ze:Math.min(V.end,He);!le.extend&&Ze>gt&&(_=gt,gt=Ze,Ze=_);var J=gg(C,Ze),j=gg(C,gt);if(J&&j&&(le.rangeCount!==1||le.anchorNode!==J.node||le.anchorOffset!==J.offset||le.focusNode!==j.node||le.focusOffset!==j.offset)){var ae=Se.createRange();ae.setStart(J.node,J.offset),le.removeAllRanges(),Ze>gt?(le.addRange(ae),le.extend(j.node,j.offset)):(ae.setEnd(j.node,j.offset),le.addRange(ae))}}}}for(Se=[],le=C;le=le.parentNode;)le.nodeType===1&&Se.push({element:le,left:le.scrollLeft,top:le.scrollTop});for(typeof C.focus=="function"&&C.focus(),C=0;C<Se.length;C++){var xe=Se[C];xe.element.scrollLeft=xe.left,xe.element.scrollTop=xe.top}}Zr=!!Wd,jd=Wd=null}finally{Ht=f,ze.p=c,Te.T=r}}e.current=n,fn=2}}function Ud(){if(fn===2){fn=0;var e=Hi,n=js,a=(n.flags&8772)!==0;if((n.subtreeFlags&8772)!==0||a){a=Te.T,Te.T=null;var r=ze.p;ze.p=2;var c=Ht;Ht|=4;try{mv(e,n.alternate,n)}finally{Ht=c,ze.p=r,Te.T=a}}fn=3}}function Od(){if(fn===4||fn===3){fn=0;var e=Ir;Ir=null,Ie();var n=Hi,a=js,r=na,c=Nv,f=(r&335544064)===r?10262:10256;if((a.subtreeFlags&f)!==0||(a.flags&f)!==0?fn=5:(fn=0,js=Hi=null,Vv(n,n.pendingLanes)),f=n.pendingLanes,f===0&&(rs=null),fr(r),a=a.stateNode,tt&&typeof tt.onCommitFiberRoot=="function")try{tt.onCommitFiberRoot(Ke,a,void 0,(a.current.flags&128)===128)}catch{}if(c!==null){a=Te.T,f=ze.p,ze.p=2,Te.T=null;try{for(var _=n.onRecoverableError,C=0;C<c.length;C++){var V=c[C];_(V.value,{componentStack:V.stack})}}finally{Te.T=a,ze.p=f}}if(c=Br,_=zr,zr=null,c!==null&&(Br=null,_===null&&(_=[]),e!==null))for(V=0;V<c.length;V++)a=(0,c[V])(_),a!==void 0&&e.finished.finally(a);(na&3)!==0&&Xc(),ia(n),f=n.pendingLanes,(r&261930)!==0&&(f&42)!==0?n===Hc?sl++:(sl=0,Hc=n):(sl=0,Hc=null),rl(0)}}function Vv(e,n){(e.pooledCacheLanes&=n)===0&&(n=e.pooledCache,n!=null&&(e.pooledCache=null,Ho(n)))}function Xc(){return Ir!==null&&(Ir.skipTransition(),Ir=null),Ld(),Ud(),Od(),Pd()}function Pd(){if(fn!==5)return!1;var e=Hi,n=Cd;Cd=0;var a=fr(na),r=Te.T,c=ze.p;try{ze.p=32>a?32:a,Te.T=null,a=wd,wd=null;var f=Hi,_=na;if(fn=0,js=Hi=null,na=0,(Ht&6)!==0)throw Error(s(331));var C=Ht;if(Ht|=4,Rv(f.current),bv(f,f.current,_,a),Ht=C,rl(0,!1),tt&&typeof tt.onPostCommitFiberRoot=="function")try{tt.onPostCommitFiberRoot(Ke,f)}catch{}return!0}finally{ze.p=c,Te.T=r,Vv(e,n)}}function kv(e,n,a){n=Ti(a,n),n=Jf(e.stateNode,n,2),e=Ja(e,n,2),e!==null&&(Ga(e,2),ia(e))}function Xt(e,n,a){if(e.tag===3)kv(e,e,a);else for(;n!==null;){if(n.tag===3){kv(n,e,a);break}else if(n.tag===1){var r=n.stateNode;if(typeof n.type.getDerivedStateFromError=="function"||typeof r.componentDidCatch=="function"&&(rs===null||!rs.has(r))){e=Ti(a,e),a=F0(2),r=Ja(n,a,2),r!==null&&(H0(a,r,n,e),Ga(r,2),ia(r));break}}n=n.return}}function Id(e,n,a){var r=e.pingCache;if(r===null){r=e.pingCache=new ZM;var c=new Set;r.set(n,c)}else c=r.get(n),c===void 0&&(c=new Set,r.set(n,c));c.has(a)||(Ad=!0,c.add(a),e=i1.bind(null,e,n,a),n.then(e,e))}function i1(e,n,a){var r=e.pingCache;r!==null&&r.delete(n),e.pingedLanes|=e.suspendedLanes&a,e.warmLanes&=~a,Jt===e&&(bt&a)===a&&((gn===4||gn===3&&(bt&62914560)===bt&&300>pe()-Bc)&&(Ht&2)===0?Hr(e,0):Ic|=a,Pr===bt&&(Pr=0)),ia(e)}function Xv(e,n){n===0&&(n=lr()),e=Ds(e,n),e!==null&&(Ga(e,n),ia(e))}function a1(e){var n=e.memoizedState,a=0;n!==null&&(a=n.retryLane),Xv(e,a)}function s1(e,n){var a=0;switch(e.tag){case 31:case 13:var r=e.stateNode,c=e.memoizedState;c!==null&&(a=c.retryLane);break;case 19:r=e.stateNode;break;case 22:r=e.stateNode._retryCache;break;default:throw Error(s(314))}r!==null&&r.delete(n),Xv(e,a)}function r1(e,n){return Ce(e,n)}var Vr=null,kr=null,Bd=!1,qc=!1,zd=!1,ls=0;function ia(e){e!==kr&&e.next===null&&(kr===null?Vr=kr=e:kr=kr.next=e),qc=!0,Bd||(Bd=!0,l1())}function rl(e,n){if(!zd&&qc){zd=!0;do for(var a=!1,r=Vr;r!==null;){if(e!==0){var c=r.pendingLanes;if(c===0)var f=0;else{var _=r.suspendedLanes,C=r.pingedLanes;f=(1<<31-qe(42|e)+1)-1,f&=c&~(_&~C),f=f&201326741?f&201326741|1:f?f|2:0}f!==0&&(a=!0,Yv(r,f))}else f=bt,f=or(r,r===Jt?f:0,r.cancelPendingCommit!==null||r.timeoutHandle!==-1),(f&3)===0||Ha(r,f)||(a=!0,Yv(r,f));r=r.next}while(a);zd=!1}}function o1(){qv()}function qv(){qc=Bd=!1;var e=0;ls!==0&&x1()&&(e=ls);for(var n=pe(),a=null,r=Vr;r!==null;){var c=r.next,f=Wv(r,n);f===0?(r.next=null,a===null?Vr=c:a.next=c,c===null&&(kr=a)):(a=r,(e!==0||(f&3)!==0)&&(qc=!0)),r=c}fn!==0&&fn!==5||rl(e),ls!==0&&(ls=0)}function Wv(e,n){for(var a=e.suspendedLanes,r=e.pingedLanes,c=e.expirationTimes,f=e.pendingLanes&-62914561;0<f;){var _=31-qe(f),C=1<<_,V=c[_];V===-1?((C&a)===0||(C&r)!==0)&&(c[_]=ha(C,n)):V<=n&&(e.expiredLanes|=C),f&=~C}if(n=Jt,a=bt,a=or(e,e===n?a:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r=e.callbackNode,a===0||e===n&&(kt===2||kt===9)||e.cancelPendingCommit!==null)return r!==null&&r!==null&&_e(r),e.callbackNode=null,e.callbackPriority=0;if((a&3)===0||Ha(e,a)){if(n=a&-a,n===e.callbackPriority)return n;switch(r!==null&&_e(r),fr(a)){case 2:case 8:a=k;break;case 32:a=ge;break;case 268435456:a=be;break;default:a=ge}return r=jv.bind(null,e),a=Ce(a,r),e.callbackPriority=n,e.callbackNode=a,n}return r!==null&&r!==null&&_e(r),e.callbackPriority=2,e.callbackNode=null,2}function jv(e,n){if(fn!==0&&fn!==5)return e.callbackNode=null,e.callbackPriority=0,null;var a=e.callbackNode;if(Xc()&&e.callbackNode!==a)return null;var r=bt;return r=or(e,e===Jt?r:0,e.cancelPendingCommit!==null||e.timeoutHandle!==-1),r===0?null:(Lv(e,r,n),Wv(e,pe()),e.callbackNode!=null&&e.callbackNode===a?jv.bind(null,e):null)}function Yv(e,n){if(Xc())return null;Lv(e,n,!0)}function l1(){y1(function(){(Ht&6)!==0?Ce(Ne,o1):qv()})}function Fd(){if(ls===0){var e=Bs;e===0&&(e=ln,ln<<=1,(ln&261888)===0&&(ln=256)),ls=e}return ls}function Zv(e){return e==null||typeof e=="symbol"||typeof e=="boolean"?null:typeof e=="function"?e:Gl(e)}function c1(e,n,a,r,c){if(n==="submit"&&a&&a.stateNode===c){var f=Zv((c[On]||null).action),_=r.submitter;_&&(n=(n=_[On]||null)?Zv(n.formAction):_.getAttribute("formAction"),n!==null&&(f=n,_=null));var C=new ql("action","action",null,r,c);e.push({event:C,listeners:[{instance:null,listener:function(){if(r.defaultPrevented){if(ls!==0){var V=new FormData(c,_);jf(a,{pending:!0,data:V,method:c.method,action:f},null,V)}}else typeof f=="function"&&(C.preventDefault(),V=new FormData(c,_),jf(a,{pending:!0,data:V,method:c.method,action:f},f,V))},currentTarget:c}]})}}for(var Hd=0;Hd<ff.length;Hd++){var Gd=ff[Hd],u1=Gd.toLowerCase(),f1=Gd[0].toUpperCase()+Gd.slice(1);Ii(u1,"on"+f1)}Ii(yg,"onAnimationEnd"),Ii(Mg,"onAnimationIteration"),Ii(Eg,"onAnimationStart"),Ii("dblclick","onDoubleClick"),Ii("focusin","onFocus"),Ii("focusout","onBlur"),Ii(SM,"onTransitionRun"),Ii(yM,"onTransitionStart"),Ii(MM,"onTransitionCancel"),Ii(bg,"onTransitionEnd"),un("onMouseEnter",["mouseout","mouseover"]),un("onMouseLeave",["mouseout","mouseover"]),un("onPointerEnter",["pointerout","pointerover"]),un("onPointerLeave",["pointerout","pointerover"]),Rt("onChange","change click focusin focusout input keydown keyup selectionchange".split(" ")),Rt("onSelect","focusout contextmenu dragend focusin keydown keyup mousedown mouseup selectionchange".split(" ")),Rt("onBeforeInput",["compositionend","keypress","textInput","paste"]),Rt("onCompositionEnd","compositionend focusout keydown keypress keyup mousedown".split(" ")),Rt("onCompositionStart","compositionstart focusout keydown keypress keyup mousedown".split(" ")),Rt("onCompositionUpdate","compositionupdate focusout keydown keypress keyup mousedown".split(" "));var ol="abort canplay canplaythrough durationchange emptied encrypted ended error loadeddata loadedmetadata loadstart pause play playing progress ratechange resize seeked seeking stalled suspend timeupdate volumechange waiting".split(" "),d1=new Set("beforetoggle cancel close invalid load scroll scrollend toggle".split(" ").concat(ol));function Kv(e,n){n=(n&4)!==0;for(var a=0;a<e.length;a++){var r=e[a],c=r.event;r=r.listeners;e:{var f=void 0;if(n)for(var _=r.length-1;0<=_;_--){var C=r[_],V=C.instance,$=C.currentTarget;if(C=C.listener,V!==f&&c.isPropagationStopped())break e;f=C,c.currentTarget=$;try{f(c)}catch(ce){Yl(ce)}c.currentTarget=null,f=V}else for(_=0;_<r.length;_++){if(C=r[_],V=C.instance,$=C.currentTarget,C=C.listener,V!==f&&c.isPropagationStopped())break e;f=C,c.currentTarget=$;try{f(c)}catch(ce){Yl(ce)}c.currentTarget=null,f=V}}}}function yt(e,n){var a=n[W];a===void 0&&(a=n[W]=new Set);var r=e+"__bubble";a.has(r)||(Qv(n,e,2,!1),a.add(r))}function Vd(e,n,a){var r=0;n&&(r|=4),Qv(a,e,r,n)}var Wc="_reactListening"+Math.random().toString(36).slice(2);function kd(e){if(!e[Wc]){e[Wc]=!0,cn.forEach(function(a){a!=="selectionchange"&&(d1.has(a)||Vd(a,!1,e),Vd(a,!0,e))});var n=e.nodeType===9?e:e.ownerDocument;n===null||n[Wc]||(n[Wc]=!0,Vd("selectionchange",!1,n))}}function Qv(e,n,a,r){switch(H_(n)){case 2:var c=aE;break;case 8:c=sE;break;default:c=ch}a=c.bind(null,n,a,e),c=void 0,!Ku||n!=="touchstart"&&n!=="touchmove"&&n!=="wheel"||(c=!0),r?c!==void 0?e.addEventListener(n,a,{capture:!0,passive:c}):e.addEventListener(n,a,!0):c!==void 0?e.addEventListener(n,a,{passive:c}):e.addEventListener(n,a,!1)}function Xd(e,n,a,r,c){var f=r;if((n&1)===0&&(n&2)===0&&r!==null)e:for(;;){if(r===null)return;var _=r.tag;if(_===3||_===4){var C=r.stateNode.containerInfo;if(C===c)break;if(_===4)for(_=r.return;_!==null;){var V=_.tag;if((V===3||V===4)&&_.stateNode.containerInfo===c)return;_=_.return}for(;C!==null;){if(_=Fe(C),_===null)return;if(V=_.tag,V===5||V===6||V===26||V===27){r=f=_;continue e}C=C.parentNode}}r=r.return}Qm(function(){var $=f,ce=Yu(a),Se=[];e:{var Q=Tg.get(e);if(Q!==void 0){var le=ql,He=e;switch(e){case"keypress":if(kl(a)===0)break e;case"keydown":case"keyup":le=Ky;break;case"focusin":He="focus",le=ef;break;case"focusout":He="blur",le=ef;break;case"beforeblur":case"afterblur":le=ef;break;case"click":if(a.button===2)break e;case"auxclick":case"dblclick":case"mousedown":case"mousemove":case"mouseup":case"mouseout":case"mouseover":case"contextmenu":le=eg;break;case"drag":case"dragend":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"dragstart":case"drop":le=zy;break;case"touchcancel":case"touchend":case"touchmove":case"touchstart":le=tM;break;case yg:case Mg:case Eg:le=Gy;break;case bg:le=iM;break;case"scroll":case"scrollend":le=Iy;break;case"wheel":le=sM;break;case"copy":case"cut":case"paste":le=ky;break;case"gotpointercapture":case"lostpointercapture":case"pointercancel":case"pointerdown":case"pointermove":case"pointerout":case"pointerover":case"pointerup":le=ng;break;case"submit":le=$y;break;case"toggle":case"beforetoggle":le=oM}var Ze=(n&4)!==0,gt=!Ze&&(e==="scroll"||e==="scrollend"),J=Ze?Q!==null?Q+"Capture":null:Q;Ze=[];for(var j=$,ae;j!==null;){var xe=j;if(ae=xe.stateNode,xe=xe.tag,xe!==5&&xe!==26&&xe!==27||ae===null||J===null||(xe=wo(j,J),xe!=null&&Ze.push(ll(j,xe,ae))),gt)break;j=j.return}0<Ze.length&&(Q=new le(Q,He,null,a,ce),Se.push({event:Q,listeners:Ze}))}}if((n&7)===0){e:{if(le=e==="mouseover"||e==="pointerover",Q=e==="mouseout"||e==="pointerout",le&&a!==ju&&(He=a.relatedTarget||a.fromElement)&&(Fe(He)||He[w]))break e;(Q||le)&&(He=ce.window===ce?ce:(le=ce.ownerDocument)?le.defaultView||le.parentWindow:window,Q?(le=a.relatedTarget||a.toElement,Q=$,le=le?Fe(le):null,le!==null&&(gt=u(le),Ze=le.tag,le!==gt||Ze!==5&&Ze!==27&&Ze!==6)&&(le=null)):(Q=null,le=$),Q!==le&&(Ze=eg,xe="onMouseLeave",J="onMouseEnter",j="mouse",(e==="pointerout"||e==="pointerover")&&(Ze=ng,xe="onPointerLeave",J="onPointerEnter",j="pointer"),gt=Q==null?He:st(Q),ae=le==null?He:st(le),He=new Ze(xe,j+"leave",Q,a,ce),He.target=gt,He.relatedTarget=ae,xe=null,Fe(ce)===$&&(Ze=new Ze(J,j+"enter",le,a,ce),Ze.target=ae,Ze.relatedTarget=gt,xe=Ze),gt=xe,Ze=Q&&le?O(Q,le,h1):null,Q!==null&&Jv(Se,He,Q,Ze,!1),le!==null&&gt!==null&&Jv(Se,gt,le,Ze,!0)))}e:{if(Q=$?st($):window,le=Q.nodeName&&Q.nodeName.toLowerCase(),le==="select"||le==="input"&&Q.type==="file")var We=ug;else if(lg(Q))if(fg)We=vM;else{We=mM;var Tt=pM}else le=Q.nodeName,!le||le.toLowerCase()!=="input"||Q.type!=="checkbox"&&Q.type!=="radio"?$&&Wu($.elementType)&&(We=ug):We=gM;if(We&&(We=We(e,$))){cg(Se,We,a,ce);break e}Tt&&Tt(e,Q,$)}switch(Tt=$?st($):window,e){case"focusin":(lg(Tt)||Tt.contentEditable==="true")&&(vr=Tt,lf=$,Bo=null);break;case"focusout":Bo=lf=vr=null;break;case"mousedown":cf=!0;break;case"contextmenu":case"mouseup":case"dragend":cf=!1,xg(Se,a,ce);break;case"selectionchange":if(xM)break;case"keydown":case"keyup":xg(Se,a,ce)}var et;if(nf)e:{switch(e){case"compositionstart":var rt="onCompositionStart";break e;case"compositionend":rt="onCompositionEnd";break e;case"compositionupdate":rt="onCompositionUpdate";break e}rt=void 0}else gr?rg(e,a)&&(rt="onCompositionEnd"):e==="keydown"&&a.keyCode===229&&(rt="onCompositionStart");rt&&(ig&&a.locale!=="ko"&&(gr||rt!=="onCompositionStart"?rt==="onCompositionEnd"&&gr&&(et=Jm()):(ka=ce,Qu="value"in ka?ka.value:ka.textContent,gr=!0)),Tt=jc($,rt),0<Tt.length&&(rt=new tg(rt,e,null,a,ce),Se.push({event:rt,listeners:Tt}),et?rt.data=et:(et=og(a),et!==null&&(rt.data=et)))),(et=cM?uM(e,a):fM(e,a))&&(rt=jc($,"onBeforeInput"),0<rt.length&&(Tt=new tg("onBeforeInput","beforeinput",null,a,ce),Se.push({event:Tt,listeners:rt}),Tt.data=et)),c1(Se,e,$,a,ce)}Kv(Se,n)})}function ll(e,n,a){return{instance:e,listener:n,currentTarget:a}}function jc(e,n){for(var a=n+"Capture",r=[];e!==null;){var c=e,f=c.stateNode;if(c=c.tag,c!==5&&c!==26&&c!==27||f===null||(c=wo(e,a),c!=null&&r.unshift(ll(e,c,f)),c=wo(e,n),c!=null&&r.push(ll(e,c,f))),e.tag===3)return r;e=e.return}return[]}function h1(e){if(e===null)return null;do e=e.return;while(e&&e.tag!==5&&e.tag!==27);return e||null}function Jv(e,n,a,r,c){for(var f=n._reactName,_=[];a!==null&&a!==r;){var C=a,V=C.alternate,$=C.stateNode;if(C=C.tag,V!==null&&V===r)break;C!==5&&C!==26&&C!==27||$===null||(V=$,c?($=wo(a,f),$!=null&&_.unshift(ll(a,$,V))):c||($=wo(a,f),$!=null&&_.push(ll(a,$,V)))),a=a.return}_.length!==0&&e.push({event:n,listeners:_})}var p1=/\r\n?/g,m1=/\u0000|\uFFFD/g;function $v(e){return(typeof e=="string"?e:""+e).replace(p1,`
`).replace(m1,"")}function e_(e,n){return n=$v(n),$v(e)===n}function qt(e,n,a,r,c,f){switch(a){case"children":if(typeof r=="string")n==="body"||n==="textarea"&&r===""||hr(e,r);else if(typeof r=="number"||typeof r=="bigint")n!=="body"&&hr(e,""+r);else return;break;case"className":yi(e,"class",r);break;case"tabIndex":yi(e,"tabindex",r);break;case"dir":case"role":case"viewBox":case"width":case"height":yi(e,a,r);break;case"style":Zm(e,r,f);return;case"data":if(n!=="object"){yi(e,"data",r);break}case"src":case"href":if(r===""&&(n!=="a"||a!=="href")){e.removeAttribute(a);break}if(r==null||typeof r=="function"||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Gl(r),e.setAttribute(a,r);break;case"action":case"formAction":if(typeof r=="function"){e.setAttribute(a,"javascript:throw new Error('A React form was unexpectedly submitted. If you called form.submit() manually, consider using form.requestSubmit() instead. If you\\'re trying to use event.stopPropagation() in a submit event handler, consider also calling event.preventDefault().')");break}else typeof f=="function"&&(a==="formAction"?(n!=="input"&&qt(e,n,"name",c.name,c,null),qt(e,n,"formEncType",c.formEncType,c,null),qt(e,n,"formMethod",c.formMethod,c,null),qt(e,n,"formTarget",c.formTarget,c,null)):(qt(e,n,"encType",c.encType,c,null),qt(e,n,"method",c.method,c,null),qt(e,n,"target",c.target,c,null)));if(r==null||typeof r=="symbol"||typeof r=="boolean"){e.removeAttribute(a);break}r=Gl(r),e.setAttribute(a,r);break;case"onClick":r!=null&&(e.onclick=ji);return;case"onScroll":r!=null&&yt("scroll",e);return;case"onScrollEnd":r!=null&&yt("scrollend",e);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"multiple":e.multiple=r&&typeof r!="function"&&typeof r!="symbol";break;case"muted":e.muted=r&&typeof r!="function"&&typeof r!="symbol";break;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"defaultValue":case"defaultChecked":case"innerHTML":case"ref":break;case"autoFocus":break;case"xlinkHref":if(r==null||typeof r=="function"||typeof r=="boolean"||typeof r=="symbol"){e.removeAttribute("xlink:href");break}a=Gl(r),e.setAttributeNS("http://www.w3.org/1999/xlink","xlink:href",a);break;case"contentEditable":case"spellCheck":case"draggable":case"value":case"autoReverse":case"externalResourcesRequired":case"focusable":case"preserveAlpha":r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"inert":case"allowFullScreen":case"async":case"autoPlay":case"controls":case"credentialless":case"default":case"defer":case"disabled":case"disablePictureInPicture":case"disableRemotePlayback":case"formNoValidate":case"hidden":case"loop":case"noModule":case"noValidate":case"open":case"playsInline":case"readOnly":case"required":case"reversed":case"scoped":case"seamless":case"itemScope":r&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,""):e.removeAttribute(a);break;case"capture":case"download":r===!0?e.setAttribute(a,""):r!==!1&&r!=null&&typeof r!="function"&&typeof r!="symbol"?e.setAttribute(a,r):e.removeAttribute(a);break;case"cols":case"rows":case"size":case"span":r!=null&&typeof r!="function"&&typeof r!="symbol"&&!isNaN(r)&&1<=r?e.setAttribute(a,r):e.removeAttribute(a);break;case"rowSpan":case"start":r==null||typeof r=="function"||typeof r=="symbol"||isNaN(r)?e.removeAttribute(a):e.setAttribute(a,r);break;case"popover":yt("beforetoggle",e),yt("toggle",e),ui(e,"popover",r);break;case"xlinkActuate":pt(e,"http://www.w3.org/1999/xlink","xlink:actuate",r);break;case"xlinkArcrole":pt(e,"http://www.w3.org/1999/xlink","xlink:arcrole",r);break;case"xlinkRole":pt(e,"http://www.w3.org/1999/xlink","xlink:role",r);break;case"xlinkShow":pt(e,"http://www.w3.org/1999/xlink","xlink:show",r);break;case"xlinkTitle":pt(e,"http://www.w3.org/1999/xlink","xlink:title",r);break;case"xlinkType":pt(e,"http://www.w3.org/1999/xlink","xlink:type",r);break;case"xmlBase":pt(e,"http://www.w3.org/XML/1998/namespace","xml:base",r);break;case"xmlLang":pt(e,"http://www.w3.org/XML/1998/namespace","xml:lang",r);break;case"xmlSpace":pt(e,"http://www.w3.org/XML/1998/namespace","xml:space",r);break;case"is":ui(e,"is",r);break;case"innerText":case"textContent":return;default:if(!(2<a.length)||a[0]!=="o"&&a[0]!=="O"||a[1]!=="n"&&a[1]!=="N")a=Oy.get(a)||a,ui(e,a,r);else return}ot=!0}function qd(e,n,a,r,c,f){switch(a){case"style":Zm(e,r,f);return;case"dangerouslySetInnerHTML":if(r!=null){if(typeof r!="object"||!("__html"in r))throw Error(s(61));if(a=r.__html,a!=null){if(c.children!=null)throw Error(s(60));(f!=null?f.__html:void 0)!==a&&(e.innerHTML=a)}}break;case"children":if(typeof r=="string")hr(e,r);else if(typeof r=="number"||typeof r=="bigint")hr(e,""+r);else return;break;case"onScroll":r!=null&&yt("scroll",e);return;case"onScrollEnd":r!=null&&yt("scrollend",e);return;case"onClick":r!=null&&(e.onclick=ji);return;case"suppressContentEditableWarning":case"suppressHydrationWarning":case"innerHTML":case"ref":return;case"innerText":case"textContent":return;default:if(!Vt.hasOwnProperty(a))e:{if(a[0]==="o"&&a[1]==="n"&&(c=a.endsWith("Capture"),f=a.slice(2,c?a.length-7:void 0),n=e[On]||null,n=n!=null?n[a]:null,typeof n=="function"&&e.removeEventListener(f,n,c),typeof r=="function")){typeof n!="function"&&n!==null&&(a in e?e[a]=null:e.hasAttribute(a)&&e.removeAttribute(a)),e.addEventListener(f,r,c);break e}ot=!0,a in e?e[a]=r:r===!0?e.setAttribute(a,""):ui(e,a,r)}return}ot=!0}function Fn(e,n,a){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"img":yt("error",e),yt("load",e);var r=!1,c=!1,f;for(f in a)if(a.hasOwnProperty(f)){var _=a[f];if(_!=null)switch(f){case"src":r=!0;break;case"srcSet":c=!0;break;case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:qt(e,n,f,_,a,null)}}c&&qt(e,n,"srcSet",a.srcSet,a,null),r&&qt(e,n,"src",a.src,a,null);return;case"input":yt("invalid",e);var C=f=_=c=null,V=null,$=null;for(r in a)if(a.hasOwnProperty(r)){var ce=a[r];if(ce!=null)switch(r){case"name":c=ce;break;case"type":_=ce;break;case"checked":V=ce;break;case"defaultChecked":$=ce;break;case"value":f=ce;break;case"defaultValue":C=ce;break;case"children":case"dangerouslySetInnerHTML":if(ce!=null)throw Error(s(137,n));break;default:qt(e,n,r,ce,a,null)}}qm(e,f,C,V,$,_,c,!1);return;case"select":yt("invalid",e),r=_=f=null;for(c in a)if(a.hasOwnProperty(c)&&(C=a[c],C!=null))switch(c){case"value":f=C;break;case"defaultValue":_=C;break;case"multiple":r=C;default:qt(e,n,c,C,a,null)}n=f,a=_,e.multiple=!!r,n!=null?dr(e,!!r,n,!1):a!=null&&dr(e,!!r,a,!0);return;case"textarea":yt("invalid",e),f=c=r=null;for(_ in a)if(a.hasOwnProperty(_)&&(C=a[_],C!=null))switch(_){case"value":r=C;break;case"defaultValue":c=C;break;case"children":f=C;break;case"dangerouslySetInnerHTML":if(C!=null)throw Error(s(91));break;default:qt(e,n,_,C,a,null)}jm(e,r,c,f);return;case"option":for(V in a)if(a.hasOwnProperty(V)&&(r=a[V],r!=null))switch(V){case"selected":e.selected=r&&typeof r!="function"&&typeof r!="symbol";break;default:qt(e,n,V,r,a,null)}return;case"dialog":yt("beforetoggle",e),yt("toggle",e),yt("cancel",e),yt("close",e);break;case"iframe":case"object":yt("load",e);break;case"video":case"audio":for(r=0;r<ol.length;r++)yt(ol[r],e);break;case"image":yt("error",e),yt("load",e);break;case"details":yt("toggle",e);break;case"embed":case"source":case"link":yt("error",e),yt("load",e);case"area":case"base":case"br":case"col":case"hr":case"keygen":case"meta":case"param":case"track":case"wbr":case"menuitem":for($ in a)if(a.hasOwnProperty($)&&(r=a[$],r!=null))switch($){case"children":case"dangerouslySetInnerHTML":throw Error(s(137,n));default:qt(e,n,$,r,a,null)}return;default:if(Wu(n)){for(ce in a)a.hasOwnProperty(ce)&&(r=a[ce],r!==void 0&&qd(e,n,ce,r,a,void 0));return}}for(C in a)a.hasOwnProperty(C)&&(r=a[C],r!=null&&qt(e,n,C,r,a,null))}var g1={};function v1(e,n,a,r){switch(n){case"div":case"span":case"svg":case"path":case"a":case"g":case"p":case"li":break;case"input":var c=null,f=null,_=null,C=null,V=null,$=null,ce=null;for(le in a){var Se=a[le];if(a.hasOwnProperty(le)&&Se!=null)switch(le){case"checked":break;case"value":break;case"defaultValue":V=Se;default:r.hasOwnProperty(le)||qt(e,n,le,null,r,Se)}}for(var Q in r){var le=r[Q];if(Se=a[Q],r.hasOwnProperty(Q)&&(le!=null||Se!=null))switch(Q){case"type":le!==Se&&(ot=!0),f=le;break;case"name":le!==Se&&(ot=!0),c=le;break;case"checked":le!==Se&&(ot=!0),$=le;break;case"defaultChecked":le!==Se&&(ot=!0),ce=le;break;case"value":le!==Se&&(ot=!0),_=le;break;case"defaultValue":le!==Se&&(ot=!0),C=le;break;case"children":case"dangerouslySetInnerHTML":if(le!=null)throw Error(s(137,n));break;default:le!==Se&&qt(e,n,Q,le,r,Se)}}Xu(e,_,C,V,$,ce,f,c);return;case"select":le=_=C=Q=null;for(f in a)if(V=a[f],a.hasOwnProperty(f)&&V!=null)switch(f){case"value":break;case"multiple":le=V;default:r.hasOwnProperty(f)||qt(e,n,f,null,r,V)}for(c in r)if(f=r[c],V=a[c],r.hasOwnProperty(c)&&(f!=null||V!=null))switch(c){case"value":f!==V&&(ot=!0),Q=f;break;case"defaultValue":f!==V&&(ot=!0),C=f;break;case"multiple":f!==V&&(ot=!0),_=f;default:f!==V&&qt(e,n,c,f,r,V)}n=C,a=_,r=le,Q!=null?dr(e,!!a,Q,!1):!!r!=!!a&&(n!=null?dr(e,!!a,n,!0):dr(e,!!a,a?[]:"",!1));return;case"textarea":le=Q=null;for(C in a)if(c=a[C],a.hasOwnProperty(C)&&c!=null&&!r.hasOwnProperty(C))switch(C){case"value":break;case"children":break;default:qt(e,n,C,null,r,c)}for(_ in r)if(c=r[_],f=a[_],r.hasOwnProperty(_)&&(c!=null||f!=null))switch(_){case"value":c!==f&&(ot=!0),Q=c;break;case"defaultValue":c!==f&&(ot=!0),le=c;break;case"children":break;case"dangerouslySetInnerHTML":if(c!=null)throw Error(s(91));break;default:c!==f&&qt(e,n,_,c,r,f)}Wm(e,Q,le);return;case"option":for(var He in a)if(Q=a[He],a.hasOwnProperty(He)&&Q!=null&&!r.hasOwnProperty(He))switch(He){case"selected":e.selected=!1;break;default:qt(e,n,He,null,r,Q)}for(V in r)if(Q=r[V],le=a[V],r.hasOwnProperty(V)&&Q!==le&&(Q!=null||le!=null))switch(V){case"selected":Q!==le&&(ot=!0),e.selected=Q&&typeof Q!="function"&&typeof Q!="symbol";break;default:qt(e,n,V,Q,r,le)}return;case"img":case"link":case"area":case"base":case"br":case"col":case"embed":case"hr":case"keygen":case"meta":case"param":case"source":case"track":case"wbr":case"menuitem":for(var Ze in a)Q=a[Ze],a.hasOwnProperty(Ze)&&Q!=null&&!r.hasOwnProperty(Ze)&&qt(e,n,Ze,null,r,Q);for($ in r)if(Q=r[$],le=a[$],r.hasOwnProperty($)&&Q!==le&&(Q!=null||le!=null))switch($){case"children":case"dangerouslySetInnerHTML":if(Q!=null)throw Error(s(137,n));break;default:qt(e,n,$,Q,r,le)}return;default:if(Wu(n)){for(var gt in a)Q=a[gt],a.hasOwnProperty(gt)&&Q!==void 0&&!r.hasOwnProperty(gt)&&qd(e,n,gt,void 0,r,Q);for(ce in r)Q=r[ce],le=a[ce],!r.hasOwnProperty(ce)||Q===le||Q===void 0&&le===void 0||qd(e,n,ce,Q,r,le);return}}for(var J in a)Q=a[J],a.hasOwnProperty(J)&&Q!=null&&!r.hasOwnProperty(J)&&qt(e,n,J,null,r,Q);for(Se in r)Q=r[Se],le=a[Se],!r.hasOwnProperty(Se)||Q===le||Q==null&&le==null||qt(e,n,Se,Q,r,le)}function t_(e){switch(e){case"css":case"script":case"font":case"img":case"image":case"input":case"link":return!0;default:return!1}}function _1(){if(typeof performance.getEntriesByType=="function"){for(var e=0,n=0,a=performance.getEntriesByType("resource"),r=0;r<a.length;r++){var c=a[r],f=c.transferSize,_=c.initiatorType,C=c.duration;if(f&&C&&t_(_)){for(_=0,C=c.responseEnd,r+=1;r<a.length;r++){var V=a[r],$=V.startTime;if($>C)break;var ce=V.transferSize,Se=V.initiatorType;ce&&t_(Se)&&(V=V.responseEnd,_+=ce*(V<C?1:(C-$)/(V-$)))}if(--r,n+=8*(f+_)/(c.duration/1e3),e++,10<e)break}}if(0<e)return n/e/1e6}return navigator.connection&&(e=navigator.connection.downlink,typeof e=="number")?e:5}var Wd=null,jd=null;function cl(e){return e.nodeType===9?e:e.ownerDocument}function n_(e){switch(e){case"http://www.w3.org/2000/svg":return 1;case"http://www.w3.org/1998/Math/MathML":return 2;default:return 0}}function i_(e,n){if(e===0)switch(n){case"svg":return 1;case"math":return 2;default:return 0}return e===1&&n==="foreignObject"?0:e}function a_(e,n,a,r){return a=cl(a).createElement(e),a[Tn]=r,a[On]=n,Fn(a,e,n),Be(a),a}function Yd(e,n){return e==="textarea"||e==="noscript"||typeof n.children=="string"||typeof n.children=="number"||typeof n.children=="bigint"||typeof n.dangerouslySetInnerHTML=="object"&&n.dangerouslySetInnerHTML!==null&&n.dangerouslySetInnerHTML.__html!=null}var Zd=null;function x1(){var e=window.event;return e&&e.type==="popstate"?e===Zd?!1:(Zd=e,!0):(Zd=null,!1)}var Kd=typeof setTimeout=="function"?setTimeout:void 0,S1=typeof clearTimeout=="function"?clearTimeout:void 0,s_=typeof Promise=="function"?Promise:void 0,r_=typeof requestAnimationFrame=="function"?requestAnimationFrame:Kd,y1=typeof queueMicrotask=="function"?queueMicrotask:typeof s_<"u"?function(e){return s_.resolve(null).then(e).catch(M1)}:Kd;function M1(e){setTimeout(function(){throw e})}function cs(e){return e==="head"}function o_(e,n){var a=n,r=0;do{var c=a.nextSibling;if(e.removeChild(a),c&&c.nodeType===8)if(a=c.data,a==="/$"||a==="/&"){if(r===0){e.removeChild(c),Kr(n);return}r--}else if(a==="$"||a==="$?"||a==="$~"||a==="$!"||a==="&")r++;else if(a==="html")ah(e.ownerDocument.documentElement);else if(a==="head"){a=e.ownerDocument.head,ah(a);for(var f=a.firstChild;f;){var _=f.nextSibling,C=f.nodeName;f[Ue]||C==="SCRIPT"||C==="STYLE"||C==="LINK"&&f.rel.toLowerCase()==="stylesheet"||a.removeChild(f),f=_}}else a==="body"&&ah(e.ownerDocument.body);a=c}while(a);Kr(n)}function l_(e,n){var a=e;e=0;do{var r=a.nextSibling;if(a.nodeType===1?n?(a._stashedDisplay=a.style.display,a.style.display="none"):(a.style.display=a._stashedDisplay||"",a.getAttribute("style")===""&&a.removeAttribute("style")):a.nodeType===3&&(n?(a._stashedText=a.nodeValue,a.nodeValue=""):a.nodeValue=a._stashedText||""),r&&r.nodeType===8)if(a=r.data,a==="/$"){if(e===0)break;e--}else a!=="$"&&a!=="$?"&&a!=="$~"&&a!=="$!"||e++;a=r}while(a)}function c_(e,n,a){if(n=CSS.escape(n)!==n?"r-"+btoa(n).replace(/=/g,""):n,e.style.viewTransitionName=n,a!=null&&(e.style.viewTransitionClass=a),a=getComputedStyle(e),a.display==="inline"){if(n=e.getClientRects(),n.length===1)var r=1;else for(var c=r=0;c<n.length;c++){var f=n[c];0<f.width&&0<f.height&&r++}r===1&&(e=e.style,e.display=n.length===1?"inline-block":"block",e.marginTop="-"+a.paddingTop,e.marginBottom="-"+a.paddingBottom)}}function u_(e,n){e=e.style,n=n.style;var a=n!=null?n.hasOwnProperty("viewTransitionName")?n.viewTransitionName:n.hasOwnProperty("view-transition-name")?n["view-transition-name"]:null:null;e.viewTransitionName=a==null||typeof a=="boolean"?"":(""+a).trim(),a=n!=null?n.hasOwnProperty("viewTransitionClass")?n.viewTransitionClass:n.hasOwnProperty("view-transition-class")?n["view-transition-class"]:null:null,e.viewTransitionClass=a==null||typeof a=="boolean"?"":(""+a).trim(),e.display==="inline-block"&&(n==null?e.display=e.margin="":(a=n.display,e.display=a==null||typeof a=="boolean"?"":a,a=n.margin,a!=null?e.margin=a:(a=n.hasOwnProperty("marginTop")?n.marginTop:n["margin-top"],e.marginTop=a==null||typeof a=="boolean"?"":a,n=n.hasOwnProperty("marginBottom")?n.marginBottom:n["margin-bottom"],e.marginBottom=n==null||typeof n=="boolean"?"":n)))}function E1(e,n,a){return a=a.ownerDocument.defaultView,{rect:e,abs:n.position==="absolute"||n.position==="fixed",clip:n.clipPath!=="none"||n.overflow!=="visible"||n.filter!=="none"||n.mask!=="none"||n.mask!=="none"||n.borderRadius!=="0px",view:0<=e.bottom&&0<=e.right&&e.top<=a.innerHeight&&e.left<=a.innerWidth}}function Qd(e){var n=e.getBoundingClientRect(),a=getComputedStyle(e);return E1(n,a,e)}function b1(e){return e.documentElement.clientHeight}function T1(e){this.addEventListener("load",e),this.addEventListener("error",e)}function A1(e,n,a,r,c,f,_,C,V){var $=n.nodeType===9?n:n.ownerDocument;try{var ce=$.startViewTransition({update:function(){var Q=$.defaultView,le=Q.navigation&&Q.navigation.transition,He=$.fonts.status;r();var Ze=[];if(He==="loaded"&&(b1($),$.fonts.status==="loading"&&Ze.push($.fonts.ready)),He=Ze.length,e!==null)for(var gt=e.suspenseyImages,J=0,j=0;j<gt.length;j++){var ae=gt[j];if(!ae.complete){var xe=ae.getBoundingClientRect();if(0<xe.bottom&&0<xe.right&&xe.top<Q.innerHeight&&xe.left<Q.innerWidth){if(J+=D_(ae),J>Kc){Ze.length=He;break}ae=new Promise(T1.bind(ae)),Ze.push(ae)}}}if(0<Ze.length)return Q=Promise.race([Promise.all(Ze),new Promise(function(We){return setTimeout(We,500)})]).then(c,c),(le?Promise.allSettled([le.finished,Q]):Q).then(f,f);if(c(),le)return le.finished.then(f,f);f()},types:a});$.__reactViewTransition=ce;var Se=[];return ce.ready.then(function(){for(var Q=$.documentElement.getAnimations({subtree:!0}),le=0;le<Q.length;le++){var He=Q[le],Ze=He.effect,gt=Ze.pseudoElement;if(gt!=null&&gt.startsWith("::view-transition")){Se.push(He),He=Ze.getKeyframes();for(var J=gt=void 0,j=!0,ae=0;ae<He.length;ae++){var xe=He[ae],We=xe.width;if(gt===void 0)gt=We;else if(gt!==We){j=!1;break}if(We=xe.height,J===void 0)J=We;else if(J!==We){j=!1;break}delete xe.width,delete xe.height,xe.transform==="none"&&delete xe.transform}j&&gt!==void 0&&J!==void 0&&(Ze.setKeyframes(He),j=getComputedStyle(Ze.target,Ze.pseudoElement),j.width!==gt||j.height!==J)&&(j=He[0],j.width=gt,j.height=J,j=He[He.length-1],j.width=gt,j.height=J,Ze.setKeyframes(He))}}_()},function(Q){$.__reactViewTransition===ce&&($.__reactViewTransition=null);try{if(typeof Q=="object"&&Q!==null)switch(Q.name){case"InvalidStateError":(Q.message==="View transition was skipped because document visibility state is hidden."||Q.message==="Skipping view transition because document visibility state has become hidden."||Q.message==="Skipping view transition because viewport size changed."||Q.message==="Transition was aborted because of invalid state")&&(Q=null)}Q!==null&&V(Q)}finally{r(),c(),_()}}),ce.finished.finally(function(){for(var Q=0;Q<Se.length;Q++)Se[Q].cancel();$.__reactViewTransition===ce&&($.__reactViewTransition=null),C()}),ce}catch{return r(),c(),_(),null}}function Ys(e,n){this._scope=document.documentElement,this._selector="::view-transition-"+e+"("+n+")"}Ys.prototype.animate=function(e,n){return n=typeof n=="number"?{duration:n}:m({},n),n.pseudoElement=this._selector,this._scope.animate(e,n)},Ys.prototype.getAnimations=function(){for(var e=this._scope,n=this._selector,a=e.getAnimations({subtree:!0}),r=[],c=0;c<a.length;c++){var f=a[c].effect;f!==null&&f.target===e&&f.pseudoElement===n&&r.push(a[c])}return r},Ys.prototype.getComputedStyle=function(){return getComputedStyle(this._scope,this._selector)};function f_(e){return{name:e,group:new Ys("group",e),imagePair:new Ys("image-pair",e),old:new Ys("old",e),new:new Ys("new",e)}}function vi(e){this._fragmentFiber=e,this._observers=this._eventListeners=null}vi.prototype.addEventListener=function(e,n,a){var r=null,c=null;if(!(a!=null&&typeof a!="boolean"&&(r=a.signal||null,r!==null&&r.aborted))){this._eventListeners===null&&(this._eventListeners=[]);var f=this._eventListeners;if(h_(f,e,n,a)===-1){var _=this,C=n;a!=null&&typeof a!="boolean"&&a.once===!0&&(C=function(V){_.removeEventListener(e,n,a),typeof n=="function"?n.call(this,V):n.handleEvent(V)}),r!==null&&(c=_.removeEventListener.bind(_,e,n,a),r.addEventListener("abort",c,{once:!0}),c=r.removeEventListener.bind(r,"abort",c)),r=Xr(a),f.push({type:e,listener:n,optionsOrUseCapture:a,attachedListener:C,cleanup:c}),v(this._fragmentFiber.child,!1,R1,e,C,r)}this._eventListeners=f}};function R1(e,n,a,r){return b(e).addEventListener(n,a,r),!1}vi.prototype.removeEventListener=function(e,n,a){var r=this._eventListeners;if(r!==null&&(n=h_(r,e,n,a),n!==-1)){var c=r[n];a=c.attachedListener;var f=c.cleanup;c=Xr(c.optionsOrUseCapture),v(this._fragmentFiber.child,!1,C1,e,a,c),r.splice(n,1),f!==null&&f()}};function C1(e,n,a,r){return b(e).removeEventListener(n,a,r),!1}function Xr(e){return e!=null&&typeof e!="boolean"&&(e.once===!0||e.signal instanceof AbortSignal)?{capture:e.capture,passive:e.passive}:e}function d_(e){return e==null?"c=0":typeof e=="boolean"?"c="+(e?"1":"0"):"c="+(e.capture?"1":"0")}function h_(e,n,a,r){if(e.length===0)return-1;r=d_(r);for(var c=0;c<e.length;c++){var f=e[c];if(f.type===n&&f.listener===a&&d_(f.optionsOrUseCapture)===r)return c}return-1}vi.prototype.dispatchEvent=function(e){var n=x(this._fragmentFiber);if(n===null)return!0;n=b(n);var a=this._eventListeners;if(a!==null&&0<a.length||!e.bubbles){var r=n.nodeType===9?n.createComment(""):document.createTextNode("");if(a)for(var c=0;c<a.length;c++){var f=a[c];r.addEventListener(f.type,f.attachedListener,Xr(f.optionsOrUseCapture))}if(n.appendChild(r),e=r.dispatchEvent(e),a)for(c=0;c<a.length;c++)f=a[c],r.removeEventListener(f.type,f.attachedListener,Xr(f.optionsOrUseCapture));return n.removeChild(r),e}return n.dispatchEvent(e)},vi.prototype.focus=function(e){v(this._fragmentFiber.child,!0,p_,e,void 0,void 0)};function p_(e,n){return e.tag===6?!1:(e=b(e),H1(e,n))}vi.prototype.focusLast=function(e){var n=[];v(this._fragmentFiber.child,!0,Jd,n,void 0,void 0);for(var a=n.length-1;0<=a&&!p_(n[a],e);a--);};function Jd(e,n){return n.push(e),!1}vi.prototype.blur=function(){var e=x(this._fragmentFiber);e!==null&&(e=b(e),e=cl(e).activeElement,e!==null&&v(this._fragmentFiber.child,!1,w1,e,void 0,void 0))};function w1(e,n){return e.tag===6?!1:(e=b(e),e===n||e.contains(n)?(n.blur(),!0):!1)}vi.prototype.observeUsing=function(e){this._observers===null&&(this._observers=new Set),this._observers.add(e),v(this._fragmentFiber.child,!1,N1,e,void 0,void 0)};function N1(e,n){return e.tag===6||(e=b(e),n.observe(e)),!1}vi.prototype.unobserveUsing=function(e){var n=this._observers;if(n!==null&&n.has(e)){n.delete(e),v(this._fragmentFiber.child,!1,D1,e,void 0,void 0);for(var a=n=0;a<Gi.length;a++){var r=Gi[a];r.fragmentInstance===this&&r.observer===e?e.unobserve(r.instance):Gi[n++]=r}Gi.length=n}};function D1(e,n){return e.tag===6||(e=b(e),n.unobserve(e)),!1}var Gi=[],$d=!1;function L1(e,n,a){Gi.push({fragmentInstance:e,observer:n,instance:a}),$d||($d=!0,G1(function(){$d=!1;var r=Gi;Gi=[];for(var c=0;c<r.length;c++){var f=r[c];f.observer.unobserve(f.instance)}}))}vi.prototype.getClientRects=function(){var e=[];return v(this._fragmentFiber.child,!1,U1,e,void 0,void 0),e};function U1(e,n){if(e.tag===6){e=e.stateNode;var a=e.ownerDocument.createRange();a.selectNodeContents(e),n.push.apply(n,a.getClientRects())}else e=b(e),n.push.apply(n,e.getClientRects());return!1}vi.prototype.getRootNode=function(e){var n=x(this._fragmentFiber);return n===null?this:b(n).getRootNode(e)},vi.prototype.compareDocumentPosition=function(e){var n=x(this._fragmentFiber);if(n===null)return Node.DOCUMENT_POSITION_DISCONNECTED;var a=[];v(this._fragmentFiber.child,!1,Jd,a,void 0,void 0);var r=b(n);if(a.length===0){if(a=r,M(this._fragmentFiber)){e:{for(n=this._fragmentFiber.return;n!==null;){if(n.tag===4){n=n.stateNode.containerInfo;break e}if(n.tag===3||n.tag===5||n.tag===27)break;n=n.return}n=null}n!=null&&(a=n)}n=this._fragmentFiber;var c=r=a.compareDocumentPosition(e);return a===e?c=Node.DOCUMENT_POSITION_CONTAINS:r&Node.DOCUMENT_POSITION_CONTAINED_BY&&(a=T(n)[1],a===null?c=Node.DOCUMENT_POSITION_PRECEDING:(e=b(a).compareDocumentPosition(e),c=e===0||e&Node.DOCUMENT_POSITION_FOLLOWING?Node.DOCUMENT_POSITION_FOLLOWING:Node.DOCUMENT_POSITION_PRECEDING)),c|=Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC}n=b(a[0]),c=b(a[a.length-1]);var f=M(this._fragmentFiber)?n.parentElement:r;if(f==null)return Node.DOCUMENT_POSITION_DISCONNECTED;r=f.compareDocumentPosition(n)&Node.DOCUMENT_POSITION_CONTAINED_BY,f=f.compareDocumentPosition(c)&Node.DOCUMENT_POSITION_CONTAINED_BY;var _=n.compareDocumentPosition(e),C=c.compareDocumentPosition(e),V=_&Node.DOCUMENT_POSITION_CONTAINED_BY||C&Node.DOCUMENT_POSITION_CONTAINED_BY;return C=r&&f&&_&Node.DOCUMENT_POSITION_FOLLOWING&&C&Node.DOCUMENT_POSITION_PRECEDING,n=r&&n===e||f&&c===e||V||C?Node.DOCUMENT_POSITION_CONTAINED_BY:!r&&n===e||!f&&c===e?Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC:_,n&Node.DOCUMENT_POSITION_DISCONNECTED||n&Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC||O1(n,this._fragmentFiber,a[0],a[a.length-1],e)?n:Node.DOCUMENT_POSITION_IMPLEMENTATION_SPECIFIC};function O1(e,n,a,r,c){var f=Fe(c);if(e&Node.DOCUMENT_POSITION_CONTAINED_BY){if(a=!!f)e:{for(;f!==null;){if(f.tag===7&&(f===n||f.alternate===n)){a=!0;break e}f=f.return}a=!1}return a}if(e&Node.DOCUMENT_POSITION_CONTAINS){if(f===null)return f=c.ownerDocument,c===f||c===f.documentElement||c===f.body;e:{for(f=n,n=x(n);f!==null;){if(!(f.tag!==5&&f.tag!==3&&f.tag!==27||f!==n&&f.alternate!==n)){f=!0;break e}f=f.return}f=!1}return f}return e&Node.DOCUMENT_POSITION_PRECEDING?((n=!!f)&&!(n=f===a)&&(n=O(a,f,F),n===null?n=!1:(v(n,!0,I,f,a),f=E,E=null,n=f!==null)),n):e&Node.DOCUMENT_POSITION_FOLLOWING?((n=!!f)&&!(n=f===r)&&(n=O(r,f,F),n===null?n=!1:(v(n,!0,L,f,r),f=E,N=E=null,n=f!==null)),n):!1}function m_(e,n){var a=e.ownerDocument.createRange();a.selectNodeContents(e),e=a.getBoundingClientRect(),window.scrollTo(window.scrollX+e.left,n?window.scrollY+e.top:window.scrollY+e.bottom-window.innerHeight)}vi.prototype.scrollIntoView=function(e){if(typeof e=="object")throw Error(s(566));var n=[];v(this._fragmentFiber.child,!1,Jd,n,void 0,void 0);var a=e!==!1;if(n.length===0){var r=T(this._fragmentFiber);if(r=a?r[1]||r[0]||x(this._fragmentFiber):r[0]||r[1],r===null)return;if(r.tag===6){e=b(r),m_(e,a);return}if(r=b(r),r.nodeType!==9){if(r.nodeType===11){a="host"in r?r.host:null,a!==null&&a.scrollIntoView(e);return}r.scrollIntoView(e)}}for(r=a?n.length-1:0;r!==(a?-1:n.length);){var c=n[r];c.tag===6?(c=b(c),m_(c,a)):b(c).scrollIntoView(e),r+=a?-1:1}};function P1(e,n){return e=b(e),g_(e,n),!1}function g_(e,n){e.reactFragments==null&&(e.reactFragments=new Set),e.reactFragments.add(n)}function v_(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.addEventListener(c.type,c.attachedListener,Xr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){for(var _=0,C=0;C<Gi.length;C++){var V=Gi[C];(V.fragmentInstance!==n||V.observer!==f||V.instance!==e)&&(Gi[_++]=V)}Gi.length=_,f.observe(e)}),g_(e,n))}function I1(e,n){var a=n._eventListeners;if(a!==null)for(var r=0;r<a.length;r++){var c=a[r];e.removeEventListener(c.type,c.attachedListener,Xr(c.optionsOrUseCapture))}e.nodeType!==3&&(a=n._observers,a!==null&&a.forEach(function(f){typeof f.rootMargin=="string"?L1(n,f,e):f.unobserve(e)}),e.reactFragments!=null&&e.reactFragments.delete(n))}function eh(e){var n=e.firstChild;for(n&&n.nodeType===10&&(n=n.nextSibling);n;){var a=n;switch(n=n.nextSibling,a.nodeName){case"HTML":case"HEAD":case"BODY":eh(a),Oe(a);continue;case"SCRIPT":case"STYLE":continue;case"LINK":if(a.rel.toLowerCase()==="stylesheet")continue}e.removeChild(a)}}function B1(e,n,a,r){for(;e.nodeType===1;){var c=a;if(e.nodeName.toLowerCase()!==n.toLowerCase()){if(!r&&(e.nodeName!=="INPUT"||e.type!=="hidden"))break}else if(r){if(!e[Ue])switch(n){case"meta":if(!e.hasAttribute("itemprop"))break;return e;case"link":if(f=e.getAttribute("rel"),f==="stylesheet"&&e.hasAttribute("data-precedence"))break;if(f!==c.rel||e.getAttribute("href")!==(c.href==null||c.href===""?null:c.href)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin)||e.getAttribute("title")!==(c.title==null?null:c.title))break;return e;case"style":if(e.hasAttribute("data-precedence"))break;return e;case"script":if(f=e.getAttribute("src"),(f!==(c.src==null?null:c.src)||e.getAttribute("type")!==(c.type==null?null:c.type)||e.getAttribute("crossorigin")!==(c.crossOrigin==null?null:c.crossOrigin))&&f&&e.hasAttribute("async")&&!e.hasAttribute("itemprop"))break;return e;default:return e}}else if(n==="input"&&e.type==="hidden"){var f=c.name==null?null:""+c.name;if(c.type==="hidden"&&e.getAttribute("name")===f)return e}else return e;if(e=Ni(e.nextSibling),e===null)break}return null}function z1(e,n,a){if(n==="")return null;for(;e.nodeType!==3;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!a||(e=Ni(e.nextSibling),e===null))return null;return e}function __(e,n){for(;e.nodeType!==8;)if((e.nodeType!==1||e.nodeName!=="INPUT"||e.type!=="hidden")&&!n||(e=Ni(e.nextSibling),e===null))return null;return e}function th(e){return e.data==="$?"||e.data==="$~"}function nh(e){return e.data==="$!"||e.data==="$?"&&e.ownerDocument.readyState!=="loading"}function F1(e,n){var a=e.ownerDocument;if(e.data==="$~")e._reactRetry=n;else if(e.data!=="$?"||a.readyState!=="loading")n();else{var r=function(){n(),a.removeEventListener("DOMContentLoaded",r)};a.addEventListener("DOMContentLoaded",r),e._reactRetry=r}}function Ni(e){for(;e!=null;e=e.nextSibling){var n=e.nodeType;if(n===1||n===3)break;if(n===8){if(n=e.data,n==="$"||n==="$!"||n==="$?"||n==="$~"||n==="&"||n==="F!"||n==="F")break;if(n==="/$"||n==="/&")return null}}return e}var ih=null;function x_(e){e=e.nextSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="/$"||a==="/&"){if(n===0)return Ni(e.nextSibling);n--}else a!=="$"&&a!=="$!"&&a!=="$?"&&a!=="$~"&&a!=="&"||n++}e=e.nextSibling}return null}function S_(e){e=e.previousSibling;for(var n=0;e;){if(e.nodeType===8){var a=e.data;if(a==="$"||a==="$!"||a==="$?"||a==="$~"||a==="&"){if(n===0)return e;n--}else a!=="/$"&&a!=="/&"||n++}e=e.previousSibling}return null}function H1(e,n){function a(){r=!0}if(e.ownerDocument.activeElement===e)return!0;var r=!1;try{e.ownerDocument.addEventListener("focus",a,!0),(e.focus||HTMLElement.prototype.focus).call(e,n)}finally{e.ownerDocument.removeEventListener("focus",a,!0)}return r}function G1(e){r_(function(){r_(function(n){return e(n)})})}function y_(e,n,a){switch(n=cl(a),e){case"html":if(e=n.documentElement,!e)throw Error(s(452));return e;case"head":if(e=n.head,!e)throw Error(s(453));return e;case"body":if(e=n.body,!e)throw Error(s(454));return e;default:throw Error(s(451))}}function M_(e,n,a){for(var r in a){var c=a[r];a.hasOwnProperty(r)&&c!=null&&qt(e,n,r,null,g1,c)}a.dangerouslySetInnerHTML!=null&&(e.textContent=""),e.onclick===ji&&(e.onclick=null),Oe(e)}function ah(e){for(var n=e.attributes;n.length;)e.removeAttributeNode(n[0]);Oe(e)}var Di=new Map,E_=new Set;function ul(e){if(typeof e.getRootNode=="function"){var n=e.getRootNode();if(n.nodeType===9||n.nodeType===11)return n}return e.nodeType===9?e:e.ownerDocument}var Ra=ze.d;ze.d={f:V1,r:k1,D:X1,C:q1,L:W1,m:j1,X:Z1,S:Y1,M:K1};function V1(){var e=Ra.f(),n=Gc();return e||n}function k1(e){var n=je(e);n!==null&&n.tag===5&&n.type==="form"?T0(n):Ra.r(e)}var qr=typeof document>"u"?null:document;function b_(e,n,a){var r=qr;if(r&&typeof n=="string"&&n){var c=Ei(n);c='link[rel="'+e+'"][href="'+c+'"]',typeof a=="string"&&(c+='[crossorigin="'+a+'"]'),E_.has(c)||(E_.add(c),e={rel:e,crossOrigin:a,href:n},r.querySelector(c)===null&&(n=r.createElement("link"),Fn(n,"link",e),Be(n),r.head.appendChild(n)))}}function X1(e){Ra.D(e),b_("dns-prefetch",e,null)}function q1(e,n){Ra.C(e,n),b_("preconnect",e,n)}function W1(e,n,a){Ra.L(e,n,a);var r=qr;if(r&&e&&n){var c='link[rel="preload"][as="'+Ei(n)+'"]';n==="image"&&a&&a.imageSrcSet?(c+='[imagesrcset="'+Ei(a.imageSrcSet)+'"]',typeof a.imageSizes=="string"&&(c+='[imagesizes="'+Ei(a.imageSizes)+'"]')):c+='[href="'+Ei(e)+'"]';var f=c;switch(n){case"style":f=Wr(e);break;case"script":f=jr(e)}if(!(Di.has(f)||(e=m({rel:"preload",href:n==="image"&&a&&a.imageSrcSet?void 0:e,as:n},a),Di.set(f,e),r.querySelector(c)!==null||n==="style"&&r.querySelector(fl(f))||n==="script"&&r.querySelector(dl(f))))){var _=r.createElement("link");Fn(_,"link",e),n==="style"&&(_[Xe]=!0,_.onload=_.onerror=function(){_t(_)}),Be(_),r.head.appendChild(_)}}}function j1(e,n){Ra.m(e,n);var a=qr;if(a&&e){var r=n&&typeof n.as=="string"?n.as:"script",c='link[rel="modulepreload"][as="'+Ei(r)+'"][href="'+Ei(e)+'"]',f=c;switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":f=jr(e)}if(!Di.has(f)&&(e=m({rel:"modulepreload",href:e},n),Di.set(f,e),a.querySelector(c)===null)){switch(r){case"audioworklet":case"paintworklet":case"serviceworker":case"sharedworker":case"worker":case"script":if(a.querySelector(dl(f)))return}r=a.createElement("link"),Fn(r,"link",e),Be(r),a.head.appendChild(r)}}}function Y1(e,n,a){Ra.S(e,n,a);var r=qr;if(r&&e){var c=ht(r).hoistableStyles,f=Wr(e);n=n||"default";var _=c.get(f);if(!_){var C={loading:0,preload:null};if(_=r.querySelector(fl(f)))C.loading=5;else{e=m({rel:"stylesheet",href:e,"data-precedence":n},a),(a=Di.get(f))&&sh(e,a);var V=_=r.createElement("link");Be(V),Fn(V,"link",e),V._p=new Promise(function($,ce){V.onload=$,V.onerror=ce}),V.addEventListener("load",function(){C.loading|=1}),V.addEventListener("error",function(){C.loading|=2}),C.loading|=4,Yc(_,n,r)}_={type:"stylesheet",instance:_,count:1,state:C},c.set(f,_)}}}function Z1(e,n){Ra.X(e,n);var a=qr;if(a&&e){var r=ht(a).hoistableScripts,c=jr(e),f=r.get(c);f||(f=a.querySelector(dl(c)),f||(e=m({src:e,async:!0},n),(n=Di.get(c))&&rh(e,n),f=a.createElement("script"),Be(f),Fn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function K1(e,n){Ra.M(e,n);var a=qr;if(a&&e){var r=ht(a).hoistableScripts,c=jr(e),f=r.get(c);f||(f=a.querySelector(dl(c)),f||(e=m({src:e,async:!0,type:"module"},n),(n=Di.get(c))&&rh(e,n),f=a.createElement("script"),Be(f),Fn(f,"link",e),a.head.appendChild(f)),f={type:"script",instance:f,count:1,state:null},r.set(c,f))}}function T_(e,n,a,r){var c=(c=jt.current)?ul(c):null;if(!c)throw Error(s(446));switch(e){case"meta":case"title":return null;case"style":return typeof a.precedence=="string"&&typeof a.href=="string"?(a=Wr(a.href),n=ht(c).hoistableStyles,r=n.get(a),r||(r={type:"style",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};case"link":if(a.rel==="stylesheet"&&typeof a.href=="string"&&typeof a.precedence=="string"){e=Wr(a.href);var f=ht(c).hoistableStyles,_=f.get(e);if(_||(c=c.ownerDocument||c,_={type:"stylesheet",instance:null,count:0,state:{loading:0,preload:null}},f.set(e,_),(f=c.querySelector(fl(e)))?f._p||(_.instance=f,_.state.loading=5):(f=Di.get(e),f||(f={rel:"preload",as:"style",href:a.href,crossOrigin:a.crossOrigin,integrity:a.integrity,media:a.media,hrefLang:a.hrefLang,referrerPolicy:a.referrerPolicy},Di.set(e,f)),Q1(c,e,f,_.state))),n&&r===null)throw Error(s(528,""));return _}if(n&&r!==null)throw Error(s(529,""));return null;case"script":return n=a.async,a=a.src,typeof a=="string"&&n&&typeof n!="function"&&typeof n!="symbol"?(a=jr(a),n=ht(c).hoistableScripts,r=n.get(a),r||(r={type:"script",instance:null,count:0,state:null},n.set(a,r)),r):{type:"void",instance:null,count:0,state:null};default:throw Error(s(444,e))}}function Wr(e){return'href="'+Ei(e)+'"'}function fl(e){return'link[rel="stylesheet"]['+e+"]"}function A_(e){return m({},e,{"data-precedence":e.precedence,precedence:null})}function Q1(e,n,a,r){if(n=e.querySelector('link[rel="preload"][as="style"]['+n+"]")){if(n[Xe]!==!0){r.loading=1;return}}else n=e.createElement("link"),n[Xe]=!0,n.onload=n.onerror=_t.bind(null,n),Fn(n,"link",a),Be(n),e.head.appendChild(n);r.preload=n,n.addEventListener("load",function(){return r.loading|=1}),n.addEventListener("error",function(){return r.loading|=2})}function jr(e){return'[src="'+Ei(e)+'"]'}function dl(e){return"script[async]"+e}function R_(e,n,a){if(n.count++,n.instance===null)switch(n.type){case"style":var r=e.querySelector('style[data-href~="'+Ei(a.href)+'"]');if(r)return n.instance=r,Be(r),r;var c=m({},a,{"data-href":a.href,"data-precedence":a.precedence,href:null,precedence:null});return r=(e.ownerDocument||e).createElement("style"),Be(r),Fn(r,"style",c),Yc(r,a.precedence,e),n.instance=r;case"stylesheet":c=Wr(a.href);var f=e.querySelector(fl(c));if(f)return n.state.loading|=4,n.instance=f,Be(f),f;r=A_(a),(c=Di.get(c))&&sh(r,c),f=(e.ownerDocument||e).createElement("link"),Be(f);var _=f;return _._p=new Promise(function(C,V){_.onload=C,_.onerror=V}),Fn(f,"link",r),n.state.loading|=4,Yc(f,a.precedence,e),n.instance=f;case"script":return f=jr(a.src),(c=e.querySelector(dl(f)))?(n.instance=c,Be(c),c):(r=a,(c=Di.get(f))&&(r=m({},a),rh(r,c)),e=e.ownerDocument||e,c=e.createElement("script"),Be(c),Fn(c,"link",r),e.head.appendChild(c),n.instance=c);case"void":return null;default:throw Error(s(443,n.type))}else n.type==="stylesheet"&&(n.state.loading&4)===0&&(r=n.instance,n.state.loading|=4,Yc(r,a.precedence,e));return n.instance}function Yc(e,n,a){for(var r=a.querySelectorAll('link[rel="stylesheet"][data-precedence],style[data-precedence]'),c=r.length?r[r.length-1]:null,f=c,_=0;_<r.length;_++){var C=r[_];if(C.dataset.precedence===n)f=C;else if(f!==c)break}f?f.parentNode.insertBefore(e,f.nextSibling):(n=a.nodeType===9?a.head:a,n.insertBefore(e,n.firstChild))}function sh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.title==null&&(e.title=n.title)}function rh(e,n){e.crossOrigin==null&&(e.crossOrigin=n.crossOrigin),e.referrerPolicy==null&&(e.referrerPolicy=n.referrerPolicy),e.integrity==null&&(e.integrity=n.integrity)}var Zc=null;function C_(e,n,a){if(Zc===null){var r=new Map,c=Zc=new Map;c.set(a,r)}else c=Zc,r=c.get(a),r||(r=new Map,c.set(a,r));if(r.has(e))return r;for(r.set(e,null),a=a.getElementsByTagName(e),c=0;c<a.length;c++){var f=a[c];if(!(f[Ue]||f[Tn]||e==="link"&&f.getAttribute("rel")==="stylesheet")&&f.namespaceURI!=="http://www.w3.org/2000/svg"){var _=f.getAttribute(n)||"";_=e+_;var C=r.get(_);C?C.push(f):r.set(_,[f])}}return r}function oh(e,n,a){e=e.ownerDocument||e,e.head.insertBefore(a,n==="title"?e.querySelector("head > title"):null)}function J1(e,n,a){if(a===1||n.itemProp!=null)return!1;switch(e){case"meta":case"title":return!0;case"style":if(typeof n.precedence!="string"||typeof n.href!="string"||n.href==="")break;return!0;case"link":if(typeof n.rel!="string"||typeof n.href!="string"||n.href===""||n.onLoad||n.onError)break;switch(n.rel){case"stylesheet":return e=n.disabled,typeof n.precedence=="string"&&e==null;default:return!0}case"script":if(n.async&&typeof n.async!="function"&&typeof n.async!="symbol"&&!n.onLoad&&!n.onError&&n.src&&typeof n.src=="string")return!0}return!1}function w_(e,n){return e==="img"&&n.src!=null&&n.src!==""&&n.onLoad==null&&n.loading!=="lazy"}function N_(e){return!(e.type==="stylesheet"&&(e.state.loading&3)===0)}function D_(e){return(e.width||100)*(e.height||100)*(typeof devicePixelRatio=="number"?devicePixelRatio:1)*.25}function L_(e,n){typeof n.decode=="function"&&(e.imgCount++,n.complete||(e.imgBytes+=D_(n),e.suspenseyImages.push(n)),e=tE.bind(e),n.decode().then(e,e))}function $1(e,n,a,r){if(a.type==="stylesheet"&&(typeof r.media!="string"||matchMedia(r.media).matches!==!1)&&(a.state.loading&4)===0){if(a.instance===null){var c=Wr(r.href),f=n.querySelector(fl(c));if(f){n=f._p,n!==null&&typeof n=="object"&&typeof n.then=="function"&&(e.count++,e=hl.bind(e),n.then(e,e)),a.state.loading|=4,a.instance=f,Be(f);return}f=n.ownerDocument||n,r=A_(r),(c=Di.get(c))&&sh(r,c),f=f.createElement("link"),Be(f);var _=f;_._p=new Promise(function(C,V){_.onload=C,_.onerror=V}),Fn(f,"link",r),a.instance=f}e.stylesheets===null&&(e.stylesheets=new Map),e.stylesheets.set(a,n),(n=a.state.preload)&&(a.state.loading&3)===0&&(e.count++,a=hl.bind(e),n.addEventListener("load",a),n.addEventListener("error",a))}}var Kc=0;function eE(e,n){return e.stylesheets&&e.count===0&&Jc(e,e.stylesheets),0<e.count||0<e.imgCount?function(a){var r=setTimeout(function(){if(e.stylesheets&&Jc(e,e.stylesheets),e.unsuspend){var f=e.unsuspend;e.unsuspend=null,f()}},6e4+n);0<e.imgBytes&&Kc===0&&(Kc=62500*_1());var c=setTimeout(function(){if(e.waitingForImages=!1,e.count===0&&(e.stylesheets&&Jc(e,e.stylesheets),e.unsuspend)){var f=e.unsuspend;e.unsuspend=null,f()}},(e.imgBytes>Kc?50:800)+n);return e.unsuspend=a,function(){e.unsuspend=null,clearTimeout(r),clearTimeout(c)}}:null}function U_(e){if(e.count===0&&(e.imgCount===0||!e.waitingForImages)){if(e.stylesheets)Jc(e,e.stylesheets);else if(e.unsuspend){var n=e.unsuspend;e.unsuspend=null,n()}}}function hl(){this.count--,U_(this)}function tE(){this.imgCount--,U_(this)}var Qc=null;function Jc(e,n){e.stylesheets=null,e.unsuspend!==null&&(e.count++,Qc=new Map,n.forEach(nE,e),Qc=null,hl.call(e))}function nE(e,n){if(!(n.state.loading&4)){var a=Qc.get(e);if(a)var r=a.get(null);else{a=new Map,Qc.set(e,a);for(var c=e.querySelectorAll("link[data-precedence],style[data-precedence]"),f=0;f<c.length;f++){var _=c[f];(_.nodeName==="LINK"||_.getAttribute("media")!=="not all")&&(a.set(_.dataset.precedence,_),r=_)}r&&a.set(null,r)}c=n.instance,_=c.getAttribute("data-precedence"),f=a.get(_)||r,f===r&&a.set(null,c),a.set(_,c),this.count++,r=hl.bind(this),c.addEventListener("load",r),c.addEventListener("error",r),f?f.parentNode.insertBefore(c,f.nextSibling):(e=e.nodeType===9?e.head:e,e.insertBefore(c,e.firstChild)),n.state.loading|=4}}var Yr={$$typeof:te,Provider:null,Consumer:null,_currentValue:at,_currentValue2:at,_threadCount:0};function iE(e,n,a,r,c,f,_,C,V){this.tag=1,this.containerInfo=e,this.pingCache=this.current=this.pendingChildren=null,this.timeoutHandle=-1,this.callbackNode=this.next=this.pendingContext=this.context=this.cancelPendingCommit=null,this.callbackPriority=0,this.expirationTimes=cr(-1),this.entangledLanes=this.shellSuspendCounter=this.errorRecoveryDisabledLanes=this.expiredLanes=this.warmLanes=this.pingedLanes=this.suspendedLanes=this.pendingLanes=0,this.entanglements=cr(0),this.hiddenUpdates=cr(null),this.identifierPrefix=r,this.onUncaughtError=c,this.onCaughtError=f,this.onRecoverableError=_,this.pooledCache=null,this.pooledCacheLanes=0,this.formState=V,this.transitionTypes=null,this.incompleteTransitions=new Map}function O_(e,n,a,r,c,f,_,C,V,$,ce,Se){return e=new iE(e,n,a,_,V,$,ce,Se,C),n=1,f===!0&&(n|=24),f=ni(3,null,null,n),e.current=f,f.stateNode=e,n=Mf(),n.refCount++,e.pooledCache=n,n.refCount++,f.memoizedState={element:r,isDehydrated:a,cache:n},Af(f),e}function P_(e){return e?(e=Sr,e):Sr}function I_(e,n,a,r,c,f){c=P_(c),r.context===null?r.context=c:r.pendingContext=c,r=Qa(n),r.payload={element:a},f=f===void 0?null:f,f!==null&&(r.callback=f),a=Ja(e,r,n),a!==null&&(ri(a,e,n),Xo(a,e,n))}function B_(e,n){if(e=e.memoizedState,e!==null&&e.dehydrated!==null){var a=e.retryLane;e.retryLane=a!==0&&a<n?a:n}}function lh(e,n){B_(e,n),(e=e.alternate)&&B_(e,n)}function z_(e){if(e.tag===13||e.tag===31){var n=Ds(e,67108864);n!==null&&ri(n,e,67108864),lh(e,67108864)}}function F_(e){if(e.tag===13||e.tag===31){var n=gi();n=Ro(n);var a=Ds(e,n);a!==null&&ri(a,e,n),lh(e,n)}}var Zr=!0;function aE(e,n,a,r){var c=Te.T;Te.T=null;var f=ze.p;try{ze.p=2,ch(e,n,a,r)}finally{ze.p=f,Te.T=c}}function sE(e,n,a,r){var c=Te.T;Te.T=null;var f=ze.p;try{ze.p=8,ch(e,n,a,r)}finally{ze.p=f,Te.T=c}}function ch(e,n,a,r){if(Zr){var c=uh(r);if(c===null)Xd(e,n,r,$c,a),G_(e,r);else if(oE(c,e,n,a,r))r.stopPropagation();else if(G_(e,r),n&4&&-1<rE.indexOf(e)){for(;c!==null;){var f=je(c);if(f!==null)switch(f.tag){case 3:if(f=f.stateNode,f.current.memoizedState.isDehydrated){var _=Oi(f.pendingLanes);if(_!==0){var C=f;for(C.pendingLanes|=2,C.entangledLanes|=2;_;){var V=1<<31-qe(_);C.entanglements[1]|=V,_&=~V}ia(f),(Ht&6)===0&&(zc=pe()+500,rl(0))}}break;case 31:case 13:C=Ds(f,2),C!==null&&ri(C,f,2),Gc(),lh(f,2)}if(f=uh(r),f===null&&Xd(e,n,r,$c,a),f===c)break;c=f}c!==null&&r.stopPropagation()}else Xd(e,n,r,null,a)}}function uh(e){return e=Yu(e),fh(e)}var $c=null;function fh(e){if($c=null,e=Fe(e),e!==null){var n=u(e);if(n===null)e=null;else{var a=n.tag;if(a===13){if(e=d(n),e!==null)return e;e=null}else if(a===31){if(e=h(n),e!==null)return e;e=null}else if(a===3){if(n.stateNode.current.memoizedState.isDehydrated)return n.tag===3?n.stateNode.containerInfo:null;e=null}else n!==e&&(e=null)}}return $c=e,null}function H_(e){switch(e){case"beforetoggle":case"cancel":case"click":case"close":case"contextmenu":case"copy":case"cut":case"auxclick":case"dblclick":case"dragend":case"dragstart":case"drop":case"focusin":case"focusout":case"input":case"invalid":case"keydown":case"keypress":case"keyup":case"mousedown":case"mouseup":case"paste":case"pause":case"play":case"pointercancel":case"pointerdown":case"pointerup":case"ratechange":case"reset":case"seeked":case"submit":case"toggle":case"touchcancel":case"touchend":case"touchstart":case"volumechange":case"change":case"selectionchange":case"textInput":case"compositionstart":case"compositionend":case"compositionupdate":case"beforeblur":case"afterblur":case"beforeinput":case"blur":case"fullscreenchange":case"fullscreenerror":case"focus":case"hashchange":case"popstate":case"select":case"selectstart":return 2;case"drag":case"dragenter":case"dragexit":case"dragleave":case"dragover":case"mousemove":case"mouseout":case"mouseover":case"pointermove":case"pointerout":case"pointerover":case"resize":case"scroll":case"touchmove":case"wheel":case"mouseenter":case"mouseleave":case"pointerenter":case"pointerleave":return 8;case"message":switch(me()){case Ne:return 2;case k:return 8;case ge:case ie:return 32;case be:return 268435456;default:return 32}default:return 32}}var dh=!1,us=null,fs=null,ds=null,pl=new Map,ml=new Map,hs=[],rE="mousedown mouseup touchcancel touchend touchstart auxclick dblclick pointercancel pointerdown pointerup dragend dragstart drop compositionend compositionstart keydown keypress keyup input textInput copy cut paste click change contextmenu reset".split(" ");function G_(e,n){switch(e){case"focusin":case"focusout":us=null;break;case"dragenter":case"dragleave":fs=null;break;case"mouseover":case"mouseout":ds=null;break;case"pointerover":case"pointerout":pl.delete(n.pointerId);break;case"gotpointercapture":case"lostpointercapture":ml.delete(n.pointerId)}}function gl(e,n,a,r,c,f){return e===null||e.nativeEvent!==f?(e={blockedOn:n,domEventName:a,eventSystemFlags:r,nativeEvent:f,targetContainers:[c]},n!==null&&(n=je(n),n!==null&&z_(n)),e):(e.eventSystemFlags|=r,n=e.targetContainers,c!==null&&n.indexOf(c)===-1&&n.push(c),e)}function oE(e,n,a,r,c){switch(n){case"focusin":return us=gl(us,e,n,a,r,c),!0;case"dragenter":return fs=gl(fs,e,n,a,r,c),!0;case"mouseover":return ds=gl(ds,e,n,a,r,c),!0;case"pointerover":var f=c.pointerId;return pl.set(f,gl(pl.get(f)||null,e,n,a,r,c)),!0;case"gotpointercapture":return f=c.pointerId,ml.set(f,gl(ml.get(f)||null,e,n,a,r,c)),!0}return!1}function V_(e){var n=Fe(e.target);if(n!==null){var a=u(n);if(a!==null){if(n=a.tag,n===13){if(n=d(a),n!==null){e.blockedOn=n,Fl(e.priority,function(){F_(a)});return}}else if(n===31){if(n=h(a),n!==null){e.blockedOn=n,Fl(e.priority,function(){F_(a)});return}}else if(n===3&&a.stateNode.current.memoizedState.isDehydrated){e.blockedOn=a.tag===3?a.stateNode.containerInfo:null;return}}}e.blockedOn=null}function eu(e){if(e.blockedOn!==null)return!1;for(var n=e.targetContainers;0<n.length;){var a=uh(e.nativeEvent);if(a===null){a=e.nativeEvent;var r=new a.constructor(a.type,a);ju=r,a.target.dispatchEvent(r),ju=null}else return n=je(a),n!==null&&z_(n),e.blockedOn=a,!1;n.shift()}return!0}function k_(e,n,a){eu(e)&&a.delete(n)}function lE(){dh=!1,us!==null&&eu(us)&&(us=null),fs!==null&&eu(fs)&&(fs=null),ds!==null&&eu(ds)&&(ds=null),pl.forEach(k_),ml.forEach(k_)}function tu(e,n){e.blockedOn===n&&(e.blockedOn=null,dh||(dh=!0,o.unstable_scheduleCallback(o.unstable_NormalPriority,lE)))}var nu=null;function X_(e){nu!==e&&(nu=e,o.unstable_scheduleCallback(o.unstable_NormalPriority,function(){nu===e&&(nu=null);for(var n=0;n<e.length;n+=3){var a=e[n],r=e[n+1],c=e[n+2];if(typeof r!="function"){if(fh(r||a)===null)continue;break}var f=je(a);f!==null&&(e.splice(n,3),n-=3,jf(f,{pending:!0,data:c,method:a.method,action:r},r,c))}}))}function Kr(e){function n(V){return tu(V,e)}us!==null&&tu(us,e),fs!==null&&tu(fs,e),ds!==null&&tu(ds,e),pl.forEach(n),ml.forEach(n);for(var a=0;a<hs.length;a++){var r=hs[a];r.blockedOn===e&&(r.blockedOn=null)}for(;0<hs.length&&(a=hs[0],a.blockedOn===null);)V_(a),a.blockedOn===null&&hs.shift();if(a=(e.ownerDocument||e).$$reactFormReplay,a!=null)for(r=0;r<a.length;r+=3){var c=a[r],f=a[r+1],_=c[On]||null;if(typeof f=="function")_||X_(a);else if(_){var C=null;if(f&&f.hasAttribute("formAction")){if(c=f,_=f[On]||null)C=_.formAction;else if(fh(c)!==null)continue}else C=_.action;typeof C=="function"?a[r+1]=C:(a.splice(r,3),r-=3),X_(a)}}}function q_(){function e(f){f.canIntercept&&f.info==="react-transition"&&f.intercept({handler:function(){return new Promise(function(_){return c=_})},focusReset:"manual",scroll:"manual"})}function n(){c!==null&&(c(),c=null),r||setTimeout(a,20)}function a(){if(!r&&!navigation.transition){var f=navigation.currentEntry;f&&f.url!=null&&navigation.navigate(f.url,{state:f.getState(),info:"react-transition",history:"replace"})}}if(typeof navigation=="object"){var r=!1,c=null;return navigation.addEventListener("navigate",e),navigation.addEventListener("navigatesuccess",n),navigation.addEventListener("navigateerror",n),setTimeout(a,100),function(){r=!0,navigation.removeEventListener("navigate",e),navigation.removeEventListener("navigatesuccess",n),navigation.removeEventListener("navigateerror",n),c!==null&&(c(),c=null)}}}function hh(e){this._internalRoot=e}iu.prototype.render=hh.prototype.render=function(e){var n=this._internalRoot;if(n===null)throw Error(s(409));var a=n.current,r=gi();I_(a,r,e,n,null,null)},iu.prototype.unmount=hh.prototype.unmount=function(){var e=this._internalRoot;if(e!==null){this._internalRoot=null;var n=e.containerInfo;I_(e.current,2,null,e,null,null),Gc(),n[w]=null}};function iu(e){this._internalRoot=e}iu.prototype.unstable_scheduleHydration=function(e){if(e){var n=Co();e={blockedOn:null,target:e,priority:n};for(var a=0;a<hs.length&&n!==0&&n<hs[a].priority;a++);hs.splice(a,0,e),a===0&&V_(e)}};var W_=t.version;if(W_!=="19.3.1")throw Error(s(527,W_,"19.3.1"));ze.findDOMNode=function(e){var n=e._reactInternals;if(n===void 0)throw typeof e.render=="function"?Error(s(188)):(e=Object.keys(e).join(","),Error(s(268,e)));return e=g(n),e=e!==null?S(e):null,e=e===null?null:e.stateNode,e};var cE={bundleType:0,version:"19.3.1",rendererPackageName:"react-dom",currentDispatcherRef:Te,reconcilerVersion:"19.3.1"};if(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__<"u"){var au=__REACT_DEVTOOLS_GLOBAL_HOOK__;if(!au.isDisabled&&au.supportsFiber)try{Ke=au.inject(cE),tt=au}catch{}}return _l.createRoot=function(e,n){if(!l(e))throw Error(s(299));var a=!1,r="",c=P0,f=I0,_=B0;return n!=null&&(n.unstable_strictMode===!0&&(a=!0),n.identifierPrefix!==void 0&&(r=n.identifierPrefix),n.onUncaughtError!==void 0&&(c=n.onUncaughtError),n.onCaughtError!==void 0&&(f=n.onCaughtError),n.onRecoverableError!==void 0&&(_=n.onRecoverableError)),n=O_(e,1,!1,null,null,a,r,null,c,f,_,q_),e[w]=n.current,kd(e),new hh(n)},_l.hydrateRoot=function(e,n,a){if(!l(e))throw Error(s(299));var r=!1,c="",f=P0,_=I0,C=B0,V=null;return a!=null&&(a.unstable_strictMode===!0&&(r=!0),a.identifierPrefix!==void 0&&(c=a.identifierPrefix),a.onUncaughtError!==void 0&&(f=a.onUncaughtError),a.onCaughtError!==void 0&&(_=a.onCaughtError),a.onRecoverableError!==void 0&&(C=a.onRecoverableError),a.formState!==void 0&&(V=a.formState)),n=O_(e,1,!0,n,a??null,r,c,V,f,_,C,q_),n.context=P_(null),a=n.current,r=gi(),r=Ro(r),c=Qa(r),c.callback=null,Ja(a,c,r),a=r,n.current.lanes=a,Ga(n,a),ia(n),e[w]=n.current,kd(e),new iu(n)},_l.version="19.3.1",_l}var nx;function SE(){if(nx)return gh.exports;nx=1;function o(){if(!(typeof __REACT_DEVTOOLS_GLOBAL_HOOK__>"u"||typeof __REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE!="function"))try{__REACT_DEVTOOLS_GLOBAL_HOOK__.checkDCE(o)}catch(t){console.error(t)}}return o(),gh.exports=xE(),gh.exports}var yE=SE();const ME=xm(yE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const EE=o=>o.replace(/([a-z0-9])([A-Z])/g,"$1-$2").toLowerCase(),PS=(...o)=>o.filter((t,i,s)=>!!t&&t.trim()!==""&&s.indexOf(t)===i).join(" ").trim();/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */var bE={xmlns:"http://www.w3.org/2000/svg",width:24,height:24,viewBox:"0 0 24 24",fill:"none",stroke:"currentColor",strokeWidth:2,strokeLinecap:"round",strokeLinejoin:"round"};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const TE=Lt.forwardRef(({color:o="currentColor",size:t=24,strokeWidth:i=2,absoluteStrokeWidth:s,className:l="",children:u,iconNode:d,...h},p)=>Lt.createElement("svg",{ref:p,...bE,width:t,height:t,stroke:o,strokeWidth:s?Number(i)*24/Number(t):i,className:PS("lucide",l),...h},[...d.map(([g,S])=>Lt.createElement(g,S)),...Array.isArray(u)?u:[u]]));/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const Kt=(o,t)=>{const i=Lt.forwardRef(({className:s,...l},u)=>Lt.createElement(TE,{ref:u,iconNode:t,className:PS(`lucide-${EE(o)}`,s),...l}));return i.displayName=`${o}`,i};/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const AE=[["path",{d:"m12 19-7-7 7-7",key:"1l729n"}],["path",{d:"M19 12H5",key:"x3x0zl"}]],RE=Kt("ArrowLeft",AE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const CE=[["path",{d:"M7 7h10v10",key:"1tivn9"}],["path",{d:"M7 17 17 7",key:"1vkiza"}]],wE=Kt("ArrowUpRight",CE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const NE=[["path",{d:"m15.477 12.89 1.515 8.526a.5.5 0 0 1-.81.47l-3.58-2.687a1 1 0 0 0-1.197 0l-3.586 2.686a.5.5 0 0 1-.81-.469l1.514-8.526",key:"1yiouv"}],["circle",{cx:"12",cy:"8",r:"6",key:"1vp47v"}]],bp=Kt("Award",NE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const DE=[["path",{d:"M12 7v14",key:"1akyts"}],["path",{d:"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z",key:"ruj8y"}]],LE=Kt("BookOpen",DE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const UE=[["path",{d:"M8 2v4",key:"1cmpym"}],["path",{d:"M16 2v4",key:"4m81vk"}],["rect",{width:"18",height:"18",x:"3",y:"4",rx:"2",key:"1hopcy"}],["path",{d:"M3 10h18",key:"8toen8"}]],OE=Kt("Calendar",UE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const PE=[["path",{d:"M20 6 9 17l-5-5",key:"1gmf2c"}]],IE=Kt("Check",PE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const BE=[["path",{d:"m15 18-6-6 6-6",key:"1wnfg3"}]],zE=Kt("ChevronLeft",BE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const FE=[["path",{d:"m9 18 6-6-6-6",key:"mthhwq"}]],HE=Kt("ChevronRight",FE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const GE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],Sh=Kt("CircleCheck",GE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const VE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["polyline",{points:"12 6 12 12 16 14",key:"68esgv"}]],ix=Kt("Clock",VE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const kE=[["path",{d:"m18 16 4-4-4-4",key:"1inbqp"}],["path",{d:"m6 8-4 4 4 4",key:"15zrgr"}],["path",{d:"m14.5 4-5 16",key:"e7oirm"}]],XE=Kt("CodeXml",kE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const qE=[["rect",{width:"14",height:"14",x:"8",y:"8",rx:"2",ry:"2",key:"17jyea"}],["path",{d:"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",key:"zix9uf"}]],WE=Kt("Copy",qE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const jE=[["path",{d:"M15 3h6v6",key:"1q9fwt"}],["path",{d:"M10 14 21 3",key:"gplh6r"}],["path",{d:"M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6",key:"a6xqqp"}]],IS=Kt("ExternalLink",jE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const YE=[["line",{x1:"6",x2:"10",y1:"11",y2:"11",key:"1gktln"}],["line",{x1:"8",x2:"8",y1:"9",y2:"13",key:"qnk9ow"}],["line",{x1:"15",x2:"15.01",y1:"12",y2:"12",key:"krot7o"}],["line",{x1:"18",x2:"18.01",y1:"10",y2:"10",key:"1lcuu1"}],["path",{d:"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z",key:"mfqc10"}]],ZE=Kt("Gamepad2",YE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const KE=[["circle",{cx:"12",cy:"12",r:"10",key:"1mglay"}],["path",{d:"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",key:"13o1zl"}],["path",{d:"M2 12h20",key:"9i4pu4"}]],QE=Kt("Globe",KE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const JE=[["path",{d:"M21.42 10.922a1 1 0 0 0-.019-1.838L12.83 5.18a2 2 0 0 0-1.66 0L2.6 9.08a1 1 0 0 0 0 1.832l8.57 3.908a2 2 0 0 0 1.66 0z",key:"j76jl0"}],["path",{d:"M22 10v6",key:"1lu8f3"}],["path",{d:"M6 12.5V16a6 3 0 0 0 12 0v-3.5",key:"1r8lef"}]],Tp=Kt("GraduationCap",JE);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const $E=[["path",{d:"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",key:"1r0f0z"}],["circle",{cx:"12",cy:"10",r:"3",key:"ilqhr7"}]],Pu=Kt("MapPin",$E);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const eb=[["line",{x1:"4",x2:"20",y1:"12",y2:"12",key:"1e0a9i"}],["line",{x1:"4",x2:"20",y1:"6",y2:"6",key:"1owob3"}],["line",{x1:"4",x2:"20",y1:"18",y2:"18",key:"yk5zj1"}]],tb=Kt("Menu",eb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const nb=[["path",{d:"M7.9 20A9 9 0 1 0 4 16.1L2 22Z",key:"vv11sd"}]],Ap=Kt("MessageCircle",nb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ib=[["rect",{width:"20",height:"14",x:"2",y:"3",rx:"2",key:"48i651"}],["line",{x1:"8",x2:"16",y1:"21",y2:"21",key:"1svkeh"}],["line",{x1:"12",x2:"12",y1:"17",y2:"21",key:"vw1qmm"}]],ax=Kt("Monitor",ib);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ab=[["path",{d:"M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z",key:"foiqr5"}]],fo=Kt("Phone",ab);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const sb=[["rect",{width:"5",height:"5",x:"3",y:"3",rx:"1",key:"1tu5fj"}],["rect",{width:"5",height:"5",x:"16",y:"3",rx:"1",key:"1v8r4q"}],["rect",{width:"5",height:"5",x:"3",y:"16",rx:"1",key:"1x03jg"}],["path",{d:"M21 16h-3a2 2 0 0 0-2 2v3",key:"177gqh"}],["path",{d:"M21 21v.01",key:"ents32"}],["path",{d:"M12 7v3a2 2 0 0 1-2 2H7",key:"8crl2c"}],["path",{d:"M3 12h.01",key:"nlz23k"}],["path",{d:"M12 3h.01",key:"n36tog"}],["path",{d:"M12 16v.01",key:"133mhm"}],["path",{d:"M16 12h1",key:"1slzba"}],["path",{d:"M21 12v.01",key:"1lwtk9"}],["path",{d:"M12 21v-1",key:"1880an"}]],Tl=Kt("QrCode",sb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const rb=[["path",{d:"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z",key:"oel41y"}],["path",{d:"m9 12 2 2 4-4",key:"dzmm74"}]],BS=Kt("ShieldCheck",rb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ob=[["rect",{width:"14",height:"20",x:"5",y:"2",rx:"2",ry:"2",key:"1yt0o3"}],["path",{d:"M12 18h.01",key:"mhygvu"}]],zS=Kt("Smartphone",ob);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const lb=[["path",{d:"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z",key:"4pj2yx"}],["path",{d:"M20 3v4",key:"1olli1"}],["path",{d:"M22 5h-4",key:"1gvqau"}],["path",{d:"M4 17v2",key:"vumght"}],["path",{d:"M5 18H3",key:"zchphs"}]],cb=Kt("Sparkles",lb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const ub=[["path",{d:"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z",key:"r04s7s"}]],Rp=Kt("Star",ub);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const fb=[["path",{d:"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2",key:"1yyitq"}],["circle",{cx:"9",cy:"7",r:"4",key:"nufk8"}],["path",{d:"M22 21v-2a4 4 0 0 0-3-3.87",key:"kshegd"}],["path",{d:"M16 3.13a4 4 0 0 1 0 7.75",key:"1da9ce"}]],db=Kt("Users",fb);/**
 * @license lucide-react v0.475.0 - ISC
 *
 * This source code is licensed under the ISC license.
 * See the LICENSE file in the root directory of this source tree.
 */const hb=[["path",{d:"M18 6 6 18",key:"1bl5f8"}],["path",{d:"m6 6 12 12",key:"d8bk6v"}]],Cp=Kt("X",hb),Zt={name:"Jaya Typewriting Stenography & Computer Institute",shortName:"Jaya Institute",tagline:"Quality Over Quantity — Shaping Government & Corporate Careers Since 1991",since:1991,phoneDisplay:"070089 05382",phoneHref:"tel:+917008905382",whatsappNumber:"917008905382",upiId:"Q525087572@ybl",upiPayeeName:"Jaya Institute Sambalpur",address:"Naya Para Hindi High School Lane, Near Ashoka Hotel, Golebazar, Sambalpur, Odisha 768001",hours:"Opens 7:00 AM – Closes 8:00 PM (Mon–Sat)",googleRating:"4.9",googleReviewsCount:"162+",justdialRating:"4.7",justdialVotes:"169",facebookRating:"5.0",mapsPlaceUrl:"https://www.google.com/maps/place/Jaya+Typewriting+Stenography+%26+Computer+Institute/@21.4666425,83.9713838,17z/data=!3m1!4b1!4m6!3m5!1s0x3a211719c244efdd:0xc2ff1761dacd09b2!8m2!3d21.4666425!4d83.9739587!16s%2Fg%2F11qmr1dywj",coordinates:{lat:21.4666425,lng:83.9739587}};function pb({courseTitle:o,amount:t}){const i=new URLSearchParams({pa:Zt.upiId,pn:Zt.upiPayeeName,cu:"INR",tn:`Admission Fee - ${o}`.slice(0,60)});return t&&i.set("am",String(t)),`upi://pay?${i.toString()}`}const su=[{id:"stenography",category:"typing-steno",title:"Stenography (Shorthand)",fee:"₹500 – ₹750 / mo",feeAmount:500,badge:"Govt Exam Popular",duration:"6 – 12 Months",target:"SSC Steno, OSSC, OSSSC, High Court & Railways",description:"Structured Pitman shorthand training from fundamentals to high-speed dictation (80–100+ WPM) and accurate transcription.",highlights:["Daily dictation & transcription practice","Exam-oriented speed & accuracy drills","Individual attention for beginners"]},{id:"manual-typing",category:"typing-steno",title:"Manual & Computer Typing",fee:"₹500 – ₹750 / mo",feeAmount:500,badge:"Skill Test Essential",duration:"3 – 6 Months",target:"Clerk, Junior Assistant, Court & State Govt Tests",description:"Build true touch-typing muscle memory on classic manual typewriters and modern desktop keyboards with zero-look accuracy.",highlights:["30 to 45+ WPM speed progression","Real manual typewriters & PC practice","Weekly timed mock skill tests"]},{id:"tally-prime",category:"computer-office",title:"Tally Prime with GST",fee:"Contact for Batch Fee",badge:"Job Ready",duration:"3 Months",target:"Accountants, Commerce Students & Business Owners",description:"Hands-on accounting training covering company creation, vouchers, inventory, GST billing, TDS, and financial reporting.",highlights:["Practical voucher & GST return workflows","Real-world business case studies","Certificate upon completion"]},{id:"dca-excel",category:"computer-office",title:"DCA & Advanced MS Excel",fee:"Contact for Batch Fee",badge:"Beginner Friendly",duration:"3 – 6 Months",target:"Students, Job Seekers & Office Staff",description:"Complete Diploma in Computer Applications including Computer Basics, MS Word, Advanced Excel (formulas & pivot tables), PowerPoint & Internet.",highlights:["1-on-1 practical lab sessions","Spreadsheet automation & reporting","Official office productivity skills"]},{id:"programming",category:"tech-media",title:"Programming (C, C++, Java)",fee:"Contact for Batch Fee",badge:"Foundation",duration:"3 – 6 Months",target:"School, College (+2 / +3 / BCA) & IT Aspirants",description:"Clear conceptual and practical coding lessons in C, C++, and Java with logic-building exercises and doubt-clearing support.",highlights:["Strong programming & OOP fundamentals","Guided lab coding assignments","Supportive faculty mentoring"]},{id:"video-editing",category:"tech-media",title:"Video Editing & Digital Media",fee:"Contact for Batch Fee",badge:"Creative Skill",duration:"2 – 3 Months",target:"Creators, Freelancers & Media Aspirants",description:"Learn practical timeline editing, transitions, audio syncing, color basics, and exporting for YouTube, reels, and commercial projects.",highlights:["Hands-on project-based editing","Modern desktop workstations","Practical portfolio guidance"]}],yh=[{id:"canva-pro",title:"Canva Basic to Advance",duration:"15 Days",price:"₹1,500",priceAmount:1500,certificate:"With Certificate",image:"./images/online-canva.jpg",badge:"Creative Design",description:"Master social media graphics, posters, resumes, reels, brand kits, and AI design tools in Canva from scratch.",highlights:["Social media posts, banners & thumbnails","Brand kits, animations & print-ready PDFs","Verified completion certificate included"]},{id:"android-dev",title:"Android App Development",duration:"1 Month",price:"₹3,000",priceAmount:3e3,certificate:"With Certificate",image:"./images/online-android.jpg",badge:"Mobile Tech",description:"Build real Android mobile applications with modern UI layouts, navigation, APIs, and APK deployment.",highlights:["Android Studio & UI layout mastery","Build & test your own working app","Verified completion certificate included"]},{id:"generative-ai",title:"Generative AI",duration:"3 Months",price:"₹4,500",priceAmount:4500,certificate:"With Certificate",image:"./images/online-genai.jpg",badge:"Trending Skill",description:"Learn prompt engineering, AI productivity workflows, LLM tools, image/video generation, and AI-assisted coding.",highlights:["Prompt engineering & AI automation","Practical AI tools for jobs & freelancing","Verified completion certificate included"]},{id:"game-dev",title:"Game Development",duration:"3 Months",price:"₹4,500",priceAmount:4500,certificate:"With Certificate",image:"./images/online-gamedev.jpg",badge:"Interactive 2D/3D",description:"Design and program interactive 2D & 3D games including character physics, scoring, levels, and playable builds.",highlights:["Game mechanics, physics & level design","Build & export playable mini-games","Verified completion certificate included"]},{id:"cybersecurity",title:"Cybersecurity & Ethical Hacking",duration:"2 Months",price:"₹3,500",priceAmount:3500,certificate:"With Certificate",image:"./images/online-cybersecurity.jpg",badge:"High Demand",description:"Understand network security, ethical hacking fundamentals, vulnerability assessment, and safe digital defense.",highlights:["Network security & threat analysis basics","Hands-on ethical hacking lab concepts","Verified completion certificate included"]}],Mh=[{id:"website-build",title:"Website Build",priceRange:"₹500 – ₹10,000/-",startingAmount:500,badge:"Fast Delivery",description:"Modern, mobile-responsive websites for local businesses, coaching institutes, portfolios, and shops — ready to launch online.",highlights:["Responsive mobile & desktop design","Google Maps, WhatsApp & contact integration","GitHub Pages / domain hosting setup"]},{id:"app-build",title:"App Build (Android)",priceRange:"₹1,500 – ₹10,000/-",startingAmount:1500,badge:"Custom Mobile App",description:"Custom Android applications for businesses, billing/catalogs, coaching institutes, and college/startup projects.",highlights:["Clean, user-friendly Android UI","Custom features & database/API support","Tested APK build ready to install"]},{id:"game-build",title:"Game Build (2D / 3D)",priceRange:"₹2,000 – ₹15,000/-",startingAmount:2e3,badge:"Interactive Build",description:"Engaging 2D & 3D games, educational quiz games, and custom playable builds tailored to your concept and budget.",highlights:["Custom 2D / 3D gameplay & levels","Score systems, audio & smooth controls","Playable build for mobile or PC"]}],sx=[{id:"exterior",src:"./images/exterior-signboard.jpg",category:"Exterior",title:"Institute Entrance & Signboard (Since 1991)",caption:"Main entrance at Naya Para Hindi High School Lane, Sambalpur showing our heritage signboard since 1991."},{id:"typewriting-hall",src:"./images/typewriting-hall.jpg",category:"Typewriting Hall",title:"Main Typewriting Hall",caption:"Dedicated practice hall lined with manual typewriters, revolving chairs, and well-ventilated seating."},{id:"ac-lab",src:"./images/ac-computer-lab.jpg",category:"Computer Lab",title:"Air-Conditioned Computer Lab",caption:"Comfortable AC computer lab equipped with desktop workstations and wall-mounted display screen."},{id:"students-practicing",src:"./images/students-practicing.jpg",category:"Classroom",title:"Guided Practical Sessions",caption:"Students practicing computer applications and typing skills with dedicated individual workstations."},{id:"manual-typewriters",src:"./images/manual-typewriters.jpg",category:"Typewriting Hall",title:"Classic Manual Typewriter Row",caption:"Rows of well-maintained manual typewriters for building finger strength, rhythm, and exam accuracy."},{id:"classroom-session",src:"./images/classroom-session.jpg",category:"Classroom",title:"Active Training Hall",caption:"Spacious dual-row practice hall where students train side by side on typing and computer modules."},{id:"workstations",src:"./images/computer-workstations.jpg",category:"Computer Lab",title:"Desktop Computer Workstations",caption:"Individual PCs with full-size keyboards and cushioned chairs for long, comfortable practice hours."},{id:"dual-workstations",src:"./images/dual-workstations.jpg",category:"Computer Lab",title:"Practical Lab Desks",caption:"Clean, organized wooden workstations designed for focused learning in Tally, Excel, and coding."},{id:"desk-row",src:"./images/desk-row-partition.jpg",category:"Computer Lab",title:"Lab Partition & Seating",caption:"Quiet, distraction-free computer practice bay separated by glass partitioning."},{id:"practice-room",src:"./images/interior-practice-room.jpg",category:"Classroom",title:"Practice Room Interior",caption:"View into the practice room with glass entrance, wooden desks, and dedicated study environment."}],mb=[{id:1,author:"Verified Google Reviewer",platform:"Google Reviews",rating:5,quote:"Overall, it’s a great place for beginners to learn useful skills.",tag:"Beginner Friendly"},{id:2,author:"Verified Google Reviewer",platform:"Google Reviews",rating:5,quote:"Nice environment and teachers are friendly.",tag:"Supportive Faculty"},{id:3,author:"Verified Google Reviewer",platform:"Google Reviews",rating:5,quote:"Great experience and perfect learning in this institution.",tag:"Quality Training"},{id:4,author:"Local Student Feedback",platform:"Justdial (4.7★ • 169 Votes)",rating:5,quote:"Teachers give one-to-one attention and clear every doubt patiently. Clean environment with regular practical typing and computer tasks.",tag:"1-on-1 Mentorship"}],rx=["Morning Batch (7:00 AM – 10:00 AM)","Mid-Day Batch (10:00 AM – 2:00 PM)","Afternoon Batch (2:00 PM – 5:00 PM)","Evening Batch (5:00 PM – 8:00 PM)"];function ox({className:o="w-11 h-11"}){return y.jsx("img",{src:"./images/official-logo.png",alt:"Jaya Typewriting Institute Official Logo (Est. 1991)",className:o})}function Eh(){return y.jsxs("svg",{className:"hero-bg-svg",viewBox:"0 0 1200 700",fill:"none",xmlns:"http://www.w3.org/2000/svg","aria-hidden":"true",children:[y.jsxs("defs",{children:[y.jsxs("pattern",{id:"heroGrid",width:"44",height:"44",patternUnits:"userSpaceOnUse",children:[y.jsx("path",{d:"M 44 0 L 0 0 0 44",fill:"none",stroke:"rgba(148, 163, 184, 0.12)",strokeWidth:"1"}),y.jsx("circle",{cx:"0",cy:"0",r:"1.5",fill:"rgba(56, 189, 248, 0.25)"})]}),y.jsxs("radialGradient",{id:"orbOrange",cx:"50%",cy:"50%",r:"50%",children:[y.jsx("stop",{offset:"0%",stopColor:"#f97316",stopOpacity:"0.34"}),y.jsx("stop",{offset:"100%",stopColor:"#f97316",stopOpacity:"0"})]}),y.jsxs("radialGradient",{id:"orbCyan",cx:"50%",cy:"50%",r:"50%",children:[y.jsx("stop",{offset:"0%",stopColor:"#0ea5e9",stopOpacity:"0.32"}),y.jsx("stop",{offset:"100%",stopColor:"#0ea5e9",stopOpacity:"0"})]}),y.jsxs("radialGradient",{id:"orbGreen",cx:"50%",cy:"50%",r:"50%",children:[y.jsx("stop",{offset:"0%",stopColor:"#10b981",stopOpacity:"0.26"}),y.jsx("stop",{offset:"100%",stopColor:"#10b981",stopOpacity:"0"})]})]}),y.jsx("rect",{width:"1200",height:"700",fill:"url(#heroGrid)"}),y.jsx("circle",{cx:"960",cy:"140",r:"280",fill:"url(#orbOrange)"}),y.jsx("circle",{cx:"200",cy:"540",r:"260",fill:"url(#orbCyan)"}),y.jsx("circle",{cx:"720",cy:"600",r:"220",fill:"url(#orbGreen)"}),y.jsx("path",{d:"M-40 520 C 180 420, 360 620, 620 480 C 860 350, 1020 440, 1240 310",stroke:"rgba(56, 189, 248, 0.18)",strokeWidth:"2"}),y.jsx("path",{d:"M-40 560 C 210 470, 390 660, 660 520 C 900 390, 1050 480, 1240 360",stroke:"rgba(249, 115, 22, 0.16)",strokeWidth:"2"})]})}function gb({courseId:o}){const t={stenography:{bg:"linear-gradient(135deg, #0f2544 0%, #1d4ed8 100%)",accent:"#fbbf24",label:"80–100 WPM",icon:y.jsxs("svg",{viewBox:"0 0 80 44",fill:"none",className:"course-svg-art",children:[y.jsx("path",{d:"M12 30 Q 22 10, 32 28 T 52 24 T 70 16",stroke:"#38bdf8",strokeWidth:"3",strokeLinecap:"round"}),y.jsx("path",{d:"M14 36 H 66",stroke:"rgba(255,255,255,0.25)",strokeWidth:"2",strokeLinecap:"round"}),y.jsx("circle",{cx:"32",cy:"28",r:"4",fill:"#fbbf24"}),y.jsx("circle",{cx:"52",cy:"24",r:"4",fill:"#34d399"})]})},"manual-typing":{bg:"linear-gradient(135deg, #ea580c 0%, #f59e0b 100%)",accent:"#ffffff",label:"35–45+ WPM",icon:y.jsxs("svg",{viewBox:"0 0 80 44",fill:"none",className:"course-svg-art",children:[y.jsx("rect",{x:"8",y:"10",width:"12",height:"10",rx:"3",fill:"rgba(255,255,255,0.9)"}),y.jsx("rect",{x:"24",y:"10",width:"12",height:"10",rx:"3",fill:"rgba(255,255,255,0.65)"}),y.jsx("rect",{x:"40",y:"10",width:"12",height:"10",rx:"3",fill:"rgba(255,255,255,0.9)"}),y.jsx("rect",{x:"56",y:"10",width:"12",height:"10",rx:"3",fill:"rgba(255,255,255,0.65)"}),y.jsx("rect",{x:"14",y:"25",width:"52",height:"9",rx:"4",fill:"#0f2544",fillOpacity:"0.8"})]})},"tally-prime":{bg:"linear-gradient(135deg, #047857 0%, #10b981 100%)",accent:"#fef08a",label:"GST & Billing",icon:y.jsxs("svg",{viewBox:"0 0 80 44",fill:"none",className:"course-svg-art",children:[y.jsx("rect",{x:"12",y:"22",width:"10",height:"16",rx:"2",fill:"rgba(255,255,255,0.55)"}),y.jsx("rect",{x:"28",y:"14",width:"10",height:"24",rx:"2",fill:"rgba(255,255,255,0.8)"}),y.jsx("rect",{x:"44",y:"8",width:"10",height:"30",rx:"2",fill:"#fef08a"}),y.jsx("rect",{x:"60",y:"17",width:"10",height:"21",rx:"2",fill:"rgba(255,255,255,0.9)"})]})},"dca-excel":{bg:"linear-gradient(135deg, #0284c7 0%, #2563eb 100%)",accent:"#6ee7b7",label:"Office & Excel",icon:y.jsxs("svg",{viewBox:"0 0 80 44",fill:"none",className:"course-svg-art",children:[y.jsx("rect",{x:"10",y:"8",width:"60",height:"28",rx:"4",stroke:"rgba(255,255,255,0.7)",strokeWidth:"2"}),y.jsx("path",{d:"M10 17 H70 M10 26 H70 M30 8 V36 M50 8 V36",stroke:"rgba(255,255,255,0.4)",strokeWidth:"1.5"}),y.jsx("rect",{x:"31",y:"18",width:"18",height:"7",fill:"#34d399",fillOpacity:"0.85"})]})},programming:{bg:"linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)",accent:"#38bdf8",label:"C • C++ • Java",icon:y.jsxs("svg",{viewBox:"0 0 80 44",fill:"none",className:"course-svg-art",children:[y.jsx("path",{d:"M26 12 L14 22 L26 32",stroke:"#38bdf8",strokeWidth:"3.5",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M54 12 L66 22 L54 32",stroke:"#fbbf24",strokeWidth:"3.5",strokeLinecap:"round",strokeLinejoin:"round"}),y.jsx("path",{d:"M44 10 L36 34",stroke:"#ffffff",strokeWidth:"3",strokeLinecap:"round"})]})},"video-editing":{bg:"linear-gradient(135deg, #be185d 0%, #f97316 100%)",accent:"#ffffff",label:"Pro Timeline",icon:y.jsxs("svg",{viewBox:"0 0 80 44",fill:"none",className:"course-svg-art",children:[y.jsx("rect",{x:"10",y:"10",width:"24",height:"10",rx:"3",fill:"rgba(255,255,255,0.85)"}),y.jsx("rect",{x:"38",y:"10",width:"32",height:"10",rx:"3",fill:"#fef08a"}),y.jsx("rect",{x:"16",y:"24",width:"44",height:"10",rx:"3",fill:"rgba(255,255,255,0.55)"}),y.jsx("line",{x1:"42",y1:"6",x2:"42",y2:"38",stroke:"#38bdf8",strokeWidth:"2.5"})]})}},i=t[o]||t.stenography;return y.jsxs("div",{className:"course-graphic-banner",style:{background:i.bg},children:[y.jsx("span",{className:"course-graphic-pill",style:{color:i.accent},children:i.label}),i.icon]})}function vb(){const o=[{step:"01",speed:"Foundation",title:"Home Row & Finger Mastery",desc:"Zero-look touch typing & shorthand stroke basics",color:"#2563eb",progress:40},{step:"02",speed:"35–45 WPM",title:"Govt Skill Test Ready",desc:"Clerk, Junior Assistant & Data Entry accuracy",color:"#f97316",progress:72},{step:"03",speed:"80–100 WPM",title:"Stenography & Office Pro",desc:"SSC Steno, High Court, Tally Prime & Excel mastery",color:"#10b981",progress:100}];return y.jsxs("div",{className:"skill-graphic-card",children:[y.jsxs("div",{className:"skill-graphic-header",children:[y.jsx("span",{className:"skill-graphic-eyebrow",children:"Structured Skill Roadmap"}),y.jsx("h4",{children:"From Beginner to Exam-Ready"})]}),y.jsx("div",{className:"skill-roadmap-list",children:o.map((t,i)=>y.jsxs("div",{className:"skill-roadmap-item",children:[y.jsx("div",{className:"skill-node",style:{background:`linear-gradient(135deg, ${t.color}, ${t.color}cc)`,boxShadow:`0 6px 16px ${t.color}44`},children:t.step}),i<o.length-1&&y.jsx("div",{className:"skill-connector"}),y.jsxs("div",{className:"skill-content",children:[y.jsxs("div",{className:"skill-badge-row",children:[y.jsx("span",{className:"skill-speed-pill",style:{color:t.color,borderColor:`${t.color}44`,backgroundColor:`${t.color}16`},children:t.speed}),y.jsx("h5",{children:t.title})]}),y.jsx("p",{children:t.desc}),y.jsx("div",{className:"skill-bar-track",children:y.jsx("div",{className:"skill-bar-fill",style:{width:`${t.progress}%`,backgroundColor:t.color}})})]})]},t.step))})]})}var Qr={},bh,lx;function _b(){return lx||(lx=1,bh=function(){return typeof Promise=="function"&&Promise.prototype&&Promise.prototype.then}),bh}var Th={},ms={},cx;function ar(){if(cx)return ms;cx=1;let o;const t=[0,26,44,70,100,134,172,196,242,292,346,404,466,532,581,655,733,815,901,991,1085,1156,1258,1364,1474,1588,1706,1828,1921,2051,2185,2323,2465,2611,2761,2876,3034,3196,3362,3532,3706];return ms.getSymbolSize=function(s){if(!s)throw new Error('"version" cannot be null or undefined');if(s<1||s>40)throw new Error('"version" should be in range from 1 to 40');return s*4+17},ms.getSymbolTotalCodewords=function(s){return t[s]},ms.getBCHDigit=function(i){let s=0;for(;i!==0;)s++,i>>>=1;return s},ms.setToSJISFunction=function(s){if(typeof s!="function")throw new Error('"toSJISFunc" is not a valid function.');o=s},ms.isKanjiModeEnabled=function(){return typeof o<"u"},ms.toSJIS=function(s){return o(s)},ms}var Ah={},ux;function ym(){return ux||(ux=1,(function(o){o.L={bit:1},o.M={bit:0},o.Q={bit:3},o.H={bit:2};function t(i){if(typeof i!="string")throw new Error("Param is not a string");switch(i.toLowerCase()){case"l":case"low":return o.L;case"m":case"medium":return o.M;case"q":case"quartile":return o.Q;case"h":case"high":return o.H;default:throw new Error("Unknown EC Level: "+i)}}o.isValid=function(s){return s&&typeof s.bit<"u"&&s.bit>=0&&s.bit<4},o.from=function(s,l){if(o.isValid(s))return s;try{return t(s)}catch{return l}}})(Ah)),Ah}var Rh,fx;function xb(){if(fx)return Rh;fx=1;function o(){this.buffer=[],this.length=0}return o.prototype={get:function(t){const i=Math.floor(t/8);return(this.buffer[i]>>>7-t%8&1)===1},put:function(t,i){for(let s=0;s<i;s++)this.putBit((t>>>i-s-1&1)===1)},getLengthInBits:function(){return this.length},putBit:function(t){const i=Math.floor(this.length/8);this.buffer.length<=i&&this.buffer.push(0),t&&(this.buffer[i]|=128>>>this.length%8),this.length++}},Rh=o,Rh}var Ch,dx;function Sb(){if(dx)return Ch;dx=1;function o(t){if(!t||t<1)throw new Error("BitMatrix size must be defined and greater than 0");this.size=t,this.data=new Uint8Array(t*t),this.reservedBit=new Uint8Array(t*t)}return o.prototype.set=function(t,i,s,l){const u=t*this.size+i;this.data[u]=s,l&&(this.reservedBit[u]=!0)},o.prototype.get=function(t,i){return this.data[t*this.size+i]},o.prototype.xor=function(t,i,s){this.data[t*this.size+i]^=s},o.prototype.isReserved=function(t,i){return this.reservedBit[t*this.size+i]},Ch=o,Ch}var wh={},hx;function yb(){return hx||(hx=1,(function(o){const t=ar().getSymbolSize;o.getRowColCoords=function(s){if(s===1)return[];const l=Math.floor(s/7)+2,u=t(s),d=u===145?26:Math.ceil((u-13)/(2*l-2))*2,h=[u-7];for(let p=1;p<l-1;p++)h[p]=h[p-1]-d;return h.push(6),h.reverse()},o.getPositions=function(s){const l=[],u=o.getRowColCoords(s),d=u.length;for(let h=0;h<d;h++)for(let p=0;p<d;p++)h===0&&p===0||h===0&&p===d-1||h===d-1&&p===0||l.push([u[h],u[p]]);return l}})(wh)),wh}var Nh={},px;function Mb(){if(px)return Nh;px=1;const o=ar().getSymbolSize,t=7;return Nh.getPositions=function(s){const l=o(s);return[[0,0],[l-t,0],[0,l-t]]},Nh}var Dh={},mx;function Eb(){return mx||(mx=1,(function(o){o.Patterns={PATTERN000:0,PATTERN001:1,PATTERN010:2,PATTERN011:3,PATTERN100:4,PATTERN101:5,PATTERN110:6,PATTERN111:7};const t={N1:3,N2:3,N3:40,N4:10};o.isValid=function(l){return l!=null&&l!==""&&!isNaN(l)&&l>=0&&l<=7},o.from=function(l){return o.isValid(l)?parseInt(l,10):void 0},o.getPenaltyN1=function(l){const u=l.size;let d=0,h=0,p=0,g=null,S=null;for(let v=0;v<u;v++){h=p=0,g=S=null;for(let x=0;x<u;x++){let M=l.get(v,x);M===g?h++:(h>=5&&(d+=t.N1+(h-5)),g=M,h=1),M=l.get(x,v),M===S?p++:(p>=5&&(d+=t.N1+(p-5)),S=M,p=1)}h>=5&&(d+=t.N1+(h-5)),p>=5&&(d+=t.N1+(p-5))}return d},o.getPenaltyN2=function(l){const u=l.size;let d=0;for(let h=0;h<u-1;h++)for(let p=0;p<u-1;p++){const g=l.get(h,p)+l.get(h,p+1)+l.get(h+1,p)+l.get(h+1,p+1);(g===4||g===0)&&d++}return d*t.N2},o.getPenaltyN3=function(l){const u=l.size;let d=0,h=0,p=0;for(let g=0;g<u;g++){h=p=0;for(let S=0;S<u;S++)h=h<<1&2047|l.get(g,S),S>=10&&(h===1488||h===93)&&d++,p=p<<1&2047|l.get(S,g),S>=10&&(p===1488||p===93)&&d++}return d*t.N3},o.getPenaltyN4=function(l){let u=0;const d=l.data.length;for(let p=0;p<d;p++)u+=l.data[p];return Math.abs(Math.ceil(u*100/d/5)-10)*t.N4};function i(s,l,u){switch(s){case o.Patterns.PATTERN000:return(l+u)%2===0;case o.Patterns.PATTERN001:return l%2===0;case o.Patterns.PATTERN010:return u%3===0;case o.Patterns.PATTERN011:return(l+u)%3===0;case o.Patterns.PATTERN100:return(Math.floor(l/2)+Math.floor(u/3))%2===0;case o.Patterns.PATTERN101:return l*u%2+l*u%3===0;case o.Patterns.PATTERN110:return(l*u%2+l*u%3)%2===0;case o.Patterns.PATTERN111:return(l*u%3+(l+u)%2)%2===0;default:throw new Error("bad maskPattern:"+s)}}o.applyMask=function(l,u){const d=u.size;for(let h=0;h<d;h++)for(let p=0;p<d;p++)u.isReserved(p,h)||u.xor(p,h,i(l,p,h))},o.getBestMask=function(l,u){const d=Object.keys(o.Patterns).length;let h=0,p=1/0;for(let g=0;g<d;g++){u(g),o.applyMask(g,l);const S=o.getPenaltyN1(l)+o.getPenaltyN2(l)+o.getPenaltyN3(l)+o.getPenaltyN4(l);o.applyMask(g,l),S<p&&(p=S,h=g)}return h}})(Dh)),Dh}var ru={},gx;function FS(){if(gx)return ru;gx=1;const o=ym(),t=[1,1,1,1,1,1,1,1,1,1,2,2,1,2,2,4,1,2,4,4,2,4,4,4,2,4,6,5,2,4,6,6,2,5,8,8,4,5,8,8,4,5,8,11,4,8,10,11,4,9,12,16,4,9,16,16,6,10,12,18,6,10,17,16,6,11,16,19,6,13,18,21,7,14,21,25,8,16,20,25,8,17,23,25,9,17,23,34,9,18,25,30,10,20,27,32,12,21,29,35,12,23,34,37,12,25,34,40,13,26,35,42,14,28,38,45,15,29,40,48,16,31,43,51,17,33,45,54,18,35,48,57,19,37,51,60,19,38,53,63,20,40,56,66,21,43,59,70,22,45,62,74,24,47,65,77,25,49,68,81],i=[7,10,13,17,10,16,22,28,15,26,36,44,20,36,52,64,26,48,72,88,36,64,96,112,40,72,108,130,48,88,132,156,60,110,160,192,72,130,192,224,80,150,224,264,96,176,260,308,104,198,288,352,120,216,320,384,132,240,360,432,144,280,408,480,168,308,448,532,180,338,504,588,196,364,546,650,224,416,600,700,224,442,644,750,252,476,690,816,270,504,750,900,300,560,810,960,312,588,870,1050,336,644,952,1110,360,700,1020,1200,390,728,1050,1260,420,784,1140,1350,450,812,1200,1440,480,868,1290,1530,510,924,1350,1620,540,980,1440,1710,570,1036,1530,1800,570,1064,1590,1890,600,1120,1680,1980,630,1204,1770,2100,660,1260,1860,2220,720,1316,1950,2310,750,1372,2040,2430];return ru.getBlocksCount=function(l,u){switch(u){case o.L:return t[(l-1)*4+0];case o.M:return t[(l-1)*4+1];case o.Q:return t[(l-1)*4+2];case o.H:return t[(l-1)*4+3];default:return}},ru.getTotalCodewordsCount=function(l,u){switch(u){case o.L:return i[(l-1)*4+0];case o.M:return i[(l-1)*4+1];case o.Q:return i[(l-1)*4+2];case o.H:return i[(l-1)*4+3];default:return}},ru}var Lh={},xl={},vx;function bb(){if(vx)return xl;vx=1;const o=new Uint8Array(512),t=new Uint8Array(256);return(function(){let s=1;for(let l=0;l<255;l++)o[l]=s,t[s]=l,s<<=1,s&256&&(s^=285);for(let l=255;l<512;l++)o[l]=o[l-255]})(),xl.log=function(s){if(s<1)throw new Error("log("+s+")");return t[s]},xl.exp=function(s){return o[s]},xl.mul=function(s,l){return s===0||l===0?0:o[t[s]+t[l]]},xl}var _x;function Tb(){return _x||(_x=1,(function(o){const t=bb();o.mul=function(s,l){const u=new Uint8Array(s.length+l.length-1);for(let d=0;d<s.length;d++)for(let h=0;h<l.length;h++)u[d+h]^=t.mul(s[d],l[h]);return u},o.mod=function(s,l){let u=new Uint8Array(s);for(;u.length-l.length>=0;){const d=u[0];for(let p=0;p<l.length;p++)u[p]^=t.mul(l[p],d);let h=0;for(;h<u.length&&u[h]===0;)h++;u=u.slice(h)}return u},o.generateECPolynomial=function(s){let l=new Uint8Array([1]);for(let u=0;u<s;u++)l=o.mul(l,new Uint8Array([1,t.exp(u)]));return l}})(Lh)),Lh}var Uh,xx;function Ab(){if(xx)return Uh;xx=1;const o=Tb();function t(i){this.genPoly=void 0,this.degree=i,this.degree&&this.initialize(this.degree)}return t.prototype.initialize=function(s){this.degree=s,this.genPoly=o.generateECPolynomial(this.degree)},t.prototype.encode=function(s){if(!this.genPoly)throw new Error("Encoder not initialized");const l=new Uint8Array(s.length+this.degree);l.set(s);const u=o.mod(l,this.genPoly),d=this.degree-u.length;if(d>0){const h=new Uint8Array(this.degree);return h.set(u,d),h}return u},Uh=t,Uh}var Oh={},Ph={},Ih={},Sx;function HS(){return Sx||(Sx=1,Ih.isValid=function(t){return!isNaN(t)&&t>=1&&t<=40}),Ih}var aa={},yx;function GS(){if(yx)return aa;yx=1;const o="[0-9]+",t="[A-Z $%*+\\-./:]+";let i="(?:[u3000-u303F]|[u3040-u309F]|[u30A0-u30FF]|[uFF00-uFFEF]|[u4E00-u9FAF]|[u2605-u2606]|[u2190-u2195]|u203B|[u2010u2015u2018u2019u2025u2026u201Cu201Du2225u2260]|[u0391-u0451]|[u00A7u00A8u00B1u00B4u00D7u00F7])+";i=i.replace(/u/g,"\\u");const s="(?:(?![A-Z0-9 $%*+\\-./:]|"+i+`)(?:.|[\r
]))+`;aa.KANJI=new RegExp(i,"g"),aa.BYTE_KANJI=new RegExp("[^A-Z0-9 $%*+\\-./:]+","g"),aa.BYTE=new RegExp(s,"g"),aa.NUMERIC=new RegExp(o,"g"),aa.ALPHANUMERIC=new RegExp(t,"g");const l=new RegExp("^"+i+"$"),u=new RegExp("^"+o+"$"),d=new RegExp("^[A-Z0-9 $%*+\\-./:]+$");return aa.testKanji=function(p){return l.test(p)},aa.testNumeric=function(p){return u.test(p)},aa.testAlphanumeric=function(p){return d.test(p)},aa}var Mx;function sr(){return Mx||(Mx=1,(function(o){const t=HS(),i=GS();o.NUMERIC={id:"Numeric",bit:1,ccBits:[10,12,14]},o.ALPHANUMERIC={id:"Alphanumeric",bit:2,ccBits:[9,11,13]},o.BYTE={id:"Byte",bit:4,ccBits:[8,16,16]},o.KANJI={id:"Kanji",bit:8,ccBits:[8,10,12]},o.MIXED={bit:-1},o.getCharCountIndicator=function(u,d){if(!u.ccBits)throw new Error("Invalid mode: "+u);if(!t.isValid(d))throw new Error("Invalid version: "+d);return d>=1&&d<10?u.ccBits[0]:d<27?u.ccBits[1]:u.ccBits[2]},o.getBestModeForData=function(u){return i.testNumeric(u)?o.NUMERIC:i.testAlphanumeric(u)?o.ALPHANUMERIC:i.testKanji(u)?o.KANJI:o.BYTE},o.toString=function(u){if(u&&u.id)return u.id;throw new Error("Invalid mode")},o.isValid=function(u){return u&&u.bit&&u.ccBits};function s(l){if(typeof l!="string")throw new Error("Param is not a string");switch(l.toLowerCase()){case"numeric":return o.NUMERIC;case"alphanumeric":return o.ALPHANUMERIC;case"kanji":return o.KANJI;case"byte":return o.BYTE;default:throw new Error("Unknown mode: "+l)}}o.from=function(u,d){if(o.isValid(u))return u;try{return s(u)}catch{return d}}})(Ph)),Ph}var Ex;function Rb(){return Ex||(Ex=1,(function(o){const t=ar(),i=FS(),s=ym(),l=sr(),u=HS(),d=7973,h=t.getBCHDigit(d);function p(x,M,T){for(let D=1;D<=40;D++)if(M<=o.getCapacity(D,T,x))return D}function g(x,M){return l.getCharCountIndicator(x,M)+4}function S(x,M){let T=0;return x.forEach(function(D){const b=g(D.mode,M);T+=b+D.getBitsLength()}),T}function v(x,M){for(let T=1;T<=40;T++)if(S(x,T)<=o.getCapacity(T,M,l.MIXED))return T}o.from=function(M,T){return u.isValid(M)?parseInt(M,10):T},o.getCapacity=function(M,T,D){if(!u.isValid(M))throw new Error("Invalid QR Code version");typeof D>"u"&&(D=l.BYTE);const b=t.getSymbolTotalCodewords(M),E=i.getTotalCodewordsCount(M,T),N=(b-E)*8;if(D===l.MIXED)return N;const I=N-g(D,M);switch(D){case l.NUMERIC:return Math.floor(I/10*3);case l.ALPHANUMERIC:return Math.floor(I/11*2);case l.KANJI:return Math.floor(I/13);case l.BYTE:default:return Math.floor(I/8)}},o.getBestVersionForData=function(M,T){let D;const b=s.from(T,s.M);if(Array.isArray(M)){if(M.length>1)return v(M,b);if(M.length===0)return 1;D=M[0]}else D=M;return p(D.mode,D.getLength(),b)},o.getEncodedBits=function(M){if(!u.isValid(M)||M<7)throw new Error("Invalid QR Code version");let T=M<<12;for(;t.getBCHDigit(T)-h>=0;)T^=d<<t.getBCHDigit(T)-h;return M<<12|T}})(Oh)),Oh}var Bh={},bx;function Cb(){if(bx)return Bh;bx=1;const o=ar(),t=1335,i=21522,s=o.getBCHDigit(t);return Bh.getEncodedBits=function(u,d){const h=u.bit<<3|d;let p=h<<10;for(;o.getBCHDigit(p)-s>=0;)p^=t<<o.getBCHDigit(p)-s;return(h<<10|p)^i},Bh}var zh={},Fh,Tx;function wb(){if(Tx)return Fh;Tx=1;const o=sr();function t(i){this.mode=o.NUMERIC,this.data=i.toString()}return t.getBitsLength=function(s){return 10*Math.floor(s/3)+(s%3?s%3*3+1:0)},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(s){let l,u,d;for(l=0;l+3<=this.data.length;l+=3)u=this.data.substr(l,3),d=parseInt(u,10),s.put(d,10);const h=this.data.length-l;h>0&&(u=this.data.substr(l),d=parseInt(u,10),s.put(d,h*3+1))},Fh=t,Fh}var Hh,Ax;function Nb(){if(Ax)return Hh;Ax=1;const o=sr(),t=["0","1","2","3","4","5","6","7","8","9","A","B","C","D","E","F","G","H","I","J","K","L","M","N","O","P","Q","R","S","T","U","V","W","X","Y","Z"," ","$","%","*","+","-",".","/",":"];function i(s){this.mode=o.ALPHANUMERIC,this.data=s}return i.getBitsLength=function(l){return 11*Math.floor(l/2)+6*(l%2)},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(l){let u;for(u=0;u+2<=this.data.length;u+=2){let d=t.indexOf(this.data[u])*45;d+=t.indexOf(this.data[u+1]),l.put(d,11)}this.data.length%2&&l.put(t.indexOf(this.data[u]),6)},Hh=i,Hh}var Gh,Rx;function Db(){if(Rx)return Gh;Rx=1;const o=sr();function t(i){this.mode=o.BYTE,typeof i=="string"?this.data=new TextEncoder().encode(i):this.data=new Uint8Array(i)}return t.getBitsLength=function(s){return s*8},t.prototype.getLength=function(){return this.data.length},t.prototype.getBitsLength=function(){return t.getBitsLength(this.data.length)},t.prototype.write=function(i){for(let s=0,l=this.data.length;s<l;s++)i.put(this.data[s],8)},Gh=t,Gh}var Vh,Cx;function Lb(){if(Cx)return Vh;Cx=1;const o=sr(),t=ar();function i(s){this.mode=o.KANJI,this.data=s}return i.getBitsLength=function(l){return l*13},i.prototype.getLength=function(){return this.data.length},i.prototype.getBitsLength=function(){return i.getBitsLength(this.data.length)},i.prototype.write=function(s){let l;for(l=0;l<this.data.length;l++){let u=t.toSJIS(this.data[l]);if(u>=33088&&u<=40956)u-=33088;else if(u>=57408&&u<=60351)u-=49472;else throw new Error("Invalid SJIS character: "+this.data[l]+`
Make sure your charset is UTF-8`);u=(u>>>8&255)*192+(u&255),s.put(u,13)}},Vh=i,Vh}var kh={exports:{}},wx;function Ub(){return wx||(wx=1,(function(o){var t={single_source_shortest_paths:function(i,s,l){var u={},d={};d[s]=0;var h=t.PriorityQueue.make();h.push(s,0);for(var p,g,S,v,x,M,T,D,b;!h.empty();){p=h.pop(),g=p.value,v=p.cost,x=i[g]||{};for(S in x)x.hasOwnProperty(S)&&(M=x[S],T=v+M,D=d[S],b=typeof d[S]>"u",(b||D>T)&&(d[S]=T,h.push(S,T),u[S]=g))}if(typeof l<"u"&&typeof d[l]>"u"){var E=["Could not find a path from ",s," to ",l,"."].join("");throw new Error(E)}return u},extract_shortest_path_from_predecessor_list:function(i,s){for(var l=[],u=s;u;)l.push(u),i[u],u=i[u];return l.reverse(),l},find_path:function(i,s,l){var u=t.single_source_shortest_paths(i,s,l);return t.extract_shortest_path_from_predecessor_list(u,l)},PriorityQueue:{make:function(i){var s=t.PriorityQueue,l={},u;i=i||{};for(u in s)s.hasOwnProperty(u)&&(l[u]=s[u]);return l.queue=[],l.sorter=i.sorter||s.default_sorter,l},default_sorter:function(i,s){return i.cost-s.cost},push:function(i,s){var l={value:i,cost:s};this.queue.push(l),this.queue.sort(this.sorter)},pop:function(){return this.queue.shift()},empty:function(){return this.queue.length===0}}};o.exports=t})(kh)),kh.exports}var Nx;function Ob(){return Nx||(Nx=1,(function(o){const t=sr(),i=wb(),s=Nb(),l=Db(),u=Lb(),d=GS(),h=ar(),p=Ub();function g(E){return unescape(encodeURIComponent(E)).length}function S(E,N,I){const L=[];let F;for(;(F=E.exec(I))!==null;)L.push({data:F[0],index:F.index,mode:N,length:F[0].length});return L}function v(E){const N=S(d.NUMERIC,t.NUMERIC,E),I=S(d.ALPHANUMERIC,t.ALPHANUMERIC,E);let L,F;return h.isKanjiModeEnabled()?(L=S(d.BYTE,t.BYTE,E),F=S(d.KANJI,t.KANJI,E)):(L=S(d.BYTE_KANJI,t.BYTE,E),F=[]),N.concat(I,L,F).sort(function(m,A){return m.index-A.index}).map(function(m){return{data:m.data,mode:m.mode,length:m.length}})}function x(E,N){switch(N){case t.NUMERIC:return i.getBitsLength(E);case t.ALPHANUMERIC:return s.getBitsLength(E);case t.KANJI:return u.getBitsLength(E);case t.BYTE:return l.getBitsLength(E)}}function M(E){return E.reduce(function(N,I){const L=N.length-1>=0?N[N.length-1]:null;return L&&L.mode===I.mode?(N[N.length-1].data+=I.data,N):(N.push(I),N)},[])}function T(E){const N=[];for(let I=0;I<E.length;I++){const L=E[I];switch(L.mode){case t.NUMERIC:N.push([L,{data:L.data,mode:t.ALPHANUMERIC,length:L.length},{data:L.data,mode:t.BYTE,length:L.length}]);break;case t.ALPHANUMERIC:N.push([L,{data:L.data,mode:t.BYTE,length:L.length}]);break;case t.KANJI:N.push([L,{data:L.data,mode:t.BYTE,length:g(L.data)}]);break;case t.BYTE:N.push([{data:L.data,mode:t.BYTE,length:g(L.data)}])}}return N}function D(E,N){const I={},L={start:{}};let F=["start"];for(let O=0;O<E.length;O++){const m=E[O],A=[];for(let B=0;B<m.length;B++){const z=m[B],H=""+O+B;A.push(H),I[H]={node:z,lastCount:0},L[H]={};for(let X=0;X<F.length;X++){const K=F[X];I[K]&&I[K].node.mode===z.mode?(L[K][H]=x(I[K].lastCount+z.length,z.mode)-x(I[K].lastCount,z.mode),I[K].lastCount+=z.length):(I[K]&&(I[K].lastCount=z.length),L[K][H]=x(z.length,z.mode)+4+t.getCharCountIndicator(z.mode,N))}}F=A}for(let O=0;O<F.length;O++)L[F[O]].end=0;return{map:L,table:I}}function b(E,N){let I;const L=t.getBestModeForData(E);if(I=t.from(N,L),I!==t.BYTE&&I.bit<L.bit)throw new Error('"'+E+'" cannot be encoded with mode '+t.toString(I)+`.
 Suggested mode is: `+t.toString(L));switch(I===t.KANJI&&!h.isKanjiModeEnabled()&&(I=t.BYTE),I){case t.NUMERIC:return new i(E);case t.ALPHANUMERIC:return new s(E);case t.KANJI:return new u(E);case t.BYTE:return new l(E)}}o.fromArray=function(N){return N.reduce(function(I,L){return typeof L=="string"?I.push(b(L,null)):L.data&&I.push(b(L.data,L.mode)),I},[])},o.fromString=function(N,I){const L=v(N,h.isKanjiModeEnabled()),F=T(L),O=D(F,I),m=p.find_path(O.map,"start","end"),A=[];for(let B=1;B<m.length-1;B++)A.push(O.table[m[B]].node);return o.fromArray(M(A))},o.rawSplit=function(N){return o.fromArray(v(N,h.isKanjiModeEnabled()))}})(zh)),zh}var Dx;function Pb(){if(Dx)return Th;Dx=1;const o=ar(),t=ym(),i=xb(),s=Sb(),l=yb(),u=Mb(),d=Eb(),h=FS(),p=Ab(),g=Rb(),S=Cb(),v=sr(),x=Ob();function M(O,m){const A=O.size,B=u.getPositions(m);for(let z=0;z<B.length;z++){const H=B[z][0],X=B[z][1];for(let K=-1;K<=7;K++)if(!(H+K<=-1||A<=H+K))for(let G=-1;G<=7;G++)X+G<=-1||A<=X+G||(K>=0&&K<=6&&(G===0||G===6)||G>=0&&G<=6&&(K===0||K===6)||K>=2&&K<=4&&G>=2&&G<=4?O.set(H+K,X+G,!0,!0):O.set(H+K,X+G,!1,!0))}}function T(O){const m=O.size;for(let A=8;A<m-8;A++){const B=A%2===0;O.set(A,6,B,!0),O.set(6,A,B,!0)}}function D(O,m){const A=l.getPositions(m);for(let B=0;B<A.length;B++){const z=A[B][0],H=A[B][1];for(let X=-2;X<=2;X++)for(let K=-2;K<=2;K++)X===-2||X===2||K===-2||K===2||X===0&&K===0?O.set(z+X,H+K,!0,!0):O.set(z+X,H+K,!1,!0)}}function b(O,m){const A=O.size,B=g.getEncodedBits(m);let z,H,X;for(let K=0;K<18;K++)z=Math.floor(K/3),H=K%3+A-8-3,X=(B>>K&1)===1,O.set(z,H,X,!0),O.set(H,z,X,!0)}function E(O,m,A){const B=O.size,z=S.getEncodedBits(m,A);let H,X;for(H=0;H<15;H++)X=(z>>H&1)===1,H<6?O.set(H,8,X,!0):H<8?O.set(H+1,8,X,!0):O.set(B-15+H,8,X,!0),H<8?O.set(8,B-H-1,X,!0):H<9?O.set(8,15-H-1+1,X,!0):O.set(8,15-H-1,X,!0);O.set(B-8,8,1,!0)}function N(O,m){const A=O.size;let B=-1,z=A-1,H=7,X=0;for(let K=A-1;K>0;K-=2)for(K===6&&K--;;){for(let G=0;G<2;G++)if(!O.isReserved(z,K-G)){let te=!1;X<m.length&&(te=(m[X]>>>H&1)===1),O.set(z,K-G,te),H--,H===-1&&(X++,H=7)}if(z+=B,z<0||A<=z){z-=B,B=-B;break}}}function I(O,m,A){const B=new i;A.forEach(function(G){B.put(G.mode.bit,4),B.put(G.getLength(),v.getCharCountIndicator(G.mode,O)),G.write(B)});const z=o.getSymbolTotalCodewords(O),H=h.getTotalCodewordsCount(O,m),X=(z-H)*8;for(B.getLengthInBits()+4<=X&&B.put(0,4);B.getLengthInBits()%8!==0;)B.putBit(0);const K=(X-B.getLengthInBits())/8;for(let G=0;G<K;G++)B.put(G%2?17:236,8);return L(B,O,m)}function L(O,m,A){const B=o.getSymbolTotalCodewords(m),z=h.getTotalCodewordsCount(m,A),H=B-z,X=h.getBlocksCount(m,A),K=B%X,G=X-K,te=Math.floor(B/X),Z=Math.floor(H/X),Y=Z+1,he=te-Z,re=new p(he);let fe=0;const Ee=new Array(X),Ve=new Array(X);let $e=0;const U=new Uint8Array(O.buffer);for(let Le=0;Le<X;Le++){const Je=Le<G?Z:Y;Ee[Le]=U.slice(fe,fe+Je),Ve[Le]=re.encode(Ee[Le]),fe+=Je,$e=Math.max($e,Je)}const ee=new Uint8Array(B);let ve=0,ye,Me;for(ye=0;ye<$e;ye++)for(Me=0;Me<X;Me++)ye<Ee[Me].length&&(ee[ve++]=Ee[Me][ye]);for(ye=0;ye<he;ye++)for(Me=0;Me<X;Me++)ee[ve++]=Ve[Me][ye];return ee}function F(O,m,A,B){let z;if(Array.isArray(O))z=x.fromArray(O);else if(typeof O=="string"){let te=m;if(!te){const Z=x.rawSplit(O);te=g.getBestVersionForData(Z,A)}z=x.fromString(O,te||40)}else throw new Error("Invalid data");const H=g.getBestVersionForData(z,A);if(!H)throw new Error("The amount of data is too big to be stored in a QR Code");if(!m)m=H;else if(m<H)throw new Error(`
The chosen QR Code version cannot contain this amount of data.
Minimum version required to store current data is: `+H+`.
`);const X=I(m,A,z),K=o.getSymbolSize(m),G=new s(K);return M(G,m),T(G),D(G,m),E(G,A,0),m>=7&&b(G,m),N(G,X),isNaN(B)&&(B=d.getBestMask(G,E.bind(null,G,A))),d.applyMask(B,G),E(G,A,B),{modules:G,version:m,errorCorrectionLevel:A,maskPattern:B,segments:z}}return Th.create=function(m,A){if(typeof m>"u"||m==="")throw new Error("No input text");let B=t.M,z,H;return typeof A<"u"&&(B=t.from(A.errorCorrectionLevel,t.M),z=g.from(A.version),H=d.from(A.maskPattern),A.toSJISFunc&&o.setToSJISFunction(A.toSJISFunc)),F(m,z,B,H)},Th}var Xh={},qh={},Lx;function VS(){return Lx||(Lx=1,(function(o){function t(i){if(typeof i=="number"&&(i=i.toString()),typeof i!="string")throw new Error("Color should be defined as hex string");let s=i.slice().replace("#","").split("");if(s.length<3||s.length===5||s.length>8)throw new Error("Invalid hex color: "+i);(s.length===3||s.length===4)&&(s=Array.prototype.concat.apply([],s.map(function(u){return[u,u]}))),s.length===6&&s.push("F","F");const l=parseInt(s.join(""),16);return{r:l>>24&255,g:l>>16&255,b:l>>8&255,a:l&255,hex:"#"+s.slice(0,6).join("")}}o.getOptions=function(s){s||(s={}),s.color||(s.color={});const l=typeof s.margin>"u"||s.margin===null||s.margin<0?4:s.margin,u=s.width&&s.width>=21?s.width:void 0,d=s.scale||4;return{width:u,scale:u?4:d,margin:l,color:{dark:t(s.color.dark||"#000000ff"),light:t(s.color.light||"#ffffffff")},type:s.type,rendererOpts:s.rendererOpts||{}}},o.getScale=function(s,l){return l.width&&l.width>=s+l.margin*2?l.width/(s+l.margin*2):l.scale},o.getImageWidth=function(s,l){const u=o.getScale(s,l);return Math.floor((s+l.margin*2)*u)},o.qrToImageData=function(s,l,u){const d=l.modules.size,h=l.modules.data,p=o.getScale(d,u),g=Math.floor((d+u.margin*2)*p),S=u.margin*p,v=[u.color.light,u.color.dark];for(let x=0;x<g;x++)for(let M=0;M<g;M++){let T=(x*g+M)*4,D=u.color.light;if(x>=S&&M>=S&&x<g-S&&M<g-S){const b=Math.floor((x-S)/p),E=Math.floor((M-S)/p);D=v[h[b*d+E]?1:0]}s[T++]=D.r,s[T++]=D.g,s[T++]=D.b,s[T]=D.a}}})(qh)),qh}var Ux;function Ib(){return Ux||(Ux=1,(function(o){const t=VS();function i(l,u,d){l.clearRect(0,0,u.width,u.height),u.style||(u.style={}),u.height=d,u.width=d,u.style.height=d+"px",u.style.width=d+"px"}function s(){try{return document.createElement("canvas")}catch{throw new Error("You need to specify a canvas element")}}o.render=function(u,d,h){let p=h,g=d;typeof p>"u"&&(!d||!d.getContext)&&(p=d,d=void 0),d||(g=s()),p=t.getOptions(p);const S=t.getImageWidth(u.modules.size,p),v=g.getContext("2d"),x=v.createImageData(S,S);return t.qrToImageData(x.data,u,p),i(v,g,S),v.putImageData(x,0,0),g},o.renderToDataURL=function(u,d,h){let p=h;typeof p>"u"&&(!d||!d.getContext)&&(p=d,d=void 0),p||(p={});const g=o.render(u,d,p),S=p.type||"image/png",v=p.rendererOpts||{};return g.toDataURL(S,v.quality)}})(Xh)),Xh}var Wh={},Ox;function Bb(){if(Ox)return Wh;Ox=1;const o=VS();function t(l,u){const d=l.a/255,h=u+'="'+l.hex+'"';return d<1?h+" "+u+'-opacity="'+d.toFixed(2).slice(1)+'"':h}function i(l,u,d){let h=l+u;return typeof d<"u"&&(h+=" "+d),h}function s(l,u,d){let h="",p=0,g=!1,S=0;for(let v=0;v<l.length;v++){const x=Math.floor(v%u),M=Math.floor(v/u);!x&&!g&&(g=!0),l[v]?(S++,v>0&&x>0&&l[v-1]||(h+=g?i("M",x+d,.5+M+d):i("m",p,0),p=0,g=!1),x+1<u&&l[v+1]||(h+=i("h",S),S=0)):p++}return h}return Wh.render=function(u,d,h){const p=o.getOptions(d),g=u.modules.size,S=u.modules.data,v=g+p.margin*2,x=p.color.light.a?"<path "+t(p.color.light,"fill")+' d="M0 0h'+v+"v"+v+'H0z"/>':"",M="<path "+t(p.color.dark,"stroke")+' d="'+s(S,g,p.margin)+'"/>',T='viewBox="0 0 '+v+" "+v+'"',b='<svg xmlns="http://www.w3.org/2000/svg" '+(p.width?'width="'+p.width+'" height="'+p.width+'" ':"")+T+' shape-rendering="crispEdges">'+x+M+`</svg>
`;return typeof h=="function"&&h(null,b),b},Wh}var Px;function zb(){if(Px)return Qr;Px=1;const o=_b(),t=Pb(),i=Ib(),s=Bb();function l(u,d,h,p,g){const S=[].slice.call(arguments,1),v=S.length,x=typeof S[v-1]=="function";if(!x&&!o())throw new Error("Callback required as last argument");if(x){if(v<2)throw new Error("Too few arguments provided");v===2?(g=h,h=d,d=p=void 0):v===3&&(d.getContext&&typeof g>"u"?(g=p,p=void 0):(g=p,p=h,h=d,d=void 0))}else{if(v<1)throw new Error("Too few arguments provided");return v===1?(h=d,d=p=void 0):v===2&&!d.getContext&&(p=h,h=d,d=void 0),new Promise(function(M,T){try{const D=t.create(h,p);M(u(D,d,p))}catch(D){T(D)}})}try{const M=t.create(h,p);g(null,u(M,d,p))}catch(M){g(M)}}return Qr.create=t.create,Qr.toCanvas=l.bind(null,i.render),Qr.toDataURL=l.bind(null,i.renderToDataURL),Qr.toString=l.bind(null,function(u,d,h){return s.render(u,h)}),Qr}var Fb=zb();const Hb=xm(Fb);function Gb({paymentTarget:o,onClose:t}){const[i,s]=Lt.useState(""),[l,u]=Lt.useState(!1),d=o?pb({courseTitle:o.title,amount:o.amount}):"";if(Lt.useEffect(()=>{if(!d)return;let g=!1;return Hb.toDataURL(d,{width:240,margin:2,color:{dark:"#0f2544",light:"#ffffff"}}).then(S=>{g||s(S)}).catch(()=>{g||s("")}),()=>{g=!0}},[d]),Lt.useEffect(()=>{if(!o)return;const g=S=>{S.key==="Escape"&&t()};return window.addEventListener("keydown",g),()=>window.removeEventListener("keydown",g)},[o,t]),!o)return null;const h=async()=>{try{await navigator.clipboard.writeText(Zt.upiId),u(!0),setTimeout(()=>u(!1),2e3)}catch{}},p=`Hello Jaya Institute! I am paying the fee via UPI (${Zt.upiId}) for:
Course: ${o.title}${o.feeLabel?`
Fee: ${o.feeLabel}`:""}
Please confirm my admission batch.`;return y.jsx("div",{className:"lightbox-backdrop",onClick:t,role:"dialog","aria-modal":"true","aria-label":"UPI Fee Payment",children:y.jsxs("div",{className:"upi-modal",onClick:g=>g.stopPropagation(),children:[y.jsx("button",{type:"button",className:"upi-close","aria-label":"Close payment modal",onClick:t,children:y.jsx(Cp,{size:20})}),y.jsxs("div",{className:"upi-header",children:[y.jsxs("span",{className:"upi-pill",children:[y.jsx(BS,{size:14}),"Official UPI Payment"]}),y.jsx("h3",{children:o.title}),y.jsx("p",{className:"upi-amount-line",children:o.feeLabel?y.jsxs(y.Fragment,{children:["Payable Fee: ",y.jsx("strong",{children:o.feeLabel})]}):"Pay Admission / Batch Fee via any UPI App"})]}),y.jsxs("div",{className:"upi-qr-box",children:[i?y.jsx("img",{src:i,alt:`UPI QR Code for ${Zt.upiId}`,className:"upi-qr-img"}):y.jsx("div",{className:"upi-qr-placeholder",children:"Generating QR..."}),y.jsx("span",{className:"upi-scan-hint",children:"Scan with PhonePe, Google Pay, Paytm or BHIM"})]}),y.jsxs("div",{className:"upi-id-bar",children:[y.jsxs("div",{children:[y.jsx("span",{className:"upi-id-label",children:"Official UPI ID"}),y.jsx("strong",{className:"upi-id-value",children:Zt.upiId})]}),y.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",onClick:h,children:[l?y.jsx(IE,{size:15}):y.jsx(WE,{size:15}),l?"Copied!":"Copy UPI"]})]}),y.jsxs("div",{className:"upi-actions",children:[y.jsxs("a",{href:d,className:"btn btn-primary",style:{width:"100%"},children:[y.jsx(zS,{size:18}),"Pay Now in UPI App",y.jsx(IS,{size:15})]}),y.jsxs("a",{href:`https://wa.me/${Zt.whatsappNumber}?text=${encodeURIComponent(p)}`,target:"_blank",rel:"noreferrer",className:"btn btn-whatsapp",style:{width:"100%"},children:[y.jsx(Ap,{size:18}),"Send Payment Screenshot on WhatsApp"]})]})]})})}function Vb(){const o=Lt.useRef(null),t=Lt.useRef(null),i=Lt.useRef(null),[s,l]=Lt.useState({visible:!1,hovering:!1,pressed:!1});return Lt.useEffect(()=>{const u=window.matchMedia("(pointer: fine)").matches,d=window.matchMedia("(prefers-reduced-motion: reduce)").matches;if(!u||d)return;let h=-100,p=-100,g=-100,S=-100,v=null;const x="a, button, input, select, textarea, .gallery-card, .course-card, .online-card, .service-card, .filter-tab",M=N=>{h=N.clientX,p=N.clientY,o.current&&(o.current.style.transform=`translate3d(${h}px, ${p}px, 0)`),i.current&&(i.current.style.transform=`translate3d(${h}px, ${p}px, 0)`);const I=N.target.closest(".btn, .filter-tab");if(I){const F=I.getBoundingClientRect();I.style.setProperty("--mx",`${N.clientX-F.left}px`),I.style.setProperty("--my",`${N.clientY-F.top}px`)}const L=!!N.target.closest(x);l(F=>F.visible&&F.hovering===L?F:{...F,visible:!0,hovering:L})},T=()=>{l(N=>({...N,pressed:!0}))},D=()=>{l(N=>({...N,pressed:!1}))},b=()=>{l(N=>({...N,visible:!1,hovering:!1,pressed:!1}))},E=()=>{g+=(h-g)*.18,S+=(p-S)*.18,t.current&&(t.current.style.transform=`translate3d(${g}px, ${S}px, 0)`),v=requestAnimationFrame(E)};return window.addEventListener("mousemove",M,{passive:!0}),window.addEventListener("mousedown",T),window.addEventListener("mouseup",D),document.addEventListener("mouseleave",b),v=requestAnimationFrame(E),()=>{window.removeEventListener("mousemove",M),window.removeEventListener("mousedown",T),window.removeEventListener("mouseup",D),document.removeEventListener("mouseleave",b),v&&cancelAnimationFrame(v)}},[]),s.visible?y.jsxs("div",{className:"reactive-cursor-layer","aria-hidden":"true",children:[y.jsx("div",{ref:i,className:"cursor-ambient-glow"}),y.jsx("div",{ref:t,className:`cursor-ring ${s.hovering?"is-hovering":""} ${s.pressed?"is-pressed":""}`}),y.jsx("div",{ref:o,className:`cursor-dot ${s.hovering?"is-hovering":""} ${s.pressed?"is-pressed":""}`})]}):null}/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Mm="187",kb=0,Ix=1,Xb=2,wu=1,qb=2,Al=3,tr=0,li=1,Oa=2,mo=0,Cl=1,Bx=2,zx=3,Fx=4,Wb=5,ho=100,jb=101,Yb=102,Zb=103,Kb=104,Qb=200,Jb=201,$b=202,eT=203,kS=204,XS=205,tT=206,nT=207,iT=208,aT=209,sT=210,rT=211,oT=212,lT=213,cT=214,wp=0,Np=1,Dp=2,wl=3,Lp=4,Up=5,Op=6,Pp=7,qS=0,uT=1,fT=2,Ba=0,WS=1,jS=2,YS=3,Em=4,ZS=5,KS=6,QS=7,JS=300,_o=301,Nl=302,jh=303,Yh=304,Ip=1e3,Ia=1001,Bp=1002,Gn=1003,dT=1004,ou=1005,oi=1006,Zh=1007,Es=1008,Si=1009,$S=1010,ey=1011,Dl=1012,bm=1013,fa=1014,la=1015,da=1016,Tm=1017,Am=1018,xo=1020,ty=35902,ny=35899,iy=1021,ay=1022,ca=1023,Ts=1026,bs=1027,sy=1028,Rm=1029,nr=1030,Cm=1031,wm=1033,Nu=33776,Du=33777,Lu=33778,Uu=33779,zp=35840,Fp=35841,Hp=35842,Gp=35843,Vp=36196,kp=37492,Xp=37496,qp=37488,Wp=37489,Iu=37490,jp=37491,Yp=37808,Zp=37809,Kp=37810,Qp=37811,Jp=37812,$p=37813,em=37814,tm=37815,nm=37816,im=37817,am=37818,sm=37819,rm=37820,om=37821,lm=36492,cm=36494,um=36495,fm=36283,dm=36284,Bu=36285,hm=36286,hT=3200,pm=0,pT=1,Ms="",$n="srgb",zu="srgb-linear",Fu="linear",Wt="srgb",Kh=7680,mT=519,gT=512,vT=513,_T=514,ry=515,xT=516,ST=517,oy=518,ly=519,yT=35044,Hx="300 es",Wi=2e3,Ll=2001;function MT(o){for(let t=o.length-1;t>=0;--t)if(o[t]>=65535)return!0;return!1}function Ul(o){return document.createElementNS("http://www.w3.org/1999/xhtml",o)}function ET(){const o=Ul("canvas");return o.style.display="block",o}const Gx={};function Vx(...o){const t="THREE."+o.shift();console.log(t,...o)}function cy(o){const t=o[0];if(typeof t=="string"&&t.startsWith("TSL:")){const i=o[1];i&&i.isStackTrace?o[0]+=" "+i.getLocation():o[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return o}function lt(...o){o=cy(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.warn(i.getError(t)):console.warn(t,...o)}}function It(...o){o=cy(o);const t="THREE."+o.shift();{const i=o[0];i&&i.isStackTrace?console.error(i.getError(t)):console.error(t,...o)}}function go(...o){const t=o.join(" ");t in Gx||(Gx[t]=!0,lt(...o))}function bT(o,t,i){return new Promise(function(s,l){function u(){switch(o.clientWaitSync(t,o.SYNC_FLUSH_COMMANDS_BIT,0)){case o.WAIT_FAILED:l();break;case o.TIMEOUT_EXPIRED:setTimeout(u,i);break;default:s()}}setTimeout(u,i)})}const TT={[wp]:wp,[Dp]:Op,[Lp]:Lp,[wl]:Up,[Np]:Np,[Op]:Dp,[Pp]:Pp,[Up]:wl};class rr{addEventListener(t,i){this._listeners===void 0&&(this._listeners={});const s=this._listeners;s[t]===void 0&&(s[t]=[]),s[t].indexOf(i)===-1&&s[t].push(i)}hasEventListener(t,i){const s=this._listeners;return s===void 0?!1:s[t]!==void 0&&s[t].indexOf(i)!==-1}removeEventListener(t,i){const s=this._listeners;if(s===void 0)return;const l=s[t];if(l!==void 0){const u=l.indexOf(i);u!==-1&&l.splice(u,1)}}dispatchEvent(t){const i=this._listeners;if(i===void 0)return;const s=i[t.type];if(s!==void 0){t.target=this;const l=s.slice(0);for(let u=0,d=l.length;u<d;u++)l[u].call(this,t);t.target=null}}}const Xn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Qh=Math.PI/180,mm=180/Math.PI;function Pl(){const o=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0,s=Math.random()*4294967295|0;return(Xn[o&255]+Xn[o>>8&255]+Xn[o>>16&255]+Xn[o>>24&255]+"-"+Xn[t&255]+Xn[t>>8&255]+"-"+Xn[t>>16&15|64]+Xn[t>>24&255]+"-"+Xn[i&63|128]+Xn[i>>8&255]+"-"+Xn[i>>16&255]+Xn[i>>24&255]+Xn[s&255]+Xn[s>>8&255]+Xn[s>>16&255]+Xn[s>>24&255]).toLowerCase()}function At(o,t,i){return Math.max(t,Math.min(i,o))}function AT(o,t){return(o%t+t)%t}function Jh(o,t,i){return(1-i)*o+i*t}function RT(o){return Math.pow(2,Math.floor(Math.log(o)/Math.LN2))}function Nm(o){switch(o.constructor){case Uint32Array:return 4294967295;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 2147483647;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function CT(o,t){if(t.constructor===Float32Array)return o;const i=Nm(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.max(o/i,-1)}function wT(o,t){if(t.constructor===Float32Array)return o;const i=Nm(t);if(i===void 0)throw new Error("THREE.MathUtils: Invalid component type.");return Math.round(o*i)}const Gm=class Gm{constructor(t=0,i=0){this.x=t,this.y=i}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,i){return this.x=t,this.y=i,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;default:throw new Error("THREE.Vector2: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const i=this.x,s=this.y,l=t.elements;return this.x=l[0]*i+l[3]*s+l[6],this.y=l[1]*i+l[4]*s+l[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,i){return this.x=At(this.x,t.x,i.x),this.y=At(this.y,t.y,i.y),this}clampScalar(t,i){return this.x=At(this.x,t,i),this.y=At(this.y,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(At(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(At(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y;return i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this}rotateAround(t,i){const s=Math.cos(i),l=Math.sin(i),u=this.x-t.x,d=this.y-t.y;return this.x=u*s-d*l+t.x,this.y=u*l+d*s+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}};Gm.prototype.isVector2=!0;let Et=Gm;class Mo{constructor(t=0,i=0,s=0,l=1){this.isQuaternion=!0,this._x=t,this._y=i,this._z=s,this._w=l}static slerpFlat(t,i,s,l,u,d,h){let p=s[l+0],g=s[l+1],S=s[l+2],v=s[l+3],x=u[d+0],M=u[d+1],T=u[d+2],D=u[d+3];if(v!==D||p!==x||g!==M||S!==T){let b=p*x+g*M+S*T+v*D;b<0&&(x=-x,M=-M,T=-T,D=-D,b=-b);let E=1-h;if(b<.9995){const N=Math.acos(b),I=Math.sin(N);E=Math.sin(E*N)/I,h=Math.sin(h*N)/I,p=p*E+x*h,g=g*E+M*h,S=S*E+T*h,v=v*E+D*h}else{p=p*E+x*h,g=g*E+M*h,S=S*E+T*h,v=v*E+D*h;const N=1/Math.sqrt(p*p+g*g+S*S+v*v);p*=N,g*=N,S*=N,v*=N}}t[i]=p,t[i+1]=g,t[i+2]=S,t[i+3]=v}static multiplyQuaternionsFlat(t,i,s,l,u,d){const h=s[l],p=s[l+1],g=s[l+2],S=s[l+3],v=u[d],x=u[d+1],M=u[d+2],T=u[d+3];return t[i]=h*T+S*v+p*M-g*x,t[i+1]=p*T+S*x+g*v-h*M,t[i+2]=g*T+S*M+h*x-p*v,t[i+3]=S*T-h*v-p*x-g*M,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,i,s,l){return this._x=t,this._y=i,this._z=s,this._w=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,i=!0){const s=t._x,l=t._y,u=t._z,d=t._order,h=Math.cos,p=Math.sin,g=h(s/2),S=h(l/2),v=h(u/2),x=p(s/2),M=p(l/2),T=p(u/2);switch(d){case"XYZ":this._x=x*S*v+g*M*T,this._y=g*M*v-x*S*T,this._z=g*S*T+x*M*v,this._w=g*S*v-x*M*T;break;case"YXZ":this._x=x*S*v+g*M*T,this._y=g*M*v-x*S*T,this._z=g*S*T-x*M*v,this._w=g*S*v+x*M*T;break;case"ZXY":this._x=x*S*v-g*M*T,this._y=g*M*v+x*S*T,this._z=g*S*T+x*M*v,this._w=g*S*v-x*M*T;break;case"ZYX":this._x=x*S*v-g*M*T,this._y=g*M*v+x*S*T,this._z=g*S*T-x*M*v,this._w=g*S*v+x*M*T;break;case"YZX":this._x=x*S*v+g*M*T,this._y=g*M*v+x*S*T,this._z=g*S*T-x*M*v,this._w=g*S*v-x*M*T;break;case"XZY":this._x=x*S*v-g*M*T,this._y=g*M*v-x*S*T,this._z=g*S*T+x*M*v,this._w=g*S*v+x*M*T;break;default:lt("Quaternion: .setFromEuler() encountered an unknown order: "+d)}return i===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,i){const s=i/2,l=Math.sin(s);return this._x=t.x*l,this._y=t.y*l,this._z=t.z*l,this._w=Math.cos(s),this._onChangeCallback(),this}setFromRotationMatrix(t){const i=t.elements,s=i[0],l=i[4],u=i[8],d=i[1],h=i[5],p=i[9],g=i[2],S=i[6],v=i[10],x=s+h+v;if(x>0){const M=.5/Math.sqrt(x+1);this._w=.25/M,this._x=(S-p)*M,this._y=(u-g)*M,this._z=(d-l)*M}else if(s>h&&s>v){const M=2*Math.sqrt(1+s-h-v);this._w=(S-p)/M,this._x=.25*M,this._y=(l+d)/M,this._z=(u+g)/M}else if(h>v){const M=2*Math.sqrt(1+h-s-v);this._w=(u-g)/M,this._x=(l+d)/M,this._y=.25*M,this._z=(p+S)/M}else{const M=2*Math.sqrt(1+v-s-h);this._w=(d-l)/M,this._x=(u+g)/M,this._y=(p+S)/M,this._z=.25*M}return this._onChangeCallback(),this}setFromUnitVectors(t,i){let s=t.dot(i)+1;return s<1e-8?(s=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=s):(this._x=0,this._y=-t.z,this._z=t.y,this._w=s)):(this._x=t.y*i.z-t.z*i.y,this._y=t.z*i.x-t.x*i.z,this._z=t.x*i.y-t.y*i.x,this._w=s),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(At(this.dot(t),-1,1)))}rotateTowards(t,i){const s=this.angleTo(t);if(s===0)return this;const l=Math.min(1,i/s);return this.slerp(t,l),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,i){const s=t._x,l=t._y,u=t._z,d=t._w,h=i._x,p=i._y,g=i._z,S=i._w;return this._x=s*S+d*h+l*g-u*p,this._y=l*S+d*p+u*h-s*g,this._z=u*S+d*g+s*p-l*h,this._w=d*S-s*h-l*p-u*g,this._onChangeCallback(),this}slerp(t,i){let s=t._x,l=t._y,u=t._z,d=t._w,h=this.dot(t);h<0&&(s=-s,l=-l,u=-u,d=-d,h=-h);let p=1-i;if(h<.9995){const g=Math.acos(h),S=Math.sin(g);p=Math.sin(p*g)/S,i=Math.sin(i*g)/S,this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+d*i,this._onChangeCallback()}else this._x=this._x*p+s*i,this._y=this._y*p+l*i,this._z=this._z*p+u*i,this._w=this._w*p+d*i,this.normalize();return this}slerpQuaternions(t,i,s){return this.copy(t).slerp(i,s)}random(){const t=2*Math.PI*Math.random(),i=2*Math.PI*Math.random(),s=Math.random(),l=Math.sqrt(1-s),u=Math.sqrt(s);return this.set(l*Math.sin(t),l*Math.cos(t),u*Math.sin(i),u*Math.cos(i))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,i=0){return this._x=t[i],this._y=t[i+1],this._z=t[i+2],this._w=t[i+3],this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._w,t}fromBufferAttribute(t,i){return this._x=t.getX(i),this._y=t.getY(i),this._z=t.getZ(i),this._w=t.getW(i),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}const Vm=class Vm{constructor(t=0,i=0,s=0){this.x=t,this.y=i,this.z=s}set(t,i,s){return s===void 0&&(s=this.z),this.x=t,this.y=i,this.z=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;default:throw new Error("THREE.Vector3: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,i){return this.x=t.x*i.x,this.y=t.y*i.y,this.z=t.z*i.z,this}applyEuler(t){return this.applyQuaternion(kx.setFromEuler(t))}applyAxisAngle(t,i){return this.applyQuaternion(kx.setFromAxisAngle(t,i))}applyMatrix3(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[3]*s+u[6]*l,this.y=u[1]*i+u[4]*s+u[7]*l,this.z=u[2]*i+u[5]*s+u[8]*l,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=t.elements,d=1/(u[3]*i+u[7]*s+u[11]*l+u[15]);return this.x=(u[0]*i+u[4]*s+u[8]*l+u[12])*d,this.y=(u[1]*i+u[5]*s+u[9]*l+u[13])*d,this.z=(u[2]*i+u[6]*s+u[10]*l+u[14])*d,this}applyQuaternion(t){const i=this.x,s=this.y,l=this.z,u=t.x,d=t.y,h=t.z,p=t.w,g=2*(d*l-h*s),S=2*(h*i-u*l),v=2*(u*s-d*i);return this.x=i+p*g+d*v-h*S,this.y=s+p*S+h*g-u*v,this.z=l+p*v+u*S-d*g,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const i=this.x,s=this.y,l=this.z,u=t.elements;return this.x=u[0]*i+u[4]*s+u[8]*l,this.y=u[1]*i+u[5]*s+u[9]*l,this.z=u[2]*i+u[6]*s+u[10]*l,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,i){return this.x=At(this.x,t.x,i.x),this.y=At(this.y,t.y,i.y),this.z=At(this.z,t.z,i.z),this}clampScalar(t,i){return this.x=At(this.x,t,i),this.y=At(this.y,t,i),this.z=At(this.z,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(At(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,i){const s=t.x,l=t.y,u=t.z,d=i.x,h=i.y,p=i.z;return this.x=l*p-u*h,this.y=u*d-s*p,this.z=s*h-l*d,this}projectOnVector(t){const i=t.lengthSq();if(i===0)return this.set(0,0,0);const s=t.dot(this)/i;return this.copy(t).multiplyScalar(s)}projectOnPlane(t){return $h.copy(this).projectOnVector(t),this.sub($h)}reflect(t){return this.sub($h.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const i=Math.sqrt(this.lengthSq()*t.lengthSq());if(i===0)return Math.PI/2;const s=this.dot(t)/i;return Math.acos(At(s,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const i=this.x-t.x,s=this.y-t.y,l=this.z-t.z;return i*i+s*s+l*l}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,i,s){const l=Math.sin(i)*t;return this.x=l*Math.sin(s),this.y=Math.cos(i)*t,this.z=l*Math.cos(s),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,i,s){return this.x=t*Math.sin(i),this.y=s,this.z=t*Math.cos(i),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this}setFromMatrixScale(t){const i=this.setFromMatrixColumn(t,0).length(),s=this.setFromMatrixColumn(t,1).length(),l=this.setFromMatrixColumn(t,2).length();return this.x=i,this.y=s,this.z=l,this}setFromMatrixColumn(t,i){return this.fromArray(t.elements,i*4)}setFromMatrix3Column(t,i){return this.fromArray(t.elements,i*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,i=Math.random()*2-1,s=Math.sqrt(1-i*i);return this.x=s*Math.cos(t),this.y=i,this.z=s*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}};Vm.prototype.isVector3=!0;let ue=Vm;const $h=new ue,kx=new Mo,km=class km{constructor(t,i,s,l,u,d,h,p,g){this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,d,h,p,g)}set(t,i,s,l,u,d,h,p,g){const S=this.elements;return S[0]=t,S[1]=l,S[2]=h,S[3]=i,S[4]=u,S[5]=p,S[6]=s,S[7]=d,S[8]=g,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],this}extractBasis(t,i,s){return t.setFromMatrix3Column(this,0),i.setFromMatrix3Column(this,1),s.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const i=t.elements;return this.set(i[0],i[4],i[8],i[1],i[5],i[9],i[2],i[6],i[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,d=s[0],h=s[3],p=s[6],g=s[1],S=s[4],v=s[7],x=s[2],M=s[5],T=s[8],D=l[0],b=l[3],E=l[6],N=l[1],I=l[4],L=l[7],F=l[2],O=l[5],m=l[8];return u[0]=d*D+h*N+p*F,u[3]=d*b+h*I+p*O,u[6]=d*E+h*L+p*m,u[1]=g*D+S*N+v*F,u[4]=g*b+S*I+v*O,u[7]=g*E+S*L+v*m,u[2]=x*D+M*N+T*F,u[5]=x*b+M*I+T*O,u[8]=x*E+M*L+T*m,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[3]*=t,i[6]*=t,i[1]*=t,i[4]*=t,i[7]*=t,i[2]*=t,i[5]*=t,i[8]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],d=t[4],h=t[5],p=t[6],g=t[7],S=t[8];return i*d*S-i*h*g-s*u*S+s*h*p+l*u*g-l*d*p}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],d=t[4],h=t[5],p=t[6],g=t[7],S=t[8],v=S*d-h*g,x=h*p-S*u,M=g*u-d*p,T=i*v+s*x+l*M;if(T===0)return this.set(0,0,0,0,0,0,0,0,0);const D=1/T;return t[0]=v*D,t[1]=(l*g-S*s)*D,t[2]=(h*s-l*d)*D,t[3]=x*D,t[4]=(S*i-l*p)*D,t[5]=(l*u-h*i)*D,t[6]=M*D,t[7]=(s*p-g*i)*D,t[8]=(d*i-s*u)*D,this}transpose(){let t;const i=this.elements;return t=i[1],i[1]=i[3],i[3]=t,t=i[2],i[2]=i[6],i[6]=t,t=i[5],i[5]=i[7],i[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const i=this.elements;return t[0]=i[0],t[1]=i[3],t[2]=i[6],t[3]=i[1],t[4]=i[4],t[5]=i[7],t[6]=i[2],t[7]=i[5],t[8]=i[8],this}setUvTransform(t,i,s,l,u,d,h){const p=Math.cos(u),g=Math.sin(u);return this.set(s*p,s*g,-s*(p*d+g*h)+d+t,-l*g,l*p,-l*(-g*d+p*h)+h+i,0,0,1),this}scale(t,i){return go("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(ep.makeScale(t,i)),this}rotate(t){return go("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(ep.makeRotation(-t)),this}translate(t,i){return go("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(ep.makeTranslation(t,i)),this}makeTranslation(t,i){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,i,0,0,1),this}makeRotation(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,s,i,0,0,0,1),this}makeScale(t,i){return this.set(t,0,0,0,i,0,0,0,1),this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<9;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<9;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t}clone(){return new this.constructor().fromArray(this.elements)}};km.prototype.isMatrix3=!0;let ut=km;const ep=new ut,Xx=new ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qx=new ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function NT(){const o={enabled:!0,workingColorSpace:zu,spaces:{},convert:function(l,u,d){return this.enabled===!1||u===d||!u||!d||(this.spaces[u].transfer===Wt&&(l.r=za(l.r),l.g=za(l.g),l.b=za(l.b)),this.spaces[u].primaries!==this.spaces[d].primaries&&(l.applyMatrix3(this.spaces[u].toXYZ),l.applyMatrix3(this.spaces[d].fromXYZ)),this.spaces[d].transfer===Wt&&(l.r=vo(l.r),l.g=vo(l.g),l.b=vo(l.b))),l},workingToColorSpace:function(l,u){return this.convert(l,this.workingColorSpace,u)},colorSpaceToWorking:function(l,u){return this.convert(l,u,this.workingColorSpace)},getPrimaries:function(l){return this.spaces[l].primaries},getTransfer:function(l){return l===Ms?Fu:this.spaces[l].transfer},getToneMappingMode:function(l){return this.spaces[l].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(l,u=this.workingColorSpace){return l.fromArray(this.spaces[u].luminanceCoefficients)},define:function(l){Object.assign(this.spaces,l)},_getMatrix:function(l,u,d){return l.copy(this.spaces[d].fromXYZ).multiply(this.spaces[u].toXYZ)},_getDrawingBufferColorSpace:function(l){return this.spaces[l].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(l=this.workingColorSpace){return this.spaces[l].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],i=[.2126,.7152,.0722],s=[.3127,.329];return o.define({[zu]:{primaries:t,whitePoint:s,transfer:Fu,toXYZ:Xx,fromXYZ:qx,luminanceCoefficients:i,workingColorSpaceConfig:{unpackColorSpace:$n},outputColorSpaceConfig:{drawingBufferColorSpace:$n}},[$n]:{primaries:t,whitePoint:s,transfer:Wt,toXYZ:Xx,fromXYZ:qx,luminanceCoefficients:i,outputColorSpaceConfig:{drawingBufferColorSpace:$n}}}),o}const Ct=NT();function za(o){return o<.04045?o*.0773993808:Math.pow(o*.9478672986+.0521327014,2.4)}function vo(o){return o<.0031308?o*12.92:1.055*Math.pow(o,.41666)-.055}let Jr;class DT{static getDataURL(t,i="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let s;if(t instanceof HTMLCanvasElement)s=t;else{Jr===void 0&&(Jr=Ul("canvas")),Jr.width=t.width,Jr.height=t.height;const l=Jr.getContext("2d");t instanceof ImageData?l.putImageData(t,0,0):l.drawImage(t,0,0,t.width,t.height),s=Jr}return s.toDataURL(i)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const i=Ul("canvas");i.width=t.width,i.height=t.height;const s=i.getContext("2d");s.drawImage(t,0,0,t.width,t.height);const l=s.getImageData(0,0,t.width,t.height),u=l.data;for(let d=0;d<u.length;d++)u[d]=za(u[d]/255)*255;return s.putImageData(l,0,0),i}else if(t.data){const i=t.data.slice(0);for(let s=0;s<i.length;s++)i instanceof Uint8Array||i instanceof Uint8ClampedArray?i[s]=Math.floor(za(i[s]/255)*255):i[s]=za(i[s]);return{data:i,width:t.width,height:t.height}}else return lt("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let LT=0;class Dm{constructor(t=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:LT++}),this.uuid=Pl(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){const i=this.data;return typeof HTMLVideoElement<"u"&&i instanceof HTMLVideoElement?t.set(i.videoWidth,i.videoHeight,0):typeof VideoFrame<"u"&&i instanceof VideoFrame?t.set(i.displayWidth,i.displayHeight,0):i!==null?t.set(i.width||0,i.height||0,i.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const s={uuid:this.uuid,url:""},l=this.data;if(l!==null){let u;if(Array.isArray(l)){u=[];for(let d=0,h=l.length;d<h;d++)l[d].isDataTexture?u.push(tp(l[d].image)):u.push(tp(l[d]))}else u=tp(l);s.url=u}return i||(t.images[this.uuid]=s),s}}function tp(o){return typeof HTMLImageElement<"u"&&o instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&o instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&o instanceof ImageBitmap?DT.getDataURL(o):o.data?{data:Array.from(o.data),width:o.width,height:o.height,type:o.data.constructor.name}:(lt("Texture: Unable to serialize Texture."),{})}let UT=0;const np=new ue;class Vn extends rr{constructor(t=Vn.DEFAULT_IMAGE,i=Vn.DEFAULT_MAPPING,s=Ia,l=Ia,u=oi,d=Es,h=ca,p=Si,g=Vn.DEFAULT_ANISOTROPY,S=Ms){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:UT++}),this.uuid=Pl(),this.name="",this.source=new Dm(t),this.mipmaps=[],this.mapping=i,this.channel=0,this.wrapS=s,this.wrapT=l,this.magFilter=u,this.minFilter=d,this.anisotropy=g,this.format=h,this.internalFormat=null,this.type=p,this.offset=new Et(0,0),this.repeat=new Et(1,1),this.center=new Et(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ut,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=S,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(np).x}get height(){return this.source.getSize(np).y}get depth(){return this.source.getSize(np).z}get image(){return this.source.data}set image(t){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.normalized=t.normalized,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.mipmapsAutoUpdate=t.mipmapsAutoUpdate,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isPMREMTexture=t.isPMREMTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(const i in t){const s=t[i];if(s===void 0){lt(`Texture.setValues(): parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){lt(`Texture.setValues(): property '${i}' does not exist.`);continue}l&&s&&l.isVector2&&s.isVector2||l&&s&&l.isVector3&&s.isVector3||l&&s&&l.isMatrix3&&s.isMatrix3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";if(!i&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const s={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(s.userData=this.userData),i||(t.textures[this.uuid]=s),s}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==JS)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ip:t.x=t.x-Math.floor(t.x);break;case Ia:t.x=t.x<0?0:1;break;case Bp:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ip:t.y=t.y-Math.floor(t.y);break;case Ia:t.y=t.y<0?0:1;break;case Bp:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=JS;Vn.DEFAULT_ANISOTROPY=1;const Xm=class Xm{constructor(t=0,i=0,s=0,l=1){this.x=t,this.y=i,this.z=s,this.w=l}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,i,s,l){return this.x=t,this.y=i,this.z=s,this.w=l,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,i){switch(t){case 0:this.x=i;break;case 1:this.y=i;break;case 2:this.z=i;break;case 3:this.w=i;break;default:throw new Error("THREE.Vector4: index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,i){return this.x=t.x+i.x,this.y=t.y+i.y,this.z=t.z+i.z,this.w=t.w+i.w,this}addScaledVector(t,i){return this.x+=t.x*i,this.y+=t.y*i,this.z+=t.z*i,this.w+=t.w*i,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,i){return this.x=t.x-i.x,this.y=t.y-i.y,this.z=t.z-i.z,this.w=t.w-i.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const i=this.x,s=this.y,l=this.z,u=this.w,d=t.elements;return this.x=d[0]*i+d[4]*s+d[8]*l+d[12]*u,this.y=d[1]*i+d[5]*s+d[9]*l+d[13]*u,this.z=d[2]*i+d[6]*s+d[10]*l+d[14]*u,this.w=d[3]*i+d[7]*s+d[11]*l+d[15]*u,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const i=Math.sqrt(1-t.w*t.w);return i<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/i,this.y=t.y/i,this.z=t.z/i),this}setAxisAngleFromRotationMatrix(t){let i,s,l,u;const p=t.elements,g=p[0],S=p[4],v=p[8],x=p[1],M=p[5],T=p[9],D=p[2],b=p[6],E=p[10];if(Math.abs(S-x)<.01&&Math.abs(v-D)<.01&&Math.abs(T-b)<.01){if(Math.abs(S+x)<.1&&Math.abs(v+D)<.1&&Math.abs(T+b)<.1&&Math.abs(g+M+E-3)<.1)return this.set(1,0,0,0),this;i=Math.PI;const I=(g+1)/2,L=(M+1)/2,F=(E+1)/2,O=(S+x)/4,m=(v+D)/4,A=(T+b)/4;return I>L&&I>F?I<.01?(s=0,l=.707106781,u=.707106781):(s=Math.sqrt(I),l=O/s,u=m/s):L>F?L<.01?(s=.707106781,l=0,u=.707106781):(l=Math.sqrt(L),s=O/l,u=A/l):F<.01?(s=.707106781,l=.707106781,u=0):(u=Math.sqrt(F),s=m/u,l=A/u),this.set(s,l,u,i),this}let N=Math.sqrt((b-T)*(b-T)+(v-D)*(v-D)+(x-S)*(x-S));return Math.abs(N)<.001&&(N=1),this.x=(b-T)/N,this.y=(v-D)/N,this.z=(x-S)/N,this.w=Math.acos((g+M+E-1)/2),this}setFromMatrixPosition(t){const i=t.elements;return this.x=i[12],this.y=i[13],this.z=i[14],this.w=i[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,i){return this.x=At(this.x,t.x,i.x),this.y=At(this.y,t.y,i.y),this.z=At(this.z,t.z,i.z),this.w=At(this.w,t.w,i.w),this}clampScalar(t,i){return this.x=At(this.x,t,i),this.y=At(this.y,t,i),this.z=At(this.z,t,i),this.w=At(this.w,t,i),this}clampLength(t,i){const s=this.length();return this.divideScalar(s||1).multiplyScalar(At(s,t,i))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,i){return this.x+=(t.x-this.x)*i,this.y+=(t.y-this.y)*i,this.z+=(t.z-this.z)*i,this.w+=(t.w-this.w)*i,this}lerpVectors(t,i,s){return this.x=t.x+(i.x-t.x)*s,this.y=t.y+(i.y-t.y)*s,this.z=t.z+(i.z-t.z)*s,this.w=t.w+(i.w-t.w)*s,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,i=0){return this.x=t[i],this.y=t[i+1],this.z=t[i+2],this.w=t[i+3],this}toArray(t=[],i=0){return t[i]=this.x,t[i+1]=this.y,t[i+2]=this.z,t[i+3]=this.w,t}fromBufferAttribute(t,i){return this.x=t.getX(i),this.y=t.getY(i),this.z=t.getZ(i),this.w=t.getW(i),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}};Xm.prototype.isVector4=!0;let dn=Xm;class OT extends rr{constructor(t=1,i=1,s={}){super(),s=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:oi,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},s),this.isRenderTarget=!0,this.width=t,this.height=i,this.depth=s.depth,this.scissor=new dn(0,0,t,i),this.scissorTest=!1,this.viewport=new dn(0,0,t,i),this.textures=[];const l=s.count;for(let u=0;u<l;u++)this.textures[u]=new Vn({width:t,height:i,depth:s.depth}),this.textures[u].isRenderTargetTexture=!0,this.textures[u].renderTarget=this;this._setTextureOptions(s),this.depthBuffer=s.depthBuffer,this.stencilBuffer=s.stencilBuffer,this.resolveColorBuffer=s.resolveColorBuffer,this.resolveDepthBuffer=s.resolveDepthBuffer,this.resolveStencilBuffer=s.resolveStencilBuffer,this.storeMultisampledColorBuffer=s.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=s.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=s.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=s.depthTexture,this.samples=s.samples,this.multiview=s.multiview,this.useArrayDepthTexture=s.useArrayDepthTexture}_setTextureOptions(t={}){const i={minFilter:oi,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(i.mapping=t.mapping),t.wrapS!==void 0&&(i.wrapS=t.wrapS),t.wrapT!==void 0&&(i.wrapT=t.wrapT),t.wrapR!==void 0&&(i.wrapR=t.wrapR),t.magFilter!==void 0&&(i.magFilter=t.magFilter),t.minFilter!==void 0&&(i.minFilter=t.minFilter),t.format!==void 0&&(i.format=t.format),t.type!==void 0&&(i.type=t.type),t.anisotropy!==void 0&&(i.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(i.colorSpace=t.colorSpace),t.flipY!==void 0&&(i.flipY=t.flipY),t.generateMipmaps!==void 0&&(i.generateMipmaps=t.generateMipmaps),t.mipmapsAutoUpdate!==void 0&&(i.mipmapsAutoUpdate=t.mipmapsAutoUpdate),t.internalFormat!==void 0&&(i.internalFormat=t.internalFormat);for(let s=0;s<this.textures.length;s++)this.textures[s].setValues(i)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),t!==null&&t.renderTarget===null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,i,s=1){if(this.width!==t||this.height!==i||this.depth!==s){this.width=t,this.height=i,this.depth=s;for(let l=0,u=this.textures.length;l<u;l++)this.textures[l].image.width=t,this.textures[l].image.height=i,this.textures[l].image.depth=s,this.textures[l].isData3DTexture!==!0&&(this.textures[l].isArrayTexture=this.textures[l].image.depth>1);this.dispose()}this.viewport.set(0,0,t,i),this.scissor.set(0,0,t,i)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++){this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;const l=Object.assign({},t.textures[i].image);this.textures[i].source=new Dm(l)}if(this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveColorBuffer=t.resolveColorBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,this.storeMultisampledColorBuffer=t.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=t.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=t.storeMultisampledStencilBuffer,t.depthTexture!==null)if(t.depthTexture.renderTarget===t){const i=t.depthTexture.clone();i.renderTarget=null,this.depthTexture=i}else this.depthTexture=t.depthTexture;else this.depthTexture=null;return this.samples=t.samples,this.multiview=t.multiview,this.useArrayDepthTexture=t.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ua extends OT{constructor(t=1,i=1,s={}){super(t,i,s),this.isWebGLRenderTarget=!0}}class uy extends Vn{constructor(t=null,i=1,s=1,l=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Ia,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class PT extends Vn{constructor(t=null,i=1,s=1,l=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:i,height:s,depth:l},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Ia,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(t){return super.copy(t),this.wrapR=t.wrapR,this}}const Gu=class Gu{constructor(t,i,s,l,u,d,h,p,g,S,v,x,M,T,D,b){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,i,s,l,u,d,h,p,g,S,v,x,M,T,D,b)}set(t,i,s,l,u,d,h,p,g,S,v,x,M,T,D,b){const E=this.elements;return E[0]=t,E[4]=i,E[8]=s,E[12]=l,E[1]=u,E[5]=d,E[9]=h,E[13]=p,E[2]=g,E[6]=S,E[10]=v,E[14]=x,E[3]=M,E[7]=T,E[11]=D,E[15]=b,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Gu().fromArray(this.elements)}copy(t){const i=this.elements,s=t.elements;return i[0]=s[0],i[1]=s[1],i[2]=s[2],i[3]=s[3],i[4]=s[4],i[5]=s[5],i[6]=s[6],i[7]=s[7],i[8]=s[8],i[9]=s[9],i[10]=s[10],i[11]=s[11],i[12]=s[12],i[13]=s[13],i[14]=s[14],i[15]=s[15],this}copyPosition(t){const i=this.elements,s=t.elements;return i[12]=s[12],i[13]=s[13],i[14]=s[14],this}setFromMatrix3(t){const i=t.elements;return this.set(i[0],i[3],i[6],0,i[1],i[4],i[7],0,i[2],i[5],i[8],0,0,0,0,1),this}extractBasis(t,i,s){return this.determinantAffine()===0?(t.set(1,0,0),i.set(0,1,0),s.set(0,0,1),this):(t.setFromMatrixColumn(this,0),i.setFromMatrixColumn(this,1),s.setFromMatrixColumn(this,2),this)}makeBasis(t,i,s){return this.set(t.x,i.x,s.x,0,t.y,i.y,s.y,0,t.z,i.z,s.z,0,0,0,0,1),this}extractRotation(t){if(t.determinantAffine()===0)return this.identity();const i=this.elements,s=t.elements,l=1/$r.setFromMatrixColumn(t,0).length(),u=1/$r.setFromMatrixColumn(t,1).length(),d=1/$r.setFromMatrixColumn(t,2).length();return i[0]=s[0]*l,i[1]=s[1]*l,i[2]=s[2]*l,i[3]=0,i[4]=s[4]*u,i[5]=s[5]*u,i[6]=s[6]*u,i[7]=0,i[8]=s[8]*d,i[9]=s[9]*d,i[10]=s[10]*d,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromEuler(t){const i=this.elements,s=t.x,l=t.y,u=t.z,d=Math.cos(s),h=Math.sin(s),p=Math.cos(l),g=Math.sin(l),S=Math.cos(u),v=Math.sin(u);if(t.order==="XYZ"){const x=d*S,M=d*v,T=h*S,D=h*v;i[0]=p*S,i[4]=-p*v,i[8]=g,i[1]=M+T*g,i[5]=x-D*g,i[9]=-h*p,i[2]=D-x*g,i[6]=T+M*g,i[10]=d*p}else if(t.order==="YXZ"){const x=p*S,M=p*v,T=g*S,D=g*v;i[0]=x+D*h,i[4]=T*h-M,i[8]=d*g,i[1]=d*v,i[5]=d*S,i[9]=-h,i[2]=M*h-T,i[6]=D+x*h,i[10]=d*p}else if(t.order==="ZXY"){const x=p*S,M=p*v,T=g*S,D=g*v;i[0]=x-D*h,i[4]=-d*v,i[8]=T+M*h,i[1]=M+T*h,i[5]=d*S,i[9]=D-x*h,i[2]=-d*g,i[6]=h,i[10]=d*p}else if(t.order==="ZYX"){const x=d*S,M=d*v,T=h*S,D=h*v;i[0]=p*S,i[4]=T*g-M,i[8]=x*g+D,i[1]=p*v,i[5]=D*g+x,i[9]=M*g-T,i[2]=-g,i[6]=h*p,i[10]=d*p}else if(t.order==="YZX"){const x=d*p,M=d*g,T=h*p,D=h*g;i[0]=p*S,i[4]=D-x*v,i[8]=T*v+M,i[1]=v,i[5]=d*S,i[9]=-h*S,i[2]=-g*S,i[6]=M*v+T,i[10]=x-D*v}else if(t.order==="XZY"){const x=d*p,M=d*g,T=h*p,D=h*g;i[0]=p*S,i[4]=-v,i[8]=g*S,i[1]=x*v+D,i[5]=d*S,i[9]=M*v-T,i[2]=T*v-M,i[6]=h*S,i[10]=D*v+x}return i[3]=0,i[7]=0,i[11]=0,i[12]=0,i[13]=0,i[14]=0,i[15]=1,this}makeRotationFromQuaternion(t){return this.compose(IT,t,BT)}lookAt(t,i,s){const l=this.elements;return _i.subVectors(t,i),_i.lengthSq()===0&&(_i.z=1),_i.normalize(),gs.crossVectors(s,_i),gs.lengthSq()===0&&(Math.abs(s.z)===1?_i.x+=1e-4:_i.z+=1e-4,_i.normalize(),gs.crossVectors(s,_i)),gs.normalize(),lu.crossVectors(_i,gs),l[0]=gs.x,l[4]=lu.x,l[8]=_i.x,l[1]=gs.y,l[5]=lu.y,l[9]=_i.y,l[2]=gs.z,l[6]=lu.z,l[10]=_i.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,i){const s=t.elements,l=i.elements,u=this.elements,d=s[0],h=s[4],p=s[8],g=s[12],S=s[1],v=s[5],x=s[9],M=s[13],T=s[2],D=s[6],b=s[10],E=s[14],N=s[3],I=s[7],L=s[11],F=s[15],O=l[0],m=l[4],A=l[8],B=l[12],z=l[1],H=l[5],X=l[9],K=l[13],G=l[2],te=l[6],Z=l[10],Y=l[14],he=l[3],re=l[7],fe=l[11],Ee=l[15];return u[0]=d*O+h*z+p*G+g*he,u[4]=d*m+h*H+p*te+g*re,u[8]=d*A+h*X+p*Z+g*fe,u[12]=d*B+h*K+p*Y+g*Ee,u[1]=S*O+v*z+x*G+M*he,u[5]=S*m+v*H+x*te+M*re,u[9]=S*A+v*X+x*Z+M*fe,u[13]=S*B+v*K+x*Y+M*Ee,u[2]=T*O+D*z+b*G+E*he,u[6]=T*m+D*H+b*te+E*re,u[10]=T*A+D*X+b*Z+E*fe,u[14]=T*B+D*K+b*Y+E*Ee,u[3]=N*O+I*z+L*G+F*he,u[7]=N*m+I*H+L*te+F*re,u[11]=N*A+I*X+L*Z+F*fe,u[15]=N*B+I*K+L*Y+F*Ee,this}multiplyScalar(t){const i=this.elements;return i[0]*=t,i[4]*=t,i[8]*=t,i[12]*=t,i[1]*=t,i[5]*=t,i[9]*=t,i[13]*=t,i[2]*=t,i[6]*=t,i[10]*=t,i[14]*=t,i[3]*=t,i[7]*=t,i[11]*=t,i[15]*=t,this}determinant(){const t=this.elements,i=t[0],s=t[4],l=t[8],u=t[12],d=t[1],h=t[5],p=t[9],g=t[13],S=t[2],v=t[6],x=t[10],M=t[14],T=t[3],D=t[7],b=t[11],E=t[15],N=p*M-g*x,I=h*M-g*v,L=h*x-p*v,F=d*M-g*S,O=d*x-p*S,m=d*v-h*S;return i*(D*N-b*I+E*L)-s*(T*N-b*F+E*O)+l*(T*I-D*F+E*m)-u*(T*L-D*O+b*m)}determinantAffine(){const t=this.elements,i=t[0],s=t[4],l=t[8],u=t[1],d=t[5],h=t[9],p=t[2],g=t[6],S=t[10];return i*(d*S-h*g)-s*(u*S-h*p)+l*(u*g-d*p)}transpose(){const t=this.elements;let i;return i=t[1],t[1]=t[4],t[4]=i,i=t[2],t[2]=t[8],t[8]=i,i=t[6],t[6]=t[9],t[9]=i,i=t[3],t[3]=t[12],t[12]=i,i=t[7],t[7]=t[13],t[13]=i,i=t[11],t[11]=t[14],t[14]=i,this}setPosition(t,i,s){const l=this.elements;return t.isVector3?(l[12]=t.x,l[13]=t.y,l[14]=t.z):(l[12]=t,l[13]=i,l[14]=s),this}invert(){const t=this.elements,i=t[0],s=t[1],l=t[2],u=t[3],d=t[4],h=t[5],p=t[6],g=t[7],S=t[8],v=t[9],x=t[10],M=t[11],T=t[12],D=t[13],b=t[14],E=t[15],N=i*h-s*d,I=i*p-l*d,L=i*g-u*d,F=s*p-l*h,O=s*g-u*h,m=l*g-u*p,A=S*D-v*T,B=S*b-x*T,z=S*E-M*T,H=v*b-x*D,X=v*E-M*D,K=x*E-M*b,G=N*K-I*X+L*H+F*z-O*B+m*A;if(G===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const te=1/G;return t[0]=(h*K-p*X+g*H)*te,t[1]=(l*X-s*K-u*H)*te,t[2]=(D*m-b*O+E*F)*te,t[3]=(x*O-v*m-M*F)*te,t[4]=(p*z-d*K-g*B)*te,t[5]=(i*K-l*z+u*B)*te,t[6]=(b*L-T*m-E*I)*te,t[7]=(S*m-x*L+M*I)*te,t[8]=(d*X-h*z+g*A)*te,t[9]=(s*z-i*X-u*A)*te,t[10]=(T*O-D*L+E*N)*te,t[11]=(v*L-S*O-M*N)*te,t[12]=(h*B-d*H-p*A)*te,t[13]=(i*H-s*B+l*A)*te,t[14]=(D*I-T*F-b*N)*te,t[15]=(S*F-v*I+x*N)*te,this}scale(t){const i=this.elements,s=t.x,l=t.y,u=t.z;return i[0]*=s,i[4]*=l,i[8]*=u,i[1]*=s,i[5]*=l,i[9]*=u,i[2]*=s,i[6]*=l,i[10]*=u,i[3]*=s,i[7]*=l,i[11]*=u,this}getMaxScaleOnAxis(){const t=this.elements,i=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],s=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],l=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(i,s,l))}makeTranslation(t,i,s){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,i,0,0,1,s,0,0,0,1),this}makeRotationX(t){const i=Math.cos(t),s=Math.sin(t);return this.set(1,0,0,0,0,i,-s,0,0,s,i,0,0,0,0,1),this}makeRotationY(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,0,s,0,0,1,0,0,-s,0,i,0,0,0,0,1),this}makeRotationZ(t){const i=Math.cos(t),s=Math.sin(t);return this.set(i,-s,0,0,s,i,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,i){const s=Math.cos(i),l=Math.sin(i),u=1-s,d=t.x,h=t.y,p=t.z,g=u*d,S=u*h;return this.set(g*d+s,g*h-l*p,g*p+l*h,0,g*h+l*p,S*h+s,S*p-l*d,0,g*p-l*h,S*p+l*d,u*p*p+s,0,0,0,0,1),this}makeScale(t,i,s){return this.set(t,0,0,0,0,i,0,0,0,0,s,0,0,0,0,1),this}makeShear(t,i,s,l,u,d){return this.set(1,s,u,0,t,1,d,0,i,l,1,0,0,0,0,1),this}compose(t,i,s){const l=this.elements,u=i._x,d=i._y,h=i._z,p=i._w,g=u+u,S=d+d,v=h+h,x=u*g,M=u*S,T=u*v,D=d*S,b=d*v,E=h*v,N=p*g,I=p*S,L=p*v,F=s.x,O=s.y,m=s.z;return l[0]=(1-(D+E))*F,l[1]=(M+L)*F,l[2]=(T-I)*F,l[3]=0,l[4]=(M-L)*O,l[5]=(1-(x+E))*O,l[6]=(b+N)*O,l[7]=0,l[8]=(T+I)*m,l[9]=(b-N)*m,l[10]=(1-(x+D))*m,l[11]=0,l[12]=t.x,l[13]=t.y,l[14]=t.z,l[15]=1,this}decompose(t,i,s){const l=this.elements;t.x=l[12],t.y=l[13],t.z=l[14];const u=this.determinantAffine();if(u===0)return s.set(1,1,1),i.identity(),this;let d=$r.set(l[0],l[1],l[2]).length();const h=$r.set(l[4],l[5],l[6]).length(),p=$r.set(l[8],l[9],l[10]).length();u<0&&(d=-d),Vi.copy(this);const g=1/d,S=1/h,v=1/p;return Vi.elements[0]*=g,Vi.elements[1]*=g,Vi.elements[2]*=g,Vi.elements[4]*=S,Vi.elements[5]*=S,Vi.elements[6]*=S,Vi.elements[8]*=v,Vi.elements[9]*=v,Vi.elements[10]*=v,i.setFromRotationMatrix(Vi),s.x=d,s.y=h,s.z=p,this}makePerspective(t,i,s,l,u,d,h=Wi,p=!1){const g=this.elements,S=2*u/(i-t),v=2*u/(s-l),x=(i+t)/(i-t),M=(s+l)/(s-l);let T,D;if(p)T=u/(d-u),D=d*u/(d-u);else if(h===Wi)T=-(d+u)/(d-u),D=-2*d*u/(d-u);else if(h===Ll)T=-d/(d-u),D=-d*u/(d-u);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+h);return g[0]=S,g[4]=0,g[8]=x,g[12]=0,g[1]=0,g[5]=v,g[9]=M,g[13]=0,g[2]=0,g[6]=0,g[10]=T,g[14]=D,g[3]=0,g[7]=0,g[11]=-1,g[15]=0,this}makeOrthographic(t,i,s,l,u,d,h=Wi,p=!1){const g=this.elements,S=2/(i-t),v=2/(s-l),x=-(i+t)/(i-t),M=-(s+l)/(s-l);let T,D;if(p)T=1/(d-u),D=d/(d-u);else if(h===Wi)T=-2/(d-u),D=-(d+u)/(d-u);else if(h===Ll)T=-1/(d-u),D=-u/(d-u);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+h);return g[0]=S,g[4]=0,g[8]=0,g[12]=x,g[1]=0,g[5]=v,g[9]=0,g[13]=M,g[2]=0,g[6]=0,g[10]=T,g[14]=D,g[3]=0,g[7]=0,g[11]=0,g[15]=1,this}equals(t){const i=this.elements,s=t.elements;for(let l=0;l<16;l++)if(i[l]!==s[l])return!1;return!0}fromArray(t,i=0){for(let s=0;s<16;s++)this.elements[s]=t[s+i];return this}toArray(t=[],i=0){const s=this.elements;return t[i]=s[0],t[i+1]=s[1],t[i+2]=s[2],t[i+3]=s[3],t[i+4]=s[4],t[i+5]=s[5],t[i+6]=s[6],t[i+7]=s[7],t[i+8]=s[8],t[i+9]=s[9],t[i+10]=s[10],t[i+11]=s[11],t[i+12]=s[12],t[i+13]=s[13],t[i+14]=s[14],t[i+15]=s[15],t}};Gu.prototype.isMatrix4=!0;let on=Gu;const $r=new ue,Vi=new on,IT=new ue(0,0,0),BT=new ue(1,1,1),gs=new ue,lu=new ue,_i=new ue,Wx=new on,jx=new Mo;class As{constructor(t=0,i=0,s=0,l=As.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=i,this._z=s,this._order=l}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,i,s,l=this._order){return this._x=t,this._y=i,this._z=s,this._order=l,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,i=this._order,s=!0){const l=t.elements,u=l[0],d=l[4],h=l[8],p=l[1],g=l[5],S=l[9],v=l[2],x=l[6],M=l[10];switch(i){case"XYZ":this._y=Math.asin(At(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-S,M),this._z=Math.atan2(-d,u)):(this._x=Math.atan2(x,g),this._z=0);break;case"YXZ":this._x=Math.asin(-At(S,-1,1)),Math.abs(S)<.9999999?(this._y=Math.atan2(h,M),this._z=Math.atan2(p,g)):(this._y=Math.atan2(-v,u),this._z=0);break;case"ZXY":this._x=Math.asin(At(x,-1,1)),Math.abs(x)<.9999999?(this._y=Math.atan2(-v,M),this._z=Math.atan2(-d,g)):(this._y=0,this._z=Math.atan2(p,u));break;case"ZYX":this._y=Math.asin(-At(v,-1,1)),Math.abs(v)<.9999999?(this._x=Math.atan2(x,M),this._z=Math.atan2(p,u)):(this._x=0,this._z=Math.atan2(-d,g));break;case"YZX":this._z=Math.asin(At(p,-1,1)),Math.abs(p)<.9999999?(this._x=Math.atan2(-S,g),this._y=Math.atan2(-v,u)):(this._x=0,this._y=Math.atan2(h,M));break;case"XZY":this._z=Math.asin(-At(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(x,g),this._y=Math.atan2(h,u)):(this._x=Math.atan2(-S,M),this._y=0);break;default:lt("Euler: .setFromRotationMatrix() encountered an unknown order: "+i)}return this._order=i,s===!0&&this._onChangeCallback(),this}setFromQuaternion(t,i,s){return Wx.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wx,i,s)}setFromVector3(t,i=this._order){return this.set(t.x,t.y,t.z,i)}reorder(t){return jx.setFromEuler(this),this.setFromQuaternion(jx,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],i=0){return t[i]=this._x,t[i+1]=this._y,t[i+2]=this._z,t[i+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}As.DEFAULT_ORDER="XYZ";class Lm{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let zT=0;const Yx=new ue,eo=new Mo,Ca=new on,cu=new ue,Sl=new ue,FT=new ue,HT=new Mo,Zx=new ue(1,0,0),Kx=new ue(0,1,0),Qx=new ue(0,0,1),Jx={type:"added"},GT={type:"removed"},to={type:"childadded",child:null},ip={type:"childremoved",child:null};class Wn extends rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zT++}),this.uuid=Pl(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Wn.DEFAULT_UP.clone();const t=new ue,i=new As,s=new Mo,l=new ue(1,1,1);function u(){s.setFromEuler(i,!1)}function d(){i.setFromQuaternion(s,void 0,!1)}i._onChange(u),s._onChange(d),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:i},quaternion:{configurable:!0,enumerable:!0,value:s},scale:{configurable:!0,enumerable:!0,value:l},modelViewMatrix:{value:new on},normalMatrix:{value:new ut}}),this.matrix=new on,this.matrixWorld=new on,this.matrixAutoUpdate=Wn.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lm,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,i){this.quaternion.setFromAxisAngle(t,i)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,i){return eo.setFromAxisAngle(t,i),this.quaternion.multiply(eo),this}rotateOnWorldAxis(t,i){return eo.setFromAxisAngle(t,i),this.quaternion.premultiply(eo),this}rotateX(t){return this.rotateOnAxis(Zx,t)}rotateY(t){return this.rotateOnAxis(Kx,t)}rotateZ(t){return this.rotateOnAxis(Qx,t)}translateOnAxis(t,i){return Yx.copy(t).applyQuaternion(this.quaternion),this.position.add(Yx.multiplyScalar(i)),this}translateX(t){return this.translateOnAxis(Zx,t)}translateY(t){return this.translateOnAxis(Kx,t)}translateZ(t){return this.translateOnAxis(Qx,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ca.copy(this.matrixWorld).invert())}lookAt(t,i,s){t.isVector3?cu.copy(t):cu.set(t,i,s);const l=this.parent;this.updateWorldMatrix(!0,!1),Sl.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ca.lookAt(Sl,cu,this.up):Ca.lookAt(cu,Sl,this.up),this.quaternion.setFromRotationMatrix(Ca),l&&(Ca.extractRotation(l.matrixWorld),eo.setFromRotationMatrix(Ca),this.quaternion.premultiply(eo.invert()))}add(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.add(arguments[i]);return this}return t===this?(It("Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jx),to.child=t,this.dispatchEvent(to),to.child=null):It("Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let s=0;s<arguments.length;s++)this.remove(arguments[s]);return this}const i=this.children.indexOf(t);return i!==-1&&(t.parent=null,this.children.splice(i,1),t.dispatchEvent(GT),ip.child=t,this.dispatchEvent(ip),ip.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ca.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ca.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ca),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jx),to.child=t,this.dispatchEvent(to),to.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,i){if(this[t]===i)return this;for(let s=0,l=this.children.length;s<l;s++){const d=this.children[s].getObjectByProperty(t,i);if(d!==void 0)return d}}getObjectsByProperty(t,i,s=[]){this[t]===i&&s.push(this);const l=this.children;for(let u=0,d=l.length;u<d;u++)l[u].getObjectsByProperty(t,i,s);return s}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,t,FT),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Sl,HT,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const i=this.matrixWorld.elements;return t.set(i[8],i[9],i[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(t){t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].traverseVisible(t)}traverseAncestors(t){const i=this.parent;i!==null&&(t(i),i.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const t=this.pivot;if(t!==null){const i=t.x,s=t.y,l=t.z,u=this.matrix.elements;u[12]+=i-u[0]*i-u[4]*s-u[8]*l,u[13]+=s-u[1]*i-u[5]*s-u[9]*l,u[14]+=l-u[2]*i-u[6]*s-u[10]*l}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const i=this.children;for(let s=0,l=i.length;s<l;s++)i[s].updateMatrixWorld(t)}updateWorldMatrix(t,i,s=!1){const l=this.parent;if(t===!0&&l!==null&&l.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||s)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,s=!0),i===!0){const u=this.children;for(let d=0,h=u.length;d<h;d++)u[d].updateWorldMatrix(!1,!0,s)}}toJSON(t){const i=t===void 0||typeof t=="string",s={};i&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},s.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const l={};l.uuid=this.uuid,l.type=this.type,l.name=this.name,l.castShadow=this.castShadow,l.receiveShadow=this.receiveShadow,l.visible=this.visible,l.frustumCulled=this.frustumCulled,l.renderOrder=this.renderOrder,l.static=this.static,l.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(l.userData=this.userData),l.layers=this.layers.mask,l.matrix=this.matrix.toArray(),l.up=this.up.toArray(),this.pivot!==null&&(l.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(l.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(l.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(l.type="InstancedMesh",l.count=this.count,l.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(l.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(l.type="BatchedMesh",l.perObjectFrustumCulled=this.perObjectFrustumCulled,l.sortObjects=this.sortObjects,l.drawRanges=this._drawRanges,l.reservedRanges=this._reservedRanges,l.geometryInfo=this._geometryInfo.map(h=>({...h,boundingBox:h.boundingBox?h.boundingBox.toJSON():void 0,boundingSphere:h.boundingSphere?h.boundingSphere.toJSON():void 0})),l.instanceInfo=this._instanceInfo.map(h=>({...h})),l.availableInstanceIds=this._availableInstanceIds.slice(),l.availableGeometryIds=this._availableGeometryIds.slice(),l.nextIndexStart=this._nextIndexStart,l.nextVertexStart=this._nextVertexStart,l.geometryCount=this._geometryCount,l.maxInstanceCount=this._maxInstanceCount,l.maxVertexCount=this._maxVertexCount,l.maxIndexCount=this._maxIndexCount,l.geometryInitialized=this._geometryInitialized,l.matricesTexture=this._matricesTexture.toJSON(t),l.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(l.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(l.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(l.boundingBox=this.boundingBox.toJSON()));function u(h,p){return h[p.uuid]===void 0&&(h[p.uuid]=p.toJSON(t)),p.uuid}if(this.isScene)this.background&&(this.background.isColor?l.background=this.background.toJSON():this.background.isTexture&&(l.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(l.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){l.geometry=u(t.geometries,this.geometry);const h=this.geometry.parameters;if(h!==void 0&&h.shapes!==void 0){const p=h.shapes;if(Array.isArray(p))for(let g=0,S=p.length;g<S;g++){const v=p[g];u(t.shapes,v)}else u(t.shapes,p)}}if(this.isSkinnedMesh&&(l.bindMode=this.bindMode,l.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(u(t.skeletons,this.skeleton),l.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const h=[];for(let p=0,g=this.material.length;p<g;p++)h.push(u(t.materials,this.material[p]));l.material=h}else l.material=u(t.materials,this.material);if(this.children.length>0){l.children=[];for(let h=0;h<this.children.length;h++)l.children.push(this.children[h].toJSON(t).object)}if(this.animations.length>0){l.animations=[];for(let h=0;h<this.animations.length;h++){const p=this.animations[h];l.animations.push(u(t.animations,p))}}if(i){const h=d(t.geometries),p=d(t.materials),g=d(t.textures),S=d(t.images),v=d(t.shapes),x=d(t.skeletons),M=d(t.animations),T=d(t.nodes);h.length>0&&(s.geometries=h),p.length>0&&(s.materials=p),g.length>0&&(s.textures=g),S.length>0&&(s.images=S),v.length>0&&(s.shapes=v),x.length>0&&(s.skeletons=x),M.length>0&&(s.animations=M),T.length>0&&(s.nodes=T)}return s.object=l,s;function d(h){const p=[];for(const g in h){const S=h[g];delete S.metadata,p.push(S)}return p}}clone(t){return new this.constructor().copy(this,t)}copy(t,i=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.pivot=t.pivot!==null?t.pivot.clone():null,this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.static=t.static,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),i===!0)for(let s=0;s<t.children.length;s++){const l=t.children[s];this.add(l.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Wn.DEFAULT_UP=new ue(0,1,0);Wn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Wn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class po extends Wn{constructor(){super(),this.isGroup=!0,this.type="Group"}}const VT={type:"move"};class ap{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new po,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new po,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new ue,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new ue),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new po,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new ue,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new ue,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const i=this._hand;if(i)for(const s of t.hand.values())this._getHandJoint(i,s)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,i,s){let l=null,u=null,d=null;const h=this._targetRay,p=this._grip,g=this._hand;if(t&&i.session.visibilityState!=="visible-blurred"){if(g&&t.hand){d=!0;for(const D of t.hand.values()){const b=i.getJointPose(D,s),E=this._getHandJoint(g,D);b!==null&&(E.matrix.fromArray(b.transform.matrix),E.matrix.decompose(E.position,E.quaternion,E.scale),E.matrixWorldNeedsUpdate=!0,E.jointRadius=b.radius),E.visible=b!==null}const S=g.joints["index-finger-tip"],v=g.joints["thumb-tip"],x=S.position.distanceTo(v.position),M=.02,T=.005;g.inputState.pinching&&x>M+T?(g.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!g.inputState.pinching&&x<=M-T&&(g.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else p!==null&&t.gripSpace&&(u=i.getPose(t.gripSpace,s),u!==null&&(p.matrix.fromArray(u.transform.matrix),p.matrix.decompose(p.position,p.quaternion,p.scale),p.matrixWorldNeedsUpdate=!0,u.linearVelocity?(p.hasLinearVelocity=!0,p.linearVelocity.copy(u.linearVelocity)):p.hasLinearVelocity=!1,u.angularVelocity?(p.hasAngularVelocity=!0,p.angularVelocity.copy(u.angularVelocity)):p.hasAngularVelocity=!1,p.eventsEnabled&&p.dispatchEvent({type:"gripUpdated",data:t,target:this})));h!==null&&(l=i.getPose(t.targetRaySpace,s),l===null&&u!==null&&(l=u),l!==null&&(h.matrix.fromArray(l.transform.matrix),h.matrix.decompose(h.position,h.quaternion,h.scale),h.matrixWorldNeedsUpdate=!0,l.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(l.linearVelocity)):h.hasLinearVelocity=!1,l.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(l.angularVelocity)):h.hasAngularVelocity=!1,this.dispatchEvent(VT)))}return h!==null&&(h.visible=l!==null),p!==null&&(p.visible=u!==null),g!==null&&(g.visible=d!==null),this}_getHandJoint(t,i){if(t.joints[i.jointName]===void 0){const s=new po;s.matrixAutoUpdate=!1,s.visible=!1,t.joints[i.jointName]=s,t.add(s)}return t.joints[i.jointName]}}const fy={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vs={h:0,s:0,l:0},uu={h:0,s:0,l:0};function sp(o,t,i){return i<0&&(i+=1),i>1&&(i-=1),i<1/6?o+(t-o)*6*i:i<1/2?t:i<2/3?o+(t-o)*6*(2/3-i):o}class Mt{constructor(t,i,s){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,i,s)}set(t,i,s){if(i===void 0&&s===void 0){const l=t;l&&l.isColor?this.copy(l):typeof l=="number"?this.setHex(l):typeof l=="string"&&this.setStyle(l)}else this.setRGB(t,i,s);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,i=$n){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ct.colorSpaceToWorking(this,i),this}setRGB(t,i,s,l=Ct.workingColorSpace){return this.r=t,this.g=i,this.b=s,Ct.colorSpaceToWorking(this,l),this}setHSL(t,i,s,l=Ct.workingColorSpace){if(t=AT(t,1),i=At(i,0,1),s=At(s,0,1),i===0)this.r=this.g=this.b=s;else{const u=s<=.5?s*(1+i):s+i-s*i,d=2*s-u;this.r=sp(d,u,t+1/3),this.g=sp(d,u,t),this.b=sp(d,u,t-1/3)}return Ct.colorSpaceToWorking(this,l),this}setStyle(t,i=$n){function s(u){u!==void 0&&parseFloat(u)<1&&lt("Color: Alpha component of "+t+" will be ignored.")}let l;if(l=/^(\w+)\(([^\)]*)\)/.exec(t)){let u;const d=l[1],h=l[2];switch(d){case"rgb":case"rgba":if(u=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(255,parseInt(u[1],10))/255,Math.min(255,parseInt(u[2],10))/255,Math.min(255,parseInt(u[3],10))/255,i);if(u=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setRGB(Math.min(100,parseFloat(u[1]))/100,Math.min(100,parseFloat(u[2]))/100,Math.min(100,parseFloat(u[3]))/100,i);break;case"hsl":case"hsla":if(u=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(h))return s(u[4]),this.setHSL(parseFloat(u[1])/360,parseFloat(u[2])/100,parseFloat(u[3])/100,i);break;default:lt("Color: Unknown color model "+t)}}else if(l=/^\#([A-Fa-f\d]+)$/.exec(t)){const u=l[1],d=u.length;if(d===3)return this.setRGB(parseInt(u.charAt(0),16)/15,parseInt(u.charAt(1),16)/15,parseInt(u.charAt(2),16)/15,i);if(d===6)return this.setHex(parseInt(u,16),i);lt("Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,i);return this}setColorName(t,i=$n){const s=fy[t.toLowerCase()];return s!==void 0?this.setHex(s,i):lt("Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=za(t.r),this.g=za(t.g),this.b=za(t.b),this}copyLinearToSRGB(t){return this.r=vo(t.r),this.g=vo(t.g),this.b=vo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$n){return Ct.workingToColorSpace(qn.copy(this),t),Math.round(At(qn.r*255,0,255))*65536+Math.round(At(qn.g*255,0,255))*256+Math.round(At(qn.b*255,0,255))}getHexString(t=$n){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,i=Ct.workingColorSpace){Ct.workingToColorSpace(qn.copy(this),i);const s=qn.r,l=qn.g,u=qn.b,d=Math.max(s,l,u),h=Math.min(s,l,u);let p,g;const S=(h+d)/2;if(h===d)p=0,g=0;else{const v=d-h;switch(g=S<=.5?v/(d+h):v/(2-d-h),d){case s:p=(l-u)/v+(l<u?6:0);break;case l:p=(u-s)/v+2;break;case u:p=(s-l)/v+4;break}p/=6}return t.h=p,t.s=g,t.l=S,t}getRGB(t,i=Ct.workingColorSpace){return Ct.workingToColorSpace(qn.copy(this),i),t.r=qn.r,t.g=qn.g,t.b=qn.b,t}getStyle(t=$n){Ct.workingToColorSpace(qn.copy(this),t);const i=qn.r,s=qn.g,l=qn.b;return t!==$n?`color(${t} ${i.toFixed(3)} ${s.toFixed(3)} ${l.toFixed(3)})`:`rgb(${Math.round(i*255)},${Math.round(s*255)},${Math.round(l*255)})`}offsetHSL(t,i,s){return this.getHSL(vs),this.setHSL(vs.h+t,vs.s+i,vs.l+s)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,i){return this.r=t.r+i.r,this.g=t.g+i.g,this.b=t.b+i.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,i){return this.r+=(t.r-this.r)*i,this.g+=(t.g-this.g)*i,this.b+=(t.b-this.b)*i,this}lerpColors(t,i,s){return this.r=t.r+(i.r-t.r)*s,this.g=t.g+(i.g-t.g)*s,this.b=t.b+(i.b-t.b)*s,this}lerpHSL(t,i){this.getHSL(vs),t.getHSL(uu);const s=Jh(vs.h,uu.h,i),l=Jh(vs.s,uu.s,i),u=Jh(vs.l,uu.l,i);return this.setHSL(s,l,u),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const i=this.r,s=this.g,l=this.b,u=t.elements;return this.r=u[0]*i+u[3]*s+u[6]*l,this.g=u[1]*i+u[4]*s+u[7]*l,this.b=u[2]*i+u[5]*s+u[8]*l,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,i=0){return this.r=t[i],this.g=t[i+1],this.b=t[i+2],this}toArray(t=[],i=0){return t[i]=this.r,t[i+1]=this.g,t[i+2]=this.b,t}fromBufferAttribute(t,i){return this.r=t.getX(i),this.g=t.getY(i),this.b=t.getZ(i),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const qn=new Mt;Mt.NAMES=fy;class Um{constructor(t,i=25e-5){this.isFogExp2=!0,this.name="",this.color=new Mt(t),this.density=i}clone(){return new Um(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class kT extends Wn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new As,this.environmentIntensity=1,this.environmentRotation=new As,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,i){return super.copy(t,i),this.background=t.background!==null?t.background.clone():null,this.environment=t.environment!==null?t.environment.clone():null,this.fog=t.fog!==null?t.fog.clone():null,this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),this.overrideMaterial=t.overrideMaterial!==null?t.overrideMaterial.clone():null,this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const i=super.toJSON(t);return this.fog!==null&&(i.object.fog=this.fog.toJSON()),i.object.backgroundBlurriness=this.backgroundBlurriness,i.object.backgroundIntensity=this.backgroundIntensity,i.object.backgroundRotation=this.backgroundRotation.toArray(),i.object.environmentIntensity=this.environmentIntensity,i.object.environmentRotation=this.environmentRotation.toArray(),i}}const ki=new ue,wa=new ue,rp=new ue,Na=new ue,no=new ue,io=new ue,$x=new ue,op=new ue,lp=new ue,cp=new ue,up=new dn,fp=new dn,dp=new dn;class qi{constructor(t=new ue,i=new ue,s=new ue){this.a=t,this.b=i,this.c=s}static getNormal(t,i,s,l){l.subVectors(s,i),ki.subVectors(t,i),l.cross(ki);const u=l.lengthSq();return u>0?l.multiplyScalar(1/Math.sqrt(u)):l.set(0,0,0)}static getBarycoord(t,i,s,l,u){ki.subVectors(l,i),wa.subVectors(s,i),rp.subVectors(t,i);const d=ki.dot(ki),h=ki.dot(wa),p=ki.dot(rp),g=wa.dot(wa),S=wa.dot(rp),v=d*g-h*h;if(v===0)return u.set(0,0,0),null;const x=1/v,M=(g*p-h*S)*x,T=(d*S-h*p)*x;return u.set(1-M-T,T,M)}static containsPoint(t,i,s,l){return this.getBarycoord(t,i,s,l,Na)===null?!1:Na.x>=0&&Na.y>=0&&Na.x+Na.y<=1}static getInterpolation(t,i,s,l,u,d,h,p){return this.getBarycoord(t,i,s,l,Na)===null?(p.x=0,p.y=0,"z"in p&&(p.z=0),"w"in p&&(p.w=0),null):(p.setScalar(0),p.addScaledVector(u,Na.x),p.addScaledVector(d,Na.y),p.addScaledVector(h,Na.z),p)}static getInterpolatedAttribute(t,i,s,l,u,d){return up.setScalar(0),fp.setScalar(0),dp.setScalar(0),up.fromBufferAttribute(t,i),fp.fromBufferAttribute(t,s),dp.fromBufferAttribute(t,l),d.setScalar(0),d.addScaledVector(up,u.x),d.addScaledVector(fp,u.y),d.addScaledVector(dp,u.z),d}static isFrontFacing(t,i,s,l){return ki.subVectors(s,i),wa.subVectors(t,i),ki.cross(wa).dot(l)<0}set(t,i,s){return this.a.copy(t),this.b.copy(i),this.c.copy(s),this}setFromPointsAndIndices(t,i,s,l){return this.a.copy(t[i]),this.b.copy(t[s]),this.c.copy(t[l]),this}setFromAttributeAndIndices(t,i,s,l){return this.a.fromBufferAttribute(t,i),this.b.fromBufferAttribute(t,s),this.c.fromBufferAttribute(t,l),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ki.subVectors(this.c,this.b),wa.subVectors(this.a,this.b),ki.cross(wa).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return qi.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,i){return qi.getBarycoord(t,this.a,this.b,this.c,i)}getInterpolation(t,i,s,l,u){return qi.getInterpolation(t,this.a,this.b,this.c,i,s,l,u)}containsPoint(t){return qi.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return qi.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,i){const s=this.a,l=this.b,u=this.c;let d,h;no.subVectors(l,s),io.subVectors(u,s),op.subVectors(t,s);const p=no.dot(op),g=io.dot(op);if(p<=0&&g<=0)return i.copy(s);lp.subVectors(t,l);const S=no.dot(lp),v=io.dot(lp);if(S>=0&&v<=S)return i.copy(l);const x=p*v-S*g;if(x<=0&&p>=0&&S<=0&&p-S>0)return d=p/(p-S),i.copy(s).addScaledVector(no,d);cp.subVectors(t,u);const M=no.dot(cp),T=io.dot(cp);if(T>=0&&M<=T)return i.copy(u);const D=M*g-p*T;if(D<=0&&g>=0&&T<=0)return h=g/(g-T),i.copy(s).addScaledVector(io,h);const b=S*T-M*v;if(b<=0&&v-S>=0&&M-T>=0)return $x.subVectors(u,l),h=(v-S)/(v-S+(M-T)),i.copy(l).addScaledVector($x,h);const E=1/(b+D+x);return d=D*E,h=x*E,i.copy(s).addScaledVector(no,d).addScaledVector(io,h)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}class Il{constructor(t=new ue(1/0,1/0,1/0),i=new ue(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=i}set(t,i){return this.min.copy(t),this.max.copy(i),this}setFromArray(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i+=3)this.expandByPoint(Xi.fromArray(t,i));return this}setFromBufferAttribute(t){this.makeEmpty();for(let i=0,s=t.count;i<s;i++)this.expandByPoint(Xi.fromBufferAttribute(t,i));return this}setFromPoints(t){this.makeEmpty();for(let i=0,s=t.length;i<s;i++)this.expandByPoint(t[i]);return this}setFromCenterAndSize(t,i){const s=Xi.copy(i).multiplyScalar(.5);return this.min.copy(t).sub(s),this.max.copy(t).add(s),this}setFromObject(t,i=!1){return this.makeEmpty(),this.expandByObject(t,i)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,i=!1){t.updateWorldMatrix(!1,!1);const s=t.geometry;if(s!==void 0){const u=s.getAttribute("position");if(i===!0&&u!==void 0&&t.isInstancedMesh!==!0&&t.isBatchedMesh!==!0)for(let d=0,h=u.count;d<h;d++)t.isMesh===!0?t.getVertexPosition(d,Xi):Xi.fromBufferAttribute(u,d),Xi.applyMatrix4(t.matrixWorld),this.expandByPoint(Xi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fu.copy(t.boundingBox)):(s.boundingBox===null&&s.computeBoundingBox(),fu.copy(s.boundingBox)),fu.applyMatrix4(t.matrixWorld),this.union(fu)}const l=t.children;for(let u=0,d=l.length;u<d;u++)this.expandByObject(l[u],i);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,i){return i.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xi),Xi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let i,s;return t.normal.x>0?(i=t.normal.x*this.min.x,s=t.normal.x*this.max.x):(i=t.normal.x*this.max.x,s=t.normal.x*this.min.x),t.normal.y>0?(i+=t.normal.y*this.min.y,s+=t.normal.y*this.max.y):(i+=t.normal.y*this.max.y,s+=t.normal.y*this.min.y),t.normal.z>0?(i+=t.normal.z*this.min.z,s+=t.normal.z*this.max.z):(i+=t.normal.z*this.max.z,s+=t.normal.z*this.min.z),i<=-t.constant&&s>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(yl),du.subVectors(this.max,yl),ao.subVectors(t.a,yl),so.subVectors(t.b,yl),ro.subVectors(t.c,yl),_s.subVectors(so,ao),xs.subVectors(ro,so),Zs.subVectors(ao,ro);let i=[0,-_s.z,_s.y,0,-xs.z,xs.y,0,-Zs.z,Zs.y,_s.z,0,-_s.x,xs.z,0,-xs.x,Zs.z,0,-Zs.x,-_s.y,_s.x,0,-xs.y,xs.x,0,-Zs.y,Zs.x,0];return!hp(i,ao,so,ro,du)||(i=[1,0,0,0,1,0,0,0,1],!hp(i,ao,so,ro,du))?!1:(hu.crossVectors(_s,xs),i=[hu.x,hu.y,hu.z],hp(i,ao,so,ro,du))}clampPoint(t,i){return i.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Da[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Da[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Da[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Da[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Da[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Da[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Da[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Da[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Da),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}}const Da=[new ue,new ue,new ue,new ue,new ue,new ue,new ue,new ue],Xi=new ue,fu=new Il,ao=new ue,so=new ue,ro=new ue,_s=new ue,xs=new ue,Zs=new ue,yl=new ue,du=new ue,hu=new ue,Ks=new ue;function hp(o,t,i,s,l){for(let u=0,d=o.length-3;u<=d;u+=3){Ks.fromArray(o,u);const h=l.x*Math.abs(Ks.x)+l.y*Math.abs(Ks.y)+l.z*Math.abs(Ks.z),p=t.dot(Ks),g=i.dot(Ks),S=s.dot(Ks);if(Math.max(-Math.max(p,g,S),Math.min(p,g,S))>h)return!1}return!0}const bn=new ue,pu=new Et;let XT=0;class er extends rr{constructor(t,i,s=!1){if(super(),Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:XT++}),this.name="",this.array=t,this.itemSize=i,this.count=t!==void 0?t.length/i:0,this.normalized=s,this.usage=yT,this.updateRanges=[],this.gpuType=la,this.version=0,this._normalizationScale=t!==void 0?Nm(t):void 0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,i){this.updateRanges.push({start:t,count:i})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this._normalizationScale=t._normalizationScale,this}copyAt(t,i,s){t*=this.itemSize,s*=i.itemSize;for(let l=0,u=this.itemSize;l<u;l++)this.array[t+l]=i.array[s+l];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let i=0,s=this.count;i<s;i++)pu.fromBufferAttribute(this,i),pu.applyMatrix3(t),this.setXY(i,pu.x,pu.y);else if(this.itemSize===3)for(let i=0,s=this.count;i<s;i++)bn.fromBufferAttribute(this,i),bn.applyMatrix3(t),this.setXYZ(i,bn.x,bn.y,bn.z);return this}applyMatrix4(t){for(let i=0,s=this.count;i<s;i++)bn.fromBufferAttribute(this,i),bn.applyMatrix4(t),this.setXYZ(i,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let i=0,s=this.count;i<s;i++)bn.fromBufferAttribute(this,i),bn.applyNormalMatrix(t),this.setXYZ(i,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let i=0,s=this.count;i<s;i++)bn.fromBufferAttribute(this,i),bn.transformDirection(t),this.setXYZ(i,bn.x,bn.y,bn.z);return this}set(t,i=0){return this.array.set(t,i),this}getComponent(t,i){let s=this.array[t*this.itemSize+i];return this.normalized&&(s=this._denormalize(s)),s}setComponent(t,i,s){return this.normalized&&(s=this._normalize(s)),this.array[t*this.itemSize+i]=s,this}getX(t){let i=this.array[t*this.itemSize];return this.normalized&&(i=this._denormalize(i)),i}setX(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize]=i,this}getY(t){let i=this.array[t*this.itemSize+1];return this.normalized&&(i=this._denormalize(i)),i}setY(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+1]=i,this}getZ(t){let i=this.array[t*this.itemSize+2];return this.normalized&&(i=this._denormalize(i)),i}setZ(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+2]=i,this}getW(t){let i=this.array[t*this.itemSize+3];return this.normalized&&(i=this._denormalize(i)),i}setW(t,i){return this.normalized&&(i=this._normalize(i)),this.array[t*this.itemSize+3]=i,this}setXY(t,i,s){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s)),this.array[t+0]=i,this.array[t+1]=s,this}setXYZ(t,i,s,l){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this}setXYZW(t,i,s,l,u){return t*=this.itemSize,this.normalized&&(i=this._normalize(i),s=this._normalize(s),l=this._normalize(l),u=this._normalize(u)),this.array[t+0]=i,this.array[t+1]=s,this.array[t+2]=l,this.array[t+3]=u,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return t.name=this.name,t.usage=this.usage,t.gpuType=this.gpuType,t}dispose(){this.dispatchEvent({type:"dispose"})}_denormalize(t){const i=this._normalizationScale;return i!==void 0?Math.max(t/i,-1):CT(t,this.array)}_normalize(t){const i=this._normalizationScale;return i!==void 0?Math.round(t*i):wT(t,this.array)}}class dy extends er{constructor(t,i,s){super(new Uint16Array(t),i,s)}}class hy extends er{constructor(t,i,s){super(new Uint32Array(t),i,s)}}class ei extends er{constructor(t,i,s){super(new Float32Array(t),i,s)}}const qT=new Il,Ml=new ue,pp=new ue;class Om{constructor(t=new ue,i=-1){this.isSphere=!0,this.center=t,this.radius=i}set(t,i){return this.center.copy(t),this.radius=i,this}setFromPoints(t,i){const s=this.center;i!==void 0?s.copy(i):qT.setFromPoints(t).getCenter(s);let l=0;for(let u=0,d=t.length;u<d;u++)l=Math.max(l,s.distanceToSquared(t[u]));return this.radius=Math.sqrt(l),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const i=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=i*i}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,i){const s=this.center.distanceToSquared(t);return i.copy(t),s>this.radius*this.radius&&(i.sub(this.center).normalize(),i.multiplyScalar(this.radius).add(this.center)),i}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ml.subVectors(t,this.center);const i=Ml.lengthSq();if(i>this.radius*this.radius){const s=Math.sqrt(i),l=(s-this.radius)*.5;this.center.addScaledVector(Ml,l/s),this.radius+=l}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pp.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ml.copy(t.center).add(pp)),this.expandByPoint(Ml.copy(t.center).sub(pp))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}}let WT=0;const Li=new on,mp=new Wn,oo=new ue,xi=new Il,El=new Il,Un=new ue;class Fa extends rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:WT++}),this.uuid=Pl(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(MT(t)?hy:dy)(t,1):this.index=t,this}setIndirect(t,i=0){return this.indirect=t,this.indirectOffset=i,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,i){return this.attributes[t]=i,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,i,s=0){this.groups.push({start:t,count:i,materialIndex:s})}clearGroups(){this.groups=[]}setDrawRange(t,i){this.drawRange.start=t,this.drawRange.count=i}applyMatrix4(t){const i=this.attributes.position;i!==void 0&&(i.applyMatrix4(t),i.needsUpdate=!0);const s=this.attributes.normal;if(s!==void 0){const u=new ut().getNormalMatrix(t);s.applyNormalMatrix(u),s.needsUpdate=!0}const l=this.attributes.tangent;return l!==void 0&&(l.transformDirection(t),l.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,i,s){return Li.makeTranslation(t,i,s),this.applyMatrix4(Li),this}scale(t,i,s){return Li.makeScale(t,i,s),this.applyMatrix4(Li),this}lookAt(t){return mp.lookAt(t),mp.updateMatrix(),this.applyMatrix4(mp.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(oo).negate(),this.translate(oo.x,oo.y,oo.z),this}setFromPoints(t){const i=this.getAttribute("position");if(i===void 0){const s=[];for(let l=0,u=t.length;l<u;l++){const d=t[l];s.push(d.x,d.y,d.z||0)}this.setAttribute("position",new ei(s,3))}else{const s=Math.min(t.length,i.count);for(let l=0;l<s;l++){const u=t[l];i.setXYZ(l,u.x,u.y,u.z||0)}t.length>i.count&&lt("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),i.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Il);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new ue(-1/0,-1/0,-1/0),new ue(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),i)for(let s=0,l=i.length;s<l;s++){const u=i[s];xi.setFromBufferAttribute(u),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,xi.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,xi.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(xi.min),this.boundingBox.expandByPoint(xi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&It('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Om);const t=this.attributes.position,i=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){It("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new ue,1/0);return}if(t){const s=this.boundingSphere.center;if(xi.setFromBufferAttribute(t),i)for(let u=0,d=i.length;u<d;u++){const h=i[u];El.setFromBufferAttribute(h),this.morphTargetsRelative?(Un.addVectors(xi.min,El.min),xi.expandByPoint(Un),Un.addVectors(xi.max,El.max),xi.expandByPoint(Un)):(xi.expandByPoint(El.min),xi.expandByPoint(El.max))}xi.getCenter(s);let l=0;for(let u=0,d=t.count;u<d;u++)Un.fromBufferAttribute(t,u),l=Math.max(l,s.distanceToSquared(Un));if(i)for(let u=0,d=i.length;u<d;u++){const h=i[u],p=this.morphTargetsRelative;for(let g=0,S=h.count;g<S;g++)Un.fromBufferAttribute(h,g),p&&(oo.fromBufferAttribute(t,g),Un.add(oo)),l=Math.max(l,s.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(l),isNaN(this.boundingSphere.radius)&&It('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,i=this.attributes;if(t===null||i.position===void 0||i.normal===void 0||i.uv===void 0){It("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const s=i.position,l=i.normal,u=i.uv;let d=this.getAttribute("tangent");(d===void 0||d.count!==s.count)&&(d=new er(new Float32Array(4*s.count),4),this.setAttribute("tangent",d));const h=[],p=[],g=new Uint8Array(s.count);for(let B=0;B<s.count;B++)h[B]=new ue,p[B]=new ue;const S=new ue,v=new ue,x=new ue,M=new Et,T=new Et,D=new Et,b=new ue,E=new ue;function N(B,z,H){g[B]=g[z]=g[H]=1,S.fromBufferAttribute(s,B),v.fromBufferAttribute(s,z),x.fromBufferAttribute(s,H),M.fromBufferAttribute(u,B),T.fromBufferAttribute(u,z),D.fromBufferAttribute(u,H),v.sub(S),x.sub(S),T.sub(M),D.sub(M);const X=1/(T.x*D.y-D.x*T.y);isFinite(X)&&(b.copy(v).multiplyScalar(D.y).addScaledVector(x,-T.y).multiplyScalar(X),E.copy(x).multiplyScalar(T.x).addScaledVector(v,-D.x).multiplyScalar(X),h[B].add(b),h[z].add(b),h[H].add(b),p[B].add(E),p[z].add(E),p[H].add(E))}let I=this.groups;I.length===0&&(I=[{start:0,count:t.count}]);for(let B=0,z=I.length;B<z;++B){const H=I[B],X=H.start,K=H.count;for(let G=X,te=X+K;G<te;G+=3)N(t.getX(G+0),t.getX(G+1),t.getX(G+2))}const L=new ue,F=new ue,O=new ue,m=new ue;function A(B){O.fromBufferAttribute(l,B),m.copy(O);const z=h[B];L.copy(z),L.sub(O.multiplyScalar(O.dot(z))).normalize(),F.crossVectors(m,z);const X=F.dot(p[B])<0?-1:1;d.setXYZW(B,L.x,L.y,L.z,X)}for(let B=0,z=s.count;B<z;++B)g[B]&&A(B);this._transformed=!0}computeVertexNormals(){const t=this.index,i=this.getAttribute("position");if(i!==void 0){let s=this.getAttribute("normal");if(s===void 0||s.count!==i.count)s=new er(new Float32Array(i.count*3),3),this.setAttribute("normal",s);else for(let x=0,M=s.count;x<M;x++)s.setXYZ(x,0,0,0);const l=new ue,u=new ue,d=new ue,h=new ue,p=new ue,g=new ue,S=new ue,v=new ue;if(t)for(let x=0,M=t.count;x<M;x+=3){const T=t.getX(x+0),D=t.getX(x+1),b=t.getX(x+2);l.fromBufferAttribute(i,T),u.fromBufferAttribute(i,D),d.fromBufferAttribute(i,b),S.subVectors(d,u),v.subVectors(l,u),S.cross(v),h.fromBufferAttribute(s,T),p.fromBufferAttribute(s,D),g.fromBufferAttribute(s,b),h.add(S),p.add(S),g.add(S),s.setXYZ(T,h.x,h.y,h.z),s.setXYZ(D,p.x,p.y,p.z),s.setXYZ(b,g.x,g.y,g.z)}else for(let x=0,M=i.count;x<M;x+=3)l.fromBufferAttribute(i,x+0),u.fromBufferAttribute(i,x+1),d.fromBufferAttribute(i,x+2),S.subVectors(d,u),v.subVectors(l,u),S.cross(v),s.setXYZ(x+0,S.x,S.y,S.z),s.setXYZ(x+1,S.x,S.y,S.z),s.setXYZ(x+2,S.x,S.y,S.z);this.normalizeNormals(),s.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let i=0,s=t.count;i<s;i++)Un.fromBufferAttribute(t,i),Un.normalize(),t.setXYZ(i,Un.x,Un.y,Un.z)}toNonIndexed(){function t(h,p){const g=h.array,S=h.itemSize,v=h.normalized,x=new g.constructor(p.length*S);let M=0,T=0;for(let D=0,b=p.length;D<b;D++){h.isInterleavedBufferAttribute?M=p[D]*h.data.stride+h.offset:M=p[D]*S;for(let E=0;E<S;E++)x[T++]=g[M++]}return new er(x,S,v)}if(this.index===null)return lt("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const i=new Fa,s=this.index.array,l=this.attributes;for(const h in l){const p=l[h],g=t(p,s);i.setAttribute(h,g)}const u=this.morphAttributes;for(const h in u){const p=[],g=u[h];for(let S=0,v=g.length;S<v;S++){const x=g[S],M=t(x,s);p.push(M)}i.morphAttributes[h]=p}i.morphTargetsRelative=this.morphTargetsRelative;const d=this.groups;for(let h=0,p=d.length;h<p;h++){const g=d[h];i.addGroup(g.start,g.count,g.materialIndex)}return i}toJSON(){const t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,t.name=this.name,Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const p=this.parameters;for(const g in p)p[g]!==void 0&&(t[g]=p[g]);return t}t.data={attributes:{}};const i=this.index;i!==null&&(t.data.index={type:i.array.constructor.name,array:Array.prototype.slice.call(i.array)});const s=this.attributes;for(const p in s){const g=s[p];t.data.attributes[p]=g.toJSON(t.data)}const l={};let u=!1;for(const p in this.morphAttributes){const g=this.morphAttributes[p],S=[];for(let v=0,x=g.length;v<x;v++){const M=g[v];S.push(M.toJSON(t.data))}S.length>0&&(l[p]=S,u=!0)}u&&(t.data.morphAttributes=l,t.data.morphTargetsRelative=this.morphTargetsRelative);const d=this.groups;d.length>0&&(t.data.groups=JSON.parse(JSON.stringify(d)));const h=this.boundingSphere;return h!==null&&(t.data.boundingSphere=h.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const i={};this.name=t.name;const s=t.index;s!==null&&this.setIndex(s.clone());const l=t.attributes;for(const g in l){const S=l[g];this.setAttribute(g,S.clone(i))}const u=t.morphAttributes;for(const g in u){const S=[],v=u[g];for(let x=0,M=v.length;x<M;x++)S.push(v[x].clone(i));this.morphAttributes[g]=S}this.morphTargetsRelative=t.morphTargetsRelative;const d=t.groups;for(let g=0,S=d.length;g<S;g++){const v=d[g];this.addGroup(v.start,v.count,v.materialIndex)}const h=t.boundingBox;h!==null&&(this.boundingBox=h.clone());const p=t.boundingSphere;return p!==null&&(this.boundingSphere=p.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this._transformed=t._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gp=new ue,jT=new ue,YT=new ut;class ys{constructor(t=new ue(1,0,0),i=0){this.isPlane=!0,this.normal=t,this.constant=i}set(t,i){return this.normal.copy(t),this.constant=i,this}setComponents(t,i,s,l){return this.normal.set(t,i,s),this.constant=l,this}setFromNormalAndCoplanarPoint(t,i){return this.normal.copy(t),this.constant=-i.dot(this.normal),this}setFromCoplanarPoints(t,i,s){const l=gp.subVectors(s,i).cross(jT.subVectors(t,i)).normalize();return this.setFromNormalAndCoplanarPoint(l,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,i){return i.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,i,s=!0){const l=t.delta(gp),u=this.normal.dot(l);if(u===0)return this.distanceToPoint(t.start)===0?i.copy(t.start):null;const d=-(t.start.dot(this.normal)+this.constant)/u;return s===!0&&(d<0||d>1)?null:i.copy(t.start).addScaledVector(l,d)}intersectsLine(t){const i=this.distanceToPoint(t.start),s=this.distanceToPoint(t.end);return i<0&&s>0||s<0&&i>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,i){const s=i||YT.getNormalMatrix(t),l=this.coplanarPoint(gp).applyMatrix4(t),u=this.normal.applyMatrix3(s).normalize();return this.constant=-l.dot(u),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(t){return this.normal.fromArray(t.normal),this.constant=t.constant,this}}let ZT=0;class Bl extends rr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:ZT++}),this.uuid=Pl(),this.name="",this.type="Material",this.blending=Cl,this.side=tr,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=kS,this.blendDst=XS,this.blendEquation=ho,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Mt(0,0,0),this.blendAlpha=0,this.depthFunc=wl,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=mT,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Kh,this.stencilZFail=Kh,this.stencilZPass=Kh,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const i in t){const s=t[i];if(s===void 0){lt(`Material: parameter '${i}' has value of undefined.`);continue}const l=this[i];if(l===void 0){lt(`Material: '${i}' is not a property of THREE.${this.type}.`);continue}l&&l.isColor?l.set(s):l&&l.isVector2&&s&&s.isVector2||l&&l.isEuler&&s&&s.isEuler||l&&l.isVector3&&s&&s.isVector3?l.copy(s):this[i]=s}}toJSON(t){const i=t===void 0||typeof t=="string";i&&(t={textures:{},images:{}});const s={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};s.uuid=this.uuid,s.type=this.type,s.blending=this.blending,s.side=this.side,s.shadowSide=this.shadowSide,s.vertexColors=this.vertexColors,s.opacity=this.opacity,s.transparent=this.transparent,s.blendSrc=this.blendSrc,s.blendDst=this.blendDst,s.blendEquation=this.blendEquation,s.blendSrcAlpha=this.blendSrcAlpha,s.blendDstAlpha=this.blendDstAlpha,s.blendEquationAlpha=this.blendEquationAlpha,s.blendColor=this.blendColor.getHex(),s.blendAlpha=this.blendAlpha,s.depthFunc=this.depthFunc,s.depthTest=this.depthTest,s.depthWrite=this.depthWrite,s.colorWrite=this.colorWrite,s.clipIntersection=this.clipIntersection,s.clipShadows=this.clipShadows,s.stencilWriteMask=this.stencilWriteMask,s.stencilFunc=this.stencilFunc,s.stencilRef=this.stencilRef,s.stencilFuncMask=this.stencilFuncMask,s.stencilFail=this.stencilFail,s.stencilZFail=this.stencilZFail,s.stencilZPass=this.stencilZPass,s.stencilWrite=this.stencilWrite,s.polygonOffset=this.polygonOffset,s.polygonOffsetFactor=this.polygonOffsetFactor,s.polygonOffsetUnits=this.polygonOffsetUnits,s.dithering=this.dithering,s.alphaTest=this.alphaTest,s.alphaHash=this.alphaHash,s.alphaToCoverage=this.alphaToCoverage,s.premultipliedAlpha=this.premultipliedAlpha,s.forceSinglePass=this.forceSinglePass,s.allowOverride=this.allowOverride,s.visible=this.visible,s.toneMapped=this.toneMapped,s.name=this.name,this.color&&this.color.isColor&&(s.color=this.color.getHex()),this.roughness!==void 0&&(s.roughness=this.roughness),this.metalness!==void 0&&(s.metalness=this.metalness),this.sheen!==void 0&&(s.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(s.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(s.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(s.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(s.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(s.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(s.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(s.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(s.shininess=this.shininess),this.clearcoat!==void 0&&(s.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(s.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(s.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(s.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(t).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(s.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(s.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(s.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,s.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(s.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(s.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(s.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(s.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(s.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(s.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(s.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(s.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(s.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(s.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(s.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(s.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(s.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(s.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(s.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(s.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(s.lightMap=this.lightMap.toJSON(t).uuid,s.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(s.aoMap=this.aoMap.toJSON(t).uuid,s.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(s.bumpMap=this.bumpMap.toJSON(t).uuid,s.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(s.normalMap=this.normalMap.toJSON(t).uuid,s.normalMapType=this.normalMapType,s.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(s.displacementMap=this.displacementMap.toJSON(t).uuid,s.displacementScale=this.displacementScale,s.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(s.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(s.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(s.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(s.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(s.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(s.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(s.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(s.combine=this.combine)),this.envMapRotation!==void 0&&(s.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(s.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(s.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(s.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(s.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(s.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(s.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(s.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(s.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&(s.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(s.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(s.size=this.size),this.sizeAttenuation!==void 0&&(s.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(s.clippingPlanes=this.clippingPlanes.map(u=>u.toJSON())),this.rotation!==void 0&&(s.rotation=this.rotation),this.depthPacking!==void 0&&(s.depthPacking=this.depthPacking),this.linewidth!==void 0&&(s.linewidth=this.linewidth),this.linecap!==void 0&&(s.linecap=this.linecap),this.linejoin!==void 0&&(s.linejoin=this.linejoin),this.dashSize!==void 0&&(s.dashSize=this.dashSize),this.gapSize!==void 0&&(s.gapSize=this.gapSize),this.scale!==void 0&&(s.scale=this.scale),this.wireframe!==void 0&&(s.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(s.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(s.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(s.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(s.flatShading=this.flatShading),this.fog!==void 0&&(s.fog=this.fog),Object.keys(this.userData).length>0&&(s.userData=this.userData);function l(u){const d=[];for(const h in u){const p=u[h];delete p.metadata,d.push(p)}return d}if(i){const u=l(t.textures),d=l(t.images);u.length>0&&(s.textures=u),d.length>0&&(s.images=d)}return s}fromJSON(t,i){if(t.uuid!==void 0&&(this.uuid=t.uuid),t.name!==void 0&&(this.name=t.name),t.color!==void 0&&this.color!==void 0&&this.color.setHex(t.color),t.roughness!==void 0&&(this.roughness=t.roughness),t.metalness!==void 0&&(this.metalness=t.metalness),t.sheen!==void 0&&(this.sheen=t.sheen),t.sheenColor!==void 0&&(this.sheenColor=new Mt().setHex(t.sheenColor)),t.sheenRoughness!==void 0&&(this.sheenRoughness=t.sheenRoughness),t.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(t.emissive),t.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(t.specular),t.specularIntensity!==void 0&&(this.specularIntensity=t.specularIntensity),t.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(t.specularColor),t.shininess!==void 0&&(this.shininess=t.shininess),t.clearcoat!==void 0&&(this.clearcoat=t.clearcoat),t.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=t.clearcoatRoughness),t.diffuseRoughness!==void 0&&(this.diffuseRoughness=t.diffuseRoughness),t.dispersion!==void 0&&(this.dispersion=t.dispersion),t.retroreflectivity!==void 0&&(this.retroreflectivity=t.retroreflectivity),t.iridescence!==void 0&&(this.iridescence=t.iridescence),t.iridescenceIOR!==void 0&&(this.iridescenceIOR=t.iridescenceIOR),t.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum),t.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum),t.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=t.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=t.iridescenceThicknessRange[1]),t.transmission!==void 0&&(this.transmission=t.transmission),t.thickness!==void 0&&(this.thickness=t.thickness),t.attenuationDistance!==void 0&&(this.attenuationDistance=t.attenuationDistance),t.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(t.attenuationColor),t.anisotropy!==void 0&&(this.anisotropy=t.anisotropy),t.anisotropyRotation!==void 0&&(this.anisotropyRotation=t.anisotropyRotation),t.fog!==void 0&&(this.fog=t.fog),t.flatShading!==void 0&&(this.flatShading=t.flatShading),t.blending!==void 0&&(this.blending=t.blending),t.combine!==void 0&&(this.combine=t.combine),t.side!==void 0&&(this.side=t.side),t.shadowSide!==void 0&&(this.shadowSide=t.shadowSide),t.opacity!==void 0&&(this.opacity=t.opacity),t.transparent!==void 0&&(this.transparent=t.transparent),t.alphaTest!==void 0&&(this.alphaTest=t.alphaTest),t.alphaHash!==void 0&&(this.alphaHash=t.alphaHash),t.depthFunc!==void 0&&(this.depthFunc=t.depthFunc),t.depthTest!==void 0&&(this.depthTest=t.depthTest),t.depthWrite!==void 0&&(this.depthWrite=t.depthWrite),t.colorWrite!==void 0&&(this.colorWrite=t.colorWrite),t.clippingPlanes!==void 0&&(this.clippingPlanes=t.clippingPlanes.map(s=>new ys().fromJSON(s))),t.clipIntersection!==void 0&&(this.clipIntersection=t.clipIntersection),t.clipShadows!==void 0&&(this.clipShadows=t.clipShadows),t.depthPacking!==void 0&&(this.depthPacking=t.depthPacking),t.blendSrc!==void 0&&(this.blendSrc=t.blendSrc),t.blendDst!==void 0&&(this.blendDst=t.blendDst),t.blendEquation!==void 0&&(this.blendEquation=t.blendEquation),t.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=t.blendSrcAlpha),t.blendDstAlpha!==void 0&&(this.blendDstAlpha=t.blendDstAlpha),t.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=t.blendEquationAlpha),t.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(t.blendColor),t.blendAlpha!==void 0&&(this.blendAlpha=t.blendAlpha),t.stencilWriteMask!==void 0&&(this.stencilWriteMask=t.stencilWriteMask),t.stencilFunc!==void 0&&(this.stencilFunc=t.stencilFunc),t.stencilRef!==void 0&&(this.stencilRef=t.stencilRef),t.stencilFuncMask!==void 0&&(this.stencilFuncMask=t.stencilFuncMask),t.stencilFail!==void 0&&(this.stencilFail=t.stencilFail),t.stencilZFail!==void 0&&(this.stencilZFail=t.stencilZFail),t.stencilZPass!==void 0&&(this.stencilZPass=t.stencilZPass),t.stencilWrite!==void 0&&(this.stencilWrite=t.stencilWrite),t.wireframe!==void 0&&(this.wireframe=t.wireframe),t.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=t.wireframeLinewidth),t.wireframeLinecap!==void 0&&(this.wireframeLinecap=t.wireframeLinecap),t.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=t.wireframeLinejoin),t.rotation!==void 0&&(this.rotation=t.rotation),t.linewidth!==void 0&&(this.linewidth=t.linewidth),t.linecap!==void 0&&(this.linecap=t.linecap),t.linejoin!==void 0&&(this.linejoin=t.linejoin),t.dashSize!==void 0&&(this.dashSize=t.dashSize),t.gapSize!==void 0&&(this.gapSize=t.gapSize),t.scale!==void 0&&(this.scale=t.scale),t.polygonOffset!==void 0&&(this.polygonOffset=t.polygonOffset),t.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=t.polygonOffsetFactor),t.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=t.polygonOffsetUnits),t.dithering!==void 0&&(this.dithering=t.dithering),t.alphaToCoverage!==void 0&&(this.alphaToCoverage=t.alphaToCoverage),t.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=t.premultipliedAlpha),t.forceSinglePass!==void 0&&(this.forceSinglePass=t.forceSinglePass),t.allowOverride!==void 0&&(this.allowOverride=t.allowOverride),t.visible!==void 0&&(this.visible=t.visible),t.toneMapped!==void 0&&(this.toneMapped=t.toneMapped),t.userData!==void 0&&(this.userData=t.userData),t.vertexColors!==void 0&&(typeof t.vertexColors=="number"?this.vertexColors=t.vertexColors>0:this.vertexColors=t.vertexColors),t.size!==void 0&&(this.size=t.size),t.sizeAttenuation!==void 0&&(this.sizeAttenuation=t.sizeAttenuation),t.map!==void 0&&(this.map=i[t.map]||null),t.matcap!==void 0&&(this.matcap=i[t.matcap]||null),t.alphaMap!==void 0&&(this.alphaMap=i[t.alphaMap]||null),t.bumpMap!==void 0&&(this.bumpMap=i[t.bumpMap]||null),t.bumpScale!==void 0&&(this.bumpScale=t.bumpScale),t.normalMap!==void 0&&(this.normalMap=i[t.normalMap]||null),t.normalMapType!==void 0&&(this.normalMapType=t.normalMapType),t.normalScale!==void 0){let s=t.normalScale;Array.isArray(s)===!1&&(s=[s,s]),this.normalScale=new Et().fromArray(s)}return t.displacementMap!==void 0&&(this.displacementMap=i[t.displacementMap]||null),t.displacementScale!==void 0&&(this.displacementScale=t.displacementScale),t.displacementBias!==void 0&&(this.displacementBias=t.displacementBias),t.roughnessMap!==void 0&&(this.roughnessMap=i[t.roughnessMap]||null),t.metalnessMap!==void 0&&(this.metalnessMap=i[t.metalnessMap]||null),t.emissiveMap!==void 0&&(this.emissiveMap=i[t.emissiveMap]||null),t.emissiveIntensity!==void 0&&(this.emissiveIntensity=t.emissiveIntensity),t.specularMap!==void 0&&(this.specularMap=i[t.specularMap]||null),t.specularIntensityMap!==void 0&&(this.specularIntensityMap=i[t.specularIntensityMap]||null),t.specularColorMap!==void 0&&(this.specularColorMap=i[t.specularColorMap]||null),t.envMap!==void 0&&(this.envMap=i[t.envMap]||null),t.envMapRotation!==void 0&&this.envMapRotation.fromArray(t.envMapRotation),t.envMapIntensity!==void 0&&(this.envMapIntensity=t.envMapIntensity),t.reflectivity!==void 0&&(this.reflectivity=t.reflectivity),t.refractionRatio!==void 0&&(this.refractionRatio=t.refractionRatio),t.lightMap!==void 0&&(this.lightMap=i[t.lightMap]||null),t.lightMapIntensity!==void 0&&(this.lightMapIntensity=t.lightMapIntensity),t.aoMap!==void 0&&(this.aoMap=i[t.aoMap]||null),t.aoMapIntensity!==void 0&&(this.aoMapIntensity=t.aoMapIntensity),t.gradientMap!==void 0&&(this.gradientMap=i[t.gradientMap]||null),t.clearcoatMap!==void 0&&(this.clearcoatMap=i[t.clearcoatMap]||null),t.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=i[t.clearcoatRoughnessMap]||null),t.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=i[t.clearcoatNormalMap]||null),t.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Et().fromArray(t.clearcoatNormalScale)),t.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=i[t.diffuseRoughnessMap]||null),t.iridescenceMap!==void 0&&(this.iridescenceMap=i[t.iridescenceMap]||null),t.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=i[t.iridescenceThicknessMap]||null),t.transmissionMap!==void 0&&(this.transmissionMap=i[t.transmissionMap]||null),t.thicknessMap!==void 0&&(this.thicknessMap=i[t.thicknessMap]||null),t.anisotropyMap!==void 0&&(this.anisotropyMap=i[t.anisotropyMap]||null),t.sheenColorMap!==void 0&&(this.sheenColorMap=i[t.sheenColorMap]||null),t.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=i[t.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const i=t.clippingPlanes;let s=null;if(i!==null){const l=i.length;s=new Array(l);for(let u=0;u!==l;++u)s[u]=i[u].clone()}return this.clippingPlanes=s,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.allowOverride=t.allowOverride,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}}const La=new ue,vp=new ue,mu=new ue,gu=new ue;class py{constructor(t=new ue,i=new ue(0,0,-1)){this.origin=t,this.direction=i}set(t,i){return this.origin.copy(t),this.direction.copy(i),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,i){return i.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,La)),this}closestPointToPoint(t,i){i.subVectors(t,this.origin);const s=i.dot(this.direction);return s<0?i.copy(this.origin):i.copy(this.origin).addScaledVector(this.direction,s)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const i=La.subVectors(t,this.origin).dot(this.direction);return i<0?this.origin.distanceToSquared(t):(La.copy(this.origin).addScaledVector(this.direction,i),La.distanceToSquared(t))}distanceSqToSegment(t,i,s,l){vp.copy(t).add(i).multiplyScalar(.5),mu.copy(i).sub(t).normalize(),gu.copy(this.origin).sub(vp);const u=t.distanceTo(i)*.5,d=-this.direction.dot(mu),h=gu.dot(this.direction),p=-gu.dot(mu),g=gu.lengthSq(),S=Math.abs(1-d*d);let v,x,M,T;if(S>0)if(v=d*p-h,x=d*h-p,T=u*S,v>=0)if(x>=-T)if(x<=T){const D=1/S;v*=D,x*=D,M=v*(v+d*x+2*h)+x*(d*v+x+2*p)+g}else x=u,v=Math.max(0,-(d*x+h)),M=-v*v+x*(x+2*p)+g;else x=-u,v=Math.max(0,-(d*x+h)),M=-v*v+x*(x+2*p)+g;else x<=-T?(v=Math.max(0,-(-d*u+h)),x=v>0?-u:Math.min(Math.max(-u,-p),u),M=-v*v+x*(x+2*p)+g):x<=T?(v=0,x=Math.min(Math.max(-u,-p),u),M=x*(x+2*p)+g):(v=Math.max(0,-(d*u+h)),x=v>0?u:Math.min(Math.max(-u,-p),u),M=-v*v+x*(x+2*p)+g);else x=d>0?-u:u,v=Math.max(0,-(d*x+h)),M=-v*v+x*(x+2*p)+g;return s&&s.copy(this.origin).addScaledVector(this.direction,v),l&&l.copy(vp).addScaledVector(mu,x),M}intersectSphere(t,i){if(t.radius<0)return null;La.subVectors(t.center,this.origin);const s=La.dot(this.direction),l=La.dot(La)-s*s,u=t.radius*t.radius;if(l>u)return null;const d=Math.sqrt(u-l),h=s-d,p=s+d;return p<0?null:h<0?this.at(p,i):this.at(h,i)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const i=t.normal.dot(this.direction);if(i===0)return t.distanceToPoint(this.origin)===0?0:null;const s=-(this.origin.dot(t.normal)+t.constant)/i;return s>=0?s:null}intersectPlane(t,i){const s=this.distanceToPlane(t);return s===null?null:this.at(s,i)}intersectsPlane(t){const i=t.distanceToPoint(this.origin);return i===0||t.normal.dot(this.direction)*i<0}intersectBox(t,i){let s,l,u,d,h,p;const g=1/this.direction.x,S=1/this.direction.y,v=1/this.direction.z,x=this.origin;return g>=0?(s=(t.min.x-x.x)*g,l=(t.max.x-x.x)*g):(s=(t.max.x-x.x)*g,l=(t.min.x-x.x)*g),S>=0?(u=(t.min.y-x.y)*S,d=(t.max.y-x.y)*S):(u=(t.max.y-x.y)*S,d=(t.min.y-x.y)*S),s>d||u>l||((u>s||isNaN(s))&&(s=u),(d<l||isNaN(l))&&(l=d),v>=0?(h=(t.min.z-x.z)*v,p=(t.max.z-x.z)*v):(h=(t.max.z-x.z)*v,p=(t.min.z-x.z)*v),s>p||h>l)||((h>s||s!==s)&&(s=h),(p<l||l!==l)&&(l=p),l<0)?null:this.at(s>=0?s:l,i)}intersectsBox(t){return this.intersectBox(t,La)!==null}intersectTriangle(t,i,s,l,u){const d=this.origin,h=this.direction,p=h.x,g=h.y,S=h.z,v=t.x-d.x,x=t.y-d.y,M=t.z-d.z,T=i.x-d.x,D=i.y-d.y,b=i.z-d.z,E=s.x-d.x,N=s.y-d.y,I=s.z-d.z,L=Math.abs(p),F=Math.abs(g),O=Math.abs(S);let m,A,B,z,H,X,K,G,te,Z,Y,he;if(L>=F&&L>=O?(B=p,X=v,te=T,he=E,p>=0?(m=g,A=S,z=x,H=M,K=D,G=b,Z=N,Y=I):(m=S,A=g,z=M,H=x,K=b,G=D,Z=I,Y=N)):F>=O?(B=g,X=x,te=D,he=N,g>=0?(m=S,A=p,z=M,H=v,K=b,G=T,Z=I,Y=E):(m=p,A=S,z=v,H=M,K=T,G=b,Z=E,Y=I)):(B=S,X=M,te=b,he=I,S>=0?(m=p,A=g,z=v,H=x,K=T,G=D,Z=E,Y=N):(m=g,A=p,z=x,H=v,K=D,G=T,Z=N,Y=E)),B===0)return null;const re=m/B,fe=A/B,Ee=1/B,Ve=z-re*X,$e=H-fe*X,U=K-re*te,ee=G-fe*te,ve=Z-re*he,ye=Y-fe*he,Me=ve*ee-ye*U,Le=Ve*ye-$e*ve,Je=U*$e-ee*Ve;if(l){if(Me<0||Le<0||Je<0)return null}else if((Me<0||Le<0||Je<0)&&(Me>0||Le>0||Je>0))return null;const Te=Me+Le+Je;if(Te===0)return null;const ze=Ee*(Me*X+Le*te+Je*he);return(Te>0?ze<0:ze>0)?null:this.at(ze/Te,u)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class $s extends Bl{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Mt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.combine=qS,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const eS=new on,Qs=new py,vu=new Om,tS=new ue,_u=new ue,xu=new ue,Su=new ue,_p=new ue,yu=new ue,nS=new ue,Mu=new ue;class rn extends Wn{constructor(t=new Fa,i=new $s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=i,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,i){return super.copy(t,i),t.morphTargetInfluences!==void 0?this.morphTargetInfluences=t.morphTargetInfluences.slice():this.morphTargetInfluences=void 0,t.morphTargetDictionary!==void 0?this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary):this.morphTargetDictionary=void 0,this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const i=this.geometry.morphAttributes,s=Object.keys(i);if(s.length>0){const l=i[s[0]];if(l!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let u=0,d=l.length;u<d;u++){const h=l[u].name||String(u);this.morphTargetInfluences.push(0),this.morphTargetDictionary[h]=u}}}}getVertexPosition(t,i){const s=this.geometry,l=s.attributes.position,u=s.morphAttributes.position,d=s.morphTargetsRelative;i.fromBufferAttribute(l,t);const h=this.morphTargetInfluences;if(u&&h){yu.set(0,0,0);for(let p=0,g=u.length;p<g;p++){const S=h[p],v=u[p];S!==0&&(_p.fromBufferAttribute(v,t),d?yu.addScaledVector(_p,S):yu.addScaledVector(_p.sub(i),S))}i.add(yu)}return i}intersectsFrustum(t){return t.intersectsObject(this)}raycast(t,i){const s=this.geometry,l=this.material,u=this.matrixWorld;l!==void 0&&(s.boundingSphere===null&&s.computeBoundingSphere(),vu.copy(s.boundingSphere),vu.applyMatrix4(u),Qs.copy(t.ray).recast(t.near),!(vu.containsPoint(Qs.origin)===!1&&(Qs.intersectSphere(vu,tS)===null||Qs.origin.distanceToSquared(tS)>(t.far-t.near)**2))&&(eS.copy(u).invert(),Qs.copy(t.ray).applyMatrix4(eS),!(s.boundingBox!==null&&Qs.intersectsBox(s.boundingBox)===!1)&&this._computeIntersections(t,i,Qs)))}_computeIntersections(t,i,s){let l;const u=this.geometry,d=this.material,h=u.index,p=u.attributes.position,g=u.attributes.uv,S=u.attributes.uv1,v=u.attributes.normal,x=u.groups,M=u.drawRange;if(h!==null)if(Array.isArray(d))for(let T=0,D=x.length;T<D;T++){const b=x[T],E=d[b.materialIndex],N=Math.max(b.start,M.start),I=Math.min(h.count,Math.min(b.start+b.count,M.start+M.count));for(let L=N,F=I;L<F;L+=3){const O=h.getX(L),m=h.getX(L+1),A=h.getX(L+2);l=Eu(this,E,t,s,g,S,v,O,m,A),l&&(l.faceIndex=Math.floor(L/3),l.face.materialIndex=b.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),D=Math.min(h.count,M.start+M.count);for(let b=T,E=D;b<E;b+=3){const N=h.getX(b),I=h.getX(b+1),L=h.getX(b+2);l=Eu(this,d,t,s,g,S,v,N,I,L),l&&(l.faceIndex=Math.floor(b/3),i.push(l))}}else if(p!==void 0)if(Array.isArray(d))for(let T=0,D=x.length;T<D;T++){const b=x[T],E=d[b.materialIndex],N=Math.max(b.start,M.start),I=Math.min(p.count,Math.min(b.start+b.count,M.start+M.count));for(let L=N,F=I;L<F;L+=3){const O=L,m=L+1,A=L+2;l=Eu(this,E,t,s,g,S,v,O,m,A),l&&(l.faceIndex=Math.floor(L/3),l.face.materialIndex=b.materialIndex,i.push(l))}}else{const T=Math.max(0,M.start),D=Math.min(p.count,M.start+M.count);for(let b=T,E=D;b<E;b+=3){const N=b,I=b+1,L=b+2;l=Eu(this,d,t,s,g,S,v,N,I,L),l&&(l.faceIndex=Math.floor(b/3),i.push(l))}}}}function KT(o,t,i,s,l,u,d,h){let p;if(t.side===li?p=s.intersectTriangle(d,u,l,!0,h):p=s.intersectTriangle(l,u,d,t.side===tr,h),p===null)return null;Mu.copy(h),Mu.applyMatrix4(o.matrixWorld);const g=i.ray.origin.distanceTo(Mu);return g<i.near||g>i.far?null:{distance:g,point:Mu.clone(),object:o}}function Eu(o,t,i,s,l,u,d,h,p,g){o.getVertexPosition(h,_u),o.getVertexPosition(p,xu),o.getVertexPosition(g,Su);const S=KT(o,t,i,s,_u,xu,Su,nS);if(S){const v=new ue;qi.getBarycoord(nS,_u,xu,Su,v),l&&(S.uv=qi.getInterpolatedAttribute(l,h,p,g,v,new Et)),u&&(S.uv1=qi.getInterpolatedAttribute(u,h,p,g,v,new Et)),d&&(S.normal=qi.getInterpolatedAttribute(d,h,p,g,v,new ue),S.normal.dot(s.direction)>0&&S.normal.multiplyScalar(-1));const x={a:h,b:p,c:g,normal:new ue,materialIndex:0};qi.getNormal(_u,xu,Su,x.normal),S.face=x,S.barycoord=v}return S}class QT extends Vn{constructor(t=null,i=1,s=1,l,u,d,h,p,g=Gn,S=Gn,v,x){super(null,d,h,p,g,S,l,u,v,x),this.isDataTexture=!0,this.image={data:t,width:i,height:s},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Js=new Om,JT=new Et(.5,.5),bu=new ue;class Ol{constructor(t=new ys,i=new ys,s=new ys,l=new ys,u=new ys,d=new ys){this.planes=[t,i,s,l,u,d]}set(t,i,s,l,u,d){const h=this.planes;return h[0].copy(t),h[1].copy(i),h[2].copy(s),h[3].copy(l),h[4].copy(u),h[5].copy(d),this}copy(t){const i=this.planes;for(let s=0;s<6;s++)i[s].copy(t.planes[s]);return this}setFromProjectionMatrix(t,i=Wi,s=!1){const l=this.planes,u=t.elements,d=u[0],h=u[1],p=u[2],g=u[3],S=u[4],v=u[5],x=u[6],M=u[7],T=u[8],D=u[9],b=u[10],E=u[11],N=u[12],I=u[13],L=u[14],F=u[15];if(l[0].setComponents(g-d,M-S,E-T,F-N).normalize(),l[1].setComponents(g+d,M+S,E+T,F+N).normalize(),l[2].setComponents(g+h,M+v,E+D,F+I).normalize(),l[3].setComponents(g-h,M-v,E-D,F-I).normalize(),s)l[4].setComponents(p,x,b,L).normalize(),l[5].setComponents(g-p,M-x,E-b,F-L).normalize();else if(l[4].setComponents(g-p,M-x,E-b,F-L).normalize(),i===Wi)l[5].setComponents(g+p,M+x,E+b,F+L).normalize();else if(i===Ll)l[5].setComponents(p,x,b,L).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+i);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Js.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const i=t.geometry;i.boundingSphere===null&&i.computeBoundingSphere(),Js.copy(i.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Js)}intersectsSprite(t){Js.center.set(0,0,0);const i=JT.distanceTo(t.center);return Js.radius=.7071067811865476+i,Js.applyMatrix4(t.matrixWorld),this.intersectsSphere(Js)}intersectsSphere(t){const i=this.planes,s=t.center,l=-t.radius;for(let u=0;u<6;u++)if(i[u].distanceToPoint(s)<l)return!1;return!0}intersectsBox(t){const i=this.planes;for(let s=0;s<6;s++){const l=i[s];if(bu.x=l.normal.x>0?t.max.x:t.min.x,bu.y=l.normal.y>0?t.max.y:t.min.y,bu.z=l.normal.z>0?t.max.z:t.min.z,l.distanceToPoint(bu)<0)return!1}return!0}containsPoint(t){const i=this.planes;for(let s=0;s<6;s++)if(i[s].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}const iS=new on;class Pm{constructor(){this.coordinateSystem=Wi,this._frustums=[],this._count=0}setFromArrayCamera(t){const i=t.cameras,s=this._frustums;for(let l=0;l<i.length;l++){const u=i[l];iS.multiplyMatrices(u.projectionMatrix,u.matrixWorldInverse),s[l]===void 0&&(s[l]=new Ol),s[l].setFromProjectionMatrix(iS,u.coordinateSystem,u.reversedDepth)}return this._count=i.length,this}getFrustum(t){return this._frustums[t]}intersectsObject(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsObject(t))return!0;return!1}intersectsSprite(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSprite(t))return!0;return!1}intersectsSphere(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsSphere(t))return!0;return!1}intersectsBox(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].intersectsBox(t))return!0;return!1}containsPoint(t){const i=this._frustums;for(let s=0;s<this._count;s++)if(i[s].containsPoint(t))return!0;return!1}copy(t){this.coordinateSystem=t.coordinateSystem;const i=this._frustums,s=t._frustums;for(let l=0;l<t._count;l++)i[l]===void 0&&(i[l]=new Ol),i[l].copy(s[l]);return this._count=t._count,this}clone(){return new Pm().copy(this)}}class my extends Vn{constructor(t=[],i=_o,s,l,u,d,h,p,g,S){super(t,i,s,l,u,d,h,p,g,S),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class aS extends Vn{constructor(t,i,s,l,u,d,h,p,g){super(t,i,s,l,u,d,h,p,g),this.isCanvasTexture=!0,this.needsUpdate=!0}}class So extends Vn{constructor(t,i,s=fa,l,u,d,h=Gn,p=Gn,g,S=Ts,v=1){if(S!==Ts&&S!==bs)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const x={width:t,height:i,depth:v};super(x,l,u,d,h,p,S,s,g),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Dm(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const i=super.toJSON(t);return i.compareFunction=this.compareFunction,i}}class gy extends So{constructor(t,i=fa,s=_o,l,u,d=Gn,h=Gn,p,g=Ts){const S={width:t,height:t,depth:1},v=[S,S,S,S,S,S];super(t,t,i,s,l,u,d,h,p,g),this.image=v,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(t){this.image=t}}class vy extends Vn{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}}class Jn extends Fa{constructor(t=1,i=1,s=1,l=1,u=1,d=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:i,depth:s,widthSegments:l,heightSegments:u,depthSegments:d};const h=this;l=Math.floor(l),u=Math.floor(u),d=Math.floor(d);const p=[],g=[],S=[],v=[];let x=0,M=0;T("z","y","x",-1,-1,s,i,t,d,u,0),T("z","y","x",1,-1,s,i,-t,d,u,1),T("x","z","y",1,1,t,s,i,l,d,2),T("x","z","y",1,-1,t,s,-i,l,d,3),T("x","y","z",1,-1,t,i,s,l,u,4),T("x","y","z",-1,-1,t,i,-s,l,u,5),this.setIndex(p),this.setAttribute("position",new ei(g,3)),this.setAttribute("normal",new ei(S,3)),this.setAttribute("uv",new ei(v,2));function T(D,b,E,N,I,L,F,O,m,A,B){const z=L/m,H=F/A,X=L/2,K=F/2,G=O/2,te=m+1,Z=A+1;let Y=0,he=0;const re=new ue;for(let fe=0;fe<Z;fe++){const Ee=fe*H-K;for(let Ve=0;Ve<te;Ve++){const $e=Ve*z-X;re[D]=$e*N,re[b]=Ee*I,re[E]=G,g.push(re.x,re.y,re.z),re[D]=0,re[b]=0,re[E]=O>0?1:-1,S.push(re.x,re.y,re.z),v.push(Ve/m),v.push(1-fe/A),Y+=1}}for(let fe=0;fe<A;fe++)for(let Ee=0;Ee<m;Ee++){const Ve=x+Ee+te*fe,$e=x+Ee+te*(fe+1),U=x+(Ee+1)+te*(fe+1),ee=x+(Ee+1)+te*fe;p.push(Ve,$e,ee),p.push($e,U,ee),he+=6}h.addGroup(M,he,B),M+=he,x+=Y}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Jn(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}class Im extends Fa{constructor(t=1,i=1,s=1,l=32,u=1,d=!1,h=0,p=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:i,height:s,radialSegments:l,heightSegments:u,openEnded:d,thetaStart:h,thetaLength:p};const g=this;l=Math.floor(l),u=Math.floor(u);const S=[],v=[],x=[],M=[];let T=0;const D=[],b=s/2;let E=0;N(),d===!1&&(t>0&&I(!0),i>0&&I(!1)),this.setIndex(S),this.setAttribute("position",new ei(v,3)),this.setAttribute("normal",new ei(x,3)),this.setAttribute("uv",new ei(M,2));function N(){const L=new ue,F=new ue;let O=0;const m=(i-t)/s;for(let A=0;A<=u;A++){const B=[],z=A/u,H=z*(i-t)+t;for(let X=0;X<=l;X++){const K=X/l,G=K*p+h,te=Math.sin(G),Z=Math.cos(G);F.x=H*te,F.y=-z*s+b,F.z=H*Z,v.push(F.x,F.y,F.z),L.set(te,m,Z).normalize(),x.push(L.x,L.y,L.z),M.push(K,1-z),B.push(T++)}D.push(B)}for(let A=0;A<l;A++)for(let B=0;B<u;B++){const z=D[B][A],H=D[B+1][A],X=D[B+1][A+1],K=D[B][A+1];(t>0||B!==0)&&(S.push(z,H,K),O+=3),(i>0||B!==u-1)&&(S.push(H,X,K),O+=3)}g.addGroup(E,O,0),E+=O}function I(L){const F=T,O=new Et,m=new ue;let A=0;const B=L===!0?t:i,z=L===!0?1:-1;for(let X=1;X<=l;X++)v.push(0,b*z,0),x.push(0,z,0),M.push(.5,.5),T++;const H=T;for(let X=0;X<=l;X++){const G=X/l*p+h,te=Math.cos(G),Z=Math.sin(G);m.x=B*Z,m.y=b*z,m.z=B*te,v.push(m.x,m.y,m.z),x.push(0,z,0),O.x=te*.5+.5,O.y=Z*.5*z+.5,M.push(O.x,O.y),T++}for(let X=0;X<l;X++){const K=F+X,G=H+X;L===!0?S.push(G,G+1,K):S.push(G+1,G,K),A+=3}g.addGroup(E,A,L===!0?1:2),E+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Im(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Pa extends Fa{constructor(t=1,i=1,s=1,l=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:i,widthSegments:s,heightSegments:l};const u=t/2,d=i/2,h=Math.floor(s),p=Math.floor(l),g=h+1,S=p+1,v=t/h,x=i/p,M=[],T=[],D=[],b=[];for(let E=0;E<S;E++){const N=E*x-d;for(let I=0;I<g;I++){const L=I*v-u;T.push(L,-N,0),D.push(0,0,1),b.push(I/h),b.push(1-E/p)}}for(let E=0;E<p;E++)for(let N=0;N<h;N++){const I=N+g*E,L=N+g*(E+1),F=N+1+g*(E+1),O=N+1+g*E;M.push(I,L,O),M.push(L,F,O)}this.setIndex(M),this.setAttribute("position",new ei(T,3)),this.setAttribute("normal",new ei(D,3)),this.setAttribute("uv",new ei(b,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Pa(t.width,t.height,t.widthSegments,t.heightSegments)}}class Bm extends Fa{constructor(t=1,i=.4,s=12,l=48,u=Math.PI*2,d=0,h=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:i,radialSegments:s,tubularSegments:l,arc:u,thetaStart:d,thetaLength:h},s=Math.floor(s),l=Math.floor(l);const p=[],g=[],S=[],v=[],x=new ue,M=new ue,T=new ue;for(let D=0;D<=s;D++){const b=d+D/s*h;for(let E=0;E<=l;E++){const N=E/l*u;M.x=(t+i*Math.cos(b))*Math.cos(N),M.y=(t+i*Math.cos(b))*Math.sin(N),M.z=i*Math.sin(b),g.push(M.x,M.y,M.z),x.x=t*Math.cos(N),x.y=t*Math.sin(N),T.subVectors(M,x).normalize(),S.push(T.x,T.y,T.z),v.push(E/l),v.push(D/s)}}for(let D=1;D<=s;D++)for(let b=1;b<=l;b++){const E=(l+1)*D+b-1,N=(l+1)*(D-1)+b-1,I=(l+1)*(D-1)+b,L=(l+1)*D+b;p.push(E,N,L),p.push(N,I,L)}this.setIndex(p),this.setAttribute("position",new ei(g,3)),this.setAttribute("normal",new ei(S,3)),this.setAttribute("uv",new ei(v,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Bm(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}}function yo(o){const t={};for(const i in o){t[i]={};for(const s in o[i]){const l=o[i][s];if(sS(l))l.isRenderTargetTexture?(lt("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[i][s]=null):t[i][s]=l.clone();else if(Array.isArray(l))if(sS(l[0])){const u=[];for(let d=0,h=l.length;d<h;d++)u[d]=l[d].clone();t[i][s]=u}else t[i][s]=l.slice();else t[i][s]=l}}return t}function Qn(o){const t={};for(let i=0;i<o.length;i++){const s=yo(o[i]);for(const l in s)t[l]=s[l]}return t}function sS(o){return o&&(o.isColor||o.isMatrix3||o.isMatrix4||o.isVector2||o.isVector3||o.isVector4||o.isTexture||o.isQuaternion)}function $T(o){const t=[];for(let i=0;i<o.length;i++)t.push(o[i].clone());return t}function _y(o){const t=o.getRenderTarget();return t===null?o.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ct.workingColorSpace}const eA={clone:yo,merge:Qn};var tA=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,nA=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ir extends Bl{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=tA,this.fragmentShader=nA,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=yo(t.uniforms),this.uniformsGroups=$T(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this.defaultAttributeValues=Object.assign({},t.defaultAttributeValues),this.index0AttributeName=t.index0AttributeName,this.uniformsNeedUpdate=t.uniformsNeedUpdate,this}toJSON(t){const i=super.toJSON(t);i.glslVersion=this.glslVersion,i.uniforms={};for(const l in this.uniforms){const d=this.uniforms[l].value;d&&d.isTexture?i.uniforms[l]={type:"t",value:d.toJSON(t).uuid}:d&&d.isColor?i.uniforms[l]={type:"c",value:d.getHex()}:d&&d.isVector2?i.uniforms[l]={type:"v2",value:d.toArray()}:d&&d.isVector3?i.uniforms[l]={type:"v3",value:d.toArray()}:d&&d.isVector4?i.uniforms[l]={type:"v4",value:d.toArray()}:d&&d.isMatrix3?i.uniforms[l]={type:"m3",value:d.toArray()}:d&&d.isMatrix4?i.uniforms[l]={type:"m4",value:d.toArray()}:i.uniforms[l]={value:d}}Object.keys(this.defines).length>0&&(i.defines=this.defines),i.vertexShader=this.vertexShader,i.fragmentShader=this.fragmentShader,i.lights=this.lights,i.clipping=this.clipping;const s={};for(const l in this.extensions)this.extensions[l]===!0&&(s[l]=!0);return Object.keys(s).length>0&&(i.extensions=s),i}fromJSON(t,i){if(super.fromJSON(t,i),t.uniforms!==void 0)for(const s in t.uniforms){const l=t.uniforms[s];switch(this.uniforms[s]={},l.type){case"t":this.uniforms[s].value=i[l.value]||null;break;case"c":this.uniforms[s].value=new Mt().setHex(l.value);break;case"v2":this.uniforms[s].value=new Et().fromArray(l.value);break;case"v3":this.uniforms[s].value=new ue().fromArray(l.value);break;case"v4":this.uniforms[s].value=new dn().fromArray(l.value);break;case"m3":this.uniforms[s].value=new ut().fromArray(l.value);break;case"m4":this.uniforms[s].value=new on().fromArray(l.value);break;default:this.uniforms[s].value=l.value}}if(t.defines!==void 0&&(this.defines=t.defines),t.vertexShader!==void 0&&(this.vertexShader=t.vertexShader),t.fragmentShader!==void 0&&(this.fragmentShader=t.fragmentShader),t.glslVersion!==void 0&&(this.glslVersion=t.glslVersion),t.extensions!==void 0)for(const s in t.extensions)this.extensions[s]=t.extensions[s];return t.lights!==void 0&&(this.lights=t.lights),t.clipping!==void 0&&(this.clipping=t.clipping),this}}class iA extends ir{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Ua extends Bl{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Mt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Mt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pm,this.normalScale=new Et(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new As,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class aA extends Ua{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new Et(1,1),this.clearcoatNormalMap=null,this.diffuseRoughnessMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return At(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(i){this.ior=(1+.4*i)/(1-.4*i)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessMinimum=100,this.iridescenceThicknessMaximum=400,this.iridescenceThicknessMap=null,this.sheenColor=new Mt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Mt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Mt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._diffuseRoughness=0,this._dispersion=0,this._iridescence=0,this._retroreflectivity=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get diffuseRoughness(){return this._diffuseRoughness}set diffuseRoughness(t){this._diffuseRoughness>0!=t>0&&this.version++,this._diffuseRoughness=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get retroreflectivity(){return this._retroreflectivity}set retroreflectivity(t){this._retroreflectivity>0!=t>0&&this.version++,this._retroreflectivity=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}get iridescenceThicknessRange(){return go('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),[this.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum]}set iridescenceThicknessRange(t){go('MeshPhysicalMaterial: The "iridescenceThicknessRange" property has been replaced by "iridescenceThicknessMinimum" and "iridescenceThicknessMaximum".'),this.iridescenceThicknessMinimum=t[0],this.iridescenceThicknessMaximum=t[1]}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.diffuseRoughness=t.diffuseRoughness,this.diffuseRoughnessMap=t.diffuseRoughnessMap,this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessMinimum=t.iridescenceThicknessMinimum,this.iridescenceThicknessMaximum=t.iridescenceThicknessMaximum,this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.retroreflectivity=t.retroreflectivity,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class sA extends Bl{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=hT,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class rA extends Bl{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}const xp={enabled:!1,files:{},add:function(o,t){this.enabled!==!1&&(rS(o)||(this.files[o]=t))},get:function(o){if(this.enabled!==!1&&!rS(o))return this.files[o]},remove:function(o){delete this.files[o]},clear:function(){this.files={}}};function rS(o){try{const t=o.slice(o.indexOf(":")+1);return new URL(t).protocol==="blob:"}catch{return!1}}class oA{constructor(t,i,s){const l=this;let u=!1,d=0,h=0,p;const g=[];this.onStart=void 0,this.onLoad=t,this.onProgress=i,this.onError=s,this._abortController=null,this.itemStart=function(S){h++,u===!1&&l.onStart!==void 0&&l.onStart(S,d,h),u=!0},this.itemEnd=function(S){d++,l.onProgress!==void 0&&l.onProgress(S,d,h),d===h&&(u=!1,l.onLoad!==void 0&&l.onLoad())},this.itemError=function(S){l.onError!==void 0&&l.onError(S)},this.resolveURL=function(S){return S=S.normalize("NFC"),p?p(S):S},this.setURLModifier=function(S){return p=S,this},this.addHandler=function(S,v){return g.push(S,v),this},this.removeHandler=function(S){const v=g.indexOf(S);return v!==-1&&g.splice(v,2),this},this.getHandler=function(S){for(let v=0,x=g.length;v<x;v+=2){const M=g[v],T=g[v+1];if(M.global&&(M.lastIndex=0),M.test(S))return T}return null},this.abort=function(){return this.abortController.abort(),this._abortController=null,this}}get abortController(){return this._abortController||(this._abortController=new AbortController),this._abortController}}const lA=new oA;class zm{constructor(t){this.manager=t!==void 0?t:lA,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={},this.priority="auto",this.cache="default",typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}load(){}loadAsync(t,i){const s=this;return new Promise(function(l,u){s.load(t,l,i,u)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}setPriority(t){return this.priority=t,this}setCache(t){return this.cache=t,this}abort(){return this}}zm.DEFAULT_MATERIAL_NAME="__DEFAULT";const lo=new WeakMap;class cA extends zm{constructor(t){super(t)}load(t,i,s,l){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const u=this,d=xp.get(`image:${t}`);if(d!==void 0){if(d.complete===!0)u.manager.itemStart(t),setTimeout(function(){i&&i(d),u.manager.itemEnd(t)},0);else{let v=lo.get(d);v===void 0&&(v=[],lo.set(d,v)),v.push({onLoad:i,onError:l})}return d}const h=Ul("img");function p(){S(),i&&i(this);const v=lo.get(this)||[];for(let x=0;x<v.length;x++){const M=v[x];M.onLoad&&M.onLoad(this)}lo.delete(this),u.manager.itemEnd(t)}function g(v){S(),l&&l(v),xp.remove(`image:${t}`);const x=lo.get(this)||[];for(let M=0;M<x.length;M++){const T=x[M];T.onError&&T.onError(v)}lo.delete(this),u.manager.itemError(t),u.manager.itemEnd(t)}function S(){h.removeEventListener("load",p,!1),h.removeEventListener("error",g,!1)}return h.addEventListener("load",p,!1),h.addEventListener("error",g,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(h.crossOrigin=this.crossOrigin),xp.add(`image:${t}`,h),u.manager.itemStart(t),h.fetchPriority=this.priority,h.src=t,h}}class uA extends zm{constructor(t){super(t)}load(t,i,s,l){const u=new Vn,d=new cA(this.manager);return d.setPriority(this.priority),d.setCache(this.cache),d.setCrossOrigin(this.crossOrigin),d.setPath(this.path),d.load(t,function(h){u.image=h,u.needsUpdate=!0,i!==void 0&&i(u)},s,l),u}}class Fm extends Wn{static registerNode(t){this.prototype._lightNode=t}constructor(t,i=1){super(),this.isLight=!0,this.type="Light",this.color=new Mt(t),this.intensity=i}copy(t,i){return super.copy(t,i),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const i=super.toJSON(t);return i.object.color=this.color.getHex(),i.object.intensity=this.intensity,i}}const Sp=new on,oS=new ue,lS=new ue;class xy{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.biasNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Et(512,512),this.mapType=Si,this.map=null,this.mapPass=null,this.matrix=new on,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ol,this._frameExtents=new Et(1,1),this._viewportCount=1,this._viewports=[new dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(t){const i=this.camera;oS.setFromMatrixPosition(t.matrixWorld),i.position.copy(oS),lS.setFromMatrixPosition(t.target.matrixWorld),i.lookAt(lS),i.updateMatrixWorld(),this._updateMatrix(i,this.matrix,this._frustum)}_updateMatrix(t,i,s,l){Sp.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),s.setFromProjectionMatrix(Sp,t.coordinateSystem,t.reversedDepth);const u=this._frameExtents,d=l?l.z/u.x:1,h=l?l.w/u.y:1,p=l?l.x/u.x:0,g=l?l.y/u.y:0;t.coordinateSystem===Ll||t.reversedDepth?i.set(.5*d,0,0,.5*d+p,0,.5*h,0,.5*h+g,0,0,1,0,0,0,0,1):i.set(.5*d,0,0,.5*d+p,0,.5*h,0,.5*h+g,0,0,.5,.5,0,0,0,1),i.multiply(Sp)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this.mapType=t.mapType,this.biasNode=t.biasNode,this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return t.intensity=this.intensity,t.bias=this.bias,t.normalBias=this.normalBias,t.radius=this.radius,t.blurSamples=this.blurSamples,t.mapSize=this.mapSize.toArray(),t.mapType=this.mapType,t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}const Tu=new ue,Au=new Mo,sa=new ue;class Sy extends Wn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new on,this.projectionMatrix=new on,this.projectionMatrixInverse=new on,this.coordinateSystem=Wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,i){return super.copy(t,i),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorld.decompose(Tu,Au,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tu,Au,sa.set(1,1,1)).invert()}updateWorldMatrix(t,i,s=!1){super.updateWorldMatrix(t,i,s),this.matrixWorld.decompose(Tu,Au,sa),sa.x===1&&sa.y===1&&sa.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Tu,Au,sa.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Ss=new ue,cS=new Et,uS=new Et;class Ui extends Sy{constructor(t=50,i=1,s=.1,l=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=s,this.far=l,this.focus=10,this.aspect=i,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const i=.5*this.getFilmHeight()/t;this.fov=mm*2*Math.atan(i),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Qh*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return mm*2*Math.atan(Math.tan(Qh*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,i,s){Ss.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z),Ss.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),s.set(Ss.x,Ss.y).multiplyScalar(-t/Ss.z)}getViewSize(t,i){return this.getViewBounds(t,cS,uS),i.subVectors(uS,cS)}setViewOffset(t,i,s,l,u,d){this.aspect=t/i,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let i=t*Math.tan(Qh*.5*this.fov)/this.zoom,s=2*i,l=this.aspect*s,u=-.5*l;const d=this.view;if(this.view!==null&&this.view.enabled){const p=d.fullWidth,g=d.fullHeight;u+=d.offsetX*l/p,i-=d.offsetY*s/g,l*=d.width/p,s*=d.height/g}const h=this.filmOffset;h!==0&&(u+=t*h/this.getFilmWidth()),this.projectionMatrix.makePerspective(u,u+l,i,i-s,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.fov=this.fov,i.object.zoom=this.zoom,i.object.near=this.near,i.object.far=this.far,i.object.focus=this.focus,i.object.aspect=this.aspect,this.view!==null&&(i.object.view=Object.assign({},this.view)),i.object.filmGauge=this.filmGauge,i.object.filmOffset=this.filmOffset,i}}class fA extends xy{constructor(){super(new Ui(90,1,.5,500)),this.isPointLightShadow=!0}}class yp extends Fm{constructor(t,i,s=0,l=2){super(t,i),this.isPointLight=!0,this.type="PointLight",this.distance=s,this.decay=l,this.shadow=new fA}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(t,i){return super.copy(t,i),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.distance=this.distance,i.object.decay=this.decay,i.object.shadow=this.shadow.toJSON(),i}}class yy extends Sy{constructor(t=-1,i=1,s=1,l=-1,u=.1,d=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=i,this.top=s,this.bottom=l,this.near=u,this.far=d,this.updateProjectionMatrix()}copy(t,i){return super.copy(t,i),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,i,s,l,u,d){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=i,this.view.offsetX=s,this.view.offsetY=l,this.view.width=u,this.view.height=d,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),i=(this.top-this.bottom)/(2*this.zoom),s=(this.right+this.left)/2,l=(this.top+this.bottom)/2;let u=s-t,d=s+t,h=l+i,p=l-i;if(this.view!==null&&this.view.enabled){const g=(this.right-this.left)/this.view.fullWidth/this.zoom,S=(this.top-this.bottom)/this.view.fullHeight/this.zoom;u+=g*this.view.offsetX,d=u+g*this.view.width,h-=S*this.view.offsetY,p=h-S*this.view.height}this.projectionMatrix.makeOrthographic(u,d,h,p,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const i=super.toJSON(t);return i.object.zoom=this.zoom,i.object.left=this.left,i.object.right=this.right,i.object.top=this.top,i.object.bottom=this.bottom,i.object.near=this.near,i.object.far=this.far,this.view!==null&&(i.object.view=Object.assign({},this.view)),i}}class dA extends xy{constructor(){super(new yy(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class hA extends Fm{constructor(t,i){super(t,i),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Wn.DEFAULT_UP),this.updateMatrix(),this.target=new Wn,this.shadow=new dA}dispose(){super.dispose(),this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}toJSON(t){const i=super.toJSON(t);return i.object.shadow=this.shadow.toJSON(),i.object.target=this.target.uuid,i}}class pA extends Fm{constructor(t,i){super(t,i),this.isAmbientLight=!0,this.type="AmbientLight"}}const co=-90,uo=1;class gm extends Wn{constructor(t,i,s){super(),this.type="CubeCamera",this.renderTarget=s,this.coordinateSystem=null,this.activeMipmapLevel=0;const l=new Ui(co,uo,t,i);l.layers=this.layers,this.add(l);const u=new Ui(co,uo,t,i);u.layers=this.layers,this.add(u);const d=new Ui(co,uo,t,i);d.layers=this.layers,this.add(d);const h=new Ui(co,uo,t,i);h.layers=this.layers,this.add(h);const p=new Ui(co,uo,t,i);p.layers=this.layers,this.add(p);const g=new Ui(co,uo,t,i);g.layers=this.layers,this.add(g)}updateCoordinateSystem(){const t=this.coordinateSystem,i=this.children.concat(),[s,l,u,d,h,p]=i;for(const g of i)this.remove(g);if(t===Wi)s.up.set(0,1,0),s.lookAt(1,0,0),l.up.set(0,1,0),l.lookAt(-1,0,0),u.up.set(0,0,-1),u.lookAt(0,1,0),d.up.set(0,0,1),d.lookAt(0,-1,0),h.up.set(0,1,0),h.lookAt(0,0,1),p.up.set(0,1,0),p.lookAt(0,0,-1);else if(t===Ll)s.up.set(0,-1,0),s.lookAt(-1,0,0),l.up.set(0,-1,0),l.lookAt(1,0,0),u.up.set(0,0,1),u.lookAt(0,1,0),d.up.set(0,0,-1),d.lookAt(0,-1,0),h.up.set(0,-1,0),h.lookAt(0,0,1),p.up.set(0,-1,0),p.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const g of i)this.add(g),g.updateMatrixWorld()}update(t,i){this.parent===null&&this.updateMatrixWorld();const{renderTarget:s,activeMipmapLevel:l}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[u,d,h,p,g,S]=this.children,v=t.getRenderTarget(),x=t.getActiveCubeFace(),M=t.getActiveMipmapLevel(),T=t.xr.enabled;t.xr.enabled=!1;const D=s.texture.mipmapsAutoUpdate;s.texture.mipmapsAutoUpdate=!1;let b=!1;t.isWebGLRenderer===!0?b=t.state.buffers.depth.getReversed():b=t.reversedDepthBuffer,t.setRenderTarget(s,0,l),b&&t.autoClear===!1&&t.clearDepth(),t.render(i,u),t.setRenderTarget(s,1,l),b&&t.autoClear===!1&&t.clearDepth(),t.render(i,d),t.setRenderTarget(s,2,l),b&&t.autoClear===!1&&t.clearDepth(),t.render(i,h),t.setRenderTarget(s,3,l),b&&t.autoClear===!1&&t.clearDepth(),t.render(i,p),t.setRenderTarget(s,4,l),b&&t.autoClear===!1&&t.clearDepth(),t.render(i,g),s.texture.mipmapsAutoUpdate=D,t.setRenderTarget(s,5,l),b&&t.autoClear===!1&&t.clearDepth(),t.render(i,S),t.setRenderTarget(v,x,M),t.xr.enabled=T,s.texture.needsPMREMUpdate=!0}}class mA extends Ui{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t,this.perCameraFrustumCulled=!1}}const fS=new on;class gA{constructor(t,i,s=0,l=1/0){this.ray=new py(t,i),this.near=s,this.far=l,this.camera=null,this.layers=new Lm,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,i){this.ray.set(t,i)}setFromCamera(t,i){i.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(i.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(i).sub(this.ray.origin).normalize(),this.camera=i):i.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,i.projectionMatrix.elements[14]).unproject(i),this.ray.direction.set(0,0,-1).transformDirection(i.matrixWorld),this.camera=i):It("Raycaster: Unsupported camera type: "+i.type)}setFromXRController(t){return fS.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(fS),this}intersectObject(t,i=!0,s=[]){return vm(t,this,s,i),s.sort(dS),s}intersectObjects(t,i=!0,s=[]){for(let l=0,u=t.length;l<u;l++)vm(t[l],this,s,i);return s.sort(dS),s}}function dS(o,t){return o.distance-t.distance}function vm(o,t,i,s){let l=!0;if(o.layers.test(t.layers)&&o.raycast(t,i)===!1&&(l=!1),l===!0&&s===!0){const u=o.children;for(let d=0,h=u.length;d<h;d++)vm(u[d],t,i,!0)}}class vA{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1,lt("Clock: This module has been deprecated. Please use THREE.Timer instead.")}start(){this.startTime=performance.now(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const i=performance.now();t=(i-this.oldTime)/1e3,this.oldTime=i,this.elapsedTime+=t}return t}}function hS(o,t,i,s){const l=_A(s);switch(i){case iy:return o*t;case sy:return o*t/l.components*l.byteLength;case Rm:return o*t/l.components*l.byteLength;case nr:return o*t*2/l.components*l.byteLength;case Cm:return o*t*2/l.components*l.byteLength;case ay:return o*t*3/l.components*l.byteLength;case ca:return o*t*4/l.components*l.byteLength;case wm:return o*t*4/l.components*l.byteLength;case Nu:case Du:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Lu:case Uu:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Fp:case Gp:return Math.max(o,16)*Math.max(t,8)/4;case zp:case Hp:return Math.max(o,8)*Math.max(t,8)/2;case Vp:case kp:case qp:case Wp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*8;case Xp:case Iu:case jp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Yp:return Math.floor((o+3)/4)*Math.floor((t+3)/4)*16;case Zp:return Math.floor((o+4)/5)*Math.floor((t+3)/4)*16;case Kp:return Math.floor((o+4)/5)*Math.floor((t+4)/5)*16;case Qp:return Math.floor((o+5)/6)*Math.floor((t+4)/5)*16;case Jp:return Math.floor((o+5)/6)*Math.floor((t+5)/6)*16;case $p:return Math.floor((o+7)/8)*Math.floor((t+4)/5)*16;case em:return Math.floor((o+7)/8)*Math.floor((t+5)/6)*16;case tm:return Math.floor((o+7)/8)*Math.floor((t+7)/8)*16;case nm:return Math.floor((o+9)/10)*Math.floor((t+4)/5)*16;case im:return Math.floor((o+9)/10)*Math.floor((t+5)/6)*16;case am:return Math.floor((o+9)/10)*Math.floor((t+7)/8)*16;case sm:return Math.floor((o+9)/10)*Math.floor((t+9)/10)*16;case rm:return Math.floor((o+11)/12)*Math.floor((t+9)/10)*16;case om:return Math.floor((o+11)/12)*Math.floor((t+11)/12)*16;case lm:case cm:case um:return Math.ceil(o/4)*Math.ceil(t/4)*16;case fm:case dm:return Math.ceil(o/4)*Math.ceil(t/4)*8;case Bu:case hm:return Math.ceil(o/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${i} format.`)}function _A(o){switch(o){case Si:case $S:return{byteLength:1,components:1};case Dl:case ey:case da:return{byteLength:2,components:1};case Tm:case Am:return{byteLength:2,components:4};case fa:case bm:case la:return{byteLength:4,components:1};case ty:case ny:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${o}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Mm}}));typeof window<"u"&&(window.__THREE__?lt("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Mm);/**
 * @license
 * Copyright 2010-2026 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function My(){let o=null,t=!1,i=null,s=null;function l(u,d){s=o.requestAnimationFrame(l),i(u,d)}return{start:function(){t!==!0&&i!==null&&o!==null&&(s=o.requestAnimationFrame(l),t=!0)},stop:function(){o!==null&&o.cancelAnimationFrame(s),t=!1},setAnimationLoop:function(u){i=u},setContext:function(u){o=u}}}function xA(o){const t=new WeakMap;function i(h,p){const g=h.array,S=h.usage,v=g.byteLength,x=o.createBuffer();o.bindBuffer(p,x),o.bufferData(p,g,S),h.onUploadCallback();let M;if(g instanceof Float32Array)M=o.FLOAT;else if(typeof Float16Array<"u"&&g instanceof Float16Array)M=o.HALF_FLOAT;else if(g instanceof Uint16Array)h.isFloat16BufferAttribute?M=o.HALF_FLOAT:M=o.UNSIGNED_SHORT;else if(g instanceof Int16Array)M=o.SHORT;else if(g instanceof Uint32Array)M=o.UNSIGNED_INT;else if(g instanceof Int32Array)M=o.INT;else if(g instanceof Int8Array)M=o.BYTE;else if(g instanceof Uint8Array)M=o.UNSIGNED_BYTE;else if(g instanceof Uint8ClampedArray)M=o.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+g);return{buffer:x,type:M,bytesPerElement:g.BYTES_PER_ELEMENT,version:h.version,size:v}}function s(h,p,g){const S=p.array,v=p.updateRanges;if(o.bindBuffer(g,h),v.length===0)o.bufferSubData(g,0,S);else{v.sort((M,T)=>M.start-T.start);let x=0;for(let M=1;M<v.length;M++){const T=v[x],D=v[M];D.start<=T.start+T.count+1?T.count=Math.max(T.count,D.start+D.count-T.start):(++x,v[x]=D)}v.length=x+1;for(let M=0,T=v.length;M<T;M++){const D=v[M];o.bufferSubData(g,D.start*S.BYTES_PER_ELEMENT,S,D.start,D.count)}p.clearUpdateRanges()}p.onUploadCallback()}function l(h){return h.isInterleavedBufferAttribute&&(h=h.data),t.get(h)}function u(h){h.isInterleavedBufferAttribute&&(h=h.data);const p=t.get(h);p&&(o.deleteBuffer(p.buffer),t.delete(h))}function d(h,p){if(h.isInterleavedBufferAttribute&&(h=h.data),h.isGLBufferAttribute){const S=t.get(h);(!S||S.version<h.version)&&t.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}const g=t.get(h);if(g===void 0)t.set(h,i(h,p));else if(g.version<h.version){if(g.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");s(g.buffer,h,p),g.version=h.version}}return{get:l,remove:u,update:d}}var SA=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,yA=`#ifdef USE_ALPHAHASH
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
#endif`,MA=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,EA=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bA=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,TA=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,AA=`#ifdef USE_AOMAP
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
#endif`,RA=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,CA=`#ifdef USE_BATCHING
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
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,wA=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,NA=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,DA=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,LA=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,UA=`#ifdef USE_IRIDESCENCE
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
#endif`,OA=`#ifdef USE_BUMPMAP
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
#endif`,PA=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,IA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,BA=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zA=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,FA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,HA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,GA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,VA=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,kA=`#define PI 3.141592653589793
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
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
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
} // validated`,XA=`vec3 transformedNormal = objectNormal;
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
#endif`,qA=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,WA=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jA=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,YA=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ZA="gl_FragColor = linearToOutputTexel( gl_FragColor );",KA=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,QA=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,JA=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,$A=`#ifdef USE_ENVMAP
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
#endif`,eR=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,tR=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,nR=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,iR=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,aR=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,sR=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,rR=`#ifdef USE_GRADIENTMAP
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
}`,oR=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lR=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,cR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,uR=`uniform bool receiveShadow;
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
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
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
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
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
#endif
#include <lightprobes_pars_fragment>`,fR=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,dR=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,pR=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,mR=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,gR=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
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
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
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
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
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
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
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
#endif`,vR=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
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
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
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
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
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
		return 0.5 / max( gv + gl, EPSILON );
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
		float roughness = max( material.clearcoatRoughness, 0.045 );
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
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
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
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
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
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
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
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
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
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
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
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuse = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness ) * ( 1.0 - totalScatteringDielectric );
	#else
		vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	#endif
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,_R=`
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
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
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
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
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
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,xR=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,SR=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,yR=`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5;
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,MR=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ER=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,TR=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,AR=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,RR=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,CR=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wR=`#if defined( USE_POINTS_UV )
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
#endif`,NR=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,DR=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,LR=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,UR=`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,OR=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,PR=`#ifdef USE_MORPHTARGETS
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
#endif`,IR=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,BR=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
	#ifdef DOUBLE_SIDED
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
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,zR=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,FR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,HR=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,GR=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,VR=`#ifdef USE_NORMALMAP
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
#endif`,kR=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,XR=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,qR=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,WR=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jR=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,YR=`vec3 packNormalToRGB( const in vec3 normal ) {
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
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,ZR=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,KR=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,QR=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,JR=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,$R=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,e2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,t2=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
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
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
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
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,n2=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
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
#endif`,i2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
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
#endif`,a2=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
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
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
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
}`,s2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,r2=`#ifdef USE_SKINNING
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
#endif`,o2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,l2=`#ifdef USE_SKINNING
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
#endif`,c2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,u2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,f2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,d2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,h2=`#ifdef USE_TRANSMISSION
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
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,p2=`#ifdef USE_TRANSMISSION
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
#endif`,m2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,g2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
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
#endif`,v2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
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
#endif`,_2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const x2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,S2=`uniform sampler2D t2D;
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
}`,y2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,M2=`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,E2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,b2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,T2=`#include <common>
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
}`,A2=`#if DEPTH_PACKING == 3200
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
}`,R2=`#define DISTANCE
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
}`,C2=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,w2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,N2=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,D2=`uniform float scale;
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
}`,L2=`uniform vec3 diffuse;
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
}`,U2=`#include <common>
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
}`,O2=`uniform vec3 diffuse;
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
}`,P2=`#define LAMBERT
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
}`,I2=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,B2=`#define MATCAP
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
}`,z2=`#define MATCAP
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
}`,F2=`#define NORMAL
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
}`,H2=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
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
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,G2=`#define PHONG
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
}`,V2=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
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
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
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
}`,k2=`#define STANDARD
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
}`,X2=`#define STANDARD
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
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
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
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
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
}`,q2=`#define TOON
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
}`,W2=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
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
}`,j2=`uniform float size;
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
}`,Y2=`uniform vec3 diffuse;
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
}`,Z2=`#include <common>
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
}`,K2=`uniform vec3 color;
uniform float opacity;
#include <common>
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
	#include <premultiplied_alpha_fragment>
}`,Q2=`uniform float rotation;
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
}`,J2=`uniform vec3 diffuse;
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
}`,vt={alphahash_fragment:SA,alphahash_pars_fragment:yA,alphamap_fragment:MA,alphamap_pars_fragment:EA,alphatest_fragment:bA,alphatest_pars_fragment:TA,aomap_fragment:AA,aomap_pars_fragment:RA,batching_pars_vertex:CA,batching_vertex:wA,begin_vertex:NA,beginnormal_vertex:DA,bsdfs:LA,iridescence_fragment:UA,bumpmap_pars_fragment:OA,clipping_planes_fragment:PA,clipping_planes_pars_fragment:IA,clipping_planes_pars_vertex:BA,clipping_planes_vertex:zA,color_fragment:FA,color_pars_fragment:HA,color_pars_vertex:GA,color_vertex:VA,common:kA,defaultnormal_vertex:XA,displacementmap_pars_vertex:qA,displacementmap_vertex:WA,emissivemap_fragment:jA,emissivemap_pars_fragment:YA,colorspace_fragment:ZA,colorspace_pars_fragment:KA,envmap_fragment:QA,envmap_common_pars_fragment:JA,envmap_pars_fragment:$A,envmap_pars_vertex:eR,envmap_physical_pars_fragment:fR,envmap_vertex:tR,fog_vertex:nR,fog_pars_vertex:iR,fog_fragment:aR,fog_pars_fragment:sR,gradientmap_pars_fragment:rR,lightmap_pars_fragment:oR,lights_lambert_fragment:lR,lights_lambert_pars_fragment:cR,lights_pars_begin:uR,lights_toon_fragment:dR,lights_toon_pars_fragment:hR,lights_phong_fragment:pR,lights_phong_pars_fragment:mR,lights_physical_fragment:gR,lights_physical_pars_fragment:vR,lights_fragment_begin:_R,lights_fragment_maps:xR,lights_fragment_end:SR,lightprobes_pars_fragment:yR,logdepthbuf_fragment:MR,logdepthbuf_pars_fragment:ER,logdepthbuf_pars_vertex:bR,logdepthbuf_vertex:TR,map_fragment:AR,map_pars_fragment:RR,map_particle_fragment:CR,map_particle_pars_fragment:wR,metalnessmap_fragment:NR,metalnessmap_pars_fragment:DR,morphinstance_vertex:LR,morphcolor_vertex:UR,morphnormal_vertex:OR,morphtarget_pars_vertex:PR,morphtarget_vertex:IR,normal_fragment_begin:BR,normal_fragment_maps:zR,normal_pars_fragment:FR,normal_pars_vertex:HR,normal_vertex:GR,normalmap_pars_fragment:VR,clearcoat_normal_fragment_begin:kR,clearcoat_normal_fragment_maps:XR,clearcoat_pars_fragment:qR,iridescence_pars_fragment:WR,opaque_fragment:jR,packing:YR,premultiplied_alpha_fragment:ZR,project_vertex:KR,dithering_fragment:QR,dithering_pars_fragment:JR,roughnessmap_fragment:$R,roughnessmap_pars_fragment:e2,shadowmap_pars_fragment:t2,shadowmap_pars_vertex:n2,shadowmap_vertex:i2,shadowmask_pars_fragment:a2,skinbase_vertex:s2,skinning_pars_vertex:r2,skinning_vertex:o2,skinnormal_vertex:l2,specularmap_fragment:c2,specularmap_pars_fragment:u2,tonemapping_fragment:f2,tonemapping_pars_fragment:d2,transmission_fragment:h2,transmission_pars_fragment:p2,uv_pars_fragment:m2,uv_pars_vertex:g2,uv_vertex:v2,worldpos_vertex:_2,background_vert:x2,background_frag:S2,backgroundCube_vert:y2,backgroundCube_frag:M2,cube_vert:E2,cube_frag:b2,depth_vert:T2,depth_frag:A2,distance_vert:R2,distance_frag:C2,equirect_vert:w2,equirect_frag:N2,linedashed_vert:D2,linedashed_frag:L2,meshbasic_vert:U2,meshbasic_frag:O2,meshlambert_vert:P2,meshlambert_frag:I2,meshmatcap_vert:B2,meshmatcap_frag:z2,meshnormal_vert:F2,meshnormal_frag:H2,meshphong_vert:G2,meshphong_frag:V2,meshphysical_vert:k2,meshphysical_frag:X2,meshtoon_vert:q2,meshtoon_frag:W2,points_vert:j2,points_frag:Y2,shadow_vert:Z2,shadow_frag:K2,sprite_vert:Q2,sprite_frag:J2},ke={common:{diffuse:{value:new Mt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ut}},envmap:{envMap:{value:null},envMapRotation:{value:new ut},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ut},normalScale:{value:new Et(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Mt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]}},points:{diffuse:{value:new Mt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0},uvTransform:{value:new ut}},sprite:{diffuse:{value:new Mt(16777215)},opacity:{value:1},center:{value:new Et(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ut},alphaMap:{value:null},alphaMapTransform:{value:new ut},alphaTest:{value:0}}},oa={basic:{uniforms:Qn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.fog]),vertexShader:vt.meshbasic_vert,fragmentShader:vt.meshbasic_frag},lambert:{uniforms:Qn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Mt(0)},envMapIntensity:{value:1}}]),vertexShader:vt.meshlambert_vert,fragmentShader:vt.meshlambert_frag},phong:{uniforms:Qn([ke.common,ke.specularmap,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,ke.lights,{emissive:{value:new Mt(0)},specular:{value:new Mt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:vt.meshphong_vert,fragmentShader:vt.meshphong_frag},standard:{uniforms:Qn([ke.common,ke.envmap,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.roughnessmap,ke.metalnessmap,ke.fog,ke.lights,{emissive:{value:new Mt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag},toon:{uniforms:Qn([ke.common,ke.aomap,ke.lightmap,ke.emissivemap,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.gradientmap,ke.fog,ke.lights,{emissive:{value:new Mt(0)}}]),vertexShader:vt.meshtoon_vert,fragmentShader:vt.meshtoon_frag},matcap:{uniforms:Qn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,ke.fog,{matcap:{value:null}}]),vertexShader:vt.meshmatcap_vert,fragmentShader:vt.meshmatcap_frag},points:{uniforms:Qn([ke.points,ke.fog]),vertexShader:vt.points_vert,fragmentShader:vt.points_frag},dashed:{uniforms:Qn([ke.common,ke.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:vt.linedashed_vert,fragmentShader:vt.linedashed_frag},depth:{uniforms:Qn([ke.common,ke.displacementmap]),vertexShader:vt.depth_vert,fragmentShader:vt.depth_frag},normal:{uniforms:Qn([ke.common,ke.bumpmap,ke.normalmap,ke.displacementmap,{opacity:{value:1}}]),vertexShader:vt.meshnormal_vert,fragmentShader:vt.meshnormal_frag},sprite:{uniforms:Qn([ke.sprite,ke.fog]),vertexShader:vt.sprite_vert,fragmentShader:vt.sprite_frag},background:{uniforms:{uvTransform:{value:new ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:vt.background_vert,fragmentShader:vt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ut}},vertexShader:vt.backgroundCube_vert,fragmentShader:vt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:vt.cube_vert,fragmentShader:vt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:vt.equirect_vert,fragmentShader:vt.equirect_frag},distance:{uniforms:Qn([ke.common,ke.displacementmap,{referencePosition:{value:new ue},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:vt.distance_vert,fragmentShader:vt.distance_frag},shadow:{uniforms:Qn([ke.lights,ke.fog,{color:{value:new Mt(0)},opacity:{value:1}}]),vertexShader:vt.shadow_vert,fragmentShader:vt.shadow_frag}};oa.physical={uniforms:Qn([oa.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ut},clearcoatNormalScale:{value:new Et(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ut},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new ut},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ut},sheen:{value:0},sheenColor:{value:new Mt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ut},transmissionSamplerSize:{value:new Et},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ut},attenuationDistance:{value:0},attenuationColor:{value:new Mt(0)},specularColor:{value:new Mt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ut},anisotropyVector:{value:new Et},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ut}}]),vertexShader:vt.meshphysical_vert,fragmentShader:vt.meshphysical_frag};const Ru={r:0,b:0,g:0},$2=new on,Ey=new ut;Ey.set(-1,0,0,0,1,0,0,0,1);function eC(o,t,i,s,l,u){const d=new Mt(0);let h=l===!0?0:1,p,g,S=null,v=0,x=null;function M(N){let I=N.isScene===!0?N.background:null;if(I&&I.isTexture){const L=N.backgroundBlurriness>0;I=t.get(I,L)}return I}function T(N){let I=!1;const L=M(N);L===null?b(d,h):L&&L.isColor&&(b(L,1),I=!0);const F=o.xr.getEnvironmentBlendMode();F==="additive"?i.buffers.color.setClear(0,0,0,1,u):F==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,u),(o.autoClear||I)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),o.clear(o.autoClearColor,o.autoClearDepth,o.autoClearStencil))}function D(N,I){const L=M(I);L&&L.isCubeTexture?(g===void 0&&(g=new rn(new Jn(1,1,1),new ir({name:"BackgroundCubeMaterial",uniforms:yo(oa.backgroundCube.uniforms),vertexShader:oa.backgroundCube.vertexShader,fragmentShader:oa.backgroundCube.fragmentShader,side:li,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),g.geometry.deleteAttribute("normal"),g.geometry.deleteAttribute("uv"),g.onBeforeRender=function(F,O,m){this.matrixWorld.copyPosition(m.matrixWorld)},Object.defineProperty(g.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(g)),g.material.uniforms.envMap.value=L,g.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,g.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,g.material.uniforms.backgroundRotation.value.setFromMatrix4($2.makeRotationFromEuler(I.backgroundRotation)).transpose(),L.isRenderTargetTexture===!1&&g.material.uniforms.backgroundRotation.value.premultiply(Ey),g.material.toneMapped=Ct.getTransfer(L.colorSpace)!==Wt,(S!==L||v!==L.version||x!==o.toneMapping)&&(g.material.needsUpdate=!0,S=L,v=L.version,x=o.toneMapping),g.layers.enableAll(),N.unshift(g,g.geometry,g.material,0,0,null)):L&&L.isTexture&&(p===void 0&&(p=new rn(new Pa(2,2),new ir({name:"BackgroundMaterial",uniforms:yo(oa.background.uniforms),vertexShader:oa.background.vertexShader,fragmentShader:oa.background.fragmentShader,side:tr,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),p.geometry.deleteAttribute("normal"),Object.defineProperty(p.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(p)),p.material.uniforms.t2D.value=L,p.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,p.material.toneMapped=Ct.getTransfer(L.colorSpace)!==Wt,L.matrixAutoUpdate===!0&&L.updateMatrix(),p.material.uniforms.uvTransform.value.copy(L.matrix),(S!==L||v!==L.version||x!==o.toneMapping)&&(p.material.needsUpdate=!0,S=L,v=L.version,x=o.toneMapping),p.layers.enableAll(),N.unshift(p,p.geometry,p.material,0,0,null))}function b(N,I){N.getRGB(Ru,_y(o)),i.buffers.color.setClear(Ru.r,Ru.g,Ru.b,I,u)}function E(){g!==void 0&&(g.geometry.dispose(),g.material.dispose(),g=void 0),p!==void 0&&(p.geometry.dispose(),p.material.dispose(),p=void 0)}return{getClearColor:function(){return d},setClearColor:function(N,I=1){d.set(N),h=I,b(d,h)},getClearAlpha:function(){return h},setClearAlpha:function(N){h=N,b(d,h)},render:T,addToRenderList:D,dispose:E}}function tC(o,t){const i=o.getParameter(o.MAX_VERTEX_ATTRIBS),s={},l=x(null);let u=l,d=!1;function h(H,X,K,G,te){let Z=!1;const Y=v(H,G,K,X);u!==Y&&(u=Y,g(u.object)),Z=M(H,G,K,te),Z&&T(H,G,K,te),te!==null&&t.update(te,o.ELEMENT_ARRAY_BUFFER),(Z||d)&&(d=!1,L(H,X,K,G),te!==null&&o.bindBuffer(o.ELEMENT_ARRAY_BUFFER,t.get(te).buffer))}function p(){return o.createVertexArray()}function g(H){return o.bindVertexArray(H)}function S(H){return o.deleteVertexArray(H)}function v(H,X,K,G){const te=G.wireframe===!0;let Z=s[X.id];Z===void 0&&(Z={},s[X.id]=Z);const Y=H.isInstancedMesh===!0?H.id:0;let he=Z[Y];he===void 0&&(he={},Z[Y]=he);let re=he[K.id];re===void 0&&(re={},he[K.id]=re);let fe=re[te];return fe===void 0&&(fe=x(p()),re[te]=fe),fe}function x(H){const X=[],K=[],G=[];for(let te=0;te<i;te++)X[te]=0,K[te]=0,G[te]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:K,attributeDivisors:G,object:H,attributes:{},index:null}}function M(H,X,K,G){const te=u.attributes,Z=X.attributes;let Y=0;const he=K.getAttributes();for(const re in he)if(he[re].location>=0){const Ee=te[re];let Ve=Z[re];if(Ve===void 0&&(re==="instanceMatrix"&&H.instanceMatrix&&(Ve=H.instanceMatrix),re==="instanceColor"&&H.instanceColor&&(Ve=H.instanceColor)),Ee===void 0||Ee.attribute!==Ve||Ve&&Ee.data!==Ve.data)return!0;Y++}return u.attributesNum!==Y||u.index!==G}function T(H,X,K,G){const te={},Z=X.attributes;let Y=0;const he=K.getAttributes();for(const re in he)if(he[re].location>=0){let Ee=Z[re];Ee===void 0&&(re==="instanceMatrix"&&H.instanceMatrix&&(Ee=H.instanceMatrix),re==="instanceColor"&&H.instanceColor&&(Ee=H.instanceColor));const Ve={};Ve.attribute=Ee,Ee&&Ee.data&&(Ve.data=Ee.data),te[re]=Ve,Y++}u.attributes=te,u.attributesNum=Y,u.index=G}function D(){const H=u.newAttributes;for(let X=0,K=H.length;X<K;X++)H[X]=0}function b(H){E(H,0)}function E(H,X){const K=u.newAttributes,G=u.enabledAttributes,te=u.attributeDivisors;K[H]=1,G[H]===0&&(o.enableVertexAttribArray(H),G[H]=1),te[H]!==X&&(o.vertexAttribDivisor(H,X),te[H]=X)}function N(){const H=u.newAttributes,X=u.enabledAttributes;for(let K=0,G=X.length;K<G;K++)X[K]!==H[K]&&(o.disableVertexAttribArray(K),X[K]=0)}function I(H,X,K,G,te,Z,Y){Y===!0?o.vertexAttribIPointer(H,X,K,te,Z):o.vertexAttribPointer(H,X,K,G,te,Z)}function L(H,X,K,G){D();const te=G.attributes,Z=K.getAttributes(),Y=X.defaultAttributeValues;for(const he in Z){const re=Z[he];if(re.location>=0){let fe=te[he];if(fe===void 0&&(he==="instanceMatrix"&&H.instanceMatrix&&(fe=H.instanceMatrix),he==="instanceColor"&&H.instanceColor&&(fe=H.instanceColor)),fe!==void 0){const Ee=fe.normalized,Ve=fe.itemSize,$e=t.get(fe);if($e===void 0)continue;const U=$e.buffer,ee=$e.type,ve=$e.bytesPerElement,ye=ee===o.INT||ee===o.UNSIGNED_INT||fe.gpuType===bm;if(fe.isInterleavedBufferAttribute){const Me=fe.data,Le=Me.isInterleavedBuffer===!0?Me.stride:Me.itemSize,Je=fe.offset;if(Me.isInstancedInterleavedBuffer||Me.isInstancedBufferAttribute){for(let Te=0;Te<re.locationSize;Te++)E(re.location+Te,Me.meshPerAttribute);H.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let Te=0;Te<re.locationSize;Te++)b(re.location+Te);o.bindBuffer(o.ARRAY_BUFFER,U);for(let Te=0;Te<re.locationSize;Te++)I(re.location+Te,Ve/re.locationSize,ee,Ee,Le*ve,(Je+Ve/re.locationSize*Te)*ve,ye)}else{if(fe.isInstancedBufferAttribute){for(let Me=0;Me<re.locationSize;Me++)E(re.location+Me,fe.meshPerAttribute);H.isInstancedMesh!==!0&&G._maxInstanceCount===void 0&&(G._maxInstanceCount=fe.meshPerAttribute*fe.count)}else for(let Me=0;Me<re.locationSize;Me++)b(re.location+Me);o.bindBuffer(o.ARRAY_BUFFER,U);for(let Me=0;Me<re.locationSize;Me++)I(re.location+Me,Ve/re.locationSize,ee,Ee,Ve*ve,Ve/re.locationSize*Me*ve,ye)}}else if(Y!==void 0){const Ee=Y[he];if(Ee!==void 0)switch(Ee.length){case 2:o.vertexAttrib2fv(re.location,Ee);break;case 3:o.vertexAttrib3fv(re.location,Ee);break;case 4:o.vertexAttrib4fv(re.location,Ee);break;default:o.vertexAttrib1fv(re.location,Ee)}}}}N()}function F(){B();for(const H in s){const X=s[H];for(const K in X){const G=X[K];for(const te in G){const Z=G[te];for(const Y in Z)S(Z[Y].object),delete Z[Y];delete G[te]}}delete s[H]}}function O(H){if(s[H.id]===void 0)return;const X=s[H.id];for(const K in X){const G=X[K];for(const te in G){const Z=G[te];for(const Y in Z)S(Z[Y].object),delete Z[Y];delete G[te]}}delete s[H.id]}function m(H){for(const X in s){const K=s[X];for(const G in K){const te=K[G];if(te[H.id]===void 0)continue;const Z=te[H.id];for(const Y in Z)S(Z[Y].object),delete Z[Y];delete te[H.id]}}}function A(H){for(const X in s){const K=s[X],G=H.isInstancedMesh===!0?H.id:0,te=K[G];if(te!==void 0){for(const Z in te){const Y=te[Z];for(const he in Y)S(Y[he].object),delete Y[he];delete te[Z]}delete K[G],Object.keys(K).length===0&&delete s[X]}}}function B(){z(),d=!0,u!==l&&(u=l,g(u.object))}function z(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:B,resetDefaultState:z,dispose:F,releaseStatesOfGeometry:O,releaseStatesOfObject:A,releaseStatesOfProgram:m,initAttributes:D,enableAttribute:b,disableUnusedAttributes:N}}function nC(o,t,i){let s;function l(p){s=p}function u(p,g){o.drawArrays(s,p,g),i.update(g,s,1)}function d(p,g,S){S!==0&&(o.drawArraysInstanced(s,p,g,S),i.update(g,s,S))}function h(p,g,S){if(S===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(s,p,0,g,0,S);let x=0;for(let M=0;M<S;M++)x+=g[M];i.update(x,s,1)}this.setMode=l,this.render=u,this.renderInstances=d,this.renderMultiDraw=h}function iC(o,t,i,s){let l;function u(){if(l!==void 0)return l;if(t.has("EXT_texture_filter_anisotropic")===!0){const m=t.get("EXT_texture_filter_anisotropic");l=o.getParameter(m.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else l=0;return l}function d(m){return!(m!==ca&&s.convert(m)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_FORMAT))}function h(m){const A=m===da&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(m!==Si&&m!==la&&!A&&s.convert(m)!==o.getParameter(o.IMPLEMENTATION_COLOR_READ_TYPE))}function p(m){if(m==="highp"){if(o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.HIGH_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.HIGH_FLOAT).precision>0)return"highp";m="mediump"}return m==="mediump"&&o.getShaderPrecisionFormat(o.VERTEX_SHADER,o.MEDIUM_FLOAT).precision>0&&o.getShaderPrecisionFormat(o.FRAGMENT_SHADER,o.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let g=i.precision!==void 0?i.precision:"highp";const S=p(g);S!==g&&(lt("WebGLRenderer:",g,"not supported, using",S,"instead."),g=S);const v=i.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),x=i.logarithmicDepthBuffer===!0&&v===!1;i.reversedDepthBuffer===!0&&v===!1&&lt("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer."),i.logarithmicDepthBuffer===!0&&v===!0&&lt("WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.");const M=o.getParameter(o.MAX_TEXTURE_IMAGE_UNITS),T=o.getParameter(o.MAX_VERTEX_TEXTURE_IMAGE_UNITS),D=o.getParameter(o.MAX_TEXTURE_SIZE),b=o.getParameter(o.MAX_CUBE_MAP_TEXTURE_SIZE),E=o.getParameter(o.MAX_VERTEX_ATTRIBS),N=o.getParameter(o.MAX_VERTEX_UNIFORM_VECTORS),I=o.getParameter(o.MAX_VARYING_VECTORS),L=o.getParameter(o.MAX_FRAGMENT_UNIFORM_VECTORS),F=o.getParameter(o.MAX_SAMPLES),O=o.getParameter(o.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:u,getMaxPrecision:p,textureFormatReadable:d,textureTypeReadable:h,precision:g,logarithmicDepthBuffer:x,reversedDepthBuffer:v,maxTextures:M,maxVertexTextures:T,maxTextureSize:D,maxCubemapSize:b,maxAttributes:E,maxVertexUniforms:N,maxVaryings:I,maxFragmentUniforms:L,maxSamples:F,samples:O}}function aC(o){const t=this;let i=null,s=0,l=!1,u=!1;const d=new ys,h=new ut,p={value:null,needsUpdate:!1};this.uniform=p,this.numPlanes=0,this.numIntersection=0,this.init=function(v,x){const M=v.length!==0||x||s!==0||l;return l=x,s=v.length,M},this.beginShadows=function(){u=!0,S(null)},this.endShadows=function(){u=!1},this.setGlobalState=function(v,x){i=S(v,x,0)},this.setState=function(v,x,M){const T=v.clippingPlanes,D=v.clipIntersection,b=v.clipShadows,E=o.get(v);if(!l||T===null||T.length===0||u&&!b)u?S(null):g();else{const N=u?0:s,I=N*4;let L=E.clippingState||null;p.value=L,L=S(T,x,I,M);for(let F=0;F!==I;++F)L[F]=i[F];E.clippingState=L,this.numIntersection=D?this.numPlanes:0,this.numPlanes+=N}};function g(){p.value!==i&&(p.value=i,p.needsUpdate=s>0),t.numPlanes=s,t.numIntersection=0}function S(v,x,M,T){const D=v!==null?v.length:0;let b=null;if(D!==0){if(b=p.value,T!==!0||b===null){const E=M+D*4,N=x.matrixWorldInverse;h.getNormalMatrix(N),(b===null||b.length<E)&&(b=new Float32Array(E));for(let I=0,L=M;I!==D;++I,L+=4)d.copy(v[I]).applyMatrix4(N,h),d.normal.toArray(b,L),b[L+3]=d.constant}p.value=b,p.needsUpdate=!0}return t.numPlanes=D,t.numIntersection=0,b}}class Hm extends ua{constructor(t=1,i={}){super(t,t,i),this.isWebGLCubeRenderTarget=!0;const s={width:t,height:t,depth:1},l=[s,s,s,s,s,s];this.texture=new my(l),this._setTextureOptions(i),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,i){this.texture.type=i.type,this.texture.colorSpace=i.colorSpace,this.texture.generateMipmaps=i.generateMipmaps,this.texture.minFilter=i.minFilter,this.texture.magFilter=i.magFilter;const s={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},l=new Jn(5,5,5),u=new ir({name:"CubemapFromEquirect",uniforms:yo(s.uniforms),vertexShader:s.vertexShader,fragmentShader:s.fragmentShader,side:li,blending:mo});u.uniforms.tEquirect.value=i;const d=new rn(l,u),h=i.minFilter;return i.minFilter===Es&&(i.minFilter=oi),new gm(1,10,this).update(t,d),i.minFilter=h,d.geometry.dispose(),d.material.dispose(),this}clear(t,i=!0,s=!0,l=!0){const u=t.getRenderTarget();for(let d=0;d<6;d++)t.setRenderTarget(this,d),t.clear(i,s,l);t.setRenderTarget(u)}}const pS=256,sC=3,rC=20,by=256,Ty=16,oC=3,lC=new ue,cC=new Mt;class Hu{constructor(t){this._renderer=t,this._cubeSize=0,this._sourceTarget=null,this._cubeCamera=new gm(1,10,null),this._boxMesh=new rn(new Jn(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(t,i=0,s=.1,l=100,u={}){const{size:d=256,position:h=lC}=u,p=this._renderer;this._setSize(d);const g=this._allocateTarget(),S=this._getSourceTarget(!0);i>0&&(S.texture.mipmapsAutoUpdate=!1);const v=p.autoClear,x=p.autoClearColor,M=p.autoClearDepth,T=p.autoClearStencil,D=t.background;p.autoClear=!0,p.autoClearColor=!0,p.autoClearDepth=!0,p.autoClearStencil=!0,D===null&&(t.background=p.getClearColor(cC));const b=new gm(s,l,S);return b.position.copy(h),b.update(p,t),p.autoClear=v,p.autoClearColor=x,p.autoClearDepth=M,p.autoClearStencil=T,t.background=D,i>0&&(S.texture.mipmapsAutoUpdate=!0,this._blur(g,i)),this._applyPMREM(g),g}fromEquirectangular(t,i=null){return this._fromTexture(t,i)}fromCubemap(t,i=null){return this._fromTexture(t,i)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vS(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gS(),this._compileMaterial(this._equirectMaterial))}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._boxMesh.geometry.dispose()}static lodToRoughness(t,i){return i>0?1-Math.sqrt(1-t/i):0}_setSize(t){this._cubeSize=Math.max(pS,RT(t))}_fromTexture(t,i){t.mapping===_o||t.mapping===Nl?this._setSize(t.image.length===0?pS:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4);const s=i||this._allocateTarget();return this._textureToCubemap(t),this._applyPMREM(s),s}_allocateTarget(){const t=this._cubeSize,i=mS(t,!1,!1),s=Math.log2(t)-sC;for(let l=0;l<=s;l++)i.texture.mipmaps.push({width:t>>l,height:t>>l});return i.texture.name="PMREM",i.texture.isPMREMTexture=!0,i}_getSourceTarget(t=!1){const i=this._cubeSize,s=this._sourceTarget;return(s===null||s.width!==i||t&&s.depthBuffer===!1)&&(s!==null&&s.dispose(),this._sourceTarget=mS(i,!0,t)),this._sourceTarget}_compileMaterial(t){this._boxMesh.material=t,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}_renderCube(t,i,s){const l=this._boxMesh,u=this._cubeCamera;l.material=s,u.renderTarget=t,u.activeMipmapLevel=i;const d=t.width>>i;t.viewport.set(0,0,d,d),u.update(this._renderer,l),t.viewport.set(0,0,t.width,t.height)}_textureToCubemap(t){let i;t.mapping===_o||t.mapping===Nl?(this._cubemapMaterial===null&&(this._cubemapMaterial=vS()),i=this._cubemapMaterial,i.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=gS()),i=this._equirectMaterial),i.uniforms.envMap.value=t,this._renderCube(this._getSourceTarget(),0,i)}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=uC(),this._integrationMaterial=fC());const i=this._cubeSize,s=t.texture.mipmaps.length-1,l=this._ggxMaterial.uniforms;l.envMap.value=this._sourceTarget.texture;const u=this._integrationMaterial.uniforms;u.envMap.value=this._sourceTarget.texture,u.sourceLod.value=Math.log2(i/Ty);for(let d=0;d<=s;d++){const h=Hu.lodToRoughness(d,s);if(d>s-oC)u.roughness.value=h,this._renderCube(t,d,this._integrationMaterial);else{const p=h>0?Math.log2(i)+.5*Math.log2(6/(by*Math.pow(h,4)))+.5:0;l.roughness.value=h,l.lodBias.value=p,this._renderCube(t,d,this._ggxMaterial)}}}_blur(t,i){this._blurMaterial===null&&(this._blurMaterial=dC());const s=this._blurMaterial,l=s.uniforms,u=this._sourceTarget;l.sigma.value=Math.min(i,Math.PI)/Math.SQRT2,l.envMap.value=u.texture,this._renderCube(t,0,s),l.envMap.value=t.texture,this._renderCube(u,0,s)}}function mS(o,t,i){return new Hm(o,{minFilter:Es,generateMipmaps:t,type:da,colorSpace:zu,depthBuffer:i})}function zl(o,t,i){return new ir({name:o,uniforms:t,vertexShader:vt.cube_vert,fragmentShader:i,side:li,blending:mo,depthTest:!1,depthWrite:!1})}function uC(){return zl("PMREMGGXConvolution",{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${by}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function fC(){return zl("PMREMGGXIntegration",{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:Ty}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function dC(){return zl("PMREMSphericalGaussianBlur",{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${rC}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function gS(){return zl("PMREMEquirectangularToCubemap",{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function vS(){return zl("PMREMCubemapToCubemap",{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) ).rgb, 1.0 );

		}
	`)}function hC(o){let t=new WeakMap,i=new WeakMap,s=null;function l(x,M=!1){return x==null?null:M?d(x):u(x)}function u(x){if(x&&x.isTexture){const M=x.mapping;if(M===jh||M===Yh)if(t.has(x)){const T=t.get(x).texture;return h(T,x.mapping)}else{const T=x.image;if(T&&T.height>0){const D=new Hm(T.height);return D.fromEquirectangularTexture(o,x),t.set(x,D),x.addEventListener("dispose",g),h(D.texture,x.mapping)}else return null}}return x}function d(x){if(x&&x.isTexture&&x.isPMREMTexture!==!0){const M=x.mapping,T=M===jh||M===Yh,D=M===_o||M===Nl;if(T||D){let b=i.get(x);const E=b!==void 0?b.texture.pmremVersion:0;if(x.isRenderTargetTexture&&x.pmremVersion!==E)return s===null&&(s=new Hu(o)),b=T?s.fromEquirectangular(x,b):s.fromCubemap(x,b),b.texture.pmremVersion=x.pmremVersion,i.set(x,b),b.texture;if(b!==void 0)return b.texture;{const N=x.image;return T&&N&&N.height>0||D&&N&&p(N)?(s===null&&(s=new Hu(o)),b=T?s.fromEquirectangular(x):s.fromCubemap(x),b.texture.pmremVersion=x.pmremVersion,i.set(x,b),x.addEventListener("dispose",S),b.texture):null}}}return x}function h(x,M){return M===jh?x.mapping=_o:M===Yh&&(x.mapping=Nl),x}function p(x){let M=0;const T=6;for(let D=0;D<T;D++)x[D]!==void 0&&M++;return M===T}function g(x){const M=x.target;M.removeEventListener("dispose",g);const T=t.get(M);T!==void 0&&(t.delete(M),T.dispose())}function S(x){const M=x.target;M.removeEventListener("dispose",S);const T=i.get(M);T!==void 0&&(i.delete(M),T.dispose())}function v(){t=new WeakMap,i=new WeakMap,s!==null&&(s.dispose(),s=null)}return{get:l,dispose:v}}function pC(o){const t={};function i(s){if(t[s]!==void 0)return t[s];const l=o.getExtension(s);return t[s]=l,l}return{has:function(s){return i(s)!==null},init:function(){i("EXT_color_buffer_float"),i("WEBGL_clip_cull_distance"),i("OES_texture_float_linear"),i("EXT_color_buffer_half_float"),i("WEBGL_multisampled_render_to_texture"),i("WEBGL_render_shared_exponent")},get:function(s){const l=i(s);return l===null&&go("WebGLRenderer: "+s+" extension not supported."),l}}}function mC(o,t,i,s){const l={},u=new WeakMap,d=new FinalizationRegistry(T=>delete l[T]);function h(T){p(T.target)}function p(T){T.index!==null&&t.remove(T.index);for(const b in T.attributes)t.remove(T.attributes[b]);T.removeEventListener("dispose",h),delete l[T.id],d.unregister(T);const D=u.get(T);D&&(t.remove(D),u.delete(T)),s.releaseStatesOfGeometry(T),T.isInstancedBufferGeometry===!0&&delete T._maxInstanceCount,i.memory.geometries--}function g(T,D){return l[D.id]!==void 0||(D.addEventListener("dispose",h),l[D.id]=new WeakRef(D),d.register(D,D.id,D),i.memory.geometries++),D}function S(T){const D=T.attributes;for(const b in D)t.update(D[b],o.ARRAY_BUFFER)}function v(T){const D=T.index,b=T.attributes.position;let E=0;if(b===void 0)return;const N=D!==null?D.array.length:b.array.length/3-1,I=b.count>=65535?hy:dy,L=new I(Math.ceil(N/3)*6,1),F=L.array;if(D!==null){const m=D.array;E=D.version;for(let A=0,B=0;A<N;A+=3){const z=m[A+0],H=m[A+1],X=m[A+2];F[B++]=z,F[B++]=H,F[B++]=H,F[B++]=X,F[B++]=X,F[B++]=z}}else{E=b.version;for(let m=0,A=0;m<N;m+=3){const B=m+0,z=m+1,H=m+2;F[A++]=B,F[A++]=z,F[A++]=z,F[A++]=H,F[A++]=H,F[A++]=B}}L.version=E;const O=u.get(T);O&&t.remove(O),u.set(T,L)}function x(T){const D=u.get(T);if(D){const b=T.index;b!==null&&D.version<b.version&&v(T)}else v(T);return u.get(T)}function M(){for(const T in l){const D=l[T].deref();D!==void 0&&p(D)}}return{get:g,update:S,getWireframeAttribute:x,dispose:M}}function gC(o,t,i){let s;function l(v){s=v}let u,d;function h(v){u=v.type,d=v.bytesPerElement}function p(v,x){o.drawElements(s,x,u,v*d),i.update(x,s,1)}function g(v,x,M){M!==0&&(o.drawElementsInstanced(s,x,u,v*d,M),i.update(x,s,M))}function S(v,x,M){if(M===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(s,x,0,u,v,0,M);let D=0;for(let b=0;b<M;b++)D+=x[b];i.update(D,s,1)}this.setMode=l,this.setIndex=h,this.render=p,this.renderInstances=g,this.renderMultiDraw=S}function vC(o){const t={geometries:0,textures:0},i={frame:0,calls:0,triangles:0,points:0,lines:0};function s(u,d,h){switch(i.calls++,d){case o.TRIANGLES:i.triangles+=h*(u/3);break;case o.LINES:i.lines+=h*(u/2);break;case o.LINE_STRIP:i.lines+=h*(u-1);break;case o.LINE_LOOP:i.lines+=h*u;break;case o.POINTS:i.points+=h*u;break;default:It("WebGLInfo: Unknown draw mode:",d);break}}function l(){i.calls=0,i.triangles=0,i.points=0,i.lines=0}return{memory:t,render:i,programs:null,autoReset:!0,reset:l,update:s}}function _C(o,t,i){const s=new WeakMap,l=new dn;function u(d,h,p){const g=d.morphTargetInfluences,S=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,v=S!==void 0?S.length:0;let x=s.get(h);if(x===void 0||x.count!==v){let z=function(){A.dispose(),s.delete(h),h.removeEventListener("dispose",z)};var M=z;x!==void 0&&x.texture.dispose();const T=h.morphAttributes.position!==void 0,D=h.morphAttributes.normal!==void 0,b=h.morphAttributes.color!==void 0,E=h.morphAttributes.position||[],N=h.morphAttributes.normal||[],I=h.morphAttributes.color||[];let L=0;T===!0&&(L=1),D===!0&&(L=2),b===!0&&(L=3);let F=h.attributes.position.count*L,O=1;F>t.maxTextureSize&&(O=Math.ceil(F/t.maxTextureSize),F=t.maxTextureSize);const m=new Float32Array(F*O*4*v),A=new uy(m,F,O,v);A.type=la,A.needsUpdate=!0;const B=L*4;for(let H=0;H<v;H++){const X=E[H],K=N[H],G=I[H],te=F*O*4*H;for(let Z=0;Z<X.count;Z++){const Y=Z*B;T===!0&&(l.fromBufferAttribute(X,Z),m[te+Y+0]=l.x,m[te+Y+1]=l.y,m[te+Y+2]=l.z,m[te+Y+3]=0),D===!0&&(l.fromBufferAttribute(K,Z),m[te+Y+4]=l.x,m[te+Y+5]=l.y,m[te+Y+6]=l.z,m[te+Y+7]=0),b===!0&&(l.fromBufferAttribute(G,Z),m[te+Y+8]=l.x,m[te+Y+9]=l.y,m[te+Y+10]=l.z,m[te+Y+11]=G.itemSize===4?l.w:1)}}x={count:v,texture:A,size:new Et(F,O)},s.set(h,x),h.addEventListener("dispose",z)}if(d.isInstancedMesh===!0&&d.morphTexture!==null)p.getUniforms().setValue(o,"morphTexture",d.morphTexture,i);else{let T=0;for(let b=0;b<g.length;b++)T+=g[b];const D=h.morphTargetsRelative?1:1-T;p.getUniforms().setValue(o,"morphTargetBaseInfluence",D),p.getUniforms().setValue(o,"morphTargetInfluences",g)}p.getUniforms().setValue(o,"morphTargetsTexture",x.texture,i),p.getUniforms().setValue(o,"morphTargetsTextureSize",x.size)}return{update:u}}function xC(o,t,i,s,l){let u=new WeakMap;function d(g){const S=l.render.frame,v=g.geometry,x=t.get(g,v);if(u.get(x)!==S&&(t.update(x),u.set(x,S)),g.isInstancedMesh&&(g.hasEventListener("dispose",p)===!1&&g.addEventListener("dispose",p),u.get(g)!==S&&(i.update(g.instanceMatrix,o.ARRAY_BUFFER),g.instanceColor!==null&&i.update(g.instanceColor,o.ARRAY_BUFFER),u.set(g,S))),g.isSkinnedMesh){const M=g.skeleton;u.get(M)!==S&&(M.update(),u.set(M,S))}return x}function h(){u=new WeakMap}function p(g){const S=g.target;S.removeEventListener("dispose",p),s.releaseStatesOfObject(S),i.remove(S.instanceMatrix),S.instanceColor!==null&&i.remove(S.instanceColor)}return{update:d,dispose:h}}const SC={[WS]:"LINEAR_TONE_MAPPING",[jS]:"REINHARD_TONE_MAPPING",[YS]:"CINEON_TONE_MAPPING",[Em]:"ACES_FILMIC_TONE_MAPPING",[KS]:"AGX_TONE_MAPPING",[QS]:"NEUTRAL_TONE_MAPPING",[ZS]:"CUSTOM_TONE_MAPPING"};function yC(o,t,i,s,l,u){const d=new ua(t,i,{type:o,depthBuffer:l,stencilBuffer:u,samples:s?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let h=null,p=null,g=null;const S=new Fa;S.setAttribute("position",new ei([-1,3,0,-1,-1,0,3,-1,0],3)),S.setAttribute("uv",new ei([0,2,0,0,2,0],2));const v=new iA({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),x=new rn(S,v),M=new yy(-1,1,1,-1,0,1);let T=null,D=null,b=!1,E,N=null,I=[],L=!1;this.setSize=function(F,O){d.setSize(F,O),h!==null&&h.setSize(F,O),p!==null&&p.setSize(F,O);for(let m=0;m<I.length;m++){const A=I[m];A.setSize&&A.setSize(F,O)}},this.setEffects=function(F){I=F,L=I.length>0&&I[0].isRenderPass===!0;const O=d.width,m=d.height;I.length>0&&h===null&&(h=new ua(O,m,{type:da,depthBuffer:!1,stencilBuffer:!1}),p=new ua(O,m,{type:da,depthBuffer:!1,stencilBuffer:!1}));const A=l===!0&&I.some(B=>B.needsDepthTexture===!0);A!==(d.depthTexture!==null)&&(A===!0&&g===null&&(g=new So(O,m),u===!0&&(g.format=bs,g.type=xo)),d.dispose(),d.depthTexture=A?g:null,d.resolveDepthBuffer=A,d.storeMultisampledDepthBuffer=A);for(let B=0;B<I.length;B++){const z=I[B];z.setSize&&z.setSize(O,m),A&&z.needsDepthTexture===!0&&z.setDepthTexture&&z.setDepthTexture(g)}},this.begin=function(F,O){if(b||F.toneMapping===Ba&&I.length===0)return!1;if(N=O,O!==null){const m=O.width,A=O.height;(d.width!==m||d.height!==A)&&this.setSize(m,A)}return L===!1&&F.setRenderTarget(d),E=F.toneMapping,F.toneMapping=Ba,!0},this.hasRenderPass=function(){return L},this.end=function(F,O){F.toneMapping=E,b=!0;let m=d,A=h;for(let B=0;B<I.length;B++){const z=I[B];z.enabled!==!1&&(z.render(F,A,m,O),z.needsSwap!==!1&&(m=A,A=A===h?p:h))}if(T!==F.outputColorSpace||D!==F.toneMapping){T=F.outputColorSpace,D=F.toneMapping,v.defines={},Ct.getTransfer(T)===Wt&&(v.defines.SRGB_TRANSFER="");const B=SC[D];B&&(v.defines[B]=""),v.needsUpdate=!0}v.uniforms.tDiffuse.value=m.texture,F.setRenderTarget(N),F.render(x,M),N=null,b=!1},this.isCompositing=function(){return b},this.dispose=function(){d.dispose(),h!==null&&h.dispose(),p!==null&&p.dispose(),S.dispose(),v.dispose()}}const Ay=new Vn,Ry=new So(1,1),Cy=new gy(1),wy=new uy,Ny=new PT,Dy=new my,_S=[],xS=[],SS=new Float32Array(16),yS=new Float32Array(9),MS=new Float32Array(4);function Eo(o,t,i){const s=o[0];if(s<=0||s>0)return o;const l=t*i;let u=_S[l];if(u===void 0&&(u=new Float32Array(l),_S[l]=u),t!==0){s.toArray(u,0);for(let d=1,h=0;d!==t;++d)h+=i,o[d].toArray(u,h)}return u}function Rn(o,t){if(o.length!==t.length)return!1;for(let i=0,s=o.length;i<s;i++)if(o[i]!==t[i])return!1;return!0}function Cn(o,t){for(let i=0,s=t.length;i<s;i++)o[i]=t[i]}function Vu(o,t){let i=xS[t];i===void 0&&(i=new Int32Array(t),xS[t]=i);for(let s=0;s!==t;++s)i[s]=o.allocateTextureUnit();return i}function MC(o,t){const i=this.cache;i[0]!==t&&(o.uniform1f(this.addr,t),i[0]=t)}function EC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2f(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Rn(i,t))return;o.uniform2fv(this.addr,t),Cn(i,t)}}function bC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3f(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else if(t.r!==void 0)(i[0]!==t.r||i[1]!==t.g||i[2]!==t.b)&&(o.uniform3f(this.addr,t.r,t.g,t.b),i[0]=t.r,i[1]=t.g,i[2]=t.b);else{if(Rn(i,t))return;o.uniform3fv(this.addr,t),Cn(i,t)}}function TC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4f(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Rn(i,t))return;o.uniform4fv(this.addr,t),Cn(i,t)}}function AC(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Rn(i,t))return;o.uniformMatrix2fv(this.addr,!1,t),Cn(i,t)}else{if(Rn(i,s))return;MS.set(s),o.uniformMatrix2fv(this.addr,!1,MS),Cn(i,s)}}function RC(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Rn(i,t))return;o.uniformMatrix3fv(this.addr,!1,t),Cn(i,t)}else{if(Rn(i,s))return;yS.set(s),o.uniformMatrix3fv(this.addr,!1,yS),Cn(i,s)}}function CC(o,t){const i=this.cache,s=t.elements;if(s===void 0){if(Rn(i,t))return;o.uniformMatrix4fv(this.addr,!1,t),Cn(i,t)}else{if(Rn(i,s))return;SS.set(s),o.uniformMatrix4fv(this.addr,!1,SS),Cn(i,s)}}function wC(o,t){const i=this.cache;i[0]!==t&&(o.uniform1i(this.addr,t),i[0]=t)}function NC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2i(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Rn(i,t))return;o.uniform2iv(this.addr,t),Cn(i,t)}}function DC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3i(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Rn(i,t))return;o.uniform3iv(this.addr,t),Cn(i,t)}}function LC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4i(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Rn(i,t))return;o.uniform4iv(this.addr,t),Cn(i,t)}}function UC(o,t){const i=this.cache;i[0]!==t&&(o.uniform1ui(this.addr,t),i[0]=t)}function OC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y)&&(o.uniform2ui(this.addr,t.x,t.y),i[0]=t.x,i[1]=t.y);else{if(Rn(i,t))return;o.uniform2uiv(this.addr,t),Cn(i,t)}}function PC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z)&&(o.uniform3ui(this.addr,t.x,t.y,t.z),i[0]=t.x,i[1]=t.y,i[2]=t.z);else{if(Rn(i,t))return;o.uniform3uiv(this.addr,t),Cn(i,t)}}function IC(o,t){const i=this.cache;if(t.x!==void 0)(i[0]!==t.x||i[1]!==t.y||i[2]!==t.z||i[3]!==t.w)&&(o.uniform4ui(this.addr,t.x,t.y,t.z,t.w),i[0]=t.x,i[1]=t.y,i[2]=t.z,i[3]=t.w);else{if(Rn(i,t))return;o.uniform4uiv(this.addr,t),Cn(i,t)}}function ku(o){return o.version===0&&(o.compareFunction=ly,o.needsUpdate=!0),o}function BC(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_2D_SHADOW?u=ku(Ry):u=Ay,i.setTexture2D(t||u,l)}function zC(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture3D(t||Ny,l)}function FC(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l);let u;this.type===o.SAMPLER_CUBE_SHADOW?u=ku(Cy):u=Dy,i.setTextureCube(t||u,l)}function HC(o,t,i){const s=this.cache,l=i.allocateTextureUnit();s[0]!==l&&(o.uniform1i(this.addr,l),s[0]=l),i.setTexture2DArray(t||wy,l)}function GC(o){switch(o){case 5126:return MC;case 35664:return EC;case 35665:return bC;case 35666:return TC;case 35674:return AC;case 35675:return RC;case 35676:return CC;case 5124:case 35670:return wC;case 35667:case 35671:return NC;case 35668:case 35672:return DC;case 35669:case 35673:return LC;case 5125:return UC;case 36294:return OC;case 36295:return PC;case 36296:return IC;case 35678:case 36198:case 36298:case 36306:case 35682:return BC;case 35679:case 36299:case 36307:return zC;case 35680:case 36300:case 36308:case 36293:return FC;case 36289:case 36303:case 36311:case 36292:return HC}}function VC(o,t){o.uniform1fv(this.addr,t)}function kC(o,t){const i=Eo(t,this.size,2);o.uniform2fv(this.addr,i)}function XC(o,t){const i=Eo(t,this.size,3);o.uniform3fv(this.addr,i)}function qC(o,t){const i=Eo(t,this.size,4);o.uniform4fv(this.addr,i)}function WC(o,t){const i=Eo(t,this.size,4);o.uniformMatrix2fv(this.addr,!1,i)}function jC(o,t){const i=Eo(t,this.size,9);o.uniformMatrix3fv(this.addr,!1,i)}function YC(o,t){const i=Eo(t,this.size,16);o.uniformMatrix4fv(this.addr,!1,i)}function ZC(o,t){o.uniform1iv(this.addr,t)}function KC(o,t){o.uniform2iv(this.addr,t)}function QC(o,t){o.uniform3iv(this.addr,t)}function JC(o,t){o.uniform4iv(this.addr,t)}function $C(o,t){o.uniform1uiv(this.addr,t)}function e3(o,t){o.uniform2uiv(this.addr,t)}function t3(o,t){o.uniform3uiv(this.addr,t)}function n3(o,t){o.uniform4uiv(this.addr,t)}function i3(o,t,i){const s=this.cache,l=t.length,u=Vu(i,l);Rn(s,u)||(o.uniform1iv(this.addr,u),Cn(s,u));let d;this.type===o.SAMPLER_2D_SHADOW?d=ku(Ry):d=Ay;for(let h=0;h!==l;++h)i.setTexture2D(t[h]||d,u[h])}function a3(o,t,i){const s=this.cache,l=t.length,u=Vu(i,l);Rn(s,u)||(o.uniform1iv(this.addr,u),Cn(s,u));for(let d=0;d!==l;++d)i.setTexture3D(t[d]||Ny,u[d])}function s3(o,t,i){const s=this.cache,l=t.length,u=Vu(i,l);Rn(s,u)||(o.uniform1iv(this.addr,u),Cn(s,u));let d;this.type===o.SAMPLER_CUBE_SHADOW?d=ku(Cy):d=Dy;for(let h=0;h!==l;++h)i.setTextureCube(t[h]||d,u[h])}function r3(o,t,i){const s=this.cache,l=t.length,u=Vu(i,l);Rn(s,u)||(o.uniform1iv(this.addr,u),Cn(s,u));for(let d=0;d!==l;++d)i.setTexture2DArray(t[d]||wy,u[d])}function o3(o){switch(o){case 5126:return VC;case 35664:return kC;case 35665:return XC;case 35666:return qC;case 35674:return WC;case 35675:return jC;case 35676:return YC;case 5124:case 35670:return ZC;case 35667:case 35671:return KC;case 35668:case 35672:return QC;case 35669:case 35673:return JC;case 5125:return $C;case 36294:return e3;case 36295:return t3;case 36296:return n3;case 35678:case 36198:case 36298:case 36306:case 35682:return i3;case 35679:case 36299:case 36307:return a3;case 35680:case 36300:case 36308:case 36293:return s3;case 36289:case 36303:case 36311:case 36292:return r3}}class l3{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.setValue=GC(i.type)}}class c3{constructor(t,i,s){this.id=t,this.addr=s,this.cache=[],this.type=i.type,this.size=i.size,this.setValue=o3(i.type)}}class u3{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,i,s){const l=this.seq;for(let u=0,d=l.length;u!==d;++u){const h=l[u];h.setValue(t,i[h.id],s)}}}const Mp=/(\w+)(\])?(\[|\.)?/g;function ES(o,t){o.seq.push(t),o.map[t.id]=t}function f3(o,t,i){const s=o.name,l=s.length;for(Mp.lastIndex=0;;){const u=Mp.exec(s),d=Mp.lastIndex;let h=u[1];const p=u[2]==="]",g=u[3];if(p&&(h=h|0),g===void 0||g==="["&&d+2===l){ES(i,g===void 0?new l3(h,o,t):new c3(h,o,t));break}else{let v=i.map[h];v===void 0&&(v=new u3(h),ES(i,v)),i=v}}}class Ou{constructor(t,i){this.seq=[],this.map={};const s=t.getProgramParameter(i,t.ACTIVE_UNIFORMS);for(let d=0;d<s;++d){const h=t.getActiveUniform(i,d),p=t.getUniformLocation(i,h.name);f3(h,p,this)}const l=[],u=[];for(const d of this.seq)d.type===t.SAMPLER_2D_SHADOW||d.type===t.SAMPLER_CUBE_SHADOW||d.type===t.SAMPLER_2D_ARRAY_SHADOW?l.push(d):u.push(d);l.length>0&&(this.seq=l.concat(u))}setValue(t,i,s,l){const u=this.map[i];u!==void 0&&u.setValue(t,s,l)}setOptional(t,i,s){const l=i[s];l!==void 0&&this.setValue(t,s,l)}static upload(t,i,s,l){for(let u=0,d=i.length;u!==d;++u){const h=i[u],p=s[h.id];p.needsUpdate!==!1&&h.setValue(t,p.value,l)}}static seqWithValue(t,i){const s=[];for(let l=0,u=t.length;l!==u;++l){const d=t[l];d.id in i&&s.push(d)}return s}}function bS(o,t,i){const s=o.createShader(t);return o.shaderSource(s,i),o.compileShader(s),s}const d3=37297;let h3=0;function p3(o,t){const i=o.split(`
`),s=[],l=Math.max(t-6,0),u=Math.min(t+6,i.length);for(let d=l;d<u;d++){const h=d+1;s.push(`${h===t?">":" "} ${h}: ${i[d]}`)}return s.join(`
`)}const TS=new ut;function m3(o){Ct._getMatrix(TS,Ct.workingColorSpace,o);const t=`mat3( ${TS.elements.map(i=>i.toFixed(4))} )`;switch(Ct.getTransfer(o)){case Fu:return[t,"LinearTransferOETF"];case Wt:return[t,"sRGBTransferOETF"];default:return lt("WebGLProgram: Unsupported color space: ",o),[t,"LinearTransferOETF"]}}function AS(o,t,i){const s=o.getShaderParameter(t,o.COMPILE_STATUS),u=(o.getShaderInfoLog(t)||"").trim();if(s&&u==="")return"";const d=/ERROR: 0:(\d+)/.exec(u);if(d){const h=parseInt(d[1]);return i.toUpperCase()+`

`+u+`

`+p3(o.getShaderSource(t),h)}else return u}function g3(o,t){const i=m3(t);return[`vec4 ${o}( vec4 value ) {`,`	return ${i[1]}( vec4( ${i[0]} * value.rgb, value.a ) );`,"}"].join(`
`)}const v3={[WS]:"Linear",[jS]:"Reinhard",[YS]:"Cineon",[Em]:"ACESFilmic",[KS]:"AgX",[QS]:"Neutral",[ZS]:"Custom"};function _3(o,t){const i=v3[t];return i===void 0?(lt("WebGLProgram: Unsupported toneMapping:",t),"vec3 "+o+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+o+"( vec3 color ) { return "+i+"ToneMapping( color ); }"}const Cu=new ue;function x3(){Ct.getLuminanceCoefficients(Cu);const o=Cu.x.toFixed(4),t=Cu.y.toFixed(4),i=Cu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${o}, ${t}, ${i} );`,"	return dot( weights, rgb );","}"].join(`
`)}function S3(o){return[o.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",o.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rl).join(`
`)}function y3(o){const t=[];for(const i in o){const s=o[i];s!==!1&&t.push("#define "+i+" "+s)}return t.join(`
`)}function M3(o,t){const i={},s=o.getProgramParameter(t,o.ACTIVE_ATTRIBUTES);for(let l=0;l<s;l++){const u=o.getActiveAttrib(t,l),d=u.name;let h=1;u.type===o.FLOAT_MAT2&&(h=2),u.type===o.FLOAT_MAT3&&(h=3),u.type===o.FLOAT_MAT4&&(h=4),i[d]={type:u.type,location:o.getAttribLocation(t,d),locationSize:h}}return i}function Rl(o){return o!==""}function RS(o,t){const i=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return o.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,i).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function CS(o,t){return o.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const E3=/^[ \t]*#include +<([\w\d./]+)>/gm;function _m(o){return o.replace(E3,b3)}function b3(o,t){const i=vt[t];if(i===void 0)throw new Error("THREE.WebGLProgram: Can not resolve #include <"+t+">");return _m(i)}const T3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function wS(o){return o.replace(T3,A3)}function A3(o,t,i,s){let l="";for(let u=parseInt(t);u<parseInt(i);u++)l+=s.replace(/\[\s*i\s*\]/g,"[ "+u+" ]").replace(/UNROLLED_LOOP_INDEX/g,u);return l}function NS(o){let t=`precision ${o.precision} float;
	precision ${o.precision} int;
	precision ${o.precision} sampler2D;
	precision ${o.precision} samplerCube;
	precision ${o.precision} sampler3D;
	precision ${o.precision} sampler2DArray;
	precision ${o.precision} sampler2DShadow;
	precision ${o.precision} samplerCubeShadow;
	precision ${o.precision} sampler2DArrayShadow;
	precision ${o.precision} isampler2D;
	precision ${o.precision} isampler3D;
	precision ${o.precision} isamplerCube;
	precision ${o.precision} isampler2DArray;
	precision ${o.precision} usampler2D;
	precision ${o.precision} usampler3D;
	precision ${o.precision} usamplerCube;
	precision ${o.precision} usampler2DArray;
	`;return o.precision==="highp"?t+=`
#define HIGH_PRECISION`:o.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:o.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}const R3={[wu]:"SHADOWMAP_TYPE_PCF",[Al]:"SHADOWMAP_TYPE_VSM"};function C3(o){return R3[o.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const w3={[Nl]:"ENVMAP_MODE_REFRACTION"};function N3(o){return o.envMap===!1?"ENVMAP_MODE_REFLECTION":w3[o.envMapMode]||"ENVMAP_MODE_REFLECTION"}const D3={[qS]:"ENVMAP_BLENDING_MULTIPLY",[uT]:"ENVMAP_BLENDING_MIX",[fT]:"ENVMAP_BLENDING_ADD"};function L3(o){return o.envMap===!1?"ENVMAP_BLENDING_NONE":D3[o.combine]||"ENVMAP_BLENDING_NONE"}function U3(o,t,i,s){const l=o.getContext(),u=i.defines;let d=i.vertexShader,h=i.fragmentShader;const p=C3(i),g=i.envMapPMREM===!0?"ENVMAP_TYPE_PMREM":"ENVMAP_TYPE_CUBE",S=N3(i),v=L3(i),x=S3(i),M=y3(u),T=l.createProgram();let D,b,E=i.glslVersion?"#version "+i.glslVersion+`
`:"";i.isRawShaderMaterial?(D=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(Rl).join(`
`),D.length>0&&(D+=`
`),b=["#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M].filter(Rl).join(`
`),b.length>0&&(b+=`
`)):(D=[NS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",i.batching?"#define USE_BATCHING":"",i.batchingColor?"#define USE_BATCHING_COLOR":"",i.instancing?"#define USE_INSTANCING":"",i.instancingColor?"#define USE_INSTANCING_COLOR":"",i.instancingMorph?"#define USE_INSTANCING_MORPH":"",i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.map?"#define USE_MAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+S:"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.displacementMap?"#define USE_DISPLACEMENTMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.mapUv?"#define MAP_UV "+i.mapUv:"",i.alphaMapUv?"#define ALPHAMAP_UV "+i.alphaMapUv:"",i.lightMapUv?"#define LIGHTMAP_UV "+i.lightMapUv:"",i.aoMapUv?"#define AOMAP_UV "+i.aoMapUv:"",i.emissiveMapUv?"#define EMISSIVEMAP_UV "+i.emissiveMapUv:"",i.bumpMapUv?"#define BUMPMAP_UV "+i.bumpMapUv:"",i.normalMapUv?"#define NORMALMAP_UV "+i.normalMapUv:"",i.displacementMapUv?"#define DISPLACEMENTMAP_UV "+i.displacementMapUv:"",i.metalnessMapUv?"#define METALNESSMAP_UV "+i.metalnessMapUv:"",i.roughnessMapUv?"#define ROUGHNESSMAP_UV "+i.roughnessMapUv:"",i.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+i.anisotropyMapUv:"",i.clearcoatMapUv?"#define CLEARCOATMAP_UV "+i.clearcoatMapUv:"",i.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+i.clearcoatNormalMapUv:"",i.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+i.clearcoatRoughnessMapUv:"",i.diffuseRoughnessMapUv?"#define DIFFUSE_ROUGHNESSMAP_UV "+i.diffuseRoughnessMapUv:"",i.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+i.iridescenceMapUv:"",i.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+i.iridescenceThicknessMapUv:"",i.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+i.sheenColorMapUv:"",i.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+i.sheenRoughnessMapUv:"",i.specularMapUv?"#define SPECULARMAP_UV "+i.specularMapUv:"",i.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+i.specularColorMapUv:"",i.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+i.specularIntensityMapUv:"",i.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+i.transmissionMapUv:"",i.thicknessMapUv?"#define THICKNESSMAP_UV "+i.thicknessMapUv:"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexNormals?"#define HAS_NORMAL":"",i.vertexColors?"#define USE_COLOR":"",i.vertexAlphas?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.flatShading?"#define FLAT_SHADED":"",i.skinning?"#define USE_SKINNING":"",i.morphTargets?"#define USE_MORPHTARGETS":"",i.morphNormals&&i.flatShading===!1?"#define USE_MORPHNORMALS":"",i.morphColors?"#define USE_MORPHCOLORS":"",i.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+i.morphTextureStride:"",i.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+i.morphTargetsCount:"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.sizeAttenuation?"#define USE_SIZEATTENUATION":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rl).join(`
`),b=[NS(i),"#define SHADER_TYPE "+i.shaderType,"#define SHADER_NAME "+i.shaderName,M,i.useFog&&i.fog?"#define USE_FOG":"",i.useFog&&i.fogExp2?"#define FOG_EXP2":"",i.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",i.map?"#define USE_MAP":"",i.matcap?"#define USE_MATCAP":"",i.envMap?"#define USE_ENVMAP":"",i.envMap?"#define "+g:"",i.envMap?"#define "+S:"",i.envMap?"#define "+v:"",i.envMapPMREM?"#define ENVMAP_MAX_LOD "+i.envMapMaxLod+".0":"",i.envMapPMREM?"#define ENVMAP_SIZE "+i.envMapSize+".0":"",i.lightMap?"#define USE_LIGHTMAP":"",i.aoMap?"#define USE_AOMAP":"",i.bumpMap?"#define USE_BUMPMAP":"",i.normalMap?"#define USE_NORMALMAP":"",i.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",i.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",i.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",i.emissiveMap?"#define USE_EMISSIVEMAP":"",i.anisotropy?"#define USE_ANISOTROPY":"",i.anisotropyMap?"#define USE_ANISOTROPYMAP":"",i.clearcoat?"#define USE_CLEARCOAT":"",i.clearcoatMap?"#define USE_CLEARCOATMAP":"",i.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",i.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",i.diffuseRoughness?"#define USE_DIFFUSE_ROUGHNESS":"",i.diffuseRoughnessMap?"#define USE_DIFFUSE_ROUGHNESSMAP":"",i.dispersion?"#define USE_DISPERSION":"",i.retroreflection?"#define USE_RETROREFLECTION":"",i.iridescence?"#define USE_IRIDESCENCE":"",i.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",i.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",i.specularMap?"#define USE_SPECULARMAP":"",i.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",i.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",i.roughnessMap?"#define USE_ROUGHNESSMAP":"",i.metalnessMap?"#define USE_METALNESSMAP":"",i.alphaMap?"#define USE_ALPHAMAP":"",i.alphaTest?"#define USE_ALPHATEST":"",i.alphaHash?"#define USE_ALPHAHASH":"",i.sheen?"#define USE_SHEEN":"",i.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",i.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",i.transmission?"#define USE_TRANSMISSION":"",i.transmissionMap?"#define USE_TRANSMISSIONMAP":"",i.thicknessMap?"#define USE_THICKNESSMAP":"",i.vertexTangents&&i.flatShading===!1?"#define USE_TANGENT":"",i.vertexColors||i.instancingColor?"#define USE_COLOR":"",i.vertexAlphas||i.batchingColor?"#define USE_COLOR_ALPHA":"",i.vertexUv1s?"#define USE_UV1":"",i.vertexUv2s?"#define USE_UV2":"",i.vertexUv3s?"#define USE_UV3":"",i.pointsUvs?"#define USE_POINTS_UV":"",i.gradientMap?"#define USE_GRADIENTMAP":"",i.flatShading?"#define FLAT_SHADED":"",i.doubleSided?"#define DOUBLE_SIDED":"",i.flipSided?"#define FLIP_SIDED":"",i.shadowMapEnabled?"#define USE_SHADOWMAP":"",i.shadowMapEnabled?"#define "+p:"",i.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",i.numLightProbes>0?"#define USE_LIGHT_PROBES":"",i.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",i.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",i.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",i.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",i.toneMapping!==Ba?"#define TONE_MAPPING":"",i.toneMapping!==Ba?vt.tonemapping_pars_fragment:"",i.toneMapping!==Ba?_3("toneMapping",i.toneMapping):"",i.dithering?"#define DITHERING":"",i.opaque?"#define OPAQUE":"",vt.colorspace_pars_fragment,g3("linearToOutputTexel",i.outputColorSpace),x3(),i.useDepthPacking?"#define DEPTH_PACKING "+i.depthPacking:"",`
`].filter(Rl).join(`
`)),d=_m(d),d=RS(d,i),d=CS(d,i),h=_m(h),h=RS(h,i),h=CS(h,i),d=wS(d),h=wS(h),i.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,D=[x,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+D,b=["#define varying in",i.glslVersion===Hx?"":"layout(location = 0) out highp vec4 pc_fragColor;",i.glslVersion===Hx?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+b);const N=E+D+d,I=E+b+h,L=bS(l,l.VERTEX_SHADER,N),F=bS(l,l.FRAGMENT_SHADER,I);l.attachShader(T,L),l.attachShader(T,F),i.index0AttributeName!==void 0?l.bindAttribLocation(T,0,i.index0AttributeName):i.hasPositionAttribute===!0&&l.bindAttribLocation(T,0,"position"),l.linkProgram(T);function O(z){if(o.debug.checkShaderErrors){const H=l.getProgramInfoLog(T)||"",X=l.getShaderInfoLog(L)||"",K=l.getShaderInfoLog(F)||"",G=H.trim(),te=X.trim(),Z=K.trim();let Y=!0,he=!0;if(l.getProgramParameter(T,l.LINK_STATUS)===!1)if(Y=!1,typeof o.debug.onShaderError=="function")o.debug.onShaderError(l,T,L,F);else{const re=AS(l,L,"vertex"),fe=AS(l,F,"fragment");It("WebGLProgram: Shader Error "+l.getError()+" - VALIDATE_STATUS "+l.getProgramParameter(T,l.VALIDATE_STATUS)+`

Material Name: `+z.name+`
Material Type: `+z.type+`

Program Info Log: `+G+`
`+re+`
`+fe)}else G!==""?lt("WebGLProgram: Program Info Log:",G):(te===""||Z==="")&&(he=!1);he&&(z.diagnostics={runnable:Y,programLog:G,vertexShader:{log:te,prefix:D},fragmentShader:{log:Z,prefix:b}})}l.deleteShader(L),l.deleteShader(F),m=new Ou(l,T),A=M3(l,T)}let m;this.getUniforms=function(){return m===void 0&&O(this),m};let A;this.getAttributes=function(){return A===void 0&&O(this),A};let B=i.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return B===!1&&(B=l.getProgramParameter(T,d3)),B},this.destroy=function(){s.releaseStatesOfProgram(this),l.deleteProgram(T),this.program=void 0},this.type=i.shaderType,this.name=i.shaderName,this.id=h3++,this.cacheKey=t,this.usedTimes=1,this.program=T,this.vertexShader=L,this.fragmentShader=F,this}let O3=0;class P3{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t,i,s){const l=this._getShaderCacheForMaterial(t);return l.has(i)===!1&&(l.add(i),i.usedTimes++),l.has(s)===!1&&(l.add(s),s.usedTimes++),this}remove(t){const i=this.materialCache.get(t);for(const s of i)s.usedTimes--,s.usedTimes===0&&this.shaderCache.delete(s.code);return this.materialCache.delete(t),this}getVertexShaderStage(t){return this._getShaderStage(t.vertexShader)}getFragmentShaderStage(t){return this._getShaderStage(t.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const i=this.materialCache;let s=i.get(t);return s===void 0&&(s=new Set,i.set(t,s)),s}_getShaderStage(t){const i=this.shaderCache;let s=i.get(t);return s===void 0&&(s=new I3(t),i.set(t,s)),s}}class I3{constructor(t){this.id=O3++,this.code=t,this.usedTimes=0}}function B3(o){return o===nr||o===Iu||o===Bu}function z3(o,t,i,s,l,u){const d=new Lm,h=new P3,p=new Set,g=[],S=new Map,v=s.logarithmicDepthBuffer,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function M(m){return p.add(m),m===0?"uv":`uv${m}`}function T(m,A,B,z,H,X){const K=z.fog,G=H.geometry,te=m.isMeshStandardMaterial||m.isMeshLambertMaterial||m.isMeshPhongMaterial?z.environment:null,Z=m.isMeshStandardMaterial||m.isMeshLambertMaterial&&!m.envMap||m.isMeshPhongMaterial&&!m.envMap,Y=t.get(m.envMap||te,Z),he=x[m.type];let re=s.precision;m.precision!==null&&(re=s.getMaxPrecision(m.precision),re!==m.precision&&lt("WebGLProgram.getParameters:",m.precision,"not supported, using",re,"instead."));const fe=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,Ee=fe!==void 0?fe.length:0;let Ve=0;G.morphAttributes.position!==void 0&&(Ve=1),G.morphAttributes.normal!==void 0&&(Ve=2),G.morphAttributes.color!==void 0&&(Ve=3);let $e,U,ee,ve;if(he){const Ge=oa[he];$e=Ge.vertexShader,U=Ge.fragmentShader}else{$e=m.vertexShader,U=m.fragmentShader;const Ge=h.getVertexShaderStage(m),zt=h.getFragmentShaderStage(m);h.update(m,Ge,zt),ee=Ge.id,ve=zt.id}const ye=o.getRenderTarget(),Me=o.state.buffers.depth.getReversed(),Le=H.isInstancedMesh===!0,Je=H.isBatchedMesh===!0,Te=!!m.map,ze=!!m.matcap,at=!!Y,ft=at&&Y.isPMREMTexture===!0,Qt=!!m.aoMap,Ut=!!m.lightMap,wt=!!m.bumpMap&&m.wireframe===!1,nt=!!m.normalMap,an=!!m.displacementMap,$t=!!m.emissiveMap,jt=!!m.metalnessMap,vn=!!m.roughnessMap,hn=m.anisotropy>0,q=m.clearcoat>0,xn=m.diffuseRoughness>0,Pt=m.dispersion>0,Ot=m.retroreflectivity>0,Pe=m.iridescence>0,Bt=m.sheen>0,Qe=m.transmission>0,it=hn&&!!m.anisotropyMap,P=q&&!!m.clearcoatMap,R=q&&!!m.clearcoatNormalMap,ne=q&&!!m.clearcoatRoughnessMap,Ce=xn&&!!m.diffuseRoughnessMap,_e=Pe&&!!m.iridescenceMap,De=Pe&&!!m.iridescenceThicknessMap,Ie=Bt&&!!m.sheenColorMap,pe=Bt&&!!m.sheenRoughnessMap,me=!!m.specularMap,Ne=!!m.specularColorMap,k=!!m.specularIntensityMap,ge=Qe&&!!m.transmissionMap,ie=Qe&&!!m.thicknessMap,be=!!m.gradientMap,Ae=!!m.alphaMap,Re=m.alphaTest>0,Ke=!!m.alphaHash,tt=!!m.extensions;let we=Ba;m.toneMapped&&(ye===null||ye.isXRRenderTarget===!0)&&(we=o.toneMapping);const qe=ft?Y.isCompressedCubeTexture?Y.image[0].mipmaps:Y.mipmaps:null,dt={shaderID:he,shaderType:m.type,shaderName:m.name,vertexShader:$e,fragmentShader:U,defines:m.defines,customVertexShaderID:ee,customFragmentShaderID:ve,isRawShaderMaterial:m.isRawShaderMaterial===!0,glslVersion:m.glslVersion,precision:re,batching:Je,batchingColor:Je&&H._colorsTexture!==null,instancing:Le,instancingColor:Le&&H.instanceColor!==null,instancingMorph:Le&&H.morphTexture!==null,outputColorSpace:ye===null?o.outputColorSpace:ye.isXRRenderTarget===!0?ye.texture.colorSpace:Ct.workingColorSpace,alphaToCoverage:!!m.alphaToCoverage,map:Te,matcap:ze,envMap:at,envMapMode:at&&Y.mapping,envMapPMREM:ft,envMapMaxLod:ft?qe.length-1:null,envMapSize:ft?qe[0].width:null,aoMap:Qt,lightMap:Ut,bumpMap:wt,normalMap:nt,displacementMap:an,emissiveMap:$t,normalMapObjectSpace:nt&&m.normalMapType===pT,normalMapTangentSpace:nt&&m.normalMapType===pm,packedNormalMap:nt&&m.normalMapType===pm&&B3(m.normalMap.format),metalnessMap:jt,roughnessMap:vn,anisotropy:hn,anisotropyMap:it,clearcoat:q,clearcoatMap:P,clearcoatNormalMap:R,clearcoatRoughnessMap:ne,diffuseRoughness:xn,diffuseRoughnessMap:Ce,dispersion:Pt,retroreflection:Ot,iridescence:Pe,iridescenceMap:_e,iridescenceThicknessMap:De,sheen:Bt,sheenColorMap:Ie,sheenRoughnessMap:pe,specularMap:me,specularColorMap:Ne,specularIntensityMap:k,transmission:Qe,transmissionMap:ge,thicknessMap:ie,gradientMap:be,opaque:m.transparent===!1&&m.blending===Cl&&m.alphaToCoverage===!1,alphaMap:Ae,alphaTest:Re,alphaHash:Ke,combine:m.combine,mapUv:Te&&M(m.map.channel),aoMapUv:Qt&&M(m.aoMap.channel),lightMapUv:Ut&&M(m.lightMap.channel),bumpMapUv:wt&&M(m.bumpMap.channel),normalMapUv:nt&&M(m.normalMap.channel),displacementMapUv:an&&M(m.displacementMap.channel),emissiveMapUv:$t&&M(m.emissiveMap.channel),metalnessMapUv:jt&&M(m.metalnessMap.channel),roughnessMapUv:vn&&M(m.roughnessMap.channel),anisotropyMapUv:it&&M(m.anisotropyMap.channel),clearcoatMapUv:P&&M(m.clearcoatMap.channel),clearcoatNormalMapUv:R&&M(m.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ne&&M(m.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Ce&&M(m.diffuseRoughnessMap.channel),iridescenceMapUv:_e&&M(m.iridescenceMap.channel),iridescenceThicknessMapUv:De&&M(m.iridescenceThicknessMap.channel),sheenColorMapUv:Ie&&M(m.sheenColorMap.channel),sheenRoughnessMapUv:pe&&M(m.sheenRoughnessMap.channel),specularMapUv:me&&M(m.specularMap.channel),specularColorMapUv:Ne&&M(m.specularColorMap.channel),specularIntensityMapUv:k&&M(m.specularIntensityMap.channel),transmissionMapUv:ge&&M(m.transmissionMap.channel),thicknessMapUv:ie&&M(m.thicknessMap.channel),alphaMapUv:Ae&&M(m.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(nt||hn),vertexNormals:!!G.attributes.normal,vertexColors:m.vertexColors,vertexAlphas:m.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:H.isPoints===!0&&!!G.attributes.uv&&(Te||Ae),fog:!!K,useFog:m.fog===!0,fogExp2:!!K&&K.isFogExp2,flatShading:m.wireframe===!1&&(m.flatShading===!0||G.attributes.normal===void 0&&nt===!1&&(m.isMeshLambertMaterial||m.isMeshPhongMaterial||m.isMeshStandardMaterial||m.isMeshPhysicalMaterial)),sizeAttenuation:m.sizeAttenuation===!0,logarithmicDepthBuffer:v,reversedDepthBuffer:Me,skinning:H.isSkinnedMesh===!0,hasPositionAttribute:G.attributes.position!==void 0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:Ee,morphTextureStride:Ve,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:X.filter(Ge=>Ge.texture!==null).length,numClippingPlanes:u.numPlanes,numClipIntersection:u.numIntersection,dithering:m.dithering,shadowMapEnabled:o.shadowMap.enabled&&B.length>0,shadowMapType:o.shadowMap.type,toneMapping:we,decodeVideoTexture:Te&&m.map.isVideoTexture===!0&&Ct.getTransfer(m.map.colorSpace)===Wt,decodeVideoTextureEmissive:$t&&m.emissiveMap.isVideoTexture===!0&&Ct.getTransfer(m.emissiveMap.colorSpace)===Wt,premultipliedAlpha:m.premultipliedAlpha,doubleSided:m.side===Oa,flipSided:m.side===li,useDepthPacking:m.depthPacking>=0,depthPacking:m.depthPacking||0,index0AttributeName:m.index0AttributeName,extensionClipCullDistance:tt&&m.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(tt&&m.extensions.multiDraw===!0||Je)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:m.customProgramCacheKey()};return dt.vertexUv1s=p.has(1),dt.vertexUv2s=p.has(2),dt.vertexUv3s=p.has(3),p.clear(),dt}function D(m){const A=[];if(m.shaderID?A.push(m.shaderID):(A.push(m.customVertexShaderID),A.push(m.customFragmentShaderID)),m.defines!==void 0)for(const B in m.defines)A.push(B),A.push(m.defines[B]);return m.isRawShaderMaterial===!1&&(b(A,m),E(A,m),A.push(o.outputColorSpace)),A.push(m.customProgramCacheKey),A.join()}function b(m,A){m.push(A.precision),m.push(A.outputColorSpace),m.push(A.envMapMode),m.push(A.envMapPMREM),m.push(A.envMapMaxLod),m.push(A.envMapSize),m.push(A.mapUv),m.push(A.alphaMapUv),m.push(A.lightMapUv),m.push(A.aoMapUv),m.push(A.bumpMapUv),m.push(A.normalMapUv),m.push(A.displacementMapUv),m.push(A.emissiveMapUv),m.push(A.metalnessMapUv),m.push(A.roughnessMapUv),m.push(A.anisotropyMapUv),m.push(A.clearcoatMapUv),m.push(A.clearcoatNormalMapUv),m.push(A.clearcoatRoughnessMapUv),m.push(A.diffuseRoughnessMapUv),m.push(A.iridescenceMapUv),m.push(A.iridescenceThicknessMapUv),m.push(A.sheenColorMapUv),m.push(A.sheenRoughnessMapUv),m.push(A.specularMapUv),m.push(A.specularColorMapUv),m.push(A.specularIntensityMapUv),m.push(A.transmissionMapUv),m.push(A.thicknessMapUv),m.push(A.combine),m.push(A.fogExp2),m.push(A.sizeAttenuation),m.push(A.morphTargetsCount),m.push(A.numSunLights),m.push(A.numDirLights),m.push(A.numPointLights),m.push(A.numSpotLights),m.push(A.numSpotLightMaps),m.push(A.numHemiLights),m.push(A.numRectAreaLights),m.push(A.numSunLightShadows),m.push(A.numDirLightShadows),m.push(A.numPointLightShadows),m.push(A.numSpotLightShadows),m.push(A.numSpotLightShadowsWithMaps),m.push(A.numLightProbes),m.push(A.numLightProbeGrids),m.push(A.shadowMapType),m.push(A.toneMapping),m.push(A.numClippingPlanes),m.push(A.numClipIntersection),m.push(A.depthPacking)}function E(m,A){d.disableAll(),A.instancing&&d.enable(0),A.instancingColor&&d.enable(1),A.instancingMorph&&d.enable(2),A.matcap&&d.enable(3),A.envMap&&d.enable(4),A.normalMapObjectSpace&&d.enable(5),A.normalMapTangentSpace&&d.enable(6),A.clearcoat&&d.enable(7),A.iridescence&&d.enable(8),A.alphaTest&&d.enable(9),A.vertexColors&&d.enable(10),A.vertexAlphas&&d.enable(11),A.vertexUv1s&&d.enable(12),A.vertexUv2s&&d.enable(13),A.vertexUv3s&&d.enable(14),A.vertexTangents&&d.enable(15),A.anisotropy&&d.enable(16),A.alphaHash&&d.enable(17),A.batching&&d.enable(18),A.dispersion&&d.enable(19),A.retroreflection&&d.enable(24),A.diffuseRoughness&&d.enable(25),A.batchingColor&&d.enable(20),A.gradientMap&&d.enable(21),A.packedNormalMap&&d.enable(22),A.vertexNormals&&d.enable(23),m.push(d.mask),d.disableAll(),A.fog&&d.enable(0),A.useFog&&d.enable(1),A.flatShading&&d.enable(2),A.logarithmicDepthBuffer&&d.enable(3),A.reversedDepthBuffer&&d.enable(4),A.skinning&&d.enable(5),A.morphTargets&&d.enable(6),A.morphNormals&&d.enable(7),A.morphColors&&d.enable(8),A.premultipliedAlpha&&d.enable(9),A.shadowMapEnabled&&d.enable(10),A.doubleSided&&d.enable(11),A.flipSided&&d.enable(12),A.useDepthPacking&&d.enable(13),A.dithering&&d.enable(14),A.transmission&&d.enable(15),A.sheen&&d.enable(16),A.opaque&&d.enable(17),A.pointsUvs&&d.enable(18),A.decodeVideoTexture&&d.enable(19),A.decodeVideoTextureEmissive&&d.enable(20),A.alphaToCoverage&&d.enable(21),A.numLightProbeGrids>0&&d.enable(22),A.hasPositionAttribute&&d.enable(23),m.push(d.mask)}function N(m){const A=x[m.type];let B;if(A){const z=oa[A];B=eA.clone(z.uniforms)}else B=m.uniforms;return B}function I(m,A){let B=S.get(A);return B!==void 0?++B.usedTimes:(B=new U3(o,A,m,l),g.push(B),S.set(A,B)),B}function L(m){if(--m.usedTimes===0){const A=g.indexOf(m);g[A]=g[g.length-1],g.pop(),S.delete(m.cacheKey),m.destroy()}}function F(m){h.remove(m)}function O(){h.dispose()}return{getParameters:T,getProgramCacheKey:D,getUniforms:N,acquireProgram:I,releaseProgram:L,releaseShaderCache:F,programs:g,dispose:O}}function F3(){let o=new WeakMap;function t(d){return o.has(d)}function i(d){let h=o.get(d);return h===void 0&&(h={},o.set(d,h)),h}function s(d){o.delete(d)}function l(d,h,p){o.get(d)[h]=p}function u(){o=new WeakMap}return{has:t,get:i,remove:s,update:l,dispose:u}}function H3(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.material.id!==t.material.id?o.material.id-t.material.id:o.materialVariant!==t.materialVariant?o.materialVariant-t.materialVariant:o.z!==t.z?o.z-t.z:o.id-t.id}function DS(o,t){return o.groupOrder!==t.groupOrder?o.groupOrder-t.groupOrder:o.renderOrder!==t.renderOrder?o.renderOrder-t.renderOrder:o.z!==t.z?t.z-o.z:o.id-t.id}function LS(){const o=[];let t=0;const i=[],s=[],l=[];function u(){t=0,i.length=0,s.length=0,l.length=0}function d(x){let M=0;return x.isInstancedMesh&&(M+=2),x.isSkinnedMesh&&(M+=1),M}function h(x,M,T,D,b,E){let N=o[t];return N===void 0?(N={id:x.id,object:x,geometry:M,material:T,materialVariant:d(x),groupOrder:D,renderOrder:x.renderOrder,z:b,group:E},o[t]=N):(N.id=x.id,N.object=x,N.geometry=M,N.material=T,N.materialVariant=d(x),N.groupOrder=D,N.renderOrder=x.renderOrder,N.z=b,N.group=E),t++,N}function p(x,M,T,D,b,E,N){N.reversedDepth===!0&&(b=-b);const I=h(x,M,T,D,b,E);T.transmission>0?s.push(I):T.transparent===!0?l.push(I):i.push(I)}function g(x,M,T,D,b,E){const N=h(x,M,T,D,b,E);T.transmission>0?s.unshift(N):T.transparent===!0?l.unshift(N):i.unshift(N)}function S(x,M){i.length>1&&i.sort(x||H3),s.length>1&&s.sort(M||DS),l.length>1&&l.sort(M||DS)}function v(){for(let x=t,M=o.length;x<M;x++){const T=o[x];if(T.id===null)break;T.id=null,T.object=null,T.geometry=null,T.material=null,T.group=null}}return{opaque:i,transmissive:s,transparent:l,init:u,push:p,unshift:g,finish:v,sort:S}}function G3(){let o=new WeakMap;function t(s,l){const u=o.get(s);let d;return u===void 0?(d=new LS,o.set(s,[d])):l>=u.length?(d=new LS,u.push(d)):d=u[l],d}function i(){o=new WeakMap}return{get:t,dispose:i}}function V3(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={direction:new ue,color:new Mt};break;case"SpotLight":i={position:new ue,direction:new ue,color:new Mt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":i={position:new ue,color:new Mt,distance:0,decay:0};break;case"HemisphereLight":i={direction:new ue,skyColor:new Mt,groundColor:new Mt};break;case"RectAreaLight":i={color:new Mt,position:new ue,halfWidth:new ue,halfHeight:new ue};break}return o[t.id]=i,i}}}function k3(){const o={};return{get:function(t){if(o[t.id]!==void 0)return o[t.id];let i;switch(t.type){case"SunLight":case"DirectionalLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"SpotLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et};break;case"PointLight":i={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Et,shadowCameraNear:1,shadowCameraFar:1e3};break}return o[t.id]=i,i}}}let X3=0;function q3(o,t){return(t.castShadow?2:0)-(o.castShadow?2:0)+(t.map?1:0)-(o.map?1:0)}function W3(o){const t=new V3,i=k3(),s={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let g=0;g<9;g++)s.probe.push(new ue);const l=new ue,u=new on,d=new on;function h(g){let S=0,v=0,x=0;for(let X=0;X<9;X++)s.probe[X].set(0,0,0);let M=0,T=0,D=0,b=0,E=0,N=0,I=0,L=0,F=0,O=0,m=0,A=0,B=0,z=0;g.sort(q3);for(let X=0,K=g.length;X<K;X++){const G=g[X],te=G.color,Z=G.intensity,Y=G.distance;let he=null;if(G.shadow&&G.shadow.map&&(G.shadow.map.texture.format===nr?he=G.shadow.map.texture:he=G.shadow.map.depthTexture||G.shadow.map.texture),G.isAmbientLight)S+=te.r*Z,v+=te.g*Z,x+=te.b*Z;else if(G.isLightProbe){for(let re=0;re<9;re++)s.probe[re].addScaledVector(G.sh.coefficients[re],Z);z++}else if(G.isSunLight){const re=t.get(G);if(re.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const fe=G.shadow,Ee=i.get(G);Ee.shadowIntensity=fe.intensity,Ee.shadowBias=fe.bias,Ee.shadowNormalBias=fe.normalBias,Ee.shadowRadius=fe.radius,Ee.shadowMapSize.copy(fe.mapSize).multiply(fe.getFrameExtents()),s.sunShadow[T]=Ee,s.sunShadowMap[T]=he;const Ve=fe.getViewportCount();for(let $e=0;$e<Ve;$e++)s.sunShadowMatrix[D+$e]=fe.getMatrix($e),s.sunShadowCascade[D+$e]=fe._cascadeData[$e];D+=Ve,T++}s.sun[M]=re,M++}else if(G.isDirectionalLight){const re=t.get(G);if(re.color.copy(G.color).multiplyScalar(G.intensity),G.castShadow){const fe=G.shadow,Ee=i.get(G);Ee.shadowIntensity=fe.intensity,Ee.shadowBias=fe.bias,Ee.shadowNormalBias=fe.normalBias,Ee.shadowRadius=fe.radius,Ee.shadowMapSize=fe.mapSize,s.directionalShadow[b]=Ee,s.directionalShadowMap[b]=he,s.directionalShadowMatrix[b]=G.shadow.matrix,F++}s.directional[b]=re,b++}else if(G.isSpotLight){const re=t.get(G);re.position.setFromMatrixPosition(G.matrixWorld),re.color.copy(te).multiplyScalar(Z),re.distance=Y,re.coneCos=Math.cos(G.angle),re.penumbraCos=Math.cos(G.angle*(1-G.penumbra)),re.decay=G.decay,s.spot[N]=re;const fe=G.shadow;if(G.map&&(s.spotLightMap[A]=G.map,A++,fe.updateMatrices(G),G.castShadow&&B++),s.spotLightMatrix[N]=fe.matrix,G.castShadow){const Ee=i.get(G);Ee.shadowIntensity=fe.intensity,Ee.shadowBias=fe.bias,Ee.shadowNormalBias=fe.normalBias,Ee.shadowRadius=fe.radius,Ee.shadowMapSize=fe.mapSize,s.spotShadow[N]=Ee,s.spotShadowMap[N]=he,m++}N++}else if(G.isRectAreaLight){const re=t.get(G);re.color.copy(te).multiplyScalar(Z),re.halfWidth.set(G.width*.5,0,0),re.halfHeight.set(0,G.height*.5,0),s.rectArea[I]=re,I++}else if(G.isPointLight){const re=t.get(G);if(re.color.copy(G.color).multiplyScalar(G.intensity),re.distance=G.distance,re.decay=G.decay,G.castShadow){const fe=G.shadow,Ee=i.get(G);Ee.shadowIntensity=fe.intensity,Ee.shadowBias=fe.bias,Ee.shadowNormalBias=fe.normalBias,Ee.shadowRadius=fe.radius,Ee.shadowMapSize=fe.mapSize,Ee.shadowCameraNear=fe.camera.near,Ee.shadowCameraFar=fe.camera.far,s.pointShadow[E]=Ee,s.pointShadowMap[E]=he,s.pointShadowMatrix[E]=G.shadow.matrix,O++}s.point[E]=re,E++}else if(G.isHemisphereLight){const re=t.get(G);re.skyColor.copy(G.color).multiplyScalar(Z),re.groundColor.copy(G.groundColor).multiplyScalar(Z),s.hemi[L]=re,L++}}I>0&&(o.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ke.LTC_FLOAT_1,s.rectAreaLTC2=ke.LTC_FLOAT_2):(s.rectAreaLTC1=ke.LTC_HALF_1,s.rectAreaLTC2=ke.LTC_HALF_2)),s.ambient[0]=S,s.ambient[1]=v,s.ambient[2]=x;const H=s.hash;(H.sunLength!==M||H.directionalLength!==b||H.pointLength!==E||H.spotLength!==N||H.rectAreaLength!==I||H.hemiLength!==L||H.numSunShadows!==T||H.numDirectionalShadows!==F||H.numPointShadows!==O||H.numSpotShadows!==m||H.numSpotMaps!==A||H.numLightProbes!==z)&&(s.sun.length=M,s.directional.length=b,s.spot.length=N,s.rectArea.length=I,s.point.length=E,s.hemi.length=L,s.sunShadow.length=T,s.sunShadowMap.length=T,s.sunShadowMatrix.length=D,s.sunShadowCascade.length=D,s.directionalShadow.length=F,s.directionalShadowMap.length=F,s.directionalShadowMatrix.length=F,s.pointShadow.length=O,s.pointShadowMap.length=O,s.pointShadowMatrix.length=O,s.spotShadow.length=m,s.spotShadowMap.length=m,s.spotLightMatrix.length=m+A-B,s.spotLightMap.length=A,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=z,H.sunLength=M,H.directionalLength=b,H.pointLength=E,H.spotLength=N,H.rectAreaLength=I,H.hemiLength=L,H.numSunShadows=T,H.numDirectionalShadows=F,H.numPointShadows=O,H.numSpotShadows=m,H.numSpotMaps=A,H.numLightProbes=z,s.version=X3++)}function p(g,S){let v=0,x=0,M=0,T=0,D=0,b=0;const E=S.matrixWorldInverse;for(let N=0,I=g.length;N<I;N++){const L=g[N];if(L.isSunLight){const F=s.sun[v];F.direction.setFromMatrixPosition(L.matrixWorld),F.direction.transformDirection(E),v++}else if(L.isDirectionalLight){const F=s.directional[x];F.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),F.direction.sub(l),F.direction.transformDirection(E),x++}else if(L.isSpotLight){const F=s.spot[T];F.position.setFromMatrixPosition(L.matrixWorld),F.position.applyMatrix4(E),F.direction.setFromMatrixPosition(L.matrixWorld),l.setFromMatrixPosition(L.target.matrixWorld),F.direction.sub(l),F.direction.transformDirection(E),T++}else if(L.isRectAreaLight){const F=s.rectArea[D];F.position.setFromMatrixPosition(L.matrixWorld),F.position.applyMatrix4(E),d.identity(),u.copy(L.matrixWorld),u.premultiply(E),d.extractRotation(u),F.halfWidth.set(L.width*.5,0,0),F.halfHeight.set(0,L.height*.5,0),F.halfWidth.applyMatrix4(d),F.halfHeight.applyMatrix4(d),D++}else if(L.isPointLight){const F=s.point[M];F.position.setFromMatrixPosition(L.matrixWorld),F.position.applyMatrix4(E),M++}else if(L.isHemisphereLight){const F=s.hemi[b];F.direction.setFromMatrixPosition(L.matrixWorld),F.direction.transformDirection(E),b++}}}return{setup:h,setupView:p,state:s}}function US(o){const t=new W3(o),i=[],s=[],l=[];function u(v){S.camera=v,i.length=0,s.length=0,l.length=0}function d(v){v.isLightProbeGrid?l.push(v):i.push(v)}function h(v){s.push(v)}function p(){t.setup(i),l.sort((v,x)=>v.priority-x.priority||v.id-x.id)}function g(v){t.setupView(i,v)}const S={lightsArray:i,shadowsArray:s,lightProbeGridArray:l,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:u,state:S,setupLights:p,setupLightsView:g,pushLight:d,pushShadow:h}}function j3(o){let t=new WeakMap;function i(l,u=0){const d=t.get(l);let h;return d===void 0?(h=new US(o),t.set(l,[h])):u>=d.length?(h=new US(o),d.push(h)):h=d[u],h}function s(){t=new WeakMap}return{get:i,dispose:s}}const Y3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Z3=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,K3=[new ue(1,0,0),new ue(-1,0,0),new ue(0,1,0),new ue(0,-1,0),new ue(0,0,1),new ue(0,0,-1)],Q3=[new ue(0,-1,0),new ue(0,-1,0),new ue(0,0,1),new ue(0,0,-1),new ue(0,-1,0),new ue(0,-1,0)],OS=new on,bl=new ue,Ep=new ue;function J3(o,t,i){let s=new Ol;const l=new Et,u=new Et,d=new dn,h=new sA,p=new rA,g={},S=i.maxTextureSize,v={[tr]:li,[li]:tr,[Oa]:Oa},x=new ir({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Et},radius:{value:4}},vertexShader:Y3,fragmentShader:Z3}),M=x.clone();M.defines.HORIZONTAL_PASS=1;const T=new Fa;T.setAttribute("position",new er(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const D=new rn(T,x),b=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=wu;let E=this.type;this.render=function(O,m,A){if(b.enabled===!1||b.autoUpdate===!1&&b.needsUpdate===!1||O.length===0)return;this.type===qb&&(lt("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=wu);const B=o.getRenderTarget(),z=o.getActiveCubeFace(),H=o.getActiveMipmapLevel(),X=o.state;X.setBlending(mo),X.buffers.depth.getReversed()===!0?X.buffers.color.setClear(0,0,0,0):X.buffers.color.setClear(1,1,1,1),X.buffers.depth.setTest(!0),X.setScissorTest(!1);const K=E!==this.type;K&&m.traverse(function(G){G.material&&(Array.isArray(G.material)?G.material.forEach(te=>te.needsUpdate=!0):G.material.needsUpdate=!0)});for(let G=0,te=O.length;G<te;G++){const Z=O[G],Y=Z.shadow;if(Y===void 0){lt("WebGLShadowMap:",Z,"has no shadow.");continue}if(Y.autoUpdate===!1&&Y.needsUpdate===!1)continue;l.copy(Y.mapSize);const he=Y.getFrameExtents();l.multiply(he),u.copy(Y.mapSize),(l.x>S||l.y>S)&&(l.x>S&&(u.x=Math.floor(S/he.x),l.x=u.x*he.x,Y.mapSize.x=u.x),l.y>S&&(u.y=Math.floor(S/he.y),l.y=u.y*he.y,Y.mapSize.y=u.y));const re=o.state.buffers.depth.getReversed();if(Y.camera._reversedDepth=re,Y.map===null||K===!0){if(Y.map!==null&&(Y.map.depthTexture!==null&&(Y.map.depthTexture.dispose(),Y.map.depthTexture=null),Y.map.dispose()),this.type===Al){if(Z.isPointLight){lt("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}Y.map=new ua(l.x,l.y,{format:nr,type:da,minFilter:oi,magFilter:oi,generateMipmaps:!1}),Y.map.texture.name=Z.name+".shadowMap",Y.map.depthTexture=new So(l.x,l.y,la),Y.map.depthTexture.name=Z.name+".shadowMapDepth",Y.map.depthTexture.format=Ts,Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Gn,Y.map.depthTexture.magFilter=Gn}else Z.isPointLight?(Y.map=new Hm(l.x),Y.map.depthTexture=new gy(l.x,fa)):(Y.map=new ua(l.x,l.y),Y.map.depthTexture=new So(l.x,l.y,fa)),Y.map.depthTexture.name=Z.name+".shadowMap",Y.map.depthTexture.format=Ts,this.type===wu?(Y.map.depthTexture.compareFunction=re?oy:ry,Y.map.depthTexture.minFilter=oi,Y.map.depthTexture.magFilter=oi):(Y.map.depthTexture.compareFunction=null,Y.map.depthTexture.minFilter=Gn,Y.map.depthTexture.magFilter=Gn);Y.camera.updateProjectionMatrix()}Y.map.isWebGLCubeRenderTarget!==!0&&(Y.map.width!==l.x||Y.map.height!==l.y)&&Y.map.setSize(l.x,l.y);const fe=Y.map.isWebGLCubeRenderTarget?6:Y.getViewportCount();Z.isPointLight!==!0&&Y.updateMatrices(Z,A);const Ee=(Y.camera.layers.mask&4294967294)!==0?Y.camera.layers:A.layers;for(let Ve=0;Ve<fe;Ve++){const $e=Y.getCamera(Ve);if(Z.isPointLight){const U=Y.camera,ee=Y.matrix,ve=Z.distance||U.far;ve!==U.far&&(U.far=ve,U.updateProjectionMatrix()),bl.setFromMatrixPosition(Z.matrixWorld),U.position.copy(bl),Ep.copy(U.position),Ep.add(K3[Ve]),U.up.copy(Q3[Ve]),U.lookAt(Ep),U.updateMatrixWorld(),ee.makeTranslation(-bl.x,-bl.y,-bl.z),OS.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),Y._frustum.setFromProjectionMatrix(OS,U.coordinateSystem,U.reversedDepth)}if(Y.map.isWebGLCubeRenderTarget)o.setRenderTarget(Y.map,Ve),o.clear();else{Ve===0&&(o.setRenderTarget(Y.map),o.clear());const U=Y.getViewport(Ve);d.set(u.x*U.x,u.y*U.y,u.x*U.z,u.y*U.w),X.viewport(d)}s=Y.getFrustum(Ve),L(m,A,$e,Z,Ee,this.type)}Y.isPointLightShadow!==!0&&this.type===Al&&N(Y,A),Y.needsUpdate=!1}E=this.type,b.needsUpdate=!1,o.setRenderTarget(B,z,H)};function N(O,m){const A=t.update(D);x.defines.VSM_SAMPLES!==O.blurSamples&&(x.defines.VSM_SAMPLES=O.blurSamples,M.defines.VSM_SAMPLES=O.blurSamples,x.needsUpdate=!0,M.needsUpdate=!0),O.mapPass===null?O.mapPass=new ua(l.x,l.y,{format:nr,type:da}):(O.mapPass.width!==O.map.width||O.mapPass.height!==O.map.height)&&O.mapPass.setSize(O.map.width,O.map.height),x.uniforms.shadow_pass.value=O.map.depthTexture,x.uniforms.resolution.value.set(O.map.width,O.map.height),x.uniforms.radius.value=O.radius,o.setRenderTarget(O.mapPass),o.clear(),o.renderBufferDirect(m,null,A,x,D,null),M.uniforms.shadow_pass.value=O.mapPass.texture,M.uniforms.resolution.value.set(O.map.width,O.map.height),M.uniforms.radius.value=O.radius,o.setRenderTarget(O.map),o.clear(),o.renderBufferDirect(m,null,A,M,D,null)}function I(O,m,A,B){let z=null;const H=A.isPointLight===!0?O.customDistanceMaterial:O.customDepthMaterial;if(H!==void 0)z=H;else if(z=A.isPointLight===!0?p:h,o.localClippingEnabled&&m.clipShadows===!0&&Array.isArray(m.clippingPlanes)&&m.clippingPlanes.length!==0||m.displacementMap&&m.displacementScale!==0||m.alphaMap&&m.alphaTest>0||m.map&&m.alphaTest>0||m.alphaToCoverage===!0){const X=z.uuid,K=m.uuid;let G=g[X];G===void 0&&(G={},g[X]=G);let te=G[K];te===void 0&&(te=z.clone(),G[K]=te,m.addEventListener("dispose",F)),z=te}if(z.visible=m.visible,z.wireframe=m.wireframe,B===Al?z.side=m.shadowSide!==null?m.shadowSide:m.side:z.side=m.shadowSide!==null?m.shadowSide:v[m.side],z.alphaMap=m.alphaMap,z.alphaTest=m.alphaToCoverage===!0?.5:m.alphaTest,z.map=m.map,z.clipShadows=m.clipShadows,z.clippingPlanes=m.clippingPlanes,z.clipIntersection=m.clipIntersection,z.displacementMap=m.displacementMap,z.displacementScale=m.displacementScale,z.displacementBias=m.displacementBias,z.wireframeLinewidth=m.wireframeLinewidth,z.linewidth=m.linewidth,A.isPointLight===!0&&z.isMeshDistanceMaterial===!0){const X=o.properties.get(z);X.light=A}return z}function L(O,m,A,B,z,H){if(O.visible===!1)return;if(O.layers.test(z)&&(O.isMesh||O.isLine||O.isPoints)&&(O.castShadow||O.receiveShadow&&H===Al)&&(!O.frustumCulled||O.intersectsFrustum(s))){O.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,O.matrixWorld);const G=t.update(O),te=O.material;if(Array.isArray(te)){const Z=G.groups;for(let Y=0,he=Z.length;Y<he;Y++){const re=Z[Y],fe=te[re.materialIndex];if(fe&&fe.visible){const Ee=I(O,fe,B,H);O.onBeforeShadow(o,O,m,A,G,Ee,re),o.renderBufferDirect(A,null,G,Ee,O,re),O.onAfterShadow(o,O,m,A,G,Ee,re)}}}else if(te.visible){const Z=I(O,te,B,H);O.onBeforeShadow(o,O,m,A,G,Z,null),o.renderBufferDirect(A,null,G,Z,O,null),O.onAfterShadow(o,O,m,A,G,Z,null)}}const K=O.children;for(let G=0,te=K.length;G<te;G++)L(K[G],m,A,B,z,H)}function F(O){O.target.removeEventListener("dispose",F);for(const A in g){const B=g[A],z=O.target.uuid;z in B&&(B[z].dispose(),delete B[z])}}}function $3(o,t){function i(){let k=!1;const ge=new dn;let ie=null;const be=new dn(0,0,0,0);return{setMask:function(Ae){ie!==Ae&&!k&&(o.colorMask(Ae,Ae,Ae,Ae),ie=Ae)},setLocked:function(Ae){k=Ae},setClear:function(Ae,Re,Ke,tt,we){we===!0&&(Ae*=tt,Re*=tt,Ke*=tt),ge.set(Ae,Re,Ke,tt),be.equals(ge)===!1&&(o.clearColor(Ae,Re,Ke,tt),be.copy(ge))},reset:function(){k=!1,ie=null,be.set(-1,0,0,0)}}}function s(){let k=!1,ge=!1,ie=null,be=null,Ae=null;return{setReversed:function(Re){if(ge!==Re){const Ke=t.get("EXT_clip_control");Re?Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.ZERO_TO_ONE_EXT):Ke.clipControlEXT(Ke.LOWER_LEFT_EXT,Ke.NEGATIVE_ONE_TO_ONE_EXT),ge=Re;const tt=Ae;Ae=null,this.setClear(tt)}},getReversed:function(){return ge},setTest:function(Re){Re?Me(o.DEPTH_TEST):Le(o.DEPTH_TEST)},setMask:function(Re){ie!==Re&&!k&&(o.depthMask(Re),ie=Re)},setFunc:function(Re){if(ge&&(Re=TT[Re]),be!==Re){switch(Re){case wp:o.depthFunc(o.NEVER);break;case Np:o.depthFunc(o.ALWAYS);break;case Dp:o.depthFunc(o.LESS);break;case wl:o.depthFunc(o.LEQUAL);break;case Lp:o.depthFunc(o.EQUAL);break;case Up:o.depthFunc(o.GEQUAL);break;case Op:o.depthFunc(o.GREATER);break;case Pp:o.depthFunc(o.NOTEQUAL);break;default:o.depthFunc(o.LEQUAL)}be=Re}},setLocked:function(Re){k=Re},setClear:function(Re){Ae!==Re&&(Ae=Re,ge&&(Re=1-Re),o.clearDepth(Re))},reset:function(){k=!1,ie=null,be=null,Ae=null,ge=!1}}}function l(){let k=!1,ge=null,ie=null,be=null,Ae=null,Re=null,Ke=null,tt=null,we=null;return{setTest:function(qe){k||(qe?Me(o.STENCIL_TEST):Le(o.STENCIL_TEST))},setMask:function(qe){ge!==qe&&!k&&(o.stencilMask(qe),ge=qe)},setFunc:function(qe,dt,Ge){(ie!==qe||be!==dt||Ae!==Ge)&&(o.stencilFunc(qe,dt,Ge),ie=qe,be=dt,Ae=Ge)},setOp:function(qe,dt,Ge){(Re!==qe||Ke!==dt||tt!==Ge)&&(o.stencilOp(qe,dt,Ge),Re=qe,Ke=dt,tt=Ge)},setLocked:function(qe){k=qe},setClear:function(qe){we!==qe&&(o.clearStencil(qe),we=qe)},reset:function(){k=!1,ge=null,ie=null,be=null,Ae=null,Re=null,Ke=null,tt=null,we=null}}}const u=new i,d=new s,h=new l;let p={};const g=new WeakMap;let S={},v={},x={},M=new WeakMap,T=[],D=null,b=!1,E=null,N=null,I=null,L=null,F=null,O=null,m=null,A=new Mt(0,0,0),B=0,z=!1,H=null,X=null,K=null,G=null,te=null;const Z=o.getParameter(o.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let Y=!1,he=0;const re=o.getParameter(o.VERSION);re.indexOf("WebGL")!==-1?(he=parseFloat(/^WebGL (\d)/.exec(re)[1]),Y=he>=1):re.indexOf("OpenGL ES")!==-1&&(he=parseFloat(/^OpenGL ES (\d)/.exec(re)[1]),Y=he>=2);let fe=null,Ee={};const Ve=o.getParameter(o.SCISSOR_BOX),$e=o.getParameter(o.VIEWPORT),U=new dn().fromArray(Ve),ee=new dn().fromArray($e);function ve(k,ge,ie,be){const Ae=new Uint8Array(4),Re=o.createTexture();o.bindTexture(k,Re),o.texParameteri(k,o.TEXTURE_MIN_FILTER,o.NEAREST),o.texParameteri(k,o.TEXTURE_MAG_FILTER,o.NEAREST);for(let Ke=0;Ke<ie;Ke++)k===o.TEXTURE_3D||k===o.TEXTURE_2D_ARRAY?o.texImage3D(ge,0,o.RGBA,1,1,be,0,o.RGBA,o.UNSIGNED_BYTE,Ae):o.texImage2D(ge+Ke,0,o.RGBA,1,1,0,o.RGBA,o.UNSIGNED_BYTE,Ae);return Re}const ye={};ye[o.TEXTURE_2D]=ve(o.TEXTURE_2D,o.TEXTURE_2D,1),ye[o.TEXTURE_CUBE_MAP]=ve(o.TEXTURE_CUBE_MAP,o.TEXTURE_CUBE_MAP_POSITIVE_X,6),ye[o.TEXTURE_2D_ARRAY]=ve(o.TEXTURE_2D_ARRAY,o.TEXTURE_2D_ARRAY,1,1),ye[o.TEXTURE_3D]=ve(o.TEXTURE_3D,o.TEXTURE_3D,1,1),u.setClear(0,0,0,1),d.setClear(1),h.setClear(0),Me(o.DEPTH_TEST),d.setFunc(wl),wt(!1),nt(Ix),Me(o.CULL_FACE),Qt(mo);function Me(k){S[k]!==!0&&(o.enable(k),S[k]=!0)}function Le(k){S[k]!==!1&&(o.disable(k),S[k]=!1)}function Je(k,ge){return x[k]!==ge?(o.bindFramebuffer(k,ge),x[k]=ge,k===o.DRAW_FRAMEBUFFER&&(x[o.FRAMEBUFFER]=ge),k===o.FRAMEBUFFER&&(x[o.DRAW_FRAMEBUFFER]=ge),!0):!1}function Te(k,ge){let ie=T,be=!1;if(k){ie=M.get(ge),ie===void 0&&(ie=[],M.set(ge,ie));const Ae=k.textures;if(ie.length!==Ae.length||ie[0]!==o.COLOR_ATTACHMENT0){for(let Re=0,Ke=Ae.length;Re<Ke;Re++)ie[Re]=o.COLOR_ATTACHMENT0+Re;ie.length=Ae.length,be=!0}}else ie[0]!==o.BACK&&(ie[0]=o.BACK,be=!0);be&&o.drawBuffers(ie)}function ze(k){return D!==k?(o.useProgram(k),D=k,!0):!1}const at={[ho]:o.FUNC_ADD,[jb]:o.FUNC_SUBTRACT,[Yb]:o.FUNC_REVERSE_SUBTRACT};at[Zb]=o.MIN,at[Kb]=o.MAX;const ft={[Qb]:o.ZERO,[Jb]:o.ONE,[$b]:o.SRC_COLOR,[kS]:o.SRC_ALPHA,[sT]:o.SRC_ALPHA_SATURATE,[iT]:o.DST_COLOR,[tT]:o.DST_ALPHA,[eT]:o.ONE_MINUS_SRC_COLOR,[XS]:o.ONE_MINUS_SRC_ALPHA,[aT]:o.ONE_MINUS_DST_COLOR,[nT]:o.ONE_MINUS_DST_ALPHA,[rT]:o.CONSTANT_COLOR,[oT]:o.ONE_MINUS_CONSTANT_COLOR,[lT]:o.CONSTANT_ALPHA,[cT]:o.ONE_MINUS_CONSTANT_ALPHA};function Qt(k,ge,ie,be,Ae,Re,Ke,tt,we,qe){if(k===mo){b===!0&&(Le(o.BLEND),b=!1);return}if(b===!1&&(Me(o.BLEND),b=!0),k!==Wb){if(k!==E||qe!==z){if((N!==ho||F!==ho)&&(o.blendEquation(o.FUNC_ADD),N=ho,F=ho),qe)switch(k){case Cl:o.blendFuncSeparate(o.ONE,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Bx:o.blendFunc(o.ONE,o.ONE);break;case zx:o.blendFuncSeparate(o.ZERO,o.ONE_MINUS_SRC_COLOR,o.ZERO,o.ONE);break;case Fx:o.blendFuncSeparate(o.DST_COLOR,o.ONE_MINUS_SRC_ALPHA,o.ZERO,o.ONE);break;default:It("WebGLState: Invalid blending: ",k);break}else switch(k){case Cl:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE_MINUS_SRC_ALPHA,o.ONE,o.ONE_MINUS_SRC_ALPHA);break;case Bx:o.blendFuncSeparate(o.SRC_ALPHA,o.ONE,o.ONE,o.ONE);break;case zx:It("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fx:It("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:It("WebGLState: Invalid blending: ",k);break}I=null,L=null,O=null,m=null,A.set(0,0,0),B=0,E=k,z=qe}return}Ae=Ae||ge,Re=Re||ie,Ke=Ke||be,(ge!==N||Ae!==F)&&(o.blendEquationSeparate(at[ge],at[Ae]),N=ge,F=Ae),(ie!==I||be!==L||Re!==O||Ke!==m)&&(o.blendFuncSeparate(ft[ie],ft[be],ft[Re],ft[Ke]),I=ie,L=be,O=Re,m=Ke),(tt.equals(A)===!1||we!==B)&&(o.blendColor(tt.r,tt.g,tt.b,we),A.copy(tt),B=we),E=k,z=!1}function Ut(k,ge){k.side===Oa?Le(o.CULL_FACE):Me(o.CULL_FACE);let ie=k.side===li;ge&&(ie=!ie),wt(ie),k.blending===Cl&&k.transparent===!1?Qt(mo):Qt(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),d.setFunc(k.depthFunc),d.setTest(k.depthTest),d.setMask(k.depthWrite),u.setMask(k.colorWrite);const be=k.stencilWrite;h.setTest(be),be&&(h.setMask(k.stencilWriteMask),h.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),h.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),$t(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Me(o.SAMPLE_ALPHA_TO_COVERAGE):Le(o.SAMPLE_ALPHA_TO_COVERAGE)}function wt(k){H!==k&&(k?o.frontFace(o.CW):o.frontFace(o.CCW),H=k)}function nt(k){k!==kb?(Me(o.CULL_FACE),k!==X&&(k===Ix?o.cullFace(o.BACK):k===Xb?o.cullFace(o.FRONT):o.cullFace(o.FRONT_AND_BACK))):Le(o.CULL_FACE),X=k}function an(k){k!==K&&(Y&&o.lineWidth(k),K=k)}function $t(k,ge,ie){k?(Me(o.POLYGON_OFFSET_FILL),(G!==ge||te!==ie)&&(G=ge,te=ie,d.getReversed()&&(ge=-ge,ie=-ie),o.polygonOffset(ge,ie))):Le(o.POLYGON_OFFSET_FILL)}function jt(k){k?Me(o.SCISSOR_TEST):Le(o.SCISSOR_TEST)}function vn(k){k===void 0&&(k=o.TEXTURE0+Z-1),fe!==k&&(o.activeTexture(k),fe=k)}function hn(k,ge,ie){ie===void 0&&(fe===null?ie=o.TEXTURE0+Z-1:ie=fe);let be=Ee[ie];be===void 0&&(be={type:void 0,texture:void 0},Ee[ie]=be),(be.type!==k||be.texture!==ge)&&(fe!==ie&&(o.activeTexture(ie),fe=ie),o.bindTexture(k,ge||ye[k]),be.type=k,be.texture=ge)}function q(){const k=Ee[fe];k!==void 0&&k.type!==void 0&&(o.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function xn(){try{o.compressedTexImage2D(...arguments)}catch(k){It("WebGLState:",k)}}function Pt(){try{o.compressedTexImage3D(...arguments)}catch(k){It("WebGLState:",k)}}function Ot(){try{o.texSubImage2D(...arguments)}catch(k){It("WebGLState:",k)}}function Pe(){try{o.texSubImage3D(...arguments)}catch(k){It("WebGLState:",k)}}function Bt(){try{o.compressedTexSubImage2D(...arguments)}catch(k){It("WebGLState:",k)}}function Qe(){try{o.compressedTexSubImage3D(...arguments)}catch(k){It("WebGLState:",k)}}function it(){try{o.texStorage2D(...arguments)}catch(k){It("WebGLState:",k)}}function P(){try{o.texStorage3D(...arguments)}catch(k){It("WebGLState:",k)}}function R(){try{o.texImage2D(...arguments)}catch(k){It("WebGLState:",k)}}function ne(){try{o.texImage3D(...arguments)}catch(k){It("WebGLState:",k)}}function Ce(k){return v[k]!==void 0?v[k]:o.getParameter(k)}function _e(k,ge){v[k]!==ge&&(o.pixelStorei(k,ge),v[k]=ge)}function De(k){U.equals(k)===!1&&(o.scissor(k.x,k.y,k.z,k.w),U.copy(k))}function Ie(k){ee.equals(k)===!1&&(o.viewport(k.x,k.y,k.z,k.w),ee.copy(k))}function pe(k,ge){let ie=g.get(ge);ie===void 0&&(ie=new WeakMap,g.set(ge,ie));let be=ie.get(k);be===void 0&&(be=o.getUniformBlockIndex(ge,k.name),o.uniformBlockBinding(ge,be,be),ie.set(k,be))}function me(k,ge,ie){const Ae=g.get(ge).get(k);p[Ae]!==ie&&(o.bindBufferBase(o.UNIFORM_BUFFER,Ae,ie),p[Ae]=ie)}function Ne(){o.disable(o.BLEND),o.disable(o.CULL_FACE),o.disable(o.DEPTH_TEST),o.disable(o.POLYGON_OFFSET_FILL),o.disable(o.SCISSOR_TEST),o.disable(o.STENCIL_TEST),o.disable(o.SAMPLE_ALPHA_TO_COVERAGE),o.blendEquation(o.FUNC_ADD),o.blendFunc(o.ONE,o.ZERO),o.blendFuncSeparate(o.ONE,o.ZERO,o.ONE,o.ZERO),o.blendColor(0,0,0,0),o.colorMask(!0,!0,!0,!0),o.clearColor(0,0,0,0),o.depthMask(!0),o.depthFunc(o.LESS),d.setReversed(!1),o.clearDepth(1),o.stencilMask(4294967295),o.stencilFunc(o.ALWAYS,0,4294967295),o.stencilOp(o.KEEP,o.KEEP,o.KEEP),o.clearStencil(0),o.cullFace(o.BACK),o.frontFace(o.CCW),o.polygonOffset(0,0),o.activeTexture(o.TEXTURE0),o.bindFramebuffer(o.FRAMEBUFFER,null),o.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),o.bindFramebuffer(o.READ_FRAMEBUFFER,null),o.useProgram(null),o.lineWidth(1),o.scissor(0,0,o.canvas.width,o.canvas.height),o.viewport(0,0,o.canvas.width,o.canvas.height),o.pixelStorei(o.PACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_ALIGNMENT,4),o.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,!1),o.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),o.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,o.BROWSER_DEFAULT_WEBGL),o.pixelStorei(o.PACK_ROW_LENGTH,0),o.pixelStorei(o.PACK_SKIP_PIXELS,0),o.pixelStorei(o.PACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_ROW_LENGTH,0),o.pixelStorei(o.UNPACK_IMAGE_HEIGHT,0),o.pixelStorei(o.UNPACK_SKIP_PIXELS,0),o.pixelStorei(o.UNPACK_SKIP_ROWS,0),o.pixelStorei(o.UNPACK_SKIP_IMAGES,0),S={},v={},fe=null,Ee={},x={},p={},M=new WeakMap,T=[],D=null,b=!1,E=null,N=null,I=null,L=null,F=null,O=null,m=null,A=new Mt(0,0,0),B=0,z=!1,H=null,X=null,K=null,G=null,te=null,U.set(0,0,o.canvas.width,o.canvas.height),ee.set(0,0,o.canvas.width,o.canvas.height),u.reset(),d.reset(),h.reset()}return{buffers:{color:u,depth:d,stencil:h},enable:Me,disable:Le,bindFramebuffer:Je,drawBuffers:Te,useProgram:ze,setBlending:Qt,setMaterial:Ut,setFlipSided:wt,setCullFace:nt,setLineWidth:an,setPolygonOffset:$t,setScissorTest:jt,activeTexture:vn,bindTexture:hn,unbindTexture:q,compressedTexImage2D:xn,compressedTexImage3D:Pt,texImage2D:R,texImage3D:ne,pixelStorei:_e,getParameter:Ce,updateUBOMapping:pe,uniformBlockBinding:me,texStorage2D:it,texStorage3D:P,texSubImage2D:Ot,texSubImage3D:Pe,compressedTexSubImage2D:Bt,compressedTexSubImage3D:Qe,scissor:De,viewport:Ie,reset:Ne}}function ew(o,t,i,s,l,u,d){const h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,p=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),g=new Et,S=new WeakMap,v=new Set;let x;const M=new WeakMap,T=new Set,D=new FinalizationRegistry(P=>T.delete(P));let b=!1;try{b=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function E(P,R){return b?new OffscreenCanvas(P,R):Ul("canvas")}function N(P,R,ne){let Ce=1;const _e=it(P);if((_e.width>ne||_e.height>ne)&&(Ce=ne/Math.max(_e.width,_e.height)),Ce<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const De=Math.floor(Ce*_e.width),Ie=Math.floor(Ce*_e.height);x===void 0&&(x=E(De,Ie));const pe=R?E(De,Ie):x;return pe.width=De,pe.height=Ie,pe.getContext("2d").drawImage(P,0,0,De,Ie),lt("WebGLRenderer: Texture has been resized from ("+_e.width+"x"+_e.height+") to ("+De+"x"+Ie+")."),pe}else return"data"in P&&lt("WebGLRenderer: Image in DataTexture is too big ("+_e.width+"x"+_e.height+")."),P;return P}function I(P){return P.generateMipmaps}function L(P){o.generateMipmap(P)}function F(P){return P.isWebGLCubeRenderTarget?o.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?o.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?o.TEXTURE_2D_ARRAY:o.TEXTURE_2D}function O(P,R,ne,Ce,_e,De=!1){if(P!==null){if(o[P]!==void 0)return o[P];lt("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let Ie;Ce&&(Ie=t.get("EXT_texture_norm16"),Ie||lt("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let pe=R;if(R===o.RED&&(ne===o.FLOAT&&(pe=o.R32F),ne===o.HALF_FLOAT&&(pe=o.R16F),ne===o.UNSIGNED_BYTE&&(pe=o.R8),ne===o.UNSIGNED_SHORT&&Ie&&(pe=Ie.R16_EXT),ne===o.SHORT&&Ie&&(pe=Ie.R16_SNORM_EXT)),R===o.RED_INTEGER&&(ne===o.UNSIGNED_BYTE&&(pe=o.R8UI),ne===o.UNSIGNED_SHORT&&(pe=o.R16UI),ne===o.UNSIGNED_INT&&(pe=o.R32UI),ne===o.BYTE&&(pe=o.R8I),ne===o.SHORT&&(pe=o.R16I),ne===o.INT&&(pe=o.R32I)),R===o.RG&&(ne===o.FLOAT&&(pe=o.RG32F),ne===o.HALF_FLOAT&&(pe=o.RG16F),ne===o.UNSIGNED_BYTE&&(pe=o.RG8),ne===o.UNSIGNED_SHORT&&Ie&&(pe=Ie.RG16_EXT),ne===o.SHORT&&Ie&&(pe=Ie.RG16_SNORM_EXT)),R===o.RG_INTEGER&&(ne===o.UNSIGNED_BYTE&&(pe=o.RG8UI),ne===o.UNSIGNED_SHORT&&(pe=o.RG16UI),ne===o.UNSIGNED_INT&&(pe=o.RG32UI),ne===o.BYTE&&(pe=o.RG8I),ne===o.SHORT&&(pe=o.RG16I),ne===o.INT&&(pe=o.RG32I)),R===o.RGB_INTEGER&&(ne===o.UNSIGNED_BYTE&&(pe=o.RGB8UI),ne===o.UNSIGNED_SHORT&&(pe=o.RGB16UI),ne===o.UNSIGNED_INT&&(pe=o.RGB32UI),ne===o.BYTE&&(pe=o.RGB8I),ne===o.SHORT&&(pe=o.RGB16I),ne===o.INT&&(pe=o.RGB32I)),R===o.RGBA_INTEGER&&(ne===o.UNSIGNED_BYTE&&(pe=o.RGBA8UI),ne===o.UNSIGNED_SHORT&&(pe=o.RGBA16UI),ne===o.UNSIGNED_INT&&(pe=o.RGBA32UI),ne===o.BYTE&&(pe=o.RGBA8I),ne===o.SHORT&&(pe=o.RGBA16I),ne===o.INT&&(pe=o.RGBA32I)),R===o.RGB&&(ne===o.UNSIGNED_SHORT&&Ie&&(pe=Ie.RGB16_EXT),ne===o.SHORT&&Ie&&(pe=Ie.RGB16_SNORM_EXT),ne===o.UNSIGNED_INT_5_9_9_9_REV&&(pe=o.RGB9_E5),ne===o.UNSIGNED_INT_10F_11F_11F_REV&&(pe=o.R11F_G11F_B10F)),R===o.RGBA){const me=De?Fu:Ct.getTransfer(_e);ne===o.FLOAT&&(pe=o.RGBA32F),ne===o.HALF_FLOAT&&(pe=o.RGBA16F),ne===o.UNSIGNED_BYTE&&(pe=me===Wt?o.SRGB8_ALPHA8:o.RGBA8),ne===o.UNSIGNED_SHORT&&Ie&&(pe=Ie.RGBA16_EXT),ne===o.SHORT&&Ie&&(pe=Ie.RGBA16_SNORM_EXT),ne===o.UNSIGNED_SHORT_4_4_4_4&&(pe=o.RGBA4),ne===o.UNSIGNED_SHORT_5_5_5_1&&(pe=o.RGB5_A1)}return(pe===o.R16F||pe===o.R32F||pe===o.RG16F||pe===o.RG32F||pe===o.RGBA16F||pe===o.RGBA32F)&&t.get("EXT_color_buffer_float"),pe}function m(P,R){let ne;return P?R===null||R===fa||R===xo?ne=o.DEPTH24_STENCIL8:R===la?ne=o.DEPTH32F_STENCIL8:R===Dl&&(ne=o.DEPTH24_STENCIL8,lt("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):R===null||R===fa||R===xo?ne=o.DEPTH_COMPONENT24:R===la?ne=o.DEPTH_COMPONENT32F:R===Dl&&(ne=o.DEPTH_COMPONENT16),ne}function A(P,R){return I(P)===!0||P.isFramebufferTexture&&P.minFilter!==Gn&&P.minFilter!==oi?Math.log2(Math.max(R.width,R.height))+1:P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?R.mipmaps.length:1}function B(P){const R=new WeakRef(P);s.get(P).__ref=R,T.add(R),D.register(P,R,R)}function z(P){const R=s.get(P).__ref;R!==void 0&&(T.delete(R),D.unregister(R))}function H(P){K(P.target)}function X(P){G(P.target)}function K(P){P.removeEventListener("dispose",H),z(P),Z(P),P.isVideoTexture&&S.delete(P),P.isHTMLTexture&&v.delete(P)}function G(P){P.removeEventListener("dispose",X),z(P),he(P)}function te(){for(const P of T){const R=P.deref();R!==void 0&&(R.isRenderTarget===!0?G(R):K(R))}T.clear(),v.clear()}function Z(P){const R=s.get(P);if(R.__webglInit===void 0)return;const ne=P.source,Ce=M.get(ne);if(Ce){const _e=Ce[R.__cacheKey];_e.usedTimes--,_e.usedTimes===0&&Y(P),Object.keys(Ce).length===0&&M.delete(ne)}s.remove(P)}function Y(P){const R=s.get(P);o.deleteTexture(R.__webglTexture);const ne=P.source,Ce=M.get(ne);delete Ce[R.__cacheKey],d.memory.textures--}function he(P){const R=s.get(P);R.__depthDisposeCallback&&R.__depthDisposeCallback();const ne=P.depthTexture;if(ne&&ne.renderTarget===P&&K(ne),P.isWebGLCubeRenderTarget)for(let _e=0;_e<6;_e++){if(Array.isArray(R.__webglFramebuffer[_e]))for(let De=0;De<R.__webglFramebuffer[_e].length;De++)o.deleteFramebuffer(R.__webglFramebuffer[_e][De]);else o.deleteFramebuffer(R.__webglFramebuffer[_e]);R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer[_e])}else{if(Array.isArray(R.__webglFramebuffer))for(let _e=0;_e<R.__webglFramebuffer.length;_e++)o.deleteFramebuffer(R.__webglFramebuffer[_e]);else o.deleteFramebuffer(R.__webglFramebuffer);if(R.__webglDepthbuffer&&o.deleteRenderbuffer(R.__webglDepthbuffer),R.__webglMultisampledFramebuffer&&o.deleteFramebuffer(R.__webglMultisampledFramebuffer),R.__webglColorRenderbuffer)for(let _e=0;_e<R.__webglColorRenderbuffer.length;_e++)R.__webglColorRenderbuffer[_e]&&o.deleteRenderbuffer(R.__webglColorRenderbuffer[_e]);R.__webglDepthRenderbuffer&&o.deleteRenderbuffer(R.__webglDepthRenderbuffer)}const Ce=P.textures;for(let _e=0,De=Ce.length;_e<De;_e++){const Ie=s.get(Ce[_e]);Ie.__webglTexture&&(o.deleteTexture(Ie.__webglTexture),d.memory.textures--),s.remove(Ce[_e])}s.remove(P)}let re=0;function fe(){re=0}function Ee(){return re}function Ve(P){re=P}function $e(){const P=re;return P>=l.maxTextures&&lt("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+l.maxTextures),re+=1,P}function U(P){const R=[];return R.push(P.wrapS),R.push(P.wrapT),R.push(P.wrapR||0),R.push(P.magFilter),R.push(P.minFilter),R.push(P.anisotropy),R.push(P.internalFormat),R.push(P.format),R.push(P.type),R.push(P.generateMipmaps),R.push(P.mipmapsAutoUpdate),R.push(P.premultiplyAlpha),R.push(P.flipY),R.push(P.unpackAlignment),R.push(P.colorSpace),R.join()}function ee(P,R){const ne=s.get(P);if(P.isVideoTexture&&Bt(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&ne.__version!==P.version){const Ce=P.image;if(Ce===null)lt("WebGLRenderer: Texture marked for update but no image data found.");else if(Ce.complete===!1)lt("WebGLRenderer: Texture marked for update but image is incomplete");else{Ut(ne,P,R);return}}else P.isExternalTexture&&(ne.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D,ne.__webglTexture,o.TEXTURE0+R)}function ve(P,R){const ne=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ne.__version!==P.version){Ut(ne,P,R);return}else P.isExternalTexture&&(ne.__webglTexture=P.sourceTexture?P.sourceTexture:null);i.bindTexture(o.TEXTURE_2D_ARRAY,ne.__webglTexture,o.TEXTURE0+R)}function ye(P,R){const ne=s.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&ne.__version!==P.version){Ut(ne,P,R);return}i.bindTexture(o.TEXTURE_3D,ne.__webglTexture,o.TEXTURE0+R)}function Me(P,R){const ne=s.get(P);if(P.version>0&&ne.__version!==P.version){wt(ne,P,R);return}i.bindTexture(o.TEXTURE_CUBE_MAP,ne.__webglTexture,o.TEXTURE0+R)}const Le={[Ip]:o.REPEAT,[Ia]:o.CLAMP_TO_EDGE,[Bp]:o.MIRRORED_REPEAT},Je={[Gn]:o.NEAREST,[dT]:o.NEAREST_MIPMAP_NEAREST,[ou]:o.NEAREST_MIPMAP_LINEAR,[oi]:o.LINEAR,[Zh]:o.LINEAR_MIPMAP_NEAREST,[Es]:o.LINEAR_MIPMAP_LINEAR},Te={[gT]:o.NEVER,[ly]:o.ALWAYS,[vT]:o.LESS,[ry]:o.LEQUAL,[_T]:o.EQUAL,[oy]:o.GEQUAL,[xT]:o.GREATER,[ST]:o.NOTEQUAL};function ze(P,R){if(R.type===la&&t.has("OES_texture_float_linear")===!1&&(R.magFilter===oi||R.magFilter===Zh||R.magFilter===ou||R.magFilter===Es||R.minFilter===oi||R.minFilter===Zh||R.minFilter===ou||R.minFilter===Es)&&lt("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),o.texParameteri(P,o.TEXTURE_WRAP_S,Le[R.wrapS]),o.texParameteri(P,o.TEXTURE_WRAP_T,Le[R.wrapT]),(P===o.TEXTURE_3D||P===o.TEXTURE_2D_ARRAY)&&o.texParameteri(P,o.TEXTURE_WRAP_R,Le[R.wrapR]),o.texParameteri(P,o.TEXTURE_MAG_FILTER,Je[R.magFilter]),o.texParameteri(P,o.TEXTURE_MIN_FILTER,Je[R.minFilter]),R.compareFunction&&(o.texParameteri(P,o.TEXTURE_COMPARE_MODE,o.COMPARE_REF_TO_TEXTURE),o.texParameteri(P,o.TEXTURE_COMPARE_FUNC,Te[R.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(R.magFilter===Gn||R.minFilter!==ou&&R.minFilter!==Es||R.type===la&&t.has("OES_texture_float_linear")===!1)return;if(R.anisotropy>1||s.get(R).__currentAnisotropy){const ne=t.get("EXT_texture_filter_anisotropic");o.texParameterf(P,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(R.anisotropy,l.getMaxAnisotropy())),s.get(R).__currentAnisotropy=R.anisotropy}}}function at(P,R){let ne=!1;P.__webglInit===void 0&&(P.__webglInit=!0,R.addEventListener("dispose",H),B(R));const Ce=R.source;let _e=M.get(Ce);_e===void 0&&(_e={},M.set(Ce,_e));const De=U(R);if(De!==P.__cacheKey){_e[De]===void 0&&(_e[De]={texture:o.createTexture(),usedTimes:0},d.memory.textures++,ne=!0),_e[De].usedTimes++;const Ie=_e[P.__cacheKey];Ie!==void 0&&(_e[P.__cacheKey].usedTimes--,Ie.usedTimes===0&&Y(R)),P.__cacheKey=De,P.__webglTexture=_e[De].texture}return ne}function ft(P,R,ne){return Math.floor(Math.floor(P/ne)/R)}function Qt(P,R,ne,Ce){const De=P.updateRanges;if(De.length===0)i.texSubImage2D(o.TEXTURE_2D,0,0,0,R.width,R.height,ne,Ce,R.data);else{De.sort((k,ge)=>k.start-ge.start);let Ie=0;for(let k=1;k<De.length;k++){const ge=De[Ie],ie=De[k],be=ge.start+ge.count,Ae=ft(ie.start,R.width,4),Re=ft(ge.start,R.width,4);ie.start<=be+1&&Ae===Re&&ft(ie.start+ie.count-1,R.width,4)===Ae?ge.count=Math.max(ge.count,ie.start+ie.count-ge.start):(++Ie,De[Ie]=ie)}De.length=Ie+1;const pe=i.getParameter(o.UNPACK_ROW_LENGTH),me=i.getParameter(o.UNPACK_SKIP_PIXELS),Ne=i.getParameter(o.UNPACK_SKIP_ROWS);i.pixelStorei(o.UNPACK_ROW_LENGTH,R.width);for(let k=0,ge=De.length;k<ge;k++){const ie=De[k],be=Math.floor(ie.start/4),Ae=Math.ceil(ie.count/4),Re=be%R.width,Ke=Math.floor(be/R.width),tt=Ae,we=1;i.pixelStorei(o.UNPACK_SKIP_PIXELS,Re),i.pixelStorei(o.UNPACK_SKIP_ROWS,Ke),i.texSubImage2D(o.TEXTURE_2D,0,Re,Ke,tt,we,ne,Ce,R.data)}P.clearUpdateRanges(),i.pixelStorei(o.UNPACK_ROW_LENGTH,pe),i.pixelStorei(o.UNPACK_SKIP_PIXELS,me),i.pixelStorei(o.UNPACK_SKIP_ROWS,Ne)}}function Ut(P,R,ne){let Ce=o.TEXTURE_2D;(R.isDataArrayTexture||R.isCompressedArrayTexture)&&(Ce=o.TEXTURE_2D_ARRAY),R.isData3DTexture&&(Ce=o.TEXTURE_3D);const _e=at(P,R),De=R.source;i.bindTexture(Ce,P.__webglTexture,o.TEXTURE0+ne);const Ie=s.get(De);if(De.version!==Ie.__version||_e===!0){if(i.activeTexture(o.TEXTURE0+ne),(typeof ImageBitmap<"u"&&R.image instanceof ImageBitmap)===!1){const we=Ct.getPrimaries(Ct.workingColorSpace),qe=R.colorSpace===Ms?null:Ct.getPrimaries(R.colorSpace),dt=R.colorSpace===Ms||we===qe?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt)}i.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment);let me=N(R.image,!1,l.maxTextureSize);me=Qe(R,me);const Ne=u.convert(R.format,R.colorSpace),k=u.convert(R.type);let ge=O(R.internalFormat,Ne,k,R.normalized,R.colorSpace,R.isVideoTexture);ze(Ce,R);let ie;const be=R.mipmaps,Ae=R.isVideoTexture!==!0,Re=Ie.__version===void 0||_e===!0,Ke=De.dataReady,tt=A(R,me);if(R.isDepthTexture)ge=m(R.format===bs,R.type),Re&&(Ae?i.texStorage2D(o.TEXTURE_2D,1,ge,me.width,me.height):i.texImage2D(o.TEXTURE_2D,0,ge,me.width,me.height,0,Ne,k,null));else if(R.isDataTexture)if(be.length>0){Ae&&Re&&i.texStorage2D(o.TEXTURE_2D,tt,ge,be[0].width,be[0].height);for(let we=0,qe=be.length;we<qe;we++)ie=be[we],Ae?Ke&&i.texSubImage2D(o.TEXTURE_2D,we,0,0,ie.width,ie.height,Ne,k,ie.data):i.texImage2D(o.TEXTURE_2D,we,ge,ie.width,ie.height,0,Ne,k,ie.data);R.generateMipmaps=!1}else Ae?(Re&&i.texStorage2D(o.TEXTURE_2D,tt,ge,me.width,me.height),Ke&&Qt(R,me,Ne,k)):i.texImage2D(o.TEXTURE_2D,0,ge,me.width,me.height,0,Ne,k,me.data);else if(R.isCompressedTexture)if(R.isCompressedArrayTexture){Ae&&Re&&i.texStorage3D(o.TEXTURE_2D_ARRAY,tt,ge,be[0].width,be[0].height,me.depth);for(let we=0,qe=be.length;we<qe;we++)if(ie=be[we],R.format!==ca)if(Ne!==null)if(Ae){if(Ke)if(R.layerUpdates.size>0){const dt=hS(ie.width,ie.height,R.format,R.type);for(const Ge of R.layerUpdates){const zt=ie.data.subarray(Ge*dt/ie.data.BYTES_PER_ELEMENT,(Ge+1)*dt/ie.data.BYTES_PER_ELEMENT);i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,we,0,0,Ge,ie.width,ie.height,1,Ne,zt)}}else i.compressedTexSubImage3D(o.TEXTURE_2D_ARRAY,we,0,0,0,ie.width,ie.height,me.depth,Ne,ie.data)}else i.compressedTexImage3D(o.TEXTURE_2D_ARRAY,we,ge,ie.width,ie.height,me.depth,0,ie.data,0,0);else lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Ke&&i.texSubImage3D(o.TEXTURE_2D_ARRAY,we,0,0,0,ie.width,ie.height,me.depth,Ne,k,ie.data):i.texImage3D(o.TEXTURE_2D_ARRAY,we,ge,ie.width,ie.height,me.depth,0,Ne,k,ie.data);R.layerUpdates.size>0&&R.clearLayerUpdates()}else{Ae&&Re&&i.texStorage2D(o.TEXTURE_2D,tt,ge,be[0].width,be[0].height);for(let we=0,qe=be.length;we<qe;we++)ie=be[we],R.format!==ca?Ne!==null?Ae?Ke&&i.compressedTexSubImage2D(o.TEXTURE_2D,we,0,0,ie.width,ie.height,Ne,ie.data):i.compressedTexImage2D(o.TEXTURE_2D,we,ge,ie.width,ie.height,0,ie.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Ke&&i.texSubImage2D(o.TEXTURE_2D,we,0,0,ie.width,ie.height,Ne,k,ie.data):i.texImage2D(o.TEXTURE_2D,we,ge,ie.width,ie.height,0,Ne,k,ie.data)}else if(R.isDataArrayTexture)if(Ae){if(Re&&i.texStorage3D(o.TEXTURE_2D_ARRAY,tt,ge,me.width,me.height,me.depth),Ke)if(R.layerUpdates.size>0){const we=hS(me.width,me.height,R.format,R.type);for(const qe of R.layerUpdates){const dt=me.data.subarray(qe*we/me.data.BYTES_PER_ELEMENT,(qe+1)*we/me.data.BYTES_PER_ELEMENT);i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,qe,me.width,me.height,1,Ne,k,dt)}R.clearLayerUpdates()}else i.texSubImage3D(o.TEXTURE_2D_ARRAY,0,0,0,0,me.width,me.height,me.depth,Ne,k,me.data)}else i.texImage3D(o.TEXTURE_2D_ARRAY,0,ge,me.width,me.height,me.depth,0,Ne,k,me.data);else if(R.isData3DTexture)Ae?(Re&&i.texStorage3D(o.TEXTURE_3D,tt,ge,me.width,me.height,me.depth),Ke&&i.texSubImage3D(o.TEXTURE_3D,0,0,0,0,me.width,me.height,me.depth,Ne,k,me.data)):i.texImage3D(o.TEXTURE_3D,0,ge,me.width,me.height,me.depth,0,Ne,k,me.data);else if(R.isFramebufferTexture){if(Re)if(Ae)i.texStorage2D(o.TEXTURE_2D,tt,ge,me.width,me.height);else{let we=me.width,qe=me.height;for(let dt=0;dt<tt;dt++)i.texImage2D(o.TEXTURE_2D,dt,ge,we,qe,0,Ne,k,null),we>>=1,qe>>=1}}else if(R.isHTMLTexture){if("texElementImage2D"in o){const we=o.canvas;if(we.hasAttribute("layoutsubtree")||we.setAttribute("layoutsubtree","true"),me.parentNode!==we){we.appendChild(me),v.add(R),we.onpaint=qe=>{const dt=qe.changedElements;for(const Ge of v)dt.includes(Ge.image)&&(Ge.needsUpdate=!0)},we.requestPaint();return}if(o.texElementImage2D.length===3)o.texElementImage2D(o.TEXTURE_2D,o.RGBA8,me);else{const dt=o.RGBA,Ge=o.RGBA,zt=o.UNSIGNED_BYTE;o.texElementImage2D(o.TEXTURE_2D,0,dt,Ge,zt,me)}o.texParameteri(o.TEXTURE_2D,o.TEXTURE_MIN_FILTER,o.LINEAR),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_S,o.CLAMP_TO_EDGE),o.texParameteri(o.TEXTURE_2D,o.TEXTURE_WRAP_T,o.CLAMP_TO_EDGE)}}else if(be.length>0){if(Ae&&Re){const we=it(be[0]);i.texStorage2D(o.TEXTURE_2D,tt,ge,we.width,we.height)}for(let we=0,qe=be.length;we<qe;we++)ie=be[we],Ae?Ke&&i.texSubImage2D(o.TEXTURE_2D,we,0,0,Ne,k,ie):i.texImage2D(o.TEXTURE_2D,we,ge,Ne,k,ie);R.generateMipmaps=!1}else if(Ae){if(Re){const we=it(me);i.texStorage2D(o.TEXTURE_2D,tt,ge,we.width,we.height)}Ke&&i.texSubImage2D(o.TEXTURE_2D,0,0,0,Ne,k,me)}else i.texImage2D(o.TEXTURE_2D,0,ge,Ne,k,me);I(R)&&R.mipmapsAutoUpdate===!0&&L(Ce),Ie.__version=De.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function wt(P,R,ne){if(R.image.length!==6)return;const Ce=at(P,R),_e=R.source;i.bindTexture(o.TEXTURE_CUBE_MAP,P.__webglTexture,o.TEXTURE0+ne);const De=s.get(_e);if(_e.version!==De.__version||Ce===!0){i.activeTexture(o.TEXTURE0+ne);const Ie=Ct.getPrimaries(Ct.workingColorSpace),pe=R.colorSpace===Ms?null:Ct.getPrimaries(R.colorSpace),me=R.colorSpace===Ms||Ie===pe?o.NONE:o.BROWSER_DEFAULT_WEBGL;i.pixelStorei(o.UNPACK_FLIP_Y_WEBGL,R.flipY),i.pixelStorei(o.UNPACK_PREMULTIPLY_ALPHA_WEBGL,R.premultiplyAlpha),i.pixelStorei(o.UNPACK_ALIGNMENT,R.unpackAlignment),i.pixelStorei(o.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const Ne=R.isCompressedTexture||R.image[0].isCompressedTexture,k=R.image[0]&&R.image[0].isDataTexture,ge=[];for(let Ge=0;Ge<6;Ge++)!Ne&&!k?ge[Ge]=N(R.image[Ge],!0,l.maxCubemapSize):ge[Ge]=k?R.image[Ge].image:R.image[Ge],ge[Ge]=Qe(R,ge[Ge]);const ie=ge[0],be=u.convert(R.format,R.colorSpace),Ae=u.convert(R.type);let Re=O(R.internalFormat,be,Ae,R.normalized,R.colorSpace);const Ke=R.isVideoTexture!==!0,tt=De.__version===void 0||Ce===!0,we=_e.dataReady;let qe=A(R,ie);ze(o.TEXTURE_CUBE_MAP,R);let dt;if(R.isDepthTexture){if(Re=m(R.format===bs,R.type),tt)if(Ke)i.texStorage2D(o.TEXTURE_CUBE_MAP,1,Re,ie.width,ie.height);else for(let Ge=0;Ge<6;Ge++)i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Re,ie.width,ie.height,0,be,Ae,null)}else if(Ne){Ke&&tt&&i.texStorage2D(o.TEXTURE_CUBE_MAP,qe,Re,ie.width,ie.height);for(let Ge=0;Ge<6;Ge++){dt=ge[Ge].mipmaps;for(let zt=0;zt<dt.length;zt++){const ln=dt[zt];R.format!==ca?be!==null?Ke?we&&i.compressedTexSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,zt,0,0,ln.width,ln.height,be,ln.data):i.compressedTexImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,zt,Re,ln.width,ln.height,0,ln.data):lt("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ke?we&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,zt,0,0,ln.width,ln.height,be,Ae,ln.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,zt,Re,ln.width,ln.height,0,be,Ae,ln.data)}}}else{if(dt=R.mipmaps,Ke&&tt){dt.length>0&&qe++;const Ge=it(ge[0]);i.texStorage2D(o.TEXTURE_CUBE_MAP,qe,Re,Ge.width,Ge.height)}for(let Ge=0;Ge<6;Ge++)if(k){Ke?we&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,ge[Ge].width,ge[Ge].height,be,Ae,ge[Ge].data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Re,ge[Ge].width,ge[Ge].height,0,be,Ae,ge[Ge].data);for(let zt=0;zt<dt.length;zt++){const ci=dt[zt].image[Ge].image;Ke?we&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,zt+1,0,0,ci.width,ci.height,be,Ae,ci.data):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,zt+1,Re,ci.width,ci.height,0,be,Ae,ci.data)}}else{Ke?we&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,0,0,be,Ae,ge[Ge]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,0,Re,be,Ae,ge[Ge]);for(let zt=0;zt<dt.length;zt++){const ln=dt[zt];Ke?we&&i.texSubImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,zt+1,0,0,be,Ae,ln.image[Ge]):i.texImage2D(o.TEXTURE_CUBE_MAP_POSITIVE_X+Ge,zt+1,Re,be,Ae,ln.image[Ge])}}}I(R)&&R.mipmapsAutoUpdate===!0&&L(o.TEXTURE_CUBE_MAP),De.__version=_e.version,R.onUpdate&&R.onUpdate(R)}P.__version=R.version}function nt(P,R,ne,Ce,_e,De){const Ie=u.convert(ne.format,ne.colorSpace),pe=u.convert(ne.type),me=O(ne.internalFormat,Ie,pe,ne.normalized,ne.colorSpace),Ne=s.get(R),k=s.get(ne);if(k.__renderTarget=R,!Ne.__hasExternalTextures){const ge=Math.max(1,R.width>>De),ie=Math.max(1,R.height>>De);_e===o.TEXTURE_3D||_e===o.TEXTURE_2D_ARRAY?i.texImage3D(_e,De,me,ge,ie,R.depth,0,Ie,pe,null):i.texImage2D(_e,De,me,ge,ie,0,Ie,pe,null)}i.bindFramebuffer(o.FRAMEBUFFER,P),Pe(R)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ce,_e,k.__webglTexture,0,Ot(R)):(_e===o.TEXTURE_2D||_e>=o.TEXTURE_CUBE_MAP_POSITIVE_X&&_e<=o.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&o.framebufferTexture2D(o.FRAMEBUFFER,Ce,_e,k.__webglTexture,De),i.bindFramebuffer(o.FRAMEBUFFER,null)}function an(P,R,ne){if(o.bindRenderbuffer(o.RENDERBUFFER,P),R.depthBuffer){const Ce=R.depthTexture,_e=Ce&&Ce.isDepthTexture?Ce.type:null,De=m(R.stencilBuffer,_e),Ie=R.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;Pe(R)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ot(R),De,R.width,R.height):ne?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ot(R),De,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,De,R.width,R.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,Ie,o.RENDERBUFFER,P)}else{const Ce=R.textures;for(let _e=0;_e<Ce.length;_e++){const De=Ce[_e],Ie=u.convert(De.format,De.colorSpace),pe=u.convert(De.type),me=O(De.internalFormat,Ie,pe,De.normalized,De.colorSpace);Pe(R)?h.renderbufferStorageMultisampleEXT(o.RENDERBUFFER,Ot(R),me,R.width,R.height):ne?o.renderbufferStorageMultisample(o.RENDERBUFFER,Ot(R),me,R.width,R.height):o.renderbufferStorage(o.RENDERBUFFER,me,R.width,R.height)}}o.bindRenderbuffer(o.RENDERBUFFER,null)}function $t(P,R,ne){const Ce=R.isWebGLCubeRenderTarget===!0;if(i.bindFramebuffer(o.FRAMEBUFFER,P),!(R.depthTexture&&R.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const _e=s.get(R.depthTexture);_e.__renderTarget=R;const De=Ce?R.depthTexture.image[0]:R.depthTexture.image;(!_e.__webglTexture||De.width!==R.width||De.height!==R.height)&&(De.width=R.width,De.height=R.height,R.depthTexture.needsUpdate=!0),Ce?Me(R.depthTexture,0):ee(R.depthTexture,0);const Ie=_e.__webglTexture,pe=Ot(R),me=Ce?o.TEXTURE_CUBE_MAP_POSITIVE_X+ne:o.TEXTURE_2D,Ne=R.depthTexture.format===bs?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;if(R.depthTexture.format===Ts)Pe(R)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ne,me,Ie,0,pe):o.framebufferTexture2D(o.FRAMEBUFFER,Ne,me,Ie,0);else if(R.depthTexture.format===bs)Pe(R)?h.framebufferTexture2DMultisampleEXT(o.FRAMEBUFFER,Ne,me,Ie,0,pe):o.framebufferTexture2D(o.FRAMEBUFFER,Ne,me,Ie,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function jt(P){const R=s.get(P),ne=P.isWebGLCubeRenderTarget===!0;if(R.__boundDepthTexture!==P.depthTexture){const Ce=P.depthTexture;if(R.__depthDisposeCallback&&R.__depthDisposeCallback(),Ce){const _e=()=>{delete R.__boundDepthTexture,delete R.__depthDisposeCallback,Ce.removeEventListener("dispose",_e)};Ce.addEventListener("dispose",_e),R.__depthDisposeCallback=_e}R.__boundDepthTexture=Ce}if(P.depthTexture&&!R.__autoAllocateDepthBuffer)if(ne)for(let Ce=0;Ce<6;Ce++)$t(R.__webglFramebuffer[Ce],P,Ce);else P.texture.mipmaps.length>0?$t(R.__webglFramebuffer[0],P,0):$t(R.__webglFramebuffer,P,0);else if(ne){R.__webglDepthbuffer=[];for(let Ce=0;Ce<6;Ce++)if(i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[Ce]),R.__webglDepthbuffer[Ce]===void 0)R.__webglDepthbuffer[Ce]=o.createRenderbuffer(),an(R.__webglDepthbuffer[Ce],P,!1);else{const _e=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,De=R.__webglDepthbuffer[Ce];o.bindRenderbuffer(o.RENDERBUFFER,De),o.framebufferRenderbuffer(o.FRAMEBUFFER,_e,o.RENDERBUFFER,De)}}else if(P.texture.mipmaps.length>0?i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer[0]):i.bindFramebuffer(o.FRAMEBUFFER,R.__webglFramebuffer),R.__webglDepthbuffer===void 0)R.__webglDepthbuffer=o.createRenderbuffer(),an(R.__webglDepthbuffer,P,!1);else{const _e=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,De=R.__webglDepthbuffer;o.bindRenderbuffer(o.RENDERBUFFER,De),o.framebufferRenderbuffer(o.FRAMEBUFFER,_e,o.RENDERBUFFER,De)}i.bindFramebuffer(o.FRAMEBUFFER,null)}function vn(P,R,ne){const Ce=s.get(P);R!==void 0&&nt(Ce.__webglFramebuffer,P,P.texture,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,0),ne!==void 0&&jt(P)}function hn(P){const R=P.texture,ne=s.get(P),Ce=s.get(R);P.addEventListener("dispose",X),B(P);const _e=P.textures,De=P.isWebGLCubeRenderTarget===!0,Ie=_e.length>1;if(Ie||(Ce.__webglTexture===void 0&&(Ce.__webglTexture=o.createTexture()),Ce.__version=R.version,d.memory.textures++),De){ne.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(R.mipmaps.length>0){ne.__webglFramebuffer[pe]=[];for(let me=0;me<R.mipmaps.length;me++)ne.__webglFramebuffer[pe][me]=o.createFramebuffer()}else ne.__webglFramebuffer[pe]=o.createFramebuffer()}else{if(R.mipmaps.length>0){ne.__webglFramebuffer=[];for(let pe=0;pe<R.mipmaps.length;pe++)ne.__webglFramebuffer[pe]=o.createFramebuffer()}else ne.__webglFramebuffer=o.createFramebuffer();if(Ie)for(let pe=0,me=_e.length;pe<me;pe++){const Ne=s.get(_e[pe]);Ne.__webglTexture===void 0&&(Ne.__webglTexture=o.createTexture(),d.memory.textures++)}if(P.samples>0&&Pe(P)===!1){ne.__webglMultisampledFramebuffer=o.createFramebuffer(),ne.__webglColorRenderbuffer=[],i.bindFramebuffer(o.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let pe=0;pe<_e.length;pe++){const me=_e[pe];ne.__webglColorRenderbuffer[pe]=o.createRenderbuffer(),o.bindRenderbuffer(o.RENDERBUFFER,ne.__webglColorRenderbuffer[pe]);const Ne=u.convert(me.format,me.colorSpace),k=u.convert(me.type),ge=O(me.internalFormat,Ne,k,me.normalized,me.colorSpace,P.isXRRenderTarget===!0),ie=Ot(P);o.renderbufferStorageMultisample(o.RENDERBUFFER,ie,ge,P.width,P.height),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+pe,o.RENDERBUFFER,ne.__webglColorRenderbuffer[pe])}o.bindRenderbuffer(o.RENDERBUFFER,null),P.depthBuffer&&(ne.__webglDepthRenderbuffer=o.createRenderbuffer(),an(ne.__webglDepthRenderbuffer,P,!0)),i.bindFramebuffer(o.FRAMEBUFFER,null)}}if(De){i.bindTexture(o.TEXTURE_CUBE_MAP,Ce.__webglTexture),ze(o.TEXTURE_CUBE_MAP,R);for(let pe=0;pe<6;pe++)if(R.mipmaps.length>0)for(let me=0;me<R.mipmaps.length;me++)nt(ne.__webglFramebuffer[pe][me],P,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,me);else nt(ne.__webglFramebuffer[pe],P,R,o.COLOR_ATTACHMENT0,o.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);I(R)?L(o.TEXTURE_CUBE_MAP):R.mipmaps.length>0&&o.texParameteri(o.TEXTURE_CUBE_MAP,o.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),i.unbindTexture()}else if(Ie){for(let pe=0,me=_e.length;pe<me;pe++){const Ne=_e[pe],k=s.get(Ne);let ge=o.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(ge=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(ge,k.__webglTexture),ze(ge,Ne),nt(ne.__webglFramebuffer,P,Ne,o.COLOR_ATTACHMENT0+pe,ge,0),I(Ne)&&L(ge)}i.unbindTexture()}else{let pe=o.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(pe=P.isWebGL3DRenderTarget?o.TEXTURE_3D:o.TEXTURE_2D_ARRAY),i.bindTexture(pe,Ce.__webglTexture),ze(pe,R),R.mipmaps.length>0)for(let me=0;me<R.mipmaps.length;me++)nt(ne.__webglFramebuffer[me],P,R,o.COLOR_ATTACHMENT0,pe,me);else nt(ne.__webglFramebuffer,P,R,o.COLOR_ATTACHMENT0,pe,0);I(R)?L(pe):R.mipmaps.length>0&&o.texParameteri(pe,o.TEXTURE_MAX_LEVEL,R.mipmaps.length-1),i.unbindTexture()}P.depthBuffer&&jt(P)}function q(P){const R=P.textures;for(let ne=0,Ce=R.length;ne<Ce;ne++){const _e=R[ne];if(I(_e)&&_e.mipmapsAutoUpdate===!0){const De=F(P),Ie=s.get(_e).__webglTexture;i.bindTexture(De,Ie),L(De),i.unbindTexture()}}}const xn=[];function Pt(P){if(P.samples>0){if(Pe(P)===!1){const R=P.textures,ne=P.width,Ce=P.height;let _e=o.COLOR_BUFFER_BIT;const De=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT,Ie=s.get(P),pe=R.length>1;if(pe)for(let Ne=0;Ne<R.length;Ne++)i.bindFramebuffer(o.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ne,o.RENDERBUFFER,null),i.bindFramebuffer(o.FRAMEBUFFER,Ie.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ne,o.TEXTURE_2D,null,0);i.bindFramebuffer(o.READ_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),P.texture.mipmaps.length>0?i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer[0]):i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ie.__webglFramebuffer);for(let Ne=0;Ne<R.length;Ne++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(_e|=o.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(_e|=o.STENCIL_BUFFER_BIT)),pe){o.framebufferRenderbuffer(o.READ_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ne]);const k=s.get(R[Ne]).__webglTexture;o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0,o.TEXTURE_2D,k,0)}o.blitFramebuffer(0,0,ne,Ce,0,0,ne,Ce,_e,o.NEAREST),p===!0&&(xn.length=0,xn.push(o.COLOR_ATTACHMENT0+Ne),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&xn.push(De),o.invalidateFramebuffer(o.READ_FRAMEBUFFER,xn))}if(i.bindFramebuffer(o.READ_FRAMEBUFFER,null),i.bindFramebuffer(o.DRAW_FRAMEBUFFER,null),pe)for(let Ne=0;Ne<R.length;Ne++){i.bindFramebuffer(o.FRAMEBUFFER,Ie.__webglMultisampledFramebuffer),o.framebufferRenderbuffer(o.FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ne,o.RENDERBUFFER,Ie.__webglColorRenderbuffer[Ne]);const k=s.get(R[Ne]).__webglTexture;i.bindFramebuffer(o.FRAMEBUFFER,Ie.__webglFramebuffer),o.framebufferTexture2D(o.DRAW_FRAMEBUFFER,o.COLOR_ATTACHMENT0+Ne,o.TEXTURE_2D,k,0)}i.bindFramebuffer(o.DRAW_FRAMEBUFFER,Ie.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&p){const R=P.stencilBuffer?o.DEPTH_STENCIL_ATTACHMENT:o.DEPTH_ATTACHMENT;o.invalidateFramebuffer(o.DRAW_FRAMEBUFFER,[R])}}}function Ot(P){return Math.min(l.maxSamples,P.samples)}function Pe(P){const R=s.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&R.__useRenderToTexture!==!1}function Bt(P){const R=d.render.frame;S.get(P)!==R&&(S.set(P,R),P.update())}function Qe(P,R){const ne=P.colorSpace,Ce=P.format,_e=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||ne!==zu&&ne!==Ms&&(Ct.getTransfer(ne)===Wt?(Ce!==ca||_e!==Si)&&lt("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):It("WebGLTextures: Unsupported texture color space:",ne)),R}function it(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(g.width=P.naturalWidth||P.width,g.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(g.width=P.displayWidth,g.height=P.displayHeight):(g.width=P.width,g.height=P.height),g}this.allocateTextureUnit=$e,this.resetTextureUnits=fe,this.getTextureUnits=Ee,this.setTextureUnits=Ve,this.setTexture2D=ee,this.setTexture2DArray=ve,this.setTexture3D=ye,this.setTextureCube=Me,this.rebindTextures=vn,this.setupRenderTarget=hn,this.updateRenderTargetMipmap=q,this.updateMultisampleRenderTarget=Pt,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=nt,this.useMultisampledRTT=Pe,this.dispose=te}function tw(o,t){function i(s,l=Ms){let u;const d=Ct.getTransfer(l);if(s===Si)return o.UNSIGNED_BYTE;if(s===Tm)return o.UNSIGNED_SHORT_4_4_4_4;if(s===Am)return o.UNSIGNED_SHORT_5_5_5_1;if(s===ty)return o.UNSIGNED_INT_5_9_9_9_REV;if(s===ny)return o.UNSIGNED_INT_10F_11F_11F_REV;if(s===$S)return o.BYTE;if(s===ey)return o.SHORT;if(s===Dl)return o.UNSIGNED_SHORT;if(s===bm)return o.INT;if(s===fa)return o.UNSIGNED_INT;if(s===la)return o.FLOAT;if(s===da)return o.HALF_FLOAT;if(s===iy)return o.ALPHA;if(s===ay)return o.RGB;if(s===ca)return o.RGBA;if(s===Ts)return o.DEPTH_COMPONENT;if(s===bs)return o.DEPTH_STENCIL;if(s===sy)return o.RED;if(s===Rm)return o.RED_INTEGER;if(s===nr)return o.RG;if(s===Cm)return o.RG_INTEGER;if(s===wm)return o.RGBA_INTEGER;if(s===Nu||s===Du||s===Lu||s===Uu)if(d===Wt)if(u=t.get("WEBGL_compressed_texture_s3tc_srgb"),u!==null){if(s===Nu)return u.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(s===Du)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(s===Lu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(s===Uu)return u.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(u=t.get("WEBGL_compressed_texture_s3tc"),u!==null){if(s===Nu)return u.COMPRESSED_RGB_S3TC_DXT1_EXT;if(s===Du)return u.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(s===Lu)return u.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(s===Uu)return u.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(s===zp||s===Fp||s===Hp||s===Gp)if(u=t.get("WEBGL_compressed_texture_pvrtc"),u!==null){if(s===zp)return u.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(s===Fp)return u.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(s===Hp)return u.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(s===Gp)return u.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(s===Vp||s===kp||s===Xp||s===qp||s===Wp||s===Iu||s===jp)if(u=t.get("WEBGL_compressed_texture_etc"),u!==null){if(s===Vp||s===kp)return d===Wt?u.COMPRESSED_SRGB8_ETC2:u.COMPRESSED_RGB8_ETC2;if(s===Xp)return d===Wt?u.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:u.COMPRESSED_RGBA8_ETC2_EAC;if(s===qp)return u.COMPRESSED_R11_EAC;if(s===Wp)return u.COMPRESSED_SIGNED_R11_EAC;if(s===Iu)return u.COMPRESSED_RG11_EAC;if(s===jp)return u.COMPRESSED_SIGNED_RG11_EAC}else return null;if(s===Yp||s===Zp||s===Kp||s===Qp||s===Jp||s===$p||s===em||s===tm||s===nm||s===im||s===am||s===sm||s===rm||s===om)if(u=t.get("WEBGL_compressed_texture_astc"),u!==null){if(s===Yp)return d===Wt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:u.COMPRESSED_RGBA_ASTC_4x4_KHR;if(s===Zp)return d===Wt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:u.COMPRESSED_RGBA_ASTC_5x4_KHR;if(s===Kp)return d===Wt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:u.COMPRESSED_RGBA_ASTC_5x5_KHR;if(s===Qp)return d===Wt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:u.COMPRESSED_RGBA_ASTC_6x5_KHR;if(s===Jp)return d===Wt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:u.COMPRESSED_RGBA_ASTC_6x6_KHR;if(s===$p)return d===Wt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:u.COMPRESSED_RGBA_ASTC_8x5_KHR;if(s===em)return d===Wt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:u.COMPRESSED_RGBA_ASTC_8x6_KHR;if(s===tm)return d===Wt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:u.COMPRESSED_RGBA_ASTC_8x8_KHR;if(s===nm)return d===Wt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:u.COMPRESSED_RGBA_ASTC_10x5_KHR;if(s===im)return d===Wt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:u.COMPRESSED_RGBA_ASTC_10x6_KHR;if(s===am)return d===Wt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:u.COMPRESSED_RGBA_ASTC_10x8_KHR;if(s===sm)return d===Wt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:u.COMPRESSED_RGBA_ASTC_10x10_KHR;if(s===rm)return d===Wt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:u.COMPRESSED_RGBA_ASTC_12x10_KHR;if(s===om)return d===Wt?u.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:u.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(s===lm||s===cm||s===um)if(u=t.get("EXT_texture_compression_bptc"),u!==null){if(s===lm)return d===Wt?u.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:u.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(s===cm)return u.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(s===um)return u.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(s===fm||s===dm||s===Bu||s===hm)if(u=t.get("EXT_texture_compression_rgtc"),u!==null){if(s===fm)return u.COMPRESSED_RED_RGTC1_EXT;if(s===dm)return u.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(s===Bu)return u.COMPRESSED_RED_GREEN_RGTC2_EXT;if(s===hm)return u.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return s===xo?o.UNSIGNED_INT_24_8:o[s]!==void 0?o[s]:null}return{convert:i}}const nw=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iw=`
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

}`;class aw{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,i){if(this.texture===null){const s=new vy(t.texture);(t.depthNear!==i.depthNear||t.depthFar!==i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){const i=t.cameras[0].viewport,s=new ir({vertexShader:nw,fragmentShader:iw,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new rn(new Pa(20,20),s)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class sw extends rr{constructor(t,i){super();const s=this;let l=null,u=1,d=null,h="local-floor",p=1,g=null,S=null,v=null,x=null,M=null,T=null;const D=typeof XRWebGLBinding<"u",b=new aw,E={},N=i.getContextAttributes();let I=null,L=null;const F=[],O=[],m=new Et;let A=null,B=null;const z=new Ui;z.viewport=new dn;const H=new Ui;H.viewport=new dn;const X=[z,H],K=new mA;let G=null,te=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(U){let ee=F[U];return ee===void 0&&(ee=new ap,F[U]=ee),ee.getTargetRaySpace()},this.getControllerGrip=function(U){let ee=F[U];return ee===void 0&&(ee=new ap,F[U]=ee),ee.getGripSpace()},this.getHand=function(U){let ee=F[U];return ee===void 0&&(ee=new ap,F[U]=ee),ee.getHandSpace()};function Z(U){const ee=O.indexOf(U.inputSource);if(ee===-1)return;const ve=F[ee];ve!==void 0&&(ve.update(U.inputSource,U.frame,g||d),ve.dispatchEvent({type:U.type,data:U.inputSource}))}function Y(){l.removeEventListener("select",Z),l.removeEventListener("selectstart",Z),l.removeEventListener("selectend",Z),l.removeEventListener("squeeze",Z),l.removeEventListener("squeezestart",Z),l.removeEventListener("squeezeend",Z),l.removeEventListener("end",Y),l.removeEventListener("inputsourceschange",he);for(let U=0;U<F.length;U++){const ee=O[U];ee!==null&&(O[U]=null,F[U].disconnect(ee))}G=null,te=null,b.reset();for(const U in E)delete E[U];if(t.setRenderTarget(I),M=null,x=null,v=null,l=null,L=null,$e.stop(),s.isPresenting=!1,t.setPixelRatio(A),t.setSize(m.width,m.height,!1),B!==null){const U=B.camera;U.fov=B.fov,U.zoom=B.zoom,U.updateProjectionMatrix(),B=null}s.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(U){u=U,s.isPresenting===!0&&lt("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(U){h=U,s.isPresenting===!0&&lt("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return g||d},this.setReferenceSpace=function(U){g=U},this.getBaseLayer=function(){return x!==null?x:M},this.getBinding=function(){return v===null&&D&&(v=new XRWebGLBinding(l,i)),v},this.getFrame=function(){return T},this.getSession=function(){return l},this.setSession=async function(U){if(l=U,l!==null){if(I=t.getRenderTarget(),l.addEventListener("select",Z),l.addEventListener("selectstart",Z),l.addEventListener("selectend",Z),l.addEventListener("squeeze",Z),l.addEventListener("squeezestart",Z),l.addEventListener("squeezeend",Z),l.addEventListener("end",Y),l.addEventListener("inputsourceschange",he),N.xrCompatible!==!0&&await i.makeXRCompatible(),A=t.getPixelRatio(),t.getSize(m),D&&"createProjectionLayer"in XRWebGLBinding.prototype){let ve=null,ye=null,Me=null;N.depth&&(Me=N.stencil?i.DEPTH24_STENCIL8:i.DEPTH_COMPONENT24,ve=N.stencil?bs:Ts,ye=N.stencil?xo:fa);const Le={colorFormat:i.RGBA8,depthFormat:Me,scaleFactor:u};v=this.getBinding(),x=v.createProjectionLayer(Le),l.updateRenderState({layers:[x]}),t.setPixelRatio(1),t.setSize(x.textureWidth,x.textureHeight,!1),L=new ua(x.textureWidth,x.textureHeight,{format:ca,type:Si,depthTexture:new So(x.textureWidth,x.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,ve),stencilBuffer:N.stencil,colorSpace:t.outputColorSpace,samples:N.antialias?4:0,resolveDepthBuffer:x.ignoreDepthValues===!1,resolveStencilBuffer:x.ignoreDepthValues===!1,storeMultisampledDepthBuffer:x.ignoreDepthValues===!1,storeMultisampledStencilBuffer:x.ignoreDepthValues===!1})}else{const ve={antialias:N.antialias,alpha:!0,depth:N.depth,stencil:N.stencil,framebufferScaleFactor:u};M=new XRWebGLLayer(l,i,ve),l.updateRenderState({baseLayer:M}),t.setPixelRatio(1),t.setSize(M.framebufferWidth,M.framebufferHeight,!1),L=new ua(M.framebufferWidth,M.framebufferHeight,{format:ca,type:Si,colorSpace:t.outputColorSpace,stencilBuffer:N.stencil,resolveDepthBuffer:M.ignoreDepthValues===!1,resolveStencilBuffer:M.ignoreDepthValues===!1,storeMultisampledDepthBuffer:M.ignoreDepthValues===!1,storeMultisampledStencilBuffer:M.ignoreDepthValues===!1})}L.isXRRenderTarget=!0,this.setFoveation(p),g=null,d=await l.requestReferenceSpace(h),$e.setContext(l),$e.start(),s.isPresenting=!0,s.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(l!==null)return l.environmentBlendMode},this.getDepthTexture=function(){return b.getDepthTexture()};function he(U){for(let ee=0;ee<U.removed.length;ee++){const ve=U.removed[ee],ye=O.indexOf(ve);ye>=0&&(O[ye]=null,F[ye].disconnect(ve))}for(let ee=0;ee<U.added.length;ee++){const ve=U.added[ee];let ye=O.indexOf(ve);if(ye===-1){for(let Le=0;Le<F.length;Le++)if(Le>=O.length){O.push(ve),ye=Le;break}else if(O[Le]===null){O[Le]=ve,ye=Le;break}if(ye===-1)break}const Me=F[ye];Me&&Me.connect(ve)}}function re(U,ee){ee===null?U.matrixWorld.copy(U.matrix):U.matrixWorld.multiplyMatrices(ee.matrixWorld,U.matrix),U.matrixWorldInverse.copy(U.matrixWorld).invert()}this.updateCamera=function(U){if(l===null)return;let ee=U.near,ve=U.far;b.texture!==null&&(b.depthNear>0&&(ee=b.depthNear),b.depthFar>0&&(ve=b.depthFar)),K.near=H.near=z.near=ee,K.far=H.far=z.far=ve,(G!==K.near||te!==K.far)&&(l.updateRenderState({depthNear:K.near,depthFar:K.far}),G=K.near,te=K.far),K.layers.mask=U.layers.mask|6,z.layers.mask=K.layers.mask&-5,H.layers.mask=K.layers.mask&-3;const ye=U.parent,Me=K.cameras;re(K,ye);for(let Le=0;Le<Me.length;Le++)re(Me[Le],ye);K.projectionMatrix.copy(z.projectionMatrix),K.projectionMatrixInverse.copy(z.projectionMatrixInverse),B===null&&U.isPerspectiveCamera&&(B={camera:U,fov:U.fov,zoom:U.zoom}),fe(U,K,ye)};function fe(U,ee,ve){ve===null?U.matrix.copy(ee.matrixWorld):(U.matrix.copy(ve.matrixWorld),U.matrix.invert(),U.matrix.multiply(ee.matrixWorld)),U.matrix.decompose(U.position,U.quaternion,U.scale),U.updateMatrixWorld(!0),U.projectionMatrix.copy(ee.projectionMatrix),U.projectionMatrixInverse.copy(ee.projectionMatrixInverse),U.isPerspectiveCamera&&(U.fov=mm*2*Math.atan(1/U.projectionMatrix.elements[5]),U.zoom=1)}this.getCamera=function(){return K},this.getFoveation=function(){if(!(x===null&&M===null))return p},this.setFoveation=function(U){p=U,x!==null&&(x.fixedFoveation=U),M!==null&&M.fixedFoveation!==void 0&&(M.fixedFoveation=U)},this.hasDepthSensing=function(){return b.texture!==null},this.getDepthSensingMesh=function(){return b.getMesh(K)},this.getCameraTexture=function(U){return E[U]};let Ee=null;function Ve(U,ee){if(S=ee.getViewerPose(g||d),T=ee,S!==null){const ve=S.views;M!==null&&(t.setRenderTargetFramebuffer(L,M.framebuffer),t.setRenderTarget(L));let ye=!1;ve.length!==K.cameras.length&&(K.cameras.length=0,ye=!0);for(let Te=0;Te<ve.length;Te++){const ze=ve[Te];let at=null;if(M!==null)at=M.getViewport(ze);else{const Qt=v.getViewSubImage(x,ze);at=Qt.viewport,Te===0&&(t.setRenderTargetTextures(L,Qt.colorTexture,Qt.depthStencilTexture),t.setRenderTarget(L))}let ft=X[Te];ft===void 0&&(ft=new Ui,ft.layers.enable(Te),ft.viewport=new dn,X[Te]=ft),ft.matrix.fromArray(ze.transform.matrix),ft.matrix.decompose(ft.position,ft.quaternion,ft.scale),ft.projectionMatrix.fromArray(ze.projectionMatrix),ft.projectionMatrixInverse.copy(ft.projectionMatrix).invert(),ft.viewport.set(at.x,at.y,at.width,at.height),Te===0&&(K.matrix.copy(ft.matrix),K.matrix.decompose(K.position,K.quaternion,K.scale)),ye===!0&&K.cameras.push(ft)}const Me=l.enabledFeatures;if(Me&&Me.includes("depth-sensing")&&l.depthUsage=="gpu-optimized"&&D){v=s.getBinding();const Te=v.getDepthInformation(ve[0]);Te&&Te.isValid&&Te.texture&&b.init(Te,l.renderState)}if(Me&&Me.includes("camera-access")&&D){t.state.unbindTexture(),v=s.getBinding();for(let Te=0;Te<ve.length;Te++){const ze=ve[Te].camera;if(ze){let at=E[ze];at||(at=new vy,E[ze]=at);const ft=v.getCameraImage(ze);at.sourceTexture=ft}}}}for(let ve=0;ve<F.length;ve++){const ye=O[ve],Me=F[ve];ye!==null&&Me!==void 0&&Me.update(ye,ee,g||d)}Ee&&Ee(U,ee),ee.detectedPlanes&&s.dispatchEvent({type:"planesdetected",data:ee}),T=null}const $e=new My;$e.setAnimationLoop(Ve),this.setAnimationLoop=function(U){Ee=U},this.dispose=function(){}}}const rw=new on,Ly=new ut;Ly.set(-1,0,0,0,1,0,0,0,1);function ow(o,t){function i(b,E){b.matrixAutoUpdate===!0&&b.updateMatrix(),E.value.copy(b.matrix)}function s(b,E){E.color.getRGB(b.fogColor.value,_y(o)),E.isFog?(b.fogNear.value=E.near,b.fogFar.value=E.far):E.isFogExp2&&(b.fogDensity.value=E.density)}function l(b,E,N,I,L){E.isNodeMaterial?E.uniformsNeedUpdate=!1:E.isMeshBasicMaterial?u(b,E):E.isMeshLambertMaterial?(u(b,E),E.envMap&&(b.envMapIntensity.value=E.envMapIntensity)):E.isMeshToonMaterial?(u(b,E),v(b,E)):E.isMeshPhongMaterial?(u(b,E),S(b,E),E.envMap&&(b.envMapIntensity.value=E.envMapIntensity)):E.isMeshStandardMaterial?(u(b,E),x(b,E),E.isMeshPhysicalMaterial&&M(b,E,L)):E.isMeshMatcapMaterial?(u(b,E),T(b,E)):E.isMeshDepthMaterial?u(b,E):E.isMeshDistanceMaterial?(u(b,E),D(b,E)):E.isMeshNormalMaterial?u(b,E):E.isLineBasicMaterial?(d(b,E),E.isLineDashedMaterial&&h(b,E)):E.isPointsMaterial?p(b,E,N,I):E.isSpriteMaterial?g(b,E):E.isShadowMaterial?(b.color.value.copy(E.color),b.opacity.value=E.opacity):E.isShaderMaterial&&(E.uniformsNeedUpdate=!1)}function u(b,E){b.opacity.value=E.opacity,E.color&&b.diffuse.value.copy(E.color),E.emissive&&b.emissive.value.copy(E.emissive).multiplyScalar(E.emissiveIntensity),E.map&&(b.map.value=E.map,i(E.map,b.mapTransform)),E.alphaMap&&(b.alphaMap.value=E.alphaMap,i(E.alphaMap,b.alphaMapTransform)),E.bumpMap&&(b.bumpMap.value=E.bumpMap,i(E.bumpMap,b.bumpMapTransform),b.bumpScale.value=E.bumpScale,E.side===li&&(b.bumpScale.value*=-1)),E.normalMap&&(b.normalMap.value=E.normalMap,i(E.normalMap,b.normalMapTransform),b.normalScale.value.copy(E.normalScale),E.side===li&&b.normalScale.value.negate()),E.displacementMap&&(b.displacementMap.value=E.displacementMap,i(E.displacementMap,b.displacementMapTransform),b.displacementScale.value=E.displacementScale,b.displacementBias.value=E.displacementBias),E.emissiveMap&&(b.emissiveMap.value=E.emissiveMap,i(E.emissiveMap,b.emissiveMapTransform)),E.specularMap&&(b.specularMap.value=E.specularMap,i(E.specularMap,b.specularMapTransform)),E.alphaTest>0&&(b.alphaTest.value=E.alphaTest);const N=t.get(E),I=N.envMap,L=N.envMapRotation;I&&(b.envMap.value=I,b.envMapRotation.value.setFromMatrix4(rw.makeRotationFromEuler(L)).transpose(),I.isCubeTexture&&I.isRenderTargetTexture===!1&&b.envMapRotation.value.premultiply(Ly),b.reflectivity.value=E.reflectivity,b.ior.value=E.ior,b.refractionRatio.value=E.refractionRatio),E.lightMap&&(b.lightMap.value=E.lightMap,b.lightMapIntensity.value=E.lightMapIntensity,i(E.lightMap,b.lightMapTransform)),E.aoMap&&(b.aoMap.value=E.aoMap,b.aoMapIntensity.value=E.aoMapIntensity,i(E.aoMap,b.aoMapTransform))}function d(b,E){b.diffuse.value.copy(E.color),b.opacity.value=E.opacity,E.map&&(b.map.value=E.map,i(E.map,b.mapTransform))}function h(b,E){b.dashSize.value=E.dashSize,b.totalSize.value=E.dashSize+E.gapSize,b.scale.value=E.scale}function p(b,E,N,I){b.diffuse.value.copy(E.color),b.opacity.value=E.opacity,b.size.value=E.size*N,b.scale.value=I*.5,E.map&&(b.map.value=E.map,i(E.map,b.uvTransform)),E.alphaMap&&(b.alphaMap.value=E.alphaMap,i(E.alphaMap,b.alphaMapTransform)),E.alphaTest>0&&(b.alphaTest.value=E.alphaTest)}function g(b,E){b.diffuse.value.copy(E.color),b.opacity.value=E.opacity,b.rotation.value=E.rotation,E.map&&(b.map.value=E.map,i(E.map,b.mapTransform)),E.alphaMap&&(b.alphaMap.value=E.alphaMap,i(E.alphaMap,b.alphaMapTransform)),E.alphaTest>0&&(b.alphaTest.value=E.alphaTest)}function S(b,E){b.specular.value.copy(E.specular),b.shininess.value=Math.max(E.shininess,1e-4)}function v(b,E){E.gradientMap&&(b.gradientMap.value=E.gradientMap)}function x(b,E){b.metalness.value=E.metalness,E.metalnessMap&&(b.metalnessMap.value=E.metalnessMap,i(E.metalnessMap,b.metalnessMapTransform)),b.roughness.value=E.roughness,E.roughnessMap&&(b.roughnessMap.value=E.roughnessMap,i(E.roughnessMap,b.roughnessMapTransform)),E.envMap&&(b.envMapIntensity.value=E.envMapIntensity)}function M(b,E,N){b.ior.value=E.ior,E.diffuseRoughness>0&&(b.diffuseRoughness.value=E.diffuseRoughness,E.diffuseRoughnessMap&&(b.diffuseRoughnessMap.value=E.diffuseRoughnessMap,i(E.diffuseRoughnessMap,b.diffuseRoughnessMapTransform))),E.sheen>0&&(b.sheenColor.value.copy(E.sheenColor).multiplyScalar(E.sheen),b.sheenRoughness.value=E.sheenRoughness,E.sheenColorMap&&(b.sheenColorMap.value=E.sheenColorMap,i(E.sheenColorMap,b.sheenColorMapTransform)),E.sheenRoughnessMap&&(b.sheenRoughnessMap.value=E.sheenRoughnessMap,i(E.sheenRoughnessMap,b.sheenRoughnessMapTransform))),E.clearcoat>0&&(b.clearcoat.value=E.clearcoat,b.clearcoatRoughness.value=E.clearcoatRoughness,E.clearcoatMap&&(b.clearcoatMap.value=E.clearcoatMap,i(E.clearcoatMap,b.clearcoatMapTransform)),E.clearcoatRoughnessMap&&(b.clearcoatRoughnessMap.value=E.clearcoatRoughnessMap,i(E.clearcoatRoughnessMap,b.clearcoatRoughnessMapTransform)),E.clearcoatNormalMap&&(b.clearcoatNormalMap.value=E.clearcoatNormalMap,i(E.clearcoatNormalMap,b.clearcoatNormalMapTransform),b.clearcoatNormalScale.value.copy(E.clearcoatNormalScale),E.side===li&&b.clearcoatNormalScale.value.negate())),E.dispersion>0&&(b.dispersion.value=E.dispersion),E.retroreflectivity>0&&(b.retroreflectivity.value=E.retroreflectivity),E.iridescence>0&&(b.iridescence.value=E.iridescence,b.iridescenceIOR.value=E.iridescenceIOR,b.iridescenceThicknessMinimum.value=E.iridescenceThicknessMinimum,b.iridescenceThicknessMaximum.value=E.iridescenceThicknessMaximum,E.iridescenceMap&&(b.iridescenceMap.value=E.iridescenceMap,i(E.iridescenceMap,b.iridescenceMapTransform)),E.iridescenceThicknessMap&&(b.iridescenceThicknessMap.value=E.iridescenceThicknessMap,i(E.iridescenceThicknessMap,b.iridescenceThicknessMapTransform))),E.transmission>0&&(b.transmission.value=E.transmission,b.transmissionSamplerMap.value=N.texture,b.transmissionSamplerSize.value.set(N.width,N.height),E.transmissionMap&&(b.transmissionMap.value=E.transmissionMap,i(E.transmissionMap,b.transmissionMapTransform)),b.thickness.value=E.thickness,E.thicknessMap&&(b.thicknessMap.value=E.thicknessMap,i(E.thicknessMap,b.thicknessMapTransform)),b.attenuationDistance.value=E.attenuationDistance,b.attenuationColor.value.copy(E.attenuationColor)),E.anisotropy>0&&(b.anisotropyVector.value.set(E.anisotropy*Math.cos(E.anisotropyRotation),E.anisotropy*Math.sin(E.anisotropyRotation)),E.anisotropyMap&&(b.anisotropyMap.value=E.anisotropyMap,i(E.anisotropyMap,b.anisotropyMapTransform))),b.specularIntensity.value=E.specularIntensity,b.specularColor.value.copy(E.specularColor),E.specularColorMap&&(b.specularColorMap.value=E.specularColorMap,i(E.specularColorMap,b.specularColorMapTransform)),E.specularIntensityMap&&(b.specularIntensityMap.value=E.specularIntensityMap,i(E.specularIntensityMap,b.specularIntensityMapTransform))}function T(b,E){E.matcap&&(b.matcap.value=E.matcap)}function D(b,E){const N=t.get(E).light;b.referencePosition.value.setFromMatrixPosition(N.matrixWorld),b.nearDistance.value=N.shadow.camera.near,b.farDistance.value=N.shadow.camera.far}return{refreshFogUniforms:s,refreshMaterialUniforms:l}}function lw(o,t,i,s){let l={},u={};function d(N,I){const L=I.program;s.uniformBlockBinding(N,L,l[N.id])}function h(N,I){let L=l[N.id];L===void 0&&(T(N),L=p(N),l[N.id]=L,N.addEventListener("dispose",b));const F=I.program;s.updateUBOMapping(N,F);const O=t.render.frame;u[N.id]!==O&&(g(N),u[N.id]=O)}function p(N){const I=o.createBuffer(),L=N.__size,F=N.usage;return o.bindBuffer(o.UNIFORM_BUFFER,I),o.bufferData(o.UNIFORM_BUFFER,L,F),o.bindBuffer(o.UNIFORM_BUFFER,null),I}function g(N){const I=l[N.id],L=N.uniforms,F=N.__cache;o.bindBuffer(o.UNIFORM_BUFFER,I);for(let O=0,m=L.length;O<m;O++){const A=L[O];if(Array.isArray(A))for(let B=0,z=A.length;B<z;B++)S(A[B],O,B,F);else S(A,O,0,F)}o.bindBuffer(o.UNIFORM_BUFFER,null)}function S(N,I,L,F){if(x(N,I,L,F)===!0){const O=N.__offset,m=N.value;if(Array.isArray(m)){let A=0;for(let B=0;B<m.length;B++){const z=m[B],H=D(z,!0);v(z,N.__data,A),A+=H.storage/Float32Array.BYTES_PER_ELEMENT}}else v(m,N.__data,0);o.bufferSubData(o.UNIFORM_BUFFER,O,N.__data)}}function v(N,I,L){typeof N=="number"||typeof N=="boolean"?I[L]=N:N.isMatrix3?(I[L]=N.elements[0],I[L+1]=N.elements[1],I[L+2]=N.elements[2],I[L+3]=0,I[L+4]=N.elements[3],I[L+5]=N.elements[4],I[L+6]=N.elements[5],I[L+7]=0,I[L+8]=N.elements[6],I[L+9]=N.elements[7],I[L+10]=N.elements[8],I[L+11]=0):ArrayBuffer.isView(N)?I.set(N.subarray(0,I.length-L),L):N.toArray(I,L)}function x(N,I,L,F){const O=N.value,m=I+"_"+L;if(Array.isArray(O)){F[m]===void 0&&(F[m]=[]);const A=F[m];let B=!1;for(let z=0;z<O.length;z++)M(O[z],A,z)===!0&&(B=!0);return B}return M(O,F,m)}function M(N,I,L){if(I[L]===void 0)return typeof N=="number"||typeof N=="boolean"?I[L]=N:ArrayBuffer.isView(N)?I[L]=N.slice():I[L]=N.clone(),!0;{const F=I[L];if(typeof N=="number"||typeof N=="boolean"){if(F!==N)return I[L]=N,!0}else{if(ArrayBuffer.isView(N))return!0;if(F.equals(N)===!1)return F.copy(N),!0}}return!1}function T(N){const I=N.uniforms;let L=0;const F=16;for(let m=0,A=I.length;m<A;m++){const B=Array.isArray(I[m])?I[m]:[I[m]];for(let z=0,H=B.length;z<H;z++){const X=B[z],K=Array.isArray(X.value)?X.value:[X.value],G=Array.isArray(I[m])||Array.isArray(X.value);let te=L;for(let Y=0,he=K.length;Y<he;Y++){const re=K[Y],fe=D(re,G),Ee=L%F,Ve=Ee%fe.boundary,$e=Ee+Ve;L+=Ve,$e!==0&&F-$e<fe.storage&&(L+=F-$e),Y===0&&(te=L),L+=fe.storage}const Z=X.type==="int"?Int32Array:X.type==="uint"?Uint32Array:Float32Array;X.__data=new Z((L-te)/Float32Array.BYTES_PER_ELEMENT),X.__offset=te}}const O=L%F;return O>0&&(L+=F-O),N.__size=L,N.__cache={},this}function D(N,I){const L={boundary:0,storage:0};return typeof N=="number"||typeof N=="boolean"?(L.boundary=4,L.storage=4):N.isVector2?(L.boundary=8,L.storage=8):N.isVector3||N.isColor?(L.boundary=16,L.storage=12):N.isVector4?(L.boundary=16,L.storage=16):N.isMatrix3?(L.boundary=16,L.storage=48):N.isMatrix4?(L.boundary=16,L.storage=64):N.isTexture?lt("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(N)?(L.boundary=16,L.storage=N.byteLength):lt("WebGLRenderer: Unsupported uniform value type.",N),I===!0&&(L.boundary=16,L.storage=Math.ceil(L.storage/16)*16),L}function b(N){const I=N.target;I.removeEventListener("dispose",b),o.deleteBuffer(l[I.id]),delete l[I.id],delete u[I.id]}function E(){for(const N in l)o.deleteBuffer(l[N]);l={},u={}}return{bind:d,update:h,dispose:E}}const cw=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let ra=null;function uw(){return ra===null&&(ra=new QT(cw,16,16,nr,da),ra.name="DFG_LUT",ra.minFilter=oi,ra.magFilter=oi,ra.wrapS=Ia,ra.wrapT=Ia,ra.generateMipmaps=!1,ra.needsUpdate=!0),ra}class fw{constructor(t={}){const{canvas:i=ET(),context:s=null,depth:l=!0,stencil:u=!1,alpha:d=!1,antialias:h=!1,premultipliedAlpha:p=!0,preserveDrawingBuffer:g=!1,powerPreference:S="default",failIfMajorPerformanceCaveat:v=!1,reversedDepthBuffer:x=!1,outputBufferType:M=Si}=t;this.isWebGLRenderer=!0;let T;if(s!==null){if(typeof WebGLRenderingContext<"u"&&s instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");T=s.getContextAttributes().alpha}else T=d;const D=M,b=new Set([wm,Cm,Rm]),E=new Set([Si,fa,Dl,xo,Tm,Am]),N=new Uint32Array(4),I=new Int32Array(4),L={textures:[],min:[],max:[],resolution:[]};let F=null,O=null;const m=[],A=[];let B=null;this.domElement=i,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Ba,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const z=this;let H=!1,X=null,K=null,G=null,te=null;this._outputColorSpace=$n;let Z=0,Y=0,he=null,re=-1,fe=null;const Ee=new dn,Ve=new dn;let $e=null;const U=new Mt(0);let ee=0,ve=i.width,ye=i.height,Me=1,Le=null,Je=null;const Te=new dn(0,0,ve,ye),ze=new dn(0,0,ve,ye);let at=!1;const ft=new Ol,Qt=new Pm;let Ut=!1,wt=!1;const nt=new on,an=new ue,$t=new dn,jt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let vn=!1;function hn(){return he===null?Me:1}let q=s;function xn(w,W){return i.getContext(w,W)}let Pt,Ot,Pe,Bt,Qe,it,P,R,ne,Ce,_e,De,Ie,pe,me,Ne,k,ge,ie,be,Ae,Re,Ke;try{const w={alpha:!0,depth:l,stencil:u,antialias:h,premultipliedAlpha:p,preserveDrawingBuffer:g,powerPreference:S,failIfMajorPerformanceCaveat:v};if("setAttribute"in i&&i.setAttribute("data-engine",`three.js r${Mm}`),i.addEventListener("webglcontextlost",qe,!1),i.addEventListener("webglcontextrestored",dt,!1),i.addEventListener("webglcontextcreationerror",Ge,!1),q===null){const W="webgl2";if(q=xn(W,w),q===null)throw xn(W)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}tt()}catch(w){throw i.removeEventListener("webglcontextlost",qe,!1),i.removeEventListener("webglcontextrestored",dt,!1),i.removeEventListener("webglcontextcreationerror",Ge,!1),It("WebGLRenderer: "+w.message),w}function tt(){Pt=new pC(q),Pt.init(),Ae=new tw(q,Pt),Ot=new iC(q,Pt,t,Ae),Pe=new $3(q,Pt),Ot.reversedDepthBuffer&&x&&Pe.buffers.depth.setReversed(!0),K=q.createFramebuffer(),G=q.createFramebuffer(),te=q.createFramebuffer(),Bt=new vC(q),Qe=new F3,it=new ew(q,Pt,Pe,Qe,Ot,Ae,Bt),P=new hC(z),R=new xA(q),Re=new tC(q,R),ne=new mC(q,R,Bt,Re),Ce=new xC(q,ne,R,Re,Bt),ge=new _C(q,Ot,it),me=new aC(Qe),_e=new z3(z,P,Pt,Ot,Re,me),De=new ow(z,Qe),Ie=new G3,pe=new j3(Pt),k=new eC(z,P,Pe,Ce,T,p),Ne=new J3(z,Ce,Ot),Ke=new lw(q,Bt,Ot,Pe),ie=new nC(q,Pt,Bt),be=new gC(q,Pt,Bt),Bt.programs=_e.programs,z.capabilities=Ot,z.extensions=Pt,z.properties=Qe,z.renderLists=Ie,z.shadowMap=Ne,z.state=Pe,z.info=Bt}D!==Si&&(B=new yC(D,i.width,i.height,h,l,u));const we=new sw(z,q);this.xr=we,this.getContext=function(){return q},this.getContextAttributes=function(){return q.getContextAttributes()},this.forceContextLoss=function(){const w=Pt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){const w=Pt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return Me},this.setPixelRatio=function(w){w!==void 0&&(Me=w,this.setSize(ve,ye,!1))},this.getSize=function(w){return w.set(ve,ye)},this.setSize=function(w,W,de=!0){if(we.isPresenting){lt("WebGLRenderer: Can't change size while VR device is presenting.");return}ve=w,ye=W,i.width=Math.floor(w*Me),i.height=Math.floor(W*Me),de===!0&&(i.style.width=w+"px",i.style.height=W+"px"),B!==null&&B.setSize(i.width,i.height),this.setViewport(0,0,w,W)},this.getDrawingBufferSize=function(w){return w.set(ve*Me,ye*Me).floor()},this.setDrawingBufferSize=function(w,W,de){ve=w,ye=W,Me=de,i.width=Math.floor(w*de),i.height=Math.floor(W*de),this.setViewport(0,0,w,W)},this.setEffects=function(w){if(D===Si){It("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(w){for(let W=0;W<w.length;W++)if(w[W].isOutputPass===!0){lt("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}B.setEffects(w||[])},this.getCurrentViewport=function(w){return w.copy(Ee)},this.getViewport=function(w){return w.copy(Te)},this.setViewport=function(w,W,de,se){w.isVector4?Te.set(w.x,w.y,w.z,w.w):Te.set(w,W,de,se),Pe.viewport(Ee.copy(Te).multiplyScalar(hn()).round())},this.getScissor=function(w){return w.copy(ze)},this.setScissor=function(w,W,de,se){w.isVector4?ze.set(w.x,w.y,w.z,w.w):ze.set(w,W,de,se),Pe.scissor(Ve.copy(ze).multiplyScalar(hn()).round())},this.getScissorTest=function(){return at},this.setScissorTest=function(w){Pe.setScissorTest(at=w)},this.setOpaqueSort=function(w){Le=w},this.setTransparentSort=function(w){Je=w},this.getClearColor=function(w){return w.copy(k.getClearColor())},this.setClearColor=function(){k.setClearColor(...arguments)},this.getClearAlpha=function(){return k.getClearAlpha()},this.setClearAlpha=function(){k.setClearAlpha(...arguments)},this.clear=function(w=!0,W=!0,de=!0){let se=0;if(w){let oe=!1;if(he!==null){const Ue=he.texture.format;oe=b.has(Ue)}if(oe){const Ue=he.texture.type,Xe=E.has(Ue),Oe=k.getClearColor(),Fe=k.getClearAlpha(),je=Oe.r,st=Oe.g,ht=Oe.b;Xe?(N[0]=je,N[1]=st,N[2]=ht,N[3]=Fe,q.clearBufferuiv(q.COLOR,0,N)):(I[0]=je,I[1]=st,I[2]=ht,I[3]=Fe,q.clearBufferiv(q.COLOR,0,I))}else se|=q.COLOR_BUFFER_BIT}W&&(se|=q.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),de&&(se|=q.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),se!==0&&q.clear(se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(w){w.setRenderer(this),X=w},this.dispose=function(){i.removeEventListener("webglcontextlost",qe,!1),i.removeEventListener("webglcontextrestored",dt,!1),i.removeEventListener("webglcontextcreationerror",Ge,!1),k.dispose(),Ie.dispose(),pe.dispose(),it.dispose(),Qe.dispose(),P.dispose(),Ce.dispose(),ne.dispose(),Re.dispose(),Ke.dispose(),_e.dispose(),we.dispose(),we.removeEventListener("sessionstart",Ha),we.removeEventListener("sessionend",bo),ha.stop()};function qe(w){w.preventDefault(),Vx("WebGLRenderer: Context Lost."),H=!0}function dt(){Vx("WebGLRenderer: Context Restored."),H=!1;const w=Bt.autoReset,W=Ne.enabled,de=Ne.autoUpdate,se=Ne.needsUpdate,oe=Ne.type;tt(),Bt.autoReset=w,Ne.enabled=W,Ne.autoUpdate=de,Ne.needsUpdate=se,Ne.type=oe}function Ge(w){It("WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function zt(w){const W=w.target;W.removeEventListener("dispose",zt),ln(W)}function ln(w){ci(w),Qe.remove(w)}function ci(w){const W=Qe.get(w).programs;W!==void 0&&(W.forEach(function(de){_e.releaseProgram(de)}),w.isShaderMaterial&&_e.releaseShaderCache(w))}this.renderBufferDirect=function(w,W,de,se,oe,Ue){W===null&&(W=jt);const Xe=oe.isMesh&&oe.matrixWorld.determinantAffine()<0,Oe=Fl(w,W,de,se,oe);Pe.setMaterial(se,Xe);let Fe=de.index,je=1;if(se.wireframe===!0){if(Fe=ne.getWireframeAttribute(de),Fe===void 0)return;je=2}const st=de.drawRange,ht=de.attributes.position;let Be=st.start*je,_t=(st.start+st.count)*je;Ue!==null&&(Be=Math.max(Be,Ue.start*je),_t=Math.min(_t,(Ue.start+Ue.count)*je)),Fe!==null?(Be=Math.max(Be,0),_t=Math.min(_t,Fe.count)):ht!=null&&(Be=Math.max(Be,0),_t=Math.min(_t,ht.count));const cn=_t-Be;if(cn<0||cn===1/0)return;Re.setup(oe,se,Oe,de,Fe);let Vt,Rt=ie;if(Fe!==null&&(Vt=R.get(Fe),Rt=be,Rt.setIndex(Vt)),oe.isMesh)se.wireframe===!0?(Pe.setLineWidth(se.wireframeLinewidth*hn()),Rt.setMode(q.LINES)):Rt.setMode(q.TRIANGLES);else if(oe.isLine){let un=se.linewidth;un===void 0&&(un=1),Pe.setLineWidth(un*hn()),oe.isLineSegments?Rt.setMode(q.LINES):oe.isLineLoop?Rt.setMode(q.LINE_LOOP):Rt.setMode(q.LINE_STRIP)}else oe.isPoints?Rt.setMode(q.POINTS):oe.isSprite&&Rt.setMode(q.TRIANGLES);if(oe.isBatchedMesh)if(Pt.get("WEBGL_multi_draw"))Rt.renderMultiDraw(oe._multiDrawStarts,oe._multiDrawCounts,oe._multiDrawCount);else{const un=oe._multiDrawStarts,Ye=oe._multiDrawCounts,wn=oe._multiDrawCount,Nt=Fe?R.get(Fe).bytesPerElement:1,pa=Qe.get(se).currentProgram.getUniforms();for(let ot=0;ot<wn;ot++)pa.setValue(q,"_gl_DrawID",ot),Rt.render(un[ot]/Nt,Ye[ot])}else if(oe.isInstancedMesh)Rt.renderInstances(Be,cn,oe.count);else if(de.isInstancedBufferGeometry){const un=de._maxInstanceCount!==void 0?de._maxInstanceCount:1/0,Ye=Math.min(de.instanceCount,un);Rt.renderInstances(Be,cn,Ye)}else Rt.render(Be,cn)};function Rs(w,W,de,se){X!==null&&w.isNodeMaterial&&X.setObject(se,w),Ut===!0&&me.setState(w,de,!1),w.transparent===!0&&w.side===Oa&&w.forceSinglePass===!1?(w.side=li,w.needsUpdate=!0,Va(w,W,se),w.side=tr,w.needsUpdate=!0,Va(w,W,se),w.side=Oa):Va(w,W,se)}this.compile=function(w,W,de=null){de===null&&(de=w),X!==null&&X.renderStart(w,W,de),O=pe.get(de),O.init(W),A.push(O),de.traverseVisible(function(oe){oe.isLight&&oe.layers.test(W.layers)&&(O.pushLight(oe),oe.castShadow&&O.pushShadow(oe))}),w!==de&&w.traverseVisible(function(oe){oe.isLight&&oe.layers.test(W.layers)&&(O.pushLight(oe),oe.castShadow&&O.pushShadow(oe))}),O.setupLights(),X!==null&&X.updateLights(O.state.lightsArray),wt=this.localClippingEnabled,Ut=me.init(this.clippingPlanes,wt),Ut===!0&&me.setGlobalState(this.clippingPlanes,W),X!==null&&Ne.render(O.state.shadowsArray,de,W);const se=new Set;return w.traverse(function(oe){if(!(oe.isMesh||oe.isPoints||oe.isLine||oe.isSprite))return;const Ue=oe.material;if(Ue)if(Array.isArray(Ue))for(let Xe=0;Xe<Ue.length;Xe++){const Oe=Ue[Xe];Rs(Oe,de,W,oe),se.add(Oe)}else Rs(Ue,de,W,oe),se.add(Ue)}),O=A.pop(),X!==null&&X.renderEnd(),se},this.compileAsync=function(w,W,de=null){const se=this.compile(w,W,de);return new Promise(oe=>{function Ue(){if(se.forEach(function(Xe){const Fe=Qe.get(Xe).currentProgram;(Fe===void 0||Fe.isReady())&&se.delete(Xe)}),se.size===0){oe(w);return}setTimeout(Ue,10)}Pt.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let Oi=null;function or(w){Oi&&Oi(w)}function Ha(){ha.stop()}function bo(){ha.start()}const ha=new My;ha.setAnimationLoop(or),typeof self<"u"&&ha.setContext(self),this.setAnimationLoop=function(w){Oi=w,we.setAnimationLoop(w),w===null?ha.stop():ha.start()},we.addEventListener("sessionstart",Ha),we.addEventListener("sessionend",bo),this.render=function(w,W){if(W!==void 0&&W.isCamera!==!0){It("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(H===!0)return;X!==null&&X.renderStart(w,W);const de=we.enabled===!0&&we.isPresenting===!0,se=B!==null&&(he===null||de)&&B.begin(z,he);if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),W.parent===null&&W.matrixWorldAutoUpdate===!0&&W.updateMatrixWorld(),we.enabled===!0&&we.isPresenting===!0&&(B===null||B.isCompositing()===!1)&&(we.cameraAutoUpdate===!0&&we.updateCamera(W),W=we.getCamera()),w.isScene===!0&&w.onBeforeRender(z,w,W,he),O=pe.get(w,A.length),O.init(W),O.state.textureUnits=it.getTextureUnits(),A.push(O),nt.multiplyMatrices(W.projectionMatrix,W.matrixWorldInverse),W.isArrayCamera?Qt.setFromArrayCamera(W):ft.setFromProjectionMatrix(nt,Wi,W.reversedDepth),wt=this.localClippingEnabled,Ut=me.init(this.clippingPlanes,wt),F=Ie.get(w,m.length),F.init(),m.push(F),this.info.render.frame++,we.enabled===!0&&we.isPresenting===!0){const Xe=z.xr.getDepthSensingMesh();Xe!==null&&lr(Xe,W,-1/0,z.sortObjects)}lr(w,W,0,z.sortObjects),F.finish(),X!==null&&X.updateLights(O.state.lightsArray),z.sortObjects===!0&&F.sort(Le,Je),vn=we.enabled===!1||we.isPresenting===!1||we.hasDepthSensing()===!1,vn&&k.addToRenderList(F,w),this.info.autoReset===!0&&this.info.reset(),Ut===!0&&me.beginShadows();const oe=O.state.shadowsArray;if(Ne.render(oe,w,W),Ut===!0&&me.endShadows(),(se&&B.hasRenderPass())===!1){const Xe=F.opaque,Oe=F.transmissive;if(O.setupLights(),W.isArrayCamera){const Fe=W.cameras;if(Oe.length>0)for(let je=0,st=Fe.length;je<st;je++){const ht=Fe[je];Ga(Xe,Oe,w,ht)}vn&&k.render(w);for(let je=0,st=Fe.length;je<st;je++){const ht=Fe[je];cr(F,w,ht,ht.viewport)}}else Oe.length>0&&Ga(Xe,Oe,w,W),vn&&k.render(w),cr(F,w,W)}he!==null&&Y===0&&(it.updateMultisampleRenderTarget(he),it.updateRenderTargetMipmap(he)),se&&B.end(z),w.isScene===!0&&w.onAfterRender(z,w,W),Re.resetDefaultState(),re=-1,fe=null,A.pop(),A.length>0?(O=A[A.length-1],it.setTextureUnits(O.state.textureUnits),Ut===!0&&me.setGlobalState(z.clippingPlanes,O.state.camera)):O=null,m.pop(),m.length>0?F=m[m.length-1]:F=null,X!==null&&X.renderEnd()};function lr(w,W,de,se){if(w.visible===!1)return;if(w.layers.test(W.layers)){if(w.isGroup)de=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(W);else if(w.isLight)O.pushLight(w),w.castShadow&&O.pushShadow(w);else if(w.isSprite){const Xe=W.isArrayCamera?Qt:ft;if(!w.frustumCulled||w.intersectsFrustum(Xe)){se&&$t.setFromMatrixPosition(w.matrixWorld).applyMatrix4(nt);const Oe=Ce.update(w),Fe=w.material;Fe.visible&&F.push(w,Oe,Fe,de,$t.z,null,W)}}else if(w.isMesh||w.isLine||w.isPoints){const Xe=W.isArrayCamera?Qt:ft;if(!w.frustumCulled||w.intersectsFrustum(Xe)){const Oe=Ce.update(w),Fe=w.material;if(se&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),$t.copy(w.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),$t.copy(Oe.boundingSphere.center)),$t.applyMatrix4(w.matrixWorld).applyMatrix4(nt)),Array.isArray(Fe)){const je=Oe.groups;for(let st=0,ht=je.length;st<ht;st++){const Be=je[st],_t=Fe[Be.materialIndex];_t&&_t.visible&&F.push(w,Oe,_t,de,$t.z,Be,W)}}else Fe.visible&&F.push(w,Oe,Fe,de,$t.z,null,W)}}}const Ue=w.children;for(let Xe=0,Oe=Ue.length;Xe<Oe;Xe++)lr(Ue[Xe],W,de,se)}function cr(w,W,de,se){const{opaque:oe,transmissive:Ue,transparent:Xe}=w;O.setupLightsView(de),Ut===!0&&me.setGlobalState(z.clippingPlanes,de),se&&Pe.viewport(Ee.copy(se)),oe.length>0&&ur(oe,W,de),Ue.length>0&&ur(Ue,W,de),Xe.length>0&&ur(Xe,W,de),Pe.buffers.depth.setTest(!0),Pe.buffers.depth.setMask(!0),Pe.buffers.color.setMask(!0),Pe.setPolygonOffset(!1)}function Ga(w,W,de,se){if((de.isScene===!0?de.overrideMaterial:null)!==null)return;if(O.state.transmissionRenderTarget[se.id]===void 0){const Be=Pt.has("EXT_color_buffer_half_float")||Pt.has("EXT_color_buffer_float");O.state.transmissionRenderTarget[se.id]=new ua(1,1,{generateMipmaps:!0,type:Be?da:Si,minFilter:Es,samples:Math.max(4,Ot.samples),stencilBuffer:u,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ct.workingColorSpace})}const Ue=O.state.transmissionRenderTarget[se.id],Xe=se.viewport||Ee;Ue.setSize(Xe.z*z.transmissionResolutionScale,Xe.w*z.transmissionResolutionScale);const Oe=z.getRenderTarget(),Fe=z.getActiveCubeFace(),je=z.getActiveMipmapLevel();z.setRenderTarget(Ue),z.getClearColor(U),ee=z.getClearAlpha(),ee<1&&z.setClearColor(16777215,.5),z.clear(),vn&&k.render(de);const st=z.toneMapping;z.toneMapping=Ba;const ht=se.viewport;if(se.viewport!==void 0&&(se.viewport=void 0),O.setupLightsView(se),Ut===!0&&me.setGlobalState(z.clippingPlanes,se),ur(w,de,se),it.updateMultisampleRenderTarget(Ue),it.updateRenderTargetMipmap(Ue),Pt.has("WEBGL_multisampled_render_to_texture")===!1){let Be=!1;for(let _t=0,cn=W.length;_t<cn;_t++){const Vt=W[_t],{object:Rt,geometry:un,material:Ye,group:wn}=Vt;if(Ye.side===Oa&&Rt.layers.test(se.layers)){const Nt=Ye.side;Ye.side=li,Ye.needsUpdate=!0,To(Rt,de,se,un,Ye,wn),Ye.side=Nt,Ye.needsUpdate=!0,Be=!0}}Be===!0&&(it.updateMultisampleRenderTarget(Ue),it.updateRenderTargetMipmap(Ue))}z.setRenderTarget(Oe,Fe,je),z.setClearColor(U,ee),ht!==void 0&&(se.viewport=ht),z.toneMapping=st}function ur(w,W,de){const se=W.isScene===!0?W.overrideMaterial:null;for(let oe=0,Ue=w.length;oe<Ue;oe++){const Xe=w[oe],{object:Oe,geometry:Fe,group:je}=Xe;let st=Xe.material;st.allowOverride===!0&&se!==null&&(st=se),Oe.layers.test(de.layers)&&To(Oe,W,de,Fe,st,je)}}function To(w,W,de,se,oe,Ue){X!==null&&oe.isNodeMaterial&&X.setObject(w,oe),w.onBeforeRender(z,W,de,se,oe,Ue),w.modelViewMatrix.multiplyMatrices(de.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),oe.onBeforeRender(z,W,de,se,w,Ue),oe.transparent===!0&&oe.side===Oa&&oe.forceSinglePass===!1?(oe.side=li,oe.needsUpdate=!0,z.renderBufferDirect(de,W,se,oe,w,Ue),oe.side=tr,oe.needsUpdate=!0,z.renderBufferDirect(de,W,se,oe,w,Ue),oe.side=Oa):z.renderBufferDirect(de,W,se,oe,w,Ue),w.onAfterRender(z,W,de,se,oe,Ue)}function Ao(w){let W=0;for(const de of w)de.texture!==null&&W++;return W}function Va(w,W,de){W.isScene!==!0&&(W=jt);const se=Qe.get(w),oe=O.state.lights,Ue=O.state.shadowsArray,Xe=oe.state.version,Oe=_e.getParameters(w,oe.state,Ue,W,de,O.state.lightProbeGridArray),Fe=_e.getProgramCacheKey(Oe);let je=se.programs;se.environment=w.isMeshStandardMaterial||w.isMeshLambertMaterial||w.isMeshPhongMaterial?W.environment:null,se.fog=W.fog;const st=w.isMeshStandardMaterial||w.isMeshLambertMaterial&&!w.envMap||w.isMeshPhongMaterial&&!w.envMap;se.envMap=P.get(w.envMap||se.environment,st),se.envMapRotation=se.environment!==null&&w.envMap===null?W.environmentRotation:w.envMapRotation,je===void 0&&(w.addEventListener("dispose",zt),je=new Map,se.programs=je,se.programVariants=new Map);let ht=je.get(Fe);if(ht!==void 0){if(se.currentProgram===ht&&se.lightsStateVersion===Xe)return Co(w,Oe),ht}else Oe.uniforms=_e.getUniforms(w),X!==null&&w.isNodeMaterial&&X.build(w,de,Oe),w.onBeforeCompile(Oe,z),ht=_e.acquireProgram(Oe,Fe),je.set(Fe,ht),se.uniforms=Oe.uniforms;const Be=se.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Be.clippingPlanes=me.uniform),Co(w,Oe),se.needsLights=Tn(w),se.lightsStateVersion=Xe,se.needsLights&&(Be.ambientLightColor.value=oe.state.ambient,Be.lightProbe.value=oe.state.probe,Be.sunLights.value=oe.state.sun,Be.sunLightShadows.value=oe.state.sunShadow,Be.directionalLights.value=oe.state.directional,Be.directionalLightShadows.value=oe.state.directionalShadow,Be.spotLights.value=oe.state.spot,Be.spotLightShadows.value=oe.state.spotShadow,Be.rectAreaLights.value=oe.state.rectArea,Be.ltc_1.value=oe.state.rectAreaLTC1,Be.ltc_2.value=oe.state.rectAreaLTC2,Be.pointLights.value=oe.state.point,Be.pointLightShadows.value=oe.state.pointShadow,Be.hemisphereLights.value=oe.state.hemi,Be.sunShadowMatrix.value=oe.state.sunShadowMatrix,Be.sunShadowCascade.value=oe.state.sunShadowCascade,Be.directionalShadowMatrix.value=oe.state.directionalShadowMatrix,Be.spotLightMatrix.value=oe.state.spotLightMatrix,Be.spotLightMap.value=oe.state.spotLightMap,Be.pointShadowMatrix.value=oe.state.pointShadowMatrix),se.numLightProbeGrids=Ao(O.state.lightProbeGridArray),se.currentProgram=ht,se.uniformsList=null,ht}function Ro(w,W,de,se,oe){const Ue=Qe.get(w),Xe=Ue.currentProgram.id+","+se+","+oe;let Oe=Ue.programVariants.get(Xe);return Oe===void 0?(Oe=Va(w,W,de),Ue.programVariants.set(Xe,Oe)):(Ue.currentProgram=Oe,Ue.uniformsList=null,Ue.outputColorSpace=se,Ue.toneMapping=oe),Oe}function fr(w){if(w.uniformsList===null){const W=w.currentProgram.getUniforms();w.uniformsList=Ou.seqWithValue(W.seq,w.uniforms)}return w.uniformsList}function Co(w,W){const de=Qe.get(w);de.outputColorSpace=W.outputColorSpace,de.batching=W.batching,de.batchingColor=W.batchingColor,de.instancing=W.instancing,de.instancingColor=W.instancingColor,de.instancingMorph=W.instancingMorph,de.skinning=W.skinning,de.morphTargets=W.morphTargets,de.morphNormals=W.morphNormals,de.morphColors=W.morphColors,de.morphTargetsCount=W.morphTargetsCount,de.numClippingPlanes=W.numClippingPlanes,de.numIntersection=W.numClipIntersection,de.vertexAlphas=W.vertexAlphas,de.vertexTangents=W.vertexTangents,de.toneMapping=W.toneMapping}function Fl(w,W,de,se,oe){W.isScene!==!0&&(W=jt),it.resetTextureUnits();const Ue=W.fog,Xe=se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial?W.environment:null,Oe=he===null?z.outputColorSpace:he.isXRRenderTarget===!0?he.texture.colorSpace:Ct.workingColorSpace,Fe=se.isMeshStandardMaterial||se.isMeshLambertMaterial&&!se.envMap||se.isMeshPhongMaterial&&!se.envMap,je=P.get(se.envMap||Xe,Fe),st=se.vertexColors===!0&&!!de.attributes.color&&de.attributes.color.itemSize===4,ht=!!de.attributes.tangent&&(!!se.normalMap||se.anisotropy>0),Be=!!de.morphAttributes.position,_t=!!de.morphAttributes.normal,cn=!!de.morphAttributes.color;let Vt=Ba;se.toneMapped&&(he===null||he.isXRRenderTarget===!0)&&(Vt=z.toneMapping);const Rt=de.morphAttributes.position||de.morphAttributes.normal||de.morphAttributes.color,un=Rt!==void 0?Rt.length:0,Ye=Qe.get(se),wn=O.state.lights;if(Ut===!0&&(wt===!0||w!==fe)){const nn=w===fe&&se.id===re;me.setState(se,w,nn)}let Nt=!1,pa=!1;se.version===Ye.__version?Ye.needsLights&&Ye.lightsStateVersion!==wn.state.version||oe.isBatchedMesh&&Ye.batching===!1||!oe.isBatchedMesh&&Ye.batching===!0||oe.isBatchedMesh&&Ye.batchingColor===!0&&oe._colorsTexture===null||oe.isBatchedMesh&&Ye.batchingColor===!1&&oe._colorsTexture!==null||oe.isInstancedMesh&&Ye.instancing===!1||!oe.isInstancedMesh&&Ye.instancing===!0||oe.isSkinnedMesh&&Ye.skinning===!1||!oe.isSkinnedMesh&&Ye.skinning===!0||oe.isInstancedMesh&&Ye.instancingColor===!0&&oe.instanceColor===null||oe.isInstancedMesh&&Ye.instancingColor===!1&&oe.instanceColor!==null||oe.isInstancedMesh&&Ye.instancingMorph===!0&&oe.morphTexture===null||oe.isInstancedMesh&&Ye.instancingMorph===!1&&oe.morphTexture!==null||Ye.envMap!==je||se.fog===!0&&Ye.fog!==Ue||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==me.numPlanes||Ye.numIntersection!==me.numIntersection)||Ye.vertexAlphas!==st||Ye.vertexTangents!==ht||Ye.morphTargets!==Be||Ye.morphNormals!==_t||Ye.morphColors!==cn||Ye.morphTargetsCount!==un||Ye.numLightProbeGrids!==Ao(O.state.lightProbeGridArray)?Nt=!0:(Ye.outputColorSpace!==Oe||Ye.toneMapping!==Vt)&&(pa=!0):(Nt=!0,Ye.__version=se.version);let ot=Ye.currentProgram;(Nt===!0||pa===!0)&&(ot=pa===!0?Ro(se,W,oe,Oe,Vt):Va(se,W,oe),X&&se.isNodeMaterial&&X.onUpdateProgram(se,ot,Ye));let Cs=!1,ui=!1,yi=!1;const pt=ot.getUniforms(),Ft=Ye.uniforms;if(Pe.useProgram(ot.program)&&(Cs=!0,ui=!0,yi=!0),se.id!==re&&(re=se.id,ui=!0),Cs||fe!==w){Pe.buffers.depth.getReversed()&&w.reversedDepth!==!0&&(w._reversedDepth=!0,w.updateProjectionMatrix()),pt.setValue(q,"projectionMatrix",w.projectionMatrix),pt.setValue(q,"viewMatrix",w.matrixWorldInverse);const pn=pt.map.cameraPosition;pn!==void 0&&pn.setValue(q,an.setFromMatrixPosition(w.matrixWorld)),Ot.logarithmicDepthBuffer&&pt.setValue(q,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(se.isMeshPhongMaterial||se.isMeshToonMaterial||se.isMeshLambertMaterial||se.isMeshBasicMaterial||se.isMeshStandardMaterial||se.isShaderMaterial)&&pt.setValue(q,"isOrthographic",w.isOrthographicCamera===!0),fe!==w&&(fe=w,ui=!0,yi=!0)}if(Ye.needsLights&&(wn.state.sunShadowMap.length>0&&pt.setValue(q,"sunShadowMap",wn.state.sunShadowMap,it),wn.state.directionalShadowMap.length>0&&pt.setValue(q,"directionalShadowMap",wn.state.directionalShadowMap,it),wn.state.spotShadowMap.length>0&&pt.setValue(q,"spotShadowMap",wn.state.spotShadowMap,it),wn.state.pointShadowMap.length>0&&pt.setValue(q,"pointShadowMap",wn.state.pointShadowMap,it)),oe.isSkinnedMesh){pt.setOptional(q,oe,"bindMatrix"),pt.setOptional(q,oe,"bindMatrixInverse");const nn=oe.skeleton;nn&&(nn.boneTexture===null&&nn.computeBoneTexture(),pt.setValue(q,"boneTexture",nn.boneTexture,it))}oe.isBatchedMesh&&(pt.setOptional(q,oe,"batchingTexture"),pt.setValue(q,"batchingTexture",oe._matricesTexture,it),pt.setOptional(q,oe,"batchingIdTexture"),pt.setValue(q,"batchingIdTexture",oe._indirectTexture,it),pt.setOptional(q,oe,"batchingColorTexture"),oe._colorsTexture!==null&&pt.setValue(q,"batchingColorTexture",oe._colorsTexture,it));const ti=de.morphAttributes;if((ti.position!==void 0||ti.normal!==void 0||ti.color!==void 0)&&ge.update(oe,de,ot),(ui||Ye.receiveShadow!==oe.receiveShadow)&&(Ye.receiveShadow=oe.receiveShadow,pt.setValue(q,"receiveShadow",oe.receiveShadow)),(se.isMeshStandardMaterial||se.isMeshLambertMaterial||se.isMeshPhongMaterial)&&se.envMap===null&&W.environment!==null&&(Ft.envMapIntensity.value=W.environmentIntensity),Ft.dfgLUT!==void 0&&(Ft.dfgLUT.value=uw()),ui){if(pt.setValue(q,"toneMappingExposure",z.toneMappingExposure),Ye.needsLights&&Pi(Ft,yi),Ue&&se.fog===!0&&De.refreshFogUniforms(Ft,Ue),De.refreshMaterialUniforms(Ft,se,Me,ye,O.state.transmissionRenderTarget[w.id]),Ye.needsLights&&Ye.numLightProbeGrids>0){const nn=L;let pn=0;for(const Mi of O.state.lightProbeGridArray)Mi.texture!==null&&(nn.textures[pn]=Mi.texture,nn.min[pn]=Mi.boundingBox.min,nn.max[pn]=Mi.boundingBox.max,nn.resolution[pn]=Mi.resolution,pn++);for(const Mi in nn)nn[Mi].length=pn;Ft.probesSH.value=nn.textures,Ft.probesMin.value=nn.min,Ft.probesMax.value=nn.max,Ft.probesResolution.value=nn.resolution}Ou.upload(q,fr(Ye),Ft,it)}if(se.isShaderMaterial&&se.uniformsNeedUpdate===!0&&(Ou.upload(q,fr(Ye),Ft,it),se.uniformsNeedUpdate=!1),se.isSpriteMaterial&&pt.setValue(q,"center",oe.center),pt.setValue(q,"modelViewMatrix",oe.modelViewMatrix),pt.setValue(q,"normalMatrix",oe.normalMatrix),pt.setValue(q,"modelMatrix",oe.matrixWorld),se.uniformsGroups!==void 0){const nn=se.uniformsGroups;for(let pn=0,Mi=nn.length;pn<Mi;pn++){const Hl=nn[pn];Ke.update(Hl,ot),Ke.bind(Hl,ot)}}return ot}function Pi(w,W){w.ambientLightColor.needsUpdate=W,w.lightProbe.needsUpdate=W,w.sunLights.needsUpdate=W,w.sunLightShadows.needsUpdate=W,w.directionalLights.needsUpdate=W,w.directionalLightShadows.needsUpdate=W,w.pointLights.needsUpdate=W,w.pointLightShadows.needsUpdate=W,w.spotLights.needsUpdate=W,w.spotLightShadows.needsUpdate=W,w.rectAreaLights.needsUpdate=W,w.hemisphereLights.needsUpdate=W}function Tn(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return Z},this.getActiveMipmapLevel=function(){return Y},this.getRenderTarget=function(){return he},this.setRenderTargetTextures=function(w,W,de){const se=Qe.get(w);se.__autoAllocateDepthBuffer=w.resolveDepthBuffer===!1,se.__autoAllocateDepthBuffer===!1&&(se.__useRenderToTexture=!1),Qe.get(w.texture).__webglTexture=W,Qe.get(w.depthTexture).__webglTexture=se.__autoAllocateDepthBuffer?void 0:de,se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(w,W){const de=Qe.get(w);de.__webglFramebuffer=W,de.__useDefaultFramebuffer=W===void 0},this.setRenderTarget=function(w,W=0,de=0){he=w,Z=W,Y=de;let se=null,oe=!1,Ue=!1;if(w){const Oe=Qe.get(w);if(Oe.__useDefaultFramebuffer!==void 0){Pe.bindFramebuffer(q.FRAMEBUFFER,Oe.__webglFramebuffer),Ee.copy(w.viewport),Ve.copy(w.scissor),$e=w.scissorTest,Pe.viewport(Ee),Pe.scissor(Ve),Pe.setScissorTest($e),re=-1;return}else if(Oe.__webglFramebuffer===void 0)it.setupRenderTarget(w);else if(Oe.__hasExternalTextures)it.rebindTextures(w,Qe.get(w.texture).__webglTexture,Qe.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){const st=w.depthTexture;if(Oe.__boundDepthTexture!==st){if(st!==null&&Qe.has(st)&&(w.width!==st.image.width||w.height!==st.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");it.setupDepthRenderbuffer(w)}}const Fe=w.texture;(Fe.isData3DTexture||Fe.isDataArrayTexture||Fe.isCompressedArrayTexture)&&(Ue=!0);const je=Qe.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(je[W])?se=je[W][de]:se=je[W],oe=!0):w.samples>0&&it.useMultisampledRTT(w)===!1?se=Qe.get(w).__webglMultisampledFramebuffer:Array.isArray(je)?se=je[de]:se=je,Ee.copy(w.viewport),Ve.copy(w.scissor),$e=w.scissorTest}else Ee.copy(Te).multiplyScalar(Me).floor(),Ve.copy(ze).multiplyScalar(Me).floor(),$e=at;if(de!==0&&(se=K),Pe.bindFramebuffer(q.FRAMEBUFFER,se)&&Pe.drawBuffers(w,se),Pe.viewport(Ee),Pe.scissor(Ve),Pe.setScissorTest($e),oe){const Oe=Qe.get(w.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_CUBE_MAP_POSITIVE_X+W,Oe.__webglTexture,de)}else if(Ue){const Oe=W;for(let Fe=0;Fe<w.textures.length;Fe++){const je=Qe.get(w.textures[Fe]);q.framebufferTextureLayer(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0+Fe,je.__webglTexture,de,Oe)}}else if(w!==null&&de!==0){const Oe=Qe.get(w.texture);q.framebufferTexture2D(q.FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Oe.__webglTexture,de)}re=-1};function On(w){const W=Qe.get(w);return(W.__readFormat!==w.format||W.__readType!==w.type)&&(W.__readFormat=w.format,W.__readType=w.type,W.__formatReadable=Ot.textureFormatReadable(w.format),W.__typeReadable=Ot.textureTypeReadable(w.type)),W}this.readRenderTargetPixels=function(w,W,de,se,oe,Ue,Xe,Oe=0){if(!(w&&w.isWebGLRenderTarget)){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Fe=Qe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Xe!==void 0&&(Fe=Fe[Xe],Array.isArray(Fe)&&(Fe=Fe[0])),Fe){Pe.bindFramebuffer(q.FRAMEBUFFER,Fe);try{const je=w.textures[Oe],st=je.format,ht=je.type;w.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Oe);const Be=On(je);if(Be.__formatReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Be.__typeReadable===!1){It("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}W>=0&&W<=w.width-se&&de>=0&&de<=w.height-oe&&q.readPixels(W,de,se,oe,Ae.convert(st),Ae.convert(ht),Ue)}finally{const je=he!==null?Qe.get(he).__webglFramebuffer:null;Pe.bindFramebuffer(q.FRAMEBUFFER,je)}}},this.readRenderTargetPixelsAsync=async function(w,W,de,se,oe,Ue,Xe,Oe=0){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Fe=Qe.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&Xe!==void 0&&(Fe=Fe[Xe],Array.isArray(Fe)&&(Fe=Fe[0])),Fe)if(W>=0&&W<=w.width-se&&de>=0&&de<=w.height-oe){Pe.bindFramebuffer(q.FRAMEBUFFER,Fe);const je=w.textures[Oe],st=je.format,ht=je.type;w.textures.length>1&&q.readBuffer(q.COLOR_ATTACHMENT0+Oe);const Be=On(je);if(Be.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Be.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const _t=q.createBuffer();q.bindBuffer(q.PIXEL_PACK_BUFFER,_t),q.bufferData(q.PIXEL_PACK_BUFFER,Ue.byteLength,q.STREAM_READ),q.readPixels(W,de,se,oe,Ae.convert(st),Ae.convert(ht),0),q.bindBuffer(q.PIXEL_PACK_BUFFER,null);const cn=he!==null?Qe.get(he).__webglFramebuffer:null;Pe.bindFramebuffer(q.FRAMEBUFFER,cn);const Vt=q.fenceSync(q.SYNC_GPU_COMMANDS_COMPLETE,0);return q.flush(),await bT(q,Vt,4),q.bindBuffer(q.PIXEL_PACK_BUFFER,_t),q.getBufferSubData(q.PIXEL_PACK_BUFFER,0,Ue),q.bindBuffer(q.PIXEL_PACK_BUFFER,null),q.deleteBuffer(_t),q.deleteSync(Vt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(w,W=null,de=0){const se=Math.pow(2,-de),oe=Math.floor(w.image.width*se),Ue=Math.floor(w.image.height*se),Xe=W!==null?W.x:0,Oe=W!==null?W.y:0;it.setTexture2D(w,0),q.copyTexSubImage2D(q.TEXTURE_2D,de,0,0,Xe,Oe,oe,Ue),Pe.unbindTexture()},this.copyTextureToTexture=function(w,W,de=null,se=null,oe=0,Ue=0){let Xe,Oe,Fe,je,st,ht,Be,_t,cn;const Vt=w.isCompressedTexture?w.mipmaps[Ue]:w.image;if(de!==null)Xe=de.max.x-de.min.x,Oe=de.max.y-de.min.y,Fe=de.isBox3?de.max.z-de.min.z:1,je=de.min.x,st=de.min.y,ht=de.isBox3?de.min.z:0;else{const pt=Math.pow(2,-oe);Xe=Math.floor(Vt.width*pt),Oe=Math.floor(Vt.height*pt),w.isDataArrayTexture?Fe=Vt.depth:w.isData3DTexture?Fe=Math.floor(Vt.depth*pt):Fe=1,je=0,st=0,ht=0}se!==null?(Be=se.x,_t=se.y,cn=se.z):(Be=0,_t=0,cn=0);const Rt=Ae.convert(W.format),un=Ae.convert(W.type);let Ye;W.isData3DTexture?(it.setTexture3D(W,0),Ye=q.TEXTURE_3D):W.isDataArrayTexture||W.isCompressedArrayTexture?(it.setTexture2DArray(W,0),Ye=q.TEXTURE_2D_ARRAY):(it.setTexture2D(W,0),Ye=q.TEXTURE_2D),Pe.activeTexture(q.TEXTURE0),Pe.pixelStorei(q.UNPACK_FLIP_Y_WEBGL,W.flipY),Pe.pixelStorei(q.UNPACK_PREMULTIPLY_ALPHA_WEBGL,W.premultiplyAlpha),Pe.pixelStorei(q.UNPACK_ALIGNMENT,W.unpackAlignment);const wn=Pe.getParameter(q.UNPACK_ROW_LENGTH),Nt=Pe.getParameter(q.UNPACK_IMAGE_HEIGHT),pa=Pe.getParameter(q.UNPACK_SKIP_PIXELS),ot=Pe.getParameter(q.UNPACK_SKIP_ROWS),Cs=Pe.getParameter(q.UNPACK_SKIP_IMAGES);Pe.pixelStorei(q.UNPACK_ROW_LENGTH,Vt.width),Pe.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Vt.height),Pe.pixelStorei(q.UNPACK_SKIP_PIXELS,je),Pe.pixelStorei(q.UNPACK_SKIP_ROWS,st),Pe.pixelStorei(q.UNPACK_SKIP_IMAGES,ht);const ui=w.isDataArrayTexture||w.isData3DTexture,yi=W.isDataArrayTexture||W.isData3DTexture;if(w.isDepthTexture){const pt=Qe.get(w),Ft=Qe.get(W),ti=Qe.get(pt.__renderTarget),nn=Qe.get(Ft.__renderTarget);Pe.bindFramebuffer(q.READ_FRAMEBUFFER,ti.__webglFramebuffer),Pe.bindFramebuffer(q.DRAW_FRAMEBUFFER,nn.__webglFramebuffer);for(let pn=0;pn<Fe;pn++)ui&&(q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Qe.get(w).__webglTexture,oe,ht+pn),q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Qe.get(W).__webglTexture,Ue,cn+pn)),q.blitFramebuffer(je,st,je+Xe,st+Oe,Be,_t,Be+Xe,_t+Oe,q.DEPTH_BUFFER_BIT,q.NEAREST);Pe.bindFramebuffer(q.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else if(oe!==0||w.isRenderTargetTexture||Qe.has(w)){const pt=Qe.get(w),Ft=Qe.get(W);Pe.bindFramebuffer(q.READ_FRAMEBUFFER,G),Pe.bindFramebuffer(q.DRAW_FRAMEBUFFER,te);for(let ti=0;ti<Fe;ti++)ui?q.framebufferTextureLayer(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,pt.__webglTexture,oe,ht+ti):q.framebufferTexture2D(q.READ_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,pt.__webglTexture,oe),yi?q.framebufferTextureLayer(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,Ft.__webglTexture,Ue,cn+ti):q.framebufferTexture2D(q.DRAW_FRAMEBUFFER,q.COLOR_ATTACHMENT0,q.TEXTURE_2D,Ft.__webglTexture,Ue),oe!==0?q.blitFramebuffer(je,st,je+Xe,st+Oe,Be,_t,Be+Xe,_t+Oe,q.COLOR_BUFFER_BIT,q.NEAREST):yi?q.copyTexSubImage3D(Ye,Ue,Be,_t,cn+ti,je,st,Xe,Oe):q.copyTexSubImage2D(Ye,Ue,Be,_t,je,st,Xe,Oe);Pe.bindFramebuffer(q.READ_FRAMEBUFFER,null),Pe.bindFramebuffer(q.DRAW_FRAMEBUFFER,null)}else yi?w.isDataTexture||w.isData3DTexture?q.texSubImage3D(Ye,Ue,Be,_t,cn,Xe,Oe,Fe,Rt,un,Vt.data):W.isCompressedArrayTexture?q.compressedTexSubImage3D(Ye,Ue,Be,_t,cn,Xe,Oe,Fe,Rt,Vt.data):q.texSubImage3D(Ye,Ue,Be,_t,cn,Xe,Oe,Fe,Rt,un,Vt):w.isDataTexture?q.texSubImage2D(q.TEXTURE_2D,Ue,Be,_t,Xe,Oe,Rt,un,Vt.data):w.isCompressedTexture?q.compressedTexSubImage2D(q.TEXTURE_2D,Ue,Be,_t,Vt.width,Vt.height,Rt,Vt.data):q.texSubImage2D(q.TEXTURE_2D,Ue,Be,_t,Xe,Oe,Rt,un,Vt);Pe.pixelStorei(q.UNPACK_ROW_LENGTH,wn),Pe.pixelStorei(q.UNPACK_IMAGE_HEIGHT,Nt),Pe.pixelStorei(q.UNPACK_SKIP_PIXELS,pa),Pe.pixelStorei(q.UNPACK_SKIP_ROWS,ot),Pe.pixelStorei(q.UNPACK_SKIP_IMAGES,Cs),Ue===0&&W.generateMipmaps===!0&&W.mipmapsAutoUpdate===!0&&q.generateMipmap(Ye),Pe.unbindTexture()},this.initRenderTarget=function(w){Qe.get(w).__webglFramebuffer===void 0&&it.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?it.setTextureCube(w,0):w.isData3DTexture?it.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?it.setTexture2DArray(w,0):it.setTexture2D(w,0),Pe.unbindTexture()},this.resetState=function(){Z=0,Y=0,he=null,Pe.reset(),Re.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const i=this.getContext();i.drawingBufferColorSpace=Ct._getDrawingBufferColorSpace(t),i.unpackColorSpace=Ct._getUnpackColorSpace()}}function dw({onOpenUpi:o,onApplyClick:t}){const i=Lt.useRef(null),s=Lt.useRef("overview"),[l,u]=Lt.useState("overview"),[d,h]=Lt.useState(!1),[p,g]=Lt.useState("overview"),[S,v]=Lt.useState(!1),x=()=>{s.current="kiosk",u("kiosk")},M=()=>{h(!1),s.current="overview",u("overview")};return Lt.useEffect(()=>{if(l==="kiosk"){const T=setTimeout(()=>h(!0),620);return()=>clearTimeout(T)}h(!1)},[l]),Lt.useEffect(()=>{const T=i.current;if(!T)return;let D;try{D=new fw({antialias:!0,alpha:!0,powerPreference:"high-performance"})}catch{v(!0);return}const b=T.clientWidth||window.innerWidth,E=T.clientHeight||640;D.setSize(b,E),D.setPixelRatio(Math.min(window.devicePixelRatio,2)),D.toneMapping=Em,D.toneMappingExposure=1.15,T.appendChild(D.domElement);const N=new kT;N.fog=new Um(396054,.045);const I=new Ui(42,b/E,.1,100);I.position.set(0,2.15,7.8);const L=new pA(9684477,.85);N.add(L);const F=new hA(16777215,1.4);F.position.set(4,7,6),N.add(F);const O=new yp(16347926,4.5,14);O.position.set(-2.6,2.4,2.2),N.add(O);const m=new yp(959977,4.5,14);m.position.set(2.6,2.4,2.2),N.add(m);const A=new yp(1096065,3.2,12);A.position.set(0,1.6,-1.6),N.add(A);const B=new po;N.add(B);const z=new Jn(5.6,.16,3.8),H=new Ua({color:726572,metalness:.65,roughness:.28}),X=new rn(z,H);X.position.y=-.08,B.add(X);const K=new $s({color:16347926}),G=new $s({color:3718648}),te=new rn(new Jn(5.66,.045,.05),K);te.position.set(0,.01,1.9),B.add(te);const Z=new rn(new Jn(.05,.045,3.84),G);Z.position.set(-2.81,.01,0),B.add(Z);const Y=new rn(new Jn(.05,.045,3.84),K);Y.position.set(2.81,.01,0),B.add(Y);const he=new Pa(30,30),re=new Ua({color:330004,metalness:.85,roughness:.35}),fe=new rn(he,re);fe.rotation.x=-Math.PI/2,fe.position.y=-.17,N.add(fe);const Ee=new Jn(.11,2.75,.11),Ve=new Ua({color:13358561,metalness:.85,roughness:.25});[[-2.74,1.37,1.84],[2.74,1.37,1.84],[-2.74,1.37,-1.84],[2.74,1.37,-1.84]].forEach(([ie,be,Ae])=>{const Re=new rn(Ee,Ve);Re.position.set(ie,be,Ae),B.add(Re)});const U=new aA({color:1981066,transparent:!0,opacity:.28,roughness:.12,metalness:.1}),ee=new rn(new Pa(5.4,2.6),U);ee.position.set(0,1.32,-1.82),B.add(ee);const ve=new rn(new Pa(3.6,2.6),U);ve.rotation.y=Math.PI/2,ve.position.set(-2.72,1.32,0),B.add(ve);const ye=new Bm(.55,.035,16,48),Me=new $s({color:16347926}),Le=new rn(ye,Me);Le.rotation.y=Math.PI/2,Le.position.set(-2.65,1.4,.2),B.add(Le);const Je=new uA;[{url:"./images/exterior-signboard.jpg",x:-1.6,w:1.45,h:1.05},{url:"./images/ac-computer-lab.jpg",x:0,w:1.55,h:1.05},{url:"./images/typewriting-hall.jpg",x:1.6,w:1.45,h:1.05}].forEach(ie=>{const be=new rn(new Jn(ie.w+.08,ie.h+.08,.04),new Ua({color:988970,metalness:.6,roughness:.3}));be.position.set(ie.x,1.55,-1.76),B.add(be);const Ae=Je.load(ie.url);Ae.colorSpace=$n;const Re=new rn(new Pa(ie.w,ie.h),new $s({map:Ae}));Re.position.set(ie.x,1.55,-1.73),B.add(Re)});const ze=document.createElement("canvas");ze.width=1024,ze.height=128;const at=ze.getContext("2d"),ft=new aS(ze);ft.colorSpace=$n;let Qt=0;const Ut=()=>{at.fillStyle="#070f21",at.fillRect(0,0,1024,128);const ie=at.createLinearGradient(0,0,1024,0);ie.addColorStop(0,"#f97316"),ie.addColorStop(.5,"#0ea5e9"),ie.addColorStop(1,"#10b981"),at.fillStyle=ie,at.fillRect(0,0,1024,6),at.fillRect(0,122,1024,6),at.font='800 44px "Bricolage Grotesque", sans-serif',at.fillStyle="#ffffff",at.textBaseline="middle";const be="JAYA INSTITUTE • EST. 1991 • TYPING • STENOGRAPHY • TALLY PRIME • GENERATIVE AI • CYBERSECURITY • ",Ae=at.measureText(be).width,Re=-Qt%Ae;at.fillText(be,Re,66),at.fillText(be,Re+Ae,66),ft.needsUpdate=!0};Ut();const wt=new $s({map:ft}),nt=new rn(new Jn(5.68,.42,.16),wt);nt.position.set(0,2.72,1.84),B.add(nt);const an=new rn(new Jn(5.68,.12,3.84),new Ua({color:594726,metalness:.7,roughness:.3}));an.position.set(0,2.9,0),B.add(an);const $t=new Ua({color:16347926,roughness:.45});[[-1.7,.25,.35],[-1.25,.25,.75],[1.65,.25,.45]].forEach(([ie,be,Ae])=>{const Re=new rn(new Im(.24,.2,.42,20),$t);Re.position.set(ie,be,Ae),B.add(Re)});const jt=new po;jt.position.set(.15,0,.75),jt.rotation.y=-.18,B.add(jt);const vn=new rn(new Jn(1.15,.88,.65),new Ua({color:14870768,metalness:.85,roughness:.22}));vn.position.y=.44,jt.add(vn);const hn=document.createElement("canvas");hn.width=512,hn.height=320;const q=hn.getContext("2d"),xn=new aS(hn);xn.colorSpace=$n;const Pt=ie=>{const be=q.createLinearGradient(0,0,512,320);be.addColorStop(0,"#0b1e3b"),be.addColorStop(.5,"#1d4ed8"),be.addColorStop(1,"#ea580c"),q.fillStyle=be,q.fillRect(0,0,512,320),q.strokeStyle=`rgba(56, 189, 248, ${.45+.25*Math.sin(ie*2.5)})`,q.lineWidth=4,q.beginPath();for(let Ae=0;Ae<=512;Ae+=16){const Re=160+Math.sin(Ae*.02+ie*2)*35;Ae===0?q.moveTo(Ae,Re):q.lineTo(Ae,Re)}q.stroke(),q.fillStyle="#ffffff",q.font='800 44px "Bricolage Grotesque", sans-serif',q.textAlign="center",q.fillText("JAYA INSTITUTE",256,145),q.fillStyle="#fde68a",q.font='700 20px "Plus Jakarta Sans", sans-serif',q.fillText("👆 Tap to Explore Courses & Fees",256,200),xn.needsUpdate=!0};Pt(0);const Ot=new rn(new Jn(1.18,.06,.72),new Ua({color:988970,metalness:.7,roughness:.2}));Ot.position.set(0,.96,.04),Ot.rotation.x=.55,jt.add(Ot);const Pe=new rn(new Pa(1.08,.64),new $s({map:xn}));Pe.position.set(0,.992,.062),Pe.rotation.x=-Math.PI/2+.55,jt.add(Pe);const Bt=new gA,Qe=new Et;let it=0,P=0;const R=ie=>{const be=D.domElement.getBoundingClientRect(),Ae=(ie.clientX-be.left)/be.width*2-1,Re=-((ie.clientY-be.top)/be.height)*2+1;it=Ae*.55,P=Re*.22},ne=ie=>{if(s.current!=="overview")return;const be=D.domElement.getBoundingClientRect();Qe.x=(ie.clientX-be.left)/be.width*2-1,Qe.y=-((ie.clientY-be.top)/be.height)*2+1,Bt.setFromCamera(Qe,I),Bt.intersectObjects([Pe,Ot,vn],!1).length>0&&x()};D.domElement.addEventListener("pointermove",R,{passive:!0}),D.domElement.addEventListener("click",ne);const Ce=()=>{if(!T)return;const ie=T.clientWidth||window.innerWidth,be=T.clientHeight||640;I.aspect=ie/be,I.updateProjectionMatrix(),D.setSize(ie,be)};window.addEventListener("resize",Ce);const _e=new ue(0,2.05,7.6),De=new ue(0,1.25,0),Ie=new ue(.05,1.48,1.92),pe=new ue(.15,.96,.78),me=new ue(0,1.25,0);let Ne=null;const k=new vA,ge=()=>{Ne=requestAnimationFrame(ge);const ie=k.getElapsedTime();if(Qt+=1.6,Ut(),Pt(ie),O.intensity=4.2+Math.sin(ie*2)*.6,m.intensity=4.2+Math.cos(ie*2)*.6,s.current==="kiosk")I.position.lerp(Ie,.065),me.lerp(pe,.075),B.rotation.y+=(0-B.rotation.y)*.06;else{const be=new ue(_e.x+it*1.15,_e.y+P*.65,_e.z);I.position.lerp(be,.06),me.lerp(De,.06),B.rotation.y+=(it*.14-B.rotation.y)*.05}I.lookAt(me),D.render(N,I)};return ge(),()=>{Ne&&cancelAnimationFrame(Ne),window.removeEventListener("resize",Ce),D.domElement.removeEventListener("pointermove",R),D.domElement.removeEventListener("click",ne),D.dispose(),T.contains(D.domElement)&&T.removeChild(D.domElement)}},[]),S?null:y.jsxs("section",{className:"hero-3d-stage","aria-label":"Interactive 3D Campus Experience",children:[y.jsx("div",{className:"hero-3d-bg-title","aria-hidden":"true",children:y.jsx("span",{children:"JAYA INSTITUTE"})}),y.jsx("div",{ref:i,className:"hero-3d-canvas"}),y.jsx("div",{className:"hero-3d-top-badge",children:y.jsxs("span",{className:"hero-eyebrow",style:{marginBottom:0},children:[y.jsx(cb,{size:14}),"Est. 1991 • Sambalpur • 4.9★ (162+ Google Reviews)"]})}),y.jsx("div",{className:`hero-3d-bottom-bar ${l==="kiosk"?"is-hidden":""}`,children:y.jsxs("div",{className:"container hero-3d-bottom-inner",children:[y.jsxs("div",{className:"hero-3d-info",children:[y.jsxs("h1",{children:["Master ",y.jsx("span",{className:"highlight",children:"Typing, Stenography"})," & Tech Skills"]}),y.jsxs("p",{children:[y.jsx(Pu,{size:15})," Naya Para, Sambalpur • 7:00 AM – 8:00 PM • Click the 3D Kiosk or Explore"]})]}),y.jsxs("div",{className:"hero-3d-cta-group",children:[y.jsxs("button",{type:"button",className:"btn btn-primary",onClick:x,children:["Explore 3D Lab",y.jsx(wE,{size:18})]}),y.jsxs("button",{type:"button",className:"btn btn-navy",onClick:t,children:[y.jsx(Tp,{size:18}),"Take Admission"]})]})]})}),l==="kiosk"&&y.jsx("div",{className:`kiosk-overlay ${d?"is-visible":""}`,children:y.jsxs("div",{className:"kiosk-screen-card",children:[y.jsxs("div",{className:"kiosk-screen-header",children:[y.jsxs("div",{children:[y.jsx("span",{className:"kiosk-eyebrow",children:"INTERACTIVE 3D CAMPUS KIOSK • EST. 1991"}),y.jsx("h2",{children:"Jaya Typewriting, Stenography & Computer Institute"})]}),y.jsxs("button",{type:"button",className:"btn btn-outline btn-sm",onClick:M,children:[y.jsx(RE,{size:16}),"Back to 3D Campus"]})]}),y.jsxs("div",{className:"kiosk-tabs",children:[y.jsx("button",{type:"button",className:`kiosk-tab ${p==="overview"?"active":""}`,onClick:()=>g("overview"),children:"Campus Highlights"}),y.jsx("button",{type:"button",className:`kiosk-tab ${p==="fees"?"active":""}`,onClick:()=>g("fees"),children:"Offline & Online Fees"})]}),p==="overview"?y.jsxs("div",{className:"kiosk-grid",children:[y.jsxs("div",{className:"kiosk-stat",children:[y.jsx(Rp,{size:20,color:"#fbbf24"}),y.jsx("strong",{children:"4.9★ Rated"}),y.jsx("span",{children:"162+ Google Reviews & 169 Justdial Votes"})]}),y.jsxs("div",{className:"kiosk-stat",children:[y.jsx(bp,{size:20,color:"#34d399"}),y.jsx("strong",{children:"Since 1991"}),y.jsx("span",{children:"Quality over quantity • Govt Job Skill Prep"})]}),y.jsxs("div",{className:"kiosk-stat",children:[y.jsx(Pu,{size:20,color:"#38bdf8"}),y.jsx("strong",{children:"Sambalpur Campus"}),y.jsx("span",{children:"Naya Para Hindi High School Lane, 7 AM – 8 PM"})]})]}):y.jsxs("div",{className:"kiosk-fees-list",children:[y.jsxs("div",{children:[y.jsx("strong",{children:"Stenography & Manual Typing:"})," ₹500 – ₹750 / month"]}),y.jsxs("div",{children:[y.jsx("strong",{children:"Canva Basic to Advance (Online):"})," ₹1,500 • 15 Days + Certificate"]}),y.jsxs("div",{children:[y.jsx("strong",{children:"Android App Development (Online):"})," ₹3,000 • 1 Month + Certificate"]}),y.jsxs("div",{children:[y.jsx("strong",{children:"Generative AI / Game Dev (Online):"})," ₹4,500 • 3 Months + Certificate"]}),y.jsxs("div",{children:[y.jsx("strong",{children:"Cybersecurity & Ethical Hacking:"})," ₹3,500 • 2 Months + Certificate"]})]}),y.jsxs("div",{className:"kiosk-actions",children:[y.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>{M(),t()},children:[y.jsx(Tp,{size:18}),"Book Admission Seat"]}),y.jsxs("button",{type:"button",className:"btn btn-navy",onClick:()=>o({title:"Jaya Institute Fee Payment",amount:null,feeLabel:"Pay Course / Admission Fee"}),children:[y.jsx(Tl,{size:18}),"Pay UPI (Q525087572@ybl)"]}),y.jsxs("a",{href:Zt.phoneHref,className:"btn btn-whatsapp",children:[y.jsx(fo,{size:17}),"Call ",Zt.phoneDisplay]})]})]})})]})}function hw(){const[o,t]=Lt.useState(!1),[i,s]=Lt.useState("all"),[l,u]=Lt.useState("All"),[d,h]=Lt.useState(null),[p,g]=Lt.useState(null),[S,v]=Lt.useState(0),[x,M]=Lt.useState({studentName:"",phone:"",course:"Stenography (Shorthand)",batch:rx[0],level:"Beginner (Starting Fresh)",notes:""}),[T,D]=Lt.useState(null),b=i==="all"?su:su.filter(m=>m.category===i),E=["All","Exterior","Typewriting Hall","Computer Lab","Classroom"],N=l==="All"?sx:sx.filter(m=>m.category===l);Lt.useEffect(()=>{const m=()=>{const A=document.documentElement,B=A.scrollHeight-A.clientHeight;v(B>0?Math.min(100,window.scrollY/B*100):0)};return m(),window.addEventListener("scroll",m,{passive:!0}),()=>window.removeEventListener("scroll",m)},[]),Lt.useEffect(()=>{const m=window.matchMedia("(prefers-reduced-motion: reduce)").matches,A=document.querySelectorAll(".section-header, .trust-stat, .course-card, .online-card, .service-card, .why-card, .skill-graphic-card, .gallery-card, .review-card, .admission-card, .location-card");if(m||!("IntersectionObserver"in window)){A.forEach(z=>z.classList.add("is-revealed"));return}const B=new IntersectionObserver(z=>{z.forEach(H=>{H.isIntersecting&&(H.target.classList.add("is-revealed"),B.unobserve(H.target))})},{threshold:.12,rootMargin:"0px 0px -36px 0px"});return A.forEach((z,H)=>{z.classList.add("scroll-reveal"),z.style.setProperty("--reveal-delay",`${H%3*75}ms`),z.getBoundingClientRect().top<window.innerHeight*.95?z.classList.add("is-revealed"):B.observe(z)}),()=>B.disconnect()},[i,l]),Lt.useEffect(()=>{const m=A=>{d!==null&&(A.key==="Escape"&&h(null),A.key==="ArrowRight"&&h(B=>(B+1)%N.length),A.key==="ArrowLeft"&&h(B=>(B-1+N.length)%N.length))};return window.addEventListener("keydown",m),()=>window.removeEventListener("keydown",m)},[d,N.length]);const I=m=>{var A;M(B=>({...B,course:m})),D(null),(A=document.getElementById("admission"))==null||A.scrollIntoView({behavior:"smooth"})},L=m=>{m.preventDefault();const A=`JAYA-${String(Date.now()).slice(-5)}`;D({...x,refId:A})},F=m=>{const A=`Hello Jaya Institute! I would like to apply for admission.

Ref: ${m.refId}
Name: ${m.studentName}
Phone: ${m.phone}
Course: ${m.course}
Preferred Batch: ${m.batch}
Level: ${m.level}${m.notes?`
Note: ${m.notes}`:""}`;return`https://wa.me/${Zt.whatsappNumber}?text=${encodeURIComponent(A)}`};return y.jsxs("div",{id:"top",children:[y.jsx("div",{className:"scroll-progress-bar",style:{width:`${S}%`},"aria-hidden":"true"}),y.jsx(Vb,{}),y.jsx("div",{className:"top-bar",children:y.jsxs("div",{className:"container top-bar-inner",children:[y.jsxs("div",{className:"top-bar-items",children:[y.jsxs("span",{className:"top-bar-pill",children:[y.jsx("span",{className:"pulse-dot"}),"Admissions Open for 2026 Batches"]}),y.jsxs("span",{className:"top-bar-item",children:[y.jsx(ix,{size:14}),Zt.hours]})]}),y.jsxs("div",{className:"top-bar-items",children:[y.jsxs("a",{href:Zt.phoneHref,className:"top-bar-item",children:[y.jsx(fo,{size:14}),y.jsx("strong",{children:Zt.phoneDisplay})]}),y.jsxs("span",{className:"top-bar-item",children:[y.jsx(Pu,{size:14}),"Nayapara, Sambalpur"]})]})]})}),y.jsxs("header",{className:"navbar",children:[y.jsxs("div",{className:"container navbar-inner",children:[y.jsxs("a",{href:"#top",className:"brand",children:[y.jsx(ox,{className:"brand-crest"}),y.jsxs("div",{className:"brand-text",children:[y.jsx("strong",{children:"Jaya Typewriting, Stenography & Computer Institute"}),y.jsx("span",{children:"Est. 1991 • Sambalpur, Odisha • 4.9★ Rated"})]})]}),y.jsxs("nav",{className:"nav-links","aria-label":"Primary",children:[y.jsx("a",{href:"#courses",children:"Courses & Fees"}),y.jsx("a",{href:"#online-courses",children:"Online Courses"}),y.jsx("a",{href:"#services",children:"Services"}),y.jsx("a",{href:"#why-us",children:"Why Us"}),y.jsx("a",{href:"#gallery",children:"Campus Photos"}),y.jsx("a",{href:"#reviews",children:"Reviews"}),y.jsx("a",{href:"#location",children:"Location"})]}),y.jsxs("div",{className:"nav-actions",children:[y.jsxs("a",{href:Zt.phoneHref,className:"btn btn-outline btn-sm",children:[y.jsx(fo,{size:15}),"Call Now"]}),y.jsx("a",{href:"#admission",className:"btn btn-primary btn-sm",children:"Apply Now"})]}),y.jsx("button",{type:"button",className:"mobile-menu-btn","aria-label":"Toggle navigation menu",onClick:()=>t(m=>!m),children:o?y.jsx(Cp,{size:22}):y.jsx(tb,{size:22})})]}),o&&y.jsxs("div",{className:"mobile-drawer",children:[y.jsx("a",{href:"#courses",onClick:()=>t(!1),children:"Courses & Fees"}),y.jsx("a",{href:"#online-courses",onClick:()=>t(!1),children:"Online Courses"}),y.jsx("a",{href:"#services",onClick:()=>t(!1),children:"Development Services"}),y.jsx("a",{href:"#why-us",onClick:()=>t(!1),children:"Why Choose Us"}),y.jsx("a",{href:"#gallery",onClick:()=>t(!1),children:"Campus Photos"}),y.jsx("a",{href:"#reviews",onClick:()=>t(!1),children:"Student Reviews"}),y.jsx("a",{href:"#admission",onClick:()=>t(!1),children:"Take Admission"}),y.jsx("a",{href:"#location",onClick:()=>t(!1),children:"Location & Map"})]})]}),y.jsx(dw,{onOpenUpi:m=>g(m),onApplyClick:()=>{var m;return(m=document.getElementById("admission"))==null?void 0:m.scrollIntoView({behavior:"smooth"})}}),y.jsx("section",{className:"trust-strip","aria-label":"Institute Credentials",children:y.jsxs("div",{className:"container trust-grid",children:[y.jsxs("div",{className:"trust-stat",children:[y.jsx("div",{className:"trust-icon",children:y.jsx(bp,{size:22})}),y.jsxs("div",{children:[y.jsx("strong",{children:"Since 1991"}),y.jsx("span",{children:"35+ Years of Excellence in Sambalpur"})]})]}),y.jsxs("div",{className:"trust-stat",children:[y.jsx("div",{className:"trust-icon",children:y.jsx(Rp,{size:22})}),y.jsxs("div",{children:[y.jsx("strong",{children:"4.9 / 5.0 ★"}),y.jsx("span",{children:"162+ Verified Google Reviews"})]})]}),y.jsxs("div",{className:"trust-stat",children:[y.jsx("div",{className:"trust-icon",children:y.jsx(BS,{size:22})}),y.jsxs("div",{children:[y.jsx("strong",{children:"4.7 / 5.0 ★"}),y.jsx("span",{children:"169 Votes on Justdial & 5/5 Facebook"})]})]}),y.jsxs("div",{className:"trust-stat",children:[y.jsx("div",{className:"trust-icon",children:y.jsx(ax,{size:22})}),y.jsxs("div",{children:[y.jsx("strong",{children:"AC Computer Lab"}),y.jsx("span",{children:"+ Dedicated Manual Typewriter Hall"})]})]})]})}),y.jsx("section",{id:"courses",className:"section",children:y.jsxs("div",{className:"container",children:[y.jsxs("div",{className:"section-header",children:[y.jsx("span",{className:"section-eyebrow",children:"Job-Oriented Training"}),y.jsx("h2",{children:"Courses & Fee Structure"}),y.jsx("p",{children:"Practical, exam-focused courses designed for Government Job aspirants, college students, and beginners looking to build real career skills."})]}),y.jsx("div",{className:"filter-tabs",role:"tablist","aria-label":"Filter courses",children:[{id:"all",label:"All Courses"},{id:"typing-steno",label:"Typing & Stenography"},{id:"computer-office",label:"Tally, DCA & Excel"},{id:"tech-media",label:"Coding & Video Editing"}].map(m=>y.jsx("button",{type:"button",className:`filter-tab ${i===m.id?"active":""}`,onClick:()=>s(m.id),children:m.label},m.id))}),y.jsx("div",{className:"courses-grid",children:b.map(m=>y.jsxs("article",{className:"course-card",children:[y.jsx(gb,{courseId:m.id}),y.jsxs("div",{className:"course-top",children:[y.jsx("span",{className:"course-badge",children:m.badge}),y.jsx("span",{className:"course-duration",children:m.duration})]}),y.jsx("h3",{children:m.title}),y.jsx("div",{className:"course-fee",children:m.fee}),y.jsx("p",{className:"course-desc",children:m.description}),y.jsxs("div",{className:"course-target",children:["Ideal for: ",m.target]}),y.jsx("ul",{className:"course-highlights",children:m.highlights.map(A=>y.jsxs("li",{children:[y.jsx(Sh,{size:16}),y.jsx("span",{children:A})]},A))}),y.jsxs("div",{className:"card-cta-row",children:[y.jsx("button",{type:"button",className:"btn btn-navy btn-sm",onClick:()=>I(m.title),children:"Apply"}),y.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>g({title:m.title,amount:m.feeAmount||null,feeLabel:m.fee}),children:[y.jsx(Tl,{size:15}),"Pay UPI"]})]})]},m.id))})]})}),y.jsx("section",{id:"online-courses",className:"online-section",children:y.jsxs("div",{className:"container",children:[y.jsxs("div",{className:"section-header",children:[y.jsx("span",{className:"section-eyebrow",children:"Learn From Anywhere"}),y.jsx("h2",{children:"Live Online Certificate Courses"}),y.jsx("p",{children:"Upgrade your career with guided online skill programs in Design, Mobile Apps, Generative AI, Game Development, and Cybersecurity — all with completion certificates."})]}),y.jsx("div",{className:"online-grid",children:yh.map(m=>y.jsxs("article",{className:"online-card",children:[y.jsxs("div",{className:"online-cover",children:[y.jsx("img",{src:m.image,alt:`${m.title} online course`,loading:"lazy"}),y.jsxs("div",{className:"online-cover-badges",children:[y.jsxs("span",{className:"online-mode-pill",children:[y.jsx(QE,{size:13}),"Online Live"]}),y.jsx("span",{className:"online-duration-pill",children:m.duration})]})]}),y.jsxs("div",{className:"online-body",children:[y.jsxs("div",{className:"online-meta-row",children:[y.jsx("span",{className:"online-badge-text",children:m.badge}),y.jsxs("span",{className:"online-cert-pill",children:[y.jsx(bp,{size:14}),m.certificate]})]}),y.jsx("h3",{children:m.title}),y.jsxs("div",{className:"online-price-row",children:[y.jsx("span",{className:"online-price",children:m.price}),y.jsxs("span",{className:"online-price-note",children:["• ",m.duration]})]}),y.jsx("p",{className:"online-desc",children:m.description}),y.jsx("ul",{className:"online-highlights",children:m.highlights.map(A=>y.jsxs("li",{children:[y.jsx(Sh,{size:16}),y.jsx("span",{children:A})]},A))}),y.jsxs("div",{className:"card-cta-row",children:[y.jsx("button",{type:"button",className:"btn btn-outline btn-sm",onClick:()=>I(`${m.title} (Online)`),children:"Enroll Form"}),y.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>g({title:`${m.title} (Online)`,amount:m.priceAmount,feeLabel:m.price}),children:[y.jsx(Tl,{size:15}),"Pay ",m.price]})]})]})]},m.id))})]})}),y.jsxs("section",{id:"services",className:"section-dark-rich",children:[y.jsx(Eh,{}),y.jsxs("div",{className:"container",style:{position:"relative",zIndex:1},children:[y.jsxs("div",{className:"section-header",children:[y.jsx("span",{className:"section-eyebrow",children:"Custom Project & Tech Services"}),y.jsx("h2",{children:"Website, App & Game Build Services"}),y.jsx("p",{children:"Need a website, Android app, or custom game built for your business, school, or project? Get fast, affordable development directly from our tech team."})]}),y.jsx("div",{className:"services-grid",children:Mh.map(m=>{const A=m.id==="website-build"?XE:m.id==="app-build"?zS:ZE;return y.jsxs("article",{className:"service-card",children:[y.jsxs("div",{className:"service-icon-row",children:[y.jsx("div",{className:"service-icon-box",children:y.jsx(A,{size:22})}),y.jsx("span",{className:"course-badge",children:m.badge})]}),y.jsx("h3",{children:m.title}),y.jsx("div",{className:"service-price",children:m.priceRange}),y.jsx("p",{className:"course-desc",children:m.description}),y.jsx("ul",{className:"course-highlights",children:m.highlights.map(B=>y.jsxs("li",{children:[y.jsx(Sh,{size:16}),y.jsx("span",{children:B})]},B))}),y.jsxs("div",{className:"card-cta-row",children:[y.jsx("button",{type:"button",className:"btn btn-navy btn-sm",onClick:()=>I(`Service: ${m.title}`),children:"Request Quote"}),y.jsxs("button",{type:"button",className:"btn btn-primary btn-sm",onClick:()=>g({title:`${m.title} (Booking)`,amount:m.startingAmount,feeLabel:m.priceRange}),children:[y.jsx(Tl,{size:15}),"Pay UPI"]})]})]},m.id)})})]})]}),y.jsx("section",{id:"why-us",className:"section section-alt",children:y.jsxs("div",{className:"container why-grid",children:[y.jsxs("div",{children:[y.jsx("span",{className:"section-eyebrow",children:"Our Philosophy"}),y.jsx("h2",{children:"Quality Over Quantity — Every Student Matters"}),y.jsx("p",{style:{color:"var(--text-muted)",marginTop:"0.75rem"},children:"Unlike crowded coaching factories, we keep our training personal and practical. Our instructors guide every learner step-by-step from their very first keystroke to passing competitive skill tests."}),y.jsxs("div",{className:"why-features",children:[y.jsxs("div",{className:"why-card",children:[y.jsx("div",{className:"why-icon",children:y.jsx(db,{size:20})}),y.jsx("h4",{children:"1-on-1 Personal Guidance"}),y.jsx("p",{children:"Patient, friendly faculty who clear doubts individually and track your speed daily."})]}),y.jsxs("div",{className:"why-card",children:[y.jsx("div",{className:"why-icon",children:y.jsx(LE,{size:20})}),y.jsx("h4",{children:"Govt Job Focused"}),y.jsx("p",{children:"Targeted drills for SSC, OSSC, OSSSC, Court Clerk, Junior Assistant & Railway exams."})]}),y.jsxs("div",{className:"why-card",children:[y.jsx("div",{className:"why-icon",children:y.jsx(ax,{size:20})}),y.jsx("h4",{children:"Modern AC Lab + Typewriters"}),y.jsx("p",{children:"Clean, comfortable practice halls with both manual typewriters and desktop PCs."})]}),y.jsxs("div",{className:"why-card",children:[y.jsx("div",{className:"why-icon",children:y.jsx(OE,{size:20})}),y.jsx("h4",{children:"7 AM to 8 PM Batches"}),y.jsx("p",{children:"Convenient morning, afternoon, and evening slots for students and working learners."})]})]})]}),y.jsx(vb,{})]})}),y.jsxs("section",{id:"gallery",className:"section-dark-rich",children:[y.jsx(Eh,{}),y.jsxs("div",{className:"container",style:{position:"relative",zIndex:1},children:[y.jsxs("div",{className:"section-header",children:[y.jsx("span",{className:"section-eyebrow",children:"Real Campus Photos"}),y.jsx("h2",{children:"Inside Jaya Institute, Sambalpur"}),y.jsx("p",{children:"Explore real photos from our Google Maps listing — our Naya Para entrance, manual typewriting hall, air-conditioned computer lab, and live training sessions."})]}),y.jsx("div",{className:"filter-tabs",role:"tablist","aria-label":"Filter campus photos",children:E.map(m=>y.jsx("button",{type:"button",className:`filter-tab ${l===m?"active":""}`,onClick:()=>u(m),children:m},m))}),y.jsx("div",{className:"gallery-grid",children:N.map((m,A)=>y.jsxs("article",{className:"gallery-card",onClick:()=>h(A),role:"button",tabIndex:0,onKeyDown:B=>{(B.key==="Enter"||B.key===" ")&&h(A)},children:[y.jsxs("div",{className:"gallery-img-wrap",children:[y.jsx("img",{src:m.src,alt:m.title,loading:"lazy"}),y.jsx("span",{className:"gallery-cat-pill",children:m.category})]}),y.jsxs("div",{className:"gallery-body",children:[y.jsx("h4",{children:m.title}),y.jsx("p",{children:m.caption})]})]},m.id))})]})]}),y.jsx("section",{id:"reviews",className:"section section-alt",children:y.jsxs("div",{className:"container",children:[y.jsxs("div",{className:"section-header",children:[y.jsx("span",{className:"section-eyebrow",children:"4.9★ Rated by 162+ Students"}),y.jsx("h2",{children:"What Our Students Say"}),y.jsx("p",{children:"Consistent 5-star feedback across Google Maps, Justdial, and Facebook from beginners and successful job aspirants in Sambalpur."})]}),y.jsx("div",{className:"reviews-grid",children:mb.map(m=>y.jsxs("article",{className:"review-card",children:[y.jsxs("div",{className:"review-stars",children:[y.jsx("div",{className:"stars-row","aria-label":`${m.rating} out of 5 stars`,children:Array.from({length:m.rating}).map((A,B)=>y.jsx(Rp,{size:16,fill:"#f59e0b"},B))}),y.jsx("span",{className:"review-tag",children:m.tag})]}),y.jsxs("p",{className:"review-quote",children:["“",m.quote,"”"]}),y.jsxs("div",{className:"review-author",children:[m.author," • ",m.platform]})]},m.id))})]})}),y.jsxs("section",{id:"admission",className:"section-dark-rich",children:[y.jsx(Eh,{}),y.jsxs("div",{className:"container admission-grid",style:{position:"relative",zIndex:1},children:[y.jsxs("div",{className:"admission-card",children:[y.jsx("span",{className:"section-eyebrow",children:"Admissions Open"}),y.jsx("h2",{children:"Book Your Seat / Free Demo"}),y.jsx("p",{style:{color:"var(--text-muted)",margin:"0.4rem 0 0"},children:"Fill in your details below to reserve a batch slot or request fee & syllabus details."}),T?y.jsxs("div",{className:"submitted-box",children:[y.jsxs("h4",{children:["Admission Inquiry Ready (",T.refId,")"]}),y.jsxs("p",{style:{margin:"0 0 0.75rem",fontSize:"0.92rem"},children:["Thank you, ",y.jsx("strong",{children:T.studentName}),"! We have prepared your admission request for ",y.jsx("strong",{children:T.course})," (",T.batch,"). Send it directly on WhatsApp or call us to confirm your seat today."]}),y.jsxs("div",{className:"submitted-actions",children:[y.jsxs("button",{type:"button",className:"btn btn-primary",onClick:()=>{const m=yh.find(z=>`${z.title} (Online)`===T.course),A=su.find(z=>z.title===T.course),B=Mh.find(z=>`Service: ${z.title}`===T.course);g({title:T.course,amount:(m==null?void 0:m.priceAmount)||(A==null?void 0:A.feeAmount)||(B==null?void 0:B.startingAmount)||null,feeLabel:(m==null?void 0:m.price)||(A==null?void 0:A.fee)||(B==null?void 0:B.priceRange)||null})},children:[y.jsx(Tl,{size:17}),"Pay Fee via UPI"]}),y.jsxs("a",{href:F(T),target:"_blank",rel:"noreferrer",className:"btn btn-whatsapp",children:[y.jsx(Ap,{size:18}),"Send on WhatsApp"]}),y.jsxs("a",{href:Zt.phoneHref,className:"btn btn-navy",children:[y.jsx(fo,{size:17}),"Call ",Zt.phoneDisplay]}),y.jsx("button",{type:"button",className:"btn btn-outline",onClick:()=>D(null),children:"Submit Another"})]})]}):y.jsxs("form",{className:"form-grid",onSubmit:L,children:[y.jsxs("div",{className:"form-group",children:[y.jsx("label",{htmlFor:"studentName",children:"Student Full Name *"}),y.jsx("input",{id:"studentName",type:"text",required:!0,placeholder:"Enter your full name",value:x.studentName,onChange:m=>M({...x,studentName:m.target.value})})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{htmlFor:"phone",children:"Mobile / WhatsApp Number *"}),y.jsx("input",{id:"phone",type:"tel",required:!0,pattern:"[0-9+\\s\\-]{10,15}",placeholder:"e.g. 98765 43210",value:x.phone,onChange:m=>M({...x,phone:m.target.value})})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{htmlFor:"course",children:"Select Course *"}),y.jsxs("select",{id:"course",value:x.course,onChange:m=>M({...x,course:m.target.value}),children:[y.jsx("optgroup",{label:"Classroom / Offline Courses (Sambalpur)",children:su.map(m=>y.jsxs("option",{value:m.title,children:[m.title," (",m.fee,")"]},m.id))}),y.jsx("optgroup",{label:"Live Online Certificate Courses",children:yh.map(m=>y.jsxs("option",{value:`${m.title} (Online)`,children:[m.title," — ",m.duration," (",m.price," + Certificate)"]},m.id))}),y.jsx("optgroup",{label:"Development Services",children:Mh.map(m=>y.jsxs("option",{value:`Service: ${m.title}`,children:[m.title," (",m.priceRange,")"]},m.id))})]})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{htmlFor:"batch",children:"Preferred Batch Timing"}),y.jsx("select",{id:"batch",value:x.batch,onChange:m=>M({...x,batch:m.target.value}),children:rx.map(m=>y.jsx("option",{value:m,children:m},m))})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{htmlFor:"level",children:"Current Skill Level"}),y.jsxs("select",{id:"level",value:x.level,onChange:m=>M({...x,level:m.target.value}),children:[y.jsx("option",{children:"Beginner (Starting Fresh)"}),y.jsx("option",{children:"Government Exam Aspirant (SSC / OSSC / Court)"}),y.jsx("option",{children:"Intermediate (Looking to Increase Speed)"})]})]}),y.jsxs("div",{className:"form-group",children:[y.jsx("label",{htmlFor:"notes",children:"Questions or Target Exam (Optional)"}),y.jsx("textarea",{id:"notes",rows:2,placeholder:"e.g. Preparing for OSSC Junior Assistant skill test...",value:x.notes,onChange:m=>M({...x,notes:m.target.value})})]}),y.jsx("button",{type:"submit",className:"btn btn-primary",style:{width:"100%"},children:"Confirm Admission Inquiry"})]})]}),y.jsxs("div",{id:"location",className:"location-card",children:[y.jsx("span",{className:"section-eyebrow",children:"Visit Our Campus"}),y.jsx("h2",{children:"Find Us in Sambalpur"}),y.jsx("iframe",{title:"Jaya Typewriting Stenography & Computer Institute Google Map",className:"map-frame",src:"https://maps.google.com/maps?q=Jaya+Typewriting+Stenography+%26+Computer+Institute,+Sambalpur&t=&z=16&ie=UTF8&iwloc=&output=embed",loading:"lazy",referrerPolicy:"no-referrer-when-downgrade"}),y.jsxs("div",{className:"contact-list",children:[y.jsxs("div",{className:"contact-row",children:[y.jsx(Pu,{size:19}),y.jsxs("div",{children:[y.jsx("strong",{children:"Address:"})," ",Zt.address]})]}),y.jsxs("div",{className:"contact-row",children:[y.jsx(fo,{size:19}),y.jsxs("div",{children:[y.jsx("strong",{children:"Phone / Admission Desk:"})," ",y.jsx("a",{href:Zt.phoneHref,style:{color:"var(--navy)",fontWeight:700},children:Zt.phoneDisplay})]})]}),y.jsxs("div",{className:"contact-row",children:[y.jsx(ix,{size:19}),y.jsxs("div",{children:[y.jsx("strong",{children:"Timings:"})," ",Zt.hours]})]})]}),y.jsxs("div",{style:{display:"flex",flexWrap:"wrap",gap:"0.75rem",marginTop:"1.35rem"},children:[y.jsxs("a",{href:Zt.mapsPlaceUrl,target:"_blank",rel:"noreferrer",className:"btn btn-navy",children:[y.jsx(IS,{size:16}),"Open in Google Maps"]}),y.jsxs("a",{href:`https://wa.me/${Zt.whatsappNumber}`,target:"_blank",rel:"noreferrer",className:"btn btn-whatsapp",children:[y.jsx(Ap,{size:17}),"WhatsApp Us"]})]})]})]})]}),y.jsx("footer",{className:"footer",children:y.jsxs("div",{className:"container",children:[y.jsxs("div",{className:"footer-grid",children:[y.jsxs("div",{children:[y.jsxs("div",{className:"brand",style:{marginBottom:"0.85rem"},children:[y.jsx(ox,{className:"brand-crest"}),y.jsxs("div",{className:"brand-text",children:[y.jsx("strong",{style:{color:"#ffffff"},children:Zt.name}),y.jsx("span",{style:{color:"#94a3b8"},children:"Serving Sambalpur Since 1991"})]})]}),y.jsx("p",{style:{fontSize:"0.88rem",maxWidth:"42ch",margin:0},children:"Dedicated to quality training in Stenography, Manual & Computer Typing, Tally Prime, DCA, and Programming for government and corporate careers."})]}),y.jsxs("div",{children:[y.jsx("h4",{children:"Popular Courses"}),y.jsxs("ul",{className:"footer-links",children:[y.jsx("li",{children:y.jsx("a",{href:"#courses",children:"Stenography (₹500 – ₹750)"})}),y.jsx("li",{children:y.jsx("a",{href:"#courses",children:"Manual & Computer Typing"})}),y.jsx("li",{children:y.jsx("a",{href:"#courses",children:"Tally Prime with GST"})}),y.jsx("li",{children:y.jsx("a",{href:"#courses",children:"DCA & Advanced MS Excel"})}),y.jsx("li",{children:y.jsx("a",{href:"#courses",children:"C, C++, Java & Video Editing"})})]})]}),y.jsxs("div",{children:[y.jsx("h4",{children:"Quick Contact"}),y.jsxs("ul",{className:"footer-links",children:[y.jsx("li",{children:y.jsxs("a",{href:Zt.phoneHref,children:["Call: ",Zt.phoneDisplay]})}),y.jsx("li",{children:y.jsx("a",{href:"#admission",children:"Online Admission Inquiry"})}),y.jsx("li",{children:y.jsx("a",{href:"#gallery",children:"Campus Photo Gallery"})}),y.jsx("li",{children:y.jsx("a",{href:Zt.mapsPlaceUrl,target:"_blank",rel:"noreferrer",children:"Google Maps Directions"})})]})]})]}),y.jsxs("div",{className:"footer-bottom",children:[y.jsxs("span",{children:["© ",new Date().getFullYear()," ",Zt.name,". All rights reserved."]}),y.jsx("span",{children:"Naya Para Hindi High School Lane, Near Ashoka Hotel, Sambalpur, Odisha 768001"})]})]})}),y.jsxs("div",{className:"mobile-sticky-bar",children:[y.jsxs("a",{href:Zt.phoneHref,className:"btn btn-navy btn-sm",children:[y.jsx(fo,{size:16}),"Call Now"]}),y.jsxs("a",{href:"#admission",className:"btn btn-primary btn-sm",children:[y.jsx(Tp,{size:16}),"Apply Admission"]})]}),y.jsx(Gb,{paymentTarget:p,onClose:()=>g(null)}),d!==null&&N[d]&&y.jsx("div",{className:"lightbox-backdrop",onClick:()=>h(null),role:"dialog","aria-modal":"true","aria-label":"Campus Photo Viewer",children:y.jsxs("div",{className:"lightbox-dialog",onClick:m=>m.stopPropagation(),children:[y.jsx("button",{type:"button",className:"lightbox-close","aria-label":"Close photo viewer",onClick:()=>h(null),children:y.jsx(Cp,{size:20})}),y.jsx("img",{className:"lightbox-img",src:N[d].src,alt:N[d].title}),y.jsxs("div",{className:"lightbox-footer",children:[y.jsxs("div",{children:[y.jsx("h4",{style:{marginBottom:"0.2rem"},children:N[d].title}),y.jsx("p",{style:{margin:0,fontSize:"0.86rem",color:"var(--text-muted)"},children:N[d].caption})]}),y.jsxs("div",{className:"lightbox-nav",children:[y.jsx("button",{type:"button",className:"btn btn-outline btn-sm","aria-label":"Previous photo",onClick:()=>h((d-1+N.length)%N.length),children:y.jsx(zE,{size:18})}),y.jsx("button",{type:"button",className:"btn btn-outline btn-sm","aria-label":"Next photo",onClick:()=>h((d+1)%N.length),children:y.jsx(HE,{size:18})})]})]})]})})]})}ME.createRoot(document.getElementById("root")).render(y.jsx(pE.StrictMode,{children:y.jsx(hw,{})}));
