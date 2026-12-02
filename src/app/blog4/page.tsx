import { Nanum_Pen_Script } from "next/font/google";

const geist = Nanum_Pen_Script({ subsets: ["latin"], weight: "400" });

export default function Blog4() {
  return (
    <main className="p-8">
      <h2 className="text-3xl font-semibold mb-4"> Welcome to Blog 4 </h2>
      <p className={geist.className}>This is the content for Blog 4.</p>
    </main>
  );
}
