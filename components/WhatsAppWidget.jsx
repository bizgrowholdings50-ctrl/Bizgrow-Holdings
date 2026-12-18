"use client";

import { useEffect } from "react";

const WhatsAppWidget = () => {
  useEffect(() => {
    window.company_id = "6b245eb01f44ea94b598b164";

    if (!document.getElementById("knock-knock-widget")) {
      const newScript = document.createElement("script");
      newScript.id = "knock-knock-widget";
      newScript.src = "https://api.knock-knockapp.com/widget/widget.js";
      newScript.async = true;
      document.head.appendChild(newScript);
    }
  }, []);

  return null;
};

export default WhatsAppWidget;