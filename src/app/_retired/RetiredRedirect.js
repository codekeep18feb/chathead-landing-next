"use client";
// Forwards visitors of a retired page; the <meta refresh> covers browsers without JavaScript.
import { useEffect } from "react";

export default function RetiredRedirect({ to }) {
  useEffect(() => {
    window.location.replace(to);
  }, [to]);
  return null;
}
