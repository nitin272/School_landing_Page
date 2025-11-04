import { Header } from './components/Header';
import { ImageWithFallback } from './components/figma/ImageWithFallback';
import { AnimatedCounter } from './components/AnimatedCounter';
import { TextReveal, TypingText, FadeInText } from './components/TextReveal';
import { Logo, LogoBadge } from './components/Logo';
import { LogoShowcase } from './components/LogoShowcase';
import { Button } from './components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './components/ui/card';
import { Badge } from './components/ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './components/ui/tabs';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './components/ui/accordion';
import { 
  BookOpen, Users, Award, GraduationCap, Library, Sparkles, TrendingUp, Target,
  Globe, Microscope, Laptop, Trophy, Calendar, MapPin, CheckCircle, Star,
  Building2, Cpu, FlaskConical, Dumbbell, Music, Palette, ArrowRight,
  Quote, Mail, Phone, Clock, Shield, Zap, Heart, Briefcase
} from 'lucide-react';
import { motion } from 'motion/react';
import { useEffect, useState } from 'react';

export default function App() {
  const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePosition({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const courses = [
    {
      title: 'Bachelor of Arts (B.A.)',
      duration: '3 Years',
      description: 'Unleash your creativity with humanities that shape tomorrow\'s thinkers 🎨',
      gradient: 'from-blue-500 to-purple-500',
      subjects: ['English', 'History', 'Political Science', 'Sociology', 'Psychology'],
    },
    {
      title: 'Bachelor of Science (B.Sc.)',
      duration: '3 Years',
      description: 'Discover the universe through cutting-edge science and innovation 🔬',
      gradient: 'from-green-500 to-teal-500',
      subjects: ['Physics', 'Chemistry', 'Mathematics', 'Biology', 'Computer Science'],
    },
    {
      title: 'Bachelor of Commerce (B.Com)',
      duration: '3 Years',
      description: 'Master the art of business and become the next big entrepreneur 💼',
      gradient: 'from-orange-500 to-red-500',
      subjects: ['Accounting', 'Finance', 'Economics', 'Business Law', 'Marketing'],
    },
    {
      title: 'Master of Arts (M.A.)',
      duration: '2 Years',
      description: 'Deep dive into advanced research and academic excellence 🎓',
      gradient: 'from-pink-500 to-rose-500',
      subjects: ['Research Methodology', 'Advanced Theory', 'Specializations'],
    },
  ];

  const features = [
    {
      icon: BookOpen,
      title: 'World-Class Education',
      description: 'Learn from the best minds in academia',
      color: '#003366',
    },
    {
      icon: Library,
      title: 'Modern Campus',
      description: 'State-of-the-art facilities for holistic growth',
      color: '#800000',
    },
    {
      icon: Users,
      title: 'Student-First',
      description: 'Your success is our priority',
      color: '#D4AF37',
    },
    {
      icon: Award,
      title: 'Excellence Legacy',
      description: 'Proven track record of success',
      color: '#003366',
    },
  ];

  const stats = [
    { number: 5000, label: 'Students', suffix: '+' },
    { number: 150, label: 'Faculty Members', suffix: '+' },
    { number: 95, label: 'Placement Rate', suffix: '%' },
    { number: 25, label: 'Years of Excellence', suffix: '+' },
  ];

  const facilities = [
    {
      icon: Microscope,
      title: 'Advanced Laboratories',
      description: 'Fully equipped labs with modern instruments',
      image: 'https://images.unsplash.com/photo-1759866042499-d0b3e9d87ceb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBsYWJvcmF0b3J5JTIwc2NpZW5jZXxlbnwxfHx8fDE3NjIxNjI4NTV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: Laptop,
      title: 'Smart Classrooms',
      description: 'Digital learning with interactive boards',
      image: 'https://images.unsplash.com/photo-1569653402334-2e98fbaa80ee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMGxhYiUyMHN0dWRlbnRzfGVufDF8fHx8MTc2MjEwMzI1Mnww&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: Dumbbell,
      title: 'Sports Complex',
      description: 'World-class facilities for athletics',
      image: 'https://images.unsplash.com/photo-1609134154058-860440f6f609?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwc3BvcnRzJTIwZmllbGR8ZW58MXx8fHwxNzYyMTY1OTc3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    },
    {
      icon: Building2,
      title: 'Grand Auditorium',
      description: 'Capacity of 1000+ for events',
      image: 'https://images.unsplash.com/photo-1662838280625-ffda6ea08861?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwYXVkaXRvcml1bXxlbnwxfHx8fDE3NjIxNjU5Nzd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    },
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      role: 'B.Com Graduate, 2024',
      content: 'Regional College transformed my life! The faculty support and placement assistance helped me land my dream job at a top MNC. Forever grateful! 🙏',
      rating: 5,
    },
    {
      name: 'Rahul Verma',
      role: 'M.A. Student',
      content: 'The research facilities here are amazing. The library has everything you need, and professors are always ready to help. Best decision ever! 📚',
      rating: 5,
    },
    {
      name: 'Anjali Patel',
      role: 'B.Sc. Graduate, 2023',
      content: 'From labs to sports to cultural events - RC has it all! Made lifelong friends and memories. The campus life is absolutely incredible! ✨',
      rating: 5,
    },
  ];

  const departments = [
    { name: 'Arts & Humanities', courses: 12, icon: Palette },
    { name: 'Science & Technology', courses: 15, icon: FlaskConical },
    { name: 'Commerce & Management', courses: 10, icon: Briefcase },
    { name: 'Computer Science', courses: 8, icon: Cpu },
  ];

  const events = [
    {
      title: 'Annual Convocation 2025',
      date: 'March 15, 2025',
      type: 'Academic',
      description: 'Celebrating achievements of our graduating batch',
    },
    {
      title: 'Tech Fest - InnoVision',
      date: 'February 20-22, 2025',
      type: 'Technical',
      description: 'Three days of innovation, coding, and creativity',
    },
    {
      title: 'Cultural Fest - Rangmanch',
      date: 'April 5-7, 2025',
      type: 'Cultural',
      description: 'Music, dance, drama, and art competitions',
    },
  ];

  const faqs = [
    {
      question: 'What is the admission process?',
      answer: 'Admissions are based on merit and entrance test scores. Apply online through our portal, submit required documents, and attend counseling sessions.',
    },
    {
      question: 'Are scholarships available?',
      answer: 'Yes! We offer merit-based scholarships, need-based financial aid, and special scholarships for sports and cultural excellence.',
    },
    {
      question: 'What are the placement opportunities?',
      answer: 'We have a dedicated placement cell with 95% placement record. Top companies like TCS, Infosys, and Wipro recruit from our campus regularly.',
    },
    {
      question: 'Is hostel facility available?',
      answer: 'Yes, we have separate hostels for boys and girls with 24/7 security, mess facilities, and modern amenities.',
    },
    {
      question: 'What extracurricular activities are offered?',
      answer: 'We offer sports, cultural clubs, technical societies, NSS, NCC, and various student-run organizations for holistic development.',
    },
  ];

  const admissionSteps = [
    { step: 1, title: 'Apply Online', description: 'Fill the application form on our portal' },
    { step: 2, title: 'Entrance Test', description: 'Appear for the entrance examination' },
    { step: 3, title: 'Merit List', description: 'Check your name in the merit list' },
    { step: 4, title: 'Counseling', description: 'Attend counseling and document verification' },
    { step: 5, title: 'Admission', description: 'Complete fee payment and enroll' },
  ];

  return (
    <div className="min-h-screen relative overflow-hidden" style={{ backgroundColor: '#F5F5F5' }}>
      {/* Animated Background Gradient */}
      <motion.div
        className="fixed inset-0 pointer-events-none opacity-30"
        style={{
          background: `radial-gradient(600px at ${mousePosition.x}px ${mousePosition.y}px, rgba(212, 175, 55, 0.15), transparent 80%)`,
        }}
      />

      <Header />

      {/* Hero Section with Parallax */}
      <motion.section 
        className="relative w-full h-screen overflow-hidden"
        style={{ marginTop: '120px' }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8 }}
      >
        <motion.div
          className="absolute inset-0"
          initial={{ scale: 1.2 }}
          animate={{ scale: 1 }}
          transition={{ duration: 1.5 }}
        >
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1706016899218-ebe36844f70e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bml2ZXJzaXR5JTIwY2FtcHVzJTIwYnVpbGRpbmd8ZW58MXx8fHwxNzYyMDkzNDQ3fDA&ixlib=rb-4.1.0&q=80&w=1080"
            alt="Campus"
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        <motion.div 
          className="absolute inset-0"
          style={{ 
            background: 'linear-gradient(135deg, rgba(0, 51, 102, 0.85) 0%, rgba(128, 0, 0, 0.75) 100%)',
          }}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
        >
          <div className="max-w-7xl mx-auto px-6 h-full flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5, duration: 0.8 }}
            >
              <motion.div
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full mb-6"
                style={{ 
                  backgroundColor: 'rgba(212, 175, 55, 0.2)',
                  border: '2px solid #D4AF37',
                }}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.7 }}
              >
                <Sparkles className="w-4 h-4" style={{ color: '#D4AF37' }} />
                <span className="text-white">Admissions 2025 Now Open!</span>
              </motion.div>

              <h1 className="text-white mb-4" style={{ fontSize: '4rem', fontWeight: 'bold', lineHeight: '1.1' }}>
                <TextReveal>Your Future Starts Here</TextReveal>
                <br />
                <span 
                  className="inline-block"
                  style={{ 
                    background: 'linear-gradient(to right, #D4AF37, #FFD700)',
                    WebkitBackgroundClip: 'text',
                    WebkitTextFillColor: 'transparent',
                  }}
                >
                  <TypingText delay={1.5}>Transform Your Dreams ✨</TypingText>
                </span>
              </h1>

              <FadeInText delay={2}>
                <p className="text-white/90 mb-8" style={{ fontSize: '1.5rem', maxWidth: '700px', lineHeight: '1.6' }}>
                  Join 5000+ ambitious minds shaping the future at Regional College, Jaipur 🚀
                </p>
              </FadeInText>

              <motion.div 
                className="flex flex-wrap gap-4"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 2.5 }}
              >
                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    size="lg" 
                    className="px-10 py-7 relative overflow-hidden group"
                    style={{ 
                      backgroundColor: '#D4AF37',
                      color: '#003366',
                      fontWeight: 'bold',
                      fontSize: '1.2rem',
                      border: 'none',
                    }}
                  >
                    <span className="relative z-10">Apply Now 🎯</span>
                    <motion.div
                      className="absolute inset-0"
                      style={{ backgroundColor: '#FFD700' }}
                      initial={{ x: '-100%' }}
                      whileHover={{ x: 0 }}
                      transition={{ duration: 0.3 }}
                    />
                  </Button>
                </motion.div>

                <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
                  <Button 
                    size="lg" 
                    className="px-10 py-7 border-3 bg-transparent hover:bg-white/10 backdrop-blur-sm"
                    style={{ 
                      borderColor: 'white',
                      color: 'white',
                      fontWeight: 'bold',
                      fontSize: '1.2rem',
                    }}
                  >
                    Virtual Tour 🔍
                  </Button>
                </motion.div>
              </motion.div>
            </motion.div>
          </div>
        </motion.div>

        {/* Floating Particles */}
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full"
            style={{ 
              backgroundColor: i % 2 === 0 ? '#D4AF37' : '#ffffff',
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
            }}
            transition={{
              duration: 2 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </motion.section>

      {/* Stats Section */}
      <motion.section 
        className="py-20 relative overflow-hidden"
        style={{ 
          background: 'linear-gradient(135deg, #800000 0%, #a00000 100%)',
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="absolute inset-0 opacity-10">
          {[...Array(50)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                scale: [1, 2, 1],
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}
        </div>

        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                whileHover={{ scale: 1.1 }}
              >
                <motion.div 
                  className="text-white mb-2" 
                  style={{ fontSize: '3.5rem', fontWeight: 'bold' }}
                >
                  <AnimatedCounter end={stat.number} suffix={stat.suffix} />
                </motion.div>
                <div className="text-white/90" style={{ fontSize: '1.2rem' }}>
                  {stat.label}
                </div>
                <motion.div
                  className="mx-auto mt-3 h-1 rounded-full"
                  style={{ backgroundColor: '#D4AF37', width: '60px' }}
                  initial={{ scaleX: 0 }}
                  whileInView={{ scaleX: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 + 0.3, duration: 0.5 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </motion.section>

      {/* About Section */}
      <section className="py-24 px-6" style={{ backgroundColor: 'white' }}>
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <Badge className="mb-4" style={{ backgroundColor: '#D4AF37', color: '#003366' }}>
                About Regional College
              </Badge>
              <h2 style={{ color: '#800000', fontSize: '3rem', fontWeight: 'bold', marginBottom: '1.5rem' }}>
                <TextReveal>Excellence Since 2000</TextReveal>
              </h2>
              <FadeInText delay={0.3}>
                <p style={{ color: '#666', fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '1.5rem' }}>
                  Regional College, Jaipur stands as a beacon of academic excellence in Rajasthan. 
                  For over 25 years, we've been nurturing young minds and transforming them into 
                  industry leaders, innovators, and change-makers.
                </p>
              </FadeInText>
              <FadeInText delay={0.5}>
                <p style={{ color: '#666', fontSize: '1.2rem', lineHeight: '1.8', marginBottom: '2rem' }}>
                  Our commitment to quality education, state-of-the-art infrastructure, and holistic 
                  development has made us one of the most sought-after colleges in the region.
                </p>
              </FadeInText>

              <div className="grid grid-cols-2 gap-4">
                {[
                  { icon: Shield, text: 'NAAC A+ Accredited' },
                  { icon: Globe, text: 'International Collaborations' },
                  { icon: Trophy, text: 'Award Winning Faculty' },
                  { icon: Zap, text: 'Innovation Hub' },
                ].map((item, index) => (
                  <motion.div
                    key={index}
                    className="flex items-center gap-3 p-3 rounded-lg"
                    style={{ backgroundColor: '#F5F5F5' }}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.7 + index * 0.1 }}
                    whileHover={{ scale: 1.05, backgroundColor: '#003366' }}
                  >
                    <item.icon className="w-6 h-6" style={{ color: '#800000' }} />
                    <span style={{ color: '#003366', fontWeight: '600' }}>{item.text}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              className="relative"
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
            >
              <div className="relative rounded-2xl overflow-hidden">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1672912995257-0c8255289523?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2xsZWdlJTIwY2FtcHVzJTIwYWVyaWFsfGVufDF8fHx8MTc2MjE2NDQ2Mnww&ixlib=rb-4.1.0&q=80&w=1080"
                  alt="Campus Aerial View"
                  className="w-full h-[500px] object-cover"
                />
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 }}
                />
              </div>

              {/* Floating Stats */}
              <motion.div
                className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-2xl"
                initial={{ opacity: 0, scale: 0.5 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 1 }}
              >
                <div style={{ color: '#800000', fontSize: '2.5rem', fontWeight: 'bold' }}>40+</div>
                <div style={{ color: '#666' }}>Acre Campus</div>
              </motion.div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 px-6 relative">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              className="inline-block mb-4"
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              <Target className="w-12 h-12 mx-auto" style={{ color: '#800000' }} />
            </motion.div>
            <h2 style={{ color: '#800000', fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              <TextReveal>Why We're Different 💎</TextReveal>
            </h2>
            <FadeInText delay={0.5}>
              <p style={{ color: '#666', fontSize: '1.3rem', maxWidth: '800px', margin: '0 auto' }}>
                Not just another college - we're building the next generation of leaders
              </p>
            </FadeInText>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
              >
                <motion.div
                  whileHover={{ y: -10, scale: 1.03 }}
                  transition={{ type: 'spring', stiffness: 300 }}
                >
                  <Card className="text-center h-full relative overflow-hidden group border-2" style={{ backgroundColor: 'white' }}>
                    <motion.div
                      className="absolute inset-0 opacity-0 group-hover:opacity-10 transition-opacity"
                      style={{ background: `linear-gradient(135deg, ${feature.color} 0%, transparent 100%)` }}
                    />
                    
                    <CardHeader className="relative z-10">
                      <motion.div 
                        className="mx-auto w-20 h-20 rounded-2xl flex items-center justify-center mb-4 relative"
                        style={{ backgroundColor: feature.color }}
                        whileHover={{ rotate: 360 }}
                        transition={{ duration: 0.6 }}
                      >
                        <feature.icon className="w-10 h-10 text-white" />
                        <motion.div
                          className="absolute inset-0 rounded-2xl"
                          style={{ backgroundColor: 'rgba(255, 255, 255, 0.3)' }}
                          initial={{ scale: 0 }}
                          whileHover={{ scale: 1.5, opacity: 0 }}
                          transition={{ duration: 0.6 }}
                        />
                      </motion.div>
                      <CardTitle style={{ color: '#003366', fontSize: '1.4rem' }}>{feature.title}</CardTitle>
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <p style={{ color: '#666', fontSize: '1.05rem' }}>{feature.description}</p>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Departments Section */}
      <section className="py-24 px-6" style={{ backgroundColor: 'white' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 style={{ color: '#800000', fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              <TextReveal>Academic Departments</TextReveal>
            </h2>
            <FadeInText delay={0.5}>
              <p style={{ color: '#666', fontSize: '1.3rem' }}>
                Explore diverse fields of study
              </p>
            </FadeInText>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {departments.map((dept, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center group hover:shadow-2xl transition-all border-2">
                  <CardHeader>
                    <motion.div
                      className="mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4"
                      style={{ backgroundColor: '#F5F5F5' }}
                      whileHover={{ scale: 1.2, backgroundColor: '#003366' }}
                    >
                      <dept.icon className="w-8 h-8" style={{ color: '#800000' }} />
                    </motion.div>
                    <CardTitle style={{ color: '#003366', fontSize: '1.3rem' }}>
                      {dept.name}
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <Badge style={{ backgroundColor: '#D4AF37', color: '#003366' }}>
                      {dept.courses} Courses
                    </Badge>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses Section */}
      <section className="py-24 px-6 relative" style={{ backgroundColor: '#F5F5F5' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <TrendingUp className="w-12 h-12 mx-auto mb-4" style={{ color: '#800000' }} />
            </motion.div>
            <h2 style={{ color: '#800000', fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              <TextReveal>Programs That Elevate 🚀</TextReveal>
            </h2>
            <FadeInText delay={0.5}>
              <p style={{ color: '#666', fontSize: '1.3rem' }}>
                Choose your path to success
              </p>
            </FadeInText>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {courses.map((course, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.15, duration: 0.5 }}
              >
                <motion.div
                  whileHover={{ y: -8, rotateX: 5 }}
                  style={{ perspective: 1000 }}
                >
                  <Card className="relative overflow-hidden border-2 h-full group">
                    <motion.div
                      className={`absolute inset-0 bg-gradient-to-br ${course.gradient} opacity-0 group-hover:opacity-10 transition-opacity duration-500`}
                    />
                    
                    <motion.div
                      className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${course.gradient}`}
                      initial={{ scaleX: 0 }}
                      whileInView={{ scaleX: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: index * 0.15 + 0.3, duration: 0.8 }}
                    />

                    <CardHeader className="relative z-10">
                      <div className="flex items-start justify-between">
                        <div className="flex-1">
                          <CardTitle style={{ color: '#003366', marginBottom: '0.5rem', fontSize: '1.6rem' }}>
                            {course.title}
                          </CardTitle>
                          <CardDescription style={{ color: '#800000', fontWeight: '600', fontSize: '1.1rem' }}>
                            ⏱️ Duration: {course.duration}
                          </CardDescription>
                        </div>
                        <motion.div
                          animate={{ rotate: [0, 10, -10, 0] }}
                          transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                        >
                          <GraduationCap className="w-10 h-10" style={{ color: '#D4AF37' }} />
                        </motion.div>
                      </div>
                    </CardHeader>
                    <CardContent className="relative z-10">
                      <p style={{ color: '#666', fontSize: '1.1rem', marginBottom: '1rem' }}>
                        {course.description}
                      </p>
                      
                      <div className="mb-4">
                        <p style={{ color: '#003366', fontWeight: '600', marginBottom: '0.5rem' }}>
                          Key Subjects:
                        </p>
                        <div className="flex flex-wrap gap-2">
                          {course.subjects.map((subject, i) => (
                            <Badge key={i} variant="outline" style={{ borderColor: '#D4AF37', color: '#666' }}>
                              {subject}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
                        <Button 
                          className="w-full py-6 relative overflow-hidden group"
                          style={{ 
                            backgroundColor: '#003366',
                            color: 'white',
                            fontSize: '1.1rem',
                          }}
                        >
                          <span className="relative z-10">Learn More →</span>
                          <motion.div
                            className="absolute inset-0"
                            style={{ backgroundColor: '#800000' }}
                            initial={{ x: '-100%' }}
                            whileHover={{ x: 0 }}
                            transition={{ duration: 0.3 }}
                          />
                        </Button>
                      </motion.div>
                    </CardContent>
                  </Card>
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Facilities Section */}
      <section className="py-24 px-6" style={{ backgroundColor: 'white' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 style={{ color: '#800000', fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              <TextReveal>World-Class Facilities 🏛️</TextReveal>
            </h2>
            <FadeInText delay={0.5}>
              <p style={{ color: '#666', fontSize: '1.3rem' }}>
                Infrastructure that inspires excellence
              </p>
            </FadeInText>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {facilities.map((facility, index) => (
              <motion.div
                key={index}
                className="relative rounded-2xl overflow-hidden group cursor-pointer"
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                whileHover={{ scale: 1.03 }}
              >
                <div className="relative h-96">
                  <ImageWithFallback
                    src={facility.image}
                    alt={facility.title}
                    className="w-full h-full object-cover"
                  />
                  
                  <motion.div
                    className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/50 to-transparent"
                    initial={{ opacity: 0.7 }}
                    whileHover={{ opacity: 1 }}
                  />

                  <div className="absolute inset-0 p-8 flex flex-col justify-end">
                    <motion.div
                      className="inline-flex items-center justify-center w-16 h-16 rounded-full mb-4"
                      style={{ backgroundColor: '#D4AF37' }}
                      whileHover={{ rotate: 360, scale: 1.2 }}
                      transition={{ duration: 0.6 }}
                    >
                      <facility.icon className="w-8 h-8" style={{ color: '#003366' }} />
                    </motion.div>
                    
                    <h3 className="text-white mb-2" style={{ fontSize: '1.8rem', fontWeight: 'bold' }}>
                      {facility.title}
                    </h3>
                    <p className="text-white/90" style={{ fontSize: '1.1rem' }}>
                      {facility.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Admission Process */}
      <section className="py-24 px-6 relative" style={{ backgroundColor: '#F5F5F5' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 style={{ color: '#800000', fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              <TextReveal>Admission Process 📝</TextReveal>
            </h2>
            <FadeInText delay={0.5}>
              <p style={{ color: '#666', fontSize: '1.3rem' }}>
                Your journey to excellence in 5 simple steps
              </p>
            </FadeInText>
          </motion.div>

          <div className="relative">
            {/* Connection Line */}
            <div className="hidden md:block absolute top-1/2 left-0 right-0 h-1" style={{ backgroundColor: '#D4AF37', transform: 'translateY(-50%)' }} />

            <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
              {admissionSteps.map((step, index) => (
                <motion.div
                  key={index}
                  className="relative"
                  initial={{ opacity: 0, y: 50 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.2 }}
                >
                  <motion.div
                    className="relative z-10 bg-white rounded-xl p-6 text-center shadow-lg"
                    whileHover={{ y: -10, scale: 1.05 }}
                  >
                    <motion.div
                      className="mx-auto w-16 h-16 rounded-full flex items-center justify-center mb-4"
                      style={{ backgroundColor: '#003366', color: 'white', fontSize: '1.5rem', fontWeight: 'bold' }}
                      whileHover={{ scale: 1.2, backgroundColor: '#D4AF37' }}
                    >
                      {step.step}
                    </motion.div>
                    <h3 style={{ color: '#800000', fontSize: '1.2rem', fontWeight: 'bold', marginBottom: '0.5rem' }}>
                      {step.title}
                    </h3>
                    <p style={{ color: '#666', fontSize: '0.95rem' }}>
                      {step.description}
                    </p>
                  </motion.div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Events Section */}
      <section className="py-24 px-6" style={{ backgroundColor: 'white' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 style={{ color: '#800000', fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              <TextReveal>Upcoming Events 📅</TextReveal>
            </h2>
            <FadeInText delay={0.5}>
              <p style={{ color: '#666', fontSize: '1.3rem' }}>
                Be part of something amazing
              </p>
            </FadeInText>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {events.map((event, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="h-full hover:shadow-2xl transition-all border-2">
                  <CardHeader>
                    <div className="flex items-start justify-between mb-3">
                      <Badge style={{ backgroundColor: '#D4AF37', color: '#003366' }}>
                        {event.type}
                      </Badge>
                      <Calendar className="w-6 h-6" style={{ color: '#800000' }} />
                    </div>
                    <CardTitle style={{ color: '#003366', fontSize: '1.5rem', marginBottom: '0.5rem' }}>
                      {event.title}
                    </CardTitle>
                    <div className="flex items-center gap-2 text-sm" style={{ color: '#666' }}>
                      <Clock className="w-4 h-4" />
                      <span>{event.date}</span>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p style={{ color: '#666', fontSize: '1.05rem' }}>
                      {event.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-24 px-6 relative overflow-hidden" style={{ backgroundColor: '#003366' }}>
        <div className="max-w-7xl mx-auto relative z-10">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 className="text-white mb-4" style={{ fontSize: '3.5rem', fontWeight: 'bold' }}>
              <TextReveal>Student Success Stories 🌟</TextReveal>
            </h2>
            <FadeInText delay={0.5}>
              <p className="text-white/90" style={{ fontSize: '1.3rem' }}>
                Hear from our amazing students
              </p>
            </FadeInText>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
              >
                <Card className="h-full relative overflow-hidden">
                  <Quote className="absolute top-4 right-4 w-12 h-12 opacity-10" style={{ color: '#D4AF37' }} />
                  
                  <CardHeader>
                    <div className="flex gap-1 mb-3">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-5 h-5 fill-current" style={{ color: '#D4AF37' }} />
                      ))}
                    </div>
                    <p style={{ color: '#666', fontSize: '1.1rem', lineHeight: '1.7', fontStyle: 'italic' }}>
                      "{testimonial.content}"
                    </p>
                  </CardHeader>
                  <CardContent>
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-full flex items-center justify-center" style={{ backgroundColor: '#003366', color: 'white', fontSize: '1.2rem', fontWeight: 'bold' }}>
                        {testimonial.name.charAt(0)}
                      </div>
                      <div>
                        <p style={{ color: '#003366', fontWeight: 'bold' }}>{testimonial.name}</p>
                        <p style={{ color: '#800000', fontSize: '0.9rem' }}>{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      <section className="py-24 px-6 relative" style={{ backgroundColor: '#F5F5F5' }}>
        <div className="max-w-7xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 style={{ color: '#800000', fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              <TextReveal>Campus Vibes 📸</TextReveal>
            </h2>
            <FadeInText delay={0.5}>
              <p style={{ color: '#666', fontSize: '1.3rem' }}>
                Where memories are made
              </p>
            </FadeInText>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              { 
                src: "https://images.unsplash.com/photo-1722248540590-ba8b7af1d7b2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzdHVkZW50cyUyMHN0dWR5aW5nJTIwbGlicmFyeXxlbnwxfHx8fDE3NjIxNjA1ODV8MA&ixlib=rb-4.1.0&q=80&w=1080",
                alt: "Library",
                label: "State-of-the-art Library"
              },
              { 
                src: "https://images.unsplash.com/photo-1660485345088-c398363c1f45?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxncmFkdWF0aW9uJTIwY2VyZW1vbnklMjBjZWxlYnJhdGlvbnxlbnwxfHx8fDE3NjIxNTQ5NzR8MA&ixlib=rb-4.1.0&q=80&w=1080",
                alt: "Graduation",
                label: "Graduation Celebrations"
              },
              { 
                src: "https://images.unsplash.com/photo-1758270704021-361c165d68fd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhY2FkZW1pYyUyMGNsYXNzcm9vbSUyMGxlYXJuaW5nfGVufDF8fHx8MTc2MjE2NTYxOHww&ixlib=rb-4.1.0&q=80&w=1080",
                alt: "Classroom",
                label: "Interactive Learning"
              }
            ].map((image, index) => (
              <motion.div
                key={index}
                className="relative rounded-2xl overflow-hidden group cursor-pointer"
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2, duration: 0.5 }}
                whileHover={{ scale: 1.05, zIndex: 10 }}
              >
                <ImageWithFallback
                  src={image.src}
                  alt={image.alt}
                  className="w-full h-80 object-cover"
                />
                
                <motion.div
                  className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-6"
                  initial={{ opacity: 0 }}
                  whileHover={{ opacity: 1 }}
                  transition={{ duration: 0.3 }}
                >
                  <motion.p 
                    className="text-white"
                    style={{ fontSize: '1.3rem', fontWeight: 'bold' }}
                    initial={{ y: 20, opacity: 0 }}
                    whileHover={{ y: 0, opacity: 1 }}
                    transition={{ duration: 0.3 }}
                  >
                    {image.label}
                  </motion.p>
                </motion.div>

                <motion.div
                  className="absolute top-4 right-4 w-12 h-12 rounded-full"
                  style={{ backgroundColor: '#D4AF37' }}
                  initial={{ scale: 0 }}
                  whileHover={{ scale: 1, rotate: 360 }}
                  transition={{ duration: 0.5 }}
                />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-24 px-6" style={{ backgroundColor: 'white' }}>
        <div className="max-w-4xl mx-auto">
          <motion.div 
            className="text-center mb-16"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
          >
            <h2 style={{ color: '#800000', fontSize: '3.5rem', fontWeight: 'bold', marginBottom: '1rem' }}>
              <TextReveal>Got Questions? ❓</TextReveal>
            </h2>
            <FadeInText delay={0.5}>
              <p style={{ color: '#666', fontSize: '1.3rem' }}>
                We've got answers
              </p>
            </FadeInText>
          </motion.div>

          <Accordion type="single" collapsible className="space-y-4">
            {faqs.map((faq, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
              >
                <AccordionItem 
                  value={`item-${index}`} 
                  className="border-2 rounded-lg px-6"
                  style={{ borderColor: '#D4AF37' }}
                >
                  <AccordionTrigger style={{ color: '#003366', fontSize: '1.2rem', fontWeight: '600' }}>
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent style={{ color: '#666', fontSize: '1.05rem', lineHeight: '1.7' }}>
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              </motion.div>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Logo Showcase Section */}
      <LogoShowcase />

      {/* CTA Section */}
      <motion.section 
        className="py-32 px-6 relative overflow-hidden"
        style={{ 
          background: 'linear-gradient(135deg, #003366 0%, #004080 100%)',
        }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: `${200 + i * 100}px`,
              height: `${200 + i * 100}px`,
              border: '2px solid rgba(212, 175, 55, 0.2)',
              left: '50%',
              top: '50%',
              x: '-50%',
              y: '-50%',
            }}
            animate={{
              scale: [1, 1.2, 1],
              opacity: [0.3, 0.1, 0.3],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}

        <div className="max-w-4xl mx-auto text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <motion.h2 
              className="text-white mb-6" 
              style={{ fontSize: '4rem', fontWeight: 'bold', lineHeight: '1.2' }}
              animate={{ scale: [1, 1.02, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <TextReveal>Ready to Level Up? 🎯</TextReveal>
            </motion.h2>
            <FadeInText delay={1}>
              <p className="text-white/90 mb-10" style={{ fontSize: '1.5rem', maxWidth: '700px', margin: '0 auto 3rem' }}>
                Don't just dream it, BE it. Join Regional College and unlock your full potential 🔓
              </p>
            </FadeInText>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <Button 
                size="lg" 
                className="px-16 py-8 relative overflow-hidden group"
                style={{ 
                  backgroundColor: '#D4AF37',
                  color: '#003366',
                  fontWeight: 'bold',
                  fontSize: '1.4rem',
                  boxShadow: '0 0 30px rgba(212, 175, 55, 0.5)',
                }}
              >
                <span className="relative z-10 flex items-center gap-3">
                  <Sparkles className="w-6 h-6" />
                  Apply for Admission 2025
                  <Sparkles className="w-6 h-6" />
                </span>
                <motion.div
                  className="absolute inset-0"
                  style={{ backgroundColor: '#FFD700' }}
                  animate={{
                    scale: [1, 1.2, 1],
                    opacity: [1, 0.8, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                  }}
                />
              </Button>
            </motion.div>

            <motion.p 
              className="text-white/70 mt-6"
              style={{ fontSize: '1.1rem' }}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5 }}
            >
              🔥 Limited Seats Available - Apply Before It's Too Late!
            </motion.p>
          </motion.div>
        </div>
      </motion.section>

      {/* Footer */}
      <motion.footer 
        className="py-16 px-6" 
        style={{ backgroundColor: '#1a1a1a' }}
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
            >
              <div className="mb-4">
                <LogoBadge size="lg" />
              </div>
              <h3 className="text-white mb-2" style={{ fontSize: '1.3rem', fontWeight: 'bold' }}>
                Regional College
              </h3>
              <p className="text-white/70 mb-4" style={{ lineHeight: '1.6' }}>
                Excellence in education since 2000. Empowering students to achieve their dreams. 🌟
              </p>
              <div className="flex gap-3">
                {[Heart, Star, Trophy].map((Icon, i) => (
                  <motion.div
                    key={i}
                    className="w-10 h-10 rounded-full flex items-center justify-center cursor-pointer"
                    style={{ backgroundColor: '#D4AF37' }}
                    whileHover={{ scale: 1.2, rotate: 360 }}
                  >
                    <Icon className="w-5 h-5" style={{ color: '#003366' }} />
                  </motion.div>
                ))}
              </div>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
            >
              <h4 className="text-white mb-4" style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                Quick Links
              </h4>
              <ul className="space-y-3">
                {['About Us', 'Admissions', 'Academics', 'Campus', 'Placements', 'Contact'].map((link, i) => (
                  <motion.li 
                    key={link}
                    whileHover={{ x: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <a href="#" className="text-white/70 hover:text-[#D4AF37] transition-colors flex items-center gap-2">
                      <ArrowRight className="w-4 h-4" />
                      {link}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
            >
              <h4 className="text-white mb-4" style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                Programs
              </h4>
              <ul className="space-y-3">
                {['B.A.', 'B.Sc.', 'B.Com', 'M.A.', 'M.Sc.', 'M.Com'].map((program, i) => (
                  <motion.li 
                    key={program}
                    whileHover={{ x: 5 }}
                    transition={{ type: 'spring', stiffness: 300 }}
                  >
                    <a href="#" className="text-white/70 hover:text-[#D4AF37] transition-colors flex items-center gap-2">
                      <CheckCircle className="w-4 h-4" />
                      {program}
                    </a>
                  </motion.li>
                ))}
              </ul>
            </motion.div>
            
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
            >
              <h4 className="text-white mb-4" style={{ fontSize: '1.2rem', fontWeight: 'bold' }}>
                Get In Touch
              </h4>
              <div className="space-y-4">
                <motion.a 
                  href="tel:01412771731" 
                  className="flex items-center gap-3 text-white/70 hover:text-[#D4AF37] transition-colors"
                  whileHover={{ x: 5 }}
                >
                  <Phone className="w-5 h-5" />
                  <span>0141-2771731</span>
                </motion.a>
                <motion.a 
                  href="mailto:info@regional-college.com" 
                  className="flex items-center gap-3 text-white/70 hover:text-[#D4AF37] transition-colors"
                  whileHover={{ x: 5 }}
                >
                  <Mail className="w-5 h-5" />
                  <span>info@regional-college.com</span>
                </motion.a>
                <motion.p 
                  className="flex items-start gap-3 text-white/70"
                  whileHover={{ x: 5 }}
                >
                  <MapPin className="w-5 h-5 mt-1" />
                  <span>Regional College Campus<br />Jaipur, Rajasthan, India</span>
                </motion.p>
              </div>
            </motion.div>
          </div>
          
          <motion.div 
            className="border-t border-white/20 pt-8"
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6 }}
          >
            <div className="flex flex-col md:flex-row justify-between items-center gap-4">
              <p className="text-white/60 text-center md:text-left">
                © 2025 Regional College, Jaipur. All rights reserved. Made with ❤️
              </p>
              <div className="flex gap-4 text-white/60">
                <a href="#" className="hover:text-[#D4AF37] transition-colors">Privacy Policy</a>
                <span>•</span>
                <a href="#" className="hover:text-[#D4AF37] transition-colors">Terms of Service</a>
              </div>
            </div>
          </motion.div>
        </div>
      </motion.footer>
    </div>
  );
}
