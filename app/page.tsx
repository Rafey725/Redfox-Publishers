import Image from "next/image";
import HomeComp from "../components/HomeComp";
import { Poppins } from "next/font/google";

export const metadata = {
  title: "Redfox Publishers | Your Publishing Companion",
  description: "The redfox publishers is a book publishing company",
};

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export default function Home() {
  return (
    <div className="overflow-x-hidden">
    <div className={poppins.className}>
      <HomeComp />
    </div>
    </div>
  );
}
