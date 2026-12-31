"use client";

import { useState } from "react";
import {
  Navbar as HeroUINavbar,
  NavbarContent,
  NavbarMenu,
  NavbarMenuToggle,
  NavbarBrand,
  NavbarItem,
  NavbarMenuItem,
} from "@heroui/navbar";
import { Button } from "@heroui/button";
import { Link } from "@heroui/link";
import NextLink from "next/link";
import clsx from "clsx";

import { Github } from "@/components/icons";
import { siteConfig } from "@/config";

const { navItems } = siteConfig;

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <HeroUINavbar
      className="py-0"
      height="3rem"
      isMenuOpen={menuOpen}
      maxWidth="xl"
      position="sticky"
      onMenuOpenChange={setMenuOpen}
    >
      <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
        <NavbarBrand as="li" className="gap-2 max-w-fit">
          <NextLink
            className="flex items-center gap-1"
            href="/"
            onClick={() => setMenuOpen(false)}
          >
            <span className="font-semibold text-sm tracking-tight text-inherit">
              Braian&apos;s Portfolio
            </span>
          </NextLink>
        </NavbarBrand>
        <ul className="hidden lg:flex gap-2 justify-start ml-2">
          {navItems.map((item) => (
            <NavbarItem key={item.href}>
              <NextLink
                className={clsx(
                  "text-sm font-normal",
                  "data-[active=true]:text-primary data-[active=true]:font-semibold",
                )}
                color="foreground"
                href={item.href}
              >
                {item.label}
              </NextLink>
            </NavbarItem>
          ))}
        </ul>
      </NavbarContent>

      <NavbarContent className="basis-1/5 sm:basis-full" justify="end">
        <NavbarItem className="flex gap-2">
          <Link
            isExternal
            aria-label="GitHub"
            href={siteConfig.links.github}
            rel="noopener noreferrer"
          >
            <Github className="text-default-500 w-5 h-5" />
          </Link>
        </NavbarItem>
        <NavbarItem className="hidden md:flex">
          <Button
            isExternal
            as={Link}
            className="text-sm font-normal px-3 py-1 h-8 min-h-0 rounded bg-default-100"
            href={siteConfig.links.whatsapp}
            variant="flat"
          >
            Contact Me
          </Button>
        </NavbarItem>
        <NavbarItem className="lg:hidden">
          <NavbarMenuToggle />
        </NavbarItem>
      </NavbarContent>

      <NavbarMenu className="gap-2 px-10 pt-2">
        {navItems.map((item) => (
          <NavbarMenuItem key={item.href}>
            <Link
              className="font-normal"
              color="foreground"
              href={item.href}
              size="md"
              onPress={() => setMenuOpen(false)}
            >
              {item.label}
            </Link>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </HeroUINavbar>
  );
};
