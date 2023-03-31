import "./globals.css";

export const metadata = {
  title: "Lean Canvas Generator",
  description:
    "Have a business idea? Generate a Lean Canvas for it with the help of AI",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="bg-gradient-to-r from-gray-100 to-gray-300">
        {children}
      </body>
    </html>
  );
}
