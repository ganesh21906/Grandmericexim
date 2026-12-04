"use client";

import { useEnquiryDrawer } from "@/components/EnquiryDrawerContext";

interface EnquiryTriggerButtonProps {
  productName?: string;
  productOrigin?: string;
  label?: string;
  className?: string;
}

export function EnquiryTriggerButton({
  productName,
  productOrigin,
  label = "Request Quotation",
  className = "inline-flex items-center justify-center min-h-[40px] rounded bg-[#0B1B2B] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#152c44] transition-colors",
}: EnquiryTriggerButtonProps) {
  const { openDrawer } = useEnquiryDrawer();

  return (
    <button
      type="button"
      onClick={() => openDrawer({ productName, productOrigin })}
      className={className}
    >
      {label}
    </button>
  );
}
