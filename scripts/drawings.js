'use strict';
// The drawings of the site, one file each in drawings/: the tool list (At work, Tools and plugins; `pic` in radar.json) and the page "New to BIM?".
// Own drawings, one style: pale blue ground, white and blue faces, navy lines, one orange accent. Tools: x 42 to 277, page: x 0 to 320; y 0 to 176.
// Run: node scripts/drawings.js. Nothing else rebuilds them; validate-radar.js checks that every tool has its drawing.
const N='#0b1f2a',B='#1a56a8',P='#e9f0fa',L='#c9d6e6',M='#9db8da',O='#d9661f',W='#fff';
const C=.866,S=.5;let ox=160,oy=100,k=1;const at=(x,y,s=1)=>{ox=x;oy=y;k=s};
const pt=(x,y,z)=>[(ox+(x-y)*C*k).toFixed(1),(oy+(x+y)*S*k-z*k).toFixed(1)].join(' ');
const poly=(p,f,st=N,w=1.6)=>`<path d="M${p.map(q=>pt(...q)).join('L')}Z" fill="${f}" stroke="${st}" stroke-width="${w}"/>`;
const line=(p,st=N,w=1.6,x='')=>`<path d="M${p.map(q=>pt(...q)).join('L')}" fill="none" stroke="${st}" stroke-width="${w}" ${x}/>`;
// box: visible faces are top, x-max side (right) and y-max side (left)
const box=(x,y,z,a,b,c,t=W,r=M,l=P,st=N,w=1.6)=>poly([[x,y+b,z],[x+a,y+b,z],[x+a,y+b,z+c],[x,y+b,z+c]],l,st,w)+poly([[x+a,y,z],[x+a,y+b,z],[x+a,y+b,z+c],[x+a,y,z+c]],r,st,w)+poly([[x,y,z+c],[x+a,y,z+c],[x+a,y+b,z+c],[x,y+b,z+c]],t,st,w);
const ok=(x,y,r=15)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${B}"/><path d="M${x-r*.42} ${y+r*.03}l${r*.3} ${r*.32} ${r*.56}-${r*.64}" fill="none" stroke="#fff" stroke-width="${r*.19}"/>`;
const arrow=(a,b,st=O,w=3)=>{const [x1,y1]=pt(...a).split(' ').map(Number),[x2,y2]=pt(...b).split(' ').map(Number),t=Math.atan2(y2-y1,x2-x1),h=8,q=d=>`${(x2+h*Math.cos(t+d)).toFixed(1)} ${(y2+h*Math.sin(t+d)).toFixed(1)}`;return `<path d="M${x1} ${y1}L${x2} ${y2}M${q(2.5)}L${x2} ${y2}L${q(-2.5)}" fill="none" stroke="${st}" stroke-width="${w}"/>`};
const box2=(x,y,w,h,f=W,sw=1.6,rx=3)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${f}" stroke="${N}" stroke-width="${sw}"/>`,bar=(x,y,w,c=M)=>`<path d="M${x} ${y}h${w}" stroke="${c}" stroke-width="4"/>`;
const A={};
const T2=2.4,b2=(x,y,z,a,b,c,t=W,r=M,l=P,st=N)=>box(x,y,z,a,b,c,t,r,l,st,T2),l2=(p,st=N,w=T2,x='')=>line(p,st,w,x);
A.steel=()=>{at(120,122,.98);let s=b2(-24,-22,-34,6,44,122)+b2(-18,-3,-34,30,6,122)+b2(12,-22,-34,6,44,122)+b2(18,-18,10,5,36,62);
 s+=b2(23,-15,18,104,30,5)+b2(23,-2,23,104,4,36)+b2(23,-15,59,104,30,5);
 for(const Z of [66,50,30,14]){const [a,b]=pt(23,15.5,Z).split(' ');s+=`<circle cx="${a}" cy="${b}" r="4.6" fill="${O}" stroke="${N}" stroke-width="1.6"/>`}return s};
// a view with four columns: one is hidden (dashed) and found
A.find=()=>{let s=`<rect x="52" y="14" width="215" height="148" rx="6" fill="${W}" stroke="${N}" stroke-width="${T2}"/><path d="M52 36H267" stroke="${N}" stroke-width="${T2}"/><path d="M64 25H120" stroke="${M}" stroke-width="6"/>`;at(140,94,.86);
 s+=poly([[-52,-42,0],[52,-42,0],[52,42,0],[-52,42,0]],P,L,T2);for(const [x,y] of [[-44,-34],[30,-34],[-44,20]])s+=b2(x,y,0,14,14,40);
 const q=(...p)=>l2(p,O,3.2,'stroke-dasharray="6 4"'),x=30,y=20,e=14,h=40;s+=q([x,y+e,0],[x+e,y+e,0],[x+e,y+e,h],[x,y+e,h],[x,y+e,0])+q([x+e,y+e,0],[x+e,y,0],[x+e,y,h],[x+e,y+e,h])+q([x,y+e,h],[x,y,h],[x+e,y,h]);
 return s+`<path d="M146 122H206" stroke="${O}" stroke-width="2.600"/><path d="M204 118Q227 94 250 118Q227 142 204 118Z" fill="${W}" stroke="${N}" stroke-width="${T2}"/><circle cx="227" cy="118" r="7.500" fill="${O}"/>`};
