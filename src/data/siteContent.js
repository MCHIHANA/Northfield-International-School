import aboutFutureImage from '../assets/school/about-future.jpg'
import aboutTeachingImage from '../assets/school/about-teaching.jpg'
import galleryAthleticsImage from '../assets/school/gallery-athletics.jpg'
import galleryCollaborativeImage from '../assets/school/gallery-collaborative.jpg'
import galleryLibraryImage from '../assets/school/gallery-library.jpg'
import galleryPerformingArtsImage from '../assets/school/gallery-performing-arts.jpg'
import galleryScienceImage from '../assets/school/gallery-science.jpg'
import heroCampusImage from '../assets/school/hero-campus.jpg'

export const schoolInfo = {
  name: 'Northfield International School',
  address: '18 Kingsley Crescent, Rosebank, Johannesburg',
  phone: '+27 (0)11 555 0186',
  email: 'admissions@northfieldschool.edu',
}

export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Academics', href: '#academics' },
  { label: 'Admissions', href: '#admissions' },
  { label: 'Gallery', href: '#gallery' },
  { label: 'Contact', href: '#contact' },
]

export const quickLinks = navLinks

export const heroHighlights = [
  { value: '1:9', label: 'Teacher-to-student ratio for close academic guidance' },
  { value: '42', label: 'Nationalities represented across our school community' },
  { value: '96%', label: 'University placement into first-choice destinations' },
]

export const accreditationLogos = [
  'Cambridge IGCSE & A Level',
  'IB Diploma Preparation',
  'STEAM Innovation Pathways',
]

export const aboutCards = [
  {
    label: 'Campus Life',
    title: 'A serene campus designed for focus',
    description:
      'Purpose-built learning spaces, landscaped courtyards, and carefully managed routines create a calm environment where students can do their best work.',
    image: heroCampusImage,
    alt: 'Students walking across a modern school campus',
  },
  {
    label: 'Teaching & Care',
    title: 'Warm, ambitious classroom culture',
    description:
      'Teachers combine strong subject mastery with attentive mentoring, ensuring students feel known, challenged, and consistently supported.',
    image: aboutTeachingImage,
    alt: 'Teacher leading a thoughtful classroom discussion',
  },
  {
    label: 'Future Pathways',
    title: 'Guidance that opens doors',
    description:
      'University counseling, leadership coaching, and enrichment pathways help learners move confidently toward prestigious global opportunities.',
    image: aboutFutureImage,
    alt: 'Students collaborating in an academic setting',
  },
]

export const programs = [
  {
    stage: 'Foundations',
    title: 'Primary School',
    icon: 'primary',
    description:
      'A structured early-years program builds literacy, numeracy, curiosity, and confidence through attentive teaching and age-appropriate inquiry.',
    focusAreas: ['Language Arts', 'Mathematics', 'Global Perspectives'],
  },
  {
    stage: 'College Prep',
    title: 'Secondary School',
    icon: 'secondary',
    description:
      'Students progress through a demanding secondary curriculum with strong advisory support, disciplined study habits, and broad subject choice.',
    focusAreas: ['Cambridge Pathways', 'Humanities', 'Languages'],
  },
  {
    stage: 'Innovation',
    title: 'STEM Programs',
    icon: 'stem',
    description:
      'Laboratory science, robotics, engineering design, and digital fluency are integrated into a future-ready program led by specialist faculty.',
    focusAreas: ['Robotics', 'Coding', 'Advanced Sciences'],
  },
  {
    stage: 'Holistic Growth',
    title: 'Sports & Arts',
    icon: 'arts',
    description:
      'Performance, competition, and creative expression are woven into school life so students develop resilience, balance, and confident presence.',
    focusAreas: ['Music & Drama', 'Athletics', 'Visual Arts'],
  },
]

export const stats = [
  {
    value: 1280,
    suffix: '+',
    label: 'Students',
    description: 'A vibrant, diverse student body with intentionally small class groups.',
  },
  {
    value: 118,
    suffix: '+',
    label: 'Teachers',
    description: 'Experienced educators, advisors, and university guidance specialists.',
  },
  {
    value: 98,
    suffix: '%',
    label: 'Graduation Rate',
    description: 'Consistently strong outcomes driven by close academic monitoring.',
  },
  {
    value: 28,
    suffix: '+',
    label: 'Years of Excellence',
    description: 'A long-standing record of scholarship, leadership, and trust.',
  },
]

