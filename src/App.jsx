import { useEffect, useRef } from "react";
import Petals from "./components/Petals.jsx";
import Hero from "./components/Hero.jsx";
import Letter from "./components/Letter.jsx";
import Carousel from "./components/Carousel.jsx";
import Present from "./components/Present.jsx";
import Footer from "./components/Footer.jsx";

export default function App() {
  const audioRef = useRef(null);

  useEffect(() => {
    const playAudio = () => {
      if (audioRef.current) {
        audioRef.current.play()
          .then(() => {
            window.removeEventListener("click", playAudio);
            window.removeEventListener("touchstart", playAudio);
            window.removeEventListener("scroll", playAudio);
          })
          .catch(() => {});
      }
    };

    audioRef.current?.play().catch(() => {});
    window.addEventListener("click", playAudio);
    window.addEventListener("touchstart", playAudio);
    window.addEventListener("scroll", playAudio);

    return () => {
      window.removeEventListener("click", playAudio);
      window.removeEventListener("touchstart", playAudio);
      window.removeEventListener("scroll", playAudio);
    };
  }, []);

  return (
    <>
      <Petals />
      <audio ref={audioRef} src="images/serenata.mp3" loop playsInline />
      <main className="relative z-10">
        <Hero />
        <Letter />
        <Carousel />
        <Present />
        <Footer />
      </main>
    </>
  );
}
