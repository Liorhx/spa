"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import {
  Calendar,
  CheckCircle2,
  Clock,
  MessageCircle,
  Sparkles,
  User,
} from "lucide-react";
import {
  BOOKING_TIME_SLOTS,
  SITE_CONFIG,
  SPA_PACKAGES,
  TREATMENTS,
  getWhatsAppBookingUrl,
} from "@/data/spaConfig";
import { FadeIn, SectionHeading } from "./MotionPrimitives";

interface BookingSectionProps {
  preselectedOption: string;
}

interface BookingFormState {
  fullName: string;
  phone: string;
  email: string;
  treatment: string;
  date: string;
  timeSlot: string;
  guests: "1 Guest" | "2 Guests (Couple Suite)";
  notes: string;
}

type FormErrors = Partial<Record<keyof BookingFormState, string>>;

export default function BookingSection({
  preselectedOption,
}: BookingSectionProps) {
  const todayIso = useMemo(() => new Date().toISOString().split("T")[0], []);

  const allOptions = useMemo(
    () => [
      ...TREATMENTS.map((t) => `${t.name} (${t.price})`),
      ...SPA_PACKAGES.map((p) => `${p.name} (${p.price})`),
    ],
    []
  );

  const [form, setForm] = useState<BookingFormState>({
    fullName: "",
    phone: "",
    email: "",
    treatment: allOptions[0],
    date: "",
    timeSlot: BOOKING_TIME_SLOTS[1],
    guests: "1 Guest",
    notes: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (!preselectedOption) return;
    const match = allOptions.find((opt) =>
      opt.toLowerCase().startsWith(preselectedOption.toLowerCase())
    );
    if (match) {
      const id = window.setTimeout(() => {
        setForm((prev) => ({
          ...prev,
          treatment: match,
          guests: match.toLowerCase().includes("couple")
            ? "2 Guests (Couple Suite)"
            : prev.guests,
        }));
        setSubmittedRef(null);
      }, 0);
      return () => window.clearTimeout(id);
    }
  }, [preselectedOption, allOptions]);

  const validate = (): FormErrors => {
    const nextErrors: FormErrors = {};
    if (!form.fullName.trim() || form.fullName.trim().length < 2) {
      nextErrors.fullName = "Please enter your full name.";
    }
    const digits = form.phone.replace(/\D/g, "");
    if (digits.length < 8) {
      nextErrors.phone = "Please enter a valid contact phone number.";
    }
    if (!form.email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.date) {
      nextErrors.date = "Please choose your preferred date.";
    } else if (form.date < todayIso) {
      nextErrors.date = "Please choose today or an upcoming date.";
    }
    if (!form.timeSlot) {
      nextErrors.timeSlot = "Please select an appointment time.";
    }
    return nextErrors;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    const code = `AUR-${Math.floor(1000 + Math.random() * 9000)}`;
    setSubmittedRef(code);
  };

  const whatsappSummaryUrl = getWhatsAppBookingUrl(
    `Hello ${SITE_CONFIG.brandName} Concierge,\nI would like to confirm my spa reservation:\n• Ref: ${
      submittedRef ?? "New Request"
    }\n• Name: ${form.fullName || "[Guest]"}\n• Treatment: ${
      form.treatment
    }\n• Guests: ${form.guests}\n• Preferred Date: ${
      form.date || "Flexible"
    }\n• Time Slot: ${form.timeSlot}${
      form.notes ? `\n• Notes: ${form.notes}` : ""
    }`
  );

  return (
    <section
      id="booking"
      className="scroll-mt-20 border-b border-[#E5DED2] bg-[#FAF8F4] py-10 sm:py-16 lg:py-24"
    >
      <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Reservations"
          title="Reserve Your Sanctuary Moment"
          subtitle="Select your treatment, preferred date, and time below. Confirm directly or send your request straight to our WhatsApp concierge."
        />

        <FadeIn className="mt-7 sm:mt-12">
          <div className="overflow-hidden rounded-2xl border border-[#E5DED2] bg-white p-5 shadow-sm sm:rounded-3xl sm:p-10">
            {submittedRef ? (
              <div className="py-6 text-center">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#5E6B5C]/15 text-[#5E6B5C]">
                  <CheckCircle2 className="h-8 w-8" />
                </div>
                <p className="mt-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#8B7355]">
                  Reservation Request Received • {submittedRef}
                </p>
                <h3 className="mt-2 font-serif text-3xl font-medium text-[#1F1D1A]">
                  We Look Forward to Welcoming You, {form.fullName}
                </h3>
                <p className="mx-auto mt-3 max-w-lg text-sm text-[#5E5850]">
                  Our sanctuary concierge has noted your request for{" "}
                  <strong className="text-[#1F1D1A]">{form.treatment}</strong> on{" "}
                  <strong className="text-[#1F1D1A]">{form.date}</strong> at{" "}
                  <strong className="text-[#1F1D1A]">{form.timeSlot}</strong>. For
                  instant confirmation, tap below to send this summary on WhatsApp.
                </p>

                <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
                  <a
                    href={whatsappSummaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1F1D1A] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#FAF8F4] transition hover:bg-[#5E6B5C] sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Confirm via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={() => setSubmittedRef(null)}
                    className="w-full rounded-full border border-[#D4CBB8] px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#1F1D1A] transition hover:bg-[#F2EDE4] sm:w-auto"
                  >
                    Modify / Book Another
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  {/* Full Name */}
                  <div>
                    <label
                      htmlFor="booking-name"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4A453F]"
                    >
                      Full Name *
                    </label>
                    <div className="relative mt-2">
                      <User className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B7355]" />
                      <input
                        id="booking-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) =>
                          setForm({ ...form, fullName: e.target.value })
                        }
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-[#E5DED2] bg-[#FAF8F4] py-3 pl-10 pr-4 text-sm text-[#1F1D1A] placeholder:text-[#9A9288] focus:border-[#B89B6A] focus:bg-white focus:outline-none"
                      />
                    </div>
                    {errors.fullName && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.fullName}</p>
                    )}
                  </div>

                  {/* Phone */}
                  <div>
                    <label
                      htmlFor="booking-phone"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4A453F]"
                    >
                      Phone Number *
                    </label>
                    <input
                      id="booking-phone"
                      type="tel"
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="+91 00000 00000"
                      className="mt-2 w-full rounded-xl border border-[#E5DED2] bg-[#FAF8F4] px-4 py-3 text-sm text-[#1F1D1A] placeholder:text-[#9A9288] focus:border-[#B89B6A] focus:bg-white focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.phone}</p>
                    )}
                  </div>

                  {/* Email */}
                  <div>
                    <label
                      htmlFor="booking-email"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4A453F]"
                    >
                      Email Address *
                    </label>
                    <input
                      id="booking-email"
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="you@example.com"
                      className="mt-2 w-full rounded-xl border border-[#E5DED2] bg-[#FAF8F4] px-4 py-3 text-sm text-[#1F1D1A] placeholder:text-[#9A9288] focus:border-[#B89B6A] focus:bg-white focus:outline-none"
                    />
                    {errors.email && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Treatment, Guests & Date */}
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
                  <div className="sm:col-span-1">
                    <label
                      htmlFor="booking-treatment"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4A453F]"
                    >
                      Treatment / Package *
                    </label>
                    <div className="relative mt-2">
                      <Sparkles className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B7355]" />
                      <select
                        id="booking-treatment"
                        value={form.treatment}
                        onChange={(e) =>
                          setForm({ ...form, treatment: e.target.value })
                        }
                        className="w-full appearance-none rounded-xl border border-[#E5DED2] bg-[#FAF8F4] py-3 pl-10 pr-4 text-sm text-[#1F1D1A] focus:border-[#B89B6A] focus:bg-white focus:outline-none"
                      >
                        {allOptions.map((option) => (
                          <option key={option} value={option}>
                            {option}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-guests"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4A453F]"
                    >
                      Suite Preference
                    </label>
                    <select
                      id="booking-guests"
                      value={form.guests}
                      onChange={(e) =>
                        setForm({
                          ...form,
                          guests: e.target.value as BookingFormState["guests"],
                        })
                      }
                      className="mt-2 w-full rounded-xl border border-[#E5DED2] bg-[#FAF8F4] px-4 py-3 text-sm text-[#1F1D1A] focus:border-[#B89B6A] focus:bg-white focus:outline-none"
                    >
                      <option value="1 Guest">1 Guest (Private Suite)</option>
                      <option value="2 Guests (Couple Suite)">
                        2 Guests (Couple Suite)
                      </option>
                    </select>
                  </div>

                  <div>
                    <label
                      htmlFor="booking-date"
                      className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4A453F]"
                    >
                      Preferred Date *
                    </label>
                    <div className="relative mt-2">
                      <Calendar className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#8B7355]" />
                      <input
                        id="booking-date"
                        type="date"
                        min={todayIso}
                        value={form.date}
                        onChange={(e) => setForm({ ...form, date: e.target.value })}
                        className="w-full rounded-xl border border-[#E5DED2] bg-[#FAF8F4] py-3 pl-10 pr-4 text-sm text-[#1F1D1A] focus:border-[#B89B6A] focus:bg-white focus:outline-none"
                      />
                    </div>
                    {errors.date && (
                      <p className="mt-1.5 text-xs text-red-700">{errors.date}</p>
                    )}
                  </div>
                </div>

                {/* Time Slots */}
                <div>
                  <span className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#4A453F]">
                    <Clock className="h-3.5 w-3.5 text-[#8B7355]" />
                    Preferred Time Slot *
                  </span>
                  <div className="mt-2.5 flex flex-wrap gap-2">
                    {BOOKING_TIME_SLOTS.map((slot) => {
                      const active = form.timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setForm({ ...form, timeSlot: slot })}
                          className={`rounded-full px-4 py-2 text-xs font-semibold transition ${
                            active
                              ? "bg-[#1F1D1A] text-[#FAF8F4]"
                              : "border border-[#E5DED2] bg-[#FAF8F4] text-[#4A453F] hover:border-[#B89B6A]"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                  {errors.timeSlot && (
                    <p className="mt-1.5 text-xs text-red-700">{errors.timeSlot}</p>
                  )}
                </div>

                {/* Optional Notes */}
                <div>
                  <label
                    htmlFor="booking-notes"
                    className="block text-xs font-semibold uppercase tracking-[0.14em] text-[#4A453F]"
                  >
                    Pressure, Aroma or Therapist Preferences (Optional)
                  </label>
                  <textarea
                    id="booking-notes"
                    rows={3}
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    placeholder="E.g., gentle pressure on shoulders, lavender oil, celebrating an anniversary..."
                    className="mt-2 w-full rounded-xl border border-[#E5DED2] bg-[#FAF8F4] px-4 py-3 text-sm text-[#1F1D1A] placeholder:text-[#9A9288] focus:border-[#B89B6A] focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E5DED2] pt-6 sm:flex-row">
                  <button
                    type="submit"
                    className="w-full rounded-full bg-[#1F1D1A] px-9 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#FAF8F4] transition hover:bg-[#5E6B5C] sm:w-auto"
                  >
                    Request Appointment
                  </button>

                  <a
                    href={whatsappSummaryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-[#5E6B5C] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#5E6B5C] transition hover:bg-[#5E6B5C] hover:text-white sm:w-auto"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Book Directly on WhatsApp</span>
                  </a>
                </div>
              </form>
            )}
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
