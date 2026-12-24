import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import Logo from "@/components/Logo";
import SignOutButton from "@/components/SignOutButton";
import SubmitCarForm from "@/components/SubmitCarForm";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Account | Hashel Car Sales LTD",
  description: "Manage your account and submit a new car listing.",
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
    <section className="dashboard">
      <div className="container">
        <div className="dashboard__header">
          <div>
            <span className="eyebrow eyebrow--light">Customer account</span>
            <h1>Your showroom hub</h1>
            <p className="dashboard__sub">
              Signed in as <strong>{user.email}</strong>. Submit a vehicle for our showroom
              team to review or manage your account below.
            </p>
          </div>
          <div className="dashboard__links">
            <Link href="/admin" className="btn btn--outline-dark">
              Blog Admin
            </Link>
            <Link href="/#cars" className="btn btn--light">
              Browse Stock
            </Link>
          </div>
        </div>

        <div className="account-layout">
          <div className="panel account-card">
            <Logo />
            <h2>Account details</h2>
            <p className="panel__muted">Signed in with {user.email}</p>
            <p className="panel__muted">
              Account ID: <code>{user.id}</code>
            </p>
            <div className="account-card__actions">
              <SignOutButton />
              <Link href="/" className="login__back">
                &larr; Back to showroom
              </Link>
            </div>
          </div>

          <SubmitCarForm userId={user.id} userEmail={user.email} />
        </div>
      </div>
    </section>
  );
}