// lighting: the points are calculated on the work plane, at desk height
A.light=()=>{let s=`<rect x="52" y="22" width="215" height="132" fill="${W}"/><path d="M96 44L58 104H162L124 44Z" fill="${L}"/><path d="M195 44L157 104H261L223 44Z" fill="${L}"/><rect x="50" y="20" width="219" height="136" fill="none" stroke="${N}" stroke-width="5"/>`;
 for(const x of [92,191])s+=`<path d="M${x+18} 22V36" stroke="${N}" stroke-width="2.4"/><rect x="${x}" y="35" width="36" height="10" rx="2" fill="${W}" stroke="${N}" stroke-width="${T2}"/>`;
 for(const x of [72,171])s+=`<path d="M${x} 114H${x+76}M${x+8} 114V153M${x+68} 114V153" stroke="${N}" stroke-width="5"/>`;
 s+=`<path d="M56 104H263" stroke="${O}" stroke-width="2" stroke-dasharray="5 4"/>`;for(let i=0;i<8;i++)s+=`<circle cx="${68+i*26.2}" cy="104" r="5" fill="${O}" stroke="${W}" stroke-width="1.4"/>`;return s};
// pipe runs split between fittings: only the pipe pieces have a number
A.pipe=()=>{const h=(x,w)=>`<rect x="${x}" y="98" width="${w}" height="26" fill="${W}" stroke="${N}" stroke-width="${T2}"/>`;
 let s=h(46,54)+h(140,58)+h(238,36)+`<rect x="107" y="22" width="26" height="52" fill="${W}" stroke="${N}" stroke-width="${T2}"/><rect x="205" y="22" width="26" height="52" fill="${W}" stroke="${N}" stroke-width="${T2}"/>`;
 for(const x of [98,196])s+=`<path d="M${x} 92H${x+5}V72H${x+39}V92H${x+44}V130H${x}Z" fill="${M}" stroke="${N}" stroke-width="${T2}"/>`;
 const n=(x,y,t)=>`<circle cx="${x}" cy="${y}" r="14" fill="${B}"/><text x="${x}" y="${y+6.4}" text-anchor="middle" font-size="18" font-weight="700" fill="#fff">${t}</text>`;
 return s+n(72,111,1)+n(120,44,2)+n(169,111,3)+n(218,44,4)+n(257,111,5)};
// the concrete gets longer and the bars follow
A.rebar=()=>{const bm=(y,w,n,ext)=>{let s=`<rect x="54" y="${y}" width="${w}" height="50" fill="${W}" stroke="${N}" stroke-width="${T2}"/>`;if(ext)s+=`<rect x="${54+ext}" y="${y}" width="${w-ext}" height="50" fill="${P}" stroke="${O}" stroke-width="3"/>`;
 for(let i=0;i<n;i++)s+=`<path d="M${66+i*19} ${y+7}V${y+43}" stroke="${N}" stroke-width="2"/>`;return s+`<path d="M61 ${y+17}V${y+10}H${54+w-7}V${y+17}M61 ${y+33}V${y+40}H${54+w-7}V${y+33}" fill="none" stroke="${B}" stroke-width="4"/>`};
 return bm(18,118,6)+bm(106,212,11,118)+`<path d="M113 74V96M105 89l8 8 8-8" fill="none" stroke="${B}" stroke-width="3"/><path d="M182 43H256M247 34l9 9-9 9" fill="none" stroke="${O}" stroke-width="3.200"/>`};
A.walls=()=>{at(148,98,.86);let s=poly([[-62,-46,0],[96,-46,0],[96,62,0],[-62,62,0]],W,L,1.8)+b2(-60,-34,0,140,14,66,W,M,W)+b2(-60,6,0,140,7,66,M,B,P);
 for(const z of [22,44])s+=line([[-60,13,z],[80,13,z]],M,2);for(const [x,z] of [[-20,0],[24,0],[-42,22],[2,22],[46,22],[-20,44],[24,44]])s+=line([[x,13,z],[x,13,z+22]],M,2);
 return s+arrow([-20,-20,69],[-20,4,69],O,3.4)+arrow([48,-20,69],[48,4,69],O,3.4)};
A.duct=()=>{at(142,78,.74);let s=b2(-60,-46,8,24,46,24)+b2(-78,0,0,86,40,34)+poly([[8,0,34],[24,6,30],[24,34,30],[8,40,34]],W,N,T2)+poly([[8,40,0],[24,34,4],[24,34,30],[8,40,34]],P,N,T2)+b2(24,6,4,64,28,26)+b2(46,-34,8,18,40,18);
 s+=poly([[88,6,30],[102,11,26],[102,29,26],[88,34,30]],W,N,T2)+poly([[88,34,4],[102,29,8],[102,29,26],[88,34,30]],P,N,T2)+b2(102,11,8,46,18,18);
 const m=(x,y,a,b)=>l2([[x,y,a],[x,y,b]],O,3.6)+l2([[x,y-6,a],[x,y+6,a]],O,3.6)+l2([[x,y-6,b],[x,y+6,b]],O,3.6);
 return s+m(-78,54,0,34)+m(150,44,8,26)+arrow([-64,20,34],[-28,20,34],B,3.4)+arrow([108,20,26],[138,20,26],B,3.4)};
