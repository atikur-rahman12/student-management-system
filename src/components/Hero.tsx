"use client";

import Link from "next/link";
import { ArrowRight, Play, CheckCircle, Shield, Zap } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-white pt-16 pb-20 dark:bg-slate-950 lg:pt-24 lg:pb-28">
      {/* Background Decorative Gradients */}
      <div className="absolute top-0 left-1/2 -z-10 h-150 w-250 -translate-x-1/2 bg-[radial-gradient(ellipse_at_top,rgba(16,185,129,0.08),transparent_50%)]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-2 lg:items-center">
          {/* Left Content Column */}
          <div className="flex flex-col text-center lg:text-left">
            {/* Badge */}
            <div className="mx-auto inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-sm font-medium text-emerald-700 dark:bg-emerald-950/40 dark:text-emerald-400 lg:mx-0 w-fit">
              <Zap className="h-4 w-4" />
              <span>Next-Gen Academic Management</span>
            </div>

            {/* Title */}
            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-slate-900 sm:text-5xl md:text-6xl dark:text-white">
              Empower Learning with{" "}
              <span className="block mt-1 bg-linear-to-r select-none from-emerald-600 to-teal-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-teal-300">
                EduSphere
              </span>
            </h1>

            {/* Description */}
            <p className="mt-6 text-base text-slate-600 sm:text-lg md:text-xl dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
              A premium, all-in-one student management ecosystem. Simplify
              operations, automate administrative tasks, and foster rich
              collaboration between teachers, students, and parents.
            </p>

            {/* CTA Buttons */}
            <div className="mt-10 flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4">
              <Link
                href="/register"
                className="group flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl bg-emerald-600 px-6 py-3.5 text-base font-medium text-white shadow-lg shadow-emerald-500/20 hover:bg-emerald-700 hover:shadow-xl hover:shadow-emerald-500/30 transition-all"
              >
                Get Started Free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
              <Link
                href="/courses"
                className="flex w-full sm:w-auto items-center justify-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-base font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80"
              >
                <Play className="h-4 w-4 text-emerald-600 dark:text-emerald-400 fill-current" />
                Explore Courses
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="mt-10 grid grid-cols-2 gap-4 max-w-sm mx-auto lg:mx-0 pt-8 border-t border-slate-100 dark:border-slate-900">
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <CheckCircle className="h-5 w-5 text-emerald-500 shrink-0" />
                <span>Easy Onboarding</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500 dark:text-slate-400">
                <Shield className="h-5 w-5 text-emerald-500 shrink-0" />
                <span>Secured Data Encrypted</span>
              </div>
            </div>
          </div>

          {/* Right Visual Column (Modern Card/Dashboard Preview) */}
          <div className="relative mx-auto w-full max-w-lg lg:max-w-none">
            {/* Outer Decorative Glow */}
            <div className="absolute -inset-1 rounded-2xl bg-linear-to-r from-emerald-500 to-teal-500 opacity-20 blur-xl dark:opacity-30" />

            {/* The Main Container representing a premium dashboard mockup piece */}
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/50 p-4 shadow-2xl dark:border-slate-800 dark:bg-slate-900/50 backdrop-blur-sm">
              {/* Top bar window simulation */}
              <div className="flex items-center gap-1.5 pb-4 border-b border-slate-200 dark:border-slate-800">
                <div className="h-3 w-3 rounded-full bg-rose-400" />
                <div className="h-3 w-3 rounded-full bg-amber-400" />
                <div className="h-3 w-3 rounded-full bg-emerald-400" />
                <span className="text-xs text-slate-400 ml-2 font-mono">
                  edusphere-dashboard.v1
                </span>
              </div>

              {/* Box Content Grid - Simulating clean Equal Height Cards & Analytics */}
              <div className="mt-4 grid grid-cols-2 gap-4">
                {/* Card 1 */}
                <div className="rounded-xl border border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950 flex flex-col justify-between min-h-35">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Total Students
                    </span>
                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">
                      1,240
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-md w-fit">
                    +12% This Month
                  </span>
                </div>

                {/* Card 2 */}
                <div className="rounded-xl border border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950 flex flex-col justify-between min-h-35">
                  <div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Active Courses
                    </span>
                    <h3 className="text-3xl font-bold text-slate-900 dark:text-white mt-1">
                      42
                    </h3>
                  </div>
                  <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/50 px-2 py-0.5 rounded-md w-fit">
                    9 New Enrolled
                  </span>
                </div>

                {/* Card 3 (Full Width Bottom Analytics) */}
                <div className="col-span-2 rounded-xl border border-slate-200/60 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-950">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Live Attendance
                    </span>
                    <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                  </div>
                  <div className="h-3 w-full rounded-full bg-slate-100 dark:bg-slate-800 overflow-hidden">
                    <div className="h-full w-[94%] rounded-full bg-linear-to-r from-emerald-500 to-teal-400" />
                  </div>
                  <div className="flex justify-between items-center mt-2 text-xs text-slate-500">
                    <span>94% Attendance Rate</span>
                    <span className="font-semibold text-slate-700 dark:text-slate-300">
                      Excellent
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
