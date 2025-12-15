"use client";

import Logo from "@/components/Logo";
import config from "@/config/config.json";
import menu from "@/config/menu.json";
import social from "@/config/social.json";
import DynamicIcon from "@/helpers/DynamicIcon";
import { markdownify } from "@/lib/utils/textConverter";
import Link from "next/link";
import Image from "next/image";

export interface ISocial {
  name: string;
  icon: string;
  link: string;
}

const Footer = () => {
  const { copyright } = config.params;

  return (
    <footer className="bg-white dark:bg-darkmode-light">
      <div className="container">
        {/* Download the App Section */}
       
        {/* Main Footer Content */}
        <div className="py-10 md:py-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12">
            {/* Logo and Description Section */}
            <div className="lg:col-span-5">
              <div className="mb-6">
                <Logo />
              </div>
              
            
              {/* Social Icons */}
              <ul className="flex gap-x-4 items-center">
                {social?.main.map((social: ISocial) => (
                  <li key={social.name}>
                    <a
                      aria-label={social.name}
                      href={social.link}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="text-gray-600 hover:text-primary dark:text-darkmode-text-light dark:hover:text-primary transition-colors"
                    >
                      <span className="sr-only">{social.name}</span>
                      <DynamicIcon className="inline-block text-xl" icon={social.icon} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Links Columns */}
            <div className="lg:col-span-7">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8">
                {menu.footerColumns?.map((column, index) => (
                  <div key={index}>
                    {column.title && (
                      <h4 className="font-semibold mb-4 text-gray-900 dark:text-darkmode-text">
                        {column.title}
                      </h4>
                    )}
                    <ul className="space-y-3">
                      {column.links.map((link) => (
                        <li key={link.name}>
                          <Link 
                            href={link.url}
                            className="text-sm text-gray-700 hover:text-primary dark:text-darkmode-text-light dark:hover:text-primary transition-colors"
                          >
                            {link.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
