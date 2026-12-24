import Link from "next/link";
import { redirect } from "next/navigation";
import { createClient } from "@/utils/supabase/server";
import AdminBlogManager from "@/components/AdminBlogManager";

export const dynamic = "force-dynamic";

export const metadata = {
  title: "Admin — Blog Manager | Hashel Car Sales LTD",
  description: "Create, edit, publish and delete Hashel Car Sales blog posts.",
};

export default async function AdminPage() {
  let user = null;

  try {
    const supabase = await createClient();
    const { data, error } = await supabase.auth.getUser();
    if (!error) user = data.user;
  } catch {
    redirect("/login?next=/admin");
  }

  if (!user) {
    redirect("/login?next=/admin");
  }

  return (
    <section className="dashboard">
      <div className="container">
        <div className="dashboard__header">
          <div>
            <span className="eyebrow eyebrow--light">Admin Console</span>
            <h1>Manage Blogs</h1>
            <p className="dashboard__sub">
              Signed in as <strong>{user.email}</strong>. Create, edit, publish, or remove
              articles shown to showroom visitors.
            </p>
          </div>
          <div className="dashboard__links">
            <Link href="/account" className="btn btn--outline-dark">
              My Account
            </Link>
            <Link href="/" className="btn btn--light">
              View Showroom
            </Link>
          </div>
        </div>

        <AdminBlogManager />
      </div>
    </section>
  );
}
