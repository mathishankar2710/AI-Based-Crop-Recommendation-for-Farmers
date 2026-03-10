import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Sprout, 
  Home, 
  Info, 
  Mail, 
  ChevronRight, 
  Droplets, 
  Thermometer, 
  Wind, 
  TestTube2, 
  CloudRain,
  Leaf,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Menu,
  X
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { GoogleGenAI } from "@google/genai";
import { cn } from './lib/utils';
import Markdown from 'react-markdown';

// Initialize Gemini
const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

// --- Components ---

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const navLinks = [
    { name: 'Home', path: '/', icon: Home },
    { name: 'Crop Recommendation', path: '/recommend', icon: Sprout },
    { name: 'About', path: '/about', icon: Info },
    { name: 'Contact', path: '/contact', icon: Mail },
  ];

  return (
    <nav className="bg-emerald-900 text-white sticky top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2 group">
            <div className="p-1.5 bg-emerald-500 rounded-lg group-hover:bg-emerald-400 transition-colors">
              <Sprout className="w-6 h-6 text-emerald-900" />
            </div>
            <span className="font-bold text-xl tracking-tight">AgriSmart AI</span>
          </Link>

          {/* Desktop Menu */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-emerald-400",
                  location.pathname === link.path ? "text-emerald-400" : "text-emerald-100"
                )}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 rounded-md hover:bg-emerald-800 focus:outline-none"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-emerald-800 border-t border-emerald-700 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-3 space-y-1">
              {navLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={cn(
                    "flex items-center space-x-3 px-3 py-2 rounded-md text-base font-medium",
                    location.pathname === link.path 
                      ? "bg-emerald-700 text-white" 
                      : "text-emerald-100 hover:bg-emerald-700"
                  )}
                >
                  <link.icon className="w-5 h-5" />
                  <span>{link.name}</span>
                </Link>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

const Footer = () => (
  <footer className="bg-emerald-950 text-emerald-100 py-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <div className="flex items-center space-x-2 mb-4">
            <Sprout className="w-6 h-6 text-emerald-400" />
            <span className="font-bold text-xl">AgriSmart AI</span>
          </div>
          <p className="text-emerald-400/80 text-sm leading-relaxed">
            Empowering farmers with data-driven insights to optimize crop yields and promote sustainable agriculture.
          </p>
        </div>
        <div>
          <h3 className="font-semibold text-white mb-4">Quick Links</h3>
          <ul className="space-y-2 text-sm">
            <li><Link to="/" className="hover:text-emerald-400 transition-colors">Home</Link></li>
            <li><Link to="/recommend" className="hover:text-emerald-400 transition-colors">Crop Recommendation</Link></li>
            <li><Link to="/about" className="hover:text-emerald-400 transition-colors">About Us</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold text-white mb-4">Contact</h3>
          <ul className="space-y-2 text-sm text-emerald-400/80">
            <li>Email: support@agrismart.ai</li>
            <li>Phone: +1 (555) 123-4567</li>
            <li>Location: Global Agriculture Hub</li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-emerald-900 text-center text-xs text-emerald-500">
        © {new Date().getFullYear()} AgriSmart AI. All rights reserved.
      </div>
    </div>
  </footer>
);

// --- Pages ---

const HomePage = () => (
  <div className="flex flex-col">
    {/* Hero Section */}
    <section className="relative h-[80vh] flex items-center overflow-hidden">
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&q=80&w=2000" 
          alt="Lush green farm" 
          className="w-full h-full object-cover brightness-50"
          referrerPolicy="no-referrer"
        />
      </div>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="max-w-2xl"
        >
          <h1 className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            AI-Based Crop <br />
            <span className="text-emerald-400">Recommendation</span>
          </h1>
          <p className="text-xl text-emerald-50 mb-8 leading-relaxed">
            Harness the power of Artificial Intelligence to determine the most suitable crops for your soil and climate. Maximize your harvest with data-driven precision.
          </p>
          <div className="flex flex-wrap gap-4">
            <Link 
              to="/recommend" 
              className="px-8 py-4 bg-emerald-500 hover:bg-emerald-400 text-emerald-950 font-bold rounded-full transition-all flex items-center group"
            >
              Get Started
              <ChevronRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/about" 
              className="px-8 py-4 bg-white/10 hover:bg-white/20 backdrop-blur-md text-white font-bold rounded-full transition-all"
            >
              Learn More
            </Link>
          </div>
        </motion.div>
      </div>
    </section>

    {/* Features Section */}
    <section className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-emerald-950 mb-4">Why Smart Farming?</h2>
          <p className="text-emerald-700 max-w-2xl mx-auto">
            Traditional farming meets modern technology. Our AI model analyzes complex soil parameters to provide accurate recommendations.
          </p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              title: "Soil Analysis",
              desc: "Analyze Nitrogen, Phosphorus, and Potassium levels to understand soil fertility.",
              icon: TestTube2,
              color: "bg-blue-50 text-blue-600"
            },
            {
              title: "Climate Insights",
              desc: "Factor in temperature, humidity, and rainfall for optimal growth conditions.",
              icon: CloudRain,
              color: "bg-emerald-50 text-emerald-600"
            },
            {
              title: "AI Predictions",
              desc: "Advanced machine learning algorithms predict the best crop for your specific conditions.",
              icon: Leaf,
              color: "bg-orange-50 text-orange-600"
            }
          ].map((feature, idx) => (
            <motion.div
              key={idx}
              whileHover={{ y: -5 }}
              className="p-8 rounded-2xl border border-emerald-100 bg-emerald-50/30 hover:shadow-xl transition-all"
            >
              <div className={cn("w-12 h-12 rounded-xl flex items-center justify-center mb-6", feature.color)}>
                <feature.icon className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-emerald-950 mb-3">{feature.title}</h3>
              <p className="text-emerald-700/80 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  </div>
);

const RecommendationPage = () => {
  const [formData, setFormData] = useState({
    n: '',
    p: '',
    k: '',
    temp: '',
    humidity: '',
    ph: '',
    rainfall: ''
  });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const prompt = `As an expert agricultural AI, analyze the following soil and environmental parameters and recommend the single best crop to grow. Provide a brief explanation of why this crop is suitable for these specific conditions.
      
      Parameters:
      - Nitrogen (N): ${formData.n}
      - Phosphorus (P): ${formData.p}
      - Potassium (K): ${formData.k}
      - Temperature: ${formData.temp}°C
      - Humidity: ${formData.humidity}%
      - Soil pH: ${formData.ph}
      - Rainfall: ${formData.rainfall}mm
      
      Format your response with a clear "Recommended Crop: [Crop Name]" header followed by the explanation.`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [{ parts: [{ text: prompt }] }],
      });

      setResult(response.text || "Unable to generate recommendation.");
    } catch (err) {
      console.error(err);
      setError("Failed to get recommendation. Please check your inputs and try again.");
    } finally {
      setLoading(false);
    }
  };

  const inputFields = [
    { name: 'n', label: 'Nitrogen (N)', icon: TestTube2, placeholder: 'e.g. 90' },
    { name: 'p', label: 'Phosphorus (P)', icon: TestTube2, placeholder: 'e.g. 42' },
    { name: 'k', label: 'Potassium (K)', icon: TestTube2, placeholder: 'e.g. 43' },
    { name: 'temp', label: 'Temperature (°C)', icon: Thermometer, placeholder: 'e.g. 20.8' },
    { name: 'humidity', label: 'Humidity (%)', icon: Wind, placeholder: 'e.g. 82.0' },
    { name: 'ph', label: 'Soil pH', icon: Droplets, placeholder: 'e.g. 6.5' },
    { name: 'rainfall', label: 'Rainfall (mm)', icon: CloudRain, placeholder: 'e.g. 202.9' },
  ];

  return (
    <div className="py-16 bg-emerald-50/50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold text-emerald-950 mb-4">Crop Recommendation</h1>
          <p className="text-emerald-700">Enter your soil and environmental details below to get an AI-powered recommendation.</p>
        </div>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-emerald-100">
          <div className="p-8 md:p-12">
            <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {inputFields.map((field) => (
                <div key={field.name} className="space-y-2">
                  <label className="text-sm font-semibold text-emerald-900 flex items-center">
                    <field.icon className="w-4 h-4 mr-2 text-emerald-500" />
                    {field.label}
                  </label>
                  <input
                    required
                    type="number"
                    step="any"
                    name={field.name}
                    value={formData[field.name as keyof typeof formData]}
                    onChange={handleInputChange}
                    placeholder={field.placeholder}
                    className="w-full px-4 py-3 rounded-xl border border-emerald-100 bg-emerald-50/30 focus:ring-2 focus:ring-emerald-500 focus:border-transparent outline-none transition-all"
                  />
                </div>
              ))}
              <div className="md:col-span-2 mt-4">
                <button
                  disabled={loading}
                  type="submit"
                  className="w-full py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {loading ? (
                    <>
                      <Loader2 className="w-5 h-5 mr-2 animate-spin" />
                      Analyzing Data...
                    </>
                  ) : (
                    <>
                      <Sprout className="w-5 h-5 mr-2" />
                      Predict Best Crop
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>

          <AnimatePresence>
            {error && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-8 mb-8 p-4 bg-red-50 border border-red-100 rounded-xl flex items-start space-x-3 text-red-700"
              >
                <AlertCircle className="w-5 h-5 mt-0.5 shrink-0" />
                <p className="text-sm">{error}</p>
              </motion.div>
            )}

            {result && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mx-8 mb-8 p-8 bg-emerald-50 border border-emerald-100 rounded-2xl"
              >
                <div className="flex items-center space-x-3 mb-4">
                  <div className="p-2 bg-emerald-500 rounded-lg">
                    <CheckCircle2 className="w-6 h-6 text-white" />
                  </div>
                  <h2 className="text-2xl font-bold text-emerald-950">Recommendation Result</h2>
                </div>
                <div className="prose prose-emerald max-w-none">
                  <Markdown>{result}</Markdown>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
};

