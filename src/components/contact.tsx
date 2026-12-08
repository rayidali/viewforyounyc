"use client";

import { createContext, useCallback, useContext, useState, type ReactNode } from "react";
import { Instagram, Mail } from "lucide-react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { ArrowDown } from "@/components/doodles";
import { BOOKING_MAILTO, INSTAGRAM_DM_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/site";
import { track } from "@/components/analytics";
import { cn } from "@/lib/utils";

const OpenContactContext = createContext<(source?: string) => void>(() => {});

/** What to put in the message, so nobody has to guess. */
export function WhatToSend({ className }: { className?: string }) {
  return (
    <ol className={cn("space-y-1.5 text-left", className)}>
      {["The apartment address (or the listing link)", "When it can be seen", "Anything you want me to check"].map((item, i) => (
        <li key={item} className="flex items-baseline gap-2.5">
          <span className="hand text-xl text-pen">{i + 1}.</span>
          <span>{item}</span>
        </li>
      ))}
    </ol>
  );
}

/**
 * How to reach Rayid. Instagram DM is the main way and gets the big button;
 * email is the quiet fallback ("Mail me" opens the visitor's mail app with a
 * pre-filled message; the address itself is never printed on the page).
 * Used in the dialog and in the page's last section.
 */
export function ContactOptions({ source }: { source: string }) {
  return (
    <div className="flex flex-col">
      <p className="hand mb-3 flex items-center justify-center gap-2 text-center text-2xl text-pen">
        The best way to reach me
        <ArrowDown className="h-9 w-4 shrink-0" />
      </p>
      <a
        href={INSTAGRAM_DM_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="btn btn-primary min-h-[4.25rem] w-full whitespace-nowrap px-4 text-[1.15rem] sm:text-[1.35rem]"
        data-track="contact_instagram"
        data-track-source={source}
      >
        <Instagram className="h-7 w-7 shrink-0" aria-hidden="true" />
        DM me on Instagram
      </a>
      <p className="mt-4 text-center text-lg">
        I&apos;m{" "}
        <a
          href={INSTAGRAM_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="link"
          data-track="contact_instagram"
          data-track-source={`${source}_handle`}
        >
          @{INSTAGRAM_HANDLE}
        </a>{" "}
        on Instagram.
      </p>
      <p className="mt-5 border-t-2 border-dashed border-ink/30 pt-4 text-center text-lg text-ink/80">
        {"Don't have Instagram? "}
        <a href={BOOKING_MAILTO} className="link inline-flex min-h-[44px] items-center gap-1.5 text-ink" data-track="contact_email" data-track-source={source}>
          <Mail className="h-5 w-5" aria-hidden="true" />
          Mail me
        </a>
      </p>
    </div>
  );
}

export function ContactProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const openContact = useCallback((source?: string) => {
    track("open_contact", { source: source ?? "unknown" });
    setOpen(true);
  }, []);

  return (
    <OpenContactContext.Provider value={openContact}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="paper max-h-[92dvh] w-[calc(100%-1.5rem)] max-w-md gap-5 overflow-y-auto rounded-none border-[3px] border-ink p-6 sm:rounded-none sm:p-8 [&>button]:right-2.5 [&>button]:top-2.5 [&>button]:grid [&>button]:h-11 [&>button]:w-11 [&>button]:place-items-center [&>button]:rounded-full [&>button]:opacity-100 [&>button>svg]:h-6 [&>button>svg]:w-6">
          <DialogHeader className="space-y-2 text-left sm:text-left">
            <DialogTitle className="display pr-8 text-4xl font-normal leading-[0.95] tracking-normal">Send me the address</DialogTitle>
            <DialogDescription className="text-lg text-ink">
              The best way to reach me is via Instagram DM. Here&apos;s what to put in your message.
            </DialogDescription>
          </DialogHeader>
          <div className="sticky-note px-5 py-4">
            <p className="hand mb-1.5 text-xl">What to send me:</p>
            <WhatToSend />
          </div>
          <ContactOptions source="dialog" />
        </DialogContent>
      </Dialog>
    </OpenContactContext.Provider>
  );
}

/**
 * "Book a tour" button. Opens the contact dialog; without JavaScript it is a
 * plain link to the #book section at the bottom of the page.
 */
export function BookButton({
  children,
  className,
  source,
  href = "/#book",
}: {
  children: ReactNode;
  className?: string;
  source: string;
  href?: string;
}) {
  const openContact = useContext(OpenContactContext);
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
        e.preventDefault();
        openContact(source);
      }}
    >
      {children}
    </a>
  );
}
