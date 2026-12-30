import Image from "next/image";
import type { CSSProperties } from "react";
import {
  rainStory,
  speakers,
  type StoryCue,
  type StoryScene,
} from "@/lib/rain-story";

export function StoryVisual({
  scene,
  cinema = false,
  time = 8,
  playing = false,
  caption,
  showCaption = true,
}: {
  scene: StoryScene;
  cinema?: boolean;
  time?: number;
  playing?: boolean;
  caption?: StoryCue;
  showCaption?: boolean;
}) {
  const arrival = Math.min(1, Math.max(0, time / 5));
  return (
    <figure
      className="story-visual"
      data-scene={scene.id}
      data-cinema={cinema}
      data-playing={playing}
    >
      <div className="story-visual-art" key={scene.id}>
        <Image
          className="story-scenery"
          src={scene.image}
          fill
          sizes="(max-width: 940px) 100vw, 820px"
          alt={scene.alt}
          priority={scene.id === "awning"}
        />
        <div className="story-rain" aria-hidden="true" />
        <div className="story-visual-shade" aria-hidden="true" />
        {(["min", "thir"] as const).map((character) => (
          <div
            className={`story-character story-character-${character}`}
            data-speaking={caption?.speaker === character}
            key={character}
            style={{ "--arrival": arrival } as CSSProperties}
            aria-hidden="true"
          >
            <Image
              src={rainStory[character]}
              alt=""
              width={235}
              height={680}
              sizes="(max-width: 600px) 80px, 145px"
            />
          </div>
        ))}
      </div>
      <figcaption className="story-location">{scene.place}</figcaption>
      {caption && showCaption && (
        <div className="story-caption">
          <strong>{speakers[caption.speaker]}</strong>
          <p>{caption.text}</p>
        </div>
      )}
    </figure>
  );
}
