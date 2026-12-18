import { SignupForm } from "./Forms";

/** Small email box near the top of a page (same copy and form as the home hero box). */
export function TopSignup({ source }: { source: string }) {
  return (
    <div className="max-w-md rounded-lg bg-black/45 p-3 ring-1 ring-white/10">
      <p className="mb-2 text-sm font-semibold text-white">Free: the 5 best tool deals in one short email every morning, with the truck-brand price next to each. No spam, unsubscribe anytime.</p>
      <SignupForm source={source} cta="Send me the 5 deals" />
    </div>
  );
}
