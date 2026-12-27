import Navbar from '@/components/navigation/Navbar';
import Footer from '@/components/navigation/Footer';

export default function EventDetailLoading() {
  return (
    <div className="min-h-screen bg-black">
      <Navbar />

      <main className="relative overflow-hidden px-4 sm:px-6 lg:px-8 pt-24 pb-16">
        <div className="relative mx-auto max-w-6xl">
          <div className="mb-8 h-5 w-40 bg-white/10 animate-pulse" />

          <div className="overflow-hidden rounded-3xl border border-red-500/20 bg-[#0a0a0a]/95">
            <div className="grid grid-cols-1 lg:grid-cols-2">
              <div className="min-h-72 aspect-video lg:aspect-auto w-full bg-neutral-900 animate-pulse" />
              <div className="p-6 sm:p-8 lg:p-10 space-y-4">
                <div className="h-3 w-28 bg-red-500/20 animate-pulse" />
                <div className="h-9 w-3/4 bg-white/10 animate-pulse" />
                <div className="space-y-2 pt-2">
                  <div className="h-4 w-full bg-white/5 animate-pulse" />
                  <div className="h-4 w-full bg-white/5 animate-pulse" />
                  <div className="h-4 w-4/5 bg-white/5 animate-pulse" />
                </div>
                <div className="flex flex-wrap gap-3 pt-4">
                  <div className="h-9 w-36 rounded-full border border-red-500/20 bg-white/5 animate-pulse" />
                  <div className="h-9 w-40 rounded-full border border-red-500/20 bg-white/5 animate-pulse" />
                </div>
              </div>
            </div>
          </div>

          <section className="mt-10">
            <div className="h-8 w-44 bg-white/10 animate-pulse" />
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {Array.from({ length: 6 }).map((_, index) => (
                <div
                  key={index}
                  className="h-56 w-full rounded-2xl border border-red-500/15 bg-neutral-900 animate-pulse"
                />
              ))}
            </div>
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}
