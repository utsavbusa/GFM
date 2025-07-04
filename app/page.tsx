"use client";

import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  Droplets,
  Leaf,
  Shield,
  Award,
  Users,
  Globe,
  ArrowRight,
  CheckCircle,
  Phone,
  Mail,
  MapPin,
  Download,
  Clock,
} from "lucide-react";
import Image from "next/image";
import Navigation from "./components/navigation";
import { useRouter } from "next/navigation";
import Link from "next/link";

const fadeInUp = {
  initial: { opacity: 0, y: 60 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const scaleIn = {
  initial: { opacity: 0, scale: 0.8 },
  animate: { opacity: 1, scale: 1 },
  transition: { duration: 0.5, ease: "easeOut" },
};

export default function EcoNestSolutions() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      {/* Navigation */}
      <Navigation />

      {/* Hero Section */}
      <section id="home" className="pt-20 pb-16 px-4">
        <div className="container mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center min-h-[80vh]">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="space-y-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2, duration: 0.6 }}>
                <Badge className="mb-4 bg-blue-100 text-blue-700 hover:bg-blue-200">
                  🌍 Sustainable Water Solutions
                </Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3, duration: 0.8 }}
                className="text-4xl md:text-6xl font-bold leading-tight">
                <span className="bg-gradient-to-r from-blue-600 via-green-600 to-blue-800 bg-clip-text text-transparent">
                  Certified Glass Filter Media
                </span>
                <br />
                <span className="text-gray-800">and Sustainable Water Treatment Solutions</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.6 }}
                className="text-xl text-gray-600 leading-relaxed max-w-2xl">
                Leading the industry with innovative glass filter media technology and eco-friendly water treatment
                solutions. Trusted by thousands of clients worldwide for superior water quality and environmental
                sustainability.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.7, duration: 0.6 }}
                className="flex flex-col sm:flex-row gap-4">
                <Link
                  href="#services"
                  className="bg-gradient-to-r flex items-center justify-center from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white px-8 py-2 rounded-lg text-lg group">
                  Explore Solutions
                  <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>
                <Button
                  size="lg"
                  variant="outline"
                  className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white px-8 py-6 text-lg bg-transparent"
                  onClick={() => router.push("/downloads")}>
                  Download Catalog
                </Button>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.6 }}
                className="flex items-center space-x-8 pt-8">
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">500+</div>
                  <div className="text-sm text-gray-600">Projects Completed</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-green-600">15+</div>
                  <div className="text-sm text-gray-600">Years Experience</div>
                </div>
                <div className="text-center">
                  <div className="text-3xl font-bold text-blue-600">99%</div>
                  <div className="text-sm text-gray-600">Client Satisfaction</div>
                </div>
              </motion.div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative">
              <div className="relative">
                <motion.div
                  animate={{
                    rotate: 360,
                  }}
                  transition={{
                    duration: 20,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                  }}
                  className="absolute -top-4 -right-4 w-24 h-24 bg-gradient-to-r from-blue-400 to-green-400 rounded-full opacity-20"
                />
                <motion.div
                  animate={{
                    rotate: -360,
                  }}
                  transition={{
                    duration: 15,
                    repeat: Number.POSITIVE_INFINITY,
                    ease: "linear",
                  }}
                  className="absolute -bottom-8 -left-8 w-32 h-32 bg-gradient-to-r from-green-400 to-blue-400 rounded-full opacity-20"
                />

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 300 }}
                  className="relative bg-white rounded-2xl shadow-2xl p-8 backdrop-blur-sm border border-blue-100">
                  <Image
                    src="/images/hero-equipment.png"
                    alt="Industrial Water Treatment Equipment and Glass Filter Media Systems"
                    width={500}
                    height={400}
                    className="rounded-xl w-full h-auto"
                  />

                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 1.2 }}
                    className="absolute -bottom-4 -right-4 bg-white rounded-lg shadow-lg p-4 border border-blue-100">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse" />
                      <span className="text-sm font-medium text-gray-700">Live Monitoring</span>
                    </div>
                  </motion.div>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <Badge className="mb-4 bg-green-100 text-green-700">Our Services</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Comprehensive Water Solutions
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              From glass filter media to complete water treatment systems, we provide end-to-end solutions for
              industrial, municipal, and residential applications.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {[
              {
                icon: Droplets,
                title: "Glass Filter Media",
                description: "Premium certified glass media for superior filtration performance and longevity.",
                features: ["99.9% Pure Glass", "Extended Lifespan", "Eco-Friendly"],
              },
              {
                icon: Shield,
                title: "Water Treatment Systems",
                description: "Complete treatment solutions designed for maximum efficiency and reliability.",
                features: ["Custom Design", "24/7 Support", "Guaranteed Results"],
              },
              {
                icon: Leaf,
                title: "Sustainable Solutions",
                description: "Environmentally conscious water treatment with minimal ecological impact.",
                features: ["Zero Waste", "Energy Efficient", "Carbon Neutral"],
              },
              {
                icon: Award,
                title: "Quality Certification",
                description: "All products meet international standards with comprehensive quality assurance.",
                features: ["ISO Certified", "Lab Tested", "Quality Guaranteed"],
              },
              {
                icon: Users,
                title: "Expert Consultation",
                description: "Professional guidance from our team of water treatment specialists.",
                features: ["Free Assessment", "Custom Solutions", "Ongoing Support"],
              },
              {
                icon: Globe,
                title: "Global Reach",
                description: "Serving clients worldwide with local support and international expertise.",
                features: ["Worldwide Shipping", "Local Support", "Global Standards"],
              },
            ].map((service, index) => (
              <motion.div key={index} variants={fadeInUp}>
                <Card className="h-full hover:shadow-xl transition-all duration-300 border-0 shadow-lg group">
                  <CardContent className="p-8">
                    <motion.div
                      whileHover={{ scale: 1.1, rotate: 5 }}
                      transition={{ type: "spring", stiffness: 300 }}
                      className="w-16 h-16 bg-gradient-to-br from-blue-500 to-green-500 rounded-xl flex items-center justify-center mb-6 group-hover:shadow-lg">
                      <service.icon className="w-8 h-8 text-white" />
                    </motion.div>

                    <h3 className="text-xl font-bold mb-4 text-gray-800">{service.title}</h3>
                    <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>

                    <div className="space-y-2">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-center space-x-2">
                          <CheckCircle className="w-4 h-4 text-green-500" />
                          <span className="text-sm text-gray-600">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Products Section */}
      <section id="products" className="py-20 bg-gradient-to-br from-green-50 to-blue-50">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <Badge className="mb-4 bg-blue-100 text-blue-700">Our Products</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Premium Glass Filter Media Solutions
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Discover our certified glass filter media products designed to deliver exceptional water treatment
              performance with environmental sustainability.
            </p>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Featured Product 1 */}
            <motion.div variants={fadeInUp}>
              <Card className="h-full hover:shadow-2xl transition-all duration-500 border-0 shadow-xl overflow-hidden group">
                <div className="relative">
                  <Image
                    src="/images/product 2.jpg"
                    alt="Premium Glass Filter Media - Grade A"
                    width={600}
                    height={300}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-800">Glass Filter Media - Grade A</h3>
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                      <Droplets className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Our premium Grade A glass filter media offers superior filtration performance with 99.9% pure
                    recycled glass construction. Ideal for municipal and industrial water treatment applications.
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">0.6-1.0mm</div>
                      <div className="text-sm text-gray-600">Particle Size</div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">99.9%</div>
                      <div className="text-sm text-gray-600">Purity Level</div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    {[
                      "ISO Certified",
                      "Extended Filter Life",
                      "Superior Backwash Efficiency",
                      "Environmentally Sustainable",
                    ].map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>

            {/* Featured Product 2 */}
            <motion.div variants={fadeInUp}>
              <Card className="h-full hover:shadow-2xl transition-all duration-500 border-0 shadow-xl overflow-hidden group">
                <div className="relative">
                  <Image
                    src="/images/product 3.jpg"
                    alt="Industrial Glass Filter Media - Heavy Duty"
                    width={600}
                    height={300}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-800">Industrial Glass Media - HD</h3>
                    <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-blue-500 rounded-lg flex items-center justify-center">
                      <Shield className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Heavy-duty glass filter media engineered for demanding industrial applications. Exceptional
                    durability and filtration efficiency for high-volume water treatment systems.
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">1.7-2.4mm</div>
                      <div className="text-sm text-gray-600">Particle Size</div>
                    </div>
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">10+ Years</div>
                      <div className="text-sm text-gray-600">Service Life</div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    {[
                      "High Turbidity Removal",
                      "Chemical Resistant",
                      "Minimal Maintenance",
                      "Cost-Effective Operation",
                    ].map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>

          <motion.div
            variants={staggerContainer}
            initial="initial"
            whileInView="animate"
            viewport={{ once: true }}
            className="grid lg:grid-cols-2 gap-12 mb-16">
            {/* Featured Product 1 */}
            <motion.div variants={fadeInUp}>
              <Card className="h-full hover:shadow-2xl transition-all duration-500 border-0 shadow-xl overflow-hidden group">
                <div className="relative">
                  <Image
                    src="/images/product 1.jpg"
                    alt="Premium Glass Filter Media - Grade A"
                    width={600}
                    height={300}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                </div>
                <CardContent className="p-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-2xl font-bold text-gray-800">Glass Filter Media - Grade A</h3>
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center">
                      <Droplets className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  <p className="text-gray-600 mb-6 leading-relaxed">
                    Our premium Grade A glass filter media offers superior filtration performance with 99.9% pure
                    recycled glass construction. Ideal for municipal and industrial water treatment applications.
                  </p>

                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="bg-blue-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-blue-600">2.4-4mm</div>
                      <div className="text-sm text-gray-600">Particle Size</div>
                    </div>
                    <div className="bg-green-50 p-4 rounded-lg">
                      <div className="text-2xl font-bold text-green-600">99.9%</div>
                      <div className="text-sm text-gray-600">Purity Level</div>
                    </div>
                  </div>

                  <div className="space-y-3 mb-6">
                    {[
                      "ISO Certified",
                      "Extended Filter Life",
                      "Superior Backwash Efficiency",
                      "Environmentally Sustainable",
                    ].map((feature, idx) => (
                      <div key={idx} className="flex items-center space-x-3">
                        <CheckCircle className="w-5 h-5 text-green-500" />
                        <span className="text-gray-700">{feature}</span>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20 bg-gradient-to-br from-blue-50 to-green-50">
        <div className="container mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}>
              <Badge className="mb-4 bg-blue-100 text-blue-700">About EcoNest</Badge>
              <h2 className="text-4xl md:text-5xl font-bold mb-6">
                <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                  Leading Innovation in Water Treatment
                </span>
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                With over 15 years of expertise in water treatment technology, GFM has established itself as a trusted
                partner for sustainable water management. Our certified glass filter media and innovative treatment
                systems have transformed water quality for clients across the globe.
              </p>

              <div className="grid grid-cols-2 gap-6 mb-8">
                {[
                  { number: "500+", label: "Projects Delivered" },
                  { number: "100+", label: "Clients Served" },
                  { number: "15+", label: "Years Experience" },
                  { number: "24/7", label: "Support Available" },
                ].map((stat, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.1, duration: 0.6 }}
                    viewport={{ once: true }}
                    className="text-center">
                    <div className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                      {stat.number}
                    </div>
                    <div className="text-sm text-gray-600 mt-1">{stat.label}</div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="relative">
              <div className="grid grid-cols-2 gap-4">
                <motion.div whileHover={{ scale: 1.05 }} className="space-y-4">
                  <Image
                    src="/images/water-treatment-1.jpg"
                    alt="Aerial View of Water Treatment Facility"
                    width={300}
                    height={250}
                    className="rounded-xl shadow-lg"
                  />
                  <Image
                    src="/images/water-treatment-2.jpg"
                    alt="Circular Water Treatment Tanks"
                    width={300}
                    height={200}
                    className="rounded-xl shadow-lg"
                  />
                </motion.div>
                <motion.div whileHover={{ scale: 1.05 }} className="space-y-4 pt-8">
                  <Image
                    src="/images/water-treatment-3.jpg"
                    alt="Industrial Water Treatment Infrastructure"
                    width={300}
                    height={200}
                    className="rounded-xl shadow-lg"
                  />
                  <Image
                    src="/images/water-treatment-4.jpg"
                    alt="Large Scale Water Treatment Facility"
                    width={300}
                    height={250}
                    className="rounded-xl shadow-lg"
                  />
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="text-center mb-16">
            <Badge className="mb-4 bg-green-100 text-green-700">Get In Touch</Badge>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">
              <span className="bg-gradient-to-r from-blue-600 to-green-600 bg-clip-text text-transparent">
                Ready to Transform Your Water Quality?
              </span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Contact our experts today for a free consultation and discover how our solutions can meet your specific
              needs.
            </p>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-16">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}
              className="space-y-8">
              {[
                {
                  icon: Phone,
                  title: "Call Us",
                  content: "+91 8758145245",
                  alternateContent: "+91 94297 89765",
                  description: "Available 24/7 for emergency support",
                },
                {
                  icon: MapPin,
                  title: "Visit Us",
                  content: "Street-6 Block-96, Kalawad Road, B/H Nill Da Dhaba Ruda No.1, Rajkot - 360 005",
                  description: "Schedule a facility tour",
                },
                {
                  icon: Mail,
                  title: "Email Us",
                  content: "Info@econestsolutions.co.in",
                  description: "Send us an email",
                },
                {
                  icon: Clock,
                  title: "Business Hours",
                  content: "Mon - Fri: 8:00 AM - 6:00 PM",
                  description: "Emergency support available 24/7",
                },
              ].map((contact, index) => (
                <motion.div
                  key={index}
                  whileHover={{ x: 10 }}
                  className="flex items-start space-x-4 p-6 rounded-xl bg-gradient-to-r from-blue-50 to-green-50 border border-blue-100">
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-green-500 rounded-lg flex items-center justify-center flex-shrink-0">
                    <contact.icon className="w-6 h-6 text-white" />
                  </div>
                  <div>
                    <h3 className="font-bold text-gray-800 mb-1">{contact.title}</h3>
                    <p className="text-blue-600 font-medium mb-1">{contact.content}</p>
                    <p className="text-blue-600 font-medium mb-1">{contact?.alternateContent}</p>
                    <p className="text-sm text-gray-600">{contact.description}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              viewport={{ once: true }}>
              <Card className="shadow-xl border-0">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold mb-6 text-gray-800">Request a Quote</h3>
                  <form className="space-y-6">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">First Name</label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="John"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">Last Name</label>
                        <input
                          type="text"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
                      <input
                        type="email"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="john@example.com"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                      <textarea
                        rows={4}
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                        placeholder="Tell us about your project requirements..."
                      />
                    </div>
                    <Button className="w-full bg-gradient-to-r from-blue-600 to-green-600 hover:from-blue-700 hover:to-green-700 text-white py-6 text-lg">
                      Send Message
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
