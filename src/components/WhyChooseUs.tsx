"use client";

import {
  ShieldCheck,
  Clock,
  Award,
  Users,
  BarChart3,
  Sparkles,
} from "lucide-react";

export default function WhyChooseUs() {
  const features = [
    {
      icon: (
        <ShieldCheck className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
      ),
      title: "Highly Secured System",
      description:
        "Advanced role-based access control and data encryption to keep student records and administrative data safe.",
    },
    {
      icon: (
        <Clock className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
      ),
      title: "Real-time Tracking",
      description:
        "Monitor daily student attendance, live academic progress, and institutional activities instantly from anywhere.",
    },
    {
      icon: (
        <Award className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
      ),
      title: "Academic Excellence",
      description:
        "Streamlined tools for grading, report cards generation, and performance analytics to boost institution results.",
    },
    {
      icon: (
        <Users className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
      ),
      title: "Seamless Collaboration",
      description:
        "A unified communication hub connecting teachers, students, and parents effortlessly for a better ecosystem.",
    },
    {
      icon: (
        <BarChart3 className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
      ),
      title: "Powerful Analytics",
      description:
        "Deep insights and beautiful visual charts to understand school financial data, growth, and batch performance.",
    },
    {
      icon: (
        <Sparkles className="h-6 w-6 text-emerald-600 dark:text-emerald-400" />
      ),
      title: "User-Friendly UI",
      description:
        "A blazing fast, ultra-modern dashboard interface tailored for absolute ease of use, even on mobile devices.",
    },
  ];

  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 dark:bg-slate-900 lg:py-24">
      {/* Subtle Background Pattern */}
      <div className="absolute inset-0 -z-10 bg-[linear-gradient(to_right,#0f172a05_1px,transparent_1px),linear-gradient(to_bottom,#0f172a05_1px,transparent_1px)] bg-size-[4rem_4rem] dark:bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)]" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mx-auto max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-wider text-emerald-600 dark:text-emerald-400 bg-emerald-50 dark:bg-emerald-950/40 px-3 py-1 rounded-full">
            Why Choose Us
          </span>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Designed to Meet the Needs of{" "}
            <span className="bg-linear-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-teal-300">
              Modern Institutions
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto">
            EduSphere eliminates repetitive tasks, enabling your school to focus
            entirely on delivering top-notch education.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => (
            <div
              key={index}
              className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all hover:-translate-y-1 hover:border-emerald-500/30 hover:shadow-md hover:shadow-emerald-500/5 dark:border-slate-800 dark:bg-slate-950 dark:hover:border-emerald-400/30"
            >
              {/* Card Content */}
              <div>
                {/* Icon Wrapper */}
                <div className="inline-flex rounded-xl bg-slate-50 p-3 ring-1 ring-slate-200/50 transition-colors group-hover:bg-emerald-50 dark:bg-slate-900 dark:ring-slate-800 dark:group-hover:bg-emerald-950/30">
                  {feature.icon}
                </div>

                {/* Title */}
                <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white transition-colors group-hover:text-emerald-600 dark:group-hover:text-emerald-400">
                  {feature.title}
                </h3>

                {/* Description */}
                <p className="mt-2 text-sm leading-relaxed text-slate-500 dark:text-slate-400">
                  {feature.description}
                </p>
              </div>

              {/* Decorative bottom line on hover */}
              <div className="absolute bottom-0 left-0 h-0.5 w-0 bg-linear-to-r from-emerald-500 to-teal-400 transition-all duration-300 group-hover:w-full" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
