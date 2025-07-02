"use client";

import { motion } from "framer-motion";
import { Star } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-30 h-fit bg-white p-2 rounded-lg">
                <Image
                  src="/images/gfm-logo.png"
                  alt="GFM Logo"
                  width={100}
                  height={100}
                  className="object-contain w-30 h-fit"
                />
              </div>
            </div>
            <p className="text-gray-400 leading-relaxed">
              Leading provider of certified glass filter media and sustainable water treatment solutions worldwide.
            </p>
          </div>

          <div className="md:ml-10 lg:ml-20 ">
            <h3 className="font-bold mb-4">Company</h3>
            <ul className="space-y-2 text-gray-400">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/downloads" className="hover:text-white transition-colors">
                  Downloads
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold mb-4">Contact Info</h3>
            <div className="space-y-3 text-gray-400">
              <div>
                <p className="font-medium text-white mb-1">Phone</p>
                <p>+91 8758145245, +91 9429789765</p>
              </div>
              <div>
                <p className="font-medium text-white mb-1">Address</p>
                <p>Street-6 Block-96, Kalawad Road, B/H Nill Da Dhaba Ruda No.1, Rajkot - 360 005</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-center md:text-left">
              <p className="text-gray-400">&copy; 2025 GFM. All rights reserved.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
