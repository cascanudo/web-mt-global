import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { 
  Menu, X, ArrowRight, ChevronDown, Phone, Mail, MapPin, 
  Box, Truck, Shield, Zap, Droplets, Star, Award, Clock,
  Facebook, Instagram, Linkedin, Twitter, CheckCircle, Globe,
  TrendingUp, Users, Warehouse, Package
} from 'lucide-react';

// ============================================
// TYPES & INTERFACES
// ============================================
interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
}

interface Product {
  id: number;
  name: string;
  subtitle: string;
  price: string;
  image: string;
  description: string;
  benefits: string[];
  color: string;
}

// ============================================
// PARTICLE NETWORK BACKGROUND
// ============================================
const ParticleNetwork = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const particlesRef = useRef<Particle[]>([]);
  const mouseRef = useRef({ x: 0, y: 0 });
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize);

    const particleCount = Math.min(80, Math.floor(window.innerWidth / 20));
    particlesRef.current = Array.from({ length: particleCount }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      vx: (Math.random() - 0.5) * 0.5,
      vy: (Math.random() - 0.5) * 0.5,
      radius: Math.random() * 2 + 1,
    }));

    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY };
    };
    window.addEventListener('mousemove', handleMouseMove);

    const animate = () => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.05)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      particlesRef.current.forEach((particle, i) => {
        particle.x += particle.vx;
        particle.y += particle.vy;

        if (particle.x < 0 || particle.x > canvas.width) particle.vx *= -1;
        if (particle.y < 0 || particle.y > canvas.height) particle.vy *= -1;

        const dx = mouseRef.current.x - particle.x;
        const dy = mouseRef.current.y - particle.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 150) {
          particle.x -= dx * 0.01;
          particle.y -= dy * 0.01;
        }

        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.radius, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0, 240, 255, 0.6)';
        ctx.fill();

        particlesRef.current.slice(i + 1).forEach((other) => {
          const dx = particle.x - other.x;
          const dy = particle.y - other.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < 120) {
            ctx.beginPath();
            ctx.moveTo(particle.x, particle.y);
            ctx.lineTo(other.x, other.y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${0.2 * (1 - distance / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.stroke();
          }
        });
      });

      animationRef.current = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', handleMouseMove);
      if (animationRef.current) cancelAnimationFrame(animationRef.current);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none z-0"
      style={{ background: 'transparent' }}
    />
  );
};

// ============================================
// AURORA BACKGROUND
// ============================================
const AuroraBackground = () => {
  return (
    <div className="fixed inset-0 z-0 overflow-hidden pointer-events-none">
      <div className="absolute top-0 left-1/4 w-[800px] h-[800px] bg-cyan-500/10 rounded-full blur-[150px] animate-pulse" />
      <div className="absolute bottom-0 right-1/4 w-[600px] h-[600px] bg-violet-500/10 rounded-full blur-[150px] animate-pulse" style={{ animationDelay: '1s' }} />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[1000px] bg-blue-500/5 rounded-full blur-[200px]" />
    </div>
  );
};

