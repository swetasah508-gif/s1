import Link from "next/link";
import { getSession } from "../_lib/session";
import LogoutButton from "./LogoutButton";

export default async function Navbar() {
  const session = await getSession();

  return (
    <nav className="navbar">
      <Link href="/contact" className="navbar-logo">
        Contact Manager
      </Link>
      <div className="nav-links">
        {session ? (
          <>
            <span>Welcome, {session.name || "User"}</span>
            <LogoutButton />
          </>
        ) : (
          <>
            <Link href="/login">Login</Link>
            <Link href="/register">Register</Link>
          </>
        )}
      </div>
    </nav>
  );
}