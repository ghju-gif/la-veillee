/* ===== Réseau : messages chiffrés, relayés par plusieurs serveurs à la fois ===== */
const BROKERS=window.__BROKERS||['wss://broker.emqx.io:8084/mqtt','wss://broker.hivemq.com:8884/mqtt','wss://test.mosquitto.org:8081/mqtt','wss://mqtt.eclipseprojects.io:443/mqtt','wss://public:public@public.cloud.shiftr.io:443'];
const rid=()=>{const a=crypto.getRandomValues(new Uint8Array(9));return [...a].map(b=>b.toString(36).padStart(2,'0')).join('').slice(0,14)};
const store={get(k){try{return JSON.parse(localStorage.getItem(k))}catch(e){return null}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}},del(k){try{localStorage.removeItem(k)}catch(e){}}};
class Net{
 constructor(code,role,onmsg,onstat){
  this.code=code;this.role=role;this.onmsg=onmsg;this.onstat=onstat||(()=>{});this.seen=new Set();this.up=new Set();
  const enc=new TextEncoder(),h=nacl.hash(enc.encode('hollowmere:'+code));let k=h;for(let i=0;i<400;i++)k=nacl.hash(k);
  this.key=k.slice(0,32);this.base='glas79/'+[...k.slice(32,44)].map(b=>b.toString(16).padStart(2,'0')).join('');
  this.inT=this.base+(role==='host'?'/h':'/p');this.outT=this.base+(role==='host'?'/p':'/h');
  try{this.bc=new BroadcastChannel(this.base);this.bc.onmessage=e=>{if(e.data.t===this.inT)this.recv(e.data.b)}}catch(e){}
  this.clients=(window.parent!==window?[]:BROKERS).map((u,i)=>{
   const c=mqtt.connect(u,{clientId:'g'+rid(),keepalive:60,reconnectPeriod:3000,connectTimeout:8000,clean:true,queueQoSZero:false});
   c.on('connect',()=>c.subscribe(this.inT,e=>{if(!e){this.up.add(i);this.onstat(this.up.size);this.onopen&&this.onopen()}}));
   const off=()=>{if(this.up.delete(i))this.onstat(this.up.size)};
   c.on('close',off);c.on('offline',off);c.on('error',()=>{});
   c.on('message',(t,m)=>this.recv(new Uint8Array(m)));return c});
 }
 recv(b){
  try{const m=nacl.secretbox.open(b.slice(24),b.slice(0,24),this.key);if(!m)return;
   const o=JSON.parse(new TextDecoder().decode(m));if(this.seen.has(o._))return;this.seen.add(o._);
   if(this.seen.size>900)this.seen=new Set([...this.seen].slice(-400));this.onmsg(o)}catch(e){console.warn(e)}
 }
 send(o){
  const n=nacl.randomBytes(24),m=nacl.secretbox(new TextEncoder().encode(JSON.stringify({...o,_:rid()})),n,this.key);
  const b=new Uint8Array(24+m.length);b.set(n);b.set(m,24);
  if(this.bc)this.bc.postMessage({t:this.outT,b});
  this.clients.forEach((c,i)=>{if(this.up.has(i))c.publish(this.outT,b,{qos:0})});
 }
 wake(){this.clients.forEach(c=>{if(!c.connected&&!c.reconnecting)c.reconnect()})}
}
/* Côté joueur et télé : reçoit l'état, renvoie les actions jusqu'à accusé de réception */
class Client{
 constructor(code,role,pid,onstate){
  this.pid=pid;this.pend=new Map();this.last=0;this.S=null;this.onstate=onstate;
  this.net=new Net(code,role,m=>{
   if(m.k==='S'){if(this.S&&m.s.sid===this.S.sid&&m.s.v<this.S.v)return;this.last=Date.now();const ch=!this.S||m.s.v!==this.S.v||m.s.sid!==this.S.sid;this.S=m.s;if(ch)onstate(m.s)}
   if(m.k==='A'&&this.pend.has(m.id)){const cb=this.pend.get(m.id).cb;this.pend.delete(m.id);cb&&cb(m.e)}
  },n=>{this.n=n;this.onnet&&this.onnet()});
  this.net.onopen=()=>this.hello();
  const wake=()=>{if(!document.hidden){this.net.wake();this.hello()}};
  document.addEventListener('visibilitychange',wake);window.addEventListener('online',wake);
  setInterval(()=>{const t=Date.now();if(t-this.last>9000)this.hello();this.pend.forEach(p=>{if(t-p.at>1800){p.at=t;this.net.send(p.m)}});this.onnet&&this.onnet()},1500);
  setTimeout(()=>this.hello(),200);
 }
 hello(){this.net.send({k:'H',pid:this.pid})}
 act(a,cb){const m={k:'X',id:rid(),pid:this.pid,a};this.pend.set(m.id,{m,at:Date.now(),cb});this.net.send(m)}
 reset(){}
 get ok(){return Date.now()-this.last<22000}
}
