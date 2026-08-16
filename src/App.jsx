import { useState } from "react";
import { Game } from "./Game.jsx";
import { HUD } from "./components/HUD.jsx";
import { WinScreen } from "./components/WinScreen.jsx";
import { TouchControls } from "./components/TouchControls.jsx";
import { Loader } from "./components/Loader.jsx";

export default function App() {
  const [tuneOpen, setTuneOpen] = useState(false);

  return (
    <div className="app">
      <Game tuneOpen={tuneOpen} setTuneOpen={setTuneOpen} />
      <Loader />
      <HUD />
      <WinScreen />
      <TouchControls />
    </div>
  );
}
