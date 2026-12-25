// Mounts a cel-3d film (src/cel/film.js) in a Remotion composition and waits for its font before the first frame.
import React, { useLayoutEffect, useRef, useState } from "react";
import { continueRender, delayRender, staticFile, useCurrentFrame } from "remotion";

type Film = { draw: (frame: number) => void; ready: Promise<unknown> };
export const CelFilm: React.FC<{ create: (root: HTMLElement, fontUrl: (file: string) => string) => Film }> = ({ create }) => {
  const ref = useRef<HTMLDivElement>(null), film = useRef<Film | null>(null), frame = useCurrentFrame(), [handle] = useState(() => delayRender("cel-3d: font"));
  useLayoutEffect(() => {
    if (!film.current) { film.current = create(ref.current!, (file) => staticFile("fonts/" + file)); film.current.ready.then(() => { film.current!.draw(frame); continueRender(handle); }); }
    film.current.draw(frame);
  }, [frame]);
  return <div ref={ref} />;
};
