import React from 'react';
import Image from 'next/image';
import { UserButton } from '@clerk/nextjs';
import Link from 'next/link'; // ✅ Correct import for navigation

const menuOptions = [
  { id: 1, name: 'Home', path: '/dashboard' },
  { id: 2, name: 'History', path: '/dashboard/history' },
  { id: 3, name: 'Pricing', path: '/Pricing' },
  { id: 4, name: 'Profile', path: '/Profile' },
];

function AppHeader() {
  return (
    <div className="flex justify-between items-center p-4 shadow px-10 md:px-20 lg:px-40">
      <Image
        loading="lazy"
        src="/logo.svg"
        alt="Logo"
        width={180}
        height={90}
      />
      <div className="hidden md:flex gap-12 items-center"> {/* ✅ fixed items-center */}
        {menuOptions.map((option) => (
          <Link key={option.id} href={option.path}>
            <h2 className="hover:font-bold cursor-pointer transition-all">
              {option.name}
            </h2>
          </Link>
        ))}
      </div>
      <UserButton />
    </div>
  );
}

export default AppHeader;
