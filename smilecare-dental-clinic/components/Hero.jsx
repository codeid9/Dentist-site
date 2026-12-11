import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Star, ShieldCheck, Clock, CalendarCheck } from "lucide-react";

export default function Hero() {
  return (
    <section id="home" className="overflow-hidden bg-gradient-to-br from-white via-blue-50 to-white py-16 md:py-24">
      <div className="container grid items-center gap-14 lg:grid-cols-2">
        {/* Left Content */}
        <div>
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-blue-100 bg-white px-4 py-2 text-sm font-semibold text-blue-600 shadow-sm">
            <ShieldCheck size={17} />
            Trusted Family Dental Care
          </div>

          <h1 className="max-w-xl text-4xl leading-tight font-extrabold tracking-tight text-[#0F2A52] sm:text-5xl lg:text-6xl">
            Your Smile Deserves
            <span className="text-blue-600"> Expert Care.</span>
          </h1>

          <p className="mt-6 max-w-lg text-base leading-8 text-slate-600 md:text-lg">
            Experience gentle, modern and personalized dental care for your entire family. We're here to make every
            smile brighter and healthier.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <Link
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-6 py-4 font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-1 hover:bg-blue-700">
              Book Appointment
              <ArrowRight size={18} />
            </Link>

            <Link
              href="#services"
              className="rounded-xl border border-blue-200 bg-white px-6 py-4 font-bold text-[#0F2A52] transition hover:border-blue-600 hover:text-blue-600">
              Explore Services
            </Link>
          </div>

          <div className="mt-10 flex flex-wrap gap-6">
            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-blue-600">
                <ShieldCheck size={20} />
              </span>
              <span className="text-sm font-semibold text-slate-600">Expert Dentists</span>
            </div>

            <div className="flex items-center gap-2">
              <span className="flex h-10 w-10 items-center justify-center rounded-full bg-teal-100 text-teal-600">
                <Clock size={20} />
              </span>
              <span className="text-sm font-semibold text-slate-600">Flexible Hours</span>
            </div>
          </div>
        </div>

        {/* Right Image */}
        <div className="relative mx-auto w-full max-w-xl">
          <div className="absolute -right-8 -top-8 h-40 w-40 rounded-full bg-blue-200/50 blur-3xl" />
          <div className="absolute -bottom-8 -left-8 h-40 w-40 rounded-full bg-teal-200/50 blur-3xl" />

          <div className="relative overflow-hidden rounded-[32px] border-8 border-white shadow-2xl">
            <Image
              src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=1400&q=85"
              alt="Modern dental clinic treatment room"
              width={700}
              height={650}
              priority
              className="h-[380px] w-full object-cover sm:h-[480px]"
            />
          </div>

          {/* Rating Card */}
          <div className="absolute -left-3 top-12 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:-left-10">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-yellow-50 text-yellow-500">
              <Star size={25} fill="currentColor" />
            </span>
            <div>
              <p className="text-xl font-extrabold text-[#0F2A52]">4.9/5</p>
              <p className="text-xs text-slate-500">Patient Satisfaction</p>
            </div>
          </div>

          {/* Appointment Card */}
          <div className="absolute -bottom-5 right-2 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:-right-8">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-teal-50 text-teal-600">
              <CalendarCheck size={25} />
            </span>
            <div>
              <p className="font-bold text-[#0F2A52]">Easy Booking</p>
              <p className="text-xs text-slate-500">Your smile, our priority</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
