import React from "react";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import {VideoPropsSchema, fpsOf, sceneFrames, type SceneProps, type VideoProps} from "../../schema";
import {defaultTheme, type Theme} from "../../theme";
import {Captions} from "../../components/Captions";
import {FontGate} from "../../components/FontGate";
import {Music, Narration} from "../../components/Audio";

const ink = "#30221D";
const pepperGreen = "#477B48";
const tissue = "#F2B9A8";
const tissueDark = "#CF7B72";
const nerve = "#8057A4";
const gold = "#F1B542";
const pale = "#FFF9F0";

type ArtProps = {
  sceneIndex: number;
  frame: number;
  fps: number;
  accent: string;
};

const Pepper: React.FC<{
  x: number;
  y: number;
  scale?: number;
  rotation?: number;
  accent: string;
}> = ({x, y, scale = 1, rotation = 0, accent}) => (
  <g transform={`translate(${x} ${y}) rotate(${rotation}) scale(${scale})`}>
    <path
      d="M-18-139 C31-171 90-142 106-92 C124-37 100 26 66 79 C32 133-23 183-66 177 C-109 171-126 135-103 91 C-79 47-49 21-45-28 C-42-77-53-115-18-139Z"
      fill={accent}
      stroke={ink}
      strokeWidth="8"
      strokeLinejoin="round"
    />
    <path
      d="M-37-91 C-53-42-42 8-68 53 C-84 82-96 107-91 126"
      fill="none"
      stroke="#F07D58"
      strokeWidth="13"
      strokeLinecap="round"
      opacity="0.72"
    />
    <path
      d="M-20-137 C-26-164-13-188 7-203 C17-183 16-160 5-141"
      fill="none"
      stroke={pepperGreen}
      strokeWidth="18"
      strokeLinecap="round"
    />
    <path
      d="M4-158 C30-181 52-178 64-162 C43-149 24-146 4-158Z"
      fill={pepperGreen}
      stroke={ink}
      strokeWidth="6"
      strokeLinejoin="round"
    />
  </g>
);

const Mouth: React.FC<{x: number; y: number; scale?: number}> = ({x, y, scale = 1}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path
      d="M-145-37 C-98-95-44-91 0-65 C44-91 98-95 145-37 C109 30 61 76 0 79 C-61 76-109 30-145-37Z"
      fill="#B83C4C"
      stroke={ink}
      strokeWidth="9"
      strokeLinejoin="round"
    />
    <path d="M-125-29 C-68-57-27-46 0-29 C27-46 68-57 125-29 C93 15 54 43 0 47 C-54 43-93 15-125-29Z" fill="#482535" />
    <path d="M-106-27 C-61-46-27-37 0-22 C27-37 61-46 106-27 C76-7 35-4 0-9 C-35-4-76-7-106-27Z" fill={pale} />
    <path d="M-63 27 C-26 14 26 14 63 27 C43 62 20 71 0 70 C-20 71-43 62-63 27Z" fill="#E77B83" />
    <path d="M-44 37 C-19 28 19 28 44 37" fill="none" stroke="#C65265" strokeWidth="6" strokeLinecap="round" />
  </g>
);