const AboutPage = () => (
  <div className="py-24 bg-white">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="flex items-center space-x-4 mb-8">
        <div className="p-3 bg-emerald-100 rounded-2xl">
          <Info className="w-8 h-8 text-emerald-600" />
        </div>
        <h1 className="text-4xl font-bold text-emerald-950">About the Project</h1>
      </div>
      
      <div className="space-y-8 text-emerald-800 leading-relaxed">
        <section>
          <h2 className="text-2xl font-bold text-emerald-900 mb-4">Our Mission</h2>
          <p>
            The AI-Based Crop Recommendation System is designed to bridge the gap between traditional agricultural practices and modern data science. Our mission is to empower farmers with accessible, high-tech tools that help them make informed decisions about their land.
          </p>
        </section>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 my-12">
          <div className="bg-emerald-50 p-6 rounded-2xl">
            <h3 className="font-bold text-emerald-900 mb-2">Smart Farming</h3>
            <p className="text-sm">Utilizing IoT and AI to monitor and optimize agricultural processes for better efficiency.</p>
          </div>
          <div className="bg-emerald-50 p-6 rounded-2xl">
            <h3 className="font-bold text-emerald-900 mb-2">Sustainability</h3>
            <p className="text-sm">Reducing waste and environmental impact by planting the right crops in the right places.</p>
          </div>
        </div>

        <section>
          <h2 className="text-2xl font-bold text-emerald-900 mb-4">How it Works</h2>
          <p>
            Our system uses advanced Machine Learning models (simulated via Gemini AI) that have been trained on thousands of data points including soil nutrients (N, P, K), environmental factors (Temperature, Humidity, Rainfall), and soil acidity (pH). By analyzing these variables simultaneously, the AI can predict which crop is most likely to thrive in your specific conditions.
          </p>
        </section>
      </div>
    </div>
  </div>
);

