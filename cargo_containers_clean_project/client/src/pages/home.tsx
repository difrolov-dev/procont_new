import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Clock, ChevronRight, Box, Truck, FileText, CheckCircle, Shield, Users, Award, Ruler, Thermometer, DoorOpen } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const containers = [
  { 
    name: "20  (20DC)", 
    size: "20'", 
    desc: "  ",
    specs: "6.06 Ч 2.44 Ч 2.59 ",
    volume: "33 і",
    capacity: " 28 200 ",
    price: " 120 000 "
  },
  { 
    name: "40  (40DC)", 
    size: "40'", 
    desc: "    ",
    specs: "12.19 Ч 2.44 Ч 2.59 ",
    volume: "67 і",
    capacity: " 26 700 ",
    price: " 180 000 "
  },
  { 
    name: "40   (40HC)", 
    size: "40'HC", 
    desc: "    ",
    specs: "12.19 Ч 2.44 Ч 2.89 ",
    volume: "76 і",
    capacity: " 26 500 ",
    price: " 200 000 "
  },
  { 
    name: "40   (40OT)", 
    size: "40'OT", 
    desc: "    ",
    specs: "12.19 Ч 2.44 Ч 2.59 ",
    volume: "65 і",
    capacity: " 26 000 ",
    price: " "
  },
  { 
    name: " 20'", 
    size: "20'REF", 
    desc: "   -25°C  +25°C",
    specs: "5.44 Ч 2.29 Ч 2.27 ",
    volume: "28 і",
    capacity: " 27 000 ",
    price: " 350 000 "
  },
  { 
    name: " 40'", 
    size: "40'REF", 
    desc: "   -25°C  +25°C",
    specs: "11.56 Ч 2.29 Ч 2.50 ",
    volume: "66 і",
    capacity: " 26 000 ",
    price: " 450 000 "
  },
];

const features = [
  { icon: Box, title: "  /", desc: "   " },
  { icon: FileText, title: "", desc: "  " },
  { icon: Truck, title: "", desc: "  " },
];

const stats = [
  { value: "500+", label: "  " },
  { value: "14", label: "  " },
  { value: "1000+", label: " " },
  { value: "89", label: " " },
];

const useCases = [
  { 
    title: " ", 
    desc: "       .       .",
    icon: Box
  },
  { 
    title: "", 
    desc: ",    .       .",
    icon: Truck
  },
  { 
    title: " ", 
    desc: "   ,    .     .",
    icon: DoorOpen
  },
  { 
    title: " ", 
    desc: "     ,       .",
    icon: Thermometer
  },
];

