import React from "react";
import {AbsoluteFill, Audio, Img, Sequence, staticFile, useCurrentFrame, interpolate, Easing} from "remotion";

const C = {
  bg:"#070a0f", panel:"#0c131d", line:"rgba(176,196,216,.22)",
  white:"#edf2f7", silver:"#b7c5d3", muted:"#8294a8", blue:"#7f9db9"
};
const Mark = ({width=250}) => <Img src={staticFile("brand/bruno-aero-mark.svg")} style={{width, height:"auto", objectFit:"contain"}}/>;
const Grain = () => <div style={{position:"absolute",inset:0,opacity:.11,pointerEvents:"none",backgroundImage:"url('data:image/svg+xml,%3Csvg viewBox=%220 0 180 180%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22n%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%22.9%22 numOctaves=%224%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23n)%22 opacity=%22.23%22/%3E%3C/svg%3E')"}}/>;
const Base = ({children,frame}) => {
  const z=interpolate(frame,[0,300],[1,1.035],{extrapolateRight:"clamp"});
  return <AbsoluteFill style={{background:"radial-gradient(ellipse at 50% 47%, #1a2735 0%, #0b1119 44%, #05070a 100%)",color:C.white,fontFamily:"Arial, Helvetica, sans-serif",overflow:"hidden",transform:`scale(${z})`}}>
    <div style={{position:"absolute",inset:0,background:"linear-gradient(180deg,rgba(3,5,8,.12),rgba(3,5,8,.42))"}}/>
    {children}<Grain/>
  </AbsoluteFill>;
};
const Kicker=({children,top=180})=><div style={{position:"absolute",top,left:0,right:0,textAlign:"center",fontFamily:"monospace",fontSize:23,letterSpacing:5,color:C.silver}}>{children}</div>;
const Footer=({children="BRUNO AERO  /  EST. 2026"})=><div style={{position:"absolute",bottom:76,left:76,right:76,borderTop:`1px solid ${C.line}`,paddingTop:22,fontFamily:"monospace",fontSize:18,letterSpacing:2,color:C.muted}}>{children}</div>;
const Title=({children,top=760,size=64})=><div style={{position:"absolute",top,left:55,right:55,textAlign:"center",fontWeight:700,fontSize:size,letterSpacing:5,lineHeight:1.2}}>{children}</div>;
const Intro=({frame})=><Base frame={frame}>
  <div style={{position:"absolute",left:0,right:0,top:900,height:2,background:"linear-gradient(90deg,transparent,rgba(180,205,226,.35),transparent)"}}/>
  <div style={{position:"absolute",top:1010,left:-100,right:-100,height:600,background:"radial-gradient(ellipse,rgba(118,151,181,.16),transparent 65%)"}}/>
  <Kicker top={1430}>ESTABLISHED 2026</Kicker><Footer>INDEPENDENT AEROSPACE INITIATIVE</Footer>
</Base>;
const Brand=({frame})=><Base frame={frame}>
  <div style={{position:"absolute",top:380,left:0,right:0,display:"flex",justifyContent:"center"}}><Mark width={300}/></div>
  <Title top={790} size={76}>BRUNO AERO</Title>
  <div style={{position:"absolute",top:940,left:80,right:80,textAlign:"center",fontFamily:"monospace",fontSize:25,letterSpacing:3,color:C.silver,lineHeight:1.7}}>INDEPENDENT AEROSPACE<br/>&amp; ADVANCED TECHNOLOGY</div>
  <div style={{position:"absolute",top:1240,left:0,right:0,textAlign:"center",fontFamily:"monospace",fontSize:25,letterSpacing:2,lineHeight:2.25}}>AEROSPACE<br/>ARTIFICIAL INTELLIGENCE<br/>ENGINEERING</div>
  <Footer/>
</Base>;
const HSA=({frame})=><Base frame={frame}>
  <Kicker>PROJECT 02  /  CONCEPT STUDY</Kicker>
  <Title top={300} size={82}>HSA-700</Title>
  <div style={{position:"absolute",top:410,left:0,right:0,textAlign:"center",fontFamily:"monospace",fontSize:32,letterSpacing:6,color:C.silver}}>U-01 V1</div>
  <Img src={staticFile("assets/hsa-700-concept.svg")} style={{position:"absolute",top:560,left:45,width:990,height:920,objectFit:"contain",filter:"drop-shadow(0 30px 65px rgba(0,0,0,.8))"}}/>
  <div style={{position:"absolute",top:1510,left:60,right:60,textAlign:"center",fontFamily:"monospace",fontSize:22,letterSpacing:2,color:C.silver}}>HIGH-SPEED AIRCRAFT / CONCEPT VISUALISATION</div>
  <Footer>ILLUSTRATIVE SILHOUETTE  /  NOT THE SOURCE MODEL</Footer>