A.sheets=()=>{let s='';for(let i=2;i>=0;i--){const x=46+i*42,y=60-i*22;s+=`<rect x="${x}" y="${y}" width="142" height="98" rx="2" fill="${W}" stroke="${N}" stroke-width="${T2}"/><rect x="${x+92}" y="${y+72}" width="50" height="26" fill="${i?P:O}" stroke="${N}" stroke-width="${T2}"/><text x="${i?x+121:x+117}" y="${y+91}" text-anchor="middle" font-size="16" font-weight="700" fill="${i?N:W}">${101+i}</text>`;
 if(!i)s+=`<path d="M${x+14} ${y+16}H${x+74}V${y+78}H${x+14}ZM${x+44} ${y+16}V${y+38}M${x+44} ${y+54}V${y+78}" fill="none" stroke="${N}" stroke-width="4"/>`+bar(x+88,y+22,38)+bar(x+88,y+36,38)}return s};
A.check=()=>{at(108,110,.86);let s=b2(-44,-36,0,88,74,7);for(const [x,y] of [[-38,-30],[28,-30],[-38,22]])s+=b2(x,y,7,10,10,34);s+=b2(28,22,7,10,10,34,W,O,O)+b2(-44,-36,41,88,74,7);for(const [x,y] of [[-38,-30],[28,-30],[-38,22],[28,22]])s+=b2(x,y,48,10,10,26);s+=b2(-44,-36,74,88,74,6);
 s+=`<rect x="190" y="24" width="82" height="128" rx="6" fill="${W}" stroke="${N}" stroke-width="${T2}"/>`;[52,88,124].forEach((y,i)=>{s+=i===1?`<circle cx="210" cy="${y}" r="11.500" fill="${O}"/><path d="M205.500 ${y-4.500}l9 9m0-9l-9 9" stroke="#fff" stroke-width="2.600"/>`:ok(210,y,11.5);s+=`<path d="M230 ${y}H${[262,256,260][i]}" stroke="${M}" stroke-width="6"/>`});return s};
// daylight and wind on a building
A.sun=()=>{at(156,112,.9);let s=poly([[-62,-52,0],[62,-52,0],[62,52,0],[-62,52,0]],W,L,2)+b2(-34,-26,0,68,52,72,W,M,P);
 for(let i=0;i<3;i++)for(let j=0;j<3;j++){const x=-28+j*22,z=8+i*21,f=[P,L,O][Math.min(2,Math.max(0,i+j-2+0))]||P;s+=poly([[x,26,z],[x+15,26,z],[x+15,26,z+14],[x,26,z+14]],i+j>=3?O:i+j===2?'#f0b48f':M,N,1.4)}
 return s+`<circle cx="76" cy="40" r="15" fill="${O}"/><path d="M76 14V8M76 72V66M50 40H44M108 40H102M58 22l-4-4M98 62l-4-4M58 58l-4 4M98 18l-4 4" stroke="${O}" stroke-width="3"/><path d="M222 58Q236 50 248 58T274 58M222 74Q236 66 248 74T274 74M222 90Q236 82 248 90T274 90" fill="none" stroke="${B}" stroke-width="3"/>`};
// carbon of each part of the building
A.carbon=()=>{at(112,98,.8);let s=b2(-46,-38,0,92,76,10,W,O,O);for(const [x,y] of [[-40,-32],[30,-32],[-40,22],[30,22]])s+=b2(x,y,10,10,10,38);s+=b2(-46,-38,48,92,76,10,W,B,B)+`<path d="M186 26V146H274" fill="none" stroke="${N}" stroke-width="${T2}"/>`;
 [[196,66,O],[222,40,B],[248,22,M]].forEach(([x,h,c])=>s+=`<rect x="${x}" y="${145-h}" width="18" height="${h}" fill="${c}" stroke="${N}" stroke-width="1.8"/>`);return s+`<text x="230" y="46" text-anchor="middle" font-size="24" font-weight="700" fill="${N}">CO₂</text>`};
// the model is the IFC file itself
A.ifc=()=>{at(132,104,.98);let s=b2(-56,-44,0,112,88,6)+b2(-50,-38,6,100,8,48)+b2(-50,-30,6,8,68,48)+b2(-30,30,6,72,8,26);
 return s+`<path d="M196 24H244L266 46V108H196Z" fill="${W}" stroke="${N}" stroke-width="${T2}"/><path d="M244 24V46H266" fill="none" stroke="${N}" stroke-width="${T2}"/><rect x="186" y="60" width="66" height="30" rx="4" fill="${B}"/><text x="219" y="82" text-anchor="middle" font-size="20" font-weight="700" fill="#fff">IFC</text>`};
// finishes on the walls of a room, counted in a list
A.finish=()=>{at(116,100,.76);let s=poly([[-52,-46,0],[52,-46,0],[52,46,0],[-52,46,0]],W,N,T2)+poly([[-52,-46,0],[52,-46,0],[52,-46,56],[-52,-46,56]],O,N,T2)+poly([[-52,-46,0],[-52,46,0],[-52,46,56],[-52,-46,56]],M,N,T2);
 s+=poly([[-8,-46,0],[16,-46,0],[16,-46,40],[-8,-46,40]],W,N,T2);s+=`<rect x="196" y="36" width="76" height="104" rx="6" fill="${W}" stroke="${N}" stroke-width="${T2}"/>`;[[58,O],[88,M],[118,L]].forEach(([y,c],i)=>s+=`<rect x="206" y="${y-8}" width="16" height="16" fill="${c}" stroke="${N}" stroke-width="1.8"/>`+`<path d="M230 ${y}h${[32,24,30][i]}" stroke="${M}" stroke-width="6"/>`);return s};

