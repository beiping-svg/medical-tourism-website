import { 
  CalendarCheck, 
  Languages, 
  Briefcase, 
  Car, 
  Hotel, 
  Plane 
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"

const services = [
  {
    icon: CalendarCheck,
    title: "预约挂号",
    description: "优先获取顶级专家号源，无需排队等待，为您安排最适合的就诊时间",
  },
  {
    icon: Languages,
    title: "医疗翻译",
    description: "专业医疗翻译全程陪同，确保您与医疗团队的沟通顺畅无阻",
  },
  {
    icon: Briefcase,
    title: "管家服务",
    description: "代办缴费、取药、办理各类手续，让您专注于康复治疗",
  },
  {
    icon: Car,
    title: "专车接送",
    description: "舒适私密的专车服务，机场接送及医院往返全程无忧",
  },
  {
    icon: Hotel,
    title: "酒店预订",
    description: "精选医院周边优质酒店，方便就医的同时享受舒适住宿",
  },
  {
    icon: Plane,
    title: "医疗旅游",
    description: "一站式医疗旅游套餐，将世界级医疗与旅游体验完美结合",
  },
]

export function ServicesSection() {
  return (
    <section className="py-20 lg:py-28 bg-secondary/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
            我们的服务
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            为您的中国医疗之旅提供全方位支持
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {services.map((service) => (
            <Card 
              key={service.title}
              className="group bg-white border-0 shadow-sm hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <CardContent className="p-8">
                <div className="w-14 h-14 bg-primary/10 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:scale-110 transition-all duration-300">
                  <service.icon className="w-7 h-7 text-primary group-hover:text-white transition-colors" />
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
