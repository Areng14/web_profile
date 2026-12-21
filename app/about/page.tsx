import { Metadata } from "next";
import Link from "next/link";
import ImageSlider from "../components/ImageSlider";

const images: string[] = [
  "/misc/mainslide/img5.webp",
  "/misc/mainslide/img6.webp",
  "/misc/mainslide/img7.webp",
  "/misc/mainslide/img8.webp",
];

export const generateMetadata = async (): Promise<Metadata> => {
  return {
    title: "About",
    description: "Who I am and what I make",
  };
};

export default function About() {
  return (
    <div className="min-h-screen">
      {/* Hero with slider - same padding as home */}
      <section className="relative flex h-screen min-h-[500px] w-full flex-col justify-end">
        <ImageSlider imgs={images} />
        <div className="relative z-10 mx-auto w-full max-w-[1600px] px-8 pb-40 pt-28 sm:px-12 sm:pb-44 sm:pt-32 lg:px-20 lg:pb-52 lg:pt-40 pointer-events-none">
          <div className="max-w-2xl pointer-events-auto">
            <p className="mb-2 text-sm font-medium uppercase tracking-widest text-accent/90">
              Hi, I&apos;m Areng
            </p>
            <h1 className="mb-3 text-4xl font-bold leading-tight text-white drop-shadow-lg sm:text-5xl md:text-6xl">
              About
            </h1>
            <p className="max-w-lg text-base leading-relaxed text-slate-300 drop-shadow sm:text-lg">
              tl;dr I make programs in my free time. Sometimes they&apos;re even useful.
            </p>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="border-t border-slate-800/80 bg-slate-950/50 py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-[1600px] px-6 sm:px-8 lg:px-10">
          <div className="mx-auto max-w-3xl space-y-14">
            <div>
              <h2 className="mb-6 text-2xl font-bold text-white sm:text-3xl">
                What I do
              </h2>
              <div className="space-y-4 text-slate-300 leading-relaxed">
                <p>
                  I make tools, games and apps, mostly for people I already hang
                  around with. BrowserQuiz is a quiz app that my school ran its AP
                  CS midterms on. BeePEE is an editor for making your own Portal 2
                  items, and BeeBOT is the Discord bot that catches scammers in its
                  server and sorts its crash reports.
                </p>
                <p>
                  If I make something, there&apos;s usually a reason. Paper CS exams
                  didn&apos;t feel right, so I made BrowserQuiz. The rest is me
                  messing around, like an image format made only of spaces and
                  tabs.
                </p>
                <p>
                  I like it when the hard part is hidden. In BeePEE you press one
                  button, and behind it Java, Python and Valve&apos;s own compiler
                  build you a game model. My train game has a real interlocking,
                  so it won&apos;t let you set a route into another train&apos;s way.
                </p>
                <p>
                  I mostly write Python and JavaScript/TypeScript, plus some Java,
                  Go, C++ and C#. It&apos;s all in the{" "}
                  <Link href="/#projects" className="text-accent underline-offset-2 hover:underline">
                    projects section
                  </Link>
                  .
                </p>
              </div>
            </div>

            <div>
              <h2 className="mb-6 text-2xl font-bold text-white sm:text-3xl">
                Want to make something?
              </h2>
              <p className="text-slate-300 leading-relaxed">
                If you&apos;ve got something cool, hit me up, especially if it&apos;s
                close to what I already make: desktop tools, web apps, Discord
                bots or game stuff. I might pass if I&apos;m busy. You can find me on
                the{" "}
                <Link href="/contact" className="text-accent underline-offset-2 hover:underline">
                  contact page
                </Link>
                .
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