const Brain: React.FC<{x: number; y: number; scale?: number; accent: string; glow?: number}> = ({
  x,
  y,
  scale = 1,
  accent,
  glow = 0.35,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path
      d="M-7-104 C-39-137-94-112-91-68 C-130-56-127-7-98 10 C-115 49-79 83-48 75 C-30 112 7 105 12 75 C48 105 87 80 79 48 C118 30 108-17 82-28 C99-69 68-105 35-99 C22-126-2-126-7-104Z"
      fill={accent}
      fillOpacity={glow}
      stroke={ink}
      strokeWidth="9"
      strokeLinejoin="round"
    />
    <path d="M0-96 C-17-67-13-26 0-5 C-13 19-11 49 4 76" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" opacity="0.7" />
    <path d="M-71-70 C-42-71-31-50-42-31 M-89 13 C-60 0-43 13-48 39 M50-74 C27-62 26-44 42-31 M68 12 C43 1 30 18 40 41" fill="none" stroke={ink} strokeWidth="7" strokeLinecap="round" opacity="0.62" />
  </g>
);

const Receptor: React.FC<{x: number; y: number; scale?: number; open?: boolean; accent: string}> = ({
  x,
  y,
  scale = 1,
  open = false,
  accent,
}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path
      d={open
        ? "M-56-101 C-105-83-83-46-45-32 L-41 24 C-74 54-74 93-37 101 L-12 52 L12 52 L37 101 C74 93 74 54 41 24 L45-32 C83-46 105-83 56-101 L22-43 L-22-43Z"
        : "M-56-101 C-105-83-83-46-45-32 L-41 24 C-74 54-74 93-37 101 L-23 50 L23 50 L37 101 C74 93 74 54 41 24 L45-32 C83-46 105-83 56-101 L28-48 L-28-48Z"}
      fill={nerve}
      stroke={ink}
      strokeWidth="8"
      strokeLinejoin="round"
    />
    <path d="M-17-42 C-7-19-7 22-17 51 L17 51 C7 22 7-19 17-42Z" fill={open ? gold : pale} stroke={ink} strokeWidth="5" />
    <circle cx="0" cy="-104" r="15" fill={accent} stroke={ink} strokeWidth="5" />
    <circle cx="0" cy="107" r="12" fill={gold} stroke={ink} strokeWidth="4" />
  </g>
);

const Molecule: React.FC<{x: number; y: number; scale?: number; accent: string}> = ({x, y, scale = 1, accent}) => (
  <g transform={`translate(${x} ${y}) scale(${scale})`}>
    <path d="M0-31 L28-15 L28 16 L0 32 L-28 16 L-28-15Z" fill={accent} stroke={ink} strokeWidth="6" strokeLinejoin="round" />
    <circle cx="0" cy="0" r="8" fill={pale} />
    <circle cx="-37" cy="-28" r="8" fill={gold} stroke={ink} strokeWidth="4" />
    <circle cx="38" cy="-28" r="8" fill={gold} stroke={ink} strokeWidth="4" />
    <circle cx="0" cy="43" r="8" fill={gold} stroke={ink} strokeWidth="4" />
  </g>
);

const SceneArt: React.FC<ArtProps> = ({sceneIndex, frame, fps, accent, ground}) => {
  const p = interpolate(frame, [0, fps * 3.5], [0, 1], {extrapolateRight: "clamp"});
  const pulse = 0.5 + 0.5 * Math.sin(frame * 0.16);
  const signalX = interpolate(frame, [0, fps * 3], [145, 688], {extrapolateRight: "clamp"});
  const signalY = 425 - Math.sin(p * Math.PI) * 110;

  if (sceneIndex === 0) {
    return (
      <g>
        <circle cx="449" cy="393" r="266" fill={accent} opacity="0.055" />
        <Pepper x={235} y={407} scale={0.83} rotation={-28} accent={accent} />
        <Mouth x={611} y={424} scale={1.02} />
        <path d="M493 266 C530 234 554 235 577 257" fill="none" stroke={gold} strokeWidth="13" strokeLinecap="round" opacity={0.42 + pulse * 0.45} />
        <path d="M510 218 C553 175 587 178 614 202" fill="none" stroke={gold} strokeWidth="10" strokeLinecap="round" opacity={0.22 + pulse * 0.42} />
        <circle cx="424" cy="515" r="11" fill={gold} opacity={0.6 + pulse * 0.35} />
        <circle cx="449" cy="551" r="7" fill={accent} opacity={0.5 + pulse * 0.35} />
      </g>
    );
  }

  if (sceneIndex === 1) {
    const dot1 = 0.15 + p * 0.66;
    const dot2 = 0.04 + p * 0.52;
    return (
      <g>
        <Pepper x={228} y={404} scale={0.8} rotation={-25} accent={accent} />
        <path d="M329 400 C440 310 526 335 636 403" fill="none" stroke={accent} strokeWidth="7" strokeDasharray="4 20" strokeLinecap="round" opacity="0.55" />
        <circle cx={365 + dot1 * 257} cy={365 + Math.sin(dot1 * Math.PI) * 62} r="17" fill={gold} stroke={ink} strokeWidth="5" />
        <Molecule x={393 + dot2 * 210} y={390 + Math.sin(dot2 * Math.PI) * 50} scale={0.62} accent={accent} />
        <Mouth x={690} y={425} scale={0.78} />
        <path d="M500 514 C538 544 590 546 631 518" fill="none" stroke={nerve} strokeWidth="10" strokeLinecap="round" opacity="0.8" />
      </g>
    );
  }

  if (sceneIndex === 2) {
    return (
      <g>
        <rect x="95" y="353" width="710" height="148" rx="72" fill={tissue} stroke={ink} strokeWidth="8" />
        <path d="M122 421 C226 389 299 451 392 418 S556 386 642 423 S746 447 779 411" fill="none" stroke="#F8D4C8" strokeWidth="29" strokeLinecap="round" />
        <path d="M160 555 C227 495 284 594 345 547 S454 497 514 548 S632 594 692 543 S755 522 779 559" fill="none" stroke={nerve} strokeWidth="17" strokeLinecap="round" />
        <path d="M242 552 C248 503 268 481 291 458 M478 548 C482 504 502 481 524 456 M690 545 C684 507 666 481 647 458" fill="none" stroke={nerve} strokeWidth="12" strokeLinecap="round" />
        {[291, 524, 647].map((x, i) => (
          <g key={x}>
            <Receptor x={x} y={418} scale={0.38} accent={accent} />
            <circle cx={x + (i - 1) * 9} cy={335 - pulse * 11} r="10" fill={gold} opacity={0.6 + pulse * 0.35} />
          </g>
        ))}
        <path d="M151 648 C290 611 410 676 542 640 S716 626 770 650" fill="none" stroke={tissueDark} strokeWidth="7" strokeLinecap="round" opacity="0.6" />
      </g>
    );
  }

  if (sceneIndex === 3 || sceneIndex === 4) {
    const open = sceneIndex === 4;
    const ionY = interpolate(frame, [0, fps * 2.8], [299, 575], {extrapolateRight: "clamp"});
    return (
      <g>
        <rect x="89" y="299" width="722" height="90" rx="44" fill="#F3C7B7" stroke={ink} strokeWidth="7" />
        <rect x="89" y="497" width="722" height="90" rx="44" fill="#E7A99D" stroke={ink} strokeWidth="7" />
        {[135, 205, 275, 345, 555, 625, 695, 765].map((x) => (
          <g key={x} opacity="0.88">
            <circle cx={x} cy="319" r="13" fill={pale} stroke={tissueDark} strokeWidth="5" />
            <circle cx={x} cy="560" r="13" fill={pale} stroke={tissueDark} strokeWidth="5" />
            <path d={`M${x} 335 L${x} 359 M${x} 520 L${x} 545`} stroke={tissueDark} strokeWidth="6" strokeLinecap="round" />
          </g>
        ))}
        <Receptor x={450} y={439} scale={1.08} open={open} accent={accent} />
        {sceneIndex === 3 ? (
          <>
            <Molecule x={450} y={278 - pulse * 13} scale={0.75} accent={accent} />
            <rect x="318" y="627" width="264" height="68" rx="34" fill={ink} />
            <text x="450" y="673" textAnchor="middle" fill={pale} fontSize="36" fontWeight="800" letterSpacing="2">TRPV1</text>
          </>
        ) : (
          <>
            <Molecule x={450} y={264} scale={0.58} accent={accent} />
            {[0, 1, 2, 3].map((i) => (
              <g key={i} opacity={0.55 + pulse * 0.4}>
                <circle cx={450 + (i % 2 ? 20 : -20)} cy={ionY + i * 46} r="11" fill={gold} stroke={ink} strokeWidth="4" />
                <text x={476 + (i % 2) * 24} y={ionY + 8 + i * 46} fill={ink} fontSize="25" fontWeight="800">+</text>
              </g>
            ))}
            <path d="M450 607 L450 675" stroke={gold} strokeWidth="9" strokeDasharray="10 15" strokeLinecap="round" opacity="0.9" />
          </>
        )}
      </g>
    );
  }

  if (sceneIndex === 5) {
    return (
      <g>
        <Mouth x={146} y={451} scale={0.48} />
        <path d="M242 437 C345 314 481 570 620 430 C687 363 723 359 780 390" fill="none" stroke={nerve} strokeWidth="23" strokeLinecap="round" />
        <path d="M242 437 C345 314 481 570 620 430 C687 363 723 359 780 390" fill="none" stroke="#D9C3E5" strokeWidth="7" strokeLinecap="round" strokeDasharray="14 19" opacity="0.9" />
        <circle cx={signalX} cy={signalY} r="26" fill={gold} stroke={ink} strokeWidth="7" />
        <circle cx={signalX} cy={signalY} r="9" fill={pale} />
        <Brain x={767} y={396} scale={0.72} accent={accent} glow={0.2 + pulse * 0.35} />
        <path d="M258 507 C339 602 461 612 549 543" fill="none" stroke={tissueDark} strokeWidth="8" strokeLinecap="round" opacity="0.55" />
      </g>
    );
  }

  if (sceneIndex === 6) {
    return (
      <g>
        <circle cx="450" cy="418" r="235" fill={accent} opacity="0.06" />
        <Brain x={450} y={400} scale={1.25} accent={accent} glow={0.16 + pulse * 0.44} />
        <path d="M450 172 L450 220 M450 587 L450 633 M220 402 L270 402 M630 402 L680 402" stroke={gold} strokeWidth="12" strokeLinecap="round" opacity={0.4 + pulse * 0.5} />
        <path d="M330 242 C362 212 394 201 424 199 M492 200 C528 204 558 221 580 249 M327 564 C360 594 392 607 423 609 M489 610 C526 605 557 587 580 558" fill="none" stroke={accent} strokeWidth="9" strokeLinecap="round" opacity={0.3 + pulse * 0.5} />
        <circle cx="450" cy="401" r={20 + pulse * 10} fill={gold} opacity="0.55" />
        <circle cx="450" cy="401" r="12" fill={pale} />
      </g>
    );
  }

  return (
    <g>
      <Pepper x={165} y={425} scale={0.58} rotation={-26} accent={accent} />
      <Molecule x={398} y={418} scale={0.82} accent={accent} />
      <Receptor x={611} y={424} scale={0.82} open accent={accent} />
      <Brain x={779} y={424} scale={0.57} accent={accent} glow={0.19 + pulse * 0.38} />
      <path d="M250 424 L329 424 M454 424 L514 424 M704 424 L735 424" stroke={ink} strokeWidth="7" strokeDasharray="7 14" strokeLinecap="round" opacity="0.55" />
      <circle cx="450" cy="424" r={87 + pulse * 20} fill="none" stroke={gold} strokeWidth="8" opacity={0.24 + pulse * 0.28} />
      <path d="M565 243 C601 207 634 205 662 229 M588 204 C631 159 678 163 706 189" fill="none" stroke={gold} strokeWidth="9" strokeLinecap="round" opacity={0.38 + pulse * 0.4} />
      <text x="450" y="677" textAnchor="middle" fill={ink} fontSize="37" fontWeight="800">संकेत, आग नहीं</text>
    </g>
  );
};

const ScenePlate: React.FC<{
  scene: SceneProps;
  sceneIndex: number;
  theme: Theme;
}> = ({scene, sceneIndex, theme}) => {
  const frame = useCurrentFrame();
  const {fps, width} = useVideoConfig();
  const scale = width / 1080;
  const titleIn = interpolate(frame, [0, Math.round(fps * 0.42)], [0, 1], {
    extrapolateRight: "clamp",
  });
  const artIn = interpolate(frame, [0, Math.round(fps * 0.58)], [0, 1], {
    extrapolateRight: "clamp",
  });
  const drift = interpolate(frame, [0, fps * 8], [0, 18], {extrapolateRight: "clamp"});

  return (
    <AbsoluteFill style={{backgroundColor: theme.ground, overflow: "hidden"}}>
      <div
        style={{
          position: "absolute",
          width: 900 * scale,
          height: 900 * scale,
          borderRadius: "50%",
          left: "50%",
          top: `${25 + drift / 100}%`,
          transform: "translateX(-50%)",
          background: `radial-gradient(circle, ${theme.accent}16 0%, ${theme.accent}00 72%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 112 * scale,
          left: 70 * scale,
          right: 70 * scale,
          minHeight: 170 * scale,
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          textAlign: "center",
          color: theme.ink,
          fontSize: 78 * scale,
          fontWeight: 800,
          lineHeight: 1.14,
          opacity: titleIn,
          transform: `translateY(${(1 - titleIn) * 24 * scale}px)`,
          zIndex: 2,
        }}
      >
        {scene.title}
      </div>
      <div
        style={{
          position: "absolute",
          left: "4%",
          right: "4%",
          top: 338 * scale,
          height: 1050 * scale,
          opacity: artIn,
          transform: `translateY(${(1 - artIn) * 28 * scale}px)`,
        }}
      >
        <svg viewBox="0 0 900 780" width="100%" height="100%" role="img" aria-label={scene.title}>
          <SceneArt
            sceneIndex={sceneIndex}
            frame={frame}
            fps={fps}
            accent={theme.accent}
          />
        </svg>
      </div>
    </AbsoluteFill>
  );
};

export const ChiliAlert: React.FC<{
  props: VideoProps;
  theme?: Partial<Theme>;
}> = ({props, theme}) => {
  const parsed = VideoPropsSchema.parse(props);
  const resolvedTheme: Theme = {...defaultTheme, ...theme};
  const fps = fpsOf(parsed);
  let offset = 0;

  return (
    <FontGate language={parsed.language}>
      <AbsoluteFill style={{backgroundColor: resolvedTheme.ground}}>
        {parsed.scenes.map((scene, sceneIndex) => {
          const duration = sceneFrames(scene, fps);
          const from = offset;
          offset += duration;
          return (
            <Sequence
              key={scene.id}
              from={from}
              durationInFrames={duration}
              name={`${String(sceneIndex + 1).padStart(2, "0")} ${scene.title}`}
            >
              <ScenePlate scene={scene} sceneIndex={sceneIndex} theme={resolvedTheme} />
            </Sequence>
          );
        })}
        <Narration videoSlug={parsed.slug} props={parsed} fps={fps} />
        {parsed.music ? <Music file={parsed.music} gain={parsed.musicGain} /> : null}
        <Captions props={parsed} theme={resolvedTheme} />
      </AbsoluteFill>
    </FontGate>
  );
};
