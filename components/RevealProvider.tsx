"use client";
import { useEffect } from "react";
export default function RevealProvider() {
  useEffect(() => {
    document.documentElement.classList.add("js-reveal");
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }), { threshold: 0.15, rootMargin: "0px 0px -6% 0px" });
    document.querySelectorAll("[data-reveal],[data-mask]").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
  return null;
}
