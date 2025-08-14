import { Input } from "@/components/ui/input";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { slugify } from "@/lib/utils";
import {
  BellIcon,
  FlagIcon,
  GiftIcon,
  SearchIcon,
  Users2Icon,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { UserBlock } from "../user-block";

interface NavLinkProps {
  name: string;
  href?: string;
  icon: React.ReactElement;
  preload?: boolean;
}
function NavLink({ name, icon, href }: NavLinkProps) {
  href = href || "/" + slugify(name);
  return (
    <Tooltip>
      <TooltipTrigger asChild>
        <Link href={href} aria-label={name}>
          {icon}
        </Link>
      </TooltipTrigger>
      <TooltipContent>
        <p>{name}</p>
      </TooltipContent>
    </Tooltip>
  );
}

const navlinks: NavLinkProps[] = [
  { name: "Rewards", icon: <GiftIcon /> },
  { name: "Referral", icon: <Users2Icon /> },
  { name: "Leaderboard", icon: <FlagIcon /> },
];

export function Component() {
  return (
    <>
      <header className="sticky px-4 py-2 bg-base-200">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/">
              <Image
                className="w-24"
                src="/assets/nav/logo.png"
                width={132}
                height={35}
                alt="Playzhub"
              />
            </Link>
          </div>

          <ul className="flex items-center justify-between gap-1 *:flex *:items-center">
            <li></li>
            <li className="gap-4">
              <div className="flex items-center gap-3">
                <span className="text-sm">11,230 Visitors</span>
                <div className="flex items-center bg-overlay rounded-lg gap-1 px-3 py-1">
                  <Input
                    transparent
                    className="border-0"
                    placeholder="Search games"
                  />
                  <SearchIcon />
                </div>
              </div>
              <ul className="flex items-center gap-4 *:aspect-square *:p-2 *:bg-base-300 *:rounded-full">
                {navlinks.map((props, i) => (
                  <NavLink preload key={i} {...props} />
                ))}
                <li>
                  <Link href="#">
                    <BellIcon />
                  </Link>
                </li>
              </ul>
              <UserBlock />
            </li>
          </ul>
        </nav>
      </header>
    </>
  );
}
