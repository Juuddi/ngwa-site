'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
} from '@/components/ui/navigation-menu';
import { isNavGroup, navItems, type NavEntry } from '@/lib/nav';

// Desktop navigation (`lg` and up), built on the shadcn NavigationMenu with its `header` variant. Pages are
// links; a NavGroup is a dropdown of its pages.
export function MainNav() {
  const pathname = usePathname();
  const isActive = ({ path }: NavEntry) => pathname === path || (path !== '/' && pathname.startsWith(`${path}/`));

  return (
    <NavigationMenu aria-label="Main" className="hidden lg:flex">
      <NavigationMenuList className="gap-7">
        {navItems.map(item =>
          isNavGroup(item) ? (
            <NavigationMenuItem key={item.label}>
              <NavigationMenuTrigger variant="header" data-active={item.entries.some(isActive) || undefined}>
                {item.label}
              </NavigationMenuTrigger>
              <NavigationMenuContent>
                <ul className="flex w-56 flex-col gap-0.5">
                  {item.entries.map(entry => (
                    <li key={entry.path}>
                      <NavigationMenuLink render={<Link href={entry.path} />} active={isActive(entry)}>
                        {entry.label}
                      </NavigationMenuLink>
                    </li>
                  ))}
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>
          ) : (
            <NavigationMenuItem key={item.path}>
              <NavigationMenuLink variant="header" render={<Link href={item.path} />} active={isActive(item)}>
                {item.label}
              </NavigationMenuLink>
            </NavigationMenuItem>
          )
        )}
      </NavigationMenuList>
    </NavigationMenu>
  );
}
