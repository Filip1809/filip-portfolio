(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))t(e);new MutationObserver(e=>{for(let n of e)if(n.type===`childList`)for(let e of n.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&t(e)}).observe(document,{childList:!0,subtree:!0});function t(e){var t;if(e.ep)return;e.ep=!0;let n=(t={},e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t);fetch(e.href,n)}})();function e(e){if(e===void 0)throw ReferenceError(`this hasn't been initialised - super() hasn't been called`);return e}function t(e,t){e.prototype=Object.create(t.prototype),e.prototype.constructor=e,e.__proto__=t}var n={autoSleep:120,force3D:`auto`,nullTargetWarn:1,units:{lineHeight:``}},r={duration:.5,overwrite:!1,delay:0},i,a,o,s=1e8,c=1/s,l=Math.PI*2,u=l/4,d=0,f=Math.sqrt,p=Math.cos,m=Math.sin,h=function(e){return typeof e==`string`},g=function(e){return typeof e==`function`},_=function(e){return typeof e==`number`},v=function(e){return e===void 0},y=function(e){return typeof e==`object`},b=function(e){return e!==!1},x=function(){return typeof window<`u`},S=function(e){return g(e)||h(e)},C=typeof ArrayBuffer==`function`&&ArrayBuffer.isView||function(){},w=Array.isArray,T=/random\([^)]+\)/g,E=/,\s*/g,D=/(?:-?\.?\d|\.)+/gi,O=/[-+=.]*\d+[.e\-+]*\d*[e\-+]*\d*/g,k=/[-+=.]*\d+[.e-]*\d*[a-z%]*/g,A=/[-+=.]*\d+\.?\d*(?:e-|e\+)?\d*/gi,j=/[+-]=-?[.\d]+/,M=/[^,'"\[\]\s]+/gi,ee=/^[+\-=e\s\d]*\d+[.\d]*([a-z]*|%)\s*$/i,N,P,te,ne,F={},I={},re,ie=function(e){return(I=W(e,F))&&fc},ae=function(e,t){return console.warn(`Invalid property`,e,`set to`,t,`Missing plugin? gsap.registerPlugin()`)},L=function(e,t){return!t&&console.warn(e)},oe=function(e,t){return e&&(F[e]=t)&&I&&(I[e]=t)||F},se=function(){return 0},ce={suppressEvents:!0,isStart:!0,kill:!1},R={suppressEvents:!0,kill:!1},le={suppressEvents:!0},ue={},z=[],de={},fe,pe={},me={},he=30,ge=[],_e=``,et=function(e){var t=e[0],n,r;if(y(t)||g(t)||(e=[e]),!(n=(t._gsap||{}).harness)){for(r=ge.length;r--&&!ge[r].targetTest(t););n=ge[r]}for(r=e.length;r--;)e[r]&&(e[r]._gsap||(e[r]._gsap=new ro(e[r],n)))||e.splice(r,1);return e},tt=function(e){return e._gsap||et(fr(e))[0]._gsap},B=function(e,t,n){return(n=e[t])&&g(n)?e[t]():v(n)&&e.getAttribute&&e.getAttribute(t)||n},nt=function(e,t){return(e=e.split(`,`)).forEach(t)||e},V=function(e){return Math.round(e*1e5)/1e5||0},H=function(e){return Math.round(e*1e7)/1e7||0},rt=function(e,t){var n=t.charAt(0),r=parseFloat(t.substr(2));return e=parseFloat(e),n===`+`?e+r:n===`-`?e-r:n===`*`?e*r:e/r},it=function(e,t){for(var n=t.length,r=0;e.indexOf(t[r])<0&&++r<n;);return r<n},at=function(){var e=z.length,t=z.slice(0),n,r;for(de={},z.length=0,n=0;n<e;n++)(r=t[n])&&r._lazy&&(r.render(r._lazy[0],r._lazy[1],!0)._lazy=0)},ot=function(e){return!!(e._initted||e._startAt||e.add)},st=function(e,t,n,r){z.length&&!a&&at(),e.render(t,n,r||!!(a&&t<0&&ot(e))),z.length&&!a&&at()},ct=function(e){var t=parseFloat(e);return(t||t===0)&&(e+``).match(M).length<2?t:h(e)?e.trim():e},lt=function(e){return e},U=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},ut=function(e){return function(t,n){for(var r in n)r in t||r===`duration`&&e||r===`ease`||(t[r]=n[r])}},W=function(e,t){for(var n in t)e[n]=t[n];return e},dt=function e(t,n){for(var r in n)r!==`__proto__`&&r!==`constructor`&&r!==`prototype`&&(t[r]=y(n[r])?e(t[r]||(t[r]={}),n[r]):n[r]);return t},ft=function(e,t){var n={},r;for(r in e)r in t||(n[r]=e[r]);return n},pt=function(e){var t=e.parent||N,n=e.keyframes?ut(w(e.keyframes)):U;if(b(e.inherit))for(;t;)n(e,t.vars.defaults),t=t.parent||t._dp;return e},mt=function(e,t){for(var n=e.length,r=n===t.length;r&&n--&&e[n]===t[n];);return n<0},ht=function(e,t,n,r,i){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var a=e[r],o;if(i)for(o=t[i];a&&a[i]>o;)a=a._prev;return a?(t._next=a._next,a._next=t):(t._next=e[n],e[n]=t),t._next?t._next._prev=t:e[r]=t,t._prev=a,t.parent=t._dp=e,t},gt=function(e,t,n,r){n===void 0&&(n=`_first`),r===void 0&&(r=`_last`);var i=t._prev,a=t._next;i?i._next=a:e[n]===t&&(e[n]=a),a?a._prev=i:e[r]===t&&(e[r]=i),t._next=t._prev=t.parent=null},_t=function(e,t){e.parent&&(!t||e.parent.autoRemoveChildren)&&e.parent.remove&&e.parent.remove(e),e._act=0},en=function(e,t){if(e&&(!t||t._end>e._dur||t._start<0))for(var n=e;n;)n._dirty=1,n=n.parent;return e},tn=function(e){for(var t=e.parent;t&&t.parent;)t._dirty=1,t.totalDuration(),t=t.parent;return e},nn=function(e,t,n,r){return e._startAt&&(a?e._startAt.revert(R):e.vars.immediateRender&&!e.vars.autoRevert||e._startAt.render(t,!0,r))},rn=function e(t){return!t||t._ts&&e(t.parent)},an=function(e){return e._repeat?on(e._tTime,e=e.duration()+e._rDelay)*e:0},on=function(e,t){var n=Math.floor(e=H(e/t));return e&&n===e?n-1:n},sn=function(e,t){return(e-t._start)*t._ts+(t._ts>=0?0:t._dirty?t.totalDuration():t._tDur)},cn=function(e){return e._end=H(e._start+(e._tDur/Math.abs(e._ts||e._rts||c)||0))},ln=function(e,t){var n=e._dp;return n&&n.smoothChildTiming&&e._ts&&(e._start=H(n._time-(e._ts>0?t/e._ts:((e._dirty?e.totalDuration():e._tDur)-t)/-e._ts)),cn(e),n._dirty||en(n,e)),e},un=function(e,t){var n;if((t._time||!t._dur&&t._initted||t._start<e._time&&(t._dur||!t.add))&&(n=sn(e.rawTime(),t),!t._dur||or(0,t.totalDuration(),n)-t._tTime>c)&&t.render(n,!0),en(e,t)._dp&&e._initted&&e._time>=e._dur&&e._ts){if(e._dur<e.duration())for(n=e;n._dp;)n.rawTime()>=0&&n.totalTime(n._tTime),n=n._dp;e._zTime=-c}},dn=function(e,t,n,r){return t.parent&&_t(t),t._start=H((_(n)?n:!n&&hn(t)&&(!e._last||e._last._start>=e._time)?e._last?e._last._start:e._time:n||e!==N?rr(e,n,t):e._time)+t._delay),t._end=H(t._start+(t.totalDuration()/Math.abs(t.timeScale())||0)),ht(e,t,`_first`,`_last`,e._sort?`_start`:0),hn(t)||(e._recent=t),r||un(e,t),e._ts<0&&ln(e,e._tTime),e},fn=function(e,t){return(F.ScrollTrigger||ae(`scrollTrigger`,t))&&F.ScrollTrigger.create(t,e)},pn=function(e,t,n,r,i){if(po(e,t,i),!e._initted)return 1;if(!n&&e._pt&&!a&&(e._dur&&e.vars.lazy!==!1||!e._dur&&e.vars.lazy)&&fe!==ca.frame)return z.push(e),e._lazy=[i,r],1},mn=function e(t){var n=t.parent;return n&&n._ts&&n._initted&&!n._lock&&(n.rawTime()<0||e(n))},hn=function(e){var t=e.data;return t===`isFromStart`||t===`isStart`},gn=function(e,t,n,r){var i=e.ratio,o=t<0||!t&&(!e._start&&mn(e)&&(e._initted||!hn(e))||(e._ts<0||e._dp._ts<0)&&!hn(e))?0:1,s=e._rDelay,l=0,u,d,f;if(s&&e._repeat&&(l=or(0,e._tDur,t),d=on(l,s),e._yoyo&&d&1&&(o=1-o),d!==on(e._tTime,s)&&(i=1-o,e.vars.repeatRefresh&&e._initted&&e.invalidate())),o!==i||a||r||e._zTime===c||!t&&e._zTime){if(!e._initted&&pn(e,t,r,n,l))return;for(f=e._zTime,e._zTime=t||(n?c:0),n||=t&&!f,e.ratio=o,e._from&&(o=1-o),e._time=0,e._tTime=l,u=e._pt;u;)u.r(o,u.d),u=u._next;t<0&&nn(e,t,n,!0),e._onUpdate&&!n&&di(e,`onUpdate`),l&&e._repeat&&!n&&e.parent&&di(e,`onRepeat`),(t>=e._tDur||t<0)&&e.ratio===o&&(o&&_t(e,1),!n&&!a&&(di(e,o?`onComplete`:`onReverseComplete`,!0),e._prom&&e._prom()))}else e._zTime||=t},_n=function(e,t,n){var r;if(n>t)for(r=e._first;r&&r._start<=n;){if(r.data===`isPause`&&r._start>t)return r;r=r._next}else for(r=e._last;r&&r._start>=n;){if(r.data===`isPause`&&r._start<t)return r;r=r._prev}},er=function(e,t,n,r){var i=e._repeat,a=H(t)||0,o=e._tTime/e._tDur;return o&&!r&&(e._time*=a/e._dur),e._dur=a,e._tDur=i?i<0?1e10:H(a*(i+1)+e._rDelay*i):a,o>0&&!r&&ln(e,e._tTime=e._tDur*o),e.parent&&cn(e),n||en(e.parent,e),e},tr=function(e){return e instanceof ao?en(e):er(e,e._dur)},nr={_start:0,endTime:se,totalDuration:se},rr=function e(t,n,r){var i=t.labels,a=t._recent||nr,o=t.duration()>=s?a.endTime(!1):t._dur,c,l,u;return h(n)&&(isNaN(n)||n in i)?(l=n.charAt(0),u=n.substr(-1)===`%`,c=n.indexOf(`=`),l===`<`||l===`>`?(c>=0&&(n=n.replace(/=/,``)),(l===`<`?a._start:a.endTime(a._repeat>=0))+(parseFloat(n.substr(1))||0)*(u?(c<0?a:r).totalDuration()/100:1)):c<0?(n in i||(i[n]=o),i[n]):(l=parseFloat(n.charAt(c-1)+n.substr(c+1)),u&&r&&(l=l/100*(w(r)?r[0]:r).totalDuration()),c>1?e(t,n.substr(0,c-1),r)+l:o+l)):n==null?o:+n},ir=function(e,t,n){var r=_(t[1]),i=(r?2:1)+(e<2?0:1),a=t[i],o,s;if(r&&(a.duration=t[1]),a.parent=n,e){for(o=a,s=n;s&&!(`immediateRender`in o);)o=s.vars.defaults||{},s=b(s.vars.inherit)&&s.parent;a.immediateRender=b(o.immediateRender),e<2?a.runBackwards=1:a.startAt=t[i-1]}return new ns(t[0],a,t[i+1])},ar=function(e,t){return e||e===0?t(e):t},or=function(e,t,n){return n<e?e:n>t?t:n},sr=function(e,t){return!h(e)||!(t=ee.exec(e))?``:t[1]},cr=function(e,t,n){return ar(n,function(n){return or(e,t,n)})},lr=[].slice,ur=function(e,t){return e&&y(e)&&`length`in e&&(!t&&!e.length||e.length-1 in e&&y(e[0]))&&!e.nodeType&&e!==P},dr=function(e,t,n){return n===void 0&&(n=[]),e.forEach(function(e){var r;return h(e)&&!t||ur(e,1)?(r=n).push.apply(r,fr(e)):n.push(e)})||n},fr=function(e,t,n){return o&&!t&&o.selector?o.selector(e):h(e)&&!n&&(te||!la())?lr.call((t||ne).querySelectorAll(e),0):w(e)?dr(e,n):ur(e)?lr.call(e,0):e?[e]:[]},pr=function(e){return e=fr(e)[0]||L(`Invalid scope`)||{},function(t){var n=e.current||e.nativeElement||e;return fr(t,n.querySelectorAll?n:n===e?L(`Invalid scope`)||ne.createElement(`div`):e)}},mr=function(e){return e.sort(function(){return .5-Math.random()})},hr=function(e){if(g(e))return e;var t=y(e)?e:{each:e},n=ga(t.ease),r=t.from||0,i=parseFloat(t.base)||0,a={},o=r>0&&r<1,c=isNaN(r)||o,l=t.axis,u=r,d=r;return h(r)?u=d={center:.5,edges:.5,end:1}[r]||0:!o&&c&&(u=r[0],d=r[1]),function(e,o,p){var m=(p||t).length,h=a[m],g,_,v,y,b,x,S,C,w;if(!h){if(!(w=t.grid===`auto`?0:(t.grid||[1,s])[1])){for(S=-s;S<(S=p[w++].getBoundingClientRect().left)&&w<m;);w<m&&w--}for(h=a[m]=[],g=c?Math.min(w,m)*u-.5:r%w,_=w===s?0:c?m*d/w-.5:r/w|0,S=0,C=s,x=0;x<m;x++)v=x%w-g,y=_-(x/w|0),h[x]=b=l?Math.abs(l===`y`?y:v):f(v*v+y*y),b>S&&(S=b),b<C&&(C=b);r===`random`&&mr(h),h.max=S-C,h.min=C,h.v=m=(parseFloat(t.amount)||parseFloat(t.each)*(w>m?m-1:l?l===`y`?m/w:w:Math.max(w,m/w))||0)*(r===`edges`?-1:1),h.b=m<0?i-m:i,h.u=sr(t.amount||t.each)||0,n=n&&m<0?ha(n):n}return m=(h[e]-h.min)/h.max||0,H(h.b+(n?n(m):m)*h.v)+h.u}},gr=function(e){var t=10**((e+``).split(`.`)[1]||``).length;return function(n){var r=H(Math.round(parseFloat(n)/e)*e*t);return(r-r%1)/t+(_(n)?0:sr(n))}},_r=function(e,t){var n=w(e),r,i;return!n&&y(e)&&(r=n=e.radius||s,e.values?(e=fr(e.values),(i=!_(e[0]))&&(r*=r)):e=gr(e.increment)),ar(t,n?g(e)?function(t){return i=e(t),Math.abs(i-t)<=r?i:t}:function(t){for(var n=parseFloat(i?t.x:t),a=parseFloat(i?t.y:0),o=s,c=0,l=e.length,u,d;l--;)i?(u=e[l].x-n,d=e[l].y-a,u=u*u+d*d):u=Math.abs(e[l]-n),u<o&&(o=u,c=l);return c=!r||o<=r?e[c]:t,i||c===t||_(t)?c:c+sr(t)}:gr(e))},ei=function(e,t,n,r){return ar(w(e)?!t:n===!0?!!(n=0):!r,function(){return w(e)?e[~~(Math.random()*e.length)]:(n||=1e-5)&&(r=n<1?10**((n+``).length-2):1)&&Math.floor(Math.round((e-n/2+Math.random()*(t-e+n*.99))/n)*n*r)/r})},ti=function(){var e=[...arguments];return function(t){return e.reduce(function(e,t){return t(e)},t)}},ni=function(e,t){return function(n){return e(parseFloat(n))+(t||sr(n))}},ri=function(e,t,n){return ci(e,t,0,1,n)},ii=function(e,t,n){return ar(n,function(n){return e[~~t(n)]})},ai=function e(t,n,r){var i=n-t;return w(t)?ii(t,e(0,t.length),n):ar(r,function(e){return(i+(e-t)%i)%i+t})},oi=function e(t,n,r){var i=n-t,a=i*2;return w(t)?ii(t,e(0,t.length-1),n):ar(r,function(e){return e=(a+(e-t)%a)%a||0,t+(e>i?a-e:e)})},si=function(e){return e.replace(T,function(e){var t=e.indexOf(`[`)+1,n=e.substring(t||7,t?e.indexOf(`]`):e.length-1).split(E);return ei(t?n:+n[0],t?0:+n[1],+n[2]||1e-5)})},ci=function(e,t,n,r,i){var a=t-e,o=r-n;return ar(i,function(t){return n+((t-e)/a*o||0)})},li=function e(t,n,r,i){var a=isNaN(t+n)?0:function(e){return(1-e)*t+e*n};if(!a){var o=h(t),s={},c,l,u,d,f;if(r===!0&&(i=1)&&(r=null),o)t={p:t},n={p:n};else if(w(t)&&!w(n)){for(u=[],d=t.length,f=d-2,l=1;l<d;l++)u.push(e(t[l-1],t[l]));d--,a=function(e){e*=d;var t=Math.min(f,~~e);return u[t](e-t)},r=n}else i||(t=W(w(t)?[]:{},t));if(!u){for(c in n)so.call(s,t,c,`get`,n[c]);a=function(e){return ds(e,s)||(o?t.p:t)}}}return ar(r,a)},ui=function(e,t,n){var r=e.labels,i=s,a,o,c;for(a in r)(o=r[a]-t)<0==!!n&&o&&i>(o=Math.abs(o))&&(c=a,i=o);return c},di=function(e,t,n){var r=e.vars,i=r[t],a=o,s=e._ctx,c,l,u;if(i)return c=r[t+`Params`],l=r.callbackScope||e,n&&z.length&&at(),s&&(o=s),u=c?i.apply(l,c):i.call(l),o=a,u},fi=function(e){return _t(e),e.scrollTrigger&&e.scrollTrigger.kill(!!a),e.progress()<1&&di(e,`onInterrupt`),e},pi,mi=[],hi=function(e){if(e){if(e=!e.name&&e.default||e,x()||e.headless){var t=e.name,n=g(e),r=t&&!n&&e.init?function(){this._props=[]}:e,i={init:se,render:ds,add:so,kill:ps,modifier:fs,rawVars:0},a={targetTest:0,get:0,getSetter:ss,aliases:{},register:0};if(la(),e!==r){if(pe[t])return;U(r,U(ft(e,i),a)),W(r.prototype,W(i,ft(e,a))),pe[r.prop=t]=r,e.targetTest&&(ge.push(r),ue[t]=1),t=(t===`css`?`CSS`:t.charAt(0).toUpperCase()+t.substr(1))+`Plugin`}oe(t,r),e.register&&e.register(fc,r,gs)}else mi.push(e)}},gi=255,_i={aqua:[0,gi,gi],lime:[0,gi,0],silver:[192,192,192],black:[0,0,0],maroon:[128,0,0],teal:[0,128,128],blue:[0,0,gi],navy:[0,0,128],white:[gi,gi,gi],olive:[128,128,0],yellow:[gi,gi,0],orange:[gi,165,0],gray:[128,128,128],purple:[128,0,128],green:[0,128,0],red:[gi,0,0],pink:[gi,192,203],cyan:[0,gi,gi],transparent:[gi,gi,gi,0]},ea=function(e,t,n){return((e+=e<0?1:e>1?-1:0)*6<1?t+(n-t)*e*6:e<.5?n:e*3<2?t+(n-t)*(2/3-e)*6:t)*gi+.5|0},ta=function(e,t,n){var r=e?_(e)?[e>>16,e>>8&gi,e&gi]:0:_i.black,i,a,o,s,c,l,u,d,f,p;if(!r){if(e.substr(-1)===`,`&&(e=e.substr(0,e.length-1)),_i[e])r=_i[e];else if(e.charAt(0)===`#`){if(e.length<6&&(i=e.charAt(1),a=e.charAt(2),o=e.charAt(3),e=`#`+i+i+a+a+o+o+(e.length===5?e.charAt(4)+e.charAt(4):``)),e.length===9)return r=parseInt(e.substr(1,6),16),[r>>16,r>>8&gi,r&gi,parseInt(e.substr(7),16)/255];e=parseInt(e.substr(1),16),r=[e>>16,e>>8&gi,e&gi]}else if(e.substr(0,3)===`hsl`){if(r=p=e.match(D),!t)s=r[0]%360/360,c=r[1]/100,l=r[2]/100,a=l<=.5?l*(c+1):l+c-l*c,i=l*2-a,r.length>3&&(r[3]*=1),r[0]=ea(s+1/3,i,a),r[1]=ea(s,i,a),r[2]=ea(s-1/3,i,a);else if(~e.indexOf(`=`))return r=e.match(O),n&&r.length<4&&(r[3]=1),r}else r=e.match(D)||_i.transparent;r=r.map(Number)}return t&&!p&&(i=r[0]/gi,a=r[1]/gi,o=r[2]/gi,u=Math.max(i,a,o),d=Math.min(i,a,o),l=(u+d)/2,u===d?s=c=0:(f=u-d,c=l>.5?f/(2-u-d):f/(u+d),s=u===i?(a-o)/f+(a<o?6:0):u===a?(o-i)/f+2:(i-a)/f+4,s*=60),r[0]=~~(s+.5),r[1]=~~(c*100+.5),r[2]=~~(l*100+.5)),n&&r.length<4&&(r[3]=1),r},na=function(e){var t=[],n=[],r=-1;return e.split(ia).forEach(function(e){var i=e.match(k)||[];t.push.apply(t,i),n.push(r+=i.length+1)}),t.c=n,t},ra=function(e,t,n){var r=``,i=(e+r).match(ia),a=t?`hsla(`:`rgba(`,o=0,s,c,l,u;if(!i)return e;if(i=i.map(function(e){return(e=ta(e,t,1))&&a+(t?e[0]+`,`+e[1]+`%,`+e[2]+`%,`+e[3]:e.join(`,`))+`)`}),n&&(l=na(e),(s=n.c).join(r)!==l.c.join(r)))for(c=e.replace(ia,`1`).split(k),u=c.length-1;o<u;o++)r+=c[o]+(~s.indexOf(o)?i.shift()||a+`0,0,0,0)`:(l.length?l:i.length?i:n).shift());if(!c)for(c=e.split(ia),u=c.length-1;o<u;o++)r+=c[o]+i[o];return r+c[u]},ia=function(){var e=`(?:\\b(?:(?:rgb|rgba|hsl|hsla)\\(.+?\\))|\\B#(?:[0-9a-f]{3,4}){1,2}\\b`,t;for(t in _i)e+=`|`+t+`\\b`;return RegExp(e+`)`,`gi`)}(),aa=/hsl[a]?\(/,oa=function(e){var t=e.join(` `),n;if(ia.lastIndex=0,ia.test(t))return n=aa.test(t),e[1]=ra(e[1],n),e[0]=ra(e[0],n,na(e[1])),!0},sa,ca=function(){var e=Date.now,t=500,n=33,r=e(),i=r,a=1e3/240,o=a,s=[],c,l,u,d,f,p,m=function u(m){var h=e()-i,g=m===!0,_,v,y,b;if((h>t||h<0)&&(r+=h-n),i+=h,y=i-r,((_=y-o)>0||g)&&(b=++d.frame,f=y-d.time*1e3,d.time=y/=1e3,o+=_+(_>=a?0:a-_),v=1),g||(c=l(u)),v)for(p=0;p<s.length;p++)s[p](y,f,b,m)};return d={time:0,frame:0,tick:function(){m(!0)},deltaRatio:function(e){return f/(1e3/(e||60))},wake:function(){re&&(!te&&x()&&(P=te=window,ne=P.document||{},F.gsap=fc,(P.gsapVersions||(P.gsapVersions=[])).push(fc.version),ie(I||P.GreenSockGlobals||!P.gsap&&P||{}),mi.forEach(hi)),u=typeof requestAnimationFrame<`u`&&requestAnimationFrame,c&&d.sleep(),l=u||function(e){return setTimeout(e,o-d.time*1e3+1|0)},sa=1,m(2))},sleep:function(){(u?cancelAnimationFrame:clearTimeout)(c),sa=0,l=se},lagSmoothing:function(e,r){t=e||1/0,n=Math.min(r||33,t)},fps:function(e){a=1e3/(e||240),o=d.time*1e3+a},add:function(e,t,n){var r=t?function(t,n,i,a){e(t,n,i,a),d.remove(r)}:e;return d.remove(e),s[n?`unshift`:`push`](r),la(),r},remove:function(e,t){~(t=s.indexOf(e))&&s.splice(t,1)&&p>=t&&p--},_listeners:s}}(),la=function(){return!sa&&ca.wake()},G={},ua=/^[\d.\-M][\d.\-,\s]/,da=/["']/g,fa=function(e){for(var t={},n=e.substr(1,e.length-3).split(`:`),r=n[0],i=1,a=n.length,o,s,c;i<a;i++)s=n[i],o=i===a-1?s.length:s.lastIndexOf(`,`),c=s.substr(0,o),t[r]=isNaN(c)?c.replace(da,``).trim():+c,r=s.substr(o+1).trim();return t},pa=function(e){var t=e.indexOf(`(`)+1,n=e.indexOf(`)`),r=e.indexOf(`(`,t);return e.substring(t,~r&&r<n?e.indexOf(`)`,n+1):n)},ma=function(e){var t=(e+``).split(`(`),n=G[t[0]];return n&&t.length>1&&n.config?n.config.apply(null,~e.indexOf(`{`)?[fa(t[1])]:pa(e).split(`,`).map(ct)):G._CE&&ua.test(e)?G._CE(``,e):n},ha=function(e){return function(t){return 1-e(1-t)}},ga=function(e,t){return e&&(g(e)?e:G[e]||ma(e))||t},_a=function(e,t,n,r){n===void 0&&(n=function(e){return 1-t(1-e)}),r===void 0&&(r=function(e){return e<.5?t(e*2)/2:1-t((1-e)*2)/2});var i={easeIn:t,easeOut:n,easeInOut:r},a;return nt(e,function(e){for(var t in G[e]=F[e]=i,G[a=e.toLowerCase()]=n,i)G[a+(t===`easeIn`?`.in`:t===`easeOut`?`.out`:`.inOut`)]=G[e+`.`+t]=i[t]}),i},eo=function(e){return function(t){return t<.5?(1-e(1-t*2))/2:.5+e((t-.5)*2)/2}},to=function e(t,n,r){var i=n>=1?n:1,a=(r||(t?.3:.45))/(n<1?n:1),o=a/l*(Math.asin(1/i)||0),s=function(e){return e===1?1:i*2**(-10*e)*m((e-o)*a)+1},c=t===`out`?s:t===`in`?function(e){return 1-s(1-e)}:eo(s);return a=l/a,c.config=function(n,r){return e(t,n,r)},c},no=function e(t,n){n===void 0&&(n=1.70158);var r=function(e){return e?--e*e*((n+1)*e+n)+1:0},i=t===`out`?r:t===`in`?function(e){return 1-r(1-e)}:eo(r);return i.config=function(n){return e(t,n)},i};nt(`Linear,Quad,Cubic,Quart,Quint,Strong`,function(e,t){var n=t<5?t+1:t;_a(e+`,Power`+(n-1),t?function(e){return e**+n}:function(e){return e},function(e){return 1-(1-e)**n},function(e){return e<.5?(e*2)**n/2:1-((1-e)*2)**n/2})}),G.Linear.easeNone=G.none=G.Linear.easeIn,_a(`Elastic`,to(`in`),to(`out`),to()),(function(e,t){var n=1/t,r=2*n,i=2.5*n,a=function(a){return a<n?e*a*a:a<r?e*(a-1.5/t)**2+.75:a<i?e*(a-=2.25/t)*a+.9375:e*(a-2.625/t)**2+.984375};_a(`Bounce`,function(e){return 1-a(1-e)},a)})(7.5625,2.75),_a(`Expo`,function(e){return 2**(10*(e-1))*e+e*e*e*e*e*e*(1-e)}),_a(`Circ`,function(e){return-(f(1-e*e)-1)}),_a(`Sine`,function(e){return e===1?1:-p(e*u)+1}),_a(`Back`,no(`in`),no(`out`),no()),G.SteppedEase=G.steps=F.SteppedEase={config:function(e,t){e===void 0&&(e=1);var n=1/e,r=e+ +!t,i=+!!t,a=1-c;return function(e){return((r*or(0,a,e)|0)+i)*n}}},r.ease=G[`quad.out`],nt(`onComplete,onUpdate,onStart,onRepeat,onReverseComplete,onInterrupt`,function(e){return _e+=e+`,`+e+`Params,`});var ro=function(e,t){this.id=d++,e._gsap=this,this.target=e,this.harness=t,this.get=t?t.get:B,this.set=t?t.getSetter:ss},io=function(){function e(e){this.vars=e,this._delay=+e.delay||0,(this._repeat=e.repeat===1/0?-2:e.repeat||0)&&(this._rDelay=e.repeatDelay||0,this._yoyo=!!e.yoyo||!!e.yoyoEase),this._ts=1,er(this,+e.duration,1,1),this.data=e.data,o&&(this._ctx=o,o.data.push(this)),sa||ca.wake()}var t=e.prototype;return t.delay=function(e){return e||e===0?(this.parent&&this.parent.smoothChildTiming&&this.startTime(this._start+e-this._delay),this._delay=e,this):this._delay},t.duration=function(e){return arguments.length?this.totalDuration(this._repeat>0?e+(e+this._rDelay)*this._repeat:e):this.totalDuration()&&this._dur},t.totalDuration=function(e){return arguments.length?(this._dirty=0,er(this,this._repeat<0?e:(e-this._repeat*this._rDelay)/(this._repeat+1))):this._tDur},t.totalTime=function(e,t){if(la(),!arguments.length)return this._tTime;var n=this._dp;if(n&&n.smoothChildTiming&&this._ts){for(ln(this,e),!n._dp||n.parent||un(n,this);n&&n.parent;)n.parent._time!==n._start+(n._ts>=0?n._tTime/n._ts:(n.totalDuration()-n._tTime)/-n._ts)&&n.totalTime(n._tTime,!0),n=n.parent;!this.parent&&this._dp.autoRemoveChildren&&(this._ts>0&&e<this._tDur||this._ts<0&&e>0||!this._tDur&&!e)&&dn(this._dp,this,this._start-this._delay)}return(this._tTime!==e||!this._dur&&!t||this._initted&&Math.abs(this._zTime)===c||!this._initted&&this._dur&&e||!e&&!this._initted&&(this.add||this._ptLookup))&&(this._ts||(this._pTime=e),st(this,e,t)),this},t.time=function(e,t){return arguments.length?this.totalTime(Math.min(this.totalDuration(),e+an(this))%(this._dur+this._rDelay)||(e?this._dur:0),t):this._time},t.totalProgress=function(e,t){return arguments.length?this.totalTime(this.totalDuration()*e,t):this.totalDuration()?Math.min(1,this._tTime/this._tDur):this.rawTime()>=0&&this._initted?1:0},t.progress=function(e,t){return arguments.length?this.totalTime(this.duration()*(this._yoyo&&!(this.iteration()&1)?1-e:e)+an(this),t):this.duration()?Math.min(1,this._time/this._dur):+(this.rawTime()>0)},t.iteration=function(e,t){var n=this.duration()+this._rDelay;return arguments.length?this.totalTime(this._time+(e-1)*n,t):this._repeat?on(this._tTime,n)+1:1},t.timeScale=function(e,t){if(!arguments.length)return this._rts===-c?0:this._rts;if(this._rts===e)return this;var n=this.parent&&this._ts?sn(this.parent._time,this):this._tTime,r=this._rts<0;this._rts=+e||0,this._ts=this._ps||e===-c?0:this._rts;var i=this.totalDuration();return(r!==this._rts<0||n>0&&n<i)&&this.totalTime(or(-Math.abs(this._delay),i,n),t!==!1),cn(this),tn(this)},t.paused=function(e){if(!arguments.length)return this._ps;if(this._ps!==e){if(this._ps=e,e)this._pTime=this._tTime||Math.max(-this._delay,this.rawTime()),this._ts=this._act=0;else{la(),this._ts=this._rts;var t=this.parent&&!this.parent.smoothChildTiming?this.rawTime():this._tTime||this._pTime,n=this.progress()===1&&Math.abs(this._zTime)!==c,r;if(n)for(this._tTime-=c,r=this._first;r;){if(!r._dur&&r._zTime<0&&r._ts&&r._start<=t+c){n=!1;break}r=r._next}this.totalTime(t,n)}}return this},t.startTime=function(e){if(arguments.length){this._start=H(e);var t=this.parent||this._dp;return t&&(t._sort||!this.parent)&&dn(t,this,this._start-this._delay),this}return this._start},t.endTime=function(e){return this._start+(b(e)?this.totalDuration():this.duration())/Math.abs(this._ts||1)},t.rawTime=function(e){var t=this.parent||this._dp;return t?e&&(!this._ts||this._repeat&&this._time&&this.totalProgress()<1)?this._tTime%(this._dur+this._rDelay):this._ts?sn(t.rawTime(e),this):this._tTime:this._tTime},t.revert=function(e){e===void 0&&(e=le);var t=a;return a=e,ot(this)&&(this.timeline&&this.timeline.revert(e),this.totalTime(-.01,e.suppressEvents)),this.data!==`nested`&&e.kill!==!1&&this.kill(),a=t,this},t.globalTime=function(e){for(var t=this,n=arguments.length?e:t.rawTime();t;)n=t._start+n/(Math.abs(t._ts)||1),t=t._dp;return!this.parent&&this._sat?this._sat.globalTime(e):n},t.repeat=function(e){return arguments.length?(this._repeat=e===1/0?-2:e,tr(this)):this._repeat===-2?1/0:this._repeat},t.repeatDelay=function(e){if(arguments.length){var t=this._time;return this._rDelay=e,tr(this),t?this.time(t):this}return this._rDelay},t.yoyo=function(e){return arguments.length?(this._yoyo=e,this):this._yoyo},t.seek=function(e,t){return this.totalTime(rr(this,e),b(t))},t.restart=function(e,t){return this.play().totalTime(e?-this._delay:0,b(t)),this._dur||(this._zTime=-c),this},t.play=function(e,t){return e!=null&&this.seek(e,t),this.reversed(!1).paused(!1)},t.reverse=function(e,t){return e!=null&&this.seek(e||this.totalDuration(),t),this.reversed(!0).paused(!1)},t.pause=function(e,t){return e!=null&&this.seek(e,t),this.paused(!0)},t.resume=function(){return this.paused(!1)},t.reversed=function(e){return arguments.length?(!!e!==this.reversed()&&this.timeScale(-this._rts||(e?-c:0)),this):this._rts<0},t.invalidate=function(){return this._initted=this._act=0,this._zTime=-c,this},t.isActive=function(){var e=this.parent||this._dp,t=this._start,n;return!!(!e||this._ts&&this._initted&&e.isActive()&&(n=e.rawTime(!0))>=t&&n<this.endTime(!0)-c)},t.eventCallback=function(e,t,n){var r=this.vars;return arguments.length>1?(t?(r[e]=t,n&&(r[e+`Params`]=n),e===`onUpdate`&&(this._onUpdate=t)):delete r[e],this):r[e]},t.then=function(e){var t=this,n=t._prom;return new Promise(function(r){var i=g(e)?e:lt,a=function(){var e=t.then;t.then=null,n&&n(),g(i)&&(i=i(t))&&(i.then||i===t)&&(t.then=e),r(i),t.then=e};t._initted&&t.totalProgress()===1&&t._ts>=0||!t._tTime&&t._ts<0?a():t._prom=a})},t.kill=function(){fi(this)},e}();U(io.prototype,{_time:0,_start:0,_end:0,_tTime:0,_tDur:0,_dirty:0,_repeat:0,_yoyo:!1,parent:null,_initted:!1,_rDelay:0,_ts:1,_dp:0,ratio:0,_zTime:-c,_prom:0,_ps:!1,_rts:1});var ao=function(r){t(i,r);function i(t,n){var i;return t===void 0&&(t={}),i=r.call(this,t)||this,i.labels={},i.smoothChildTiming=!!t.smoothChildTiming,i.autoRemoveChildren=!!t.autoRemoveChildren,i._sort=b(t.sortChildren),N&&dn(t.parent||N,e(i),n),t.reversed&&i.reverse(),t.paused&&i.paused(!0),t.scrollTrigger&&fn(e(i),t.scrollTrigger),i}var o=i.prototype;return o.to=function(e,t,n){return ir(0,arguments,this),this},o.from=function(e,t,n){return ir(1,arguments,this),this},o.fromTo=function(e,t,n,r){return ir(2,arguments,this),this},o.set=function(e,t,n){return t.duration=0,t.parent=this,pt(t).repeatDelay||(t.repeat=0),t.immediateRender=!!t.immediateRender,new ns(e,t,rr(this,n),1),this},o.call=function(e,t,n){return dn(this,ns.delayedCall(0,e,t),n)},o.staggerTo=function(e,t,n,r,i,a,o){return n.duration=t,n.stagger=n.stagger||r,n.onComplete=a,n.onCompleteParams=o,n.parent=this,new ns(e,n,rr(this,i)),this},o.staggerFrom=function(e,t,n,r,i,a,o){return n.runBackwards=1,pt(n).immediateRender=b(n.immediateRender),this.staggerTo(e,t,n,r,i,a,o)},o.staggerFromTo=function(e,t,n,r,i,a,o,s){return r.startAt=n,pt(r).immediateRender=b(r.immediateRender),this.staggerTo(e,t,r,i,a,o,s)},o.render=function(e,t,n){var r=this._time,i=this._dirty?this.totalDuration():this._tDur,o=this._dur,s=e<=0?0:H(e),l=this._zTime<0!=e<0&&(this._initted||!o),u,d,f,p,m,h,g,_,v,y,b,x;if(this!==N&&s>i&&e>=0&&(s=i),s!==this._tTime||n||l){if(r!==this._time&&o&&(s+=this._time-r,e+=this._time-r),u=s,v=this._start,_=this._ts,h=!_,l&&(o||(r=this._zTime),e||!t)&&(this._zTime=e),this._repeat){if(b=this._yoyo,m=o+this._rDelay,this._repeat<-1&&e<0)return this.totalTime(m*100+e,t,n);if(u=H(s%m),s===i?(p=this._repeat,u=o):(y=H(s/m),(p=~~y)&&p===y&&(u=o,p--),u>o&&(u=o)),y=on(this._tTime,m),!r&&this._tTime&&y!==p&&this._tTime-y*m-this._dur<=0&&(y=p),b&&p&1&&(u=o-u,x=1),p!==y&&!this._lock){var S=b&&y&1,C=S===(b&&p&1);if(p<y&&(S=!S),r=S?0:s%o?o:s,this._lock=1,this.render(r||(x?0:H(p*m)),t,!o)._lock=0,this._tTime=s,!t&&this.parent&&di(this,`onRepeat`),this.vars.repeatRefresh&&!x&&(this.invalidate()._lock=1,y=p),r&&r!==this._time||h!==!this._ts||this.vars.onRepeat&&!this.parent&&!this._act||(o=this._dur,i=this._tDur,C&&(this._lock=2,r=S?o:-1e-4,this.render(r,!0),this.vars.repeatRefresh&&!x&&this.invalidate()),this._lock=0,!this._ts&&!h))return this}}if(this._hasPause&&!this._forcing&&this._lock<2&&(g=_n(this,H(r),H(u)))&&(s-=u-(u=g._start)),this._tTime=s,this._time=u,this._act=!!_,this._initted||(this._onUpdate=this.vars.onUpdate,this._initted=1,this._zTime=e,r=0),!r&&s&&o&&!t&&!y&&(di(this,`onStart`),this._tTime!==s))return this;if(u>=r&&e>=0)for(d=this._first;d;){if(f=d._next,(d._act||u>=d._start)&&d._ts&&g!==d){if(d.parent!==this)return this.render(e,t,n);if(d.render(d._ts>0?(u-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(u-d._start)*d._ts,t,n),u!==this._time||!this._ts&&!h){g=0,f&&(s+=this._zTime=-c);break}}d=f}else{d=this._last;for(var w=e<0?e:u;d;){if(f=d._prev,(d._act||w<=d._end)&&d._ts&&g!==d){if(d.parent!==this)return this.render(e,t,n);if(d.render(d._ts>0?(w-d._start)*d._ts:(d._dirty?d.totalDuration():d._tDur)+(w-d._start)*d._ts,t,n||a&&ot(d)),u!==this._time||!this._ts&&!h){g=0,f&&(s+=this._zTime=w?-c:c);break}}d=f}}if(g&&!t&&(this.pause(),g.render(u>=r?0:-c)._zTime=u>=r?1:-1,this._ts))return this._start=v,cn(this),this.render(e,t,n);this._onUpdate&&!t&&di(this,`onUpdate`,!0),(s===i&&this._tTime>=this.totalDuration()||!s&&r)&&(v!==this._start&&Math.abs(_)===Math.abs(this._ts)||this._lock||((e||!o)&&(s===i&&this._ts>0||!s&&this._ts<0)&&_t(this,1),t||e<0&&!r||!s&&!r&&i||(di(this,s===i&&e>=0?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom())))}return this},o.add=function(e,t){var n=this;if(_(t)||(t=rr(this,t,e)),!(e instanceof io)){if(w(e))return e.forEach(function(e){return n.add(e,t)}),this;if(h(e))return this.addLabel(e,t);if(g(e))e=ns.delayedCall(0,e);else return this}return this===e?this:dn(this,e,t)},o.getChildren=function(e,t,n,r){e===void 0&&(e=!0),t===void 0&&(t=!0),n===void 0&&(n=!0),r===void 0&&(r=-s);for(var i=[],a=this._first;a;)a._start>=r&&(a instanceof ns?t&&i.push(a):(n&&i.push(a),e&&i.push.apply(i,a.getChildren(!0,t,n)))),a=a._next;return i},o.getById=function(e){for(var t=this.getChildren(1,1,1),n=t.length;n--;)if(t[n].vars.id===e)return t[n]},o.remove=function(e){return h(e)?this.removeLabel(e):g(e)?this.killTweensOf(e):(e.parent===this&&gt(this,e),e===this._recent&&(this._recent=this._last),en(this))},o.totalTime=function(e,t){return arguments.length?(this._forcing=1,!this._dp&&this._ts&&(this._start=H(ca.time-(this._ts>0?e/this._ts:(this.totalDuration()-e)/-this._ts))),r.prototype.totalTime.call(this,e,t),this._forcing=0,this):this._tTime},o.addLabel=function(e,t){return this.labels[e]=rr(this,t),this},o.removeLabel=function(e){return delete this.labels[e],this},o.addPause=function(e,t,n){var r=ns.delayedCall(0,t||se,n);return r.data=`isPause`,this._hasPause=1,dn(this,r,rr(this,e))},o.removePause=function(e){var t=this._first;for(e=rr(this,e);t;)t._start===e&&t.data===`isPause`&&_t(t),t=t._next},o.killTweensOf=function(e,t,n){for(var r=this.getTweensOf(e,n),i=r.length;i--;)uo!==r[i]&&r[i].kill(e,t);return this},o.getTweensOf=function(e,t){for(var n=[],r=fr(e),i=this._first,a=_(t),o;i;)i instanceof ns?it(i._targets,r)&&(a?(!uo||i._initted&&i._ts)&&i.globalTime(0)<=t&&i.globalTime(i.totalDuration())>t:!t||i.isActive())&&n.push(i):(o=i.getTweensOf(r,t)).length&&n.push.apply(n,o),i=i._next;return n},o.tweenTo=function(e,t){t||={};var n=this,r=rr(n,e),i=t,a=i.startAt,o=i.onStart,s=i.onStartParams,l=i.immediateRender,u,d=ns.to(n,U({ease:t.ease||`none`,lazy:!1,immediateRender:!1,time:r,overwrite:`auto`,duration:t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale())||c,onStart:function(){if(n.pause(),!u){var e=t.duration||Math.abs((r-(a&&`time`in a?a.time:n._time))/n.timeScale());d._dur!==e&&er(d,e,0,1).render(d._time,!0,!0),u=1}o&&o.apply(d,s||[])}},t));return l?d.render(0):d},o.tweenFromTo=function(e,t,n){return this.tweenTo(t,U({startAt:{time:rr(this,e)}},n))},o.recent=function(){return this._recent},o.nextLabel=function(e){return e===void 0&&(e=this._time),ui(this,rr(this,e))},o.previousLabel=function(e){return e===void 0&&(e=this._time),ui(this,rr(this,e),1)},o.currentLabel=function(e){return arguments.length?this.seek(e,!0):this.previousLabel(this._time+c)},o.shiftChildren=function(e,t,n){n===void 0&&(n=0);var r=this._first,i=this.labels,a;for(e=H(e);r;)r._start>=n&&(r._start+=e,r._end+=e),r=r._next;if(t)for(a in i)i[a]>=n&&(i[a]+=e);return en(this)},o.invalidate=function(e){var t=this._first;for(this._lock=0;t;)t.invalidate(e),t=t._next;return r.prototype.invalidate.call(this,e)},o.clear=function(e){e===void 0&&(e=!0);for(var t=this._first,n;t;)n=t._next,this.remove(t),t=n;return this._dp&&(this._time=this._tTime=this._pTime=0),e&&(this.labels={}),en(this)},o.totalDuration=function(e){var t=0,n=this,r=n._last,i=s,a,o,c;if(arguments.length)return n.timeScale((n._repeat<0?n.duration():n.totalDuration())/(n.reversed()?-e:e));if(n._dirty){for(c=n.parent;r;)a=r._prev,r._dirty&&r.totalDuration(),(o=r._start)>i&&n._sort&&r._ts&&!n._lock?(n._lock=1,dn(n,r,o-r._delay,1)._lock=0):i=o,o<0&&r._ts&&(t-=o,(!c&&!n._dp||c&&c.smoothChildTiming)&&(n._start+=H(o/n._ts),n._time-=o,n._tTime-=o),n.shiftChildren(-o,!1,-1/0),i=0),r._end>t&&r._ts&&(t=r._end),r=a;er(n,n===N&&n._time>t?n._time:t,1,1),n._dirty=0}return n._tDur},i.updateRoot=function(e){if(N._ts&&(st(N,sn(e,N)),fe=ca.frame),ca.frame>=he){he+=n.autoSleep||120;var t=N._first;if((!t||!t._ts)&&n.autoSleep&&ca._listeners.length<2){for(;t&&!t._ts;)t=t._next;t||ca.sleep()}}},i}(io);U(ao.prototype,{_lock:0,_hasPause:0,_forcing:0});var oo=function(e,t,n,r,i,a,o){var s=new gs(this._pt,e,t,0,1,us,null,i),c=0,l=0,u,d,f,p,m,h,g,_;for(s.b=n,s.e=r,n+=``,r+=``,(g=~r.indexOf(`random(`))&&(r=si(r)),a&&(_=[n,r],a(_,e,t),n=_[0],r=_[1]),d=n.match(A)||[];u=A.exec(r);)p=u[0],m=r.substring(c,u.index),f?f=(f+1)%5:m.substr(-5)===`rgba(`&&(f=1),p!==d[l++]&&(h=parseFloat(d[l-1])||0,s._pt={_next:s._pt,p:m||l===1?m:`,`,s:h,c:p.charAt(1)===`=`?rt(h,p)-h:parseFloat(p)-h,m:f&&f<4?Math.round:0},c=A.lastIndex);return s.c=c<r.length?r.substring(c,r.length):``,s.fp=o,(j.test(r)||g)&&(s.e=0),this._pt=s,s},so=function(e,t,r,i,a,o,s,c,l,u){g(i)&&(i=i(a||0,e,o));var d=e[t],f=r===`get`?g(d)?l?e[t.indexOf(`set`)||!g(e[`get`+t.substr(3)])?t:`get`+t.substr(3)](l):e[t]():d:r,p=g(d)?l?as:is:rs,m;if(h(i)&&(~i.indexOf(`random(`)&&(i=si(i)),i.charAt(1)===`=`&&((m=rt(f,i)+(sr(f)||0))||m===0)&&(i=m)),!u||f!==i||fo)return!isNaN(f*i)&&i!==``?(m=new gs(this._pt,e,t,+f||0,i-(f||0),typeof d==`boolean`?ls:cs,0,p),l&&(m.fp=l),s&&m.modifier(s,this,e),this._pt=m):(!d&&!(t in e)&&ae(t,i),oo.call(this,e,t,f,i,p,c||n.stringFilter,l))},co=function(e,t,n,r,i){if(g(e)&&(e=_o(e,i,t,n,r)),!y(e)||e.style&&e.nodeType||w(e)||C(e))return h(e)?_o(e,i,t,n,r):e;var a={},o;for(o in e)a[o]=_o(e[o],i,t,n,r);return a},lo=function(e,t,n,r,i,a){var o,s,c,l;if(pe[e]&&(o=new pe[e]).init(i,o.rawVars?t[e]:co(t[e],r,i,a,n),n,r,a)!==!1&&(n._pt=s=new gs(n._pt,i,e,0,1,o.render,o,0,o.priority),n!==pi))for(c=n._ptLookup[n._targets.indexOf(i)],l=o._props.length;l--;)c[o._props[l]]=s;return o},uo,fo,po=function e(t,n,o){var l=t.vars,u=l.ease,d=l.startAt,f=l.immediateRender,p=l.lazy,m=l.onUpdate,h=l.runBackwards,g=l.yoyoEase,_=l.keyframes,v=l.autoRevert,y=t._dur,x=t._startAt,S=t._targets,C=t.parent,w=C&&C.data===`nested`?C.vars.targets:S,T=t._overwrite===`auto`&&!i,E=t.timeline,D=l.easeReverse||g,O,k,A,j,M,ee,P,te,ne,F,I,re,ie;if(!E||_&&u||(u=`none`),t._ease=ga(u,r.ease),t._rEase=D&&(ga(D)||t._ease),t._from=!E&&!!l.runBackwards,t._from&&(t.ratio=1),!E||_&&!l.stagger){if(te=S[0]?tt(S[0]).harness:0,re=te&&l[te.prop],O=ft(l,ue),x&&(x._zTime<0&&x.progress(1),n<0&&h&&f&&!v?x.render(-1,!0):x.revert(h&&y?R:ce),x._lazy=0),d){if(_t(t._startAt=ns.set(S,U({data:`isStart`,overwrite:!1,parent:C,immediateRender:!0,lazy:!x&&b(p),startAt:null,delay:0,onUpdate:m&&function(){return di(t,`onUpdate`)},stagger:0},d))),t._startAt._dp=0,t._startAt._sat=t,n<0&&(a||!f&&!v)&&t._startAt.revert(R),f&&y&&n<=0&&o<=0){n&&(t._zTime=n);return}}else if(h&&y&&!x){if(n&&(f=!1),A=U({overwrite:!1,data:`isFromStart`,lazy:f&&!x&&b(p),immediateRender:f,stagger:0,parent:C},O),re&&(A[te.prop]=re),_t(t._startAt=ns.set(S,A)),t._startAt._dp=0,t._startAt._sat=t,n<0&&(a?t._startAt.revert(R):t._startAt.render(-1,!0)),t._zTime=n,!f)e(t._startAt,c,c);else if(!n)return}for(t._pt=t._ptCache=0,p=y&&b(p)||p&&!y,k=0;k<S.length;k++){if(M=S[k],P=M._gsap||et(S)[k]._gsap,t._ptLookup[k]=F={},de[P.id]&&z.length&&at(),I=w===S?k:w.indexOf(M),te&&(ne=new te).init(M,re||O,t,I,w)!==!1&&(t._pt=j=new gs(t._pt,M,ne.name,0,1,ne.render,ne,0,ne.priority),ne._props.forEach(function(e){F[e]=j}),ne.priority&&(ee=1)),!te||re)for(A in O)pe[A]&&(ne=lo(A,O,t,I,M,w))?ne.priority&&(ee=1):F[A]=j=so.call(t,M,A,`get`,O[A],I,w,0,l.stringFilter);t._op&&t._op[k]&&t.kill(M,t._op[k]),T&&t._pt&&(uo=t,N.killTweensOf(M,F,t.globalTime(n)),ie=!t.parent,uo=0),t._pt&&p&&(de[P.id]=1)}ee&&hs(t),t._onInit&&t._onInit(t)}t._onUpdate=m,t._initted=(!t._op||t._pt)&&!ie,_&&n<=0&&E.render(s,!0,!0)},mo=function(e,t,n,r,i,a,o,s){var c=(e._pt&&e._ptCache||(e._ptCache={}))[t],l,u,d,f;if(!c)for(c=e._ptCache[t]=[],d=e._ptLookup,f=e._targets.length;f--;){if((l=d[f][t])&&l.d&&l.d._pt)for(l=l.d._pt;l&&l.p!==t&&l.fp!==t;)l=l._next;if(!l)return fo=1,e.vars[t]=`+=0`,po(e,o),fo=0,s?L(t+` not eligible for reset. Try splitting into individual properties`):1;c.push(l)}for(f=c.length;f--;)u=c[f],l=u._pt||u,l.s=(r||r===0)&&!i?r:l.s+(r||0)+a*l.c,l.c=n-l.s,u.e&&(u.e=V(n)+sr(u.e)),u.b&&(u.b=l.s+sr(u.b))},ho=function(e,t){var n=e[0]?tt(e[0]).harness:0,r=n&&n.aliases,i,a,o,s;if(!r)return t;for(a in i=W({},t),r)if(a in i)for(s=r[a].split(`,`),o=s.length;o--;)i[s[o]]=i[a];return i},go=function(e,t,n,r){var i=t.ease||r||`power1.inOut`,a,o;if(w(t))o=n[e]||(n[e]=[]),t.forEach(function(e,n){return o.push({t:n/(t.length-1)*100,v:e,e:i})});else for(a in t)o=n[a]||(n[a]=[]),a===`ease`||o.push({t:parseFloat(e),v:t[a],e:i})},_o=function(e,t,n,r,i){return g(e)?e.call(t,n,r,i):h(e)&&~e.indexOf(`random(`)?si(e):e},es=_e+`repeat,repeatDelay,yoyo,repeatRefresh,yoyoEase,easeReverse,autoRevert`,ts={};nt(es+`,id,stagger,delay,duration,paused,scrollTrigger`,function(e){return ts[e]=1}),es=es.split(`,`);var ns=function(r){t(o,r);function o(t,a,o,s){var l;typeof a==`number`&&(o.duration=a,a=o,o=null),l=r.call(this,s?a:pt(a))||this;var u=l.vars,d=u.duration,f=u.delay,p=u.immediateRender,m=u.stagger,h=u.overwrite,g=u.keyframes,v=u.defaults,x=u.scrollTrigger,T=a.parent||N,E=(w(t)||C(t)?_(t[0]):`length`in a)?[t]:fr(t),D,O,k,A,j,M,ee,P;if(l._targets=E.length?et(E):L(`GSAP target `+t+` not found. https://gsap.com`,!n.nullTargetWarn)||[],l._ptLookup=[],l._overwrite=h,g||m||S(d)||S(f)){a=l.vars;var te=a.easeReverse||a.yoyoEase;if((D=l.timeline=new ao({data:`nested`,defaults:v||{},targets:T&&T.data===`nested`?T.vars.targets:E})).kill(),D.parent=D._dp=e(l),D._start=0,m||S(d)||S(f)){if(A=E.length,ee=m&&hr(m),y(m))for(j in m)~es.indexOf(j)&&(P||={},P[j]=m[j]);for(O=0;O<A;O++)k=ft(a,ts),k.stagger=0,te&&(k.easeReverse=te),P&&W(k,P),M=E[O],k.duration=+_o(d,e(l),O,M,E),k.delay=(+_o(f,e(l),O,M,E)||0)-l._delay,!m&&A===1&&k.delay&&(l._delay=f=k.delay,l._start+=f,k.delay=0),D.to(M,k,ee?ee(O,M,E):0),D._ease=G.none;D.duration()?d=f=0:l.timeline=0}else if(g){pt(U(D.vars.defaults,{ease:`none`})),D._ease=ga(g.ease||a.ease||`none`);var ne=0,F,I,re;if(w(g))g.forEach(function(e){return D.to(E,e,`>`)}),D.duration();else{for(j in k={},g)j===`ease`||j===`easeEach`||go(j,g[j],k,g.easeEach);for(j in k)for(F=k[j].sort(function(e,t){return e.t-t.t}),O=ne=0;O<F.length;O++)I=F[O],re={ease:I.e,duration:(I.t-(O?F[O-1].t:0))/100*d},re[j]=I.v,D.to(E,re,ne),ne+=re.duration;D.duration()<d&&D.to({},{duration:d-D.duration()})}}d||l.duration(d=D.duration())}else l.timeline=0;return h===!0&&!i&&(uo=e(l),N.killTweensOf(E),uo=0),dn(T,e(l),o),a.reversed&&l.reverse(),a.paused&&l.paused(!0),(p||!d&&!g&&l._start===H(T._time)&&b(p)&&rn(e(l))&&T.data!==`nested`)&&(l._tTime=-c,l.render(Math.max(0,-f)||0)),x&&fn(e(l),x),l}var s=o.prototype;return s.render=function(e,t,n){var r=this._time,i=this._tDur,a=this._dur,o=e<0,s=e>i-c&&!o?i:e<c?0:e,l,u,d,f,p,m,h,g;if(!a)gn(this,e,t,n);else if(s!==this._tTime||!e||n||!this._initted&&this._tTime||this._startAt&&this._zTime<0!==o||this._lazy){if(l=s,g=this.timeline,this._repeat){if(f=a+this._rDelay,this._repeat<-1&&o)return this.totalTime(f*100+e,t,n);if(l=H(s%f),s===i?(d=this._repeat,l=a):(p=H(s/f),(d=~~p)&&d===p?(l=a,d--):l>a&&(l=a)),(m=this._yoyo&&d&1)&&(l=a-l),p=on(this._tTime,f),l===r&&!n&&this._initted&&d===p)return this._tTime=s,this;d!==p&&this.vars.repeatRefresh&&!m&&!this._lock&&l!==f&&this._initted&&(this._lock=n=1,this.render(H(f*d),!0).invalidate()._lock=0)}if(!this._initted){if(pn(this,o?e:l,n,t,s))return this._tTime=0,this;if(r!==this._time&&!(n&&this.vars.repeatRefresh&&d!==p))return this;if(a!==this._dur)return this.render(e,t,n)}if(this._rEase){var _=l<r;if(_!==this._inv){var v=_?r:a-r;this._inv=_,this._from&&(this.ratio=1-this.ratio),this._invRatio=this.ratio,this._invTime=r,this._invRecip=v?(_?-1:1)/v:0,this._invScale=_?-this.ratio:1-this.ratio,this._invEase=_?this._rEase:this._ease}this.ratio=h=this._invRatio+this._invScale*this._invEase((l-this._invTime)*this._invRecip)}else this.ratio=h=this._ease(l/a);if(this._from&&(this.ratio=h=1-h),this._tTime=s,this._time=l,!this._act&&this._ts&&(this._act=1,this._lazy=0),!r&&s&&!t&&!p&&(di(this,`onStart`),this._tTime!==s))return this;for(u=this._pt;u;)u.r(h,u.d),u=u._next;g&&g.render(e<0?e:g._dur*g._ease(l/this._dur),t,n)||this._startAt&&(this._zTime=e),this._onUpdate&&!t&&(o&&nn(this,e,t,n),di(this,`onUpdate`)),this._repeat&&d!==p&&this.vars.onRepeat&&!t&&this.parent&&di(this,`onRepeat`),s!==this._tDur&&s||this._tTime!==s||(o&&!this._onUpdate&&nn(this,e,!0,!0),(e||!a)&&(s===this._tDur&&this._ts>0||!s&&this._ts<0)&&_t(this,1),!t&&(!o||r)&&(s||r||m)&&(di(this,s===i?`onComplete`:`onReverseComplete`,!0),this._prom&&!(s<i&&this.timeScale()>0)&&this._prom()))}return this},s.targets=function(){return this._targets},s.invalidate=function(e){return e&&this.vars.runBackwards||(this._startAt=0),this._pt=this._op=this._onUpdate=this._lazy=this.ratio=0,this._ptLookup=[],this.timeline&&this.timeline.invalidate(e),r.prototype.invalidate.call(this,e)},s.resetTo=function(e,t,n,r,i){sa||ca.wake(),this._ts||this.play();var a=Math.min(this._dur,(this._dp._time-this._start)*this._ts),o;return this._initted||po(this,a),o=this._ease(a/this._dur),mo(this,e,t,n,r,o,a,i)?this.resetTo(e,t,n,r,1):(ln(this,0),this.parent||ht(this._dp,this,`_first`,`_last`,this._dp._sort?`_start`:0),this.render(0))},s.kill=function(e,t){if(t===void 0&&(t=`all`),!e&&(!t||t===`all`))return this._lazy=this._pt=0,this.parent?fi(this):this.scrollTrigger&&this.scrollTrigger.kill(!!a),this;if(this.timeline){var n=this.timeline.totalDuration();return this.timeline.killTweensOf(e,t,uo&&uo.vars.overwrite!==!0)._first||fi(this),this.parent&&n!==this.timeline.totalDuration()&&er(this,this._dur*this.timeline._tDur/n,0,1),this}var r=this._targets,i=e?fr(e):r,o=this._ptLookup,s=this._pt,c,l,u,d,f,p,m;if((!t||t===`all`)&&mt(r,i))return t===`all`&&(this._pt=0),fi(this);for(c=this._op=this._op||[],t!==`all`&&(h(t)&&(f={},nt(t,function(e){return f[e]=1}),t=f),t=ho(r,t)),m=r.length;m--;)if(~i.indexOf(r[m]))for(f in l=o[m],t===`all`?(c[m]=t,d=l,u={}):(u=c[m]=c[m]||{},d=t),d)(p=l&&l[f])&&(`kill`in p.d&&p.d.kill(f)!==!0||gt(this,p,`_pt`),delete l[f]),u!==`all`&&(u[f]=1);return this._initted&&!this._pt&&s&&fi(this),this},o.to=function(e,t){return new o(e,t,arguments[2])},o.from=function(e,t){return ir(1,arguments)},o.delayedCall=function(e,t,n,r){return new o(t,0,{immediateRender:!1,lazy:!1,overwrite:!1,delay:e,onComplete:t,onReverseComplete:t,onCompleteParams:n,onReverseCompleteParams:n,callbackScope:r})},o.fromTo=function(e,t,n){return ir(2,arguments)},o.set=function(e,t){return t.duration=0,t.repeatDelay||(t.repeat=0),new o(e,t)},o.killTweensOf=function(e,t,n){return N.killTweensOf(e,t,n)},o}(io);U(ns.prototype,{_targets:[],_lazy:0,_startAt:0,_op:0,_onInit:0}),nt(`staggerTo,staggerFrom,staggerFromTo`,function(e){ns[e]=function(){var t=new ao,n=lr.call(arguments,0);return n.splice(e===`staggerFromTo`?5:4,0,0),t[e].apply(t,n)}});var rs=function(e,t,n){return e[t]=n},is=function(e,t,n){return e[t](n)},as=function(e,t,n,r){return e[t](r.fp,n)},os=function(e,t,n){return e.setAttribute(t,n)},ss=function(e,t){return g(e[t])?is:v(e[t])&&e.setAttribute?os:rs},cs=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e6)/1e6,t)},ls=function(e,t){return t.set(t.t,t.p,!!(t.s+t.c*e),t)},us=function(e,t){var n=t._pt,r=``;if(!e&&t.b)r=t.b;else if(e===1&&t.e)r=t.e;else{for(;n;)r=n.p+(n.m?n.m(n.s+n.c*e):Math.round((n.s+n.c*e)*1e4)/1e4)+r,n=n._next;r+=t.c}t.set(t.t,t.p,r,t)},ds=function(e,t){for(var n=t._pt;n;)n.r(e,n.d),n=n._next},fs=function(e,t,n,r){for(var i=this._pt,a;i;)a=i._next,i.p===r&&i.modifier(e,t,n),i=a},ps=function(e){for(var t=this._pt,n,r;t;)r=t._next,t.p===e&&!t.op||t.op===e?gt(this,t,`_pt`):t.dep||(n=1),t=r;return!n},ms=function(e,t,n,r){r.mSet(e,t,r.m.call(r.tween,n,r.mt),r)},hs=function(e){for(var t=e._pt,n,r,i,a;t;){for(n=t._next,r=i;r&&r.pr>t.pr;)r=r._next;(t._prev=r?r._prev:a)?t._prev._next=t:i=t,(t._next=r)?r._prev=t:a=t,t=n}e._pt=i},gs=function(){function e(e,t,n,r,i,a,o,s,c){this.t=t,this.s=r,this.c=i,this.p=n,this.r=a||cs,this.d=o||this,this.set=s||rs,this.pr=c||0,this._next=e,e&&(e._prev=this)}var t=e.prototype;return t.modifier=function(e,t,n){this.mSet=this.mSet||this.set,this.set=ms,this.m=e,this.mt=n,this.tween=t},e}();nt(_e+`parent,duration,ease,delay,overwrite,runBackwards,startAt,yoyo,immediateRender,repeat,repeatDelay,data,paused,reversed,lazy,callbackScope,stringFilter,id,yoyoEase,stagger,inherit,repeatRefresh,keyframes,autoRevert,scrollTrigger,easeReverse`,function(e){return ue[e]=1}),F.TweenMax=F.TweenLite=ns,F.TimelineLite=F.TimelineMax=ao,N=new ao({sortChildren:!1,defaults:r,autoRemoveChildren:!0,id:`root`,smoothChildTiming:!0}),n.stringFilter=oa;var _s=[],ec={},tc=[],nc=0,rc=0,ic=function(e){return(ec[e]||tc).map(function(e){return e()})},ac=function(){var e=Date.now(),t=[];e-nc>2&&(ic(`matchMediaInit`),_s.forEach(function(e){var n=e.queries,r=e.conditions,i,a,o,s;for(a in n)(i=P.matchMedia(n[a]).matches)&&(o=1),i!==r[a]&&(r[a]=i,s=1);s&&(e.revert(),o&&t.push(e))}),ic(`matchMediaRevert`),t.forEach(function(e){return e.onMatch(e,function(t){return e.add(null,t)})}),nc=e,ic(`matchMedia`))},oc=function(){function e(e,t){this.selector=t&&pr(t),this.data=[],this._r=[],this.isReverted=!1,this.id=rc++,e&&this.add(e)}var t=e.prototype;return t.add=function(e,t,n){g(e)&&(n=t,t=e,e=g);var r=this,i=function(){var e=o,i=r.selector,a;return e&&e!==r&&e.data.push(r),n&&(r.selector=pr(n)),o=r,a=t.apply(r,arguments),g(a)&&r._r.push(a),o=e,r.selector=i,r.isReverted=!1,a};return r.last=i,e===g?i(r,function(e){return r.add(null,e)}):e?r[e]=i:i},t.ignore=function(e){var t=o;o=null,e(this),o=t},t.getTweens=function(){var t=[];return this.data.forEach(function(n){return n instanceof e?t.push.apply(t,n.getTweens()):n instanceof ns&&!(n.parent&&n.parent.data===`nested`)&&t.push(n)}),t},t.clear=function(){this._r.length=this.data.length=0},t.kill=function(e,t){var n=this;if(e?(function(){for(var t=n.getTweens(),r=n.data.length,i;r--;)(i=n.data[r]).data===`isFlip`&&(i.revert(),i.getChildren(!0,!0,!1).forEach(function(e){return t.splice(t.indexOf(e),1)}));for(t.map(function(e){return{g:e._dur||e._delay||e._sat&&!e._sat.vars.immediateRender?e.globalTime(0):-1/0,t:e}}).sort(function(e,t){return t.g-e.g||-1/0}).forEach(function(t){return t.t.revert(e)}),r=n.data.length;r--;)(i=n.data[r])instanceof ao?i.data!==`nested`&&(i.scrollTrigger&&i.scrollTrigger.revert(),i.kill()):!(i instanceof ns)&&i.revert&&i.revert(e);n._r.forEach(function(t){return t(e,n)}),n.isReverted=!0})():this.data.forEach(function(e){return e.kill&&e.kill()}),this.clear(),t){for(var r=_s.length;r--;)_s[r].id===this.id&&_s.splice(r,1);this._mqs&&this._mqs.forEach(function(e){return e.removeListener?e.removeListener(ac):e.removeEventListener(`change`,ac)}),this._mqs=null}},t.revert=function(e){this.kill(e||{})},e}(),sc=function(){function e(e){this.contexts=[],this.scope=e,o&&o.data.push(this)}var t=e.prototype;return t.add=function(e,t,n){y(e)||(e={matches:e});var r=new oc(0,n||this.scope),i=r.conditions={},a,s,c;for(s in o&&!r.selector&&(r.selector=o.selector),this.contexts.push(r),t=r.add(`onMatch`,t),r.queries=e,e)s===`all`?c=1:(a=P.matchMedia(e[s]))&&(_s.indexOf(r)<0&&_s.push(r),(i[s]=a.matches)&&(c=1),a.addListener?a.addListener(ac):a.addEventListener(`change`,ac),(r._mqs||=[]).push(a));return c&&t(r,function(e){return r.add(null,e)}),this},t.revert=function(e){this.kill(e||{})},t.kill=function(e){this.contexts.forEach(function(t){return t.kill(e,!0)})},e}(),cc={registerPlugin:function(){[...arguments].forEach(function(e){return hi(e)})},timeline:function(e){return new ao(e)},getTweensOf:function(e,t){return N.getTweensOf(e,t)},getProperty:function(e,t,n,r){h(e)&&(e=fr(e)[0]);var i=tt(e||{}).get,a=n?lt:ct;return n===`native`&&(n=``),e&&(t?a((pe[t]&&pe[t].get||i)(e,t,n,r)):function(t,n,r){return a((pe[t]&&pe[t].get||i)(e,t,n,r))})},quickSetter:function(e,t,n){if((e=fr(e)).length>1){var r=e.map(function(e){return fc.quickSetter(e,t,n)}),i=r.length;return function(e){for(var t=i;t--;)r[t](e)}}e=e[0]||{};var a=pe[t],o=tt(e),s=o.harness&&(o.harness.aliases||{})[t]||t,c=a?function(t){var r=new a;pi._pt=0,r.init(e,n?t+n:t,pi,0,[e]),r.render(1,r),pi._pt&&ds(1,pi)}:o.set(e,s);return a?c:function(t){return c(e,s,n?t+n:t,o,1)}},quickTo:function(e,t,n){var r,i=fc.to(e,U((r={},r[t]=`+=0.1`,r.paused=!0,r.stagger=0,r),n||{})),a=function(e,n,r){return i.resetTo(t,e,n,r)};return a.tween=i,a},isTweening:function(e){return N.getTweensOf(e,!0).length>0},defaults:function(e){return e&&e.ease&&(e.ease=ga(e.ease,r.ease)),dt(r,e||{})},config:function(e){return dt(n,e||{})},registerEffect:function(e){var t=e.name,n=e.effect,r=e.plugins,i=e.defaults,a=e.extendTimeline;(r||``).split(`,`).forEach(function(e){return e&&!pe[e]&&!F[e]&&L(t+` effect requires `+e+` plugin.`)}),me[t]=function(e,t,r){return n(fr(e),U(t||{},i),r)},a&&(ao.prototype[t]=function(e,n,r){return this.add(me[t](e,y(n)?n:(r=n)&&{},this),r)})},registerEase:function(e,t){G[e]=ga(t)},parseEase:function(e,t){return arguments.length?ga(e,t):G},getById:function(e){return N.getById(e)},exportRoot:function(e,t){e===void 0&&(e={});var n=new ao(e),r,i;for(n.smoothChildTiming=b(e.smoothChildTiming),N.remove(n),n._dp=0,n._time=n._tTime=N._time,r=N._first;r;)i=r._next,(t||!(!r._dur&&r instanceof ns&&r.vars.onComplete===r._targets[0]))&&dn(n,r,r._start-r._delay),r=i;return dn(N,n,0),n},context:function(e,t){return e?new oc(e,t):o},matchMedia:function(e){return new sc(e)},matchMediaRefresh:function(){return _s.forEach(function(e){var t=e.conditions,n,r;for(r in t)t[r]&&(t[r]=!1,n=1);n&&e.revert()})||ac()},addEventListener:function(e,t){var n=ec[e]||(ec[e]=[]);~n.indexOf(t)||n.push(t)},removeEventListener:function(e,t){var n=ec[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},utils:{wrap:ai,wrapYoyo:oi,distribute:hr,random:ei,snap:_r,normalize:ri,getUnit:sr,clamp:cr,splitColor:ta,toArray:fr,selector:pr,mapRange:ci,pipe:ti,unitize:ni,interpolate:li,shuffle:mr},install:ie,effects:me,ticker:ca,updateRoot:ao.updateRoot,plugins:pe,globalTimeline:N,core:{PropTween:gs,globals:oe,Tween:ns,Timeline:ao,Animation:io,getCache:tt,_removeLinkedListItem:gt,reverting:function(){return a},context:function(e){return e&&o&&(o.data.push(e),e._ctx=o),o},suppressOverwrites:function(e){return i=e}}};nt(`to,from,fromTo,delayedCall,set,killTweensOf`,function(e){return cc[e]=ns[e]}),ca.add(ao.updateRoot),pi=cc.to({},{duration:0});var lc=function(e,t){for(var n=e._pt;n&&n.p!==t&&n.op!==t&&n.fp!==t;)n=n._next;return n},uc=function(e,t){var n=e._targets,r,i,a;for(r in t)for(i=n.length;i--;)a=e._ptLookup[i][r],(a&&=a.d)&&(a._pt&&(a=lc(a,r)),a&&a.modifier&&a.modifier(t[r],e,n[i],r))},dc=function(e,t){return{name:e,headless:1,rawVars:1,init:function(e,n,r){r._onInit=function(e){var r,i;if(h(n)&&(r={},nt(n,function(e){return r[e]=1}),n=r),t){for(i in r={},n)r[i]=t(n[i]);n=r}uc(e,n)}}}},fc=cc.registerPlugin({name:`attr`,init:function(e,t,n,r,i){var a,o,s;for(a in this.tween=n,t)s=e.getAttribute(a)||``,o=this.add(e,`setAttribute`,(s||0)+``,t[a],r,i,0,0,a),o.op=a,o.b=s,this._props.push(a)},render:function(e,t){for(var n=t._pt;n;)a?n.set(n.t,n.p,n.b,n):n.r(e,n.d),n=n._next}},{name:`endArray`,headless:1,init:function(e,t){for(var n=t.length;n--;)this.add(e,n,e[n]||0,t[n],0,0,0,0,0,1)}},dc(`roundProps`,gr),dc(`modifiers`),dc(`snap`,_r))||cc;ns.version=ao.version=fc.version=`3.15.1`,re=1,x()&&la(),G.Power0,G.Power1,G.Power2,G.Power3,G.Power4,G.Linear,G.Quad,G.Cubic,G.Quart,G.Quint,G.Strong,G.Elastic,G.Back,G.SteppedEase,G.Bounce,G.Sine,G.Expo,G.Circ;var pc,mc,hc,gc,_c,el,tl,nl=function(){return typeof window<`u`},rl={},il=180/Math.PI,al=Math.PI/180,ol=Math.atan2,sl=1e8,cl=/([A-Z])/g,ll=/(left|right|width|margin|padding|x)/i,ul=/[\s,\(]\S/,dl={autoAlpha:`opacity,visibility`,scale:`scaleX,scaleY`,alpha:`opacity`},fl=function(e,t){return t.set(t.t,t.p,Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},pl=function(e,t){return t.set(t.t,t.p,e===1?t.e:Math.round((t.s+t.c*e)*1e4)/1e4+t.u,t)},ml=function(e,t){return t.set(t.t,t.p,e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},hl=function(e,t){return t.set(t.t,t.p,e===1?t.e:e?Math.round((t.s+t.c*e)*1e4)/1e4+t.u:t.b,t)},gl=function(e,t){var n=t.s+t.c*e;t.set(t.t,t.p,~~(n+(n<0?-.5:.5))+t.u,t)},_l=function(e,t){return t.set(t.t,t.p,e?t.e:t.b,t)},eu=function(e,t){return t.set(t.t,t.p,e===1?t.e:t.b,t)},tu=function(e,t,n){return e.style[t]=n},nu=function(e,t,n){return e.style.setProperty(t,n)},ru=function(e,t,n){return e._gsap[t]=n},iu=function(e,t,n){return e._gsap.scaleX=e._gsap.scaleY=n},au=function(e,t,n,r,i){var a=e._gsap;a.scaleX=a.scaleY=n,a.renderTransform(i,a)},ou=function(e,t,n,r,i){var a=e._gsap;a[t]=n,a.renderTransform(i,a)},su=`transform`,cu=su+`Origin`,lu=function e(t,n){var r=this,i=this.target,a=i.style,o=i._gsap;if(t in rl&&a){if(this.tfm=this.tfm||{},t!==`transform`)~(t=dl[t]||t).indexOf(`,`)?t.split(`,`).forEach(function(e){return r.tfm[e]=ud(i,e)}):this.tfm[t]=o.x?o[t]:ud(i,t),t===cu&&(this.tfm.zOrigin=o.zOrigin);else return dl.transform.split(`,`).forEach(function(t){return e.call(r,t,n)});if(this.props.indexOf(su)>=0)return;o.svg&&(this.svgo=i.getAttribute(`data-svg-origin`),this.props.push(cu,n,``)),t=su}(a||n)&&this.props.push(t,n,a[t])},uu=function(e){e.translate&&(e.removeProperty(`translate`),e.removeProperty(`scale`),e.removeProperty(`rotate`))},du=function(){for(var e=this.props,t=this.target,n=t.style,r=t._gsap,i=0,a;i<e.length;i+=3)e[i+1]?e[i+1]===2?t[e[i]](e[i+2]):t[e[i]]=e[i+2]:e[i+2]?n[e[i]]=e[i+2]:n.removeProperty(e[i].substr(0,2)===`--`?e[i]:e[i].replace(cl,`-$1`).toLowerCase());if(this.tfm){for(a in this.tfm)r[a]=this.tfm[a];r.svg&&(r.renderTransform(),t.setAttribute(`data-svg-origin`,this.svgo||``)),(i=tl())&&i.isStart||n[su]||(uu(n),r.zOrigin&&n[cu]&&(n[cu]+=` `+r.zOrigin+`px`,r.zOrigin=0,r.renderTransform()),r.uncache=1)}},fu=function(e,t){var n={target:e,props:[],revert:du,save:lu};return e._gsap||fc.core.getCache(e),t&&e.style&&e.nodeType&&t.split(`,`).forEach(function(e){return n.save(e)}),n},pu,mu=function(e,t){var n=mc.createElementNS?mc.createElementNS((t||`http://www.w3.org/1999/xhtml`).replace(/^https/,`http`),e):mc.createElement(e);return n&&n.style?n:mc.createElement(e)},hu=function e(t,n,r){var i=getComputedStyle(t);return i[n]||i.getPropertyValue(n.replace(cl,`-$1`).toLowerCase())||i.getPropertyValue(n)||!r&&e(t,_u(n)||n,1)||``},gu=`O,Moz,ms,Ms,Webkit`.split(`,`),_u=function(e,t,n){var r=(t||_c).style,i=5;if(e in r&&!n)return e;for(e=e.charAt(0).toUpperCase()+e.substr(1);i--&&!(gu[i]+e in r););return i<0?null:(i===3?`ms`:i>=0?gu[i]:``)+e},ed=function(){nl()&&window.document&&(pc=window,mc=pc.document,hc=mc.documentElement,_c=mu(`div`)||{style:{}},mu(`div`),su=_u(su),cu=su+`Origin`,_c.style.cssText=`border-width:0;line-height:0;position:absolute;padding:0`,pu=!!_u(`perspective`),tl=fc.core.reverting,gc=1)},td=function(e){var t=e.ownerSVGElement,n=mu(`svg`,t&&t.getAttribute(`xmlns`)||`http://www.w3.org/2000/svg`),r=e.cloneNode(!0),i;r.style.display=`block`,n.appendChild(r),hc.appendChild(n);try{i=r.getBBox()}catch{}return n.removeChild(r),hc.removeChild(n),i},nd=function(e,t){for(var n=t.length;n--;)if(e.hasAttribute(t[n]))return e.getAttribute(t[n])},rd=function(e){var t,n;try{t=e.getBBox()}catch{t=td(e),n=1}return t&&(t.width||t.height)||n||(t=td(e)),t&&!t.width&&!t.x&&!t.y?{x:+nd(e,[`x`,`cx`,`x1`])||0,y:+nd(e,[`y`,`cy`,`y1`])||0,width:0,height:0}:t},id=function(e){return!(!e.getCTM||e.parentNode&&!e.ownerSVGElement||!rd(e))},ad=function(e,t){if(t){var n=e.style,r;t in rl&&t!==cu&&(t=su),n.removeProperty?(((r=t.substr(0,2))===`ms`||t.substr(0,6)===`webkit`)&&(t=`-`+t),n.removeProperty(r===`--`?t:t.replace(cl,`-$1`).toLowerCase())):n.removeAttribute(t)}},od=function(e,t,n,r,i,a){var o=new gs(e._pt,t,n,0,1,a?eu:_l);return e._pt=o,o.b=r,o.e=i,e._props.push(n),o},sd={deg:1,rad:1,turn:1},cd={grid:1,flex:1},ld=function e(t,n,r,i){var a=parseFloat(r)||0,o=(r+``).trim().substr((a+``).length)||`px`,s=_c.style,c=ll.test(n),l=t.tagName.toLowerCase()===`svg`,u=(l?`client`:`offset`)+(c?`Width`:`Height`),d=i===`px`,f=i===`%`,p,m,h,g;if(i===o||!a||sd[i]||sd[o])return a;if(o!==`px`&&!d&&(a=e(t,n,r,`px`)),g=t.getCTM&&id(t),(f||o===`%`)&&(rl[n]||~n.indexOf(`adius`)))return p=g?t.getBBox()[c?`width`:`height`]:t[u],V(f?a/p*100:a/100*p);if(s[c?`width`:`height`]=100+(d?o:i),m=i!==`rem`&&~n.indexOf(`adius`)||i===`em`&&t.appendChild&&!l?t:t.parentNode,g&&(m=(t.ownerSVGElement||{}).parentNode),m&&m!==mc&&m.appendChild||(m=mc.body),(h=m._gsap)&&f&&h.width&&c&&h.time===ca.time&&!h.uncache)return V(a/h.width*100);if(f&&(n===`height`||n===`width`)){var _=t.style[n];t.style[n]=100+i,p=t[u],_?t.style[n]=_:ad(t,n)}else(f||o===`%`)&&!cd[hu(m,`display`)]&&(s.position=hu(t,`position`)),m===t&&(s.position=`static`),m.appendChild(_c),p=_c[u],m.removeChild(_c),s.position=`absolute`;return c&&f&&(h=tt(m),h.time=ca.time,h.width=m[u]),V(d?p*a/100:p&&a?100/p*a:0)},ud=function(e,t,n,r){var i;return gc||ed(),t in dl&&t!==`transform`&&~(t=dl[t]).indexOf(`,`)&&(t=t.split(`,`)[0]),rl[t]&&t!==`transform`?(i=af(e,r),i=t===`transformOrigin`?i.svg?i.origin:of(hu(e,cu))+` `+i.zOrigin+`px`:i[t]):(!(i=e.style[t])||i===`auto`||r||~(i+``).indexOf(`calc(`))&&(i=hd[t]&&hd[t](e,t,n)||hu(e,t)||B(e,t)||+(t===`opacity`)),n&&!~(i+``).trim().indexOf(` `)?ld(e,t,i,n)+n:i},dd=function(e,t,r,i){if(!r||r===`none`){var a=_u(t,e,1),o=a&&hu(e,a,1);o&&o!==r?(t=a,r=o):t===`borderColor`&&(r=hu(e,`borderTopColor`))}var s=new gs(this._pt,e.style,t,0,1,us),c=0,l=0,u,d,f,p,m,h,g,_,v,y,b;if(s.b=r,s.e=i,r+=``,(i+=``).substring(0,6)===`var(--`&&(i=hu(e,i.substring(4,i.indexOf(`)`)))),i===`auto`&&(h=e.style[t],e.style[t]=i,i=hu(e,t)||i,h?e.style[t]=h:ad(e,t)),u=[r,i],oa(u),r=u[0],i=u[1],f=r.match(k)||[],(i.match(k)||[]).length){for(;d=k.exec(i);)g=d[0],v=i.substring(c,d.index),m?m=(m+1)%5:(v.substr(-5)===`rgba(`||v.substr(-5)===`hsla(`)&&(m=1),g!==(h=f[l++]||``)&&(p=parseFloat(h)||0,b=h.substr((p+``).length),g.charAt(1)===`=`&&(g=rt(p,g)+b),_=parseFloat(g),y=g.substr((_+``).length),c=k.lastIndex-y.length,y||(y=y||n.units[t]||b,c===i.length&&(i+=y,s.e+=y)),b!==y&&(p=ld(e,t,h,y)||0),s._pt={_next:s._pt,p:v||l===1?v:`,`,s:p,c:_-p,m:m&&m<4||t===`zIndex`?Math.round:0});s.c=c<i.length?i.substring(c,i.length):``}else s.r=t===`display`&&i===`none`?eu:_l;return j.test(i)&&(s.e=0),this._pt=s,s},fd={top:`0%`,bottom:`100%`,left:`0%`,right:`100%`,center:`50%`},pd=function(e){var t=e.split(` `),n=t[0],r=t[1]||`50%`;return(n===`top`||n===`bottom`||r===`left`||r===`right`)&&(e=n,n=r,r=e),t[0]=fd[n]||n,t[1]=fd[r]||r,t.join(` `)},md=function(e,t){if(t.tween&&t.tween._time===t.tween._dur){var n=t.t,r=n.style,i=t.u,a=n._gsap,o,s,c;if(i===`all`||i===!0)r.cssText=``,s=1;else for(i=i.split(`,`),c=i.length;--c>-1;)o=i[c],rl[o]&&(s=1,o=o===`transformOrigin`?cu:su),ad(n,o);s&&(ad(n,su),a&&(a.svg&&n.removeAttribute(`transform`),r.scale=r.rotate=r.translate=`none`,af(n,1),a.uncache=1,uu(r)))}},hd={clearProps:function(e,t,n,r,i){if(i.data!==`isFromStart`){var a=e._pt=new gs(e._pt,t,n,0,0,md);return a.u=r,a.pr=-10,a.tween=i,e._props.push(n),1}}},gd=[1,0,0,1,0,0],_d={},ef=function(e){return e===`matrix(1, 0, 0, 1, 0, 0)`||e===`none`||!e},tf=function(e){var t=hu(e,su);return ef(t)?gd:t.substr(7).match(O).map(V)},nf=function(e,t){var n=e._gsap||tt(e),r=e.style,i=tf(e),a,o,s,c;return n.svg&&e.getAttribute(`transform`)?(s=e.transform.baseVal.consolidate().matrix,(i=[s.a,s.b,s.c,s.d,s.e,s.f]).join(`,`)===`1,0,0,1,0,0`?gd:i):(i===gd&&!e.offsetParent&&e!==hc&&!n.svg&&(s=r.display,r.display=`block`,(a=e.parentNode)&&(e.offsetParent||e.getBoundingClientRect().width)||(c=1,o=e.nextElementSibling,hc.appendChild(e)),i=tf(e),s?r.display=s:ad(e,`display`),c&&(o?a.insertBefore(e,o):a?a.appendChild(e):hc.removeChild(e))),t&&i.length>6?[i[0],i[1],i[4],i[5],i[12],i[13]]:i)},rf=function(e,t,n,r,i,a){var o=e._gsap,s=i||nf(e,!0),c=o.xOrigin||0,l=o.yOrigin||0,u=o.xOffset||0,d=o.yOffset||0,f=s[0],p=s[1],m=s[2],h=s[3],g=s[4],_=s[5],v=t.split(` `),y=parseFloat(v[0])||0,b=parseFloat(v[1])||0,x,S,C,w;n?s!==gd&&(S=f*h-p*m)&&(C=h/S*y+b*(-m/S)+(m*_-h*g)/S,w=y*(-p/S)+f/S*b-(f*_-p*g)/S,y=C,b=w):(x=rd(e),y=x.x+(~v[0].indexOf(`%`)?y/100*x.width:y),b=x.y+(~(v[1]||v[0]).indexOf(`%`)?b/100*x.height:b)),r||r!==!1&&o.smooth?(g=y-c,_=b-l,o.xOffset=u+(g*f+_*m)-g,o.yOffset=d+(g*p+_*h)-_):o.xOffset=o.yOffset=0,o.xOrigin=y,o.yOrigin=b,o.smooth=!!r,o.origin=t,o.originIsAbsolute=!!n,e.style[cu]=`0px 0px`,a&&(od(a,o,`xOrigin`,c,y),od(a,o,`yOrigin`,l,b),od(a,o,`xOffset`,u,o.xOffset),od(a,o,`yOffset`,d,o.yOffset)),e.setAttribute(`data-svg-origin`,y+` `+b)},af=function(e,t){var r=e._gsap||new ro(e);if(`x`in r&&!t&&!r.uncache)return r;var i=e.style,a=r.scaleX<0,o=getComputedStyle(e),s=hu(e,cu)||`0`,c=l=u=p=m=h=g=_=v=0,l,u,d=f=1,f,p,m,h,g,_,v,y,b,x,S,C,w,T,E,D,O,k,A,j,M,ee,N,P,te,ne,F,I;return r.svg=!!(e.getCTM&&id(e)),o.translate&&((o.translate!==`none`||o.scale!==`none`||o.rotate!==`none`)&&(i[su]=(o.translate===`none`?``:`translate3d(`+(o.translate+` 0 0`).split(` `).slice(0,3).join(`, `)+`) `)+(o.rotate===`none`?``:`rotate(`+o.rotate+`) `)+(o.scale===`none`?``:`scale(`+o.scale.split(` `).join(`,`)+`) `)+(o[su]===`none`?``:o[su])),i.scale=i.rotate=i.translate=`none`),x=nf(e,r.svg),r.svg&&(r.uncache?(M=e.getBBox(),s=r.xOrigin-M.x+`px `+(r.yOrigin-M.y)+`px`,j=``):j=!t&&e.getAttribute(`data-svg-origin`),rf(e,j||s,!!j||r.originIsAbsolute,r.smooth!==!1,x)),y=r.xOrigin||0,b=r.yOrigin||0,x!==gd&&(T=x[0],E=x[1],D=x[2],O=x[3],c=k=x[4],l=A=x[5],x.length===6?(d=Math.sqrt(T*T+E*E),f=Math.sqrt(O*O+D*D),p=T||E?ol(E,T)*il:0,(g=D||O?ol(D,O)*il+p:0)&&(f*=Math.abs(Math.cos(g*al))),r.svg&&(c-=y-(y*T+b*D),l-=b-(y*E+b*O))):(I=x[6],ne=x[7],N=x[8],P=x[9],te=x[10],F=x[11],c=x[12],l=x[13],u=x[14],S=ol(I,te),m=S*il,S&&(C=Math.cos(-S),w=Math.sin(-S),j=k*C+N*w,M=A*C+P*w,ee=I*C+te*w,N=k*-w+N*C,P=A*-w+P*C,te=I*-w+te*C,F=ne*-w+F*C,k=j,A=M,I=ee),S=ol(-D,te),h=S*il,S&&(C=Math.cos(-S),w=Math.sin(-S),j=T*C-N*w,M=E*C-P*w,ee=D*C-te*w,F=O*w+F*C,T=j,E=M,D=ee),S=ol(E,T),p=S*il,S&&(C=Math.cos(S),w=Math.sin(S),j=T*C+E*w,M=k*C+A*w,E=E*C-T*w,A=A*C-k*w,T=j,k=M),m&&Math.abs(m)+Math.abs(p)>359.9&&(m=p=0,h=180-h),d=V(Math.sqrt(T*T+E*E+D*D)),f=V(Math.sqrt(A*A+I*I)),S=ol(k,A),g=Math.abs(S)>2e-4?S*il:0,v=F?1/(F<0?-F:F):0),r.svg&&(j=e.getAttribute(`transform`),r.forceCSS=e.setAttribute(`transform`,``)||!ef(hu(e,su)),j&&e.setAttribute(`transform`,j))),Math.abs(g)>90&&Math.abs(g)<270&&(a?(d*=-1,g+=p<=0?180:-180,p+=p<=0?180:-180):(f*=-1,g+=g<=0?180:-180)),t||=r.uncache,r.x=c-((r.xPercent=c&&(!t&&r.xPercent||(Math.round(e.offsetWidth/2)===Math.round(-c)?-50:0)))?e.offsetWidth*r.xPercent/100:0)+`px`,r.y=l-((r.yPercent=l&&(!t&&r.yPercent||(Math.round(e.offsetHeight/2)===Math.round(-l)?-50:0)))?e.offsetHeight*r.yPercent/100:0)+`px`,r.z=u+`px`,r.scaleX=V(d),r.scaleY=V(f),r.rotation=V(p)+`deg`,r.rotationX=V(m)+`deg`,r.rotationY=V(h)+`deg`,r.skewX=g+`deg`,r.skewY=_+`deg`,r.transformPerspective=v+`px`,(r.zOrigin=parseFloat(s.split(` `)[2])||!t&&r.zOrigin||0)&&(i[cu]=of(s)),r.xOffset=r.yOffset=0,r.force3D=n.force3D,r.renderTransform=r.svg?pf:pu?ff:cf,r.uncache=0,r},of=function(e){return(e=e.split(` `))[0]+` `+e[1]},sf=function(e,t,n){var r=sr(t);return V(parseFloat(t)+parseFloat(ld(e,`x`,n+`px`,r)))+r},cf=function(e,t){t.z=`0px`,t.rotationY=t.rotationX=`0deg`,t.force3D=0,ff(e,t)},lf=`0deg`,uf=`0px`,df=`) `,ff=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.z,c=n.rotation,l=n.rotationY,u=n.rotationX,d=n.skewX,f=n.skewY,p=n.scaleX,m=n.scaleY,h=n.transformPerspective,g=n.force3D,_=n.target,v=n.zOrigin,y=``,b=g===`auto`&&e&&e!==1||g===!0;if(v&&(u!==lf||l!==lf)){var x=parseFloat(l)*al,S=Math.sin(x),C=Math.cos(x),w;x=parseFloat(u)*al,w=Math.cos(x),a=sf(_,a,S*w*-v),o=sf(_,o,-Math.sin(x)*-v),s=sf(_,s,C*w*-v+v)}h!==uf&&(y+=`perspective(`+h+df),(r||i)&&(y+=`translate(`+r+`%, `+i+`%) `),(b||a!==uf||o!==uf||s!==uf)&&(y+=s!==uf||b?`translate3d(`+a+`, `+o+`, `+s+`) `:`translate(`+a+`, `+o+df),c!==lf&&(y+=`rotate(`+c+df),l!==lf&&(y+=`rotateY(`+l+df),u!==lf&&(y+=`rotateX(`+u+df),(d!==lf||f!==lf)&&(y+=`skew(`+d+`, `+f+df),(p!==1||m!==1)&&(y+=`scale(`+p+`, `+m+df),_.style[su]=y||`translate(0, 0)`},pf=function(e,t){var n=t||this,r=n.xPercent,i=n.yPercent,a=n.x,o=n.y,s=n.rotation,c=n.skewX,l=n.skewY,u=n.scaleX,d=n.scaleY,f=n.target,p=n.xOrigin,m=n.yOrigin,h=n.xOffset,g=n.yOffset,_=n.forceCSS,v=parseFloat(a),y=parseFloat(o),b,x,S,C,w;s=parseFloat(s),c=parseFloat(c),(l=parseFloat(l))&&(l=parseFloat(l),c+=l,s+=l),s||c?(s*=al,c*=al,b=Math.cos(s)*u,x=Math.sin(s)*u,S=Math.sin(s-c)*-d,C=Math.cos(s-c)*d,c&&(l*=al,w=Math.tan(c-l),w=Math.sqrt(1+w*w),S*=w,C*=w,l&&(w=Math.tan(l),w=Math.sqrt(1+w*w),b*=w,x*=w)),b=V(b),x=V(x),S=V(S),C=V(C)):(b=u,C=d,x=S=0),(v&&!~(a+``).indexOf(`px`)||y&&!~(o+``).indexOf(`px`))&&(v=ld(f,`x`,a,`px`),y=ld(f,`y`,o,`px`)),(p||m||h||g)&&(v=V(v+p-(p*b+m*S)+h),y=V(y+m-(p*x+m*C)+g)),(r||i)&&(w=f.getBBox(),v=V(v+r/100*w.width),y=V(y+i/100*w.height)),w=`matrix(`+b+`,`+x+`,`+S+`,`+C+`,`+v+`,`+y+`)`,f.setAttribute(`transform`,w),_&&(f.style[su]=w)},mf=function(e,t,n,r,i){var a=h(i),o=parseFloat(i)*(a&&~i.indexOf(`rad`)?il:1)-r,s=r+o+`deg`,c,l;return a&&((c=i.split(`_`)[1])===`short`&&(o%=360)!=o%180&&(o+=o<0?360:-360),c===`cw`&&o<0?o=(o+360*sl)%360-~~(o/360)*360:c===`ccw`&&o>0&&(o=(o-360*sl)%360-~~(o/360)*360)),e._pt=l=new gs(e._pt,t,n,r,o,pl),l.e=s,l.u=`deg`,e._props.push(n),l},hf=function(e,t){for(var n in t)e[n]=t[n];return e},gf=function(e,t,n){var r=hf({},n._gsap),i=n.style,a,o,s,c,l,u,d,f;for(o in r.svg?(s=n.getAttribute(`transform`),n.setAttribute(`transform`,``),i[su]=t,a=af(n,1),ad(n,su),n.setAttribute(`transform`,s)):(s=getComputedStyle(n)[su],i[su]=t,a=af(n,1),i[su]=s),rl)s=r[o],c=a[o],s!==c&&`perspective,force3D,transformOrigin,svgOrigin`.indexOf(o)<0&&(d=sr(s),f=sr(c),l=d===f?parseFloat(s):ld(n,o,s,f),u=parseFloat(c),e._pt=new gs(e._pt,a,o,l,u-l,fl),e._pt.u=f||0,e._props.push(o));hf(a,r)};nt(`padding,margin,Width,Radius`,function(e,t){var n=`Right`,r=`Bottom`,i=`Left`,a=(t<3?[`Top`,n,r,i]:[`Top`+i,`Top`+n,r+n,r+i]).map(function(n){return t<2?e+n:`border`+n+e});hd[t>1?`border`+e:e]=function(e,t,n,r,i){var o,s;if(arguments.length<4)return o=a.map(function(t){return ud(e,t,n)}),(s=o.join(` `)).split(o[0]).length===5?o[0]:s;o=(r+``).split(` `),s={},a.forEach(function(e,t){return s[e]=o[t]=o[t]||o[(t-1)/2|0]}),e.init(t,s,i)}});var _f={name:`css`,register:ed,targetTest:function(e){return e.style&&e.nodeType},init:function(e,t,r,i,a){var o=this._props,s=e.style,c=r.vars.startAt,l,u,d,f,p,m,g,_,v,y,b,x,S,C,w,T,E;for(g in gc||ed(),this.styles=this.styles||fu(e),T=this.styles.props,this.tween=r,t)if(g!==`autoRound`&&(u=t[g],!(pe[g]&&lo(g,t,r,i,e,a)))){if(p=typeof u,m=hd[g],p===`function`&&(u=u.call(r,i,e,a),p=typeof u),p===`string`&&~u.indexOf(`random(`)&&(u=si(u)),m)m(this,e,g,u,r)&&(w=1);else if(g.substr(0,2)===`--`)l=(getComputedStyle(e).getPropertyValue(g)+``).trim(),u+=``,ia.lastIndex=0,ia.test(l)||(_=sr(l),(v=sr(u))?_!==v&&(l=ld(e,g,l,v)+v):_&&(u+=_)),this.add(s,`setProperty`,l,u,i,a,0,0,g),o.push(g),T.push(g,0,s[g]);else if(p!==`undefined`){if(c&&g in c?(l=typeof c[g]==`function`?c[g].call(r,i,e,a):c[g],h(l)&&~l.indexOf(`random(`)&&(l=si(l)),sr(l+``)||l===`auto`||(l+=n.units[g]||sr(ud(e,g))||``),(l+``).charAt(1)===`=`&&(l=ud(e,g))):l=ud(e,g),f=parseFloat(l),(y=p===`string`&&u.charAt(1)===`=`&&u.substr(0,2))&&(u=u.substr(2)),d=parseFloat(u),g in dl&&(g===`autoAlpha`&&(f===1&&ud(e,`visibility`)===`hidden`&&d&&(f=0),T.push(`visibility`,0,s.visibility),od(this,s,`visibility`,f?`inherit`:`hidden`,d?`inherit`:`hidden`,!d)),g!==`scale`&&g!==`transform`&&~(g=dl[g]).indexOf(`,`)&&(g=g.split(`,`)[0])),b=g in rl){if(this.styles.save(g),E=u,p===`string`&&u.substring(0,6)===`var(--`){if((u=hu(e,u.substring(4,u.indexOf(`)`)))).substring(0,5)===`calc(`){var D=e.style.perspective;e.style.perspective=u,u=hu(e,`perspective`),D?e.style.perspective=D:ad(e,`perspective`)}d=parseFloat(u)}if(x||((S=e._gsap).renderTransform&&!t.parseTransform||af(e,t.parseTransform),C=t.smoothOrigin!==!1&&S.smooth,x=this._pt=new gs(this._pt,s,su,0,1,S.renderTransform,S,0,-1),x.dep=1),g===`scale`)this._pt=new gs(this._pt,S,`scaleY`,S.scaleY,(y?rt(S.scaleY,y+d):d)-S.scaleY||0,fl),this._pt.u=0,o.push(`scaleY`,g),g+=`X`;else if(g===`transformOrigin`){T.push(cu,0,s[cu]),u=pd(u),S.svg?rf(e,u,0,C,0,this):((v=parseFloat(u.split(` `)[2])||0)!==S.zOrigin&&od(this,S,`zOrigin`,S.zOrigin,v),od(this,s,g,of(l),of(u)));continue}else if(g===`svgOrigin`){rf(e,u,1,C,0,this);continue}else if(g in _d){mf(this,S,g,f,y?rt(f,y+u):u);continue}else if(g===`smoothOrigin`){od(this,S,`smooth`,S.smooth,u);continue}else if(g===`force3D`){S[g]=u;continue}else if(g===`transform`){gf(this,u,e);continue}}else g in s||(g=_u(g)||g);if(b||(d||d===0)&&(f||f===0)&&!ul.test(u)&&g in s)_=(l+``).substr((f+``).length),d||=0,v=sr(u)||(g in n.units?n.units[g]:_),_!==v&&(f=ld(e,g,l,v)),this._pt=new gs(this._pt,b?S:s,g,f,(y?rt(f,y+d):d)-f,!b&&(v===`px`||g===`zIndex`)&&t.autoRound!==!1?gl:fl),this._pt.u=v||0,b&&E!==u?(this._pt.b=l,this._pt.e=E,this._pt.r=hl):_!==v&&v!==`%`&&(this._pt.b=l,this._pt.r=ml);else if(g in s)dd.call(this,e,g,l,y?y+u:u);else if(g in e)this.add(e,g,l||e[g],y?y+u:u,i,a);else if(g!==`parseTransform`){ae(g,u);continue}b||(g in s?T.push(g,0,s[g]):typeof e[g]==`function`?T.push(g,2,e[g]()):T.push(g,1,l||e[g])),o.push(g)}}w&&hs(this)},render:function(e,t){if(t.tween._time||!tl())for(var n=t._pt;n;)n.r(e,n.d),n=n._next;else t.styles.revert()},get:ud,aliases:dl,getSetter:function(e,t,n){var r=dl[t];return r&&r.indexOf(`,`)<0&&(t=r),t in rl&&t!==cu&&(e._gsap.x||ud(e,`x`))?n&&el===n?t===`scale`?iu:ru:(el=n||{})&&(t===`scale`?au:ou):e.style&&!v(e.style[t])?tu:~t.indexOf(`-`)?nu:ss(e,t)},core:{_removeProperty:ad,_getMatrix:nf}};fc.utils.checkPrefix=_u,fc.core.getStyleSaver=fu,(function(e,t,r,i){var a=nt(e+`,`+t+`,`+r,function(e){rl[e]=1});nt(t,function(e){n.units[e]=`deg`,_d[e]=1}),dl[a[13]]=e+`,`+t,nt(i,function(e){var t=e.split(`:`);dl[t[1]]=a[t[0]]})})(`x,y,z,scale,scaleX,scaleY,xPercent,yPercent`,`rotation,rotationX,rotationY,skewX,skewY`,`transform,transformOrigin,svgOrigin,force3D,smoothOrigin,transformPerspective`,`0:translateX,1:translateY,2:translateZ,8:rotate,8:rotationZ,8:rotateZ,9:rotateX,10:rotateY`),nt(`x,y,z,top,right,bottom,left,width,height,fontSize,padding,margin,perspective`,function(e){n.units[e]=`px`}),fc.registerPlugin(_f);var ep=fc.registerPlugin(_f)||fc;ep.core.Tween;function tp(e,t){for(var n=0;n<t.length;n++){var r=t[n];r.enumerable=r.enumerable||!1,r.configurable=!0,`value`in r&&(r.writable=!0),Object.defineProperty(e,r.key,r)}}var np,rp,ip,ap,op,sp,cp,lp,up,dp,fp,pp,mp,hp=function(){return np||typeof window<`u`&&(np=window.gsap)&&np.registerPlugin&&np},gp=1,_p=[],K=[],em=[],tm=Date.now,nm=function(e,t){return t},rm=function(){var e=up.core,t=e.bridge||{},n=e._scrollers,r=e._proxies;n.push.apply(n,K),r.push.apply(r,em),K=n,em=r,nm=function(e,n){return t[e](n)}},im=function(e,t){return~em.indexOf(e)&&em[em.indexOf(e)+1][t]},am=function(e){return!!~dp.indexOf(e)},om=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:r!==!1,capture:!!i})},sm=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},cm=`scrollLeft`,lm=`scrollTop`,um=function(){return fp&&fp.isPressed||K.cache++},dm=function(e,t){var n=function n(r){if(r||r===0){gp&&ip.history.scrollRestoration!==`manual`&&(ip.history.scrollRestoration=`manual`);var i=fp&&fp.isPressed;r=n.v=Math.round(r)||(fp&&fp.iOS?1:0),e(r),n.cacheID=K.cache,i&&nm(`ss`,r)}else(t||K.cache!==n.cacheID||nm(`ref`))&&(n.cacheID=K.cache,n.v=e());return n.v+n.offset};return n.offset=0,e&&n},fm={s:cm,p:`left`,p2:`Left`,os:`right`,os2:`Right`,d:`width`,d2:`Width`,a:`x`,sc:dm(function(e){return arguments.length?ip.scrollTo(e,pm.sc()):ip.pageXOffset||ap[cm]||op[cm]||sp[cm]||0})},pm={s:lm,p:`top`,p2:`Top`,os:`bottom`,os2:`Bottom`,d:`height`,d2:`Height`,a:`y`,op:fm,sc:dm(function(e){return arguments.length?ip.scrollTo(fm.sc(),e):ip.pageYOffset||ap[lm]||op[lm]||sp[lm]||0})},mm=function(e,t){return(t&&t._ctx&&t._ctx.selector||np.utils.toArray)(e)[0]||(typeof e==`string`&&np.config().nullTargetWarn!==!1?console.warn(`Element not found:`,e):null)},hm=function(e,t){for(var n=t.length;n--;)if(t[n]===e||t[n].contains(e))return!0;return!1},gm=function(e,t){var n=t.s,r=t.sc;am(e)&&(e=ap.scrollingElement||op);var i=K.indexOf(e),a=r===pm.sc?1:2;!~i&&(i=K.push(e)-1),K[i+a]||om(e,`scroll`,um);var o=K[i+a],s=o||(K[i+a]=dm(im(e,n),!0)||(am(e)?r:dm(function(t){return arguments.length?e[n]=t:e[n]})));return s.target=e,o||(s.smooth=np.getProperty(e,`scrollBehavior`)===`smooth`),s},_m=function(e,t,n){var r=e,i=e,a=tm(),o=a,s=t||50,c=Math.max(500,s*3),l=function(e,t){var c=tm();t||c-a>s?(i=r,r=e,o=a,a=c):n?r+=e:r=i+(e-i)/(c-o)*(a-o)};return{update:l,reset:function(){i=r=n?0:r,o=a=0},getVelocity:function(e){var t=o,s=i,u=tm();return(e||e===0)&&e!==r&&l(e),a===o||u-o>c?0:(r+(n?s:-s))/((n?u:a)-t)*1e3}}},eh=function(e,t){return t&&!e._gsapAllow&&e.cancelable!==!1&&e.preventDefault(),e.changedTouches?e.changedTouches[0]:e},th=function(e){var t=Math.max.apply(Math,e),n=Math.min.apply(Math,e);return Math.abs(t)>=Math.abs(n)?t:n},nh=function(){(up=np.core.globals().ScrollTrigger)&&up.core&&rm()},rh=function(e){return np=e||hp(),!rp&&np&&typeof document<`u`&&document.body&&(ip=window,ap=document,op=ap.documentElement,sp=ap.body,dp=[ip,ap,op,sp],np.utils.clamp,mp=np.core.context||function(){},lp=`onpointerenter`in sp?`pointer`:`mouse`,cp=ih.isTouch=ip.matchMedia&&ip.matchMedia(`(hover: none), (pointer: coarse)`).matches?1:`ontouchstart`in ip||navigator.maxTouchPoints>0||navigator.msMaxTouchPoints>0?2:0,pp=ih.eventTypes=(`ontouchstart`in op?`touchstart,touchmove,touchcancel,touchend`:`onpointerdown`in op?`pointerdown,pointermove,pointercancel,pointerup`:`mousedown,mousemove,mouseup,mouseup`).split(`,`),setTimeout(function(){return gp=0},500),rp=1),up||nh(),rp};fm.op=pm,K.cache=0;var ih=function(){function e(e){this.init(e)}var t=e.prototype;return t.init=function(e){rp||rh(np)||console.warn(`Please gsap.registerPlugin(Observer)`),up||nh();var t=e.tolerance,n=e.dragMinimum,r=e.type,i=e.target,a=e.lineHeight,o=e.debounce,s=e.preventDefault,c=e.onStop,l=e.onStopDelay,u=e.ignore,d=e.wheelSpeed,f=e.event,p=e.onDragStart,m=e.onDragEnd,h=e.onDrag,g=e.onPress,_=e.onRelease,v=e.onRight,y=e.onLeft,b=e.onUp,x=e.onDown,S=e.onChangeX,C=e.onChangeY,w=e.onChange,T=e.onToggleX,E=e.onToggleY,D=e.onHover,O=e.onHoverEnd,k=e.onMove,A=e.ignoreCheck,j=e.isNormalizer,M=e.onGestureStart,ee=e.onGestureEnd,N=e.onWheel,P=e.onEnable,te=e.onDisable,ne=e.onClick,F=e.scrollSpeed,I=e.capture,re=e.allowClicks,ie=e.lockAxis,ae=e.onLockAxis;this.target=i=mm(i)||op,this.vars=e,u&&=np.utils.toArray(u),t||=1e-9,n||=0,d||=1,F||=1,r||=`wheel,touch,pointer`,o=o!==!1,a||=parseFloat(ip.getComputedStyle(sp).lineHeight)||22;var L,oe,se,ce,R,le,ue,z=this,de=0,fe=0,pe=e.passive||!s&&e.passive!==!1,me=gm(i,fm),he=gm(i,pm),ge=me(),_e=he(),et=~r.indexOf(`touch`)&&!~r.indexOf(`pointer`)&&pp[0]===`pointerdown`,tt=am(i),B=i.ownerDocument||ap,nt=[0,0,0],V=[0,0,0],H=0,rt=function(){return H=tm()},it=function(e,t){return(z.event=e)&&u&&hm(e.target,u)||t&&et&&e.pointerType!==`touch`||A&&A(e,t)},at=function(){z._vx.reset(),z._vy.reset(),oe.pause(),c&&c(z)},ot=function(){var e=z.deltaX=th(nt),n=z.deltaY=th(V),r=Math.abs(e)>=t,i=Math.abs(n)>=t;w&&(r||i)&&w(z,e,n,nt,V),r&&(v&&z.deltaX>0&&v(z),y&&z.deltaX<0&&y(z),S&&S(z),T&&z.deltaX<0!=de<0&&T(z),de=z.deltaX,nt[0]=nt[1]=nt[2]=0),i&&(x&&z.deltaY>0&&x(z),b&&z.deltaY<0&&b(z),C&&C(z),E&&z.deltaY<0!=fe<0&&E(z),fe=z.deltaY,V[0]=V[1]=V[2]=0),(ce||se)&&(k&&k(z),se&&=(p&&se===1&&p(z),h&&h(z),0),ce=!1),le&&!(le=!1)&&ae&&ae(z),R&&=(N(z),!1),L=0},st=function(e,t,n){nt[n]+=e,V[n]+=t,z._vx.update(e),z._vy.update(t),o?L||=requestAnimationFrame(ot):ot()},ct=function(e,t){ie&&!ue&&(z.axis=ue=Math.abs(e)>Math.abs(t)?`x`:`y`,le=!0),ue!==`y`&&(nt[2]+=e,z._vx.update(e,!0)),ue!==`x`&&(V[2]+=t,z._vy.update(t,!0)),o?L||=requestAnimationFrame(ot):ot()},lt=function(e){if(!it(e,1)){e=eh(e,s);var t=e.clientX,r=e.clientY,i=t-z.x,a=r-z.y,o=z.isDragging;z.x=t,z.y=r,(o||(i||a)&&(Math.abs(z.startX-t)>=n||Math.abs(z.startY-r)>=n))&&(se||=o?2:1,o||(z.isDragging=!0),ct(i,a))}},U=z.onPress=function(e){it(e,1)||e&&e.button||(z.axis=ue=null,oe.pause(),z.isPressed=!0,e=eh(e),de=fe=0,z.startX=z.x=e.clientX,z.startY=z.y=e.clientY,z._vx.reset(),z._vy.reset(),om(j?i:B,pp[1],lt,pe,!0),z.deltaX=z.deltaY=0,g&&g(z))},ut=z.onRelease=function(e){if(!it(e,1)){sm(j?i:B,pp[1],lt,!0);var t=!isNaN(z.y-z.startY),n=z.isDragging,r=n&&(Math.abs(z.x-z.startX)>3||Math.abs(z.y-z.startY)>3),a=eh(e);!r&&t&&(z._vx.reset(),z._vy.reset(),s&&re&&np.delayedCall(.08,function(){if(tm()-H>300&&!e.defaultPrevented){if(e.target.click)e.target.click();else if(B.createEvent){var t=B.createEvent(`MouseEvents`);t.initMouseEvent(`click`,!0,!0,ip,1,a.screenX,a.screenY,a.clientX,a.clientY,!1,!1,!1,!1,0,null),e.target.dispatchEvent(t)}}})),z.isDragging=z.isGesturing=z.isPressed=!1,c&&n&&!j&&oe.restart(!0),se&&ot(),m&&n&&m(z),_&&_(z,r)}},W=function(e){return e.touches&&e.touches.length>1&&(z.isGesturing=!0)&&M(e,z.isDragging)},dt=function(){return(z.isGesturing=!1)||ee(z)},ft=function(e){if(!it(e)){var t=me(),n=he();st((t-ge)*F,(n-_e)*F,1),ge=t,_e=n,c&&oe.restart(!0)}},pt=function(e){if(!it(e)){e=eh(e,s),N&&(R=!0);var t=(e.deltaMode===1?a:e.deltaMode===2?ip.innerHeight:1)*d;st(e.deltaX*t,e.deltaY*t,0),c&&!j&&oe.restart(!0)}},mt=function(e){if(!it(e)){var t=e.clientX,n=e.clientY,r=t-z.x,i=n-z.y;z.x=t,z.y=n,ce=!0,c&&oe.restart(!0),(r||i)&&ct(r,i)}},ht=function(e){z.event=e,D(z)},gt=function(e){z.event=e,O(z)},_t=function(e){return it(e)||eh(e,s)&&ne(z)};oe=z._dc=np.delayedCall(l||.25,at).pause(),z.deltaX=z.deltaY=0,z._vx=_m(0,50,!0),z._vy=_m(0,50,!0),z.scrollX=me,z.scrollY=he,z.isDragging=z.isGesturing=z.isPressed=!1,mp(this),z.enable=function(e){return z.isEnabled||(om(tt?B:i,`scroll`,um),r.indexOf(`scroll`)>=0&&om(tt?B:i,`scroll`,ft,pe,I),r.indexOf(`wheel`)>=0&&om(i,`wheel`,pt,pe,I),(r.indexOf(`touch`)>=0&&cp||r.indexOf(`pointer`)>=0)&&(om(i,pp[0],U,pe,I),om(B,pp[2],ut),om(B,pp[3],ut),re&&om(i,`click`,rt,!0,!0),ne&&om(i,`click`,_t),M&&om(B,`gesturestart`,W),ee&&om(B,`gestureend`,dt),D&&om(i,lp+`enter`,ht),O&&om(i,lp+`leave`,gt),k&&om(i,lp+`move`,mt)),z.isEnabled=!0,z.isDragging=z.isGesturing=z.isPressed=ce=se=!1,z._vx.reset(),z._vy.reset(),ge=me(),_e=he(),e&&e.type&&U(e),P&&P(z)),z},z.disable=function(){z.isEnabled&&(_p.filter(function(e){return e!==z&&am(e.target)}).length||sm(tt?B:i,`scroll`,um),z.isPressed&&(z._vx.reset(),z._vy.reset(),sm(j?i:B,pp[1],lt,!0)),sm(tt?B:i,`scroll`,ft,I),sm(i,`wheel`,pt,I),sm(i,pp[0],U,I),sm(B,pp[2],ut),sm(B,pp[3],ut),sm(i,`click`,rt,!0),sm(i,`click`,_t),sm(B,`gesturestart`,W),sm(B,`gestureend`,dt),sm(i,lp+`enter`,ht),sm(i,lp+`leave`,gt),sm(i,lp+`move`,mt),z.isEnabled=z.isPressed=z.isDragging=!1,te&&te(z))},z.kill=z.revert=function(){z.disable();var e=_p.indexOf(z);e>=0&&_p.splice(e,1),fp===z&&(fp=0)},_p.push(z),j&&am(i)&&(fp=z),z.enable(f)},function(e,t,n){return t&&tp(e.prototype,t),e}(e,[{key:`velocityX`,get:function(){return this._vx.getVelocity()}},{key:`velocityY`,get:function(){return this._vy.getVelocity()}}]),e}();ih.version=`3.15.1`,ih.create=function(e){return new ih(e)},ih.register=rh,ih.getAll=function(){return _p.slice()},ih.getById=function(e){return _p.filter(function(t){return t.vars.id===e})[0]},hp()&&np.registerPlugin(ih);var q,ah,J,Y,oh,X,sh,ch,lh,uh,dh,fh,ph,mh,hh,gh,_h,eg,tg,ng,rg,ig,ag,og,sg,cg,lg,ug,dg,fg,pg,mg,hg,gg,_g=1,e_=Date.now,t_=e_(),n_=0,r_=0,i_=function(e,t,n){var r=n1(e)&&(e.substr(0,6)===`clamp(`||e.indexOf(`max`)>-1);return n[`_`+t+`Clamp`]=r,r?e.substr(6,e.length-7):e},a_=function(e,t){return t&&(!n1(e)||e.substr(0,6)!==`clamp(`)?`clamp(`+e+`)`:e},o_=function e(){return r_&&requestAnimationFrame(e)},s_=function(){return mh=1},c_=function(){return mh=0},l_=function(e){return e},u_=function(e){return Math.round(e*1e5)/1e5||0},d_=function(){return typeof window<`u`},f_=function(){return q||d_()&&(q=window.gsap)&&q.registerPlugin&&q},p_=function(e){return!!~sh.indexOf(e)},m_=function(e){return(e===`Height`?pg:J[`inner`+e])||oh[`client`+e]||X[`client`+e]},h_=function(e){return im(e,`getBoundingClientRect`)||(p_(e)?function(){return a2.width=J.innerWidth,a2.height=pg,a2}:function(){return l0(e)})},g_=function(e,t,n){var r=n.d,i=n.d2,a=n.a;return(a=im(e,`getBoundingClientRect`))?function(){return a()[r]}:function(){return(t?m_(i):e[`client`+i])||0}},__=function(e,t){return!t||~em.indexOf(e)?h_(e):function(){return a2}},e1=function(e,t){var n=t.s,r=t.d2,i=t.d,a=t.a;return Math.max(0,(n=`scroll`+r)&&(a=im(e,n))?a()-h_(e)()[i]:p_(e)?(oh[n]||X[n])-m_(r):e[n]-e[`offset`+r])},t1=function(e,t){for(var n=0;n<tg.length;n+=3)(!t||~t.indexOf(tg[n+1]))&&e(tg[n],tg[n+1],tg[n+2])},n1=function(e){return typeof e==`string`},r1=function(e){return typeof e==`function`},i1=function(e){return typeof e==`number`},a1=function(e){return typeof e==`object`},o1=function(e,t,n){return e&&e.progress(+!t)&&n&&e.pause()},s1=function(e,t,n){if(e.enabled){var r=e._ctx?e._ctx.add(function(){return t(e,n)}):t(e,n);r&&r.totalTime&&(e.callbackAnimation=r)}},c1=Math.abs,l1=`left`,u1=`top`,d1=`right`,f1=`bottom`,p1=`width`,m1=`height`,h1=`Right`,g1=`Left`,_1=`Top`,e0=`Bottom`,t0=`padding`,n0=`margin`,r0=`Width`,i0=`Height`,a0=`px`,o0=function(e){return J.getComputedStyle(e.nodeType===Node.DOCUMENT_NODE?e.scrollingElement:e)},s0=function(e){var t=o0(e).position;e.style.position=t===`absolute`||t===`fixed`?t:`relative`},c0=function(e,t){for(var n in t)n in e||(e[n]=t[n]);return e},l0=function(e,t){var n=t&&o0(e)[hh]!==`matrix(1, 0, 0, 1, 0, 0)`&&q.to(e,{x:0,y:0,xPercent:0,yPercent:0,rotation:0,rotationX:0,rotationY:0,scale:1,skewX:0,skewY:0}).progress(1),r=e.getBoundingClientRect?e.getBoundingClientRect():e.scrollingElement.getBoundingClientRect();return n&&n.progress(0).kill(),r},u0=function(e,t){var n=t.d2;return e[`offset`+n]||e[`client`+n]||0},d0=function(e){var t=[],n=e.labels,r=e.duration(),i;for(i in n)t.push(n[i]/r);return t},f0=function(e){return function(t){return q.utils.snap(d0(e),t)}},p0=function(e){var t=q.utils.snap(e),n=Array.isArray(e)&&e.slice(0).sort(function(e,t){return e-t});return n?function(e,r,i){i===void 0&&(i=.001);var a;if(!r)return t(e);if(r>0){for(e-=i,a=0;a<n.length;a++)if(n[a]>=e)return n[a];return n[a-1]}for(a=n.length,e+=i;a--;)if(n[a]<=e)return n[a];return n[0]}:function(n,r,i){i===void 0&&(i=.001);var a=t(n);return!r||Math.abs(a-n)<i||a-n<0==r<0?a:t(r<0?n-e:n+e)}},m0=function(e){return function(t,n){return p0(d0(e))(t,n.direction)}},h0=function(e,t,n,r){return n.split(`,`).forEach(function(n){return e(t,n,r)})},g0=function(e,t,n,r,i){return e.addEventListener(t,n,{passive:!r,capture:!!i})},_0=function(e,t,n,r){return e.removeEventListener(t,n,!!r)},ev=function(e,t,n){(n&&=n.wheelHandler)&&(e(t,`wheel`,n),e(t,`touchmove`,n))},tv={startColor:`green`,endColor:`red`,indent:0,fontSize:`16px`,fontWeight:`normal`},nv={toggleActions:`play`,anticipatePin:0},rv={top:0,left:0,center:.5,bottom:1,right:1},iv=function(e,t){if(n1(e)){var n=e.indexOf(`=`),r=~n?+(e.charAt(n-1)+1)*parseFloat(e.substr(n+1)):0;~n&&(e.indexOf(`%`)>n&&(r*=t/100),e=e.substr(0,n-1)),e=r+(e in rv?rv[e]*t:~e.indexOf(`%`)?parseFloat(e)*t/100:parseFloat(e)||0)}return e},av=function(e,t,n,r,i,a,o,s){var c=i.startColor,l=i.endColor,u=i.fontSize,d=i.indent,f=i.fontWeight,p=Y.createElement(`div`),m=p_(n)||im(n,`pinType`)===`fixed`,h=e.indexOf(`scroller`)!==-1,g=m?X:n.tagName===`IFRAME`?n.contentDocument.body:n,_=e.indexOf(`start`)!==-1,v=_?c:l,y=`border-color:`+v+`;font-size:`+u+`;color:`+v+`;font-weight:`+f+`;pointer-events:none;white-space:nowrap;font-family:sans-serif,Arial;z-index:1000;padding:4px 8px;border-width:0;border-style:solid;`;return y+=`position:`+((h||s)&&m?`fixed;`:`absolute;`),(h||s||!m)&&(y+=(r===pm?d1:f1)+`:`+(a+parseFloat(d))+`px;`),o&&(y+=`box-sizing:border-box;text-align:left;width:`+o.offsetWidth+`px;`),p._isStart=_,p.setAttribute(`class`,`gsap-marker-`+e+(t?` marker-`+t:``)),p.style.cssText=y,p.innerText=t||t===0?e+`-`+t:e,g.children[0]?g.insertBefore(p,g.children[0]):g.appendChild(p),p._offset=p[`offset`+r.op.d2],ov(p,0,r,_),p},ov=function(e,t,n,r){var i={display:`block`},a=n[r?`os2`:`p2`],o=n[r?`p2`:`os2`];e._isFlipped=r,i[n.a+`Percent`]=r?-100:0,i[n.a]=r?`1px`:0,i[`border`+a+r0]=1,i[`border`+o+r0]=0,i[n.p]=t+`px`,q.set(e,i)},Z=[],sv={},cv,lv=function(){return e_()-n_>34&&(cv||=requestAnimationFrame(my))},uv=function(){(!ag||!ag.isPressed||ag.startX>X.clientWidth)&&(K.cache++,ag?cv||=requestAnimationFrame(my):my(),n_||gv(`scrollStart`),n_=e_())},dv=function(){cg=J.innerWidth,sg=J.innerHeight},fv=function(e){K.cache++,(e===!0||!ph&&!ig&&!Y.fullscreenElement&&!Y.webkitFullscreenElement&&(!og||cg!==J.innerWidth||Math.abs(J.innerHeight-sg)>J.innerHeight*.25))&&ch.restart(!0)},pv={},mv=[],hv=function e(){return _0(Q,`scrollEnd`,e)||uy(!0)},gv=function(e){return pv[e]&&pv[e].map(function(e){return e()})||mv},_v=[],ey=function(e){for(var t=0;t<_v.length;t+=5)(!e||_v[t+4]&&_v[t+4].query===e)&&(_v[t].style.cssText=_v[t+1],_v[t].getBBox&&_v[t].setAttribute(`transform`,_v[t+2]||``),_v[t+3].uncache=1)},ty=function(){K.cache++,K.forEach(function(e){return r1(e)&&(e.rec=e())})},ny=function(e,t){var n;for(gh=0;gh<Z.length;gh++)(n=Z[gh])&&(!t||n._ctx===t)&&(e?n.kill(1):n.revert(!0,!0));mg=!0,t&&ey(t),t||gv(`revert`)},ry=function(e,t){K.cache++,(t||!iy)&&K.forEach(function(e){return r1(e)&&e.cacheID++&&(e.rec=0)}),n1(e)&&(dg=e,J.history.scrollRestoration!==e&&(J.history.scrollRestoration=e))},iy,ay=0,oy,sy=function(){if(oy!==ay){var e=oy=ay;requestAnimationFrame(function(){return e===ay&&uy(!0)})}},cy=function(){X.appendChild(fg),pg=!ag&&fg.offsetHeight||J.innerHeight,X.removeChild(fg)},ly=function(e){return lh(`.gsap-marker-start, .gsap-marker-end, .gsap-marker-scroller-start, .gsap-marker-scroller-end`).forEach(function(t){return t.style.display=e?`none`:`block`})},uy=function(e,t){if(oh=Y.documentElement,X=Y.body,sh=[J,Y,oh,X],n_&&!e&&!mg)g0(Q,`scrollEnd`,hv);else{cy(),iy=Q.isRefreshing=!0,mg||ty();var n=gv(`refreshInit`);ng&&Q.sort(),t||ny(),K.forEach(function(e){r1(e)&&(e.smooth&&(e.target.style.scrollBehavior=`auto`),e(0))}),Z.slice(0).forEach(function(e){return e.refresh()}),mg=!1,Z.forEach(function(e){if(e._subPinOffset&&e.pin){var t=e.vars.horizontal?`offsetWidth`:`offsetHeight`,n=e.pin[t];e.revert(!0,1),e.adjustPinSpacing(e.pin[t]-n),e.refresh()}}),hg=1,ly(!0),Z.forEach(function(e){var t=e1(e.scroller,e._dir),n=e.vars.end===`max`||e._endClamp&&e.end>t,r=e._startClamp&&e.start>=t;(n||r)&&e.setPositions(r?t-1:e.start,n?Math.max(r?t:e.start+1,t):e.end,!0)}),ly(!1),hg=0,n.forEach(function(e){return e&&e.render&&e.render(-1)}),K.forEach(function(e){r1(e)&&(e.smooth&&requestAnimationFrame(function(){return e.target.style.scrollBehavior=`smooth`}),e.rec&&e(e.rec))}),ry(dg,1),ch.pause(),ay++,iy=2,my(2),Z.forEach(function(e){return r1(e.vars.onRefresh)&&e.vars.onRefresh(e)}),iy=Q.isRefreshing=!1,gv(`refresh`)}},dy=0,fy=1,py,my=function(e){if(e===2||!iy&&!mg){Q.isUpdating=!0,py&&py.update(0);var t=Z.length,n=e_(),r=n-t_>=50,i=t&&Z[0].scroll();if(fy=dy>i?-1:1,iy||(dy=i),r&&(n_&&!mh&&n-n_>200&&(n_=0,gv(`scrollEnd`)),dh=t_,t_=n),fy<0){for(gh=t;gh-->0;)Z[gh]&&Z[gh].update(0,r);fy=1}else for(gh=0;gh<t;gh++)Z[gh]&&Z[gh].update(0,r);Q.isUpdating=!1}cv=0},hy=[l1,u1,f1,d1,n0+e0,n0+h1,n0+_1,n0+g1,`display`,`flexShrink`,`float`,`zIndex`,`gridColumnStart`,`gridColumnEnd`,`gridRowStart`,`gridRowEnd`,`gridArea`,`justifySelf`,`alignSelf`,`placeSelf`,`order`],gy=hy.concat([p1,m1,`boxSizing`,`max`+r0,`max`+i0,`position`,n0,t0,t0+_1,t0+h1,t0+e0,t0+g1]),_y=function(e,t,n){n2(n);var r=e._gsap;if(r.spacerIsNative)n2(r.spacerState);else if(e._gsap.swappedIn){var i=t.parentNode;i&&(i.insertBefore(e,t),i.removeChild(t))}e._gsap.swappedIn=!1},e2=function(e,t,n,r){if(!e._gsap.swappedIn){for(var i=hy.length,a=t.style,o=e.style,s;i--;)s=hy[i],a[s]=n[s];a.position=n.position===`absolute`?`absolute`:`relative`,n.display===`inline`&&(a.display=`inline-block`),o[f1]=o[d1]=`auto`,a.flexBasis=n.flexBasis||`auto`,a.overflow=`visible`,a.boxSizing=`border-box`,a[p1]=u0(e,fm)+a0,a[m1]=u0(e,pm)+a0,a[t0]=o[n0]=o[u1]=o[l1]=`0`,n2(r),o[p1]=o[`max`+r0]=n[p1],o[m1]=o[`max`+i0]=n[m1],o[t0]=n[t0],e.parentNode!==t&&(e.parentNode.insertBefore(t,e),t.appendChild(e)),e._gsap.swappedIn=!0}},t2=/([A-Z])/g,n2=function(e){if(e){var t=e.t.style,n=e.length,r=0,i,a;for((e.t._gsap||q.core.getCache(e.t)).uncache=1;r<n;r+=2)a=e[r+1],i=e[r],a?t[i]=a:t[i]&&t.removeProperty(i.replace(t2,`-$1`).toLowerCase())}},r2=function(e){for(var t=gy.length,n=e.style,r=[],i=0;i<t;i++)r.push(gy[i],n[gy[i]]);return r.t=e,r},i2=function(e,t,n){for(var r=[],i=e.length,a=n?8:0,o;a<i;a+=2)o=e[a],r.push(o,o in t?t[o]:e[a+1]);return r.t=e.t,r},a2={left:0,top:0},o2=function(e,t,n,r,i,a,o,s,c,l,u,d,f,p){r1(e)&&(e=e(s)),n1(e)&&e.substr(0,3)===`max`&&(e=d+(e.charAt(4)===`=`?iv(`0`+e.substr(3),n):0));var m=f?f.time():0,h,g,_;if(f&&f.seek(0),isNaN(e)||(e=+e),i1(e))f&&(e=q.utils.mapRange(f.scrollTrigger.start,f.scrollTrigger.end,0,d,e)),o&&ov(o,n,r,!0);else{r1(t)&&(t=t(s));var v=(e||`0`).split(` `),y,b,x,S;_=mm(t,s)||X,(y=l0(_)||{})&&(y.left||y.top)||o0(_).display!==`none`||(S=_.style.display,_.style.display=`block`,y=l0(_),S?_.style.display=S:_.style.removeProperty(`display`)),b=iv(v[0],y[r.d]),x=iv(v[1]||`0`,n),e=y[r.p]-c[r.p]-l+b+i-x,o&&ov(o,x,r,n-x<20||o._isStart&&x>20),n-=n-x}if(p&&(s[p]=e||-.001,e<0&&(e=0)),a){var C=e+n,w=a._isStart;h=`scroll`+r.d2,ov(a,C,r,w&&C>20||!w&&(u?Math.max(X[h],oh[h]):a.parentNode[h])<=C+1),u&&(c=l0(o),u&&(a.style[r.op.p]=c[r.op.p]-r.op.m-a._offset+a0))}return f&&_&&(h=l0(_),f.seek(d),g=l0(_),f._caScrollDist=h[r.p]-g[r.p],e=e/f._caScrollDist*d),f&&f.seek(m),f?e:Math.round(e)},s2=/(webkit|moz|length|cssText|inset)/i,c2=function(e,t,n,r){if(e.parentNode!==t){var i=e.style,a,o;if(t===X){for(a in e._stOrig=i.cssText,o=o0(e))!+a&&!s2.test(a)&&o[a]&&typeof i[a]==`string`&&a!==`0`&&(i[a]=o[a]);i.top=n,i.left=r}else i.cssText=e._stOrig;q.core.getCache(e).uncache=1,t.appendChild(e)}},l2=function(e,t,n){var r=t,i=r;return function(t){var a=Math.round(e());return a!==r&&a!==i&&Math.abs(a-r)>3&&Math.abs(a-i)>3&&(t=a,n&&n()),i=r,r=Math.round(t)}},u2=function(e,t,n){var r={};r[t.p]=`+=`+n,q.set(e,r)},d2=function(e,t){var n=gm(e,t),r=`_scroll`+t.p2,i=function t(i,a,o,s,c){var l=t.tween,u=a.onComplete,d={};o||=n();var f=l2(n,o,function(){l.kill(),t.tween=0});return c=s&&c||0,s||=i-o,l&&l.kill(),a[r]=i,a.inherit=!1,a.modifiers=d,d[r]=function(){return f(o+s*l.ratio+c*l.ratio*l.ratio)},a.onUpdate=function(){K.cache++,t.tween&&my()},a.onComplete=function(){t.tween=0,u&&u.call(l)},l=t.tween=q.to(e,a)};return e[r]=n,n.wheelHandler=function(){return i.tween&&i.tween.kill()&&(i.tween=0)},g0(e,`wheel`,n.wheelHandler),Q.isTouch&&g0(e,`touchmove`,n.wheelHandler),i},Q=function(){function e(t,n){ah||e.register(q)||console.warn(`Please gsap.registerPlugin(ScrollTrigger)`),ug(this),this.init(t,n)}var t=e.prototype;return t.init=function(t,n){if(this.progress=this.start=0,this.vars&&this.kill(!0,!0),!r_)this.update=this.refresh=this.kill=l_;else{t=c0(n1(t)||i1(t)||t.nodeType?{trigger:t}:t,nv);var r=t,i=r.onUpdate,a=r.toggleClass,o=r.id,s=r.onToggle,c=r.onRefresh,l=r.scrub,u=r.trigger,d=r.pin,f=r.pinSpacing,p=r.invalidateOnRefresh,m=r.anticipatePin,h=r.onScrubComplete,g=r.onSnapComplete,_=r.once,v=r.snap,y=r.pinReparent,b=r.pinSpacer,x=r.containerAnimation,S=r.fastScrollEnd,C=r.preventOverlaps,w=t.horizontal||t.containerAnimation&&t.horizontal!==!1?fm:pm,T=!l&&l!==0,E=mm(t.scroller||J),D=q.core.getCache(E),O=p_(E),k=(`pinType`in t?t.pinType:im(E,`pinType`)||O&&`fixed`)===`fixed`,A=[t.onEnter,t.onLeave,t.onEnterBack,t.onLeaveBack],j=T&&t.toggleActions.split(` `),M=`markers`in t?t.markers:nv.markers,ee=O?0:parseFloat(o0(E)[`border`+w.p2+r0])||0,N=this,P=t.onRefreshInit&&function(){return t.onRefreshInit(N)},te=g_(E,O,w),ne=__(E,O),F=0,I=0,re=0,ie=gm(E,w),ae,L,oe,se,ce,R,le,ue,z,de,fe,pe,me,he,ge,_e,et,tt,B,nt,V,H,rt,it,at,ot,st,ct,lt,U,ut,W,dt,ft,pt,mt,ht,gt,_t;if(N._startClamp=N._endClamp=!1,N._dir=w,m*=45,N.scroller=E,N.scroll=x?x.time.bind(x):ie,se=ie(),mg&&ie.rec==null&&(ie.rec=se),N.vars=t,n||=t.animation,`refreshPriority`in t&&(ng=1,t.refreshPriority===-9999&&(py=N)),D.tweenScroll=D.tweenScroll||{top:d2(E,pm),left:d2(E,fm)},N.tweenTo=ae=D.tweenScroll[w.p],N.scrubDuration=function(e){(dt=i1(e)&&e)?W?W.duration(e):W=q.to(n,{ease:`expo`,totalProgress:`+=0`,inherit:!1,duration:dt,paused:!0,onComplete:function(){return h&&h(N)}}):(W&&W.progress(1).kill(),W=0)},n&&(n.vars.lazy=!1,n._initted&&!N.isReverted||n.vars.immediateRender!==!1&&t.immediateRender!==!1&&n.duration()&&n.render(0,!0,!0),N.animation=n.pause(),n.scrollTrigger=N,N.scrubDuration(l),U=0,o||=n.vars.id),v&&((!a1(v)||v.push)&&(v={snapTo:v}),`scrollBehavior`in X.style&&q.set(O?[X,oh]:E,{scrollBehavior:`auto`}),K.forEach(function(e){return r1(e)&&e.target===(O?Y.scrollingElement||oh:E)&&(e.smooth=!1)}),oe=r1(v.snapTo)?v.snapTo:v.snapTo===`labels`?f0(n):v.snapTo===`labelsDirectional`?m0(n):v.directional===!1?q.utils.snap(v.snapTo):function(e,t){return p0(v.snapTo)(e,e_()-I<500?0:t.direction)},ft=v.duration||{min:.1,max:2},ft=a1(ft)?uh(ft.min,ft.max):uh(ft,ft),pt=q.delayedCall(v.delay||dt/2||.1,function(){var e=ie(),t=e_()-I<500,r=ae.tween;if((t||Math.abs(N.getVelocity())<10)&&!r&&!mh&&F!==e){var i=(e-R)/he,a=n&&!T?n.totalProgress():i,o=t?0:(a-ut)/(e_()-dh)*1e3||0,s=q.utils.clamp(-i,1-i,c1(o/2)*o/.185),c=i+(v.inertia===!1?0:s),l,u,d=v,f=d.onStart,p=d.onInterrupt,m=d.onComplete;if(l=oe(c,N),i1(l)||(l=c),u=Math.max(0,Math.round(R+l*he)),e<=le&&e>=R&&u!==e){if(r&&!r._initted&&r.data<=c1(u-e))return;v.inertia===!1&&(s=l-i),ae(u,{duration:ft(c1(Math.max(c1(c-a),c1(l-a))*.185/o/.05||0)),ease:v.ease||`power3`,data:c1(u-e),onInterrupt:function(){return pt.restart(!0)&&p&&s1(N,p)},onComplete:function(){N.update(),F=ie(),n&&!T&&(W?W.resetTo(`totalProgress`,l,n._tTime/n._tDur):n.progress(l)),U=ut=n&&!T?n.totalProgress():N.progress,g&&g(N),m&&s1(N,m)}},e,s*he,u-e-s*he),f&&s1(N,f,ae.tween)}}else N.isActive&&F!==e&&pt.restart(!0)}).pause()),o&&(sv[o]=N),u=N.trigger=mm(u||d!==!0&&d),_t=u&&u._gsap&&u._gsap.stRevert,_t&&=_t(N),d=d===!0?u:mm(d),n1(a)&&(a={targets:u,className:a}),d&&(f===!1||f===n0||(f=!f&&d.parentNode&&d.parentNode.style&&o0(d.parentNode).display===`flex`?!1:t0),N.pin=d,(L=q.core.getCache(d)).spacer?ge=L.pinState:(b&&((b=mm(b))&&!b.nodeType&&(b=b.current||b.nativeElement),L.spacerIsNative=!!b,b&&(L.spacerState=r2(b))),L.spacer=tt=b||Y.createElement(`div`),tt.classList.add(`pin-spacer`),o&&tt.classList.add(`pin-spacer-`+o),L.pinState=ge=r2(d)),t.force3D!==!1&&q.set(d,{force3D:!0}),N.spacer=tt=L.spacer,lt=o0(d),it=lt[f+w.os2],nt=q.getProperty(d),V=q.quickSetter(d,w.a,a0),e2(d,tt,lt),et=r2(d)),M){pe=a1(M)?c0(M,tv):tv,de=av(`scroller-start`,o,E,w,pe,0),fe=av(`scroller-end`,o,E,w,pe,0,de),B=de[`offset`+w.op.d2];var en=mm(im(E,`content`)||E);ue=this.markerStart=av(`start`,o,en,w,pe,B,0,x),z=this.markerEnd=av(`end`,o,en,w,pe,B,0,x),x&&(gt=q.quickSetter([ue,z],w.a,a0)),!k&&!(em.length&&im(E,`fixedMarkers`)===!0)&&(s0(O?X:E),q.set([de,fe],{force3D:!0}),ot=q.quickSetter(de,w.a,a0),ct=q.quickSetter(fe,w.a,a0))}if(x){var tn=x.vars.onUpdate,nn=x.vars.onUpdateParams;x.eventCallback(`onUpdate`,function(){N.update(0,0,1),tn&&tn.apply(x,nn||[])})}if(N.previous=function(){return Z[Z.indexOf(N)-1]},N.next=function(){return Z[Z.indexOf(N)+1]},N.revert=function(e,t){if(!t)return N.kill(!0);var r=e!==!1||!N.enabled,i=ph;r!==N.isReverted&&(r&&(mt=Math.max(ie(),N.scroll.rec||0),re=N.progress,ht=n&&n.progress()),ue&&[ue,z,de,fe].forEach(function(e){return e.style.display=r?`none`:`block`}),r&&(ph=N,N.update(r)),!d||y&&N.isActive||(r?_y(d,tt,ge):e2(d,tt,o0(d),at)),r||N.update(r),ph=i,N.isReverted=r)},N.refresh=function(r,i,a,o){if(!ph&&N.enabled||i){if(d&&r&&n_)g0(e,`scrollEnd`,hv);else{!iy&&P&&P(N),ph=N,ae.tween&&!a&&(ae.tween.kill(),ae.tween=0),W&&W.pause(),p&&n&&(n.revert({kill:!1}).invalidate(),n.getChildren?n.getChildren(!0,!0,!1).forEach(function(e){return e.vars.immediateRender&&e.render(0,!0,!0)}):n.vars.immediateRender&&n.render(0,!0,!0)),N.isReverted||N.revert(!0,!0),N._subPinOffset=!1;var s=te(),l=ne(),m=x?x.duration():e1(E,w),h=he<=.01||!he,g=0,_=o||0,v=a1(a)?a.end:t.end,b=t.endTrigger||u,S=a1(a)?a.start:t.start||(t.start===0||!u?0:d?`0 0`:`0 100%`),C=N.pinnedContainer=t.pinnedContainer&&mm(t.pinnedContainer,N),D=u&&Math.max(0,Z.indexOf(N))||0,A=D,j,L,oe,pe,B,V,it,ot,ct,lt,U,ut,dt;for(M&&a1(a)&&(ut=q.getProperty(de,w.p),dt=q.getProperty(fe,w.p));A-->0;)(V=Z[A]).end||V.refresh(0,1)||(ph=N),(it=V.pin)&&(it===u||it===d||it===C)&&!V.isReverted&&((lt||=[]).unshift(V),V.revert(!0,!0)),V!==Z[A]&&(D--,A--);for(r1(S)&&(S=S(N)),S=i_(S,`start`,N),R=o2(S,u,s,w,ie(),ue,de,N,l,ee,k,m,x,N._startClamp&&`_startClamp`)||(d?-.001:0),r1(v)&&(v=v(N)),n1(v)&&!v.indexOf(`+=`)&&(~v.indexOf(` `)?v=(n1(S)?S.split(` `)[0]:``)+v:(g=iv(v.substr(2),s),v=n1(S)?S:(x?q.utils.mapRange(0,x.duration(),x.scrollTrigger.start,x.scrollTrigger.end,R):R)+g,b=u)),v=i_(v,`end`,N),le=Math.max(R,o2(v||(b?`100% 0`:m),b,s,w,ie()+g,z,fe,N,l,ee,k,m,x,N._endClamp&&`_endClamp`))||-.001,g=0,A=D;A--;)V=Z[A]||{},(it=V.pin)&&V.start-V._pinPush<=R&&!x&&V.end>0&&(j=V.end-(N._startClamp?Math.max(0,V.start):V.start),(it===u&&V.start-V._pinPush<R||it===C)&&isNaN(S)&&(g+=j*(1-V.progress)),it===d&&(_+=j));if(R+=g,le+=g,N._startClamp&&(N._startClamp+=g),N._endClamp&&!iy&&(N._endClamp=le||-.001,le=Math.min(le,e1(E,w))),he=le-R||(R-=.01)&&.001,h&&(re=q.utils.clamp(0,1,q.utils.normalize(R,le,mt))),N._pinPush=_,ue&&g&&(j={},j[w.a]=`+=`+g,C&&(j[w.p]=`-=`+ie()),q.set([ue,z],j)),d&&!(hg&&N.end>=e1(E,w)))j=o0(d),pe=w===pm,oe=ie(),H=parseFloat(nt(w.a))+_,!m&&le>1&&(U=(O?Y.scrollingElement||oh:E).style,U={style:U,value:U[`overflow`+w.a.toUpperCase()]},O&&o0(X)[`overflow`+w.a.toUpperCase()]!==`scroll`&&(U.style[`overflow`+w.a.toUpperCase()]=`scroll`)),e2(d,tt,j),et=r2(d),L=l0(d,!0),ot=k&&gm(E,pe?fm:pm)(),f?(at=[f+w.os2,he+_+a0],at.t=tt,(A=f===t0?u0(d,w)+he+_:0)&&(at.push(w.d,A+a0),tt.style.flexBasis!==`auto`&&(tt.style.flexBasis=A+a0)),n2(at),C&&Z.forEach(function(e){e.pin===C&&e.vars.pinSpacing!==!1&&(e._subPinOffset=!0)}),k&&ie(mt)):(A=u0(d,w))&&tt.style.flexBasis!==`auto`&&(tt.style.flexBasis=A+a0),k&&(B={top:L.top+(pe?oe-R:ot)+a0,left:L.left+(pe?ot:oe-R)+a0,boxSizing:`border-box`,position:`fixed`},B[p1]=B[`max`+r0]=Math.ceil(L.width)+a0,B[m1]=B[`max`+i0]=Math.ceil(L.height)+a0,B[n0]=B[n0+_1]=B[n0+h1]=B[n0+e0]=B[n0+g1]=`0`,B[t0]=j[t0],B[t0+_1]=j[t0+_1],B[t0+h1]=j[t0+h1],B[t0+e0]=j[t0+e0],B[t0+g1]=j[t0+g1],_e=i2(ge,B,y),iy&&ie(0)),n?(ct=n._initted,rg(1),n.render(n.duration(),!0,!0),rt=nt(w.a)-H+he+_,st=Math.abs(he-rt)>1,k&&st&&_e.splice(_e.length-2,2),n.render(0,!0,!0),ct||n.invalidate(!0),n.parent||n.totalTime(n.totalTime()),rg(0)):rt=he,U&&(U.value?U.style[`overflow`+w.a.toUpperCase()]=U.value:U.style.removeProperty(`overflow-`+w.a));else if(u&&ie()&&!x)for(L=u.parentNode;L&&L!==X;)L._pinOffset&&(R-=L._pinOffset,le-=L._pinOffset),L=L.parentNode;lt&&lt.forEach(function(e){return e.revert(!1,!0)}),N.start=R,N.end=le,se=ce=iy?mt:ie(),x||iy||mg||(se<mt&&ie(mt),N.scroll.rec=0),N.revert(!1,!0),I=e_(),pt&&(F=-1,pt.restart(!0)),ph=0,n&&T&&(n._initted||ht)&&n.progress()!==ht&&n.progress(ht||0,!0).render(n.time(),!0,!0),(h||re!==N.progress||x||p||n&&!n._initted)&&(n&&!T&&(n._initted||re||n.vars.immediateRender!==!1)&&n.totalProgress(x&&R<-.001&&!re?q.utils.normalize(R,le,0):re,!0),N.progress=h||(se-R)/he===re?0:re),d&&f&&(tt._pinOffset=Math.round(N.progress*rt)),W&&W.invalidate(),isNaN(ut)||(ut-=q.getProperty(de,w.p),dt-=q.getProperty(fe,w.p),u2(de,w,ut),u2(ue,w,ut-(o||0)),u2(fe,w,dt),u2(z,w,dt-(o||0))),h&&!iy&&N.update(),c&&!iy&&!me&&(me=!0,c(N),me=!1)}}},N.getVelocity=function(){return(ie()-ce)/(e_()-dh)*1e3||0},N.endAnimation=function(){o1(N.callbackAnimation),n&&(W?W.progress(1):n.paused()?T||o1(n,N.direction<0,1):o1(n,n.reversed()))},N.labelToScroll=function(e){return n&&n.labels&&(R||N.refresh()||R)+n.labels[e]/n.duration()*he||0},N.getTrailing=function(e){var t=Z.indexOf(N),n=N.direction>0?Z.slice(0,t).reverse():Z.slice(t+1);return(n1(e)?n.filter(function(t){return t.vars.preventOverlaps===e}):n).filter(function(e){return N.direction>0?e.end<=R:e.start>=le})},N.update=function(e,t,r){if(!x||r||e){var o=iy===!0?mt:N.scroll(),c=e?0:(o-R)/he,u=c<0?0:c>1?1:c||0,p=N.progress,h,g,b,D,O,M,ee,P;if(t&&(ce=se,se=x?ie():o,v&&(ut=U,U=n&&!T?n.totalProgress():u)),m&&d&&!ph&&!_g&&n_&&(!u&&R<o+(o-ce)/(e_()-dh)*m?u=1e-4:u===1&&le>o+(o-ce)/(e_()-dh)*m&&(u=.9999)),u!==p&&N.enabled){if(h=N.isActive=!!u&&u<1,g=!!p&&p<1,M=h!==g,O=M||!!u!=!!p,N.direction=u>p?1:-1,N.progress=u,O&&!ph&&(b=u&&!p?0:u===1?1:p===1?2:3,T&&(D=!M&&j[b+1]!==`none`&&j[b+1]||j[b],P=n&&(D===`complete`||D===`reset`||D in n))),C&&(M||P)&&(P||l||!n)&&(r1(C)?C(N):N.getTrailing(C).forEach(function(e){return e.endAnimation()})),T||(W&&!ph&&!_g?(W._dp._time-W._start!==W._time&&W.render(W._dp._time-W._start),W.resetTo?W.resetTo(`totalProgress`,u,n._tTime/n._tDur):(W.vars.totalProgress=u,W.invalidate().restart())):n&&n.totalProgress(u,!!(ph&&(I||e)))),d){if(e&&f&&(tt.style[f+w.os2]=it),!k)V(u_(H+rt*u));else if(O){if(ee=!e&&u>p&&le+1>o&&o+1>=e1(E,w),y){if(!e&&(h||ee)){var te=l0(d,!0),ne=o-R;c2(d,X,te.top+(w===pm?ne:0)+a0,te.left+(w===pm?0:ne)+a0)}else c2(d,tt)}n2(h||ee?_e:et),st&&u<1&&h||V(H+(u===1&&!ee?rt:0))}}v&&!ae.tween&&!ph&&!_g&&pt.restart(!0),a&&(M||_&&u&&(u<1||!gg))&&lh(a.targets).forEach(function(e){return e.classList[h||_?`add`:`remove`](a.className)}),i&&!T&&!e&&i(N),O&&!ph?(T&&(P&&(D===`complete`?n.pause().totalProgress(1):D===`reset`?n.restart(!0).pause():D===`restart`?n.restart(!0):n[D]()),i&&i(N)),(M||!gg)&&(s&&M&&s1(N,s),A[b]&&s1(N,A[b]),_&&(u===1?N.kill(!1,1):A[b]=0),M||(b=u===1?1:3,A[b]&&s1(N,A[b]))),S&&!h&&Math.abs(N.getVelocity())>(i1(S)?S:2500)&&(o1(N.callbackAnimation),W?W.progress(1):o1(n,D===`reverse`?1:!u,1))):T&&i&&!ph&&i(N)}if(ct){var F=x?o/x.duration()*(x._caScrollDist||0):o;ot(F+ +!!de._isFlipped),ct(F)}gt&&gt(-o/x.duration()*(x._caScrollDist||0))}},N.enable=function(t,n){N.enabled||(N.enabled=!0,g0(E,`resize`,fv),O||g0(E,`scroll`,uv),P&&g0(e,`refreshInit`,P),t!==!1&&(N.progress=re=0,se=ce=F=ie()),n!==!1&&N.refresh())},N.getTween=function(e){return e&&ae?ae.tween:W},N.setPositions=function(e,t,n,r){if(x){var i=x.scrollTrigger,a=x.duration(),o=i.end-i.start;e=i.start+o*e/a,t=i.start+o*t/a}N.refresh(!1,!1,{start:a_(e,n&&!!N._startClamp),end:a_(t,n&&!!N._endClamp)},r),N.update()},N.adjustPinSpacing=function(e){if(at&&e){var t=at.indexOf(w.d)+1;at[t]=parseFloat(at[t])+e+a0,at[1]=parseFloat(at[1])+e+a0,n2(at)}},N.disable=function(t,n){if(t!==!1&&N.revert(!0,!0),N.enabled&&(N.enabled=N.isActive=!1,n||W&&W.pause(),mt=0,L&&(L.uncache=1),P&&_0(e,`refreshInit`,P),pt&&(pt.pause(),ae.tween&&ae.tween.kill()&&(ae.tween=0)),!O)){for(var r=Z.length;r--;)if(Z[r].scroller===E&&Z[r]!==N)return;_0(E,`resize`,fv),O||_0(E,`scroll`,uv)}},N.kill=function(e,r){N.disable(e,r),W&&!r&&W.kill(),o&&delete sv[o];var i=Z.indexOf(N);i>=0&&Z.splice(i,1),i===gh&&fy>0&&gh--,i=0,Z.forEach(function(e){return e.scroller===N.scroller&&(i=1)}),i||iy||mg||(N.scroll.rec=0),n&&(n.scrollTrigger=null,e&&n.revert({kill:!1}),r||n.kill()),ue&&[ue,z,de,fe].forEach(function(e){return e.parentNode&&e.parentNode.removeChild(e)}),py===N&&(py=0),d&&(L&&(L.uncache=1),i=0,Z.forEach(function(e){return e.pin===d&&i++}),i||(L.spacer=0)),t.onKill&&t.onKill(N)},Z.push(N),N.enable(!1,!1),_t&&_t(N),n&&n.add&&!he){var rn=N.update;N.update=function(){N.update=rn,K.cache++,R||le||N.refresh()},q.delayedCall(.01,N.update),he=.01,R=le=0}else N.refresh();d&&sy()}},e.register=function(t){return ah||=(q=t||f_(),d_()&&window.document&&e.enable(),r_)},e.defaults=function(e){if(e)for(var t in e)nv[t]=e[t];return nv},e.disable=function(e,t){r_=0,Z.forEach(function(n){return n[t?`kill`:`disable`](e)}),_0(J,`wheel`,uv),_0(Y,`scroll`,uv),clearInterval(fh),_0(Y,`touchcancel`,l_),_0(X,`touchstart`,l_),h0(_0,Y,`pointerdown,touchstart,mousedown`,s_),h0(_0,Y,`pointerup,touchend,mouseup`,c_),ch.kill(),t1(_0);for(var n=0;n<K.length;n+=3)ev(_0,K[n],K[n+1]),ev(_0,K[n],K[n+2])},e.enable=function(){if(J=window,Y=document,oh=Y.documentElement,X=Y.body,q){if(lh=q.utils.toArray,uh=q.utils.clamp,ug=q.core.context||l_,rg=q.core.suppressOverwrites||l_,dg=J.history.scrollRestoration||`auto`,dy=J.pageYOffset||0,q.core.globals(`ScrollTrigger`,e),X){r_=1,fg=document.createElement(`div`),fg.style.height=`100vh`,fg.style.position=`absolute`,cy(),o_(),ih.register(q),e.isTouch=ih.isTouch,lg=ih.isTouch&&/(iPad|iPhone|iPod|Mac)/g.test(navigator.userAgent),og=ih.isTouch===1,g0(J,`wheel`,uv),sh=[J,Y,oh,X],q.matchMedia?(e.matchMedia=function(e){var t=q.matchMedia(),n;for(n in e)t.add(n,e[n]);return t},q.addEventListener(`matchMediaInit`,function(){ty(),ny()}),q.addEventListener(`matchMediaRevert`,function(){return ey()}),q.addEventListener(`matchMedia`,function(){uy(0,1),gv(`matchMedia`)}),q.matchMedia().add(`(orientation: portrait)`,function(){return dv(),dv})):console.warn(`Requires GSAP 3.11.0 or later`),dv(),g0(Y,`scroll`,uv);var t=X.hasAttribute(`style`),n=X.style,r=n.borderTopStyle,i=q.core.Animation.prototype,a,o;for(i.revert||Object.defineProperty(i,"revert",{value:function(){return this.time(-.01,!0)}}),n.borderTopStyle=`solid`,a=l0(X),pm.m=Math.round(a.top+pm.sc())||0,fm.m=Math.round(a.left+fm.sc())||0,r?n.borderTopStyle=r:n.removeProperty(`border-top-style`),t||(X.setAttribute(`style`,``),X.removeAttribute(`style`)),fh=setInterval(lv,250),q.delayedCall(.5,function(){return _g=0}),g0(Y,`touchcancel`,l_),g0(X,`touchstart`,l_),h0(g0,Y,`pointerdown,touchstart,mousedown`,s_),h0(g0,Y,`pointerup,touchend,mouseup`,c_),hh=q.utils.checkPrefix(`transform`),gy.push(hh),ah=e_(),ch=q.delayedCall(.2,uy).pause(),tg=[Y,`visibilitychange`,function(){var e=J.innerWidth,t=J.innerHeight;Y.hidden?(_h=e,eg=t):(_h!==e||eg!==t)&&fv()},Y,`DOMContentLoaded`,uy,J,`load`,uy,J,`resize`,fv],t1(g0),Z.forEach(function(e){return e.enable(0,1)}),o=0;o<K.length;o+=3)ev(_0,K[o],K[o+1]),ev(_0,K[o],K[o+2])}else Y&&Y.addEventListener(`DOMContentLoaded`,function t(){e.enable(),Y.removeEventListener(`DOMContentLoaded`,t)})}},e.config=function(t){`limitCallbacks`in t&&(gg=!!t.limitCallbacks);var n=t.syncInterval;n&&clearInterval(fh)||(fh=n)&&setInterval(lv,n),`ignoreMobileResize`in t&&(og=e.isTouch===1&&t.ignoreMobileResize),`autoRefreshEvents`in t&&(t1(_0)||t1(g0,t.autoRefreshEvents||`none`),ig=(t.autoRefreshEvents+``).indexOf(`resize`)===-1)},e.scrollerProxy=function(e,t){var n=mm(e),r=K.indexOf(n),i=p_(n);~r&&K.splice(r,i?6:2),t&&(i?em.unshift(J,t,X,t,oh,t):em.unshift(n,t))},e.clearMatchMedia=function(e){Z.forEach(function(t){return t._ctx&&t._ctx.query===e&&t._ctx.kill(!0,!0)})},e.isInViewport=function(e,t,n){var r=(n1(e)?mm(e):e).getBoundingClientRect(),i=r[n?p1:m1]*t||0;return n?r.right-i>0&&r.left+i<J.innerWidth:r.bottom-i>0&&r.top+i<J.innerHeight},e.positionInViewport=function(e,t,n){n1(e)&&(e=mm(e));var r=e.getBoundingClientRect(),i=r[n?p1:m1],a=t==null?i/2:t in rv?rv[t]*i:~t.indexOf(`%`)?parseFloat(t)*i/100:parseFloat(t)||0;return n?(r.left+a)/J.innerWidth:(r.top+a)/J.innerHeight},e.killAll=function(e){if(Z.slice(0).forEach(function(e){return e.vars.id!==`ScrollSmoother`&&e.kill()}),e!==!0){var t=pv.killAll||[];pv={},t.forEach(function(e){return e()})}},e}();Q.version=`3.15.1`,Q.saveStyles=function(e){return e?lh(e).forEach(function(e){if(e&&e.style){var t=_v.indexOf(e);t>=0&&_v.splice(t,5),_v.push(e,e.style.cssText,e.getBBox&&e.getAttribute(`transform`),q.core.getCache(e),ug())}}):_v},Q.revert=function(e,t){return ny(!e,t)},Q.create=function(e,t){return new Q(e,t)},Q.refresh=function(e){return e?fv(!0):(ah||Q.register())&&uy(!0)},Q.update=function(e){return++K.cache&&my(e===!0?2:0)},Q.clearScrollMemory=ry,Q.maxScroll=function(e,t){return e1(e,t?fm:pm)},Q.getScrollFunc=function(e,t){return gm(mm(e),t?fm:pm)},Q.getById=function(e){return sv[e]},Q.getAll=function(){return Z.filter(function(e){return e.vars.id!==`ScrollSmoother`})},Q.isScrolling=function(){return!!n_},Q.snapDirectional=p0,Q.addEventListener=function(e,t){var n=pv[e]||(pv[e]=[]);~n.indexOf(t)||n.push(t)},Q.removeEventListener=function(e,t){var n=pv[e],r=n&&n.indexOf(t);r>=0&&n.splice(r,1)},Q.batch=function(e,t){var n=[],r={},i=t.interval||.016,a=t.batchMax||1e9,o=function(e,t){var n=[],r=[],o=q.delayedCall(i,function(){t(n,r),n=[],r=[]}).pause();return function(e){n.length||o.restart(!0),n.push(e.trigger),r.push(e),a<=n.length&&o.progress(1)}},s;for(s in t)r[s]=s.substr(0,2)===`on`&&r1(t[s])&&s!==`onRefreshInit`?o(s,t[s]):t[s];return r1(a)&&(a=a(),g0(Q,`refresh`,function(){return a=t.batchMax()})),lh(e).forEach(function(e){var t={};for(s in r)t[s]=r[s];t.trigger=e,n.push(Q.create(t))}),n};var f2=function(e,t,n,r){return t>r?e(r):t<0&&e(0),n>r?(r-t)/(n-t):n<0?t/(t-n):1},p2=function e(t,n){n===!0?t.style.removeProperty(`touch-action`):t.style.touchAction=n===!0?`auto`:n?`pan-`+n+(ih.isTouch?` pinch-zoom`:``):`none`,t===oh&&e(X,n)},m2={auto:1,scroll:1},h2=function(e){var t=e.event,n=e.target,r=e.axis,i=(t.changedTouches?t.changedTouches[0]:t).target,a=i._gsap||q.core.getCache(i),o=e_(),s;if(!a._isScrollT||o-a._isScrollT>2e3){for(;i&&i!==X&&(i.scrollHeight<=i.clientHeight&&i.scrollWidth<=i.clientWidth||!(m2[(s=o0(i)).overflowY]||m2[s.overflowX]));)i=i.parentNode;a._isScroll=i&&i!==n&&!p_(i)&&(m2[(s=o0(i)).overflowY]||m2[s.overflowX]),a._isScrollT=o}(a._isScroll||r===`x`)&&(t.stopPropagation(),t._gsapAllow=!0)},g2=function(e,t,n,r){return ih.create({target:e,capture:!0,debounce:!1,lockAxis:!0,type:t,onWheel:r&&=h2,onPress:r,onDrag:r,onScroll:r,onEnable:function(){return n&&g0(Y,ih.eventTypes[0],t4,!1,!0)},onDisable:function(){return _0(Y,ih.eventTypes[0],t4,!0)}})},_2=/(input|label|select|textarea)/i,e4,t4=function(e){var t=_2.test(e.target.tagName);(t||e4)&&(e._gsapAllow=!0,e4=t)},n4=function(e){a1(e)||(e={}),e.preventDefault=e.isNormalizer=e.allowClicks=!0,e.type||(e.type=`wheel,touch`),e.debounce=!!e.debounce,e.id=e.id||`normalizer`;var t=e,n=t.normalizeScrollX,r=t.momentum,i=t.allowNestedScroll,a=t.onRelease,o,s,c=mm(e.target)||oh,l=q.core.globals().ScrollSmoother,u=l&&l.get(),d=lg&&(e.content&&mm(e.content)||u&&e.content!==!1&&!u.smooth()&&u.content()),f=gm(c,pm),p=gm(c,fm),m=1,h=(ih.isTouch&&J.visualViewport?J.visualViewport.scale*J.visualViewport.width:J.outerWidth)/J.innerWidth,g=0,_=r1(r)?function(){return r(o)}:function(){return r||2.8},v,y,b=g2(c,e.type,!0,i),x=function(){return y=!1},S=l_,C=l_,w=function(){s=e1(c,pm),C=uh(+!!lg,s),n&&(S=uh(0,e1(c,fm))),v=ay},T=function(){d._gsap.y=u_(parseFloat(d._gsap.y)+f.offset)+`px`,d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+parseFloat(d._gsap.y)+`, 0, 1)`,f.offset=f.cacheID=0},E=function(){if(y){requestAnimationFrame(x);var e=u_(o.deltaY/2),t=C(f.v-e);if(d&&t!==f.v+f.offset){f.offset=t-f.v;var n=u_((parseFloat(d&&d._gsap.y)||0)-f.offset);d.style.transform=`matrix3d(1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, `+n+`, 0, 1)`,d._gsap.y=n+`px`,f.cacheID=K.cache,my()}return!0}f.offset&&T(),y=!0},D,O,k,A,j=function(){w(),D.isActive()&&D.vars.scrollY>s&&(f()>s?D.progress(1)&&f(s):D.resetTo(`scrollY`,s))};return d&&q.set(d,{y:`+=0`}),e.ignoreCheck=function(e){return lg&&e.type===`touchmove`&&E(e)||m>1.05&&e.type!==`touchstart`||o.isGesturing||e.touches&&e.touches.length>1},e.onPress=function(){y=!1;var e=m;m=u_((J.visualViewport&&J.visualViewport.scale||1)/h),D.pause(),e!==m&&p2(c,m>1.01||!n&&`x`),O=p(),k=f(),w(),v=ay},e.onRelease=e.onGestureStart=function(e,t){if(f.offset&&T(),!t)A.restart(!0);else{K.cache++;var r=_(),i,o;n&&(i=p(),o=i+r*.05*-e.velocityX/.227,r*=f2(p,i,o,e1(c,fm)),D.vars.scrollX=S(o)),i=f(),o=i+r*.05*-e.velocityY/.227,r*=f2(f,i,o,e1(c,pm)),D.vars.scrollY=C(o),D.invalidate().duration(r).play(.01),(lg&&D.vars.scrollY>=s||i>=s-1)&&q.to({},{onUpdate:j,duration:r})}a&&a(e)},e.onWheel=function(){D._ts&&D.pause(),e_()-g>1e3&&(v=0,g=e_())},e.onChange=function(e,t,r,i,a){if(ay!==v&&w(),t&&n&&p(S(i[2]===t?O+(e.startX-e.x):p()+t-i[1])),r){f.offset&&T();var o=a[2]===r,s=o?k+e.startY-e.y:f()+r-a[1],c=C(s);o&&s!==c&&(k+=c-s),f(c)}(r||t)&&my()},e.onEnable=function(){p2(c,!n&&`x`),Q.addEventListener(`refresh`,j),g0(J,`resize`,j),f.smooth&&=(f.target.style.scrollBehavior=`auto`,p.smooth=!1),b.enable()},e.onDisable=function(){p2(c,!0),_0(J,`resize`,j),Q.removeEventListener(`refresh`,j),b.kill()},e.lockAxis=e.lockAxis!==!1,o=new ih(e),o.iOS=lg,lg&&!f()&&f(1),lg&&q.ticker.add(l_),A=o._dc,D=q.to(o,{ease:`power4`,paused:!0,inherit:!1,scrollX:n?`+=0.1`:`+=0`,scrollY:`+=0.1`,modifiers:{scrollY:l2(f,f(),function(){return D.pause()})},onUpdate:my,onComplete:A.vars.onComplete}),o};Q.sort=function(e){if(r1(e))return Z.sort(e);var t=J.pageYOffset||0;return Q.getAll().forEach(function(e){return e._sortY=e.trigger?t+e.trigger.getBoundingClientRect().top:e.start+J.innerHeight}),Z.sort(e||function(e,t){return(e.vars.refreshPriority||0)*-1e6+(e.vars.containerAnimation?1e6:e._sortY)-((t.vars.containerAnimation?1e6:t._sortY)+(t.vars.refreshPriority||0)*-1e6)})},Q.observe=function(e){return new ih(e)},Q.normalizeScroll=function(e){if(e===void 0)return ag;if(e===!0&&ag)return ag.enable();if(e===!1)ag&&ag.kill(),ag=e;else{var t=e instanceof ih?e:n4(e);return ag&&ag.target===t.target&&ag.kill(),p_(t.target)&&(ag=t),t}},Q.core={_getVelocityProp:_m,_inputObserver:g2,_scrollers:K,_proxies:em,bridge:{ss:function(){n_||gv(`scrollStart`),n_=e_()},ref:function(){return ph}}},f_()&&q.registerPlugin(Q);var r4=JSON.parse(`[{"id":"damsgaard-galloway","number":"01","featured":true,"label":"Kundecase","category":"Redesign og admin-panel","year":"2026","status":"Klar til lancering","title":"Damsgaard Galloway","role":"Design, opbygning og dansk admin-panel","headline":"Fra forældet gårdside til en hurtig hjemmeside, som ejeren selv opdaterer direkte fra mobilen.","summary":"Komplet redesign af en vestjysk avlsgårds hjemmeside med et eget dansk admin-panel til dyr, nyheder, kalender og billeder.","image":"./media/damsgaard-hero.webp","beforeImage":"./media/damsgaard-before-1.webp","afterImage":"./media/damsgaard-hero.webp","afterImageAlt":"Ny hjemmeside til Damsgaard Galloway med kvæg på engen","stack":["HTML","CSS","JavaScript","Firebase","Cloudinary"],"impact":[{"value":"Under 1 minut","label":"At oprette et nyt salgsdyr og uploade fotos direkte fra mobilen"},{"value":"23 dyr og 44 skuer","label":"Samlet overskueligt med PDF-stamtavler og direkte forespørgsel"},{"value":"0 kr. i tema-gebyr","label":"Bygget fra bunden uden dyre abonnementer eller tunge udvidelser"}],"links":{"live":"https://filip1809.github.io/damsgaard-galloway/","liveLabel":"Besøg side"},"process":{"intro":"Gården manglede en overskuelig hjemmeside, hvor nye kalve, stamtavler og dyrskueresultater er nemme at lægge op i en travl hverdag.","challenges":["Den gamle side var rodet at finde rundt på og besværlig at rette i, så opdateringer om nye dyr ofte blev udskudt.","Store billeder direkte fra telefonen gjorde siden langsom, især på mobilforbindelse ude på landet.","Ejeren skulle kunne styre salgsstatus, nyheder, kalender og dyrskuer på almindeligt dansk uden at skulle lære et uoverskueligt system."],"decisions":["Byggede siden let og enkel fra bunden, så den åbner hurtigt på både telefon og computer.","Lavede et beskyttet dansk admin-panel med faste skemaer til besætning, nyheder, kalender og dyrskuer.","Gjorde det muligt at lægge billeder direkte op fra mobilen med automatisk tilpasning, samt vedhæfte stamtavler og forudfyldt forespørgsel på hvert salgsdyr."],"outcome":"Ejeren opdaterer nu selv besætningen direkte fra telefonen, og besøgende kan åbne et salgsdyr, se stamtavlen og sende en forudfyldt forespørgsel med to klik.","gallery":[{"src":"./media/damsgaard-before-1.webp","label":"Før","alt":"Tidligere forside på Damsgaard Galloway med forældet opsætning og grå sidefelter","caption":"Tidligere side med stort topbanner og tunge grå flader."},{"src":"./media/damsgaard-hero.webp","label":"Efter","alt":"Ny hjemmeside til Damsgaard Galloway med kvæg på engen og overskuelig menu","caption":"Ny rolig forside med fokus på dyrene og hurtig navigation."},{"src":"./media/damsgaard-cms-1.webp","label":"Admin","alt":"Dansk admin-panel til Damsgaard Galloway med besætning, salgsstatus og oprettelse af nye dyr","caption":"Eget dansk admin-panel til dyr, nyheder og dyrskuer."}],"designNote":"Jeg ryddede op i forsiden, samlede menuen om det besøgende faktisk leder efter, og gav hvert salgsdyr sin egen visning med stamtavle og direkte forespørgsel.","architecture":[{"title":"For besøgende","detail":"Hurtigt overblik på mobil og computer med stamtavler og direkte kontakt."},{"title":"For ejeren","detail":"Log ind fra mobilen og ret dyr, nyheder og kalender på få klik."},{"title":"Drift og billeder","detail":"Billeder tilpasses automatisk ved upload, og siden kører uden tunge udvidelser."}],"outcomeCards":[{"value":"Under 1 min.","label":"Nyt salgsdyr online fra mobilen"},{"value":"2 klik","label":"Fra salgsdyr til udfyldt forespørgsel"},{"value":"0 kr./md.","label":"Ingen faste systemabonnementer"}]},"beats":[{"id":"udgangspunkt","step":"01","title":"Udgangspunktet","stageLabel":"Før redesign","teaser":"Forældet udtryk og besværlig at opdatere.","text":"Den gamle side havde et forældet udtryk med stort topbanner og brede grå tomrum. Det var besværligt at holde besætningen opdateret, så mange ændringer endte med at blive udskudt.","media":{"type":"reel","caption":"Før redesign · Topbanner, gamle tekstblokke og tidligere til-salg-oversigt","slides":[{"src":"./media/damsgaard-before-1.webp","alt":"Tidligere forside på Damsgaard Galloway med forældet opsætning og grå sidefelter","label":"Tidligere forside"},{"src":"./media/damsgaard-before-2.webp","alt":"Tidligere side om dyrskuer og avlsarbejde på Damsgaard Galloway før redesign","label":"Gamle tekstblokke"},{"src":"./media/damsgaard-before-3.webp","alt":"Tidligere salgsoversigt over dyr på Damsgaard Galloways gamle hjemmeside","label":"Gammel salgsoversigt"}]}},{"id":"redesign","step":"02","title":"Den nye side","stageLabel":"Efter redesign","teaser":"Hurtigt overblik over dyr, stamtavler og kontakt.","text":"Den nye side giver ro omkring dyrene og naturen. Besøgende finder straks ledige salgsdyr, kan åbne detaljer og PDF-stamtavle i en hurtig visning og sende en forudfyldt forespørgsel uden at lede efter en mailadresse.","media":{"type":"reel","caption":"Efter redesign · Ny forside, om os, rådgivning og naturpleje","slides":[{"src":"./media/damsgaard-hero.webp","alt":"Ny hjemmeside til Damsgaard Galloway med kvæg på engen og overskuelig menu","label":"Ny forside","stripLabel":"Damsgaard · Ny forside","showInTopStrip":true},{"src":"./media/damsgaard-omos.webp","alt":"Om os-side på Damsgaard Galloway med historien om familien og gården","label":"Om os","stripLabel":"Damsgaard · Om gården","showInTopStrip":true},{"src":"./media/damsgaard-raadgivning.webp","alt":"Rådgivningssiden på Damsgaard Galloway om avlsrådgivning og gårdbesøg","label":"Rådgivning"},{"src":"./media/damsgaard-naturpleje.webp","alt":"Naturplejesiden på Damsgaard Galloway om afgræsning og NaturTjek","label":"Naturpleje","stripLabel":"Damsgaard · Naturpleje","showInTopStrip":true}]}},{"id":"cms","step":"03","title":"Eget admin-panel","stageLabel":"Dansk admin-panel","teaser":"Ret salgsstatus, nyheder og billeder fra mobilen.","text":"Bag forsiden ligger et dansk redigeringspanel bygget til gården. Ejeren slår et dyr til eller fra salg med én knap, opdaterer dyrskueresultater og lægger nye billeder op direkte fra telefonen.","media":{"type":"reel","caption":"Dansk admin-panel · Redigering af dyr, nyheder og kalender","slides":[{"src":"./media/damsgaard-cms-1.webp","alt":"Dansk admin-panel til Damsgaard Galloway med besætning, salgsstatus og oprettelse af nye dyr","label":"Besætning & salgsdyr","stripLabel":"Damsgaard · Admin-panel","showInTopStrip":true},{"src":"./media/damsgaard-cms-2.webp","alt":"Nyhedsfane i det danske admin-panel til Damsgaard Galloway","label":"Nyheder"},{"src":"./media/damsgaard-cms-3.webp","alt":"Kalenderfane i det danske admin-panel til styring af kommende begivenheder","label":"Kalender"}]}}]},{"id":"skovbryn-gaardbutik","number":"02","featured":true,"label":"Demonstrationsprojekt","category":"Live-demo (fiktiv gårdbutik)","year":"2026","status":"Klar til fremvisning","title":"Skovbryn Gårdbutik","role":"Koncept, design og testbart ejer-panel","headline":"Et demonstrationsprojekt, der viser et moderne bud på en gårdbutiks hjemmeside: kunder reserverer kødkasser online og betaler ved stalden, mens ejeren selv styrer priser og udsolgte varer.","summary":"En fungerende live-demo af en fiktiv gårdbutik med slagtedatoer, forudbestilling af kødkasser og et indbygget dansk ejer-panel, hvor enhver besøgende frit kan teste at rette priser, melde varer udsolgt og behandle reservationer.","image":"./media/skovbryn-hero.webp","stack":["HTML","CSS","JavaScript","LocalStorage","Admin-panel"],"impact":[{"value":"3 faner i ejer-panel","label":"Styr slagtedatoer, stalddørssalg og reservationer fra samme sted"},{"value":"1 klik til udsolgt","label":"Varer opdateres med det samme på forsiden uden genindlæsning"},{"value":"Test uden login","label":"Alle ændringer gemmes kun i din egen browser, så du kan prøve frit"}],"views":[{"step":"01","label":"Gårdbutik","type":"reel","caption":"Forside · Krogmodnet oksekød, kødkasser og forudbestilling","slides":[{"src":"./media/skovbryn-hero.webp","alt":"Forside på demonstrationsprojektet Skovbryn Gårdbutik med næste slagtedato og kvæg på marken","label":"Forside","stripLabel":"Skovbryn · Gårdbutik","showInTopStrip":true},{"src":"./media/skovbryn-kasser.webp","alt":"Oversigt over kødkasser og næste slagtning på gårdbutik-demoen Skovbryn Gårdbutik","label":"Kødkasser","stripLabel":"Skovbryn · Kødkasser","showInTopStrip":true},{"src":"./media/skovbryn-reservation.webp","alt":"Forudbestilling og slagteliste til reservation af kødkasser på Skovbryn Gårdbutik","label":"Forudbestilling","stripLabel":"Skovbryn · Forudbestilling","showInTopStrip":true}]},{"step":"02","label":"Admin-panel","type":"reel","caption":"Testbart ejer-panel · Indstillinger, stalddørssalg og kunde-indbakke","slides":[{"src":"./media/skovbryn-admin-1.webp","alt":"Dansk ejer-panel til gårdbutik med redigering af slagtedato, status og åbningstider","label":"Indstillinger","stripLabel":"Skovbryn · Ejer-panel","showInTopStrip":true},{"src":"./media/skovbryn-admin-2.webp","alt":"Dansk ejer-panel til stalddørssalg med varer, priser og knap til at melde udsolgt","label":"Stalddørssalg"},{"src":"./media/skovbryn-admin-3.webp","alt":"Indbakke i det danske ejer-panel med indkomne reservationer på kødkasser","label":"Indbakke"}]}],"highlights":["Overblik over kommende slagtedatoer, ledige kødkasser og forudbestilling","Indbygget ejer-panel til at rette priser, melde udsolgt og bekræfte reservationer","Klar til at blive koblet på fast login og fælles lager i en rigtig gårdbutik"],"links":{"live":"https://filip1809.github.io/skovbryn-gaardbutik/","liveLabel":"Prøv live-demo"},"process":{"intro":"Skovbryn Gårdbutik er et fiktivt demonstrationsprojekt. Mange danske gårdbutikker har enten forældede hjemmesider eller klarer alt over telefon og Facebook, fordi en klassisk webshop sjældent passer til stalddørssalg. Jeg byggede demoen som et konkret bud på en moderne side, der passer til den rigtige arbejdsgang.","challenges":["I praksis fungerer stalddørssalg og kødkasser sjældent som en almindelig webshop: kunder reserverer på forhånd, kører ud til gården og betaler ved afhentning for den faktiske vægt.","Mange gårdbutikker har gamle sider, der er svære at opdatere, så slagtedatoer, åbningstider og udsolgte varer hurtigt bliver forældede.","Demoen skulle kunne prøves frit uden login, så lokale virksomheder selv kan mærke, hvor hurtigt et eget dansk panel er at bruge."],"decisions":["Reservering og indbakke hænger direkte sammen, så nye henvendelser lander samlet i ejer-panelet klar til bekræftelse.","Ejer-panelet har kun det, man retter i hverdagen: næste slagtedato, åbningstider, priser og en knap til at melde en vare udsolgt.","I demoen gemmes dine ændringer kun i din egen browser, så du frit kan teste det hele. På en rigtig kundeside kobles panelet på et fast login og fælles lager."],"outcome":"Et konkret bud på, hvordan en gårdbutik kan fremstå skarp og tidssvarende online uden at betale for en tung webshop, der ikke passer til måden, varerne faktisk sælges på.","gallery":[{"src":"./media/skovbryn-hero.webp","label":"Butik","alt":"Forside på demonstrationsprojektet Skovbryn Gårdbutik med næste slagtedato og kvæg på marken","caption":"Overskuelig forside med slagtedatoer og kødkasser."},{"src":"./media/skovbryn-reservation.webp","label":"Booking","alt":"Forudbestilling og slagteliste til reservation af kødkasser på Skovbryn Gårdbutik","caption":"Enkel forudbestilling uden tunge webshop-trin."},{"src":"./media/skovbryn-admin-1.webp","label":"Ejer-panel","alt":"Dansk ejer-panel til gårdbutik med redigering af slagtedato, status og åbningstider","caption":"Ret priser, meld udsolgt og se reservationer samlet."}],"designNote":"Opbygningen tager udgangspunkt i, hvordan handlen foregår på gården. Kunder ser næste slagtedato og ledige kødkasser med det samme og kan sende en reservation uden at skulle igennem et tungt betalingstrin.","architecture":[{"title":"Gårdbutik-forside","detail":"Viser næste slagtning, ledige kødkasser og aktuelle priser."},{"title":"Ejer-panel","detail":"Tre enkle faner til åbningstider, stalddørssalg og kunde-indbakke."},{"title":"Fri test uden login","detail":"Dine ændringer slår igennem med det samme, kun i din egen browser."}],"outcomeCards":[{"value":"3 faner","label":"Alt samlet i ét simpelt panel"},{"value":"1 klik","label":"Fra ledig til udsolgt på forsiden"},{"value":"Klar til drift","label":"Kan kobles på fast login til en rigtig butik"}]}}]`),i4={email:`Fdj@newlines.dk`,formEndpoint:`https://api.web3forms.com/submit`,web3FormsKey:`bb3d1571-2728-4c11-81df-daa1cca1257c`},a4={name:`Filip Damsgaard Johannesen`,shortName:`Filip Damsgaard`,base:`Hele Danmark`,portrait:`./media/filip-portraet.webp`,heroFacts:[{label:`Fokus`,value:`Små virksomheder`},{label:`Leverance`,value:`Hjemmeside og eget panel`},{label:`Område`,value:`Hele Danmark`},{label:`Svar på mail`,value:`Typisk samme dag`}],socials:[{label:`GitHub`,handle:`github.com/Filip1809`,url:`https://github.com/Filip1809`},{label:`LinkedIn`,handle:`linkedin.com/in/filip-johannesen`,url:`https://www.linkedin.com/in/filip-johannesen/`},{label:`Instagram`,handle:`instagram.com/filipdamsgaard.dk`,url:`https://www.instagram.com/filipdamsgaard.dk/`}]};function $(e){return String(e??``).replaceAll(`&`,`&amp;`).replaceAll(`<`,`&lt;`).replaceAll(`>`,`&gt;`).replaceAll(`"`,`&quot;`).replaceAll(`'`,`&#39;`)}var o4=[{label:`Arbejde`,target:`arbejde`},{label:`Ydelser`,target:`ydelser`},{label:`Arbejdsgang`,target:`tilgang`},{label:`Om mig`,target:`om-mig`}];function s4(e){let t=o4.map(e=>`
      <a
        href="#${e.target}"
        data-action="scroll-to"
        data-target="${e.target}"
        class="inline-flex min-h-[40px] items-center px-2.5 py-2 text-[14px] font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
      >
        ${$(e.label)}
      </a>
    `).join(``),n=[...o4,{label:`Kontakt`,target:`kontakt`}].map((e,t)=>`
      <li class="mobile-menu-item" style="--menu-index: ${t}">
        <a
          href="#${e.target}"
          data-action="scroll-to"
          data-target="${e.target}"
          class="group flex items-baseline gap-4 border-b border-[var(--border-subtle)] py-4 transition-colors hover:border-[var(--accent)]"
        >
          <span class="text-xs font-semibold tabular-nums text-[var(--accent)]">${String(t+1).padStart(2,`0`)}</span>
          <span class="text-2xl font-bold tracking-[-0.025em] text-[var(--ink-primary)] transition-colors group-hover:text-[var(--accent)]">
            ${$(e.label)}
          </span>
        </a>
      </li>
    `).join(``),r=a4.socials.map(e=>`
      <a
        href="${$(e.url)}"
        target="_blank"
        rel="noreferrer"
        class="text-sm font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--accent)]"
      >
        ${$(e.label)} &nearr;
      </a>
    `).join(``);return`
    <header
      data-site-header
      data-scrolled="false"
      class="site-header sticky inset-x-0 top-0 z-40 w-full border-b border-[var(--border-subtle)]"
    >
      <div class="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#top"
          data-action="scroll-to"
          data-target="top"
          class="text-[15px] font-bold tracking-[-0.02em] text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)]"
        >
          ${$(a4.shortName)}
        </a>

        <!-- Desktop navigation -->
        <div class="hidden items-center gap-4 md:flex lg:gap-5">
          <nav aria-label="Primær navigation" class="flex items-center gap-2 lg:gap-3">
            ${t}
          </nav>
          <a
            href="#kontakt"
            data-action="scroll-to"
            data-target="kontakt"
            class="btn-primary min-h-[38px] px-4 py-2 text-[13px]"
          >
            Kontakt
          </a>
        </div>

        <!-- Mobil menu-knap -->
        <button
          type="button"
          data-action="toggle-mobile-menu"
          aria-expanded="${e.mobileMenuOpen}"
          aria-controls="mobile-overlay"
          class="ui-control-radius border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)] md:hidden"
        >
          Menu
        </button>
      </div>
    </header>

    <div
      id="mobile-overlay"
      role="dialog"
      aria-modal="true"
      aria-label="Mobilnavigation"
      data-open="${e.mobileMenuOpen}"
      aria-hidden="${!e.mobileMenuOpen}"
      ${e.mobileMenuOpen?``:`inert`}
      class="mobile-overlay fixed inset-0 z-50 flex flex-col justify-between overflow-y-auto bg-[var(--bg-base)] px-5 py-4 md:hidden"
    >
      <!-- Topbjælke i overlay -->
      <div class="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
        <span class="text-[15px] font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
          ${$(a4.shortName)}
        </span>
        <button
          type="button"
          data-action="close-mobile-menu"
          class="ui-control-radius border border-[var(--border-strong)] bg-[var(--bg-surface)] px-3.5 py-1.5 text-[13px] font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          Luk
        </button>
      </div>

      <!-- Menupunkter -->
      <nav aria-label="Fuldskærmsnavigation" class="my-auto py-6">
        <ul class="border-t border-[var(--border-subtle)]">
          ${n}
        </ul>
      </nav>

      <!-- Bund med sociale medier og info -->
      <div class="mobile-menu-item border-t border-[var(--border-subtle)] pt-5 pb-2" style="--menu-index: ${o4.length+1}">
        <div class="text-xs font-semibold text-[var(--ink-muted)]">
          Find mig her
        </div>
        <div class="mt-3 flex flex-wrap gap-x-6 gap-y-2">
          ${r}
        </div>
        <div class="mt-4 flex items-center justify-between text-xs text-[var(--ink-muted)]">
          <span>${$(a4.name)}</span>
          <span>${$(a4.base)}</span>
        </div>
      </div>
    </div>
  `}var c4=[{num:`01`,accent:`cobalt`,icon:`browser`,tag:`Til lokale virksomheder`,title:`Hjemmesider bygget fra bunden`,short:`Hurtige, gennemførte hjemmesider uden tunge færdigtemaer, så kunderne straks finder priser og kontakt.`,description:`Hurtige, gennemførte hjemmesider til små virksomheder uden tunge færdigtemaer. Opbygningen er skåret til fra start, så dine kunder straks finder priser, billeder og kontakt.`,highlight:`I praksis: En stabil side der åbner hurtigt på både telefon og computer uden udvidelser, der skal opdateres eller går i stykker.`,tags:[`Bygget fra bunden`,`Hurtig indlæsning`,`Mobil og computer`]},{num:`02`,accent:`emerald`,icon:`sliders`,tag:`Slut med tunge systemer`,title:`Eget dansk admin-panel`,short:`Ret priser, åbningstider, tekst og billeder selv på under et minut. Kun de knapper, du bruger.`,description:`Ret priser, åbningstider, tekst og billeder selv på under et minut uden at skrive til en udvikler. Du får kun de felter og knapper, du bruger i hverdagen, på almindeligt dansk.`,highlight:`I praksis: Billeder fra telefonen bliver tilpasset automatisk ved upload, og dine ændringer vises på hjemmesiden med det samme.`,tags:[`Dansk admin-panel`,`Ret på under 1 min.`,`Ingen teknisk bøvl`]},{num:`03`,accent:`amber`,icon:`wrench`,tag:`Til konkrete opgaver`,title:`Praktiske værktøjer til hverdagen`,short:`Prisberegnere, forudbestilling og tjeklister, der sparer tid i driften.`,description:`Prisberegnere, forudbestilling af varer, tjeklister eller simple oversigter, der sparer tid i driften. Giver især mening, når et rodet regneark eller manuelle mails stjæler for mange timer.`,highlight:`I praksis: Et enkelt værktøj direkte på hjemmesiden eller i browseren, bygget efter den måde du arbejder på.`,tags:[`Tilpasset din drift`,`Ingen spildtid`,`Enkel betjening`]},{num:`04`,accent:`coral`,icon:`shield`,tag:`Klare linjer fra start`,title:`Det laver jeg ikke`,short:`Ingen tunge standardtemaer og ingen månedlige abonnementer. Du ejer domæne og hjemmeside fra dag ét.`,description:`Ingen tunge standardtemaer, ingen månedlige bureau-abonnementer og ingen låste systemer. Du ejer både domæne og hjemmeside fra dag ét og får altid ren besked på almindeligt dansk.`,highlight:`I praksis: Du betaler for arbejdet én gang og står frit, hvis du selv vil drive eller flytte siden senere.`,tags:[`0 kr./md. i binding`,`Fuldt ejerskab`,`Klar snak`]}],l4=[{num:`01`,id:`struktur`,tabLabel:`Struktur`,accent:`cobalt`,timeframe:`Dag 1-2`,title:`Vi skærer opgaven ind til benet`,shortText:`Vi afklarer, hvilke sider dine kunder har brug for. Du får en fast pris på skrift, før jeg starter.`,text:`Vi tager en kort snak om, hvad dine kunder leder efter, og hvilke sider der faktisk giver værdi. Du får en fast pris på skrift, før jeg starter.`,deliverables:[`Klar sideoversigt uden fyldsider`,`Fast pris på skrift før opstart`,`Aftale om billeder og tekst på almindeligt dansk`]},{num:`02`,id:`prototype`,tabLabel:`Prototype`,accent:`amber`,timeframe:`Dag 3-5`,title:`Klikbart udkast på testlink`,shortText:`Du får et privat testlink, du kan prøve på mobil og computer, så vi kan rette til undervejs.`,text:`I stedet for statiske skitser får du hurtigt et privat testlink, du kan klikke rundt i på både computer og telefon, så vi kan rette til undervejs.`,deliverables:[`Levende udkast på privat testlink`,`Gennemtestet visning på store og små skærme`,`Hurtige rettelser direkte inden endelig opkobling`]},{num:`03`,id:`panel`,tabLabel:`Eget panel`,accent:`emerald`,timeframe:`Uge 2`,title:`Dit eget enkle danske admin-panel`,shortText:`Jeg bygger dit danske admin-panel med de få felter, du bruger i hverdagen. Prøv demoen lige herunder.`,text:`Når design og tekst sidder som aftalt, kobler jeg dit eget danske admin-panel på med præcis de felter, du bruger i hverdagen.`,deliverables:[`Kun de felter og knapper du bruger i hverdagen`,`Automatisk tilpasning af billeder ved upload`,`Øjeblikkelig opdatering uden teknisk bøvl`]},{num:`04`,id:`ejerskab`,tabLabel:`Ejerskab`,accent:`coral`,timeframe:`Klar til drift`,title:`I drift uden binding eller låsning`,shortText:`Siden går live på dit eget domæne. Du ejer det hele selv og betaler 0 kr. i fast binding.`,text:`Når du har godkendt siden, går den live på dit eget domæne. Du ejer det hele selv og betaler 0 kr. om måneden i fast binding.`,deliverables:[`Du ejer selv hele hjemmesiden uden binding`,`Dit eget domæne stående i dit eget navn`,`Kort gennemgang så du er selvkørende fra dag ét`]}],u4=[{id:`pris`,question:`Hvad koster en hjemmeside, og hvordan fungerer fast pris?`,answer:`Prisen afhænger af, om du kun skal bruge en skarp informationsside, eller om vi også bygger et dansk admin-panel til dine egne opdateringer. Fordi jeg arbejder alene uden mellemled og dyr kontorhusleje, ligger prisen i et helt andet leje end hos et klassisk webbureau. Du får altid en fast pris på skrift, før jeg går i gang.`},{id:`tidsplan`,question:`Hvor lang tid tager det fra første besked til færdig side?`,answer:`De fleste mindre firmahjemmesider er klar som første klikbare testlink på 5 til 7 dage og helt i drift på 2 til 4 uger. Tidsplanen afhænger mest af, hvor hurtigt vi har billeder og grundinfo klar, og jeg hjælper gerne med at skrive og stramme teksterne til undervejs.`},{id:`ejerskab`,question:`Ejer jeg selv min hjemmeside, mit domæne og mine billeder?`,answer:`Ja, 100 %. Domænet står i dit eget navn, alle filer er dine, og du bliver aldrig låst inde i et lukket system. Hvis du en dag vil flytte hjemmesiden eller lade en anden arbejde videre på den, kan du gøre det uden at spørge mig om lov.`},{id:`selvredigering`,question:`Kan jeg finde ud af at rette siden selv, hvis jeg ikke er teknisk?`,answer:`Det er hele pointen. I stedet for et uoverskueligt kontrolpanel med 80 menupunkter får du kun de få felter og knapper, du bruger i hverdagen, på almindeligt dansk. Hvis du kan sende en SMS eller lægge et billede op på Facebook, kan du også bruge panelet.`},{id:`udvidelser`,question:`Hvad hvis jeg får brug for nye funktioner eller rettelser senere?`,answer:`Du skriver bare direkte til mig. Mindre justeringer klares hurtigt uden fast serviceaftale, og hvis din forretning vokser og får brug for en ny side, en bestillingsliste eller ekstra felter i panelet, aftaler vi bare en ny fast pris på udvidelsen.`},{id:`drift-og-geografi`,question:`Hvad koster løbende drift, og arbejder du i hele Danmark?`,answer:`Du betaler ingen fast månedlig betaling til mig. Dine eneste faste udgifter er typisk dit eget .dk-domæne (ca. 70 kr. om året) og evt. mailhotel, hvis du bruger firmamail. Jeg hjælper små virksomheder i hele Danmark over telefon, mail og skærmdeling, så afstanden ikke spiller nogen rolle.`}],d4=[{accent:`emerald`,title:`Landbrug og praksis`,text:`Vant til at ting bare skal virke i en travl hverdag uden dikkedarer.`},{accent:`amber`,title:`Detail og kundekontakt`,text:`Erfaring fra butiksgulvet med, hvad rigtige kunder faktisk spørger efter.`},{accent:`cobalt`,title:`Web bygget fra bunden`,text:`Hurtige hjemmesider og enkle danske admin-paneler uden tunge systemer.`}],f4=[{id:`short`,label:`Kort sagt`,headline:`Ordentligt håndværk uden bureausnak.`,body:`Jeg ser en hjemmeside som et arbejdsredskab, ikke et dyrt pynteprojekt. Når man ved, hvor travlt der er på gulvet eller i stalden, har man nul tålmodighed med langsomme systemer og smart konsulentsnak. Du får ren besked og en hjemmeside, der bare virker.`,points:[{title:`Praktisk arbejdsgang`,text:`Kun de sider og knapper du rent faktisk bruger i hverdagen.`},{title:`Direkte kontakt`,text:`Du snakker direkte med mig fra første mail til færdig side.`},{title:`Fuldt ejerskab`,text:`Fast pris på skrift, dit eget domæne og ingen låste abonnementer.`}],chips:[`Direkte kontakt`,`Fast pris`,`Let at rette selv`]},{id:`tech`,label:`Lidt mere nørdet`,headline:`Ren kode uden tunge lag eller låsning.`,body:`Jeg bygger primært i semantisk HTML, CSS og Vanilla JS med Vite som build-værktøj. Det giver fuld kontrol over ydeevne, tilgængelighed og vedligeholdelse uden at skulle slæbe på et tungt framework eller 30 plugins, der går i stykker ved næste opdatering.`,points:[{title:`Hurtig frontend`,text:`HTML, CSS, Vanilla JS og Tailwind v4 samlet i et let Vite-build.`},{title:`Letvægts-backend`,text:`Firebase Auth/Firestore og Cloudinary til live data og billeder.`},{title:`Ingen plugin-gæld`,text:`Ingen skjulte tema-afhængigheder, bare ren kode som også en anden udvikler nemt kan bygge videre på.`}],chips:[`HTML / CSS / Vanilla JS`,`Vite & Tailwind v4`,`Firebase & Cloudinary`]}];function p4(e,t){if(!e)return``;if(e.type===`reel`&&Array.isArray(e.slides)&&e.slides.length>0){let n=e.slides,r=n.map((e,t)=>`
        <img
          src="${$(e.src)}"
          alt="${$(e.alt||``)}"
          data-slide-index="${t}"
          data-active="${t===0}"
          loading="${t===0?`eager`:`lazy`}"
          decoding="async"
          class="showcase-slide h-full w-full object-cover object-top"
        />
      `).join(``),i=n.map((e,n)=>`
        <button
          type="button"
          data-action="select-slide"
          data-showcase-id="${$(t)}"
          data-slide-index="${n}"
          data-slide-label="${$(e.label||`Skærm ${n+1}`)}"
          data-active="${n===0}"
          aria-pressed="${n===0}"
          class="manual-slide-btn"
        >
          ${String(n+1).padStart(2,`0`)} · ${$(e.label||`Skærm ${n+1}`)}
        </button>
      `).join(``);return`
      <div
        data-showcase="${$(t)}"
        data-slide-count="${n.length}"
        data-current-slide="0"
        class="select-none"
      >
        <div class="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-band)]">
          ${r}
        </div>

        <div class="flex items-center justify-between gap-3 bg-[var(--bg-surface)] px-3.5 py-2.5 sm:px-5 sm:py-3">
          <div class="mobile-subtab-rail" role="group" aria-label="Skift mellem skærmbilleder">
            ${i}
          </div>
          <span data-showcase-counter class="hidden shrink-0 text-[11px] font-medium tabular-nums text-[var(--ink-muted)] md:inline">01 / ${String(n.length).padStart(2,`0`)}</span>
        </div>
      </div>
    `}return e.src?`
    <div class="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-band)]">
      <img
        src="${$(e.src)}"
        alt="${$(e.alt||``)}"
        loading="lazy"
        decoding="async"
        class="h-full w-full object-cover object-top"
      />
    </div>
  `:``}function m4(e,t){let n=Array.isArray(e.beats)?e.beats:[],r=n[t]||n[0];return e.beforeImage&&e.afterImage&&t===0?`
      <div
        data-before-after-mount="true"
        data-before-src="${$(e.beforeImage)}"
        data-after-src="${$(e.afterImage)}"
        data-project-title="${$(e.title)}"
      >
        <div class="relative aspect-[16/10] w-full overflow-hidden bg-[var(--bg-band)]">
          <img
            src="${$(e.afterImage)}"
            alt="${$(e.afterImageAlt||e.title)}"
            loading="eager"
            decoding="async"
            class="h-full w-full object-cover object-top"
          />
        </div>
      </div>
    `:`
    <div>
      ${p4(r?.media||(e.image?{type:`image`,src:e.image,alt:e.afterImageAlt||e.title}:null),`project-${e.id}-beat-${t}`)}
    </div>
  `}function h4(e,t){let n=(Array.isArray(e.views)?e.views:[]).flatMap(e=>Array.isArray(e.slides)&&e.slides.length>0?e.slides:[e]),r=Math.max(0,Math.min(n.length-1,t||0)),i=n[r]||{src:e.image,alt:e.title,label:e.title},a=n.map((t,n)=>`
      <button
        type="button"
        data-action="select-project-view"
        data-project-id="${$(e.id)}"
        data-view-index="${n}"
        data-active="${n===r}"
        aria-pressed="${n===r}"
        class="manual-slide-btn"
      >
        ${String(n+1).padStart(2,`0`)} · ${$(t.label||`Visning ${n+1}`)}
      </button>
    `).join(``);return`
    <div class="select-none">
      <div class="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-band)]">
        <img
          src="${$(i.src)}"
          alt="${$(i.alt||e.title)}"
          loading="eager"
          decoding="async"
          class="h-full w-full object-cover object-top"
        />
      </div>

      <div class="flex items-center justify-between gap-3 bg-[var(--bg-surface)] px-3.5 py-2.5 sm:px-5 sm:py-3">
        <div class="mobile-subtab-rail" role="group" aria-label="Skift mellem visninger på ${$(e.title)}">
          ${a}
        </div>
        <span class="hidden shrink-0 text-[11px] font-medium tabular-nums text-[var(--ink-muted)] md:inline">
          ${String(r+1).padStart(2,`0`)} / ${String(n.length).padStart(2,`0`)}
        </span>
      </div>
    </div>
  `}function g4(e){return e.beforeImage&&e.afterImage?`data-module-slot="project-preview" data-before-after="true" data-before-src="${$(e.beforeImage)}" data-after-src="${$(e.afterImage)}"`:`data-module-slot="project-preview"`}function _4(e,t){let n=Array.isArray(e.beats)?e.beats:[],r=n[t]||n[0],i=n.map((n,r)=>{let i=r===t,a=[`Før`,`Ny side`,`Admin`][r]||n.title;return`
        <button
          type="button"
          data-action="select-beat"
          data-beat-index="${r}"
          data-mobile-beat-tab="${r}"
          data-project-id="${$(e.id)}"
          data-active="${i}"
          aria-pressed="${i}"
          class="mobile-beat-tab"
        >
          ${$(n.step)} ${$(a)}
        </button>
      `}).join(``),a=n.map((n,r)=>{let i=r===t;return`
        <article
          data-story-beat="${r}"
          data-project-id="${$(e.id)}"
          data-active="${i}"
          class="story-beat flex flex-col"
        >
          <button
            type="button"
            data-action="select-beat"
            data-project-id="${$(e.id)}"
            data-beat-index="${r}"
            aria-pressed="${i}"
            class="flex h-full w-full cursor-pointer flex-col justify-between p-4 text-left sm:p-5"
          >
            <div>
              <span class="text-xs font-semibold tabular-nums text-[var(--accent)]">${$(n.step)}</span>
              <h4 class="mt-1.5 text-[15px] font-bold tracking-[-0.015em] text-[var(--ink-primary)]">
                ${$(n.title)}
              </h4>
              <p class="mt-1 text-xs leading-snug text-[var(--ink-secondary)]">
                ${$(n.teaser||n.text)}
              </p>
            </div>

            <div class="mt-3 flex items-center justify-between border-t border-[var(--border-subtle)] pt-2 text-[11px] font-medium">
              <span class="beat-cue-inactive">
                <span>Vis trin</span>
                <span aria-hidden="true">&rarr;</span>
              </span>
              <span class="beat-cue-active">
                <span>Valgt visning</span>
              </span>
            </div>
          </button>
        </article>
      `}).join(``);return`
    <section
      id="${$(e.id)}"
      data-scroll-chapter="project-case"
      data-project-id="${$(e.id)}"
      class="py-6 sm:py-8 lg:py-10"
    >
      <div class="mx-auto max-w-6xl px-5 sm:px-8">
        <div class="work-case-card p-5 sm:p-8 lg:p-9">
          <div class="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p class="text-xs font-semibold text-[var(--accent)]">
                ${$(e.number)} · ${$(e.label)} · ${$(e.year)}
              </p>
              <h3 class="heading-agency mt-1.5 text-2xl text-[var(--ink-primary)] sm:text-3xl lg:text-[2.25rem]">
                ${$(e.title)}
              </h3>
            </div>

            <div class="text-left text-xs text-[var(--ink-muted)] sm:text-right">
              <div>${$(e.category||e.label)}</div>
              <div class="mt-0.5 font-medium text-[var(--ink-secondary)]">${$(e.status)}</div>
            </div>
          </div>

          <p class="mt-3.5 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            ${$(e.headline)}
          </p>

          <div class="mt-6">
            <div
              id="project-stage-${$(e.id)}"
              data-project-stage="${$(e.id)}"
              ${g4(e)}
              class="work-stage-frame overflow-hidden"
            >
              ${m4(e,t)}
            </div>

            <!-- Mobil (< 768px): Kompakt enkelt-rækkes 3-trins skifter + aktiv beskrivelse -->
            <div class="mt-3 md:hidden">
              <div class="grid grid-cols-3 gap-1 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-band)] p-1" role="group" aria-label="Skift mellem projekttrin">
                ${i}
              </div>
              <p
                data-mobile-beat-desc="${$(e.id)}"
                class="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]"
              >
                ${$(r?.teaser||r?.text||``)}
              </p>
            </div>

            <!-- Desktop (>= 768px): 3-kolonne trin-kort -->
            <div class="mt-4 hidden gap-3 md:grid md:grid-cols-3">
              ${a}
            </div>

            <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
              <p class="text-xs text-[var(--ink-muted)]">
                ${$(e.role)}
              </p>

              <div class="flex flex-wrap gap-2.5">
                ${e.links?.live?`
                    <a
                      href="${$(e.links.live)}"
                      target="_blank"
                      rel="noreferrer"
                      class="btn-primary px-4 py-2.5 text-[13px]"
                    >
                      ${$(e.links.liveLabel||`Besøg side`)} &nearr;
                    </a>
                  `:``}
                <button
                  type="button"
                  data-action="open-process"
                  data-project-id="${$(e.id)}"
                  class="btn-secondary px-4 py-2.5 text-[13px]"
                >
                  Læs processen
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `}function e3(e,t){return`
    <section
      id="${$(e.id)}"
      data-scroll-chapter="project-case"
      data-project-id="${$(e.id)}"
      class="py-6 sm:py-8 lg:py-10"
    >
      <div class="mx-auto max-w-6xl px-5 sm:px-8">
        <div class="work-case-card p-5 sm:p-8 lg:p-9">
          <div class="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p class="text-xs font-semibold text-[var(--accent)]">
                ${$(e.number)} · ${$(e.label)} · ${$(e.year)}
              </p>
              <h3 class="heading-agency mt-1.5 text-2xl text-[var(--ink-primary)] sm:text-3xl lg:text-[2.25rem]">
                ${$(e.title)}
              </h3>
            </div>

            <div class="text-left text-xs text-[var(--ink-muted)] sm:text-right">
              <div>Type</div>
              <div class="mt-0.5 font-medium text-[var(--ink-secondary)]">${$(e.category)}</div>
            </div>
          </div>

          <p class="mt-3.5 max-w-3xl text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-base">
            ${$(e.headline)}
          </p>

          <div class="mt-6">
            <div
              id="project-stage-${$(e.id)}"
              data-project-stage="${$(e.id)}"
              ${g4(e)}
              class="work-stage-frame overflow-hidden"
            >
              ${h4(e,t)}
            </div>

            <div class="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-5">
              <p class="text-xs text-[var(--ink-muted)]">
                ${$(e.role)}
              </p>

              <div class="flex shrink-0 flex-wrap gap-2.5">
                ${e.links?.live?`
                    <a
                      href="${$(e.links.live)}"
                      target="_blank"
                      rel="noreferrer"
                      class="btn-primary px-4 py-2.5 text-[13px]"
                    >
                      ${$(e.links.liveLabel||`Prøv live-demo`)} &nearr;
                    </a>
                  `:``}
                <button
                  type="button"
                  data-action="open-process"
                  data-project-id="${$(e.id)}"
                  class="btn-secondary px-4 py-2.5 text-[13px]"
                >
                  Læs processen
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  `}function t3(){let e=d4.map((e,t)=>`
      <div class="pt-4 sm:pt-0">
        <div class="text-xs font-semibold tabular-nums text-[var(--ink-muted)]">${String(t+1).padStart(2,`0`)}</div>
        <div class="mt-1 text-sm font-bold text-[var(--ink-primary)]">${$(e.title)}</div>
        <p class="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
          ${$(e.text)}
        </p>
      </div>
    `).join(``),t=f4.map((e,t)=>`
      <button
        type="button"
        role="tab"
        id="about-tab-${$(e.id)}"
        aria-selected="${t===0}"
        aria-controls="about-panel-${$(e.id)}"
        tabindex="${t===0?`0`:`-1`}"
        data-action="select-about-tab"
        data-about-tab="${$(e.id)}"
        data-active="${t===0}"
        class="about-underline-tab pb-2.5 text-sm font-semibold"
      >
        ${$(e.label)}
      </button>
    `).join(``),n=f4.map((e,t)=>`
      <div
        id="about-panel-${$(e.id)}"
        role="tabpanel"
        aria-labelledby="about-tab-${$(e.id)}"
        data-about-panel="${$(e.id)}"
        class="about-tab-panel pt-5 ${t===0?``:`hidden`}"
      >
        <h3 class="text-lg font-bold tracking-[-0.02em] text-[var(--ink-primary)]">
          ${$(e.headline)}
        </h3>
        <p class="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
          ${$(e.body)}
        </p>
        ${Array.isArray(e.points)&&e.points.length>0?`<dl class="mt-5 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
                ${e.points.map(e=>`
                    <div class="grid gap-1 py-3 sm:grid-cols-12 sm:gap-4">
                      <dt class="text-xs font-semibold text-[var(--ink-primary)] sm:col-span-4">${$(e.title)}</dt>
                      <dd class="text-xs leading-relaxed text-[var(--ink-secondary)] sm:col-span-8">${$(e.text)}</dd>
                    </div>
                  `).join(``)}
              </dl>`:``}
      </div>
    `).join(``);return`
    <section
      id="om-mig"
      data-scroll-chapter="about"
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-base)]"
    >
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div class="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <!-- Venstre: Rent, statisk 4:5 portræt -->
          <div class="lg:col-span-5">
            <figure
              data-module-slot="about-portrait"
              class="relative aspect-[4/5] w-full max-w-xs overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-band)] sm:max-w-sm lg:max-w-md"
            >
              <img
                src="${$(a4.portrait)}"
                alt="Portræt af ${$(a4.name)}, freelance webudvikler"
                loading="lazy"
                decoding="async"
                class="h-full w-full object-cover object-top"
              />
            </figure>
          </div>

          <!-- Højre: Åben redaktionel kolonne uden bokse og pills -->
          <div class="lg:col-span-7">
            <p class="text-xs font-semibold text-[var(--accent)]">
              Om mig
            </p>
            <h2 class="heading-agency mt-2 text-2xl text-[var(--ink-primary)] sm:text-3xl lg:text-[2.25rem]">
              Rødder i praksis, ikke et webbureau.
            </h2>

            <!-- 3-kolonne baggrund delt af 1px linjer -->
            <div class="mt-7 grid gap-4 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] py-5 sm:grid-cols-3 sm:gap-6 sm:divide-y-0">
              ${e}
            </div>

            <!-- Underline-tab toggle (Kort sagt / Lidt mere nørdet) -->
            <div class="mt-7" data-about-switcher>
              <div
                role="tablist"
                aria-label="Vælg beskrivelse i Om mig"
                class="flex items-center gap-6 border-b border-[var(--border-subtle)]"
              >
                ${t}
              </div>

              ${n}
            </div>
          </div>
        </div>
      </div>
    </section>
  `}function n3(){return`
    <section
      id="faq"
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-base)]"
    >
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20">
        <div class="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <div class="lg:col-span-4">
            <p class="text-xs font-semibold text-[var(--accent)]">
              Ofte stillede spørgsmål
            </p>
            <h2 class="heading-agency mt-2 text-2xl text-[var(--ink-primary)] sm:text-3xl">
              Spørgsmål om pris, tid og ejerskab.
            </h2>
            <p class="mt-3 text-sm leading-relaxed text-[var(--ink-secondary)]">
              De spørgsmål jeg oftest får, før vi går i gang.
            </p>
          </div>

          <div class="border-t border-[var(--border-subtle)] lg:col-span-8">
            ${u4.map(e=>`
      <div class="faq-item border-b border-[var(--border-subtle)]" data-faq-item="${$(e.id)}" data-open="false">
        <button
          type="button"
          data-action="toggle-faq"
          data-faq-id="${$(e.id)}"
          aria-expanded="false"
          aria-controls="faq-panel-${$(e.id)}"
          class="flex min-h-[58px] w-full items-center justify-between gap-4 py-4 text-left"
        >
          <span class="text-[15px] font-semibold text-[var(--ink-primary)] sm:text-base">
            ${$(e.question)}
          </span>
          <span class="faq-icon inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--border-strong)] text-[var(--ink-secondary)]" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round">
              <path d="M8 3.25v9.5M3.25 8h9.5" />
            </svg>
          </span>
        </button>
        <div
          id="faq-panel-${$(e.id)}"
          class="faq-panel-wrap"
        >
          <div class="overflow-hidden">
            <p class="pb-5 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
              ${$(e.answer)}
            </p>
          </div>
        </div>
      </div>
    `).join(``)}
          </div>
        </div>
      </div>
    </section>
  `}function r3(e,t){let n=t.filter(e=>e.featured!==!1),r=n.map(t=>Array.isArray(t.beats)&&t.beats.length>0?_4(t,e.beatByProject[t.id]||0):e3(t,e.viewByProject[t.id]||0)).join(``);return`
    <main>
      
    <section
      id="top"
      data-scroll-chapter="opening"
      class="bg-[var(--bg-base)]"
    >
      <div class="mx-auto max-w-6xl px-5 pt-7 pb-5 sm:px-8 sm:pt-9 sm:pb-6 lg:pt-9 lg:pb-7">
        <div class="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-12">
          <!-- Venstre: Stram, venstrestillet Hero -->
          <div class="lg:col-span-8">
            <h1
              data-hero-enter
              class="hero-sentence-headline max-w-3xl text-[clamp(2rem,4.1vw,3.35rem)] font-bold tracking-[-0.03em] text-[var(--ink-primary)]"
            >
              Gennemførte hjemmesider du selv kan opdatere.
            </h1>

            <p
              data-hero-enter
              class="mt-4 max-w-2xl text-[15px] leading-relaxed text-[var(--ink-secondary)] sm:text-[17px]"
            >
              Jeg bygger hurtige, troværdige hjemmesider til små virksomheder, tilpasset din forretning frem for en tung færdigskabelon. Du får dit eget danske admin-panel, så du selv kan rette priser, billeder og tekst uden faste bureau-abonnementer.
            </p>

            <div
              data-hero-enter
              class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3"
            >
              <a
                href="#arbejde"
                data-action="scroll-to"
                data-target="arbejde"
                class="btn-primary px-5 py-2.5 text-[14px]"
              >
                Se projekter &darr;
              </a>
              <a
                href="#kontakt"
                data-action="scroll-to"
                data-target="kontakt"
                class="text-[14px] font-medium text-[var(--ink-primary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
              >
                Skriv en besked
              </a>
            </div>
          </div>

          <!-- Højre: Rolig 4-rækkes faktakolonne flugtet med toppen -->
          <dl
            data-hero-enter
            class="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] lg:col-span-4 lg:mt-1"
          >
            <div class="flex items-baseline justify-between gap-4 py-2.5 text-sm">
              <dt class="text-[var(--ink-muted)]">Fokus</dt>
              <dd class="text-right font-medium text-[var(--ink-primary)]">Små virksomheder</dd>
            </div>
            <div class="flex items-baseline justify-between gap-4 py-2.5 text-sm">
              <dt class="text-[var(--ink-muted)]">Leverance</dt>
              <dd class="text-right font-medium text-[var(--ink-primary)]">Hjemmeside og eget panel</dd>
            </div>
            <div class="flex items-baseline justify-between gap-4 py-2.5 text-sm">
              <dt class="text-[var(--ink-muted)]">Område</dt>
              <dd class="text-right font-medium text-[var(--ink-primary)]">Hele Danmark</dd>
            </div>
            <div class="flex items-baseline justify-between gap-4 py-2.5 text-sm">
              <dt class="text-[var(--ink-muted)]">Svar på mail</dt>
              <dd class="text-right font-medium text-[var(--ink-primary)]">Typisk samme dag</dd>
            </div>
          </dl>
        </div>
      </div>
    </section>
  
      <div id="arbejde" data-module-slot="work-stack" class="border-t border-[var(--border-subtle)] bg-[var(--bg-band)]/55 pt-8 pb-8 sm:pt-10 sm:pb-10">
        <div class="mx-auto flex max-w-6xl flex-col gap-3 px-5 pb-2 sm:flex-row sm:items-end sm:justify-between sm:px-8 sm:pb-3">
          <div>
            <p class="text-xs font-semibold text-[var(--accent)]">
              Udvalgte projekter
            </p>
            <h2 class="heading-agency mt-1 text-2xl text-[var(--ink-primary)] sm:text-3xl">
              En kundeside og en live-demo.
            </h2>
          </div>
          <nav aria-label="Hop mellem projekter" class="flex flex-wrap gap-2">
            ${n.map((e,t)=>`
      <a
        href="#${$(e.id)}"
        data-action="scroll-to"
        data-target="${$(e.id)}"
        data-work-jump="${$(e.id)}"
        data-active="${t===0}"
        class="work-jump-pill inline-flex min-h-[38px] items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors"
      >
        <span class="text-[11px] font-semibold tabular-nums text-[var(--accent)]">${$(e.number)}</span>
        <span>${$(e.title)}</span>
      </a>
    `).join(``)}
          </nav>
        </div>
        ${r}
      </div>
      
    <section
      id="ydelser"
      data-scroll-chapter="services"
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-base)]"
    >
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div class="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <!-- Fastlåst venstre kolonne -->
          <div class="lg:sticky lg:top-[104px] lg:col-span-4 lg:self-start">
            <p class="text-xs font-semibold text-[var(--accent)]">
              Ydelser
            </p>
            <h2 class="heading-agency mt-2 text-2xl text-[var(--ink-primary)] sm:text-3xl lg:text-[2.15rem]">
              Hvad jeg bygger, og hvad jeg dropper.
            </h2>
            <p class="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
              Jeg arbejder alene uden sælgere, projektledere og dyr kontorhusleje. Derfor snakker du direkte med mig og får en fast pris på skrift uden binding.
            </p>
            <div class="mt-6">
              <a
                href="#kontakt"
                data-action="scroll-to"
                data-target="kontakt"
                class="btn-primary px-5 py-2.5 text-[13px]"
              >
                Fortæl hvad du bøvler med &rarr;
              </a>
            </div>
          </div>

          <!-- Åben redaktionel liste med 1px linjer -->
          <div class="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)] lg:col-span-8">
            ${c4.map(e=>`
      <article class="grid gap-3 py-6 sm:grid-cols-12 sm:gap-6 sm:py-7">
        <div class="sm:col-span-2">
          <span class="text-xs font-semibold tabular-nums text-[var(--ink-muted)]">${$(e.num)}</span>
        </div>
        <div class="sm:col-span-10">
          <h3 class="text-lg font-bold tracking-[-0.02em] text-[var(--ink-primary)] sm:text-xl">
            ${$(e.title)}
          </h3>
          <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
            ${$(e.description)}
          </p>
          ${e.highlight?`<p class="mt-2.5 text-[13px] leading-relaxed text-[var(--ink-secondary)]">${$(e.highlight)}</p>`:``}
        </div>
      </article>
    `).join(``)}
          </div>
        </div>
      </div>
    </section>
  
      
    <section
      id="tilgang"
      data-scroll-chapter="craft"
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-band)]"
    >
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div class="max-w-3xl">
          <p class="text-xs font-semibold text-[var(--accent)]">
            Sådan arbejder jeg
          </p>
          <h2 class="heading-agency mt-2 text-2xl text-[var(--ink-primary)] sm:text-3xl lg:text-[2.25rem]">
            Fra første snak til færdig side.
          </h2>
        </div>

        <!-- Del A: Statisk 4-kolonne oversigt med 1px linjer -->
        <div class="mt-10 grid gap-6 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:divide-x lg:divide-[var(--border-subtle)]">
          ${l4.map(e=>`
      <div class="flex flex-col pt-5 lg:pt-0">
        <div class="flex items-baseline justify-between gap-2 text-xs">
          <span class="font-semibold tabular-nums text-[var(--accent)]">${$(e.num)}</span>
          <span class="text-[var(--ink-muted)]">${$(e.timeframe)}</span>
        </div>
        <h3 class="mt-2.5 text-base font-bold tracking-[-0.015em] text-[var(--ink-primary)]">
          ${$(e.tabLabel)}
        </h3>
        <p class="mt-2 text-sm leading-relaxed text-[var(--ink-secondary)]">
          ${$(e.shortText||e.text)}
        </p>
      </div>
    `).join(``)}
        </div>

        <!-- Del B: Eneste interaktive proces-bevis (live dansk CMS split-screen demo) -->
        <div class="mt-12 overflow-hidden rounded-[10px] border border-[var(--border-subtle)] bg-[#FFFFFF] shadow-[0_2px_14px_rgba(21,22,24,0.04)]">
          <div class="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-5 py-4 sm:px-7">
            <div>
              <span class="text-xs font-semibold text-[var(--accent)]">03 · Eget panel</span>
              <h3 class="mt-0.5 text-base font-bold text-[var(--ink-primary)]">
                Prøv hvordan et dansk admin-panel opdaterer forsiden
              </h3>
            </div>
            <span
              data-demo-status-feedback
              aria-live="polite"
              class="rounded-full border border-[#166534]/30 bg-[#166534]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[#166534] opacity-0 transition-opacity duration-200"
            >
              Opdateret
            </span>
          </div>

          <div class="grid divide-y divide-[var(--border-subtle)] md:grid-cols-2 md:divide-x md:divide-y-0">
            <!-- Venstre: Redigering -->
            <div class="p-5 sm:p-7">
              <div class="text-xs font-semibold text-[var(--ink-muted)]">
                Dit admin-panel
              </div>

              <label for="wb-cms-input" class="mt-4 block text-xs font-semibold text-[var(--ink-secondary)]">
                Dagens besked på forsiden
              </label>
              <input
                id="wb-cms-input"
                type="text"
                maxlength="40"
                value="Stalddørssalg lørdag kl. 10-14"
                data-cms-headline-input
                class="ws-input mt-1.5"
              />

              <button
                type="button"
                data-action="toggle-demo-status"
                aria-pressed="false"
                class="demo-status-switch mt-4 flex min-h-[46px] w-full items-center justify-between gap-3 rounded-[7px] border border-[var(--border-strong)] bg-[var(--bg-base)] px-3.5 py-2 text-left transition-colors hover:border-[#166534]"
              >
                <span class="min-w-0">
                  <span class="block text-[11px] text-[var(--ink-muted)]">Status</span>
                  <span class="mt-0.5 flex items-center gap-1.5 text-xs font-bold text-[var(--ink-primary)]">
                    <span data-demo-status-dot class="inline-block h-2 w-2 rounded-full bg-[#166534]"></span>
                    <span data-demo-status-text>Åben</span>
                  </span>
                </span>
                <span class="demo-switch-track" aria-hidden="true">
                  <span class="demo-switch-thumb"></span>
                </span>
              </button>
            </div>

            <!-- Højre: Mini-butiksforside der opdaterer live -->
            <div class="flex flex-col justify-center bg-[var(--bg-band)]/60 p-4 sm:p-6">
              <div class="overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-base)] shadow-[0_2px_10px_rgba(21,22,24,0.05)]">
                <!-- Mini-site header -->
                <div class="flex items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[#FFFFFF] px-3.5 py-2.5 sm:px-4">
                  <span class="text-xs font-bold tracking-[-0.015em] text-[var(--ink-primary)]">
                    Skovbryn Gårdbutik
                  </span>
                  <div class="flex items-center gap-3 text-[11px] font-medium text-[var(--ink-muted)]">
                    <span>Gårdbutik</span>
                    <span class="hidden sm:inline">Kødkasser</span>
                    <span>Kontakt</span>
                  </div>
                </div>

                <!-- Varmt papir-hero/opslagsbånd -->
                <div class="p-4 sm:p-5">
                  <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-[11px] font-medium text-[var(--ink-muted)]">
                      Aktuelt på gården
                    </span>
                    <span
                      data-cms-live-badge
                      data-sold-out="false"
                      class="wb-live-badge inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-[11px] font-semibold"
                    >
                      <span class="wb-live-badge-dot h-1.5 w-1.5 rounded-full"></span>
                      <span data-cms-live-badge-text>Åben i dag</span>
                    </span>
                  </div>

                  <p
                    data-cms-live-headline
                    class="mt-2.5 text-lg font-bold leading-snug tracking-[-0.02em] text-[var(--ink-primary)] sm:text-xl"
                  >
                    Stalddørssalg lørdag kl. 10-14
                  </p>

                  <p class="mt-2 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    Afhentning direkte ved stalden. Ingen forudbetaling på hjemmesiden.
                  </p>

                  <div class="mt-4 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3 text-[11px] text-[var(--ink-muted)]">
                    <span>Sæsonvarer og krogmodnet oksekød</span>
                    <span class="font-medium text-[var(--accent)]">Se udvalg &rarr;</span>
                  </div>
                </div>
              </div>
              <p class="mt-2.5 text-[11px] text-[var(--ink-muted)]">
                Skriv i feltet eller skift status til venstre. Ændringerne vises på forsiden med det samme.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  
      ${t3()}
      ${n3()}
      ${function(){let e=i4.email,t=a4.socials.map(e=>`
      <a
        href="${$(e.url)}"
        target="_blank"
        rel="noreferrer"
        class="inline-flex items-center gap-1 text-sm font-medium text-[var(--ink-secondary)] underline decoration-[var(--border-strong)] underline-offset-4 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
      >
        <span>${$(e.label)}</span>
        <span aria-hidden="true">&nearr;</span>
      </a>
    `).join(``);return`
    <section
      id="kontakt"
      data-scroll-chapter="contact"
      class="border-t border-[var(--border-subtle)] bg-[var(--bg-band)]"
    >
      <div class="mx-auto max-w-6xl px-5 py-16 sm:px-8 sm:py-20 lg:py-24">
        <div class="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
          <!-- Venstre: Åben redaktionel kontaktkolonne (intet ydre kort) -->
          <div class="lg:col-span-5">
            <p class="text-xs font-semibold text-[var(--accent)]">
              Kontakt
            </p>
            <h2 class="heading-agency mt-2 text-3xl text-[var(--ink-primary)] sm:text-4xl">
              Skal vi se på din hjemmeside?
            </h2>
            <p class="mt-4 text-sm leading-relaxed text-[var(--ink-secondary)] sm:text-[15px]">
              Skriv helt uformelt, hvad du går og overvejer eller bøvler med. Det behøver hverken være en færdig plan eller et langt oplæg. Jeg hjælper virksomheder i hele Danmark og vender hurtigt tilbage med et ærligt svar.
            </p>

            <dl class="mt-7 divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
              <div class="py-4">
                <dt class="text-xs text-[var(--ink-muted)]">E-mail</dt>
                <dd class="mt-1.5 flex flex-wrap items-center justify-between gap-3">
                  <a
                    href="mailto:${$(e)}"
                    class="text-sm font-semibold text-[var(--ink-primary)] transition-colors hover:text-[var(--accent)] sm:text-base"
                  >
                    ${$(e)}
                  </a>
                  <button
                    type="button"
                    data-action="copy-email"
                    class="ui-control-radius inline-flex min-h-[34px] cursor-pointer items-center gap-1.5 border border-[var(--border-strong)] bg-[#FFFFFF] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  >
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <rect x="9" y="9" width="13" height="13" rx="2" ry="2" />
                      <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1" />
                    </svg>
                    <span>Kopiér e-mail</span>
                  </button>
                </dd>
              </div>
              <div class="py-4">
                <dt class="text-xs text-[var(--ink-muted)]">Navn</dt>
                <dd class="mt-1.5 text-sm font-medium text-[var(--ink-primary)]">
                  ${$(a4.name)}
                </dd>
              </div>
            </dl>

            <div class="mt-6 flex flex-wrap items-center gap-x-6 gap-y-2">
              ${t}
            </div>
          </div>

          <!-- Højre: Én ren #FFFFFF formular-container -->
          <div class="lg:col-span-7">
            <form
              id="contact-form"
              novalidate
              class="ui-card-radius flex w-full flex-col border border-[var(--border-subtle)] bg-[#FFFFFF] p-6 sm:p-8"
            >
              <div class="mb-5 flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border-subtle)] pb-4">
                <span class="text-xs font-semibold text-[var(--ink-primary)]">Send en hurtig besked</span>
                <span class="text-xs text-[var(--ink-muted)]">Svar inden for 24 timer</span>
              </div>

              <div class="flex flex-col gap-4">
                <div class="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      for="contact-name"
                      class="mb-1.5 block text-xs font-semibold text-[var(--ink-secondary)]"
                    >
                      Navn
                    </label>
                    <input
                      id="contact-name"
                      name="name"
                      type="text"
                      required
                      autocomplete="name"
                      placeholder="Dit navn"
                      class="ws-input"
                    />
                  </div>

                  <div>
                    <label
                      for="contact-reply"
                      class="mb-1.5 block text-xs font-semibold text-[var(--ink-secondary)]"
                    >
                      E-mail eller telefon
                    </label>
                    <input
                      id="contact-reply"
                      name="contact"
                      type="text"
                      required
                      placeholder="din@mail.dk eller tlf. nr."
                      class="ws-input"
                    />
                  </div>
                </div>

                <div>
                  <label
                    for="contact-message"
                    class="mb-1.5 block text-xs font-semibold text-[var(--ink-secondary)]"
                  >
                    Kort om opgaven
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows="4"
                    required
                    placeholder="Fortæl kort hvad du har brug for hjælp til, eller indsæt et link til din nuværende side."
                    class="ws-input min-h-[120px] resize-y"
                  ></textarea>
                </div>

                <div class="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between">
                  <button
                    type="submit"
                    data-contact-submit
                    class="btn-primary px-5 py-3 text-[13px]"
                  >
                    Send besked &rarr;
                  </button>
                  <p class="text-xs text-[var(--ink-muted)]">
                    Ingen binding og intet nyhedsbrev.
                  </p>
                </div>

                <div
                  id="contact-feedback"
                  role="status"
                  aria-live="polite"
                  class="ui-control-radius hidden border px-4 py-3 text-sm"
                ></div>
              </div>
            </form>
          </div>
        </div>
      </div>

      <!-- Rolig bundlinje -->
      <footer class="border-t border-[var(--border-subtle)] bg-[var(--bg-base)]">
        <div class="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6 text-xs text-[var(--ink-muted)] sm:px-8">
          <span>&copy; 2026 ${$(a4.name)}</span>
          <a
            href="#top"
            data-action="scroll-to"
            data-target="top"
            class="font-medium text-[var(--ink-secondary)] transition-colors hover:text-[var(--ink-primary)]"
          >
            Til toppen &uarr;
          </a>
        </div>
      </footer>
    </section>
  `}()}
    </main>
  `}function i3(e){return!Array.isArray(e)||e.length===0?``:`
    <div class="grid gap-4 sm:grid-cols-3">
      ${e.map(e=>`
          <figure class="overflow-hidden rounded-[8px] border border-[var(--border-subtle)] bg-[#FFFFFF]">
            <div class="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-band)]">
              <img
                src="${$(e.src)}"
                alt="${$(e.alt||e.label||``)}"
                loading="eager"
                decoding="async"
                class="h-full w-full object-cover object-top"
              />
              <span class="absolute top-2 left-2 rounded-[5px] border border-[var(--border-subtle)] bg-[#FFFFFF] px-2 py-0.5 text-[10px] font-semibold text-[var(--ink-primary)]">
                ${$(e.label||``)}
              </span>
            </div>
            <figcaption class="px-3 py-2.5 text-[12px] leading-snug text-[var(--ink-secondary)]">
              ${$(e.caption||``)}
            </figcaption>
          </figure>
        `).join(``)}
    </div>
  `}function a3(e){return!Array.isArray(e)||e.length===0?``:`
    <ul class="mt-3 space-y-2">
      ${e.map(e=>`
          <li class="flex items-start gap-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
            <span class="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true"></span>
            <span>${$(e)}</span>
          </li>
        `).join(``)}
    </ul>
  `}function o3(e){var t;if(!e||!e.process)return``;let{process:n}=e;return`
    <div
      id="process-modal"
      role="dialog"
      aria-modal="true"
      aria-labelledby="process-modal-title"
      class="process-modal-backdrop fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-5"
    >
      <button
        type="button"
        data-action="close-process"
        aria-label="Luk procesvisning"
        class="fixed inset-0 cursor-default"
      ></button>

      <div
        data-lenis-prevent
        class="process-modal-panel relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-hidden border border-[var(--border-subtle)] bg-[#FFFFFF]"
      >
        <!-- Solid sticky modal-top -->
        <div class="flex shrink-0 items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-[#FFFFFF] px-5 py-4 sm:px-7 sm:py-5">
          <div>
            <div class="flex flex-wrap items-center gap-2.5 text-xs">
              <span class="font-semibold text-[var(--accent)]">
                Case-gennemgang · ${$(e.number)}
              </span>
              <span class="text-[var(--ink-muted)]">
                ${$(e.role)}
              </span>
            </div>
            <h2
              id="process-modal-title"
              class="heading-agency mt-1 text-xl text-[var(--ink-primary)] sm:text-2xl"
            >
              ${$(e.title)}
            </h2>
            <p class="mt-1.5 max-w-2xl text-sm leading-relaxed text-[var(--ink-secondary)]">
              ${$(n.intro)}
            </p>
          </div>

          <button
            type="button"
            data-action="close-process"
            aria-label="Luk case-gennemgang"
            class="ui-control-radius inline-flex min-h-[38px] shrink-0 items-center border border-[var(--border-strong)] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
          >
            Luk
          </button>
        </div>

        <!-- Solid scrollbart indhold -->
        <div
          data-lenis-prevent
          class="process-modal-scroll flex-1 overflow-y-auto overscroll-contain bg-[#FFFFFF] px-5 py-6 sm:px-7"
        >
          <!-- Klikbare screenshots (PhotoSwipe lightbox) -->
          ${i3(n.gallery)}

          <div class="mt-7 divide-y divide-[var(--border-subtle)] border-t border-[var(--border-subtle)]">
            <!-- 01 Udgangspunktet -->
            <section class="py-5">
              <h3 class="text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                <span class="mr-2 font-semibold tabular-nums text-[var(--ink-muted)]">01</span>
                Udgangspunktet
              </h3>
              ${a3(n.challenges)}
            </section>

            <!-- 02 Design og opbygning -->
            <section class="py-5">
              <h3 class="text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                <span class="mr-2 font-semibold tabular-nums text-[var(--ink-muted)]">02</span>
                Design og opbygning
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                ${$(n.designNote||n.decisions?.[0]||``)}
              </p>
              ${a3(n.decisions)}
            </section>

            <!-- 03 Sådan fungerer løsningen -->
            <section class="py-5">
              <h3 class="text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                <span class="mr-2 font-semibold tabular-nums text-[var(--ink-muted)]">03</span>
                Sådan fungerer løsningen
              </h3>
              ${t=n.architecture,!Array.isArray(t)||t.length===0?``:`
    <dl class="mt-3 grid gap-4 border-t border-[var(--border-subtle)] pt-3 sm:grid-cols-3">
      ${t.map(e=>`
          <div>
            <dt class="text-xs font-semibold text-[var(--ink-primary)]">${$(e.title)}</dt>
            <dd class="mt-1 text-xs leading-relaxed text-[var(--ink-secondary)]">${$(e.detail)}</dd>
          </div>
        `).join(``)}
    </dl>
  `}
            </section>

            <!-- 04 Resultatet -->
            <section class="pt-5 pb-1">
              <h3 class="text-sm font-bold text-[var(--ink-primary)] sm:text-base">
                <span class="mr-2 font-semibold tabular-nums text-[var(--ink-muted)]">04</span>
                Resultatet
              </h3>
              <p class="mt-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                ${$(n.outcome)}
              </p>
            </section>
          </div>
        </div>

        <!-- Solid sticky bundbjælke -->
        <div class="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[#FFFFFF] px-5 py-3.5 sm:px-7">
          <button
            type="button"
            data-action="close-process"
            class="btn-secondary px-4 py-2 text-[13px]"
          >
            Luk
          </button>
          ${e.links?.live?`
              <a
                href="${$(e.links.live)}"
                target="_blank"
                rel="noreferrer"
                class="btn-primary px-5 py-2.5 text-[13px]"
              >
                ${$(e.links.liveLabel||`Besøg side`)} &nearr;
              </a>
            `:``}
        </div>
      </div>
    </div>
  `}var s3=`1.3.32`;function c3(e,t,n){return Math.max(e,Math.min(t,n))}function l3(e,t,n,r){return function(e,t,n){return(1-n)*e+n*t}(e,t,1-Math.exp(-n*r))}function u3(e,t){return(e%t+t)%t}var d3=.05,f3=class{isRunning=!1;value=0;from=0;to=0;currentTime=0;lerp;duration;easing;onUpdate;advance(e){if(!this.isRunning)return;let t=!1;if(this.duration&&this.easing){this.currentTime+=e;let n=c3(0,this.currentTime/this.duration,1);t=n>=1;let r=t?1:this.easing(n);this.value=this.from+(this.to-this.from)*r}else this.lerp?(this.value=l3(this.value,this.to,this.lerp*60,e),Math.abs(this.to-this.value)<d3&&(this.value=this.to,t=!0)):(this.value=this.to,t=!0);t&&this.stop(),this.onUpdate?.(this.value,t)}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n,duration:r,easing:i,onStart:a,onUpdate:o}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=r,this.easing=i,this.currentTime=0,this.isRunning=!0,a?.(),this.onUpdate=o}};function p3(e,t){let n;return function(...r){clearTimeout(n),n=setTimeout(()=>{n=void 0,e.apply(this,r)},t)}}var m3=class{wrapper;content;width=0;height=0;scrollHeight=0;scrollWidth=0;debouncedResize;wrapperResizeObserver;contentResizeObserver;constructor(e,t,{autoResize:n=!0,debounce:r=250}={}){this.wrapper=e,this.content=t,n&&(this.debouncedResize=p3(this.resize,r),this.wrapper instanceof Window?window.addEventListener(`resize`,this.debouncedResize):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),this.wrapper===window&&this.debouncedResize&&window.removeEventListener(`resize`,this.debouncedResize)}resize=()=>{this.onWrapperResize(),this.onContentResize()};onWrapperResize=()=>{this.wrapper instanceof Window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)};onContentResize=()=>{this.wrapper instanceof Window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)};get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},h3=class{events={};emit(e,...t){let n=this.events[e]||[];for(let e=0,r=n.length;e<r;e++)n[e]?.(...t)}on(e,t){return this.events[e]?this.events[e].push(t):this.events[e]=[t],()=>{this.events[e]=this.events[e]?.filter(e=>t!==e)}}off(e,t){this.events[e]=this.events[e]?.filter(e=>t!==e)}destroy(){this.events={}}},g3=40,_3=.875,e6=new Set([`button`,`checkbox`,`image`,`reset`,`submit`]);function t6(e,t){return e instanceof HTMLElement?e.matches(`button, summary`)||e instanceof HTMLInputElement&&e6.has(e.type)?t===` `:e.isContentEditable||e.matches(`input, textarea, select, video, audio, embed, object`)||e.localName.includes(`-`)&&!e.shadowRoot:!1}function n6({key:e,shiftKey:t},n,r,i){if(t&&e!==` `)return;let a=n*_3;if(e===`ArrowUp`)return{deltaX:0,deltaY:-40};if(e===`ArrowDown`)return{deltaX:0,deltaY:g3};if(e===`ArrowLeft`)return{deltaX:-40,deltaY:0};if(e===`ArrowRight`)return{deltaX:g3,deltaY:0};if(e===`PageUp`)return{deltaX:0,deltaY:-a};if(e===`PageDown`)return{deltaX:0,deltaY:a};if(e===` `)return{deltaX:0,deltaY:t?-a:a};if(e===`Home`)return{deltaX:0,deltaY:-r};if(e===`End`)return{deltaX:0,deltaY:i-r}}var r6=100/6,i6={passive:!1};function a6(e,t){return e===1?r6:e===2?t:1}var o6=class{element;options;touchStart={x:0,y:0};lastDelta={x:0,y:0};window={width:0,height:0};emitter=new h3;constructor(e,t={wheelMultiplier:1,touchMultiplier:1}){this.element=e,this.options=t,window.addEventListener(`resize`,this.onWindowResize),this.onWindowResize(),this.element.addEventListener(`wheel`,this.onWheel,i6),this.element.addEventListener(`touchstart`,this.onTouchStart,i6),this.element.addEventListener(`touchmove`,this.onTouchMove,i6),this.element.addEventListener(`touchend`,this.onTouchEnd,i6)}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener(`resize`,this.onWindowResize),this.element.removeEventListener(`wheel`,this.onWheel,i6),this.element.removeEventListener(`touchstart`,this.onTouchStart,i6),this.element.removeEventListener(`touchmove`,this.onTouchMove,i6),this.element.removeEventListener(`touchend`,this.onTouchEnd,i6)}onTouchStart=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit(`scroll`,{deltaX:0,deltaY:0,event:e})};onTouchMove=e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e,r=-(t-this.touchStart.x)*this.options.touchMultiplier,i=-(n-this.touchStart.y)*this.options.touchMultiplier;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:r,y:i},this.emitter.emit(`scroll`,{deltaX:r,deltaY:i,event:e})};onTouchEnd=e=>{this.emitter.emit(`scroll`,{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})};onWheel=e=>{let{deltaMode:t}=e,{deltaX:n,deltaY:r}=e,i=a6(t,this.window.width),a=a6(t,this.window.height);n*=i,r*=a,n*=this.options.wheelMultiplier,r*=this.options.wheelMultiplier,this.emitter.emit(`scroll`,{deltaX:n,deltaY:r,event:e})};onWindowResize=()=>{this.window={width:window.innerWidth,height:window.innerHeight}}},s6=e=>Math.min(1,1.001-2**(-10*e)),c6=new WeakMap,l6=class e{_isScrolling=!1;_isStopped=!1;_isLocked=!1;_isManuallyLocked=!1;_preventNextNativeScrollEvent=!1;_resetVelocityTimeout=null;_rafId=null;_isDraggingSelection=!1;_pressedNode=null;nestedInstances=new Set;_nestedSweepFrame=0;_adopter=null;reducedMotionMediaQuery=window.matchMedia(`(prefers-reduced-motion: reduce)`);isTouching;isIos;time=0;userData={};lastVelocity=0;velocity=0;direction=0;options;targetScroll;animatedScroll;animate=new f3;emitter=new h3;dimensions;virtualScroll;static get(e){return c6.get(e)}constructor({wrapper:e=window,content:t=document.documentElement,eventsTarget:n=e,smoothWheel:r=!0,syncTouch:i=!1,syncTouchLerp:a=.075,touchInertiaExponent:o=1.7,duration:s,easing:c,lerp:l=.1,infinite:u=!1,orientation:d=`vertical`,gestureOrientation:f=d===`horizontal`?`both`:`vertical`,touchMultiplier:p=1,wheelMultiplier:m=1,autoResize:h=!0,prevent:g,virtualScroll:_,overscroll:v=!0,autoRaf:y=!1,anchors:b=!1,autoToggle:x=!1,allowNestedScroll:S=!1,__experimental__naiveDimensions:C=!1,naiveDimensions:w=C,stopInertiaOnNavigate:T=!1,respectReducedMotion:E=!0,smoothKeyboard:D=!1}={}){window.lenisVersion=s3,window.lenis||(window.lenis={}),window.lenis.version=s3,d===`horizontal`&&(window.lenis.horizontal=!0),i===!0&&(window.lenis.touch=!0),this.isIos=/(iPad|iPhone|iPod)/g.test(navigator.userAgent),e&&e!==document.documentElement||(e=window),typeof s==`number`&&typeof c!=`function`?c=s6:typeof c==`function`&&typeof s!=`number`&&(s=1),this.options={wrapper:e,content:t,eventsTarget:n,smoothWheel:r,syncTouch:i,syncTouchLerp:a,touchInertiaExponent:o,duration:s,easing:c,lerp:l,infinite:u,gestureOrientation:f,orientation:d,touchMultiplier:p,wheelMultiplier:m,autoResize:h,prevent:g,virtualScroll:_,overscroll:v,autoRaf:y,anchors:b,autoToggle:x,allowNestedScroll:S,naiveDimensions:w,stopInertiaOnNavigate:T,respectReducedMotion:E,smoothKeyboard:D},this.dimensions=new m3(e,t,{autoResize:h}),this.updateClassName(),this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.addEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.addEventListener(`click`,this.onClick),this.options.wrapper.addEventListener(`pointerdown`,this.onPointerDown),this.virtualScroll=new o6(n,{touchMultiplier:p,wheelMultiplier:m}),this.virtualScroll.on(`scroll`,this.onVirtualScroll),this.options.smoothKeyboard&&(window.addEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keydown`,this.onKeyDownCapture,{capture:!0}),window.addEventListener(`pointerdown`,this.onPress,{capture:!0})),this.options.autoToggle&&(this.checkOverflow(),this.rootElement.addEventListener(`transitionend`,this.onTransitionEnd)),c6.set(this.rootElement,this)}destroy(){for(let e of this.nestedInstances)e.destroy();this.nestedInstances.clear(),c6.get(this.rootElement)===this&&c6.delete(this.rootElement),this.emitter.destroy(),this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this.options.wrapper.removeEventListener(`scroll`,this.onNativeScroll),this.options.wrapper.removeEventListener(`scrollend`,this.onScrollEnd,{capture:!0}),this.options.wrapper.removeEventListener(`pointerdown`,this.onPointerDown),(this.options.anchors||this.options.stopInertiaOnNavigate)&&this.options.wrapper.removeEventListener(`click`,this.onClick),this.options.smoothKeyboard&&(window.removeEventListener(`keydown`,this.onKeyDown),window.removeEventListener(`keydown`,this.onKeyDownCapture,{capture:!0}),window.removeEventListener(`pointerdown`,this.onPress,{capture:!0})),this.options.autoToggle&&this.rootElement.removeEventListener(`transitionend`,this.onTransitionEnd),this.virtualScroll.destroy(),this.dimensions.destroy(),this.cleanUpClassName(),this._rafId&&cancelAnimationFrame(this._rafId)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}onScrollEnd=e=>{e instanceof CustomEvent||(this.isScrolling===`smooth`||this.isScrolling===!1)&&e.stopPropagation()};dispatchScrollendEvent=()=>{this.options.wrapper.dispatchEvent(new CustomEvent(`scrollend`,{bubbles:this.options.wrapper===window,detail:{lenisScrollEnd:!0}}))};get overflow(){let e=this.isHorizontal?`overflow-x`:`overflow-y`;return getComputedStyle(this.rootElement)[e]}checkOverflow(){[`hidden`,`clip`].includes(this.overflow)?this.internalStop():this.internalStart()}onTransitionEnd=e=>{e.propertyName?.includes(`overflow`)&&e.target===this.rootElement&&this.checkOverflow()};setScroll(e){this.isHorizontal?this.options.wrapper.scrollTo({left:e,behavior:`instant`}):this.options.wrapper.scrollTo({top:e,behavior:`instant`})}onClick=e=>{let t=e.composedPath().flatMap(e=>{if(!(e instanceof HTMLAnchorElement&&e.href))return[];try{return[new URL(e.href)]}catch{return[]}}),n=new URL(window.location.href);if(this.options.anchors){let e=t.find(e=>n.host===e.host&&n.pathname===e.pathname&&e.hash);if(e){let t=typeof this.options.anchors==`object`&&this.options.anchors?this.options.anchors:void 0,{hash:n}=e,r=document.getElementById(n.slice(1))?n:n.replace(/(?:%[\da-f]{2})+/gi,e=>{try{return decodeURIComponent(e)}catch{return e}});this.scrollTo(r,t);return}}this.options.stopInertiaOnNavigate&&t.some(e=>n.host===e.host&&n.pathname!==e.pathname)&&this.internalReset()};onPointerDown=e=>{e.button===1&&this.internalReset()};onPress=e=>{e.target instanceof Node&&(this._pressedNode=new WeakRef(e.target))};onKeyDownCapture=()=>{window.removeEventListener(`keydown`,this.onKeyDown),window.addEventListener(`keydown`,this.onKeyDown)};onKeyDown=e=>{if(e.defaultPrevented||e.isComposing||e.ctrlKey||e.altKey||e.metaKey)return;let t=e.composedPath();if(t6(t[0],e.key))return;let n=this._pressedNode?.deref();if(t[0]===document.body&&n?.isConnected){t=[];for(let e=n;e;e=e.parentNode??e.host??null)t.push(e)}if(!t.includes(this.rootElement)||this.prefersReducedMotion)return;let r=n6(e,this.isHorizontal?this.dimensions.width:this.dimensions.height,this.options.infinite?u3(this.targetScroll,this.limit):this.targetScroll,this.limit);r&&this.onVirtualScroll({...r,event:e},t)};isTouchOnSelectionHandle(e){let t=window.getSelection();if(!t||t.isCollapsed||t.rangeCount===0)return!1;let n=e.targetTouches[0]??e.changedTouches[0];if(!n)return!1;let r=t.getRangeAt(0).getClientRects();if(r.length===0)return!1;let i=r[0],a=r[r.length-1],o=Math.hypot(n.clientX-i.left,n.clientY-i.top)<=40,s=Math.hypot(n.clientX-a.right,n.clientY-a.bottom)<=40;return o||s}onVirtualScroll=(e,t=e.event.composedPath())=>{if(typeof this.options.virtualScroll==`function`&&this.options.virtualScroll(e)===!1)return;let{deltaX:n,deltaY:r,event:i}=e;if(this.emitter.emit(`virtual-scroll`,{deltaX:n,deltaY:r,event:i}),i.ctrlKey||i.lenisStopPropagation)return;let a=i.type.includes(`touch`),o=i.type.includes(`wheel`),s=i.type===`keydown`;if(a&&this.isIos&&(i.type===`touchstart`&&(this._isDraggingSelection=this.isTouchOnSelectionHandle(i)),this._isDraggingSelection)){i.type===`touchend`&&(this._isDraggingSelection=!1);return}this.isTouching=i.type===`touchstart`||i.type===`touchmove`;let c=n===0&&r===0;if(this.options.syncTouch&&a&&i.type===`touchstart`&&c&&!this.isStopped&&!this.isLocked){this.internalReset();return}let l=this.options.gestureOrientation===`vertical`&&r===0||this.options.gestureOrientation===`horizontal`&&n===0,u=this.options.allowNestedScroll===`smooth`;if(c||l&&!u)return;let d=Math.abs(n)>=Math.abs(r)?`horizontal`:`vertical`;if(this._adopter&&d!==(this.isHorizontal?`horizontal`:`vertical`))return;let f=t.slice(0,t.indexOf(this.rootElement)),p=this.options.prevent,m=e=>typeof p==`function`&&p?.(e)||e.hasAttribute?.(`data-lenis-prevent`)||d===`vertical`&&e.hasAttribute?.(`data-lenis-prevent-vertical`)||d===`horizontal`&&e.hasAttribute?.(`data-lenis-prevent-horizontal`)||a&&e.hasAttribute?.(`data-lenis-prevent-touch`)||o&&e.hasAttribute?.(`data-lenis-prevent-wheel`)||s&&e.hasAttribute?.(`data-lenis-prevent-keyboard`),h=f.find(e=>e instanceof HTMLElement&&(m(e)||(this.options.allowNestedScroll||s)&&this.hasNestedScroll(e,{deltaX:n,deltaY:r})));if(h){u&&(o&&this.options.smoothWheel||a&&this.options.syncTouch)&&!f.slice(f.indexOf(h)).some(e=>e instanceof HTMLElement&&m(e))&&this.isNestedAdoptable(h)&&this.adoptNestedScroller(h,e);return}if(l)return;let g=this.options.syncTouch&&a||this.options.smoothWheel&&o||s,_=!g&&i.type===`touchmove`&&!i.cancelable;if(this.isStopped||this.isLocked&&!_){i.cancelable&&i.preventDefault();return}if(!g){this.isScrolling=`native`,this.isLocked=!1,this.animate.stop(),this.settleNativeScrollLater(),i.lenisStopPropagation=!0;return}let v=r;this.options.gestureOrientation===`both`?v=Math.abs(r)>Math.abs(n)?r:n:this.options.gestureOrientation===`horizontal`&&(v=n),(!this.options.overscroll||this.options.infinite||this.options.wrapper!==window&&this.limit>0&&(this.animatedScroll>0&&this.animatedScroll<this.limit||this.animatedScroll===0&&(this._adopter?v:r)>0||this.animatedScroll===this.limit&&(this._adopter?v:r)<0))&&(i.lenisStopPropagation=!0),i.cancelable&&i.preventDefault();let y=a&&this.options.syncTouch,b=a&&i.type===`touchend`;b&&(v=Math.sign(v)*Math.abs(this.velocity)**this.options.touchInertiaExponent),this.scrollTo(this.targetScroll+v,{programmatic:!1,...y?{lerp:b?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}})};resize(){this.sweepNestedInstances(),this.dimensions.resize(),this.animatedScroll=this.targetScroll=this.actualScroll,this.emit()}emit(){this.emitter.emit(`scroll`,this)}onNativeScroll=()=>{if(this._resetVelocityTimeout!==null&&(clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=null),this._preventNextNativeScrollEvent)this._preventNextNativeScrollEvent=!1;else if(this.isScrolling===!1||this.isScrolling===`native`){let e=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity,this.velocity=this.animatedScroll-e,this.direction=Math.sign(this.animatedScroll-e),this.isStopped||(this.isScrolling=`native`),this.emit(),this.settleNativeScrollLater()}};settleNativeScrollLater(){this._resetVelocityTimeout!==null&&clearTimeout(this._resetVelocityTimeout),this._resetVelocityTimeout=setTimeout(()=>{this._resetVelocityTimeout=null,this.isScrolling!==`smooth`&&(this.isScrolling!==!1||this.velocity!==0)&&(this.lastVelocity=this.velocity,this.velocity=0,this.isScrolling=!1,this.emit())},400)}internalReset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.lastVelocity=this.velocity=0,this.animate.stop()}reset(){this.internalReset(),this.emit()}start(){this.isStopped&&(this.options.autoToggle?this.rootElement.style.removeProperty(`overflow`):this.internalStart())}internalStart(){this.isStopped&&(this.internalReset(),this.isStopped=!1,this.emit())}stop(){this.isStopped||(this.options.autoToggle?this.rootElement.style.setProperty(`overflow`,`clip`):this.internalStop())}internalStop(){this.isStopped||(this.internalReset(),this.isStopped=!0,this.emit())}lock(){this._isManuallyLocked=!0,this.updateClassName()}unlock(){this._isManuallyLocked=!1,this._isLocked=!1,this.updateClassName()}raf=e=>{let t=this.time||e;if(this.time=e,this.animate.advance((e-t)*.001),this.nestedInstances.size>0){for(let n of this.nestedInstances)n.time=t,n.raf(e);++this._nestedSweepFrame>=60&&(this._nestedSweepFrame=0,this.sweepNestedInstances())}this.options.autoRaf&&(this._rafId=this.isAnimating?requestAnimationFrame(this.raf):null)};get isAnimating(){if(this.animate.isRunning)return!0;for(let e of this.nestedInstances)if(e.isAnimating)return!0;return!1}startRaf(){if(this._adopter)return this._adopter.startRaf();this.options.autoRaf&&this._rafId===null&&(this._rafId=requestAnimationFrame(e=>{this.time=e-1e3/60,this.raf(e)}))}scrollTo(e,{offset:t=0,immediate:n=!1,lock:r=!1,programmatic:i=!0,lerp:a=i?this.options.lerp:void 0,duration:o=i?this.options.duration:void 0,easing:s=i?this.options.easing:void 0,onStart:c,onComplete:l,force:u=!1,userData:d}={}){if(this.prefersReducedMotion&&(i?n=!0:(a=1,s=o=void 0)),(this.isStopped||this._isLocked)&&!u)return;let f=e,p=t;if(typeof f==`string`&&[`top`,`left`,`start`,`#`].includes(f))f=0;else if(typeof f==`string`&&[`bottom`,`right`,`end`].includes(f))f=this.limit;else{let e=null;if(typeof f==`string`?(e=f.startsWith(`#`)?document.getElementById(f.slice(1)):document.querySelector(f))||(f===`#top`?f=0:console.warn(`Lenis: Target not found`,f)):f instanceof Element&&(e=f),e){if(this.options.wrapper!==window){let e=this.rootElement.getBoundingClientRect();p-=this.isHorizontal?e.left:e.top}let t=e.getBoundingClientRect(),n=getComputedStyle(e),r=this.isHorizontal?Number.parseFloat(n.scrollMarginLeft):Number.parseFloat(n.scrollMarginTop),i=getComputedStyle(this.rootElement),a=this.isHorizontal?Number.parseFloat(i.scrollPaddingLeft):Number.parseFloat(i.scrollPaddingTop);f=(this.isHorizontal?t.left:t.top)+this.animatedScroll-(Number.isNaN(r)?0:r)-(Number.isNaN(a)?0:a)}}if(typeof f==`number`){if(f+=p,this.options.infinite){if(i){this.targetScroll=this.animatedScroll=this.scroll;let e=f-this.animatedScroll;e>this.limit/2?f-=this.limit:e<-this.limit/2&&(f+=this.limit)}}else f=c3(0,f,this.limit);f===this.targetScroll?(c?.(this),l?.(this)):(this.userData=d??{},n?(this.animatedScroll=this.targetScroll=f,this.setScroll(this.scroll),this.internalReset(),this.preventNextNativeScrollEvent(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()})):(i||(this.targetScroll=f),typeof o==`number`&&typeof s!=`function`?s=s6:typeof s==`function`&&typeof o!=`number`&&(o=1),this.animate.fromTo(this.animatedScroll,f,{duration:o,easing:s,lerp:a,onStart:()=>{r&&(this.isLocked=!0),this.isScrolling=`smooth`,c?.(this)},onUpdate:(e,t)=>{this.isScrolling=`smooth`,this.lastVelocity=this.velocity,this.velocity=e-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=e,this.setScroll(this.scroll),i&&(this.targetScroll=e),t||this.emit(),t&&(this.internalReset(),this.emit(),l?.(this),this.userData={},requestAnimationFrame(()=>{this.dispatchScrollendEvent()}),this.preventNextNativeScrollEvent())}}),this.startRaf()))}}preventNextNativeScrollEvent(){this._preventNextNativeScrollEvent=!0,requestAnimationFrame(()=>{this._preventNextNativeScrollEvent=!1})}sweepNestedInstances(){for(let e of this.nestedInstances)e.rootElement.isConnected||(this.nestedInstances.delete(e),e.destroy())}isNestedAdoptable(e){return!(c6.has(e)||e instanceof HTMLInputElement||e instanceof HTMLTextAreaElement||e instanceof HTMLSelectElement||e.isContentEditable)}adoptNestedScroller(t,n){let r=getComputedStyle(t),i=[`auto`,`overlay`,`scroll`].includes(r.overflowX)&&t.scrollWidth>t.clientWidth,a=[`auto`,`overlay`,`scroll`].includes(r.overflowY)&&t.scrollHeight>t.clientHeight,o=i&&!a?`horizontal`:`vertical`,s=window.lenis?.horizontal,c=new e({wrapper:t,content:t.firstElementChild??t,eventsTarget:t,orientation:o,gestureOrientation:o,smoothWheel:this.options.smoothWheel,syncTouch:this.options.syncTouch,syncTouchLerp:this.options.syncTouchLerp,touchInertiaExponent:this.options.touchInertiaExponent,duration:this.options.duration,easing:this.options.easing,lerp:this.options.lerp,touchMultiplier:this.options.touchMultiplier,wheelMultiplier:this.options.wheelMultiplier,autoResize:this.options.autoResize,prevent:this.options.prevent,overscroll:this.options.overscroll,allowNestedScroll:this.options.allowNestedScroll,naiveDimensions:this.options.naiveDimensions,respectReducedMotion:this.options.respectReducedMotion,smoothKeyboard:this.options.smoothKeyboard,infinite:!1,anchors:!1,autoToggle:!1,stopInertiaOnNavigate:!1,autoRaf:!1});c._adopter=this,window.lenis&&(window.lenis.horizontal=s),this.nestedInstances.add(c),n.event.type.includes(`touch`)&&(c.virtualScroll.touchStart.x=this.virtualScroll.touchStart.x,c.virtualScroll.touchStart.y=this.virtualScroll.touchStart.y,c.virtualScroll.lastDelta.x=this.virtualScroll.lastDelta.x,c.virtualScroll.lastDelta.y=this.virtualScroll.lastDelta.y),c.onVirtualScroll(n)}hasNestedScroll(e,{deltaX:t,deltaY:n}){let r=Date.now();e._lenis||={};let i=e._lenis,a,o,s,c,l,u,d,f,p,m;if(r-(i.time??0)>2e3){i.time=Date.now();let t=window.getComputedStyle(e);if(i.computedStyle=t,a=[`auto`,`overlay`,`scroll`].includes(t.overflowX),o=[`auto`,`overlay`,`scroll`].includes(t.overflowY),l=[`auto`].includes(t.overscrollBehaviorX),u=[`auto`].includes(t.overscrollBehaviorY),i.hasOverflowX=a,i.hasOverflowY=o,!(a||o))return!1;d=e.scrollWidth,f=e.scrollHeight,p=e.clientWidth,m=e.clientHeight,s=d>p,c=f>m,i.isScrollableX=s,i.isScrollableY=c,i.scrollWidth=d,i.scrollHeight=f,i.clientWidth=p,i.clientHeight=m,i.hasOverscrollBehaviorX=l,i.hasOverscrollBehaviorY=u}else s=i.isScrollableX,c=i.isScrollableY,a=i.hasOverflowX,o=i.hasOverflowY,d=i.scrollWidth,f=i.scrollHeight,p=i.clientWidth,m=i.clientHeight,l=i.hasOverscrollBehaviorX,u=i.hasOverscrollBehaviorY;if(!(a&&s||o&&c))return!1;let h=Math.abs(t)>=Math.abs(n)?`horizontal`:`vertical`,g,_,v,y,b,x;if(h===`horizontal`)g=Math.round(e.scrollLeft),_=d-p,v=t,y=a,b=s,x=l;else if(h===`vertical`)g=Math.round(e.scrollTop),_=f-m,v=n,y=o,b=c,x=u;else return!1;return!x&&(g>=_||g<=0)||(v>0?g<_:g>0)&&y&&b}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?`x`:`y`]}get isHorizontal(){return this.options.orientation===`horizontal`}get actualScroll(){let e=this.options.wrapper;return this.isHorizontal?e.scrollX??e.scrollLeft:e.scrollY??e.scrollTop}get scroll(){return this.options.infinite?u3(this.animatedScroll,this.limit):this.animatedScroll}get progress(){return this.limit===0?1:this.scroll/this.limit}get isScrolling(){return this._isScrolling}set isScrolling(e){this._isScrolling!==e&&(this._isScrolling=e,this.updateClassName())}get isStopped(){return this._isStopped}set isStopped(e){this._isStopped!==e&&(this._isStopped=e,this.updateClassName())}get isLocked(){return this._isLocked||this._isManuallyLocked}set isLocked(e){this._isLocked!==e&&(this._isLocked=e,this.updateClassName())}get isSmooth(){return this.isScrolling===`smooth`}get prefersReducedMotion(){return this.options.respectReducedMotion&&this.reducedMotionMediaQuery.matches}get className(){let e=`lenis`;return this.options.autoToggle&&(e+=` lenis-autoToggle`),this.isStopped&&(e+=` lenis-stopped`),this.isLocked&&(e+=` lenis-locked`),this.isScrolling&&(e+=` lenis-scrolling`),this.isScrolling===`smooth`&&(e+=` lenis-smooth`),e}updateClassName(){this.cleanUpClassName(),this.className.split(` `).forEach(e=>{this.rootElement.classList.add(e)})}cleanUpClassName(){for(let e of Array.from(this.rootElement.classList))(e===`lenis`||e.startsWith(`lenis-`))&&this.rootElement.classList.remove(e)}};ep.registerPlugin(Q);function u6(e){if(e.dataset.baBound===`true`)return;e.dataset.baBound=`true`;let t=e.querySelector(`.ba-viewport`),n=e.querySelector(`[data-ba-handle]`);if(!t||!n)return;let r=!1,i=50;function a(t){i=Math.max(0,Math.min(100,Math.round(t))),e.style.setProperty(`--ba-pos`,`${i}%`),e.dataset.percent=String(i),e.dataset.hideBefore=String(i<18),e.dataset.hideAfter=String(i>82),n.setAttribute(`aria-valuenow`,String(i))}function o(e){let n=t.getBoundingClientRect();n.width&&a((e-n.left)/n.width*100)}t.addEventListener(`pointerdown`,e=>{if(e.pointerType!==`mouse`||e.button===0){r=!0;try{t.setPointerCapture(e.pointerId)}catch{}o(e.clientX),n.focus({preventScroll:!0})}}),t.addEventListener(`pointermove`,e=>{r&&o(e.clientX)});let s=e=>{if(r){r=!1;try{t.hasPointerCapture?.(e.pointerId)&&t.releasePointerCapture(e.pointerId)}catch{}}};t.addEventListener(`pointerup`,s),t.addEventListener(`pointercancel`,s),n.addEventListener(`keydown`,e=>{let t=e.shiftKey?10:5;e.key===`ArrowLeft`?(e.preventDefault(),a(i-t)):e.key===`ArrowRight`?(e.preventDefault(),a(i+t)):e.key===`Home`?(e.preventDefault(),a(0)):e.key===`End`&&(e.preventDefault(),a(100))})}function d6(e,t,n){let r=document.createElement(t);return e&&(r.className=e),n&&n.appendChild(r),r}function f6(e,t,n){let r=`translate3d(${e}px,${t||0}px,0)`;return n!==void 0&&(r+=` scale3d(${n},${n},1)`),r}function p6(e,t,n){e.style.width=typeof t==`number`?`${t}px`:t,e.style.height=typeof n==`number`?`${n}px`:n}var m6={IDLE:`idle`,LOADING:`loading`,LOADED:`loaded`,ERROR:`error`};function h6(e){return`button`in e&&e.button===1||e.ctrlKey||e.metaKey||e.altKey||e.shiftKey}function g6(e,t,n=document){let r=[];if(e instanceof Element)r=[e];else if(e instanceof NodeList||Array.isArray(e))r=Array.from(e);else{let i=typeof e==`string`?e:t;i&&(r=Array.from(n.querySelectorAll(i)))}return r}function _6(e){return typeof e==`function`&&e.prototype&&e.prototype.goTo}function eb(){return!!(navigator.vendor&&navigator.vendor.match(/apple/i))}var tb=class{constructor(e,t){this.type=e,this.defaultPrevented=!1,t&&Object.assign(this,t)}preventDefault(){this.defaultPrevented=!0}},nb=class{constructor(){this._listeners={},this._filters={},this.pswp=void 0,this.options=void 0}addFilter(e,t,n=100){var r,i,a;this._filters[e]||(this._filters[e]=[]),(r=this._filters[e])==null||r.push({fn:t,priority:n}),(i=this._filters[e])==null||i.sort((e,t)=>e.priority-t.priority),(a=this.pswp)==null||a.addFilter(e,t,n)}removeFilter(e,t){this._filters[e]&&(this._filters[e]=this._filters[e].filter(e=>e.fn!==t)),this.pswp&&this.pswp.removeFilter(e,t)}applyFilters(e,...t){var n;return(n=this._filters[e])==null||n.forEach(e=>{t[0]=e.fn.apply(this,t)}),t[0]}on(e,t){var n,r;this._listeners[e]||(this._listeners[e]=[]),(n=this._listeners[e])==null||n.push(t),(r=this.pswp)==null||r.on(e,t)}off(e,t){var n;this._listeners[e]&&(this._listeners[e]=this._listeners[e].filter(e=>t!==e)),(n=this.pswp)==null||n.off(e,t)}dispatch(e,t){var n;if(this.pswp)return this.pswp.dispatch(e,t);let r=new tb(e,t);return(n=this._listeners[e])==null||n.forEach(e=>{e.call(this,r)}),r}},rb=class{constructor(e,t){if(this.element=d6(`pswp__img pswp__img--placeholder`,e?`img`:`div`,t),e){let t=this.element;t.decoding=`async`,t.alt=``,t.src=e,t.setAttribute(`role`,`presentation`)}this.element.setAttribute(`aria-hidden`,`true`)}setDisplayedSize(e,t){this.element&&(this.element.tagName===`IMG`?(p6(this.element,250,`auto`),this.element.style.transformOrigin=`0 0`,this.element.style.transform=f6(0,0,e/250)):p6(this.element,e,t))}destroy(){var e;(e=this.element)!=null&&e.parentNode&&this.element.remove(),this.element=null}},ib=class{constructor(e,t,n){this.instance=t,this.data=e,this.index=n,this.element=void 0,this.placeholder=void 0,this.slide=void 0,this.displayedImageWidth=0,this.displayedImageHeight=0,this.width=Number(this.data.w)||Number(this.data.width)||0,this.height=Number(this.data.h)||Number(this.data.height)||0,this.isAttached=!1,this.hasSlide=!1,this.isDecoding=!1,this.state=m6.IDLE,this.type=this.data.type?this.data.type:this.data.src?`image`:`html`,this.instance.dispatch(`contentInit`,{content:this})}removePlaceholder(){this.placeholder&&!this.keepPlaceholder()&&setTimeout(()=>{this.placeholder&&=(this.placeholder.destroy(),void 0)},1e3)}load(e,t){if(this.slide&&this.usePlaceholder()){if(this.placeholder){let e=this.placeholder.element;e&&!e.parentElement&&this.slide.container.prepend(e)}else{let e=this.instance.applyFilters(`placeholderSrc`,this.data.msrc&&this.slide.isFirstSlide?this.data.msrc:!1,this);this.placeholder=new rb(e,this.slide.container)}}this.element&&!t||this.instance.dispatch(`contentLoad`,{content:this,isLazy:e}).defaultPrevented||(this.isImageContent()?(this.element=d6(`pswp__img`,`img`),this.displayedImageWidth&&this.loadImage(e)):(this.element=d6(`pswp__content`,`div`),this.element.innerHTML=this.data.html||``),t&&this.slide&&this.slide.updateContentSize(!0))}loadImage(e){if(!this.isImageContent()||!this.element||this.instance.dispatch(`contentLoadImage`,{content:this,isLazy:e}).defaultPrevented)return;let t=this.element;this.updateSrcsetSizes(),this.data.srcset&&(t.srcset=this.data.srcset),t.src=this.data.src??``,t.alt=this.data.alt??``,this.state=m6.LOADING,t.complete?this.onLoaded():(t.onload=()=>{this.onLoaded()},t.onerror=()=>{this.onError()})}setSlide(e){this.slide=e,this.hasSlide=!0,this.instance=e.pswp}onLoaded(){this.state=m6.LOADED,this.slide&&this.element&&(this.instance.dispatch(`loadComplete`,{slide:this.slide,content:this}),this.slide.isActive&&this.slide.heavyAppended&&!this.element.parentNode&&(this.append(),this.slide.updateContentSize(!0)),this.state===m6.LOADED||this.state===m6.ERROR)&&this.removePlaceholder()}onError(){this.state=m6.ERROR,this.slide&&(this.displayError(),this.instance.dispatch(`loadComplete`,{slide:this.slide,isError:!0,content:this}),this.instance.dispatch(`loadError`,{slide:this.slide,content:this}))}isLoading(){return this.instance.applyFilters(`isContentLoading`,this.state===m6.LOADING,this)}isError(){return this.state===m6.ERROR}isImageContent(){return this.type===`image`}setDisplayedSize(e,t){if(this.element&&(this.placeholder&&this.placeholder.setDisplayedSize(e,t),!this.instance.dispatch(`contentResize`,{content:this,width:e,height:t}).defaultPrevented&&(p6(this.element,e,t),this.isImageContent()&&!this.isError()))){let n=!this.displayedImageWidth&&e;this.displayedImageWidth=e,this.displayedImageHeight=t,n?this.loadImage(!1):this.updateSrcsetSizes(),this.slide&&this.instance.dispatch(`imageSizeChange`,{slide:this.slide,width:e,height:t,content:this})}}isZoomable(){return this.instance.applyFilters(`isContentZoomable`,this.isImageContent()&&this.state!==m6.ERROR,this)}updateSrcsetSizes(){if(!this.isImageContent()||!this.element||!this.data.srcset)return;let e=this.element,t=this.instance.applyFilters(`srcsetSizesWidth`,this.displayedImageWidth,this);(!e.dataset.largestUsedSize||t>parseInt(e.dataset.largestUsedSize,10))&&(e.sizes=t+`px`,e.dataset.largestUsedSize=String(t))}usePlaceholder(){return this.instance.applyFilters(`useContentPlaceholder`,this.isImageContent(),this)}lazyLoad(){this.instance.dispatch(`contentLazyLoad`,{content:this}).defaultPrevented||this.load(!0)}keepPlaceholder(){return this.instance.applyFilters(`isKeepingPlaceholder`,this.isLoading(),this)}destroy(){this.hasSlide=!1,this.slide=void 0,this.instance.dispatch(`contentDestroy`,{content:this}).defaultPrevented||(this.remove(),this.placeholder&&=(this.placeholder.destroy(),void 0),this.isImageContent()&&this.element&&(this.element.onload=null,this.element.onerror=null,this.element=void 0))}displayError(){if(this.slide){let e=d6(`pswp__error-msg`,`div`);e.innerText=this.instance.options?.errorMsg??``,e=this.instance.applyFilters(`contentErrorElement`,e,this),this.element=d6(`pswp__content pswp__error-msg-container`,`div`),this.element.appendChild(e),this.slide.container.innerText=``,this.slide.container.appendChild(this.element),this.slide.updateContentSize(!0),this.removePlaceholder()}}append(){if(this.isAttached||!this.element)return;if(this.isAttached=!0,this.state===m6.ERROR){this.displayError();return}if(this.instance.dispatch(`contentAppend`,{content:this}).defaultPrevented)return;let e=`decode`in this.element;this.isImageContent()?e&&this.slide&&(!this.slide.isActive||eb())?(this.isDecoding=!0,this.element.decode().catch(()=>{}).finally(()=>{this.isDecoding=!1,this.appendImage()})):this.appendImage():this.slide&&!this.element.parentNode&&this.slide.container.appendChild(this.element)}activate(){!this.instance.dispatch(`contentActivate`,{content:this}).defaultPrevented&&this.slide&&(this.isImageContent()&&this.isDecoding&&!eb()?this.appendImage():this.isError()&&this.load(!1,!0),this.slide.holderElement&&this.slide.holderElement.setAttribute(`aria-hidden`,`false`))}deactivate(){this.instance.dispatch(`contentDeactivate`,{content:this}),this.slide&&this.slide.holderElement&&this.slide.holderElement.setAttribute(`aria-hidden`,`true`)}remove(){this.isAttached=!1,this.instance.dispatch(`contentRemove`,{content:this}).defaultPrevented||(this.element&&this.element.parentNode&&this.element.remove(),this.placeholder&&this.placeholder.element&&this.placeholder.element.remove())}appendImage(){this.isAttached&&(this.instance.dispatch(`contentAppendImage`,{content:this}).defaultPrevented||(this.slide&&this.element&&!this.element.parentNode&&this.slide.container.appendChild(this.element),(this.state===m6.LOADED||this.state===m6.ERROR)&&this.removePlaceholder()))}};function ab(e,t){if(e.getViewportSizeFn){let n=e.getViewportSizeFn(e,t);if(n)return n}return{x:document.documentElement.clientWidth,y:window.innerHeight}}function ob(e,t,n,r,i){let a=0;if(t.paddingFn)a=t.paddingFn(n,r,i)[e];else if(t.padding)a=t.padding[e];else{let n=`padding`+e[0].toUpperCase()+e.slice(1);t[n]&&(a=t[n])}return Number(a)||0}function sb(e,t,n,r){return{x:t.x-ob(`left`,e,t,n,r)-ob(`right`,e,t,n,r),y:t.y-ob(`top`,e,t,n,r)-ob(`bottom`,e,t,n,r)}}var cb=4e3,lb=class{constructor(e,t,n,r){this.pswp=r,this.options=e,this.itemData=t,this.index=n,this.panAreaSize=null,this.elementSize=null,this.fit=1,this.fill=1,this.vFill=1,this.initial=1,this.secondary=1,this.max=1,this.min=1}update(e,t,n){let r={x:e,y:t};this.elementSize=r,this.panAreaSize=n;let i=n.x/r.x,a=n.y/r.y;this.fit=Math.min(1,i<a?i:a),this.fill=Math.min(1,i>a?i:a),this.vFill=Math.min(1,a),this.initial=this._getInitial(),this.secondary=this._getSecondary(),this.max=Math.max(this.initial,this.secondary,this._getMax()),this.min=Math.min(this.fit,this.initial,this.secondary),this.pswp&&this.pswp.dispatch(`zoomLevelsUpdate`,{zoomLevels:this,slideData:this.itemData})}_parseZoomLevelOption(e){let t=e+`ZoomLevel`,n=this.options[t];if(n)return typeof n==`function`?n(this):n===`fill`?this.fill:n===`fit`?this.fit:Number(n)}_getSecondary(){let e=this._parseZoomLevelOption(`secondary`);return e||(e=Math.min(1,this.fit*3),this.elementSize&&e*this.elementSize.x>cb&&(e=cb/this.elementSize.x),e)}_getInitial(){return this._parseZoomLevelOption(`initial`)||this.fit}_getMax(){return this._parseZoomLevelOption(`max`)||Math.max(1,this.fit*4)}};function ub(e,t,n){let r=t.createContentFromData(e,n),i,{options:a}=t;if(a){i=new lb(a,e,-1);let o;o=t.pswp?t.pswp.viewportSize:ab(a,t);let s=sb(a,o,e,n);i.update(r.width,r.height,s)}return r.lazyLoad(),i&&r.setDisplayedSize(Math.ceil(r.width*i.initial),Math.ceil(r.height*i.initial)),r}function db(e,t){let n=t.getItemData(e);if(!t.dispatch(`lazyLoadSlide`,{index:e,itemData:n}).defaultPrevented)return ub(n,t,e)}var fb=class extends nb{getNumItems(){let e=0,t=this.options?.dataSource;t&&`length`in t?e=t.length:t&&`gallery`in t&&(t.items||=this._getGalleryDOMElements(t.gallery),t.items&&(e=t.items.length));let n=this.dispatch(`numItems`,{dataSource:t,numItems:e});return this.applyFilters(`numItems`,n.numItems,t)}createContentFromData(e,t){return new ib(e,this,t)}getItemData(e){let t=this.options?.dataSource,n={};Array.isArray(t)?n=t[e]:t&&`gallery`in t&&(t.items||=this._getGalleryDOMElements(t.gallery),n=t.items[e]);let r=n;r instanceof Element&&(r=this._domElementToItemData(r));let i=this.dispatch(`itemData`,{itemData:r||{},index:e});return this.applyFilters(`itemData`,i.itemData,e)}_getGalleryDOMElements(e){var t,n;return(t=this.options)!=null&&t.children||(n=this.options)!=null&&n.childSelector?g6(this.options.children,this.options.childSelector,e)||[]:[e]}_domElementToItemData(e){let t={element:e},n=e.tagName===`A`?e:e.querySelector(`a`);if(n){t.src=n.dataset.pswpSrc||n.href,n.dataset.pswpSrcset&&(t.srcset=n.dataset.pswpSrcset),t.width=n.dataset.pswpWidth?parseInt(n.dataset.pswpWidth,10):0,t.height=n.dataset.pswpHeight?parseInt(n.dataset.pswpHeight,10):0,t.w=t.width,t.h=t.height,n.dataset.pswpType&&(t.type=n.dataset.pswpType);let r=e.querySelector(`img`);r&&(t.msrc=r.currentSrc||r.src,t.alt=r.getAttribute(`alt`)??``),(n.dataset.pswpCropped||n.dataset.cropped)&&(t.thumbCropped=!0)}return this.applyFilters(`domItemData`,t,e,n)}lazyLoadData(e,t){return ub(e,this,t)}},pb=class extends fb{constructor(e){super(),this.options=e||{},this._uid=0,this.shouldOpen=!1,this._preloadedContent=void 0,this.onThumbnailsClick=this.onThumbnailsClick.bind(this)}init(){g6(this.options.gallery,this.options.gallerySelector).forEach(e=>{e.addEventListener(`click`,this.onThumbnailsClick,!1)})}onThumbnailsClick(e){if(h6(e)||window.pswp)return;let t={x:e.clientX,y:e.clientY};!t.x&&!t.y&&(t=null);let n=this.getClickedIndex(e);n=this.applyFilters(`clickedIndex`,n,e,this);let r={gallery:e.currentTarget};n>=0&&(e.preventDefault(),this.loadAndOpen(n,r,t))}getClickedIndex(e){if(this.options.getClickedIndexFn)return this.options.getClickedIndexFn.call(this,e);let t=e.target,n=g6(this.options.children,this.options.childSelector,e.currentTarget).findIndex(e=>e===t||e.contains(t));return n===-1?this.options.children||this.options.childSelector?-1:0:n}loadAndOpen(e,t,n){if(window.pswp||!this.options)return!1;if(!t&&this.options.gallery&&this.options.children){let e=g6(this.options.gallery);e[0]&&(t={gallery:e[0]})}return this.options.index=e,this.options.initialPointerPos=n,this.shouldOpen=!0,this.preload(e,t),!0}preload(e,t){let{options:n}=this;t&&(n.dataSource=t);let r=[],i=typeof n.pswpModule;if(_6(n.pswpModule))r.push(Promise.resolve(n.pswpModule));else if(i===`string`)throw Error(`pswpModule as string is no longer supported`);else if(i===`function`)r.push(n.pswpModule());else throw Error(`pswpModule is not valid`);typeof n.openPromise==`function`&&r.push(n.openPromise()),n.preloadFirstSlide!==!1&&e>=0&&(this._preloadedContent=db(e,this));let a=++this._uid;Promise.all(r).then(e=>{if(this.shouldOpen){let t=e[0];this._openPhotoswipe(t,a)}})}_openPhotoswipe(e,t){if(t!==this._uid&&this.shouldOpen||(this.shouldOpen=!1,window.pswp))return;let n=typeof e==`object`?new e.default(this.options):new e(this.options);this.pswp=n,window.pswp=n,Object.keys(this._listeners).forEach(e=>{var t;(t=this._listeners[e])==null||t.forEach(t=>{n.on(e,t)})}),Object.keys(this._filters).forEach(e=>{var t;(t=this._filters[e])==null||t.forEach(t=>{n.addFilter(e,t.fn,t.priority)})}),this._preloadedContent&&=(n.contentLoader.addToCache(this._preloadedContent),void 0),n.on(`destroy`,()=>{this.pswp=void 0,delete window.pswp}),n.init()}destroy(){var e;(e=this.pswp)==null||e.destroy(),this.shouldOpen=!1,this._listeners={},g6(this.options.gallery,this.options.gallerySelector).forEach(e=>{e.removeEventListener(`click`,this.onThumbnailsClick,!1)})}},mb=`modulepreload`,hb=function(e,t){return new URL(e,t).href},gb={},_b={},e8=function(e){return e.pathname.endsWith(`.css`)},t8=function(e,t,n){if(t in e)return e[t];let r=n();if(!r){e[t]=void 0;return}let i=r.then(()=>{e[t]=void 0},n=>{throw delete e[t],n});return e[t]=i,i},n8=function(e,t,n){let r=Promise.resolve();if(t&&t.length>0){let e,i=document.querySelector(`meta[property=csp-nonce]`),a=i?.nonce||i?.getAttribute(`nonce`);r=function(e){return Promise.all(e.map(e=>Promise.resolve(e).then(e=>({status:`fulfilled`,value:e}),e=>({status:`rejected`,reason:e}))))}(t.map(t=>{var r;t=hb(t,n);let i=(r=t,import.meta.resolve?new URL(import.meta.resolve(r)):new URL(r,import.meta.url)),o=e8(i);return t8(gb,i.href,()=>{if(e===void 0){e={all:new Set,styles:new Set};let t=document.getElementsByTagName(`link`);for(let n=t.length-1;n>=0;n--){let r=t[n];e.all.add(r.href),r.rel===`stylesheet`&&e.styles.add(r.href)}}let t=o?e.styles:e.all,n=o?_b[i.href]:void 0;if(!n&&t.has(i.href))return;let r=document.createElement(`link`);if(r.rel=o?`stylesheet`:mb,o||(r.as=`script`),r.crossOrigin=``,r.href=i.href,a&&r.setAttribute(`nonce`,a),n&&delete _b[i.href],n?.isConnected?n.replaceWith(r):document.head.appendChild(r),o)return new Promise((e,t)=>{let n=a=>{r.removeEventListener(`load`,n),r.removeEventListener(`error`,n),a.type===`error`?(_b[i.href]=r,t(Error(`Unable to preload CSS for ${i}`))):e(a)};r.addEventListener(`load`,n),r.addEventListener(`error`,n)})})}).filter(e=>e!==void 0))}function i(e){let t=new Event(`vite:preloadError`,{cancelable:!0});if(t.payload=e,window.dispatchEvent(t),!t.defaultPrevented)throw e}return r.then(t=>{for(let e of t||[])e.status===`rejected`&&i(e.reason);return e().catch(i)})},r8=1600,i8=1e3;function a8(e){if(!e)return{width:r8,height:i8};let t=e.naturalWidth||0,n=e.naturalHeight||0;return t>0&&n>0?{width:t,height:n}:{width:r8,height:i8}}ep.registerPlugin(Q);var o8=document.querySelector(`#app`);o8&&(function(e){let t=Array.isArray(r4)?r4:[],n=document.querySelector(`#modal-root`),r={mobileMenuOpen:!1,beatByProject:{},viewByProject:{},activeProcessProjectId:null},i=null,a=null,o=new Map;function s(t=e){t===e?(o.forEach(e=>e.destroy()),o.clear()):t.querySelectorAll(`[data-showcase]`).forEach(e=>{let t=e.dataset.showcase,n=o.get(t);n&&(n.destroy(),o.delete(t))})}function c(t=e){t.querySelectorAll(`[data-showcase]`).forEach(e=>{let t=e.dataset.showcase,n=Number(e.dataset.slideCount||0);if(!t||n<=1)return;let r=o.get(t);r&&(r.destroy(),o.delete(t));let i=0;o.set(t,{goTo:function(t){i=(t%n+n)%n,e.dataset.currentSlide=String(i),e.querySelectorAll(`img[data-slide-index]`).forEach(e=>{let t=Number(e.dataset.slideIndex);e.dataset.active=String(t===i)}),e.querySelectorAll(`button[data-action="select-slide"]`).forEach(e=>{let t=Number(e.dataset.slideIndex)===i;e.dataset.active=String(t),e.setAttribute(`aria-pressed`,String(t))});let r=e.querySelector(`button[data-action="select-slide"][data-slide-index="${i}"]`),a=e.querySelector(`[data-showcase-label]`),o=e.querySelector(`[data-showcase-counter]`);a&&r&&(a.textContent=r.dataset.slideLabel||r.textContent?.trim()||``),o&&(o.textContent=`${String(i+1).padStart(2,`0`)} / ${String(n).padStart(2,`0`)}`)},destroy(){}})})}function l(e=!0){let t=r.mobileMenuOpen||!!r.activeProcessProjectId;if(t&&i===null)i=window.scrollY,document.documentElement.style.overflow=`hidden`,document.body.style.overflow=`hidden`,document.body.style.position=`fixed`,document.body.style.top=`-${i}px`,document.body.style.left=`0`,document.body.style.right=`0`,document.body.style.width=`100%`;else if(!t&&i!==null){let t=i;i=null,document.documentElement.style.overflow=``,document.body.style.overflow=``,document.body.style.position=``,document.body.style.top=``,document.body.style.left=``,document.body.style.right=``,document.body.style.width=``,e&&window.scrollTo({top:t,behavior:`instant`})}}function u(t=!0){let n=e.querySelector(`#mobile-overlay`),i=e.querySelector(`[data-action="toggle-mobile-menu"]`);n&&(n.dataset.open=String(r.mobileMenuOpen),n.setAttribute(`aria-hidden`,String(!r.mobileMenuOpen)),r.mobileMenuOpen?n.removeAttribute(`inert`):n.setAttribute(`inert`,``)),i&&i.setAttribute(`aria-expanded`,String(r.mobileMenuOpen)),l(t)}function d(e=!0){if(!n)return;let i=t.find(e=>e.id===r.activeProcessProjectId);n.innerHTML=o3(i),l(e)}function f(n,i){let a=t.find(e=>e.id===n);if(!a||!Array.isArray(a.beats)||i<0||i>=a.beats.length||(r.beatByProject[n]||0)===i)return;r.beatByProject[n]=i,e.querySelectorAll(`[data-story-beat][data-project-id="${n}"]`).forEach(e=>{let t=Number(e.dataset.storyBeat)===i;e.dataset.active=String(t);let n=e.querySelector(`button[data-action="select-beat"]`);n&&n.setAttribute(`aria-pressed`,String(t))}),e.querySelectorAll(`[data-mobile-beat-tab][data-project-id="${n}"]`).forEach(e=>{let t=Number(e.dataset.mobileBeatTab)===i;e.dataset.active=String(t),e.setAttribute(`aria-pressed`,String(t))});let o=e.querySelector(`[data-mobile-beat-desc="${n}"]`);if(o){let e=a.beats[i];o.textContent=e?.teaser||e?.text||``}let l=e.querySelector(`[data-project-stage="${n}"]`);l&&(s(l),l.innerHTML=m4(a,i),c(l))}function p(n,i){let a=t.find(e=>e.id===n);if(!a||!Array.isArray(a.views))return;let o=a.views.flatMap(e=>Array.isArray(e.slides)&&e.slides.length>0?e.slides:[e]);if(i<0||i>=o.length||(r.viewByProject[n]||0)===i)return;r.viewByProject[n]=i;let l=e.querySelector(`[data-project-stage="${n}"]`);l&&(s(l),l.innerHTML=h4(a,i),c(l))}async function m(e){let t=i4.email,n=!1;try{navigator.clipboard?.writeText&&(await navigator.clipboard.writeText(t),n=!0)}catch{n=!1}if(!n){let e=document.createElement(`textarea`);e.value=t,e.setAttribute(`readonly`,``),e.style.position=`fixed`,e.style.opacity=`0`,document.body.appendChild(e),e.select();try{n=document.execCommand(`copy`)}catch{n=!1}document.body.removeChild(e)}a&&window.clearTimeout(a);let r=e.dataset.originalHtml||e.innerHTML;e.dataset.originalHtml||(e.dataset.originalHtml=r),n?(e.innerHTML=`
        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="#34D399" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M3 8.5l3.2 3.2L13 4.8" />
        </svg>
        <span style="color: #34D399;">Kopieret</span>
      `,e.style.borderColor=`rgba(52, 211, 153, 0.55)`):(e.textContent=t,e.style.borderColor=`var(--accent)`),e.style.color=`var(--ink-primary)`,a=window.setTimeout(()=>{document.body.contains(e)&&(e.innerHTML=e.dataset.originalHtml,e.style.borderColor=``,e.style.color=``)},2e3)}function h(e,t,n){e&&(e.classList.remove(`hidden`,`border-[var(--accent)]`,`bg-[var(--accent)]/10`,`text-[var(--ink-primary)]`,`border-red-500/60`,`bg-red-500/10`,`text-red-700`),t===`error`?e.classList.add(`border-red-500/60`,`bg-red-500/10`,`text-red-700`):e.classList.add(`border-[var(--accent)]`,`bg-[var(--accent)]/10`,`text-[var(--ink-primary)]`),e.textContent=n)}function g(){let t=e.querySelector(`[data-site-header]`);if(!t)return;let n=i===null?window.scrollY:i;t.dataset.scrolled=String(n>=40)}function _(e){let n=e.target.closest(`[data-action]`);if(!n)return;let i=n.dataset.action;if(i===`toggle-mobile-menu`)r.mobileMenuOpen=!r.mobileMenuOpen,r.activeProcessProjectId&&(r.activeProcessProjectId=null,d(!1)),u(!0);else if(i===`close-mobile-menu`)r.mobileMenuOpen&&(r.mobileMenuOpen=!1,u(!0));else if(i===`open-process`){let e=n.dataset.projectId;t.some(t=>t.id===e)&&(r.activeProcessProjectId=e,r.mobileMenuOpen&&(r.mobileMenuOpen=!1,u(!1)),d())}else if(i===`close-process`)r.activeProcessProjectId&&(r.activeProcessProjectId=null,d(!0));else if(i===`scroll-to`){let t=n.dataset.target;t&&document.getElementById(t)&&(e.preventDefault(),r.mobileMenuOpen&&(r.mobileMenuOpen=!1,u(!0)),document.getElementById(t)?.scrollIntoView({behavior:`smooth`,block:`start`}))}else if(i===`select-beat`){let e=n.dataset.projectId,t=Number(n.dataset.beatIndex);e&&!Number.isNaN(t)&&f(e,t)}else if(i===`select-project-view`){let e=n.dataset.projectId,t=Number(n.dataset.viewIndex);e&&!Number.isNaN(t)&&p(e,t)}else if(i===`select-slide`){let e=n.dataset.showcaseId,t=Number(n.dataset.slideIndex),r=e?o.get(e):null;r&&!Number.isNaN(t)&&r.goTo(t)}else i===`copy-email`&&m(n)}e.addEventListener(`click`,_),n?.addEventListener(`click`,_),e.addEventListener(`submit`,async function(e){let t=e.target.closest(`#contact-form`);if(!t)return;e.preventDefault();let n=t.querySelector(`#contact-feedback`),r=t.querySelector(`[data-contact-submit]`),i=new FormData(t),a=String(i.get(`name`)||``).trim(),o=String(i.get(`contact`)||``).trim(),s=String(i.get(`message`)||``).trim();if(!a||!o||!s){h(n,`error`,`Udfyld venligst både navn, e-mail/telefon og en kort beskrivelse af opgaven.`);return}if(!i4.formEndpoint){h(n,`success`,`Tak for beskeden, ${a}. Formularen er klar til opkobling ved lancering (se CONTACT_CONFIG i src/core/site.js). Indtil da kan du skrive direkte til ${i4.email}.`),t.reset();return}let c={name:a,contact:o,message:s};i4.web3FormsKey&&(c.access_key=i4.web3FormsKey,c.subject=`Ny henvendelse fra filipdamsgaard.dk`,c.from_name=a);try{r&&(r.disabled=!0);let e=await fetch(i4.formEndpoint,{method:`POST`,headers:{Accept:`application/json`,"Content-Type":`application/json`},body:JSON.stringify(c)}),i=await e.json().catch(()=>null);if(!e.ok||i&&i.success===!1)throw Error(`Request failed`);h(n,`success`,`Tak for din besked, ${a}. Jeg vender tilbage hurtigst muligt.`),t.reset()}catch{h(n,`error`,`Noget gik galt ved afsendelsen. Prøv igen, eller skriv direkte til ${i4.email}.`)}finally{r&&(r.disabled=!1)}}),window.addEventListener(`keydown`,function(e){e.key===`Escape`&&(r.activeProcessProjectId?(r.activeProcessProjectId=null,d(!0)):r.mobileMenuOpen&&(r.mobileMenuOpen=!1,u(!0)))}),window.addEventListener(`scroll`,g,{passive:!0}),window.addEventListener(`portfolio:select-project-stage`,function(e){let t=e.detail;if(!t||!t.projectId)return;let{projectId:n,stageKind:r,stageIndex:i,slideIndex:a}=t,s=Number(i),c=Number(a);if(r===`beat`&&!Number.isNaN(s)){f(n,s);let e=`project-${n}-beat-${s}`,t=o.get(e);t&&!Number.isNaN(c)&&t.goTo(c)}else if(r===`view`&&!Number.isNaN(s)){p(n,s);let e=`project-${n}-view-${s}`,t=o.get(e);t&&!Number.isNaN(c)&&t.goTo(c)}}),function(n=!0){s(e),e.innerHTML=`
      <div class="min-h-screen bg-[var(--bg-base)] text-[var(--ink-primary)]">
        ${s4(r)}
        ${r3(r,t)}
      </div>
    `,l(n),g(),c(e)}(),d(!1)}(o8),function(){if(typeof window>`u`)return null;let e=window.matchMedia(`(prefers-reduced-motion: reduce)`).matches,t=window.matchMedia(`(pointer: fine)`).matches;if(e||!t)return null;let n=new l6({duration:1.05,easing:e=>Math.min(1,1.001-2**(-10*e)),smoothWheel:!0,wheelMultiplier:.95});n.on(`scroll`,Q.update);let r=e=>{n.raf(e*1e3)};ep.ticker.add(r),ep.ticker.lagSmoothing(0);let i=!1;function a(){let e=document.querySelector(`#modal-root`),t=document.querySelector(`#mobile-overlay`),r=!!(t&&t.dataset.open===`true`),a=document.body.style.overflow===`hidden`,o=!!(e&&e.children.length>0)||r||a;o&&!i?(n.stop(),i=!0):!o&&i&&(n.start(),i=!1)}let o=document.querySelector(`#modal-root`),s=o?new MutationObserver(a):null;s&&o&&s.observe(o,{childList:!0});let c=new MutationObserver(a);c.observe(document.body,{attributes:!0,attributeFilter:[`style`]});function l(e){if(i)return;let t=e.target.closest(`a[data-action="scroll-to"]`);if(!t)return;let r=t.dataset.target,a=r?document.getElementById(r):null;if(!a)return;let o=document.querySelector(`#mobile-overlay`);o&&o.dataset.open===`true`||(e.preventDefault(),e.stopPropagation(),n.scrollTo(a,{offset:0}))}document.addEventListener(`click`,l,!0);function u(e){if(i)return;let t=e.detail?.top;typeof t==`number`&&!Number.isNaN(t)&&n.scrollTo(t)}return window.addEventListener(`portfolio:scroll-to-y`,u),window.__portfolioLenisActive=!0,window.__portfolioLenis=n,a(),{lenis:n,destroy(){document.removeEventListener(`click`,l,!0),window.removeEventListener(`portfolio:scroll-to-y`,u),window.__portfolioLenisActive=!1,window.__portfolioLenis===n&&delete window.__portfolioLenis,s?.disconnect(),c.disconnect(),ep.ticker.remove(r),n.destroy()}}}(),function(){if(typeof window>`u`||window.matchMedia(`(prefers-reduced-motion: reduce)`).matches)return;let e=document.querySelector(`#top`);if(!e)return;let t=Array.from(e.querySelectorAll(`[data-hero-enter]`));t.length&&ep.fromTo(t,{opacity:0,y:10},{opacity:1,y:0,duration:.45,stagger:.05,ease:`power2.out`,clearProps:`transform,opacity`})}(),function(){if(typeof window>`u`)return null;let e=null;function t(){let t=document.querySelector(`[data-demo-status-feedback]`);t&&(e&&window.clearTimeout(e),t.style.opacity=`1`,e=window.setTimeout(()=>{document.body.contains(t)&&(t.style.opacity=`0`)},1800))}function n(e){let n=e.target.closest(`[data-action="toggle-demo-status"]`);if(n){let e=n.getAttribute(`aria-pressed`)!==`true`;n.setAttribute(`aria-pressed`,String(e));let r=n.querySelector(`[data-demo-status-dot]`),i=n.querySelector(`[data-demo-status-text]`),a=document.querySelector(`[data-cms-live-badge]`),o=document.querySelector(`[data-cms-live-badge-text]`);i&&(i.textContent=e?`Udsolgt`:`Åben`),r&&(r.classList.toggle(`bg-[#166534]`,!e),r.classList.toggle(`bg-[var(--ink-muted)]`,e)),a&&(a.dataset.soldOut=String(e)),o&&(o.textContent=e?`Udsolgt`:`Åben i dag`),t();return}let r=e.target.closest(`[data-action="toggle-faq"]`);if(r){let e=r.dataset.faqId,t=e?document.querySelector(`[data-faq-item="${e}"]`):r.closest(`[data-faq-item]`);if(!t)return;let n=t.dataset.open!==`true`;n&&document.querySelectorAll(`[data-faq-item][data-open="true"]`).forEach(e=>{e!==t&&(e.dataset.open=`false`,e.querySelector(`[data-action="toggle-faq"]`)?.setAttribute(`aria-expanded`,`false`))}),t.dataset.open=String(n),r.setAttribute(`aria-expanded`,String(n)),window.setTimeout(()=>{Q.refresh()},280)}}function r(e){let n=e.target.closest(`[data-cms-headline-input]`);if(!n)return;let r=document.querySelector(`[data-cms-live-headline]`);r&&(r.textContent=n.value.trim()||`Skriv en kort besked...`),t()}return document.addEventListener(`click`,n),document.addEventListener(`input`,r),{destroy(){document.removeEventListener(`click`,n),document.removeEventListener(`input`,r),e&&window.clearTimeout(e)}}}(),function(){if(typeof window>`u`)return null;function e(){document.querySelectorAll(`[data-before-after-mount="true"]`).forEach(e=>{if(e.dataset.baMounted===`true`)return;let t=e.dataset.beforeSrc,n=e.dataset.afterSrc,r=e.dataset.projectTitle||`Projekt`;if(!t||!n)return;e.dataset.baMounted=`true`,e.innerHTML=function(e,t,n){return`
    <div
      class="ba-slider"
      data-ba-slider
      data-percent="50"
      style="--ba-pos: 50%;"
    >
      <div class="ba-viewport">
        <!-- Efter (bundlag, fuld bredde) -->
        <img
          src="${$(t)}"
          alt="Efter redesign: ${$(n)}"
          loading="eager"
          decoding="async"
          draggable="false"
          class="ba-img ba-img-after"
        />

        <!-- Før (klippet øverst lag) -->
        <div class="ba-before-layer" aria-hidden="true">
          <img
            src="${$(e)}"
            alt=""
            loading="eager"
            decoding="async"
            draggable="false"
            class="ba-img ba-img-before"
          />
        </div>

        <!-- Hjørne-labels -->
        <span class="ba-label ba-label-before" aria-hidden="true">Før: Gammel side</span>
        <span class="ba-label ba-label-after" aria-hidden="true">Efter: Nyt design</span>

        <!-- Skillelinje + håndtag (tastatur- og pointer-tilgængelig slider) -->
        <div
          class="ba-handle-wrap"
          role="slider"
          tabindex="0"
          aria-label="Sammenlign før og efter på ${$(n)}"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-valuenow="50"
          data-ba-handle
        >
          <span class="ba-divider-line" aria-hidden="true"></span>
          <span class="ba-handle-knob" aria-hidden="true">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
              <path d="M5.8 4.2L2.4 8l3.4 3.8M10.2 4.2L13.6 8l-3.4 3.8" />
            </svg>
          </span>
        </div>
      </div>
    </div>
  `}(t,n,r);let i=e.querySelector(`[data-ba-slider]`);i&&u6(i)})}e();let t=document.querySelector(`#arbejde`)||document.querySelector(`#app`),n=t?new MutationObserver(()=>{e()}):null;n&&t&&n.observe(t,{childList:!0,subtree:!0});function r(e){let t=document.querySelector(`[data-about-switcher]`);t&&(t.querySelectorAll(`[data-action="select-about-tab"]`).forEach(t=>{let n=t.dataset.aboutTab===e;t.dataset.active=String(n),t.setAttribute(`aria-selected`,String(n)),t.setAttribute(`tabindex`,n?`0`:`-1`)}),t.querySelectorAll(`[data-about-panel]`).forEach(t=>{let n=t.dataset.aboutPanel===e;t.classList.toggle(`hidden`,!n)}))}function i(e){let t=e.target.closest(`[data-action="select-about-tab"]`);if(t&&t.dataset.aboutTab){r(t.dataset.aboutTab);return}let n=e.target.closest(`[data-work-jump]`);if(!n)return;let i=n.dataset.workJump;document.querySelectorAll(`[data-work-jump]`).forEach(e=>{e.dataset.active=String(e.dataset.workJump===i)})}function a(e){let t=e.target.closest(`[data-action="select-about-tab"]`);if(!t||e.key!==`ArrowLeft`&&e.key!==`ArrowRight`)return;e.preventDefault();let n=Array.from(document.querySelectorAll(`[data-action="select-about-tab"]`)),i=n.indexOf(t);if(i===-1)return;let a=n[e.key===`ArrowRight`?(i+1)%n.length:(i-1+n.length)%n.length];a?.dataset.aboutTab&&(r(a.dataset.aboutTab),a.focus())}return document.addEventListener(`click`,i),document.addEventListener(`keydown`,a),{destroy(){n?.disconnect(),document.removeEventListener(`click`,i),document.removeEventListener(`keydown`,a)}}}(),function(){if(typeof window>`u`)return null;let e=document.querySelector(`#modal-root`);if(!e)return null;let t=null,n=!1;function r(){e.querySelectorAll(`#process-modal figure img`).forEach((e,t)=>{if(e.dataset.pswpReady===`true`)return;e.dataset.pswpReady=`true`,e.dataset.pswpIndex=String(t),e.classList.add(`pswp-zoomable-img`),e.setAttribute(`role`,`button`),e.setAttribute(`tabindex`,`0`);let n=e.getAttribute(`alt`)||`Projektbillede`;e.setAttribute(`aria-label`,`Forstør billede: ${n}`);let r=()=>{let{width:t,height:n}=a8(e);e.dataset.pswpWidth=String(t),e.dataset.pswpHeight=String(n)};r(),e.complete||e.addEventListener(`load`,r,{once:!0})})}function i(){return Array.from(e.querySelectorAll(`#process-modal figure img`)).map(e=>{let{width:t,height:n}=a8(e),r=e.closest(`figure`)?.querySelector(`figcaption`);return{src:e.currentSrc||e.getAttribute(`src`)||``,width:Number(e.dataset.pswpWidth)||t,height:Number(e.dataset.pswpHeight)||n,alt:e.getAttribute(`alt`)||``,caption:r?.textContent?.trim()||e.getAttribute(`alt`)||``,element:e}})}function a(){return t||(t=new pb({pswpModule:()=>n8(()=>import(`./photoswipe.esm-C5Xh8Yzi.js`),[],import.meta.url),mainClass:`pswp-studio-theme`,bgOpacity:.94,spacing:.08,paddingFn:()=>({top:48,bottom:48,left:24,right:24}),wheelToZoom:!0,pinchToClose:!0,closeOnVerticalDrag:!0,returnFocus:!0,arrowPrevTitle:`Forrige billede`,arrowNextTitle:`Næste billede`,closeTitle:`Luk fuldskærm`,zoomTitle:`Zoom ind eller ud`}),t.on(`openingAnimationStart`,()=>{n=!0}),t.on(`afterInit`,()=>{n=!0;let e=t?.pswp?.element;e&&e.setAttribute(`data-lenis-prevent`,``)}),t.on(`close`,()=>{window.setTimeout(()=>{n=!1},0)}),t.on(`destroy`,()=>{n=!1}),t.init(),t)}function o(e){let t=i();if(!t.length)return;let r=a();n=!0,r.loadAndOpen(Math.max(0,Math.min(t.length-1,e)),t)}function s(t){let n=t.target.closest(`#process-modal figure img`);if(!n)return;t.preventDefault(),t.stopPropagation();let r=Array.from(e.querySelectorAll(`#process-modal figure img`)).indexOf(n);r!==-1&&o(r)}function c(t){if(t.key!==`Enter`&&t.key!==` `)return;let n=t.target.closest(`#process-modal figure img`);if(!n)return;t.preventDefault();let r=Array.from(e.querySelectorAll(`#process-modal figure img`)).indexOf(n);r!==-1&&o(r)}function l(e){if(e.key!==`Escape`)return;let r=!!document.querySelector(`.pswp.pswp--open`);(n||r)&&(e.preventDefault(),e.stopPropagation(),e.stopImmediatePropagation(),t?.pswp&&t.pswp.close())}let u=new MutationObserver(()=>{r()});return u.observe(e,{childList:!0,subtree:!0}),r(),e.addEventListener(`click`,s),e.addEventListener(`keydown`,c),window.addEventListener(`keydown`,l,!0),{isOpen:()=>n,destroy(){u.disconnect(),e.removeEventListener(`click`,s),e.removeEventListener(`keydown`,c),window.removeEventListener(`keydown`,l,!0),t?.destroy(),t=null,n=!1}}}(),window.requestAnimationFrame(()=>{Q.refresh()}));