// ---- the other tools
const rc=(x,y,w,h,f=W,st=N,r=3,sw=T2)=>`<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="${st}" stroke-width="${sw}"/>`,
 pa=(d,st=N,w=T2,f='none',x='')=>`<path d="${d}" fill="${f}" stroke="${st}" stroke-width="${w}" ${x}/>`,ci=(x,y,r,f=O,st=N,w=2)=>`<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="${st}" stroke-width="${w}"/>`,
 tx=(x,y,t,s=18,f=N,an='middle')=>`<text x="${x}" y="${y}" text-anchor="${an}" font-size="${s}" font-weight="700" fill="${f}">${t}</text>`,
 ar=(x1,y1,x2,y2,st=B,w=3)=>{const t=Math.atan2(y2-y1,x2-x1),h=9,q=d=>`${(x2+h*Math.cos(t+d)).toFixed(1)} ${(y2+h*Math.sin(t+d)).toFixed(1)}`;return pa(`M${x1} ${y1}L${x2} ${y2}M${q(2.5)}L${x2} ${y2}L${q(-2.5)}`,st,w)},
 sheet=(x,y,w,h)=>rc(x,y,w,h,W,N,2),bub=(x,y,w,h,f=B)=>`<path d="M${x+8} ${y}h${w-16}q8 0 8 8v${h-16}q0 8 -8 8h${-(w-40)}l-12 12v-12h-12q-8 0 -8 -8v${-(h-16)}q0 -8 8 -8z" fill="${f}" stroke="${N}" stroke-width="${T2}"/>`,
 // a small building: ground slab, columns, floor, columns, roof
 frame=()=>{let q=b2(-46,-38,0,92,76,8);for(const z of [8,48]){for(const [x,y] of [[-40,-32],[30,-32],[-40,22],[30,22]])q+=b2(x,y,z,10,10,32);q+=b2(-46,-38,z+32,92,76,8)}return q};
// a written request changes a schedule
A.assistant=()=>{let s=rc(56,62,150,98);s+=pa('M56 84H206M56 109H206M56 134H206M106 62V160M156 62V160',N,1.8)+`<rect x="57.200" y="110" width="147.600" height="23" fill="${O}" opacity=".9"/>`+pa('M106 109V134M156 109V134',N,1.8);
 for(const y of [73,97,147])for(const x of [66,116,166])s+=bar(x,y,28);return s+bub(150,16,112,44)+pa('M164 32h84M164 44h56','#fff',5)};
