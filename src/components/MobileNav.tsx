import { XIcon } from 'lucide-react';

import { buttonVariants } from '@/components/ui/button';
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { cn } from '@/lib/utils';

interface Props {
  links: { key: string; label: string; href: string; current: boolean }[];
  languages: { locale: string; label: string; name: string; href: string; current: boolean }[];
  contactHref: string;
  menuIcon: string;
  sendIcon: string;
  labels: {
    main: string;
    menu: string;
    openMenu: string;
    closeMenu: string;
    language: string;
    contact: string;
  };
}

const iconButton = 'flex size-11 items-center justify-center rounded-xs';

export default function MobileNav({
  links,
  languages,
  contactHref,
  menuIcon,
  sendIcon,
  labels,
}: Props) {
  return (
    <Sheet>
      <SheetTrigger className={`${iconButton} -mr-2.5 md:hidden`} aria-label={labels.openMenu}>
        <img src={menuIcon} alt="" width={24} height={24} />
      </SheetTrigger>
      <SheetContent showCloseButton={false} aria-describedby={undefined} className="p-6">
        <div className="flex items-center justify-between">
          <SheetTitle>{labels.menu}</SheetTitle>
          <SheetClose className={`${iconButton} -mr-2.5`} aria-label={labels.closeMenu}>
            <XIcon className="size-6 text-muted-foreground" />
          </SheetClose>
        </div>

        <nav aria-label={labels.main}>
          <ul className="flex flex-col gap-2">
            {links.map((link) => (
              <li key={link.key}>
                <a
                  href={link.href}
                  aria-current={link.current ? 'page' : undefined}
                  className="flex min-h-11 items-center rounded-xs text-lg text-muted-foreground aria-[current=page]:text-foreground"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <ul className="flex gap-2 border-t pt-4" aria-label={labels.language}>
          {languages.map((link) => (
            <li key={link.locale}>
              <a
                href={link.href}
                hrefLang={link.locale}
                lang={link.locale}
                aria-label={link.name}
                aria-current={link.current ? 'true' : undefined}
                className={`${iconButton} text-sm text-muted-foreground aria-[current=true]:text-foreground`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a href={contactHref} className={cn(buttonVariants({ size: 'lg' }), 'mt-auto')}>
          <img src={sendIcon} alt="" width={24} height={24} />
          {labels.contact}
        </a>
      </SheetContent>
    </Sheet>
  );
}
