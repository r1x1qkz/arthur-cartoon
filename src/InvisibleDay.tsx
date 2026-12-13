import React from "react";
import {AbsoluteFill, interpolate, useCurrentFrame, spring, useVideoConfig} from "remotion";

const clamp={extrapolateLeft:"clamp" as const,extrapolateRight:"clamp" as const};
const captions=[
[0,150,"Обычное утро. Ничего необычного.", "Обычное утро"],
[150,300,"Но зеркало сегодня ведёт себя странно…","Зеркало"],
[300,480,"Артур смотрит на свои руки — и не верит глазам.","Невидимость"],
[480,720,"Похоже, он действительно исчез. Почти полностью.","Он исчез!"],
[720,1050,"Первым делом — проверить, как это работает.","Эксперимент"],
[1050,1500,"На улице никто даже не замечает его.","Никто не видит"],
[1500,1950,"Камера наблюдения. Она-то должна его заметить?","Камера"],
[1950,2400,"На записи — пустота. Но телефон показывает кое-что ещё…","Что происходит?"],
[2400,2700,"23:59:59. У Артура есть только один день.","Продолжение следует…"]
] as const;

const Character:React.FC<{x?:number;y?:number;invisible?:number;wave?:number}> = ({x=540,y=1160,invisible=0,wave=0}) => {
 const arm=interpolate(wave,[0,1],[0,-55],clamp);
 return <g transform={`translate(${x} ${y})`}>
  <ellipse cx="0" cy="265" rx="125" ry="25" fill="#17212c" opacity=".18"/>
  <g opacity={1-invisible}>
   <path d="M-65 115 L-90 250 L-38 250 L0 150 L38 250 L90 250 L65 115Z" fill="#26394c" stroke="#101c2b" strokeWidth="9" strokeLinejoin="round"/>
   <path d="M-68 25 Q-125 35 -140 135 L-105 155 L-60 95 M68 25 Q125 35 140 135 L105 155 L60 95" fill="#e58a42" stroke="#101c2b" strokeWidth="10" strokeLinejoin="round"/>
   <path d={`M-105 135 L-140 ${80+arm} L-165 ${50+arm} M105 135 L140 80 L165 50`} fill="none" stroke="#e8b18a" strokeWidth="25" strokeLinecap="round"/>
   <path d="M-55 245 L-65 330 L-105 340 M55 245 L65 330 L105 340" fill="none" stroke="#e8b18a" strokeWidth="34" strokeLinecap="round"/>
   <path d="M-100 340 L-145 350 M100 340 L145 350" stroke="#182330" strokeWidth="30" strokeLinecap="round"/>
   <path d="M-78 -85 Q-82 -180 0 -185 Q82 -180 78 -85 L70 25 Q0 55 -70 25Z" fill="#e8b18a" stroke="#101c2b" strokeWidth="10"/>
   <path d="M-76 -120 Q-60 -220 20 -190 Q85 -180 80 -100 L50 -130 L25 -145 L-5 -120 L-48 -125Z" fill="#39291f"/>
   <circle cx="-28" cy="-85" r="7" fill="#182330"/><circle cx="28" cy="-85" r="7" fill="#182330"/>
   <path d="M-18 -45 Q0 -32 18 -45" fill="none" stroke="#8d4e43" strokeWidth="6" strokeLinecap="round"/>
  </g>
  {invisible>0.02 && <g opacity={invisible*.7} stroke="#bce9f2" strokeWidth="5" fill="none"><path d="M-95 -80 Q-150 0 -90 100"/><path d="M90 -80 Q150 0 90 100"/><circle cx="0" cy="-65" r="115" strokeDasharray="12 18"/></g>}
 </g>;
};

const Room:React.FC<{frame:number}> = ({frame}) => <g>
 <rect width="1080" height="1920" fill="#f2d9bd"/><path d="M0 0H1080V1290H0Z" fill="#e9c6a5"/>
 <path d="M0 1290H1080V1920H0Z" fill="#b88769"/>
 <rect x="95" y="220" width="360" height="480" rx="18" fill="#91b9c9" stroke="#684b3e" strokeWidth="22"/>
 <path d="M275 220V700 M95 460H455" stroke="#f5e5ce" strokeWidth="18"/>
 <rect x="680" y="920" width="300" height="420" rx="18" fill="#6b4b3b"/><rect x="705" y="945" width="250" height="370" rx="10" fill="#c6a18a"/>
 <rect x="120" y="1430" width="840" height="320" rx="35" fill="#8d5f4c"/><rect x="145" y="1385" width="790" height="110" rx="30" fill="#f0e2d0"/>
 <circle cx="540" cy="180" r="58" fill="#f7bd65" opacity=".75"/>