const ContactPage = () => (
  <div className="py-24 bg-emerald-50/50 min-h-screen">
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-emerald-100 flex flex-col md:flex-row">
        <div className="bg-emerald-900 p-12 text-white md:w-1/3">
          <h2 className="text-3xl font-bold mb-6">Get in Touch</h2>
          <p className="text-emerald-200 mb-8">We're here to help you grow. Reach out for support or inquiries.</p>
          
          <div className="space-y-6">
            <div className="flex items-center space-x-4">
              <Mail className="w-6 h-6 text-emerald-400" />
              <span>support@agrismart.ai</span>
            </div>
            <div className="flex items-center space-x-4">
              <Sprout className="w-6 h-6 text-emerald-400" />
              <span>Global Agri Hub</span>
            </div>
          </div>
        </div>
        
        <div className="p-12 md:w-2/3">
          <form className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-emerald-900">Name</label>
                <input type="text" className="w-full px-4 py-3 rounded-xl border border-emerald-100 bg-emerald-50/30 outline-none focus:ring-2 focus:ring-emerald-500" placeholder="John Doe" />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-emerald-900">Email</label>
                <input type="email" className="w-full px-4 py-3 rounded-xl border border-emerald-100 bg-emerald-50/30 outline-none focus:ring-2 focus:ring-emerald-500" placeholder="john@example.com" />
              </div>
            </div>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-emerald-900">Message</label>
              <textarea rows={4} className="w-full px-4 py-3 rounded-xl border border-emerald-100 bg-emerald-50/30 outline-none focus:ring-2 focus:ring-emerald-500" placeholder="How can we help you?"></textarea>
            </div>
            <button className="px-8 py-4 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl transition-all">
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  </div>
);

export default function App() {
  return (
    <Router>
      <div className="min-h-screen bg-white font-sans text-emerald-950 flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/recommend" element={<RecommendationPage />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/contact" element={<ContactPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}
