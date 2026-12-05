"use client";

import { useEffect, type ComponentProps } from "react";
import { DismissibleContactLink } from "@/components/accessibility/dismissible-contact-link";
import { initializeContactAttribution, trackContactClick } from "@/lib/contact-tracking";

export function ContactAttributionInitializer() {
  useEffect(() => { initializeContactAttribution(); }, []);
  return null;
}

export function TrackedWhatsAppLink({ onClick, ...props }: ComponentProps<"a">) {
  return <DismissibleContactLink {...props} onClick={(event) => {
    trackContactClick({ channel: "whatsapp", buttonLocation: "floating_widget" }, event.currentTarget);
    onClick?.(event);
  }} />;
}
