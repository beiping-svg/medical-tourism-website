import Link from "next/link"
import { MapPin } from "lucide-react"

const cities = [
  { name: "北京", nameEn: "Beijing", slug: "beijing", description: "首都医疗中心", hospitals: 25 },
  { name: "上海", nameEn: "Shanghai", slug: "shanghai", description: "国际医疗枢纽", hospitals: 20 },
  { name: "广州", nameEn: "Guangzhou", slug: "guangzhou", description: "华南医疗重镇", hospitals: 15 },
  { name: "深圳", nameEn: "Shenzhen", slug: "shenzhen", description: "创新医疗城市", hospitals: 10 },
  { name: "成都", nameEn: "Chengdu", slug: "chengdu", description: "西部医疗中心", hospitals: 8 },
]

export function MedicalHubsSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            医疗枢纽城市
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            探索中国最发达城市的顶级医疗资源
          </p>
        </div>

        {/* Cities Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {cities.map((city) => (
            <Link
              key={city.slug}
              href={`/hospitals/${city.slug}`}
              className="group relative bg-secondary/50 rounded-2xl p-6 hover:bg-primary hover:shadow-xl transition-all duration-300"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-12 h-12 bg-primary/10 group-hover:bg-white/20 rounded-full flex items-center justify-center mb-4 transition-colors">
                  <MapPin className="w-6 h-6 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-foreground group-hover:text-white mb-1 transition-colors">
                  {city.name}
                </h3>
                <p className="text-sm text-muted-foreground group-hover:text-white/80 mb-3 transition-colors">
                  {city.description}
                </p>
                <span className="text-xs bg-primary/10 group-hover:bg-white/20 text-primary group-hover:text-white px-3 py-1 rounded-full transition-colors">
                  {city.hospitals}+ 医院
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  )
}