export const whyChooseUs = [
  {
    icon: 'teachers',
    title: 'Qualified Teachers',
    description:
      'Specialist faculty with international experience and a deep commitment to individual growth.',
  },
  {
    icon: 'labs',
    title: 'Modern Laboratories',
    description:
      'Well-equipped science and innovation spaces designed for serious experimentation and inquiry.',
  },
  {
    icon: 'safety',
    title: 'Safe Environment',
    description:
      'Thoughtful safeguarding, attentive pastoral care, and a campus culture built on respect.',
  },
  {
    icon: 'digital',
    title: 'Digital Learning',
    description:
      'Responsible technology integration that strengthens research, collaboration, and fluency.',
  },
  {
    icon: 'excellence',
    title: 'Academic Excellence',
    description:
      'Consistently high standards, close progress monitoring, and ambitious student outcomes.',
  },
]

export const galleryImages = [
  {
    title: 'Senior Library',
    caption: 'Quiet reading zones and guided research support independent scholarship.',
    src: galleryLibraryImage,
    alt: 'Modern school library interior',
  },
  {
    title: 'Science Wing',
    caption: 'Students explore advanced lab work in carefully supervised facilities.',
    src: galleryScienceImage,
    alt: 'Students working in a science laboratory',
  },
  {
    title: 'Campus Courtyard',
    caption: 'Landscaped gathering spaces create a calm rhythm between lessons.',
    src: heroCampusImage,
    alt: 'Open school courtyard with students',
  },
  {
    title: 'Performing Arts',
    caption: 'Creative expression is treated with the same seriousness as academics.',
    src: galleryPerformingArtsImage,
    alt: 'Students rehearsing on a stage',
  },
  {
    title: 'Athletics Programme',
    caption: 'Competitive sport and wellness programs develop resilience and teamwork.',
    src: galleryAthleticsImage,
    alt: 'Students training on a sports field',
  },
  {
    title: 'Collaborative Learning',
    caption: 'Seminar-style classrooms encourage thoughtful dialogue and leadership.',
    src: galleryCollaborativeImage,
    alt: 'Students collaborating around a table',
  },
]

export const testimonials = [
  {
    name: 'Amara Mensah',
    role: 'Parent of Year 10 Student',
    quote:
      'Northfield combines academic seriousness with remarkable pastoral care. Our daughter feels challenged, known, and genuinely excited about her future.',
    outcome: 'Offered accelerated mathematics and debating leadership',
  },
  {
    name: 'Daniel Wei',
    role: 'Graduate, Class of 2025',
    quote:
      'The teachers pushed me to think deeply and communicate clearly. By the time I applied to university, I felt ready for demanding study anywhere in the world.',
    outcome: 'Admitted to engineering programs in the UK and Singapore',
  },
  {
    name: 'Leila Rahman',
    role: 'Parent of Year 12 Student',
    quote:
      'What stands out is the school’s calm professionalism. Every interaction feels thoughtful, and the academic guidance has been exceptionally reassuring.',
    outcome: 'Secured early offers from three top-ranked universities',
  },
]

export const admissionsHighlights = [
  {
    title: 'Personal Consultations',
    description:
      'Book a conversation with our admissions team to discuss pathways, scholarships, and student fit.',
  },
  {
    title: 'Private Campus Tours',
    description:
      'Visit classrooms, laboratories, boarding spaces, and co-curricular facilities with a senior guide.',
  },
  {
    title: 'Streamlined Process',
    description:
      'Assessment, references, and enrollment steps are clearly managed for local and international families.',
  },
]

export const socialLinks = [
  { label: 'Instagram', href: '#', icon: 'instagram' },
  { label: 'LinkedIn', href: '#', icon: 'linkedin' },
  { label: 'Facebook', href: '#', icon: 'facebook' },
  { label: 'YouTube', href: '#', icon: 'youtube' },
]
