"use client";

import { useState } from "react";
import Image from "next/image";
import { ChevronDown, ChevronUp } from "lucide-react";

const speakersData = [
  {
    name: "Pawan Kumar",
    role: "Managing Editor & Host, Talk It Out",
    image: "/hosts/pawan kumar.jpg",
    intro: [
      "PAWAN KUMAR is a veteran financial journalist and policy specialist with nearly three decades of experience in navigating India's economy, politics and the corporate landscape.",
      "Over the course of his career, he has earned a reputation for sharp analysis, credible reporting, and deep policy insight, making him a trusted voice in the national discourse.",
      "As managing editor at Dialogus and host of Talk It Out, Pawan brings together leaders, experts and changemakers to deliver thought-provoking conversations on policy, governance and the forces shaping India's future.",
    ],
  },
  {
    name: "Vishal Dahiya",
    role: "Anchor, World View",
    image: "/hosts/Vishal Dahia.jpg",
    intro: [
      "VISHAL DAHIYA is a noted journalist and strategic communicator with a distinguished career in news analysis and public discourse.",
      "With years of experience across TV and digital platforms, he is known for his in-depth understanding of global affairs, sharp interviewing skills, and balanced perspective on complex issues.",
      "Vishal currently anchors World View on Dialogus, where he breaks down global trends, geopolitical shifts, and key international debates with deep insight and precision.",
    ],
  },
  {
    name: "Sonia Singh",
    role: "Host & Media Producer",
    image: "/hosts/Sonia Singh.jpg",
    intro: [
      "Sonia blends creativity with sharp analysis in her approach to storytelling.",
      "At Dialogus, she curates conversations that spark curiosity and innovation.",
      "Her background in media production brings depth to every episode.",
    ],
  },
  {
    name: "Sweta Ranjan",
    role: "Anchor, Clear Cut & Bits & Pieces",
    image: "/hosts/Sweta.jpg",
    intro: [
      "SWETA RANJAN is a seasoned journalist with over 18 years of excellence across electronic and print media.",
      "Renowned for her credible reporting, incisive analysis, and sharp news instincts, she transforms complex stories into clear, compelling narratives.",
      "A trusted voice in journalism, Sweta now anchors Clear Cut and Bits & Pieces on Dialogus, where her trademark depth and clarity continue to engage and enlighten audiences.",
    ],
  },
  {
    name: "Preeta",
    role: "Political & Policy Commentator",
    image: "/hosts/preeta_new.png",
    intro: [
      "PREETA is an accomplished journalist and thought leader with extensive experience in political and social commentary.",
      "Known for her incisive questioning and balanced approach, she navigates sensitive topics with grace and professionalism.",
      "Her expertise in governance and public policy makes her a valuable voice in Dialogus's mission to foster informed public discourse.",
    ],
  },
  {
    name: "Sunetra Chakraborty",
    role: "Host, Prawah",
    image: "/hosts/SUNETRA.png",
    intro: [
      "SUNETRA CHAKRABORTY is a Content Creator who covers spiritual and religious topics, practices, and perspectives with the aim of fostering understanding and promoting dialogue.",
      "Currently, she hosts the Prawah show on our Dialogus channel, blending spirituality with the modern world.",
      "Her unique approach to spiritual content makes complex religious concepts accessible and relevant to contemporary audiences.",
    ],
  },
  {
    name: "Neeta Butalia",
    role: "Broadcast Journalist & Contributor",
    image: "/hosts/Neeta Butalia.jpg",
    intro: [
      "NEETA BUTALIA is a seasoned media professional with extensive experience in broadcast journalism and content creation.",
      "Known for her insightful analysis and engaging presentation style, she brings depth and clarity to complex topics.",
      "At Dialogus, Neeta contributes her expertise to create compelling narratives that resonate with diverse audiences across different platforms.",
    ],
  },
  {
    name: "Nishmanya Bahadur",
    role: "Automotive Journalist & Host, Gearhead",
    image: "/hosts/nishmanya_new.JPG",
    intro: [
      "NISHMANYA BAHADUR is an avid automobile enthusiast with a deep love and passion for anything on 4 wheels! (and occasionally for 2 wheeler too).",
      "He has a background in mainstream automotive journalism, with around half a decade of experience in print and news writing.",
      "He now makes independent, enthusiast centric car content on YouTube, bringing his automotive expertise to Dialogus audiences.",
    ],
  },
];

const SpeakerCard = ({
  name,
  role,
  image,
  intro,
  priority = false,
}: (typeof speakersData)[0] & { priority?: boolean }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <article className="card-base flex flex-col overflow-hidden group">
      <div className="relative aspect-[3/4] bg-zinc-100 overflow-hidden">
        <Image
          src={image}
          alt={name}
          width={450}
          height={600}
          priority={priority}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
        />

        {/* Bio Drawer Overlay (click/tap & keyboard accessible, no hover trap) */}
        {isOpen && (
          <div className="absolute inset-0 bg-white/96 backdrop-blur-md p-5 overflow-y-auto flex flex-col z-10 border-b border-zinc-200">
            <div className="my-auto text-left">
              <h3 className="font-bold text-lg text-fuchsia-700 mb-1">{name}</h3>
              <p className="text-xs font-medium text-zinc-500 mb-3">{role}</p>
              <div className="space-y-2.5">
                {intro.map((line, index) => (
                  <p
                    key={index}
                    className="leading-relaxed text-zinc-700 text-xs sm:text-sm"
                  >
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      <div className="p-4 sm:p-5 flex flex-col flex-grow justify-between gap-3">
        <div>
          <h2 className="font-bold text-lg text-zinc-900">{name}</h2>
          <p className="text-xs text-zinc-600 mt-0.5">{role}</p>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          className="inline-flex items-center justify-center gap-1.5 w-full min-h-[40px] px-3 py-2 rounded-lg border border-zinc-200 bg-zinc-50 hover:bg-fuchsia-50 hover:border-fuchsia-300 text-zinc-800 hover:text-fuchsia-700 text-xs font-semibold transition-colors cursor-pointer"
        >
          <span>{isOpen ? "Hide Bio" : "Read Bio"}</span>
          {isOpen ? (
            <ChevronUp size={15} aria-hidden="true" />
          ) : (
            <ChevronDown size={15} aria-hidden="true" />
          )}
        </button>
      </div>
    </article>
  );
};

const Speakers = () => {
  return (
    <section id="speakers" className="py-16 md:py-24">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-2xl mx-auto mb-14">
          <span className="inline-block text-xs font-bold uppercase tracking-[0.2em] text-fuchsia-700 mb-2">
            Our Team
          </span>
          <h1 className="section-title text-3xl sm:text-4xl md:text-5xl mb-4 font-bold text-zinc-900">
            Voices Behind Dialogus
          </h1>
          <p className="text-zinc-600 text-base sm:text-lg leading-relaxed">
            From hard-hitting conversations to thought-provoking discussions,
            our hosts bring intelligence, insight and range to every production.
          </p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 md:gap-8">
          {speakersData.map((speaker, index) => (
            <SpeakerCard key={speaker.name} {...speaker} priority={index < 2} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Speakers;
