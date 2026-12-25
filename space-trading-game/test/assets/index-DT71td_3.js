(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const r of document.querySelectorAll('link[rel="modulepreload"]'))i(r);new MutationObserver(r=>{for(const s of r)if(s.type==="childList")for(const a of s.addedNodes)a.tagName==="LINK"&&a.rel==="modulepreload"&&i(a)}).observe(document,{childList:!0,subtree:!0});function t(r){const s={};return r.integrity&&(s.integrity=r.integrity),r.referrerPolicy&&(s.referrerPolicy=r.referrerPolicy),r.crossOrigin==="use-credentials"?s.credentials="include":r.crossOrigin==="anonymous"?s.credentials="omit":s.credentials="same-origin",s}function i(r){if(r.ep)return;r.ep=!0;const s=t(r);fetch(r.href,s)}})();const Xi=10,qi=250,ei={food:{name:"Food supplies",icon:"🌾"},machinery:{name:"Machinery",icon:"⚙️"}},Zt={Greenhaven:{name:"Greenhaven",description:"A calm agricultural world. Its farms feed nearby colonies, while modest industry keeps machinery in demand.",economy:"Agricultural",government:"Stable civilian",security:"Moderate",piracy:"Low–moderate",technology:"Low–moderate",prices:{food:8,machinery:32},destinationSummary:"Industrial · Higher technology"},Ironfall:{name:"Ironfall",description:"An industrial system built around heavy manufacturing. Food is imported, while machinery is plentiful.",economy:"Industrial",government:"Corporate administration",security:"Moderate",piracy:"Moderate",technology:"Higher",prices:{food:18,machinery:20},destinationSummary:"Agricultural · Stable civilian"}},xu=()=>new Date().toLocaleTimeString([],{hour:"2-digit",minute:"2-digit"}),Ir=n=>({time:xu(),message:n}),ll=n=>Object.values(n).reduce((e,t)=>e+t,0),ul=n=>Object.hasOwn(ei,n);function Es(n){const e=n?.cargo&&typeof n.cargo=="object"?n.cargo:{},t=Array.isArray(n?.log)?n.log.slice(0,30).filter(i=>i&&typeof i.time=="string"&&typeof i.message=="string").map(i=>({time:i.time.slice(0,32),message:i.message.slice(0,300)})):[];return{location:Object.hasOwn(Zt,n?.location)?n.location:"Greenhaven",credits:Number.isSafeInteger(n?.credits)&&n.credits>=0?n.credits:0,cargo:{food:Number.isSafeInteger(e.food)&&e.food>=0?e.food:0,machinery:Number.isSafeInteger(e.machinery)&&e.machinery>=0?e.machinery:0},shipShields:Number.isFinite(n?.shipShields)?Math.max(0,Math.min(100,n.shipShields)):100,shipHull:Number.isFinite(n?.shipHull)?Math.max(0,Math.min(100,n.shipHull)):100,capacity:Xi,plannedDestinationSystemId:Object.hasOwn(Zt,n?.plannedDestinationSystemId)?n.plannedDestinationSystemId:null,trips:Number.isSafeInteger(n?.trips)&&n.trips>=0?n.trips:0,log:t,dockingComputerInstalled:n?.dockingComputerInstalled===!0,criminality:Number.isFinite(n?.criminality)?Math.max(0,Math.min(100,n.criminality)):0,checkpointedAt:typeof n?.checkpointedAt=="string"&&Number.isFinite(Date.parse(n.checkpointedAt))?n.checkpointedAt:new Date().toISOString()}}function mo(n){return n&&typeof n=="object"&&!Array.isArray(n)&&Object.hasOwn(Zt,n.location)&&Number.isSafeInteger(n.credits)&&n.credits>=0&&n.cargo&&typeof n.cargo=="object"&&!Array.isArray(n.cargo)&&Number.isSafeInteger(n.cargo.food)&&n.cargo.food>=0&&Number.isSafeInteger(n.cargo.machinery)&&n.cargo.machinery>=0&&n.cargo.food+n.cargo.machinery<=Xi&&Number.isSafeInteger(n.trips)&&n.trips>=0&&(n.criminality===void 0||Number.isFinite(n.criminality)&&n.criminality>=0&&n.criminality<=100)&&(n.shipShields===void 0||Number.isFinite(n.shipShields)&&n.shipShields>=0&&n.shipShields<=100)&&(n.shipHull===void 0||Number.isFinite(n.shipHull)&&n.shipHull>=0&&n.shipHull<=100)&&(n.plannedDestinationSystemId===void 0||n.plannedDestinationSystemId===null||Object.hasOwn(Zt,n.plannedDestinationSystemId))&&(n.checkpointedAt===void 0||n.checkpointedAt===null||typeof n.checkpointedAt=="string"&&Number.isFinite(Date.parse(n.checkpointedAt)))&&Array.isArray(n.log)&&n.log.length<=30&&n.log.every(e=>e&&typeof e.time=="string"&&typeof e.message=="string")}function dl(n,e=n?.location){if(!n||typeof n!="object"||Array.isArray(n)||!Object.hasOwn(Zt,e))return n;const t={...n,location:e},i=Array.isArray(n.stationCheckpoints)?n.stationCheckpoints.filter(mo).slice(-3).map(Es):[],r=Es(t);return i.length&&i[i.length-1].location===e?i[i.length-1]=r:i.push(r),{...t,stationCheckpoints:i.slice(-3)}}function go(n){return!n||typeof n!="object"||Array.isArray(n)?[]:(Array.isArray(n.stationCheckpoints)?n.stationCheckpoints:[]).filter(mo).slice(-3).reverse().map(e=>({...e,cargo:{...e.cargo},log:e.log.map(t=>({...t}))}))}function hl(n,e=0){if(!n||typeof n!="object"||Array.isArray(n))return n;const t=go(n);if(!Number.isInteger(e)||e<0||e>=t.length)return n;const i=t[e];return{...n,...i,cargo:{...i.cargo},log:i.log.map(r=>({time:r.time,message:r.message})),stationCheckpoints:[...t].reverse()}}function Su(n){return hl(n,0)}function ki(){const n={credits:500,location:"Greenhaven",plannedDestinationSystemId:null,cargo:{food:0,machinery:0},shipShields:100,shipHull:100,capacity:Xi,trips:0,log:[Ir("Welcome aboard. Your freighter is docked at Greenhaven. Find a trade route and make your first credits.")],dockingComputerInstalled:!1,criminality:0,stationCheckpoints:[],savedAt:null};return n.stationCheckpoints=[Es(n)],n}function jt(n,e=null){return{state:n,error:e}}function yu(n,e,t=1){if(!ul(e))return jt(n,"That commodity is not available.");if(!Number.isInteger(t)||t<1)return jt(n,"Choose a valid quantity.");const i=Zt[n.location].prices[e];if(ll(n.cargo)+t>n.capacity)return jt(n,"Not enough free cargo space.");const r=i*t;if(r>n.credits)return jt(n,"You do not have enough credits for that purchase.");const s={...n,credits:n.credits-r,cargo:{...n.cargo,[e]:n.cargo[e]+t},log:[Ir(`Bought ${t} ${ei[e].name.toLowerCase()} for ₡${r.toLocaleString()}.`),...n.log].slice(0,30)};return jt(s)}function Mu(n){return n.dockingComputerInstalled===!0?jt(n,"Docking computer is already installed."):n.credits<qi?jt(n,"You do not have enough credits for the docking computer."):jt({...n,credits:n.credits-qi,dockingComputerInstalled:!0,log:[Ir(`Installed docking computer upgrade for ₡${qi}.`),...n.log].slice(0,30)})}function Eu(n,e,t=1){if(!ul(e))return jt(n,"That commodity is not available.");if(!Number.isInteger(t)||t<1)return jt(n,"Choose a valid quantity.");if(t>n.cargo[e])return jt(n,"You do not have that much cargo to sell.");const i=Zt[n.location].prices[e]*t,r={...n,credits:n.credits+i,cargo:{...n.cargo,[e]:n.cargo[e]-t},log:[Ir(`Sold ${t} ${ei[e].name.toLowerCase()} for ₡${i.toLocaleString()}.`),...n.log].slice(0,30)};return jt(r)}function Tu(n,e,{eventRoll:t=Math.random(),effectRoll:i=Math.random()}={}){if(!Object.hasOwn(Zt,e)||e===n.location)return jt(n,"That destination is not available.");let r={...n,location:e,trips:n.trips+1,cargo:{...n.cargo}},s=null;if(t<.2)if(i<.5){const o=Math.min(10,r.credits);r.credits-=o,s=`A customs inspection delayed your arrival. Port fees: ₡${o}.`}else{const o=Object.keys(r.cargo).filter(c=>r.cargo[c]>0);if(o.length){const c=o[i<.75?0:o.length-1];r.cargo[c]-=1,s=`Turbulence damaged one unit of ${ei[c].name.toLowerCase()}.`}else{const c=Math.min(10,r.credits);r.credits-=c,s=`Rough passage caused minor repairs costing ₡${c}.`}}const a=s?`Arrived at ${e}. ${s}`:`Arrived safely at ${e}. No travel incident.`;return r.log=[Ir(a),...n.log].slice(0,30),{state:r,error:null,event:s}}function ps(n){return ll(n.cargo)}function fl(n,e,t="starfarer-save-v1"){e.setItem(t,JSON.stringify({...n,savedAt:new Date().toISOString()}))}function pl(n,e="starfarer-save-v1"){try{const t=n.getItem(e);if(!t)return ki();const i=JSON.parse(t);if(!(i&&typeof i=="object"&&!Array.isArray(i)&&Object.hasOwn(Zt,i.location)&&Number.isSafeInteger(i.credits)&&i.credits>=0&&i.cargo&&typeof i.cargo=="object"&&!Array.isArray(i.cargo)&&Number.isSafeInteger(i.cargo.food)&&Number.isSafeInteger(i.cargo.machinery)&&i.cargo.food>=0&&i.cargo.machinery>=0&&i.cargo.food+i.cargo.machinery<=Xi&&Number.isSafeInteger(i.trips)&&i.trips>=0&&(i.savedAt===void 0||i.savedAt===null||typeof i.savedAt=="string"&&Number.isFinite(Date.parse(i.savedAt)))&&(i.criminality===void 0||Number.isFinite(i.criminality)&&i.criminality>=0&&i.criminality<=100)&&(i.shipShields===void 0||Number.isFinite(i.shipShields)&&i.shipShields>=0&&i.shipShields<=100)&&(i.shipHull===void 0||Number.isFinite(i.shipHull)&&i.shipHull>=0&&i.shipHull<=100)&&(i.plannedDestinationSystemId===void 0||i.plannedDestinationSystemId===null||Object.hasOwn(Zt,i.plannedDestinationSystemId))))return ki();const s=Array.isArray(i.log)?i.log.slice(0,30).filter(c=>c&&typeof c.time=="string"&&typeof c.message=="string").map(c=>({time:c.time.slice(0,32),message:c.message.slice(0,300)})):ki().log,a={...ki(),location:i.location,plannedDestinationSystemId:i.plannedDestinationSystemId??null,credits:i.credits,cargo:{food:i.cargo.food,machinery:i.cargo.machinery},shipShields:Number.isFinite(i.shipShields)?i.shipShields:100,shipHull:Number.isFinite(i.shipHull)?i.shipHull:100,trips:i.trips,dockingComputerInstalled:i.dockingComputerInstalled===!0,criminality:Number.isFinite(i.criminality)?i.criminality:0,log:s,capacity:Xi,savedAt:i.savedAt??null},o=Array.isArray(i.stationCheckpoints)&&i.stationCheckpoints.length<=3?i.stationCheckpoints.filter(mo).slice(-3).map(c=>({location:c.location,credits:c.credits,cargo:{food:c.cargo.food,machinery:c.cargo.machinery},shipShields:Number.isFinite(c.shipShields)?c.shipShields:100,shipHull:Number.isFinite(c.shipHull)?c.shipHull:100,capacity:Xi,trips:c.trips,log:c.log.map(l=>({time:l.time.slice(0,32),message:l.message.slice(0,300)})),dockingComputerInstalled:c.dockingComputerInstalled===!0,criminality:Number.isFinite(c.criminality)?c.criminality:0,plannedDestinationSystemId:c.plannedDestinationSystemId??null,checkpointedAt:c.checkpointedAt??null})):[];return a.criminality=Number.isFinite(i.criminality)?i.criminality:0,a.stationCheckpoints=o.length?o:[Es(a)],a}catch{return ki()}}const Mn=Object.freeze({STATION:"STATION",FLIGHT:"FLIGHT"}),En=Object.freeze({DOCKED:"DOCKED",UNDOCKED:"UNDOCKED"});function ml({currentSystemId:n="Greenhaven",plannedDestinationSystemId:e=null}={}){if(!["Greenhaven","Ironfall"].includes(n))throw new RangeError("Unknown current system");if(e!==null&&!["Greenhaven","Ironfall"].includes(e))throw new RangeError("Unknown planned destination");return e===n&&(e=null),{mode:Mn.STATION,currentSystemId:n,plannedDestinationSystemId:e,dockingState:En.DOCKED,transitioning:!1,activeShipState:null}}function bu(n,e){return n.mode!==Mn.STATION||n.dockingState!==En.DOCKED?{ok:!1,error:"Destination planning is available only while docked."}:!["Greenhaven","Ironfall"].includes(e)||e===n.currentSystemId?{ok:!1,error:"Choose a different known system."}:{ok:!0,session:{...n,plannedDestinationSystemId:e}}}function Au(n){return n.mode!==Mn.STATION||n.dockingState!==En.DOCKED||n.transitioning?{ok:!1,error:"Launch is available only while docked at a station."}:{ok:!0,session:{...n,mode:Mn.FLIGHT,dockingState:En.UNDOCKED}}}function wu(n){const e=n.plannedDestinationSystemId;return n.mode!==Mn.FLIGHT||n.dockingState!==En.UNDOCKED||n.transitioning||!["Greenhaven","Ironfall"].includes(e)||e===n.currentSystemId?{ok:!1,error:"No valid hyperspace jump is available."}:{ok:!0,destination:e,session:{...n,currentSystemId:e,mode:Mn.FLIGHT,dockingState:En.UNDOCKED}}}function ks(n){return n.mode!==Mn.FLIGHT||n.dockingState!==En.UNDOCKED||n.transitioning?{ok:!1,error:"Docking is not available in the current session state."}:{ok:!0,session:{...n,mode:Mn.STATION,dockingState:En.DOCKED,activeShipState:null}}}function Ru(n,e){return n.mode!==Mn.FLIGHT||n.dockingState!==En.UNDOCKED||!e?n:{...n,activeShipState:e}}function pn(n){return n.mode===Mn.STATION&&n.dockingState===En.DOCKED&&!n.transitioning}function _o(n){const e=["Greenhaven","Ironfall"].includes(n?.location)?n.location:"Greenhaven",t=["Greenhaven","Ironfall"].includes(n?.plannedDestinationSystemId)&&n.plannedDestinationSystemId!==e?n.plannedDestinationSystemId:null;return ml({currentSystemId:e,plannedDestinationSystemId:t})}const vo="180",Cu=0,Zo=1,Pu=2,gl=1,Du=2,Dn=3,ii=0,Ht=1,Ln=2,ti=0,Yi=1,Sr=2,Jo=3,Qo=4,Iu=5,mi=100,Lu=101,Nu=102,Uu=103,Fu=104,Ou=200,zu=201,Bu=202,Hu=203,Ma=204,Ea=205,ku=206,Gu=207,Vu=208,Wu=209,Xu=210,qu=211,Yu=212,$u=213,ju=214,Ta=0,ba=1,Aa=2,Ji=3,wa=4,Ra=5,Ca=6,Pa=7,_l=0,Ku=1,Zu=2,ni=0,Ju=1,Qu=2,ed=3,td=4,nd=5,id=6,rd=7,vl=300,Qi=301,er=302,Da=303,Ia=304,Ns=306,La=1e3,xi=1001,Na=1002,fn=1003,sd=1004,Hr=1005,xn=1006,Gs=1007,Si=1008,Tn=1009,xl=1010,Sl=1011,br=1012,xo=1013,yi=1014,Un=1015,Lr=1016,So=1017,yo=1018,Ar=1020,yl=35902,Ml=35899,El=1021,Tl=1022,hn=1023,wr=1026,Rr=1027,bl=1028,Mo=1029,Al=1030,Eo=1031,To=1033,ms=33776,gs=33777,_s=33778,vs=33779,Ua=35840,Fa=35841,Oa=35842,za=35843,Ba=36196,Ha=37492,ka=37496,Ga=37808,Va=37809,Wa=37810,Xa=37811,qa=37812,Ya=37813,$a=37814,ja=37815,Ka=37816,Za=37817,Ja=37818,Qa=37819,eo=37820,to=37821,no=36492,io=36494,ro=36495,so=36283,ao=36284,oo=36285,co=36286,ad=3200,od=3201,wl=0,cd=1,Zn="",Yt="srgb",tr="srgb-linear",Ts="linear",ct="srgb",wi=7680,ec=519,ld=512,ud=513,dd=514,Rl=515,hd=516,fd=517,pd=518,md=519,tc=35044,gd=35048,nc="300 es",Sn=2e3,bs=2001;class sr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const wt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let ic=1234567;const yr=Math.PI/180,Cr=180/Math.PI;function ar(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(wt[n&255]+wt[n>>8&255]+wt[n>>16&255]+wt[n>>24&255]+"-"+wt[e&255]+wt[e>>8&255]+"-"+wt[e>>16&15|64]+wt[e>>24&255]+"-"+wt[t&63|128]+wt[t>>8&255]+"-"+wt[t>>16&255]+wt[t>>24&255]+wt[i&255]+wt[i>>8&255]+wt[i>>16&255]+wt[i>>24&255]).toLowerCase()}function Ze(n,e,t){return Math.max(e,Math.min(t,n))}function bo(n,e){return(n%e+e)%e}function _d(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function vd(n,e,t){return n!==e?(t-n)/(e-n):0}function Mr(n,e,t){return(1-t)*n+t*e}function xd(n,e,t,i){return Mr(n,e,1-Math.exp(-t*i))}function Sd(n,e=1){return e-Math.abs(bo(n,e*2)-e)}function yd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Md(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ed(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Td(n,e){return n+Math.random()*(e-n)}function bd(n){return n*(.5-Math.random())}function Ad(n){n!==void 0&&(ic=n);let e=ic+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function wd(n){return n*yr}function Rd(n){return n*Cr}function Cd(n){return(n&n-1)===0&&n!==0}function Pd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Dd(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Id(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),c=a(t/2),l=s((e+i)/2),d=a((e+i)/2),h=s((e-i)/2),p=a((e-i)/2),f=s((i-e)/2),g=a((i-e)/2);switch(r){case"XYX":n.set(o*d,c*h,c*p,o*l);break;case"YZY":n.set(c*p,o*d,c*h,o*l);break;case"ZXZ":n.set(c*h,c*p,o*d,o*l);break;case"XZX":n.set(o*d,c*g,c*f,o*l);break;case"YXY":n.set(c*f,o*d,c*g,o*l);break;case"ZYZ":n.set(c*g,c*f,o*d,o*l);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Gi(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function It(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ut={DEG2RAD:yr,RAD2DEG:Cr,generateUUID:ar,clamp:Ze,euclideanModulo:bo,mapLinear:_d,inverseLerp:vd,lerp:Mr,damp:xd,pingpong:Sd,smoothstep:yd,smootherstep:Md,randInt:Ed,randFloat:Td,randFloatSpread:bd,seededRandom:Ad,degToRad:wd,radToDeg:Rd,isPowerOfTwo:Cd,ceilPowerOfTwo:Pd,floorPowerOfTwo:Dd,setQuaternionFromProperEuler:Id,normalize:It,denormalize:Gi};class Qe{constructor(e=0,t=0){Qe.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bt{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let c=i[r+0],l=i[r+1],d=i[r+2],h=i[r+3];const p=s[a+0],f=s[a+1],g=s[a+2],_=s[a+3];if(o===0){e[t+0]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h;return}if(o===1){e[t+0]=p,e[t+1]=f,e[t+2]=g,e[t+3]=_;return}if(h!==_||c!==p||l!==f||d!==g){let m=1-o;const u=c*p+l*f+d*g+h*_,v=u>=0?1:-1,S=1-u*u;if(S>Number.EPSILON){const b=Math.sqrt(S),w=Math.atan2(b,u*v);m=Math.sin(m*w)/b,o=Math.sin(o*w)/b}const y=o*v;if(c=c*m+p*y,l=l*m+f*y,d=d*m+g*y,h=h*m+_*y,m===1-o){const b=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=b,l*=b,d*=b,h*=b}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],c=i[r+1],l=i[r+2],d=i[r+3],h=s[a],p=s[a+1],f=s[a+2],g=s[a+3];return e[t]=o*g+d*h+c*f-l*p,e[t+1]=c*g+d*p+l*h-o*f,e[t+2]=l*g+d*f+o*p-c*h,e[t+3]=d*g-o*h-c*p-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(r/2),h=o(s/2),p=c(i/2),f=c(r/2),g=c(s/2);switch(a){case"XYZ":this._x=p*d*h+l*f*g,this._y=l*f*h-p*d*g,this._z=l*d*g+p*f*h,this._w=l*d*h-p*f*g;break;case"YXZ":this._x=p*d*h+l*f*g,this._y=l*f*h-p*d*g,this._z=l*d*g-p*f*h,this._w=l*d*h+p*f*g;break;case"ZXY":this._x=p*d*h-l*f*g,this._y=l*f*h+p*d*g,this._z=l*d*g+p*f*h,this._w=l*d*h-p*f*g;break;case"ZYX":this._x=p*d*h-l*f*g,this._y=l*f*h+p*d*g,this._z=l*d*g-p*f*h,this._w=l*d*h+p*f*g;break;case"YZX":this._x=p*d*h+l*f*g,this._y=l*f*h+p*d*g,this._z=l*d*g-p*f*h,this._w=l*d*h-p*f*g;break;case"XZY":this._x=p*d*h-l*f*g,this._y=l*f*h-p*d*g,this._z=l*d*g+p*f*h,this._w=l*d*h+p*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],p=i+o+h;if(p>0){const f=.5/Math.sqrt(p+1);this._w=.25/f,this._x=(d-c)*f,this._y=(s-l)*f,this._z=(a-r)*f}else if(i>o&&i>h){const f=2*Math.sqrt(1+i-o-h);this._w=(d-c)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+l)/f}else if(o>h){const f=2*Math.sqrt(1+o-i-h);this._w=(s-l)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+h-i-o);this._w=(a-r)/f,this._x=(s+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+a*o+r*l-s*c,this._y=r*d+a*c+s*o-i*l,this._z=s*d+a*l+i*c-r*o,this._w=a*d-i*o-r*c-s*l,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const c=1-o*o;if(c<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const l=Math.sqrt(c),d=Math.atan2(l,o),h=Math.sin((1-t)*d)/l,p=Math.sin(t*d)/l;return this._w=a*h+this._w*p,this._x=i*h+this._x*p,this._y=r*h+this._y*p,this._z=s*h+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class P{constructor(e=0,t=0,i=0){P.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(rc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(rc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,c=e.w,l=2*(a*r-o*i),d=2*(o*t-s*r),h=2*(s*i-a*t);return this.x=t+c*l+a*h-o*d,this.y=i+c*d+o*l-s*h,this.z=r+c*h+s*d-a*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,c=t.z;return this.x=r*c-s*o,this.y=s*a-i*c,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vs.copy(this).projectOnVector(e),this.sub(Vs)}reflect(e){return this.sub(Vs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vs=new P,rc=new Bt;class Xe{constructor(e,t,i,r,s,a,o,c,l){Xe.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l)}set(e,t,i,r,s,a,o,c,l){const d=this.elements;return d[0]=e,d[1]=r,d[2]=o,d[3]=t,d[4]=s,d[5]=c,d[6]=i,d[7]=a,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],d=i[4],h=i[7],p=i[2],f=i[5],g=i[8],_=r[0],m=r[3],u=r[6],v=r[1],S=r[4],y=r[7],b=r[2],w=r[5],R=r[8];return s[0]=a*_+o*v+c*b,s[3]=a*m+o*S+c*w,s[6]=a*u+o*y+c*R,s[1]=l*_+d*v+h*b,s[4]=l*m+d*S+h*w,s[7]=l*u+d*y+h*R,s[2]=p*_+f*v+g*b,s[5]=p*m+f*S+g*w,s[8]=p*u+f*y+g*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*a*d-t*o*l-i*s*d+i*o*c+r*s*l-r*a*c}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*a-o*l,p=o*c-d*s,f=l*s-a*c,g=t*h+i*p+r*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/g;return e[0]=h*_,e[1]=(r*l-d*i)*_,e[2]=(o*i-r*a)*_,e[3]=p*_,e[4]=(d*t-r*c)*_,e[5]=(r*s-o*t)*_,e[6]=f*_,e[7]=(i*c-l*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const c=Math.cos(s),l=Math.sin(s);return this.set(i*c,i*l,-i*(c*a+l*o)+a+e,-r*l,r*c,-r*(-l*a+c*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Ws.makeScale(e,t)),this}rotate(e){return this.premultiply(Ws.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ws.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ws=new Xe;function Cl(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function As(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ld(){const n=As("canvas");return n.style.display="block",n}const sc={};function Pr(n){n in sc||(sc[n]=!0,console.warn(n))}function Nd(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const ac=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oc=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Ud(){const n={enabled:!0,workingColorSpace:tr,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ct&&(r.r=Hn(r.r),r.g=Hn(r.g),r.b=Hn(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ct&&(r.r=$i(r.r),r.g=$i(r.g),r.b=$i(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Zn?Ts:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Pr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Pr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[tr]:{primaries:e,whitePoint:i,transfer:Ts,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Yt},outputColorSpaceConfig:{drawingBufferColorSpace:Yt}},[Yt]:{primaries:e,whitePoint:i,transfer:ct,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Yt}}}),n}const it=Ud();function Hn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function $i(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Ri;class Fd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Ri===void 0&&(Ri=As("canvas")),Ri.width=e.width,Ri.height=e.height;const r=Ri.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Ri}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=As("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Hn(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Hn(t[i]/255)*255):t[i]=Hn(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Od=0;class Ao{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=ar(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Xs(r[a].image)):s.push(Xs(r[a]))}else s=Xs(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Xs(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Fd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let zd=0;const qs=new P;class kt extends sr{constructor(e=kt.DEFAULT_IMAGE,t=kt.DEFAULT_MAPPING,i=xi,r=xi,s=xn,a=Si,o=hn,c=Tn,l=kt.DEFAULT_ANISOTROPY,d=Zn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:zd++}),this.uuid=ar(),this.name="",this.source=new Ao(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Qe(0,0),this.repeat=new Qe(1,1),this.center=new Qe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(qs).x}get height(){return this.source.getSize(qs).y}get depth(){return this.source.getSize(qs).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==vl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case La:e.x=e.x-Math.floor(e.x);break;case xi:e.x=e.x<0?0:1;break;case Na:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case La:e.y=e.y-Math.floor(e.y);break;case xi:e.y=e.y<0?0:1;break;case Na:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}kt.DEFAULT_IMAGE=null;kt.DEFAULT_MAPPING=vl;kt.DEFAULT_ANISOTROPY=1;class lt{constructor(e=0,t=0,i=0,r=1){lt.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const c=e.elements,l=c[0],d=c[4],h=c[8],p=c[1],f=c[5],g=c[9],_=c[2],m=c[6],u=c[10];if(Math.abs(d-p)<.01&&Math.abs(h-_)<.01&&Math.abs(g-m)<.01){if(Math.abs(d+p)<.1&&Math.abs(h+_)<.1&&Math.abs(g+m)<.1&&Math.abs(l+f+u-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const S=(l+1)/2,y=(f+1)/2,b=(u+1)/2,w=(d+p)/4,R=(h+_)/4,D=(g+m)/4;return S>y&&S>b?S<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(S),r=w/i,s=R/i):y>b?y<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(y),i=w/r,s=D/r):b<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(b),i=R/s,r=D/s),this.set(i,r,s,t),this}let v=Math.sqrt((m-g)*(m-g)+(h-_)*(h-_)+(p-d)*(p-d));return Math.abs(v)<.001&&(v=1),this.x=(m-g)/v,this.y=(h-_)/v,this.z=(p-d)/v,this.w=Math.acos((l+f+u-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ze(this.x,e.x,t.x),this.y=Ze(this.y,e.y,t.y),this.z=Ze(this.z,e.z,t.z),this.w=Ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ze(this.x,e,t),this.y=Ze(this.y,e,t),this.z=Ze(this.z,e,t),this.w=Ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Bd extends sr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new lt(0,0,e,t),this.scissorTest=!1,this.viewport=new lt(0,0,e,t);const r={width:e,height:t,depth:i.depth},s=new kt(r);this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){const t={minFilter:xn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Ao(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Mi extends Bd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Pl extends kt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Hd extends kt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=fn,this.minFilter=fn,this.wrapR=xi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Nr{constructor(e=new P(1/0,1/0,1/0),t=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(an.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(an.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=an.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,an):an.fromBufferAttribute(s,a),an.applyMatrix4(e.matrixWorld),this.expandByPoint(an);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kr.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kr.copy(i.boundingBox)),kr.applyMatrix4(e.matrixWorld),this.union(kr)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,an),an.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(dr),Gr.subVectors(this.max,dr),Ci.subVectors(e.a,dr),Pi.subVectors(e.b,dr),Di.subVectors(e.c,dr),Wn.subVectors(Pi,Ci),Xn.subVectors(Di,Pi),ai.subVectors(Ci,Di);let t=[0,-Wn.z,Wn.y,0,-Xn.z,Xn.y,0,-ai.z,ai.y,Wn.z,0,-Wn.x,Xn.z,0,-Xn.x,ai.z,0,-ai.x,-Wn.y,Wn.x,0,-Xn.y,Xn.x,0,-ai.y,ai.x,0];return!Ys(t,Ci,Pi,Di,Gr)||(t=[1,0,0,0,1,0,0,0,1],!Ys(t,Ci,Pi,Di,Gr))?!1:(Vr.crossVectors(Wn,Xn),t=[Vr.x,Vr.y,Vr.z],Ys(t,Ci,Pi,Di,Gr))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,an).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(an).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(An[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),An[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),An[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),An[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),An[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),An[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),An[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),An[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(An),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const An=[new P,new P,new P,new P,new P,new P,new P,new P],an=new P,kr=new Nr,Ci=new P,Pi=new P,Di=new P,Wn=new P,Xn=new P,ai=new P,dr=new P,Gr=new P,Vr=new P,oi=new P;function Ys(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){oi.fromArray(n,s);const o=r.x*Math.abs(oi.x)+r.y*Math.abs(oi.y)+r.z*Math.abs(oi.z),c=e.dot(oi),l=t.dot(oi),d=i.dot(oi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const kd=new Nr,hr=new P,$s=new P;class Ur{constructor(e=new P,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):kd.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;hr.subVectors(e,this.center);const t=hr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(hr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):($s.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(hr.copy(e.center).add($s)),this.expandByPoint(hr.copy(e.center).sub($s))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}const wn=new P,js=new P,Wr=new P,qn=new P,Ks=new P,Xr=new P,Zs=new P;class wo{constructor(e=new P,t=new P(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=wn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wn.copy(this.origin).addScaledVector(this.direction,t),wn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){js.copy(e).add(t).multiplyScalar(.5),Wr.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(js);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Wr),o=qn.dot(this.direction),c=-qn.dot(Wr),l=qn.lengthSq(),d=Math.abs(1-a*a);let h,p,f,g;if(d>0)if(h=a*c-o,p=a*o-c,g=s*d,h>=0)if(p>=-g)if(p<=g){const _=1/d;h*=_,p*=_,f=h*(h+a*p+2*o)+p*(a*h+p+2*c)+l}else p=s,h=Math.max(0,-(a*p+o)),f=-h*h+p*(p+2*c)+l;else p=-s,h=Math.max(0,-(a*p+o)),f=-h*h+p*(p+2*c)+l;else p<=-g?(h=Math.max(0,-(-a*s+o)),p=h>0?-s:Math.min(Math.max(-s,-c),s),f=-h*h+p*(p+2*c)+l):p<=g?(h=0,p=Math.min(Math.max(-s,-c),s),f=p*(p+2*c)+l):(h=Math.max(0,-(a*s+o)),p=h>0?s:Math.min(Math.max(-s,-c),s),f=-h*h+p*(p+2*c)+l);else p=a>0?-s:s,h=Math.max(0,-(a*p+o)),f=-h*h+p*(p+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(js).addScaledVector(Wr,p),f}intersectSphere(e,t){wn.subVectors(e.center,this.origin);const i=wn.dot(this.direction),r=wn.dot(wn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,p=this.origin;return l>=0?(i=(e.min.x-p.x)*l,r=(e.max.x-p.x)*l):(i=(e.max.x-p.x)*l,r=(e.min.x-p.x)*l),d>=0?(s=(e.min.y-p.y)*d,a=(e.max.y-p.y)*d):(s=(e.max.y-p.y)*d,a=(e.min.y-p.y)*d),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),h>=0?(o=(e.min.z-p.z)*h,c=(e.max.z-p.z)*h):(o=(e.max.z-p.z)*h,c=(e.min.z-p.z)*h),i>c||o>r)||((o>i||i!==i)&&(i=o),(c<r||r!==r)&&(r=c),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,wn)!==null}intersectTriangle(e,t,i,r,s){Ks.subVectors(t,e),Xr.subVectors(i,e),Zs.crossVectors(Ks,Xr);let a=this.direction.dot(Zs),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;qn.subVectors(this.origin,e);const c=o*this.direction.dot(Xr.crossVectors(qn,Xr));if(c<0)return null;const l=o*this.direction.dot(Ks.cross(qn));if(l<0||c+l>a)return null;const d=-o*qn.dot(Zs);return d<0?null:this.at(d/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ft{constructor(e,t,i,r,s,a,o,c,l,d,h,p,f,g,_,m){ft.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,c,l,d,h,p,f,g,_,m)}set(e,t,i,r,s,a,o,c,l,d,h,p,f,g,_,m){const u=this.elements;return u[0]=e,u[4]=t,u[8]=i,u[12]=r,u[1]=s,u[5]=a,u[9]=o,u[13]=c,u[2]=l,u[6]=d,u[10]=h,u[14]=p,u[3]=f,u[7]=g,u[11]=_,u[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ft().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Ii.setFromMatrixColumn(e,0).length(),s=1/Ii.setFromMatrixColumn(e,1).length(),a=1/Ii.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(r),l=Math.sin(r),d=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){const p=a*d,f=a*h,g=o*d,_=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=f+g*l,t[5]=p-_*l,t[9]=-o*c,t[2]=_-p*l,t[6]=g+f*l,t[10]=a*c}else if(e.order==="YXZ"){const p=c*d,f=c*h,g=l*d,_=l*h;t[0]=p+_*o,t[4]=g*o-f,t[8]=a*l,t[1]=a*h,t[5]=a*d,t[9]=-o,t[2]=f*o-g,t[6]=_+p*o,t[10]=a*c}else if(e.order==="ZXY"){const p=c*d,f=c*h,g=l*d,_=l*h;t[0]=p-_*o,t[4]=-a*h,t[8]=g+f*o,t[1]=f+g*o,t[5]=a*d,t[9]=_-p*o,t[2]=-a*l,t[6]=o,t[10]=a*c}else if(e.order==="ZYX"){const p=a*d,f=a*h,g=o*d,_=o*h;t[0]=c*d,t[4]=g*l-f,t[8]=p*l+_,t[1]=c*h,t[5]=_*l+p,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=a*c}else if(e.order==="YZX"){const p=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*d,t[4]=_-p*h,t[8]=g*h+f,t[1]=h,t[5]=a*d,t[9]=-o*d,t[2]=-l*d,t[6]=f*h+g,t[10]=p-_*h}else if(e.order==="XZY"){const p=a*c,f=a*l,g=o*c,_=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=p*h+_,t[5]=a*d,t[9]=f*h-g,t[2]=g*h-f,t[6]=o*d,t[10]=_*h+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Gd,e,Vd)}lookAt(e,t,i){const r=this.elements;return Xt.subVectors(e,t),Xt.lengthSq()===0&&(Xt.z=1),Xt.normalize(),Yn.crossVectors(i,Xt),Yn.lengthSq()===0&&(Math.abs(i.z)===1?Xt.x+=1e-4:Xt.z+=1e-4,Xt.normalize(),Yn.crossVectors(i,Xt)),Yn.normalize(),qr.crossVectors(Xt,Yn),r[0]=Yn.x,r[4]=qr.x,r[8]=Xt.x,r[1]=Yn.y,r[5]=qr.y,r[9]=Xt.y,r[2]=Yn.z,r[6]=qr.z,r[10]=Xt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],d=i[1],h=i[5],p=i[9],f=i[13],g=i[2],_=i[6],m=i[10],u=i[14],v=i[3],S=i[7],y=i[11],b=i[15],w=r[0],R=r[4],D=r[8],E=r[12],M=r[1],I=r[5],N=r[9],z=r[13],X=r[2],H=r[6],k=r[10],Z=r[14],G=r[3],ne=r[7],ue=r[11],ve=r[15];return s[0]=a*w+o*M+c*X+l*G,s[4]=a*R+o*I+c*H+l*ne,s[8]=a*D+o*N+c*k+l*ue,s[12]=a*E+o*z+c*Z+l*ve,s[1]=d*w+h*M+p*X+f*G,s[5]=d*R+h*I+p*H+f*ne,s[9]=d*D+h*N+p*k+f*ue,s[13]=d*E+h*z+p*Z+f*ve,s[2]=g*w+_*M+m*X+u*G,s[6]=g*R+_*I+m*H+u*ne,s[10]=g*D+_*N+m*k+u*ue,s[14]=g*E+_*z+m*Z+u*ve,s[3]=v*w+S*M+y*X+b*G,s[7]=v*R+S*I+y*H+b*ne,s[11]=v*D+S*N+y*k+b*ue,s[15]=v*E+S*z+y*Z+b*ve,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],p=e[10],f=e[14],g=e[3],_=e[7],m=e[11],u=e[15];return g*(+s*c*h-r*l*h-s*o*p+i*l*p+r*o*f-i*c*f)+_*(+t*c*f-t*l*p+s*a*p-r*a*f+r*l*d-s*c*d)+m*(+t*l*h-t*o*f-s*a*h+i*a*f+s*o*d-i*l*d)+u*(-r*o*d-t*c*h+t*o*p+r*a*h-i*a*p+i*c*d)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],p=e[10],f=e[11],g=e[12],_=e[13],m=e[14],u=e[15],v=h*m*l-_*p*l+_*c*f-o*m*f-h*c*u+o*p*u,S=g*p*l-d*m*l-g*c*f+a*m*f+d*c*u-a*p*u,y=d*_*l-g*h*l+g*o*f-a*_*f-d*o*u+a*h*u,b=g*h*c-d*_*c-g*o*p+a*_*p+d*o*m-a*h*m,w=t*v+i*S+r*y+s*b;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const R=1/w;return e[0]=v*R,e[1]=(_*p*s-h*m*s-_*r*f+i*m*f+h*r*u-i*p*u)*R,e[2]=(o*m*s-_*c*s+_*r*l-i*m*l-o*r*u+i*c*u)*R,e[3]=(h*c*s-o*p*s-h*r*l+i*p*l+o*r*f-i*c*f)*R,e[4]=S*R,e[5]=(d*m*s-g*p*s+g*r*f-t*m*f-d*r*u+t*p*u)*R,e[6]=(g*c*s-a*m*s-g*r*l+t*m*l+a*r*u-t*c*u)*R,e[7]=(a*p*s-d*c*s+d*r*l-t*p*l-a*r*f+t*c*f)*R,e[8]=y*R,e[9]=(g*h*s-d*_*s-g*i*f+t*_*f+d*i*u-t*h*u)*R,e[10]=(a*_*s-g*o*s+g*i*l-t*_*l-a*i*u+t*o*u)*R,e[11]=(d*o*s-a*h*s-d*i*l+t*h*l+a*i*f-t*o*f)*R,e[12]=b*R,e[13]=(d*_*r-g*h*r+g*i*p-t*_*p-d*i*m+t*h*m)*R,e[14]=(g*o*r-a*_*r-g*i*c+t*_*c+a*i*m-t*o*m)*R,e[15]=(a*h*r-d*o*r+d*i*c-t*h*c-a*i*p+t*o*p)*R,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,c=e.z,l=s*a,d=s*o;return this.set(l*a+i,l*o-r*c,l*c+r*o,0,l*o+r*c,d*o+i,d*c-r*a,0,l*c-r*o,d*c+r*a,s*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,c=t._w,l=s+s,d=a+a,h=o+o,p=s*l,f=s*d,g=s*h,_=a*d,m=a*h,u=o*h,v=c*l,S=c*d,y=c*h,b=i.x,w=i.y,R=i.z;return r[0]=(1-(_+u))*b,r[1]=(f+y)*b,r[2]=(g-S)*b,r[3]=0,r[4]=(f-y)*w,r[5]=(1-(p+u))*w,r[6]=(m+v)*w,r[7]=0,r[8]=(g+S)*R,r[9]=(m-v)*R,r[10]=(1-(p+_))*R,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Ii.set(r[0],r[1],r[2]).length();const a=Ii.set(r[4],r[5],r[6]).length(),o=Ii.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],on.copy(this);const l=1/s,d=1/a,h=1/o;return on.elements[0]*=l,on.elements[1]*=l,on.elements[2]*=l,on.elements[4]*=d,on.elements[5]*=d,on.elements[6]*=d,on.elements[8]*=h,on.elements[9]*=h,on.elements[10]*=h,t.setFromRotationMatrix(on),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=Sn,c=!1){const l=this.elements,d=2*s/(t-e),h=2*s/(i-r),p=(t+e)/(t-e),f=(i+r)/(i-r);let g,_;if(c)g=s/(a-s),_=a*s/(a-s);else if(o===Sn)g=-(a+s)/(a-s),_=-2*a*s/(a-s);else if(o===bs)g=-a/(a-s),_=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=p,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=Sn,c=!1){const l=this.elements,d=2/(t-e),h=2/(i-r),p=-(t+e)/(t-e),f=-(i+r)/(i-r);let g,_;if(c)g=1/(a-s),_=a/(a-s);else if(o===Sn)g=-2/(a-s),_=-(a+s)/(a-s);else if(o===bs)g=-1/(a-s),_=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=p,l[1]=0,l[5]=h,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=_,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Ii=new P,on=new ft,Gd=new P(0,0,0),Vd=new P(1,1,1),Yn=new P,qr=new P,Xt=new P,cc=new ft,lc=new Bt;class Jt{constructor(e=0,t=0,i=0,r=Jt.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],c=r[1],l=r[5],d=r[9],h=r[2],p=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(Ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(p,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ze(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,s));break;case"ZYX":this._y=Math.asin(-Ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(p,f),this._z=Math.atan2(c,s)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Ze(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(p,l),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-d,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return cc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(cc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return lc.setFromEuler(this),this.setFromQuaternion(lc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Jt.DEFAULT_ORDER="XYZ";class Dl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Wd=0;const uc=new P,Li=new Bt,Rn=new ft,Yr=new P,fr=new P,Xd=new P,qd=new Bt,dc=new P(1,0,0),hc=new P(0,1,0),fc=new P(0,0,1),pc={type:"added"},Yd={type:"removed"},Ni={type:"childadded",child:null},Js={type:"childremoved",child:null};class At extends sr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Wd++}),this.uuid=ar(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=At.DEFAULT_UP.clone();const e=new P,t=new Jt,i=new Bt,r=new P(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ft},normalMatrix:{value:new Xe}}),this.matrix=new ft,this.matrixWorld=new ft,this.matrixAutoUpdate=At.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Dl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.multiply(Li),this}rotateOnWorldAxis(e,t){return Li.setFromAxisAngle(e,t),this.quaternion.premultiply(Li),this}rotateX(e){return this.rotateOnAxis(dc,e)}rotateY(e){return this.rotateOnAxis(hc,e)}rotateZ(e){return this.rotateOnAxis(fc,e)}translateOnAxis(e,t){return uc.copy(e).applyQuaternion(this.quaternion),this.position.add(uc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dc,e)}translateY(e){return this.translateOnAxis(hc,e)}translateZ(e){return this.translateOnAxis(fc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Rn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Yr.copy(e):Yr.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),fr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Rn.lookAt(fr,Yr,this.up):Rn.lookAt(Yr,fr,this.up),this.quaternion.setFromRotationMatrix(Rn),r&&(Rn.extractRotation(r.matrixWorld),Li.setFromRotationMatrix(Rn),this.quaternion.premultiply(Li.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(pc),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Yd),Js.child=e,this.dispatchEvent(Js),Js.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Rn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Rn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Rn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(pc),Ni.child=e,this.dispatchEvent(Ni),Ni.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,e,Xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(fr,qd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];s(e.shapes,h)}else s(e.shapes,c)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(s(e.materials,this.material[c]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];r.animations.push(s(e.animations,c))}}if(t){const o=a(e.geometries),c=a(e.materials),l=a(e.textures),d=a(e.images),h=a(e.shapes),p=a(e.skeletons),f=a(e.animations),g=a(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),p.length>0&&(i.skeletons=p),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=r,i;function a(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}At.DEFAULT_UP=new P(0,1,0);At.DEFAULT_MATRIX_AUTO_UPDATE=!0;At.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const cn=new P,Cn=new P,Qs=new P,Pn=new P,Ui=new P,Fi=new P,mc=new P,ea=new P,ta=new P,na=new P,ia=new lt,ra=new lt,sa=new lt;class dn{constructor(e=new P,t=new P,i=new P){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),cn.subVectors(e,t),r.cross(cn);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){cn.subVectors(r,t),Cn.subVectors(i,t),Qs.subVectors(e,t);const a=cn.dot(cn),o=cn.dot(Cn),c=cn.dot(Qs),l=Cn.dot(Cn),d=Cn.dot(Qs),h=a*l-o*o;if(h===0)return s.set(0,0,0),null;const p=1/h,f=(l*c-o*d)*p,g=(a*d-o*c)*p;return s.set(1-f-g,g,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Pn)===null?!1:Pn.x>=0&&Pn.y>=0&&Pn.x+Pn.y<=1}static getInterpolation(e,t,i,r,s,a,o,c){return this.getBarycoord(e,t,i,r,Pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(s,Pn.x),c.addScaledVector(a,Pn.y),c.addScaledVector(o,Pn.z),c)}static getInterpolatedAttribute(e,t,i,r,s,a){return ia.setScalar(0),ra.setScalar(0),sa.setScalar(0),ia.fromBufferAttribute(e,t),ra.fromBufferAttribute(e,i),sa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(ia,s.x),a.addScaledVector(ra,s.y),a.addScaledVector(sa,s.z),a}static isFrontFacing(e,t,i,r){return cn.subVectors(i,t),Cn.subVectors(e,t),cn.cross(Cn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return cn.subVectors(this.c,this.b),Cn.subVectors(this.a,this.b),cn.cross(Cn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return dn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return dn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return dn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return dn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return dn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;Ui.subVectors(r,i),Fi.subVectors(s,i),ea.subVectors(e,i);const c=Ui.dot(ea),l=Fi.dot(ea);if(c<=0&&l<=0)return t.copy(i);ta.subVectors(e,r);const d=Ui.dot(ta),h=Fi.dot(ta);if(d>=0&&h<=d)return t.copy(r);const p=c*h-d*l;if(p<=0&&c>=0&&d<=0)return a=c/(c-d),t.copy(i).addScaledVector(Ui,a);na.subVectors(e,s);const f=Ui.dot(na),g=Fi.dot(na);if(g>=0&&f<=g)return t.copy(s);const _=f*l-c*g;if(_<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(Fi,o);const m=d*g-f*h;if(m<=0&&h-d>=0&&f-g>=0)return mc.subVectors(s,r),o=(h-d)/(h-d+(f-g)),t.copy(r).addScaledVector(mc,o);const u=1/(m+_+p);return a=_*u,o=p*u,t.copy(i).addScaledVector(Ui,a).addScaledVector(Fi,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Il={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$n={h:0,s:0,l:0},$r={h:0,s:0,l:0};function aa(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class Je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,it.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=it.workingColorSpace){return this.r=e,this.g=t,this.b=i,it.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=it.workingColorSpace){if(e=bo(e,1),t=Ze(t,0,1),i=Ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=aa(a,s,e+1/3),this.g=aa(a,s,e),this.b=aa(a,s,e-1/3)}return it.colorSpaceToWorking(this,r),this}setStyle(e,t=Yt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Yt){const i=Il[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Hn(e.r),this.g=Hn(e.g),this.b=Hn(e.b),this}copyLinearToSRGB(e){return this.r=$i(e.r),this.g=$i(e.g),this.b=$i(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Yt){return it.workingToColorSpace(Rt.copy(this),e),Math.round(Ze(Rt.r*255,0,255))*65536+Math.round(Ze(Rt.g*255,0,255))*256+Math.round(Ze(Rt.b*255,0,255))}getHexString(e=Yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=it.workingColorSpace){it.workingToColorSpace(Rt.copy(this),t);const i=Rt.r,r=Rt.g,s=Rt.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let c,l;const d=(o+a)/2;if(o===a)c=0,l=0;else{const h=a-o;switch(l=d<=.5?h/(a+o):h/(2-a-o),a){case i:c=(r-s)/h+(r<s?6:0);break;case r:c=(s-i)/h+2;break;case s:c=(i-r)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=it.workingColorSpace){return it.workingToColorSpace(Rt.copy(this),t),e.r=Rt.r,e.g=Rt.g,e.b=Rt.b,e}getStyle(e=Yt){it.workingToColorSpace(Rt.copy(this),e);const t=Rt.r,i=Rt.g,r=Rt.b;return e!==Yt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL($n),this.setHSL($n.h+e,$n.s+t,$n.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL($n),e.getHSL($r);const i=Mr($n.h,$r.h,t),r=Mr($n.s,$r.s,t),s=Mr($n.l,$r.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Rt=new Je;Je.NAMES=Il;let $d=0;class bi extends sr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=ar(),this.name="",this.type="Material",this.blending=Yi,this.side=ii,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ma,this.blendDst=Ea,this.blendEquation=mi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Je(0,0,0),this.blendAlpha=0,this.depthFunc=Ji,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=wi,this.stencilZFail=wi,this.stencilZPass=wi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Yi&&(i.blending=this.blending),this.side!==ii&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Ma&&(i.blendSrc=this.blendSrc),this.blendDst!==Ea&&(i.blendDst=this.blendDst),this.blendEquation!==mi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ji&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ec&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==wi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==wi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==wi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const c=s[o];delete c.metadata,a.push(c)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}class nr extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const St=new P,jr=new Qe;let jd=0;class Kt{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:jd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=tc,this.updateRanges=[],this.gpuType=Un,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)jr.fromBufferAttribute(this,t),jr.applyMatrix3(e),this.setXY(t,jr.x,jr.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix3(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyMatrix4(e),this.setXYZ(t,St.x,St.y,St.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.applyNormalMatrix(e),this.setXYZ(t,St.x,St.y,St.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)St.fromBufferAttribute(this,t),St.transformDirection(e),this.setXYZ(t,St.x,St.y,St.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Gi(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=It(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Gi(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Gi(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Gi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Gi(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array),r=It(r,this.array),s=It(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==tc&&(e.usage=this.usage),e}}class Ll extends Kt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Nl extends Kt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class xt extends Kt{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Kd=0;const rn=new ft,oa=new At,Oi=new P,qt=new Nr,pr=new Nr,Tt=new P;class Pt extends sr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=ar(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cl(e)?Nl:Ll)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return rn.makeRotationFromQuaternion(e),this.applyMatrix4(rn),this}rotateX(e){return rn.makeRotationX(e),this.applyMatrix4(rn),this}rotateY(e){return rn.makeRotationY(e),this.applyMatrix4(rn),this}rotateZ(e){return rn.makeRotationZ(e),this.applyMatrix4(rn),this}translate(e,t,i){return rn.makeTranslation(e,t,i),this.applyMatrix4(rn),this}scale(e,t,i){return rn.makeScale(e,t,i),this.applyMatrix4(rn),this}lookAt(e){return oa.lookAt(e),oa.updateMatrix(),this.applyMatrix4(oa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Oi).negate(),this.translate(Oi.x,Oi.y,Oi.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new xt(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Nr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];qt.setFromBufferAttribute(s),this.morphTargetsRelative?(Tt.addVectors(this.boundingBox.min,qt.min),this.boundingBox.expandByPoint(Tt),Tt.addVectors(this.boundingBox.max,qt.max),this.boundingBox.expandByPoint(Tt)):(this.boundingBox.expandByPoint(qt.min),this.boundingBox.expandByPoint(qt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ur);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(e){const i=this.boundingSphere.center;if(qt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];pr.setFromBufferAttribute(o),this.morphTargetsRelative?(Tt.addVectors(qt.min,pr.min),qt.expandByPoint(Tt),Tt.addVectors(qt.max,pr.max),qt.expandByPoint(Tt)):(qt.expandByPoint(pr.min),qt.expandByPoint(pr.max))}qt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Tt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Tt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)Tt.fromBufferAttribute(o,l),c&&(Oi.fromBufferAttribute(e,l),Tt.add(Oi)),r=Math.max(r,i.distanceToSquared(Tt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Kt(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],c=[];for(let D=0;D<i.count;D++)o[D]=new P,c[D]=new P;const l=new P,d=new P,h=new P,p=new Qe,f=new Qe,g=new Qe,_=new P,m=new P;function u(D,E,M){l.fromBufferAttribute(i,D),d.fromBufferAttribute(i,E),h.fromBufferAttribute(i,M),p.fromBufferAttribute(s,D),f.fromBufferAttribute(s,E),g.fromBufferAttribute(s,M),d.sub(l),h.sub(l),f.sub(p),g.sub(p);const I=1/(f.x*g.y-g.x*f.y);isFinite(I)&&(_.copy(d).multiplyScalar(g.y).addScaledVector(h,-f.y).multiplyScalar(I),m.copy(h).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(I),o[D].add(_),o[E].add(_),o[M].add(_),c[D].add(m),c[E].add(m),c[M].add(m))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let D=0,E=v.length;D<E;++D){const M=v[D],I=M.start,N=M.count;for(let z=I,X=I+N;z<X;z+=3)u(e.getX(z+0),e.getX(z+1),e.getX(z+2))}const S=new P,y=new P,b=new P,w=new P;function R(D){b.fromBufferAttribute(r,D),w.copy(b);const E=o[D];S.copy(E),S.sub(b.multiplyScalar(b.dot(E))).normalize(),y.crossVectors(w,E);const I=y.dot(c[D])<0?-1:1;a.setXYZW(D,S.x,S.y,S.z,I)}for(let D=0,E=v.length;D<E;++D){const M=v[D],I=M.start,N=M.count;for(let z=I,X=I+N;z<X;z+=3)R(e.getX(z+0)),R(e.getX(z+1)),R(e.getX(z+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Kt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let p=0,f=i.count;p<f;p++)i.setXYZ(p,0,0,0);const r=new P,s=new P,a=new P,o=new P,c=new P,l=new P,d=new P,h=new P;if(e)for(let p=0,f=e.count;p<f;p+=3){const g=e.getX(p+0),_=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,m),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,_),l.fromBufferAttribute(i,m),o.add(d),c.add(d),l.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(_,c.x,c.y,c.z),i.setXYZ(m,l.x,l.y,l.z)}else for(let p=0,f=t.count;p<f;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),a.fromBufferAttribute(t,p+2),d.subVectors(a,s),h.subVectors(r,s),d.cross(h),i.setXYZ(p+0,d.x,d.y,d.z),i.setXYZ(p+1,d.x,d.y,d.z),i.setXYZ(p+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Tt.fromBufferAttribute(e,t),Tt.normalize(),e.setXYZ(t,Tt.x,Tt.y,Tt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,h=o.normalized,p=new l.constructor(c.length*d);let f=0,g=0;for(let _=0,m=c.length;_<m;_++){o.isInterleavedBufferAttribute?f=c[_]*o.data.stride+o.offset:f=c[_]*d;for(let u=0;u<d;u++)p[g++]=l[f++]}return new Kt(p,d,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pt,i=this.index.array,r=this.attributes;for(const o in r){const c=r[o],l=e(c,i);t.setAttribute(o,l)}const s=this.morphAttributes;for(const o in s){const c=[],l=s[o];for(let d=0,h=l.length;d<h;d++){const p=l[d],f=e(p,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,c=a.length;o<c;o++){const l=a[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const r={};let s=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,p=l.length;h<p;h++){const f=l[h];d.push(f.toJSON(e.data))}d.length>0&&(r[c]=d,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const l in r){const d=r[l];this.setAttribute(l,d.clone(t))}const s=e.morphAttributes;for(const l in s){const d=[],h=s[l];for(let p=0,f=h.length;p<f;p++)d.push(h[p].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let l=0,d=a.length;l<d;l++){const h=a[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gc=new ft,ci=new wo,Kr=new Ur,_c=new P,Zr=new P,Jr=new P,Qr=new P,ca=new P,es=new P,vc=new P,ts=new P;class We extends At{constructor(e=new Pt,t=new nr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){es.set(0,0,0);for(let c=0,l=s.length;c<l;c++){const d=o[c],h=s[c];d!==0&&(ca.fromBufferAttribute(h,e),a?es.addScaledVector(ca,d):es.addScaledVector(ca.sub(t),d))}t.add(es)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Kr.copy(i.boundingSphere),Kr.applyMatrix4(s),ci.copy(e.ray).recast(e.near),!(Kr.containsPoint(ci.origin)===!1&&(ci.intersectSphere(Kr,_c)===null||ci.origin.distanceToSquared(_c)>(e.far-e.near)**2))&&(gc.copy(s).invert(),ci.copy(e.ray).applyMatrix4(gc),!(i.boundingBox!==null&&ci.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ci)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,c=s.attributes.position,l=s.attributes.uv,d=s.attributes.uv1,h=s.attributes.normal,p=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const m=p[g],u=a[m.materialIndex],v=Math.max(m.start,f.start),S=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,b=S;y<b;y+=3){const w=o.getX(y),R=o.getX(y+1),D=o.getX(y+2);r=ns(this,u,e,i,l,d,h,w,R,D),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=g,u=_;m<u;m+=3){const v=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);r=ns(this,a,e,i,l,d,h,v,S,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(c!==void 0)if(Array.isArray(a))for(let g=0,_=p.length;g<_;g++){const m=p[g],u=a[m.materialIndex],v=Math.max(m.start,f.start),S=Math.min(c.count,Math.min(m.start+m.count,f.start+f.count));for(let y=v,b=S;y<b;y+=3){const w=y,R=y+1,D=y+2;r=ns(this,u,e,i,l,d,h,w,R,D),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const g=Math.max(0,f.start),_=Math.min(c.count,f.start+f.count);for(let m=g,u=_;m<u;m+=3){const v=m,S=m+1,y=m+2;r=ns(this,a,e,i,l,d,h,v,S,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Zd(n,e,t,i,r,s,a,o){let c;if(e.side===Ht?c=i.intersectTriangle(a,s,r,!0,o):c=i.intersectTriangle(r,s,a,e.side===ii,o),c===null)return null;ts.copy(o),ts.applyMatrix4(n.matrixWorld);const l=t.ray.origin.distanceTo(ts);return l<t.near||l>t.far?null:{distance:l,point:ts.clone(),object:n}}function ns(n,e,t,i,r,s,a,o,c,l){n.getVertexPosition(o,Zr),n.getVertexPosition(c,Jr),n.getVertexPosition(l,Qr);const d=Zd(n,e,t,i,Zr,Jr,Qr,vc);if(d){const h=new P;dn.getBarycoord(vc,Zr,Jr,Qr,h),r&&(d.uv=dn.getInterpolatedAttribute(r,o,c,l,h,new Qe)),s&&(d.uv1=dn.getInterpolatedAttribute(s,o,c,l,h,new Qe)),a&&(d.normal=dn.getInterpolatedAttribute(a,o,c,l,h,new P),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const p={a:o,b:c,c:l,normal:new P,materialIndex:0};dn.getNormal(Zr,Jr,Qr,p.normal),d.face=p,d.barycoord=h}return d}class yt extends Pt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const c=[],l=[],d=[],h=[];let p=0,f=0;g("z","y","x",-1,-1,i,t,e,a,s,0),g("z","y","x",1,-1,i,t,-e,a,s,1),g("x","z","y",1,1,e,i,t,r,a,2),g("x","z","y",1,-1,e,i,-t,r,a,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(c),this.setAttribute("position",new xt(l,3)),this.setAttribute("normal",new xt(d,3)),this.setAttribute("uv",new xt(h,2));function g(_,m,u,v,S,y,b,w,R,D,E){const M=y/R,I=b/D,N=y/2,z=b/2,X=w/2,H=R+1,k=D+1;let Z=0,G=0;const ne=new P;for(let ue=0;ue<k;ue++){const ve=ue*I-z;for(let be=0;be<H;be++){const Ye=be*M-N;ne[_]=Ye*v,ne[m]=ve*S,ne[u]=X,l.push(ne.x,ne.y,ne.z),ne[_]=0,ne[m]=0,ne[u]=w>0?1:-1,d.push(ne.x,ne.y,ne.z),h.push(be/R),h.push(1-ue/D),Z+=1}}for(let ue=0;ue<D;ue++)for(let ve=0;ve<R;ve++){const be=p+ve+H*ue,Ye=p+ve+H*(ue+1),De=p+(ve+1)+H*(ue+1),te=p+(ve+1)+H*ue;c.push(be,Ye,te),c.push(Ye,De,te),G+=6}o.addGroup(f,G,E),f+=G,p+=Z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new yt(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function ir(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Lt(n){const e={};for(let t=0;t<n.length;t++){const i=ir(n[t]);for(const r in i)e[r]=i[r]}return e}function Jd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ul(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:it.workingColorSpace}const Qd={clone:ir,merge:Lt};var eh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,th=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class ri extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=eh,this.fragmentShader=th,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ir(e.uniforms),this.uniformsGroups=Jd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Fl extends At{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ft,this.projectionMatrix=new ft,this.projectionMatrixInverse=new ft,this.coordinateSystem=Sn,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const jn=new P,xc=new Qe,Sc=new Qe;class Ot extends Fl{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Cr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(yr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Cr*2*Math.atan(Math.tan(yr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){jn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(jn.x,jn.y).multiplyScalar(-e/jn.z),jn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(jn.x,jn.y).multiplyScalar(-e/jn.z)}getViewSize(e,t){return this.getViewBounds(e,xc,Sc),t.subVectors(Sc,xc)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(yr*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const c=a.fullWidth,l=a.fullHeight;s+=a.offsetX*r/c,t-=a.offsetY*i/l,r*=a.width/c,i*=a.height/l}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const zi=-90,Bi=1;class nh extends At{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new Ot(zi,Bi,e,t);r.layers=this.layers,this.add(r);const s=new Ot(zi,Bi,e,t);s.layers=this.layers,this.add(s);const a=new Ot(zi,Bi,e,t);a.layers=this.layers,this.add(a);const o=new Ot(zi,Bi,e,t);o.layers=this.layers,this.add(o);const c=new Ot(zi,Bi,e,t);c.layers=this.layers,this.add(c);const l=new Ot(zi,Bi,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,c]=t;for(const l of t)this.remove(l);if(e===Sn)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===bs)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,c,l,d]=this.children,h=e.getRenderTarget(),p=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,c),e.setRenderTarget(i,4,r),e.render(t,l),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,d),e.setRenderTarget(h,p,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Ol extends kt{constructor(e=[],t=Qi,i,r,s,a,o,c,l,d){super(e,t,i,r,s,a,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class ih extends Mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Ol(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new yt(5,5,5),s=new ri({name:"CubemapFromEquirect",uniforms:ir(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ht,blending:ti});s.uniforms.tEquirect.value=t;const a=new We(r,s),o=t.minFilter;return t.minFilter===Si&&(t.minFilter=xn),new nh(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}class yn extends At{constructor(){super(),this.isGroup=!0,this.type="Group"}}const rh={type:"move"};class la{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new yn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new yn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new yn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){a=!0;for(const _ of e.hand.values()){const m=t.getJointPose(_,i),u=this._getHandJoint(l,_);m!==null&&(u.matrix.fromArray(m.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=m.radius),u.visible=m!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],p=d.position.distanceTo(h.position),f=.02,g=.005;l.inputState.pinching&&p>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&p<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(c.matrix.fromArray(s.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,s.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(s.linearVelocity)):c.hasLinearVelocity=!1,s.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(s.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rh)))}return o!==null&&(o.visible=r!==null),c!==null&&(c.visible=s!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new yn;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}class Ro{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Je(e),this.density=t}clone(){return new Ro(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class sh extends At{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Jt,this.environmentIntensity=1,this.environmentRotation=new Jt,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ua=new P,ah=new P,oh=new Xe;class fi{constructor(e=new P(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=ua.subVectors(i,t).cross(ah.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(ua),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||oh.getNormalMatrix(e),r=this.coplanarPoint(ua).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const li=new Ur,ch=new Qe(.5,.5),is=new P;class Co{constructor(e=new fi,t=new fi,i=new fi,r=new fi,s=new fi,a=new fi){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=Sn,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],c=s[2],l=s[3],d=s[4],h=s[5],p=s[6],f=s[7],g=s[8],_=s[9],m=s[10],u=s[11],v=s[12],S=s[13],y=s[14],b=s[15];if(r[0].setComponents(l-a,f-d,u-g,b-v).normalize(),r[1].setComponents(l+a,f+d,u+g,b+v).normalize(),r[2].setComponents(l+o,f+h,u+_,b+S).normalize(),r[3].setComponents(l-o,f-h,u-_,b-S).normalize(),i)r[4].setComponents(c,p,m,y).normalize(),r[5].setComponents(l-c,f-p,u-m,b-y).normalize();else if(r[4].setComponents(l-c,f-p,u-m,b-y).normalize(),t===Sn)r[5].setComponents(l+c,f+p,u+m,b+y).normalize();else if(t===bs)r[5].setComponents(c,p,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),li.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),li.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(li)}intersectsSprite(e){li.center.set(0,0,0);const t=ch.distanceTo(e.center);return li.radius=.7071067811865476+t,li.applyMatrix4(e.matrixWorld),this.intersectsSphere(li)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(is.x=r.normal.x>0?e.max.x:e.min.x,is.y=r.normal.y>0?e.max.y:e.min.y,is.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(is)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Po extends bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ws=new P,Rs=new P,yc=new ft,mr=new wo,rs=new Ur,da=new P,Mc=new P;class zl extends At{constructor(e=new Pt,t=new Po){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)ws.fromBufferAttribute(t,r-1),Rs.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=ws.distanceTo(Rs);e.setAttribute("lineDistance",new xt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),rs.copy(i.boundingSphere),rs.applyMatrix4(r),rs.radius+=s,e.ray.intersectsSphere(rs)===!1)return;yc.copy(r).invert(),mr.copy(e.ray).applyMatrix4(yc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,p=i.attributes.position;if(d!==null){const f=Math.max(0,a.start),g=Math.min(d.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){const u=d.getX(_),v=d.getX(_+1),S=ss(this,e,mr,c,u,v,_);S&&t.push(S)}if(this.isLineLoop){const _=d.getX(g-1),m=d.getX(f),u=ss(this,e,mr,c,_,m,g-1);u&&t.push(u)}}else{const f=Math.max(0,a.start),g=Math.min(p.count,a.start+a.count);for(let _=f,m=g-1;_<m;_+=l){const u=ss(this,e,mr,c,_,_+1,_);u&&t.push(u)}if(this.isLineLoop){const _=ss(this,e,mr,c,g-1,f,g-1);_&&t.push(_)}}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function ss(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(ws.fromBufferAttribute(o,r),Rs.fromBufferAttribute(o,s),t.distanceSqToSegment(ws,Rs,da,Mc)>i)return;da.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(da);if(!(l<e.near||l>e.far))return{distance:l,point:Mc.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Ec=new P,Tc=new P;class lh extends zl{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Ec.fromBufferAttribute(t,r),Tc.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Ec.distanceTo(Tc);e.setAttribute("lineDistance",new xt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bl extends bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Je(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const bc=new ft,lo=new wo,as=new Ur,os=new P;class uh extends At{constructor(e=new Pt,t=new Bl){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),as.copy(i.boundingSphere),as.applyMatrix4(r),as.radius+=s,e.ray.intersectsSphere(as)===!1)return;bc.copy(r).invert(),lo.copy(e.ray).applyMatrix4(bc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=i.index,h=i.attributes.position;if(l!==null){const p=Math.max(0,a.start),f=Math.min(l.count,a.start+a.count);for(let g=p,_=f;g<_;g++){const m=l.getX(g);os.fromBufferAttribute(h,m),Ac(os,m,c,r,e,t,this)}}else{const p=Math.max(0,a.start),f=Math.min(h.count,a.start+a.count);for(let g=p,_=f;g<_;g++)os.fromBufferAttribute(h,g),Ac(os,g,c,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Ac(n,e,t,i,r,s,a){const o=lo.distanceSqToPoint(n);if(o<t){const c=new P;lo.closestPointToPoint(n,c),c.applyMatrix4(i);const l=r.ray.origin.distanceTo(c);if(l<r.near||l>r.far)return;s.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Hl extends kt{constructor(e,t,i=yi,r,s,a,o=fn,c=fn,l,d=wr,h=1){if(d!==wr&&d!==Rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const p={width:e,height:t,depth:h};super(p,r,s,a,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Ao(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}class kl extends kt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class Ei extends Pt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:c};const l=this;r=Math.floor(r),s=Math.floor(s);const d=[],h=[],p=[],f=[];let g=0;const _=[],m=i/2;let u=0;v(),a===!1&&(e>0&&S(!0),t>0&&S(!1)),this.setIndex(d),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(p,3)),this.setAttribute("uv",new xt(f,2));function v(){const y=new P,b=new P;let w=0;const R=(t-e)/i;for(let D=0;D<=s;D++){const E=[],M=D/s,I=M*(t-e)+e;for(let N=0;N<=r;N++){const z=N/r,X=z*c+o,H=Math.sin(X),k=Math.cos(X);b.x=I*H,b.y=-M*i+m,b.z=I*k,h.push(b.x,b.y,b.z),y.set(H,R,k).normalize(),p.push(y.x,y.y,y.z),f.push(z,1-M),E.push(g++)}_.push(E)}for(let D=0;D<r;D++)for(let E=0;E<s;E++){const M=_[E][D],I=_[E+1][D],N=_[E+1][D+1],z=_[E][D+1];(e>0||E!==0)&&(d.push(M,I,z),w+=3),(t>0||E!==s-1)&&(d.push(I,N,z),w+=3)}l.addGroup(u,w,0),u+=w}function S(y){const b=g,w=new Qe,R=new P;let D=0;const E=y===!0?e:t,M=y===!0?1:-1;for(let N=1;N<=r;N++)h.push(0,m*M,0),p.push(0,M,0),f.push(.5,.5),g++;const I=g;for(let N=0;N<=r;N++){const X=N/r*c+o,H=Math.cos(X),k=Math.sin(X);R.x=E*k,R.y=m*M,R.z=E*H,h.push(R.x,R.y,R.z),p.push(0,M,0),w.x=H*.5+.5,w.y=k*.5*M+.5,f.push(w.x,w.y),g++}for(let N=0;N<r;N++){const z=b+N,X=I+N;y===!0?d.push(X,X+1,z):d.push(X+1,X,z),D+=3}l.addGroup(u,D,y===!0?1:2),u+=D}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ei(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Us extends Ei{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new Us(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class Do extends Pt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),l(i),d(),this.setAttribute("position",new xt(s,3)),this.setAttribute("normal",new xt(s.slice(),3)),this.setAttribute("uv",new xt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(v){const S=new P,y=new P,b=new P;for(let w=0;w<t.length;w+=3)f(t[w+0],S),f(t[w+1],y),f(t[w+2],b),c(S,y,b,v)}function c(v,S,y,b){const w=b+1,R=[];for(let D=0;D<=w;D++){R[D]=[];const E=v.clone().lerp(y,D/w),M=S.clone().lerp(y,D/w),I=w-D;for(let N=0;N<=I;N++)N===0&&D===w?R[D][N]=E:R[D][N]=E.clone().lerp(M,N/I)}for(let D=0;D<w;D++)for(let E=0;E<2*(w-D)-1;E++){const M=Math.floor(E/2);E%2===0?(p(R[D][M+1]),p(R[D+1][M]),p(R[D][M])):(p(R[D][M+1]),p(R[D+1][M+1]),p(R[D+1][M]))}}function l(v){const S=new P;for(let y=0;y<s.length;y+=3)S.x=s[y+0],S.y=s[y+1],S.z=s[y+2],S.normalize().multiplyScalar(v),s[y+0]=S.x,s[y+1]=S.y,s[y+2]=S.z}function d(){const v=new P;for(let S=0;S<s.length;S+=3){v.x=s[S+0],v.y=s[S+1],v.z=s[S+2];const y=m(v)/2/Math.PI+.5,b=u(v)/Math.PI+.5;a.push(y,1-b)}g(),h()}function h(){for(let v=0;v<a.length;v+=6){const S=a[v+0],y=a[v+2],b=a[v+4],w=Math.max(S,y,b),R=Math.min(S,y,b);w>.9&&R<.1&&(S<.2&&(a[v+0]+=1),y<.2&&(a[v+2]+=1),b<.2&&(a[v+4]+=1))}}function p(v){s.push(v.x,v.y,v.z)}function f(v,S){const y=v*3;S.x=e[y+0],S.y=e[y+1],S.z=e[y+2]}function g(){const v=new P,S=new P,y=new P,b=new P,w=new Qe,R=new Qe,D=new Qe;for(let E=0,M=0;E<s.length;E+=9,M+=6){v.set(s[E+0],s[E+1],s[E+2]),S.set(s[E+3],s[E+4],s[E+5]),y.set(s[E+6],s[E+7],s[E+8]),w.set(a[M+0],a[M+1]),R.set(a[M+2],a[M+3]),D.set(a[M+4],a[M+5]),b.copy(v).add(S).add(y).divideScalar(3);const I=m(b);_(w,M+0,v,I),_(R,M+2,S,I),_(D,M+4,y,I)}}function _(v,S,y,b){b<0&&v.x===1&&(a[S]=v.x-1),y.x===0&&y.z===0&&(a[S]=b/2/Math.PI+.5)}function m(v){return Math.atan2(v.z,-v.x)}function u(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Do(e.vertices,e.indices,e.radius,e.details)}}class Io extends Do{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new Io(e.radius,e.detail)}}class Fs extends Pt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),c=Math.floor(r),l=o+1,d=c+1,h=e/o,p=t/c,f=[],g=[],_=[],m=[];for(let u=0;u<d;u++){const v=u*p-a;for(let S=0;S<l;S++){const y=S*h-s;g.push(y,-v,0),_.push(0,0,1),m.push(S/o),m.push(1-u/c)}}for(let u=0;u<c;u++)for(let v=0;v<o;v++){const S=v+l*u,y=v+l*(u+1),b=v+1+l*(u+1),w=v+1+l*u;f.push(S,y,w),f.push(y,b,w)}this.setIndex(f),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(_,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fs(e.width,e.height,e.widthSegments,e.heightSegments)}}class Fn extends Pt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const c=Math.min(a+o,Math.PI);let l=0;const d=[],h=new P,p=new P,f=[],g=[],_=[],m=[];for(let u=0;u<=i;u++){const v=[],S=u/i;let y=0;u===0&&a===0?y=.5/t:u===i&&c===Math.PI&&(y=-.5/t);for(let b=0;b<=t;b++){const w=b/t;h.x=-e*Math.cos(r+w*s)*Math.sin(a+S*o),h.y=e*Math.cos(a+S*o),h.z=e*Math.sin(r+w*s)*Math.sin(a+S*o),g.push(h.x,h.y,h.z),p.copy(h).normalize(),_.push(p.x,p.y,p.z),m.push(w+y,1-S),v.push(l++)}d.push(v)}for(let u=0;u<i;u++)for(let v=0;v<t;v++){const S=d[u][v+1],y=d[u][v],b=d[u+1][v],w=d[u+1][v+1];(u!==0||a>0)&&f.push(S,y,w),(u!==i-1||c<Math.PI)&&f.push(y,b,w)}this.setIndex(f),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(_,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Fn(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class rr extends Pt{constructor(e=1,t=.4,i=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:i,tubularSegments:r,arc:s},i=Math.floor(i),r=Math.floor(r);const a=[],o=[],c=[],l=[],d=new P,h=new P,p=new P;for(let f=0;f<=i;f++)for(let g=0;g<=r;g++){const _=g/r*s,m=f/i*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(_),h.y=(e+t*Math.cos(m))*Math.sin(_),h.z=t*Math.sin(m),o.push(h.x,h.y,h.z),d.x=e*Math.cos(_),d.y=e*Math.sin(_),p.subVectors(h,d).normalize(),c.push(p.x,p.y,p.z),l.push(g/r),l.push(f/i)}for(let f=1;f<=i;f++)for(let g=1;g<=r;g++){const _=(r+1)*f+g-1,m=(r+1)*(f-1)+g-1,u=(r+1)*(f-1)+g,v=(r+1)*f+g;a.push(_,m,v),a.push(m,u,v)}this.setIndex(a),this.setAttribute("position",new xt(o,3)),this.setAttribute("normal",new xt(c,3)),this.setAttribute("uv",new xt(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new rr(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}}class zt extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Je(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Je(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=wl,this.normalScale=new Qe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Jt,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}class dh extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class hh extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}class Gl extends At{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Je(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class fh extends Gl{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(At.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Je(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ha=new ft,wc=new P,Rc=new P;class ph{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Qe(512,512),this.mapType=Tn,this.map=null,this.mapPass=null,this.matrix=new ft,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Co,this._frameExtents=new Qe(1,1),this._viewportCount=1,this._viewports=[new lt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;wc.setFromMatrixPosition(e.matrixWorld),t.position.copy(wc),Rc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Rc),t.updateMatrixWorld(),ha.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ha,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ha)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}const Cc=new ft,gr=new P,fa=new P;class mh extends ph{constructor(){super(new Ot(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Qe(4,2),this._viewportCount=6,this._viewports=[new lt(2,1,1,1),new lt(0,1,1,1),new lt(3,1,1,1),new lt(1,1,1,1),new lt(3,0,1,1),new lt(1,0,1,1)],this._cubeDirections=[new P(1,0,0),new P(-1,0,0),new P(0,0,1),new P(0,0,-1),new P(0,1,0),new P(0,-1,0)],this._cubeUps=[new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,1,0),new P(0,0,1),new P(0,0,-1)]}updateMatrices(e,t=0){const i=this.camera,r=this.matrix,s=e.distance||i.far;s!==i.far&&(i.far=s,i.updateProjectionMatrix()),gr.setFromMatrixPosition(e.matrixWorld),i.position.copy(gr),fa.copy(i.position),fa.add(this._cubeDirections[t]),i.up.copy(this._cubeUps[t]),i.lookAt(fa),i.updateMatrixWorld(),r.makeTranslation(-gr.x,-gr.y,-gr.z),Cc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Cc,i.coordinateSystem,i.reversedDepth)}}class gh extends Gl{constructor(e,t,i=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=r,this.shadow=new mh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}}class _h extends Fl{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,c=r-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=l*this.view.offsetX,a=s+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}class vh extends Ot{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}function Pc(n,e,t,i){const r=xh(i);switch(t){case El:return n*e;case bl:return n*e/r.components*r.byteLength;case Mo:return n*e/r.components*r.byteLength;case Al:return n*e*2/r.components*r.byteLength;case Eo:return n*e*2/r.components*r.byteLength;case Tl:return n*e*3/r.components*r.byteLength;case hn:return n*e*4/r.components*r.byteLength;case To:return n*e*4/r.components*r.byteLength;case ms:case gs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case _s:case vs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Fa:case za:return Math.max(n,16)*Math.max(e,8)/4;case Ua:case Oa:return Math.max(n,8)*Math.max(e,8)/2;case Ba:case Ha:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case ka:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ga:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Va:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Wa:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Xa:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case qa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Ya:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case $a:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ja:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ka:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Za:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ja:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Qa:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case eo:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case to:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case no:case io:case ro:return Math.ceil(n/4)*Math.ceil(e/4)*16;case so:case ao:return Math.ceil(n/4)*Math.ceil(e/4)*8;case oo:case co:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function xh(n){switch(n){case Tn:case xl:return{byteLength:1,components:1};case br:case Sl:case Lr:return{byteLength:2,components:1};case So:case yo:return{byteLength:2,components:4};case yi:case xo:case Un:return{byteLength:4,components:1};case yl:case Ml:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:vo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=vo);function Vl(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Sh(n){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,h=l.byteLength,p=n.createBuffer();n.bindBuffer(c,p),n.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=n.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:p,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const d=c.array,h=c.updateRanges;if(n.bindBuffer(l,o),h.length===0)n.bufferSubData(l,0,d);else{h.sort((f,g)=>f.start-g.start);let p=0;for(let f=1;f<h.length;f++){const g=h[p],_=h[f];_.start<=g.start+g.count+1?g.count=Math.max(g.count,_.start+_.count-g.start):(++p,h[p]=_)}h.length=p+1;for(let f=0,g=h.length;f<g;f++){const _=h[f];n.bufferSubData(l,_.start*d.BYTES_PER_ELEMENT,d,_.start,_.count)}c.clearUpdateRanges()}c.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(n.deleteBuffer(c.buffer),e.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:r,remove:s,update:a}}var yh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Mh=`#ifdef USE_ALPHAHASH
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
#endif`,Eh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Th=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ah=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,wh=`#ifdef USE_AOMAP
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
#endif`,Rh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ch=`#ifdef USE_BATCHING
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
#endif`,Ph=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Dh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Ih=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Lh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nh=`#ifdef USE_IRIDESCENCE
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
#endif`,Uh=`#ifdef USE_BUMPMAP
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
#endif`,Fh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Oh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Bh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,kh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Gh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Wh=`#define PI 3.141592653589793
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
} // validated`,Xh=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,qh=`vec3 transformedNormal = objectNormal;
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
#endif`,Yh=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,$h=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,jh=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kh=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Zh="gl_FragColor = linearToOutputTexel( gl_FragColor );",Jh=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Qh=`#ifdef USE_ENVMAP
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
#endif`,ef=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,tf=`#ifdef USE_ENVMAP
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
#endif`,nf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,rf=`#ifdef USE_ENVMAP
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
#endif`,sf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,af=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,of=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,cf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,lf=`#ifdef USE_GRADIENTMAP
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
}`,uf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,df=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,hf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ff=`uniform bool receiveShadow;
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
#endif`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,gf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_f=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,xf=`PhysicalMaterial material;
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
#endif`,Sf=`struct PhysicalMaterial {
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
}`,yf=`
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
#endif`,Mf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ef=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Tf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,bf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Af=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Cf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Pf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Df=`#if defined( USE_POINTS_UV )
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
#endif`,If=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Lf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Nf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Uf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ff=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Of=`#ifdef USE_MORPHTARGETS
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
#endif`,zf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Hf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,kf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Wf=`#ifdef USE_NORMALMAP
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
#endif`,Xf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,qf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Yf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,$f=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Kf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Zf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Jf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Qf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ep=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,tp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,np=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ip=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,rp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,sp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ap=`float getShadowMask() {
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
}`,op=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,cp=`#ifdef USE_SKINNING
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
#endif`,lp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,dp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,hp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,fp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,pp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,mp=`#ifdef USE_TRANSMISSION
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
#endif`,gp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,xp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const yp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Mp=`uniform sampler2D t2D;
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
}`,Ep=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wp=`#include <common>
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
}`,Rp=`#if DEPTH_PACKING == 3200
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
}`,Cp=`#define DISTANCE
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
}`,Pp=`#define DISTANCE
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
}`,Dp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lp=`uniform float scale;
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
}`,Np=`uniform vec3 diffuse;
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
}`,Up=`#include <common>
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
}`,Fp=`uniform vec3 diffuse;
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
}`,Op=`#define LAMBERT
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
}`,zp=`#define LAMBERT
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
}`,Bp=`#define MATCAP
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
}`,Hp=`#define MATCAP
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
}`,kp=`#define NORMAL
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
}`,Gp=`#define NORMAL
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
}`,Vp=`#define PHONG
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
}`,Wp=`#define PHONG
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
}`,Xp=`#define STANDARD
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
}`,qp=`#define STANDARD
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
}`,Yp=`#define TOON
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
}`,$p=`#define TOON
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
}`,jp=`uniform float size;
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
}`,Kp=`uniform vec3 diffuse;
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
}`,Zp=`#include <common>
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
}`,Jp=`uniform vec3 color;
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
}`,Qp=`uniform float rotation;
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
}`,em=`uniform vec3 diffuse;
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
}`,qe={alphahash_fragment:yh,alphahash_pars_fragment:Mh,alphamap_fragment:Eh,alphamap_pars_fragment:Th,alphatest_fragment:bh,alphatest_pars_fragment:Ah,aomap_fragment:wh,aomap_pars_fragment:Rh,batching_pars_vertex:Ch,batching_vertex:Ph,begin_vertex:Dh,beginnormal_vertex:Ih,bsdfs:Lh,iridescence_fragment:Nh,bumpmap_pars_fragment:Uh,clipping_planes_fragment:Fh,clipping_planes_pars_fragment:Oh,clipping_planes_pars_vertex:zh,clipping_planes_vertex:Bh,color_fragment:Hh,color_pars_fragment:kh,color_pars_vertex:Gh,color_vertex:Vh,common:Wh,cube_uv_reflection_fragment:Xh,defaultnormal_vertex:qh,displacementmap_pars_vertex:Yh,displacementmap_vertex:$h,emissivemap_fragment:jh,emissivemap_pars_fragment:Kh,colorspace_fragment:Zh,colorspace_pars_fragment:Jh,envmap_fragment:Qh,envmap_common_pars_fragment:ef,envmap_pars_fragment:tf,envmap_pars_vertex:nf,envmap_physical_pars_fragment:pf,envmap_vertex:rf,fog_vertex:sf,fog_pars_vertex:af,fog_fragment:of,fog_pars_fragment:cf,gradientmap_pars_fragment:lf,lightmap_pars_fragment:uf,lights_lambert_fragment:df,lights_lambert_pars_fragment:hf,lights_pars_begin:ff,lights_toon_fragment:mf,lights_toon_pars_fragment:gf,lights_phong_fragment:_f,lights_phong_pars_fragment:vf,lights_physical_fragment:xf,lights_physical_pars_fragment:Sf,lights_fragment_begin:yf,lights_fragment_maps:Mf,lights_fragment_end:Ef,logdepthbuf_fragment:Tf,logdepthbuf_pars_fragment:bf,logdepthbuf_pars_vertex:Af,logdepthbuf_vertex:wf,map_fragment:Rf,map_pars_fragment:Cf,map_particle_fragment:Pf,map_particle_pars_fragment:Df,metalnessmap_fragment:If,metalnessmap_pars_fragment:Lf,morphinstance_vertex:Nf,morphcolor_vertex:Uf,morphnormal_vertex:Ff,morphtarget_pars_vertex:Of,morphtarget_vertex:zf,normal_fragment_begin:Bf,normal_fragment_maps:Hf,normal_pars_fragment:kf,normal_pars_vertex:Gf,normal_vertex:Vf,normalmap_pars_fragment:Wf,clearcoat_normal_fragment_begin:Xf,clearcoat_normal_fragment_maps:qf,clearcoat_pars_fragment:Yf,iridescence_pars_fragment:$f,opaque_fragment:jf,packing:Kf,premultiplied_alpha_fragment:Zf,project_vertex:Jf,dithering_fragment:Qf,dithering_pars_fragment:ep,roughnessmap_fragment:tp,roughnessmap_pars_fragment:np,shadowmap_pars_fragment:ip,shadowmap_pars_vertex:rp,shadowmap_vertex:sp,shadowmask_pars_fragment:ap,skinbase_vertex:op,skinning_pars_vertex:cp,skinning_vertex:lp,skinnormal_vertex:up,specularmap_fragment:dp,specularmap_pars_fragment:hp,tonemapping_fragment:fp,tonemapping_pars_fragment:pp,transmission_fragment:mp,transmission_pars_fragment:gp,uv_pars_fragment:_p,uv_pars_vertex:vp,uv_vertex:xp,worldpos_vertex:Sp,background_vert:yp,background_frag:Mp,backgroundCube_vert:Ep,backgroundCube_frag:Tp,cube_vert:bp,cube_frag:Ap,depth_vert:wp,depth_frag:Rp,distanceRGBA_vert:Cp,distanceRGBA_frag:Pp,equirect_vert:Dp,equirect_frag:Ip,linedashed_vert:Lp,linedashed_frag:Np,meshbasic_vert:Up,meshbasic_frag:Fp,meshlambert_vert:Op,meshlambert_frag:zp,meshmatcap_vert:Bp,meshmatcap_frag:Hp,meshnormal_vert:kp,meshnormal_frag:Gp,meshphong_vert:Vp,meshphong_frag:Wp,meshphysical_vert:Xp,meshphysical_frag:qp,meshtoon_vert:Yp,meshtoon_frag:$p,points_vert:jp,points_frag:Kp,shadow_vert:Zp,shadow_frag:Jp,sprite_vert:Qp,sprite_frag:em},ge={common:{diffuse:{value:new Je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new Qe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new Je(16777215)},opacity:{value:1},center:{value:new Qe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},_n={basic:{uniforms:Lt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.fog]),vertexShader:qe.meshbasic_vert,fragmentShader:qe.meshbasic_frag},lambert:{uniforms:Lt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Je(0)}}]),vertexShader:qe.meshlambert_vert,fragmentShader:qe.meshlambert_frag},phong:{uniforms:Lt([ge.common,ge.specularmap,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,ge.lights,{emissive:{value:new Je(0)},specular:{value:new Je(1118481)},shininess:{value:30}}]),vertexShader:qe.meshphong_vert,fragmentShader:qe.meshphong_frag},standard:{uniforms:Lt([ge.common,ge.envmap,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.roughnessmap,ge.metalnessmap,ge.fog,ge.lights,{emissive:{value:new Je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag},toon:{uniforms:Lt([ge.common,ge.aomap,ge.lightmap,ge.emissivemap,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.gradientmap,ge.fog,ge.lights,{emissive:{value:new Je(0)}}]),vertexShader:qe.meshtoon_vert,fragmentShader:qe.meshtoon_frag},matcap:{uniforms:Lt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,ge.fog,{matcap:{value:null}}]),vertexShader:qe.meshmatcap_vert,fragmentShader:qe.meshmatcap_frag},points:{uniforms:Lt([ge.points,ge.fog]),vertexShader:qe.points_vert,fragmentShader:qe.points_frag},dashed:{uniforms:Lt([ge.common,ge.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qe.linedashed_vert,fragmentShader:qe.linedashed_frag},depth:{uniforms:Lt([ge.common,ge.displacementmap]),vertexShader:qe.depth_vert,fragmentShader:qe.depth_frag},normal:{uniforms:Lt([ge.common,ge.bumpmap,ge.normalmap,ge.displacementmap,{opacity:{value:1}}]),vertexShader:qe.meshnormal_vert,fragmentShader:qe.meshnormal_frag},sprite:{uniforms:Lt([ge.sprite,ge.fog]),vertexShader:qe.sprite_vert,fragmentShader:qe.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qe.background_vert,fragmentShader:qe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:qe.backgroundCube_vert,fragmentShader:qe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qe.cube_vert,fragmentShader:qe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qe.equirect_vert,fragmentShader:qe.equirect_frag},distanceRGBA:{uniforms:Lt([ge.common,ge.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qe.distanceRGBA_vert,fragmentShader:qe.distanceRGBA_frag},shadow:{uniforms:Lt([ge.lights,ge.fog,{color:{value:new Je(0)},opacity:{value:1}}]),vertexShader:qe.shadow_vert,fragmentShader:qe.shadow_frag}};_n.physical={uniforms:Lt([_n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new Qe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new Je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new Qe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new Je(0)},specularColor:{value:new Je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new Qe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:qe.meshphysical_vert,fragmentShader:qe.meshphysical_frag};const cs={r:0,b:0,g:0},ui=new Jt,tm=new ft;function nm(n,e,t,i,r,s,a){const o=new Je(0);let c=s===!0?0:1,l,d,h=null,p=0,f=null;function g(S){let y=S.isScene===!0?S.background:null;return y&&y.isTexture&&(y=(S.backgroundBlurriness>0?t:e).get(y)),y}function _(S){let y=!1;const b=g(S);b===null?u(o,c):b&&b.isColor&&(u(b,1),y=!0);const w=n.xr.getEnvironmentBlendMode();w==="additive"?i.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||y)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(S,y){const b=g(y);b&&(b.isCubeTexture||b.mapping===Ns)?(d===void 0&&(d=new We(new yt(1,1,1),new ri({name:"BackgroundCubeMaterial",uniforms:ir(_n.backgroundCube.uniforms),vertexShader:_n.backgroundCube.vertexShader,fragmentShader:_n.backgroundCube.fragmentShader,side:Ht,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(w,R,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(d)),ui.copy(y.backgroundRotation),ui.x*=-1,ui.y*=-1,ui.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ui.y*=-1,ui.z*=-1),d.material.uniforms.envMap.value=b,d.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=y.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(tm.makeRotationFromEuler(ui)),d.material.toneMapped=it.getTransfer(b.colorSpace)!==ct,(h!==b||p!==b.version||f!==n.toneMapping)&&(d.material.needsUpdate=!0,h=b,p=b.version,f=n.toneMapping),d.layers.enableAll(),S.unshift(d,d.geometry,d.material,0,0,null)):b&&b.isTexture&&(l===void 0&&(l=new We(new Fs(2,2),new ri({name:"BackgroundMaterial",uniforms:ir(_n.background.uniforms),vertexShader:_n.background.vertexShader,fragmentShader:_n.background.fragmentShader,side:ii,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(l)),l.material.uniforms.t2D.value=b,l.material.uniforms.backgroundIntensity.value=y.backgroundIntensity,l.material.toneMapped=it.getTransfer(b.colorSpace)!==ct,b.matrixAutoUpdate===!0&&b.updateMatrix(),l.material.uniforms.uvTransform.value.copy(b.matrix),(h!==b||p!==b.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,h=b,p=b.version,f=n.toneMapping),l.layers.enableAll(),S.unshift(l,l.geometry,l.material,0,0,null))}function u(S,y){S.getRGB(cs,Ul(n)),i.buffers.color.setClear(cs.r,cs.g,cs.b,y,a)}function v(){d!==void 0&&(d.geometry.dispose(),d.material.dispose(),d=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return o},setClearColor:function(S,y=1){o.set(S),c=y,u(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(S){c=S,u(o,c)},render:_,addToRenderList:m,dispose:v}}function im(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=p(null);let s=r,a=!1;function o(M,I,N,z,X){let H=!1;const k=h(z,N,I);s!==k&&(s=k,l(s.object)),H=f(M,z,N,X),H&&g(M,z,N,X),X!==null&&e.update(X,n.ELEMENT_ARRAY_BUFFER),(H||a)&&(a=!1,y(M,I,N,z),X!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(X).buffer))}function c(){return n.createVertexArray()}function l(M){return n.bindVertexArray(M)}function d(M){return n.deleteVertexArray(M)}function h(M,I,N){const z=N.wireframe===!0;let X=i[M.id];X===void 0&&(X={},i[M.id]=X);let H=X[I.id];H===void 0&&(H={},X[I.id]=H);let k=H[z];return k===void 0&&(k=p(c()),H[z]=k),k}function p(M){const I=[],N=[],z=[];for(let X=0;X<t;X++)I[X]=0,N[X]=0,z[X]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:N,attributeDivisors:z,object:M,attributes:{},index:null}}function f(M,I,N,z){const X=s.attributes,H=I.attributes;let k=0;const Z=N.getAttributes();for(const G in Z)if(Z[G].location>=0){const ue=X[G];let ve=H[G];if(ve===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ve=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ve=M.instanceColor)),ue===void 0||ue.attribute!==ve||ve&&ue.data!==ve.data)return!0;k++}return s.attributesNum!==k||s.index!==z}function g(M,I,N,z){const X={},H=I.attributes;let k=0;const Z=N.getAttributes();for(const G in Z)if(Z[G].location>=0){let ue=H[G];ue===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(ue=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(ue=M.instanceColor));const ve={};ve.attribute=ue,ue&&ue.data&&(ve.data=ue.data),X[G]=ve,k++}s.attributes=X,s.attributesNum=k,s.index=z}function _(){const M=s.newAttributes;for(let I=0,N=M.length;I<N;I++)M[I]=0}function m(M){u(M,0)}function u(M,I){const N=s.newAttributes,z=s.enabledAttributes,X=s.attributeDivisors;N[M]=1,z[M]===0&&(n.enableVertexAttribArray(M),z[M]=1),X[M]!==I&&(n.vertexAttribDivisor(M,I),X[M]=I)}function v(){const M=s.newAttributes,I=s.enabledAttributes;for(let N=0,z=I.length;N<z;N++)I[N]!==M[N]&&(n.disableVertexAttribArray(N),I[N]=0)}function S(M,I,N,z,X,H,k){k===!0?n.vertexAttribIPointer(M,I,N,X,H):n.vertexAttribPointer(M,I,N,z,X,H)}function y(M,I,N,z){_();const X=z.attributes,H=N.getAttributes(),k=I.defaultAttributeValues;for(const Z in H){const G=H[Z];if(G.location>=0){let ne=X[Z];if(ne===void 0&&(Z==="instanceMatrix"&&M.instanceMatrix&&(ne=M.instanceMatrix),Z==="instanceColor"&&M.instanceColor&&(ne=M.instanceColor)),ne!==void 0){const ue=ne.normalized,ve=ne.itemSize,be=e.get(ne);if(be===void 0)continue;const Ye=be.buffer,De=be.type,te=be.bytesPerElement,V=De===n.INT||De===n.UNSIGNED_INT||ne.gpuType===xo;if(ne.isInterleavedBufferAttribute){const $=ne.data,pe=$.stride,Ae=ne.offset;if($.isInstancedInterleavedBuffer){for(let he=0;he<G.locationSize;he++)u(G.location+he,$.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let he=0;he<G.locationSize;he++)m(G.location+he);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let he=0;he<G.locationSize;he++)S(G.location+he,ve/G.locationSize,De,ue,pe*te,(Ae+ve/G.locationSize*he)*te,V)}else{if(ne.isInstancedBufferAttribute){for(let $=0;$<G.locationSize;$++)u(G.location+$,ne.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=ne.meshPerAttribute*ne.count)}else for(let $=0;$<G.locationSize;$++)m(G.location+$);n.bindBuffer(n.ARRAY_BUFFER,Ye);for(let $=0;$<G.locationSize;$++)S(G.location+$,ve/G.locationSize,De,ue,ve*te,ve/G.locationSize*$*te,V)}}else if(k!==void 0){const ue=k[Z];if(ue!==void 0)switch(ue.length){case 2:n.vertexAttrib2fv(G.location,ue);break;case 3:n.vertexAttrib3fv(G.location,ue);break;case 4:n.vertexAttrib4fv(G.location,ue);break;default:n.vertexAttrib1fv(G.location,ue)}}}}v()}function b(){D();for(const M in i){const I=i[M];for(const N in I){const z=I[N];for(const X in z)d(z[X].object),delete z[X];delete I[N]}delete i[M]}}function w(M){if(i[M.id]===void 0)return;const I=i[M.id];for(const N in I){const z=I[N];for(const X in z)d(z[X].object),delete z[X];delete I[N]}delete i[M.id]}function R(M){for(const I in i){const N=i[I];if(N[M.id]===void 0)continue;const z=N[M.id];for(const X in z)d(z[X].object),delete z[X];delete N[M.id]}}function D(){E(),a=!0,s!==r&&(s=r,l(s.object))}function E(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:D,resetDefaultState:E,dispose:b,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:_,enableAttribute:m,disableUnusedAttributes:v}}function rm(n,e,t){let i;function r(l){i=l}function s(l,d){n.drawArrays(i,l,d),t.update(d,i,1)}function a(l,d,h){h!==0&&(n.drawArraysInstanced(i,l,d,h),t.update(d,i,h))}function o(l,d,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,d,0,h);let f=0;for(let g=0;g<h;g++)f+=d[g];t.update(f,i,1)}function c(l,d,h,p){if(h===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<l.length;g++)a(l[g],d[g],p[g]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,d,0,p,0,h);let g=0;for(let _=0;_<h;_++)g+=d[_]*p[_];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function sm(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(R){return!(R!==hn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const D=R===Lr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Tn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==Un&&!D)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),u=n.getParameter(n.MAX_VERTEX_ATTRIBS),v=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=g>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:p,maxTextures:f,maxVertexTextures:g,maxTextureSize:_,maxCubemapSize:m,maxAttributes:u,maxVertexUniforms:v,maxVaryings:S,maxFragmentUniforms:y,vertexTextures:b,maxSamples:w}}function am(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new fi,o=new Xe,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,p){const f=h.length!==0||p||i!==0||r;return r=p,i=h.length,f},this.beginShadows=function(){s=!0,d(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,p){t=d(h,p,0)},this.setState=function(h,p,f){const g=h.clippingPlanes,_=h.clipIntersection,m=h.clipShadows,u=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?d(null):l();else{const v=s?0:i,S=v*4;let y=u.clippingState||null;c.value=y,y=d(g,p,S,f);for(let b=0;b!==S;++b)y[b]=t[b];u.clippingState=y,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,p,f,g){const _=h!==null?h.length:0;let m=null;if(_!==0){if(m=c.value,g!==!0||m===null){const u=f+_*4,v=p.matrixWorldInverse;o.getNormalMatrix(v),(m===null||m.length<u)&&(m=new Float32Array(u));for(let S=0,y=f;S!==_;++S,y+=4)a.copy(h[S]).applyMatrix4(v,o),a.normal.toArray(m,y),m[y+3]=a.constant}c.value=m,c.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,m}}function om(n){let e=new WeakMap;function t(a,o){return o===Da?a.mapping=Qi:o===Ia&&(a.mapping=er),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===Da||o===Ia)if(e.has(a)){const c=e.get(a).texture;return t(c,a.mapping)}else{const c=a.image;if(c&&c.height>0){const l=new ih(c.height);return l.fromEquirectangularTexture(n,a),e.set(a,l),a.addEventListener("dispose",r),t(l.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const c=e.get(o);c!==void 0&&(e.delete(o),c.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}const Vi=4,Dc=[.125,.215,.35,.446,.526,.582],gi=20,pa=new _h,Ic=new Je;let ma=null,ga=0,_a=0,va=!1;const pi=(1+Math.sqrt(5))/2,Hi=1/pi,Lc=[new P(-pi,Hi,0),new P(pi,Hi,0),new P(-Hi,0,pi),new P(Hi,0,pi),new P(0,pi,-Hi),new P(0,pi,Hi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],cm=new P;class Nc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=cm}=s;ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),_a=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,r,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Oc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ma,ga,_a),this._renderer.xr.enabled=va,e.scissorTest=!1,ls(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Qi||e.mapping===er?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ma=this._renderer.getRenderTarget(),ga=this._renderer.getActiveCubeFace(),_a=this._renderer.getActiveMipmapLevel(),va=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:Lr,format:hn,colorSpace:tr,depthBuffer:!1},r=Uc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Uc(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=lm(s)),this._blurMaterial=um(s,e,t)}return r}_compileMaterial(e){const t=new We(this._lodPlanes[0],e);this._renderer.compile(t,pa)}_sceneToCubeUV(e,t,i,r,s){const c=new Ot(90,1,t,i),l=[1,-1,1,1,1,1],d=[1,1,1,-1,-1,-1],h=this._renderer,p=h.autoClear,f=h.toneMapping;h.getClearColor(Ic),h.toneMapping=ni,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));const _=new nr({name:"PMREM.Background",side:Ht,depthWrite:!1,depthTest:!1}),m=new We(new yt,_);let u=!1;const v=e.background;v?v.isColor&&(_.color.copy(v),e.background=null,u=!0):(_.color.copy(Ic),u=!0);for(let S=0;S<6;S++){const y=S%3;y===0?(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x+d[S],s.y,s.z)):y===1?(c.up.set(0,0,l[S]),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y+d[S],s.z)):(c.up.set(0,l[S],0),c.position.set(s.x,s.y,s.z),c.lookAt(s.x,s.y,s.z+d[S]));const b=this._cubeSize;ls(r,y*b,S>2?b:0,b,b),h.setRenderTarget(r),u&&h.render(m,c),h.render(e,c)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=f,h.autoClear=p,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===Qi||e.mapping===er;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Oc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new We(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const c=this._cubeSize;ls(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(a,pa)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=Lc[(r-s-1)%Lc.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const d=3,h=new We(this._lodPlanes[r],l),p=l.uniforms,f=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*gi-1),_=s/g,m=isFinite(s)?1+Math.floor(d*_):gi;m>gi&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gi}`);const u=[];let v=0;for(let R=0;R<gi;++R){const D=R/_,E=Math.exp(-D*D/2);u.push(E),R===0?v+=E:R<m&&(v+=2*E)}for(let R=0;R<u.length;R++)u[R]=u[R]/v;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=u,p.latitudinal.value=a==="latitudinal",o&&(p.poleAxis.value=o);const{_lodMax:S}=this;p.dTheta.value=g,p.mipInt.value=S-i;const y=this._sizeLods[r],b=3*y*(r>S-Vi?r-S+Vi:0),w=4*(this._cubeSize-y);ls(t,b,w,3*y,2*y),c.setRenderTarget(t),c.render(h,pa)}}function lm(n){const e=[],t=[],i=[];let r=n;const s=n-Vi+1+Dc.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let c=1/o;a>n-Vi?c=Dc[a-n+Vi-1]:a===0&&(c=0),i.push(c);const l=1/(o-2),d=-l,h=1+l,p=[d,d,h,d,h,h,d,d,h,h,d,h],f=6,g=6,_=3,m=2,u=1,v=new Float32Array(_*g*f),S=new Float32Array(m*g*f),y=new Float32Array(u*g*f);for(let w=0;w<f;w++){const R=w%3*2/3-1,D=w>2?0:-1,E=[R,D,0,R+2/3,D,0,R+2/3,D+1,0,R,D,0,R+2/3,D+1,0,R,D+1,0];v.set(E,_*g*w),S.set(p,m*g*w);const M=[w,w,w,w,w,w];y.set(M,u*g*w)}const b=new Pt;b.setAttribute("position",new Kt(v,_)),b.setAttribute("uv",new Kt(S,m)),b.setAttribute("faceIndex",new Kt(y,u)),e.push(b),r>Vi&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function Uc(n,e,t){const i=new Mi(n,e,t);return i.texture.mapping=Ns,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ls(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function um(n,e,t){const i=new Float32Array(gi),r=new P(0,1,0);return new ri({name:"SphericalGaussianBlur",defines:{n:gi,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Lo(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Fc(){return new ri({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Lo(),fragmentShader:`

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
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Oc(){return new ri({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Lo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ti,depthTest:!1,depthWrite:!1})}function Lo(){return`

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
	`}function dm(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const c=o.mapping,l=c===Da||c===Ia,d=c===Qi||c===er;if(l||d){let h=e.get(o);const p=h!==void 0?h.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==p)return t===null&&(t=new Nc(n)),h=l?t.fromEquirectangular(o,h):t.fromCubemap(o,h),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),h.texture;if(h!==void 0)return h.texture;{const f=o.image;return l&&f&&f.height>0||d&&f&&r(f)?(t===null&&(t=new Nc(n)),h=l?t.fromEquirectangular(o):t.fromCubemap(o),h.texture.pmremVersion=o.pmremVersion,e.set(o,h),o.addEventListener("dispose",s),h.texture):null}}}return o}function r(o){let c=0;const l=6;for(let d=0;d<l;d++)o[d]!==void 0&&c++;return c===l}function s(o){const c=o.target;c.removeEventListener("dispose",s);const l=e.get(c);l!==void 0&&(e.delete(c),l.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function hm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Pr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function fm(n,e,t,i){const r={},s=new WeakMap;function a(h){const p=h.target;p.index!==null&&e.remove(p.index);for(const g in p.attributes)e.remove(p.attributes[g]);p.removeEventListener("dispose",a),delete r[p.id];const f=s.get(p);f&&(e.remove(f),s.delete(p)),i.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function o(h,p){return r[p.id]===!0||(p.addEventListener("dispose",a),r[p.id]=!0,t.memory.geometries++),p}function c(h){const p=h.attributes;for(const f in p)e.update(p[f],n.ARRAY_BUFFER)}function l(h){const p=[],f=h.index,g=h.attributes.position;let _=0;if(f!==null){const v=f.array;_=f.version;for(let S=0,y=v.length;S<y;S+=3){const b=v[S+0],w=v[S+1],R=v[S+2];p.push(b,w,w,R,R,b)}}else if(g!==void 0){const v=g.array;_=g.version;for(let S=0,y=v.length/3-1;S<y;S+=3){const b=S+0,w=S+1,R=S+2;p.push(b,w,w,R,R,b)}}else return;const m=new(Cl(p)?Nl:Ll)(p,1);m.version=_;const u=s.get(h);u&&e.remove(u),s.set(h,m)}function d(h){const p=s.get(h);if(p){const f=h.index;f!==null&&p.version<f.version&&l(h)}else l(h);return s.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function pm(n,e,t){let i;function r(p){i=p}let s,a;function o(p){s=p.type,a=p.bytesPerElement}function c(p,f){n.drawElements(i,f,s,p*a),t.update(f,i,1)}function l(p,f,g){g!==0&&(n.drawElementsInstanced(i,f,s,p*a,g),t.update(f,i,g))}function d(p,f,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,p,0,g);let m=0;for(let u=0;u<g;u++)m+=f[u];t.update(m,i,1)}function h(p,f,g,_){if(g===0)return;const m=e.get("WEBGL_multi_draw");if(m===null)for(let u=0;u<p.length;u++)l(p[u]/a,f[u],_[u]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,s,p,0,_,0,g);let u=0;for(let v=0;v<g;v++)u+=f[v]*_[v];t.update(u,i,1)}}this.setMode=r,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=h}function mm(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function gm(n,e,t){const i=new WeakMap,r=new lt;function s(a,o,c){const l=a.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let p=i.get(o);if(p===void 0||p.count!==h){let M=function(){D.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var f=M;p!==void 0&&p.texture.dispose();const g=o.morphAttributes.position!==void 0,_=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,u=o.morphAttributes.position||[],v=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;g===!0&&(y=1),_===!0&&(y=2),m===!0&&(y=3);let b=o.attributes.position.count*y,w=1;b>e.maxTextureSize&&(w=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);const R=new Float32Array(b*w*4*h),D=new Pl(R,b,w,h);D.type=Un,D.needsUpdate=!0;const E=y*4;for(let I=0;I<h;I++){const N=u[I],z=v[I],X=S[I],H=b*w*4*I;for(let k=0;k<N.count;k++){const Z=k*E;g===!0&&(r.fromBufferAttribute(N,k),R[H+Z+0]=r.x,R[H+Z+1]=r.y,R[H+Z+2]=r.z,R[H+Z+3]=0),_===!0&&(r.fromBufferAttribute(z,k),R[H+Z+4]=r.x,R[H+Z+5]=r.y,R[H+Z+6]=r.z,R[H+Z+7]=0),m===!0&&(r.fromBufferAttribute(X,k),R[H+Z+8]=r.x,R[H+Z+9]=r.y,R[H+Z+10]=r.z,R[H+Z+11]=X.itemSize===4?r.w:1)}}p={count:h,texture:D,size:new Qe(b,w)},i.set(o,p),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let g=0;for(let m=0;m<l.length;m++)g+=l[m];const _=o.morphTargetsRelative?1:1-g;c.getUniforms().setValue(n,"morphTargetBaseInfluence",_),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",p.texture,t),c.getUniforms().setValue(n,"morphTargetsTextureSize",p.size)}return{update:s}}function _m(n,e,t,i){let r=new WeakMap;function s(c){const l=i.render.frame,d=c.geometry,h=e.get(c,d);if(r.get(h)!==l&&(e.update(h),r.set(h,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),r.get(c)!==l&&(t.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,n.ARRAY_BUFFER),r.set(c,l))),c.isSkinnedMesh){const p=c.skeleton;r.get(p)!==l&&(p.update(),r.set(p,l))}return h}function a(){r=new WeakMap}function o(c){const l=c.target;l.removeEventListener("dispose",o),t.remove(l.instanceMatrix),l.instanceColor!==null&&t.remove(l.instanceColor)}return{update:s,dispose:a}}const Wl=new kt,zc=new Hl(1,1),Xl=new Pl,ql=new Hd,Yl=new Ol,Bc=[],Hc=[],kc=new Float32Array(16),Gc=new Float32Array(9),Vc=new Float32Array(4);function or(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Bc[r];if(s===void 0&&(s=new Float32Array(r),Bc[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Mt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Et(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Os(n,e){let t=Hc[e];t===void 0&&(t=new Int32Array(e),Hc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function vm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function xm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2fv(this.addr,e),Et(t,e)}}function Sm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;n.uniform3fv(this.addr,e),Et(t,e)}}function ym(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4fv(this.addr,e),Et(t,e)}}function Mm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Et(t,e)}else{if(Mt(t,i))return;Vc.set(i),n.uniformMatrix2fv(this.addr,!1,Vc),Et(t,i)}}function Em(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Et(t,e)}else{if(Mt(t,i))return;Gc.set(i),n.uniformMatrix3fv(this.addr,!1,Gc),Et(t,i)}}function Tm(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Et(t,e)}else{if(Mt(t,i))return;kc.set(i),n.uniformMatrix4fv(this.addr,!1,kc),Et(t,i)}}function bm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Am(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2iv(this.addr,e),Et(t,e)}}function wm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3iv(this.addr,e),Et(t,e)}}function Rm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4iv(this.addr,e),Et(t,e)}}function Cm(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Pm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2uiv(this.addr,e),Et(t,e)}}function Dm(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3uiv(this.addr,e),Et(t,e)}}function Im(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4uiv(this.addr,e),Et(t,e)}}function Lm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(zc.compareFunction=Rl,s=zc):s=Wl,t.setTexture2D(e||s,r)}function Nm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||ql,r)}function Um(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Yl,r)}function Fm(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Xl,r)}function Om(n){switch(n){case 5126:return vm;case 35664:return xm;case 35665:return Sm;case 35666:return ym;case 35674:return Mm;case 35675:return Em;case 35676:return Tm;case 5124:case 35670:return bm;case 35667:case 35671:return Am;case 35668:case 35672:return wm;case 35669:case 35673:return Rm;case 5125:return Cm;case 36294:return Pm;case 36295:return Dm;case 36296:return Im;case 35678:case 36198:case 36298:case 36306:case 35682:return Lm;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Um;case 36289:case 36303:case 36311:case 36292:return Fm}}function zm(n,e){n.uniform1fv(this.addr,e)}function Bm(n,e){const t=or(e,this.size,2);n.uniform2fv(this.addr,t)}function Hm(n,e){const t=or(e,this.size,3);n.uniform3fv(this.addr,t)}function km(n,e){const t=or(e,this.size,4);n.uniform4fv(this.addr,t)}function Gm(n,e){const t=or(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Vm(n,e){const t=or(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Wm(n,e){const t=or(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Xm(n,e){n.uniform1iv(this.addr,e)}function qm(n,e){n.uniform2iv(this.addr,e)}function Ym(n,e){n.uniform3iv(this.addr,e)}function $m(n,e){n.uniform4iv(this.addr,e)}function jm(n,e){n.uniform1uiv(this.addr,e)}function Km(n,e){n.uniform2uiv(this.addr,e)}function Zm(n,e){n.uniform3uiv(this.addr,e)}function Jm(n,e){n.uniform4uiv(this.addr,e)}function Qm(n,e,t){const i=this.cache,r=e.length,s=Os(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),Et(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||Wl,s[a])}function eg(n,e,t){const i=this.cache,r=e.length,s=Os(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),Et(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||ql,s[a])}function tg(n,e,t){const i=this.cache,r=e.length,s=Os(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),Et(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Yl,s[a])}function ng(n,e,t){const i=this.cache,r=e.length,s=Os(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),Et(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||Xl,s[a])}function ig(n){switch(n){case 5126:return zm;case 35664:return Bm;case 35665:return Hm;case 35666:return km;case 35674:return Gm;case 35675:return Vm;case 35676:return Wm;case 5124:case 35670:return Xm;case 35667:case 35671:return qm;case 35668:case 35672:return Ym;case 35669:case 35673:return $m;case 5125:return jm;case 36294:return Km;case 36295:return Zm;case 36296:return Jm;case 35678:case 36198:case 36298:case 36306:case 35682:return Qm;case 35679:case 36299:case 36307:return eg;case 35680:case 36300:case 36308:case 36293:return tg;case 36289:case 36303:case 36311:case 36292:return ng}}class rg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Om(t.type)}}class sg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ig(t.type)}}class ag{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const xa=/(\w+)(\])?(\[|\.)?/g;function Wc(n,e){n.seq.push(e),n.map[e.id]=e}function og(n,e,t){const i=n.name,r=i.length;for(xa.lastIndex=0;;){const s=xa.exec(i),a=xa.lastIndex;let o=s[1];const c=s[2]==="]",l=s[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===r){Wc(t,l===void 0?new rg(o,n,e):new sg(o,n,e));break}else{let h=t.map[o];h===void 0&&(h=new ag(o),Wc(t,h)),t=h}}}class xs{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);og(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Xc(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const cg=37297;let lg=0;function ug(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const qc=new Xe;function dg(n){it._getMatrix(qc,it.workingColorSpace,n);const e=`mat3( ${qc.elements.map(t=>t.toFixed(4))} )`;switch(it.getTransfer(n)){case Ts:return[e,"LinearTransferOETF"];case ct:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Yc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";const a=/ERROR: 0:(\d+)/.exec(s);if(a){const o=parseInt(a[1]);return t.toUpperCase()+`

`+s+`

`+ug(n.getShaderSource(e),o)}else return s}function hg(n,e){const t=dg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function fg(n,e){let t;switch(e){case Ju:t="Linear";break;case Qu:t="Reinhard";break;case ed:t="Cineon";break;case td:t="ACESFilmic";break;case id:t="AgX";break;case rd:t="Neutral";break;case nd:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const us=new P;function pg(){it.getLuminanceCoefficients(us);const n=us.x.toFixed(4),e=us.y.toFixed(4),t=us.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function mg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(vr).join(`
`)}function gg(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function _g(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function vr(n){return n!==""}function $c(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function uo(n){return n.replace(vg,Sg)}const xg=new Map;function Sg(n,e){let t=qe[e];if(t===void 0){const i=xg.get(e);if(i!==void 0)t=qe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return uo(t)}const yg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Kc(n){return n.replace(yg,Mg)}function Mg(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Zc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Eg(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===gl?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===Du?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Dn&&(e="SHADOWMAP_TYPE_VSM"),e}function Tg(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Qi:case er:e="ENVMAP_TYPE_CUBE";break;case Ns:e="ENVMAP_TYPE_CUBE_UV";break}return e}function bg(n){let e="ENVMAP_MODE_REFLECTION";return n.envMap&&n.envMapMode===er&&(e="ENVMAP_MODE_REFRACTION"),e}function Ag(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _l:e="ENVMAP_BLENDING_MULTIPLY";break;case Ku:e="ENVMAP_BLENDING_MIX";break;case Zu:e="ENVMAP_BLENDING_ADD";break}return e}function wg(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function Rg(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const c=Eg(t),l=Tg(t),d=bg(t),h=Ag(t),p=wg(t),f=mg(t),g=gg(s),_=r.createProgram();let m,u,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vr).join(`
`),m.length>0&&(m+=`
`),u=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(vr).join(`
`),u.length>0&&(u+=`
`)):(m=[Zc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(vr).join(`
`),u=[Zc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==ni?"#define TONE_MAPPING":"",t.toneMapping!==ni?qe.tonemapping_pars_fragment:"",t.toneMapping!==ni?fg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",qe.colorspace_pars_fragment,hg("linearToOutputTexel",t.outputColorSpace),pg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(vr).join(`
`)),a=uo(a),a=$c(a,t),a=jc(a,t),o=uo(o),o=$c(o,t),o=jc(o,t),a=Kc(a),o=Kc(o),t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,u=["#define varying in",t.glslVersion===nc?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===nc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);const S=v+m+a,y=v+u+o,b=Xc(r,r.VERTEX_SHADER,S),w=Xc(r,r.FRAGMENT_SHADER,y);r.attachShader(_,b),r.attachShader(_,w),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function R(I){if(n.debug.checkShaderErrors){const N=r.getProgramInfoLog(_)||"",z=r.getShaderInfoLog(b)||"",X=r.getShaderInfoLog(w)||"",H=N.trim(),k=z.trim(),Z=X.trim();let G=!0,ne=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(G=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,b,w);else{const ue=Yc(r,b,"vertex"),ve=Yc(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+H+`
`+ue+`
`+ve)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(k===""||Z==="")&&(ne=!1);ne&&(I.diagnostics={runnable:G,programLog:H,vertexShader:{log:k,prefix:m},fragmentShader:{log:Z,prefix:u}})}r.deleteShader(b),r.deleteShader(w),D=new xs(r,_),E=_g(r,_)}let D;this.getUniforms=function(){return D===void 0&&R(this),D};let E;this.getAttributes=function(){return E===void 0&&R(this),E};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(_,cg)),M},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=lg++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=b,this.fragmentShader=w,this}let Cg=0;class Pg{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Dg(e),t.set(e,i)),i}}class Dg{constructor(e){this.id=Cg++,this.code=e,this.usedTimes=0}}function Ig(n,e,t,i,r,s,a){const o=new Dl,c=new Pg,l=new Set,d=[],h=r.logarithmicDepthBuffer,p=r.vertexTextures;let f=r.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(E){return l.add(E),E===0?"uv":`uv${E}`}function m(E,M,I,N,z){const X=N.fog,H=z.geometry,k=E.isMeshStandardMaterial?N.environment:null,Z=(E.isMeshStandardMaterial?t:e).get(E.envMap||k),G=Z&&Z.mapping===Ns?Z.image.height:null,ne=g[E.type];E.precision!==null&&(f=r.getMaxPrecision(E.precision),f!==E.precision&&console.warn("THREE.WebGLProgram.getParameters:",E.precision,"not supported, using",f,"instead."));const ue=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,ve=ue!==void 0?ue.length:0;let be=0;H.morphAttributes.position!==void 0&&(be=1),H.morphAttributes.normal!==void 0&&(be=2),H.morphAttributes.color!==void 0&&(be=3);let Ye,De,te,V;if(ne){const ze=_n[ne];Ye=ze.vertexShader,De=ze.fragmentShader}else Ye=E.vertexShader,De=E.fragmentShader,c.update(E),te=c.getVertexShaderID(E),V=c.getFragmentShaderID(E);const $=n.getRenderTarget(),pe=n.state.buffers.depth.getReversed(),Ae=z.isInstancedMesh===!0,he=z.isBatchedMesh===!0,we=!!E.map,tt=!!E.matcap,C=!!Z,$e=!!E.aoMap,re=!!E.lightMap,oe=!!E.bumpMap,me=!!E.normalMap,ee=!!E.displacementMap,ce=!!E.emissiveMap,Ue=!!E.metalnessMap,pt=!!E.roughnessMap,st=E.anisotropy>0,A=E.clearcoat>0,x=E.dispersion>0,F=E.iridescence>0,j=E.sheen>0,Q=E.transmission>0,Y=st&&!!E.anisotropyMap,Re=A&&!!E.clearcoatMap,le=A&&!!E.clearcoatNormalMap,Me=A&&!!E.clearcoatRoughnessMap,Ee=F&&!!E.iridescenceMap,se=F&&!!E.iridescenceThicknessMap,_e=j&&!!E.sheenColorMap,Ie=j&&!!E.sheenRoughnessMap,Te=!!E.specularMap,fe=!!E.specularColorMap,Be=!!E.specularIntensityMap,L=Q&&!!E.transmissionMap,B=Q&&!!E.thicknessMap,ie=!!E.gradientMap,de=!!E.alphaMap,J=E.alphaTest>0,K=!!E.alphaHash,Se=!!E.extensions;let He=ni;E.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(He=n.toneMapping);const je={shaderID:ne,shaderType:E.type,shaderName:E.name,vertexShader:Ye,fragmentShader:De,defines:E.defines,customVertexShaderID:te,customFragmentShaderID:V,isRawShaderMaterial:E.isRawShaderMaterial===!0,glslVersion:E.glslVersion,precision:f,batching:he,batchingColor:he&&z._colorsTexture!==null,instancing:Ae,instancingColor:Ae&&z.instanceColor!==null,instancingMorph:Ae&&z.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:tr,alphaToCoverage:!!E.alphaToCoverage,map:we,matcap:tt,envMap:C,envMapMode:C&&Z.mapping,envMapCubeUVHeight:G,aoMap:$e,lightMap:re,bumpMap:oe,normalMap:me,displacementMap:p&&ee,emissiveMap:ce,normalMapObjectSpace:me&&E.normalMapType===cd,normalMapTangentSpace:me&&E.normalMapType===wl,metalnessMap:Ue,roughnessMap:pt,anisotropy:st,anisotropyMap:Y,clearcoat:A,clearcoatMap:Re,clearcoatNormalMap:le,clearcoatRoughnessMap:Me,dispersion:x,iridescence:F,iridescenceMap:Ee,iridescenceThicknessMap:se,sheen:j,sheenColorMap:_e,sheenRoughnessMap:Ie,specularMap:Te,specularColorMap:fe,specularIntensityMap:Be,transmission:Q,transmissionMap:L,thicknessMap:B,gradientMap:ie,opaque:E.transparent===!1&&E.blending===Yi&&E.alphaToCoverage===!1,alphaMap:de,alphaTest:J,alphaHash:K,combine:E.combine,mapUv:we&&_(E.map.channel),aoMapUv:$e&&_(E.aoMap.channel),lightMapUv:re&&_(E.lightMap.channel),bumpMapUv:oe&&_(E.bumpMap.channel),normalMapUv:me&&_(E.normalMap.channel),displacementMapUv:ee&&_(E.displacementMap.channel),emissiveMapUv:ce&&_(E.emissiveMap.channel),metalnessMapUv:Ue&&_(E.metalnessMap.channel),roughnessMapUv:pt&&_(E.roughnessMap.channel),anisotropyMapUv:Y&&_(E.anisotropyMap.channel),clearcoatMapUv:Re&&_(E.clearcoatMap.channel),clearcoatNormalMapUv:le&&_(E.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Me&&_(E.clearcoatRoughnessMap.channel),iridescenceMapUv:Ee&&_(E.iridescenceMap.channel),iridescenceThicknessMapUv:se&&_(E.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&_(E.sheenColorMap.channel),sheenRoughnessMapUv:Ie&&_(E.sheenRoughnessMap.channel),specularMapUv:Te&&_(E.specularMap.channel),specularColorMapUv:fe&&_(E.specularColorMap.channel),specularIntensityMapUv:Be&&_(E.specularIntensityMap.channel),transmissionMapUv:L&&_(E.transmissionMap.channel),thicknessMapUv:B&&_(E.thicknessMap.channel),alphaMapUv:de&&_(E.alphaMap.channel),vertexTangents:!!H.attributes.tangent&&(me||st),vertexColors:E.vertexColors,vertexAlphas:E.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!H.attributes.uv&&(we||de),fog:!!X,useFog:E.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:E.flatShading===!0&&E.wireframe===!1,sizeAttenuation:E.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:pe,skinning:z.isSkinnedMesh===!0,morphTargets:H.morphAttributes.position!==void 0,morphNormals:H.morphAttributes.normal!==void 0,morphColors:H.morphAttributes.color!==void 0,morphTargetsCount:ve,morphTextureStride:be,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:E.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:He,decodeVideoTexture:we&&E.map.isVideoTexture===!0&&it.getTransfer(E.map.colorSpace)===ct,decodeVideoTextureEmissive:ce&&E.emissiveMap.isVideoTexture===!0&&it.getTransfer(E.emissiveMap.colorSpace)===ct,premultipliedAlpha:E.premultipliedAlpha,doubleSided:E.side===Ln,flipSided:E.side===Ht,useDepthPacking:E.depthPacking>=0,depthPacking:E.depthPacking||0,index0AttributeName:E.index0AttributeName,extensionClipCullDistance:Se&&E.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Se&&E.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:E.customProgramCacheKey()};return je.vertexUv1s=l.has(1),je.vertexUv2s=l.has(2),je.vertexUv3s=l.has(3),l.clear(),je}function u(E){const M=[];if(E.shaderID?M.push(E.shaderID):(M.push(E.customVertexShaderID),M.push(E.customFragmentShaderID)),E.defines!==void 0)for(const I in E.defines)M.push(I),M.push(E.defines[I]);return E.isRawShaderMaterial===!1&&(v(M,E),S(M,E),M.push(n.outputColorSpace)),M.push(E.customProgramCacheKey),M.join()}function v(E,M){E.push(M.precision),E.push(M.outputColorSpace),E.push(M.envMapMode),E.push(M.envMapCubeUVHeight),E.push(M.mapUv),E.push(M.alphaMapUv),E.push(M.lightMapUv),E.push(M.aoMapUv),E.push(M.bumpMapUv),E.push(M.normalMapUv),E.push(M.displacementMapUv),E.push(M.emissiveMapUv),E.push(M.metalnessMapUv),E.push(M.roughnessMapUv),E.push(M.anisotropyMapUv),E.push(M.clearcoatMapUv),E.push(M.clearcoatNormalMapUv),E.push(M.clearcoatRoughnessMapUv),E.push(M.iridescenceMapUv),E.push(M.iridescenceThicknessMapUv),E.push(M.sheenColorMapUv),E.push(M.sheenRoughnessMapUv),E.push(M.specularMapUv),E.push(M.specularColorMapUv),E.push(M.specularIntensityMapUv),E.push(M.transmissionMapUv),E.push(M.thicknessMapUv),E.push(M.combine),E.push(M.fogExp2),E.push(M.sizeAttenuation),E.push(M.morphTargetsCount),E.push(M.morphAttributeCount),E.push(M.numDirLights),E.push(M.numPointLights),E.push(M.numSpotLights),E.push(M.numSpotLightMaps),E.push(M.numHemiLights),E.push(M.numRectAreaLights),E.push(M.numDirLightShadows),E.push(M.numPointLightShadows),E.push(M.numSpotLightShadows),E.push(M.numSpotLightShadowsWithMaps),E.push(M.numLightProbes),E.push(M.shadowMapType),E.push(M.toneMapping),E.push(M.numClippingPlanes),E.push(M.numClipIntersection),E.push(M.depthPacking)}function S(E,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),M.gradientMap&&o.enable(22),E.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reversedDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),E.push(o.mask)}function y(E){const M=g[E.type];let I;if(M){const N=_n[M];I=Qd.clone(N.uniforms)}else I=E.uniforms;return I}function b(E,M){let I;for(let N=0,z=d.length;N<z;N++){const X=d[N];if(X.cacheKey===M){I=X,++I.usedTimes;break}}return I===void 0&&(I=new Rg(n,M,E,s),d.push(I)),I}function w(E){if(--E.usedTimes===0){const M=d.indexOf(E);d[M]=d[d.length-1],d.pop(),E.destroy()}}function R(E){c.remove(E)}function D(){c.dispose()}return{getParameters:m,getProgramCacheKey:u,getUniforms:y,acquireProgram:b,releaseProgram:w,releaseShaderCache:R,programs:d,dispose:D}}function Lg(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,c){n.get(a)[o]=c}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function Ng(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Jc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Qc(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(h,p,f,g,_,m){let u=n[e];return u===void 0?(u={id:h.id,object:h,geometry:p,material:f,groupOrder:g,renderOrder:h.renderOrder,z:_,group:m},n[e]=u):(u.id=h.id,u.object=h,u.geometry=p,u.material=f,u.groupOrder=g,u.renderOrder=h.renderOrder,u.z=_,u.group=m),e++,u}function o(h,p,f,g,_,m){const u=a(h,p,f,g,_,m);f.transmission>0?i.push(u):f.transparent===!0?r.push(u):t.push(u)}function c(h,p,f,g,_,m){const u=a(h,p,f,g,_,m);f.transmission>0?i.unshift(u):f.transparent===!0?r.unshift(u):t.unshift(u)}function l(h,p){t.length>1&&t.sort(h||Ng),i.length>1&&i.sort(p||Jc),r.length>1&&r.sort(p||Jc)}function d(){for(let h=e,p=n.length;h<p;h++){const f=n[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:c,finish:d,sort:l}}function Ug(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Qc,n.set(i,[a])):r>=s.length?(a=new Qc,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function Fg(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new P,color:new Je};break;case"SpotLight":t={position:new P,direction:new P,color:new Je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new P,color:new Je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new P,skyColor:new Je,groundColor:new Je};break;case"RectAreaLight":t={color:new Je,position:new P,halfWidth:new P,halfHeight:new P};break}return n[e.id]=t,t}}}function Og(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qe,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let zg=0;function Bg(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Hg(n){const e=new Fg,t=Og(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new P);const r=new P,s=new ft,a=new ft;function o(l){let d=0,h=0,p=0;for(let E=0;E<9;E++)i.probe[E].set(0,0,0);let f=0,g=0,_=0,m=0,u=0,v=0,S=0,y=0,b=0,w=0,R=0;l.sort(Bg);for(let E=0,M=l.length;E<M;E++){const I=l[E],N=I.color,z=I.intensity,X=I.distance,H=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=N.r*z,h+=N.g*z,p+=N.b*z;else if(I.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(I.sh.coefficients[k],z);R++}else if(I.isDirectionalLight){const k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){const Z=I.shadow,G=t.get(I);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=H,i.directionalShadowMatrix[f]=I.shadow.matrix,v++}i.directional[f]=k,f++}else if(I.isSpotLight){const k=e.get(I);k.position.setFromMatrixPosition(I.matrixWorld),k.color.copy(N).multiplyScalar(z),k.distance=X,k.coneCos=Math.cos(I.angle),k.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),k.decay=I.decay,i.spot[_]=k;const Z=I.shadow;if(I.map&&(i.spotLightMap[b]=I.map,b++,Z.updateMatrices(I),I.castShadow&&w++),i.spotLightMatrix[_]=Z.matrix,I.castShadow){const G=t.get(I);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,i.spotShadow[_]=G,i.spotShadowMap[_]=H,y++}_++}else if(I.isRectAreaLight){const k=e.get(I);k.color.copy(N).multiplyScalar(z),k.halfWidth.set(I.width*.5,0,0),k.halfHeight.set(0,I.height*.5,0),i.rectArea[m]=k,m++}else if(I.isPointLight){const k=e.get(I);if(k.color.copy(I.color).multiplyScalar(I.intensity),k.distance=I.distance,k.decay=I.decay,I.castShadow){const Z=I.shadow,G=t.get(I);G.shadowIntensity=Z.intensity,G.shadowBias=Z.bias,G.shadowNormalBias=Z.normalBias,G.shadowRadius=Z.radius,G.shadowMapSize=Z.mapSize,G.shadowCameraNear=Z.camera.near,G.shadowCameraFar=Z.camera.far,i.pointShadow[g]=G,i.pointShadowMap[g]=H,i.pointShadowMatrix[g]=I.shadow.matrix,S++}i.point[g]=k,g++}else if(I.isHemisphereLight){const k=e.get(I);k.skyColor.copy(I.color).multiplyScalar(z),k.groundColor.copy(I.groundColor).multiplyScalar(z),i.hemi[u]=k,u++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ge.LTC_FLOAT_1,i.rectAreaLTC2=ge.LTC_FLOAT_2):(i.rectAreaLTC1=ge.LTC_HALF_1,i.rectAreaLTC2=ge.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=p;const D=i.hash;(D.directionalLength!==f||D.pointLength!==g||D.spotLength!==_||D.rectAreaLength!==m||D.hemiLength!==u||D.numDirectionalShadows!==v||D.numPointShadows!==S||D.numSpotShadows!==y||D.numSpotMaps!==b||D.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=m,i.point.length=g,i.hemi.length=u,i.directionalShadow.length=v,i.directionalShadowMap.length=v,i.pointShadow.length=S,i.pointShadowMap.length=S,i.spotShadow.length=y,i.spotShadowMap.length=y,i.directionalShadowMatrix.length=v,i.pointShadowMatrix.length=S,i.spotLightMatrix.length=y+b-w,i.spotLightMap.length=b,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,D.directionalLength=f,D.pointLength=g,D.spotLength=_,D.rectAreaLength=m,D.hemiLength=u,D.numDirectionalShadows=v,D.numPointShadows=S,D.numSpotShadows=y,D.numSpotMaps=b,D.numLightProbes=R,i.version=zg++)}function c(l,d){let h=0,p=0,f=0,g=0,_=0;const m=d.matrixWorldInverse;for(let u=0,v=l.length;u<v;u++){const S=l[u];if(S.isDirectionalLight){const y=i.directional[h];y.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),h++}else if(S.isSpotLight){const y=i.spot[f];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(S.matrixWorld),r.setFromMatrixPosition(S.target.matrixWorld),y.direction.sub(r),y.direction.transformDirection(m),f++}else if(S.isRectAreaLight){const y=i.rectArea[g];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),a.identity(),s.copy(S.matrixWorld),s.premultiply(m),a.extractRotation(s),y.halfWidth.set(S.width*.5,0,0),y.halfHeight.set(0,S.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(S.isPointLight){const y=i.point[p];y.position.setFromMatrixPosition(S.matrixWorld),y.position.applyMatrix4(m),p++}else if(S.isHemisphereLight){const y=i.hemi[_];y.direction.setFromMatrixPosition(S.matrixWorld),y.direction.transformDirection(m),_++}}}return{setup:o,setupView:c,state:i}}function el(n){const e=new Hg(n),t=[],i=[];function r(d){l.camera=d,t.length=0,i.length=0}function s(d){t.push(d)}function a(d){i.push(d)}function o(){e.setup(t)}function c(d){e.setupView(t,d)}const l={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:l,setupLights:o,setupLightsView:c,pushLight:s,pushShadow:a}}function kg(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new el(n),e.set(r,[o])):s>=a.length?(o=new el(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const Gg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Vg=`uniform sampler2D shadow_pass;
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
}`;function Wg(n,e,t){let i=new Co;const r=new Qe,s=new Qe,a=new lt,o=new dh({depthPacking:od}),c=new hh,l={},d=t.maxTextureSize,h={[ii]:Ht,[Ht]:ii,[Ln]:Ln},p=new ri({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qe},radius:{value:4}},vertexShader:Gg,fragmentShader:Vg}),f=p.clone();f.defines.HORIZONTAL_PASS=1;const g=new Pt;g.setAttribute("position",new Kt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new We(g,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=gl;let u=this.type;this.render=function(w,R,D){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;const E=n.getRenderTarget(),M=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),N=n.state;N.setBlending(ti),N.buffers.depth.getReversed()===!0?N.buffers.color.setClear(0,0,0,0):N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);const z=u!==Dn&&this.type===Dn,X=u===Dn&&this.type!==Dn;for(let H=0,k=w.length;H<k;H++){const Z=w[H],G=Z.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Z,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;r.copy(G.mapSize);const ne=G.getFrameExtents();if(r.multiply(ne),s.copy(G.mapSize),(r.x>d||r.y>d)&&(r.x>d&&(s.x=Math.floor(d/ne.x),r.x=s.x*ne.x,G.mapSize.x=s.x),r.y>d&&(s.y=Math.floor(d/ne.y),r.y=s.y*ne.y,G.mapSize.y=s.y)),G.map===null||z===!0||X===!0){const ve=this.type!==Dn?{minFilter:fn,magFilter:fn}:{};G.map!==null&&G.map.dispose(),G.map=new Mi(r.x,r.y,ve),G.map.texture.name=Z.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();const ue=G.getViewportCount();for(let ve=0;ve<ue;ve++){const be=G.getViewport(ve);a.set(s.x*be.x,s.y*be.y,s.x*be.z,s.y*be.w),N.viewport(a),G.updateMatrices(Z,ve),i=G.getFrustum(),y(R,D,G.camera,Z,this.type)}G.isPointLightShadow!==!0&&this.type===Dn&&v(G,D),G.needsUpdate=!1}u=this.type,m.needsUpdate=!1,n.setRenderTarget(E,M,I)};function v(w,R){const D=e.update(_);p.defines.VSM_SAMPLES!==w.blurSamples&&(p.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,p.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Mi(r.x,r.y)),p.uniforms.shadow_pass.value=w.map.texture,p.uniforms.resolution.value=w.mapSize,p.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,D,p,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,D,f,_,null)}function S(w,R,D,E){let M=null;const I=D.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(I!==void 0)M=I;else if(M=D.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const N=M.uuid,z=R.uuid;let X=l[N];X===void 0&&(X={},l[N]=X);let H=X[z];H===void 0&&(H=M.clone(),X[z]=H,R.addEventListener("dispose",b)),M=H}if(M.visible=R.visible,M.wireframe=R.wireframe,E===Dn?M.side=R.shadowSide!==null?R.shadowSide:R.side:M.side=R.shadowSide!==null?R.shadowSide:h[R.side],M.alphaMap=R.alphaMap,M.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,M.map=R.map,M.clipShadows=R.clipShadows,M.clippingPlanes=R.clippingPlanes,M.clipIntersection=R.clipIntersection,M.displacementMap=R.displacementMap,M.displacementScale=R.displacementScale,M.displacementBias=R.displacementBias,M.wireframeLinewidth=R.wireframeLinewidth,M.linewidth=R.linewidth,D.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const N=n.properties.get(M);N.light=D}return M}function y(w,R,D,E,M){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&M===Dn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(D.matrixWorldInverse,w.matrixWorld);const z=e.update(w),X=w.material;if(Array.isArray(X)){const H=z.groups;for(let k=0,Z=H.length;k<Z;k++){const G=H[k],ne=X[G.materialIndex];if(ne&&ne.visible){const ue=S(w,ne,E,M);w.onBeforeShadow(n,w,R,D,z,ue,G),n.renderBufferDirect(D,null,z,ue,w,G),w.onAfterShadow(n,w,R,D,z,ue,G)}}}else if(X.visible){const H=S(w,X,E,M);w.onBeforeShadow(n,w,R,D,z,H,null),n.renderBufferDirect(D,null,z,H,w,null),w.onAfterShadow(n,w,R,D,z,H,null)}}const N=w.children;for(let z=0,X=N.length;z<X;z++)y(N[z],R,D,E,M)}function b(w){w.target.removeEventListener("dispose",b);for(const D in l){const E=l[D],M=w.target.uuid;M in E&&(E[M].dispose(),delete E[M])}}}const Xg={[Ta]:ba,[Aa]:Ca,[wa]:Pa,[Ji]:Ra,[ba]:Ta,[Ca]:Aa,[Pa]:wa,[Ra]:Ji};function qg(n,e){function t(){let L=!1;const B=new lt;let ie=null;const de=new lt(0,0,0,0);return{setMask:function(J){ie!==J&&!L&&(n.colorMask(J,J,J,J),ie=J)},setLocked:function(J){L=J},setClear:function(J,K,Se,He,je){je===!0&&(J*=He,K*=He,Se*=He),B.set(J,K,Se,He),de.equals(B)===!1&&(n.clearColor(J,K,Se,He),de.copy(B))},reset:function(){L=!1,ie=null,de.set(-1,0,0,0)}}}function i(){let L=!1,B=!1,ie=null,de=null,J=null;return{setReversed:function(K){if(B!==K){const Se=e.get("EXT_clip_control");K?Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.ZERO_TO_ONE_EXT):Se.clipControlEXT(Se.LOWER_LEFT_EXT,Se.NEGATIVE_ONE_TO_ONE_EXT),B=K;const He=J;J=null,this.setClear(He)}},getReversed:function(){return B},setTest:function(K){K?$(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(K){ie!==K&&!L&&(n.depthMask(K),ie=K)},setFunc:function(K){if(B&&(K=Xg[K]),de!==K){switch(K){case Ta:n.depthFunc(n.NEVER);break;case ba:n.depthFunc(n.ALWAYS);break;case Aa:n.depthFunc(n.LESS);break;case Ji:n.depthFunc(n.LEQUAL);break;case wa:n.depthFunc(n.EQUAL);break;case Ra:n.depthFunc(n.GEQUAL);break;case Ca:n.depthFunc(n.GREATER);break;case Pa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}de=K}},setLocked:function(K){L=K},setClear:function(K){J!==K&&(B&&(K=1-K),n.clearDepth(K),J=K)},reset:function(){L=!1,ie=null,de=null,J=null,B=!1}}}function r(){let L=!1,B=null,ie=null,de=null,J=null,K=null,Se=null,He=null,je=null;return{setTest:function(ze){L||(ze?$(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(ze){B!==ze&&!L&&(n.stencilMask(ze),B=ze)},setFunc:function(ze,Qt,en){(ie!==ze||de!==Qt||J!==en)&&(n.stencilFunc(ze,Qt,en),ie=ze,de=Qt,J=en)},setOp:function(ze,Qt,en){(K!==ze||Se!==Qt||He!==en)&&(n.stencilOp(ze,Qt,en),K=ze,Se=Qt,He=en)},setLocked:function(ze){L=ze},setClear:function(ze){je!==ze&&(n.clearStencil(ze),je=ze)},reset:function(){L=!1,B=null,ie=null,de=null,J=null,K=null,Se=null,He=null,je=null}}}const s=new t,a=new i,o=new r,c=new WeakMap,l=new WeakMap;let d={},h={},p=new WeakMap,f=[],g=null,_=!1,m=null,u=null,v=null,S=null,y=null,b=null,w=null,R=new Je(0,0,0),D=0,E=!1,M=null,I=null,N=null,z=null,X=null;const H=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let k=!1,Z=0;const G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=Z>=1):G.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=Z>=2);let ne=null,ue={};const ve=n.getParameter(n.SCISSOR_BOX),be=n.getParameter(n.VIEWPORT),Ye=new lt().fromArray(ve),De=new lt().fromArray(be);function te(L,B,ie,de){const J=new Uint8Array(4),K=n.createTexture();n.bindTexture(L,K),n.texParameteri(L,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(L,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Se=0;Se<ie;Se++)L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY?n.texImage3D(B,0,n.RGBA,1,1,de,0,n.RGBA,n.UNSIGNED_BYTE,J):n.texImage2D(B+Se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,J);return K}const V={};V[n.TEXTURE_2D]=te(n.TEXTURE_2D,n.TEXTURE_2D,1),V[n.TEXTURE_CUBE_MAP]=te(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),V[n.TEXTURE_2D_ARRAY]=te(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),V[n.TEXTURE_3D]=te(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(n.DEPTH_TEST),a.setFunc(Ji),oe(!1),me(Zo),$(n.CULL_FACE),$e(ti);function $(L){d[L]!==!0&&(n.enable(L),d[L]=!0)}function pe(L){d[L]!==!1&&(n.disable(L),d[L]=!1)}function Ae(L,B){return h[L]!==B?(n.bindFramebuffer(L,B),h[L]=B,L===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=B),L===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=B),!0):!1}function he(L,B){let ie=f,de=!1;if(L){ie=p.get(B),ie===void 0&&(ie=[],p.set(B,ie));const J=L.textures;if(ie.length!==J.length||ie[0]!==n.COLOR_ATTACHMENT0){for(let K=0,Se=J.length;K<Se;K++)ie[K]=n.COLOR_ATTACHMENT0+K;ie.length=J.length,de=!0}}else ie[0]!==n.BACK&&(ie[0]=n.BACK,de=!0);de&&n.drawBuffers(ie)}function we(L){return g!==L?(n.useProgram(L),g=L,!0):!1}const tt={[mi]:n.FUNC_ADD,[Lu]:n.FUNC_SUBTRACT,[Nu]:n.FUNC_REVERSE_SUBTRACT};tt[Uu]=n.MIN,tt[Fu]=n.MAX;const C={[Ou]:n.ZERO,[zu]:n.ONE,[Bu]:n.SRC_COLOR,[Ma]:n.SRC_ALPHA,[Xu]:n.SRC_ALPHA_SATURATE,[Vu]:n.DST_COLOR,[ku]:n.DST_ALPHA,[Hu]:n.ONE_MINUS_SRC_COLOR,[Ea]:n.ONE_MINUS_SRC_ALPHA,[Wu]:n.ONE_MINUS_DST_COLOR,[Gu]:n.ONE_MINUS_DST_ALPHA,[qu]:n.CONSTANT_COLOR,[Yu]:n.ONE_MINUS_CONSTANT_COLOR,[$u]:n.CONSTANT_ALPHA,[ju]:n.ONE_MINUS_CONSTANT_ALPHA};function $e(L,B,ie,de,J,K,Se,He,je,ze){if(L===ti){_===!0&&(pe(n.BLEND),_=!1);return}if(_===!1&&($(n.BLEND),_=!0),L!==Iu){if(L!==m||ze!==E){if((u!==mi||y!==mi)&&(n.blendEquation(n.FUNC_ADD),u=mi,y=mi),ze)switch(L){case Yi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sr:n.blendFunc(n.ONE,n.ONE);break;case Jo:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Qo:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}else switch(L){case Yi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case Jo:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Qo:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",L);break}v=null,S=null,b=null,w=null,R.set(0,0,0),D=0,m=L,E=ze}return}J=J||B,K=K||ie,Se=Se||de,(B!==u||J!==y)&&(n.blendEquationSeparate(tt[B],tt[J]),u=B,y=J),(ie!==v||de!==S||K!==b||Se!==w)&&(n.blendFuncSeparate(C[ie],C[de],C[K],C[Se]),v=ie,S=de,b=K,w=Se),(He.equals(R)===!1||je!==D)&&(n.blendColor(He.r,He.g,He.b,je),R.copy(He),D=je),m=L,E=!1}function re(L,B){L.side===Ln?pe(n.CULL_FACE):$(n.CULL_FACE);let ie=L.side===Ht;B&&(ie=!ie),oe(ie),L.blending===Yi&&L.transparent===!1?$e(ti):$e(L.blending,L.blendEquation,L.blendSrc,L.blendDst,L.blendEquationAlpha,L.blendSrcAlpha,L.blendDstAlpha,L.blendColor,L.blendAlpha,L.premultipliedAlpha),a.setFunc(L.depthFunc),a.setTest(L.depthTest),a.setMask(L.depthWrite),s.setMask(L.colorWrite);const de=L.stencilWrite;o.setTest(de),de&&(o.setMask(L.stencilWriteMask),o.setFunc(L.stencilFunc,L.stencilRef,L.stencilFuncMask),o.setOp(L.stencilFail,L.stencilZFail,L.stencilZPass)),ce(L.polygonOffset,L.polygonOffsetFactor,L.polygonOffsetUnits),L.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function oe(L){M!==L&&(L?n.frontFace(n.CW):n.frontFace(n.CCW),M=L)}function me(L){L!==Cu?($(n.CULL_FACE),L!==I&&(L===Zo?n.cullFace(n.BACK):L===Pu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),I=L}function ee(L){L!==N&&(k&&n.lineWidth(L),N=L)}function ce(L,B,ie){L?($(n.POLYGON_OFFSET_FILL),(z!==B||X!==ie)&&(n.polygonOffset(B,ie),z=B,X=ie)):pe(n.POLYGON_OFFSET_FILL)}function Ue(L){L?$(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function pt(L){L===void 0&&(L=n.TEXTURE0+H-1),ne!==L&&(n.activeTexture(L),ne=L)}function st(L,B,ie){ie===void 0&&(ne===null?ie=n.TEXTURE0+H-1:ie=ne);let de=ue[ie];de===void 0&&(de={type:void 0,texture:void 0},ue[ie]=de),(de.type!==L||de.texture!==B)&&(ne!==ie&&(n.activeTexture(ie),ne=ie),n.bindTexture(L,B||V[L]),de.type=L,de.texture=B)}function A(){const L=ue[ne];L!==void 0&&L.type!==void 0&&(n.bindTexture(L.type,null),L.type=void 0,L.texture=void 0)}function x(){try{n.compressedTexImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function F(){try{n.compressedTexImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function j(){try{n.texSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Q(){try{n.texSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Re(){try{n.compressedTexSubImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function le(){try{n.texStorage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Me(){try{n.texStorage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function Ee(){try{n.texImage2D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function se(){try{n.texImage3D(...arguments)}catch(L){console.error("THREE.WebGLState:",L)}}function _e(L){Ye.equals(L)===!1&&(n.scissor(L.x,L.y,L.z,L.w),Ye.copy(L))}function Ie(L){De.equals(L)===!1&&(n.viewport(L.x,L.y,L.z,L.w),De.copy(L))}function Te(L,B){let ie=l.get(B);ie===void 0&&(ie=new WeakMap,l.set(B,ie));let de=ie.get(L);de===void 0&&(de=n.getUniformBlockIndex(B,L.name),ie.set(L,de))}function fe(L,B){const de=l.get(B).get(L);c.get(B)!==de&&(n.uniformBlockBinding(B,de,L.__bindingPointIndex),c.set(B,de))}function Be(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},ne=null,ue={},h={},p=new WeakMap,f=[],g=null,_=!1,m=null,u=null,v=null,S=null,y=null,b=null,w=null,R=new Je(0,0,0),D=0,E=!1,M=null,I=null,N=null,z=null,X=null,Ye.set(0,0,n.canvas.width,n.canvas.height),De.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:$,disable:pe,bindFramebuffer:Ae,drawBuffers:he,useProgram:we,setBlending:$e,setMaterial:re,setFlipSided:oe,setCullFace:me,setLineWidth:ee,setPolygonOffset:ce,setScissorTest:Ue,activeTexture:pt,bindTexture:st,unbindTexture:A,compressedTexImage2D:x,compressedTexImage3D:F,texImage2D:Ee,texImage3D:se,updateUBOMapping:Te,uniformBlockBinding:fe,texStorage2D:le,texStorage3D:Me,texSubImage2D:j,texSubImage3D:Q,compressedTexSubImage2D:Y,compressedTexSubImage3D:Re,scissor:_e,viewport:Ie,reset:Be}}function Yg(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Qe,d=new WeakMap;let h;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,x){return f?new OffscreenCanvas(A,x):As("canvas")}function _(A,x,F){let j=1;const Q=st(A);if((Q.width>F||Q.height>F)&&(j=F/Math.max(Q.width,Q.height)),j<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){const Y=Math.floor(j*Q.width),Re=Math.floor(j*Q.height);h===void 0&&(h=g(Y,Re));const le=x?g(Y,Re):h;return le.width=Y,le.height=Re,le.getContext("2d").drawImage(A,0,0,Y,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Re+")."),le}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),A;return A}function m(A){return A.generateMipmaps}function u(A){n.generateMipmap(A)}function v(A){return A.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?n.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function S(A,x,F,j,Q=!1){if(A!==null){if(n[A]!==void 0)return n[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Y=x;if(x===n.RED&&(F===n.FLOAT&&(Y=n.R32F),F===n.HALF_FLOAT&&(Y=n.R16F),F===n.UNSIGNED_BYTE&&(Y=n.R8)),x===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(Y=n.R8UI),F===n.UNSIGNED_SHORT&&(Y=n.R16UI),F===n.UNSIGNED_INT&&(Y=n.R32UI),F===n.BYTE&&(Y=n.R8I),F===n.SHORT&&(Y=n.R16I),F===n.INT&&(Y=n.R32I)),x===n.RG&&(F===n.FLOAT&&(Y=n.RG32F),F===n.HALF_FLOAT&&(Y=n.RG16F),F===n.UNSIGNED_BYTE&&(Y=n.RG8)),x===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(Y=n.RG8UI),F===n.UNSIGNED_SHORT&&(Y=n.RG16UI),F===n.UNSIGNED_INT&&(Y=n.RG32UI),F===n.BYTE&&(Y=n.RG8I),F===n.SHORT&&(Y=n.RG16I),F===n.INT&&(Y=n.RG32I)),x===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),F===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),F===n.UNSIGNED_INT&&(Y=n.RGB32UI),F===n.BYTE&&(Y=n.RGB8I),F===n.SHORT&&(Y=n.RGB16I),F===n.INT&&(Y=n.RGB32I)),x===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),F===n.UNSIGNED_INT&&(Y=n.RGBA32UI),F===n.BYTE&&(Y=n.RGBA8I),F===n.SHORT&&(Y=n.RGBA16I),F===n.INT&&(Y=n.RGBA32I)),x===n.RGB&&(F===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),F===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),x===n.RGBA){const Re=Q?Ts:it.getTransfer(j);F===n.FLOAT&&(Y=n.RGBA32F),F===n.HALF_FLOAT&&(Y=n.RGBA16F),F===n.UNSIGNED_BYTE&&(Y=Re===ct?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function y(A,x){let F;return A?x===null||x===yi||x===Ar?F=n.DEPTH24_STENCIL8:x===Un?F=n.DEPTH32F_STENCIL8:x===br&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===yi||x===Ar?F=n.DEPTH_COMPONENT24:x===Un?F=n.DEPTH_COMPONENT32F:x===br&&(F=n.DEPTH_COMPONENT16),F}function b(A,x){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==fn&&A.minFilter!==xn?Math.log2(Math.max(x.width,x.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?x.mipmaps.length:1}function w(A){const x=A.target;x.removeEventListener("dispose",w),D(x),x.isVideoTexture&&d.delete(x)}function R(A){const x=A.target;x.removeEventListener("dispose",R),M(x)}function D(A){const x=i.get(A);if(x.__webglInit===void 0)return;const F=A.source,j=p.get(F);if(j){const Q=j[x.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&E(A),Object.keys(j).length===0&&p.delete(F)}i.remove(A)}function E(A){const x=i.get(A);n.deleteTexture(x.__webglTexture);const F=A.source,j=p.get(F);delete j[x.__cacheKey],a.memory.textures--}function M(A){const x=i.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),i.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(x.__webglFramebuffer[j]))for(let Q=0;Q<x.__webglFramebuffer[j].length;Q++)n.deleteFramebuffer(x.__webglFramebuffer[j][Q]);else n.deleteFramebuffer(x.__webglFramebuffer[j]);x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer[j])}else{if(Array.isArray(x.__webglFramebuffer))for(let j=0;j<x.__webglFramebuffer.length;j++)n.deleteFramebuffer(x.__webglFramebuffer[j]);else n.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&n.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&n.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let j=0;j<x.__webglColorRenderbuffer.length;j++)x.__webglColorRenderbuffer[j]&&n.deleteRenderbuffer(x.__webglColorRenderbuffer[j]);x.__webglDepthRenderbuffer&&n.deleteRenderbuffer(x.__webglDepthRenderbuffer)}const F=A.textures;for(let j=0,Q=F.length;j<Q;j++){const Y=i.get(F[j]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove(F[j])}i.remove(A)}let I=0;function N(){I=0}function z(){const A=I;return A>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+r.maxTextures),I+=1,A}function X(A){const x=[];return x.push(A.wrapS),x.push(A.wrapT),x.push(A.wrapR||0),x.push(A.magFilter),x.push(A.minFilter),x.push(A.anisotropy),x.push(A.internalFormat),x.push(A.format),x.push(A.type),x.push(A.generateMipmaps),x.push(A.premultiplyAlpha),x.push(A.flipY),x.push(A.unpackAlignment),x.push(A.colorSpace),x.join()}function H(A,x){const F=i.get(A);if(A.isVideoTexture&&Ue(A),A.isRenderTargetTexture===!1&&A.isExternalTexture!==!0&&A.version>0&&F.__version!==A.version){const j=A.image;if(j===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{V(F,A,x);return}}else A.isExternalTexture&&(F.__webglTexture=A.sourceTexture?A.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+x)}function k(A,x){const F=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){V(F,A,x);return}t.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+x)}function Z(A,x){const F=i.get(A);if(A.isRenderTargetTexture===!1&&A.version>0&&F.__version!==A.version){V(F,A,x);return}t.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+x)}function G(A,x){const F=i.get(A);if(A.version>0&&F.__version!==A.version){$(F,A,x);return}t.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+x)}const ne={[La]:n.REPEAT,[xi]:n.CLAMP_TO_EDGE,[Na]:n.MIRRORED_REPEAT},ue={[fn]:n.NEAREST,[sd]:n.NEAREST_MIPMAP_NEAREST,[Hr]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[Gs]:n.LINEAR_MIPMAP_NEAREST,[Si]:n.LINEAR_MIPMAP_LINEAR},ve={[ld]:n.NEVER,[md]:n.ALWAYS,[ud]:n.LESS,[Rl]:n.LEQUAL,[dd]:n.EQUAL,[pd]:n.GEQUAL,[hd]:n.GREATER,[fd]:n.NOTEQUAL};function be(A,x){if(x.type===Un&&e.has("OES_texture_float_linear")===!1&&(x.magFilter===xn||x.magFilter===Gs||x.magFilter===Hr||x.magFilter===Si||x.minFilter===xn||x.minFilter===Gs||x.minFilter===Hr||x.minFilter===Si)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(A,n.TEXTURE_WRAP_S,ne[x.wrapS]),n.texParameteri(A,n.TEXTURE_WRAP_T,ne[x.wrapT]),(A===n.TEXTURE_3D||A===n.TEXTURE_2D_ARRAY)&&n.texParameteri(A,n.TEXTURE_WRAP_R,ne[x.wrapR]),n.texParameteri(A,n.TEXTURE_MAG_FILTER,ue[x.magFilter]),n.texParameteri(A,n.TEXTURE_MIN_FILTER,ue[x.minFilter]),x.compareFunction&&(n.texParameteri(A,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(A,n.TEXTURE_COMPARE_FUNC,ve[x.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===fn||x.minFilter!==Hr&&x.minFilter!==Si||x.type===Un&&e.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){const F=e.get("EXT_texture_filter_anisotropic");n.texParameterf(A,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,r.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function Ye(A,x){let F=!1;A.__webglInit===void 0&&(A.__webglInit=!0,x.addEventListener("dispose",w));const j=x.source;let Q=p.get(j);Q===void 0&&(Q={},p.set(j,Q));const Y=X(x);if(Y!==A.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,F=!0),Q[Y].usedTimes++;const Re=Q[A.__cacheKey];Re!==void 0&&(Q[A.__cacheKey].usedTimes--,Re.usedTimes===0&&E(x)),A.__cacheKey=Y,A.__webglTexture=Q[Y].texture}return F}function De(A,x,F){return Math.floor(Math.floor(A/F)/x)}function te(A,x,F,j){const Y=A.updateRanges;if(Y.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,x.width,x.height,F,j,x.data);else{Y.sort((se,_e)=>se.start-_e.start);let Re=0;for(let se=1;se<Y.length;se++){const _e=Y[Re],Ie=Y[se],Te=_e.start+_e.count,fe=De(Ie.start,x.width,4),Be=De(_e.start,x.width,4);Ie.start<=Te+1&&fe===Be&&De(Ie.start+Ie.count-1,x.width,4)===fe?_e.count=Math.max(_e.count,Ie.start+Ie.count-_e.start):(++Re,Y[Re]=Ie)}Y.length=Re+1;const le=n.getParameter(n.UNPACK_ROW_LENGTH),Me=n.getParameter(n.UNPACK_SKIP_PIXELS),Ee=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,x.width);for(let se=0,_e=Y.length;se<_e;se++){const Ie=Y[se],Te=Math.floor(Ie.start/4),fe=Math.ceil(Ie.count/4),Be=Te%x.width,L=Math.floor(Te/x.width),B=fe,ie=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Be),n.pixelStorei(n.UNPACK_SKIP_ROWS,L),t.texSubImage2D(n.TEXTURE_2D,0,Be,L,B,ie,F,j,x.data)}A.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,le),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Me),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ee)}}function V(A,x,F){let j=n.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(j=n.TEXTURE_2D_ARRAY),x.isData3DTexture&&(j=n.TEXTURE_3D);const Q=Ye(A,x),Y=x.source;t.bindTexture(j,A.__webglTexture,n.TEXTURE0+F);const Re=i.get(Y);if(Y.version!==Re.__version||Q===!0){t.activeTexture(n.TEXTURE0+F);const le=it.getPrimaries(it.workingColorSpace),Me=x.colorSpace===Zn?null:it.getPrimaries(x.colorSpace),Ee=x.colorSpace===Zn||le===Me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let se=_(x.image,!1,r.maxTextureSize);se=pt(x,se);const _e=s.convert(x.format,x.colorSpace),Ie=s.convert(x.type);let Te=S(x.internalFormat,_e,Ie,x.colorSpace,x.isVideoTexture);be(j,x);let fe;const Be=x.mipmaps,L=x.isVideoTexture!==!0,B=Re.__version===void 0||Q===!0,ie=Y.dataReady,de=b(x,se);if(x.isDepthTexture)Te=y(x.format===Rr,x.type),B&&(L?t.texStorage2D(n.TEXTURE_2D,1,Te,se.width,se.height):t.texImage2D(n.TEXTURE_2D,0,Te,se.width,se.height,0,_e,Ie,null));else if(x.isDataTexture)if(Be.length>0){L&&B&&t.texStorage2D(n.TEXTURE_2D,de,Te,Be[0].width,Be[0].height);for(let J=0,K=Be.length;J<K;J++)fe=Be[J],L?ie&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,fe.width,fe.height,_e,Ie,fe.data):t.texImage2D(n.TEXTURE_2D,J,Te,fe.width,fe.height,0,_e,Ie,fe.data);x.generateMipmaps=!1}else L?(B&&t.texStorage2D(n.TEXTURE_2D,de,Te,se.width,se.height),ie&&te(x,se,_e,Ie)):t.texImage2D(n.TEXTURE_2D,0,Te,se.width,se.height,0,_e,Ie,se.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){L&&B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,Te,Be[0].width,Be[0].height,se.depth);for(let J=0,K=Be.length;J<K;J++)if(fe=Be[J],x.format!==hn)if(_e!==null)if(L){if(ie)if(x.layerUpdates.size>0){const Se=Pc(fe.width,fe.height,x.format,x.type);for(const He of x.layerUpdates){const je=fe.data.subarray(He*Se/fe.data.BYTES_PER_ELEMENT,(He+1)*Se/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,He,fe.width,fe.height,1,_e,je)}x.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,fe.width,fe.height,se.depth,_e,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,Te,fe.width,fe.height,se.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else L?ie&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,fe.width,fe.height,se.depth,_e,Ie,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,J,Te,fe.width,fe.height,se.depth,0,_e,Ie,fe.data)}else{L&&B&&t.texStorage2D(n.TEXTURE_2D,de,Te,Be[0].width,Be[0].height);for(let J=0,K=Be.length;J<K;J++)fe=Be[J],x.format!==hn?_e!==null?L?ie&&t.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,fe.width,fe.height,_e,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,J,Te,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):L?ie&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,fe.width,fe.height,_e,Ie,fe.data):t.texImage2D(n.TEXTURE_2D,J,Te,fe.width,fe.height,0,_e,Ie,fe.data)}else if(x.isDataArrayTexture)if(L){if(B&&t.texStorage3D(n.TEXTURE_2D_ARRAY,de,Te,se.width,se.height,se.depth),ie)if(x.layerUpdates.size>0){const J=Pc(se.width,se.height,x.format,x.type);for(const K of x.layerUpdates){const Se=se.data.subarray(K*J/se.data.BYTES_PER_ELEMENT,(K+1)*J/se.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,K,se.width,se.height,1,_e,Ie,Se)}x.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,se.width,se.height,se.depth,_e,Ie,se.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Te,se.width,se.height,se.depth,0,_e,Ie,se.data);else if(x.isData3DTexture)L?(B&&t.texStorage3D(n.TEXTURE_3D,de,Te,se.width,se.height,se.depth),ie&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,se.width,se.height,se.depth,_e,Ie,se.data)):t.texImage3D(n.TEXTURE_3D,0,Te,se.width,se.height,se.depth,0,_e,Ie,se.data);else if(x.isFramebufferTexture){if(B)if(L)t.texStorage2D(n.TEXTURE_2D,de,Te,se.width,se.height);else{let J=se.width,K=se.height;for(let Se=0;Se<de;Se++)t.texImage2D(n.TEXTURE_2D,Se,Te,J,K,0,_e,Ie,null),J>>=1,K>>=1}}else if(Be.length>0){if(L&&B){const J=st(Be[0]);t.texStorage2D(n.TEXTURE_2D,de,Te,J.width,J.height)}for(let J=0,K=Be.length;J<K;J++)fe=Be[J],L?ie&&t.texSubImage2D(n.TEXTURE_2D,J,0,0,_e,Ie,fe):t.texImage2D(n.TEXTURE_2D,J,Te,_e,Ie,fe);x.generateMipmaps=!1}else if(L){if(B){const J=st(se);t.texStorage2D(n.TEXTURE_2D,de,Te,J.width,J.height)}ie&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,_e,Ie,se)}else t.texImage2D(n.TEXTURE_2D,0,Te,_e,Ie,se);m(x)&&u(j),Re.__version=Y.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function $(A,x,F){if(x.image.length!==6)return;const j=Ye(A,x),Q=x.source;t.bindTexture(n.TEXTURE_CUBE_MAP,A.__webglTexture,n.TEXTURE0+F);const Y=i.get(Q);if(Q.version!==Y.__version||j===!0){t.activeTexture(n.TEXTURE0+F);const Re=it.getPrimaries(it.workingColorSpace),le=x.colorSpace===Zn?null:it.getPrimaries(x.colorSpace),Me=x.colorSpace===Zn||Re===le?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,x.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,x.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Me);const Ee=x.isCompressedTexture||x.image[0].isCompressedTexture,se=x.image[0]&&x.image[0].isDataTexture,_e=[];for(let K=0;K<6;K++)!Ee&&!se?_e[K]=_(x.image[K],!0,r.maxCubemapSize):_e[K]=se?x.image[K].image:x.image[K],_e[K]=pt(x,_e[K]);const Ie=_e[0],Te=s.convert(x.format,x.colorSpace),fe=s.convert(x.type),Be=S(x.internalFormat,Te,fe,x.colorSpace),L=x.isVideoTexture!==!0,B=Y.__version===void 0||j===!0,ie=Q.dataReady;let de=b(x,Ie);be(n.TEXTURE_CUBE_MAP,x);let J;if(Ee){L&&B&&t.texStorage2D(n.TEXTURE_CUBE_MAP,de,Be,Ie.width,Ie.height);for(let K=0;K<6;K++){J=_e[K].mipmaps;for(let Se=0;Se<J.length;Se++){const He=J[Se];x.format!==hn?Te!==null?L?ie&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se,0,0,He.width,He.height,Te,He.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se,Be,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):L?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se,0,0,He.width,He.height,Te,fe,He.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se,Be,He.width,He.height,0,Te,fe,He.data)}}}else{if(J=x.mipmaps,L&&B){J.length>0&&de++;const K=st(_e[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,de,Be,K.width,K.height)}for(let K=0;K<6;K++)if(se){L?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,_e[K].width,_e[K].height,Te,fe,_e[K].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Be,_e[K].width,_e[K].height,0,Te,fe,_e[K].data);for(let Se=0;Se<J.length;Se++){const je=J[Se].image[K].image;L?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se+1,0,0,je.width,je.height,Te,fe,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se+1,Be,je.width,je.height,0,Te,fe,je.data)}}else{L?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Te,fe,_e[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Be,Te,fe,_e[K]);for(let Se=0;Se<J.length;Se++){const He=J[Se];L?ie&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se+1,0,0,Te,fe,He.image[K]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+K,Se+1,Be,Te,fe,He.image[K])}}}m(x)&&u(n.TEXTURE_CUBE_MAP),Y.__version=Q.version,x.onUpdate&&x.onUpdate(x)}A.__version=x.version}function pe(A,x,F,j,Q,Y){const Re=s.convert(F.format,F.colorSpace),le=s.convert(F.type),Me=S(F.internalFormat,Re,le,F.colorSpace),Ee=i.get(x),se=i.get(F);if(se.__renderTarget=x,!Ee.__hasExternalTextures){const _e=Math.max(1,x.width>>Y),Ie=Math.max(1,x.height>>Y);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?t.texImage3D(Q,Y,Me,_e,Ie,x.depth,0,Re,le,null):t.texImage2D(Q,Y,Me,_e,Ie,0,Re,le,null)}t.bindFramebuffer(n.FRAMEBUFFER,A),ce(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,j,Q,se.__webglTexture,0,ee(x)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,j,Q,se.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function Ae(A,x,F){if(n.bindRenderbuffer(n.RENDERBUFFER,A),x.depthBuffer){const j=x.depthTexture,Q=j&&j.isDepthTexture?j.type:null,Y=y(x.stencilBuffer,Q),Re=x.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,le=ee(x);ce(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le,Y,x.width,x.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,le,Y,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Y,x.width,x.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,A)}else{const j=x.textures;for(let Q=0;Q<j.length;Q++){const Y=j[Q],Re=s.convert(Y.format,Y.colorSpace),le=s.convert(Y.type),Me=S(Y.internalFormat,Re,le,Y.colorSpace),Ee=ee(x);F&&ce(x)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ee,Me,x.width,x.height):ce(x)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ee,Me,x.width,x.height):n.renderbufferStorage(n.RENDERBUFFER,Me,x.width,x.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(A,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,A),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const j=i.get(x.depthTexture);j.__renderTarget=x,(!j.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),H(x.depthTexture,0);const Q=j.__webglTexture,Y=ee(x);if(x.depthTexture.format===wr)ce(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(x.depthTexture.format===Rr)ce(x)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function we(A){const x=i.get(A),F=A.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==A.depthTexture){const j=A.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),j){const Q=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,j.removeEventListener("dispose",Q)};j.addEventListener("dispose",Q),x.__depthDisposeCallback=Q}x.__boundDepthTexture=j}if(A.depthTexture&&!x.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");const j=A.texture.mipmaps;j&&j.length>0?he(x.__webglFramebuffer[0],A):he(x.__webglFramebuffer,A)}else if(F){x.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[j]),x.__webglDepthbuffer[j]===void 0)x.__webglDepthbuffer[j]=n.createRenderbuffer(),Ae(x.__webglDepthbuffer[j],A,!1);else{const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer[j];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Y)}}else{const j=A.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=n.createRenderbuffer(),Ae(x.__webglDepthbuffer,A,!1);else{const Q=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=x.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Y)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function tt(A,x,F){const j=i.get(A);x!==void 0&&pe(j.__webglFramebuffer,A,A.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&we(A)}function C(A){const x=A.texture,F=i.get(A),j=i.get(x);A.addEventListener("dispose",R);const Q=A.textures,Y=A.isWebGLCubeRenderTarget===!0,Re=Q.length>1;if(Re||(j.__webglTexture===void 0&&(j.__webglTexture=n.createTexture()),j.__version=x.version,a.memory.textures++),Y){F.__webglFramebuffer=[];for(let le=0;le<6;le++)if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer[le]=[];for(let Me=0;Me<x.mipmaps.length;Me++)F.__webglFramebuffer[le][Me]=n.createFramebuffer()}else F.__webglFramebuffer[le]=n.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){F.__webglFramebuffer=[];for(let le=0;le<x.mipmaps.length;le++)F.__webglFramebuffer[le]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(Re)for(let le=0,Me=Q.length;le<Me;le++){const Ee=i.get(Q[le]);Ee.__webglTexture===void 0&&(Ee.__webglTexture=n.createTexture(),a.memory.textures++)}if(A.samples>0&&ce(A)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let le=0;le<Q.length;le++){const Me=Q[le];F.__webglColorRenderbuffer[le]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[le]);const Ee=s.convert(Me.format,Me.colorSpace),se=s.convert(Me.type),_e=S(Me.internalFormat,Ee,se,Me.colorSpace,A.isXRRenderTarget===!0),Ie=ee(A);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ie,_e,A.width,A.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+le,n.RENDERBUFFER,F.__webglColorRenderbuffer[le])}n.bindRenderbuffer(n.RENDERBUFFER,null),A.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),Ae(F.__webglDepthRenderbuffer,A,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture),be(n.TEXTURE_CUBE_MAP,x);for(let le=0;le<6;le++)if(x.mipmaps&&x.mipmaps.length>0)for(let Me=0;Me<x.mipmaps.length;Me++)pe(F.__webglFramebuffer[le][Me],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,Me);else pe(F.__webglFramebuffer[le],A,x,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+le,0);m(x)&&u(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let le=0,Me=Q.length;le<Me;le++){const Ee=Q[le],se=i.get(Ee);let _e=n.TEXTURE_2D;(A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(_e=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(_e,se.__webglTexture),be(_e,Ee),pe(F.__webglFramebuffer,A,Ee,n.COLOR_ATTACHMENT0+le,_e,0),m(Ee)&&u(_e)}t.unbindTexture()}else{let le=n.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(le=A.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(le,j.__webglTexture),be(le,x),x.mipmaps&&x.mipmaps.length>0)for(let Me=0;Me<x.mipmaps.length;Me++)pe(F.__webglFramebuffer[Me],A,x,n.COLOR_ATTACHMENT0,le,Me);else pe(F.__webglFramebuffer,A,x,n.COLOR_ATTACHMENT0,le,0);m(x)&&u(le),t.unbindTexture()}A.depthBuffer&&we(A)}function $e(A){const x=A.textures;for(let F=0,j=x.length;F<j;F++){const Q=x[F];if(m(Q)){const Y=v(A),Re=i.get(Q).__webglTexture;t.bindTexture(Y,Re),u(Y),t.unbindTexture()}}}const re=[],oe=[];function me(A){if(A.samples>0){if(ce(A)===!1){const x=A.textures,F=A.width,j=A.height;let Q=n.COLOR_BUFFER_BIT;const Y=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(A),le=x.length>1;if(le)for(let Ee=0;Ee<x.length;Ee++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);const Me=A.texture.mipmaps;Me&&Me.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ee=0;Ee<x.length;Ee++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),le){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);const se=i.get(x[Ee]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,se,0)}n.blitFramebuffer(0,0,F,j,0,0,F,j,Q,n.NEAREST),c===!0&&(re.length=0,oe.length=0,re.push(n.COLOR_ATTACHMENT0+Ee),A.depthBuffer&&A.resolveDepthBuffer===!1&&(re.push(Y),oe.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,oe)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,re))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),le)for(let Ee=0;Ee<x.length;Ee++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Ee]);const se=i.get(x[Ee]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ee,n.TEXTURE_2D,se,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&c){const x=A.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[x])}}}function ee(A){return Math.min(r.maxSamples,A.samples)}function ce(A){const x=i.get(A);return A.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function Ue(A){const x=a.render.frame;d.get(A)!==x&&(d.set(A,x),A.update())}function pt(A,x){const F=A.colorSpace,j=A.format,Q=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||F!==tr&&F!==Zn&&(it.getTransfer(F)===ct?(j!==hn||Q!==Tn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),x}function st(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(l.width=A.naturalWidth||A.width,l.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(l.width=A.displayWidth,l.height=A.displayHeight):(l.width=A.width,l.height=A.height),l}this.allocateTextureUnit=z,this.resetTextureUnits=N,this.setTexture2D=H,this.setTexture2DArray=k,this.setTexture3D=Z,this.setTextureCube=G,this.rebindTextures=tt,this.setupRenderTarget=C,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=me,this.setupDepthRenderbuffer=we,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=ce}function $g(n,e){function t(i,r=Zn){let s;const a=it.getTransfer(r);if(i===Tn)return n.UNSIGNED_BYTE;if(i===So)return n.UNSIGNED_SHORT_4_4_4_4;if(i===yo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===yl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ml)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===xl)return n.BYTE;if(i===Sl)return n.SHORT;if(i===br)return n.UNSIGNED_SHORT;if(i===xo)return n.INT;if(i===yi)return n.UNSIGNED_INT;if(i===Un)return n.FLOAT;if(i===Lr)return n.HALF_FLOAT;if(i===El)return n.ALPHA;if(i===Tl)return n.RGB;if(i===hn)return n.RGBA;if(i===wr)return n.DEPTH_COMPONENT;if(i===Rr)return n.DEPTH_STENCIL;if(i===bl)return n.RED;if(i===Mo)return n.RED_INTEGER;if(i===Al)return n.RG;if(i===Eo)return n.RG_INTEGER;if(i===To)return n.RGBA_INTEGER;if(i===ms||i===gs||i===_s||i===vs)if(a===ct)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ms)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===_s)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===vs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ms)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===gs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===_s)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===vs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ua||i===Fa||i===Oa||i===za)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ua)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Fa)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Oa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===za)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ba||i===Ha||i===ka)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ba||i===Ha)return a===ct?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===ka)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ga||i===Va||i===Wa||i===Xa||i===qa||i===Ya||i===$a||i===ja||i===Ka||i===Za||i===Ja||i===Qa||i===eo||i===to)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Ga)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Va)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Wa)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Xa)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===qa)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ya)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===$a)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ja)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ka)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Za)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ja)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Qa)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===eo)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===to)return a===ct?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===no||i===io||i===ro)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===no)return a===ct?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===io)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===ro)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===so||i===ao||i===oo||i===co)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===so)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ao)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===oo)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===co)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ar?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const jg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kg=`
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

}`;class Zg{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new kl(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new ri({vertexShader:jg,fragmentShader:Kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new We(new Fs(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Jg extends sr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",c=1,l=null,d=null,h=null,p=null,f=null,g=null;const _=typeof XRWebGLBinding<"u",m=new Zg,u={},v=t.getContextAttributes();let S=null,y=null;const b=[],w=[],R=new Qe;let D=null;const E=new Ot;E.viewport=new lt;const M=new Ot;M.viewport=new lt;const I=[E,M],N=new vh;let z=null,X=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(V){let $=b[V];return $===void 0&&($=new la,b[V]=$),$.getTargetRaySpace()},this.getControllerGrip=function(V){let $=b[V];return $===void 0&&($=new la,b[V]=$),$.getGripSpace()},this.getHand=function(V){let $=b[V];return $===void 0&&($=new la,b[V]=$),$.getHandSpace()};function H(V){const $=w.indexOf(V.inputSource);if($===-1)return;const pe=b[$];pe!==void 0&&(pe.update(V.inputSource,V.frame,l||a),pe.dispatchEvent({type:V.type,data:V.inputSource}))}function k(){r.removeEventListener("select",H),r.removeEventListener("selectstart",H),r.removeEventListener("selectend",H),r.removeEventListener("squeeze",H),r.removeEventListener("squeezestart",H),r.removeEventListener("squeezeend",H),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",Z);for(let V=0;V<b.length;V++){const $=w[V];$!==null&&(w[V]=null,b[V].disconnect($))}z=null,X=null,m.reset();for(const V in u)delete u[V];e.setRenderTarget(S),f=null,p=null,h=null,r=null,y=null,te.stop(),i.isPresenting=!1,e.setPixelRatio(D),e.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(V){s=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(V){o=V,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(V){l=V},this.getBaseLayer=function(){return p!==null?p:f},this.getBinding=function(){return h===null&&_&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(V){if(r=V,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",H),r.addEventListener("selectstart",H),r.addEventListener("selectend",H),r.addEventListener("squeeze",H),r.addEventListener("squeezestart",H),r.addEventListener("squeezeend",H),r.addEventListener("end",k),r.addEventListener("inputsourceschange",Z),v.xrCompatible!==!0&&await t.makeXRCompatible(),D=e.getPixelRatio(),e.getSize(R),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let pe=null,Ae=null,he=null;v.depth&&(he=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,pe=v.stencil?Rr:wr,Ae=v.stencil?Ar:yi);const we={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};h=this.getBinding(),p=h.createProjectionLayer(we),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),y=new Mi(p.textureWidth,p.textureHeight,{format:hn,type:Tn,depthTexture:new Hl(p.textureWidth,p.textureHeight,Ae,void 0,void 0,void 0,void 0,void 0,void 0,pe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{const pe={antialias:v.antialias,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,pe),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new Mi(f.framebufferWidth,f.framebufferHeight,{format:hn,type:Tn,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await r.requestReferenceSpace(o),te.setContext(r),te.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Z(V){for(let $=0;$<V.removed.length;$++){const pe=V.removed[$],Ae=w.indexOf(pe);Ae>=0&&(w[Ae]=null,b[Ae].disconnect(pe))}for(let $=0;$<V.added.length;$++){const pe=V.added[$];let Ae=w.indexOf(pe);if(Ae===-1){for(let we=0;we<b.length;we++)if(we>=w.length){w.push(pe),Ae=we;break}else if(w[we]===null){w[we]=pe,Ae=we;break}if(Ae===-1)break}const he=b[Ae];he&&he.connect(pe)}}const G=new P,ne=new P;function ue(V,$,pe){G.setFromMatrixPosition($.matrixWorld),ne.setFromMatrixPosition(pe.matrixWorld);const Ae=G.distanceTo(ne),he=$.projectionMatrix.elements,we=pe.projectionMatrix.elements,tt=he[14]/(he[10]-1),C=he[14]/(he[10]+1),$e=(he[9]+1)/he[5],re=(he[9]-1)/he[5],oe=(he[8]-1)/he[0],me=(we[8]+1)/we[0],ee=tt*oe,ce=tt*me,Ue=Ae/(-oe+me),pt=Ue*-oe;if($.matrixWorld.decompose(V.position,V.quaternion,V.scale),V.translateX(pt),V.translateZ(Ue),V.matrixWorld.compose(V.position,V.quaternion,V.scale),V.matrixWorldInverse.copy(V.matrixWorld).invert(),he[10]===-1)V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse);else{const st=tt+Ue,A=C+Ue,x=ee-pt,F=ce+(Ae-pt),j=$e*C/A*st,Q=re*C/A*st;V.projectionMatrix.makePerspective(x,F,j,Q,st,A),V.projectionMatrixInverse.copy(V.projectionMatrix).invert()}}function ve(V,$){$===null?V.matrixWorld.copy(V.matrix):V.matrixWorld.multiplyMatrices($.matrixWorld,V.matrix),V.matrixWorldInverse.copy(V.matrixWorld).invert()}this.updateCamera=function(V){if(r===null)return;let $=V.near,pe=V.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(pe=m.depthFar)),N.near=M.near=E.near=$,N.far=M.far=E.far=pe,(z!==N.near||X!==N.far)&&(r.updateRenderState({depthNear:N.near,depthFar:N.far}),z=N.near,X=N.far),N.layers.mask=V.layers.mask|6,E.layers.mask=N.layers.mask&3,M.layers.mask=N.layers.mask&5;const Ae=V.parent,he=N.cameras;ve(N,Ae);for(let we=0;we<he.length;we++)ve(he[we],Ae);he.length===2?ue(N,E,M):N.projectionMatrix.copy(E.projectionMatrix),be(V,N,Ae)};function be(V,$,pe){pe===null?V.matrix.copy($.matrixWorld):(V.matrix.copy(pe.matrixWorld),V.matrix.invert(),V.matrix.multiply($.matrixWorld)),V.matrix.decompose(V.position,V.quaternion,V.scale),V.updateMatrixWorld(!0),V.projectionMatrix.copy($.projectionMatrix),V.projectionMatrixInverse.copy($.projectionMatrixInverse),V.isPerspectiveCamera&&(V.fov=Cr*2*Math.atan(1/V.projectionMatrix.elements[5]),V.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(p===null&&f===null))return c},this.setFoveation=function(V){c=V,p!==null&&(p.fixedFoveation=V),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=V)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(N)},this.getCameraTexture=function(V){return u[V]};let Ye=null;function De(V,$){if(d=$.getViewerPose(l||a),g=$,d!==null){const pe=d.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let Ae=!1;pe.length!==N.cameras.length&&(N.cameras.length=0,Ae=!0);for(let C=0;C<pe.length;C++){const $e=pe[C];let re=null;if(f!==null)re=f.getViewport($e);else{const me=h.getViewSubImage(p,$e);re=me.viewport,C===0&&(e.setRenderTargetTextures(y,me.colorTexture,me.depthStencilTexture),e.setRenderTarget(y))}let oe=I[C];oe===void 0&&(oe=new Ot,oe.layers.enable(C),oe.viewport=new lt,I[C]=oe),oe.matrix.fromArray($e.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray($e.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(re.x,re.y,re.width,re.height),C===0&&(N.matrix.copy(oe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ae===!0&&N.cameras.push(oe)}const he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){h=i.getBinding();const C=h.getDepthInformation(pe[0]);C&&C.isValid&&C.texture&&m.init(C,r.renderState)}if(he&&he.includes("camera-access")&&_){e.state.unbindTexture(),h=i.getBinding();for(let C=0;C<pe.length;C++){const $e=pe[C].camera;if($e){let re=u[$e];re||(re=new kl,u[$e]=re);const oe=h.getCameraImage($e);re.sourceTexture=oe}}}}for(let pe=0;pe<b.length;pe++){const Ae=w[pe],he=b[pe];Ae!==null&&he!==void 0&&he.update(Ae,$,l||a)}Ye&&Ye(V,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}const te=new Vl;te.setAnimationLoop(De),this.setAnimationLoop=function(V){Ye=V},this.dispose=function(){}}}const di=new Jt,Qg=new ft;function e0(n,e){function t(m,u){m.matrixAutoUpdate===!0&&m.updateMatrix(),u.value.copy(m.matrix)}function i(m,u){u.color.getRGB(m.fogColor.value,Ul(n)),u.isFog?(m.fogNear.value=u.near,m.fogFar.value=u.far):u.isFogExp2&&(m.fogDensity.value=u.density)}function r(m,u,v,S,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?s(m,u):u.isMeshToonMaterial?(s(m,u),h(m,u)):u.isMeshPhongMaterial?(s(m,u),d(m,u)):u.isMeshStandardMaterial?(s(m,u),p(m,u),u.isMeshPhysicalMaterial&&f(m,u,y)):u.isMeshMatcapMaterial?(s(m,u),g(m,u)):u.isMeshDepthMaterial?s(m,u):u.isMeshDistanceMaterial?(s(m,u),_(m,u)):u.isMeshNormalMaterial?s(m,u):u.isLineBasicMaterial?(a(m,u),u.isLineDashedMaterial&&o(m,u)):u.isPointsMaterial?c(m,u,v,S):u.isSpriteMaterial?l(m,u):u.isShadowMaterial?(m.color.value.copy(u.color),m.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function s(m,u){m.opacity.value=u.opacity,u.color&&m.diffuse.value.copy(u.color),u.emissive&&m.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.bumpMap&&(m.bumpMap.value=u.bumpMap,t(u.bumpMap,m.bumpMapTransform),m.bumpScale.value=u.bumpScale,u.side===Ht&&(m.bumpScale.value*=-1)),u.normalMap&&(m.normalMap.value=u.normalMap,t(u.normalMap,m.normalMapTransform),m.normalScale.value.copy(u.normalScale),u.side===Ht&&m.normalScale.value.negate()),u.displacementMap&&(m.displacementMap.value=u.displacementMap,t(u.displacementMap,m.displacementMapTransform),m.displacementScale.value=u.displacementScale,m.displacementBias.value=u.displacementBias),u.emissiveMap&&(m.emissiveMap.value=u.emissiveMap,t(u.emissiveMap,m.emissiveMapTransform)),u.specularMap&&(m.specularMap.value=u.specularMap,t(u.specularMap,m.specularMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest);const v=e.get(u),S=v.envMap,y=v.envMapRotation;S&&(m.envMap.value=S,di.copy(y),di.x*=-1,di.y*=-1,di.z*=-1,S.isCubeTexture&&S.isRenderTargetTexture===!1&&(di.y*=-1,di.z*=-1),m.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(di)),m.flipEnvMap.value=S.isCubeTexture&&S.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=u.reflectivity,m.ior.value=u.ior,m.refractionRatio.value=u.refractionRatio),u.lightMap&&(m.lightMap.value=u.lightMap,m.lightMapIntensity.value=u.lightMapIntensity,t(u.lightMap,m.lightMapTransform)),u.aoMap&&(m.aoMap.value=u.aoMap,m.aoMapIntensity.value=u.aoMapIntensity,t(u.aoMap,m.aoMapTransform))}function a(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform))}function o(m,u){m.dashSize.value=u.dashSize,m.totalSize.value=u.dashSize+u.gapSize,m.scale.value=u.scale}function c(m,u,v,S){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.size.value=u.size*v,m.scale.value=S*.5,u.map&&(m.map.value=u.map,t(u.map,m.uvTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function l(m,u){m.diffuse.value.copy(u.color),m.opacity.value=u.opacity,m.rotation.value=u.rotation,u.map&&(m.map.value=u.map,t(u.map,m.mapTransform)),u.alphaMap&&(m.alphaMap.value=u.alphaMap,t(u.alphaMap,m.alphaMapTransform)),u.alphaTest>0&&(m.alphaTest.value=u.alphaTest)}function d(m,u){m.specular.value.copy(u.specular),m.shininess.value=Math.max(u.shininess,1e-4)}function h(m,u){u.gradientMap&&(m.gradientMap.value=u.gradientMap)}function p(m,u){m.metalness.value=u.metalness,u.metalnessMap&&(m.metalnessMap.value=u.metalnessMap,t(u.metalnessMap,m.metalnessMapTransform)),m.roughness.value=u.roughness,u.roughnessMap&&(m.roughnessMap.value=u.roughnessMap,t(u.roughnessMap,m.roughnessMapTransform)),u.envMap&&(m.envMapIntensity.value=u.envMapIntensity)}function f(m,u,v){m.ior.value=u.ior,u.sheen>0&&(m.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),m.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(m.sheenColorMap.value=u.sheenColorMap,t(u.sheenColorMap,m.sheenColorMapTransform)),u.sheenRoughnessMap&&(m.sheenRoughnessMap.value=u.sheenRoughnessMap,t(u.sheenRoughnessMap,m.sheenRoughnessMapTransform))),u.clearcoat>0&&(m.clearcoat.value=u.clearcoat,m.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(m.clearcoatMap.value=u.clearcoatMap,t(u.clearcoatMap,m.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,t(u.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(m.clearcoatNormalMap.value=u.clearcoatNormalMap,t(u.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ht&&m.clearcoatNormalScale.value.negate())),u.dispersion>0&&(m.dispersion.value=u.dispersion),u.iridescence>0&&(m.iridescence.value=u.iridescence,m.iridescenceIOR.value=u.iridescenceIOR,m.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(m.iridescenceMap.value=u.iridescenceMap,t(u.iridescenceMap,m.iridescenceMapTransform)),u.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=u.iridescenceThicknessMap,t(u.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),u.transmission>0&&(m.transmission.value=u.transmission,m.transmissionSamplerMap.value=v.texture,m.transmissionSamplerSize.value.set(v.width,v.height),u.transmissionMap&&(m.transmissionMap.value=u.transmissionMap,t(u.transmissionMap,m.transmissionMapTransform)),m.thickness.value=u.thickness,u.thicknessMap&&(m.thicknessMap.value=u.thicknessMap,t(u.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=u.attenuationDistance,m.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(m.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(m.anisotropyMap.value=u.anisotropyMap,t(u.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=u.specularIntensity,m.specularColor.value.copy(u.specularColor),u.specularColorMap&&(m.specularColorMap.value=u.specularColorMap,t(u.specularColorMap,m.specularColorMapTransform)),u.specularIntensityMap&&(m.specularIntensityMap.value=u.specularIntensityMap,t(u.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,u){u.matcap&&(m.matcap.value=u.matcap)}function _(m,u){const v=e.get(u).light;m.referencePosition.value.setFromMatrixPosition(v.matrixWorld),m.nearDistance.value=v.shadow.camera.near,m.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function t0(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,S){const y=S.program;i.uniformBlockBinding(v,y)}function l(v,S){let y=r[v.id];y===void 0&&(g(v),y=d(v),r[v.id]=y,v.addEventListener("dispose",m));const b=S.program;i.updateUBOMapping(v,b);const w=e.render.frame;s[v.id]!==w&&(p(v),s[v.id]=w)}function d(v){const S=h();v.__bindingPointIndex=S;const y=n.createBuffer(),b=v.__size,w=v.usage;return n.bindBuffer(n.UNIFORM_BUFFER,y),n.bufferData(n.UNIFORM_BUFFER,b,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,S,y),y}function h(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(v){const S=r[v.id],y=v.uniforms,b=v.__cache;n.bindBuffer(n.UNIFORM_BUFFER,S);for(let w=0,R=y.length;w<R;w++){const D=Array.isArray(y[w])?y[w]:[y[w]];for(let E=0,M=D.length;E<M;E++){const I=D[E];if(f(I,w,E,b)===!0){const N=I.__offset,z=Array.isArray(I.value)?I.value:[I.value];let X=0;for(let H=0;H<z.length;H++){const k=z[H],Z=_(k);typeof k=="number"||typeof k=="boolean"?(I.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,N+X,I.__data)):k.isMatrix3?(I.__data[0]=k.elements[0],I.__data[1]=k.elements[1],I.__data[2]=k.elements[2],I.__data[3]=0,I.__data[4]=k.elements[3],I.__data[5]=k.elements[4],I.__data[6]=k.elements[5],I.__data[7]=0,I.__data[8]=k.elements[6],I.__data[9]=k.elements[7],I.__data[10]=k.elements[8],I.__data[11]=0):(k.toArray(I.__data,X),X+=Z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(v,S,y,b){const w=v.value,R=S+"_"+y;if(b[R]===void 0)return typeof w=="number"||typeof w=="boolean"?b[R]=w:b[R]=w.clone(),!0;{const D=b[R];if(typeof w=="number"||typeof w=="boolean"){if(D!==w)return b[R]=w,!0}else if(D.equals(w)===!1)return D.copy(w),!0}return!1}function g(v){const S=v.uniforms;let y=0;const b=16;for(let R=0,D=S.length;R<D;R++){const E=Array.isArray(S[R])?S[R]:[S[R]];for(let M=0,I=E.length;M<I;M++){const N=E[M],z=Array.isArray(N.value)?N.value:[N.value];for(let X=0,H=z.length;X<H;X++){const k=z[X],Z=_(k),G=y%b,ne=G%Z.boundary,ue=G+ne;y+=ne,ue!==0&&b-ue<Z.storage&&(y+=b-ue),N.__data=new Float32Array(Z.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=y,y+=Z.storage}}}const w=y%b;return w>0&&(y+=b-w),v.__size=y,v.__cache={},this}function _(v){const S={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(S.boundary=4,S.storage=4):v.isVector2?(S.boundary=8,S.storage=8):v.isVector3||v.isColor?(S.boundary=16,S.storage=12):v.isVector4?(S.boundary=16,S.storage=16):v.isMatrix3?(S.boundary=48,S.storage=48):v.isMatrix4?(S.boundary=64,S.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),S}function m(v){const S=v.target;S.removeEventListener("dispose",m);const y=a.indexOf(S.__bindingPointIndex);a.splice(y,1),n.deleteBuffer(r[S.id]),delete r[S.id],delete s[S.id]}function u(){for(const v in r)n.deleteBuffer(r[v]);a=[],r={},s={}}return{bind:c,update:l,dispose:u}}class n0{constructor(e={}){const{canvas:t=Ld(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const g=new Uint32Array(4),_=new Int32Array(4);let m=null,u=null;const v=[],S=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=ni,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const y=this;let b=!1;this._outputColorSpace=Yt;let w=0,R=0,D=null,E=-1,M=null;const I=new lt,N=new lt;let z=null;const X=new Je(0);let H=0,k=t.width,Z=t.height,G=1,ne=null,ue=null;const ve=new lt(0,0,k,Z),be=new lt(0,0,k,Z);let Ye=!1;const De=new Co;let te=!1,V=!1;const $=new ft,pe=new P,Ae=new lt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let we=!1;function tt(){return D===null?G:1}let C=i;function $e(T,U){return t.getContext(T,U)}try{const T={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${vo}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",de,!1),t.addEventListener("webglcontextcreationerror",J,!1),C===null){const U="webgl2";if(C=$e(U,T),C===null)throw $e(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let re,oe,me,ee,ce,Ue,pt,st,A,x,F,j,Q,Y,Re,le,Me,Ee,se,_e,Ie,Te,fe,Be;function L(){re=new hm(C),re.init(),Te=new $g(C,re),oe=new sm(C,re,e,Te),me=new qg(C,re),oe.reversedDepthBuffer&&p&&me.buffers.depth.setReversed(!0),ee=new mm(C),ce=new Lg,Ue=new Yg(C,re,me,ce,oe,Te,ee),pt=new om(y),st=new dm(y),A=new Sh(C),fe=new im(C,A),x=new fm(C,A,ee,fe),F=new _m(C,x,A,ee),se=new gm(C,oe,Ue),le=new am(ce),j=new Ig(y,pt,st,re,oe,fe,le),Q=new e0(y,ce),Y=new Ug,Re=new kg(re),Ee=new nm(y,pt,st,me,F,f,c),Me=new Wg(y,F,oe),Be=new t0(C,ee,oe,me),_e=new rm(C,re,ee),Ie=new pm(C,re,ee),ee.programs=j.programs,y.capabilities=oe,y.extensions=re,y.properties=ce,y.renderLists=Y,y.shadowMap=Me,y.state=me,y.info=ee}L();const B=new Jg(y,C);this.xr=B,this.getContext=function(){return C},this.getContextAttributes=function(){return C.getContextAttributes()},this.forceContextLoss=function(){const T=re.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=re.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(k,Z,!1))},this.getSize=function(T){return T.set(k,Z)},this.setSize=function(T,U,W=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=T,Z=U,t.width=Math.floor(T*G),t.height=Math.floor(U*G),W===!0&&(t.style.width=T+"px",t.style.height=U+"px"),this.setViewport(0,0,T,U)},this.getDrawingBufferSize=function(T){return T.set(k*G,Z*G).floor()},this.setDrawingBufferSize=function(T,U,W){k=T,Z=U,G=W,t.width=Math.floor(T*W),t.height=Math.floor(U*W),this.setViewport(0,0,T,U)},this.getCurrentViewport=function(T){return T.copy(I)},this.getViewport=function(T){return T.copy(ve)},this.setViewport=function(T,U,W,q){T.isVector4?ve.set(T.x,T.y,T.z,T.w):ve.set(T,U,W,q),me.viewport(I.copy(ve).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(be)},this.setScissor=function(T,U,W,q){T.isVector4?be.set(T.x,T.y,T.z,T.w):be.set(T,U,W,q),me.scissor(N.copy(be).multiplyScalar(G).round())},this.getScissorTest=function(){return Ye},this.setScissorTest=function(T){me.setScissorTest(Ye=T)},this.setOpaqueSort=function(T){ne=T},this.setTransparentSort=function(T){ue=T},this.getClearColor=function(T){return T.copy(Ee.getClearColor())},this.setClearColor=function(){Ee.setClearColor(...arguments)},this.getClearAlpha=function(){return Ee.getClearAlpha()},this.setClearAlpha=function(){Ee.setClearAlpha(...arguments)},this.clear=function(T=!0,U=!0,W=!0){let q=0;if(T){let O=!1;if(D!==null){const ae=D.texture.format;O=ae===To||ae===Eo||ae===Mo}if(O){const ae=D.texture.type,xe=ae===Tn||ae===yi||ae===br||ae===Ar||ae===So||ae===yo,Ce=Ee.getClearColor(),ye=Ee.getClearAlpha(),Oe=Ce.r,ke=Ce.g,Ne=Ce.b;xe?(g[0]=Oe,g[1]=ke,g[2]=Ne,g[3]=ye,C.clearBufferuiv(C.COLOR,0,g)):(_[0]=Oe,_[1]=ke,_[2]=Ne,_[3]=ye,C.clearBufferiv(C.COLOR,0,_))}else q|=C.COLOR_BUFFER_BIT}U&&(q|=C.DEPTH_BUFFER_BIT),W&&(q|=C.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),C.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",de,!1),t.removeEventListener("webglcontextcreationerror",J,!1),Ee.dispose(),Y.dispose(),Re.dispose(),ce.dispose(),pt.dispose(),st.dispose(),F.dispose(),fe.dispose(),Be.dispose(),j.dispose(),B.dispose(),B.removeEventListener("sessionstart",en),B.removeEventListener("sessionend",cr),bn.stop()};function ie(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function de(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;const T=ee.autoReset,U=Me.enabled,W=Me.autoUpdate,q=Me.needsUpdate,O=Me.type;L(),ee.autoReset=T,Me.enabled=U,Me.autoUpdate=W,Me.needsUpdate=q,Me.type=O}function J(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function K(T){const U=T.target;U.removeEventListener("dispose",K),Se(U)}function Se(T){He(T),ce.remove(T)}function He(T){const U=ce.get(T).programs;U!==void 0&&(U.forEach(function(W){j.releaseProgram(W)}),T.isShaderMaterial&&j.releaseShaderCache(T))}this.renderBufferDirect=function(T,U,W,q,O,ae){U===null&&(U=he);const xe=O.isMesh&&O.matrixWorld.determinant()<0,Ce=fu(T,U,W,q,O);me.setMaterial(q,xe);let ye=W.index,Oe=1;if(q.wireframe===!0){if(ye=x.getWireframeAttribute(W),ye===void 0)return;Oe=2}const ke=W.drawRange,Ne=W.attributes.position;let Ke=ke.start*Oe,ot=(ke.start+ke.count)*Oe;ae!==null&&(Ke=Math.max(Ke,ae.start*Oe),ot=Math.min(ot,(ae.start+ae.count)*Oe)),ye!==null?(Ke=Math.max(Ke,0),ot=Math.min(ot,ye.count)):Ne!=null&&(Ke=Math.max(Ke,0),ot=Math.min(ot,Ne.count));const _t=ot-Ke;if(_t<0||_t===1/0)return;fe.setup(O,q,Ce,W,ye);let ht,ut=_e;if(ye!==null&&(ht=A.get(ye),ut=Ie,ut.setIndex(ht)),O.isMesh)q.wireframe===!0?(me.setLineWidth(q.wireframeLinewidth*tt()),ut.setMode(C.LINES)):ut.setMode(C.TRIANGLES);else if(O.isLine){let Fe=q.linewidth;Fe===void 0&&(Fe=1),me.setLineWidth(Fe*tt()),O.isLineSegments?ut.setMode(C.LINES):O.isLineLoop?ut.setMode(C.LINE_LOOP):ut.setMode(C.LINE_STRIP)}else O.isPoints?ut.setMode(C.POINTS):O.isSprite&&ut.setMode(C.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)Pr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ut.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(re.get("WEBGL_multi_draw"))ut.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{const Fe=O._multiDrawStarts,mt=O._multiDrawCounts,nt=O._multiDrawCount,Vt=ye?A.get(ye).bytesPerElement:1,Ai=ce.get(q).currentProgram.getUniforms();for(let Wt=0;Wt<nt;Wt++)Ai.setValue(C,"_gl_DrawID",Wt),ut.render(Fe[Wt]/Vt,mt[Wt])}else if(O.isInstancedMesh)ut.renderInstances(Ke,_t,O.count);else if(W.isInstancedBufferGeometry){const Fe=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,mt=Math.min(W.instanceCount,Fe);ut.renderInstances(Ke,_t,mt)}else ut.render(Ke,_t)};function je(T,U,W){T.transparent===!0&&T.side===Ln&&T.forceSinglePass===!1?(T.side=Ht,T.needsUpdate=!0,Br(T,U,W),T.side=ii,T.needsUpdate=!0,Br(T,U,W),T.side=Ln):Br(T,U,W)}this.compile=function(T,U,W=null){W===null&&(W=T),u=Re.get(W),u.init(U),S.push(u),W.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),T!==W&&T.traverseVisible(function(O){O.isLight&&O.layers.test(U.layers)&&(u.pushLight(O),O.castShadow&&u.pushShadow(O))}),u.setupLights();const q=new Set;return T.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;const ae=O.material;if(ae)if(Array.isArray(ae))for(let xe=0;xe<ae.length;xe++){const Ce=ae[xe];je(Ce,W,O),q.add(Ce)}else je(ae,W,O),q.add(ae)}),u=S.pop(),q},this.compileAsync=function(T,U,W=null){const q=this.compile(T,U,W);return new Promise(O=>{function ae(){if(q.forEach(function(xe){ce.get(xe).currentProgram.isReady()&&q.delete(xe)}),q.size===0){O(T);return}setTimeout(ae,10)}re.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let ze=null;function Qt(T){ze&&ze(T)}function en(){bn.stop()}function cr(){bn.start()}const bn=new Vl;bn.setAnimationLoop(Qt),typeof self<"u"&&bn.setContext(self),this.setAnimationLoop=function(T){ze=T,B.setAnimationLoop(T),T===null?bn.stop():bn.start()},B.addEventListener("sessionstart",en),B.addEventListener("sessionend",cr),this.render=function(T,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(U),U=B.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,U,D),u=Re.get(T,S.length),u.init(U),S.push(u),$.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),De.setFromProjectionMatrix($,Sn,U.reversedDepth),V=this.localClippingEnabled,te=le.init(this.clippingPlanes,V),m=Y.get(T,v.length),m.init(),v.push(m),B.enabled===!0&&B.isPresenting===!0){const ae=y.xr.getDepthSensingMesh();ae!==null&&lr(ae,U,-1/0,y.sortObjects)}lr(T,U,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(ne,ue),we=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,we&&Ee.addToRenderList(m,T),this.info.render.frame++,te===!0&&le.beginShadows();const W=u.state.shadowsArray;Me.render(W,T,U),te===!0&&le.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=m.opaque,O=m.transmissive;if(u.setupLights(),U.isArrayCamera){const ae=U.cameras;if(O.length>0)for(let xe=0,Ce=ae.length;xe<Ce;xe++){const ye=ae[xe];Yo(q,O,T,ye)}we&&Ee.render(T);for(let xe=0,Ce=ae.length;xe<Ce;xe++){const ye=ae[xe];Or(m,T,ye,ye.viewport)}}else O.length>0&&Yo(q,O,T,U),we&&Ee.render(T),Or(m,T,U);D!==null&&R===0&&(Ue.updateMultisampleRenderTarget(D),Ue.updateRenderTargetMipmap(D)),T.isScene===!0&&T.onAfterRender(y,T,U),fe.resetDefaultState(),E=-1,M=null,S.pop(),S.length>0?(u=S[S.length-1],te===!0&&le.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,v.pop(),v.length>0?m=v[v.length-1]:m=null};function lr(T,U,W,q){if(T.visible===!1)return;if(T.layers.test(U.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(U);else if(T.isLight)u.pushLight(T),T.castShadow&&u.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||De.intersectsSprite(T)){q&&Ae.setFromMatrixPosition(T.matrixWorld).applyMatrix4($);const xe=F.update(T),Ce=T.material;Ce.visible&&m.push(T,xe,Ce,W,Ae.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||De.intersectsObject(T))){const xe=F.update(T),Ce=T.material;if(q&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ae.copy(T.boundingSphere.center)):(xe.boundingSphere===null&&xe.computeBoundingSphere(),Ae.copy(xe.boundingSphere.center)),Ae.applyMatrix4(T.matrixWorld).applyMatrix4($)),Array.isArray(Ce)){const ye=xe.groups;for(let Oe=0,ke=ye.length;Oe<ke;Oe++){const Ne=ye[Oe],Ke=Ce[Ne.materialIndex];Ke&&Ke.visible&&m.push(T,xe,Ke,W,Ae.z,Ne)}}else Ce.visible&&m.push(T,xe,Ce,W,Ae.z,null)}}const ae=T.children;for(let xe=0,Ce=ae.length;xe<Ce;xe++)lr(ae[xe],U,W,q)}function Or(T,U,W,q){const O=T.opaque,ae=T.transmissive,xe=T.transparent;u.setupLightsView(W),te===!0&&le.setGlobalState(y.clippingPlanes,W),q&&me.viewport(I.copy(q)),O.length>0&&zr(O,U,W),ae.length>0&&zr(ae,U,W),xe.length>0&&zr(xe,U,W),me.buffers.depth.setTest(!0),me.buffers.depth.setMask(!0),me.buffers.color.setMask(!0),me.setPolygonOffset(!1)}function Yo(T,U,W,q){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[q.id]===void 0&&(u.state.transmissionRenderTarget[q.id]=new Mi(1,1,{generateMipmaps:!0,type:re.has("EXT_color_buffer_half_float")||re.has("EXT_color_buffer_float")?Lr:Tn,minFilter:Si,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:it.workingColorSpace}));const ae=u.state.transmissionRenderTarget[q.id],xe=q.viewport||I;ae.setSize(xe.z*y.transmissionResolutionScale,xe.w*y.transmissionResolutionScale);const Ce=y.getRenderTarget(),ye=y.getActiveCubeFace(),Oe=y.getActiveMipmapLevel();y.setRenderTarget(ae),y.getClearColor(X),H=y.getClearAlpha(),H<1&&y.setClearColor(16777215,.5),y.clear(),we&&Ee.render(W);const ke=y.toneMapping;y.toneMapping=ni;const Ne=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),u.setupLightsView(q),te===!0&&le.setGlobalState(y.clippingPlanes,q),zr(T,W,q),Ue.updateMultisampleRenderTarget(ae),Ue.updateRenderTargetMipmap(ae),re.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let ot=0,_t=U.length;ot<_t;ot++){const ht=U[ot],ut=ht.object,Fe=ht.geometry,mt=ht.material,nt=ht.group;if(mt.side===Ln&&ut.layers.test(q.layers)){const Vt=mt.side;mt.side=Ht,mt.needsUpdate=!0,$o(ut,W,q,Fe,mt,nt),mt.side=Vt,mt.needsUpdate=!0,Ke=!0}}Ke===!0&&(Ue.updateMultisampleRenderTarget(ae),Ue.updateRenderTargetMipmap(ae))}y.setRenderTarget(Ce,ye,Oe),y.setClearColor(X,H),Ne!==void 0&&(q.viewport=Ne),y.toneMapping=ke}function zr(T,U,W){const q=U.isScene===!0?U.overrideMaterial:null;for(let O=0,ae=T.length;O<ae;O++){const xe=T[O],Ce=xe.object,ye=xe.geometry,Oe=xe.group;let ke=xe.material;ke.allowOverride===!0&&q!==null&&(ke=q),Ce.layers.test(W.layers)&&$o(Ce,U,W,ye,ke,Oe)}}function $o(T,U,W,q,O,ae){T.onBeforeRender(y,U,W,q,O,ae),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),O.onBeforeRender(y,U,W,q,T,ae),O.transparent===!0&&O.side===Ln&&O.forceSinglePass===!1?(O.side=Ht,O.needsUpdate=!0,y.renderBufferDirect(W,U,q,O,T,ae),O.side=ii,O.needsUpdate=!0,y.renderBufferDirect(W,U,q,O,T,ae),O.side=Ln):y.renderBufferDirect(W,U,q,O,T,ae),T.onAfterRender(y,U,W,q,O,ae)}function Br(T,U,W){U.isScene!==!0&&(U=he);const q=ce.get(T),O=u.state.lights,ae=u.state.shadowsArray,xe=O.state.version,Ce=j.getParameters(T,O.state,ae,U,W),ye=j.getProgramCacheKey(Ce);let Oe=q.programs;q.environment=T.isMeshStandardMaterial?U.environment:null,q.fog=U.fog,q.envMap=(T.isMeshStandardMaterial?st:pt).get(T.envMap||q.environment),q.envMapRotation=q.environment!==null&&T.envMap===null?U.environmentRotation:T.envMapRotation,Oe===void 0&&(T.addEventListener("dispose",K),Oe=new Map,q.programs=Oe);let ke=Oe.get(ye);if(ke!==void 0){if(q.currentProgram===ke&&q.lightsStateVersion===xe)return Ko(T,Ce),ke}else Ce.uniforms=j.getUniforms(T),T.onBeforeCompile(Ce,y),ke=j.acquireProgram(Ce,ye),Oe.set(ye,ke),q.uniforms=Ce.uniforms;const Ne=q.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ne.clippingPlanes=le.uniform),Ko(T,Ce),q.needsLights=mu(T),q.lightsStateVersion=xe,q.needsLights&&(Ne.ambientLightColor.value=O.state.ambient,Ne.lightProbe.value=O.state.probe,Ne.directionalLights.value=O.state.directional,Ne.directionalLightShadows.value=O.state.directionalShadow,Ne.spotLights.value=O.state.spot,Ne.spotLightShadows.value=O.state.spotShadow,Ne.rectAreaLights.value=O.state.rectArea,Ne.ltc_1.value=O.state.rectAreaLTC1,Ne.ltc_2.value=O.state.rectAreaLTC2,Ne.pointLights.value=O.state.point,Ne.pointLightShadows.value=O.state.pointShadow,Ne.hemisphereLights.value=O.state.hemi,Ne.directionalShadowMap.value=O.state.directionalShadowMap,Ne.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Ne.spotShadowMap.value=O.state.spotShadowMap,Ne.spotLightMatrix.value=O.state.spotLightMatrix,Ne.spotLightMap.value=O.state.spotLightMap,Ne.pointShadowMap.value=O.state.pointShadowMap,Ne.pointShadowMatrix.value=O.state.pointShadowMatrix),q.currentProgram=ke,q.uniformsList=null,ke}function jo(T){if(T.uniformsList===null){const U=T.currentProgram.getUniforms();T.uniformsList=xs.seqWithValue(U.seq,T.uniforms)}return T.uniformsList}function Ko(T,U){const W=ce.get(T);W.outputColorSpace=U.outputColorSpace,W.batching=U.batching,W.batchingColor=U.batchingColor,W.instancing=U.instancing,W.instancingColor=U.instancingColor,W.instancingMorph=U.instancingMorph,W.skinning=U.skinning,W.morphTargets=U.morphTargets,W.morphNormals=U.morphNormals,W.morphColors=U.morphColors,W.morphTargetsCount=U.morphTargetsCount,W.numClippingPlanes=U.numClippingPlanes,W.numIntersection=U.numClipIntersection,W.vertexAlphas=U.vertexAlphas,W.vertexTangents=U.vertexTangents,W.toneMapping=U.toneMapping}function fu(T,U,W,q,O){U.isScene!==!0&&(U=he),Ue.resetTextureUnits();const ae=U.fog,xe=q.isMeshStandardMaterial?U.environment:null,Ce=D===null?y.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:tr,ye=(q.isMeshStandardMaterial?st:pt).get(q.envMap||xe),Oe=q.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,ke=!!W.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ne=!!W.morphAttributes.position,Ke=!!W.morphAttributes.normal,ot=!!W.morphAttributes.color;let _t=ni;q.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(_t=y.toneMapping);const ht=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,ut=ht!==void 0?ht.length:0,Fe=ce.get(q),mt=u.state.lights;if(te===!0&&(V===!0||T!==M)){const Dt=T===M&&q.id===E;le.setState(q,T,Dt)}let nt=!1;q.version===Fe.__version?(Fe.needsLights&&Fe.lightsStateVersion!==mt.state.version||Fe.outputColorSpace!==Ce||O.isBatchedMesh&&Fe.batching===!1||!O.isBatchedMesh&&Fe.batching===!0||O.isBatchedMesh&&Fe.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Fe.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Fe.instancing===!1||!O.isInstancedMesh&&Fe.instancing===!0||O.isSkinnedMesh&&Fe.skinning===!1||!O.isSkinnedMesh&&Fe.skinning===!0||O.isInstancedMesh&&Fe.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Fe.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Fe.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Fe.instancingMorph===!1&&O.morphTexture!==null||Fe.envMap!==ye||q.fog===!0&&Fe.fog!==ae||Fe.numClippingPlanes!==void 0&&(Fe.numClippingPlanes!==le.numPlanes||Fe.numIntersection!==le.numIntersection)||Fe.vertexAlphas!==Oe||Fe.vertexTangents!==ke||Fe.morphTargets!==Ne||Fe.morphNormals!==Ke||Fe.morphColors!==ot||Fe.toneMapping!==_t||Fe.morphTargetsCount!==ut)&&(nt=!0):(nt=!0,Fe.__version=q.version);let Vt=Fe.currentProgram;nt===!0&&(Vt=Br(q,U,O));let Ai=!1,Wt=!1,ur=!1;const gt=Vt.getUniforms(),tn=Fe.uniforms;if(me.useProgram(Vt.program)&&(Ai=!0,Wt=!0,ur=!0),q.id!==E&&(E=q.id,Wt=!0),Ai||M!==T){me.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),gt.setValue(C,"projectionMatrix",T.projectionMatrix),gt.setValue(C,"viewMatrix",T.matrixWorldInverse);const Ft=gt.map.cameraPosition;Ft!==void 0&&Ft.setValue(C,pe.setFromMatrixPosition(T.matrixWorld)),oe.logarithmicDepthBuffer&&gt.setValue(C,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&gt.setValue(C,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Wt=!0,ur=!0)}if(O.isSkinnedMesh){gt.setOptional(C,O,"bindMatrix"),gt.setOptional(C,O,"bindMatrixInverse");const Dt=O.skeleton;Dt&&(Dt.boneTexture===null&&Dt.computeBoneTexture(),gt.setValue(C,"boneTexture",Dt.boneTexture,Ue))}O.isBatchedMesh&&(gt.setOptional(C,O,"batchingTexture"),gt.setValue(C,"batchingTexture",O._matricesTexture,Ue),gt.setOptional(C,O,"batchingIdTexture"),gt.setValue(C,"batchingIdTexture",O._indirectTexture,Ue),gt.setOptional(C,O,"batchingColorTexture"),O._colorsTexture!==null&&gt.setValue(C,"batchingColorTexture",O._colorsTexture,Ue));const nn=W.morphAttributes;if((nn.position!==void 0||nn.normal!==void 0||nn.color!==void 0)&&se.update(O,W,Vt),(Wt||Fe.receiveShadow!==O.receiveShadow)&&(Fe.receiveShadow=O.receiveShadow,gt.setValue(C,"receiveShadow",O.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(tn.envMap.value=ye,tn.flipEnvMap.value=ye.isCubeTexture&&ye.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&U.environment!==null&&(tn.envMapIntensity.value=U.environmentIntensity),Wt&&(gt.setValue(C,"toneMappingExposure",y.toneMappingExposure),Fe.needsLights&&pu(tn,ur),ae&&q.fog===!0&&Q.refreshFogUniforms(tn,ae),Q.refreshMaterialUniforms(tn,q,G,Z,u.state.transmissionRenderTarget[T.id]),xs.upload(C,jo(Fe),tn,Ue)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(xs.upload(C,jo(Fe),tn,Ue),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&gt.setValue(C,"center",O.center),gt.setValue(C,"modelViewMatrix",O.modelViewMatrix),gt.setValue(C,"normalMatrix",O.normalMatrix),gt.setValue(C,"modelMatrix",O.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const Dt=q.uniformsGroups;for(let Ft=0,Hs=Dt.length;Ft<Hs;Ft++){const si=Dt[Ft];Be.update(si,Vt),Be.bind(si,Vt)}}return Vt}function pu(T,U){T.ambientLightColor.needsUpdate=U,T.lightProbe.needsUpdate=U,T.directionalLights.needsUpdate=U,T.directionalLightShadows.needsUpdate=U,T.pointLights.needsUpdate=U,T.pointLightShadows.needsUpdate=U,T.spotLights.needsUpdate=U,T.spotLightShadows.needsUpdate=U,T.rectAreaLights.needsUpdate=U,T.hemisphereLights.needsUpdate=U}function mu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(T,U,W){const q=ce.get(T);q.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),ce.get(T.texture).__webglTexture=U,ce.get(T.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:W,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,U){const W=ce.get(T);W.__webglFramebuffer=U,W.__useDefaultFramebuffer=U===void 0};const gu=C.createFramebuffer();this.setRenderTarget=function(T,U=0,W=0){D=T,w=U,R=W;let q=!0,O=null,ae=!1,xe=!1;if(T){const ye=ce.get(T);if(ye.__useDefaultFramebuffer!==void 0)me.bindFramebuffer(C.FRAMEBUFFER,null),q=!1;else if(ye.__webglFramebuffer===void 0)Ue.setupRenderTarget(T);else if(ye.__hasExternalTextures)Ue.rebindTextures(T,ce.get(T.texture).__webglTexture,ce.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ne=T.depthTexture;if(ye.__boundDepthTexture!==Ne){if(Ne!==null&&ce.has(Ne)&&(T.width!==Ne.image.width||T.height!==Ne.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ue.setupDepthRenderbuffer(T)}}const Oe=T.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(xe=!0);const ke=ce.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(ke[U])?O=ke[U][W]:O=ke[U],ae=!0):T.samples>0&&Ue.useMultisampledRTT(T)===!1?O=ce.get(T).__webglMultisampledFramebuffer:Array.isArray(ke)?O=ke[W]:O=ke,I.copy(T.viewport),N.copy(T.scissor),z=T.scissorTest}else I.copy(ve).multiplyScalar(G).floor(),N.copy(be).multiplyScalar(G).floor(),z=Ye;if(W!==0&&(O=gu),me.bindFramebuffer(C.FRAMEBUFFER,O)&&q&&me.drawBuffers(T,O),me.viewport(I),me.scissor(N),me.setScissorTest(z),ae){const ye=ce.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_CUBE_MAP_POSITIVE_X+U,ye.__webglTexture,W)}else if(xe){const ye=U;for(let Oe=0;Oe<T.textures.length;Oe++){const ke=ce.get(T.textures[Oe]);C.framebufferTextureLayer(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0+Oe,ke.__webglTexture,W,ye)}}else if(T!==null&&W!==0){const ye=ce.get(T.texture);C.framebufferTexture2D(C.FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,ye.__webglTexture,W)}E=-1},this.readRenderTargetPixels=function(T,U,W,q,O,ae,xe,Ce=0){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ye=ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(ye=ye[xe]),ye){me.bindFramebuffer(C.FRAMEBUFFER,ye);try{const Oe=T.textures[Ce],ke=Oe.format,Ne=Oe.type;if(!oe.textureFormatReadable(ke)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!oe.textureTypeReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=T.width-q&&W>=0&&W<=T.height-O&&(T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ce),C.readPixels(U,W,q,O,Te.convert(ke),Te.convert(Ne),ae))}finally{const Oe=D!==null?ce.get(D).__webglFramebuffer:null;me.bindFramebuffer(C.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(T,U,W,q,O,ae,xe,Ce=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ye=ce.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(ye=ye[xe]),ye)if(U>=0&&U<=T.width-q&&W>=0&&W<=T.height-O){me.bindFramebuffer(C.FRAMEBUFFER,ye);const Oe=T.textures[Ce],ke=Oe.format,Ne=Oe.type;if(!oe.textureFormatReadable(ke))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!oe.textureTypeReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Ke=C.createBuffer();C.bindBuffer(C.PIXEL_PACK_BUFFER,Ke),C.bufferData(C.PIXEL_PACK_BUFFER,ae.byteLength,C.STREAM_READ),T.textures.length>1&&C.readBuffer(C.COLOR_ATTACHMENT0+Ce),C.readPixels(U,W,q,O,Te.convert(ke),Te.convert(Ne),0);const ot=D!==null?ce.get(D).__webglFramebuffer:null;me.bindFramebuffer(C.FRAMEBUFFER,ot);const _t=C.fenceSync(C.SYNC_GPU_COMMANDS_COMPLETE,0);return C.flush(),await Nd(C,_t,4),C.bindBuffer(C.PIXEL_PACK_BUFFER,Ke),C.getBufferSubData(C.PIXEL_PACK_BUFFER,0,ae),C.deleteBuffer(Ke),C.deleteSync(_t),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,U=null,W=0){const q=Math.pow(2,-W),O=Math.floor(T.image.width*q),ae=Math.floor(T.image.height*q),xe=U!==null?U.x:0,Ce=U!==null?U.y:0;Ue.setTexture2D(T,0),C.copyTexSubImage2D(C.TEXTURE_2D,W,0,0,xe,Ce,O,ae),me.unbindTexture()};const _u=C.createFramebuffer(),vu=C.createFramebuffer();this.copyTextureToTexture=function(T,U,W=null,q=null,O=0,ae=null){ae===null&&(O!==0?(Pr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ae=O,O=0):ae=0);let xe,Ce,ye,Oe,ke,Ne,Ke,ot,_t;const ht=T.isCompressedTexture?T.mipmaps[ae]:T.image;if(W!==null)xe=W.max.x-W.min.x,Ce=W.max.y-W.min.y,ye=W.isBox3?W.max.z-W.min.z:1,Oe=W.min.x,ke=W.min.y,Ne=W.isBox3?W.min.z:0;else{const nn=Math.pow(2,-O);xe=Math.floor(ht.width*nn),Ce=Math.floor(ht.height*nn),T.isDataArrayTexture?ye=ht.depth:T.isData3DTexture?ye=Math.floor(ht.depth*nn):ye=1,Oe=0,ke=0,Ne=0}q!==null?(Ke=q.x,ot=q.y,_t=q.z):(Ke=0,ot=0,_t=0);const ut=Te.convert(U.format),Fe=Te.convert(U.type);let mt;U.isData3DTexture?(Ue.setTexture3D(U,0),mt=C.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(Ue.setTexture2DArray(U,0),mt=C.TEXTURE_2D_ARRAY):(Ue.setTexture2D(U,0),mt=C.TEXTURE_2D),C.pixelStorei(C.UNPACK_FLIP_Y_WEBGL,U.flipY),C.pixelStorei(C.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),C.pixelStorei(C.UNPACK_ALIGNMENT,U.unpackAlignment);const nt=C.getParameter(C.UNPACK_ROW_LENGTH),Vt=C.getParameter(C.UNPACK_IMAGE_HEIGHT),Ai=C.getParameter(C.UNPACK_SKIP_PIXELS),Wt=C.getParameter(C.UNPACK_SKIP_ROWS),ur=C.getParameter(C.UNPACK_SKIP_IMAGES);C.pixelStorei(C.UNPACK_ROW_LENGTH,ht.width),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,ht.height),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Oe),C.pixelStorei(C.UNPACK_SKIP_ROWS,ke),C.pixelStorei(C.UNPACK_SKIP_IMAGES,Ne);const gt=T.isDataArrayTexture||T.isData3DTexture,tn=U.isDataArrayTexture||U.isData3DTexture;if(T.isDepthTexture){const nn=ce.get(T),Dt=ce.get(U),Ft=ce.get(nn.__renderTarget),Hs=ce.get(Dt.__renderTarget);me.bindFramebuffer(C.READ_FRAMEBUFFER,Ft.__webglFramebuffer),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,Hs.__webglFramebuffer);for(let si=0;si<ye;si++)gt&&(C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ce.get(T).__webglTexture,O,Ne+si),C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,ce.get(U).__webglTexture,ae,_t+si)),C.blitFramebuffer(Oe,ke,xe,Ce,Ke,ot,xe,Ce,C.DEPTH_BUFFER_BIT,C.NEAREST);me.bindFramebuffer(C.READ_FRAMEBUFFER,null),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else if(O!==0||T.isRenderTargetTexture||ce.has(T)){const nn=ce.get(T),Dt=ce.get(U);me.bindFramebuffer(C.READ_FRAMEBUFFER,_u),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,vu);for(let Ft=0;Ft<ye;Ft++)gt?C.framebufferTextureLayer(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,nn.__webglTexture,O,Ne+Ft):C.framebufferTexture2D(C.READ_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,nn.__webglTexture,O),tn?C.framebufferTextureLayer(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,Dt.__webglTexture,ae,_t+Ft):C.framebufferTexture2D(C.DRAW_FRAMEBUFFER,C.COLOR_ATTACHMENT0,C.TEXTURE_2D,Dt.__webglTexture,ae),O!==0?C.blitFramebuffer(Oe,ke,xe,Ce,Ke,ot,xe,Ce,C.COLOR_BUFFER_BIT,C.NEAREST):tn?C.copyTexSubImage3D(mt,ae,Ke,ot,_t+Ft,Oe,ke,xe,Ce):C.copyTexSubImage2D(mt,ae,Ke,ot,Oe,ke,xe,Ce);me.bindFramebuffer(C.READ_FRAMEBUFFER,null),me.bindFramebuffer(C.DRAW_FRAMEBUFFER,null)}else tn?T.isDataTexture||T.isData3DTexture?C.texSubImage3D(mt,ae,Ke,ot,_t,xe,Ce,ye,ut,Fe,ht.data):U.isCompressedArrayTexture?C.compressedTexSubImage3D(mt,ae,Ke,ot,_t,xe,Ce,ye,ut,ht.data):C.texSubImage3D(mt,ae,Ke,ot,_t,xe,Ce,ye,ut,Fe,ht):T.isDataTexture?C.texSubImage2D(C.TEXTURE_2D,ae,Ke,ot,xe,Ce,ut,Fe,ht.data):T.isCompressedTexture?C.compressedTexSubImage2D(C.TEXTURE_2D,ae,Ke,ot,ht.width,ht.height,ut,ht.data):C.texSubImage2D(C.TEXTURE_2D,ae,Ke,ot,xe,Ce,ut,Fe,ht);C.pixelStorei(C.UNPACK_ROW_LENGTH,nt),C.pixelStorei(C.UNPACK_IMAGE_HEIGHT,Vt),C.pixelStorei(C.UNPACK_SKIP_PIXELS,Ai),C.pixelStorei(C.UNPACK_SKIP_ROWS,Wt),C.pixelStorei(C.UNPACK_SKIP_IMAGES,ur),ae===0&&U.generateMipmaps&&C.generateMipmap(mt),me.unbindTexture()},this.initRenderTarget=function(T){ce.get(T).__webglFramebuffer===void 0&&Ue.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?Ue.setTextureCube(T,0):T.isData3DTexture?Ue.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?Ue.setTexture2DArray(T,0):Ue.setTexture2D(T,0),me.unbindTexture()},this.resetState=function(){w=0,R=0,D=null,me.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Sn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=it._getDrawingBufferColorSpace(e),t.unpackColorSpace=it._getUnpackColorSpace()}}const Jn=Object.freeze({Greenhaven:Object.freeze({sun:Object.freeze({position:Object.freeze({x:9200,y:4700,z:-13800}),radius:1050,colour:16767395,lightIntensity:3600}),starfieldColour:14215679}),Ironfall:Object.freeze({sun:Object.freeze({position:Object.freeze({x:-11200,y:3600,z:-9800}),radius:880,colour:12442879,lightIntensity:3300}),starfieldColour:14017279})}),Qn=Object.freeze({Greenhaven:Object.freeze({id:"greenhaven-planet",name:"Greenhaven Planet",position:Object.freeze({x:2200,y:-650,z:-7600}),radius:720}),Ironfall:Object.freeze({id:"ironfall-planet",name:"Ironfall Planet",position:Object.freeze({x:2200,y:-650,z:-7600}),radius:720})}),xr=Object.freeze([Object.freeze({id:"greenhaven-station",name:"Greenhaven Station",systemId:"Greenhaven",type:"station",position:Object.freeze({x:0,y:0,z:-2800}),arrivalBounds:Object.freeze({minDistance:1800,maxDistance:3400})}),Object.freeze({id:"ironfall-station",name:"Ironfall Station",systemId:"Ironfall",type:"station",position:Object.freeze({x:0,y:0,z:-2800}),arrivalBounds:Object.freeze({minDistance:1800,maxDistance:3400})})]);function i0(n,e,t){const i=t.clone().sub(n),r=i.length(),s=i.applyQuaternion(e.clone().invert()),a=Math.hypot(s.x,s.z),o=r>0?Math.round(Ut.radToDeg(Math.atan2(s.x,-s.z))):0,c=a>0?{x:s.x/a,y:-s.z/a}:{x:0,y:-1};return{detected:!0,distance:Math.round(r),bearingDegrees:o,radarX:Ut.clamp(c.x,-1,1),radarY:Ut.clamp(c.y,-1,1),vertical:Math.round(s.y)}}const $l=Object.freeze([Object.freeze({position:Object.freeze({x:2200,y:-650,z:-7600}),radius:900}),Object.freeze({position:Object.freeze({x:3300,y:150,z:-6900}),radius:260})]),r0=Object.freeze([Object.freeze({x:0,y:0,z:2800}),Object.freeze({x:500,y:0,z:2800}),Object.freeze({x:-500,y:0,z:2800}),Object.freeze({x:0,y:500,z:2800}),Object.freeze({x:0,y:-500,z:2800}),Object.freeze({x:0,y:0,z:3200})]);function s0(n,e,t=$l){const i={x:n.x-e.position.x,y:n.y-e.position.y,z:n.z-e.position.z},r=Math.hypot(i.x,i.y,i.z);if(r<e.arrivalBounds.minDistance||r>e.arrivalBounds.maxDistance)return!1;const s=Math.max(220,Math.min(920,i.z));return Math.hypot(i.x,i.y-70,i.z-s)<180?!1:t.every(a=>Math.hypot(n.x-a.position.x,n.y-a.position.y,n.z-a.position.z)>a.radius)}function a0(n,{offsets:e=r0,exclusions:t=$l}={}){const i=xr.find(s=>s.systemId===n);if(!i)return null;const r=e.map(s=>({x:i.position.x+s.x,y:i.position.y+s.y,z:i.position.z+s.z})).find(s=>s0(s,i,t));return r?Object.freeze({...r}):null}function o0(n,e,t,i=80){const r=new P(t.position.x,t.position.y,t.position.z),s=t.radius+i,a=n.clone().sub(r),o=a.length();if(o>=s)return!1;const c=o>1e-4?a.multiplyScalar(1/o):new P(0,1,0);n.copy(r).addScaledVector(c,s);const l=e.dot(c);return l<0&&e.addScaledVector(c,-l),!0}const ds=Object.freeze({Greenhaven:Object.freeze([Object.freeze({id:"greenhaven-station",name:"Greenhaven Station",primary:!0,position:Object.freeze({x:0,y:0,z:-2800}),dockPosition:Object.freeze({x:0,y:70,z:-2580}),dockRadius:110}),Object.freeze({id:"greenhaven-exchange",name:"Greenhaven Exchange",primary:!1,position:Object.freeze({x:-5200,y:1100,z:-4600}),dockPosition:Object.freeze({x:-5200,y:1100,z:-4735}),dockRadius:110})]),Ironfall:Object.freeze([Object.freeze({id:"ironfall-station",name:"Ironfall Station",primary:!0,position:Object.freeze({x:0,y:0,z:-2800}),dockRadius:110}),Object.freeze({id:"ironfall-terminal",name:"Ironfall Trade Terminal",primary:!1,position:Object.freeze({x:5e3,y:1e3,z:-5200}),dockPosition:Object.freeze({x:5e3,y:1e3,z:-5335}),dockRadius:110})])});function c0({session:n,state:e,selectArrival:t=a0,travel:i=Tu}){const r=wu(n);if(!r.ok)return{ok:!1,error:r.error,session:n,state:e};const s=t(r.destination);if(!s)return{ok:!1,error:"No safe hyperspace arrival point is available.",session:n,state:e};const a=i(e,r.destination);return a.error?{ok:!1,error:a.error,session:n,state:e}:{ok:!0,session:{...r.session,plannedDestinationSystemId:null},state:a.state,arrivalPosition:s,event:a.event||null,systemId:r.destination}}const Ge=n=>document.getElementById(n),ji=Ge("app-root"),Cs=Ge("fullscreen-toggle");function l0(){const n=document.fullscreenElement===ji;Cs.textContent=n?"× EXIT FULL SCREEN":"⛶ FULL SCREEN",Cs.setAttribute("aria-label",n?"Exit full-screen mode":"Enter full-screen mode")}Cs?.addEventListener("click",async()=>{try{document.fullscreenElement===ji?await document.exitFullscreen():!document.fullscreenElement&&ji?.requestFullscreen&&await ji.requestFullscreen()}catch{Cs.title="Full-screen mode is unavailable in this browser"}});document.addEventListener("fullscreenchange",l0);const Er=n=>String(n).replace(/[&<>"']/g,e=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[e]),No=window.location.pathname.split("/").includes("test"),Fr=No?"starfarer-test-save-v1":"starfarer-save-v1",zs={getItem:n=>window.localStorage.getItem(n),setItem:(n,e)=>window.localStorage.setItem(n,e)};let Pe=pl(zs,Fr),et=_o(Pe),un=null,tl;function Nt(n){const e=Ge("toast");e.textContent=n,e.classList.add("show"),window.clearTimeout(tl),tl=window.setTimeout(()=>e.classList.remove("show"),2400)}function jl(){if(pn(et))try{Pe={...Pe,plannedDestinationSystemId:et.plannedDestinationSystemId},Pe=dl(Pe,et.currentSystemId),fl(Pe,zs,Fr),Ge("save-status").textContent="AUTO-SAVE ON"}catch{Ge("save-status").textContent="SAVE UNAVAILABLE"}}function Kl(){const n=Ge("save-points-list"),e=go(Pe);if(!e.length){n.innerHTML='<li class="save-point-empty">No station save points are available yet.</li>';return}n.innerHTML=e.map((t,i)=>{const r=t.checkpointedAt&&Number.isFinite(Date.parse(t.checkpointedAt))?new Date(t.checkpointedAt).toLocaleString():"Date unavailable",s=Object.entries(t.cargo).filter(([,a])=>a>0).map(([a,o])=>`${a} ${o}`).join(" · ")||"Empty cargo hold";return`<li class="save-point-item">
      <div class="save-point-details">
        <strong>${Er(t.location)}</strong>
        <span>${Er(r)}</span>
        <small>₡${t.credits.toLocaleString()} · ${t.trips} trips · ${Er(s)}</small>
      </div>
      <button class="button button-secondary" type="button" data-restore-save-point="${i}">RESTORE</button>
    </li>`}).join("")}function u0(n){const e=ei[n],t=Zt[Pe.location].prices[n],i=Pe.cargo[n],r=Pe.capacity-ps(Pe),s=Math.floor(Pe.credits/t),a=Math.max(0,Math.min(r,s)),o=Math.min(5,a),c=Math.min(5,i),l=pn(et);return`<article class="market-item">
    <div><div class="commodity-name"><span class="commodity-icon">${e.icon}</span>${e.name}</div><div class="commodity-price">₡${t.toLocaleString()} <span class="muted">/ unit</span></div></div>
    <div class="commodity-actions">
      <button class="button button-secondary" aria-label="Buy ${o} ${e.name}" data-action="buy" data-commodity="${n}" data-quantity="${o}" ${o<1||!l?"disabled":""}>Buy ${o||"—"}</button>
      <button class="button button-secondary" aria-label="Sell ${c} ${e.name}" data-action="sell" data-commodity="${n}" data-quantity="${c}" ${c<1||!l?"disabled":""}>Sell ${c||"—"}</button>
    </div>
  </article>`}function $t(){const n=Zt[Pe.location],e=et.plannedDestinationSystemId||(Pe.location==="Greenhaven"?"Ironfall":"Greenhaven"),t=Zt[e],i=pn(et);Ge("flight-panel").hidden=i,Ge("game-grid").hidden=!i,Ge("intro").hidden=!i,Ge("command-strip").hidden=!i,Ge("bottom-bar").hidden=!i,Ge("current-location").textContent=Pe.location,Ge("credits").textContent=`₡${Pe.credits.toLocaleString()}`,Ge("cargo-used").textContent=`${ps(Pe)} / ${Pe.capacity} units`,Ge("trips").textContent=Pe.trips,Ge("system-name").textContent=n.name,Ge("system-description").textContent=n.description,Ge("system-facts").innerHTML=[["ECONOMY",n.economy],["GOVERNMENT",n.government],["SECURITY",n.security],["PIRACY",n.piracy],["TECH LEVEL",n.technology]].map(([s,a])=>`<div class="fact"><span>${s}</span><strong>${a}</strong></div>`).join(""),Ge("destination-name").textContent=e,Ge("destination-summary").textContent=t.destinationSummary,Ge("travel-button").textContent="LAUNCH";const r=Ge("docking-computer-upgrade");r&&(r.hidden=No,r.textContent=Pe.dockingComputerInstalled?"DOCKING COMPUTER INSTALLED":`INSTALL DOCKING COMPUTER · ₡${qi}`,r.disabled=Pe.dockingComputerInstalled||!i||Pe.credits<qi),Ge("flight-status").textContent=i?"DOCKED":"IN FLIGHT",Ge("travel-button").disabled=!i,Ge("new-game").disabled=!i,Ge("market-list").innerHTML=Object.keys(ei).map(u0).join(""),Ge("cargo-capacity-label").textContent=`${ps(Pe)} / ${Pe.capacity} UNITS`,Ge("cargo-list").innerHTML=Object.keys(ei).filter(s=>Pe.cargo[s]>0).map(s=>`<div class="cargo-row"><span>${ei[s].name}</span><span>${Pe.cargo[s]} units</span></div>`).join("")||'<p class="empty-cargo">Your hold is empty. Time to find a profitable cargo.</p>',Ge("cargo-meter-fill").className=`fill-${ps(Pe)}`,Ge("activity-log").innerHTML=Pe.log.map(s=>`<li><span class="log-time">${Er(s.time)}</span>${Er(s.message)}</li>`).join(""),jl(),Kl()}function d0(n,e,t){if(!pn(et))return;const i=n==="buy"?yu(Pe,e,t):Eu(Pe,e,t);i.error?Nt(i.error):(Pe=i.state,Nt(n==="buy"?"Cargo purchased.":"Cargo sold."),$t())}Ge("market-list").addEventListener("click",n=>{const e=n.target.closest("button[data-action]");!e||!pn(et)||d0(e.dataset.action,e.dataset.commodity,Number(e.dataset.quantity))});Ge("travel-button").addEventListener("click",n=>{if(!pn(et)||un)return;const e=et.plannedDestinationSystemId||(Pe.location==="Greenhaven"?"Ironfall":"Greenhaven"),t=bu(et,e);if(!t.ok)return Nt(t.error);et=t.session,jl();const i=Au(et);if(!i.ok)return Nt(i.error);et=i.session;try{ji?.requestFullscreen&&!document.fullscreenElement&&ji.requestFullscreen().catch(()=>{})}catch{}if($t(),typeof window.startStarfarerFlight!="function")return et=ks(et).session,$t(),Nt("Flight renderer is unavailable. Station services remain available.");try{un=window.startStarfarerFlight({systemId:et.currentSystemId,plannedDestinationId:et.plannedDestinationSystemId,criminalityValue:Pe.criminality??0,shipShields:Pe.shipShields??100,shipHull:Pe.shipHull??100,dockingComputerEquipped:!No&&Pe.dockingComputerInstalled,onFlightReady:r=>{et=Ru(et,r)},onDocked:()=>{Pe={...Pe,criminality:un?.combat?.criminality?.value??Pe.criminality??0,shipShields:un?.combat?.defence?.shield??Pe.shipShields??100,shipHull:un?.combat?.defence?.hull??Pe.shipHull??100},Pe=dl(Pe,et.currentSystemId);const r=ks(et);if(!r.ok)return;et=r.session;const s=un;un=null,s?.dispose(),$t(),Nt("Docking clamps engaged. Station services available.")},onDestroyed:()=>{const r=un;un=null,r?.dispose(),Pe=Su(pl(zs,Fr)),et=_o(Pe),$t(),Nt("Ship destroyed. Returned to the last saved station checkpoint.")},onJump:()=>{const r=c0({session:et,state:Pe});return r.ok?(Pe=r.state,et=r.session,$t(),Nt(r.event||`Arrived in ${r.systemId}. Locate the station and dock manually.`),{ok:!0,systemId:r.systemId,arrivalPosition:r.arrivalPosition}):(Nt(`${r.error} Jump cancelled.`),null)}})}catch(r){un=null,et=ks(et).session,$t(),Nt("Flight could not start. Station services remain available."),console.error("Starfarer launch failed",r);return}$t(),Nt("Launch successful. Fly to the station and dock manually.")});Ge("save-points").addEventListener("click",()=>{pn(et)&&(Kl(),Ge("save-points-dialog").showModal())});Ge("save-points-close").addEventListener("click",()=>Ge("save-points-dialog").close());Ge("save-points-dialog").addEventListener("click",n=>{n.target===Ge("save-points-dialog")&&Ge("save-points-dialog").close()});Ge("save-points-list").addEventListener("click",n=>{const e=n.target.closest("button[data-restore-save-point]");if(!e||!pn(et))return;const t=Number(e.dataset.restoreSavePoint),i=go(Pe)[t];if(!(!i||!window.confirm(`Restore the save point at ${i.location}? Progress since that checkpoint will be lost.`))){Pe=hl(Pe,t),et=_o(Pe);try{fl(Pe,zs,Fr),Ge("save-status").textContent="SAVE POINT RESTORED"}catch{Ge("save-status").textContent="SAVE UNAVAILABLE"}Ge("save-points-dialog").close(),$t(),Nt(`Save point restored at ${Pe.location}.`)}});Ge("docking-computer-upgrade")?.addEventListener("click",()=>{if(!pn(et)||Pe.dockingComputerInstalled||Pe.credits<qi)return;const n=Mu(Pe);if(n.error)return Nt(n.error);Pe=n.state,$t(),Nt("Docking computer installed. Fly close to a station before engaging it.")});Ge("new-game").addEventListener("click",()=>{if(!(un||!pn(et))&&window.confirm("Start a new game? Your saved progress will be replaced.")){Pe=ki(),et=ml();try{window.localStorage.removeItem(Fr)}catch{}$t(),Nt("New flight started at Greenhaven.")}});Ge("clear-log").addEventListener("click",()=>{pn(et)&&(Pe={...Pe,log:[]},$t())});$t();Pe.savedAt&&(Ge("save-status").textContent="SAVED GAME RESTORED");const Uo=1/60,Zl=Object.freeze({thrust:34,lateralThrust:20,reverseThrust:18,rotation:1.35,linearDamping:.08,angularDamping:.12,assistStrength:3.2,maxSpeed:180});function nl(n){const e=new P(0,0,-1).applyQuaternion(n.orientation).normalize();return n.velocity.dot(e)}function h0(){return{position:new P,velocity:new P,orientation:new Bt,angularVelocity:new P,assist:!0}}const f0=(n,e)=>(n.lengthSq()>e*e&&n.setLength(e),n);function p0(n,e,t=Uo,i=Zl){if(!Number.isFinite(t)||t<=0||t>.1)throw new RangeError("Flight step must be between 0 and 0.1 seconds");const r=new P(e.strafe??0,e.lift??0,0),s=new P(e.pitch??0,e.yaw??0,e.roll??0),a=new P(0,0,-1).applyQuaternion(n.orientation),o=e.boost?1.5:1,l=((e.thrust??0)>=0?i.thrust:i.reverseThrust)*o;n.velocity.addScaledVector(a,(e.thrust??0)*l*t);const d=i.lateralThrust??i.thrust*.6,h=new P(1,0,0).applyQuaternion(n.orientation),p=new P(0,1,0).applyQuaternion(n.orientation);if(n.velocity.addScaledVector(h,r.x*d*t),n.velocity.addScaledVector(p,r.y*d*t),n.assist){const m=n.velocity.clone().applyQuaternion(n.orientation.clone().invert()),u=Math.exp(-i.assistStrength*t);m.x*=u,m.y*=u,n.velocity.copy(m.applyQuaternion(n.orientation))}f0(n.velocity,i.maxSpeed);const f=s.multiplyScalar(i.rotation),g=n.assist?i.assistStrength:5;n.angularVelocity.lerp(f,Math.min(1,g*t)),n.angularVelocity.multiplyScalar(Math.exp(-i.angularDamping*t));const _=new Bt().setFromEuler(new Jt(n.angularVelocity.x*t,n.angularVelocity.y*t,n.angularVelocity.z*t,"YXZ"));return n.orientation.multiply(_).normalize(),n.position.addScaledVector(n.velocity,t),n}function m0(n){return n.assist=!n.assist,n.assist&&n.angularVelocity.multiplyScalar(.25),n.assist}function g0({update:n,render:e,step:t=Uo,maxFrameDelta:i=.1,maxSteps:r=6}){let s=null,a=0,o=0,c=!1;function l(f){if(!c)return;s===null&&(s=f);const g=Math.min(Math.max(0,(f-s)/1e3),i);s=f,a=Math.min(a+g,t*r);let _=0;for(;a>=t&&_<r;)if(n(t),a-=t,_+=1,!c)return;c&&(e(a/t),c&&(o=requestAnimationFrame(l)))}function d(){c||(c=!0,s=null,o=requestAnimationFrame(l))}function h(){c=!1,o&&cancelAnimationFrame(o),o=0,s=null,a=0}function p(){s=null,a=0}return{start:d,stop:h,suspend:p,get running(){return c}}}const _0=Object.freeze({KeyW:"thrustForward",KeyS:"thrustReverse",ArrowUp:"pitchUp",ArrowDown:"pitchDown",ArrowLeft:"rollLeft",ArrowRight:"rollRight",KeyA:"yawLeft",KeyD:"yawRight",KeyQ:"rollLeft",KeyE:"rollRight",KeyF:"fire",Space:"fire",ShiftLeft:"boost",ShiftRight:"boost"});function v0(n=window){const e=new Set;let t=0,i=0,r=!1,s=!1;const a=h=>{_0[h.code]&&(e.add(h.code),h.preventDefault())},o=h=>e.delete(h.code),c=()=>{e.clear(),s=!1},l=h=>{r&&(t=Math.max(-1,Math.min(1,t+h.movementX*.002)),i=Math.max(-1,Math.min(1,i+h.movementY*.002)))},d=()=>{r=document.pointerLockElement!==null};return n.addEventListener("keydown",a),n.addEventListener("keyup",o),n.addEventListener("blur",c),n.addEventListener("mousemove",l),document.addEventListener("pointerlockchange",d),{read(){const h=v=>e.has(v),p=Number(h("ArrowUp"))-Number(h("ArrowDown"))-i,f=Number(h("KeyA"))-Number(h("KeyD"))-t,g=Number(h("ArrowRight")||h("KeyE"))-Number(h("ArrowLeft")||h("KeyQ")),_=Number(h("KeyW"))-Number(h("KeyS")),m=h("ShiftLeft")||h("ShiftRight"),u=h("KeyF")||h("Space")||s;return t*=.75,i*=.75,{pitch:p,yaw:f,roll:g,thrust:_,boost:m,fire:u}},setFire(h){s=h===!0},clear(){e.clear(),t=0,i=0,s=!1},dispose(){n.removeEventListener("keydown",a),n.removeEventListener("keyup",o),n.removeEventListener("blur",c),n.removeEventListener("mousemove",l),document.removeEventListener("pointerlockchange",d)}}}function x0(){const n=new yn,e=new zt({color:13229287,metalness:.62,roughness:.34,emissive:1587276,emissiveIntensity:.55}),t=new zt({color:4348264,metalness:.72,roughness:.38,emissive:1057585,emissiveIntensity:.35}),i=new zt({color:7331071,emissive:2670591,emissiveIntensity:3.2,metalness:.1,roughness:.25}),r=new We(new Ei(2.8,4.2,17,8),e);r.rotation.x=Math.PI/2,r.position.z=1,n.add(r);const s=new We(new Us(3.1,9,8),e);s.rotation.x=-Math.PI/2,s.position.z=-11,n.add(s);const a=new yt(23,.75,5.2),o=new We(a,t);o.position.set(0,-.25,3.8),n.add(o);const c=new We(new yt(7,.7,4),e);c.position.set(0,2.2,7),n.add(c);for(const d of[-2.1,2.1]){const h=new We(new Ei(1.25,1.6,6,8),t);h.rotation.x=Math.PI/2,h.position.set(d,-.15,7),n.add(h);const p=new We(new Fn(.9,10,8),i);p.position.set(d,-.15,10.2),n.add(p)}const l=new We(new yt(3.8,1.5,4),i);return l.position.set(0,2.2,-1.5),n.add(l),n.traverse(d=>{d.isMesh&&(d.castShadow=!1,d.frustumCulled=!0)}),n.name="Player freighter",n}function S0(n){const e=new yn,t=new zt({color:11451850,metalness:.72,roughness:.42,emissive:2374992,emissiveIntensity:.42}),i=new zt({color:16763256,emissive:16747061,emissiveIntensity:2.2}),r=new zt({color:7729344,emissive:2424749,emissiveIntensity:3.4}),s=new We(new rr(170,13,12,64),t);e.add(s);const a=new We(new rr(92,8,10,48),t);e.add(a);const o=new We(new Ei(38,38,46,16),t);o.rotation.x=Math.PI/2,e.add(o);for(let m=0;m<8;m+=1){const u=m*Math.PI/4,v=new We(new yt(105,10,10),t);v.position.set(Math.cos(u)*118,Math.sin(u)*118,0),v.rotation.z=u,e.add(v);const S=new We(new Fn(7,8,8),i);S.position.set(Math.cos(u)*170,Math.sin(u)*170,0),e.add(S)}const c=new We(new yt(12,48,12),t);c.position.set(0,5,210),e.add(c);const l=new yn;l.position.set(0,70,220),l.rotation.z=Math.PI/4;const d=new yt(8,44,10);for(const m of[-31,31]){const u=new We(d,t);u.position.x=m,l.add(u)}const h=new yt(54,8,10);for(const m of[-26,26]){const u=new We(h,t);u.position.y=m,l.add(u)}const p=new We(new yt(2,36,2),r);p.position.set(-22,0,6),l.add(p);const f=p.clone();f.position.x=22,l.add(f);const g=new We(new yt(44,2,2),r);g.position.set(0,-18,6),l.add(g);const _=g.clone();return _.position.y=18,l.add(_),l.name="Rectangular docking aperture",e.add(l),e.position.set(n.position.x,n.position.y,n.position.z),e.name=n.name,e.userData={id:n.id,type:n.type,dockingPort:l},e}function y0(n,e="Greenhaven"){const t=new sh;t.background=new Je(198930),t.fog=new Ro(198930,25e-6);const i=new Ot(72,1,.1,4e4);i.position.set(0,.15,0);let r=i;const s=new n0({antialias:!0,alpha:!1});s.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),s.outputColorSpace=Yt,s.domElement.setAttribute("aria-label","Space flight camera view"),s.domElement.tabIndex=0,n.replaceChildren(s.domElement),t.add(new fh(10402264,1053985,2));const a=Jn[e]??Jn.Greenhaven,o=new gh(a.sun.colour,a.sun.lightIntensity,0,2);o.position.set(a.sun.position.x,a.sun.position.y,a.sun.position.z),t.add(o);const c=new yn;c.name="System primary star";const l=new nr({color:a.sun.colour}),d=new We(new Fn(a.sun.radius,48,32),l);c.add(d);const h=new nr({color:a.sun.colour,transparent:!0,opacity:.16,blending:Sr,depthWrite:!1}),p=new We(new Fn(a.sun.radius*1.28,32,24),h);c.add(p),c.position.set(a.sun.position.x,a.sun.position.y,a.sun.position.z),c.userData.systemId=e,t.add(c),s.domElement.dataset.systemSun=e;const f=new Pt,g=1800,_=new Float32Array(g*3),m=new Float32Array(g*3);let u=8675309;const v=()=>(u=u*1664525+1013904223>>>0,u/4294967296);for(let te=0;te<g;te+=1){const V=9e3+v()*16e3,$=v()*Math.PI*2,pe=Math.acos(2*v()-1);_[te*3]=V*Math.sin(pe)*Math.cos($),_[te*3+1]=V*Math.cos(pe),_[te*3+2]=V*Math.sin(pe)*Math.sin($);const Ae=v(),he=.78+v()*.22;m[te*3]=he,m[te*3+1]=he*(Ae>.91?.78:.9+v()*.1),m[te*3+2]=he*(Ae>.91?.55:1)}f.setAttribute("position",new Kt(_,3)),f.setAttribute("color",new Kt(m,3));const S=new Bl({color:16777215,vertexColors:!0,size:18,sizeAttenuation:!0,transparent:!1,opacity:1,blending:Sr,depthTest:!1,depthWrite:!1}),y=new uh(f,S);y.renderOrder=-1e3,t.add(y);const b=500;s.domElement.dataset.visibleStarCount=String(g+b),s.domElement.dataset.starDepthMode="background-first",s.domElement.dataset.backgroundStarSize="18",s.domElement.dataset.travelStarRenderer="line-segments",s.domElement.dataset.travelStarMaxStreak="340";const w=10500,R=new Float32Array(b*2*3),D=new Pt,E=new Kt(R,3);E.setUsage(gd),D.setAttribute("position",E);const M=new Po({color:a.starfieldColour,transparent:!1,opacity:.7,blending:Sr,depthTest:!1,depthWrite:!1}),I=new lh(D,M);I.frustumCulled=!1,I.renderOrder=-1e3,t.add(I);let N=e==="Ironfall"?32569873:6951397;const z=()=>(N=N*1664525+1013904223>>>0,N/4294967296),X=(te=null)=>{if(te&&te.lengthSq()>1e-4){const $=te.clone().normalize(),pe=Math.abs($.y)>.92?new P(0,0,1):new P(0,1,0),Ae=new P().crossVectors($,pe).normalize(),he=new P().crossVectors(Ae,$).normalize(),we=z()*Math.PI*2,tt=(z()*.8+.2)*4600;return $.clone().multiplyScalar(6500+z()*3500).addScaledVector(Ae,Math.cos(we)*tt).addScaledVector(he,Math.sin(we)*tt)}return new P(z()*2-1,z()*2-1,z()*2-1).normalize().multiplyScalar(1800+z()*(w-1800))},H=Array.from({length:b},()=>X()),k=(te,V,$)=>{I.position.copy(te);const pe=V.length(),Ae=pe>.05?V.clone().normalize():new P(0,0,-1),he=V.clone().multiplyScalar(Math.max(0,Math.min(.1,$))),we=Math.min(340,5+pe*.28);for(let tt=0;tt<b;tt+=1){const C=H[tt];C.sub(he),(C.lengthSq()>w*w||C.lengthSq()<900*900)&&(H[tt]=X(Ae));const $e=H[tt],re=tt*6;R[re]=$e.x,R[re+1]=$e.y,R[re+2]=$e.z,R[re+3]=$e.x-Ae.x*we,R[re+4]=$e.y-Ae.y*we,R[re+5]=$e.z-Ae.z*we}E.needsUpdate=!0,D.computeBoundingSphere(),s.domElement.dataset.travelSpeed=pe.toFixed(1),s.domElement.dataset.sunDistance=te.distanceTo(c.position).toFixed(1)};k(new P,new P,0);let Z=Qn[e]??Qn.Greenhaven;const G=new We(new Fn(Z.radius,48,32),new zt({color:3235433,roughness:.92,metalness:.02}));G.position.set(Z.position.x,Z.position.y,Z.position.z),G.userData={id:Z.id,type:"planet",systemId:e},s.domElement.dataset.systemPlanet=e,t.add(G);const ne=new We(new Fn(190,32,24),new zt({color:10128760,roughness:1}));ne.position.set(3300,150,-6900),t.add(ne);const ue=x0();t.add(ue);let ve=xr.find(te=>te.systemId===e)??xr[0];const be=S0(ve);t.add(be),t.add(i);const Ye=()=>{const te=Math.max(1,n.clientWidth),V=Math.max(1,n.clientHeight);i.aspect=te/V,i.updateProjectionMatrix(),r!==i&&(r.aspect=te/V,r.updateProjectionMatrix()),s.setSize(te,V,!1)},De=new ResizeObserver(Ye);return De.observe(n),Ye(),{scene:t,camera:i,renderer:s,ship:ue,station:be,setActiveCamera(te){r=te},setSystem(te){ve=xr.find($=>$.systemId===te)??xr[0],be.position.set(ve.position.x,ve.position.y,ve.position.z),be.name=ve.name,be.userData={id:ve.id,type:ve.type,dockingPort:be.userData.dockingPort},Z=Qn[te]??Qn.Greenhaven,G.position.set(Z.position.x,Z.position.y,Z.position.z),G.userData={id:Z.id,type:"planet",systemId:te},s.domElement.dataset.systemPlanet=te;const V=Jn[te]??Jn.Greenhaven;c.position.set(V.sun.position.x,V.sun.position.y,V.sun.position.z),c.userData.systemId=te,l.color.setHex(V.sun.colour),h.color.setHex(V.sun.colour),o.position.copy(c.position),o.color.setHex(V.sun.colour),o.intensity=V.sun.lightIntensity,M.color.setHex(V.starfieldColour),N=te==="Ironfall"?32569873:6951397;for(let $=0;$<b;$+=1)H[$]=X();s.domElement.dataset.systemSun=te,k(new P,new P,0)},updateTravel(te,V,$){k(te,V,$)},render(){s.render(t,r)},dispose(){De.disconnect(),D.dispose(),M.dispose(),S.dispose(),l.dispose(),h.dispose(),s.dispose(),n.replaceChildren()}}}const In=Object.freeze({dangerRadiusMultiplier:4.5,surfaceRadiusMultiplier:1.08,coolingPerSecond:24,minimumHeatingPerSecond:.6,maximumHeatingPerSecond:3,warningThreshold:50,dangerThreshold:70,criticalThreshold:85});function M0(){return{temperature:0}}function Jl(n){return!Number.isFinite(n)||n<In.warningThreshold?"normal":n>=In.criticalThreshold?"critical":n>=In.dangerThreshold?"danger":"warning"}function E0(n,e,t,i){if(!n||!Number.isFinite(n.temperature)||!Number.isFinite(e)||e<0||!Number.isFinite(t)||t<=0||!Number.isFinite(i)||i<=0)return{temperature:Number.isFinite(n?.temperature)?n.temperature:0,destroyed:!1};const r=t*In.dangerRadiusMultiplier,s=t*In.surfaceRadiusMultiplier;if(e<r){const a=Math.max(0,Math.min(1,(r-e)/(r-s))),o=In.minimumHeatingPerSecond+(In.maximumHeatingPerSecond-In.minimumHeatingPerSecond)*a**2;n.temperature=Math.min(100,n.temperature+o*i)}else n.temperature=Math.max(0,n.temperature-In.coolingPerSecond*i);return{temperature:n.temperature,warningLevel:Jl(n.temperature),destroyed:n.temperature>=100}}const T0=125,b0=100,A0=150;function Fo(n){if(!Number.isInteger(n)||n<b0||n>A0)throw new RangeError("Docking tolerance must be an integer from 100 to 150 percent");return n}const at=Object.freeze({localPosition:Object.freeze({x:0,y:70,z:220}),width:54,height:44,shipHalfWidth:11.5,shipHalfHeight:3,maxAngularErrorDegrees:6,maxLateralSpeed:4,maxApproachSpeed:20,stationAngularSpeed:.005,safeRecoveryDistance:140,approachCorridorHalfWidth:120,approachCorridorHalfHeight:120,stagingDistance:120,stagingCaptureRadius:10}),w0=new Bt().setFromEuler(new Jt(0,0,Math.PI/4,"XYZ"));function R0({tolerancePercent:n=T0}={}){return{status:"approach",previousPlaneDistance:null,previousShipPosition:null,tolerancePercent:Fo(n),message:"LOCATE THE RECTANGULAR DOCKING PORT"}}function C0(n,e){return n.tolerancePercent=Fo(e),n.tolerancePercent}function Ql(n){const e=Fo(n.tolerancePercent)/100,t=(e-1)*5;return{lateral:at.width/2-at.shipHalfWidth+t,vertical:at.height/2-at.shipHalfHeight+t,angularErrorDegrees:at.maxAngularErrorDegrees*e,approachSpeed:at.maxApproachSpeed*e,lateralSpeed:at.maxLateralSpeed*e}}function eu(n){n.updateMatrixWorld(!0);const e=new P(at.localPosition.x,at.localPosition.y,at.localPosition.z);n.localToWorld(e);const t=n.quaternion.clone().multiply(w0).normalize(),i=new P(0,0,1).applyQuaternion(n.quaternion).normalize(),r=new P(0,0,at.stationAngularSpeed),s=r.clone().cross(e.clone().sub(n.position));return{position:e,orientation:t,outward:i,portVelocity:s,angularVelocity:r}}function P0(n,e){const t=e.position.clone().sub(n);if(t.lengthSq()<1e-10)return e.orientation.clone();t.normalize();const i=new P(0,1,0).applyQuaternion(e.orientation),r=i.addScaledVector(t,-i.dot(t));r.lengthSq()<1e-10&&(r.set(1,0,0).applyQuaternion(e.orientation),r.addScaledVector(t,-r.dot(t))),r.normalize();const s=t.clone().cross(r).normalize(),a=s.clone().cross(t).normalize(),o=new ft().makeBasis(s,a,t.clone().negate());return new Bt().setFromRotationMatrix(o).normalize()}function Ki(n,e){const t=eu(e),r=n.position.clone().sub(t.position).clone().applyQuaternion(t.orientation.clone().invert()),s=n.velocity.clone().sub(t.portVelocity),a=s.clone().applyQuaternion(t.orientation.clone().invert()),o=t.orientation.clone().invert().multiply(n.orientation).normalize(),c=t.position.clone().addScaledVector(t.outward,at.stagingDistance),d=c.clone().sub(n.position).length(),h=d<=at.stagingCaptureRadius,p=r.z>at.stagingDistance&&d>at.stagingCaptureRadius,f=p?P0(n.position,{...t,position:c}):t.orientation.clone(),g=f.clone().invert().multiply(n.orientation).normalize(),_=new Jt().setFromQuaternion(o,"YXZ"),m=S=>Ut.radToDeg(S),u=S=>m(2*Math.acos(Ut.clamp(Math.abs(S.w),0,1))),v=-s.dot(t.outward);return{distance:Math.max(0,Math.round(r.z)),planeDistance:r.z,lateral:r.x,vertical:r.y,roll:m(_.z),pitch:m(_.x),yaw:m(_.y),angularError:u(o),approachOrientation:f,approachAngularError:u(g),approachDirection:t.position.clone().sub(n.position).normalize(),stagingPoint:c,stagingRange:d,stagingActive:p,stagingComplete:h,stagingClosingSpeed:n.velocity.dot(new P(0,0,-1).applyQuaternion(n.orientation)),approachSpeed:v,lateralSpeed:Math.hypot(a.x,a.y),lateralVelocity:a.x,verticalVelocity:a.y,portPosition:t.position,portOrientation:t.orientation,portVelocity:t.portVelocity,stationAngularVelocity:t.angularVelocity,outward:t.outward}}function D0(n,e,t){if(!n)return!1;const i=t.quaternion.clone().invert();for(let r=1;r<=8;r+=1){const a=n.clone().lerp(e,r/8).sub(t.position).applyQuaternion(i),o=Math.hypot(a.x,a.y);if(Math.hypot(o-170,a.z)<26||Math.hypot(o-92,a.z)<21||o<50&&Math.abs(a.z)<35)return!0;for(let c=0;c<8;c+=1){const l=c*Math.PI/4,d=Ut.clamp(a.x*Math.cos(l)+a.y*Math.sin(l),65,170),h=Math.cos(l)*d,p=Math.sin(l)*d;if(Math.hypot(a.x-h,a.y-p,a.z)<18)return!0}}return!1}function I0(n,e,t){if(n.status==="docked"){const f=eu(t);return e.position.copy(f.position),e.orientation.copy(f.orientation),e.velocity.copy(f.portVelocity),e.angularVelocity.set(0,0,at.stationAngularSpeed),n}const i=Ki(e,t),r=i.planeDistance,s=n.previousShipPosition;if(n.previousShipPosition=e.position.clone(),n.previousPlaneDistance===null)return n.previousPlaneDistance=r,n;const a=n.previousPlaneDistance>0&&r<=0,o=Math.abs(i.lateral)<=at.approachCorridorHalfWidth&&Math.abs(i.vertical)<=at.approachCorridorHalfHeight;if(n.previousPlaneDistance=r,!a&&D0(s,e.position,t))return n.message="STATION HULL COLLISION · SAFE RECOVERY",e.position.copy(i.portPosition).addScaledVector(i.outward,at.safeRecoveryDistance),e.velocity.copy(i.portVelocity),e.angularVelocity.set(0,0,0),n.previousPlaneDistance=at.safeRecoveryDistance,n;if(!a||!o)return n.message=i.distance<180?"ALIGN WITH PORT · REDUCE SPEED":"APPROACH GREENHAVEN STATION · LOCATE RECTANGULAR PORT",n;const c=Ql(n),l=Math.abs(i.lateral)<=c.lateral&&Math.abs(i.vertical)<=c.vertical,d=i.angularError<=c.angularErrorDegrees,h=i.approachSpeed>0&&i.approachSpeed<=c.approachSpeed&&i.lateralSpeed<=c.lateralSpeed;if(l&&d&&h)return n.status="docked",n.message="DOCKING CLAMPS ENGAGED · GREENHAVEN STATION",e.velocity.set(0,0,0),e.angularVelocity.set(0,0,0),n;n.status="approach",n.message=l?d?"APPROACH TOO FAST OR DRIFTING · RECOVERING":"PORT MISALIGNED · RECOVERING TO SAFE APPROACH":"HULL STRIKE · RECOVERING TO SAFE APPROACH";const p=i.portPosition.clone().addScaledVector(i.outward,at.safeRecoveryDistance);return e.position.copy(p),e.velocity.copy(i.portVelocity),e.angularVelocity.set(0,0,0),n.previousPlaneDistance=at.safeRecoveryDistance,n}function L0(n){return[...n.position.toArray(),...n.velocity.toArray(),...n.orientation.toArray(),...n.angularVelocity.toArray()].every(Number.isFinite)&&n.position.length()<1e7&&n.velocity.length()<=1e3&&n.orientation.lengthSq()>.99&&n.orientation.lengthSq()<1.01&&n.angularVelocity.length()<=100}const rt=Object.freeze({engagementDistance:600,minimumEngagementDistance:60,retentionDistance:750,maximumApproachSpeed:32,maximumEngagementSpeed:50,alignmentToleranceDegrees:2.5,alignmentReleaseDegrees:5,maximumAngularRate:.12,approachSpeed:8,entryDistance:35,stagingDeceleration:34,maximumLateralDrift:2,attitudeGain:2.5,attitudeDamping:1.5,positionGain:.025,velocityDamping:.3,defaultFailureProbability:2});function Oo(n){if(!Number.isInteger(n)||n<0||n>100)throw new RangeError("Docking computer failure probability must be an integer from 0 to 100");return n}function N0({equipped:n=!1,failureProbability:e=rt.defaultFailureProbability}={}){return{equipped:!!n,engaged:!1,phase:"STANDBY",failureProbability:Oo(e),attemptFailurePhase:null,attemptProbability:null,faultMessage:null,previousApproachOrientation:null}}function U0(n,e){return n.equipped=!!e,n.equipped||ho(n),n}function F0(n,e){return n.failureProbability=Oo(e),n.failureProbability}function il(n,e,t,i,r=Math.random){if(!n.equipped)return{ok:!1,error:"Docking computer upgrade not installed."};if(n.engaged)return{ok:!1,error:"Docking computer is already engaged."};if(i.status==="docked")return{ok:!1,error:"Undock before engaging the docking computer."};const s=Ki(e,t),a=Math.hypot(s.lateral,s.vertical,s.planeDistance);if(s.planeDistance<=0||a>rt.engagementDistance)return{ok:!1,error:`Move within ${rt.engagementDistance} units of the docking port first.`};if(a<=rt.minimumEngagementDistance)return n.faultMessage="DOCKING COMPUTER WARNING · TOO CLOSE TO PORT · MOVE BACK BEFORE ENGAGING",{ok:!1,error:"Too close to the docking port for safe computer engagement. Move back before engaging."};if(s.approachSpeed>rt.maximumEngagementSpeed+1e-6)return n.faultMessage=`DOCKING COMPUTER WARNING · APPROACH SPEED TOO HIGH (${s.approachSpeed.toFixed(1)} u/s) · REDUCE SPEED TO ${rt.maximumEngagementSpeed} u/s OR LESS`,{ok:!1,error:`Approach speed too high (${s.approachSpeed.toFixed(1)} u/s). Reduce speed to ${rt.maximumEngagementSpeed} u/s or less before engaging.`};if(s.lateralSpeed>at.maxLateralSpeed)return n.faultMessage=`DOCKING COMPUTER WARNING · LATERAL DRIFT TOO HIGH (${s.lateralSpeed.toFixed(1)} u/s) · STABILISE BEFORE ENGAGING`,{ok:!1,error:`Lateral drift too high (${s.lateralSpeed.toFixed(1)} u/s). Stabilise the ship before engaging.`};n.failureProbability=Oo(n.failureProbability),n.engaged=!0,n.phase="ENGAGING",n.previousApproachOrientation=s.approachOrientation.clone(),n.faultMessage=null,n.attemptProbability=n.failureProbability;const o=r();return n.attemptFailurePhase=o*100<n.attemptProbability?["ALIGNING","APPROACHING","ENTERING"][Math.min(2,Math.floor(r()*3))]:null,{ok:!0}}function ho(n){return n.engaged=!1,n.phase=n.faultMessage?"FAULT":"STANDBY",n.attemptFailurePhase=null,n.attemptProbability=null,n.previousApproachOrientation=null,n}function rl(n,e){return n.engaged=!1,n.phase="FAULT",n.faultMessage=`DOCKING COMPUTER FAULT DURING ${e} · MANUAL CONTROL RESTORED`,n.attemptFailurePhase=null,n.previousApproachOrientation=null,{pitch:0,yaw:0,roll:0,thrust:0,strafe:0,lift:0,boost:!1,fault:!0}}const On=(n,e=-1,t=1)=>Math.max(e,Math.min(t,n));function O0(n,e,t=Uo){if(!n||!Number.isFinite(t)||t<=0)return new P;const i=e.clone().multiply(n.clone().invert()).normalize();i.w<0&&i.set(-i.x,-i.y,-i.z,-i.w);const r=new P(i.x,i.y,i.z),s=r.length();if(s<1e-10)return new P;const a=2*Math.atan2(s,Ut.clamp(i.w,-1,1));return r.multiplyScalar(a/(s*t))}function z0(n,e,t=new P){const i=n.orientation.clone().invert().multiply(e).normalize();i.w<0&&i.set(-i.x,-i.y,-i.z,-i.w);const r=new P(i.x,i.y,i.z),s=r.length(),a=n.angularVelocity??new P,o=s<1e-8?new P:r.multiplyScalar(2*Math.atan2(s,Ut.clamp(i.w,-1,1))/s),c=t.clone().applyQuaternion(n.orientation.clone().invert()),l=c.clone().sub(a),d=o.multiplyScalar(rt.attitudeGain).add(c).addScaledVector(l,rt.attitudeDamping),h=Zl.rotation;return{pitch:On(d.x/h),yaw:On(d.y/h),roll:On(d.z/h)}}function B0(n,e){const t=new P(-e.lateral*rt.positionGain-e.lateralVelocity*rt.velocityDamping,-e.vertical*rt.positionGain-e.verticalVelocity*rt.velocityDamping,0),i=n.orientation.clone().invert().multiply(e.portOrientation),r=t.applyQuaternion(i);return{strafe:On(r.x),lift:On(r.y)}}function H0(n,e,t,i){if(!n.engaged)return null;if(i.status==="docked")return n.engaged=!1,n.phase="DOCKED",n.previousApproachOrientation=null,{pitch:0,yaw:0,roll:0,thrust:0,strafe:0,lift:0,boost:!1};const r=Ki(e,t);if(Math.hypot(r.lateral,r.vertical,r.planeDistance)>rt.retentionDistance||r.planeDistance<=0)return n.engaged=!1,n.phase="ABORTED",n.attemptFailurePhase=null,n.attemptProbability=null,n.previousApproachOrientation=null,n.faultMessage=r.planeDistance<=0?"DOCKING COMPUTER ABORTED · PORT PLANE CROSSED · SHIP STOPPED · MANUAL CONTROL":"DOCKING COMPUTER ABORTED · PORT OUT OF RANGE · SHIP STOPPED · MANUAL CONTROL",{pitch:0,yaw:0,roll:0,thrust:0,strafe:0,lift:0,boost:!1,fault:!0,abort:!0};if(n.phase==="ENGAGING"&&(n.phase="ALIGNING"),n.attemptFailurePhase===n.phase)return rl(n,n.phase);const a=O0(n.previousApproachOrientation,r.approachOrientation);n.previousApproachOrientation=r.approachOrientation.clone();const o=z0(e,r.approachOrientation,a),c=!r.stagingActive&&r.approachAngularError<=rt.alignmentReleaseDegrees?B0(e,r):{strafe:0,lift:0},l={...o,...c,thrust:0,boost:!1};if((n.phase==="APPROACHING"||n.phase==="ENTERING")&&(r.approachAngularError>rt.alignmentReleaseDegrees||e.angularVelocity.length()>rt.maximumAngularRate*2)?n.phase="ALIGNING":n.phase==="ENTERING"&&r.lateralSpeed>rt.maximumLateralDrift&&(n.phase="APPROACHING"),n.phase==="ALIGNING"&&r.approachAngularError<=rt.alignmentToleranceDegrees&&e.angularVelocity.length()<=rt.maximumAngularRate&&(n.phase="APPROACHING"),n.phase==="APPROACHING"){if(r.stagingActive){const d=Math.max(0,r.stagingRange-10),h=Math.max(1,rt.engagementDistance-at.stagingDistance),p=On((r.stagingRange-at.stagingCaptureRadius)/h,0,1),f=rt.approachSpeed+(rt.maximumApproachSpeed-rt.approachSpeed)*p,g=Math.sqrt(2*rt.stagingDeceleration*d),_=Math.min(f,g);l.thrust=On((_-r.stagingClosingSpeed)/12)}else if(r.approachAngularError<=rt.alignmentReleaseDegrees&&r.lateralSpeed<=rt.maximumLateralDrift){const d=rt.approachSpeed-r.approachSpeed;l.thrust=On(d/12)}r.distance<=rt.entryDistance&&r.approachAngularError<=rt.alignmentToleranceDegrees&&r.lateralSpeed<=1.5&&(n.phase="ENTERING")}return n.phase==="ENTERING"&&(l.thrust=On((rt.approachSpeed-r.approachSpeed)/20,-.35,.35)),n.attemptFailurePhase===n.phase?rl(n,n.phase):l}const dt=Object.freeze({maxShield:100,maxHull:100,shieldRechargeDelay:8,shieldRechargeRate:5,weapon:Object.freeze({shotsPerSecond:4,heatPerShot:13,coolingPerSecond:18,maxHeat:100,rearmHeat:55,damage:18,range:1800}),scanner:Object.freeze({playerRange:4200,civilianRange:1800,policeRange:3200,miningRange:5200}),world:Object.freeze({maxNpcs:24,maxAsteroids:28,activeRange:4800,spawnInterval:2})}),ln=(n,e,t,i)=>{let r=i;try{const s=Number(n);Number.isFinite(s)&&(r=s)}catch{}return Math.max(e,Math.min(t,r))};function Dr(n={}){const e=n&&typeof n=="object"?n:{},t=e.weapon&&typeof e.weapon=="object"?e.weapon:{},i=e.spawn&&typeof e.spawn=="object"?e.spawn:{};return Object.freeze({npcDensity:ln(e.npcDensity,0,100,65),asteroidDensity:ln(e.asteroidDensity,0,100,40),playerStartShield:ln(e.playerStartShield,0,100,100),playerStartHull:ln(e.playerStartHull,0,100,100),npcStartShield:ln(e.npcStartShield,0,100,100),npcStartHull:ln(e.npcStartHull,0,100,100),spawn:Object.freeze({cargo:i.cargo!==!1,police:i.police!==!1,pirate:i.pirate!==!1}),weapon:Object.freeze({shotsPerSecond:ln(t.shotsPerSecond,1,12,dt.weapon.shotsPerSecond),coolingPerSecond:ln(t.coolingPerSecond,1,60,dt.weapon.coolingPerSecond),targetRange:ln(t.targetRange,100,3e3,1200),orientationTolerance:ln(t.orientationTolerance,.1,12,3),autoAimStrength:ln(t.autoAimStrength,0,1,.18)})})}function Wi(n,e,t,i=e){return Number.isFinite(n)?Math.max(e,Math.min(t,n)):i}function zo(n={}){const e=n&&typeof n=="object"?n:{},t=e.maxShield??dt.maxShield,i=e.maxHull??dt.maxHull,r=Wi(t,1,1e4,dt.maxShield),s=Wi(i,1,1e4,dt.maxHull),a=Wi(e.hull??s,0,s,s);return{maxShield:r,shield:Wi(e.shield??r,0,r,r),maxHull:s,hull:a,lastDamageAt:null,destroyed:a<=0}}function _i(n,e,t){if(!n||n.destroyed||!Number.isFinite(e)||e<=0||!Number.isFinite(n.shield)||!Number.isFinite(n.hull)||!Number.isFinite(n.maxShield)||!Number.isFinite(n.maxHull))return{applied:0,shieldDamage:0,hullDamage:0,destroyed:!!n?.destroyed};const i=Wi(e,0,1e4,0),r=Math.min(n.shield,i);n.shield=Math.max(0,n.shield-r);const s=i-r,a=Math.min(n.hull,s);return n.hull=Math.max(0,n.hull-a),n.lastDamageAt=Number.isFinite(t)?t:0,n.destroyed=n.hull<=0,{applied:r+a,shieldDamage:r,hullDamage:a,destroyed:n.destroyed}}function tu(n,e,t,i={}){const r=i&&typeof i=="object"?i:{},s=r.delay??dt.shieldRechargeDelay,a=r.rate??dt.shieldRechargeRate;if(!n||n.destroyed||!Number.isFinite(e)||e<=0||e>.1||!Number.isFinite(t)||!Number.isFinite(n.shield)||!Number.isFinite(n.maxShield))return 0;const o=Number.isFinite(s)&&s>=0&&s<=60?s:dt.shieldRechargeDelay,c=Number.isFinite(a)&&a>=0&&a<=1e3?a:dt.shieldRechargeRate;if(n.shield>=n.maxShield||!Number.isFinite(n.lastDamageAt)||t-n.lastDamageAt<o)return 0;const l=n.shield;return n.shield=Wi(l+e*c,0,n.maxShield,l),n.shield-l}const Ct=(n,e,t,i)=>Number.isFinite(n)?Math.max(e,Math.min(t,n)):Math.max(e,Math.min(t,Number.isFinite(i)?i:e));function nu(n={}){const e=n&&typeof n=="object"?n:{},t=dt.weapon,i=Ct(e.maxHeat,1,1e3,t.maxHeat);return{heat:0,maxHeat:i,rearmHeat:Ct(e.rearmHeat,0,i,t.rearmHeat),heatPerShot:Ct(e.heatPerShot,.1,i,t.heatPerShot),coolingPerSecond:Ct(e.coolingPerSecond,0,100,t.coolingPerSecond),shotsPerSecond:Ct(e.shotsPerSecond,.1,20,t.shotsPerSecond),damage:Ct(e.damage,0,1e3,t.damage),range:Ct(e.range,1,1e4,t.range),timeToNextShot:0,overheated:!1}}function iu(n,e,t){if(!n||typeof n!="object"||!Number.isFinite(e)||e<=0||e>.1)return{fired:!1,damage:0,overheated:!!n?.overheated};const i=dt.weapon;return n.maxHeat=Ct(n.maxHeat,1,1e3,i.maxHeat),n.heat=Ct(n.heat,0,n.maxHeat,0),n.rearmHeat=Ct(n.rearmHeat,0,n.maxHeat,i.rearmHeat),n.heatPerShot=Ct(n.heatPerShot,.1,n.maxHeat,i.heatPerShot),n.coolingPerSecond=Ct(n.coolingPerSecond,0,100,i.coolingPerSecond),n.shotsPerSecond=Ct(n.shotsPerSecond,.1,20,i.shotsPerSecond),n.damage=Ct(n.damage,0,1e3,i.damage),n.range=Ct(n.range,1,1e4,i.range),n.timeToNextShot=Ct(n.timeToNextShot,0,10,0),n.overheated=n.overheated===!0,n.heat=Math.max(0,n.heat-n.coolingPerSecond*e),n.overheated&&n.heat<=n.rearmHeat&&(n.overheated=!1),t!==!0||n.overheated?{fired:!1,damage:0,overheated:n.overheated}:(n.timeToNextShot-=e,n.timeToNextShot>1e-9?{fired:!1,damage:0,overheated:!1}:(n.heat=Math.min(n.maxHeat,n.heat+n.heatPerShot),n.timeToNextShot=1/n.shotsPerSecond,n.heat>=n.maxHeat&&(n.overheated=!0),{fired:!0,damage:n.damage,overheated:n.overheated}))}const ru=100,k0=.08;function G0(n=0){return{value:Number.isFinite(n)?Math.max(0,Math.min(ru,n)):0,lastOffenceAt:null}}function V0(n,e,t=null){return!n||!Number.isFinite(e)||e<=0?n?.value??0:(n.value=Math.max(0,Math.min(ru,n.value+Math.min(e,100))),Number.isFinite(t)&&(n.lastOffenceAt=t),n.value)}function W0(n,e,t=k0,i=null){return!n||!Number.isFinite(e)||e<=0||!Number.isFinite(t)||t<0?n?.value??0:(Number.isFinite(n.lastOffenceAt)&&Number.isFinite(i)&&i-n.lastOffenceAt<1||(n.value=Math.max(0,n.value-Math.min(e,.1)*Math.min(t,10))),n.value)}function X0(n){const e=Number.isFinite(n)?Math.max(0,Math.min(100,n)):0;return e<10?"lawful":e<30?"suspicious":e<60?"criminal":e<85?"wanted":"most-wanted"}const Ps=n=>n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.z),sl=(n,e,t,i)=>Number.isFinite(n)?Math.max(e,Math.min(t,n)):i;function q0(n={}){const e=n&&typeof n=="object"?n:{},{id:t,position:i,velocity:r,radius:s=18,durability:a=45}=e;if(typeof t!="string"||!/^[a-zA-Z0-9_-]{1,64}$/.test(t))throw new TypeError("Asteroid ID is invalid");const o=sl(a,1,1e4,45);return{id:t,kind:"asteroid",position:Ps(i)?{x:i.x,y:i.y,z:i.z}:{x:0,y:0,z:0},velocity:Ps(r)?{x:r.x,y:r.y,z:r.z}:{x:0,y:0,z:0},radius:sl(s,4,120,18),defence:zo({maxShield:1,maxHull:o,shield:0,hull:o})}}function Y0(n,e){!n||n.defence?.destroyed||!Ps(n.position)||!Ps(n.velocity)||!Number.isFinite(e)||e<=0||e>.1||(n.position.x+=n.velocity.x*e,n.position.y+=n.velocity.y*e,n.position.z+=n.velocity.z*e)}const $0=Object.freeze(["cargo","police","pirate"]),Bo=28,bt=n=>n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.z),zn=n=>Math.hypot(n.x,n.y,n.z),Ti=n=>{const e=zn(n)||1;return{x:n.x/e,y:n.y/e,z:n.z/e}},hi=(n,e)=>zn({x:n.x-e.x,y:n.y-e.y,z:n.z-e.z}),vn=(n,e,t)=>Math.max(e,Math.min(t,n)),Kn=Object.freeze({predictionHorizon:8,separationMargin:36,recoveryMultiplier:1.45,lateralBias:1.2});function Ho(n){let e=0;for(const t of String(n))e=e*31+t.charCodeAt(0)|0;return e&1?1:-1}function j0(n,e,t,i=Bo){if(!n||!bt(n.position)||!bt(n.velocity)||!bt(e)||!bt(t))return{active:!1,direction:null,timeToClosestApproach:0,closestDistance:1/0,safeDistance:0};const r={x:e.x-n.position.x,y:e.y-n.position.y,z:e.z-n.position.z},s={x:t.x-n.velocity.x,y:t.y-n.velocity.y,z:t.z-n.velocity.z},a=s.x**2+s.y**2+s.z**2,o=a>1e-6?vn(-(r.x*s.x+r.y*s.y+r.z*s.z)/a,0,Kn.predictionHorizon):0,c={x:r.x+s.x*o,y:r.y+s.y*o,z:r.z+s.z*o},l=zn(c),d=zn(r),h=Math.max(0,Number.isFinite(n.collisionRadius)?n.collisionRadius:24)+(Number.isFinite(i)?Math.max(0,i):28)+Kn.separationMargin,p=n.playerAvoidance;if(p?.active&&d>h*Kn.recoveryMultiplier&&(o<=.02||l>h*Kn.recoveryMultiplier))return{active:!1,direction:null,timeToClosestApproach:o,closestDistance:l,safeDistance:h};const f=o>.02&&o<=Kn.predictionHorizon&&l<h;if(!p?.active&&d>=h&&!f)return{active:!1,direction:null,timeToClosestApproach:o,closestDistance:l,safeDistance:h};if(p?.active&&bt(p.direction))return{active:!0,direction:p.direction,timeToClosestApproach:o,closestDistance:l,safeDistance:h};let g={x:s.y,y:-s.x,z:0};zn(g)<1e-5&&(g={x:0,y:s.z,z:-s.y}),zn(g)<1e-5&&(g={x:0,y:1,z:0}),g=Ti(g);const _=Ho(n.id),m={x:-c.x+g.x*h*Kn.lateralBias*_,y:-c.y+g.y*h*Kn.lateralBias*_,z:-c.z+g.z*h*Kn.lateralBias*_};return{active:!0,direction:Ti(m),timeToClosestApproach:o,closestDistance:l,safeDistance:h}}function _r(n){return bt(n)?{x:n.x,y:n.y,z:n.z}:{x:0,y:0,z:0}}function K0(n,e,t,i=1,r=1){const s=Ti(e),a=Math.min(1,t*n.turnRate*r),o=Math.min(160,n.maxSpeed*i);n.velocity.x+=(s.x*o-n.velocity.x)*a,n.velocity.y+=(s.y*o-n.velocity.y)*a,n.velocity.z+=(s.z*o-n.velocity.z)*a,n.position.x+=n.velocity.x*t,n.position.y+=n.velocity.y*t,n.position.z+=n.velocity.z*t}function Sa(n,e,t){const i=Ss(n.position,e);n.evasionTimer=Math.max(0,(n.evasionTimer||0)-t),n.evasionTimer<=0&&(n.evasionSide=n.evasionSide===1?-1:1,n.evasionTimer=1.8);let r={x:i.z,y:0,z:-i.x};zn(r)<1e-5&&(r={x:0,y:i.z,z:-i.y}),zn(r)<1e-5&&(r={x:1,y:0,z:0}),r=Ti(r);const s=n.evasionSide||Ho(n.id);return Ti({x:i.x*.8+r.x*s*.9,y:i.y*.8+r.y*s*.9,z:i.z*.8+r.z*s*.9})}function Ss(n,e){return Ti({x:n.x-e.x,y:n.y-e.y,z:n.z-e.z})}function Z0(n={}){const e=n&&typeof n=="object"?n:{},{id:t,role:i="cargo",position:r,velocity:s,shield:a=100,hull:o=100,mining:c=!1,maxSpeed:l,turnRate:d}=e;if(typeof t!="string"||!/^[a-zA-Z0-9_-]{1,64}$/.test(t))throw new TypeError("NPC ID is invalid");if(!$0.includes(i))throw new RangeError("NPC role is invalid");const h={cargo:c?28:34,police:45,pirate:52};return{id:t,kind:"npc",role:i,mining:!!c,position:_r(r),velocity:_r(s),collisionRadius:Number.isFinite(e.collisionRadius)?vn(e.collisionRadius,8,80):24,defence:zo({shield:a,hull:o}),weapon:nu({damage:i==="police"?6:i==="pirate"?8:0,shotsPerSecond:i==="police"?.8:1,heatPerShot:15,coolingPerSecond:12,maxHeat:100,rearmHeat:55,range:900}),maxSpeed:Number.isFinite(l)?vn(l,25,160):h[i],turnRate:Number.isFinite(d)?vn(d,.1,3):i==="pirate"?.85:i==="police"?.7:c?.42:.5,state:e.state??(i==="police"?"PATROL":"CRUISE"),objective:e.objective??(i==="cargo"?"TRADE":i==="police"?"PATROL":"HUNT"),targetId:null,fleeTimer:0,escapeTimer:0,lootTimer:0,threatTimer:0,originStationId:e.originStationId??null,destinationStationId:e.destinationStationId??null,routeStart:bt(e.routeStart)?_r(e.routeStart):null,routeEnd:bt(e.routeEnd)?_r(e.routeEnd):null,routeProgress:0,patrolWaypoints:Array.isArray(e.patrolWaypoints)?e.patrolWaypoints.map(_r):[],patrolIndex:0,dockRadius:Number.isFinite(e.dockRadius)?vn(e.dockRadius,40,300):110,cargoUnits:i==="cargo"?Number.isFinite(e.cargoUnits)?vn(e.cargoUnits,0,1e3):50:0,stolenCargo:0,disabled:!1,disabledTimer:0,looted:!1,playerThreatTimer:0,lastAttackerId:null,evasionTimer:0,evasionSide:Ho(t)?1:-1,playerAvoidance:{active:!1,direction:null},detection:"unknown",playerDetection:"unknown",asteroidScannerRange:c?5200:0,asteroidContacts:[],criminality:0}}function J0(n,e,t={}){const i=t&&typeof t=="object"?t:{},{playerPosition:r,nearby:s=[]}=i,a=bt(i.playerVelocity)?i.playerVelocity:{x:0,y:0,z:0},o=Number.isFinite(i.playerRadius)?Math.max(0,i.playerRadius):Bo,c=Number.isFinite(i.playerCriminality)?vn(i.playerCriminality,0,100):0;if(!n||!n.defence||n.defence.destroyed||!n.weapon||!bt(n.position)||!bt(n.velocity)||!bt(r)||!Array.isArray(s)||!Number.isFinite(e)||e<=0||e>.1||!Number.isFinite(n.defence.hull)||!Number.isFinite(n.defence.shield)||!Number.isFinite(n.maxSpeed)||!Number.isFinite(n.turnRate))return[];const l=[];n.maxSpeed=vn(n.maxSpeed,25,160),n.turnRate=vn(n.turnRate,.1,3);const d=hi(r,n.position),h=s.filter(b=>b&&b.kind==="npc"&&b.id!==n.id&&b.defence&&!b.defence.destroyed&&bt(b.position)),p=(b,w=()=>!0)=>b.filter(w).map(R=>({actor:R,distance:hi(R.position,n.position)})).sort((R,D)=>R.distance-D.distance)[0]??null,f=p(h,b=>b.role==="cargo"&&!b.disabled),g=p(h,b=>b.role==="cargo"&&b.disabled&&!b.looted);p(h,b=>b.role==="pirate");const _=p(h,b=>b.role==="pirate"&&["ATTACK","LOOT","PURSUE"].includes(b.state)),m=p(h,b=>b.role==="police"&&["ATTACK","PURSUE"].includes(b.state)&&b.targetId===n.id),u=p(h,b=>b.role==="pirate"&&["ATTACK","LOOT","PURSUE"].includes(b.state)&&b.targetId===n.id);let v=null,S=!1;if(n.role==="cargo"){n.playerThreatTimer=Math.max(0,(n.playerThreatTimer||0)-e),n.threatTimer=Math.max(0,(n.threatTimer||0)-e);const b=n.lastAttackerId==="player"?{position:r}:h.find(w=>w.id===n.lastAttackerId)??null;if(n.disabled||n.defence.hull<=n.defence.maxHull*.2)n.disabled=!0,n.disabledTimer=Math.max(0,n.disabledTimer||0)+e,n.state=n.disabledTimer>=45?"ABANDONED":"DISABLED",n.objective="DISABLED",n.velocity={x:0,y:0,z:0},n.targetId=null,n.state==="ABANDONED"&&l.push({type:"abandoned",actorId:n.id});else if(n.threatTimer>0&&b)n.state="FLEE",n.objective="EVADE_ATTACKER",n.targetId=n.lastAttackerId,v=Sa(n,b.position,e);else if(u&&u.distance<1500)n.state="FLEE",n.objective="ESCAPE",n.targetId=u.actor.id,v=Sa(n,u.actor.position,e);else if(n.playerThreatTimer>0&&d<1800)n.state="FLEE",n.objective="ESCAPE_PLAYER",n.targetId="player",v=Sa(n,r,e);else if(bt(n.routeEnd)&&hi(n.position,n.routeEnd)<=n.dockRadius)n.state="DOCKED",n.objective="COMPLETE",n.velocity={x:0,y:0,z:0},l.push({type:"docked",actorId:n.id,stationId:n.destinationStationId});else if(bt(n.routeEnd)){if(n.state="CRUISE",n.objective="TRADE",n.targetId=null,bt(n.routeStart)){const w=hi(n.routeStart,n.routeEnd);n.routeProgress=w>0?vn(1-hi(n.position,n.routeEnd)/w,0,1):1}v=n.routeEnd}}else if(n.role==="police")if(c>=30&&d<3200&&n.detection==="identified")n.state=d<=900?"ATTACK":"PURSUE",n.objective="APPREHEND",n.targetId="player",v=r,S=d<=n.weapon.range;else if(_&&_.distance<=1400&&["ATTACK","LOOT"].includes(_.actor.state)&&_.actor.targetId!=="player")n.state=_.distance<=n.weapon.range?"ATTACK":"PURSUE",n.objective="INTERCEPT",n.targetId=_.actor.id,v=_.actor.position,S=_.distance<=n.weapon.range;else if(n.state="PATROL",n.objective="PATROL",n.targetId=null,n.patrolWaypoints.length){const b=n.patrolWaypoints[n.patrolIndex%n.patrolWaypoints.length];hi(n.position,b)<180&&(n.patrolIndex=(n.patrolIndex+1)%n.patrolWaypoints.length),v=n.patrolWaypoints[n.patrolIndex%n.patrolWaypoints.length]}else bt(n.routeEnd)&&(v=n.routeEnd);else if(n.role==="pirate"){if(n.state==="ESCAPE")n.escapeTimer=Math.max(0,n.escapeTimer-e),v=Ss(n.position,r),n.escapeTimer<=0&&(n.state="ESCAPED",l.push({type:"escaped",actorId:n.id}));else if(m&&m.distance<=1200)n.state="ESCAPE",n.objective="ESCAPE_POLICE",n.escapeTimer=Math.max(n.escapeTimer,20),n.targetId=null,v=Ss(n.position,m.actor.position);else if(g&&g.distance<=180){const b=g.actor;if(n.state="LOOT",n.objective="ROB",n.targetId=b.id,n.velocity={x:0,y:0,z:0},n.lootTimer=Math.max(0,n.lootTimer||5),n.lootTimer-=e,n.lootTimer<=0&&!n.looted){const w=Math.min(b.cargoUnits,Math.max(1,Math.floor(b.cargoUnits*.2)));b.cargoUnits=Math.max(0,b.cargoUnits-w),n.stolenCargo+=w,n.looted=!0,n.state="ESCAPE",n.objective="ESCAPE",n.escapeTimer=25,n.targetId=null,l.push({type:"looted",attackerId:n.id,targetId:b.id,amount:w})}}else if(f&&f.distance<=1800)n.targetId=f.actor.id,v=f.actor.position,n.state=f.distance<=n.weapon.range?"ATTACK":"PURSUE",n.objective="HUNT_CARGO",S=f.distance<=n.weapon.range;else if(d<=1200)n.targetId="player",v=r,n.state=d<=n.weapon.range?"ATTACK":"PURSUE",n.objective="HUNT_PLAYER",S=d<=n.weapon.range;else if(n.state="PATROL",n.objective="HUNT",n.targetId=null,n.patrolWaypoints.length){const b=n.patrolWaypoints[n.patrolIndex%n.patrolWaypoints.length];hi(n.position,b)<180&&(n.patrolIndex=(n.patrolIndex+1)%n.patrolWaypoints.length),v=n.patrolWaypoints[n.patrolIndex%n.patrolWaypoints.length]}else bt(n.routeEnd)&&(v=n.routeEnd);n.defence.hull<=n.defence.maxHull*.3&&n.state!=="ESCAPE"&&(n.state="ESCAPE",n.objective="ESCAPE",n.escapeTimer=20,n.targetId=null,v=Ss(n.position,r),S=!1)}if(n.state!=="DOCKED"&&n.state!=="DISABLED"&&n.state!=="LOOT"){v||(zn(n.velocity)<.01?v={x:.25,y:.03,z:-1}:v=n.velocity);const b=j0(n,r,a,o);n.playerAvoidance={active:b.active,direction:b.active?b.direction:null},b.active&&(v=n.role==="cargo"&&n.state==="FLEE"?Ti({x:v.x+b.direction.x*.45,y:v.y+b.direction.y*.45,z:v.z+b.direction.z*.45}):b.direction),K0(n,v,e,n.role==="cargo"&&n.state==="FLEE"?1.55:1,n.role==="cargo"&&n.state==="FLEE"?2.2:1)}else(n.state==="DISABLED"||n.state==="LOOT")&&(n.velocity={x:0,y:0,z:0});const y=iu(n.weapon,e,S&&n.state==="ATTACK");return y.fired&&y.damage>0&&n.targetId&&l.push({type:"attack",attackerId:n.id,targetId:n.targetId,damage:y.damage}),l}const fo=Object.freeze({Greenhaven:Object.freeze({name:"well-governed",cargo:94,police:5,pirate:1}),Ironfall:Object.freeze({name:"well-governed corporate",cargo:90,police:7,pirate:3})});function Q0(n,e,{nearStation:t=!1,nearTradeRoute:i=!1,nearAsteroidField:r=!1}={}){if(typeof n!="function")throw new TypeError("A random-number function is required");const s=e&&typeof e=="object"?e:fo.Greenhaven,a=[["cargo",Number.isFinite(s.cargo)?Math.max(0,s.cargo):94],["police",Number.isFinite(s.police)?Math.max(0,s.police)*(t||i?1.35:.65):5],["pirate",Number.isFinite(s.pirate)?Math.max(0,s.pirate)*(r||i&&!t?1.5:t?.05:.1):1]],o=a.reduce((l,[,d])=>l+d,0);if(o<=0)return"cargo";let c=Math.max(0,Math.min(.999999999,Number(n())||0))*o;for(const[l,d]of a)if(c-=d,c<0)return l;return"cargo"}const Ds=1800,ys=dt.scanner.playerRange,sn=n=>n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.z),Nn=(n,e)=>sn(n)&&sn(e)?Math.hypot(n.x-e.x,n.y-e.y,n.z-e.z):1/0,Ms=(n,e)=>{const t=n()*2-1,i=n()*Math.PI*2,r=Math.sqrt(Math.max(0,1-t*t));return{x:Math.cos(i)*r*e,y:t*e,z:Math.sin(i)*r*e}};function e_(n,e){if(!sn(e))return Ms(n,1100);const t=Math.hypot(e.x,e.y,e.z)||1,i={x:e.x/t,y:e.y/t,z:e.z/t},r=Math.abs(i.y)>.92?{x:0,y:0,z:1}:{x:0,y:1,z:0};let s={x:i.y*r.z-i.z*r.y,y:i.z*r.x-i.x*r.z,z:i.x*r.y-i.y*r.x};const a=Math.hypot(s.x,s.y,s.z)||1;s={x:s.x/a,y:s.y/a,z:s.z/a};const o={x:s.y*i.z-s.z*i.y,y:s.z*i.x-s.x*i.z,z:s.x*i.y-s.y*i.x},c=.18+n()*.48,l=n()*Math.PI*2,d=Ds+400+n()*(ys-Ds-700),h=Math.cos(c)*d,p=Math.sin(c)*d;return{x:i.x*h+(s.x*Math.cos(l)+o.x*Math.sin(l))*p,y:i.y*h+(s.y*Math.cos(l)+o.y*Math.sin(l))*p,z:i.z*h+(s.z*Math.cos(l)+o.z*Math.sin(l))*p}}function t_(n,e,t){const i={x:t.x-e.x,y:t.y-e.y,z:t.z-e.z},r=i.x**2+i.y**2+i.z**2,s=r>0?Math.max(0,Math.min(1,((n.x-e.x)*i.x+(n.y-e.y)*i.y+(n.z-e.z)*i.z)/r)):0,a={x:e.x+i.x*s,y:e.y+i.y*s,z:e.z+i.z*s};return{point:a,t:s,distance:Nn(n,a),route:i}}function n_(n,e,t){if(!Array.isArray(t)||t.length<2)return null;const i=t.filter(b=>b&&typeof b.id=="string"&&sn(b.position));if(i.length<2)return null;const r=[i[0],i[1]],s=b=>sn(b.dockPosition)?b.dockPosition:b.position,a=r[0].position,o=s(r[1]),c=t_(e,a,o);if(Math.min(Nn(e,r[0].position),Nn(e,r[1].position))>900&&c.distance>1800)return null;const d=Nn(a,o);if(!Number.isFinite(d)||d<1e3)return null;const h=Ds+400+n()*800,p=c.t<.45?1:c.t>.55||n()<.5?-1:1,f=Math.max(.05,Math.min(.95,c.t+p*h/d)),g={x:a.x+(o.x-a.x)*f+(n()-.5)*160,y:a.y+(o.y-a.y)*f+(n()-.5)*160,z:a.z+(o.z-a.z)*f+(n()-.5)*160},_=n()<.5,m=_?r[1]:r[0],u=_?r[0]:r[1],v=s(u),S={x:v.x-m.position.x,y:v.y-m.position.y,z:v.z-m.position.z},y=Math.hypot(S.x,S.y,S.z)||1;return{origin:m,destination:u,position:g,routeEnd:v,direction:{x:S.x/y,y:S.y/y,z:S.z/y}}}function i_(n=null){let e=Math.random;if(Number.isInteger(n)){let t=n>>>0||1;e=()=>(t^=t<<13,t^=t>>>17,t^=t<<5,(t>>>0)/4294967296)}return{npcs:[],asteroids:[],stations:[],elapsed:0,spawnTimer:0,nextActor:1,random:e}}function al(n,e){const t=`${e}-${n.nextActor++}`;if(!/^[a-z0-9_-]{1,64}$/.test(t))throw new Error("Generated actor ID is invalid");return t}function r_(n,e,t,i={},r=null,s={}){if(!n||!Array.isArray(n.npcs)||!Array.isArray(n.asteroids)||typeof n.random!="function"||!sn(e?.position)||!Number.isFinite(t)||t<=0||t>.1)return[];const a=Dr(i),o=[];n.elapsed=Number.isFinite(n.elapsed)?n.elapsed:0,n.spawnTimer=Number.isFinite(n.spawnTimer)?n.spawnTimer:0,n.nextActor=Number.isSafeInteger(n.nextActor)&&n.nextActor>0?n.nextActor:1;const c=Number.isFinite(r)?r:n.elapsed+t,l=()=>{const g=n.random();return Number.isFinite(g)?Math.max(0,Math.min(.999999999,g)):Math.random()},d=s&&typeof s=="object"?s:{};Array.isArray(d.stations)&&(n.stations=d.stations);const h=sn(d.stationPosition)?d.stationPosition:null;sn(d.tradeRouteEnd)&&d.tradeRouteEnd,n.elapsed+=t,n.spawnTimer-=t,n.npcs=n.npcs.filter(g=>g&&g.defence&&!g.defence.destroyed&&sn(g.position)&&!["DOCKED","ESCAPED","ABANDONED"].includes(g.state));const p=dt.world.activeRange;if(n.asteroids=n.asteroids.slice(-dt.world.maxAsteroids).filter(g=>g&&g.defence&&!g.defence.destroyed&&sn(g.position)&&Nn(g.position,e.position)<p*1.25),n.spawnTimer<=0){n.spawnTimer=dt.world.spawnInterval;const _=(n.stations.length?Math.min(...n.stations.filter(S=>sn(S.position)).map(S=>Nn(e.position,S.position))):h?Nn(e.position,h):1/0)<1200,m=d.nearTradeRoute===!0,u=d.nearAsteroidField===!0,v=a.npcDensity/100;if(n.npcs.length<dt.world.maxNpcs&&l()<v){const S=d.trafficProfile??{cargo:94,police:5,pirate:1},y={cargo:a.spawn.cargo?S.cargo:0,police:a.spawn.police?S.police:0,pirate:a.spawn.pirate?S.pirate:0},b=Q0(l,y,{nearStation:_,nearTradeRoute:m,nearAsteroidField:u});if(a.spawn[b]){const w=n_(l,e.position,n.stations);let R,D,E=null,M=null,I=null,N=null,z=[];if(w)R=w.position,D={x:w.direction.x*34,y:w.direction.y*34,z:w.direction.z*34},E=w.origin.position,M=w.routeEnd,I=w.origin.id,N=w.destination.id,z=[w.origin.position,w.destination.position];else if(!n.stations.length){const X=e_(l,d.playerForward);R={x:e.position.x+X.x,y:e.position.y+X.y,z:e.position.z+X.z},D=Ms(l,b==="pirate"?22:16)}if(R&&D){const X=b==="cargo"&&l()<(u?.7:.12),k=(b==="pirate"?52:b==="police"?45:X?28:34)*(.85+l()*.3),Z=Z0({id:al(n,b),role:b,position:R,velocity:D,shield:dt.maxShield*a.npcStartShield/100,hull:dt.maxHull*a.npcStartHull/100,mining:X,maxSpeed:k,routeStart:E,routeEnd:M,originStationId:I,destinationStationId:N,patrolWaypoints:z,dockRadius:w?.destination?.dockRadius,state:b==="police"||b==="pirate"?"PATROL":"CRUISE"});Z.defence.shield<Z.defence.maxShield&&(Z.defence.lastDamageAt=c),n.npcs.push(Z)}}}if(n.asteroids.length<dt.world.maxAsteroids&&l()<Math.min(1,a.asteroidDensity/100*(u?1.7:.55))){const S=Ms(l,900+l()*2600),y=Ms(l,8+l()*14);n.asteroids.push(q0({id:al(n,"asteroid"),position:{x:e.position.x+S.x,y:e.position.y+S.y,z:e.position.z+S.z},velocity:y,radius:10+l()*26,durability:35+l()*35}))}}const f=[...n.npcs,...n.asteroids];for(const g of n.asteroids)Y0(g,t);for(const g of n.npcs){tu(g.defence,t,c),o.push(...J0(g,t,{playerPosition:e.position,playerVelocity:sn(e.velocity)?e.velocity:{x:0,y:0,z:0},playerRadius:Number.isFinite(e.collisionRadius)?e.collisionRadius:Bo,playerCriminality:Number.isFinite(e.criminality)?Math.max(0,Math.min(100,e.criminality)):0,nearby:f}));const _=Nn(g.position,e.position);g.visualContact=_<=Ds,g.playerDetection=_<ys*.35?"identified":_<ys*.65?"classified":_<ys?"detected":"unknown";const m=g.role==="police"?dt.scanner.policeRange:g.mining?dt.scanner.miningRange:dt.scanner.civilianRange;g.detection=_<m*.35?"identified":_<m*.65?"classified":_<m?"detected":"unknown",g.asteroidContacts=g.mining?n.asteroids.filter(u=>Nn(g.position,u.position)<g.asteroidScannerRange).slice(0,8).map(u=>u.id):[]}return n.npcs=n.npcs.filter(g=>!["DOCKED","ESCAPED","ABANDONED"].includes(g.state)&&!g.defence.destroyed),o}const hs=n=>n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.z);function s_(n,e,t,i=12,r=0){if(!hs(n)||!hs(e)||!hs(t?.position)||!Number.isFinite(t.radius)||t.radius<=0||!Number.isFinite(i)||i<0||i>1e3||!Number.isFinite(r)||r<0||r>1)return null;const s=hs(t.velocity)?t.velocity:{x:0,y:0,z:0},a={x:t.position.x-s.x*r,y:t.position.y-s.y*r,z:t.position.z-s.z*r},o={x:n.x-a.x,y:n.y-a.y,z:n.z-a.z},c={x:e.x-t.position.x,y:e.y-t.position.y,z:e.z-t.position.z},l=c.x-o.x,d=c.y-o.y,h=c.z-o.z,p=l*l+d*d+h*h,f=p>0?Math.max(0,Math.min(1,-(o.x*l+o.y*d+o.z*h)/p)):0,g=Math.hypot(o.x+l*f,o.y+d*f,o.z+h*f),_={x:n.x+(e.x-n.x)*f,y:n.y+(e.y-n.y)*f,z:n.z+(e.z-n.z)*f},m=t.radius+i;return!Number.isFinite(g)||g>m?null:{fraction:f,separation:g,penetration:m-g,point:_}}function ol(n,e={}){if(!Number.isFinite(n)||n<0)return 0;const t=e&&typeof e=="object"?e:{},i=Number.isFinite(t.threshold)?Math.max(0,Math.min(1e3,t.threshold)):0,r=Number.isFinite(t.scale)?Math.max(0,Math.min(10,t.scale)):.8,s=Number.isFinite(t.maximum)?Math.max(0,Math.min(1e4,t.maximum)):60;return n<=i?0:Math.min(s,(n-i)*r)}const po=Object.freeze({warningClearance:1800,shipCollisionRadius:12});function Zi(n){return n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.z)}function su(n){return n?.position}function a_(n,e,t){const i=su(t);if(!Zi(n)||!Zi(e)||!Zi(i)||!Number.isFinite(t.radius)||t.radius<=0)return{distance:1/0,clearance:1/0,warning:!1,collisionCourse:!1,impactEta:null};const r=n.x-i.x,s=n.y-i.y,a=n.z-i.z,o=Math.hypot(r,s,a),c=o-t.radius,l=t.radius+po.shipCollisionRadius,d=e.x**2+e.y**2+e.z**2,h=r**2+s**2+a**2-l**2;let p=null;if(h<=0)p=0;else if(d>.01){const f=2*(r*e.x+s*e.y+a*e.z),g=f**2-4*d*h;if(g>=0){const _=(-f-Math.sqrt(g))/(2*d);_>=0&&(p=_)}}return{distance:o,clearance:c,warning:c<=po.warningClearance,collisionCourse:p!==null,impactEta:p}}function o_(n,e,t,i=po.shipCollisionRadius){const r=su(t);if(!Zi(n)||!Zi(e)||!Zi(r)||!Number.isFinite(t?.radius)||t.radius<=0||!Number.isFinite(i)||i<0)return!1;const s=e.x-n.x,a=e.y-n.y,o=e.z-n.z,c=s**2+a**2+o**2,l=c>0?Math.max(0,Math.min(1,((r.x-n.x)*s+(r.y-n.y)*a+(r.z-n.z)*o)/c)):0,d=n.x+s*l,h=n.y+a*l,p=n.z+o*l,f=(r.x-d)**2+(r.y-h)**2+(r.z-p)**2,g=t.radius+i;return f<=g**2}function kn(n){return n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.z)}function Tr(n){const e=Math.hypot(n.x,n.y,n.z);return e>1e-9?{x:n.x/e,y:n.y/e,z:n.z/e}:null}function au(n,e,t,i={}){const r=i&&typeof i=="object"?i:{},s=r.range??1200,a=r.toleranceDegrees??3;if(!kn(n)||!kn(e)||!Array.isArray(t)||!Number.isFinite(s)||s<=0||s>1e4||!Number.isFinite(a)||a<0||a>45)return null;const o=Tr(e);if(!o)return null;const c=Math.cos(a*Math.PI/180);let l=null;for(const d of t){if(!d||d.defence?.destroyed||!kn(d.position))continue;const h=d.position.x-n.x,p=d.position.y-n.y,f=d.position.z-n.z,g=Math.hypot(h,p,f);if(!Number.isFinite(g)||g<=0||g>s)continue;const _=(h*o.x+p*o.y+f*o.z)/g;_<c||(!l||g<l.distance)&&(l={actor:d,distance:g,dot:_})}return l}function c_(n,e,t,i=.18){if(!kn(e))return{x:0,y:0,z:-1};const r=Tr(e);if(!r||!kn(n)||!t?.actor||!kn(t.actor.position)||!Number.isFinite(i))return r??{x:0,y:0,z:-1};const s=Math.max(0,Math.min(1,i)),a=Tr({x:t.actor.position.x-n.x,y:t.actor.position.y-n.y,z:t.actor.position.z-n.z});return a?Tr({x:r.x+(a.x-r.x)*s,y:r.y+(a.y-r.y)*s,z:r.z+(a.z-r.z)*s})??r:r}function l_(n,e,t,i={}){const s=(i&&typeof i=="object"?i:{}).range??1800;if(!kn(n)||!kn(e)||!Array.isArray(t)||!Number.isFinite(s)||s<=0||s>1e4)return null;const a=Tr(e);if(!a)return null;let o=null;for(const c of t){if(!c||c.defence?.destroyed||!kn(c.position))continue;const l={x:c.position.x-n.x,y:c.position.y-n.y,z:c.position.z-n.z},d=l.x*a.x+l.y*a.y+l.z*a.z;if(d<=0||d>s)continue;const h=Math.max(0,l.x*l.x+l.y*l.y+l.z*l.z-d*d),p=Number.isFinite(c.radius)?Math.max(1,Math.min(1e3,c.radius)):18;h>p*p||(!o||d<o.distance)&&(o={actor:c,distance:d})}return o}const ou=4200,cu=36,lu=36,Is=Object.freeze({forward:Object.freeze({x:0,y:0,z:-1}),backward:Object.freeze({x:0,y:0,z:1}),left:Object.freeze({x:-1,y:0,z:0}),right:Object.freeze({x:1,y:0,z:0})}),uu=n=>n&&Number.isFinite(n.x)&&Number.isFinite(n.y)&&Number.isFinite(n.z),vi=(n,e,t)=>Math.max(e,Math.min(t,n));function u_(n,e={}){if(!uu(n))return null;const t=e&&typeof e=="object"?e:{},i=Number.isFinite(t.range)&&t.range>0&&t.range<=2e4?t.range:ou,r=Number.isFinite(t.scopeRadius)?vi(t.scopeRadius,1,49):44,s=Number.isFinite(t.altitudeScale)?vi(t.altitudeScale,0,40):16,a=Math.hypot(n.x,n.y,n.z);if(!Number.isFinite(a))return null;const o=vi(n.y/i,-1,1);return{left:50+vi(n.x/i,-1,1)*r,top:50+vi(n.z/i,-1,1)*r,altitudeOffset:o*s,altitude:o>.012?"above":o<-.012?"below":"level",distance:a}}function d_(n="forward"){const e=Is[n]??Is.forward;return Math.atan2(e.x,-e.z)*180/Math.PI}function h_(n,e="forward",t={}){if(!uu(n))return!1;const i=t&&typeof t=="object"?t:{},r=Is[e]??Is.forward,s=n.x*r.x+n.y*r.y+n.z*r.z;if(s<=0)return!1;const a={x:-r.z,z:r.x},o=n.x*a.x+n.z*a.z,c=Number.isFinite(i.horizontalHalfFov)?vi(i.horizontalHalfFov,1,80):cu,l=Number.isFinite(i.verticalHalfFov)?vi(i.verticalHalfFov,1,80):lu;return Math.abs(o)<=s*Math.tan(c*Math.PI/180)&&Math.abs(n.y)<=s*Math.tan(l*Math.PI/180)}const cl=Object.freeze({range:ou,retentionRange:4800,horizontalHalfFov:cu,verticalHalfFov:lu});function f_({player:n,weapon:e,actors:t,forward:i,criminality:r,tuning:s,now:a=0}){const o=au(n.position,i,t,{range:s.weapon.targetRange,toleranceDegrees:s.weapon.orientationTolerance}),c=c_(n.position,i,o,o?1:s.weapon.autoAimStrength),l=l_(n.position,c,t,{range:e.range});if(!l)return{target:null,direction:c,hit:null};const d=_i(l.actor.defence,e.damage,a);return l.actor.kind==="npc"&&l.actor.role==="cargo"&&(l.actor.playerThreatTimer=15,l.actor.threatTimer=15,l.actor.lastAttackerId="player",V0(r,8,a)),{target:l.actor,direction:c,hit:d,distance:l.distance}}function p_(n,e,t=0,i=null){if(!n?.defence)return{applied:0,destroyed:!1};const r=_i(n.defence,e,t);return r.applied>0&&n.kind==="npc"&&n.role==="cargo"&&i?.id&&(n.threatTimer=15,n.lastAttackerId=i.id),r}const ya=Object.freeze({cargo:7981477,police:8239103,pirate:15235433});function m_(n){const e=new Map,t=new Map,i=[],r=64,s=f=>{if(i.length>=r){const g=i.shift();n.remove(g.object),g.geometry.dispose(),g.material.dispose()}i.push(f)},a={asteroid:new Io(1,0),npc:new Us(1,2.8,6),npcEngine:new Ei(.08,.24,1.5,6)};a.npc.rotateX(-Math.PI/2),a.npcEngine.rotateX(Math.PI/2);const o=new nr({color:6675711,transparent:!0,opacity:.9});function c(f){if(f.kind==="asteroid"){const m=new zt({color:9147034,roughness:.94,metalness:.08}),u=new We(a.asteroid,m);return u.scale.setScalar(f.radius),u.userData.actorId=f.id,u.userData.kind=f.kind,u}const g=new zt({color:ya[f.role]??16777215,emissive:ya[f.role]??16777215,emissiveIntensity:f.role==="pirate"?.72:f.role==="police"?.55:.42,roughness:.48,metalness:.5}),_=new We(a.npc,g);for(const m of[-.38,.38]){const u=new We(a.npcEngine,o);u.position.set(m,0,2.15),_.add(u)}return _.scale.set(12,18,12),_.userData.actorId=f.id,_.userData.kind=f.kind,_.userData.role=f.role,_}function l(f){const g=new yn,_=new zt({color:8885928,metalness:.72,roughness:.42}),m=new zt({color:7060432,emissive:1792360,emissiveIntensity:.6,metalness:.55}),u=new We(new yt(150,54,100),_),v=new We(new yt(34,34,230),_),S=new We(new yt(58,42,48),m);S.position.z=-135;const y=new We(new rr(52,5,6,18),m);return y.rotation.x=Math.PI/2,y.position.z=-165,g.add(u,v,S,y),g.position.set(f.position.x,f.position.y,f.position.z),g.userData.stationId=f.id,g}function d(f){f.traverse(g=>{g.isMesh&&(g.geometry?.dispose(),Array.isArray(g.material)?g.material.forEach(_=>_.dispose()):g.material?.dispose())})}function h(f,g,_=9234687){const m=new Pt().setFromPoints([new P(f.x,f.y,f.z),new P(g.x,g.y,g.z)]),u=new Po({color:_,transparent:!0,opacity:.95}),v=new zl(m,u);n.add(v),s({object:v,geometry:m,material:u,life:.18,maxLife:.18})}function p(f,g=16757610){const _=new Fn(1,8,6),m=new nr({color:g,transparent:!0,opacity:.8}),u=new We(_,m);u.position.set(f.x,f.y,f.z),n.add(u),s({object:u,geometry:_,material:m,life:.55,maxLife:.55,explosion:!0})}return{sync(f){const g=(f.stations??[]).filter(v=>v&&v.primary!==!0&&v.id&&v.position),_=new Set(g.map(v=>v.id));for(const v of g){let S=t.get(v.id);S||(S=l(v),t.set(v.id,S),n.add(S)),S.position.set(v.position.x,v.position.y,v.position.z)}for(const[v,S]of t)_.has(v)||(n.remove(S),d(S),t.delete(v));const m=[...f.npcs,...f.asteroids],u=new Set(m.map(v=>v.id));for(const v of m){let S=e.get(v.id);if(S||(S=c(v),e.set(v.id,S),n.add(S)),S.position.set(v.position.x,v.position.y,v.position.z),v.kind==="npc"&&v.velocity){const y=new P(v.velocity.x,v.velocity.y,v.velocity.z);if(y.lengthSq()>.01&&S.lookAt(S.position.clone().sub(y)),S.visible=v.visualContact===!0,S.material?.color){const b=v.mining?13806184:ya[v.role]??16777215;S.material.color.setHex(b)}}else v.kind==="asteroid"&&(S.rotation.x+=8e-4,S.rotation.y+=.0012)}for(const[v,S]of e)u.has(v)||(n.remove(S),S.material.dispose(),e.delete(v))},beam(f,g,_){h(f,g,_)},explosion(f,g){p(f,g)},stepEffects(f){for(let g=i.length-1;g>=0;g-=1){const _=i[g];_.life-=f;const m=Math.max(0,_.life/_.maxLife);_.material.opacity=m*.9,_.explosion&&_.object.scale.setScalar((1-m)*38+1),_.life<=0&&(n.remove(_.object),_.geometry.dispose(),_.material.dispose(),i.splice(g,1))}},dispose(){for(const f of e.values())n.remove(f),f.material.dispose();e.clear();for(const f of t.values())n.remove(f),d(f);t.clear();for(const f of i)n.remove(f.object),f.geometry.dispose(),f.material.dispose();i.length=0,a.asteroid.dispose(),a.npc.dispose(),a.npcEngine.dispose(),o.dispose()}}}function vt(n,e,t){const i=document.createElement(n);return i.className=e,t!==void 0&&(i.textContent=t),i}function fs(n,e){const t=vt("div","combat-meter");t.dataset.meter=e.toLowerCase();const i=vt("div","combat-meter-heading"),r=vt("span","",e),s=vt("strong","","100%"),a=vt("div","combat-meter-track"),o=vt("i","combat-meter-fill");return a.append(o),i.append(r,s),t.append(i,a),n.append(t),{value:s,fill:o}}function g_(n){const e=vt("section","combat-hud");e.setAttribute("aria-label","Combat status");const t=vt("div","combat-hud-title","SHIP SYSTEMS"),i=vt("div","solar-heat-alert");i.hidden=!0,i.setAttribute("role","alert"),i.setAttribute("aria-live","assertive");const r=vt("strong","",""),s=vt("span","","");i.append(r,s),n.append(i);const a=vt("div","planet-proximity-alert");a.hidden=!0,a.setAttribute("role","alert"),a.setAttribute("aria-live","assertive");const o=vt("strong","",""),c=vt("span","","");a.append(o,c),n.append(a);const l=fs(e,"SHIELDS"),d=fs(e,"HULL"),h=fs(e,"WEAPON HEAT"),p=fs(e,"SHIP TEMPERATURE"),f=vt("div","combat-legal-status","LAW ABIDING");f.dataset.band="lawful";const g=vt("div","combat-target-readout","NO TARGET"),_=vt("div","combat-contact-list","SCANNER: NO CONTACTS"),m=vt("div","combat-shot-result","WEAPON STATUS · READY");m.dataset.result="ready",m.setAttribute("aria-live","polite");const u=vt("div","combat-hud-hint","F OR FIRE BUTTON · HOLD TO SHOOT");e.prepend(t),e.append(f,g,_,m,u);const v=vt("div","combat-tracer-layer");return v.setAttribute("aria-hidden","true"),(n.querySelector(".flight-bottom-hud")||n).append(e),n.append(v),{tracer(y="#8ce8ff"){for(;v.children.length>=8;)v.firstElementChild?.remove();const b=vt("div","combat-hud-tracer");b.style.setProperty("--tracer-colour",y),b.append(vt("i","combat-hud-tracer-beam")),b.addEventListener("animationend",()=>b.remove(),{once:!0}),v.append(b)},shotResult(y){m.dataset.result=y?"hit":"miss",m.textContent=y?"LASER HIT":"LASER MISS"},update(y,b,w,R,D,E=!1,M=0,I=null){e.dataset.firing=String(E),u.textContent=E?"WEAPONS FIRING · RELEASE TO STOP":"F OR FIRE BUTTON · HOLD TO SHOOT";const N=(ne,ue,ve)=>{const be=ve>0?Math.max(0,Math.min(100,ue/ve*100)):0;ne.value.textContent=`${Math.round(be)}%`,ne.fill.style.width=`${be}%`};N(l,y.shield,y.maxShield),N(d,y.hull,y.maxHull),N(h,b.heat,b.maxHeat),h.fill.dataset.overheated=String(b.overheated),N(p,M,100),p.fill.dataset.overheated=String(M>=70),p.value.textContent=`${Math.round(M)}%`,p.value.dataset.overheated=String(M>=70);const z=Jl(M);e.dataset.solarWarning=String(z!=="normal"),e.dataset.solarLevel=z,i.hidden=z==="normal",i.dataset.level=z,z==="warning"?(r.textContent="SOLAR HEAT WARNING",s.textContent="Temperature rising — turn away from the star."):z==="danger"?(r.textContent="SOLAR HEAT DANGER",s.textContent="PULL AWAY NOW — continued exposure will destroy the ship."):z==="critical"?(r.textContent="CRITICAL OVERHEAT",s.textContent="ESCAPE THE STAR'S GRAVITY WELL NOW."):(r.textContent="",s.textContent="");const X=!!I?.warning;if(a.hidden=!X,X){const ne=!!I.collisionCourse,ue=Number.isFinite(I.impactEta)?I.impactEta:null;a.dataset.level=ne?"critical":"warning",o.textContent=ne?"PLANET IMPACT WARNING":"PLANET PROXIMITY ALERT",c.textContent=ne?`IMPACT IN ${ue===null?"IMMINENT":`${ue.toFixed(1)} s`} · ALTER COURSE IMMEDIATELY`:`${Math.max(0,Math.round(I.clearance)).toLocaleString()} u SURFACE CLEARANCE · MONITOR YOUR TRAJECTORY`}else o.textContent="",c.textContent="",delete a.dataset.level;e.dataset.planetWarning=String(X);const H=X0(w.value);f.dataset.band=H,f.textContent=H.replaceAll("-"," ").toUpperCase();const k=D?.actor,Z=k?.kind==="asteroid"?"ASTEROID":k?.kind==="station"?"STATION":k?.kind==="planet"?"PLANET":k?.kind==="star"?"STAR":k?.kind==="npc"?k.playerDetection==="identified"||k.playerDetection==="classified"?k.mining?"MINING CARGO":String(k.role??"SHIP").toUpperCase():"UNKNOWN CONTACT":"OBJECT";g.textContent=D?`TARGET · ${Z} · ${Math.round(D.distance)} u`:"NO TARGET";const G=R.filter(ne=>ne.kind==="npc"&&ne.playerDetection!=="unknown");_.textContent=G.length?`CONTACTS · ${G.slice(0,5).map(ne=>ne.playerDetection==="detected"?"UNKNOWN CONTACT":`${ne.mining?"MINING CARGO":ne.role.toUpperCase()} ${ne.playerDetection.toUpperCase()}`).join(" · ")}`:"SCANNER: NO CONTACTS"},dispose(){e.remove(),i.remove(),a.remove(),v.replaceChildren(),v.remove()}}}function __(n,e,t){const i=t.clone().sub(e),r=i.lengthSq();if(r<=0)return n.distanceTo(e);const s=Ut.clamp(n.clone().sub(e).dot(i)/r,0,1);return n.distanceTo(e.clone().addScaledVector(i,s))}function v_(){let n=null;return{activate(){try{const e=window.AudioContext||window.webkitAudioContext;if(!e)return;n||(n=new e),n.state==="suspended"&&n.resume().catch(()=>{})}catch{}},hit(){if(!(!n||n.state!=="running"))try{const e=n.createOscillator(),t=n.createGain(),i=n.currentTime;e.type="triangle",e.frequency.setValueAtTime(760,i),e.frequency.exponentialRampToValueAtTime(430,i+.11),t.gain.setValueAtTime(.12,i),t.gain.exponentialRampToValueAtTime(.001,i+.13),e.connect(t),t.connect(n.destination),e.start(i),e.stop(i+.14)}catch{}},dispose(){n&&n.state!=="closed"&&n.close().catch(()=>{}),n=null}}}function Le(n,e,t){const i=document.createElement(n);return i.className=e,t!==void 0&&(i.textContent=t),i}function x_(n,e="Greenhaven",t=null,i=()=>{},r=()=>{}){const s=Le("div","flight-hud"),a=Le("section","scanner-panel");a.setAttribute("aria-label","System scanner");const o=Le("div","scanner-title");o.append(Le("span","","SYSTEM SCANNER")),o.append(Le("span","","● ACTIVE"));const c=Le("div","radar-scope");c.setAttribute("aria-hidden","true"),c.append(Le("i","radar-axis radar-axis-x"),Le("i","radar-axis radar-axis-y"),Le("i","radar-ring radar-ring-inner"),Le("i","radar-ring radar-ring-outer"),Le("i","radar-player"));const l=Le("i","radar-view-volume");c.append(l);const d=new Map,h=Le("strong","",`${e.toUpperCase()} STATION`);h.id="scanner-contact-name";const p=Le("span","","BEARING 0° · RANGE 2,800 u");p.id="scanner-bearing",a.append(o,c,h,p);const f=Le("div","flight-destination",`PLANNED JUMP: ${t?t.toUpperCase():"NONE"}`),g=Le("div","station-direction");g.setAttribute("aria-label","Station direction and distance");const _=Le("span","station-arrow","▲"),m=Le("span","");m.append(Le("strong","",`${e.toUpperCase()} STATION`),Le("small","","2,800 u")),g.append(_,m);const u=Le("section","docking-panel");u.setAttribute("aria-label","Docking alignment guidance"),u.innerHTML='<strong>DOCKING GUIDANCE</strong><span id="dock-distance">PORT RANGE 2,580 u</span><span id="dock-roll">ROLL 0°</span><span id="dock-pitch">PITCH 0°</span><span id="dock-yaw">YAW 0°</span><span id="dock-position">OFFSET X 0 · Y 0</span><span id="dock-corridor">CORRIDOR CHECK</span><span id="dock-speed">APPROACH 0 u/s · DRIFT 0</span><span id="computer-phase">COMPUTER STANDBY</span><span id="computer-reliability">RELIABILITY 98%</span><span id="dock-status">LOCATE THE RECTANGULAR PORT</span>';const v=Le("div","dock-alignment-visual");v.setAttribute("aria-label","Visual docking alignment");const S=Le("div","dock-alignment-scope");S.setAttribute("aria-hidden","true"),S.append(Le("i","dock-alignment-axis-x"),Le("i","dock-alignment-axis-y"));const y=Le("i","dock-alignment-target"),b=Le("i","dock-alignment-ship");S.append(y,b);const w=Le("div","dock-corrections"),R=Le("span","dock-correction","POSITION · HOLD"),D=Le("span","dock-correction","ATTITUDE · HOLD"),E=Le("span","dock-correction","SPEED · HOLD"),M=Le("span","dock-correction","DRIFT · SAFE");w.append(R,D,E,M),v.append(S,w),u.append(v);const I=Le("div","flight-bottom-hud");I.setAttribute("aria-label","Flight status and ship systems");let N=null;const z=Le("button","docking-computer-warning","");z.type="button",z.hidden=!0,z.setAttribute("aria-label","Docking computer warning; activate to acknowledge"),z.addEventListener("click",()=>{N?.faultMessage&&(N.faultMessage=null,(N.phase==="FAULT"||N.phase==="ABORTED")&&(N.phase="STANDBY"),z.hidden=!0)});const X=Le("div","flight-speed-readout");X.setAttribute("role","img"),X.setAttribute("aria-label","Forward velocity 0.0 units per second");const H=Le("strong","velocity-chart-title","VELOCITY"),k=Le("div","velocity-chart-track"),Z=Le("span","velocity-chart-negative"),G=Le("span","velocity-chart-positive"),ne=Le("i","velocity-chart-zero"),ue=Le("i","velocity-chart-fill");k.append(Z,G,ne,ue);const ve=Le("div","velocity-chart-scale");ve.append(Le("span","","−180"),Le("span","","0"),Le("span","","+180 u/s")),X.append(H,k,ve),I.append(a,X);const be=Le("div","flight-hud-reticle","＋");be.setAttribute("aria-hidden","true"),be.dataset.targeting="none";const Ye=document.querySelector(".flight-controls"),De=Ye?.querySelector(":scope > div"),te=Le("button","flight-fullscreen-button","⛶ FULL SCREEN");te.type="button",te.setAttribute("aria-label","Enter full-screen flight view"),te.setAttribute("aria-pressed","false"),te.disabled=!n.requestFullscreen||!document.exitFullscreen,te.addEventListener("click",async()=>{try{document.fullscreenElement===n?await document.exitFullscreen():!document.fullscreenElement&&n.requestFullscreen&&await n.requestFullscreen()}catch{te.title="Full-screen mode is unavailable in this browser"}});const V=()=>{const re=document.fullscreenElement===n;te.textContent=re?"× EXIT FULL SCREEN":"⛶ FULL SCREEN",te.setAttribute("aria-label",re?"Exit full-screen flight view":"Enter full-screen flight view"),te.setAttribute("aria-pressed",String(re))};document.addEventListener("fullscreenchange",V);const $=Le("div","flight-camera-controls");$.setAttribute("role","group"),$.setAttribute("aria-label","Flight camera view");const pe=[["forward","1 FWD","Forward view"],["backward","2 BACK","Backward view"],["left","3 LEFT","Left view"],["right","4 RIGHT","Right view"]],Ae=new Map;for(const[re,oe,me]of pe){const ee=Le("button","flight-camera-select",oe);ee.type="button",ee.dataset.view=re,ee.setAttribute("aria-label",me),ee.setAttribute("aria-pressed",String(re==="forward")),ee.addEventListener("click",()=>{i(re);for(const[ce,Ue]of Ae)Ue.setAttribute("aria-pressed",String(ce===re))}),Ae.set(re,ee),$.append(ee)}const he=Le("button","flight-fire-button","FIRE · HOLD");he.type="button",he.setAttribute("aria-label","Hold to fire weapons"),he.setAttribute("aria-pressed","false");const we=re=>{r(re),he.setAttribute("aria-pressed",String(re)),he.textContent=re?"FIRING · RELEASE":"FIRE · HOLD"},tt=re=>{if(re.button===0){re.preventDefault(),we(!0);try{he.setPointerCapture?.(re.pointerId)}catch{}}},C=()=>we(!1);he.addEventListener("pointerdown",tt),window.addEventListener("pointerup",C),window.addEventListener("pointercancel",C),he.addEventListener("pointerup",C),he.addEventListener("pointercancel",C),he.addEventListener("lostpointercapture",C),he.addEventListener("contextmenu",re=>re.preventDefault()),De?.append($,he,te),s.append(g,f,u,I,z,be,Ye),n.append(s);const $e=m.querySelector("small");return $e.id="station-distance",{update(re,oe,me,ee,ce=[],Ue=null,pt=null,st=0,A="forward",x=72,F=1.6){N=ee,z.hidden=!ee.faultMessage,z.textContent=ee.faultMessage?`${ee.faultMessage} · CLICK TO ACKNOWLEDGE`:"";const j=pt?pt.clone().invert():null,Q=Ut.clamp(x/2,1,80),Y=Ut.clamp(F,.5,3),Re=Ut.radToDeg(Math.atan(Math.tan(Ut.degToRad(Q))*Y)),le=Ut.clamp(50*Math.tan(Ut.degToRad(Re)),8,48);l.style.transform=`translate(-50%,-50%) rotate(${d_(A)}deg)`,l.style.clipPath=`polygon(46% 50%,54% 50%,${50+le}% 0,${50-le}% 0)`,l.dataset.view=A;const Me=new Set;for(const B of ce){if(!B?.id||!B.position||!Ue||!j)continue;const ie=new P(B.position.x-Ue.x,B.position.y-Ue.y,B.position.z-Ue.z),de=ie.length(),J=B.scannerKind??B.kind??B.type??"object",K=d.get(B.id),Se=J==="station"&&B.primary===!0,He=K?cl.retentionRange:cl.range;if(de>He&&!Se)continue;ie.applyQuaternion(j);const je=u_(ie);if(!je)continue;let ze=K;ze||(ze=Le("span","radar-contact-wrap"),ze.append(Le("i","radar-contact-stem"),Le("i","radar-contact-dot")),c.append(ze),d.set(B.id,ze)),ze.className=`radar-contact-wrap radar-contact-${J}${J==="npc"?" radar-npc-contact":""}${Se?" radar-primary-station":""}`,ze.dataset.kind=J,ze.dataset.primary=String(Se),ze.dataset.role=B.role??"",ze.dataset.altitude=je.altitude,ze.style.left=`${je.left}%`,ze.style.top=`${je.top}%`;const Qt=ze.firstElementChild,en=ze.lastElementChild;Qt.style.top=`${Math.min(0,-je.altitudeOffset)}px`,Qt.style.height=`${Math.abs(je.altitudeOffset)}px`,en.style.top=`${-je.altitudeOffset}px`;const cr=h_(ie,A,{horizontalHalfFov:Re,verticalHalfFov:Q});ze.dataset.inView=String(cr),ze.dataset.state=B.disabled?"disabled":String(B.state??"contact").toLowerCase();const bn=B.name??(J==="npc"?`${B.role??"SHIP"} SHIP`:J==="asteroid"?"ASTEROID":J==="station"?"STATION":J==="planet"?"PLANET":J==="star"?"STAR":"OBJECT"),lr=je.altitude==="level"?"LEVEL":je.altitude.toUpperCase(),Or=B.disabled?" · DISABLED":B.state==="LOOT"?" · LOOTING":"";ze.title=`${bn.toUpperCase()}${Or} · ${Math.round(de)} u · ${lr}${cr?" · IN VIEW":""}`,Me.add(B.id)}for(const[B,ie]of d)Me.has(B)||(ie.remove(),d.delete(B));p.textContent=`BEARING ${re.bearingDegrees}° · RANGE ${re.distance.toLocaleString()} u`;const Ee=Number.isFinite(st)?Math.max(-180,Math.min(180,st)):0,se=Math.abs(Ee)/180*50;ue.style.width=String(se)+"%",ue.style.left=Ee>=0?"50%":"calc(50% - "+se+"%)",ue.dataset.direction=Ee>.1?"forward":Ee<-.1?"reverse":"stationary",X.setAttribute("aria-label","Forward velocity "+(Number.isFinite(st)?st.toFixed(1):"0.0")+" units per second"),$e.textContent=`${re.distance.toLocaleString()} u`,_.style.transform=`rotate(${re.bearingDegrees}deg)`,g.dataset.bearing=String(re.bearingDegrees);const _e=Math.hypot(oe.lateral,oe.vertical,oe.planeDistance);u.hidden=_e>600||oe.planeDistance<=0,s.querySelector("#dock-distance").textContent=`PORT RANGE ${oe.distance.toLocaleString()} u`,s.querySelector("#dock-roll").textContent=`ROLL ${oe.roll.toFixed(1)}°`,s.querySelector("#dock-pitch").textContent=`PITCH ${oe.pitch.toFixed(1)}°`,s.querySelector("#dock-yaw").textContent=`YAW ${oe.yaw.toFixed(1)}°`,s.querySelector("#dock-speed").textContent=`APPROACH ${oe.approachSpeed.toFixed(1)} u/s · DRIFT ${oe.lateralSpeed.toFixed(1)}`,s.querySelector("#dock-position").textContent=`OFFSET X ${oe.lateral.toFixed(1)} · Y ${oe.vertical.toFixed(1)}`;const Ie=Ql(me),Te=Math.abs(oe.lateral)<=Ie.lateral&&Math.abs(oe.vertical)<=Ie.vertical;s.querySelector("#dock-corridor").textContent=Te?"CORRIDOR SAFE":"CORRECT POSITION";const fe=B=>Math.max(-1,Math.min(1,B));b.style.left=`${50+fe(oe.lateral/Ie.lateral)*42}%`,b.style.top=`${50-fe(oe.vertical/Ie.vertical)*42}%`,v.dataset.state=Te?"safe":"adjust";const Be=[];Math.abs(oe.lateral)>1.5&&Be.push(oe.lateral>0?"← MOVE LEFT":"MOVE RIGHT →"),Math.abs(oe.vertical)>1.5&&Be.push(oe.vertical>0?"↓ MOVE DOWN":"MOVE UP ↑"),R.textContent=Be.join(" · ")||"POSITION · CENTRED";const L=[];Math.abs(oe.yaw)>2.5&&L.push(oe.yaw>0?"YAW LEFT":"YAW RIGHT"),Math.abs(oe.pitch)>2.5&&L.push(oe.pitch>0?"PITCH DOWN":"PITCH UP"),Math.abs(oe.roll)>2.5&&L.push(oe.roll>0?"ROLL LEFT":"ROLL RIGHT"),D.textContent=L.join(" · ")||"ATTITUDE · ALIGNED",E.textContent=oe.approachSpeed>Ie.approachSpeed?"REDUCE APPROACH SPEED":oe.approachSpeed<=0?"INCREASE APPROACH SPEED":"SPEED · SAFE",M.textContent=oe.lateralSpeed>Ie.lateralSpeed?"COUNTER LATERAL DRIFT":"DRIFT · SAFE",s.querySelector("#computer-phase").textContent=`COMPUTER ${ee.phase}`,s.querySelector("#computer-reliability").textContent=`RELIABILITY ${100-ee.failureProbability}%`,s.querySelector("#dock-status").textContent=ee.faultMessage||me.message,s.dataset.docked=String(me.status==="docked")},addControl(re){De?.append(re)},setTargeting(re,oe=!1){const me=re?.actor,ee=me?.kind==="asteroid"?"ASTEROID":me?.kind==="station"?"STATION":me?.kind==="planet"?"PLANET":me?.kind==="star"?"STAR":me?.role?.toUpperCase()??"CONTACT";be.dataset.targeting=oe?"locked":re?"acquired":"none",be.dataset.label=oe?`AUTO-AIM · ${ee}`:re?`TARGET · ${ee}`:"",be.title=oe?`Target acquired · auto-aim valid · ${Math.round(re.distance)} u`:re?`Target acquired · ${Math.round(re.distance)} u`:"No target acquired"},setCameraView(re){for(const[oe,me]of Ae)me.setAttribute("aria-pressed",String(oe===re))},setPlannedDestination(re){f.textContent=`PLANNED JUMP: ${re?re.toUpperCase():"NONE"}`},setSystemName(re){h.textContent=`${re.toUpperCase()} STATION`,g.querySelector("strong").textContent=`${re.toUpperCase()} STATION`},dispose(){document.fullscreenElement===n&&document.exitFullscreen&&document.exitFullscreen().catch(()=>{}),document.removeEventListener("fullscreenchange",V),we(!1);for(const re of d.values())re.remove();d.clear(),he.removeEventListener("pointerdown",tt),window.removeEventListener("pointerup",C),window.removeEventListener("pointercancel",C),he.removeEventListener("pointerup",C),he.removeEventListener("pointercancel",C),he.removeEventListener("lostpointercapture",C),te.remove(),s.remove(),Ye&&document.querySelector("#flight-panel")?.append(Ye)}}}function S_({systemId:n="Greenhaven",plannedDestinationId:e=null,dockingComputerEquipped:t=!1,dockingComputerFailureProbability:i=2,dockingTolerancePercent:r=125,testMode:s=!1,combatTuning:a={},criminalityValue:o=0,shipShields:c=100,shipHull:l=100,onFlightReady:d=()=>{},onDocked:h=()=>{},onJump:p=()=>null,onDestroyed:f=()=>{}}={}){const g=document.querySelector("#flight-view");if(!g)return null;const _=document.querySelector("#flight-speed"),m=document.querySelector("#flight-assist"),u=h0(),v=v0(window),S=y0(g,n);S.ship.visible=!1;const y=Object.freeze({forward:new Bt,backward:new Bt().setFromAxisAngle(new P(0,1,0),Math.PI),left:new Bt().setFromAxisAngle(new P(0,1,0),Math.PI/2),right:new Bt().setFromAxisAngle(new P(0,1,0),-Math.PI/2)}),b=Object.freeze({Digit1:"forward",Digit2:"backward",Digit3:"left",Digit4:"right"});let w="forward",R=Dr(s?a:{});const D=zo({shield:s?dt.maxShield*R.playerStartShield/100:c,hull:s?dt.maxHull*R.playerStartHull/100:l});D.shield<D.maxShield&&(D.lastDamageAt=0);const E=nu({...dt.weapon,shotsPerSecond:R.weapon.shotsPerSecond,coolingPerSecond:R.weapon.coolingPerSecond}),M=G0(o),I=M0();let N=Qn[n]??Qn.Greenhaven,z=ds[n]??ds.Greenhaven;const X=v_(),H=i_(s?n==="Ironfall"?1338:1337:null),k=m_(S.scene),Z={kind:"player",position:u.position,defence:D,criminality:M.value},G=new Map;let ne=!1;const ue=Ki(u,S.station);u.position.copy(ue.portPosition).addScaledVector(ue.outward,at.safeRecoveryDistance);const ve=new Bt().setFromAxisAngle(new P(0,1,0),Math.PI);u.orientation.copy(ue.portOrientation).multiply(ve),u.velocity.copy(ue.portVelocity),d(u);const be=x_(g,n,e,ee=>{w=ee},ee=>{v.setFire(ee),ee&&X.activate()}),Ye=g_(g),De=R0({tolerancePercent:r}),te=N0({equipped:t,failureProbability:i});De.previousPlaneDistance=at.safeRecoveryDistance,De.previousShipPosition=u.position.clone();let V=null,$=null,pe=!1;const Ae=ee=>{let ce=null;te.engaged&&(ce=H0(te,u,S.station,De));const Ue=ce||v.read(),pt=u.position.clone();let st=0;if(De.status!=="docked"&&!ce?.fault){p0(u,Ue,ee);const B=u.velocity.length();o0(u.position,u.velocity,Jn[n].sun)&&(st=B)}const A=Jn[n].sun,x=new P(A.position.x,A.position.y,A.position.z);E0(I,u.position.distanceTo(x),A.radius,ee),ce?.fault&&(De.message=te.faultMessage),ce?.abort&&(u.velocity.set(0,0,0),u.angularVelocity.set(0,0,0));const F=H.elapsed+ee;if(st>0){const B=ol(st);B>0&&(_i(D,B,F),k.explosion(u.position,16766346))}const j=a_(u.position,u.velocity,N);!D.destroyed&&o_(pt,u.position,N)&&(_i(D,D.maxShield+D.maxHull,F),k.explosion(u.position,16735573)),I.temperature>=100&&!D.destroyed&&_i(D,D.maxShield+D.maxHull,F),W0(M,ee,void 0,F),Z.criminality=M.value,tu(D,ee,F);const Q=S.station.position,Y=new P(z[1].position.x,z[1].position.y,z[1].position.z),Re=new P(4400,0,-5200),le=r_(H,Z,ee,R,F,{stationPosition:Q,tradeRouteEnd:Y,stations:z,nearTradeRoute:__(u.position,Q,Y)<1400,nearAsteroidField:u.position.distanceTo(Re)<3200,trafficProfile:fo[n]??fo.Greenhaven,playerForward:new P(0,0,-1).applyQuaternion(u.orientation)});for(const B of le){if(B.type!=="attack")continue;const ie=B.targetId==="player"?Z:H.npcs.find(K=>K.id===B.targetId),de=H.npcs.find(K=>K.id===B.attackerId);if(!ie||!de)continue;k.beam(de.position,ie.position,de.role==="police"?8239103:16746612),p_(ie,B.damage,F,de).destroyed&&k.explosion(ie.position,ie.kind==="player"?16735573:16753003)}const Me=[...H.asteroids,...H.npcs.map(B=>({...B,radius:B.collisionRadius??24})),...z.map(B=>({...B,kind:"station",radius:190,velocity:{x:0,y:0,z:0}}))],Ee=new Set(Me.map(B=>B.id));for(const B of G.keys())Ee.has(B)||G.delete(B);for(const B of Me){const ie=s_(pt,u.position,B,12,ee);if(!ie)continue;const de=G.get(B.id)??-1/0;if(F-de<1.5)continue;const J=B.velocity&&Number.isFinite(B.velocity.x)&&Number.isFinite(B.velocity.y)&&Number.isFinite(B.velocity.z)?new P(B.velocity.x,B.velocity.y,B.velocity.z):new P,K=u.velocity.clone().sub(J).length(),Se=ol(K);if(Se>0){_i(D,Se,F),B.defence&&B.kind!=="station"&&_i(B.defence,Se,F);const He=B.kind==="asteroid"?16763256:B.kind==="npc"?16751730:16744552;k.explosion(ie.point,He)}G.set(B.id,F)}new P(0,0,-1).applyQuaternion(u.orientation).normalize();const se=new P(0,0,-1).applyQuaternion(y[w]).applyQuaternion(u.orientation).normalize();if(iu(E,ee,!!Ue.fire).fired){const B={x:u.position.x,y:u.position.y,z:u.position.z},ie=[...H.npcs,...H.asteroids],de=f_({player:Z,weapon:E,actors:ie,forward:se,criminality:M,tuning:R,now:F}),J=de.direction,K=!!(de.target&&de.hit?.applied>0),Se=K?de.target.position:{x:B.x+J.x*E.range,y:B.y+J.y*E.range,z:B.z+J.z*E.range};k.beam(B,Se,K?de.target?.role==="pirate"?16746612:9234687:8885925),Ye.tracer(K?de.target?.role==="pirate"?"#ff8874":"#8ce8ff":"#8796a5"),Ye.shotResult(K),K&&X.hit(),de.hit?.destroyed&&k.explosion(de.target.position,de.target.kind==="asteroid"?16763256:16751730)}const Ie=[...H.npcs,...H.asteroids],Te=[...Ie,...z.map(B=>({...B,kind:"station",radius:190})),{...N,kind:"planet"},{id:`${n}-primary-star`,name:"Primary Star",kind:"star",position:Jn[n].sun.position,radius:Jn[n].sun.radius}],fe=au(u.position,se,Te,{range:R.weapon.targetRange,toleranceDegrees:R.weapon.orientationTolerance});if(k.sync(H),k.stepEffects(ee),be.setTargeting(fe,!!fe),Ye.update(D,E,M,Ie,fe,!!Ue.fire,I.temperature,j),D.destroyed&&!ne){ne=!0,tt.stop(),f({systemId:n,criminality:M.value});return}if(S.station.rotation.z+=ee*at.stationAngularSpeed,L0(u)||(u.position.set(0,0,0),u.velocity.set(0,0,0),u.orientation.identity(),u.angularVelocity.set(0,0,0),De.message="FLIGHT STATE INVALID · SAFE RESET",De.previousPlaneDistance=null,De.previousShipPosition=null),ce?.fault||I0(De,u,S.station),V!==De.status&&(V=De.status,window.dispatchEvent(new CustomEvent("starfarer:docking-state",{detail:{status:De.status}})),De.status==="docked"&&!pe)){pe=!0,h();return}S.ship.position.copy(u.position),S.ship.quaternion.copy(u.orientation),S.camera.position.copy(u.position),S.camera.quaternion.copy(u.orientation).multiply(y[w]),S.updateTravel(u.position,u.velocity,ee);const Be=i0(u.position,u.orientation,S.station.position),L=Ki(u,S.station);be.update(Be,L,De,te,Te,u.position,u.orientation,nl(u),w,S.camera.fov,S.camera.aspect),we.hidden=!te.equipped,we.textContent=te.engaged?"DISENGAGE DOCKING COMPUTER":"ENGAGE DOCKING COMPUTER",we.disabled=!te.engaged&&(Math.hypot(L.lateral,L.vertical,L.planeDistance)>600||L.planeDistance<=0||De.status==="docked"),we.dataset.phase=te.phase,we.title=te.faultMessage||`Reliability ${100-te.failureProbability}% · ${te.phase}`,$?.(u)},he=()=>{S.render(),_.textContent=`VELOCITY  ${nl(u).toFixed(1)} u/s`},we=Le("button","flight-computer-button","ENGAGE DOCKING COMPUTER");we.type="button",we.hidden=!te.equipped,we.addEventListener("click",()=>{if(te.engaged)ho(te);else{const ee=il(te,u,S.station,De);ee.ok||(we.title=ee.error)}}),be.addControl(we);const tt=g0({update:Ae,render:he}),C=()=>{const ee=m0(u);m.textContent=`FLIGHT ASSIST: ${ee?"ON":"OFF"}`,m.setAttribute("aria-pressed",String(ee))};m.addEventListener("click",C);const $e=ee=>{H.npcs.length=0,H.asteroids.length=0,G.clear(),k.sync(H),u.position.set(ee.x,ee.y,ee.z),u.velocity.set(0,0,0),u.orientation.identity(),u.angularVelocity.set(0,0,0),De.status="approach",De.message="ARRIVED IN OPEN SPACE · LOCATE THE STATION",De.previousPlaneDistance=null,De.previousShipPosition=null,pe=!1,V=null},re=ee=>{we.title=ee,we.dataset.error="true"},oe=ee=>{if((ee.code==="KeyF"||ee.code==="Space")&&!ee.repeat&&De.status!=="docked"&&X.activate(),ee.code==="Space"&&De.status==="docked"){ee.preventDefault(),v.clear();const ce=Ki(u,S.station);u.position.copy(ce.portPosition).addScaledVector(ce.outward,at.safeRecoveryDistance),u.orientation.copy(ce.portOrientation).multiply(ve),u.velocity.copy(ce.portVelocity),u.angularVelocity.set(0,0,0),De.status="approach",De.message="UNDOCKED · CLEAR THE STATION",De.previousPlaneDistance=at.safeRecoveryDistance,De.previousShipPosition=u.position.clone()}if(ee.code==="KeyC"&&!ee.repeat&&te.equipped)if(ee.preventDefault(),te.engaged)ho(te);else{const ce=il(te,u,S.station,De);ce.ok||re(ce.error)}if(b[ee.code]&&(ee.preventDefault(),w=b[ee.code],be.setCameraView(w)),ee.code==="KeyX"&&!ee.repeat&&(ee.preventDefault(),C()),ee.code==="KeyJ"&&!ee.repeat){ee.preventDefault();const ce=p();ce?.ok&&ce.arrivalPosition&&(n=ce.systemId,S.setSystem(ce.systemId),N=Qn[ce.systemId]??Qn.Greenhaven,z=ds[ce.systemId]??ds.Greenhaven,H.stations=z,be.setSystemName(ce.systemId),be.setPlannedDestination(null),$e(ce.arrivalPosition))}ee.code==="Escape"&&document.pointerLockElement&&document.exitPointerLock()};window.addEventListener("keydown",oe),S.renderer.domElement.addEventListener("click",()=>S.renderer.domElement.requestPointerLock?.());const me=()=>{document.hidden&&(v.clear(),tt.suspend())};return document.addEventListener("visibilitychange",me),tt.start(),{state:u,dockingState:De,dockingComputer:te,setDockingComputerEquipment(ee){U0(te,ee)},setDockingComputerFailureProbability(ee){F0(te,ee)},setDockingTolerance(ee){return C0(De,ee)},setCombatTuning(ee){return s&&(R=Dr(ee),E.shotsPerSecond=R.weapon.shotsPerSecond,E.coolingPerSecond=R.weapon.coolingPerSecond),R},combat:{defence:D,weapon:E,criminality:M,world:H},view:S,setCamera(ee){S.setActiveCamera(ee)},setFrameHook(ee){$=ee},resetForArrival:$e,dispose(){tt.stop(),v.dispose(),m.removeEventListener("click",C),be.dispose(),X.dispose(),Ye.dispose(),k.dispose(),we.removeEventListener("click",()=>{}),we.remove(),we.onclick=null,window.removeEventListener("keydown",oe),document.removeEventListener("visibilitychange",me),S.dispose()}}}function y_(n,e){const t=new Ot(70,e.aspect,.1,3e4),i=new P(0,4.5,15),r=new P(0,0,-12);let s=!1;return{camera:t,setEnabled(a){s=!!a},update(a,o){if(!s)return;const c=i.clone().applyQuaternion(o).add(a);t.position.lerp(c,.12),t.quaternion.slerp(e.quaternion,.12),t.lookAt(r.clone().applyQuaternion(o).add(a)),n.userData.testCamera=t}}}const Ve={equipped:!1,failureProbability:2,dockingTolerancePercent:125,combat:Dr(),flight:null},M_=document.querySelector("#app-root"),Bs=document.createElement("section");Bs.className="test-tuning-menu";Bs.setAttribute("aria-label","Test tuning");const Bn=document.createElement("button");Bn.className="test-tuning-toggle";Bn.type="button";Bn.textContent="TEST TUNING ▸";Bn.setAttribute("aria-expanded","false");const mn=document.createElement("div");mn.className="test-tuning-controls";mn.hidden=!0;Bn.addEventListener("click",()=>{const n=Bn.getAttribute("aria-expanded")!=="true";Bn.setAttribute("aria-expanded",String(n)),mn.hidden=!n,Bn.textContent=n?"TEST TUNING ▾":"TEST TUNING ▸"});function ko(n,e,t){const i=document.createElement("label"),r=document.createElement("input");return r.type="checkbox",r.checked=e,r.addEventListener("change",()=>t(r.checked)),i.append(r,document.createTextNode(` ${n}`)),mn.append(i),r}function gn(n,e,t,i,r,s,a=o=>String(o)){const o=document.createElement("label");o.append(document.createTextNode(n));const c=document.createElement("input");c.type="range",c.min=String(e),c.max=String(t),c.step=String(i),c.value=String(r);const l=document.createElement("output");return l.textContent=a(r),c.addEventListener("input",()=>{l.textContent=a(Number(c.value)),s(Number(c.value))}),o.append(c,l),mn.append(o),c}function Gt(n){Ve.combat=Dr({...Ve.combat,...n}),Ve.flight?.setCombatTuning(Ve.combat)}const du=document.createElement("label"),Ls=document.createElement("input");Ls.type="checkbox";du.append(Ls,document.createTextNode(" Docking computer installed"));mn.append(du);const Go=document.createElement("label");Go.append(document.createTextNode("Docking computer failure probability"));const Gn=document.createElement("input");Gn.type="range";Gn.min="0";Gn.max="100";Gn.step="1";Gn.value=String(Ve.failureProbability);const Vo=document.createElement("output");Vo.textContent="2%";Go.append(Gn,Vo);mn.append(Go);const Wo=document.createElement("label");Wo.append(document.createTextNode("Manual docking tolerance"));const Vn=document.createElement("input");Vn.type="range";Vn.min="100";Vn.max="150";Vn.step="1";Vn.value=String(Ve.dockingTolerancePercent);const Xo=document.createElement("output");Xo.textContent="125%";Wo.append(Vn,Xo);mn.append(Wo);const qo=document.createElement("strong");qo.className="test-tuning-section";qo.textContent="COMBAT & WORLD";mn.append(qo);gn("NPC traffic density",0,100,1,Ve.combat.npcDensity,n=>Gt({npcDensity:n}),n=>`${n}%`);gn("Asteroid density",0,100,1,Ve.combat.asteroidDensity,n=>Gt({asteroidDensity:n}),n=>`${n}%`);ko("Spawn cargo ships",Ve.combat.spawn.cargo,n=>Gt({spawn:{...Ve.combat.spawn,cargo:n}}));ko("Spawn police ships",Ve.combat.spawn.police,n=>Gt({spawn:{...Ve.combat.spawn,police:n}}));ko("Spawn pirate ships",Ve.combat.spawn.pirate,n=>Gt({spawn:{...Ve.combat.spawn,pirate:n}}));gn("Player starting shields",0,100,1,Ve.combat.playerStartShield,n=>Gt({playerStartShield:n}),n=>`${n}%`);gn("Player starting hull",0,100,1,Ve.combat.playerStartHull,n=>Gt({playerStartHull:n}),n=>`${n}%`);gn("NPC starting shields (new ships)",0,100,1,Ve.combat.npcStartShield,n=>Gt({npcStartShield:n}),n=>`${n}%`);gn("NPC starting hull (new ships)",0,100,1,Ve.combat.npcStartHull,n=>Gt({npcStartHull:n}),n=>`${n}%`);gn("Weapon fire rate",1,12,.5,Ve.combat.weapon.shotsPerSecond,n=>Gt({weapon:{...Ve.combat.weapon,shotsPerSecond:n}}),n=>`${n.toFixed(1)} / sec`);gn("Weapon cooling speed",1,60,1,Ve.combat.weapon.coolingPerSecond,n=>Gt({weapon:{...Ve.combat.weapon,coolingPerSecond:n}}),n=>`${n} / sec`);gn("Target acquisition range",100,3e3,50,Ve.combat.weapon.targetRange,n=>Gt({weapon:{...Ve.combat.weapon,targetRange:n}}),n=>`${n} u`);gn("Target orientation tolerance",.1,12,.1,Ve.combat.weapon.orientationTolerance,n=>Gt({weapon:{...Ve.combat.weapon,orientationTolerance:n}}),n=>`${n.toFixed(1)}°`);gn("Auto-aim strength",0,1,.05,Ve.combat.weapon.autoAimStrength,n=>Gt({weapon:{...Ve.combat.weapon,autoAimStrength:n}}),n=>`${Math.round(n*100)}%`);const hu=document.createElement("small");hu.textContent="Session only. Player starting shield/hull apply to the next flight session; NPC starting strength applies to new ships. Weapon and targeting settings apply immediately.";mn.append(hu);Bs.append(Bn,mn);M_?.append(Bs);Ls.addEventListener("change",()=>{Ve.equipped=Ls.checked,Ve.flight?.setDockingComputerEquipment(Ve.equipped)});Gn.addEventListener("input",()=>{Ve.failureProbability=Number(Gn.value),Vo.textContent=`${Gn.value}%`,Ve.flight?.setDockingComputerFailureProbability(Ve.failureProbability)});Vn.addEventListener("input",()=>{Ve.dockingTolerancePercent=Number(Vn.value),Xo.textContent=`${Vn.value}%`,Ve.flight?.setDockingTolerance(Ve.dockingTolerancePercent)});window.startStarfarerFlight=n=>{const e=S_({...n,testMode:!0,combatTuning:Ve.combat,dockingComputerEquipped:Ve.equipped,dockingComputerFailureProbability:Ve.failureProbability,dockingTolerancePercent:Ve.dockingTolerancePercent});if(!e)return e;Ve.flight=e;const t=y_(e.view.scene,e.view.camera),i=e.view.renderer.domElement.parentElement,r=document.createElement("button");r.id="flight-camera",r.className="flight-test-only flight-camera-overlay",r.type="button",r.textContent="CHASE VIEW",r.setAttribute("aria-label","Toggle test-only chase camera");let s=!1;const a=()=>{s=!s,t.setEnabled(s),e.view.ship.visible=s,e.setCamera(s?t.camera:e.view.camera),r.textContent=s?"FIRST-PERSON VIEW":"CHASE VIEW"};r.addEventListener("click",a),(document.querySelector(".flight-controls > div")??i).append(r),e.setFrameHook(c=>{s&&t.update(c.position,c.orientation)});const o=e.dispose.bind(e);return e.dispose=()=>{r.removeEventListener("click",a),r.remove(),e.setFrameHook(null),Ve.flight===e&&(Ve.flight=null),o()},e};
