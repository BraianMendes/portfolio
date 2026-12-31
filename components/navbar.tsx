"use client";

import type { SharePage } from "@/lib/sharing";

import Image from "next/image";
import { usePathname } from "next/navigation";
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

import styles from "@/components/ui.module.css";
import { ShareButton } from "@/components/SharePage";
import { Github } from "@/components/icons";
import { siteConfig } from "@/config";

const { navItems } = siteConfig;

function currentPage(pathname: string, href: string) {
  if (pathname === href) return "page";
  if (href !== "/" && pathname.startsWith(href + "/")) return "location";
}

export const Navbar = ({ pages }: { pages: SharePage[] }) => {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <HeroUINavbar
      className="border-b border-slate-300/10 bg-black/75 py-0"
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
        <ul className="hidden lg:flex gap-6 justify-start ml-6">
          {navItems.map((item) => (
            <NavbarItem key={item.href}>
              <NextLink
                aria-current={currentPage(pathname, item.href)}
                className="inline-flex min-h-11 items-center text-sm text-slate-400 hover:text-[#87c5ff] aria-[current]:text-white aria-[current]:underline decoration-[#429fff] decoration-2 underline-offset-8 motion-safe:transition-colors focus-visible:outline-2 focus-visible:outline-[#429fff]"
                href={item.href}
              >
                {item.label}
              </NextLink>
            </NavbarItem>
          ))}
        </ul>
      </NavbarContent>

      <NavbarContent className="gap-1 sm:gap-3" justify="end">
        {pathname !== "/" && (
          <NavbarItem className="flex items-center">
            <Link
              isExternal
              aria-label="GitHub"
              className={`${styles.icon} size-9 justify-center`}
              href={siteConfig.links.github}
              rel="noopener noreferrer"
            >
              <Github className="w-5 h-5" />
            </Link>
          </NavbarItem>
        )}
        <NavbarItem className="flex">
          <ShareButton pages={pages} />
        </NavbarItem>
        <NavbarItem className="hidden md:flex">
          <Button
            isExternal
            as={Link}
            className={`${styles.control} text-sm font-medium px-3 py-1 h-8 min-h-0`}
            href={siteConfig.links.whatsapp}
            variant="flat"
          >
            Contact Me
          </Button>
        </NavbarItem>
        <NavbarItem className="lg:hidden">
          <NavbarMenuToggle className={`${styles.icon} size-9`} />
        </NavbarItem>
      </NavbarContent>

      <NavbarMenu className="gap-1 border-t border-slate-300/10 bg-gradient-to-b from-[#0d1c2c] via-[#080e15] to-black px-5 pt-4">
        {navItems.map((item) => (
          <NavbarMenuItem key={item.href}>
            <Link
              aria-current={currentPage(pathname, item.href)}
              className={`${styles.option} w-full min-h-11 px-3 font-medium`}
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
            className={`${styles.action} mt-3 w-full`}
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
