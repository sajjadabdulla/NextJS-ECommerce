
import "./globals.css";
import Header from "../components/Header/Header"
import Footer from "@/components/Footer/Footer";


export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="bg-gray-300 w-full overflow-x-hidden">
        <Header/>
        {children}
        <Footer/>
      </body>
    </html>
  );
}
