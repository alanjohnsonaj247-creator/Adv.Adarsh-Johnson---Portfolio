"use client";

import { useState, useRef, useEffect } from "react";
import { motion } from "framer-motion";
import { Phone, Mail, MapPin, Send } from "lucide-react";

function LinkedInIcon({ size = 18 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="lucide lucide-linkedin"
    >
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    otherSubject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState<"idle" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");
  const [errors, setErrors] = useState<{ [key: string]: boolean }>({});

  const selectRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const selectEl = selectRef.current;
    if (!selectEl) return;

    const handleWheel = (e: WheelEvent) => {
      // Prevent the page itself from scrolling while cycling options inside the dropdown field
      e.preventDefault();

      const options = Array.from(selectEl.options);
      // Filter out disabled placeholder option
      const enabledIndices = options
        .map((opt, idx) => (opt.disabled ? -1 : idx))
        .filter((idx) => idx !== -1);

      if (enabledIndices.length === 0) return;

      const currentIndex = enabledIndices.indexOf(selectEl.selectedIndex);

      let nextIndex = currentIndex;
      if (e.deltaY > 0) {
        // Scroll down: next option
        nextIndex = Math.min(currentIndex + 1, enabledIndices.length - 1);
      } else if (e.deltaY < 0) {
        // Scroll up: previous option
        if (currentIndex === -1) {
          nextIndex = 0;
        } else {
          nextIndex = Math.max(currentIndex - 1, 0);
        }
      }

      const targetOptionIndex = enabledIndices[nextIndex];
      if (targetOptionIndex !== undefined && targetOptionIndex !== selectEl.selectedIndex) {
        const nextValue = options[targetOptionIndex].value;
        setFormData((prev) => ({ ...prev, subject: nextValue }));
        setErrors((prev) => ({ ...prev, subject: false }));
        setSubmitStatus("idle");
      }
    };

    selectEl.addEventListener("wheel", handleWheel, { passive: false });
    return () => {
      selectEl.removeEventListener("wheel", handleWheel);
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    // Custom validation
    const newErrors: { [key: string]: boolean } = {};
    if (!formData.name.trim()) newErrors.name = true;
    if (!formData.email.trim()) newErrors.email = true;
    if (!formData.subject) newErrors.subject = true;
    if (formData.subject === "Others" && !formData.otherSubject.trim()) newErrors.otherSubject = true;
    if (!formData.message.trim()) newErrors.message = true;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setSubmitStatus("error");
      setErrorMessage("Please fill out all fields correctly before submitting.");
      return;
    }

    setErrors({});
    setIsSubmitting(true);
    setSubmitStatus("idle");
    setErrorMessage("");

    try {
      const response = await fetch("/api/send", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const result = await response.json();

      if (response.ok && result.success) {
        setSubmitStatus("success");
        setFormData({
          name: "",
          email: "",
          subject: "",
          otherSubject: "",
          message: "",
        });
      } else {
        setSubmitStatus("error");
        setErrorMessage(result.error || "An error occurred while sending your message. Please try again.");
      }
    } catch (error: any) {
      setSubmitStatus("error");
      setErrorMessage("Failed to send message. Please check your network connection and try again.");
      console.error("Contact Form Submission Error:", error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: false }));
    }
    if (submitStatus === "error") {
      setSubmitStatus("idle");
    }
  };

  return (
    <section id="contact" className="relative py-20 bg-cream/30 border-b border-borderGray overflow-hidden">
      {/* Background Grid Pattern Layer */}
      <div className="absolute inset-0 bg-grid-pattern opacity-60 pointer-events-none -z-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">

        {/* Section Header */}
        <div className="flex flex-col mb-16 space-y-1">
          <span className="font-serif italic text-base text-primary">
            Get in Touch
          </span>
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-charcoal tracking-wide">
            Contact & Consultation
          </h2>
          <div className="w-12 h-[2px] bg-primary mt-1" />
        </div>

        {/* Two Column Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">

          {/* Left Column: Contact details */}
          <div className="lg:col-span-5 space-y-8">
            <div className="space-y-4">
              <h3 className="font-serif text-2xl font-bold text-charcoal tracking-wide">
                Office Information
              </h3>
              <p className="text-sm text-charcoal/70 leading-relaxed">
                For legal consultations, case evaluations, or general legal queries, please contact Adarsh Johnson using the details below or send a message through the inquiry form.
              </p>
            </div>

            <div className="space-y-6">
              {/* Phone */}
              <div className="flex items-start space-x-4 bg-white border border-borderGray p-5">
                <div className="p-3 bg-cream text-primary">
                  <Phone size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-charcoal/40 uppercase tracking-widest">
                    Call / Whatsapp
                  </h4>
                  <a
                    href="tel:+918590895039"
                    className="text-base font-semibold text-charcoal hover:text-primary transition-colors mt-1 block"
                  >
                    (+91) 8590 8950 39
                  </a>
                </div>
              </div>

              {/* Email */}
              <div className="flex items-start space-x-4 bg-white border border-borderGray p-5">
                <div className="p-3 bg-cream text-primary">
                  <Mail size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-charcoal/40 uppercase tracking-widest">
                    Email Correspondence
                  </h4>
                  <a
                    href="mailto:dreamsculptor1999@gmail.com"
                    className="text-base font-semibold text-charcoal hover:text-primary transition-colors mt-1 block"
                  >
                    dreamsculptor1999@gmail.com
                  </a>
                </div>
              </div>

              {/* Location */}
              <div className="flex items-start space-x-4 bg-white border border-borderGray p-5">
                <div className="p-3 bg-cream text-primary">
                  <MapPin size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-charcoal/40 uppercase tracking-widest">
                    Chambers Location
                  </h4>
                  <p className="text-base font-semibold text-charcoal mt-1">
                    Gallant Lexis LLP, Vanchiyoor, Thiruvananthapuram, Kerala, India
                  </p>
                </div>
              </div>

              {/* LinkedIn */}
              <div className="flex items-start space-x-4 bg-white border border-borderGray p-5">
                <div className="p-3 bg-cream text-primary">
                  <LinkedInIcon size={18} />
                </div>
                <div>
                  <h4 className="text-xs font-bold text-charcoal/40 uppercase tracking-widest">
                    Professional Network
                  </h4>
                  <a
                    href="https://www.linkedin.com/in/adarsh-johnson-9094aa190/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-base font-semibold text-charcoal hover:text-primary transition-colors mt-1 block"
                  >
                    linkedin.com
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Contact form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-borderGray p-8 md:p-10 shadow-sm">
              <h3 className="font-serif text-2xl font-bold text-charcoal tracking-wide mb-6">
                Consultation Request Form
              </h3>

              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="flex flex-col space-y-1">
                    <label htmlFor="name" className="text-xs font-bold text-charcoal/60 uppercase tracking-wider">
                      Your Name
                    </label>
                    <input
                      suppressHydrationWarning
                      type="text"
                      id="name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className={`bg-cream/20 border py-3 px-4 text-sm font-medium transition-colors text-charcoal focus:outline-none ${errors.name
                        ? "border-red-400 focus:border-red-400"
                        : "border-borderGray hover:border-primary/50 focus:border-primary"
                        }`}
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col space-y-1">
                    <label htmlFor="email" className="text-xs font-bold text-charcoal/60 uppercase tracking-wider">
                      Email Address
                    </label>
                    <input
                      suppressHydrationWarning
                      type="email"
                      id="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      className={`bg-cream/20 border py-3 px-4 text-sm font-medium transition-colors text-charcoal focus:outline-none ${errors.email
                        ? "border-red-400 focus:border-red-400"
                        : "border-borderGray hover:border-primary/50 focus:border-primary"
                        }`}
                    />
                  </div>
                </div>

                {/* Subject Dropdown */}
                <div className="flex flex-col space-y-1">
                  <label htmlFor="subject" className="text-xs font-bold text-charcoal/60 uppercase tracking-wider">
                    Nature of Case / Consultation
                  </label>
                  <select
                    suppressHydrationWarning
                    ref={selectRef}
                    id="subject"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleInputChange}
                    className={`bg-cream/20 border py-3 px-4 text-sm font-medium transition-colors text-charcoal cursor-pointer focus:outline-none ${errors.subject
                      ? "border-red-400 focus:border-red-400"
                      : "border-borderGray hover:border-primary/50 focus:border-primary"
                      }`}
                  >
                    <option value="" disabled>Select Practice Area...</option>
                    <option value="Civil Litigation">Civil Litigation</option>
                    <option value="Constitutional Law">Constitutional Law</option>
                    <option value="Administrative Law">Administrative Law</option>
                    <option value="Labour Law">Labour Law</option>
                    <option value="Legal Drafting & Research">Legal Drafting & Research</option>
                    <option value="Others">Others</option>
                  </select>
                </div>

                {/* Conditional Other Case Input */}
                {formData.subject === "Others" && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex flex-col space-y-1"
                  >
                    <label htmlFor="otherSubject" className="text-xs font-bold text-charcoal/60 uppercase tracking-wider">
                      Please Specify Case Type / Explanation
                    </label>
                    <input
                      suppressHydrationWarning
                      type="text"
                      id="otherSubject"
                      name="otherSubject"
                      required
                      value={formData.otherSubject}
                      onChange={handleInputChange}
                      className={`bg-cream/20 border py-3 px-4 text-sm font-medium transition-colors text-charcoal focus:outline-none ${errors.otherSubject
                        ? "border-red-400 focus:border-red-400"
                        : "border-borderGray hover:border-primary/50 focus:border-primary"
                        }`}
                      placeholder="Please specify nature of your case..."
                    />
                  </motion.div>
                )}

                {/* Message */}
                <div className="flex flex-col space-y-1">
                  <label htmlFor="message" className="text-xs font-bold text-charcoal/60 uppercase tracking-wider">
                    Brief Statement of Facts / Inquiry
                  </label>
                  <textarea
                    suppressHydrationWarning
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleInputChange}
                    className={`bg-cream/20 border py-3 px-4 text-sm font-medium transition-colors text-charcoal resize-none focus:outline-none ${errors.message
                      ? "border-red-400 focus:border-red-400"
                      : "border-borderGray hover:border-primary/50 focus:border-primary"
                      }`}
                  />
                </div>

                {/* Submit button */}
                <button
                  suppressHydrationWarning
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary hover:bg-primary-hover disabled:bg-primary/50 text-white font-semibold py-4 px-6 text-sm tracking-wider flex items-center justify-center space-x-2 transition-all duration-200 cursor-pointer"
                >
                  {isSubmitting ? (
                    <span>Processing Inquiry...</span>
                  ) : (
                    <>
                      <Send size={16} />
                      <span>Send Consultation Request</span>
                    </>
                  )}
                </button>

                {/* Feedback Messages */}
                {submitStatus === "success" && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-green-50 border border-green-200 text-green-800 text-sm font-medium text-center"
                  >
                    Your message has been sent successfully. We will review your query and respond shortly.
                  </motion.div>
                )}

                {submitStatus === "error" && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="p-4 bg-red-50 border border-red-200 text-red-800 text-sm font-medium text-center"
                  >
                    {errorMessage || "Please fill out all fields before submitting."}
                  </motion.div>
                )}
              </form>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
