import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {sceneFrames, type VideoProps, type SceneProps} from "../../schema";
import {FontGate} from "../../components/FontGate";
import {Captions} from "../../components/Captions";
import {Music, Narration} from "../../components/Audio";
import type {Theme} from "../../theme";

type SceneKind = "hook" | "shape" | "sequence" | "controller" | "control" | "mastery" | "rasengan" | "payoff";

const C = {
  paper: "#fbf4df",
  ink: "#211e1a",
  muted: "#746a58",
  red: "#d64b32",
  blue: "#36a9bd",
  gold: "#f2b83e",
  pale: "#fff9e9",
};

const clamp = (n: number) => Math.max(0, Math.min(1, n));

const Hand: React.FC<{x: number; y: number; angle: number; flip?: boolean; opacity?: number; scale?: number}> = ({x, y, angle, flip = false, opacity = 1, scale = 1}) => (
  <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${flip ? -scale : scale} ${scale})`} opacity={opacity}>
    <path d="M-37 78 C-49 117 -57 157 -65 207 Q-68 223 -52 228 L46 228 Q62 224 58 207 L39 120 L32 34 Q31 18 19 19 Q7 20 8 36 L8 91 L3 -10 Q2 -31 -12 -30 Q-27 -29 -26 -8 L-20 85 L-31 9 Q-34 -12 -49 -8 Q-63 -4 -58 17 L-43 98 L-53 46 Q-57 26 -71 32 Q-84 38 -76 59 Z" fill={C.pale} stroke={C.ink} strokeWidth="8" strokeLinejoin="round" />
    <path d="M-44 113 Q-10 131 34 111" fill="none" stroke={C.red} strokeWidth="5" strokeLinecap="round" opacity=".8" />
    <path d="M-44 230 L-55 270 Q-58 283 -43 286 L43 286 Q59 284 55 269 L46 228" fill={C.red} stroke={C.ink} strokeWidth="7" strokeLinejoin="round" />
    <path d="M-37 251 L38 251" stroke={C.gold} strokeWidth="6" strokeLinecap="round" />
  </g>
);

const ChakraOrb: React.FC<{cx: number; cy: number; r: number; frame: number; intense?: boolean}> = ({cx, cy, r, frame, intense = false}) => {
  const spin = frame * (intense ? 8 : 4);
  const pulse = 1 + Math.sin(frame * 0.22) * 0.055;
  return (
    <g transform={`translate(${cx} ${cy}) scale(${pulse})`}>
      <circle r={r * 1.7} fill={C.blue} opacity={0.09 + Math.sin(frame * 0.15) * 0.025} />
      {[0, 1, 2].map((i) => (
        <ellipse key={i} rx={r * (1.15 + i * 0.18)} ry={r * (0.42 + i * 0.08)} fill="none" stroke={i % 2 ? C.gold : C.blue} strokeWidth={i === 0 ? 7 : 4} opacity={0.72 - i * 0.14} transform={`rotate(${spin + i * 58})`} strokeDasharray={`${r * 2.7} ${r * 1.4}`} />
      ))}
      <circle r={r} fill="url(#chakra)" stroke={C.pale} strokeWidth="5" />
      <path d={`M${-r * .5} ${r * .1} Q${-r * .15} ${-r * .65} ${r * .15} ${-r * .12} T${r * .52} ${-r * .18}`} fill="none" stroke={C.pale} strokeWidth={Math.max(5, r * .11)} strokeLinecap="round" opacity=".88" transform={`rotate(${spin * 1.7})`} />
      <circle r={r * 0.13} fill={C.pale} opacity=".8" />
    </g>
  );
};

const SealMark: React.FC<{x: number; y: number; size: number; frame: number; index: number; selected?: boolean}> = ({x, y, size, frame, index, selected = false}) => {
  const beat = 1 + Math.sin(frame * 0.2 - index) * 0.06;
  return (
    <g transform={`translate(${x} ${y}) rotate(${Math.sin(frame * .07 + index) * 6}) scale(${beat})`}>
      <path d={`M0 ${-size} L${size * .78} ${-size * .42} L${size * .78} ${size * .42} L0 ${size} L${-size * .78} ${size * .42} L${-size * .78} ${-size * .42} Z`} fill={selected ? C.red : C.pale} stroke={C.ink} strokeWidth="5" />
      <path d={`M${-size * .36} 0 L${-size * .08} ${-size * .3} L${size * .34} ${size * .27}`} fill="none" stroke={selected ? C.gold : C.blue} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  );
};

const HandsPair: React.FC<{frame: number; opacity?: number; spread?: number}> = ({frame, opacity = 1, spread = 0}) => {
  const lift = Math.sin(frame * 0.12) * 7;
  return <g opacity={opacity}>
    <Hand x={233 - spread} y={252 + lift} angle={-39} scale={0.82} />
    <Hand x={407 + spread} y={252 - lift} angle={39} flip scale={0.82} />
  </g>;
};

const Visual: React.FC<{kind: SceneKind; frame: number}> = ({kind, frame}) => {
  const enter = interpolate(frame, [0, 16], [0, 1], {extrapolateRight: "clamp"});
  const pop = interpolate(frame, [0, 10, 22], [0.65, 1.12, 1], {extrapolateRight: "clamp"});
  const tick = frame % 18;
  const hands = <HandsPair frame={frame} />;
  return (
    <svg viewBox="0 0 640 680" width="100%" height="100%" style={{overflow: "visible"}}>
      <defs>
        <radialGradient id="chakra"><stop offset="0" stopColor={C.pale}/><stop offset=".28" stopColor={C.blue}/><stop offset=".72" stopColor="#208da9"/><stop offset="1" stopColor={C.red}/></radialGradient>
        <linearGradient id="trail" x1="0" x2="1"><stop stopColor={C.gold}/><stop offset=".55" stopColor={C.red}/><stop offset="1" stopColor={C.blue}/></linearGradient>
        <filter id="soft"><feGaussianBlur stdDeviation="8"/></filter>
      </defs>
      <circle cx="320" cy="328" r="232" fill={C.blue} opacity=".055" />
      <circle cx="320" cy="328" r={185 + Math.sin(frame * .12) * 9} fill="none" stroke={C.red} strokeWidth="2" strokeDasharray="4 18" opacity=".25" transform={`rotate(${frame * 1.1} 320 328)`} />
      {[0,1,2,3,4,5,6,7,8,9,10,11].map((i) => {
        const a = i * Math.PI / 6 + frame * 0.012;
        const r = 224 + Math.sin(frame * .13 + i) * 13;
        return <circle key={i} cx={320 + Math.cos(a) * r} cy={328 + Math.sin(a) * r} r={4 + (i % 3)} fill={i % 2 ? C.gold : C.blue} opacity={.35 + .35 * Math.sin(frame * .11 + i)} />;
      })}
      {kind === "hook" && <g transform={`translate(0 ${Math.sin(frame * .14) * 7})`}>
        <path d="M90 335 Q230 205 320 330 Q420 455 550 309" fill="none" stroke="url(#trail)" strokeWidth="11" strokeLinecap="round" strokeDasharray="35 13" strokeDashoffset={-frame * 3} />
        {hands}
        <ChakraOrb cx={320} cy={320} r={58} frame={frame} intense />
        {[0,1,2,3,4,5].map((i) => <path key={i} d="M320 205 L320 158" stroke={i % 2 ? C.gold : C.red} strokeWidth="6" strokeLinecap="round" transform={`rotate(${i * 60 + frame * 1.8} 320 320)`} opacity={.75} />)}
      </g>}
      {kind === "shape" && <g transform={`translate(0 ${Math.sin(frame * .16) * 8})`}>
        <HandsPair frame={frame} spread={14} />
        <ChakraOrb cx={320} cy={320} r={78} frame={frame} intense />
        {[0,1,2,3,4,5,6,7].map((i) => <path key={i} d="M320 185 C280 232 360 253 320 290" fill="none" stroke={i % 2 ? C.blue : C.gold} strokeWidth="5" strokeLinecap="round" opacity=".76" transform={`rotate(${i * 45 + frame * 2} 320 320)`} />)}
        <path d="M119 450 Q210 510 271 398 M521 450 Q430 510 369 398" fill="none" stroke={C.red} strokeWidth="7" strokeDasharray="12 10" />
      </g>}
      {kind === "sequence" && <g>
        <path d="M97 352 C185 352 206 236 281 236 S393 417 470 417 S528 322 555 322" fill="none" stroke={C.blue} strokeWidth="7" strokeDasharray="12 11" strokeDashoffset={-frame * 2} />
        {[0,1,2,3,4].map((i) => {
          const x = [112,218,321,422,527][i];
          const y = [352,255,315,407,321][i];
          return <g key={i} transform={`translate(${x} ${y}) scale(${interpolate(tick, [0,8,17], [.86,1.1,.86])})`}>
            <circle r="49" fill={C.pale} stroke={i < (frame / 18) % 6 ? C.red : C.ink} strokeWidth="6" />
            <SealMark x={0} y={0} size={25} frame={frame} index={i} selected={i < (frame / 18) % 6} />
            <text y="82" textAnchor="middle" fill={C.muted} fontSize="19" fontWeight="800">{String(i + 1).padStart(2,"0")}</text>
          </g>;
        })}
        <Hand x={323} y={492} angle={-8} scale={.42} opacity={.92} />
      </g>}
      {kind === "controller" && <g>
        <circle cx="320" cy="320" r="142" fill={C.pale} stroke={C.ink} strokeWidth="9" />
        <circle cx="320" cy="320" r="112" fill="none" stroke={C.gold} strokeWidth="9" strokeDasharray="15 12" transform={`rotate(${frame * 3} 320 320)`} />
        <ChakraOrb cx={320} cy={320} r={48} frame={frame} />
        {[0,1,2,3].map((i) => {
          const a = i * Math.PI / 2 + frame * .018;
          const x = 320 + Math.cos(a) * 208;
          const y = 320 + Math.sin(a) * 208;
          return <g key={i}><path d={`M320 320 L${x} ${y}`} stroke={i % 2 ? C.red : C.blue} strokeWidth="7" strokeDasharray="10 11" /><circle cx={x} cy={y} r="29" fill={i % 2 ? C.red : C.blue} stroke={C.ink} strokeWidth="6" /><path d={`M${x-10} ${y} L${x+10} ${y}`} stroke={C.pale} strokeWidth="6" strokeLinecap="round" /></g>;
        })}
        <Hand x={320} y={512} angle={0} scale={.52} />
        <path d="M180 130 L216 166 M460 130 L424 166 M180 510 L216 474 M460 510 L424 474" stroke={C.gold} strokeWidth="10" strokeLinecap="round" />
      </g>}
      {kind === "control" && <g>
        <path d="M155 425 L320 204 L485 425" fill="none" stroke={C.ink} strokeWidth="10" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M158 425 Q320 399 482 425" fill="none" stroke={C.red} strokeWidth="11" strokeLinecap="round" />
        <ChakraOrb cx={320} cy={300} r={64} frame={frame} intense />
        <path d="M132 452 L508 452" stroke={C.ink} strokeWidth="11" strokeLinecap="round" />
        <path d="M205 471 L435 471" stroke={C.gold} strokeWidth="8" strokeLinecap="round" />
        <circle cx="320" cy="500" r="18" fill={C.red} stroke={C.ink} strokeWidth="6" />
        {[0,1,2,3,4,5].map((i) => <path key={i} d="M320 178 L320 150" stroke={C.blue} strokeWidth="6" strokeLinecap="round" transform={`rotate(${i * 60 + frame * 2} 320 320)`} opacity={.65} />)}
      </g>}
      {kind === "mastery" && <g>
        <path d="M112 355 C214 355 233 311 320 311 S433 267 528 267" fill="none" stroke={C.gold} strokeWidth="9" strokeLinecap="round" strokeDasharray="18 10" strokeDashoffset={-frame * 3} />
        {[0,1,2,3].map((i) => {
          const alpha = interpolate(frame, [i * 10, i * 10 + 12], [1, .12], {extrapolateRight: "clamp"});
          return <g key={i} opacity={alpha}><SealMark x={137 + i * 72} y={355 - i * 17} size={31 - i * 3} frame={frame} index={i} selected /></g>;
        })}
        <g transform={`translate(0 ${Math.sin(frame * .13) * 5})`}>
          <Hand x={319} y={345} angle={-4} scale={1.03} />
          <circle cx="320" cy="200" r="32" fill={C.blue} stroke={C.ink} strokeWidth="6" />
          <path d="M320 143 L320 126 M377 200 L394 200 M263 200 L246 200" stroke={C.red} strokeWidth="7" strokeLinecap="round" />
        </g>
        <text x="320" y="584" textAnchor="middle" fill={C.red} fontSize="34" fontWeight="900">कम सील • वही नियंत्रण</text>
      </g>}
      {kind === "rasengan" && <g>
        <g opacity={interpolate(frame, [0,24], [.9,.16], {extrapolateRight: "clamp"})}><HandsPair frame={frame} spread={8} /></g>
        <ChakraOrb cx={340} cy={326} r={98} frame={frame} intense />
        {[0,1,2,3,4,5,6,7,8,9,10,11].map((i) => {
          const a = i * Math.PI / 6 + frame * .1;
          const start = 130 + (i % 3) * 16;
          const end = 198 + (i % 2) * 18;
          return <path key={i} d={`M${340 + Math.cos(a) * start} ${326 + Math.sin(a) * start} Q${340 + Math.cos(a + .4) * 173} ${326 + Math.sin(a + .4) * 173} ${340 + Math.cos(a + .75) * end} ${326 + Math.sin(a + .75) * end}`} fill="none" stroke={i % 2 ? C.blue : C.gold} strokeWidth="7" strokeLinecap="round" opacity=".82" />;
        })}
        <path d="M105 520 Q220 442 294 385" fill="none" stroke={C.red} strokeWidth="8" strokeDasharray="12 12" markerEnd="url(#arrow)" />
        <circle cx="150" cy="485" r="16" fill={C.gold} />
      </g>}
      {kind === "payoff" && <g>
        <g transform={`translate(0 ${Math.sin(frame * .11) * 4})`}>
          <HandsPair frame={frame} spread={0} />
          <ChakraOrb cx={320} cy={318} r={74} frame={frame} intense />
        </g>
        {[0,1,2,3,4,5].map((i) => <g key={i} transform={`rotate(${i * 60 + frame * 1.3} 320 320)`}><path d="M320 114 L320 157" stroke={i % 2 ? C.red : C.gold} strokeWidth="9" strokeLinecap="round" /><circle cx="320" cy="104" r="11" fill={C.blue} /></g>)}
        <path d="M146 535 Q320 592 494 535" fill="none" stroke="url(#trail)" strokeWidth="10" strokeLinecap="round" />
        <text x="320" y="590" textAnchor="middle" fill={C.ink} fontSize="31" fontWeight="900">CHAKRA → SHAPE → JUTSU</text>
      </g>}
    </svg>
  );
};

const KIND: SceneKind[] = ["hook", "shape", "sequence", "controller", "control", "mastery", "rasengan", "payoff"];

const Shot: React.FC<{scene: SceneProps; index: number; total: number}> = ({scene, index, total}) => {
  const frame = useCurrentFrame();
  const {width, height, fps} = useVideoConfig();
  const s = width / 720;
  const kind = KIND[index] ?? "hook";
  const headIn = interpolate(frame, [0, Math.round(fps * .35)], [0, 1], {extrapolateRight: "clamp"});
  const pan = Math.sin(frame / fps * 1.6 + index) * 8;
  const bgShift = frame * .12;
  const bars = Array.from({length: 18}, (_, i) => ({x: (i * 83 + index * 57) % 720, y: (i * 151 + index * 93) % 1280}));
  return (
    <AbsoluteFill style={{backgroundColor: C.paper, overflow: "hidden", color: C.ink}}>
      <AbsoluteFill style={{opacity: .17, backgroundImage: "radial-gradient(#6e604c 1.2px, transparent 1.2px)", backgroundSize: `${26 * s}px ${26 * s}px`, backgroundPosition: `${bgShift * s}px ${-bgShift * .6 * s}px`}} />
      <div style={{position: "absolute", top: 0, left: 0, right: 0, height: 16 * s, background: `linear-gradient(90deg, ${C.red} 0 28%, ${C.gold} 28% 55%, ${C.blue} 55% 100%)`}} />
      <div style={{position: "absolute", top: 36 * s, left: 42 * s, right: 42 * s, display: "flex", justifyContent: "space-between", alignItems: "center", opacity: .72}}>
        <span style={{fontSize: 17 * s, fontWeight: 900, letterSpacing: 2 * s}}>CHAKRA FIELD NOTES</span>
        <span style={{fontSize: 17 * s, fontWeight: 800, color: C.red}}>०{index + 1} / ०{total}</span>
      </div>
      <div style={{position: "absolute", top: 114 * s, left: 42 * s, right: 42 * s, textAlign: "center", opacity: headIn, transform: `translateY(${(1 - headIn) * 23 * s}px)`}}>
        <div style={{fontSize: 56 * s, fontWeight: 900, lineHeight: 1.3, letterSpacing: -.8 * s}}>{scene.title}</div>
        {scene.subtitle && <div style={{marginTop: 4 * s, fontSize: 23 * s, fontWeight: 650, color: C.muted}}>{scene.subtitle}</div>}
      </div>
      <div style={{position: "absolute", top: 270 * s + pan * s, width: "100%", height: 690 * s, transform: `scale(${interpolate(frame, [0, 18], [.96, 1], {extrapolateRight: "clamp"})})`}}>
        <Visual kind={kind} frame={frame} />
      </div>
      {bars.map((p, i) => {
        const pulse = .3 + .7 * Math.max(0, Math.sin(frame * .11 + i * 1.7));
        return <div key={i} style={{position: "absolute", left: p.x * s, top: p.y * s, width: (i % 3 + 2) * s, height: (i % 3 + 2) * s, borderRadius: "50%", background: i % 2 ? C.gold : C.blue, opacity: pulse * .48, transform: `translateY(${Math.sin(frame * .06 + i) * 9 * s}px)`}} />;
      })}
      <div style={{position: "absolute", left: 42 * s, right: 42 * s, bottom: 42 * s, display: "flex", gap: 5 * s, height: 7 * s}}>
        {Array.from({length: total}, (_, i) => <div key={i} style={{flex: 1, borderRadius: 99, background: i <= index ? (i % 2 ? C.blue : C.red) : `${C.ink}22`}} />)}
      </div>
    </AbsoluteFill>
  );
};

const SfxTrack: React.FC<{props: VideoProps; fps: number}> = ({props, fps}) => {
  let offset = 0;
  return <>{props.scenes.map((scene) => {
    const from = offset;
    const frames = sceneFrames(scene, fps);
    offset += frames;
    return scene.sfx ? <Sequence key={`sfx-${scene.id}`} from={from} durationInFrames={frames}>
      <Audio src={staticFile(`sfx/${scene.sfx}`)} volume={0.5} />
    </Sequence> : null;
  })}</>;
};

export const NarutoHandSigns: React.FC<{props: VideoProps; theme?: Partial<Theme>}> = ({props, theme: _theme}) => {
  const {fps} = useVideoConfig();
  return <FontGate language={props.language}>
    <AbsoluteFill style={{backgroundColor: C.paper}}>
      {(() => {
        let offset = 0;
        return props.scenes.map((scene, index) => {
          const from = offset;
          const frames = sceneFrames(scene, fps);
          offset += frames;
          return <Sequence key={scene.id} from={from} durationInFrames={frames} name={`${String(index + 1).padStart(2, "0")} ${scene.title}`}>
            <Shot scene={scene} index={index} total={props.scenes.length} />
          </Sequence>;
        });
      })()}
      <Narration videoSlug={props.slug} props={props} fps={fps} />
      <SfxTrack props={props} fps={fps} />
      {props.music && <Music file={props.music} gain={props.musicGain} />}
      <Captions props={props} theme={{ground: C.paper, ink: C.ink, accent: C.red, muted: C.muted, latin: "sans-serif", bangla: "sans-serif", devanagari: "sans-serif", ..._theme}} />
    </AbsoluteFill>
  </FontGate>;
};
