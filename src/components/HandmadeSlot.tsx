import Image from "next/image";
import { handmade } from "@/data/handmade";

export function HandmadeSlot() {
  if (handmade) {
    return (
      <figure>
        <Image
          src={handmade.src}
          alt={handmade.alt}
          width={640}
          height={640}
          sizes="320px"
          className="h-auto w-full rounded-lg"
        />
        {handmade.caption ? (
          <figcaption className="mt-2 text-sm text-soft">{handmade.caption}</figcaption>
        ) : null}
      </figure>
    );
  }

  if (process.env.NODE_ENV !== "development") return null;

  return (
    <div className="flex aspect-[4/3] items-center justify-center rounded-lg border-2 border-dashed border-accent p-4 text-center text-sm text-accent">
      Empty spot for something you made by hand. Add it in src/data/handmade.ts.
      Only visible in development.
    </div>
  );
}
