import { Terrain } from "../world/Terrain";
import { FirstPersonControls } from "../player/FirstPersonControls";
import { BlockHighlight } from "../world/BlockHighlight";

export function Game() {
  return (
    <>
      <ambientLight intensity={1.5} />

      <Terrain />
      <FirstPersonControls />
      <BlockHighlight />
    </>
  );
}
