import Image from "next/image";
import { clients } from "@/data/site";

/** Endless, pause-on-hover logo marquee. Duplicated track gives a seamless loop. */
export function ClientsMarquee() {
  const half = Math.ceil(clients.length / 2);
  const rows = [clients.slice(0, half), clients.slice(half)];
  return (
    <div className="space-y-6 [mask-image:linear-gradient(to_right,transparent,black_8%,black_92%,transparent)]">
      {rows.map((row, r) => (
        <div key={r} className="group flex overflow-hidden">
          <ul
            className="flex shrink-0 items-center gap-6 pr-6 will-change-transform [animation:marquee_60s_linear_infinite] group-hover:[animation-play-state:paused]"
            style={{ animationDirection: r ? "reverse" : "normal" }}
          >
            {[...row, ...row].map((c, i) => (
              <li key={c.slug + i} aria-hidden={i >= row.length}>
                <LogoTile slug={c.slug} name={c.name} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

export function LogoTile({ slug, name }: { slug: string; name: string }) {
  return (
    <div className="grid h-24 w-44 place-items-center border border-line bg-white px-5 sm:h-28 sm:w-52">
      <Image
        src={`/clients/${slug}.png`}
        alt={name}
        width={200}
        height={90}
        className="max-h-14 w-auto object-contain opacity-80 grayscale transition-opacity duration-300 hover:opacity-100 sm:max-h-16"
      />
    </div>
  );
}

/** Static grid used on the Clients page. */
export function ClientsGrid() {
  return (
    <ul className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-6">
      {clients.map((c) => (
        <li key={c.slug} className="grid aspect-[4/3] place-items-center bg-white p-6 transition-colors hover:bg-fog">
          <Image
            src={`/clients/${c.slug}.png`}
            alt={c.name}
            width={220}
            height={110}
            className="max-h-16 w-auto object-contain opacity-85 grayscale transition-opacity duration-300 hover:opacity-100 sm:max-h-20"
          />
        </li>
      ))}
    </ul>
  );
}
