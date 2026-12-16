import Image from "next/image";
import AppStoreBadge from "@/components/AppStoreBadge";
import PhoneScreenshot from "@/components/PhoneScreenshot";
import { destinations } from "@/data/site";

// Counts match the App Store description; update both together.
const stats = [
  { value: "8", label: "destinations" },
  { value: "260+", label: "restaurants" },
  { value: "23", label: "Pueblos Mágicos" },
  { value: "Monthly", label: "new events" },
];

const highlights = [
  {
    eyebrow: "Destinations",
    title: "Eight destinations, one app",
    body: "Every guide opens with an overview of the destination, then takes you straight to the places worth your time: restaurants, beaches, markets, attractions, activities and golf.",
    screenshot: "/screenshots/premier-destinations.jpg",
    alt: "MexiGo's Premier Destinations screen showing Cabo San Lucas and Cancún",
    accent: "text-steel-blue",
  },
  {
    eyebrow: "Where to eat",
    title: "Know where to eat before you land",
    body: "More than 260 restaurants, from taquerías and mariscos spots to fine dining, cafés, bakeries, bars and nightlife. Filter by cuisine, get directions in Apple Maps, and save your favorites.",
    screenshot: "/screenshots/restaurants.jpg",
    alt: "MexiGo's restaurant list for Cabo San Lucas with cuisine filters",
    accent: "text-pumpkin",
  },
  {
    eyebrow: "Festivals and events",
    title: "Never miss a fiesta",
    body: "A calendar of festivals and events across Mexico, from Día de Muertos and Carnaval to food and music festivals. New events arrive every month without an app update.",
    screenshot: "/screenshots/events.jpg",
    alt: "MexiGo's Mexican Events screen with a calendar and this month's events",
    accent: "text-forest-green",
  },
  {
    eyebrow: "Markets and culture",
    title: "Shop like a local",
    body: "Mercados, tianguis and craft markets with opening days and hours, what to buy, and how to get there. Plus cultural experiences and 23 Pueblos Mágicos across the country.",
    screenshot: "/screenshots/market-detail.jpg",
    alt: "MexiGo's detail page for Mercado Ignacio Ramírez in San Miguel de Allende",
    accent: "text-mulberry",
  },
];

const gallery = [
  { src: "/screenshots/home.jpg", caption: "Home" },
  { src: "/screenshots/destinations.jpg", caption: "Destinations" },
  { src: "/screenshots/cabo-guide.jpg", caption: "Destination guides" },
  { src: "/screenshots/explore.jpg", caption: "Experiences" },
  { src: "/screenshots/markets.jpg", caption: "Mercados" },
  { src: "/screenshots/events.jpg", caption: "Events" },
];

const features = [
  { name: "Restaurants", detail: "Taquerías to fine dining, bars and cafés" },
  { name: "Beaches", detail: "The best stretches of sand at each stop" },
  { name: "Markets", detail: "Mercados, tianguis and local crafts" },
  { name: "Attractions", detail: "Landmarks, museums and natural wonders" },
  { name: "Activities", detail: "Tours, adventures and things to do" },
  { name: "Golf", detail: "Courses in Mexico's top golf destinations" },
  { name: "Events", detail: "Festivals and fiestas, updated monthly" },
  { name: "Pueblos Mágicos", detail: "23 towns known for history and beauty" },
  { name: "Currency converter", detail: "Convert pesos in a tap" },
  { name: "Emergency map", detail: "Nearby hospitals, police and embassies" },
];

const featureColors = [
  "bg-fire-brick",
  "bg-steel-blue",
  "bg-pumpkin",
  "bg-forest-green",
  "bg-mulberry",
];

