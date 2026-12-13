import React from "react";
import {Composition} from "remotion";
import {InvisibleDay} from "./InvisibleDay";
export const Root: React.FC = () => <Composition id="InvisibleDay" component={InvisibleDay} durationInFrames={2700} fps={30} width={1080} height={1920} />;
