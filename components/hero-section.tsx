import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { MessageCircle, Building2, Shield, Award } from "lucide-react"

export function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex items-center justify-center overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-accent/10 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
        <div className="text-center max-w-4xl mx-auto">
          {/* Badge */}
          <Badge variant="secondary" className="mb-6 px-4 py-2 text-sm bg-primary/10 text-primary border-primary/20">
            <Shield className="w-4 h-4 mr-2" />
            官方医疗旅游合作伙伴
          </Badge>

          {/* Main Heading */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-foreground leading-tight mb-6 text-balance">
            中国顶级医疗资源
            <span className="block text-primary mt-2">一站式就医服务</span>
          </h1>

          {/* Description */}
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 leading-relaxed text-pretty">
            连接全球患者与中国78家三甲医院，为您提供专业的医疗预约、翻译陪同、
            交通住宿等全方位服务，开启无忧就医之旅
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
            <Button size="lg" className="bg-primary hover:bg-primary/90 text-lg px-8 py-6 h-auto">
              <MessageCircle className="w-5 h-5 mr-2" />
              立即咨询
            </Button>
            <Button size="lg" variant="outline" className="text-lg px-8 py-6 h-auto border-primary text-primary hover:bg-primary/5">
              <Building2 className="w-5 h-5 mr-2" />
              查看医院
            </Button>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 lg:gap-10">
            <div className="text-center p-4">
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-1">78+</div>
              <div className="text-sm text-muted-foreground">合作三甲医院</div>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-1">500+</div>
              <div className="text-sm text-muted-foreground">专家医生</div>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-1">10000+</div>
              <div className="text-sm text-muted-foreground">服务患者</div>
            </div>
            <div className="text-center p-4">
              <div className="text-3xl lg:text-4xl font-bold text-primary mb-1">98%</div>
              <div className="text-sm text-muted-foreground">满意度</div>
            </div>
          </div>
        </div>
      </div>

      {/* Trust Badges */}
      <div className="absolute bottom-8 left-0 right-0">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-center gap-8 text-muted-foreground/60">
            <div className="flex items-center gap-2 text-sm">
              <Award className="w-5 h-5" />
              <span className="hidden sm:inline">官方认证</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Shield className="w-5 h-5" />
              <span className="hidden sm:inline">安全保障</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Building2 className="w-5 h-5" />
              <span className="hidden sm:inline">三甲医院</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
