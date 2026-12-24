import Link from "next/link";
import Logo from "@/components/Logo";
import LoginForm from "@/components/LoginForm";

export const metadata = {
  title: "Account Access | Hashel Car Sales LTD",
  description: "Sign in or create an account to manage your saved cars, finance applications and test drives.",
};

export default function LoginPage() {
  return (
    <section className="login">
      <div className="login__glow" aria-hidden="true" />
      <div className="container login__inner">
        <div className="login__copy">
          <span className="eyebrow eyebrow--light">Customer account</span>
          <h1>Your showroom hub</h1>
          <p>
            Sign in or create a free account to track your saved vehicles, revisit finance
            quotes and keep your test drive bookings in one place.
          </p>
          <ul>
            <li>Save cars to your shortlist</li>
            <li>Check finance quotes and part-exchange values</li>
            <li>Book and manage showroom appointments</li>
          </ul>
        </div>

        <div className="login__card">
          <Logo dark />
          <LoginForm />
          <p className="login__note">
            Need help accessing your account? Call the showroom on{" "}
            <a href="tel:01215550148">0121 555 0148</a> or{" "}
            <Link href="/#contact">send us a message</Link>.
          </p>
          <Link href="/" className="login__back">
            &larr; Back to the showroom
          </Link>
        </div>
      </div>
    </section>
  );
}
