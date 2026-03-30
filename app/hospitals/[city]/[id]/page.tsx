import Link from "next/link"
import { notFound } from "next/navigation"
import { Building2, MapPin, Phone, Globe, ArrowLeft, CalendarDays, Star, Users, Award } from "lucide-react"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { getCityBySlug, getHospitalById } from "@/lib/hospitals-data"

type Props = {
  params: Promise<{ city: string; id: string }>
}

export default async function HospitalDetailPage({ params }: Props) {
  const { city: citySlug, id } = await params
  const city = getCityBySlug(citySlug)
  const hospital = getHospitalById(citySlug, id)

  if (!city || !hospital) notFound()

  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-16 lg:pt-20">
        {/* Page Hero */}
        <section className="py-16 lg:py-20 bg-secondary/30">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Breadcrumb */}
            <nav className="flex items-center gap-2 text-sm text-muted-foreground mb-6 flex-wrap">
              <Link href="/" className="hover:text-primary transition-colors">首页</Link>
              <span>/</span>
              <Link href="/hospitals" className="hover:text-primary transition-colors">医院列表</Link>
              <span>/</span>
              <Link href={`/hospitals/${citySlug}`} className="hover:text-primary transition-colors">
                {city.name}
              </Link>
              <span>/</span>
              <span className="text-foreground font-medium">{hospital.name}</span>
            </nav>

            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-8">
              <div className="flex items-start gap-5">
                {/* Hospital Icon */}
                <div className="w-20 h-20 bg-white rounded-2xl shadow-sm flex items-center justify-center shrink-0">
                  <Building2 className="w-10 h-10 text-primary" />
                </div>
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-0">
                      {hospital.grade}
                    </Badge>
                    <span className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3 mr-1" />
                      {city.name}
                    </span>
                  </div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-foreground mb-1">
                    {hospital.name}
                  </h1>
                  <p className="text-muted-foreground">{hospital.nameEn}</p>
                </div>
              </div>

              {/* CTA */}
              <div className="flex gap-3 shrink-0">
                <Button className="bg-primary hover:bg-primary/90">
                  <CalendarDays className="w-4 h-4 mr-2" />
                  立即预约
                </Button>
                <Link href={`/hospitals/${citySlug}`}>
                  <Button variant="outline" className="border-border">
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    返回列表
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>

        <section className="py-16 lg:py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-3 gap-10">
              {/* Main Content */}
              <div className="lg:col-span-2 space-y-10">
                {/* About */}
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-4">医院简介</h2>
                  <p className="text-muted-foreground leading-relaxed">{hospital.description}</p>
                  {/* TODO: 在此处填入医院详细简介内容 */}
                </div>

                {/* Specialties */}
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-4">优势科室</h2>
                  <div className="grid sm:grid-cols-2 gap-3">
                    {hospital.specialties.map((specialty) => (
                      <div
                        key={specialty}
                        className="flex items-center gap-3 p-4 bg-secondary/50 rounded-xl"
                      >
                        <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center shrink-0">
                          <Star className="w-4 h-4 text-primary" />
                        </div>
                        <span className="font-medium text-foreground">{specialty}</span>
                      </div>
                    ))}
                    {/* TODO: 在此处填入更多科室信息 */}
                  </div>
                </div>

                {/* Doctors - 占位区块 */}
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-4">专家团队</h2>
                  <div className="border-2 border-dashed border-border rounded-2xl p-10 text-center">
                    <Users className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                    <p className="text-muted-foreground">
                      {/* TODO: 在此处填入医生/专家数据 */}
                      医生数据即将上线
                    </p>
                  </div>
                </div>

                {/* Achievements - 占位区块 */}
                <div>
                  <h2 className="text-xl font-bold text-foreground mb-4">荣誉资质</h2>
                  <div className="border-2 border-dashed border-border rounded-2xl p-10 text-center">
                    <Award className="w-12 h-12 text-muted-foreground/30 mx-auto mb-3" />
                    <p className="text-muted-foreground">
                      {/* TODO: 在此处填入荣誉资质数据 */}
                      荣誉资质数据即将上线
                    </p>
                  </div>
                </div>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Contact Info */}
                <div className="bg-secondary/50 rounded-2xl p-6">
                  <h3 className="font-bold text-foreground mb-4">联系方式</h3>
                  <div className="space-y-3">
                    {hospital.address && (
                      <div className="flex items-start gap-3 text-sm text-muted-foreground">
                        <MapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                        <span>{hospital.address}</span>
                      </div>
                    )}
                    {hospital.phone && (
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <Phone className="w-4 h-4 text-primary shrink-0" />
                        <span>{hospital.phone}</span>
                      </div>
                    )}
                    {hospital.imageUrl && (
                      <div className="flex items-center gap-3 text-sm text-muted-foreground">
                        <Globe className="w-4 h-4 text-primary shrink-0" />
                        <span>{hospital.imageUrl}</span>
                      </div>
                    )}
                    {/* TODO: 在此处填入联系方式数据 */}
                    {!hospital.address && !hospital.phone && (
                      <p className="text-sm text-muted-foreground/60">
                        联系信息即将上线
                      </p>
                    )}
                  </div>
                </div>

                {/* Booking CTA */}
                <div className="bg-primary rounded-2xl p-6 text-white">
                  <h3 className="font-bold text-lg mb-2">立即预约挂号</h3>
                  <p className="text-white/80 text-sm mb-5">
                    我们提供全程医疗旅游服务，包括预约、翻译、接送一站式支持
                  </p>
                  <Button className="w-full bg-white text-primary hover:bg-white/90 font-semibold">
                    <CalendarDays className="w-4 h-4 mr-2" />
                    预约挂号
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  )
}
