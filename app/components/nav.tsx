'use client'
import React from "react";
import { useState } from 'react'
import {
  Navbar, 
  NavbarBrand, 
  NavbarContent, 
  NavbarItem, 
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem
} from "@heroui/navbar";
import Hamburger from 'hamburger-react';
import { AnimatedThemeToggler } from "./animated-theme-toggler";
import Link from "next/link";
import { usePathname } from 'next/navigation';

export default function Nav() {
    const [isMenuOpen, setIsMenuOpen] = useState(false);
    const currentPath = usePathname();
    const menuItems = {
      "About me" : "#",
      "Experience" : "#", 
      "Contact me" : "#"
    }
  
    return (
      <Navbar onMenuOpenChange={setIsMenuOpen} className="bg-red-600 pb-0">
        <NavbarContent justify="start">
          <NavbarMenuToggle
            icon={<Hamburger/>}
            aria-label={isMenuOpen ? "Close menu" : "Open menu"}
            className="text-white sm:hidden"
          />
        </NavbarContent>
  
        <NavbarContent className="hidden sm:flex w-full items-center text-center gap-4" justify="center">
            {Object.entries(menuItems).map(([label, link]) => (
              link === currentPath ?
                <NavbarItem key={label} className="w-full" onClick={() => window.location.href = link} isActive>
                    <Link href={link} className="w-full text-green-400" aria-current="page">
                        {label}
                    </Link>
                </NavbarItem>
              :
                <NavbarItem key={label} className="w-full py-4 transition-color ease-in-out duration-200 hover:border-b-4 hover:border-b-white" onClick={() => window.location.href = link}>
                  <Link href={link} className="w-full text-white">
                      {label}
                  </Link>
                </NavbarItem>
            ))}
        </NavbarContent>
        <NavbarContent justify="end">
          <AnimatedThemeToggler className="m-2 mr-2 p-3 bg-cyan-400 rounded-full"/>
        </NavbarContent>
        <NavbarMenu className="lg:mt-34 bg-red-600 gap-5">
            {Object.entries(menuItems).map(([label, link]) => (
                <NavbarMenuItem key={label}>
                <Link href={link} className="w-full text-white">
                    {label}
                </Link>
                </NavbarMenuItem>
            ))}
        </NavbarMenu>
      </Navbar>
    );
  }