"use client";

import { useState, ChangeEvent, FormEvent } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import toast from "react-hot-toast";
import {
  GraduationCap,
  User,
  Mail,
  Lock,
  Image as ImageIcon,
  ArrowRight,
  Check,
  X,
  Loader2,
  Sparkles,
  Eye,
  EyeOff,
} from "lucide-react";
import { FcGoogle } from "react-icons/fc";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "student",
  });

  const [image, setImage] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string>("");
  const [isUploading, setIsUploading] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const passwordRules = {
    length: formData.password.length >= 8,
    uppercase: /[A-Z]/.test(formData.password),
    lowercase: /[a-z]/.test(formData.password),
  };

  const isPasswordMatch =
    formData.password && formData.password === formData.confirmPassword;

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleRoleChange = (selectedRole: "student" | "teacher") => {
    setFormData((prev) => ({ ...prev, role: selectedRole }));
  };

  // Imgbb Image Upload Handler
  const handleImageChange = async (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selectedFile = e.target.files[0];
      setImage(selectedFile);
      setIsUploading(true);

      const imgbbApiKey = process.env.NEXT_PUBLIC_IMGBB_API_KEY;
      const body = new FormData();
      body.append("image", selectedFile);

      try {
        const response = await fetch(
          `https://api.imgbb.com/1/upload?key=${imgbbApiKey}`,
          {
            method: "POST",
            body: body,
          },
        );
        const data = await response.json();
        if (data.success) {
          setImageUrl(data.data.url);
          toast.success("Profile picture uploaded successfully!"); // Success Toast
        } else {
          toast.error("Image upload failed. Please try again."); // Error Toast
        }
      } catch (error) {
        console.error("Error uploading image:", error);
        toast.error("Something went wrong during image upload."); // Error Toast
      } finally {
        setIsUploading(false);
      }
    }
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    if (
      !passwordRules.length ||
      !passwordRules.uppercase ||
      !passwordRules.lowercase
    ) {
      toast.error("Please fulfill all password requirements."); // Error Toast
      return;
    }

    if (!isPasswordMatch) {
      toast.error("Passwords do not match."); // Error Toast
      return;
    }

    setIsSubmitting(true);

    const finalData = {
      name: formData.name,
      email: formData.email,
      role: formData.role,
      password: formData.password,
      profileImage: imageUrl || null,
    };

    console.log("Submitting Register Data:", finalData);

    setTimeout(() => {
      setIsSubmitting(false);
      toast.success("Registration successful! Welcome to EduSphere."); // Success Toast
    }, 1500);
  };

  return (
    <div className="relative min-h-[calc(100vh-4rem)] bg-slate-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8 dark:bg-slate-950 overflow-hidden">
      {/* Background Orbs */}
      <div className="absolute top-[-20%] left-[-10%] h-150 w-150 rounded-full bg-emerald-500/10 blur-[120px] dark:bg-emerald-500/5" />
      <div className="absolute bottom-[-20%] right-[-10%] h-150 w-150 rounded-full bg-teal-500/10 blur-[120px] dark:bg-teal-500/5" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className="max-w-md w-full space-y-6 bg-white/80 backdrop-blur-xl p-8 rounded-2xl border border-slate-200/80 shadow-2xl shadow-slate-200/50 dark:bg-slate-900/80 dark:border-slate-800 dark:shadow-none z-10"
      >
        {/* Header */}
        <div className="text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-linear-to-tr from-emerald-600 to-teal-500 text-white shadow-lg shadow-emerald-500/30">
            <GraduationCap className="h-6 w-6" />
          </div>
          <h2 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
            Create Account
          </h2>
          <p className="mt-1.5 text-sm text-slate-500 dark:text-slate-400">
            Join EduSphere and manage your portal effortlessly.
          </p>
        </div>

        {/* Google Signup Button */}
        <div className="space-y-4">
          <button
            type="button"
            onClick={() => console.log("Google Login Clicked")}
            className="flex w-full items-center justify-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 shadow-sm hover:bg-slate-50 transition-colors dark:border-slate-800 dark:bg-slate-950 dark:text-slate-300 dark:hover:bg-slate-900"
          >
            <FcGoogle className="h-5 w-5" />
            <span>Sign up with Google</span>
          </button>

          {/* OR Divider */}
          <div className="relative flex items-center justify-center py-2">
            <div className="w-full border-t border-slate-200 dark:border-slate-800" />
            <span className="absolute bg-white px-3 text-xs font-semibold uppercase tracking-wider text-slate-400 dark:bg-slate-900 rounded-full">
              Or
            </span>
          </div>
        </div>

        {/* Main Form */}
        <form className="space-y-4" onSubmit={handleSubmit}>
          {/* Name Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Full Name <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <User className="h-4 w-4" />
              </span>
              <input
                type="text"
                name="name"
                required
                value={formData.name}
                onChange={handleInputChange}
                placeholder="John Doe"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-800 dark:bg-slate-950 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Email Field */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Email Address <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <Mail className="h-4 w-4" />
              </span>
              <input
                type="email"
                name="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                placeholder="name@example.com"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-4 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-800 dark:bg-slate-950 text-slate-900 dark:text-white"
              />
            </div>
          </div>

          {/* Account Type Tabs (Below Name & Email) */}
          <div>
            <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
              Select Account Type <span className="text-rose-500">*</span>
            </label>
            <div className="relative flex rounded-xl bg-slate-100 p-1 dark:bg-slate-950 border border-slate-200/40 dark:border-slate-800/60">
              <button
                type="button"
                onClick={() => handleRoleChange("student")}
                className={`relative z-10 w-full py-2 text-sm font-medium transition-colors duration-300 ${formData.role === "student" ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400"}`}
              >
                Student
              </button>
              <button
                type="button"
                onClick={() => handleRoleChange("teacher")}
                className={`relative z-10 w-full py-2 text-sm font-medium transition-colors duration-300 ${formData.role === "teacher" ? "text-slate-900 dark:text-white" : "text-slate-500 dark:text-slate-400"}`}
              >
                Teacher
              </button>
              <motion.div
                layout
                className="absolute inset-y-1 left-1 w-[calc(50%-4px)] rounded-lg bg-white shadow-sm dark:bg-slate-900"
                animate={{ x: formData.role === "student" ? 0 : "100%" }}
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            </div>
          </div>

          {/* Optional Image Upload with Left Side Preview */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Profile Picture{" "}
              <span className="text-xs text-slate-400 font-normal">
                (Optional)
              </span>
            </label>
            <div className="flex items-center gap-4">
              {/* Left Side Preview Box */}
              <div className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-slate-50 shadow-sm dark:border-slate-800 dark:bg-slate-950 overflow-hidden">
                {isUploading ? (
                  <Loader2 className="h-5 w-5 animate-spin text-emerald-600" />
                ) : imageUrl ? (
                  <img
                    src={imageUrl}
                    alt="Profile preview"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex flex-col items-center justify-center text-slate-400 dark:text-slate-600">
                    <User className="h-5 w-5" />
                    <span className="text-[9px] font-semibold uppercase mt-0.5">
                      Empty
                    </span>
                  </div>
                )}
              </div>

              {/* Right Side Upload Button */}
              <label className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50/50 px-4 py-3 text-sm font-medium text-slate-600 hover:bg-slate-100/50 cursor-pointer dark:border-slate-800 dark:bg-slate-950 dark:text-slate-400 transition-colors h-14">
                <ImageIcon className="h-4 w-4 text-slate-400 shrink-0" />
                <span className="truncate text-xs">
                  {image ? image.name : "Upload profile picture"}
                </span>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Password Field with Toggle Visibility */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Password <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <Lock className="h-4 w-4" />
              </span>
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                required
                value={formData.password}
                onChange={handleInputChange}
                placeholder="••••••••"
                className="w-full rounded-xl border border-slate-200 bg-white py-2.5 pl-10 pr-11 text-sm focus:border-emerald-500 focus:outline-none focus:ring-2 focus:ring-emerald-500/20 dark:border-slate-800 dark:bg-slate-950 text-slate-900 dark:text-white"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                {showPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>

            {/* Validation Panel */}
            <div className="mt-2.5 space-y-1.5 rounded-xl bg-slate-50 p-3 dark:bg-slate-950/40 border border-slate-100 dark:border-slate-900/50">
              <div className="flex items-center gap-2 text-xs">
                {passwordRules.length ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <X className="h-3.5 w-3.5 text-slate-300 dark:text-slate-700" />
                )}
                <span
                  className={
                    passwordRules.length
                      ? "text-emerald-600 dark:text-emerald-400 font-medium"
                      : "text-slate-400"
                  }
                >
                  Minimum 8 characters
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                {passwordRules.uppercase ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <X className="h-3.5 w-3.5 text-slate-300 dark:text-slate-700" />
                )}
                <span
                  className={
                    passwordRules.uppercase
                      ? "text-emerald-600 dark:text-emerald-400 font-medium"
                      : "text-slate-400"
                  }
                >
                  One uppercase letter (A-Z)
                </span>
              </div>
              <div className="flex items-center gap-2 text-xs">
                {passwordRules.lowercase ? (
                  <Check className="h-3.5 w-3.5 text-emerald-500" />
                ) : (
                  <X className="h-3.5 w-3.5 text-slate-300 dark:text-slate-700" />
                )}
                <span
                  className={
                    passwordRules.lowercase
                      ? "text-emerald-600 dark:text-emerald-400 font-medium"
                      : "text-slate-400"
                  }
                >
                  One lowercase letter (a-z)
                </span>
              </div>
            </div>
          </div>

          {/* Confirm Password Field with Toggle Visibility */}
          <div>
            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
              Confirm Password <span className="text-rose-500">*</span>
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
                <Lock className="h-4 w-4" />
              </span>
              <input
                type={showConfirmPassword ? "text" : "password"}
                name="confirmPassword"
                required
                value={formData.confirmPassword}
                onChange={handleInputChange}
                placeholder="••••••••"
                className={`w-full rounded-xl border bg-white py-2.5 pl-10 pr-11 text-sm focus:outline-none focus:ring-2 dark:bg-slate-950 text-slate-900 dark:text-white ${
                  formData.confirmPassword
                    ? isPasswordMatch
                      ? "border-emerald-500 focus:border-emerald-500 focus:ring-emerald-500/20"
                      : "border-rose-400 focus:border-rose-500 focus:ring-rose-500/20"
                    : "border-slate-200 dark:border-slate-800 focus:border-emerald-500 focus:ring-emerald-500/20"
                }`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute inset-y-0 right-0 flex items-center pr-3.5 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
              >
                {showConfirmPassword ? (
                  <EyeOff className="h-4 w-4" />
                ) : (
                  <Eye className="h-4 w-4" />
                )}
              </button>
            </div>
            {formData.confirmPassword && (
              <p
                className={`text-[11px] font-medium mt-1 ${isPasswordMatch ? "text-emerald-600" : "text-rose-500"}`}
              >
                {isPasswordMatch
                  ? "Passwords match perfectly"
                  : "Passwords do not match"}
              </p>
            )}
          </div>

          {/* Register Button */}
          <button
            type="submit"
            disabled={isUploading || isSubmitting}
            className="group relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-linear-to-r from-emerald-600 to-teal-600 px-4 py-3 text-sm font-medium text-white shadow-lg shadow-emerald-500/20 hover:from-emerald-700 hover:to-teal-700 transition-all disabled:opacity-50 disabled:cursor-not-allowed mt-6"
          >
            {isSubmitting ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                Crafting Profile...
              </>
            ) : (
              <>
                <Sparkles className="h-4 w-4 text-emerald-200" />
                Register to EduSphere
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </>
            )}
          </button>
        </form>

        {/* Footer Link */}
        <p className="text-center text-sm text-slate-500 dark:text-slate-400 mt-4">
          Already have an account?{" "}
          <Link
            href="/sign-in"
            className="font-semibold text-emerald-600 hover:text-emerald-500 dark:text-emerald-400 transition-colors"
          >
            Sign In
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