// questions go to the model, answers come back
A.mcp=()=>{let s=bub(50,46,74,52)+pa('M62 64h50M62 78h32','#fff',5);at(222,116,.62);s+=frame();return s+ar(132,60,164,60,O)+ar(164,84,132,84,B)};
// a written request builds a visual program
A.nodes=()=>bub(50,46,74,52)+pa('M62 64h50M62 78h32','#fff',5)+ar(132,72,154,72,O)+pa('M210 48C230 48 218 84 236 84M210 124C230 124 218 92 236 92',B,3.4)+rc(166,30,44,36)+rc(166,106,44,36)+rc(236,68,36,40,O)+bar(174,42,28)+bar(174,54,18)+bar(174,118,28)+bar(174,130,18)+bar(244,82,20,W)+bar(244,94,14,W)+[[210,48],[210,124],[236,84],[236,92]].map(([x,y])=>ci(x,y,4.5,W)).join('');
// only the tags can be picked; the model stays in the background
A.tags=()=>rc(52,16,215,144)+pa('M72 36H172V140H72ZM172 74H247V140H172M122 36V74M122 100V140',L,6)+rc(90,74,64,28,O)+tx(122,94,'101',18,W)+rc(186,92,50,28,O)+tx(211,112,'102',18,W)+pa('M156 98l0 26 7-6 5 11 6-3-5-10 9-1z',N,2,W);
// one tag is placed by hand, the others follow
A.tagcopy=()=>{let s='';[[78,O],[160,W],[242,W]].forEach(([x,f],i)=>{s+=pa(`M${x-28} 146V92M${x-28} 92A54 54 0 0 1 ${x+26} 146`,N,T2,'none',i<0?'':'')+pa(`M${x-34} 148H${x-28}M${x+26} 148H${x+33}`,N,6)+ci(x,50,20,f)+tx(x,57,'D'+(i+1),18,i?N:W)});return s+ar(102,50,134,50)+ar(184,50,216,50)};
// the open end of a pipe, with its connector and handles in the view
A.connector=()=>rc(50,70,100,40)+rc(138,62,16,56,M)+pa('M168 90H196',O,3,'none','stroke-dasharray="6 5"')+ci(154,90,10)+ar(212,90,258,90)+ar(154,52,154,22)+ar(154,128,154,158)+tx(94,97,'Ø100',18);
// ventilation, pipes and a sprinkler under one ceiling
A.mepmix=()=>{at(158,84,.78);let s=b2(-84,-30,18,150,34,26)+b2(-60,4,22,18,40,18);for(const [y,c] of [[56,B],[70,O]])s+=l2([[-84,y,24],[72,y,24]],N,10)+l2([[-84,y,24],[72,y,24]],c,6);for(const x of [-40,10,54])s+=l2([[x,70,24],[x,70,6]],O,4);return s+arrow([-70,-13,44],[-30,-13,44],B,3)+arrow([10,-13,44],[50,-13,44],B,3)};
// lines and nodes for the calculation, on the real frame
A.analytic=()=>{at(158,108,.92);let s=poly([[-54,-46,0],[54,-46,0],[54,46,0],[-54,46,0]],W,M,2);for(const [x,y] of [[-46,-38],[34,-38],[-46,26],[34,26]])s+=b2(x,y,0,12,12,58);s+=b2(-46,-38,58,92,12,12)+b2(-46,-26,58,12,52,12)+b2(34,-26,58,12,52,12)+b2(-46,26,58,92,12,12);const p=[[-40,-32],[40,-32],[40,32],[-40,32]];s+=l2([...p,p[0]].map(([x,y])=>[x,y,70]),O,3.4);for(const [x,y] of p.slice(1))s+=l2([[x,y,70],[x,y,0]],O,3.4);for(const [x,y] of p){const [a,b]=pt(x,y,70).split(' ');s+=ci(a,b,5)}for(const [x,y] of p.slice(1)){const [a,b]=pt(x,y,0).split(' ');s+=ci(a,b,5,W)}return s};
// the same steel frame in two programs
A.exchange=()=>{at(90,114,.52);let s=frame();at(230,114,.52);s+=frame();return s+ar(144,78,172,78,O)+ar(176,102,148,102,B)};
// the best line through surveyed points
A.regress=()=>rc(52,16,215,144)+pa('M66 132C112 128 116 70 162 66S222 54 254 34',N,12)+pa('M66 132C112 128 116 70 162 66S222 54 254 34',O,5)+[[80,118],[98,130],[110,94],[130,92],[146,62],[170,78],[190,52],[212,64],[234,38]].map(([x,y])=>ci(x,y,5,B,W,1.5)).join('');
// rainwater runs from the road into the pipe
A.drain=()=>pa('M44 74L152 60L275 74V92H44Z',N,T2,W)+pa('M44 80L152 66L275 80',M,4)+rc(66,76,28,46,P)+rc(228,76,28,46,P)+rc(94,112,134,22,B)+pa('M72 76h16M234 76h16',N,5)+ar(130,48,94,53,B)+ar(176,48,212,53,B)+ar(134,123,190,123,'#fff')+[80,120,160,200,240].map(x=>pa(`M${x} 18l-6 14`,B,3)).join('');
// the place of the building on the map, with roads and plots
A.site=()=>{let s=rc(52,16,215,144);s+=pa('M53 118L266 70M128 17L160 159',L,15)+pa('M64 28H112L118 60 64 74ZM148 30H252V54L160 74Z M64 136L134 120 142 150H64ZM176 114L252 98V150H184Z',N,1.8,P);return s+pa('M206 104C190 82 184 74 184 62a22 22 0 0 1 44 0c0 12-6 20-22 42z',N,T2,O)+ci(206,62,8,W)};
const hill=(f,st)=>{const Z=(x,y)=>18+16*Math.sin(x/34)+12*Math.cos(y/30);let g='';const n=6,a=28,w=22;for(let i=0;i<n;i++)for(let j=0;j<n;j++){const x=-66+i*w,y=-66+j*w;g+=poly([[x,y,Z(x,y)],[x+w,y,Z(x+w,y)],[x+w,y+w,Z(x+w,y+w)],[x,y+w,Z(x,y+w)]],f,st,1.4)}const e=[],q=[];for(let i=0;i<=n;i++){const t=-66+i*w;e.push([t,66,Z(t,66)]);q.push([66,t,Z(66,t)])}
 return g+poly([...e,[66,66,-a+10],[-66,66,-a+10]],P,N,T2)+poly([...q,[66,66,-a+10],[66,-66,-a+10]],M,N,T2)};
// terrain as a solid with thickness
A.topo=()=>{at(160,84,.92);return hill(W,M)+l2([[-66,74,-18],[-66,74,24]],O,3.6)+l2([[-66,68,-18],[-66,80,-18]],O,3.6)+l2([[-66,68,24],[-66,80,24]],O,3.6)};
// surveyed points become terrain with a path
A.terrain=()=>{at(160,96,.92);let s=hill(W,M);const Z=(x,y)=>18+16*Math.sin(x/34)+12*Math.cos(y/30);const p=[];for(let i=-66;i<=66;i+=11)p.push([i,-4+18*Math.sin(i/30),Z(i,-4+18*Math.sin(i/30))]);s+=l2(p,N,10)+l2(p,O,6);for(const [x,y] of [[-44,-44],[0,-44],[44,-44],[-44,44],[0,44],[44,44]]){const [a,b]=pt(x,y,Z(x,y)).split(' ');s+=ci(a,b,4.5,B,W,1.5)}return s};
// plants placed on the plan and counted
A.plant=()=>{const tr=(x,y,r,f)=>ci(x,y,r,f)+pa(`M${x-r*.6} ${y}H${x+r*.6}M${x} ${y-r*.6}V${y+r*.6}`,N,1.8);return tr(74,44,21,M)+tr(120,64,21,M)+tr(72,92,21,M)+tr(118,116,14,O)+tr(150,142,14,O)+tr(80,144,14,O)+rc(178,24,92,128)+tr(200,54,13,M)+tx(240,61,'× 3',20)+pa('M178 88H270',N,1.8)+tr(200,120,13,O)+tx(240,127,'× 3',20)};
// one wall through three storeys, shown on every plan
A.storeys=()=>{at(112,130,.76);let s='';for(const z of [0,44,88]){s+=b2(-50,-40,z,100,80,5);s+=b2(-10,-40,z+5,12,80,39,O,O,O)}
 for(const y of [22,70,118])s+=rc(200,y,70,38)+pa(`M222 ${y+3}V${y+35}`,O,6);return s};
