
gsap.from(".main-heading", {
  y: -50,
  opacity: 0,
  duration: 1,
  ease: "power2.out"
});

gsap.from(".roadmap-card", {
  y: 30,
  opacity: 0,
  duration: 0.8,
  ease: "back.out(1.7)",
  stagger: 0.2,
  delay: 0.5
});