const partners = ["CIMC", "EVERGREEN", "SINGAMAS", "MAERSK", "MSC", "COSCO"];

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 lg:h-20">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-3"
            >
              <div className="w-10 h-10 border-2 border-black rounded flex items-center justify-center">
                <Box className="w-5 h-5 text-black" strokeWidth={1.5} />
              </div>
              <div>
                <h1 className="font-display font-bold text-lg tracking-tight text-black" data-testid="text-logo"></h1>
              </div>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="flex items-center gap-6"
            >
              <a href="tel:+79240004411" className="hidden md:flex items-center gap-2 text-sm font-bold text-black hover:text-brand-red transition-colors" data-testid="link-phone-header">
                <Phone className="w-4 h-4" />
                +7 924 000-44-11
              </a>
              <Button className="bg-brand-red hover:bg-red-600 text-white font-semibold" data-testid="button-contact-header">
                
              </Button>
            </motion.div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative pt-20 lg:pt-24 overflow-hidden bg-black">
        <div className="absolute inset-0 opacity-40">
          <div className="absolute inset-0 bg-gradient-to-r from-black via-transparent to-black" />
        </div>
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative py-16 lg:py-24">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-6">
                <div className="w-12 h-12 border-2 border-white rounded flex items-center justify-center">
                  <Box className="w-6 h-6 text-white" strokeWidth={1.5} />
                </div>
                <span className="text-white/80 font-medium tracking-widest text-sm uppercase"></span>
              </div>
              
              <h2 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold text-white leading-none mb-4 tracking-tight" data-testid="text-hero-title">
                20/40 
              </h2>
              
              <div className="bg-brand-red inline-block px-6 py-3 mb-8">
                <span className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold text-white tracking-tight">
                   
                </span>
              </div>

              <div className="flex items-center gap-2 mb-8">
                <a href="tel:+79240004411" className="text-white text-2xl sm:text-3xl font-bold hover:text-brand-red transition-colors" data-testid="link-phone-hero">
                  +7 924 000-44-11
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-4 text-white/90 text-sm font-medium tracking-wide mb-10">
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-brand-red rounded-full"></span>
                    /
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-brand-red rounded-full"></span>
                  
                </span>
                <span className="flex items-center gap-2">
                  <span className="w-1.5 h-1.5 bg-brand-red rounded-full"></span>
                  
                </span>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-brand-red hover:bg-red-600 text-white font-bold text-base px-8" data-testid="button-catalog">
                   
                  <ChevronRight className="w-5 h-5 ml-2" />
                </Button>
                <Button size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-black font-bold text-base px-8" data-testid="button-consultation">
                   
                </Button>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Address bar */}
        <div className="bg-gray-900 py-3">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center gap-2 text-white/70 text-sm">
              <MapPin className="w-4 h-4" />
              <span> 88,  33</span>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-12 bg-white border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-center"
              >
                <div className="font-display text-4xl lg:text-5xl font-bold text-brand-red mb-2">{stat.value}</div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Features Strip */}
      <section className="py-12 bg-gray-100 border-b border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="flex items-center gap-4"
              >
                <div className="w-14 h-14 bg-black rounded flex items-center justify-center flex-shrink-0">
                  <feature.icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h4 className="font-display font-bold text-lg text-black">{feature.title}</h4>
                  <p className="text-gray-600 text-sm">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Container Types */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h3 className="font-display text-3xl lg:text-4xl font-bold text-black mb-2" data-testid="text-section-containers">
               
            </h3>
            <div className="w-20 h-1 bg-brand-red mb-4"></div>
            <p className="text-gray-600 max-w-2xl">
                     .          .
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {containers.map((container, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="group h-full border-gray-200 hover:border-brand-red hover:shadow-lg transition-all duration-300 cursor-pointer bg-white" data-testid={`card-container-${i}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start justify-between mb-4">
                      <div className="w-12 h-12 bg-black group-hover:bg-brand-red rounded flex items-center justify-center transition-colors">
                        <Box className="w-6 h-6 text-white" />
                      </div>
                      <span className="text-sm font-bold px-3 py-1 bg-gray-100 text-black rounded">
                        {container.size}
                      </span>
                    </div>
                    <h4 className="font-display font-bold text-lg mb-2 text-black">{container.name}</h4>
                    <p className="text-sm text-gray-600 mb-4">{container.desc}</p>
                    
                    <div className="space-y-2 text-sm border-t border-gray-100 pt-4">
                      <div className="flex items-center gap-2">
                        <Ruler className="w-4 h-4 text-gray-400" />
                        <span className="text-gray-600">{container.specs}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">:</span>
                        <span className="font-medium">{container.volume}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-500">:</span>
                        <span className="font-medium">{container.capacity}</span>
                      </div>
                    </div>
                    
                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <div className="flex items-center justify-between">
                        <span className="font-display font-bold text-lg text-brand-red">{container.price}</span>
                        <ChevronRight className="w-5 h-5 text-gray-400 group-hover:text-brand-red transition-colors" />
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="py-16 lg:py-24 bg-gray-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mb-12"
          >
            <h3 className="font-display text-3xl lg:text-4xl font-bold text-black mb-2" data-testid="text-section-usecases">
                 
            </h3>
            <div className="w-20 h-1 bg-brand-red"></div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-8">
            {useCases.map((useCase, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                <Card className="h-full border-gray-200 bg-white">
                  <CardContent className="p-6 flex gap-4">
                    <div className="w-12 h-12 bg-black rounded flex items-center justify-center flex-shrink-0">
                      <useCase.icon className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <h4 className="font-display font-bold text-lg mb-2 text-black">{useCase.title}</h4>
                      <p className="text-gray-600 text-sm">{useCase.desc}</p>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About Company */}
      <section className="py-16 lg:py-24 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-display text-3xl lg:text-4xl font-bold text-black mb-2" data-testid="text-section-about">
                 
              </h3>
              <div className="w-20 h-1 bg-brand-red mb-6"></div>
              
              <p className="text-gray-600 mb-6">
                <strong className="text-black"></strong> —       .  2010       ,      .
              </p>
              
              <p className="text-gray-600 mb-6">
                    —     .      ,       .
              </p>

              <div className="grid grid-cols-2 gap-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
                    <Shield className="w-5 h-5 text-brand-red" />
                  </div>
                  <span className="text-sm font-medium"> </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
                    <Users className="w-5 h-5 text-brand-red" />
                  </div>
                  <span className="text-sm font-medium"> </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
                    <Award className="w-5 h-5 text-brand-red" />
                  </div>
                  <span className="text-sm font-medium">14   </span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-gray-100 rounded flex items-center justify-center">
                    <Truck className="w-5 h-5 text-brand-red" />
                  </div>
                  <span className="text-sm font-medium">  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="border-gray-200 bg-gray-50">
                <CardContent className="p-8">
                  <h4 className="font-display font-bold text-xl mb-6 text-black">  </h4>
                  <div className="space-y-4">
                    {[
                      "    ",
                      "   ",
                      "     ",
                      "   ",
                      "  ",
                      "   ",
                      "    ",
                      "    ",
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-brand-red flex-shrink-0" />
                        <span className="text-black">{item}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="py-12 bg-gray-100 border-y border-gray-200">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <p className="text-gray-500 text-sm uppercase tracking-wide">   </p>
          </div>
          <div className="flex flex-wrap justify-center items-center gap-8 lg:gap-16">
            {partners.map((partner, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="text-xl lg:text-2xl font-bold text-gray-400 hover:text-gray-600 transition-colors"
              >
                {partner}
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-16 lg:py-24 bg-black relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h3 className="font-display text-3xl lg:text-4xl font-bold text-white mb-2" data-testid="text-section-contact">
                  
              </h3>
              <div className="w-20 h-1 bg-brand-red mb-8"></div>
              
              <p className="text-white/70 mb-8">
                      .          .      —       15 .
              </p>

              <div className="space-y-6">
                <a href="tel:+79240004411" className="flex items-center gap-4 text-white hover:text-brand-red transition-colors group" data-testid="link-phone-contact">
                  <div className="w-12 h-12 border border-white/30 rounded flex items-center justify-center group-hover:border-brand-red group-hover:bg-brand-red transition-all">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-white/50 uppercase tracking-wide"></div>
                    <div className="font-bold text-xl">+7 924 000-44-11</div>
                  </div>
                </a>

                <a href="mailto:mail@procont.su" className="flex items-center gap-4 text-white hover:text-brand-red transition-colors group" data-testid="link-email-contact">
                  <div className="w-12 h-12 border border-white/30 rounded flex items-center justify-center group-hover:border-brand-red group-hover:bg-brand-red transition-all">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-white/50 uppercase tracking-wide">Email</div>
                    <div className="font-bold">mail@procont.su</div>
                  </div>
                </a>

                <div className="flex items-center gap-4 text-white">
                  <div className="w-12 h-12 border border-white/30 rounded flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-white/50 uppercase tracking-wide"></div>
                    <div className="font-bold">. ,  88, 3 ,  33</div>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-white">
                  <div className="w-12 h-12 border border-white/30 rounded flex items-center justify-center">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-sm text-white/50 uppercase tracking-wide"> </div>
                    <div className="font-bold"> —  09:00–18:00</div>
                    <div className="text-sm text-white/50"> —  </div>
                  </div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <Card className="bg-white border-0">
                <CardContent className="p-8">
                  <h4 className="font-display font-bold text-xl text-black mb-2"> </h4>
                  <p className="text-gray-500 text-sm mb-6">         15 </p>
                  <form className="space-y-4">
                    <div>
                      <input
                        type="text"
                        placeholder=" "
                        className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded text-black placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all"
                        data-testid="input-name"
                      />
                    </div>
                    <div>
                      <input
                        type="tel"
                        placeholder=""
                        className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded text-black placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all"
                        data-testid="input-phone"
                      />
                    </div>
                    <div>
                      <select
                        className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded text-black focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all"
                        data-testid="select-container-type"
                      >
                        <option value="">  </option>
                        <option value="20dc">20  (20DC)</option>
                        <option value="40dc">40  (40DC)</option>
                        <option value="40hc">40   (40HC)</option>
                        <option value="40ot">40   (40OT)</option>
                        <option value="ref20"> 20'</option>
                        <option value="ref40"> 40'</option>
                        <option value="other"></option>
                      </select>
                    </div>
                    <div>
                      <textarea
                        placeholder=" ()"
                        rows={3}
                        className="w-full px-4 py-3 bg-gray-100 border border-gray-200 rounded text-black placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-brand-red focus:border-transparent transition-all resize-none"
                        data-testid="input-message"
                      />
                    </div>
                    <Button className="w-full bg-brand-red hover:bg-red-600 text-white font-bold text-base py-6" data-testid="button-submit">
                       
                    </Button>
                    <p className="text-xs text-gray-400 text-center">
                       ,     
                    </p>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 bg-gray-900 text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 border border-white/50 rounded flex items-center justify-center">
                <Box className="w-4 h-4 text-white" strokeWidth={1.5} />
              </div>
              <span className="font-display font-bold tracking-tight"></span>
            </div>
            <div className="flex items-center gap-6 text-sm text-white/50">
              <span>. </span>
              <a href="tel:+79240004411" className="hover:text-white transition-colors">+7 924 000-44-11</a>
              <a href="mailto:mail@procont.su" className="hover:text-white transition-colors">mail@procont.su</a>
            </div>
            <p className="text-sm text-white/50">
              © 2024 
            </p>
          </div>
        </div>
