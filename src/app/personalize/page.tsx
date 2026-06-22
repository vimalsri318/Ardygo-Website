import PersonalizeName from "@/components/sections/PersonalizeName";

export const metadata = {
  title: "What should I call you? | Ardygo",
  description: "Personalize your Ardygo experience.",
};

export default function PersonalizePage() {
  return (
    <main className="min-h-screen w-full bg-[#c5b6fb]">
      <PersonalizeName />
    </main>
  );
}
