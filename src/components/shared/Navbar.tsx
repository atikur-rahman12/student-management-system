"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  GraduationCap,
  Menu,
  X,
  Home,
  Users,
  BookOpen,
  LayoutDashboard,
  User,
  LogOut,
  LogIn,
  UserPlus,
} from "lucide-react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false); // Auth State
  const pathname = usePathname();

  const toggleMenu = () => setIsOpen(!isOpen);
  const isActive = (path: string) => pathname === path;

  // এখানে emerald-600 এবং dark:emerald-400 ব্যবহার করা হয়েছে
  const navLinkStyle = (path: string) => `
    relative px-3 py-2 text-sm font-medium transition-colors duration-300
    ${
      isActive(path)
        ? "text-emerald-600 dark:text-emerald-400"
        : "text-slate-600 hover:text-emerald-600 dark:text-slate-300 dark:hover:text-emerald-400"
    }
  `;

  return (
    <nav className="sticky top-0 z-50 w-full border-b border-slate-200/80 bg-white/80 backdrop-blur-md dark:border-slate-800 dark:bg-slate-950/80">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex h-16 items-center justify-between">
          {/* Logo Section */}
          <div className="flex items-center">
            <Link href="/" className="flex items-center gap-2 group">
              <div className="rounded-xl bg-emerald-600 p-2 text-white shadow-lg shadow-emerald-500/30 transition-transform group-hover:scale-105">
                <GraduationCap className="h-6 w-6" />
              </div>
              <span className="text-xl font-bold tracking-tight text-slate-900 dark:text-white">
                Edu
                <span className="text-emerald-600 dark:text-emerald-400">
                  Sphere
                </span>
              </span>
            </Link>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:block">
            <div className="flex items-center space-x-4">
              <Link href="/" className={navLinkStyle("/")}>
                Home
              </Link>
              <Link href="/students" className={navLinkStyle("/students")}>
                Students
              </Link>
              <Link href="/teachers" className={navLinkStyle("/teachers")}>
                Teachers
              </Link>
              <Link href="/courses" className={navLinkStyle("/courses")}>
                Courses
              </Link>

              {isLoggedIn && (
                <>
                  <Link
                    href="/dashboard"
                    className={navLinkStyle("/dashboard")}
                  >
                    Dashboard
                  </Link>
                  <Link href="/profile" className={navLinkStyle("/profile")}>
                    Profile
                  </Link>
                </>
              )}
            </div>
          </div>

          {/* Right Side Buttons (Auth) */}
          <div className="hidden md:block">
            <div className="flex items-center gap-3">
              {!isLoggedIn ? (
                <>
                  <Link
                    href="/sign-in"
                    className="flex items-center gap-1.5 px-4 py-2 text-sm font-medium text-slate-700 hover:text-emerald-600 transition-colors dark:text-slate-300 dark:hover:text-emerald-400"
                  >
                    <LogIn className="h-4 w-4" />
                    Login
                  </Link>
                  <Link
                    href="/sign-up"
                    className="flex items-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2 text-sm font-medium text-white shadow-md shadow-emerald-500/20 hover:bg-emerald-700 transition-all hover:shadow-lg hover:shadow-emerald-500/30"
                  >
                    <UserPlus className="h-4 w-4" />
                    Register
                  </Link>
                </>
              ) : (
                <button
                  onClick={() => setIsLoggedIn(false)}
                  className="flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-4 py-2 text-sm font-medium text-rose-600 hover:bg-rose-100 transition-colors dark:border-rose-900/30 dark:bg-rose-950/20 dark:text-rose-400 dark:hover:bg-rose-950/40"
                >
                  <LogOut className="h-4 w-4" />
                  Logout
                </button>
              )}
            </div>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden">
            <button
              onClick={toggleMenu}
              className="inline-flex items-center justify-center rounded-xl p-2 text-slate-500 hover:bg-slate-100 hover:text-slate-700 focus:outline-none dark:text-slate-400 dark:hover:bg-slate-900 dark:hover:text-slate-300"
            >
              {isOpen ? (
                <X className="h-6 w-6" />
              ) : (
                <Menu className="h-6 w-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-b border-slate-200 bg-white px-4 py-4 dark:border-slate-800 dark:bg-slate-950">
          <div className="space-y-1.5">
            <Link
              href="/"
              onClick={toggleMenu}
              className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-base font-medium ${isActive("/") ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400" : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"}`}
            >
              <Home className="h-5 w-5" /> Home
            </Link>
            <Link
              href="/students"
              onClick={toggleMenu}
              className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-base font-medium ${isActive("/students") ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400" : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"}`}
            >
              <Users className="h-5 w-5" /> Students
            </Link>
            <Link
              href="/teachers"
              onClick={toggleMenu}
              className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-base font-medium ${isActive("/teachers") ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400" : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"}`}
            >
              <Users className="h-5 w-5" /> Teachers
            </Link>
            <Link
              href="/courses"
              onClick={toggleMenu}
              className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-base font-medium ${isActive("/courses") ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400" : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"}`}
            >
              <BookOpen className="h-5 w-5" /> Courses
            </Link>

            {isLoggedIn && (
              <>
                <div className="my-2 border-t border-slate-100 dark:border-slate-800" />
                <Link
                  href="/dashboard"
                  onClick={toggleMenu}
                  className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-base font-medium ${isActive("/dashboard") ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400" : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"}`}
                >
                  <LayoutDashboard className="h-5 w-5" /> Dashboard
                </Link>
                <Link
                  href="/profile"
                  onClick={toggleMenu}
                  className={`flex items-center gap-3 rounded-xl px-4 py-2.5 text-base font-medium ${isActive("/profile") ? "bg-emerald-50 text-emerald-600 dark:bg-emerald-950/50 dark:text-emerald-400" : "text-slate-600 hover:bg-slate-50 dark:text-slate-300 dark:hover:bg-slate-900"}`}
                >
                  <User className="h-5 w-5" /> Profile
                </Link>
              </>
            )}

            <div className="mt-4 pt-4 border-t border-slate-200 dark:border-slate-800">
              {!isLoggedIn ? (
                <div className="grid grid-cols-2 gap-3">
                  <Link
                    href="/sign-in"
                    onClick={toggleMenu}
                    className="flex items-center justify-center gap-1.5 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 dark:border-slate-800 dark:text-slate-300 dark:hover:bg-slate-900"
                  >
                    <LogIn className="h-4 w-4" /> Login
                  </Link>
                  <Link
                    href="/sign-up"
                    onClick={toggleMenu}
                    className="flex items-center justify-center gap-1.5 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-emerald-700"
                  >
                    <UserPlus className="h-4 w-4" /> Register
                  </Link>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setIsLoggedIn(false);
                    toggleMenu();
                  }}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-rose-50 py-2.5 text-sm font-medium text-rose-600 hover:bg-rose-100 dark:bg-rose-950/20 dark:text-rose-400 dark:hover:bg-rose-950/40"
                >
                  <LogOut className="h-4 w-4" /> Logout
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
