"use client";

import { useEffect, useState } from "react";
import Navbar from "@/components/Navbar";
import SummitAnnouncementMarquee from "@/components/SummitAnnouncementMarquee";

export default function SiteHeader() {
  const [announcementVisible, setAnnouncementVisible] = useState(true);

  useEffect(() => {
    let previousY = window.scrollY;
    let direction = 0;
    let distanceInDirection = 0;
    let frameId = 0;

    if (previousY > 24) {
      setAnnouncementVisible(false);
    }

    const handleScroll = () => {
      if (frameId) return;

      frameId = window.requestAnimationFrame(() => {
        frameId = 0;
        const currentY = window.scrollY;
        const delta = currentY - previousY;

        if (currentY <= 24) {
          setAnnouncementVisible(true);
          direction = 0;
          distanceInDirection = 0;
        } else if (delta !== 0) {
          const nextDirection = Math.sign(delta);

          if (nextDirection !== direction) {
            direction = nextDirection;
            distanceInDirection = 0;
          }

          distanceInDirection += Math.abs(delta);
          if (distanceInDirection >= 10) {
            setAnnouncementVisible(direction < 0);
          }
        }

        previousY = currentY;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      if (frameId) window.cancelAnimationFrame(frameId);
    };
  }, []);

  return (
    <>
      <SummitAnnouncementMarquee isVisible={announcementVisible} />
      <Navbar announcementVisible={announcementVisible} />
    </>
  );
}
