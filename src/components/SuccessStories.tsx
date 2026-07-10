"use client";

import Image from "next/image";
import { Quote, Star, ArrowUpRight, GraduationCap } from "lucide-react";

// Mock Data for Success Stories
const stories = [
  {
    id: 1,
    name: "Anika Rahman",
    role: "Software Engineer at TechCorp",
    batch: "HSC Batch of 2024",
    image:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=400&h=400",
    quote:
      "EduSphere-এর পার্সোনালাইজড ড্যাশবোর্ড এবং লাইভ ট্র্যাকিং আমার পড়াশোনার রুটিন সম্পূর্ণ বদলে দিয়েছিল। শিক্ষকদের মেন্টরশিপ ও গোছানো রিসোর্স ছাড়া বুয়েটে চান্স পাওয়া কঠিন হতো।",
    rating: 5,
  },
  {
    id: 2,
    name: "Tanvir Ahmed",
    role: "Data Analyst Trainee",
    batch: "Science Department, 2025",
    image:
      "https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?auto=format&fit=crop&q=80&w=400&h=400",
    quote:
      "আমি যেকোনো সময় আমার প্রগ্রেস রিপোর্ট দেখতে পারতাম, যা আমাকে আরও ভালো করার অনুপ্রেরণা দিত। রেগুলার কুইজ আর অ্যানালিটিক্স ফিচারগুলো আসলেই অসাধারন ছিল।",
    rating: 5,
  },
  {
    id: 3,
    name: "Sajid Hasan",
    role: "Undergrad Student, DU",
    batch: "Commerce Department, 2024",
    image:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=400&h=400",
    quote:
      "EduSphere-এর কোর্স ম্যানেজমেন্ট সিস্টেম অনেক সহজ। ইন্টারফেসটি এত প্রিমিয়াম এবং গোছানো যে পড়াশোনা করতে বোরিং লাগে না। এটি শুধু একটি পোর্টাল নয়, একটি কমপ্লিট লার্নিং গাইড।",
    rating: 5,
  },
];

export default function SuccessStories() {
  return (
    <section className="relative overflow-hidden bg-slate-50 py-20 dark:bg-slate-900 lg:py-24">
      {/* Decorative Blur Effect */}
      <div className="absolute -right-40 top-40 -z-10 h-[400px] w-[400px] rounded-full bg-emerald-500/5 blur-3xl dark:bg-emerald-500/10" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-100/60 px-3 py-1 text-sm font-medium text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-400">
            <GraduationCap className="h-4 w-4" />
            <span>Alumni & Student Success</span>
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
            Stories That Inspire Our{" "}
            <span className="bg-gradient-to-r from-emerald-600 to-teal-500 bg-clip-text text-transparent dark:from-emerald-400 dark:to-teal-300">
              Community
            </span>
          </h2>
          <p className="mt-4 text-base text-slate-600 dark:text-slate-400">
            EduSphere ব্যবহার করে আমাদের শিক্ষার্থীরা কীভাবে তাদের একাডেমিক
            লক্ষ্য অর্জন করেছে এবং ক্যারিয়ারে এগিয়ে গেছে তা তাদের মুখ থেকেই
            শুনুন।
          </p>
        </div>

        {/* Stories Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-3">
          {stories.map((story) => (
            <div
              key={story.id}
              className="flex flex-col justify-between rounded-2xl border border-slate-200/60 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md dark:border-slate-800 dark:bg-slate-950"
            >
              {/* Card Top: Rating and Quote Icon */}
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex gap-0.5 text-amber-400">
                    {[...Array(story.rating)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <div className="rounded-xl bg-slate-50 p-2 text-emerald-600 dark:bg-slate-900 dark:text-emerald-400">
                    <Quote className="h-5 w-5 transform rotate-180 fill-current" />
                  </div>
                </div>

                {/* Testimonial Text */}
                <p className="mt-6 text-sm leading-relaxed text-slate-600 dark:text-slate-300 italic">
                  "{story.quote}"
                </p>
              </div>

              {/* Card Bottom: User Profile Info */}
              <div className="mt-8 pt-6 border-t border-slate-100 dark:border-slate-900 flex items-center justify-between">
                <div className="flex items-center gap-3.5">
                  {/* Equal Image Container */}
                  <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border-2 border-emerald-500/20">
                    <img
                      src={story.image}
                      alt={story.name}
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold text-slate-900 dark:text-white">
                      {story.name}
                    </h4>
                    <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                      {story.role}
                    </p>
                  </div>
                </div>

                {/* Batch Badge */}
                <span className="inline-flex items-center gap-0.5 rounded-md bg-slate-50 px-2 py-1 text-[11px] font-medium text-slate-600 dark:bg-slate-900 dark:text-slate-400">
                  {story.batch.split(",")[0]}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="mt-12 text-center">
          <button className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-5 py-2.5 text-sm font-medium text-slate-700 hover:bg-slate-50 shadow-sm transition-colors dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800/80">
            Read More Success Stories
            <ArrowUpRight className="h-4 w-4 text-slate-400" />
          </button>
        </div>
      </div>
    </section>
  );
}
