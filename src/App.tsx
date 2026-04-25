import { motion } from "motion/react";
import { 
  Egg, 
  Bird, 
  Leaf, 
  Sun, 
  CheckCircle, 
  ShieldCheck, 
  Cpu, 
  DollarSign, 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X,
  ChevronRight
} from "lucide-react";
import { useState } from "react";

const SERVICES = [
  {
    title: "Eggs Production",
    description: "High-quality, fresh organic eggs collected daily from our healthy poultry.",
    icon: <Egg className="w-10 h-10 text-brand-red" />,
    image: "https://images.unsplash.com/photo-1582722872445-44ad5c78a1dd?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Poultry Farming",
    description: "Modern husbandry practices focused on bird health and optimal growth conditions.",
    icon: <Bird className="w-10 h-10 text-brand-green" />,
    image: "https://images.unsplash.com/photo-1518495973542-4542c06a5843?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Organic Feed",
    description: "Nutritious, chemical-free feed produced on-site to ensure the best health for our birds.",
    icon: <Leaf className="w-10 h-10 text-brand-green" />,
    image: "https://images.unsplash.com/photo-1536640715-9c98cd723223?auto=format&fit=crop&q=80&w=800"
  },
  {
    title: "Solar Farming",
    description: "Our facilities are powered by clean energy, reflecting our commitment to sustainability.",
    icon: <Sun className="w-10 h-10 text-amber-500" />,
    image: "https://images.unsplash.com/photo-1509391366360-fe5bb58583bb?auto=format&fit=crop&q=80&w=800"
  }
];

const FEATURES = [
  { title: "Premium Quality", icon: <CheckCircle className="w-6 h-6" />, desc: "Top-tier poultry products." },
  { title: "Strict Hygiene", icon: <ShieldCheck className="w-6 h-6" />, desc: "Clean and safe environment." },
  { title: "Modern Tech", icon: <Cpu className="w-6 h-6" />, desc: "Automated farming solutions." },
  { title: "Affordable Prices", icon: <DollarSign className="w-6 h-6" />, desc: "Quality meets value." }
];

const GALLERY = [
  "https://images.unsplash.com/photo-1548550023-2bdb3c5beed7",
  "https://images.unsplash.com/photo-1604113900488-f688d80f6c3d",
  "https://images.unsplash.com/photo-1569254994521-ddb54054a21e",
  "https://images.unsplash.com/photo-1516467508483-a7212febe31a",
  "https://images.unsplash.com/photo-1550505393-5c4d25099867",
  "https://images.unsplash.com/photo-1491733335744-f6e98e721de7"
];

