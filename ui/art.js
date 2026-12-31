/* AaryaAI drawings: one language for the whole family, the hexagon pillar.
   Plain SVG strings with no outside input. Every colour is a CSS variable set in ui.css,
   so one drawing works on every vertical's ground, light or dark. */
const P='stroke-linecap="round" stroke-linejoin="round"';
const hex=(x,y,w,a='fill="var(--aa-p1)"')=>`<path d="M${x-w/2} ${y}l${w/4} ${-w*.22}h${w/2}l${w/4} ${w*.22}l${-w/4} ${w*.22}h${-w/2}z" ${a}/>`;
/* a pillar: top face centre x,y, width w, height H */
const pil=(x,y,w,H,top='var(--aa-p1)')=>{const a=w/2,b=w/4,h=w*.22;return `<path d="M${x-a} ${y}l${b} ${h}v${H}l${-b} ${-h}z" fill="var(--aa-p3)"/><path d="M${x-b} ${y+h}h${a}v${H}h${-a}z" fill="var(--aa-p2)"/><path d="M${x+b} ${y+h}l${b} ${-h}v${H}l${-b} ${h}z" fill="var(--aa-p4)"/>${hex(x,y,w,`fill="${top}"`)}`};
/* a standing hexagon, like the logo */
const sh=(x,y,r,a='fill="var(--aa-p2)"')=>`<path d="M${x} ${y-r}l${r*.87} ${r*.5}v${r}l${-r*.87} ${r*.5}l${-r*.87} ${-r*.5}v${-r}z" ${a}/>`;
const ln=(d,w=4,c='currentColor',x='')=>`<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${P} ${x}/>`;
const person=(x,y,s=1,c='var(--aa-pk)')=>`<g transform="translate(${x} ${y}) scale(${s})"><circle cy="-22" r="9" fill="${c}"/><path d="M-16 6v-4a16 14 0 0 1 32 0v4z" fill="${c}"/></g>`;
const tick=(x,y,s=1,c='var(--aa-pk)')=>ln(`M${x-10*s} ${y}l${7*s} ${7*s} ${14*s} ${-15*s}`,5*s,c);
const page=(x,y,w,rot=0)=>`<g transform="translate(${x} ${y}) rotate(${rot})"><path d="M0 0h${w*.7}l${w*.3} ${w*.3}v${w}H0z" fill="var(--aa-p1)"/><path d="M${w*.7} 0v${w*.3}h${w*.3}z" fill="var(--aa-p2)"/>${ln(`M${w*.16} ${w*.42}h${w*.6}M${w*.16} ${w*.64}h${w*.68}M${w*.16} ${w*.86}h${w*.46}`,w*.05,'var(--aa-pk)')}</g>`;
const term=(x,y,w,h)=>`<path d="M${x} ${y}h${w}v${h}h${-w}z" fill="var(--aa-pt)" stroke="var(--aa-p1)" stroke-width="5"/>${ln(`M${x+w*.16} ${y+h*.28}l${h*.2} ${h*.2} ${-h*.2} ${h*.2}M${x+w*.46} ${y+h*.7}h${w*.34}`,w*.05,'var(--aa-p1)')}`;
const S=(vb,b,c='')=>`<svg class="${c}" viewBox="${vb}" aria-hidden="true">${b}</svg>`;
const rnd=[[62,62],[84,94],[104,52],[120,120],[52,128],[88,146],[142,78],[160,142],[196,44],[226,60],[212,92],[250,84],[238,118],[206,128],[268,132],[180,102],[134,34],[286,64],[72,30],[262,34],[150,172],[230,164]];
/* one drawing per article, each showing the article's own idea */
const C={
'the-degradation-ladder':[0,1,2,3,4].map(i=>pil(44+58*i,52+27*i,64,500,i?'var(--aa-p1)':'var(--aa-p2)')).join('')+tick(44,50,.9,'var(--aa-p1)'),
'the-boring-interface':pil(248,92,96,500)+ln('M52 48H110L176 92M52 92H176M52 136H110L176 92M176 92H226',7)+[48,92,136].map(y=>sh(46,y,19)).join('')+hex(248,92,44,'fill="var(--aa-p3)"'),
'microsoft-foundry-two-boundary-model':sh(160,102,88,'fill="none" stroke="currentColor" stroke-width="6"')+sh(126,102,31,'fill="var(--aa-p1)"')+sh(192,68,27,'fill="var(--aa-p2)"')+sh(192,134,27,'fill="var(--aa-p3)"'),
'adlc-engineering-discipline-for-ai-agents':`<circle cx="160" cy="100" r="64" fill="none" stroke="currentColor" stroke-width="5" stroke-dasharray="1 11" stroke-linecap="round"/>`+[0,1,2,3,4,5].map(i=>{const a=(i*60-90)*Math.PI/180;return sh(160+64*Math.cos(a),100+64*Math.sin(a),22,`fill="var(${['--aa-p1','--aa-p2','--aa-p2','--aa-p3','--aa-p2','--aa-p2'][i]})"`)}).join('')+tick(160,102,1.5,'currentColor'),
'ai-architecture-blueprint-multi-agent-privacy-first':[160,124,88,52].map((y,i)=>pil(160,y,176-i*8,15,i===3?'var(--aa-p1)':'var(--aa-p2)')).join(''),
'what-is-a-vector-database':ln('M180 102L142 78M180 102L212 92M180 102L206 128M180 102L160 142',4)+`<circle cx="180" cy="102" r="58" fill="none" stroke="currentColor" stroke-width="3" stroke-dasharray="7 8"/>`+rnd.map((p,i)=>`<circle cx="${p[0]}" cy="${p[1]}" r="${i===15?12:[6,10,13,7].includes(i)?9:6}" fill="var(${i===15?'--aa-p1':[6,10,13,7].includes(i)?'--aa-p2':'--aa-p3'})"/>`).join(''),
'rag-vs-agentic-rag':ln('M52 54H268',6)+[52,160,268].map((x,i)=>sh(x,54,25,`fill="var(${i===2?'--aa-p1':'--aa-p2'})"`)).join('')+ln('M52 150H122M198 150H268',6)+`<circle cx="160" cy="146" r="38" fill="none" stroke="currentColor" stroke-width="6"/>`+ln('M188 128l12-2-3 12',6)+sh(52,150,20,'fill="var(--aa-p2)"')+sh(268,150,25,'fill="var(--aa-p1)"')+sh(160,146,17,'fill="var(--aa-p3)"'),
'llm-observability':ln('M40 26V176',4)+[[52,30,66,2],[70,58,44,3],[84,86,204,1],[96,114,58,3],[108,142,84,2]].map(b=>`<path d="M${b[0]} ${b[1]}h${b[2]}v18h${-b[2]}z" fill="var(--p${b[3]})"/>`).join('')+ln('M262 34v24M262 72v1',6),
'context-budget-rule':`<path d="M32 66h256v68H32z" fill="var(--aa-p3)"/><path d="M186 66h102v68H186z" fill="var(--aa-p1)"/>`+[0,1,2,3,4,5,6].map(i=>ln(`M${40+20*i} 130l20-60`,5,'var(--aa-p2)')).join('')+ln('M32 158v10h154v-10M32 52V42',4),
'order-bot-domain-boundary':sh(160,102,90,'fill="none" stroke="currentColor" stroke-width="5" stroke-dasharray="14 12"')+`<path d="M108 92a52 42 0 0 1 104 0z" fill="var(--aa-p2)"/><path d="M104 98h112l-12 14-14-6-14 8-16-8-16 8-14-7-14 5z" fill="var(--aa-p1)"/><path d="M108 118h104v14H108z" fill="var(--aa-p3)"/><path d="M108 138h104a14 14 0 0 1-14 14h-76a14 14 0 0 1-14-14z" fill="var(--aa-p2)"/>`+ln('M138 74h1M160 66h1M182 76h1',6,'var(--aa-p1)'),
'guardrails-are-not-constraints':`<path d="M136 24h48L268 200H52z" fill="var(--aa-p3)"/>`+ln('M160 36v18M160 76v26M160 128v34',7,'var(--aa-p1)')+ln('M120 30L26 178M200 30l94 148',9,'var(--aa-p1)')+ln('M100 62v18M74 102v24M44 150v30M220 62v18M246 102v24M276 150v30',6),
'agents-are-a-new-execution-layer':pil(160,160,170,20,'var(--aa-p3)')+pil(160,120,170,18,'var(--aa-p2)')+pil(160,54,170,18)+ln('M160 48l-13-9M160 48',1,'none')+`<path d="M146 45h28M160 38v14" stroke="var(--aa-pk)" stroke-width="6" stroke-linecap="round"/>`};
export const cover=id=>S('0 0 320 200',C[id]||pil(160,90,120,120));
export const scenes={
articles:S('0 0 440 300',pil(90,232,120,500,'var(--aa-p2)')+pil(350,200,130,500,'var(--aa-p2)')+pil(222,246,150,500,'var(--aa-p2)')+page(60,96,96,-7)+page(302,40,112,6)+page(160,62,130)),
'use-cases':S('0 0 440 300',ln('M66 232L160 176L262 214L352 132',7)+pil(66,232,104,500,'var(--aa-p2)')+pil(160,176,104,500,'var(--aa-p2)')+pil(262,214,104,500,'var(--aa-p2)')+pil(362,126,136,500)+person(362,130,1.9)+ln('M54 224h24M54 233h24M54 242h14',4.5,'var(--aa-pk)')+`<circle cx="157" cy="173" r="9" fill="none" stroke="var(--aa-pk)" stroke-width="4.5"/>`+ln('M164 180l8 7',5,'var(--aa-pk)')+ln('M252 222l3-9 15-9 5 7-15 9z',4.5,'var(--aa-pk)')),
labs:S('0 0 440 300',pil(66,248,110,500,'var(--aa-p2)')+pil(376,196,116,500,'var(--aa-p2)')+pil(222,244,190,500)+term(116,44,212,154)+tick(66,248,1.7)+tick(376,196,1.8)),
exams:S('0 0 440 300',pil(76,232,112,500,'var(--aa-p2)')+pil(176,184,112,500,'var(--aa-p2)')+pil(276,136,112,500,'var(--aa-p2)')+pil(376,92,120,500)+[[76,232],[176,184],[276,136]].map(p=>tick(p[0],p[1],1.5)).join('')+ln('M376 94V22',5)+`<path d="M378 22h52l-13 15 13 15h-52z" fill="var(--aa-p1)"/>`)};
/* the steps of a use case as a strip; a person's steps are raised */
export const flow=(f,cl='')=>{const n=f.length,g=300/n,w=Math.min(58,g*.86),at=i=>20+g*(i+.5),y=i=>f[i]?46:84;return S('0 0 340 150',ln(f.map((_,i)=>(i?'L':'M')+at(i)+' '+y(i)).join(''),4)+f.map((h,i)=>pil(at(i),y(i),w,500,h?'var(--aa-p1)':'var(--aa-p2)')+(h?person(at(i),y(i)+2,w/64):'')).join(''),cl)};
/* four small pillars for a path: solid if written, outlined if not, ticked when done */
export const steps=(st)=>S('0 0 300 150',st.map((s,i)=>{const x=48+68*i,y=100-22*i;return s?pil(x,y,74,130,s===2?'var(--aa-p1)':'var(--aa-p2)')+(s===2?tick(x,y,1):''):`<g fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="5 6" opacity=".7">${hex(x,y,70,'')}<path d="M${x-35} ${y}v130M${x-17} ${y+16}v130M${x+17} ${y+16}v130M${x+35} ${y}v130"/></g>`}).join(''));
