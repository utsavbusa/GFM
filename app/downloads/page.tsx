"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Download, FileText, Award, Users, ShoppingBag, Search, Filter, ExternalLink } from "lucide-react";
import Navigation from "../components/navigation";

const downloadSections = [
  {
    title: "Technical Documentation",
    icon: FileText,
    color: "blue",
    items: ["GFM Technical Data Sheet"],
    pdfFile: "/docs/GFM Technical Data Sheet.pdf",
    pdfName: "GFM Technical Data Sheet.pdf",
  },
  {
    title: "GFM Brochure",
    icon: Award,
    color: "green",
    items: ["GFM Brochure"],
    pdfFile: "/docs/GFM Brochure.pdf",
    pdfName: "GFM Brochure.pdf",
  },
];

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

const getColorClasses = (color: string) => {
  const colors = {
    blue: {
      bg: "from-blue-500 to-blue-600",
      badge: "bg-blue-100 text-blue-700",
      hover: "hover:bg-blue-50",
    },
    green: {
      bg: "from-green-500 to-green-600",
      badge: "bg-green-100 text-green-700",
      hover: "hover:bg-green-50",
    },
    purple: {
      bg: "from-purple-500 to-purple-600",
      badge: "bg-purple-100 text-purple-700",
      hover: "hover:bg-purple-50",
    },
    orange: {
      bg: "from-orange-500 to-orange-600",
      badge: "bg-orange-100 text-orange-700",
      hover: "hover:bg-orange-50",
    },
  };
  return colors[color as keyof typeof colors] || colors.blue;
};

// Download handler function
const handleDownload = (pdfPath: string, fileName: string) => {
  const link = document.createElement("a");
  link.href = pdfPath;
  link.download = fileName;
  link.target = "_blank";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

export default function DownloadsPage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-green-50">
      <Navigation />

      {/* Hero Section */}
      <section className="pt-32 pb-16 px-4">
        <div className="container mx-auto">
          {/* Download Sections */}
          <motion.div variants={staggerContainer} initial="initial" animate="animate" className="space-y-12">
            {downloadSections.map((section, sectionIndex) => {
              const colorClasses = getColorClasses(section.color);

              return (
                <motion.div key={section.title} variants={fadeInUp}>
                  <Card className="shadow-xl border-0 overflow-hidden">
                    <div className={`bg-gradient-to-r ${colorClasses.bg} p-6`}>
                      <div className="flex items-center space-x-4 text-white">
                        <div className="w-12 h-12 bg-white/20 rounded-lg flex items-center justify-center">
                          <section.icon className="w-6 h-6" />
                        </div>
                        <div>
                          <h2 className="text-2xl font-bold">{section.title}</h2>
                          <p className="text-white/90">{section.items.length} documents available</p>
                        </div>
                      </div>
                    </div>

                    <CardContent className="p-6">
                      <div className="grid gap-3">
                        {section.items.map((item, itemIndex) => (
                          <motion.div
                            key={itemIndex}
                            initial={{ opacity: 0, x: -20 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: sectionIndex * 0.1 + itemIndex * 0.05 }}
                            className={`flex items-center justify-between p-4 rounded-lg border border-gray-200 ${colorClasses.hover} transition-colors group`}>
                            <div className="flex items-center space-x-3 flex-1">
                              <FileText className="w-5 h-5 text-gray-400 group-hover:text-gray-600" />
                              <span className="text-gray-700 group-hover:text-gray-900 font-medium">{item}</span>
                            </div>
                            <div className="flex items-center space-x-2">
                              {item.includes("video") && (
                                <Badge variant="secondary" className="text-xs">
                                  Video
                                </Badge>
                              )}
                              {item.includes("Test:") && <Badge className={colorClasses.badge}>Test Report</Badge>}
                              {item.includes("Certification:") && (
                                <Badge className={colorClasses.badge}>Certified</Badge>
                              )}
                              <Button
                                size="sm"
                                variant="ghost"
                                className="text-blue-600 hover:text-blue-700 hover:bg-blue-50"
                                onClick={() => handleDownload(section.pdfFile, section.pdfName)}>
                                <Download className="w-4 h-4 mr-1" />
                                Download
                              </Button>
                            </div>
                          </motion.div>
                        ))}
                      </div>

                      {/* Download All Button */}
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <Button
                          className={`bg-gradient-to-r ${colorClasses.bg} hover:opacity-90 text-white`}
                          size="lg"
                          onClick={() => handleDownload(section.pdfFile, section.pdfName)}>
                          <Download className="w-5 h-5 mr-2" />
                          Download All {section.title}
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              );
            })}
          </motion.div>
        </div>
      </section>
    </div>
  );
}
