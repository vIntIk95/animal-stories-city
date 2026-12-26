const walkers=(()=>{
const outline='#141829',hairColors=['#222139','#4c273b','#20253d','#743f32','#282039','#171b30','#ad6545','#48405d','#241c2a','#91384b','#dfba7c','#302035','#282946','#1e2133','#192337','#775374']
const clothes=['#ea9648','#314d8c','#ac3747','#426979','#dbbaba','#384055','#6785b3','#e897aa','#8f9ec1','#477674','#4b405e','#8d445e','#e7c68e','#247298','#e38536','#263650','#815378','#ede0ca','#2e4876','#ba613b']
const skin=['#ffc5a2','#f4ac87','#ffe1c1','#d99370','#ffd8b4','#edac91','#f1b58b','#ad725e']
const pants=['#232640','#27304b','#374971','#242033','#59547b','#453438','#1a2636','#202334']
const tau=2*Math.PI
function hash(s){let h=2166136261;for(const c of s){h=Math.imul(h^c.charCodeAt(0),16777619)}return h>>>0}
function style(id){
let s=hash(id)
function roll(n){s=(Math.imul(s,1664525)+1013904223)>>>0;return Math.floor(n*s/4294967296)}
const pick=a=>a[roll(a.length)]
return {coat:pick(clothes),hair:pick(hairColors),face:pick(skin),legs:pick(pants),bag:pick(pants),hairstyle:roll(6),look:roll(6),hat:roll(8),umbrella:roll(7)===1,umbrellaTint:pick(['#c2e8ff','#ffc1c8','#a7b6ff','#ffd39c']),height:.89+roll(20)/100,shoe:pick(['#e4dcdd','#323552','#cb8355','#e7e1d4']),pack:roll(4)!=0}
}
function paint(g,a,phase,walking){
const {coat,hair,face,legs,bag,hat,hairstyle,look}=a
const wave=Math.sin(phase),stride=walking?wave:0
const rise=walking?2.3*Math.cos(2*phase):Math.sin(phase)*.7
const hip=-69+rise
const dark='#080c22',edge='#96dbff',lamp='#ffcb8a'
g.lineCap='round';g.lineJoin='round'
function path(d,col,stroke=outline,w=1.55){
let p=new Path2D(d)
if(col){g.fillStyle=col;g.fill(p)}
if(stroke){g.strokeStyle=stroke;g.lineWidth=w;g.stroke(p)}
}
function line(d,col,w=1){path(d,null,col,w)}
function oval(x,y,w,h,col,rot=0){g.fillStyle=col;g.beginPath();g.ellipse(x,y,w,h,rot,0,tau);g.fill()}
function link(x,y,X,Y,w,color){
g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.strokeStyle=color;g.stroke()
}
function limb(x,y,j,k,u,v,size,color){
for(const [w,c] of [[size+2.6,outline],[size,color]]){
link(x,y,j,k,w,c);link(j,k,u,v,w*.82,c)
}
link(x-2,y,j-2,k,size*.38,'#0e13384d');link(j-2,k,u-2,v,size*.31,'#0a163753')
link(j+size*.39,k+2,u+size*.35,v-1,.85,'#ffe9c3aa')
}
function leg(side){
const swing=side*stride
let root=side*3-1,ankle=side*6+18*swing
const lift=walking?Math.max(0,side*Math.cos(phase)):0
let ay=-7-11*lift,dx=ankle-root,dy=ay-hip,D=Math.hypot(dx,dy)
const bend=Math.min(19,Math.sqrt(Math.max(4,32.7*32.7-D*D/4)))
let knee=(root+ankle)*.5+bend*dy/D,kneeY=(hip+ay)*.5-bend*dx/D
const pantsCol=side<0?'#222539':legs
const slim=look===1||look===4
limb(root,hip,knee,kneeY,ankle,ay-1,slim?10:13,pantsCol)
if(!slim)path('M'+(knee-6)+' '+(kneeY-2)+'l5 4 -4 1 4 2',null,'#0a0c1eaa')
g.save();g.translate(ankle,ay);g.rotate(.55*lift-.13*Math.max(0,swing))
path('M-5 -3L4 -3Q6 1 13 3Q17 5 13 7L-5 7Q-7 4 -5 -3Z',side<0?'#555370':a.shoe)
line('M-5 5Q2 7 14 5','#fae2cf',1.8);line('M3 0L6 -1M5 2L8 1','#fff',1.1);g.restore()
}
leg(-1);leg(1)
g.save();g.translate(0,rise)
const longCoat=look===1||look===5
const shortSkirt=look===4
const xHand=9-stride*14
if(a.umbrella){line('M11 -86L-2 -178','#2c2844',3);line('M11 -86L-2 -178','#fff2ce',1)}
const backArm=a.umbrella?[11,-86]:[12+stride*13,-66]
oval(...backArm,4.2,5.3,face)
limb(7,-100,9+stride*7,-84,backArm[0],backArm[1]-1,10,coat)
if(shortSkirt)path('M-13 -76L10 -76L19 -51Q2 -47 -20 -52Z','#353451')
if(shortSkirt)line('M-17 -54Q0 -50 17 -54','#f5e1bb')
path('M0 -123L11 -123L10 -104L0 -107Z',face)
path(longCoat?'M-10 -107Q1 -112 12 -104L17 -88L13 -78L19 -48Q1 -43 -23 -50L-15 -74L-17 -86Z':'M-10 -107Q1 -112 12 -104L17 -90L15 -77L17 -66Q2 -61 -16 -66L-15 -76L-17 -90Z',coat)
path('M-11 -105Q-9 -87 5 -72L-8 -73L2 -66L-15 -66L-16 -87Z','#13113358',null)
line('M10 -103Q16 -80 11 -68M2 -76L10 -78',outline,1.2)
line('M13 -100L16 -89L15 -83M12 -74L14 -69',lamp,1.3)
if(longCoat){line('M11 -78L15 -49M-11 -70L-16 -51','#2323399d',1.1);oval(8,-76,1.6,1.6,lamp);oval(9,-67,1.6,1.6,lamp)}
else line('M-14 -69Q-2 -65 15 -69',outline,1.5)
if(a.pack){
path('M-15 -104Q-27 -106 -30 -93L-33 -72Q-32 -66 -18 -68L-13 -72L-11 -96Z',bag)
path('M-31 -86Q-24 -89 -23 -83L-24 -72L-34 -73Z',bag)
line('M-30 -92Q-28 -102 -20 -102M-32 -84L-26 -84',edge,1.25)
line('M-19 -98Q-5 -115 2 -100L1 -81L-15 -74',outline,4)
line('M-19 -99Q-6 -114 1 -101L1 -83','#6e7890',1.6)
oval(-25,-90,2,2,'#ffb25d')
}
if(look===1||look===3){
path('M-13 -111Q-4 -105 14 -111L15 -103Q3 -98 -13 -103Z',look===1?'#ba304b':'#f3d09f')
path('M-10 -108Q-21 -100 -27 -108L-26 -100L-37 -106Q-22 -91 -8 -104Z',look===1?'#ba304b':'#f3d09f')
}else path('M-11 -110Q-23 -106 -21 -96Q-7 -94 5 -108Z',coat)
const elbow=-7-stride*9
oval(xHand-3,-62-Math.abs(stride)*4,4.25,5.6,outline);oval(xHand-2,-62-Math.abs(stride)*4,3.8,5.1,face)
limb(-7,-99,elbow,-81,xHand-3,-66-Math.abs(stride)*4,11.8,coat)
line('M-11 -100L-11 -96M-11 -93L-11 -90',edge,1.3)
if(hairstyle===1||hairstyle===4){
path('M-7 -132Q-21 -123 -17 -112Q-16 -98 -25 -95Q-9 -92 -7 -103L-3 -97L1 -123Z',hair)
line('M-13 -126Q-19 -106 -18 -103','#bbddfd80',1.5)
}
g.save();g.translate(4,-124);g.rotate(stride*.033)
path('M-12 -4Q-7 -18 6 -14Q16 -12 14 -2L17 2L14 3L13 9L10 13Q3 14 -7 7Z',face)
path('M-7 -8L14 -6L11 -2L1 0L-1 6L5 12L-7 7Z','#b64e514e',null)
path('M-11 10L-15 2L-18 4L-15 -7L-18 -9L-11 -12L-13 -15L-3 -17Q9 -22 14 -12L18 -13L14 -9L17 -4L8 -8L10 -3L4 -6L1 2L-4 3L-6 10L-9 7Z',hair)
if(hairstyle===2||hairstyle===5){
path('M-10 -6Q-25 -18 -25 0Q-25 7 -33 13Q-18 13 -19 0Q-19 -8 -12 -3Z',hair)
oval(-14,-6,2.4,3,'#e45873')
}else if(hairstyle===1){
oval(-8,-16,8.5,7.5,hair);line('M-15 -18Q-12 -25 -6 -23',edge)
}
if(hat<2){
path('M-15 -4Q-17 -20 1 -20Q12 -20 15 -10L22 -8L21 -6Q6 -8 -15 -4Z',coat)
line('M-14 -10Q-9 -20 2 -19','#c2eeff',1.4)
}else line('M-15 -8Q-10 -15 0 -16L-4 -13L3 -15','#9ad9ff97',1.3)
oval(-2,3,3.1,3.9,face);oval(10,1,1.7,2.5,dark);oval(10,0,.65,.7,'white')
line('M8 -2L12 -2M10 7L13 6','#613540',.9)
if(hat===4){line('M-9 -12Q-2 -21 0 1','#7087a6',3);oval(-2,3,5,6,dark);oval(-2,3,3.7,4.8,'#5d708c');oval(-2,3,2,2,edge)}
g.restore()
if(a.umbrella){
const shade=a.umbrellaTint
path('M-55 -147Q-44 -180 -3 -181Q33 -183 53 -155Q39 -163 25 -153Q6 -160 -10 -151Q-28 -157 -37 -147Q-46 -152 -55 -147Z',shade+'85','#e8f4ff',1.6)
line('M-37 -147Q-32 -175 -3 -181Q9 -176 25 -153M-10 -151Q-12 -170 -3 -181L-4 -186M-1 -181Q30 -175 43 -158','#d9faff',1.25)
line('M-38 -166Q-25 -177 -12 -178','#fff',2.4)
}
g.restore()
}
const cache=new Map()
function companion(g,p,t,scale){
const dog=p.pet===1, coat=dog?'#ce753f':'#9aa3b5', cream='#ffead1', dark='#262138'
const phase=p.pause>0?0:Math.sin(p.stride*2*tau)
g.save();g.translate(p.petX,p.petY);g.scale(p.dir*scale,scale)
g.lineWidth=1.6;g.lineCap='round';g.lineJoin='round'
function draw(path,color,stroke=dark,weight=1.5){
const shape=new Path2D(path)
if(color){g.fillStyle=color;g.fill(shape)}
if(stroke){g.strokeStyle=stroke;g.lineWidth=weight;g.stroke(shape)}
}
function oval(x,y,w,h,color,stroke){
g.beginPath();g.ellipse(x,y,w,h,0,0,tau);g.fillStyle=color;g.fill()
if(stroke){g.strokeStyle=stroke;g.lineWidth=1.5;g.stroke()}
}
oval(0,0,27,4,'#10163277')
for(let side of [-1,1]){
for(let root of [-11,10]){
const x2=root+side*phase*(root<0?6:-6)
draw('M'+root+' -15L'+x2+' -2h2',null,dark,6)
draw('M'+root+' -15L'+x2+' -2h2',null,side>0?cream:'#b8978d',3.3)
}
}
g.translate(0,Math.abs(phase)*1.5)
g.save();g.translate(-13,-15);g.rotate(.15*Math.sin(t*7))
const tail=dog?'M0 0Q-16 -5 -12 -13C-11 -21 3 -18 -3 -12':'M0 0C-22 0 -12 -29 -22 -23'
draw(tail,null,dark,dog?9:7);draw(tail,null,coat,dog?6:4)
if(dog)draw('M-3 -12Q-1 -17 -6 -16',null,cream,5)
g.restore()
oval(-1,-16,18,dog?10:8,coat,dark)
draw('M-14 -14Q1 -10 15 -18Q9 -1 -11 -9Z',cream,null)
oval(14,-20,7,9,cream,dark)
draw('M9 -21L18 -17',null,'#db435a',3)
const ears='M8 -29L6 -40L16 -34L23 -41L26 -30Q32 -20 20 -20Q9 -19 8 -29Z'
draw(ears,coat)
if(!dog)draw('M-7 -23l2 5 1-5m4 0 2 4 2-4M14 -33l2 5 2-5',null,'#54516c',2)
oval(20,-25,dog?10:8,5,cream)
oval(21,-30,1.8,2,dark);oval(dog?29:26,-26,2,1.6,dark)
draw('M22 -23l3 1 2-2',null,dark,1)
g.restore()
}
function render(g,p,scale,clock){
const a=p.style
const fr=p.pause>0?16:Math.floor(p.stride*16)%16
const key=p.variant*17+fr
let canvas=cache.get(key)
if(!canvas){
canvas=document.createElement('canvas')
const d=1.25
canvas.width=120*d;canvas.height=196*d
const ctx=canvas.getContext('2d')
ctx.setTransform(d,0,0,d,60*d,191*d)
paint(ctx,a,fr*tau/16,fr!==16)
if(cache.size>=610)cache.delete(cache.keys().next().value)
cache.set(key,canvas)
}
g.save();g.translate(p.x,p.y);g.scale(p.dir*scale,scale)
g.save();g.scale(1,-.60);g.globalAlpha=.16;g.drawImage(canvas,-60,-191,120,196);g.restore()
g.fillStyle='#08082280';g.beginPath();g.ellipse(0,0,26,6,0,0,tau);g.fill()
g.drawImage(canvas,-60,-191,120,196);g.restore()
}
return {style,render,hash,companion}
})()
;
const world=(()=>{
const W=1672,H=941,TAU=Math.PI*2
const names=['Сакура','Площадь кита','Лесной парк','Гавань']
const files=['sakura','whale','park','harbor']
const tones=['#ff92ca','#5aefff','#65fccc','#adbcff']
const imgs=files.map(n=>{const im=new Image();im.src=n+'.png';return im})
const ready=Promise.all(imgs.map(im=>im.decode()))
const nodes=[],edges=[],starts=[[],[],[],[]]
const dist=(a,b)=>Math.hypot(a.x-b.x,a.y-b.y)
function add(d,x,y){
let n=nodes.find(n=>n.x===x+d*W&&n.y===y)
if(!n){n={x:x+d*W,y,to:[]};nodes.push(n)}
return n
}
function road(d,...xy){
let prev
for(const [x,y] of xy){
const next=add(d,x,y)
if(prev&&!prev.to.includes(next)){
prev.to.push(next);next.to.push(prev)
const edge=[prev,next];edges.push(edge)
if(dist(prev,next)>83)starts[d].push(edge)
}
prev=next
}
}
road(0,[75,702],[292,675],[520,732],[830,706],[1080,745],[1360,698],[1530,748],[1672,736])
road(0,[292,675],[234,562],[404,470],[435,365],[596,301],[736,268])
road(0,[404,470],[563,534],[776,570],[991,564],[1202,486],[1188,373],[1230,275],[1210,213])
road(0,[1202,486],[1391,565],[1530,748])
road(0,[563,534],[520,732],[664,841],[951,825],[1080,745])
road(0,[776,570],[830,706],[991,564])
road(0,[1202,486],[1360,698])
road(0,[292,675],[381,818],[664,841])
road(0,[951,825],[1260,834],[1530,748])
road(1,[0,736],[230,730],[375,666],[640,624],[851,686],[1063,725],[1128,823],[1274,754],[1454,656],[1672,642])
road(1,[375,666],[399,560],[403,420],[300,370],[228,336])
road(1,[403,420],[453,318],[567,270],[645,253])
road(1,[640,624],[822,515],[1020,501],[1178,456],[1260,487],[1454,656])
road(1,[851,686],[822,515])
road(1,[1063,725],[1034,591],[1020,501])
road(1,[1178,456],[1140,383],[1112,318],[1060,273])
road(1,[1260,487],[1250,615],[1274,754])
road(1,[1260,487],[1350,443])
road(1,[375,666],[560,784],[778,839],[946,790],[1063,725])
road(1,[560,784],[851,686])
road(2,[0,642],[224,656],[437,696],[642,660],[852,717],[1045,677],[1277,694],[1455,724],[1672,760])
road(2,[224,656],[340,554],[350,450],[470,400],[605,364])
road(2,[340,554],[538,594],[812,582],[1096,580],[1301,530],[1284,449],[1260,383])
road(2,[538,594],[437,696],[300,798],[124,766],[224,656])
road(2,[812,582],[852,717],[752,840],[533,807],[437,696])
road(2,[1096,580],[1045,677],[1126,805],[1300,833],[1455,724],[1301,530])
road(2,[1301,530],[1277,694])
road(2,[752,840],[1126,805])
road(3,[0,760],[218,725],[418,680],[618,714],[806,680],[996,752],[1203,682],[1396,739],[1560,796])
road(3,[418,680],[447,575],[418,448],[420,373],[515,331],[563,287])
road(3,[447,575],[651,620],[847,578],[1078,601],[1215,501],[1230,431],[1176,395])
road(3,[651,620],[618,714],[493,825],[203,824],[218,725])
road(3,[847,578],[806,680],[759,834],[493,825])
road(3,[1078,601],[1203,682],[1215,501])
road(3,[759,834],[996,752],[1124,837],[1396,739])
const count=()=>nodes.length
const district=x=>Math.min(3,Math.max(0,Math.floor(x/W)))
const rnd=()=>Math.random()
function point(p){
const u=p.run/p.length
p.roadX=p.from.x+(p.to.x-p.from.x)*u
p.roadY=p.from.y+(p.to.y-p.from.y)*u+Math.sin(u*Math.PI)*p.lane
p.x=p.roadX+p.dx;p.y=p.roadY+p.dy
}
function route(p,from,to,offset=0){
p.from=from;p.to=to;p.dir=to.x>from.x?1:-1;p.length=dist(from,to);p.run=offset*p.length
p.lane=(rnd()-.5)*Math.min(34,p.length*.18)
point(p)
}
const scenic=[[[453,318],[567,270]],[[778,839],[946,790]],[[1178,456],[1260,487]]]
function spawn(item,index,people,isNew){
const variant=walkers.hash(item.id)%45
const p={...item,variant,dx:0,dy:0,pet:item.anonymous?(index%9===2?1:index%13===4?2:0):(index===1?1:0),style:walkers.style('rain'+variant),speed:38+24*rnd(),pause:0,stride:rnd(),born:isNew?performance.now():-5000}
const d=item.anonymous?index%4:([1,1,1,0,2,3][index]??index%4)
if(!item.anonymous&&index<3){
const [a,b]=scenic[index];route(p,add(1,...a),add(1,...b),.35)
p.pause=1.5+index
}else{
let best=-1,choice
for(let j=0;j<24;j++){
const [a,b]=starts[d][Math.floor(rnd()*starts[d].length)]
const candidate=rnd()<.5?[a,b,rnd()]:[b,a,rnd()]
route(p,...candidate)
const clearance=people.reduce((min,k)=>Math.min(min,Math.hypot(p.x-k.x,1.35*(p.y-k.y))),Infinity)
if(clearance>best){choice=candidate;best=clearance}
if(best>155)break
}
route(p,...choice)
}
return p
}
function advance(p,dt){
if(p.pause>0){p.pause=Math.max(0,p.pause-dt);return}
const length=p.speed*dt
p.run+=length;p.stride=(p.stride+length/86)%1
if(p.run>=p.length){
const from=p.to
let options=from.to.filter(n=>n!==p.from)
if(!options.length)options=from.to
const dest=options[Math.floor(rnd()*options.length)]
if(options.length===1&&from.to.length===1||rnd()<.09)p.pause=.7+rnd()*3
route(p,from,dest)
}else point(p)
}
function avoid(crowd,dt){
for(const p of crowd){p.fx=0;p.fy=0}
const bucket=new Map()
for(const p of crowd){
const col=Math.floor(p.x/85),row=Math.floor(p.y/116)
for(let i=col-1;i<=col+1;i++)for(let j=row-1;j<=row+1;j++){
const others=bucket.get(i+j*1024)
if(!others)continue
for(const q of others){
const x=p.x-q.x,y=(p.y-q.y)*.65,r=Math.hypot(x,y)
const space=27+(p.y+q.y)*.023
if(r>=space)continue
const k=(space-r)*.62
const f=(Math.abs(x)<.01?1:x/Math.max(1,r))*k,h=(Math.abs(y)<1?(p.dir>0?-1:1):y/r)*k
p.fx+=f;q.fx-=f;p.fy+=h;q.fy-=h
}
}
const key=col+row*1024
if(!bucket.has(key))bucket.set(key,[])
bucket.get(key).push(p)
}
const pace=1-Math.exp(-dt*5.5)
for(const p of crowd){
p.dx=Math.max(-27,Math.min(27,p.dx+pace*(p.fx-.21*p.dx)))
p.dy=Math.max(-23,Math.min(23,p.dy+pace*(p.fy-.22*p.dy)))
p.x=p.roadX+p.dx;p.y=p.roadY+p.dy
if(p.pet){
const target=p.x-54*p.dir
if(p.petX==null){p.petX=target;p.petY=p.y}
const step=1-Math.exp(-dt*3.1)
p.petX+=(target-p.petX)*step;p.petY+=(p.y+11-p.petY)*step
}
}
}
function glow(g,x,y,r,color,strength){
const light=g.createRadialGradient(x,y,0,x,y,r)
light.addColorStop(0,color);light.addColorStop(1,color+'00')
g.globalAlpha=strength;g.fillStyle=light;g.fillRect(x-r,y-r,2*r,2*r);g.globalAlpha=1
}
function scene(g,d,t,staticMode){
g.save();g.translate(W*d,0)
g.drawImage(imgs[d],0,0,W,H)
if(!staticMode){
g.globalCompositeOperation='lighter'
if(d===1||d===3){
const cx=d===1?830:815
glow(g,cx,220,220,'#2fbfff',.10+.04*Math.sin(t*2))
for(let i=0;i<93;i++){
let u=(t*(.22+i%4*.045)+i*.049)%1
const x=cx+Math.sin(i*741.9)*(d===1?177:162),y=(d===1?418:442)-u*(d===1?317:231)
g.fillStyle='rgba(99,228,255,'+(.78*Math.sin(u*Math.PI))+')'
g.fillRect(x,y,1+i%3,1+i%4)
}
}
if(d===3){
glow(g,1422,53,60,'#ffb05d',.3+.3*Math.sin(t*1.6))
for(let i=0;i<70;i++){
g.fillStyle='rgba(174,227,255,'+(.17+.16*Math.sin(i+t*2))+')'
g.fillRect(584+(i*137)%395,130+(i*61)%142,5+Math.sin(i+t)*4,1.4)
}
}
if(d===2)for(let i=0;i<32;i++){
const x=600+Math.cos(i*13.4+t*.19)*413+10*i,y=270+164*Math.sin(i*7.7+t*.29)
glow(g,x,y,8,'#f1e450',.54+.4*Math.sin(i*26+t*1.8))
}
if(d===0){
g.globalCompositeOperation='source-over'
for(let i=0;i<60;i++){
let x=(i*341.3+t*21)%W+25*Math.sin(t+i),y=(i*111.81+t*(30+i%18))%H
g.beginPath();g.ellipse(x,y,2+1.6*Math.cos(t*2+i),5,t+i,0,TAU);g.fillStyle='#ffaccfbc';g.fill()
}
}
}
g.restore()
}
function seam(g,d){
g.save();g.translate(W*d,0)
const bottom=[0,707,588,663][d]
const grad=g.createLinearGradient(-33,0,33,0)
for(const [k,col] of [[0,'#1b2439'],[.12,'#405274'],[.22,'#1c2a43'],[.62,'#111831'],[.90,'#3b465c'],[1,'#11182f']])grad.addColorStop(k,col)
g.fillStyle=grad;g.fillRect(-33,0,66,bottom)
g.fillStyle='#0a1125';g.fillRect(-39,bottom-34,78,37)
g.fillStyle=tones[d];g.fillRect(-31,0,2,bottom-34);g.fillRect(29,0,2,bottom-34)
g.fillRect(-39,bottom-14,78,4)
for(let j=0;j<2;j++){
const sign=j===0?d-1:d
g.fillStyle='#071027';g.strokeStyle=tones[sign];g.lineWidth=2
g.beginPath();g.roundRect(-53,310+57*j,106,46,10);g.fill();g.stroke()
g.fillStyle='#fff';g.textAlign='center';g.font='600 14px Segoe UI, sans-serif'
g.fillText(j?names[sign]+' →':'← '+names[sign],0,339+57*j,96)
}
g.globalAlpha=.52;g.fillStyle='#6ccfff';g.fillRect(-1,bottom+3,2,H-bottom)
g.globalAlpha=1;g.restore()
}
return {W,H,names,ready,spawn,advance,avoid,scene,seam,district,tones,nodes,edges}
})()
;
'use strict'
const $=id=>document.getElementById(id)
const map=$('map'),g=map.getContext('2d',{alpha:false}),nick=$('nick')
const {W,H,district,names}=world
const nav=Array.from(document.querySelectorAll('nav button'))
const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
const clamp=(v,lo,hi)=>Math.min(hi,Math.max(lo,v))
let people=[],totalKnown=false,lastUpdate=0,focused=null,active=1,selectedArea=-1
let width=0,height=0,D=1,z=1,base=1,cx=W*1.5,cy=H/2,travel=null,overview=false
let labels=[],views=[],prev=0,loading=false
function resize(){
width=innerWidth;height=innerHeight;D=Math.min(devicePixelRatio,2)
map.width=Math.round(width*D);map.height=Math.round(height*D)
base=Math.max(height/H,width/(4*W))
if(travel)cx=travel.x;z=districtZoom();cy=H/2;travel=null;limit()
}
function limit(){
cx=clamp(cx,width/(2*z),4*W-width/(2*z))
cy=clamp(cy,height/(2*z),H-height/(2*z))
}
function districtZoom(){return Math.max(base,Math.min(width/W,base*1.17))}
function moveCamera(x,y,k){
travel={x,y,k,start:performance.now(),fromX:cx,fromY:cy,fromZ:z,duration:reduced?0:Math.min(940,380+Math.abs(cx-x)*.12)}
}
function closeMenus(){
$('about').hidden=true;$('city').setAttribute('aria-expanded','false')
document.querySelector('.find').classList.remove('active')
$('list').replaceChildren();nick.blur();nick.value='';$('clear').hidden=true
}
function go(d){
stopFollow();closeMenus();overview=false
moveCamera(W*(d+.5),H/2,districtZoom())
}
function markDistrict(d){
if(active===d)return
active=d
nav.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===d)))
}
function camera(time,dt){
if(travel){
let a=travel,frac=a.duration?clamp((time-a.start)/a.duration,0,1):1
const k=frac*frac*(3-2*frac)
cx=a.fromX+(a.x-a.fromX)*k;cy=a.fromY+(a.y-a.fromY)*k;z=a.fromZ+(a.k-a.fromZ)*k
if(frac===1)travel=null
}else if(focused){
const k=1-Math.exp(-dt*9)
cx+=(focused.x-cx)*k;cy+=(focused.y-68-cy)*k
}
limit()
markDistrict(overview?-1:district(cx))
if(focused&&district(focused.x)!==selectedArea)focusCard(focused)
}
function project(){
const v=[]
if(!overview){
v.push({x:width/2-cx*z,y:height/2-cy*z,z,left:0,top:0,w:width,h:height,d:-1})
}else{
const columns=width/height>1.0?2:1,rows=4/columns
const available=height-(height<520?107:163),pad=width<600?7:12
const scale=Math.max(.035,Math.min((width-2*pad-12-(columns-1)*pad)/columns/W,(available-pad*(rows-1))/rows/H))
const w=W*scale,h=H*scale
const left=(width-w*columns-pad*(columns-1))/2,top=(height-h*rows-pad*(rows-1))/2-3
for(let i=0;i<4;i++){
let x=left+(i%columns)*(w+pad),y=top+Math.floor(i/columns)*(h+pad)
v.push({x:x-i*w,y,z:scale,left:x,top:y,w,h,d:i})
}
}
return v
}
const posScale=p=>p.style.height*(.42+.00077*p.y)
const nickOf=p=>p.handle||p.n||'Анонимный житель'
function rect(x,y,w,h,r,fill,bd){
g.beginPath();g.roundRect(x,y,w,h,r);g.fillStyle=fill;g.fill()
if(bd){g.lineWidth=1.1;g.strokeStyle=bd;g.stroke()}
}
function plate(p,x,y,f){
const message=nickOf(p),text=message.length>26?Array.from(message).slice(0,23).join('')+'…':message
const fs=width<=600?12:clamp(width/109,13,16)
g.font='bold '+fs+'px "Segoe UI", Arial'
const w=Math.min(width-20,Math.ceil(g.measureText(text).width+21)),h=fs+12
let a=clamp(x-w/2,5,width-w-5),b=y-h-6
if(x<0||x>width||y<-5||y>height+h)return
b=Math.max(b,5)
const overlap=()=>labels.some(q=>a<q.x+q.w+3&&a+w+3>q.x&&b<q.y+q.h+2&&b+h+2>q.y)
if(overlap())b-=h+4
if(overlap()||b<0)return
labels.push({x:a,y:b,w,h,p})
g.shadowColor='#081025a0';g.shadowBlur=6
rect(a,b,w,h,h/2,f?'#55edff':'rgba(9,12,23,.94)',f?'#fff':'#c3edf9cc')
g.shadowBlur=0;g.fillStyle=f?'#131a30':'#fff';g.textAlign='center';g.textBaseline='middle'
g.fillText(text,a+w/2,b+h/2-.2,w-10)
}
function rain(t){
if(reduced||overview)return
g.strokeStyle='rgba(186,221,255,.21)';g.lineWidth=.85;g.beginPath()
for(let i=0;i<Math.min(190,width/8);i++){
let x=(i*847.5-t*43+width*10000)%(width+50),y=(t*(365+(i%7)*38)+i*119.4)%(height+100)
g.moveTo(x,y);g.lineTo(x-1.6,y+10+(i%4)*2)
}
g.stroke()
}
function renderView(v,t,sorted,now){
g.save()
const {x,y,z:k,left,top,w,h,d}=v
if(d!==-1){
g.beginPath();g.roundRect(left,top,w,h,13);g.clip()
}
g.translate(x,y);g.scale(k,k);g.imageSmoothingQuality=overview?'medium':'low'
const xmin=(left-x)/k,xmax=xmin+w/k
for(let j=0;j<4;j++)if(d<0?xmin<(j+1)*W&&xmax>j*W:d===j)world.scene(g,j,t,reduced||overview)
if(d<0)for(let j=1;j<=3;j++)if(xmin-62<W*j&&xmax+62>W*j)world.seam(g,j)
const visible=sorted.filter(p=>p.x>xmin-70&&p.x<xmax+70&&(d===-1||district(p.x)===d))
for(const p of visible){
const s=posScale(p)
if(p===focused){
g.beginPath();g.ellipse(p.x,p.y+1,36*s,10*s,0,0,Math.PI*2);g.strokeStyle='#72f8ff';g.lineWidth=2.3;g.stroke();g.fillStyle='#50eeff40';g.fill()
}
if(p.pet)walkers.companion(g,p,t,s)
walkers.render(g,p,s,t)
if(overview&&!p.anonymous){
g.fillStyle='#73faff';g.lineWidth=2/k;g.strokeStyle='#15364e'
g.beginPath();g.arc(p.x,p.y-161*s,3.8/k,0,Math.PI*2);g.fill();g.stroke()
}
const elapsed=(now-p.born)/1000
if(elapsed<3&&!reduced){
g.globalAlpha=clamp(1-elapsed/3,0,1)
for(let j=0;j<23;j++){
g.fillStyle=world.tones[j%4];g.fillRect(p.x+Math.sin(j*78)*elapsed*57,p.y-65-elapsed*(90+j%9*13)+elapsed*elapsed*48,4,8)
}
g.globalAlpha=1
}
}
g.restore()
if(overview){
g.font='bold 14px "Segoe UI", Arial';g.textAlign='left';g.textBaseline='middle'
const text=names[d]+'  ·  '+visible.length
rect(left+9,top+9,g.measureText(text).width+24,29,15,'#0b1429ea',world.tones[d])
g.fillStyle='white';g.fillText(text,left+21,top+23)
}else{
const named=visible.filter(p=>p===focused||!p.anonymous).sort((a,b)=>(b===focused)-(a===focused))
for(const p of named)plate(p,x+k*p.x,y+k*(p.y-posScale(p)*(p.style.umbrella?186:148)),p===focused)
}
}
function draw(now){
if(document.hidden){prev=now;requestAnimationFrame(draw);return}
const dt=prev?Math.min(.1,(now-prev)/1000):0;prev=now
for(const p of people)world.advance(p,dt)
world.avoid(people,dt)
camera(now,dt)
g.setTransform(D,0,0,D,0,0);g.fillStyle='#081326';g.fillRect(0,0,width,height)
views=project();labels=[]
const sorted=people.slice().sort((a,b)=>a===focused?1:b===focused?-1:a.y-b.y)
for(const v of views)renderView(v,now/1000,sorted,now)
rain(now/1000)
requestAnimationFrame(draw)
}
function portrait(p){
if(p.avatar&&/^https:\/\/([a-z0-9-]+\.)*(ytimg\.com|ggpht\.com|googleusercontent\.com)\//i.test(p.avatar)){
const img=new Image();img.className='avatar';img.alt='';img.referrerPolicy='no-referrer'
img.onerror=()=>img.remove();img.src=p.avatar;return img
}
const box=document.createElement('span');box.className='placeholder'
box.textContent=p.anonymous?'№':Array.from(nickOf(p).replace(/^@/,''))[0];return box
}
function identity(p,line){
const text=document.createElement('span'),title=document.createElement('strong')
title.textContent=nickOf(p)
text.className='personname';text.append(title)
if(line){let second=document.createElement('small');second.textContent=line;text.append(second)}
return text
}
function focusCard(p){
selectedArea=district(p.x)
const line=names[selectedArea]+(p.anonymous?' · Без привязки к профилю':' · №'+p.number+(p.handle&&p.handle.slice(1)!==p.n?' · '+p.n:''))
$('focus').replaceChildren(portrait(p),identity(p,line),$('close'));$('focus').hidden=false
}
function stopFollow(){focused=null;selectedArea=-1;$('focus').hidden=true}
function follow(p){
if(!p)return
closeMenus();overview=false;focused=p;focusCard(p)
moveCamera(p.x,p.y-68,Math.max(base*1.39,z))
}
function row(p){
const button=document.createElement('button')
button.append(portrait(p),identity(p,p.anonymous?'Игровой номер':'№'+p.number+(p.handle&&p.handle.slice(1)!==p.n?' · '+p.n:'')))
button.onclick=()=>selectResident(p)
return button
}
const endpoint='https://script.google.com/macros/s/AKfycby6qNgv7unYXUJwQ21Y7OidLEVUsdkYAfMUV0Ce7oFEGChzYtpYMEll44mKbOyvtw8C/exec'
const channelId='UC0ADFGdI4HP4GuVOs0NnivA'
const visibleLimit=260
let profiles=[],population=0,lastSync=0
function resident(number){
return profiles[number-1]||{id:'anon:'+number,anonymous:true,number,n:'Житель №'+number}
}
function selectResident(item){
let p=people.find(p=>p.id===item.id)
if(!p){
p=world.spawn(item,item.number-1,people,true)
if(people.length>=visibleLimit)people.pop()
people.push(p)
}
follow(p)
}
function results(){
const list=$('list'),s=nick.value.trim().replace(/^[@№]\s*/,'').toLowerCase()
list.replaceChildren();$('clear').hidden=!nick.value
const rank=p=>Math.min(...[p.handle?.slice(1),p.n,String(p.number)].filter(Boolean).map(str=>{str=str.toLowerCase();return str===s?0:str.startsWith(s)?1:str.includes(s)?2:3}))
const found=profiles.filter(p=>rank(p)<3).sort((a,b)=>rank(a)-rank(b))
if(s && /^[1-9]\d*$/.test(s) && Number(s)<=population){
const item=resident(Number(s))
if(item.anonymous)found.unshift(item)
}
const show=found.slice(0,8)
if(!s&&!show.length)for(let i=1;i<=Math.min(5,population);i++)show.push(resident(i))
for(const p of show)list.append(row(p))
if(!show.length)list.textContent=!totalKnown?($('notice').hidden?'Загружаем жителей…':'Нет связи с сервером.'):(population?'Ник не найден. Для поиска нужна открытая подписка. Можно ввести номер от 1 до '+population+'.':'В городе пока нет жителей.')
}
function validate(data){
if(!data||data.channel!==channelId||!Number.isSafeInteger(data.total)||data.total<0||
!Number.isSafeInteger(data.updated)||data.updated<=0||typeof data.verified!=='boolean'||
!Array.isArray(data.rows)||data.rows.length>Math.min(data.total,1000)||(!data.verified&&data.rows.length))throw Error()
const ids=new Set()
return data.rows.map(({id,n,handle},i)=>{
if(typeof id!=='string'||!/^UC[\w-]{22}$/.test(id)||id===channelId||ids.has(id)||
typeof n!=='string'||!n.trim()||n.length>200||typeof handle!=='string'||handle.length>200||(handle&&!handle.startsWith('@')))throw Error()
ids.add(id)
return {id,n,handle,number:i+1,anonymous:false}
})
}
function reconcile(data){
const rows=validate(data)
if(totalKnown&&data.updated<lastUpdate)throw Error()
if(data.updated===lastUpdate&&totalKnown)return
const old=new Map(people.map(p=>[p.id,p])),next=[]
population=data.total;profiles=rows
const cap=Math.min(visibleLimit,population)
const selected=focused&&(focused.anonymous?(focused.number<=population&&focused.number>profiles.length?resident(focused.number):null):profiles.find(item=>item.id===focused.id))
for(let i=0;i<cap;i++){
const item=selected&&i===cap-1&&selected.number>cap?selected:resident(i+1)
const p=old.get(item.id)
next.push(p?Object.assign(p,item):world.spawn(item,item.anonymous?i-rows.length:i,next,totalKnown))
}
people=next;totalKnown=true;lastUpdate=data.updated;lastSync=Date.now()
if(focused&&!people.includes(focused))stopFollow()
if(focused)focusCard(focused)
$('count').textContent=population.toLocaleString('ru-RU')
$('city').setAttribute('aria-label','Animal Stories · подписчиков на YouTube '+population)
$('random').disabled=!population
$('stats').textContent=data.verified?'С ником · '+rows.length+'   /   Без имени · '+(population-rows.length):'Подписчиков на YouTube · '+population
$('profiles').replaceChildren(...profiles.map(row))
const time=new Date(lastUpdate).toLocaleTimeString('ru-RU',{hour:'2-digit',minute:'2-digit'})
$('status').textContent='YouTube · обновлено в '+time+(!data.verified?' · Имена временно недоступны':'')+(population>cap?' · На карте одновременно до '+cap+' жителей. Остальных можно найти через поиск.':'')
if(nick===document.activeElement||nick.value)results()
}
function expire(){
if(!totalKnown||Date.now()-lastSync<30*60*1000)return
stopFollow();people=[];profiles=[];labels=[];population=0;lastUpdate=0;totalKnown=false
$('profiles').replaceChildren();$('list').replaceChildren();$('count').textContent='…'
$('city').setAttribute('aria-label','Animal Stories · жители города')
$('stats').textContent='Жители города';$('status').textContent='Ждём свежих данных YouTube';$('random').disabled=true
}
async function loadCity(){
expire()
if(loading||document.hidden)return
loading=true
const controller=new AbortController()
const timer=setTimeout(()=>controller.abort(),25000)
try{
const response=await fetch(endpoint,{credentials:'omit',cache:'no-store',referrerPolicy:'no-referrer',signal:controller.signal})
if(!response.ok)throw Error()
const data=await response.json()
reconcile(data)
$('notice').hidden=true
}catch{
$('notice').hidden=false
$('notice').textContent=totalKnown?'Нет связи · Показаны последние данные · Повторить':'Не удалось загрузить жителей · Повторить'
if(!totalKnown)$('status').textContent='Повторим подключение автоматически'
if(nick===document.activeElement||nick.value)results()
}finally{clearTimeout(timer);loading=false}
}
function toggleAbout(){
const show=$('about').hidden;closeMenus()
$('about').hidden=!show;$('city').setAttribute('aria-expanded',String(show))
}
$('city').onclick=toggleAbout
$('notice').onclick=loadCity
$('search').onsubmit=e=>{
e.preventDefault()
if(!nick.value.trim()){nick.focus();results()}else $('list').querySelector('button')?.click()
}
nick.onfocus=()=>{$('about').hidden=true;$('city').setAttribute('aria-expanded','false');document.querySelector('.find').classList.add('active');results()}
nick.oninput=results;$('clear').onclick=closeMenus
$('random').onclick=()=>population&&selectResident(resident(1+Math.floor(Math.random()*population)))
$('close').onclick=()=>{stopFollow();travel=null}
nav.forEach((b,i)=>b.onclick=()=>go(i))
function toggleOverview(){
if(overview){go(district(cx));return}
closeMenus();stopFollow();travel=null;overview=true
}
$('home').onclick=toggleOverview
function zoom(factor,x=width/2,y=height/2){
if(overview){go(district(cx));return}
travel=null
const target=clamp(z*factor,base,Math.max(2.6,base*2.35))
if(!focused){
cx+=(x-width/2)*(1/z-1/target)
cy+=(y-height/2)*(1/z-1/target)
}
z=target;limit()
}
$('plus').onclick=()=>zoom(1.25)
$('minus').onclick=()=>zoom(.8)
map.onwheel=e=>{e.preventDefault();zoom(Math.exp(-clamp(e.deltaY,-150,150)*.002),e.clientX,e.clientY)}
const pointers=new Map()
let drag=null
function pinch(){
const [a,b]=pointers.values()
return {len:Math.hypot(a.x-b.x,a.y-b.y),x:(a.x+b.x)/2,y:(a.y+b.y)/2}
}
map.onpointerdown=e=>{
closeMenus();map.setPointerCapture(e.pointerId)
pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
if(pointers.size===1)drag={x:e.clientX,y:e.clientY,cx,cy}
else if(drag)drag.moved=true
}
map.onpointermove=e=>{
if(!pointers.has(e.pointerId)||!drag)return
const prev=pointers.size===2?pinch():null
pointers.set(e.pointerId,{x:e.clientX,y:e.clientY})
if(prev&&!overview){
const now=pinch();stopFollow()
if(prev.len>4)zoom(now.len/prev.len,now.x,now.y)
drag={x:e.clientX,y:e.clientY,cx,cy,moved:true};return
}
const dx=e.clientX-drag.x,dy=e.clientY-drag.y
if(overview||(!drag.moved&&Math.hypot(dx,dy)<5))return
drag.moved=true;travel=null;stopFollow();cx=drag.cx-dx/z;cy=drag.cy-dy/z;limit()
}
function tap(sx,sy){
if(overview){
const tile=views.find(v=>sx>=v.left&&sx<=v.left+v.w&&sy>=v.top&&sy<=v.top+v.h)
if(tile)go(tile.d)
return
}
const tag=labels.find(v=>sx>=v.x&&sx<=v.x+v.w&&sy>=v.y&&sy<=v.y+v.h)
if(tag){follow(tag.p);return}
const wx=cx+(sx-width/2)/z,wy=cy+(sy-height/2)/z
let closest=null,score=Infinity
for(const p of people){
const s=posScale(p)
const dx=Math.abs(p.x-wx),dy=p.y-wy
if(dx>Math.max(27*s,13/z)||dy< -8||dy>149*s)continue
const distance=dx+Math.abs(dy-76*s)*.34
if(distance<score){score=distance;closest=p}
}
if(closest)follow(closest);else stopFollow()
}
map.onpointerup=map.onpointercancel=e=>{
pointers.delete(e.pointerId)
if(drag&&!drag.moved&&e.type==='pointerup')tap(e.clientX,e.clientY)
const point=pointers.values().next().value
drag=point?{...point,cx,cy,moved:true}:null
}
window.addEventListener('keydown',e=>{
if(e.key==='Escape'){closeMenus();stopFollow();if(overview)go(district(cx));return}
if(e.target===nick)return
if(e.key==='ArrowRight'||e.key==='ArrowLeft')go(clamp(district(cx)+(e.key==='ArrowRight'?1:-1),0,3))
if(e.key==='+'||e.key==='=')zoom(1.25)
if(e.key==='-')zoom(.8)
if(e.key==='/'){e.preventDefault();nick.focus()}
})
resize();window.addEventListener('resize',resize)
$('random').disabled=true
loadCity();setInterval(loadCity,60000)
document.addEventListener('visibilitychange',()=>{if(!document.hidden)loadCity()})
window.addEventListener('online',loadCity)
window.addEventListener('pageshow',e=>{if(e.persisted)loadCity()})
world.ready.then(()=>{
$('loading').hidden=true;requestAnimationFrame(draw)
}).catch(()=>{$('loading').textContent='Не удалось загрузить карту. Обнови страницу.'})