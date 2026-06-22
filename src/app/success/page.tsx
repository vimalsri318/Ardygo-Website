import SuccessLetter from "@/components/sections/SuccessLetter";

export const metadata = {
  title: "Thank You | Ardar",
  description: "I won't let this become another forgotten promise.",
};

export default function SuccessPage() {
  return (
    <main className="min-h-screen bg-[#f8f7ff]">
      <SuccessLetter />
    </main>
  );
}