// ============================================
// FLOATING ISLAND NAVBAR
// ============================================
const FloatingNavbar = ({ activeSection, scrollToSection }: { activeSection: string; scrollToSection: (id: string) => void }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'inicio', label: 'Inicio' },
    { id: 'nosotros', label: 'Nosotros' },
    { id: 'servicios', label: 'Servicios' },
    { id: 'hidrosilver', label: 'HidroSilver' },
    { id: 'contacto', label: 'Contacto' },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -100, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
          isScrolled 
            ? 'w-[95%] max-w-5xl bg-black/80 backdrop-blur-xl border border-white/10 shadow-2xl shadow-cyan-500/10' 
            : 'w-auto bg-transparent'
        } rounded-full px-6 py-3`}
      >
        <div className="flex items-center justify-between gap-8">
          <motion.div 
            className="flex items-center gap-3"
            whileHover={{ scale: 1.05 }}
          >
            <img 
              src="/images/logo-mt.jpg" 
              alt="MT Global" 
              className="h-10 w-auto rounded-lg"
            />
            {isScrolled && (
              <span className="text-white font-bold text-lg hidden sm:block">
                MT Global
              </span>
            )}
          </motion.div>

          <div className="hidden md:flex items-center gap-1">
            {navItems.map((item) => (
              <motion.button
                key={item.id}
                onClick={() => scrollToSection(item.id)}
                className={`relative px-4 py-2 text-sm font-medium transition-colors rounded-full ${
                  activeSection === item.id ? 'text-cyan-400' : 'text-white/70 hover:text-white'
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {activeSection === item.id && (
                  <motion.div
                    layoutId="navIndicator"
                    className="absolute inset-0 bg-cyan-500/20 rounded-full"
                    transition={{ type: 'spring', bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
              </motion.button>
            ))}
          </div>

          <motion.button
            className="md:hidden p-2 text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            whileTap={{ scale: 0.9 }}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </motion.button>
        </div>
      </motion.nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-x-4 top-20 z-40 bg-black/95 backdrop-blur-xl border border-white/10 rounded-2xl p-6 md:hidden"
          >
            <div className="flex flex-col gap-2">
              {navItems.map((item) => (
                <motion.button
                  key={item.id}
                  onClick={() => {
                    scrollToSection(item.id);
                    setMobileMenuOpen(false);
                  }}
                  className={`px-4 py-3 text-left rounded-xl transition-colors ${
                    activeSection === item.id 
                      ? 'bg-cyan-500/20 text-cyan-400' 
                      : 'text-white/70 hover:bg-white/5 hover:text-white'
                  }`}
                  whileTap={{ scale: 0.98 }}
                >
                  {item.label}
                </motion.button>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

// ============================================
// GRID BEAM HERO SECTION
// ============================================
const GridBeamHero = ({ scrollToSection }: { scrollToSection: (id: string) => void }) => {
  const { scrollY } = useScroll();
  const y1 = useTransform(scrollY, [0, 500], [0, 150]);
  const y2 = useTransform(scrollY, [0, 500], [0, -100]);
  const opacity = useTransform(scrollY, [0, 400], [1, 0]);

  return (
    <section id="inicio" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 opacity-20"
          style={{
            backgroundImage: `
              linear-gradient(rgba(0, 240, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(0, 240, 255, 0.1) 1px, transparent 1px)
            `,
            backgroundSize: '60px 60px',
          }}
        />
        <motion.div
          className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-cyan-500/50 to-transparent"
          animate={{ opacity: [0.3, 0.8, 0.3] }}
          transition={{ duration: 3, repeat: Infinity }}
          style={{ y: y1 }}
        />
        <motion.div
          className="absolute top-0 right-1/3 w-px h-full bg-gradient-to-b from-transparent via-violet-500/50 to-transparent"
          animate={{ opacity: [0.3, 0.6, 0.3] }}
          transition={{ duration: 4, repeat: Infinity, delay: 1 }}
          style={{ y: y2 }}
        />
        <motion.div
          className="absolute top-1/3 left-0 w-full h-px bg-gradient-to-r from-transparent via-cyan-500/30 to-transparent"
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 5, repeat: Infinity }}
        />
      </div>

      <motion.div 
        className="relative z-10 text-center px-4 max-w-6xl mx-auto"
        style={{ opacity }}
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-cyan-500/10 border border-cyan-500/30 mb-8"
        >
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-cyan-400 text-sm font-medium">Distribuidores Oficiales del Sur del Perú</span>
        </motion.div>

        <div className="overflow-hidden mb-6">
          <motion.h1
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-5xl sm:text-7xl md:text-8xl font-bold text-white tracking-tight"
          >
            <span className="bg-gradient-to-r from-white via-cyan-200 to-white bg-clip-text text-transparent">
              MT Global
            </span>
          </motion.h1>
        </div>
        
        <div className="overflow-hidden mb-8">
          <motion.h2
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-3xl sm:text-4xl md:text-5xl font-light text-white/80"
          >
            Enterprises <span className="text-cyan-400 font-semibold">S.A.C.</span>
          </motion.h2>
        </div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="text-xl text-white/60 max-w-2xl mx-auto mb-12"
        >
          Logística, distribución y productos de bienestar para todo el sur del Perú
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <motion.button
            onClick={() => scrollToSection('servicios')}
            className="group relative px-8 py-4 bg-cyan-500 text-black font-semibold rounded-full overflow-hidden"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            <span className="relative z-10 flex items-center justify-center gap-2">
              Nuestros Servicios
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </span>
            <motion.div
              className="absolute inset-0 bg-white"
              initial={{ x: '-100%' }}
              whileHover={{ x: 0 }}
              transition={{ duration: 0.3 }}
            />
          </motion.button>
          
          <motion.button
            onClick={() => scrollToSection('hidrosilver')}
            className="px-8 py-4 border border-white/30 text-white font-semibold rounded-full hover:bg-white/10 transition-colors"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            Conoce HidroSilver
          </motion.button>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-8"
        >
          {[
            { value: '5+', label: 'Años de Experiencia' },
            { value: '1000+', label: 'Clientes Satisfechos' },
            { value: '50+', label: 'Distritos Cubiertos' },
            { value: '24/7', label: 'Disponibilidad' },
          ].map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 1.2 + index * 0.1 }}
              className="text-center"
            >
              <div className="text-3xl md:text-4xl font-bold text-cyan-400 mb-1">{stat.value}</div>
              <div className="text-sm text-white/50">{stat.label}</div>
            </motion.div>
          ))}
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <motion.div
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-white/40"
        >
          <span className="text-xs uppercase tracking-widest">Scroll</span>
          <ChevronDown className="w-5 h-5" />
        </motion.div>
      </motion.div>
    </section>
  );
};

