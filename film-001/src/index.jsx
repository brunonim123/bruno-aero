import React from "react";
import {Composition} from "remotion";
import {Film} from "./video.jsx";

export const RemotionRoot = () => (
  <Composition
    id="BrunoAeroFilm001"
    component={Film}
    durationInFrames={1800}
    fps={30}
    width={1080}
    height={1920}
  />
);
