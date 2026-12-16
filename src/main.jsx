import { createRoot } from "react-dom/client";
import "./styles/base.css";
import "./styles/magic.css";
import "./styles/album.css";
import "./styles/wishes.css";
import "./styles/celebration.css";
import "./styles/responsive.css";
import "./styles/playlist.css";
import Hero from "./Hero";
import Invitation from "./Invitation";
import Memories from "./Memories";
import Music from "./Music";
import Wishes from "./Wishes";
import Location from "./Location";
import { useReveals } from "./effects";

function App() {
  useReveals();
  return (
    <>
      <Hero />
      <main>
        <Invitation />
        <Memories />
        <Music />
        <Wishes />
      </main>
      <Location />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
