import React from "react";
import {
  AbsoluteFill, Audio, CalculateMetadataFunction, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig,
} from "remotion";
import { POMPEII_SCENES, POMPEII_DURATION_SECONDS, PompeiiScene } from "./pompeii-data";

const C = {
  ink: "#111714", paper: "#e8dfca", muted: "#a99f8b", rust: "#a64f35",
  gold: "#c7a56a", ash: "#8c8d87", dark: "#202823", line: "rgba(232,223,202,.22)",
};

const Grain: React.FC = () => (
  <AbsoluteFill style={{ pointerEvents:"none", opacity:.12, backgroundImage:"repeating-linear-gradient(0deg, transparent 0px, rgba(255,255,255,.08) 1px, transparent 2px, transparent 5px)", mixBlendMode:"soft-light" }} />
);

const MapGraphic: React.FC<{frame:number}> = ({frame}) => {
  const reveal = interpolate(frame,[0,45],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  return <svg viewBox="0 0 1200 650" style={{width:"100%",height:"100%"}}>
    <path d="M0 480 C180 420 250 520 400 450 S700 400 850 460 S1050 510 1200 430 L1200 650 L0 650Z" fill="#344b45"/>
    <path d="M0 0 H1200 V390 C1000 430 900 350 760 390 S500 450 360 390 S120 420 0 360Z" fill="#263c42"/>
    <path d="M800 0 C720 150 850 210 780 320 S850 430 1200 400" fill="none" stroke="#6d8981" strokeWidth="3" opacity=".5"/>
    <path d="M300 390 L370 300 L430 390 M350 390 L410 250 L470 390" fill="#786d5b" stroke="#b5a58a" strokeWidth="2"/>
    <path d="M390 270 Q420 190 470 210 Q500 150 545 195 Q585 120 625 180 Q670 190 680 260 Q720 300 690 360" fill="#a7a39a" opacity={reveal*.9}/>
    <circle cx="520" cy="350" r={8+Math.sin(frame*.05)*2} fill={C.rust}/>
    <circle cx="520" cy="350" r="26" fill="none" stroke={C.gold} strokeWidth="2" opacity={reveal}/>
    <text x="520" y="405" fill={C.paper} fontSize="25" textAnchor="middle">POMPEII</text>
    <text x="920" y="290" fill={C.paper} fontSize="22">BAY OF NAPLES</text>
    <text x="440" y="120" fill={C.paper} fontSize="22">MOUNT VESUVIUS</text>
  </svg>;
};

const TimelineGraphic: React.FC<{frame:number}> = ({frame}) => {
  const p = interpolate(frame,[0,70],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  return <svg viewBox="0 0 1200 500" style={{width:"100%",maxWidth:1100}}>
    <line x1="130" y1="250" x2="1070" y2="250" stroke={C.gold} strokeWidth="4" opacity={p}/>
    {[{x:300,t:"24 AUGUST 79 CE",s:"Traditional date"},{x:900,t:"AUTUMN 79 CE",s:"Alternative interpretation"}].map((d,i)=><g key={i} opacity={p}><circle cx={d.x} cy="250" r="13" fill={C.rust}/><text x={d.x} y="190" textAnchor="middle" fill={C.paper} fontSize="29">{d.t}</text><text x={d.x} y="310" textAnchor="middle" fill={C.muted} fontSize="22">{d.s}</text></g>)}
    <text x="600" y="420" textAnchor="middle" fill={C.muted} fontSize="19">Written testimony and archaeological evidence are not identical kinds of evidence.</text>
  </svg>;
};

const CrossSection: React.FC<{frame:number}> = ({frame}) => {
  const p = interpolate(frame,[0,90],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  return <svg viewBox="0 0 1200 560" style={{width:"100%",maxWidth:1150}}>
    <path d="M80 370 L1120 370 L1120 530 L80 530Z" fill="#66513e"/>
    <path d="M80 350 Q260 320 420 350 T760 345 T1120 350 L1120 390 Q800 420 500 390 T80 400Z" fill="#c4ad82" opacity={p}/>
    <path d="M80 310 Q300 280 500 310 T900 300 T1120 310 L1120 350 Q800 370 500 350 T80 350Z" fill="#9a8c79" opacity={p}/>
    <g fill="#d0c1a1" stroke="#292d28" strokeWidth="4"><path d="M330 310 V210 H500 V310Z"/><path d="M370 210 V160 H460 V210Z"/><path d="M700 300 V220 H860 V300Z"/></g>
    <path d="M150 285 Q380 210 600 280 T1050 275" stroke={C.rust} strokeWidth="8" fill="none" opacity={p}/>
    <text x="600" y="80" fill={C.paper} fontSize="30" textAnchor="middle">LAYERS OF ASH, PUMICE AND COLLAPSED STRUCTURES</text>
    <text x="600" y="470" fill={C.paper} fontSize="20" textAnchor="middle">Illustrative cross-section — schematic, not to scale</text>
  </svg>;
};

const EruptionGraphic: React.FC<{frame:number}> = ({frame}) => {
  const rise = interpolate(frame,[0,90],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  return <svg viewBox="0 0 1200 650" style={{width:"100%",height:"100%"}}>
    <path d="M0 520 L250 520 L430 330 L570 520 L1200 520 V650 H0Z" fill="#564b40"/>
    <path d="M430 330 Q490 260 530 170 Q560 90 620 60 Q680 100 690 180 Q770 235 790 320 Q710 280 660 300 Q560 260 500 340Z" fill="#b9b2a5" opacity={rise*.85}/>
    <path d="M620 70 Q570 40 520 5 M640 80 Q710 35 760 0 M610 110 Q500 90 450 40" stroke="#d0c4ad" strokeWidth="28" opacity={rise*.5} fill="none"/>
    <path d="M0 520 H1200" stroke={C.gold} strokeWidth="2"/>
    <text x="900" y="130" fill={C.paper} fontSize="26">ERUPTION COLUMN</text>
    <text x="900" y="170" fill={C.muted} fontSize="18">Schematic reconstruction</text>
  </svg>;
};

const VisualStage: React.FC<{scene:PompeiiScene}> = ({scene}) => {
  const frame = useCurrentFrame();
  const {width,height} = useVideoConfig();
  const drift = interpolate(frame,[0,scene.endSeconds*30-scene.startSeconds*30],[0,1],{extrapolateLeft:"clamp",extrapolateRight:"clamp"});
  const isDiagram = ["animation","diagram"].includes(scene.type);
  return <AbsoluteFill style={{background:C.ink, overflow:"hidden"}}>
    <AbsoluteFill style={{background:"radial-gradient(ellipse at 50% 44%, #3b4038 0%, #202823 48%, #101713 100%)"}}/>
    <div style={{position:"absolute",inset:0,opacity:.25,backgroundImage:"linear-gradient(rgba(232,223,202,.08) 1px,transparent 1px),linear-gradient(90deg,rgba(232,223,202,.08) 1px,transparent 1px)",backgroundSize:"80px 80px",transform:`scale(1.03) translateY(${drift*-10}px)`}}/>
    {scene.id==="scene_03" ? <div style={{position:"absolute",inset:"12% 8% 18%",display:"flex",alignItems:"center",justifyContent:"center"}}><MapGraphic frame={frame}/></div> : null}
    {scene.id==="scene_09" ? <div style={{position:"absolute",inset:"20% 8%",display:"flex",alignItems:"center",justifyContent:"center"}}><TimelineGraphic frame={frame}/></div> : null}
    {["scene_14","scene_16","scene_18"].includes(scene.id) ? <div style={{position:"absolute",inset:"18% 8%",display:"flex",alignItems:"center",justifyContent:"center"}}><CrossSection frame={frame}/></div> : null}
    {["scene_10","scene_12"].includes(scene.id) ? <div style={{position:"absolute",inset:"8% 5% 18%",display:"flex",alignItems:"center",justifyContent:"center"}}><EruptionGraphic frame={frame}/></div> : null}
    {!isDiagram && !["scene_10","scene_12"].includes(scene.id) ? (
      <div style={{position:"absolute",left:"8%",right:"8%",top:"20%",bottom:"24%",display:"flex",alignItems:"center",justifyContent:"center"}}>
        <div style={{width:"100%",height:"100%",border:"1px solid rgba(199,165,106,.28)",position:"relative",background:"linear-gradient(135deg,rgba(166,79,53,.10),transparent 45%,rgba(199,165,106,.08))"}}>
          <div style={{position:"absolute",left:"8%",right:"8%",bottom:"18%",height:"1px",background:C.gold,opacity:.55}}/>
          <div style={{position:"absolute",left:"12%",top:"12%",fontFamily:"Georgia,serif",fontSize:24,color:C.gold,letterSpacing:5}}>POMPEII  /  FIELD NOTES</div>
          <div style={{position:"absolute",right:"9%",bottom:"8%",fontFamily:"Georgia,serif",fontSize:18,color:C.muted}}>ARCHAEOLOGICAL RECORD</div>
          <div style={{position:"absolute",left:"12%",right:"12%",top:"34%",fontFamily:"Georgia,serif",fontSize:34,color:C.paper,lineHeight:1.35}}>{scene.description}</div>
          <div style={{position:"absolute",right:"10%",top:"13%",width:8,height:"72%",background:"linear-gradient(180deg,transparent,rgba(199,165,106,.7),transparent)"}}/>
        </div>
      </div>
    ):null}
    <div style={{position:"absolute",left:110,right:110,bottom:104,display:"flex",justifyContent:"space-between",alignItems:"end"}}>
      <div>
        <div style={{fontFamily:"Arial,sans-serif",fontSize:17,letterSpacing:5,color:C.gold,textTransform:"uppercase"}}>THE LOST CITY OF POMPEII  ·  {scene.sectionId}</div>
        <div style={{fontFamily:"Georgia,serif",fontSize:50,color:C.paper,marginTop:12}}>{scene.label}</div>
      </div>
      {scene.hero ? <div style={{fontFamily:"Arial,sans-serif",fontSize:14,letterSpacing:3,color:C.rust}}>FEATURE SEQUENCE</div>:null}
    </div>
    <div style={{position:"absolute",left:110,right:110,bottom:72,height:2,background:"rgba(232,223,202,.18)"}}>
      <div style={{height:"100%",width:`${Math.min(100,drift*100)}%`,background:C.gold}}/>
    </div>
    <Grain/>
  </AbsoluteFill>;
};

export type PompeiiDocumentaryProps = { scenes?: PompeiiScene[] };
export const calculatePompeiiMetadata: CalculateMetadataFunction<PompeiiDocumentaryProps> = async ({props}) => ({
  durationInFrames: Math.ceil(Math.max(1,...(props.scenes ?? POMPEII_SCENES).map(s=>s.endSeconds))*30),
  fps:30,width:1920,height:1080,
});

export const PompeiiDocumentary: React.FC<PompeiiDocumentaryProps> = ({scenes=POMPEII_SCENES}) => (
  <AbsoluteFill style={{background:C.ink}}>
    <Audio src={staticFile("audio/pompeii-narration.wav")} />
    {scenes.map(scene=><Sequence key={scene.id} from={Math.round(scene.startSeconds*30)} durationInFrames={Math.max(1,Math.round((scene.endSeconds-scene.startSeconds)*30))}>
      <VisualStage scene={scene}/>
    </Sequence>)}
  </AbsoluteFill>
);
