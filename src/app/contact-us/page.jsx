"use client";
import React from "react";
import { useForm } from "react-hook-form";
import toast from "react-hot-toast";

const ContactUs = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm();

  const onSubmit = (data) => {
    console.log("Form Submitted:", data);
    toast.success("Message sent to our team");
    reset();
  };

  return (
    <div className="bg-base-300 min-h-screen">
      <div className="max-w-6xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-2 gap-12 items-center negative">
        {/* Left Column - Company Info */}
        <div>
          <h2 className="text-4xl font-bold mb-6 text-primary">Get in Touch</h2>
          <p className="text-gray-600 mb-8">
            We’d love to hear from you. Whether you have a question about our services,
            pricing, or anything else, our team is ready to answer all your questions.
          </p>

          <div className="space-y-5 text-gray-700">
            <p>
              <span className="font-semibold">Address:</span> 123 Main Street, Dhaka, Bangladesh
            </p>
            <p>
              <span className="font-semibold">Phone:</span> +880 1234 567 890
            </p>
            <p>
              <span className="font-semibold">Email:</span> support@company.com
            </p>
            <p>
              <span className="font-semibold">Office Hours:</span> Sat - Thu (9:00am - 6:00pm)
            </p>
          </div>
        </div>

        {/* Right Column - Contact Form */}
        <div className="bg-white rounded-md p-8">
          <h3 className="text-2xl font-semibold mb-6 text-center text-primary">Contact Us</h3>

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Name */}
            <div>
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                {...register("name", { required: "Name is required" })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Your Name"
              />
              {errors.name && (
                <p className="text-red-500 text-sm mt-1">{errors.name.message}</p>
              )}
            </div>

            {/* Email */}
            <div>
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                {...register("email", {
                  required: "Email is required",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Invalid email format",
                  },
                })}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Your Email"
              />
              {errors.email && (
                <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
              )}
            </div>

            {/* Message */}
            <div>
              <label className="block text-sm font-medium mb-1">Message</label>
              <textarea
                {...register("message", { required: "Message is required" })}
                rows={4}
                className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder="Write your message"
              />
              {errors.message && (
                <p className="text-red-500 text-sm mt-1">{errors.message.message}</p>
              )}
            </div>

            {/* Submit Button */}
            <button
              className="btn btn-primary w-full rounded-md"
              type="submit"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ContactUs;
