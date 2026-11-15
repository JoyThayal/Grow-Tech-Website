import { ArrowDown, MessageSquare } from "lucide-react";
import Button from "@/components/ui/Button";

const HeroSection = () => {
  return (
    <section className="relative flex min-h-auto w-full items-center overflow-hidden px-2 sm:px-6 py-2 lg:py-10 lg:px-16">
      {/* 🌌 ডেস্কটপ ও মোবাইলের মূল ব্যাকগ্রাউন্ড ভিডিও (সবার নিচে থাকবে) */}
      <video
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
        className="absolute inset-0 -z-20 h-full w-full object-cover hidden md:block"
      >
        <source
          src="https://res.cloudinary.com/inwomltf/video/upload/q_auto,f_auto/v1790685698/luxery1.mp4"
          type="video/mp4"
        />
      </video>

      {/* Content Grid */}
      <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-center gap-6 lg:gap-16 lg:grid-cols-12 relative z-10">
        {/* Left Content */}
        <div className="lg:col-span-7 flex flex-col">
          <span className="golden-tag mb-3 sm:mb-4 hidden md:block">
            GROW TECH SERVICES
          </span>

          {/* 📱 মোবাইলে ভিডিও ফ্রেম এবং তার ওপর একদম ওভারলে হিসেবে হেডিং ও টেক্সট */}
          <div className="relative rounded-2xl overflow-hidden mb-6 lg:hidden border border-cyan-500/20 shadow-2xl aspect-video w-full flex p-6">
            <video
              autoPlay
              loop
              muted
              playsInline
              preload="auto"
              className="absolute inset-0 h-full w-full object-cover"
            >
              <source
                src="https://res.cloudinary.com/inwomltf/video/upload/q_auto,f_auto/v1790685698/luxery1.mp4"
                type="video/mp4"
              />
            </video>

            {/* ভিডিওর গায়ে ওভারলে করা হেডিং */}
            <h1 className="relative z-10 cabinet text-2xl sm:text-4xl font-extrabold leading-[1.1] tracking-tight text-white drop-shadow-md">
              <span className="gradient-text">
                Innovating <br />
                Tomorrow&apos;s <br />
                Technology, Today.
              </span>
            </h1>
          </div>

          {/* ডেস্কটপের জন্য সাধারণ হেডিং */}
          <h1 className="hidden lg:block cabinet mb-6 text-7xl font-extrabold leading-[1.05] tracking-tight">
            <span className="gradient-text">
              Innovating <br />
              Tomorrow&apos;s <br />
              Technology, Today.
            </span>
          </h1>

          <p className="garet mb-6 sm:mb-8 max-w-xl text-sm sm:text-base leading-relaxed text-slate-300 sm:text-lg">
            Transforming complex challenges into high-performance digital
            solutions with Grow Tech&apos;s expert engineering.
          </p>

          <div className="flex flex-row gap-2 sm:gap-4 items-center justify-center lg:justify-start">
            <Button
              href="#expertise"
              variant="primary"
              size="sm"
              className="flex items-center justify-center gap-1.5 py-2 px-4 text-xs sm:text-sm lg:text-base hover:border-cyan-400"
            >
              <span>Explore All Packages</span>
              <ArrowDown size={14} className="animate-bounce" />
            </Button>

            <Button
              href="/contact"
              variant="secondary"
              size="sm"
              className="flex items-center justify-center gap-1.5 py-2 px-4 text-xs sm:text-sm hover:border-cyan-400 lg:text-base"
            >
              <MessageSquare size={14} className="text-cyan-400" />
              <span>Custom Quote</span>
            </Button>
          </div>
        </div>

        {/* Right Content */}
        <div className="justify-center lg:col-span-5 lg:justify-end mt-4 lg:mt-0 hidden md:block">
          <div className="w-full max-w-md rounded-3xl border border-[#c9a86a33] bg-[#0c1533]/80 p-6 sm:p-8 backdrop-blur-xl sm:p-10 shadow-[0_20px_60px_rgba(0,0,0,0.35)]">
            <p className="garet text-xs sm:text-sm leading-6 sm:leading-7 text-slate-200 sm:text-base">
              At <span className="font-semibold text-[#c9a86a]">Grow Tech</span>
              , we don&apos;t just build software—we engineer excellence. Our
              team delivers bespoke Websites, Mobile Applications, and Immersive
              Games designed to scale your vision.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
