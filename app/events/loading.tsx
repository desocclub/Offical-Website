import Navbar from '@/components/navigation/Navbar';
import Footer from '@/components/navigation/Footer';

export default function EventsLoading() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <section className="relative py-24 px-4 sm:px-6 lg:px-8 bg-black overflow-hidden border-b border-white/10">
        <div className="relative z-10 max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <div className="mx-auto h-10 w-64 bg-white/10 animate-pulse" />
            <div className="mx-auto mt-4 h-4 w-80 max-w-full bg-white/5 animate-pulse" />
          </div>

          <div className="flex items-center gap-3 mb-8 pb-3 border-b border-dashed border-white/20">
            <span className="w-2 h-2 bg-neutral-700" />
            <div className="h-5 w-48 bg-white/10 animate-pulse" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="bg-[#0a0a0a] border border-white/15"
              >
                <div className="aspect-video w-full bg-neutral-900 border-b border-white/10 animate-pulse" />
                <div className="p-5 sm:p-6 space-y-3">
                  <div className="h-6 w-3/4 bg-white/10 animate-pulse" />
                  <div className="h-3 w-1/3 bg-white/5 animate-pulse" />
                  <div className="space-y-2 pt-1">
                    <div className="h-3.5 w-full bg-white/5 animate-pulse" />
                    <div className="h-3.5 w-5/6 bg-white/5 animate-pulse" />
                  </div>
                  <div className="pt-2">
                    <div className="h-9 w-36 border border-white/15 bg-white/5 animate-pulse" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
