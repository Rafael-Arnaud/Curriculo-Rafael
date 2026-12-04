import { useCallback, useEffect, useRef, useState } from "react";
import { toast } from "sonner";
import { PROFILE } from "@/data/portfolio";

/**
 * Provides one-click email copying with a 2-second visual confirmation state.
 */
export function useCopyEmail() {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(PROFILE.email);
      } else {
        const textarea = document.createElement("textarea");
        textarea.value = PROFILE.email;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "absolute";
        textarea.style.left = "-9999px";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }

      setCopied(true);
      toast.success("E-mail copiado!", {
        description: PROFILE.email,
        duration: 2000,
      });

      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch {
      toast.error("Não foi possível copiar automaticamente.", {
        description: PROFILE.email,
      });
    }
  }, []);

  return { copied, copyEmail };
}
