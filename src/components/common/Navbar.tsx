"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<string | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const servicesItems = [
    { title: "Web Design", href: "/services/web-design" },
    { title: "UI/UX Design", href: "/services/ui-ux" },
    { title: "Brand Identity", href: "/services/branding" },
    { title: "Graphic Design", href: "/services/graphic-design" },
    { title: "Social Media", href: "/services/social-media" },
    { title: "Marketing", href: "/services/marketing" },
    { title: "Development", href: "/services/development" },
    { title: "Consultation", href: "/services/consultation" },
  ];

  const navLinks = [
    { name: "Home", href: "/" },
    { name: "About", href: "/about" },
    { name: "Portfolio", href: "/portfolio" },
    { name: "Blog", href: "/blog" },
    { name: "Contact", href: "/contact" },
  ];

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
      className={cn(
        "fixed w-full z-50 transition-all duration-300",
        scrolled
          ? "bg-white/80 dark:bg-black/80 backdrop-blur-md shadow-sm"
          : "bg-transparent"
      )}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex items-center"
          >
            <Link href="/" className="flex items-center gap-2">
              <span className="text-2xl font-bold bg-gradient-to-r from-red-500 to-purple-600 bg-clip-text text-transparent">
                DesignAli
              </span>
            </Link>
          </motion.div>

          {/* Center Navigation */}
          <NavigationMenu className="hidden md:block">
            <NavigationMenuList>
              {navLinks.map((link) => (
                <NavigationMenuItem key={link.href}>
                  <Link href={link.href} legacyBehavior passHref>
                    <NavigationMenuLink
                      className={navigationMenuTriggerStyle()}
                    >
                      <motion.span
                        whileHover={{ color: "#EF4444" }}
                        className="font-medium"
                      >
                        {link.name}
                      </motion.span>
                    </NavigationMenuLink>
                  </Link>
                </NavigationMenuItem>
              ))}

              {/* Services Dropdown */}
              <NavigationMenuItem
                onMouseEnter={() => setOpenDropdown("services")}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <NavigationMenuTrigger className="font-medium">
                  <motion.span whileHover={{ color: "#EF4444" }}>
                    Services
                  </motion.span>
                </NavigationMenuTrigger>
                <AnimatePresence>
                  {openDropdown === "services" && (
                    <NavigationMenuContent
                      asChild
                      forceMount
                      onPointerEnter={() => setOpenDropdown("services")}
                      onPointerLeave={() => setOpenDropdown(null)}
                    >
                      <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 20 }}
                        transition={{ duration: 0.2 }}
                        className="p-4 w-[400px] rounded-lg bg-white/90 dark:bg-black/90 backdrop-blur-lg shadow-lg border border-gray-200 dark:border-gray-800"
                      >
                        <div className="grid grid-cols-2 gap-4">
                          {servicesItems.map((item) => (
                            <Link
                              key={item.href}
                              href={item.href}
                              className="group"
                            >
                              <motion.div
                                whileHover={{ x: 5 }}
                                className="p-3 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                              >
                                <span className="font-medium group-hover:text-red-500 transition-colors">
                                  {item.title}
                                </span>
                              </motion.div>
                            </Link>
                          ))}
                        </div>
                      </motion.div>
                    </NavigationMenuContent>
                  )}
                </AnimatePresence>
              </NavigationMenuItem>
            </NavigationMenuList>
          </NavigationMenu>

          {/* Get Quote Button */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden md:block"
          >
            <Button
              variant="default"
              className="relative overflow-hidden group bg-gradient-to-r from-red-500 to-purple-600 text-white"
            >
              <span className="relative z-10">Get a Free Quote</span>
              <motion.span
                initial={{ x: "-100%" }}
                whileHover={{ x: "0%" }}
                className="absolute inset-0 bg-gradient-to-r from-purple-600 to-red-500 z-0"
                transition={{ duration: 0.4 }}
              />
            </Button>
          </motion.div>

          {/* Mobile Menu Button (optional) */}
          <button className="md:hidden p-2 rounded-md hover:bg-gray-100 dark:hover:bg-gray-800">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
          </button>
        </div>
      </div>
    </motion.header>
  );
}