// a 3D house gives its plan
A.houseplan=()=>{at(100,112,.78);let s=b2(-34,-28,0,68,56,40);s+=poly([[-40,34,38],[40,34,38],[40,0,70],[-40,0,70]],O,N,T2)+poly([[40,-34,38],[40,34,38],[40,0,70]],M,N,T2);s+=poly([[-22,28,0],[-4,28,0],[-4,28,28],[-22,28,28]],M,N,1.8);return s+ar(150,84,178,84)+sheet(188,34,82,106)+pa('M200 52H258V122H200ZM229 52V78M229 96V122',N,4)};
// a written plan is approved first, then the building is modelled
A.agent=()=>{let s=sheet(50,28,86,120);[54,88,122].forEach((y,i)=>s+=ok(70,y,10)+bar(88,y,[36,28,34][i]));s+=ar(144,88,170,88,O);at(224,112,.62);return s+b2(-38,-30,0,76,60,30)+b2(-38,-30,30,76,60,30)+b2(-38,-30,60,48,60,30)};
// plates welded in the beam at the joint
A.stiff=()=>{at(140,92,.92);let s=b2(-60,-20,0,150,40,7)+b2(-60,-4,7,150,8,46);for(const x of [-20,24])s+=poly([[x,4,7],[x,20,7],[x,20,53],[x,4,53]],O,N,T2)+poly([[x+6,4,7],[x+6,20,7],[x+6,20,53],[x+6,4,53]],O,N,T2)+poly([[x,20,7],[x+6,20,7],[x+6,20,53],[x,20,53]],O,N,T2);return s+b2(-60,-20,53,150,40,7)};
// the drawing beside the model it comes from
A.fabdraw=()=>{at(98,96,.7);let s=b2(-50,-16,0,100,32,6)+b2(-50,-3,6,100,6,38)+b2(-50,-16,44,100,32,6);s+=sheet(160,26,110,124)+pa('M174 60H256V66H174ZM174 100H256V106H174ZM174 66V100M256 66V100',N,2.4)+pa('M174 124H256M174 118V130M256 118V130',O,3);for(const x of [184,246])s+=ci(x,76,3,W)+ci(x,90,3,W);return s+tx(215,48,'1:10',16)};
// stirrups along the whole beam at once
A.stirrups=()=>{at(146,86,.86);let s=poly([[-70,-22,0],[94,-22,0],[94,22,0],[-70,22,0]],W,M,2);const y=[-17,17],z=[6,48];for(const Y of [-17])for(const Z of z)s+=l2([[-70,Y,Z],[94,Y,Z]],B,4);for(let x=-62;x<=88;x+=25)s+=l2([[x,-17,6],[x,-17,48],[x,17,48],[x,17,6],[x,-17,6]],O,3.2);for(const Z of z)s+=l2([[-70,17,Z],[94,17,Z]],B,4);return s};
// hangers along the pipe, a sleeve in the wall
A.hanger=()=>rc(44,14,232,18,M,N,0)+rc(212,32,24,128,W,N,0)+[80,124,168].map(x=>pa(`M${x} 32V78`,N,3)+ci(x,95,20,'none',O,4)).join('')+rc(46,84,228,22)+rc(206,76,36,38,O)+pa('M56 95H196',M,4);
// rooms as heat zones
A.energy=()=>{at(128,114,.92);let s=b2(-46,-40,0,46,80,34,W,O,P)+b2(0,-40,0,46,80,34,W,O,'#f0b48f')+b2(-46,-40,34,46,80,34,W,M,'#f0b48f')+b2(0,-40,34,46,80,34,W,O,P);return s+rc(238,28,18,84,W,N,9)+pa('M247 60V118',O,8)+ci(247,126,16)+pa('M222 44h10M222 62h10M222 80h10',N,2.4)};
// a drain goes around the beam in its way
A.bypass=()=>rc(126,30,62,64,M,N,0)+pa('M126 48L144 30M126 68L164 30M126 88L184 30M140 94L188 46M160 94L188 66',W,2)+pa('M44 62H92L112 122H202L222 80H276',N,24,'none','stroke-linejoin="miter"')+pa('M42 62H92L112 122H202L222 80H278',W,19)+pa('M52 62H92L112 122H202L222 80H262',O,3.4)+ar(250,80,264,80,O,3.4);
// lights of the plan arrive in the 3D model
A.lightbridge=()=>{let s=sheet(48,34,92,108)+pa('M60 48H128V128H60Z',N,4);for(const x of [80,108])for(const y of [70,106])s+=ci(x,y,7);s+=ar(148,88,174,88);at(224,100,.58);s+=poly([[-46,-46,0],[46,-46,0],[46,46,0],[-46,46,0]],W,N,T2)+poly([[-46,-46,0],[46,-46,0],[46,-46,56],[-46,-46,56]],P,N,T2)+poly([[-46,-46,0],[-46,46,0],[-46,46,56],[-46,-46,56]],M,N,T2);for(const x of [-20,20])for(const y of [-20,20]){const [a,b]=pt(x,y,62).split(' ').map(Number);s+=`<ellipse cx="${a}" cy="${b}" rx="9" ry="5" fill="${O}" stroke="${N}" stroke-width="2"/>`}return s};
// cable sections in square millimetres
A.cable=()=>{const c=(x,y,r,q)=>ci(x,y,r,W,N,T2)+[[0,-1,B],[-.87,.5,M],[.87,.5,O]].map(([a,b,f])=>ci(x+a*r*.5,y+b*r*.5,r*.34,f)).join('')+tx(x,150,q,20);return c(76,100,20,'4')+c(142,90,30,'6')+c(224,76,44,'16')+tx(68,40,'mm²',22,N,'start').replace('x="68"','x="52"')};
// cables find their way in the tray, and the tray shows how full it is
A.tray=()=>{at(108,94,.92);let s=b2(-56,-20,0,150,40,4)+b2(-56,-20,4,150,3,18);for(const [y,c] of [[-10,B],[-1,O],[8,B]])s+=l2([[-56,y,8],[94,y,8]],N,8)+l2([[-56,y,8],[94,y,8]],c,5);s+=b2(-56,17,4,150,3,18,W,M,P);return s+rc(214,22,52,64)+pa('M224 74V60M236 74V48M248 74V34',B,7)+pa('M248 74V34',O,7)};
// single-line diagram, from supply to circuits
A.oneline=()=>pa('M160 18V56M74 76H246',N,4)+rc(148,34,24,24,O)+pa('M160 58V76',N,4)+[82,134,186,238].map((x,i)=>pa(`M${x} 76V96M${x} 96l10 18M${x} 116V136`,N,3)+(i%2?rc(x-11,136,22,20,M):ci(x,146,11,W)+pa(`M${x-7} 139l14 14M${x+7} 139l-14 14`,N,2))).join('');
// electrical diagram with ready symbols and a terminal strip
A.diagram=()=>rc(52,16,215,144)+pa('M84 34H236M84 34V58M84 82V112M160 34V52M160 88V112M236 34V58M236 82V112',N,3)+rc(74,58,20,24,W)+ci(160,70,18,O)+pa('M149 59l22 22M171 59l-22 22',N,2.4)+pa('M236 58l-13 20',N,3)+rc(68,112,184,28,P)+pa('M99 112V140M130 112V140M160 112V140M190 112V140M221 112V140',N,2.4)+[84,114,145,175,206,236].map(x=>ci(x,126,4.5,W)).join('');
// a road axis with its stations
A.align=()=>{let s=rc(52,16,215,144)+pa('M60 128C108 128 120 58 168 56S232 60 260 44',L,30)+pa('M60 128C108 128 120 58 168 56S232 60 260 44',O,4);[[90,118,'0+100',28,18],[134,78,'0+200',-24,-26],[186,56,'0+300',22,42]].forEach(([x,y,t,a,b])=>s+=pa(`M${x} ${y}L${x+a} ${y+b}`,N,2.4)+ci(x,y,5,W)+tx(x+a+(a<0?-4:2),y+b+(b<0?-3:15),t,16));return s};
// from the model to a clean IFC file
A.ifcout=()=>{at(98,118,.62);return frame()+ar(148,88,170,88,O)+pa('M194 30H244L268 54V146H194Z',N,T2,W)+pa('M244 30V54H268',N,T2)+rc(184,76,70,32,B,N,4)+tx(219,99,'IFC',21,W)+ok(231,128,10)};
// one photo becomes a simple 3D object
A.photo=()=>{const ch=(x,y,q)=>pa(`M${x} ${y}V${y+44}H${x+30}M${x+2} ${y+44}V${y+72}M${x+30} ${y+44}V${y+72}`,N,q);let s=rc(48,34,92,108)+rc(56,42,76,84,M,N,2,1.8)+ch(78,50,6)+ar(148,88,174,88,O);at(226,120,.86);return s+b2(-24,-24,0,6,6,34)+b2(18,-24,0,6,6,34)+b2(-24,18,0,6,6,34)+b2(-24,-24,34,48,48,6)+b2(18,18,0,6,6,34)+b2(-24,-24,40,48,6,46)};

