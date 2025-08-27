export interface Feature {
  id: string
  title: string
  description: string
  icon: string
  gradient: string
}

export interface Industry {
  id: string
  name: string
  description: string
  icon: string
  color: string
}

export interface CaseStudy {
  id: string
  title: string
  subtitle: string
  description: string
  results: string[]
  image: string
}

export interface Testimonial {
  id: string
  name: string
  role: string
  company: string
  content: string
  avatar: string
  rating: number
}

export interface Benefit {
  id: string
  title: string
  description: string
  icon: string
}

export interface NavigationItem {
  id: string
  label: string
  href: string
  external?: boolean
}

export interface SocialLink {
  id: string
  name: string
  url: string
  icon: string
}

export interface FooterSection {
  id: string
  title: string
  links: NavigationItem[]
}
