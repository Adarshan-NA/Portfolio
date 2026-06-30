import "./globals.css";

const siteUrl = "https://adarshan-portfolio.vercel.app";
const title =
  "Adarshan Nagara Anthal | Business Solutions Developer | Power Platform | BI Developer";
const description =
  "Business Solutions Developer specializing in Power Platform, Business Intelligence, Dynamics 365, Smartsheet, SQL, Power BI, and workflow automation.";

export const metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s | Adarshan Nagara Anthal",
  },
  description,
  keywords: [
    "Power Platform",
    "Power Apps",
    "Power Automate",
    "Dynamics 365",
    "Business Intelligence",
    "Power BI",
    "Smartsheet",
    "SQL",
    "Business Solutions Developer",
    "Portfolio",
  ],
  authors: [{ name: "Adarshan Nagara Anthal", url: siteUrl }],
  creator: "Adarshan Nagara Anthal",
  publisher: "Adarshan Nagara Anthal",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_CA",
    url: "/",
    siteName: "Adarshan Nagara Anthal Portfolio",
    title,
    description,
    images: [
      {
        url: "/og-preview.svg",
        width: 1200,
        height: 630,
        alt: "Adarshan Nagara Anthal portfolio preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/og-preview.svg"],
  },
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    shortcut: "/icon.svg",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  category: "technology",
};

export const viewport = {
  colorScheme: "dark",
  themeColor: "#020202",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
