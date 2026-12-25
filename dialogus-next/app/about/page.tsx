import React from "react";
import Image from "next/image";

export default function AboutPage() {
  return (
    <main className="pt-24">
      <section id="about" className="py-16 md:py-24 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            {/* Left column: Editorial Brand Showcase */}
            <div className="relative hidden lg:flex justify-center items-center">
              <div className="absolute w-80 h-80 bg-fuchsia-400/20 rounded-full blur-3xl" />
              <div className="absolute w-64 h-64 bg-[#3eb2e3]/20 rounded-full blur-3xl bottom-0 right-4" />
              <div className="card-base relative w-full max-w-md p-10 flex flex-col items-center text-center bg-white/90">
                <Image
                  src="/logo3.jpg"
                  alt="Dialogus Brand Mark"
                  width={320}
                  height={108}
                  className="w-56 h-auto rounded-lg mb-6"
                />
                <p className="text-xs font-bold uppercase tracking-[0.25em] text-fuchsia-700 mb-3">
                  Debate · Discuss · Decide
                </p>
                <p className="text-sm text-zinc-600 leading-relaxed">
                  Independent, data-driven journalism and long-form conversations
                  for readers and viewers seeking clarity beyond the noise.
                </p>
              </div>
            </div>

            {/* Right column: Content */}
            <div>
              <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-700 mb-2">
                About Dialogus
              </span>
              <h1 className="section-title text-3xl sm:text-4xl md:text-5xl mb-4">
                Clarity in a World of Noise
              </h1>
              <p className="text-base sm:text-lg text-zinc-600 leading-relaxed mb-8">
                In an era where information is everywhere but clarity is rare,
                Dialogus stands apart. Our mission is to cut through the noise
                and deliver insights that truly matter.
              </p>

              <div className="grid sm:grid-cols-3 gap-4 sm:gap-6 my-10 text-center">
                <div className="card-base p-5">
                  <h2 className="font-bold text-zinc-900 text-lg">Debate</h2>
                  <p className="text-zinc-600 text-sm mt-1">
                    Challenge assumptions with data-driven analysis.
                  </p>
                </div>
                <div className="card-base p-5">
                  <h2 className="font-bold text-zinc-900 text-lg">Discuss</h2>
                  <p className="text-zinc-600 text-sm mt-1">
                    Engage with diverse perspectives from domain experts.
                  </p>
                </div>
                <div className="card-base p-5">
                  <h2 className="font-bold text-zinc-900 text-lg">Decide</h2>
                  <p className="text-zinc-600 text-sm mt-1">
                    Form your own informed opinions with confidence.
                  </p>
                </div>
              </div>

              <div className="text-zinc-700 space-y-4 text-base leading-relaxed">
                <p>
                  At Dialogus, we cover a broad spectrum of subjects: politics,
                  policy, economics, law, culture, and the disruptive trends
                  shaping our future. Our commitment is to go beyond
                  surface-level reporting, giving you the context you need.
                </p>
                <p>
                  Our platform bridges generations, fostering dialogue, not
                  division. With a foundation built on expertise and
                  cutting-edge digital storytelling, Dialogus is more than a
                  channel—it&apos;s a movement toward smarter conversations.
                </p>
              </div>

              <div className="mt-10 pt-8 border-t border-zinc-200 text-center sm:text-left">
                <p className="text-lg text-zinc-800 mb-3">
                  In a world of fleeting trends, Dialogus offers something rare:{" "}
                  <strong className="text-zinc-900">substance.</strong>
                </p>
                <p className="text-sm sm:text-base font-bold tracking-[0.2em] text-fuchsia-700">
                  WATCH | JOIN | SUBSCRIBE | ENGAGE
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
