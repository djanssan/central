import FacebookIcon from '~/public/img/icons/facebook.svg'
import InstagramIcon from '~/public/img/icons/instagram.svg'

export type BusinessType = 'barber' | 'electrician' | 'plumber'

export interface Service {
  title: string
  slug: string
  description: string
  image: string
  tags: string[]
  duration?: string
  price?: string
}

export interface ServiceDetail {
  subheading: string
  title: string
  description: string
  imageCaption: string
}

export interface SocialLink {
  alt: string
  icon: any
  label: string
  url: string
}

export interface BusinessConfig {
  type: BusinessType
  name: string
  services: Service[]
  serviceDetails: Record<string, ServiceDetail>
  socialLinks: SocialLink[]
}

// BARBER CONFIGURATION
const barberConfig: BusinessConfig = {
  type: 'barber',
  name: 'Barber Shop',
  socialLinks: [
    {
      alt: 'Instagram',
      icon: InstagramIcon,
      label: '@barbershop',
      url: 'https://www.instagram.com/',
    },
    {
      alt: 'Facebook',
      icon: FacebookIcon,
      label: 'Barber Shop',
      url: 'https://www.facebook.com/',
    },
  ],
  services: [
    {
      title: '(Student) Zero/Skin Fade',
      slug: 'student-zero-skin-fade',
      description: 'Clean Skin fade starting with no clipper guard fading up to 0.5,1+ and finish with Foil Shaver.',
      image: '/img/research/1.jpg',
      tags: ['Featured', 'Cut'],
      duration: '35 mins',
      price: '$45',
    },
    {
      title: 'Scissors',
      slug: 'scissors',
      description: 'Trimming using only Scissors.',
      image: '/img/research/2.jpg',
      tags: ['Cut'],
      duration: '40 mins',
      price: '$50',
    },
    {
      title: 'Zero/Skin Fade + Beard',
      slug: 'zero-skin-fade-beard',
      description: 'Clean skin fade starting from zero fading into 0.5,1,2+ with Beard trim and line up finishing off with a straight edge razor & Foil Shaver',
      image: '/img/research/3.jpg',
      tags: ['Featured', 'Cut'],
      duration: '45 mins',
      price: '$70',
    },
    {
      title: 'Standard + Beard',
      slug: 'standard-beard',
      description: 'Standard cut using clippers guards 1,2,3+ with Beard trim and line up finishing off with a straight edge razor.',
      image: '/img/research/1.jpg',
      tags: ['Cut'],
      duration: '35 mins',
      price: '$60',
    },
    {
      title: 'Zero/Skin Fade',
      slug: 'zero-skin-fade',
      description: 'Clean Skin fade starting with no clipper guard fading up to 0.5,1+ and finish with Foil Shaver.',
      image: '/img/research/2.jpg',
      tags: ['Featured', 'Cut'],
      duration: '35 mins',
      price: '$50',
    },
    {
      title: 'Buzz Cut',
      slug: 'buzz-cut',
      description: '',
      image: '/img/research/3.jpg',
      tags: ['Cut'],
      duration: '15 mins',
      price: '$20',
    },
    {
      title: 'Beard trim & line up',
      slug: 'beard-trim-line-up',
      description: 'Shaping and lining up beard with Cut throat finish.',
      image: '/img/research/1.jpg',
      tags: ['Shave'],
      duration: '20 mins',
      price: '$20',
    },
    {
      title: 'Hot Towel Beard Shave',
      slug: 'hot-towel-beard-shave',
      description: 'Full face shave or beard clean up with Hot towel finish',
      image: '/img/research/2.jpg',
      tags: ['Extra'],
      duration: '30 mins',
      price: '$50',
    },
    {
      title: 'Haircut/Beard & Hot towel service',
      slug: 'haircut-beard-hot-towel',
      description: 'Razor fade haircut with Hot towel and facial treatment',
      image: '/img/research/3.jpg',
      tags: ['Extra'],
      duration: '1 hr',
      price: '$90',
    },
    {
      title: 'Head shave with hot towel service',
      slug: 'head-shave-hot-towel',
      description: 'Head shave with hot towel and facial treatment',
      image: '/img/research/1.jpg',
      tags: ['Extra'],
      duration: '50 mins',
      price: '$50',
    },
    {
      title: 'Facial Wax (Price may vary)',
      slug: 'facial-wax',
      description: '',
      image: '/img/research/2.jpg',
      tags: ['Extra'],
      duration: '20 mins',
      price: '$20',
    },
    {
      title: 'Products Only',
      slug: 'products-only',
      description: '',
      image: '/img/research/3.jpg',
      tags: ['Extra'],
      duration: '5 mins',
      price: '$15',
    },
  ],
  serviceDetails: {
    'style-cuts': {
      subheading: 'style cuts',
      title: 'Your signature look starts here.',
      description: 'A great haircut isn\'t just about following trends—it\'s about understanding face shape, hair texture, and personal style. Whether you\'re after a clean business cut, a bold undercut, or something uniquely yours, we take the time to listen, advise, and deliver. Walk out feeling like the best version of yourself.',
      imageCaption: 'Precision cutting techniques tailored to your unique style and hair type.',
    },
    'razor-fades': {
      subheading: 'razor fades',
      title: 'Fades that demand a second look.',
      description: 'There\'s art in the blend. Our razor fades aren\'t rushed—they\'re meticulously crafted with attention to every gradient, every line, every transition. From low to high, skin to shadow, we create fades that stay fresh longer and turn heads consistently. This is craftsmanship you can see and feel.',
      imageCaption: 'Expert razor work creating seamless transitions from skin to length.',
    },
    'beard-grooming': {
      subheading: 'beard grooming',
      title: 'Beards built on discipline.',
      description: 'Growing a beard is easy. Maintaining one that looks intentional? That takes skill. We offer comprehensive beard services—shaping, trimming, hot towel treatments, and grooming advice. Whether you rock a full beard, a goatee, or designer stubble, we make sure every hair is exactly where it should be.',
      imageCaption: 'Expert beard sculpting and grooming for the distinguished gentleman.',
    },
  },
}

