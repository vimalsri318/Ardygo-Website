import FinalCommitment from "@/components/sections/FinalCommitment";

export const metadata = {
  title: "Don't let this become another forgotten commitment | Ardar",
  description: "Keep yourself accountable with Ardar.",
};

export default function CommitmentPage() {
  return (
    <main className="min-h-screen bg-[#f8f7ff]">
      <FinalCommitment />
    </main>
  );
}
