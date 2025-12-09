// src/App.jsx
import React, { useEffect } from "react";
import { Application } from "@splinetool/runtime";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

import Navbar from "./components/Navbar";
import CanvasWrapper from "/src/components/CanvasWrapper";
import Section0 from "./components/Section0";
import Hero from "./components/Hero";
import Gallery from "./components/Gallery";
import Pricing from "./components/Pricing";
import Philosophy from "./components/Philosophy";
import EndSection from "./components/EndSection";

gsap.registerPlugin(ScrollTrigger);

const App = () => {
  useEffect(() => {
    // === Spline Setup ===
    const canvas = document.getElementById("canvas3d");
    const spline = new Application(canvas);

    let splineObject = null;

    spline
      .load("https://prod.spline.design/jYfWCdE1jhaDihSW/scene.splinecode")
      .then(() => {
        splineObject = spline.findObjectById(
          "04da7a3f-e6bb-4054-8911-808f8ef2fe9c"
        );

        if (!splineObject) {
          console.error("Spline Object not found!");
          return;
        }

        // === TL0: Intro / Canvas Scale ===
        const tl0 = gsap.timeline({
          scrollTrigger: {
            trigger: "#section0",
            start: "top top",
            endTrigger: "#HeroSection",
            end: "top top",
            scrub: true,
            markers: false,
            pin: true,
          },
        });

        tl0.fromTo(
          "#canvasWrapper",
          {
            scale: 0.2,
          },
          {
            scale: 1,
          }
        );

        // === TL: Hero-Spline-Transform ===
        const tlHero = gsap.timeline({
          scrollTrigger: {
            trigger: "#HeroSection",
            start: "top top",
            endTrigger: "#GalleryOverlay1",
            end: "top top",
            scrub: true,
            markers: false,
          },
        });

        tlHero
          .to(splineObject.position, {
            x: -120.22,
            y: -464.93,
            z: 35.83,
          })
          .to(
            splineObject.rotation,
            {
              x: 2.4,
              y: 1.2,
              z: -1,
            },
            0
          )
          .to(
            splineObject.scale,
            {
              x: 2.98,
              y: 2.41,
              z: 2.41,
            },
            0
          );

        // === Gallery Track ===
        gsap.set(
          "#GalleryEx1, #GalleryEx3, #GalleryEx5, #GalleryEx7, #GalleryEx9, #GalleryEx11",
          {
            y: -1000,
            opacity: 0,
          }
        );

        gsap.set(
          "#GalleryEx2, #GalleryEx4, #GalleryEx6, #GalleryEx8, #GalleryEx10, #GalleryEx12",
          {
            y: 1000,
            opacity: 0,
          }
        );

        const tl1 = gsap.timeline({
          scrollTrigger: {
            trigger: "#GalleryOverlay1",
            start: "top top",
            endTrigger: "#GalleryOverlay2",
            end: "top top",
            scrub: true,
            markers: false,
          },
        });

        tl1.to(
          "#GalleryEx1, #GalleryEx3, #GalleryEx5, #GalleryEx7, #GalleryEx9, #GalleryEx11",
          {
            y: 0,
            opacity: 1,
            overwrite: "auto",
          }
        );

        tl1.to(
          "#GalleryEx2, #GalleryEx4, #GalleryEx6, #GalleryEx8, #GalleryEx10, #GalleryEx12",
          {
            y: 0,
            opacity: 1,
            overwrite: "auto",
          },
          0
        );

        // Helper für Breite
        function getOuterWidth(el) {
          const s = getComputedStyle(el);
          return (
            el.offsetWidth +
            parseFloat(s.marginLeft) +
            parseFloat(s.marginRight)
          );
        }

        const galleryEx = document.getElementsByClassName("GalleryEx");
        if (galleryEx.length > 0) {
          const galleryExWidth = getOuterWidth(galleryEx[0]);
          const galleryTrackLength = galleryExWidth * 10.25;

          const tl2 = gsap.timeline({
            scrollTrigger: {
              trigger: "#GalleryOverlay2",
              start: "top top",
              endTrigger: "#GalleryOverlay4",
              end: "top top",
              scrub: true,
              markers: false,
            },
          });

          tl2.to(".GalleryEx", {
            x: -galleryTrackLength,
          });
        }

        // === Gallery Extend ===
        const trackExtend = (x) => {
          const currentEx = document.getElementById(`GalleryExExtend${x}`);

          if (!currentEx) return;

          gsap.fromTo(
            currentEx,
            {
              opacity: 0,
              scaleX: 0.1,
              pointerEvents: "auto",
            },
            {
              opacity: 1,
              scaleX: 1,
              pointerEvents: "auto",
              ease: "power3",
            }
          );
        };

        for (let i = 1; i <= 12; i++) {
          const el = document.getElementById(`GalleryEx${i}`);
          if (el) {
            el.onclick = () => trackExtend(i);
          }
        }

        const closeAllTracks = () => {
          for (let i = 1; i <= 12; i++) {
            const el = document.getElementById(`GalleryExExtend${i}`);
            if (!el) continue;
            gsap.to(el, {
              opacity: 0,
              scaleX: 0.1,
              pointerEvents: "none",
              ease: "power1",
            });
          }
        };

        const closeButtons = document.getElementsByClassName(
          "GalleryExExtendCloseButton"
        );

        Array.from(closeButtons).forEach((btn) => {
          btn.onclick = closeAllTracks;
        });

        // === GalleryEx13 Morph + Canvas Fade ===
        const tl3 = gsap.timeline({
          scrollTrigger: {
            trigger: "#GalleryOverlay4",
            start: "top top",
            endTrigger: "#GalleryOverlay5",
            end: "top top",
            scrub: true,
            markers: false,
          },
        });

        tl3.to("#GalleryEx13", {
          scaleY: 2,
          scaleX: 5.2,
          borderRadius: 0,
          ease: "power1",
        });

        const tl4 = gsap.timeline({
          scrollTrigger: {
            trigger: "#GalleryOverlay4",
            start: "top top",
            scrub: true,
            markers: false,
          },
        });

        tl4.to("#canvas3d", {
          opacity: 0,
        });

        // === Pricing: Spline zurückfahren ===
        const tl5 = gsap.timeline({
          scrollTrigger: {
            trigger: "#intro",
            start: "top top",
            endTrigger: "#sticky",
            end: "top top",
            scrub: true,
            markers: false,
          },
        });

        tl5
          .to(splineObject.position, {
            x: 0,
            y: 0,
            z: 0,
          })
          .to(
            splineObject.rotation,
            {
              x: 0,
              y: 0,
              z: 0,
            },
            0
          )
          .to(
            splineObject.scale,
            {
              x: 0.1,
              y: 0.1,
              z: 0.1,
            },
            0
          );

        // === EndSection: Spline wieder reinfahren ===
        const tl7 = gsap.timeline({
          scrollTrigger: {
            trigger: "#endSection",
            start: "top top",
            endTrigger: "#endSectionExtension",
            end: "top top",
            scrub: true,
            markers: false,
            pin: true,
          },
        });

        tl7
          .to(
            "#canvas3d",
            {
              opacity: 1,
            },
            0
          )
          .to(
            splineObject.scale,
            {
              x: 1,
              y: 1,
              z: 1,
              ease: "power3.out",
            },
            0
          )
          .to(
            ".endSectionOverlapp",
            {
              opacity: 0,
            },
            0
          );
      });

    // === Glitch Utilities ===
    const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

    // Hero Hover Glitch
    let heroInterval = null;
    let heroIsAnimating = false;

    const hero = document.querySelector(".HeroHeader");
    if (hero) {
      hero.onmouseover = (event) => {
        if (heroIsAnimating) return;
        heroIsAnimating = true;

        let iteration = 0;
        const targetText = event.target.dataset.value || event.target.innerText;

        clearInterval(heroInterval);

        heroInterval = setInterval(() => {
          event.target.innerText = event.target.innerText
            .split("")
            .map((letter, index) => {
              if (index < iteration) {
                return targetText[index] || " ";
              }
              return letters[Math.floor(Math.random() * letters.length)];
            })
            .join("");

          if (iteration >= targetText.length) {
            clearInterval(heroInterval);
            event.target.innerText = targetText;
            heroIsAnimating = false;
          }

          iteration += 1 / 4;
        }, 30);
      };
    }

    // Allgemeine Hover-Glitch-Funktion (z.B. für Menü)
    function attachHoverGlitch(selector) {
      const elements = document.querySelectorAll(selector);

      elements.forEach((el) => {
        let interval = null;
        let isAnimating = false;
        const originalText = el.dataset.value || el.innerText;

        el.addEventListener("mouseover", (event) => {
          if (isAnimating) return;
          isAnimating = true;

          let iteration = 0;

          clearInterval(interval);

          interval = setInterval(() => {
            event.target.innerText = originalText
              .split("")
              .map((char, index) => {
                if (char === " ") return " ";
                if (index < iteration) {
                  return originalText[index] || " ";
                }
                return letters[Math.floor(Math.random() * letters.length)];
              })
              .join("");

            if (iteration >= originalText.length) {
              clearInterval(interval);
              event.target.innerText = originalText;
              isAnimating = false;
            }

            iteration += 1 / 4;
          }, 30);
        });
      });
    }

     function attachHoverGlitchSlow(selector) {
      const elements = document.querySelectorAll(selector);

      elements.forEach((el) => {
        let interval = null;
        let isAnimating = false;
        const originalText = el.dataset.value || el.innerText;

        el.addEventListener("mouseover", (event) => {
          if (isAnimating) return;
          isAnimating = true;

          let iteration = 0;

          clearInterval(interval);

          interval = setInterval(() => {
            event.target.innerText = originalText
              .split("")
              .map((char, index) => {
                if (char === " ") return " ";
                if (index < iteration) {
                  return originalText[index] || " ";
                }
                return letters[Math.floor(Math.random() * letters.length)];
              })
              .join("");

            if (iteration >= originalText.length) {
              clearInterval(interval);
              event.target.innerText = originalText;
              isAnimating = false;
            }

            iteration = 1 / 100;
          }, 30);
        });
      });
    }

    // Hover-Glitch für Philosophy (grau → weiß)
    function attachHoverGlitchPhilosophy(selector) {
      const elements = document.querySelectorAll(selector);

      elements.forEach((el) => {
        let interval = null;
        let isAnimating = false;
        const originalText = el.innerText;

        el.addEventListener("mouseover", () => {
          if (isAnimating) return;
          isAnimating = true;

          let iteration = 0;
          clearInterval(interval);

          interval = setInterval(() => {
            const html = originalText
              .split("")
              .map((char, index) => {
                if (char === "\n") {
                  return "<br/>";
                }
                if (char === " ") {
                  return " ";
                }
                if (index < iteration) {
                  const finalChar = originalText[index] || " ";
                  return `<span class="philo-char done">${finalChar}</span>`;
                }
                const randomChar =
                  letters[Math.floor(Math.random() * letters.length)];
                return `<span class="philo-char pending">${randomChar}</span>`;
              })
              .join("");

            el.innerHTML = html;

            if (iteration >= originalText.length) {
              clearInterval(interval);

              const finalHtml = originalText
                .split("")
                .map((char) => {
                  if (char === "\n") return "<br/>";
                  if (char === " ") return " ";
                  return `<span class="philo-char done">${char}</span>`;
                })
                .join("");

              el.innerHTML = finalHtml;
              isAnimating = false;
            }

            iteration += 1 / 0.5;
          }, 30);
        });
      });
    }

    // === MenuBox Glitch-Click ===
    const menuBox = document.getElementById("MenuBox");
    const menuOut = document.getElementById("MenuOut");
    const menuTextSpan = document.querySelector("#MenuBox .MenuText");

    let isOpen = false;
    let menuInterval = null;
    let menuIsAnimating = false;

    function glitchMenuText(targetText) {
      if (!menuTextSpan) return;
      if (menuIsAnimating) return;

      menuIsAnimating = true;
      let iteration = 0;

      clearInterval(menuInterval);

      menuInterval = setInterval(() => {
        const scrambled = targetText
          .split("")
          .map((char, index) => {
            if (char === " ") return " ";
            if (index < iteration) return char;
            return letters[Math.floor(Math.random() * letters.length)];
          })
          .join("");

        menuTextSpan.innerText = scrambled;

        iteration += 1 / 3;

        if (iteration >= targetText.length) {
          clearInterval(menuInterval);
          menuTextSpan.innerText = targetText;
          menuIsAnimating = false;
        }
      }, 30);
    }

    

    if (menuBox && menuOut) {
      menuBox.addEventListener("click", () => {
        const container = document.querySelector(".MenuBlockWrapper");

        if (!isOpen) {
          gsap.fromTo(
            menuOut,
            {
              y: 200,
              rotation: 20,
            },
            {
              y: 0,
              rotation: 0,
              duration: 0.5,
              opacity: 1,
              ease: "power3.out",
            }
          );

          isOpen = true;
          glitchMenuText("Close");
          if (container) container.style.flexDirection = "column";
        } else {
          gsap.to(menuOut, {
            y: 200,
            opacity: 0,
            duration: 0.5,
            rotation: 20,
            ease: "power3.in",
          });

          isOpen = false;
          glitchMenuText("Menu");
          if (container) container.style.flexDirection = "row";
        }
      });
    }

    // Hover-Glitch für Navbar-Menüpunkte
    attachHoverGlitch("#MenuOut h3");

    // Spezieller Hover-Glitch für Philosophy-Text
    attachHoverGlitchPhilosophy("#PhilosophySection .split");
    attachHoverGlitchSlow("#section0Overlay .paragraph0");

    // === Pricing ScrollTrigger / Cards ===
    const cardContainer = document.querySelector(".card-container");
    const stickyHeader = document.querySelectorAll(".sticky-header h1");

    let isGapAnimationCompleted = false;
    let isFlipAnimationCompleted = false;

    function initPricingAnimations() {
      const mm = gsap.matchMedia();

      mm.add("(min-width: 999px)", () => {
        document
          .querySelectorAll(".card, .card-container, .sticky-header h1")
          .forEach((el) => {
            el.style = "";
          });
        isGapAnimationCompleted = false;
        isFlipAnimationCompleted = false;
        return () => {};
      });

      mm.add("(min-width: 1000px)", () => {
        ScrollTrigger.create({
          trigger: "#sticky",
          start: "center top",
          endTrigger: "#PhilosophySection",
          end: "top top",
          scrub: 1,
          onUpdate: (self) => {
            const progress = self.progress;

            // Header Fade-in
            if (progress >= 0.1 && progress <= 0.25) {
              const headerProgress = gsap.utils.mapRange(
                0.1,
                0.25,
                0,
                1,
                progress
              );
              const yValue = gsap.utils.mapRange(0, 1, 40, 0, headerProgress);
              const opacityValue = gsap.utils.mapRange(
                0,
                1,
                0,
                1,
                headerProgress
              );
              gsap.set(stickyHeader, {
                y: yValue,
                opacity: opacityValue,
              });
            } else if (progress < 0.1) {
              gsap.set(stickyHeader, {
                y: 40,
                opacity: 0,
              });
            } else if (progress > 0.25) {
              gsap.set(stickyHeader, {
                y: 0,
                opacity: 1,
              });
            }

            // Breite
            if (progress <= 0.25) {
              const widthPercentage = gsap.utils.mapRange(
                0,
                0.25,
                75,
                60,
                progress
              );
              gsap.set(cardContainer, { width: `${widthPercentage}%` });
            } else {
              gsap.set(cardContainer, { width: `60%` });
            }

            // Gap + BorderRadius
            if (progress >= 0.35 && !isGapAnimationCompleted) {
              gsap.to(cardContainer, {
                gap: "20px",
                duration: 0.5,
                ease: "power3.out",
              });

              gsap.to("#card-1, #card-2, #card-3", {
                borderRadius: "20px",
                duration: 0.5,
                ease: "power3.out",
              });

              isGapAnimationCompleted = true;
            } else if (progress < 0.35 && isGapAnimationCompleted) {
              gsap.to(cardContainer, {
                gap: "0px",
                duration: 0.5,
                ease: "power3.out",
              });

              gsap.to("#card-1", {
                borderRadius: "20px 0px 0px 20px",
                duration: 0.5,
                ease: "power3.out",
              });
              gsap.to("#card-2", {
                borderRadius: "0px",
                duration: 0.5,
                ease: "power3.out",
              });
              gsap.to("#card-3", {
                borderRadius: "0px 20px 20px 0px",
                duration: 0.5,
                ease: "power3.out",
              });

              isGapAnimationCompleted = false;
            }

            // Flip
            if (progress >= 0.7 && !isFlipAnimationCompleted) {
              gsap.to(".card", {
                rotationY: 180,
                duration: 0.75,
                ease: "power3.inOut",
                stagger: 0.1,
              });

              isFlipAnimationCompleted = true;
            } else if (progress < 0.7 && isFlipAnimationCompleted) {
              gsap.to(".card", {
                rotationY: 0,
                duration: 0.75,
                ease: "power3.inOut",
                stagger: -0.1,
              });

              gsap.to(["#card-1", "#card-3"], {
                y: 0,
                rotationZ: 0,
                duration: 0.75,
                ease: "power3.inOut",
              });

              isFlipAnimationCompleted = false;
            }
          },
        });

        return () => {};
      });
    }

    initPricingAnimations();

    // ⭐ NEU: Resize-Handler als benannte Funktion, damit wir ihn im Cleanup entfernen können
    let resizeTimer;
    const handleResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        initPricingAnimations();
      }, 250);
    };

    window.addEventListener("resize", handleResize);

    // ⭐ NEU: Cursor-Overlay-Logik für #section0Overlay
    const overlay = document.querySelector("#section0Overlay");

    const handleMouseMove = (e) => {
      if (!overlay) return; // Safety

      const { clientX, clientY } = e;
      const x = Math.round((clientX / window.innerWidth) * 100);
      const y = Math.round((clientY / window.innerHeight) * 100);

      gsap.to(overlay, {
        "--x": `${x}%`,
        "--y": `${y}%`,
        duration: 0.3,
        ease: "sine.out",
      });
    };

    window.addEventListener("mousemove", handleMouseMove);

    // Cleanup
    return () => {
      window.removeEventListener("mousemove", handleMouseMove); // ⭐ NEU
      window.removeEventListener("resize", handleResize);       // ⭐ NEU
      ScrollTrigger.getAll().forEach((st) => st.kill());
      gsap.globalTimeline.clear();
    };
  }, []);

  return (
    <>
      <Navbar />
      <Section0 />
      <CanvasWrapper />
      <Hero />
      <Gallery />
      <Pricing />
      <Philosophy />
      <EndSection />
    </>
  );
};

export default App;