// ELECTRICIAN CONFIGURATION
const electricianConfig: BusinessConfig = {
  type: 'electrician',
  name: 'Electrical Services',
  socialLinks: [
    {
      alt: 'Instagram',
      icon: InstagramIcon,
      label: '@electricalservices',
      url: 'https://www.instagram.com/',
    },
    {
      alt: 'Facebook',
      icon: FacebookIcon,
      label: 'Electrical Services',
      url: 'https://www.facebook.com/',
    },
  ],
  services: [
    {
      title: 'Residential Wiring',
      slug: 'residential-wiring',
      description:
        'Complete electrical solutions for your home. From new installations to rewiring projects, we ensure your home is safe, compliant, and energy-efficient.',
      image: '/img/research/1.jpg',
      tags: ['Residential', 'Installation'],
    },
    {
      title: 'Commercial Electrical',
      slug: 'commercial-electrical',
      description:
        'Professional electrical services for businesses. We handle complex commercial installations, maintenance, and emergency repairs with minimal disruption to your operations.',
      image: '/img/research/2.jpg',
      tags: ['Commercial', 'Professional'],
    },
    {
      title: 'Emergency Repairs',
      slug: 'emergency-repairs',
      description:
        '24/7 emergency electrical services. When things go wrong, we respond fast. Licensed electricians ready to solve your electrical emergencies safely and efficiently.',
      image: '/img/research/3.jpg',
      tags: ['Emergency', '24/7'],
    },
  ],
  serviceDetails: {
    'residential-wiring': {
      subheading: 'residential wiring',
      title: 'Safe, reliable electrical solutions for your home.',
      description: 'Your home\'s electrical system is critical to your safety and comfort. We provide comprehensive residential electrical services including new installations, upgrades, rewiring, and safety inspections. Our licensed electricians ensure every job meets Australian standards and regulations.',
      imageCaption: 'Professional residential electrical installations and upgrades.',
    },
    'commercial-electrical': {
      subheading: 'commercial electrical',
      title: 'Powering your business with professional electrical services.',
      description: 'Commercial properties demand reliable electrical systems. We specialize in office fit-outs, retail installations, industrial electrical work, and ongoing maintenance. Our team works efficiently to minimize downtime and keep your business running smoothly.',
      imageCaption: 'Expert commercial electrical solutions for businesses of all sizes.',
    },
    'emergency-repairs': {
      subheading: 'emergency repairs',
      title: '24/7 emergency electrical services when you need them most.',
      description: 'Electrical emergencies don\'t wait for business hours. Our rapid response team is available 24/7 to handle power outages, electrical faults, and safety hazards. We arrive quickly, diagnose accurately, and fix the problem right the first time.',
      imageCaption: 'Fast, reliable emergency electrical repairs available around the clock.',
    },
  },
}

