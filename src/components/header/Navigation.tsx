import {
  Fragment,
  forwardRef,
  type ElementRef,
  type ComponentPropsWithoutRef,
} from "react";
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu";
import { type LucideIcon } from "lucide-react";
import { type Icon } from "@tabler/icons-react";
import { cn } from "@/lib/utils";
import { menuLinks } from "@/lib/links.tsx";

export function Navigation({ pathname }: { pathname: string }) {
  return (
    <NavigationMenu>
      <NavigationMenuList>
        <NavigationMenuItem>
          <NavigationMenuLink
            href="/"
            className={cn(
              navigationMenuTriggerStyle(),
              "hover:bg-white/10 focus:bg-white/10",
              pathname === "/" && "bg-white/10",
            )}
          >
            Home
          </NavigationMenuLink>
        </NavigationMenuItem>
        {Object.keys(menuLinks).map((menu) => (
          <NavigationMenuItem key={menu}>
            <NavigationMenuTrigger>{menu}</NavigationMenuTrigger>
            <NavigationMenuContent>
              <ul className={cn("dropdown-panel w-max min-w-[320px] space-y-1 p-2.5")}>
                {menuLinks[menu].map((link) => (
                  <Fragment key={link.title}>
                    <ListItem
                      title={link.title}
                      href={link.href}
                      pathname={pathname}
                      Icon={link.icon}
                      isLogo={link.logo}
                    >
                      {link.description}
                    </ListItem>
                    {link.children?.map((child) => (
                      <ListItem
                        key={child.title}
                        title={child.title}
                        href={child.href}
                        pathname={pathname}
                        Icon={child.icon}
                        className="nav-child ml-8 py-1.5"
                      >
                        {child.description}
                      </ListItem>
                    ))}
                  </Fragment>
                ))}
              </ul>
            </NavigationMenuContent>
          </NavigationMenuItem>
        ))}
        <NavigationMenuItem>
          <NavigationMenuLink
            href="/contact/"
            className={cn(
              navigationMenuTriggerStyle(),
              "hover:bg-stone-100 focus:bg-stone-100",
              pathname === "/contact/" && "bg-stone-100",
            )}
          >
            Contact
          </NavigationMenuLink>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <a href="/volunteer/" className="site-header-cta flex h-20 w-20 items-center justify-center rounded-full bg-orange-500 px-2 text-center text-xs font-bold uppercase leading-tight text-white no-underline transition-all hover:scale-105 hover:bg-orange-600">Become a Volunteer</a>
        </NavigationMenuItem>
        <NavigationMenuItem>
          <a href="/support-us/" className="site-header-cta flex h-20 w-20 items-center justify-center rounded-full bg-stone-900 px-2 text-center text-xs font-bold uppercase leading-tight text-white no-underline transition-all hover:scale-105 hover:bg-stone-800">Make a Donation</a>
        </NavigationMenuItem>
      </NavigationMenuList>
    </NavigationMenu>
  );
}

interface ListItemProps extends ComponentPropsWithoutRef<"a"> {
  Icon: LucideIcon | Icon | (() => JSX.Element);
  pathname: string;
  title: string;
  isLogo?: boolean;
}

const ListItem = forwardRef<ElementRef<"a">, ListItemProps>(({ className, title, children, href, pathname, Icon, isLogo, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a ref={ref} href={href} className={cn("nav-item group flex select-none items-center gap-3.5 rounded-xl px-3 py-2.5 no-underline outline-none transition-colors", className, href && pathname.startsWith(href) && "is-active")} rel="prefetch" {...props}>
          <span className={cn("nav-icon flex size-10 shrink-0 items-center justify-center rounded-xl", isLogo && "nav-logo")}>
            <Icon className={"size-6"} />
          </span>
          <div>
            <div className="nav-title font-semibold leading-tight">{title}</div>
            <span className="nav-desc block text-sm leading-snug">{children}</span>
          </div>
        </a>
      </NavigationMenuLink>
    </li>
  );
});
ListItem.displayName = "ListItem";
