"use client";

import brandMarkAsset from "@skopunarverk/brand/mark.svg";
import { NebulaField } from "../components/nebula/NebulaField";
import { v2NebulaScenes } from "./nebulaScenes";

const brandMarkUrl = typeof brandMarkAsset === "string"
  ? brandMarkAsset
  : (brandMarkAsset as { src: string }).src;
const scenes = v2NebulaScenes(brandMarkUrl);

export function V2Nebula() {
  return <NebulaField scenes={scenes} />;
}
