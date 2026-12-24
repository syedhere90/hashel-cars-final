import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import Logo from "@/components/Logo";
import SignOutButton from "@/components/SignOutButton";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Account | Hashel Car Sales LTD",
  description: "Manage your saved cars, finance quotes and showroom appointments.",
};

export default async function AccountPage() {
  let user = null;

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();
    if (!error) {
      user = data.user;
    }
  } catch {
    redirect("/login");
  }

  if (!user) {
    redirect("/login");
  }

  return (
    <section className="login">
      <div className="login__glow" aria-hidden="true" />
      <div className="container login__inner">
        <div className="login__copy">
          <span className="eyebrow eyebrow--light">Customer account</span>
          <h1>Your showroom hub</h1>
          <p>
            You are signed in as <strong>{user.email}</strong>. Your saved vehicles, finance
            enquiries, and showroom bookings are linked to this account.
          </p>
          <ul>
            <li>Saved shortlist &amp; vehicle alerts</li>
            <li>Finance quotes &amp; part-exchange history</li>
            <li>Upcoming showroom test drives</li>
          </ul>
        </div>

        <div className="login__card">
          <Logo dark />
          <h2>Account details</h2>
          <p className="login__sub">Signed in with {user.email}</p>
          <p className="login__note">
            Account ID: <code>{user.id}</code>
          </p>
          <SignOutButton />
          <Link href="/#cars" className="login__back">
            &larr; Browse current stock
          </Link>
        </div>
      </div>
    </section>
  );
}