// ============================================
// TEXT REVEAL ANIMATION COMPONENT
// ============================================
const TextReveal = ({ children, className = '', delay = 0 }: { children: string; className?: string; delay?: number }) => {
  const words = children.split(' ');
  
  return (
    <div className={className}>
      {words.map((word, i) => (
        <span key={i} className="inline-block overflow-hidden mr-[0.25em]">
          <motion.span
            initial={{ y: '100%' }}
            whileInView={{ y: 0 }}
            viewport={{ once: true }}
            transition={{ 
              duration: 0.5, 
              delay: delay + i * 0.05,
              ease: [0.16, 1, 0.3, 1]
            }}
            className="inline-block"
          >
            {word}
          </motion.span>
        </span>
      ))}
    </div>
  );
};

// ============================================
// NOSOTROS SECTION
// ============================================
const NosotrosSection = () => {
  const founders = [
    { name: 'Mauricio Tenorio', role: 'Co-Fundador' },
    { name: 'Gabriel Chávez', role: 'Co-Fundador' },
  ];

  return (
    <section id="nosotros" className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-4"
          >
            Quiénes Somos
          </motion.span>
          <TextReveal 
            className="text-4xl md:text-6xl font-bold text-white"
            delay={0.2}
          >
            Innovación y Compromiso
          </TextReveal>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="relative aspect-square rounded-3xl overflow-hidden bg-white/5">
              <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/20 to-violet-500/20" />
              <img 
                src="/images/logo-mt.jpg" 
                alt="MT Global Enterprises"
                className="w-full h-full object-contain p-8"
              />
              <motion.div
                className="absolute -top-4 -right-4 w-24 h-24 border-2 border-cyan-500/30 rounded-xl"
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              />
              <motion.div
                className="absolute -bottom-4 -left-4 w-16 h-16 bg-cyan-500/20 rounded-full blur-xl"
                animate={{ scale: [1, 1.2, 1] }}
                transition={{ duration: 3, repeat: Infinity }}
              />
            </div>

            <div className="mt-8 flex gap-4 justify-center">
              {founders.map((founder, index) => (
                <motion.div
                  key={founder.name}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.5 + index * 0.1 }}
                  className="text-center px-6 py-4 bg-white/5 backdrop-blur-sm rounded-2xl border border-white/10"
                >
                  <div className="font-semibold text-white">{founder.name}</div>
                  <div className="text-sm text-cyan-400">{founder.role}</div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-6"
          >
            <p className="text-xl text-white/80 leading-relaxed">
              MT Global Enterprises S.A.C. nació con la visión de transformar la distribución logística en el sur del Perú. Fundada por <span className="text-cyan-400 font-semibold">Mauricio Tenorio</span> y <span className="text-cyan-400 font-semibold">Gabriel Chávez</span>, nuestra empresa combina tecnología de punta con un servicio personalizado.
            </p>
            
            <p className="text-white/60 leading-relaxed">
              Nos especializamos en el almacenamiento, transporte y distribución de productos de alta calidad, incluyendo nuestra exclusiva línea de productos de bienestar HidroSilver, elaborados con plata y oro coloidal de grado farmacéutico.
            </p>

            <div className="grid sm:grid-cols-2 gap-4 pt-6">
              {[
                { icon: Shield, text: 'Productos Certificados FDA' },
                { icon: Clock, text: 'Entregas Puntuales' },
                { icon: Users, text: 'Atención Personalizada' },
                { icon: Globe, text: 'Cobertura Regional' },
              ].map((feature, index) => (
                <motion.div
                  key={feature.text}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.6 + index * 0.1 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-10 h-10 rounded-lg bg-cyan-500/10 flex items-center justify-center">
                    <feature.icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <span className="text-white/70">{feature.text}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ============================================
// BENTO GRID SERVICES
// ============================================
const BentoServices = () => {
  const services = [
    {
      id: 1,
      title: 'Almacenamiento Seguro',
      description: 'Instalaciones modernas con control de temperatura y seguridad 24/7 para tus productos.',
      icon: Warehouse,
      features: ['Climatización controlada', 'Vigilancia permanente', 'Inventario digital'],
      size: 'large',
      gradient: 'from-cyan-500/20 to-blue-500/20',
    },
    {
      id: 2,
      title: 'Distribución Express',
      description: 'Red logística que cubre todo el sur del Perú con entregas rápidas y seguras.',
      icon: Truck,
      features: ['Cobertura regional', 'Rastreo en tiempo real', 'Entrega 24-48h'],
      size: 'medium',
      gradient: 'from-violet-500/20 to-purple-500/20',
    },
    {
      id: 3,
      title: 'Gestión de Inventario',
      description: 'Sistema digital avanzado para control total de tu stock.',
      icon: Package,
      features: ['Reportes automáticos', 'Alertas de stock', 'Integración API'],
      size: 'medium',
      gradient: 'from-emerald-500/20 to-teal-500/20',
    },
    {
      id: 4,
      title: 'Consultoría Logística',
      description: 'Asesoría experta para optimizar tu cadena de suministro.',
      icon: TrendingUp,
      features: ['Análisis de procesos', 'Optimización', 'Capacitación'],
      size: 'small',
      gradient: 'from-amber-500/20 to-orange-500/20',
    },
    {
      id: 5,
      title: 'Embalaje Especializado',
      description: 'Protección profesional para productos delicados.',
      icon: Box,
      features: ['Materiales premium', 'Diseño personalizado', 'Etiquetado'],
      size: 'small',
      gradient: 'from-rose-500/20 to-pink-500/20',
    },
  ];

  return (
    <section id="servicios" className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-4"
          >
            Nuestros Servicios
          </motion.span>
          <TextReveal 
            className="text-4xl md:text-6xl font-bold text-white mb-6"
            delay={0.2}
          >
            Soluciones Integrales
          </TextReveal>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-white/60 max-w-2xl mx-auto"
          >
            Ofrecemos un ecosistema completo de servicios logísticos diseñados para impulsar tu negocio
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 auto-rows-[280px]">
          {services.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`relative group rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-sm ${
                service.size === 'large' ? 'md:col-span-2 md:row-span-2' : 
                service.size === 'medium' ? 'md:col-span-1 md:row-span-2' : ''
              }`}
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${service.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              
              <div className="relative h-full p-8 flex flex-col">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-cyan-500/20 transition-all duration-300">
                  <service.icon className="w-7 h-7 text-cyan-400" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3">{service.title}</h3>
                <p className="text-white/60 mb-6 flex-grow">{service.description}</p>
                
                <ul className="space-y-2">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-white/50">
                      <CheckCircle className="w-4 h-4 text-cyan-400" />
                      {feature}
                    </li>
                  ))}
                </ul>

                <motion.div
                  className="absolute bottom-8 right-8 w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                  whileHover={{ scale: 1.1 }}
                >
                  <ArrowRight className="w-5 h-5 text-cyan-400" />
                </motion.div>
              </div>

              <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-cyan-500/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

// ============================================
// TILT 3D PRODUCT CARD
// ============================================
const TiltProductCard = ({ product, index }: { product: Product; index: number }) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [rotateX, setRotateX] = useState(0);
  const [rotateY, setRotateY] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const mouseX = e.clientX - centerX;
    const mouseY = e.clientY - centerY;
    
    setRotateX((-mouseY / (rect.height / 2)) * 15);
    setRotateY((mouseX / (rect.width / 2)) * 15);
  };

  const handleMouseLeave = () => {
    setRotateX(0);
    setRotateY(0);
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.2 }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={{
        transform: `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`,
        transformStyle: 'preserve-3d',
      }}
      className="group relative"
    >
      <div className={`relative rounded-3xl overflow-hidden border border-white/10 bg-gradient-to-br ${product.color} p-1`}>
        <div className="bg-black/90 rounded-[22px] p-6 h-full">
          <div className="relative aspect-square mb-6 rounded-2xl overflow-hidden bg-white/5">
            <motion.img
              src={product.image}
              alt={product.name}
              className="w-full h-full object-contain p-4"
              style={{ transform: 'translateZ(50px)' }}
              whileHover={{ scale: 1.1, rotate: [0, -5, 5, 0] }}
              transition={{ duration: 0.5 }}
            />
            <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>

          <div style={{ transform: 'translateZ(30px)' }}>
            <div className="text-sm text-cyan-400 font-medium mb-2">{product.subtitle}</div>
            <h3 className="text-2xl font-bold text-white mb-2">{product.name}</h3>
            <p className="text-white/60 text-sm mb-4">{product.description}</p>
            
            <ul className="space-y-2 mb-6">
              {product.benefits.map((benefit, i) => (
                <li key={i} className="flex items-center gap-2 text-sm text-white/70">
                  <Star className="w-4 h-4 text-cyan-400 fill-cyan-400" />
                  {benefit}
                </li>
              ))}
            </ul>

            <div className="flex items-center justify-between">
              <div>
                <span className="text-3xl font-bold text-white">S/ {product.price}</span>
                <span className="text-white/50 text-sm ml-2">1 Litro</span>
              </div>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="px-6 py-3 bg-cyan-500 text-black font-semibold rounded-full hover:bg-cyan-400 transition-colors"
              >
                Comprar
              </motion.button>
            </div>
          </div>

          <motion.div
            className="absolute top-4 right-4 px-3 py-1 bg-cyan-500/20 backdrop-blur-sm rounded-full border border-cyan-500/30"
            style={{ transform: 'translateZ(60px)' }}
            animate={{ y: [0, -5, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <span className="text-xs text-cyan-400 font-medium">FDA Certified</span>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

// ============================================
// HIDROSILVER SECTION
// ============================================
const HidroSilverSection = () => {
  const products: Product[] = [
    {
      id: 1,
      name: 'Plata Coloidal',
      subtitle: 'HidroSilver Premium',
      price: '150',
      image: '/images/producto-plata.png',
      description: 'Plata coloidal de alta pureza (20 ppm) para fortalecer tu sistema inmunológico naturalmente.',
      benefits: ['Sistema inmunológico', 'Antibacterial natural', 'Sin efectos secundarios'],
      color: 'from-gray-400/20 to-slate-500/20',
    },
    {
      id: 2,
      name: 'Oro Coloidal',
      subtitle: 'HidroSilver Gold',
      price: '220',
      image: '/images/producto-oro.png',
      description: 'Oro coloidal premium (10 ppm) con propiedades antioxidantes y revitalizantes.',
      benefits: ['Antioxidante potente', 'Energía y vitalidad', 'Salud celular'],
      color: 'from-amber-400/20 to-yellow-500/20',
    },
  ];

  return (
    <section id="hidrosilver" className="relative py-32 px-4 overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <motion.div
          className="absolute top-1/4 left-0 w-[500px] h-[500px] bg-cyan-500/10 rounded-full blur-[150px]"
          animate={{ 
            x: [0, 100, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 10, repeat: Infinity }}
        />
        <motion.div
          className="absolute bottom-1/4 right-0 w-[400px] h-[400px] bg-violet-500/10 rounded-full blur-[150px]"
          animate={{ 
            x: [0, -100, 0],
            opacity: [0.3, 0.5, 0.3],
          }}
          transition={{ duration: 8, repeat: Infinity }}
        />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-3 mb-6"
          >
            <img 
              src="/images/logo-hidrosilver.jpg" 
              alt="HidroSilver" 
              className="h-16 w-auto rounded-xl"
            />
          </motion.div>
          
          <TextReveal 
            className="text-4xl md:text-6xl font-bold text-white mb-6"
            delay={0.2}
          >
            Bienestar en Cada Gota
          </TextReveal>
          
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4 }}
            className="text-white/60 max-w-2xl mx-auto"
          >
            Descubre el poder de la plata y el oro coloidal. Productos 100% naturales certificados por la FDA para tu salud y bienestar.
          </motion.p>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-5xl mx-auto">
          {products.map((product, index) => (
            <TiltProductCard key={product.id} product={product} index={index} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-24"
        >
          <h3 className="text-2xl md:text-3xl font-bold text-white text-center mb-12">
            ¿Por qué elegir <span className="text-cyan-400">HidroSilver</span>?
          </h3>
          
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { icon: Shield, title: 'Certificado FDA', desc: 'Productos aprobados y regulados' },
              { icon: Droplets, title: 'Alta Pureza', desc: 'Concentración óptima garantizada' },
              { icon: Zap, title: 'Rápida Absorción', desc: 'Fórmula de máxima biodisponibilidad' },
              { icon: Award, title: 'Calidad Premium', desc: 'Estándares farmacéuticos' },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.5 + index * 0.1 }}
                className="text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-colors"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-xl bg-cyan-500/10 flex items-center justify-center">
                  <item.icon className="w-7 h-7 text-cyan-400" />
                </div>
                <h4 className="text-white font-semibold mb-2">{item.title}</h4>
                <p className="text-white/50 text-sm">{item.desc}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-white/60 mb-4">Síguenos en redes sociales</p>
          <div className="flex justify-center gap-4">
            {[
              { icon: Instagram, label: '@hidrosilver.aqp', href: '#' },
              { icon: Facebook, label: 'Hidro Silver Arequipa', href: '#' },
            ].map((social) => (
              <motion.a
                key={social.label}
                href={social.href}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-white/70 hover:text-cyan-400 hover:border-cyan-500/30 transition-colors"
              >
                <social.icon className="w-5 h-5" />
                <span className="text-sm">{social.label}</span>
              </motion.a>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
};

// ============================================
// CONTACT SECTION
// ============================================
const ContactSection = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    await new Promise(resolve => setTimeout(resolve, 1500));
    setIsSubmitting(false);
    setSubmitted(true);
  };

  const contactInfo = [
    { icon: Phone, label: 'Teléfono', value: '+51 969 360 954', href: 'tel:+51969360954' },
    { icon: Mail, label: 'Email', value: 'mtglobalenterprises.sac@gmail.com', href: 'mailto:mtglobalenterprises.sac@gmail.com' },
    { icon: MapPin, label: 'Ubicación', value: 'Arequipa, Perú', href: '#' },
  ];

  return (
    <section id="contacto" className="relative py-32 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-block text-cyan-400 text-sm font-semibold uppercase tracking-widest mb-4"
          >
            Contacto
          </motion.span>
          <TextReveal 
            className="text-4xl md:text-6xl font-bold text-white mb-6"
            delay={0.2}
          >
            Hablemos de tu Proyecto
          </TextReveal>
        </div>

        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <h3 className="text-2xl font-bold text-white mb-8">Información de Contacto</h3>
            
            <div className="space-y-6 mb-12">
              {contactInfo.map((item, index) => (
                <motion.a
                  key={item.label}
                  href={item.href}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/5 border border-white/10 hover:border-cyan-500/30 transition-colors group"
                >
                  <div className="w-12 h-12 rounded-xl bg-cyan-500/10 flex items-center justify-center group-hover:bg-cyan-500/20 transition-colors">
                    <item.icon className="w-6 h-6 text-cyan-400" />
                  </div>
                  <div>
                    <div className="text-white/50 text-sm">{item.label}</div>
                    <div className="text-white font-medium">{item.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>

            <div>
              <h4 className="text-white font-semibold mb-4">Síguenos</h4>
              <div className="flex gap-3">
                {[Facebook, Instagram, Linkedin, Twitter].map((Icon, index) => (
                  <motion.a
                    key={index}
                    href="#"
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.9 }}
                    className="w-12 h-12 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-white/60 hover:text-cyan-400 hover:border-cyan-500/30 transition-colors"
                  >
                    <Icon className="w-5 h-5" />
                  </motion.a>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="p-8 rounded-3xl bg-white/5 border border-white/10 backdrop-blur-sm">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="text-center py-12"
                >
                  <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-cyan-500/20 flex items-center justify-center">
                    <CheckCircle className="w-10 h-10 text-cyan-400" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">¡Mensaje Enviado!</h3>
                  <p className="text-white/60">Nos pondremos en contacto contigo pronto.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-white/60 text-sm mb-2">Nombre</label>
                      <input
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none transition-colors"
                        placeholder="Tu nombre"
                      />
                    </div>
                    <div>
                      <label className="block text-white/60 text-sm mb-2">Email</label>
                      <input
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                        className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none transition-colors"
                        placeholder="tu@email.com"
                      />
                    </div>
                  </div>
                  
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Teléfono</label>
                    <input
                      type="tel"
                      value={formState.phone}
                      onChange={(e) => setFormState({ ...formState, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none transition-colors"
                      placeholder="+51 999 999 999"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-white/60 text-sm mb-2">Mensaje</label>
                    <textarea
                      required
                      rows={4}
                      value={formState.message}
                      onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder-white/30 focus:border-cyan-500/50 focus:outline-none transition-colors resize-none"
                      placeholder="Cuéntanos sobre tu proyecto..."
                    />
                  </div>

                  <motion.button
                    type="submit"
                    disabled={isSubmitting}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full py-4 bg-cyan-500 text-black font-semibold rounded-xl hover:bg-cyan-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
                  >
                    {isSubmitting ? (
                      <motion.div
                        className="w-6 h-6 border-2 border-black/30 border-t-black rounded-full"
                        animate={{ rotate: 360 }}
                        transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
                      />
                    ) : (
                      <>
                        Enviar Mensaje
                        <ArrowRight className="w-5 h-5" />
                      </>
                    )}
                  </motion.button>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

// ============================================
// FOOTER
// ============================================
const Footer = () => {
  return (
    <footer className="relative py-16 px-4 border-t border-white/10">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-4 gap-12 mb-12">
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <img 
                src="/images/logo-mt.jpg" 
                alt="MT Global" 
                className="h-12 w-auto rounded-lg"
              />
              <span className="text-xl font-bold text-white">MT Global Enterprises</span>
            </div>
            <p className="text-white/60 max-w-md mb-6">
              Distribuidores oficiales del sur del Perú. Especialistas en logística, distribución y productos de bienestar HidroSilver.
            </p>
            <div className="flex gap-3">
              {[Facebook, Instagram, Linkedin].map((Icon, index) => (
                <motion.a
                  key={index}
                  href="#"
                  whileHover={{ scale: 1.1 }}
                  className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center text-white/60 hover:text-cyan-400 hover:bg-white/10 transition-colors"
                >
                  <Icon className="w-5 h-5" />
                </motion.a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Enlaces Rápidos</h4>
            <ul className="space-y-2">
              {['Inicio', 'Nosotros', 'Servicios', 'HidroSilver', 'Contacto'].map((link) => (
                <li key={link}>
                  <a 
                    href={`#${link.toLowerCase()}`} 
                    className="text-white/60 hover:text-cyan-400 transition-colors"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Contacto</h4>
            <ul className="space-y-2 text-white/60">
              <li>+51 969 360 954</li>
              <li>mtglobalenterprises.sac@gmail.com</li>
              <li>Arequipa, Perú</li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/40 text-sm">
            © 2024 MT Global Enterprises S.A.C. Todos los derechos reservados.
          </p>
          <div className="flex items-center gap-2">
            <span className="text-white/40 text-sm">Un producto</span>
            <img 
              src="/images/logo-hidrosilver.jpg" 
              alt="HidroSilver" 
              className="h-6 w-auto rounded"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

// ============================================
// MAIN APP COMPONENT
// ============================================
function App() {
  const [activeSection, setActiveSection] = useState('inicio');

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setActiveSection(id);
    }
  };

  useEffect(() => {
    const handleScroll = () => {
      const sections = ['inicio', 'nosotros', 'servicios', 'hidrosilver', 'contacto'];
      const scrollPosition = window.scrollY + window.innerHeight / 3;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen bg-black text-white overflow-x-hidden">
      <ParticleNetwork />
      <AuroraBackground />
      <FloatingNavbar activeSection={activeSection} scrollToSection={scrollToSection} />

      <main className="relative z-10">
        <GridBeamHero scrollToSection={scrollToSection} />
        <NosotrosSection />
        <BentoServices />
        <HidroSilverSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
}

export default App;
