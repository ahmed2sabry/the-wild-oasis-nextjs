import Header from "./_components/Header";
import Logo from "./_components/Logo";
import Navigation from "./_components/Navigation";
import "@/app/_styles/globals.css";

import { Josefin_Sans } from "next/font/google";
import { ReservationProvider } from "./_components/ReservationContext";
const josefin = Josefin_Sans({
  subsets: ["latin"],
  display: "swap",
});
console.log(josefin);

export const metadata = {
  title: {
    template: "%s / the wild oasis",
    default: "welcome / the wild oasis",
  },
  description:
    '"the wild oasis is a nature retreat offering cozy cabins, outdoor adventures, and relaxation in a serene environment."',
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body
        className={`bg-primary-950 flex flex-col text-primary-100 min-h-screen  ${josefin.className} antialiased`}
      >
        <Header />
        <div className="flex-1 px-8 py-12 grid   ">
          <main className="max-w-7xl  w-full  mx-auto">
            <ReservationProvider>{children}</ReservationProvider>
          </main>
        </div>
      </body>
    </html>
  );
}
