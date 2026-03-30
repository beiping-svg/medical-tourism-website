import Link from "next/link"
import { MapPin, ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { cities } from "@/lib/hospitals-data"

export default function HospitalsIndexPage() {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16 lg:pt-20">
        {/* Page Hero */}
        <section className="py-16 lg:py-20 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <h1 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
                医院列表
              </h1>
              <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
                选择城市，探索中国顶级三甲医院
              </p>
            </div>
          </div>
        </section>

        {/* Cities Grid */}
        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {cities.map((city) => (
                <Link
                  key={city.slug}
                  href={`/hospitals/${city.slug}`}
                  className="group flex items-center justify-between bg-secondary/50 rounded-2xl p-8 hover:bg-primary hover:shadow-xl transition-all duration-300"
                >
                  <div className="flex items-center gap-5">
                    <div className="w-14 h-14 bg-primary/10 group-hover:bg-white/20 rounded-full flex items-center justify-center transition-colors">
                      <MapPin className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                    </div>
                    <div>
                      <h2 className="text-xl font-bold text-foreground group-hover:text-white transition-colors">
                        {city.name}
                      </h2>
                      <p className="text-sm text-muted-foreground group-hover:text-white/80 transition-colors">
                        {city.description}
                      </p>
                      <span className="text-xs bg-primary/10 group-hover:bg-white/20 text-primary group-hover:text-white px-3 py-1 rounded-full inline-block mt-2 transition-colors">
                        {city.hospitalCount}+ 医院
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-5 h-5 text-muted-foreground group-hover:text-white transition-colors shrink-0" />
                </Link>
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
