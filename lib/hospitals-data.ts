export type Hospital = {
  id: string
  name: string
  nameEn: string
  citySlug: string
  grade: string
  description: string
  specialties: string[]
  address?: string
  phone?: string
  imageUrl?: string
}

export type City = {
  name: string
  nameEn: string
  slug: string
  description: string
  hospitalCount: number
}

export const cities: City[] = [
  { name: "北京", nameEn: "Beijing", slug: "beijing", description: "首都医疗中心", hospitalCount: 25 },
  { name: "上海", nameEn: "Shanghai", slug: "shanghai", description: "国际医疗枢纽", hospitalCount: 20 },
  { name: "广州", nameEn: "Guangzhou", slug: "guangzhou", description: "华南医疗重镇", hospitalCount: 15 },
  { name: "深圳", nameEn: "Shenzhen", slug: "shenzhen", description: "创新医疗城市", hospitalCount: 10 },
  { name: "成都", nameEn: "Chengdu", slug: "chengdu", description: "西部医疗中心", hospitalCount: 8 },
]

// TODO: 在此处填入各城市医院数据
export const hospitalsByCity: Record<string, Hospital[]> = {
  beijing: [],
  shanghai: [],
  guangzhou: [],
  shenzhen: [],
  chengdu: [],
}

export function getCityBySlug(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug)
}

export function getHospitalsByCity(citySlug: string): Hospital[] {
  return hospitalsByCity[citySlug] ?? []
}

export function getHospitalById(citySlug: string, id: string): Hospital | undefined {
  return hospitalsByCity[citySlug]?.find((h) => h.id === id)
}
