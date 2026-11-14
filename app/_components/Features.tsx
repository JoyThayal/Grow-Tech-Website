import Feature1 from "@/app/_components/features-section/features-1";

export default function FeaturesSection() {
  return (
    <section className="w-full min-h-screen flex flex-col items-center justify-center gap-10 py-16 lg:py-20 px-5 md:px-8 lg:px-15">
      {/* Editorial Header */}
      <div className="text-center space-y-3">
        <span className="golden-tag">Why Grow Tech</span>

        <div>
          <h2 className="cabinet text-2xl lg:text-4xl flex flex-col gradient-text">
            Smart Digital Engineering <br />
            Built Around Your Growth
          </h2>
        </div>
      </div>

      <div className="w-full h-auto grid grid-cols-1 lg:grid-cols-2 gap-5">
        {/* Left Column */}
        <div className="flex flex-col gap-5">
          {/* Card 1: স্পিড ও কোড কোয়ালিটি */}
          <Feature1 />

          {/* Card 2: ফাউন্ডার-লেড সরাসরি যোগাযোগ ও ৪টি পিলার */}
          <div className="bg-[#ffffff08] border border-[#ffffff14] p-6 lg:p-10 space-y-6 rounded-2xl text-center lg:text-left">
            <h3 className="cabinet text-xl lg:text-2xl gradient-text">
              Direct Founder-Led Development
            </h3>

            <p className="garet text-gray-400">
              No pushy sales reps or confusing middle-managers. You talk
              directly with the creators building your digital platforms, giving
              you faster updates, transparent pricing, and zero
              miscommunication.
            </p>

            {/* ৪টি কোর সার্ভিসের ক্লিয়ার ভ্যালু ব্যাজ (উপরে ২টো, নিচে ২টো) */}
            <div className="grid grid-cols-2 gap-3 pt-2">
              <span className="bg-[#ffffff0a] border border-[#ffffff1a] py-3 px-4 rounded-xl text-center text-xs sm:text-sm font-medium text-cyan-300">
                Fast Web
              </span>

              <span className="bg-[#ffffff0a] border border-[#ffffff1a] py-3 px-4 rounded-xl text-center text-xs sm:text-sm font-medium text-white">
                Fluid Apps
              </span>

              <span className="bg-[#ffffff0a] border border-[#ffffff1a] py-3 px-4 rounded-xl text-center text-xs sm:text-sm font-medium text-[#c9a86a]">
                3D Games
              </span>

              <span className="bg-[#ffffff0a] border border-[#ffffff1a] py-3 px-4 rounded-xl text-center text-xs sm:text-sm font-medium text-indigo-300">
                Smart Growth
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: লং-টার্ম সাপোর্ট ও স্কেলিং */}
        <div className="bg-[#ffffff08] border border-[#ffffff14] rounded-2xl p-6 lg:p-10 flex flex-col justify-between min-h-auto lg:min-h-100 gap-6">
          <span className="bg-[#ffffff0a] border border-[#ffffff1a] px-3 py-2 lg:px-4 rounded-full text-center w-fit text-xs font-mono text-cyan-300">
            ⌘ + S
          </span>

          <div className="space-y-3">
            <h3 className="cabinet text-xl lg:text-2xl gradient-text">
              Built to Scale Your Business
            </h3>

            <p className="garet text-gray-400 leading-relaxed">
              We don&apos;t just launch your project and disappear. From setting
              up reliable databases and bulletproof security to supporting your
              daily marketing traffic, our solutions are engineered to handle
              10x growth smoothly.
            </p>
          </div>

          {/* 🎥 হালকা হরাইজন্টাল ফ্রেম (4:3) */}
          <div className="relative w-full aspect-4/3 rounded-2xl overflow-hidden border border-white/10 bg-[#040812] shadow-xl flex items-center justify-center">
            <video
              autoPlay
              loop
              muted
              playsInline
              /* object-cover দিলে ফ্রেম ভরে থাকবে, আর object-contain দিলে ভিডিওর কিছু না কেটে সেন্টারে থাকবে */
              className="w-full h-full object-cover rounded-2xl"
            >
              <source src="/videos/features.mp4" type="video/mp4" />
            </video>

            {/* বটম শ্যাডো যাতে কার্ডের রঙের সাথে স্মুথলি ব্লেন্ড হয় */}
            <div className="absolute inset-0 bg-linear-to-t from-[#070e1c]/50 via-transparent to-transparent pointer-events-none" />
          </div>
        </div>
      </div>
    </section>
  );
}
