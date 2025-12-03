"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { articles as blogCards } from "./blog/articles";

const sliderImages = [
  {
    src: "https://images.pexels.com/photos/5737890/pexels-photo-5737890.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Doctor holding a bag of donated blood",
    caption: "Every drop of blood can save a life",
  },
  {
    src: "https://images.pexels.com/photos/4270366/pexels-photo-4270366.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Nurse inserting blood donation needle",
    caption: "Safe, quick and carefully monitored donation",
  },
  {
    src: "https://images.pexels.com/photos/3957987/pexels-photo-3957987.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Blood samples in lab for testing",
    caption: "Screened blood. Protected patients.",
  },
  {
    src: "https://images.pexels.com/photos/8471971/pexels-photo-8471971.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Volunteer donating blood",
    caption: "Regular donors, stronger communities",
  },
  {
    src: "https://images.pexels.com/photos/8088375/pexels-photo-8088375.jpeg?auto=compress&cs=tinysrgb&w=1200",
    alt: "Blood bags stored in a hospital fridge",
    caption: "Emergency stock for critical patients",
  },
];

const blogThumbnails: Record<string, string> = {
  "iron-deficiency-anemia":
    "https://images.pexels.com/photos/7659566/pexels-photo-7659566.jpeg?auto=compress&cs=tinysrgb&w=800",
  "thalassemia-regular-transfusions":
    "https://images.pexels.com/photos/8471971/pexels-photo-8471971.jpeg?auto=compress&cs=tinysrgb&w=800",
  "who-should-not-donate":
    "https://images.pexels.com/photos/6823562/pexels-photo-6823562.jpeg?auto=compress&cs=tinysrgb&w=800",
  "dengue-low-platelets":
    "https://images.pexels.com/photos/8460347/pexels-photo-8460347.jpeg?auto=compress&cs=tinysrgb&w=800",
  "heart-disease-and-donation":
    "https://images.pexels.com/photos/7659574/pexels-photo-7659574.jpeg?auto=compress&cs=tinysrgb&w=800",
  "understanding-cbc-report":
    "https://images.pexels.com/photos/8460340/pexels-photo-8460340.jpeg?auto=compress&cs=tinysrgb&w=800",
  "blood-groups-compatibility":
    "https://images.pexels.com/photos/5215024/pexels-photo-5215024.jpeg?auto=compress&cs=tinysrgb&w=800",
  "transfusion-reactions-safety":
    "https://images.pexels.com/photos/9088745/pexels-photo-9088745.jpeg?auto=compress&cs=tinysrgb&w=800",
  "cancer-chemotherapy-transfusions":
    "https://images.pexels.com/photos/7089020/pexels-photo-7089020.jpeg?auto=compress&cs=tinysrgb&w=800",
  "preparing-for-major-surgery":
    "https://images.pexels.com/photos/8460124/pexels-photo-8460124.jpeg?auto=compress&cs=tinysrgb&w=800",
  "plasma-platelets-whole-blood":
    "https://images.pexels.com/photos/3957987/pexels-photo-3957987.jpeg?auto=compress&cs=tinysrgb&w=800",
  "benefits-regular-heamatics-donor":
    "https://images.pexels.com/photos/8088375/pexels-photo-8088375.jpeg?auto=compress&cs=tinysrgb&w=800",
};

