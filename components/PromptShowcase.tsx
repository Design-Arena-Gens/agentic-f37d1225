"use client";

import { motion } from "framer-motion";
import styles from "./prompt-showcase.module.css";

const skyworkPrompt = `You are Skywork.ai, an elite cinematic presentation designer. Craft an ultra-futuristic, techno-noir slideshow for a college talk on WEB DEVELOPMENT that feels like a Luis Urrutia x cyberpunk hybrid.

PRESENTATION VISION:
- Narrative arc: 1) Opening signal, 2) Evolution of the web, 3) Core technologies, 4) Futuristic UX showcase (my music player project), 5) Closing crescendo.
- Think neon grids, volumetric light, holo-interfaces, anamorphic lens flares, and immersive depth of field.
- Palette: electric cyan, ultraviolet magenta, deep space black, chrome silver accents.
- Rhythm: sharp cuts synced to a bass-heavy electronic score with glitch-driven transitions.

MOTION + EFFECTS:
- Use parallax-scrolling galaxies, holographic HUD overlays, liquid morphing panels, particle bursts, light streaks, and data-stream rains.
- Layer text masks with zoom-in reveals, kinetic typography, and refracted glass distortions.
- Every major beat should include at least one advanced animation: fluid morphs, light-speed streaks, rotating 3D UI shards, or volumetric portal wipes.

CONTENT HIGHLIGHTS:
- Introduce WEB DEVELOPMENT with an electric cold-open: "INITIATE: FUTURE OF THE WEB".
- Showcase evolution from Web 1.0 → Web 3 and beyond; weave timelines with animated ribbons and quantum glitch counters.
- Spotlight core stack (HTML/CSS/JS, frameworks, backend, deployment) as floating holographic tiles with orbital motion.
- Feature my MUSIC PLAYER SITE as hero section: 3D mocked-up screens, rotating vinyl neon disc, social-media nodes pulsing with live-energy links, and UI close-up shots (use screenshots placeholders).
- Integrate callouts for responsive design, accessibility, and performance as pulsing glyph badges.

STYLE + ATMOSPHERE:
- Channel techno-cinematic energy: deep drones, synth arpeggios, resonant impacts.
- Background scenes: hyper-detailed futuristic cityscapes, sound-reactive equalizer tunnels, light-diffused server rooms.
- Typography: bold sans-serif with thin neon outline, intercut with monospaced subtext.
- Add glitch overlays, chromatic aberration, scanlines, and tasteful VHS noise to amplify texture.

DELIVERABLE:
- Provide 16:9 slide sequence with 12-15 slides.
- For each slide, include: title, voiceover script (1-2 sentences), on-screen elements, motion directions, sound design notes, and lighting mood.
- Highlight sections that need real assets from me (e.g., “insert screenshot of music player hero section”).
- Finish with a mic-drop outro: "DEPLOY THE FUTURE." Laser tunnel, crowd-cheer swell, strobing title revealed via particle dispersion.

QUALITY:
- Ensure instructions are precise, production-ready, and easy to follow.
- Push creativity to the limit; nothing generic.
- Output in clean markdown with clear headings per slide.`;

export default function PromptShowcase() {
  return (
    <div className={styles.wrapper}>
      <SceneBackdrop />
      <motion.main
        className={styles.panel}
        initial={{ opacity: 0, y: 80, rotateX: -15 }}
        animate={{ opacity: 1, y: 0, rotateX: 0 }}
        transition={{ ease: [0.16, 1, 0.3, 1], duration: 1 }}
      >
        <motion.header
          className={styles.header}
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6 }}
        >
          <span className={styles.pulse} />
          <h1>Skywork Ultra Presentation Prompt</h1>
          <p>
            Drop this into Skywork.ai to generate a cinematic, high-energy deck
            for your web development showcase.
          </p>
        </motion.header>

        <motion.section
          className={styles.promptCard}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.7, duration: 0.5 }}
        >
          <div className={styles.promptBody}>
            <pre>
              <code>{skyworkPrompt}</code>
            </pre>
          </div>
        </motion.section>
      </motion.main>
    </div>
  );
}

function SceneBackdrop() {
  return (
    <div className={styles.backdrop}>
      <div className={styles.grid} />
      <motion.div
        className={styles.glow}
        animate={{
          opacity: [0.4, 0.8, 0.4],
          scale: [0.95, 1.05, 0.95],
          rotate: [0, 15, 0]
        }}
        transition={{ duration: 12, repeat: Infinity }}
      />
      <motion.div
        className={styles.rings}
        animate={{ rotateZ: 360 }}
        transition={{ duration: 60, repeat: Infinity, ease: "linear" }}
      />
    </div>
  );
}
