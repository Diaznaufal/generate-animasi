import React from "react";
import { Easing, interpolate } from "remotion";
import { T } from "../theme";
import {
  AHA_ENV,
  MiniSourceCard,
  ROOM_ENV,
  WorldCallout,
  WorldFigureTag,
  buildMinjiangValley,
  buildStudyDeskWorld,
  popIn,
} from "../pov/DujiangyanWorlds";
import { figure } from "../pov/person";
import { faceTurn, v } from "../pov/proj";
import { PovScene } from "./PovScene";

export const S04RahasiaLiBingYuzuiFeishayan: React.FC<{ texture?: boolean }> = ({ texture = true }) => (
  <PovScene
    sceneId="S04_Rahasia_LiBingYuzuiFeishayan"
    texture={texture}
    renderWorld={({ cs, absFrame, shotId, shotLocalFrame }) => {
      if (shotId === "S04a") {
        const world = buildStudyDeskWorld(cs, absFrame, ROOM_ENV, "gutter");
        const overlay = (
          <WorldCallout
            cs={cs}
            anchor={v(3.0, 1.35, -0.4)}
            title="Selokan Berbelok"
            subtitle="Air Berlebih Meluap Lewat Bibir Rendah"
            accent={T.c.flowBlue}
            appear={popIn(shotLocalFrame, 10, 16)}
            dy={-240}
            width={510}
          />
        );
        return { ...world, overlay };
      }

      if (shotId === "S04b") {
        const world = buildMinjiangValley(cs, absFrame, AHA_ENV, {
          mode: "aha",
          waterLevel: 0.1,
          showStakes: false,
          showZhulong: true,
        });

        const liFrom = { x: -0.75, z: -0.66 };
        const liTo = { x: 0.55, z: 0.83 };
        const turnP = (f: number) =>
          interpolate(f, [24, 52], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.35, 0, 0.25, 1),
          });
        const liFace = faceTurn(liFrom, liTo, turnP(shotLocalFrame));
        const liPrev = shotLocalFrame > 0 ? faceTurn(liFrom, liTo, turnP(shotLocalFrame - 1)) : undefined;

        const liBing = figure(
          cs,
          v(-0.2, 3.2, -9.8),
          liFace,
          {
            kind: "kamu",
            costume: "qin-pejabat-256sm",
            bob: Math.sin(absFrame * 0.11) * 2.5,
            handR: { x: 118, y: -348 },
            fingerR: 0.85,
          },
          "s04-li-bing",
          undefined,
          1,
          liPrev,
        );
        const workerA = figure(
          cs,
          v(-1.1, 3.2, -7.8),
          { x: -0.6, z: -0.8 },
          {
            kind: "kamu",
            costume: "qin-pekerja-256sm",
            lean: 8,
            handL: { x: -75, y: -165 },
            handR: { x: 75, y: -165 },
          },
          "s04-worker-a",
        );
        const workerB = figure(
          cs,
          v(1.2, 3.2, -6.5),
          { x: -0.8, z: -0.6 },
          {
            kind: "kamu",
            costume: "qin-pekerja-256sm",
            lean: -6,
            handL: { x: -82, y: -210 },
            handR: { x: 88, y: -210 },
          },
          "s04-worker-b",
        );
        if (liBing) world.nodes.push(liBing);
        if (workerA) world.nodes.push(workerA);
        if (workerB) world.nodes.push(workerB);

        const overlay = (
          <>
            <WorldFigureTag cs={cs} worldPos={v(-0.2, 5.25, -9.8)} label="Li Bing" appear={popIn(shotLocalFrame, 4, 12)} />
            <WorldCallout
              cs={cs}
              anchor={v(0.4, 3.2, -4.0)}
              title="Tanggul Moncong Ikan (Yuzui)"
              subtitle="Keranjang Batu Bambu Zhulong"
              accent={T.c.accent}
              appear={popIn(shotLocalFrame, 16, 16)}
              dy={-290}
              width={490}
            />
          </>
        );
        return { ...world, overlay };
      }

      if (shotId === "S04c") {
        const world = buildMinjiangValley(cs, absFrame, AHA_ENV, {
          mode: "aha",
          waterLevel: -0.1,
          showDryArrows: true,
        });
        const overlay = (
          <WorldCallout
            cs={cs}
            anchor={v(4.0, 2.5, 4.0)}
            title="Kemarau: 60% ke Sawah"
            subtitle="Saluran Dalam Lebih Sempit & Dalam"
            accent={T.c.flowBlue}
            appear={popIn(shotLocalFrame, 10, 16)}
            dy={-260}
            width={490}
          />
        );
        return { ...world, overlay };
      }

      // S04d: Flood-season reverse 60/40 + Feishayan spillway flushes ~80% gravel
      const world = buildMinjiangValley(cs, absFrame, AHA_ENV, {
        mode: "aha",
        flood: true,
        waterLevel: 2.25,
        showFloodVortex: true,
      });
      const overlay = (
        <>
          <WorldCallout
            cs={cs}
            anchor={v(0.5, 3.0, 16.5)}
            title="Banjir: 60% Dibuang Luar"
            subtitle="~80% Kerikil Melompati Ambang Feishayan"
            accent={T.c.healthyGreen}
            appear={popIn(shotLocalFrame, 10, 16)}
            dy={-280}
            width={540}
          />
          <MiniSourceCard text="Sumber: UNESCO 2000 · MDPI Water" appear={popIn(shotLocalFrame, 28, 16)} />
        </>
      );
      return { ...world, overlay };
    }}
  />
);
