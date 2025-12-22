"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import Button from "./Button";
import { TiLocationArrow } from "react-icons/ti";
import Link from "next/link";
import { useWindowScroll } from "react-use";
import gsap from "gsap";

const Navbar = () => {
  const [isAudioPlaying, setIsAudioPlaying] = useState(false);
  const [isAudioActive, setIsAudioActive] = useState(false);
  const [lastScrollY, setLastScrollY] = useState(0);
  const [isNavbarVisible, setIsNavbarVisible] = useState(true);
  const [showTooltip, setShowTooltip] = useState(true);

  const navContainerRef = useRef<HTMLDivElement>(null);
  const audioRef = useRef<HTMLAudioElement>(null);
  const tooltipTimerRef = useRef<NodeJS.Timeout | null>(null);

  const { y: currentScrollY } = useWindowScroll();

  useEffect(() => {
    if (currentScrollY === 0) {
      setIsNavbarVisible(true);
      navContainerRef.current?.classList.remove("floating-nav");
    } else if (currentScrollY > lastScrollY) {
      setIsNavbarVisible(false);
      navContainerRef.current?.classList.add("floating-nav");
    } else if (currentScrollY < lastScrollY) {
      setIsNavbarVisible(true);
      navContainerRef.current?.classList.add("floating-nav");
    }
    setLastScrollY(currentScrollY);
  }, [currentScrollY, lastScrollY]);

  useEffect(() => {
    gsap.to(navContainerRef.current, {
      y: isNavbarVisible ? 0 : -100,
      opacity: isNavbarVisible ? 1 : 0,
      duration: 0.2,
      ease: "power2.inOut",
    });
  }, [isNavbarVisible]);

  useEffect(() => {
    if (currentScrollY !== 0) {
      setShowTooltip(false);
    }
  }, [currentScrollY]);

  const toggleAudio = () => {
    setIsAudioPlaying((prev) => !prev);
    setIsAudioActive((prev) => !prev);
  };

  useEffect(() => {
    if (tooltipTimerRef.current) {
      clearTimeout(tooltipTimerRef.current);
      tooltipTimerRef.current = null;
    }

    if (isAudioPlaying) {
      audioRef.current?.play();
      setShowTooltip(false);
    } else {
      audioRef.current?.pause();
      if (currentScrollY === 0 && isAudioActive) {
        tooltipTimerRef.current = setTimeout(() => {
          setShowTooltip(true);
        }, 30000);
      }
    }

    return () => {
      if (tooltipTimerRef.current) {
        clearTimeout(tooltipTimerRef.current);
      }
    };
  }, [isAudioPlaying, currentScrollY, isAudioActive]);

  const navItems = [
    { title: "Nexus", href: "#nexus" },
    { title: "Prologue", href: "#prologue" },
    { title: "About", href: "#about" },
    { title: "Contact", href: "#contact" },
  ];

  return (
    <div
      ref={navContainerRef}
      className="fixed inset-x-0 top-4 z-50 h-16 border-none transition-all duration-700 ease-in-out sm:inset-x-6"
    >
      <header className="absolute top-1/2 w-full -translate-y-1/2">
        <nav className="flex size-full items-center justify-between p-4">
          <div className="flex items-center gap-7">
            <Image src={"/img/logo.png"} alt="Logo" width={40} height={40} />
            <Button
              id="product-button"
              title="Products"
              rightIcon={<TiLocationArrow />}
              containerClass="bg-blue-50 md:flex hidden items-center justify-center gap-1"
            />
          </div>

          <div className="flex items-center h-full">
            <div className="hidden md:block">
              {navItems.map((item, index) => (
                <Link key={index} href={item.href} className="nav-hover-btn">
                  {item.title}
                </Link>
              ))}
            </div>

            <button
              onClick={toggleAudio}
              className="ml-10 flex items-center space-x-0.5 cursor-pointer relative group"
            >
              <audio
                ref={audioRef}
                src="/audio/loop.mp3"
                className="hidden"
                loop
              />
              {[1, 2, 3, 4, 5, 6].map((bar) => (
                <div
                  key={bar}
                  className={`indicator-line hover:h-4 ${
                    isAudioActive ? "active" : ""
                  }`}
                  style={{ animationDelay: `${bar * 0.1}s` }}
                />
              ))}
              <div
                className={`absolute left-1/2 top-full mt-2 z-20 -translate-x-1/2 whitespace-nowrap rounded bg-black px-4 py-[6px] text-xs font-semibold text-white opacity-0 group-hover:opacity-100 ${
                  showTooltip ? "opacity-100" : ""
                }`}
              >
                <span
                  className={`absolute left-1/2 top-[-3px] -z-10 h-2 w-2 -translate-x-1/2 rotate-45 rounded-sm bg-black`}
                ></span>
                {isAudioPlaying ? "Playing" : "Paused"}
              </div>
            </button>
          </div>
        </nav>
      </header>
    </div>
  );
};

export default Navbar;