</Base>;
const Dashboard=()=> <div style={{position:"absolute",top:520,left:58,right:58,bottom:260,border:"1px solid rgba(146,174,199,.4)",background:"linear-gradient(145deg,rgba(16,28,41,.97),rgba(5,10,16,.97))",padding:28,boxShadow:"0 30px 90px rgba(0,0,0,.55)"}}>
  <div style={{display:"flex",justifyContent:"space-between",fontFamily:"monospace",fontSize:18,color:C.silver,letterSpacing:2,borderBottom:"1px solid "+C.line,paddingBottom:20}}><span>DG / VISUAL RESEARCH</span><span>DEMO VIEW</span></div>
  <div style={{marginTop:28,height:590,position:"relative",border:"1px solid rgba(139,166,190,.25)",background:"radial-gradient(ellipse at 50% 45%,rgba(76,113,146,.25),transparent 58%),repeating-linear-gradient(0deg,transparent 0 49px,rgba(133,160,184,.09) 50px),repeating-linear-gradient(90deg,transparent 0 49px,rgba(133,160,184,.09) 50px)"}}>
    <div style={{position:"absolute",left:"18%",top:"20%",width:"64%",height:"55%",border:"2px solid rgba(164,196,221,.65)",boxShadow:"0 0 35px rgba(100,150,190,.13)"}}/>
    <div style={{position:"absolute",left:"50%",top:"20%",bottom:"25%",width:1,background:"rgba(164,196,221,.4)"}}/>
    <div style={{position:"absolute",left:"18%",right:"18%",top:"47%",height:1,background:"rgba(164,196,221,.4)"}}/>
    <div style={{position:"absolute",bottom:22,left:22,fontFamily:"monospace",fontSize:15,color:C.muted}}>SYNTHETIC SAMPLE / ILLUSTRATIVE</div>
  </div>
  <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:16,marginTop:22}}>
    {["VISUAL INPUT  /  DEMO","HUMAN REVIEW  /  CONCEPT","MODEL STATUS  /  RESEARCH","OUTPUT  /  NOT OPERATIONAL"].map(x=><div key={x} style={{border:"1px solid "+C.line,padding:16,fontFamily:"monospace",fontSize:15,color:C.silver}}>{x}</div>)}
  </div>
</div>;
const Drone=({frame})=><Base frame={frame}>
  <Kicker>PROJECT 01  /  IN DEVELOPMENT</Kicker>
  <Title top={280} size={66}>DRONE GUARD AI</Title>
  <div style={{position:"absolute",top:405,left:70,right:70,textAlign:"center",fontFamily:"monospace",fontSize:21,letterSpacing:2,color:C.silver}}>ARTIFICIAL INTELLIGENCE RESEARCH &amp; DEVELOPMENT</div>
  <Dashboard/>
  <div style={{position:"absolute",bottom:190,left:70,right:70,textAlign:"center",fontFamily:"monospace",fontSize:18,letterSpacing:2,color:C.muted}}>CONCEPT VISUALISATION — NOT A REAL SOFTWARE SCREENSHOT</div>
  <Footer/>
</Base>;
const Vision=({frame})=><Base frame={frame}>
  <div style={{position:"absolute",top:280,left:0,right:0,display:"flex",justifyContent:"center"}}><Mark width={170}/></div>
  <Title top={650} size={68}>RESEARCH.</Title><Title top={770} size={68}>DEVELOPMENT.</Title><Title top={890} size={56}>CONTINUOUS REFINEMENT.</Title>
  <div style={{position:"absolute",top:1120,left:80,right:80,textAlign:"center",fontFamily:"monospace",fontSize:22,letterSpacing:2,color:C.silver}}>AEROSPACE  /  ARTIFICIAL INTELLIGENCE  /  ENGINEERING</div>
  <div style={{position:"absolute",top:1360,left:80,right:80,textAlign:"center",fontFamily:"monospace",fontSize:21,color:C.muted}}>brunonim123.github.io/bruno-aero/</div>
  <Footer/>
</Base>;
const End=({frame})=><Base frame={frame}>
  <div style={{position:"absolute",top:500,left:0,right:0,display:"flex",justifyContent:"center"}}><Mark width={280}/></div>
  <Title top={850} size={76}>BRUNO AERO</Title>
  <div style={{position:"absolute",top:1010,left:45,right:45,textAlign:"center",fontFamily:"monospace",fontSize:28,letterSpacing:3,color:C.silver}}>THIS IS ONLY THE BEGINNING.</div>
  <div style={{position:"absolute",top:1170,left:50,right:50,textAlign:"center",fontFamily:"monospace",fontSize:20,color:C.muted}}>brunonim123.github.io/bruno-aero/</div>
  <Footer/>
</Base>;
export const Film=()=>{
  const frame=useCurrentFrame();
  return <AbsoluteFill style={{background:C.bg}}>
    <Sequence from={0} durationInFrames={300}><Intro frame={frame}/></Sequence>
    <Sequence from={300} durationInFrames={300}><Brand frame={frame-300}/></Sequence>
    <Sequence from={600} durationInFrames={420}><HSA frame={frame-600}/></Sequence>
    <Sequence from={1020} durationInFrames={360}><Drone frame={frame-1020}/></Sequence>
    <Sequence from={1380} durationInFrames={270}><Vision frame={frame-1380}/></Sequence>
    <Sequence from={1650} durationInFrames={150}><End frame={frame-1650}/></Sequence>
    <Audio src={staticFile("audio/film-score.wav")} volume={0.72}/>
    {process.env.REMOTION_VOICEOVER === "1" ? <Audio src={staticFile("audio/voiceover.wav")} volume={1}/> : null}
  </AbsoluteFill>;
};
