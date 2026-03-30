import Link from "next/link"
import { notFound } from "next/navigation"
import { Building2, MapPin, ArrowLeft, ArrowRight } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { getCityBySlug, getHospitalsByCity } from "@/lib/hospitals-data"

type Props = {
  params: Promise<{ city: string }>
}

export default async function CityHospitalsPage({ params }: Props) {
  const { city: citySlug } = await params
  const city = getCityBySlug(citySlug)

  if (!city) notFound()

  const hospitals = getHospitalsByCity(citySlug)

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16 lg:pt-20">
        {/* Page Hero */}
        <section className="py-16 lg:py-20 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6">
              <Link href="/" className="hover:text-primary transition-colors">首页</Link>
              <span>/</span>
              <Link href="/hospitals" className="hover:text-primary transition-colors">医院列表</Link>
              <span>/</span>
              <span className="text-foreground font-medium">{city.name}</span>
            </nav>

            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-primary/10 rounded-full flex items-center justify-center">
                <MapPin className="w-7 h-7 text-primary" />
              </div>
              <div>
                <h1 className="text-3xl sm:text-4xl font-bold text-foreground">
                  {city.name}医院
                </h1>
                <p className="text-muted-foreground mt-1">
                  {city.description} · {city.hospitalCount}+ 家医疗机构
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Hospital List */}
        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {hospitals.length === 0 ? (
              /* Empty state - 填入医院数据后此区块将被替换 */
              <div className="text-center py-24 border-2 border-dashed border-border rounded-2xl">
                <Building2 className="w-16 h-16 text-muted-foreground/30 mx-auto mb-4" />
                <p className="text-muted-foreground text-lg font-medium">
                  {city.name}的医院数据即将上线
                </p>
                <p className="text-muted-foreground/60 text-sm mt-2">
                  {/* TODO: 在 lib/hospitals-data.ts 的 hospitalsByCity.{city.slug} 填入医院数据 */}
                  请在 lib/hospitals-data.ts 中填入 {citySlug} 的医院数据
                </p>
                <Link href="/hospitals" className="inline-block mt-6">
                  <Button variant="outline" className="border-primary text-primary hover:bg-primary/5">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    返回城市列表
                  </Button>
                </Link>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {hospitals.map((hospital) => (
                  <Link key={hospital.id} href={`/hospitals/${citySlug}/${hospital.id}`}>
                    <Card className="group bg-white border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300 overflow-hidden h-full">
                      <CardContent className="p-0">
                        {/* Hospital Image Placeholder */}
                        <div className="h-40 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                          <Building2 className="w-16 h-16 text-primary/30" />
                        </div>

                        <div className="p-6">
                          <div className="flex items-center gap-2 mb-3">
                            <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-0">
                              {hospital.grade}
                            </Badge>
                            <span className="flex items-center text-sm text-muted-foreground">
                              <MapPin className="w-3 h-3 mr-1" />
                              {city.name}
                            </span>
                          </div>

                          <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                            {hospital.name}
                          </h3>
                          <p className="text-xs text-muted-foreground mb-3">{hospital.nameEn}</p>
                          <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                            {hospital.description}
                          </p>

                          <div className="flex flex-wrap gap-2 mb-5">
                            {hospital.specialties.map((s) => (
                              <span
                                key={s}
                                className="text-xs bg-secondary px-2 py-1 rounded-full text-muted-foreground"
                              >
                                {s}
                              </span>
                            ))}
                          </div>

                          <Button className="w-full bg-primary hover:bg-primary/90">
                            查看详情
                            <ArrowRight className="w-4 h-4 ml-2" />
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </Link>
                ))}
              </div>
            )}
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
