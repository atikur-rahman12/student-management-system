"use client";

import Link from "next/link";
import { GraduationCap, Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { FaFacebook, FaInstagram, FaLinkedin, FaTwitter } from "react-icons/fa";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-slate-50 text-slate-600 dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="flex flex-col gap-4">
            <Link href="/" className="flex items-center gap-2 group w-fit">
              <div className="rounded-xl bg-emerald-600 p-2 text-white shadow-lg shadow-emerald-500/20 transition-transform group-hover:scale-105">
                <GraduationCap className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Edu
                <span className="text-emerald-600 dark:text-emerald-400">
                  Sphere
                </span>
              </span>
            </Link>
            <p className="text-sm leading-relaxed text-slate-500 dark:text-slate-400">
              A comprehensive and modern student management ecosystem designed
              to streamline academic operations, empower teachers, and inspire
              students.
            </p>
            {/* Social Icons */}
            <div className="flex items-center gap-3 mt-2">
              <a
                href="#"
                className="rounded-lg p-2 bg-white border border-slate-200 text-slate-500 hover:text-emerald-600 hover:border-emerald-200 shadow-sm transition-all dark:bg-slate-900 dark:border-slate-800 dark:hover:text-emerald-400 dark:hover:border-emerald-950"
              >
                <FaFacebook className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="rounded-lg p-2 bg-white border border-slate-200 text-slate-500 hover:text-emerald-600 hover:border-emerald-200 shadow-sm transition-all dark:bg-slate-900 dark:border-slate-800 dark:hover:text-emerald-400 dark:hover:border-emerald-950"
              >
                <FaTwitter className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="rounded-lg p-2 bg-white border border-slate-200 text-slate-500 hover:text-emerald-600 hover:border-emerald-200 shadow-sm transition-all dark:bg-slate-900 dark:border-slate-800 dark:hover:text-emerald-400 dark:hover:border-emerald-950"
              >
                <FaInstagram className="h-4 w-4" />
              </a>
              <a
                href="#"
                className="rounded-lg p-2 bg-white border border-slate-200 text-slate-500 hover:text-emerald-600 hover:border-emerald-200 shadow-sm transition-all dark:bg-slate-900 dark:border-slate-800 dark:hover:text-emerald-400 dark:hover:border-emerald-950"
              >
                <FaLinkedin className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links Column */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-slate-900 uppercase dark:text-white">
              Quick Links
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/students"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Students Portal
                </Link>
              </li>
              <li>
                <Link
                  href="/teachers"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Teachers Directory
                </Link>
              </li>
              <li>
                <Link
                  href="/courses"
                  className="hover:text-emerald-600 dark:hover:text-emerald-400 transition-colors"
                >
                  Explore Courses
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Support Column */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-slate-900 uppercase dark:text-white">
              Contact & Info
            </h3>
            <ul className="mt-4 space-y-3 text-sm">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-5 w-5 text-emerald-600 dark:text-emerald-400 shrink-0 mt-0.5" />
                <span>
                  123 Academy Way, Education District, Dhaka, Bangladesh
                </span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>+880 1234-567890</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>support@edusphere.com</span>
              </li>
            </ul>
          </div>

          {/* Newsletter Column */}
          <div>
            <h3 className="text-sm font-semibold tracking-wider text-slate-900 uppercase dark:text-white">
              Stay Updated
            </h3>
            <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">
              Subscribe to our newsletter for latest updates, academic
              calendars, and news.
            </p>
            <form
              className="mt-4 sm:flex max-w-md gap-2"
              onSubmit={(e) => e.preventDefault()}
            >
              <div className="relative w-full">
                <input
                  type="email"
                  required
                  placeholder="Enter email address"
                  className="w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 pr-10 text-sm placeholder-slate-400 focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-800 dark:bg-slate-900 dark:placeholder-slate-500"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 rounded-lg bg-emerald-600 p-1.5 text-white hover:bg-emerald-700 transition-colors"
                >
                  <ArrowRight className="h-4 w-4" />
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 border-t border-slate-200 pt-8 dark:border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400 dark:text-slate-500">
          <p>© {currentYear} EduSphere. All rights reserved.</p>
          <div className="flex gap-6">
            <a
              href="#"
              className="hover:text-slate-600 dark:hover:text-slate-400 transition-colors"
            >
              Privacy Policy
            </a>
            <a
              href="#"
              className="hover:text-slate-600 dark:hover:text-slate-400 transition-colors"
            >
              Terms of Service
            </a>
            <a
              href="#"
              className="hover:text-slate-600 dark:hover:text-slate-400 transition-colors"
            >
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
