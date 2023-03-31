import React from "react";
import NextHead from "next/head";

export default function Head() {
  const description =
    "Have a business idea? Generate a Lean Canvas for it with the help of AI";
  const title = "Lean Canvas Generator";

  return (
    <NextHead>
      <title>Lean Canvas</title>
      <meta name="description" content={description} />
      <meta property="og:site_name" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:title" content={title} />
      <meta property="og:image" content="/ui.png" />
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={title} />
      <meta name="twitter:description" content={description} />
    </NextHead>
  );
}
