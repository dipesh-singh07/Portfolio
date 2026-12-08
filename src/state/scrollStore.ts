// Mutable high-frequency state read inside R3F useFrame() without triggering React re-renders.
export const scrollState = {
  progress: 0,
  velocity: 0,
  heroExitProgress: 0, // 0 at top -> 1 as Hero scrolls out
  preloaderMorph: 0,   // 0 wireframe blueprint -> 1 lit monolith
  aerialProgress: 0,   // 0 narrow slit -> 1 expanded aerial panorama
  pointerX: 0,
  pointerY: 0,
};
