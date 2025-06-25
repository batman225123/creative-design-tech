"use client";

import { Button } from "@/components/ui/Button";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { Menu, MoveRight, X } from "lucide-react";
import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

function Header1() {
  const navigationItems = [
    {
      title: "Home",
      href: "/",
      description: "",
    },
    {
      title: "About",
      href: "/about",
      description: "",
    },
    {
      title: "Services",
      description: "Our premium design solutions",
      items: [
        {
          title: "Web Design",
          href: "/services/web-design",
        },
        {
          title: "Graphic Design",
          href: "/services/graphic-design",
        },
        {
          title: "Branding",
          href: "/services/branding",
        },
        {
          title: "Digital Marketing",
          href: "/services/digital-marketing",
        },
      ],
    },
    {
      title: "Packages",
      href: "/packages",
      description: "",
    },
    {
      title: "Blog",
      href: "/blog",
      description: "",
    },
    {
      title: "Contact",
      href: "/contact",
      description: "",
    },
  ];

  const [isOpen, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<string | null>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 10);
    };
    window.addEventListener("scroll", handleScroll);

    // Close dropdown when clicking outside
    const handleClickOutside = (event: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(event.target as Node)) {
        setActiveDropdown(null);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);

    return () => {
      window.removeEventListener("scroll", handleScroll);
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const toggleDropdown = (title: string) => {
    setActiveDropdown(activeDropdown === title ? null : title);
  };

  return (
    <motion.header
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ type: "spring", stiffness: 100 }}
      className={cn(
        "w-full z-50 fixed top-0 left-0 transition-all duration-300",
        scrolled
          ? "bg-white/95 dark:bg-black/95 backdrop-blur-xl shadow-lg border-b border-gray-200/30 dark:border-gray-800/30"
          : "bg-white/90 dark:bg-black/90 backdrop-blur-lg"
      )}
      ref={navRef}
    >
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center justify-between">
          {/* Logo - Left Side */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="flex-shrink-0 z-50"
          >
            <Link href="/" className="flex items-center">
              <span className="text-2xl font-bold bg-gradient-to-r from-red-600 to-red-400 bg-clip-text text-transparent">
                DesignAli
              </span>
            </Link>
          </motion.div>

          {/* Centered Navigation - Hidden on mobile */}
          <div className="hidden lg:flex items-center justify-center flex-1 mx-4">
            <NavigationMenu>
              <NavigationMenuList className="gap-1">
                {navigationItems.map((item) => (
                  <NavigationMenuItem key={item.title}>
                    {item.href ? (
                      <Link href={item.href} legacyBehavior passHref>
                        <NavigationMenuLink className="px-4 py-2.5 rounded-lg text-sm font-medium hover:bg-gray-100/50 dark:hover:bg-gray-800/50 transition-colors">
                          <motion.span whileHover={{ color: "#EF4444" }}>
                            {item.title}
                          </motion.span>
                        </NavigationMenuLink>
                      </Link>
                    ) : (
                      <>
                        <NavigationMenuTrigger className="font-medium text-sm">
                          <motion.span whileHover={{ color: "#FF0000" }}>
                            {item.title}
                          </motion.span>
                        </NavigationMenuTrigger>
                        <NavigationMenuContent className="!w-[450px] p-4 bg-white/90 dark:bg-black/90 backdrop-blur-lg border border-gray-200 dark:border-gray-800">
                          <div className="flex flex-col lg:grid grid-cols-2 gap-4">
                            <div className="flex flex-col h-full justify-between">
                              <div className="flex flex-col">
                                <p className="text-base font-medium">
                                  {item.title}
                                </p>
                                <p className="text-muted-foreground text-sm">
                                  {item.description}
                                </p>
                              </div>
                              <motion.div whileHover={{ scale: 1.02 }}>
                                <Button size="sm" className="mt-10">
                                  Book a call today
                                </Button>
                              </motion.div>
                            </div>
                            <div className="flex flex-col text-sm h-full justify-end">
                              {item.items?.map((subItem) => (
                                <Link
                                  href={subItem.href}
                                  key={subItem.title}
                                  legacyBehavior
                                  passHref
                                >
                                  <NavigationMenuLink className="flex flex-row justify-between items-center hover:bg-gray-100 dark:hover:bg-gray-800 py-2 px-4 rounded transition-colors">
                                    <motion.span whileHover={{ x: 5 }}>
                                      {subItem.title}
                                    </motion.span>
                                    <MoveRight className="w-4 h-4 text-muted-foreground" />
                                  </NavigationMenuLink>
                                </Link>
                              ))}
                            </div>
                          </div>
                        </NavigationMenuContent>
                      </>
                    )}
                  </NavigationMenuItem>
                ))}
              </NavigationMenuList>
            </NavigationMenu>
          </div>

          {/* Right Side Button - Hidden on mobile */}
          <div className="hidden lg:block flex-shrink-0">
            <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
              <Button className="relative overflow-hidden bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white shadow-lg shadow-red-500/20">
                <span className="relative z-10">Get Free Quote</span>
                <motion.span
                  className="absolute inset-0 bg-gradient-to-r from-red-500 to-red-600 opacity-0 hover:opacity-100 transition-opacity duration-300 z-0"
                  aria-hidden="true"
                />
              </Button>
            </motion.div>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden z-50">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setOpen(!isOpen)}
              className="p-2 rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-800/50 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </motion.button>
          </div>
        </div>

        {/* Mobile Menu Content */}
        <AnimatePresence>
          {isOpen && (
            <motion.div
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="lg:hidden mt-4 bg-white/95 dark:bg-black/95 backdrop-blur-xl rounded-xl border border-gray-200/30 dark:border-gray-800/30 shadow-2xl overflow-hidden"
            >
              <div className="p-4 space-y-1">
                {navigationItems.map((item) => (
                  <div key={item.title} className="space-y-1">
                    {item.href ? (
                      <Link
                        href={item.href}
                        onClick={() => setOpen(false)}
                        className="block px-4 py-3 text-sm font-medium rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-800/50 transition-colors"
                      >
                        {item.title}
                      </Link>
                    ) : (
                      <div className="space-y-1">
                        <button
                          onClick={() => toggleDropdown(item.title)}
                          className="w-full text-left px-4 py-3 text-sm font-medium rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-800/50 transition-colors flex justify-between items-center"
                        >
                          {item.title}
                          <motion.div
                            animate={{
                              rotate: activeDropdown === item.title ? 180 : 0,
                            }}
                          >
                            <svg
                              width="16"
                              height="16"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="2"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <path d="m6 9 6 6 6-6" />
                            </svg>
                          </motion.div>
                        </button>
                        <AnimatePresence>
                          {activeDropdown === item.title && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.2 }}
                              className="pl-4 overflow-hidden"
                            >
                              {item.items?.map((subItem) => (
                                <Link
                                  key={subItem.title}
                                  href={subItem.href}
                                  onClick={() => {
                                    setOpen(false);
                                    setActiveDropdown(null);
                                  }}
                                  className="block px-4 py-2.5 text-sm rounded-lg hover:bg-gray-100/50 dark:hover:bg-gray-800/50 transition-colors"
                                >
                                  <div className="flex items-center justify-between">
                                    <span>{subItem.title}</span>
                                    <MoveRight className="w-4 h-4 opacity-70" />
                                  </div>
                                </Link>
                              ))}
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    )}
                  </div>
                ))}
                <div className="pt-3 border-t border-gray-200/30 dark:border-gray-800/30">
                  <Button
                    onClick={() => setOpen(false)}
                    className="w-full bg-gradient-to-r from-red-600 to-red-500 hover:from-red-500 hover:to-red-400 text-white shadow-lg shadow-red-500/20"
                  >
                    Get Free Quote
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </motion.header>
  );
}

function cn(...classes: string[]) {
  return classes.filter(Boolean).join(" ");
}

export { Header1 };