const TOOLS=Object.keys(A);
// ---- the page "New to BIM?"
// the door as lines, then as an object with data
A.door=()=>{let s=`<path d="M22 118H54V108H22M126 118H98V108H126M54 108V64" fill="none" stroke="${N}" stroke-width="2"/><path d="M54 64A44 44 0 0 1 98 108" fill="none" stroke="${N}" stroke-width="1.6" stroke-dasharray="4 4"/><path d="M138 92H158M151 85l7 7-7 7" fill="none" stroke="${B}" stroke-width="2.6"/>`;at(196,126,1);
 s+=box(-26,-4,0,52,8,92,W,M,P)+poly([[-17,4,0],[17,4,0],[17,4,78],[-17,4,78]],M)+line([[11,4,36],[11,4,44]],O,3.4);
 return s+box2(238,46,64,62)+bar(247,60,34)+bar(247,75,46)+bar(247,90,26)+`<path d="M214 78H238" stroke="${B}" stroke-width="1.6"/>`};
// architecture, structure, services: three objects
A.fields=()=>{let s='';at(66,104,.62);s+=box(-44,-34,0,88,68,46,W,M,W)+poly([[-44,34,46],[44,34,46],[44,0,76],[-44,0,76]],P)+poly([[44,34,46],[44,-34,46],[44,0,76]],M)+poly([[-10,34,0],[10,34,0],[10,34,30],[-10,34,30]],B);
 at(160,104,.62);for(const [x,y] of [[-40,-34],[34,-34],[-40,28],[34,28]])s+=box(x,y,0,8,8,64,W,M,P);s+=box(-40,-34,64,82,8,9,W,M,P)+box(-40,-34,64,8,70,9,W,M,P)+box(34,-34,64,8,70,9,W,M,P)+box(-40,28,64,82,8,9,W,O,O);
 at(252,92,.62);s+=box(-6,-52,4,20,44,20,W,M,P)+box(-56,-10,0,116,30,28,W,M,P);for(const x of [-26,6,36])s+=line([[x,20,0],[x,20,28],[x,-10,28]],N,1);
 return s+[66,160,252].map(x=>`<path d="M${x} 134V146" stroke="${B}" stroke-width="1.8"/>`).join('')+`<path d="M66 146H252" stroke="${B}" stroke-width="1.8"/><circle cx="160" cy="146" r="5" fill="${O}"/>`};
