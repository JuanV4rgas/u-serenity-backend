export interface Resource {
  id: number
  title: string
  description: string
  type: ResourceType
  url: string
  isActive: boolean
  createdAt: string
}

export enum ResourceType {
  AUDIO = "AUDIO",
  GUIDE = "GUIDE",
  INFOGRAPHIC = "INFOGRAPHIC",
  VIDEO = "VIDEO",
  ARTICLE = "ARTICLE",
}