</g>;
const Street:React.FC=()=> <g>
 <rect width="1080" height="1920" fill="#b6d5dc"/><rect y="0" width="1080" height="1080" fill="#9fc8d6"/>
 <circle cx="850" cy="280" r="105" fill="#f5c66f"/>
 <path d="M0 920 L180 650 L330 920 L500 590 L720 920 L900 680 L1080 920V1420H0Z" fill="#718a83"/>
 <rect y="1100" width="1080" height="820" fill="#c4b8a2"/><path d="M0 1530H1080" stroke="#f5ead2" strokeWidth="18" strokeDasharray="80 70"/>
 <g fill="#e5b58c"><rect x="60" y="800" width="230" height="420"/><rect x="350" y="730" width="270" height="490"/><rect x="700" y="820" width="300" height="400"/></g>
 <g fill="#526f78"><rect x="90" y="850" width="65" height="95"/><rect x="190" y="850" width="65" height="95"/><rect x="390" y="790" width="75" height="100"/><rect x="500" y="790" width="75" height="100"/><rect x="750" y="875" width="80" height="100"/><rect x="870" y="875" width="80" height="100"/></g>
</g>;
const Subtitle:React.FC<{text:string;accent:string}> = ({text,accent}) => <div style={{position:"absolute",bottom:235,left:70,right:70,textAlign:"center",fontFamily:"Arial,sans-serif",fontWeight:800,fontSize:48,lineHeight:1.25,color:"white",textShadow:"0 4px 3px #14202c,0 8px 18px #14202c",letterSpacing:-1}}>{text.split(accent).map((part,i)=><React.Fragment key={i}>{i>0&&<span style={{color:"#ffad55"}}>{accent}</span>}{part}</React.Fragment>)}</div>;

export const InvisibleDay:React.FC=()=>{
 const f=useCurrentFrame(); const {fps}=useVideoConfig();
 const phase=f<300?0:f<720?1:f<1500?2:f<1950?3:4;
 const intro=spring({frame:f,fps,config:{damping:18}});
 const vanish=interpolate(f,[360,520],[0,1],clamp);
 const shake=f>300&&f<520?Math.sin(f*.35)*7:0;
 const sceneScale=interpolate(f%300,[0,300],[1,1.035],clamp);
 const current=captions.find(c=>f>=c[0]&&f<c[1])??captions[captions.length-1];
 const accent=current[3];
 return <AbsoluteFill style={{background:"#101b28",overflow:"hidden"}}>
  <svg width="100%" height="100%" viewBox="0 0 1080 1920" style={{position:"absolute",inset:0}}>
   {phase<2?<Room frame={f}/>:<Street/>}
   {phase===0&&<Character x={540} y={1120}/>}
   {phase===1&&<g><rect x="350" y="500" width="380" height="820" rx="190" fill="#d5b9a2" opacity=".7" stroke="#6b5144" strokeWidth="18"/><Character x={540} y={1120} invisible={vanish}/></g>}
   {phase===2&&<><Character x={540+shake} y={1130} invisible={1}/><g opacity=".8"><circle cx="540" cy="1050" r="240" fill="none" stroke="#e9f8ff" strokeWidth="5" strokeDasharray="18 24"/><path d="M540 750V680 M540 1420V1350 M240 1050H310 M770 1050H840" stroke="#e9f8ff" strokeWidth="8"/></g></>}
   {phase===3&&<><rect x="360" y="180" width="360" height="200" rx="28" fill="#253b4d" stroke="#111d2a" strokeWidth="16"/><circle cx="540" cy="280" r="48" fill="#7fc4d2"/><path d="M430 410L540 350L650 410" fill="none" stroke="#253b4d" strokeWidth="22"/><Character x={540} y={1160} invisible={1}/></>}
   {phase===4&&<><Character x={540} y={1120} invisible={1}/><rect x="290" y="650" width="500" height="790" rx="70" fill="#111a24" stroke="#526778" strokeWidth="18"/><rect x="320" y="700" width="440" height="690" rx="42" fill="#d8e8df"/><text x="540" y="920" fontSize="44" textAnchor="middle" fill="#263e4b" fontWeight="bold">ДО КОНЦА ДНЯ</text><text x="540" y="1110" fontSize="105" textAnchor="middle" fill="#e47d3e" fontWeight="bold">23:59:59</text><text x="540" y="1200" fontSize="34" textAnchor="middle" fill="#263e4b">ОСТАЛОСЬ</text></>}
  </svg>
  <div style={{position:"absolute",top:90,left:65,color:"rgba(255,255,255,.82)",fontFamily:"Arial",fontWeight:800,fontSize:30,letterSpacing:5}}>АРТУР • ЭПИЗОД 01</div>
  <div style={{position:"absolute",top:160,left:65,width:950,height:8,background:"rgba(255,255,255,.22)",borderRadius:8}}><div style={{height:"100%",width:`${f/2700*100}%`,background:"#f39a4d",borderRadius:8}}/></div>
  <Subtitle text={current[2]} accent={accent}/>
  {f>2500&&<div style={{position:"absolute",top:850,width:"100%",textAlign:"center",fontFamily:"Arial",fontSize:66,fontWeight:900,color:"#fff",letterSpacing:4,opacity:interpolate(f,[2500,2600],[0,1],clamp)}}>ПРОДОЛЖЕНИЕ СЛЕДУЕТ…</div>}
 </AbsoluteFill>;
};
