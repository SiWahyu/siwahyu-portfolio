import { useEffect, useRef, useState } from "react";
import { Check, Copy } from "lucide-react";
import { cn } from "@/lib/utils";
import { useTranslation } from "react-i18next";

const CopyButton = ({ text, className }) => {
  const [copied, setCopied] = useState(false);
  const timeoutRef = useRef(null);
  const { t } = useTranslation();

  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  const handleCopy = async () => {
    let copiedSuccessfully = false;

    if (navigator.clipboard?.writeText) {
      try {
        await navigator.clipboard.writeText(text);
        copiedSuccessfully = true;
      } catch {
        copiedSuccessfully = false;
      }
    }

    if (!copiedSuccessfully) {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      copiedSuccessfully = document.execCommand("copy");
      textarea.remove();
    }

    if (!copiedSuccessfully) {
      console.error("Unable to copy email address.");
      return;
    }

    setCopied(true);

    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => setCopied(false), 3000);
  };

  return (
    <button
      type="button"
      onClick={handleCopy}
      className={cn("copy-button", className)}
      data-copied={copied ? "true" : undefined}
    >
      {copied ? (
        <Check className="size-4" aria-hidden="true" />
      ) : (
        <Copy className="size-4" aria-hidden="true" />
      )}
      <span aria-live="polite">
        {copied ? t("copyButton.copied") : t("copyButton.copy")}
      </span>
    </button>
  );
};

export default CopyButton;