// PLUMBER CONFIGURATION
const plumberConfig: BusinessConfig = {
  type: 'plumber',
  name: 'Plumbing Services',
  socialLinks: [
    {
      alt: 'Instagram',
      icon: InstagramIcon,
      label: '@plumbingservices',
      url: 'https://www.instagram.com/',
    },
    {
      alt: 'Facebook',
      icon: FacebookIcon,
      label: 'Plumbing Services',
      url: 'https://www.facebook.com/',
    },
  ],
  services: [
    {
      title: 'Leak Detection & Repair',
      slug: 'leak-repair',
      description:
        'Stop leaks before they become disasters. Our advanced leak detection technology finds hidden problems fast, and our expert plumbers fix them right.',
      image: '/img/research/1.jpg',
      tags: ['Emergency', 'Repair'],
    },
    {
      title: 'Bathroom Renovations',
      slug: 'bathroom-renovations',
      description:
        'Transform your bathroom into a modern sanctuary. Complete plumbing solutions for renovations—from concept to completion, we handle every pipe and fixture.',
      image: '/img/research/2.jpg',
      tags: ['Renovation', 'Installation'],
    },
    {
      title: 'Hot Water Systems',
      slug: 'hot-water-systems',
      description:
        'Never run out of hot water again. We install, repair, and maintain all types of hot water systems—gas, electric, solar, and heat pump solutions.',
      image: '/img/research/3.jpg',
      tags: ['Installation', 'Maintenance'],
    },
  ],
  serviceDetails: {
    'leak-repair': {
      subheading: 'leak detection & repair',
      title: 'Find it fast. Fix it right.',
      description: 'Water leaks can cause serious damage if left untreated. Using thermal imaging and acoustic detection, we locate leaks in walls, under floors, and underground. Our licensed plumbers then repair the issue with minimal disruption to your property. Fast response, lasting solutions.',
      imageCaption: 'Advanced leak detection and professional repair services.',
    },
    'bathroom-renovations': {
      subheading: 'bathroom renovations',
      title: 'Complete bathroom plumbing for your renovation.',
      description: 'A bathroom renovation requires meticulous plumbing work. We coordinate with builders and designers to deliver seamless installations—showers, baths, vanities, toilets, and fixtures. Quality workmanship that stands the test of time, backed by comprehensive warranties.',
      imageCaption: 'Expert plumbing solutions for complete bathroom transformations.',
    },
    'hot-water-systems': {
      subheading: 'hot water systems',
      title: 'Reliable hot water, every time.',
      description: 'Whether you need a new hot water system installed, your existing system repaired, or advice on the most efficient option for your home, we\'ve got you covered. We work with all major brands and can recommend the perfect system for your household size and budget.',
      imageCaption: 'Installation and repair of all hot water system types.',
    },
  },
}

// EXPORT CONFIGURATIONS
export const businessConfigs = {
  barber: barberConfig,
  electrician: electricianConfig,
  plumber: plumberConfig,
}

// Active business type - CHANGE THIS TO SWITCH BUSINESS TYPE
export const ACTIVE_BUSINESS: BusinessType = 'barber'

// Export active config
export const activeBusinessConfig = businessConfigs[ACTIVE_BUSINESS]
export const services = activeBusinessConfig.services
export const serviceDetails = activeBusinessConfig.serviceDetails
export const socialLinks = activeBusinessConfig.socialLinks
