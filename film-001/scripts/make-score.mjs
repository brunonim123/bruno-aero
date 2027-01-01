import fs from "node:fs";
const rate=48000, seconds=60, n=rate*seconds, data=new Float32Array(n);
const addTone=(freq,amp,phase=0)=>{for(let i=0;i<n;i++){const t=i/rate;data[i]+=amp*Math.sin(2*Math.PI*freq*t+phase);}};
for(let i=0;i<n;i++){const t=i/rate;const env=Math.min(1,t/8)*Math.min(1,(60-t)/4);data[i]+=env*(.12*Math.sin(2*Math.PI*42*t)+.075*Math.sin(2*Math.PI*63*t)+.035*Math.sin(2*Math.PI*84*t));}
for(const sec of [12,16,20,24,28,32,36,40,44,47,49,51,53,55,57]){const start=Math.floor(sec*rate),len=Math.floor(1.3*rate);for(let j=0;j<len&&start+j<n;j++){const t=j/rate;data[start+j]+=(sec<46?.08:.15)*(Math.sin(2*Math.PI*48*t)+.35*Math.sin(2*Math.PI*72*t))*Math.exp(-3.2*t);}}
for(const [sec,f] of [[10,392],[10.45,494],[11,587],[56,392],[56.45,494],[57,587]]){const start=Math.floor(sec*rate),len=Math.floor(1.6*rate);for(let j=0;j<len&&start+j<n;j++){const t=j/rate;data[start+j]+=.045*Math.sin(2*Math.PI*f*t)*Math.exp(-2.4*t);}}
for(let i=0;i<n;i++){const t=i/rate;if(t>=54&&t<55.3)data[i]=0;data[i]=Math.tanh(data[i]*2);}
let peak=.001;for(let i=0;i<Math.min(n,rate*3);i++){peak=Math.max(peak,Math.abs(data[i]));}
const buf=Buffer.alloc(n*2);for(let i=0;i<n;i++){const v=Math.max(-1,Math.min(1,data[i]/peak*.72));buf.writeInt16LE(Math.round(v*32767),i*2);}
const header=Buffer.alloc(44);header.write("RIFF",0);header.writeUInt32LE(36+buf.length,4);header.write("WAVE",8);header.write("fmt ",12);header.writeUInt32LE(16,16);header.writeUInt16LE(1,20);header.writeUInt16LE(1,22);header.writeUInt32LE(rate,24);header.writeUInt32LE(rate*2,28);header.writeUInt16LE(2,32);header.writeUInt16LE(16,34);header.write("data",36);header.writeUInt32LE(buf.length,40);
fs.mkdirSync("public/audio",{recursive:true});fs.writeFileSync("public/audio/film-score.wav",Buffer.concat([header,buf]));
console.log("Generated original 60-second atmospheric electronic score.");
