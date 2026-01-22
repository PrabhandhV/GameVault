import Particles from 'react-tsparticles';
import { useCallback } from "react";
import { loadFull } from "tsparticles";

const Background = () => {
  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  return (
    <Particles 
      id="tsparticles"
      init={particlesInit}
      options={{
        background: { color: { value: "transparent" } },
        fpsLimit: 60,
        particles: {
          number: {value:80, density:{enable: true, value_area: 800}},
          color: {value:["#00ff88", "#00ccff", "#ff00ff"]},
          shape: {type: "circle"},
          opacity: {value: 0.5, random: true},
          size: {value: 3, random: true},
          move: {
            enable: true,
            speed: 1,
            direction: "none",
            random: true,
            straight: false,
            out_mode: "out"
          },
          interactivity: {
            events: {
              onhover: {enable: true, mode: "repulse"},
              onClick: {enable: true, mode: "push"}
            }
          }
        },
        detectRetina: true
      }}
    />
  )
}

export default Background;