export default function Home() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [isNavOpen, setIsNavOpen] = useState(false);
  const [isBlogDropdownOpen, setIsBlogDropdownOpen] = useState(false);
  const router = useRouter();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % sliderImages.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-red-50 via-white to-red-50 text-zinc-900">
      {/* Top blue strip similar to reference */}
      <div className="w-full bg-blue-900 py-2 text-center text-xs font-semibold tracking-wide text-white sm:text-sm">
        Ask trusted questions about blood, diseases and transfusions &mdash; and get answers from qualified experts.
      </div>

      {/* Navbar */}
      <header className="sticky top-0 z-30 border-b border-red-100 bg-white/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-red-600 px-3 py-1 text-xs font-semibold tracking-[0.18em] text-white">
              HEAMATICS
            </span>
            <span className="hidden text-xs text-red-600 sm:inline">.com</span>
          </div>
          <nav className="hidden items-center gap-6 text-sm font-medium text-zinc-700 md:flex">
            <a href="#home" className="hover:text-red-600">
              Home
            </a>
            <a href="#diseases" className="hover:text-red-600">
              Blood diseases
            </a>
            <a href="#facts" className="hover:text-red-600">
              Detailed facts
            </a>
            <a href="#transfusions" className="hover:text-red-600">
              Blood transfusions
            </a>
            <a href="#tests" className="hover:text-red-600">
              Blood test interpretation
            </a>
            <a href="#blog" className="hover:text-red-600">
              Blog
            </a>
            <a href="#contact" className="rounded-full bg-red-600 px-4 py-1.5 text-white shadow-sm hover:bg-red-700">
              Contact
            </a>
          </nav>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-full border border-red-200 px-3 py-1 text-xs font-medium text-red-700 shadow-sm md:hidden"
            onClick={() => setIsNavOpen((open) => !open)}
          >
            <span className="inline-block h-3 w-3">
              <span
                className={`block h-0.5 w-full rounded-full bg-red-700 transition ${
                  isNavOpen ? "translate-y-1 rotate-45" : "-translate-y-0.5"
                }`}
              />
              <span
                className={`mt-0.5 block h-0.5 w-full rounded-full bg-red-700 transition ${
                  isNavOpen ? "-translate-y-1 -rotate-45" : "translate-y-0.5"
                }`}
              />
            </span>
            <span>{isNavOpen ? "Close" : "Menu"}</span>
          </button>
        </div>

        {/* Mobile nav drawer */}
        {isNavOpen && (
          <div className="border-t border-red-100 bg-white/95 shadow-sm md:hidden">
            <nav className="mx-auto flex max-w-6xl flex-col gap-1 px-4 py-3 text-sm font-medium text-zinc-800 sm:px-6 lg:px-8">
              <a
                href="#home"
                className="rounded-xl px-3 py-2 hover:bg-red-50 hover:text-red-700"
                onClick={() => setIsNavOpen(false)}
              >
                Home
              </a>
              <a
                href="#diseases"
                className="rounded-xl px-3 py-2 hover:bg-red-50 hover:text-red-700"
                onClick={() => setIsNavOpen(false)}
              >
                Blood diseases
              </a>
              <a
                href="#facts"
                className="rounded-xl px-3 py-2 hover:bg-red-50 hover:text-red-700"
                onClick={() => setIsNavOpen(false)}
              >
                Detailed facts
              </a>
              <a
                href="#transfusions"
                className="rounded-xl px-3 py-2 hover:bg-red-50 hover:text-red-700"
                onClick={() => setIsNavOpen(false)}
              >
                Blood transfusions
              </a>
              <a
                href="#tests"
                className="rounded-xl px-3 py-2 hover:bg-red-50 hover:text-red-700"
                onClick={() => setIsNavOpen(false)}
              >
                Blood test interpretation
              </a>
              <a
                href="#blog"
                className="flex items-center justify-between rounded-xl px-3 py-2 hover:bg-red-50 hover:text-red-700"
                onClick={(e) => {
                  e.preventDefault();
                  setIsBlogDropdownOpen((open) => !open);
                }}
              >
                <span>Blog</span>
                <span className={`text-[10px] transition-transform ${isBlogDropdownOpen ? "rotate-180" : ""}`}>
                  ▼
                </span>
              </a>
              {isBlogDropdownOpen && (
                <div className="ml-3 space-y-0.5 rounded-xl bg-red-50 px-3 py-2 text-[12px] text-zinc-700">
                  {blogCards.map((card, index) => (
                    <button
                      key={card.title}
                      type="button"
                      className="flex w-full items-start justify-between rounded-lg px-1 py-1 text-left hover:text-red-700"
                      onClick={() => {
                        setIsNavOpen(false);
                        setIsBlogDropdownOpen(false);
                        router.push(`/blog/${card.slug}`);
                      }}
                    >
                      <span className="line-clamp-1 flex-1">{card.title}</span>
                      <span className="ml-2 text-[10px] text-red-500">Read</span>
                    </button>
                  ))}
                </div>
              )}
              <a
                href="#contact"
                className="mt-1 rounded-full bg-red-600 px-3 py-2 text-center text-white shadow-sm hover:bg-red-700"
                onClick={() => setIsNavOpen(false)}
              >
                Contact
              </a>
            </nav>
          </div>
        )}
      </header>

      <main id="home" className="mx-auto max-w-6xl px-4 pb-16 pt-8 sm:px-6 lg:px-8">
        {/* Hero section with slider */}
        <section className="grid gap-10 lg:grid-cols-[1.3fr,1fr] lg:items-center">
          <div className="space-y-6">
            <p className="inline-flex items-center gap-2 rounded-full bg-red-50 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-red-700">
              Save up to 3 lives in 30 minutes
              <span className="h-1.5 w-1.5 rounded-full bg-red-500" />
              Become a regular blood donor
            </p>
            <h1 className="text-3xl font-bold leading-tight text-zinc-900 sm:text-4xl lg:text-5xl">
              Learn about <span className="text-red-600">blood diseases</span>,
              understand transfusions and become a life saver.
            </h1>
            <p className="max-w-xl text-sm text-zinc-600 sm:text-base">
              Expert-written articles, clear explanations of blood tests, and an easy way to submit your questions.
              Our medical review panel keeps everything accurate, simple and easy for patients and families.
            </p>
            <div className="flex flex-wrap gap-3">
              <a
                href="#question-form"
                className="inline-flex items-center justify-center rounded-full bg-red-600 px-6 py-2.5 text-sm font-semibold text-white shadow-md shadow-red-200 hover:bg-red-700"
              >
                Ask a doctor now
              </a>
              <a
                href="#blog"
                className="inline-flex items-center justify-center rounded-full border border-red-200 bg-white px-6 py-2.5 text-sm font-semibold text-red-700 hover:border-red-400 hover:text-red-800"
              >
                Read top articles
              </a>
            </div>
            <dl className="mt-4 grid grid-cols-3 gap-4 text-xs text-zinc-700 sm:text-sm">
              <div>
                <dt className="font-semibold text-zinc-900">Verified answers</dt>
                <dd>Every reply is checked by senior doctors.</dd>
              </div>
              <div>
                <dt className="font-semibold text-zinc-900">Blood topics</dt>
                <dd>Anemia, thalassemia, transfusions, laboratory tests.</dd>
              </div>
              <div>
                <dt className="font-semibold text-zinc-900">Free of cost</dt>
                <dd>No fee to ask questions, no login required.</dd>
              </div>
            </dl>
          </div>

          {/* Slider */}
          <div className="relative overflow-hidden rounded-3xl border border-red-100 bg-white shadow-lg shadow-red-100">
            <div className="relative h-64 w-full sm:h-72 lg:h-80">
              {sliderImages.map((image, index) => (
                <div
                  key={image.src}
                  className={`absolute inset-0 transition-opacity duration-700 ${
                    index === currentSlide ? "opacity-100" : "opacity-0"
                  }`}
                >
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="h-full w-full object-cover"
                    loading={index === currentSlide ? "eager" : "lazy"}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                  <div className="absolute bottom-4 left-4 right-4 flex items-end justify-between gap-4">
                    <p className="max-w-xs text-sm font-semibold text-white sm:text-base">
                      {image.caption}
                    </p>
                    <span className="rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-red-700">
                      Heamatics top story
                    </span>
                  </div>
                </div>
              ))}
            </div>
            {/* Dots */}
            <div className="flex items-center justify-center gap-2 bg-white/80 py-3">
              {sliderImages.map((_, index) => (
                <button
                  key={index}
                  type="button"
                  className={`h-2.5 w-2.5 rounded-full border border-red-400 transition ${
                    index === currentSlide ? "bg-red-500" : "bg-white hover:bg-red-100"
                  }`}
                  onClick={() => setCurrentSlide(index)}
                  aria-label={`Go to slide ${index + 1}`}
                />
              ))}
            </div>
          </div>
        </section>

        {/* White information band like reference */}
        <section
          id="question-form"
          className="mt-12 rounded-3xl bg-white p-6 text-center text-xs text-zinc-700 shadow-sm shadow-red-100 sm:text-sm md:p-8"
        >
          <p className="font-semibold">
            1. When you click any white heading, a detailed article with further related topics will open.
          </p>
          <p className="mt-3 font-semibold text-red-700">
            2. Use the form below to submit your question. Our doctors review questions regularly and select important
            ones to publish on heamatics.
          </p>
          <p className="mt-3">
            Doctors&apos; answers will be displayed on this page. In the central white area, medical pictures, motion
            graphics and short videos about blood will keep changing over time.
          </p>

          <form
            className="mx-auto mt-6 grid max-w-xl gap-3 text-left text-xs sm:text-sm"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="grid gap-3 sm:grid-cols-2">
              <label className="flex flex-col gap-1">
                <span className="font-semibold text-zinc-900">Your name</span>
                <input
                  type="text"
                  placeholder="Optional"
                  className="rounded-full border border-red-100 px-4 py-2 text-xs outline-none ring-red-300 focus:ring-2 sm:text-sm"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-semibold text-zinc-900">Email</span>
                <input
                  type="email"
                  required
                  placeholder="We will never share your email"
                  className="rounded-full border border-red-100 px-4 py-2 text-xs outline-none ring-red-300 focus:ring-2 sm:text-sm"
                />
              </label>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-semibold text-zinc-900">Topic</span>
              <select className="rounded-full border border-red-100 px-4 py-2 text-xs outline-none ring-red-300 focus:ring-2 sm:text-sm">
                <option>Choose a topic</option>
                <option>Iron deficiency anemia</option>
                <option>Thalassemia</option>
                <option>Dengue and platelets</option>
                <option>Blood donation</option>
                <option>Blood tests / CBC</option>
                <option>Other blood problem</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-semibold text-zinc-900">Your question</span>
              <textarea
                required
                rows={4}
                placeholder="Please avoid sharing personal identifiers like CNIC or phone number here."
                className="rounded-2xl border border-red-100 px-4 py-2 text-xs outline-none ring-red-300 focus:ring-2 sm:text-sm"
              />
            </label>
            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <button
                type="submit"
                className="rounded-full bg-red-600 px-6 py-2 text-xs font-semibold text-white shadow-sm hover:bg-red-700 sm:text-sm"
              >
                Submit question (demo only)
              </button>
              <p className="text-[10px] text-zinc-500 sm:text-xs">
                This is a demo form for design. In a real deployment the hospital or blood centre can connect it to
                their secure system.
              </p>
            </div>
          </form>
        </section>

        {/* Benefits and quick facts */}
        <section
          id="facts"
          className="mt-12 grid gap-6 rounded-3xl bg-red-900 px-6 py-8 text-white shadow-md shadow-red-300 sm:grid-cols-3 sm:px-10"
        >
          <div className="space-y-2">
            <h2 className="text-lg font-semibold">Benefits of blood donation</h2>
            <ul className="space-y-1 text-xs sm:text-sm">
              <li>Regular donation helps keep iron levels balanced.</li>
              <li>It may reduce the risk of heart attack and stroke.</li>
              <li>Each donation can help save the lives of 2&ndash;3 patients.</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-semibold">Who is usually eligible to donate?</h2>
            <ul className="space-y-1 text-xs sm:text-sm">
              <li>Adults aged around 18&ndash;60 years, with minimum weight about 50 kg and good general health.</li>
              <li>If you had a recent infection, surgery or pregnancy, ask your doctor first.</li>
              <li>People with high-risk medical or lifestyle factors should not donate.</li>
            </ul>
          </div>
          <div className="space-y-2">
            <h2 className="text-lg font-semibold">Which conditions need donated blood?</h2>
            <ul className="space-y-1 text-xs sm:text-sm">
              <li>Severe anemia, thalassemia, leukemia and many cancer patients on chemotherapy.</li>
              <li>Road traffic accidents, caesarean sections and major surgeries.</li>
              <li>Dengue with low platelets, ICU bleeding and many critical emergencies.</li>
            </ul>
          </div>
        </section>

        {/* Top reads grid similar to the mockup */}
        <section id="blog" className="mt-14">
          <div className="flex items-end justify-between gap-4">
            <div>
              <h2 className="text-xl font-semibold text-zinc-900 sm:text-2xl">Top reads</h2>
              <p className="mt-1 text-xs text-zinc-600 sm:text-sm">
                Some of the most searched topics &mdash; updated regularly by our editorial and medical teams.
              </p>
            </div>
            <div className="hidden text-xs text-zinc-500 sm:block">
              5&ndash;7 highlighted topics, baaqi search se mil jayeinge.
            </div>
          </div>

          <div className="mt-6 overflow-x-auto pb-2">
            <div className="grid grid-flow-col auto-cols-[minmax(220px,1fr)] gap-4 min-w-[720px]">
              {blogCards.map((card, index) => (
                <article
                  key={card.title}
                  className="flex flex-col justify-between rounded-3xl border border-red-100 bg-white p-4 shadow-sm transition hover:-translate-y-0.5 hover:shadow-md"
                >
                  <div>
                    {blogThumbnails[card.slug] && (
                      <div className="mb-3 overflow-hidden rounded-2xl">
                        <img
                          src={blogThumbnails[card.slug]}
                          alt={card.title}
                          className="h-28 w-full object-cover"
                          loading={index === 0 ? "eager" : "lazy"}
                        />
                      </div>
                    )}
                    <p className="text-[11px] font-semibold uppercase tracking-wide text-red-600">
                      Headline {index + 1}
                    </p>
                    <h3 className="mt-1 text-sm font-semibold text-zinc-900 sm:text-base">{card.title}</h3>
                    <p className="mt-2 line-clamp-3 text-xs text-zinc-600">{card.summary}</p>
                  </div>
                  <Link
                    href={`/blog/${card.slug}`}
                    className="mt-4 inline-flex w-max items-center gap-1 text-xs font-semibold text-red-700 hover:text-red-800"
                  >
                    Read more
                    <span aria-hidden="true">→</span>
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Transfusions and tests cards */}
        <section
          id="transfusions"
          className="mt-14 grid gap-6 rounded-3xl bg-white p-6 shadow-sm shadow-red-100 sm:grid-cols-2 sm:p-8"
        >
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-zinc-900">Blood transfusions, step by step</h2>
            <p className="text-sm text-zinc-600">
              From cross-matching to monitoring side effects &mdash; explained with visual flowcharts and real patient
              stories from our doctors.
            </p>
            <ul className="list-inside list-disc text-xs text-zinc-600 sm:text-sm">
              <li>Why some patients need blood urgently.</li>
              <li>What doctors check before ordering transfusion.</li>
              <li>Common reactions and unko kaise handle kiya jata hai.</li>
            </ul>
          </div>
          <div id="tests" className="space-y-3">
            <h2 className="text-lg font-semibold text-zinc-900">Blood test interpretation</h2>
            <p className="text-sm text-zinc-600">
              CBC, liver and kidney function, clotting profile &mdash; normal ranges, what is abnormal, and when you
              should speak to a doctor.
            </p>
            <ul className="list-inside list-disc text-xs text-zinc-600 sm:text-sm">
              <li>Hemoglobin, platelets, WBC count.</li>
              <li>Clotting time, INR, bleeding risk.</li>
              <li>Simple tables printable for clinic waiting areas.</li>
            </ul>
          </div>
        </section>

        {/* About + Contact strip like footer nav in reference */}
        <section
          id="contact"
          className="mt-16 rounded-3xl bg-red-700 px-6 py-6 text-xs text-red-50 shadow-md shadow-red-300 sm:px-10 sm:py-8"
        >
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-base font-semibold uppercase tracking-wide">About heamatics</h2>
              <p className="max-w-md text-[11px] sm:text-xs">
                heamatics.com is an educational platform focused on blood health. The information here is for general
                education only and does not replace personal medical advice from your own doctor.
              </p>
              <div className="mt-3 grid gap-3 text-[11px] sm:grid-cols-3 sm:text-xs">
                <div>
                  <p className="font-semibold text-red-50">Email</p>
                  <p>info@heamatics.com</p>
                </div>
                <div>
                  <p className="font-semibold text-red-50">Phone (office hours)</p>
                  <p>+92-300-0000000</p>
                </div>
                <div>
                  <p className="font-semibold text-red-50">For emergencies</p>
                  <p>Use your local ambulance / ED number immediately.</p>
                </div>
              </div>
            </div>
            <div className="flex flex-wrap gap-6 text-[11px] font-medium sm:text-xs">
              <a href="#contact" className="hover:text-white">
                Contact
              </a>
              <a href="#" className="hover:text-white">
                Medical review panel
              </a>
              <a href="#" className="hover:text-white">
                Editorial policy
              </a>
              <a href="#" className="hover:text-white">
                Privacy
              </a>
            </div>
          </div>
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-red-500 pt-4">
            <p className="text-[10px] sm:text-[11px]">
              In any emergency, always call your local emergency number or visit the nearest hospital immediately.
            </p>
            <p className="text-[10px] sm:text-[11px]">
              © {new Date().getFullYear()} heamatics.com &mdash; All rights reserved.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}