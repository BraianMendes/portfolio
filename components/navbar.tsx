"use client";

import type { SharePage } from "@/lib/sharing";

import Image from "next/image";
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

import { ShareButton } from "@/components/SharePage";
import { Github } from "@/components/icons";
import { siteConfig } from "@/config";

const { navItems } = siteConfig;

export const Navbar = ({ pages }: { pages: SharePage[] }) => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <HeroUINavbar
      className="py-0"
      classNames={{ wrapper: "px-3 sm:px-6 gap-2 sm:gap-4" }}
      height="3rem"
      isMenuOpen={menuOpen}
      maxWidth="xl"
      position="sticky"
      onMenuOpenChange={setMenuOpen}
    >
      <NavbarContent className="basis-1/5 sm:basis-full" justify="start">
        <NavbarBrand as="li" className="gap-2 max-w-fit">
          <NextLink
            aria-label={`${siteConfig.author} — Home`}
            className="flex items-center gap-2 whitespace-nowrap"
            href="/"
            onClick={() => setMenuOpen(false)}
          >
            <Image unoptimized alt="" height={30} src="/icon.svg" width={30} />
            <span className="text-sm font-semibold tracking-tight max-[320px]:hidden max-[374px]:text-xs">
              {siteConfig.author}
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

      <NavbarContent className="gap-1 sm:gap-3" justify="end">
        <NavbarItem className="flex items-center">
          <Link
            isExternal
            aria-label="GitHub"
            className="size-9 justify-center"
            href={siteConfig.links.github}
            rel="noopener noreferrer"
          >
            <Github className="text-default-500 w-5 h-5" />
          </Link>
        </NavbarItem>
        <NavbarItem className="flex">
          <ShareButton pages={pages} />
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
        <NavbarMenuItem className="md:hidden">
          <Link
            isExternal
            className="min-h-11 w-full font-medium"
            href={siteConfig.links.whatsapp}
            rel="noopener noreferrer"
            size="md"
            onPress={() => setMenuOpen(false)}
          >
            Contact Me
          </Link>
        </NavbarMenuItem>
      </NavbarMenu>
    </HeroUINavbar>
  );
};
