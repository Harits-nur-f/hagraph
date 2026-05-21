export default function HagraphLandingPage() {
  return (
    <div className="min-h-screen bg-black text-white font-sans">
      {/* Navbar */}
      <header className="w-full border-b border-yellow-700/20 backdrop-blur-sm sticky top-0 z-50 bg-black/80">
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          <h1 className="text-2xl md:text-3xl font-bold tracking-wide text-yellow-500">
            Hagraph
          </h1>

          <a
            href="https://wa.me/6281211907296"
            target="_blank"
            className="bg-yellow-500 text-black px-5 py-2 rounded-2xl font-semibold hover:scale-105 transition-all duration-300"
          >
            Contact
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-6 py-24 grid md:grid-cols-2 gap-12 items-center">
        <div>
          <p className="uppercase tracking-[0.3em] text-yellow-500 text-sm mb-4">
            Jasa Desain & Video Kreatif
          </p>

          <h2 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            Solusi
            <span className="text-yellow-500"> Visual </span>
            Modern Kreatif
          </h2>

          <p className="text-gray-300 text-lg leading-relaxed mb-8 max-w-xl">
            Hagraph menyediakan jasa desain modern dan video cinematic untuk brand, bisnis, produk, serta kebutuhan konten media sosial dengan tampilan minimalis dan profesional.
          </p>

          <div className="flex flex-wrap gap-4">
            <a
              href="https://wa.me/6281211907296"
              target="_blank"
              className="bg-yellow-500 text-black px-7 py-4 rounded-2xl font-semibold hover:scale-105 transition-all duration-300"
            >
              Order Sekarang!
            </a>

            <a
              href="#services"
              className="border border-yellow-500 text-yellow-500 px-7 py-4 rounded-2xl font-semibold hover:bg-yellow-500 hover:text-black transition-all duration-300"
            >
              Lihat Layanan
            </a>
          </div>
        </div>

        {/* Hero Image */}
        <div className="relative">
          <div className="absolute inset-0 bg-yellow-500/10 blur-3xl rounded-full"></div>

          <img
            src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=1200&auto=format&fit=crop"
            alt="Hagraph Hero"
            className="relative rounded-3xl shadow-2xl border border-yellow-500/20 object-cover h-[500px] w-full"
          />
        </div>
      </section>

      {/* Services */}
      <section
        id="services"
        className="max-w-7xl mx-auto px-6 py-20"
      >
        <div className="text-center mb-14">
          <p className="text-yellow-500 uppercase tracking-[0.3em] text-sm mb-3">
            Our Services
          </p>

          <h3 className="text-4xl md:text-5xl font-bold">
            What We Offer
          </h3>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {/* Design Package */}
          <div className="bg-zinc-900 border border-yellow-500/20 rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-300 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1200&auto=format&fit=crop"
              alt="Design Service"
              className="w-full h-72 object-cover"
            />

            <div className="p-8">
              <h4 className="text-3xl font-bold mb-4 text-yellow-500">
                Design
              </h4>

              <p className="text-gray-300 leading-relaxed mb-6">
                Sosial media desain, branding, posters, banners, thumbnails, product visuals,
                and konten promosi yang modern.
              </p>

              <ul className="space-y-3 text-gray-200 mb-8">
                <li>• Social Media Design</li>
                <li>• Poster & Banner</li>
                <li>• Branding Visual</li>
                <li>• Product Design</li>
              </ul>

              <a
                href="https://wa.me/6281211907296"
                target="_blank"
                className="inline-block bg-yellow-500 text-black px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300"
              >
                Order Desain
              </a>
            </div>
          </div>

          {/* Video Package */}
          <div className="bg-zinc-900 border border-yellow-500/20 rounded-3xl overflow-hidden hover:-translate-y-2 transition-all duration-300 shadow-xl">
            <img
              src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?q=80&w=1200&auto=format&fit=crop"
              alt="Video Service"
              className="w-full h-72 object-cover"
            />

            <div className="p-8">
              <h4 className="text-3xl font-bold mb-4 text-yellow-500">
                Video
              </h4>

              <p className="text-gray-300 leading-relaxed mb-6">
                Cinematic editing, promotional videos, reels, product showcase,
                company profile, and creative visual storytelling.
              </p>

              <ul className="space-y-3 text-gray-200 mb-8">
                <li>• Short Video Editing</li>
                <li>• Product Promotion</li>
                <li>• Reels & TikTok</li>
                <li>• Cinematic Content</li>
              </ul>

              <a
                href="https://wa.me/6281211907296"
                target="_blank"
                className="inline-block bg-yellow-500 text-black px-6 py-3 rounded-2xl font-semibold hover:scale-105 transition-all duration-300"
              >
                Order Video
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="max-w-7xl mx-auto px-6 py-20">
        <div className="text-center mb-14">
          <p className="text-yellow-500 uppercase tracking-[0.3em] text-sm mb-3">
            Portfolio
          </p>

          <h3 className="text-4xl md:text-5xl font-bold">
            Portfolio Kami
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <img
            src="https://images.unsplash.com/photo-1545239351-1141bd82e8a6?q=80&w=1200&auto=format&fit=crop"
            alt="Portfolio 1"
            className="rounded-3xl object-cover h-80 w-full border border-yellow-500/20"
          />

          <img
            src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1200&auto=format&fit=crop"
            alt="Portfolio 2"
            className="rounded-3xl object-cover h-80 w-full border border-yellow-500/20"
          />

          <img
            src="https://images.unsplash.com/photo-1496171367470-9ed9a91ea931?q=80&w=1200&auto=format&fit=crop"
            alt="Portfolio 3"
            className="rounded-3xl object-cover h-80 w-full border border-yellow-500/20"
          />
        </div>

        <p className="text-center text-gray-400 mt-8 text-sm">
          *Portofolio di atas adalah contoh hasil kerja kami
        </p>
      </section>

      {/* Contact */}
      <section className="px-6 py-24">
        <div className="max-w-4xl mx-auto bg-zinc-900 border border-yellow-500/20 rounded-[40px] p-10 md:p-16 text-center shadow-2xl">
          <p className="text-yellow-500 uppercase tracking-[0.3em] text-sm mb-4">
            Contact Us
          </p>

          <h3 className="text-4xl md:text-6xl font-bold mb-6">
            Ayo Tingkatkan Visual Brand Anda!
          </h3>

          <p className="text-gray-300 text-lg mb-10 max-w-2xl mx-auto">
            Siap untuk meningkatkan visual brand Anda? Hubungi kami sekarang untuk konsultasi gratis dan lihat bagaimana Hagraph dapat membantu bisnis Anda bersinar dengan desain dan video yang menakjubkan.
          </p>

          <a
            href="https://wa.me/6281211907296"
            target="_blank"
            className="inline-block bg-yellow-500 text-black text-lg px-10 py-5 rounded-2xl font-bold hover:scale-105 transition-all duration-300"
          >
            WhatsApp: 0812-1190-7296
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-yellow-500/10 py-8 px-6 text-center text-gray-500">
        © 2026 Hagraph. All rights reserved.
      </footer>
    </div>
  );
}
