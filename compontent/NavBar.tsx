"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_ITEMS = [
    { href: "/", label: "Home" },
    { href: "/workbench", label: "WorkBench" },
    { href: "/download", label: "Download" },
    { href: "/doc", label: "Doc" },
    { href: "/account", label: "Account" },
] as const;

export default function NavBar() {
    const pathname = usePathname();
    const [open, setOpen] = useState(false);

    return (
        <nav aria-label="Main">
            {/* Mobile menu button */}
            <div className="flex justify-end md:hidden">
                <button
                    type="button"
                    onClick={() => setOpen((prev) => !prev)}
                    aria-expanded={open}
                    aria-controls="nav-menu"
                    aria-label={open ? "Close menu" : "Open menu"}
                    className="rounded-xl bg-[#373737] p-2 text-white transition-colors hover:bg-[#4a4a4a]"
                >
                    <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        strokeLinecap="round"
                        className="h-6 w-6"
                        aria-hidden="true"
                    >
                        {open ? (
                            <path d="M6 6l12 12M18 6L6 18" />
                        ) : (
                            <path d="M4 6h16M4 12h16M4 18h16" />
                        )}
                    </svg>
                </button>
            </div>

            <ul
                id="nav-menu"
                className={`${open ? "flex" : "hidden"} mt-3 flex-col justify-end gap-5 md:mt-0 md:flex md:flex-row`}
            >
                {NAV_ITEMS.map(({ href, label }) => {
                    const isActive =
                        href === "/" ? pathname === "/" : pathname.startsWith(href);

                    return (
                        <li key={href}>
                            <Link
                                href={href}
                                onClick={() => setOpen(false)}
                                aria-current={isActive ? "page" : undefined}
                                className={`block px-8 py-2 transition-colors md:rounded-3xl
                                    focus-visible:outline focus-visible:outline-offset-2 focus-visible:outline-white
                                    ${
                                    isActive
                                        ? "bg-[#F5CB5C] text-black"
                                        : "bg-[#373737] text-white hover:bg-[#4a4a4a]"
                                }`}
                            >
                                {label}
                            </Link>
                        </li>
                    );
                })}
            </ul>
        </nav>
    );
}