export default function Home() {
  return (
    <div className="flex flex-1 flex-col">
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-b from-orange-50 via-white to-white dark:from-zinc-900 dark:via-black dark:to-black">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-6 pt-16 pb-20 md:grid-cols-2 md:pt-24">
          <div className="flex flex-col items-center text-center md:items-start md:text-left">
            <Image
              src="/app-icon.png"
              alt=""
              width={80}
              height={80}
              className="rounded-[1.25rem] shadow-lg ring-1 ring-zinc-900/5"
            />
            <p className="mt-6 text-sm font-semibold tracking-widest text-fire-brick uppercase">
              MexiGo Travel for iPhone
            </p>
            <h1 className="mt-3 text-4xl font-bold tracking-tight text-zinc-900 sm:text-5xl dark:text-white">
              Your guide to the best of Mexico
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-8 text-zinc-600 dark:text-zinc-400">
              Hand-picked restaurants, beaches, festivals and Pueblos Mágicos
              across eight destinations. No account, no ads, and nothing to
              set up.
            </p>
            <div className="mt-8">
              <AppStoreBadge className="h-14 w-auto" />
            </div>
            <p className="mt-4 text-sm text-zinc-500 dark:text-zinc-500">
              Free to download. Premium is a one-time purchase, never a
              subscription.
            </p>
          </div>

          <div className="relative mx-auto flex w-full max-w-sm justify-center md:max-w-none">
            <div
              aria-hidden
              className="absolute top-1/2 left-1/2 h-80 w-80 -translate-x-1/2 -translate-y-1/2 rounded-full bg-princeton-orange/25 blur-3xl"
            />
            <PhoneScreenshot
              src="/screenshots/events.jpg"
              alt=""
              className="absolute top-12 left-1/2 hidden w-56 translate-x-6 rotate-6 opacity-95 lg:block"
              sizes="224px"
            />
            <PhoneScreenshot
              src="/screenshots/home.jpg"
              alt="The MexiGo home screen welcoming you to Mexico, with featured destinations"
              className="relative w-64 lg:-translate-x-16 lg:-rotate-3"
              sizes="256px"
              eager
            />
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-y border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <dl className="mx-auto grid w-full max-w-6xl grid-cols-2 gap-8 px-6 py-10 text-center md:grid-cols-4">
          {stats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse">
              <dt className="mt-1 text-sm font-medium text-zinc-600 dark:text-zinc-400">
                {stat.label}
              </dt>
              <dd className="text-3xl font-bold text-fire-brick">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Highlights */}
      <section className="bg-zinc-50 dark:bg-black">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-24 px-6 py-24">
          {highlights.map((item, i) => (
            <div
              key={item.title}
              className="grid items-center gap-12 md:grid-cols-2"
            >
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <p
                  className={`text-sm font-semibold tracking-widest uppercase ${item.accent}`}
                >
                  {item.eyebrow}
                </p>
                <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
                  {item.title}
                </h2>
                <p className="mt-5 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
                  {item.body}
                </p>
                {i === 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2">
                    {destinations.map((name) => (
                      <li
                        key={name}
                        className="rounded-full border border-zinc-200 bg-white px-3 py-1 text-sm font-medium text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300"
                      >
                        {name}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <div className="flex justify-center">
                <PhoneScreenshot
                  src={item.screenshot}
                  alt={item.alt}
                  className="w-64"
                  sizes="256px"
                />
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-white dark:bg-zinc-950">
        <div className="mx-auto w-full max-w-6xl px-6 pt-24">
          <h2 className="text-center text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Take a look inside
          </h2>
        </div>
        <ul className="mx-auto flex w-full max-w-6xl snap-x snap-mandatory gap-6 overflow-x-auto px-6 pt-12 pb-24">
          {gallery.map((shot) => (
            <li key={shot.src} className="shrink-0 snap-center">
              <PhoneScreenshot
                src={shot.src}
                alt={`MexiGo ${shot.caption} screen`}
                className="w-52"
                sizes="208px"
              />
              <p className="mt-4 text-center text-sm font-medium text-zinc-600 dark:text-zinc-400">
                {shot.caption}
              </p>
            </li>
          ))}
        </ul>
      </section>

      {/* Feature grid */}
      <section className="bg-zinc-50 dark:bg-black">
        <div className="mx-auto w-full max-w-6xl px-6 py-24">
          <h2 className="text-center text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Everything you need for the trip
          </h2>
          <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {features.map((feature, i) => (
              <li
                key={feature.name}
                className="rounded-2xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-900"
              >
                <span
                  aria-hidden
                  className={`block h-1.5 w-8 rounded-full ${featureColors[i % featureColors.length]}`}
                />
                <h3 className="mt-4 font-semibold text-zinc-900 dark:text-white">
                  {feature.name}
                </h3>
                <p className="mt-1 text-sm leading-6 text-zinc-600 dark:text-zinc-400">
                  {feature.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Pricing */}
      <section className="bg-white dark:bg-zinc-950">
        <div className="mx-auto w-full max-w-3xl px-6 py-24 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-zinc-900 dark:text-white">
            Free to explore, one purchase to unlock
          </h2>
          <p className="mt-5 text-lg leading-8 text-zinc-600 dark:text-zinc-400">
            Every destination is free to preview, with its top restaurants,
            attractions and activities, all of its beaches and markets, and
            this month&apos;s events. MexiGo Premium is a single one-time
            purchase that unlocks the full guides to every destination, every
            upcoming event and every Pueblo Mágico. No subscription, and
            Family Sharing is supported.
          </p>
        </div>
      </section>

      {/* Final call to action */}
      <section className="bg-fire-brick">
        <div className="mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6 py-20 text-center">
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            ¡Vámonos! Plan your trip today.
          </h2>
          <p className="max-w-xl text-lg text-white/85">
            Download MexiGo and carry a hand-picked guide to Mexico in your
            pocket.
          </p>
          <AppStoreBadge className="h-14 w-auto" />
        </div>
      </section>
    </div>
  );
}
