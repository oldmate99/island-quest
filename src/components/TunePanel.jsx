import { Leva } from "leva";

export function TunePanel({ open }) {
  return <Leva hidden={!open} collapsed={!open} titleBar={{ title: "Tweak the game" }} />;
}