export default function App() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Navbar */}
      <nav className="glass-nav">
        <div className="max-w-7xl mx-auto px-6 lg:px-12">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-green-700 rounded-lg flex items-center justify-center">
                 <div className="w-4 h-4 border-2 border-white rounded-full"></div>
              </div>
              <span className="text-xl font-bold tracking-tight text-green-900">
                Rabina <span className="text-red-600">Polley</span> Farm
              </span>
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-500">
              <a href="#home" className="text-green-700 transition-colors">Home</a>
              <a href="#about" className="hover:text-green-700 transition-colors">About</a>
              <a href="#services" className="hover:text-green-700 transition-colors">Services</a>
              <a href="#gallery" className="hover:text-green-700 transition-colors">Gallery</a>
              <a href="#contact" className="btn-primary">Get a Quote</a>
            </div>

            {/* Mobile Toggle */}
            <button className="md:hidden text-slate-500" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden bg-white border-b py-4 px-6 flex flex-col gap-4 text-sm font-medium text-slate-500 shadow-lg"
          >
            <a href="#home" onClick={() => setIsMenuOpen(false)}>Home</a>
            <a href="#about" onClick={() => setIsMenuOpen(false)}>About</a>
            <a href="#services" onClick={() => setIsMenuOpen(false)}>Services</a>
            <a href="#gallery" onClick={() => setIsMenuOpen(false)}>Gallery</a>
            <a href="#contact" className="btn-primary text-center" onClick={() => setIsMenuOpen(false)}>Get a Quote</a>
          </motion.div>
        )}
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative h-[480px] flex items-center bg-white border-b border-slate-100">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1548550023-2bdb3c5beed7?auto=format&fit=crop&q=80&w=1600" 
            alt="Poultry Farm" 
            className="w-full h-full object-cover"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-green-900/70 via-green-900/40 to-transparent" />
        </div>

        <div className="section-container relative z-10 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-xl text-white"
          >
            <span className="badge-red mb-6">
              Since 1994
            </span>
            <h1 className="text-4xl md:text-5xl font-extrabold mb-6 leading-tight">
              We grow healthy poultry using <span className="text-green-300 underline underline-offset-8">modern farming</span> technology.
            </h1>
            <p className="text-sm md:text-base text-slate-100 mb-8 opacity-90 leading-relaxed max-w-lg">
              Rabina Polley Farm combines traditional agricultural values with state-of-the-art 
              poultry housing systems to ensure premium quality products for our community.
            </p>
            <div className="flex gap-4">
              <a href="#services" className="btn-primary">
                View Services
              </a>
              <a href="#contact" className="btn-secondary !bg-white/10 !text-white !border-white/20 backdrop-blur-sm">
                About Us
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main Grid Content */}
      <div className="section-container grid lg:grid-cols-3 gap-8">
        
        {/* Left Column: About & Features */}
        <div className="lg:col-span-1 flex flex-col gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="card-minimal"
          >
            <h3 className="section-label">About Our Farm</h3>
            <p className="text-sm text-slate-600 leading-relaxed">
              Located in the heart of the countryside, we specialize in humane poultry rearing and sustainable land management. Our mission is to provide chemical-free organic nourishment for every family table.
            </p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="card-minimal flex-1"
          >
            <h3 className="section-label">Key Features</h3>
            <ul className="space-y-4">
              {FEATURES.map((feature, i) => (
                <li key={i} className="flex items-start gap-3 text-sm">
                  <div className="w-5 h-5 bg-green-100 rounded text-green-700 flex items-center justify-center shrink-0 mt-0.5">
                    <CheckCircle className="w-3.5 h-3.5" />
                  </div>
                  <div>
                    <span className="font-bold text-slate-800 block">{feature.title}</span>
                    <span className="text-slate-500 text-xs">{feature.desc}</span>
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Center Column: Services */}
        <div className="lg:col-span-1">
          <div className="grid grid-cols-1 gap-4 h-full">
            {SERVICES.map((service, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 10 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className={`p-4 rounded-2xl bg-white shadow-sm border-l-4 flex gap-4 items-center group transition-colors cursor-pointer hover:bg-slate-50 ${
                  index % 2 === 0 ? 'border-green-600' : index === 1 ? 'border-red-500' : 'border-amber-500'
                }`}
              >
                <div className="w-12 h-12 bg-slate-50 rounded-xl flex items-center justify-center text-xl shrink-0 group-hover:bg-white transition-colors uppercase font-bold text-green-700">
                  {service.title.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-800 text-sm">{service.title}</h4>
                  <p className="text-[11px] text-slate-500 leading-tight">{service.description.split('.')[0]}.</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Right Column: Gallery & Contact Info */}
        <div className="lg:col-span-1 flex flex-col gap-8">
          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            className="card-minimal flex-1"
          >
            <h3 className="section-label">Farm Gallery</h3>
            <div className="grid grid-cols-2 gap-2 mt-4">
              {GALLERY.slice(0, 3).map((img, i) => (
                <div key={i} className="aspect-square bg-slate-100 rounded-lg overflow-hidden border border-slate-100">
                  <img 
                    src={`${img}?auto=format&fit=crop&q=80&w=200`} 
                    alt="Farm" 
                    className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
              <div className="aspect-square rounded-lg flex items-center justify-center text-[10px] font-bold text-slate-400 bg-slate-100 border-2 border-dashed border-slate-200 uppercase tracking-tighter">
                +12 More
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-green-900 p-6 rounded-2xl shadow-lg text-white"
          >
            <h3 className="text-green-400 font-bold mb-4 uppercase text-[10px] tracking-widest">Direct Contact</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-3 text-xs opacity-90 group cursor-pointer hover:opacity-100 transition-opacity">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <Phone className="w-3.5 h-3.5 text-green-400" />
                </div>
                <span className="font-medium">+1 (234) 567-890</span>
              </div>
              <div className="flex items-center gap-3 text-xs opacity-90 group cursor-pointer hover:opacity-100 transition-opacity">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <Mail className="w-3.5 h-3.5 text-green-400" />
                </div>
                <span className="font-medium">hello@rabinafarm.com</span>
              </div>
              <div className="flex items-center gap-3 text-xs opacity-90 group cursor-pointer hover:opacity-100 transition-opacity">
                <div className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center">
                  <MapPin className="w-3.5 h-3.5 text-green-400" />
                </div>
                <span className="font-medium leading-tight">42 Green Valley Rd, Meadowville</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Simplified Contact Form Section */}
      <section id="contact" className="bg-white border-y border-slate-100">
        <div className="section-container">
          <div className="max-w-xl mx-auto text-center mb-12">
            <h2 className="section-label justify-center">Get In Touch</h2>
            <h3 className="text-3xl font-bold text-slate-800">Send us a message</h3>
          </div>
          <form className="max-w-2xl mx-auto grid grid-cols-2 gap-4" onSubmit={e => e.preventDefault()}>
            <input type="text" placeholder="Your Name" className="col-span-2 sm:col-span-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-600" />
            <input type="email" placeholder="Email Address" className="col-span-2 sm:col-span-1 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-600" />
            <textarea rows={4} placeholder="Your Message" className="col-span-2 bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-green-600 resize-none"></textarea>
            <button className="col-span-2 btn-primary !rounded-xl py-4 shadow-xl shadow-green-900/10">Submit Inquiry</button>
          </form>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-100 py-8">
        <div className="section-container flex flex-col md:flex-row justify-between items-center gap-6 !py-0">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 bg-green-700 rounded flex items-center justify-center">
               <div className="w-3 h-3 border border-white rounded-full"></div>
            </div>
            <span className="text-sm font-bold tracking-tight text-slate-800">
              Rabina <span className="text-red-600">Polley</span> Farm
            </span>
          </div>
          <span className="text-[10px] uppercase font-bold tracking-widest text-slate-400">
            &copy; 2024 Rabina Polley Farm. All Rights Reserved.
          </span>
          <div className="flex gap-4">
            {['fb', 'ig', 'tw'].map(social => (
              <div key={social} className="w-8 h-8 rounded-full bg-slate-50 border border-slate-100 flex items-center justify-center text-[10px] font-bold text-slate-400 uppercase cursor-pointer hover:bg-slate-100 transition-colors">
                {social}
              </div>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}
