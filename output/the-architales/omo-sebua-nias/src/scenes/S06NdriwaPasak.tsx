import React from "react";
import { useCurrentFrame } from "remotion";
import { CineScene } from "../components/cinema/Cinema";
import { DepthStage, DepthPlane, depthCameraAt } from "../components/cinema/DepthStage";
import { TexOver, GrassTuft } from "../components/cinema/Texture";
import { Chip } from "../art/Kit";
import { themeAt } from "../theme";
import { sceneSpec, pop, ramp } from "../world";
import { SkyPlane, FarHillsPlane } from "../art/OmoSebuaArt";

const S = sceneSpec("S06_Ndriwa_Pasak");

export const S06NdriwaPasak: React.FC = () => {
  const frame = useCurrentFrame();
  const t = themeAt(S.startFrame + frame);
  const cam = depthCameraAt(S.cameraKeys, frame, { drift: S.drift, impacts: S.impacts });

  const shearPush = Math.sin(frame * 0.35) * 14 * ramp(frame, 18, 16);
  const flexDeg = Math.sin(frame * 0.35) * 2.8 * ramp(frame, 18, 16);
  const ndriwaPop = pop(frame, 18, 14);
  const pegPop = pop(frame, 55, 14);
  const sourcePop = pop(frame, 74, 16);

  return (
    <CineScene keys={[]} lighting={S.lighting}>
      <DepthStage keys={S.cameraKeys} anchor={S.anchor} cam={cam} dof={1.2}>
        <DepthPlane k={40} anchor={S.anchor}>
          <SkyPlane t={t} frame={frame} night />
        </DepthPlane>
        <DepthPlane k={3.5} anchor={S.anchor}>
          <FarHillsPlane t={t} />
        </DepthPlane>
        <DepthPlane k={1.3} anchor={S.anchor}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            <TexOver
              seed={171}
              layers={["wood"]}
              shape={<rect x={-320} y={380} width={1720} height={110} fill={t.timberDark} stroke={t.outline} strokeWidth={5} />}
            />
            <TexOver
              seed={172}
              layers={["sand", "stone"]}
              shape={<rect x={-320} y={1185} width={1720} height={800} fill={t.ground} stroke={t.outline} strokeWidth={4} />}
            />
          </svg>
        </DepthPlane>
        <DepthPlane k={1} anchor={S.anchor}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            {/* Diagonal crossed ndriwa bracing flexing elastically under lateral shear */}
            <g transform={`rotate(${flexDeg.toFixed(2)} 420 1160)`}>
              {/* Two massive diagonal ndriwa beams forming V/X triangulation */}
              <g transform="translate(420 830) rotate(-32)">
                <TexOver
                  seed={174}
                  layers={["woodV"]}
                  shape={<rect x={-36} y={-370} width={72} height={740} rx={12} fill={t.timberWarm} stroke={t.outline} strokeWidth={6} />}
                />
              </g>
              <g transform="translate(420 830) rotate(32)">
                <TexOver
                  seed={175}
                  layers={["woodV"]}
                  shape={<rect x={-36} y={-370} width={72} height={740} rx={12} fill={t.timberDark} stroke={t.outline} strokeWidth={6} />}
                />
              </g>
              {/* Horizontal tie beam locking the intersection */}
              <TexOver
                seed={176}
                layers={["wood"]}
                shape={<rect x={160} y={765} width={680} height={64} rx={10} fill={t.timberWarm} stroke={t.outline} strokeWidth={6} />}
              />
            </g>

            {/* Close-up mortise-and-tenon wooden peg joint (pasak kayu) on right side */}
            <g transform={`translate(690 797) rotate(${(flexDeg * 0.8).toFixed(2)})`}>
              <TexOver
                seed={177}
                layers={["woodV"]}
                shape={<rect x={-48} y={-230} width={96} height={460} rx={12} fill={t.timberDark} stroke={t.outline} strokeWidth={6} />}
              />
              {/* Highlighted wooden peg (pasak kayu) passing through beam & post without iron nail */}
              <rect x={-26} y={-22} width={52} height={44} rx={8} fill={t.accent} stroke={t.outline} strokeWidth={5} />
              <circle cx={0} cy={0} r={10} fill={t.timberDark} />
            </g>

            {/* Lateral seismic shear arrows being damped */}
            <g transform={`translate(${shearPush.toFixed(1)} 0)`}>
              <path
                d="M120 795 L285 795 M248 766 L292 795 L248 824"
                fill="none"
                stroke={t.seismicWave}
                strokeWidth={14}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M145 925 L265 925 M235 903 L272 925 L235 947"
                fill="none"
                stroke={t.seismicWave}
                strokeWidth={10}
                strokeLinecap="round"
                strokeLinejoin="round"
                opacity={0.78}
              />
            </g>

            {/* World labels */}
            <Chip t={t} x={395} y={635} lines={["Tiang Silang", "Ndriwa"]} size={28} fill={t.panel} color={t.accent} pop={ndriwaPop} />
            <Chip t={t} x={690} y={935} lines={["Pasak Kayu", "Lentur"]} size={28} fill={t.panel} color={t.text} pop={pegPop} />

            {/* Small untextured academic source card in top-right safe area */}
            {sourcePop > 0.01 && (
              <g transform={`translate(730 560) scale(${sourcePop.toFixed(3)})`}>
                <rect x={-215} y={-44} width={430} height={88} rx={16} fill={t.panel} stroke={t.textSoft} strokeWidth={3} opacity={0.94} />
                <text y={-8} textAnchor="middle" fontFamily={t.fontBody} fontWeight={700} fontSize={22} fill={t.accent}>
                  SUMBER KAJIAN STRUKTUR
                </text>
                <text y={24} textAnchor="middle" fontFamily={t.fontBody} fontWeight={600} fontSize={21} fill={t.text}>
                  Gruber &amp; Herbig · Pranata dkk.
                </text>
              </g>
            )}
          </svg>
        </DepthPlane>
        <DepthPlane k={0.6} anchor={S.anchor} blur={2.4}>
          <svg width={1080} height={1920} viewBox="0 0 1080 1920" style={{ overflow: "visible" }}>
            <TexOver
              seed={179}
              layers={["wood"]}
              shape={<rect x={-260} y={1460} width={1600} height={580} fill={t.timberDark} stroke={t.outline} strokeWidth={5} />}
            />
            <GrassTuft x={95} y={1685} fill={t.foliageNias} stroke={t.outline} width={240} height={165} sway={Math.sin(frame * 0.05) * 7} seed={180} />
          </svg>
        </DepthPlane>
      </DepthStage>
    </CineScene>
  );
};