// what is above a ceiling
A.ceiling=()=>{let s=`<path d="M24 24H296V40H24Z" fill="${M}" stroke="${N}" stroke-width="1.6"/><path d="M24 96H296V101H24Z" fill="${W}" stroke="${N}" stroke-width="1.6"/><path d="M24 101H296V154H24Z" fill="${W}"/><path d="M24 154H296" stroke="${N}" stroke-width="3"/>`;
 s+=`<path d="M60 40H88V44H76.500V66H88V70H60V66H71.500V44H60Z" fill="${B}" stroke="${N}" stroke-width="1.2"/>`+box2(112,52,74,30,P)+`<path d="M131 52V82M149 52V82M167 52V82" stroke="${N}" stroke-width="1"/><path d="M118 40V52M180 40V52" stroke="${N}" stroke-width="1.4"/><circle cx="214" cy="66" r="9" fill="${O}" stroke="${N}" stroke-width="1.6"/><circle cx="240" cy="66" r="6" fill="${W}" stroke="${N}" stroke-width="1.6"/><path d="M214 40V57M240 40V60" stroke="${N}" stroke-width="1.4"/>`;
 for(const x of [84,216])s+=box2(x,96,36,6,N,1,1)+`<path d="M${x} 103L${x-16} 152H${x+52}L${x+36} 103Z" fill="${P}"/>`;return s};
// a public building and its contract
A.civic=()=>{at(112,112,.86);let s=box(-66,-34,0,132,68,8,W,M,P)+box(-58,-26,8,116,52,50,W,M,M);for(const x of [-56,-34,-12,10,32,48])s+=box(x,20,8,8,8,50,W,M,W);s+=box(-62,-30,58,124,60,10,W,M,P);
 return s+box2(214,36,76,100)+bar(226,54,40)+bar(226,70,52)+bar(226,86,46)+bar(226,102,30)+`<circle cx="272" cy="118" r="10" fill="${O}"/><path d="M267.500 118l3.300 3.400 6-6.600" fill="none" stroke="#fff" stroke-width="2"/>`};
// from the plan of a small house to its model
A.start=()=>{at(150,98,.94);let s=poly([[-78,-58,0],[78,-58,0],[78,58,0],[-78,58,0]],W,N,1.4);
 for(const p of [[[-60,-42,0],[60,-42,0],[60,42,0],[-60,42,0],[-60,-42,0]],[[0,-42,0],[0,42,0]],[[0,0,0],[60,0,0]]])s+=line(p,B,3);
 s+=box(-60,-42,0,60,6,40,W,M,P)+box(-60,-36,0,6,78,40,W,M,P)+box(-6,-36,0,6,30,40,W,M,P);
 s+=box(-54,36,0,48,6,14,W,M,P)+box(-6,16,0,6,26,14,W,M,P);return s+line([[0,-42,0],[60,-42,0]],O,3)+arrow([30,-42,2],[30,-42,34])};
// one model, different jobs
A.roles=()=>{at(76,108,.6);let s='';for(const z of [0,34,68]){s+=box(-44,-36,z,88,74,7,W,M,P);if(z<68)for(const [x,y] of [[-38,-30],[28,-30],[-38,22],[28,22]])s+=box(x,y,z+7,10,10,27,W,M,P)}
 s+=`<path d="M126 88H158M158 88C178 88 176 40 200 40M158 88H200M158 88C178 88 176 136 200 136" fill="none" stroke="${B}" stroke-width="2.4"/><circle cx="158" cy="88" r="6" fill="${O}"/>`;
 [40,88,136].forEach((y,i)=>{s+=`<circle cx="216" cy="${y-7}" r="7" fill="${W}" stroke="${N}" stroke-width="1.6"/><path d="M203 ${y+15}Q203 ${y+3} 216 ${y+3}T229 ${y+15}Z" fill="${M}" stroke="${N}" stroke-width="1.6"/>`+bar(242,y-3,[44,52,36][i])+bar(242,y+8,[30,34,46][i],L)});return s};

const fs=require('fs'),path=require('path'),dir=path.join(__dirname,'..','drawings');
const svg=n=>`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${TOOLS.includes(n)?'42 0 235':'0 0 320'} 176" font-family="'Source Sans 3',Arial,Helvetica,sans-serif" stroke-linejoin="round"><rect width="320" height="176" fill="${P}"/>${A[n]()}</svg>\n`;
if(require.main===module){fs.mkdirSync(dir,{recursive:true});for(const n of Object.keys(A))fs.writeFileSync(path.join(dir,n+'.svg'),svg(n))}
module.exports={names:Object.keys(A),svg};
