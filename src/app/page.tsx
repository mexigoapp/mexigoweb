const APP_STORE_URL =
  "https://apps.apple.com/us/app/mexigo-travel/id6790981672";

const features = [
  "Destinations",
  "Activities",
  "Attractions",
  "Events",
  "Golf",
  "Restaurants",
  "Markets",
  "Experiences",
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col items-center justify-center bg-zinc-50 dark:bg-black">
      <div className="flex w-full max-w-3xl flex-1 flex-col items-center justify-center gap-10 px-6 py-24 text-center">
        <h1 className="text-4xl font-bold tracking-tight text-fire-brick sm:text-5xl">
          MexiGo
        </h1>

        <p className="max-w-xl text-lg leading-8 text-zinc-600 dark:text-zinc-400">
          Your guide to Mexico — destinations, activities, attractions,
          events, golf, restaurants, and more, all in one iOS app.
        </p>

        <ul className="flex flex-wrap justify-center gap-3 text-sm font-medium text-zinc-600 dark:text-zinc-400">
          {features.map((feature) => (
            <li
              key={feature}
              className="rounded-full border border-zinc-200 px-4 py-1.5 dark:border-zinc-800"
            >
              {feature}
            </li>
          ))}
        </ul>

        <a
          href={APP_STORE_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="rounded-full bg-fire-brick px-8 py-3 text-base font-semibold text-white transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-fire-brick"
        >
          Download on the App Store
        </a>
      </div>
    </div>
  );
}
