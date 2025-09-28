"use client";

import { motion, AnimatePresence } from "framer-motion";

import {
  FaFacebookF,
  FaLinkedinIn,
  FaTwitter,
  FaInstagram,
  FaMapMarkerAlt,
  FaEnvelope,
  FaPhone,
} from "react-icons/fa";
import { useState } from "react";

export default function Home() {
  return (
    <div className="flex flex-col space-y-[50px]">
      {/* FAQ Section */}
      <section className="bg-gradient-to-b">
        <div className="max-w-screen-xl mx-auto px-5 bg-white ">
          {/* Header */}
          <div className="flex flex-col items-center text-center">
            <h2 className="font-bold text-3xl sm:text-4xl lg:text-6xl mt-8 tracking-tight">
              Frequently asked questions
            </h2>
          </div>

          {/* FAQ Items */}
          <div className="grid divide-y divide-neutral-200 max-w-md sm:max-w-2xl lg:max-w-4xl mx-auto mt-12">
            {faqItems.map((item, index) => (
              <FAQItem
                key={index}
                question={item.question}
                answer={item.answer}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="bg-gradient-to-b">
        <div className="relative overflow-hidden mx-4 px-4 py-14 rounded-2xl bg-blue-600 md:px-8 md:mx-8">
          <div className="relative z-10 max-w-2xl mx-auto text-center">
            {/* Title */}
            <h3 className="font-bold text-2 xl sm:text-3xl lg:text-5xl mt-8 tracking-tight text-white">
              Get In Touch
            </h3>

            {/* Description */}
            <p className="mt-4 text-blue-100 leading-relaxed text-sm sm:text-base lg:text-lg">
              Contact us now to enquire our plumbing services, whether you have
              a commercial project that requires support, or a domestic plumbing
              task that needs the attention of a trusted professional.
            </p>

            {/* Button */}
            <div className="mt-6">
              <a
                href="javascript:void(0)"
                className="inline-flex items-center px-5 py-3 rounded-lg font-medium text-blue-600 bg-white hover:bg-blue-50 active:bg-blue-100 duration-150 shadow-md"
              >
                Book a Professional Plumber
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="ml-2 w-5 h-5"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth="2"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </a>
            </div>
          </div>

          {/* Overlay Gradient */}
          <div
            className="absolute inset-0 w-full h-full rounded-2xl"
            style={{
              background:
                "linear-gradient(268.24deg, rgba(59, 130, 246, 0.76) 50%, rgba(59, 130, 246, 0.545528) 80.61%, rgba(55, 48, 163, 0) 117.35%)",
            }}
          ></div>
        </div>
      </section>
          <footer className="bg-white border-t border-gray-200">
      <div className="max-w-screen-xl mx-auto px-6 py-12 md:py-16 lg:py-20">
        {/* Top Section */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10 md:gap-12 lg:gap-16">
          {/* Logo + Socials */}
          <div>
            <h2 className="font-bold text-2xl md:text-3xl mb-6">Business Logo</h2>
            <div className="flex space-x-6">
              <a href="#" className="text-black hover:text-gray-700">
                <FaFacebookF size={20} />
              </a>
              <a href="#" className="text-black hover:text-gray-700">
                <FaLinkedinIn size={20} />
              </a>
              <a href="#" className="text-black hover:text-gray-700">
                <FaTwitter size={20} />
              </a>
              <a href="#" className="text-black hover:text-gray-700">
                <FaInstagram size={20} />
              </a>
            </div>
          </div>

          {/* Our Services */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Our Services</h3>
            <ul className="space-y-3 text-base text-gray-800">
              <li><a href="#">Plumbing</a></li>
              <li><a href="#">Drainage</a></li>
              <li><a href="#">Bathrooms</a></li>
              <li><a href="#">Commercial</a></li>
            </ul>
          </div>

          {/* Useful Links */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Useful Links</h3>
            <ul className="grid grid-cols-2 gap-x-8 gap-y-3 text-base text-gray-800">
              <li><a href="#">Contact Us</a></li>
              <li><a href="#">Customer</a></li>
              <li><a href="#">Updates</a></li>
              <li><a href="#">Locations</a></li>
              <li><a href="#">About Us</a></li>
              <li><a href="#">Rates</a></li>
              <li className="col-span-2"><a href="#">Sitemap</a></li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="font-semibold text-lg mb-4">Contact Info</h3>
            <ul className="space-y-4 text-base">
              <li className="flex items-center gap-3">
                <FaMapMarkerAlt className="text-black" size={16} />
                <span className="font-semibold text-gray-800">
                  1 Sail Street, London, SE11 6NQ
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaEnvelope className="text-black" size={16} />
                <span className="font-semibold text-gray-800">
                  enquiries@PlumbingPros.com
                </span>
              </li>
              <li className="flex items-center gap-3">
                <FaPhone className="text-black" size={16} />
                <span className="font-semibold text-gray-800">
                  020 4527 6474
                </span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="mt-16 md:mt-16 flex flex-col sm:flex-row justify-between items-center text-sm md:text-base text-gray-500 pt-10 md:pt-8">
          <p>© Plumbing Pros. All Rights Reserved</p>
          <p>Website by IH Adventure And Creative</p>
        </div>
      </div>
    </footer>
    </div>
  );
}

function FAQItem({ question, answer }) {
  const [open, setOpen] = useState(false);

  return (
    <div className="py-6 lg:py-8">
      <button
        onClick={() => setOpen(!open)}
        className="flex justify-between items-center w-full font-semibold cursor-pointer text-left"
      >
        <span className="text-sm sm:text-lg lg:text-2xl">{question}</span>
        <motion.span
          animate={{ rotate: open ? 180 : 0 }}
          transition={{ duration: 0.3 }}
        >
          <svg
            fill="none"
            height="28"
            width="28"
            stroke="currentColor"
            strokeWidth="1.5"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M6 9l6 6 6-6"></path>
          </svg>
        </motion.span>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            key="content"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: "easeInOut" }}
            className="overflow-hidden"
          >
            <p className="text-neutral-600 mt-3 text-sm sm:text-base lg:text-xl leading-relaxed">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

const faqItems = [
  {
    question: "Do plumbers deal with heating?",
    answer:
      "Some of our local plumbers are also gas registered and experienced working on heating systems, bathrooms and kitchens.",
  },
  {
    question: "Do you charge a call out fee?",
    answer:
      "We offer a variety of billing options, including monthly and annual subscription plans, as well as pay-as-you-go pricing for certain services.",
  },
  {
    question: "How quickly can your company send out an engineer?",
    answer:
      "We offer a 30-day money-back guarantee for most of our subscription plans. Refund requests beyond 30 days are handled on a case-by-case basis.",
  },
  {
    question: "What should I do if I get a water leak?",
    answer:
      "To cancel your subscription, log in to your account, navigate to the subscription management page, and follow the steps to cancel.",
  },
];
