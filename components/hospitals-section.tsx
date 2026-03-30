import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Building2, MapPin, ArrowRight } from "lucide-react"

const hospitals = [
  {
    name: "中国中医科学院广安门医院",
    nameEn: "Guanganmen Hospital, CACMS",
    city: "北京",
    grade: "三甲",
    description: "国家中医肿瘤中心，中医内分泌、心血管、肛肠等科室特色突出",
    specialties: ["中医肿瘤", "内分泌", "肛肠科"],
  },
  {
    name: "中国医学科学院阜外医院",
    nameEn: "Fuwai Hospital, CAMS",
    city: "北京",
    grade: "三甲",
    description: "国家心血管病中心，心血管内外科诊疗能力世界领先",
    specialties: ["心血管内科", "心血管外科"],
  },
  {
    name: "北京中医医院",
    nameEn: "Beijing Hospital of TCM",
    city: "北京",
    grade: "三甲",
    description: "国家中医临床研究基地，中医皮肤、针灸、肿瘤等优势明显",
    specialties: ["中医皮肤", "针灸", "中医肿瘤"],
  },
  {
    name: "上海中医药大学附属龙华医院",
    nameEn: "Longhua Hospital, Shanghai",
    city: "上海",
    grade: "三甲",
    description: "国家中医临床研究基地，中医肿瘤、骨伤、消化等领域突出",
    specialties: ["中医肿瘤", "中医骨伤", "中医消化"],
  },
  {
    name: "上海交通大学医学院附属仁济医院",
    nameEn: "Renji Hospital, Shanghai",
    city: "上海",
    grade: "三甲",
    description: "消化内科、风湿科、肝胆外科、泌尿外科和生殖医学优势显著",
    specialties: ["消化内科", "风湿科", "肝胆外科"],
  },
  {
    name: "上海交通大学医学院附属瑞金医院",
    nameEn: "Ruijin Hospital, Shanghai",
    city: "上海",
    grade: "三甲",
    description: "综合实力顶尖，内分泌代谢、血液病、烧伤外科领先全国",
    specialties: ["内分泌", "血液病", "烧伤外科"],
  },
]

export function HospitalsSection() {
  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between mb-12">
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-foreground mb-4">
              精选医院
            </h2>
            <p className="text-lg text-muted-foreground max-w-xl">
              中国顶级医疗机构，为您提供世界级的医疗服务
            </p>
          </div>
          <Button variant="outline" className="mt-6 sm:mt-0 border-primary text-primary hover:bg-primary/5">
            查看全部医院
            <ArrowRight className="w-4 h-4 ml-2" />
          </Button>
        </div>

        {/* Hospitals Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hospitals.map((hospital) => (
            <Card 
              key={hospital.nameEn}
              className="group bg-white border border-border hover:border-primary/30 hover:shadow-xl transition-all duration-300 overflow-hidden"
            >
              <CardContent className="p-0">
                {/* Hospital Image Placeholder */}
                <div className="h-40 bg-gradient-to-br from-primary/10 to-accent/10 flex items-center justify-center">
                  <Building2 className="w-16 h-16 text-primary/30" />
                </div>
                
                <div className="p-6">
                  {/* Grade & City */}
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className="bg-primary/10 text-primary hover:bg-primary/20 border-0">
                      {hospital.grade}
                    </Badge>
                    <span className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="w-3 h-3 mr-1" />
                      {hospital.city}
                    </span>
                  </div>

                  {/* Hospital Name */}
                  <h3 className="text-lg font-bold text-foreground mb-1 group-hover:text-primary transition-colors">
                    {hospital.name}
                  </h3>
                  <p className="text-xs text-muted-foreground mb-3">
                    {hospital.nameEn}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                    {hospital.description}
                  </p>

                  {/* Specialties */}
                  <div className="flex flex-wrap gap-2 mb-5">
                    {hospital.specialties.map((specialty) => (
                      <span 
                        key={specialty}
                        className="text-xs bg-secondary px-2 py-1 rounded-full text-muted-foreground"
                      >
                        {specialty}
                      </span>
                    ))}
                  </div>

                  {/* CTA Button */}
                  <Button className="w-full bg-primary hover:bg-primary/90">
                    预约挂号
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  )
}
