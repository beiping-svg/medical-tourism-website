import { Button } from "@/components/ui/button"
import { MessageCircle, Phone, Heart, Shield, Clock } from "lucide-react"

export function CTASection() {
  return (
    <section className="relative py-20 lg:py-28 bg-primary overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-96 h-96 bg-white rounded-full blur-3xl -translate-x-1/2 -translate-y-1/2" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl translate-x-1/2 translate-y-1/2" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-3xl mx-auto">
          {/* Icon */}
          <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-8">
            <Heart className="w-8 h-8 text-white" />
          </div>

          {/* Heading */}
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white mb-6 text-balance">
            您的健康，我们的使命
          </h2>

          {/* Description */}
          <p className="text-lg sm:text-xl text-white/80 mb-10 leading-relaxed text-pretty">
            从初次咨询到康复出院，我们全程陪伴。体验世界级医疗服务，
            享受个性化关怀支持，开启您的中国医疗之旅
          </p>

          {/* Features */}
          <div className="flex flex-wrap items-center justify-center gap-6 mb-10">
            <div className="flex items-center gap-2 text-white/90">
              <Shield className="w-5 h-5" />
              <span>安全可靠</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <Clock className="w-5 h-5" />
              <span>24小时响应</span>
            </div>
            <div className="flex items-center gap-2 text-white/90">
              <Heart className="w-5 h-5" />
              <span>贴心服务</span>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="lg" 
              className="bg-white text-primary hover:bg-white/90 text-lg px-8 py-6 h-auto"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              开始咨询
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="border-white text-white hover:bg-white/10 text-lg px-8 py-6 h-auto"
            >
              <Phone className="w-5 h-5 mr-2" />
              WhatsApp 联系
            </Button>
          </div>
        </div>
      </div>
    </section>
  )
}
