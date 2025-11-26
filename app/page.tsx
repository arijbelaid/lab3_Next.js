"use client"; // client component for interactivity
import { useState } from "react";
import Header from "./header";
import Child from "./child/page";
import { useRouter } from "next/navigation";
import Products from "./products/page";

export default function Home() {
  const router = useRouter();

  // parent state
  const [states, setStates] = useState(["Tozeur", "Gafsa", "Tunis"]);

  function gotoLogin() {
    router.push("/login");
  }

  function gotoContact() {
    // example navigate to a specific contact id, or base /contact route
    router.push("/contact/123"); // si tu as une route dynamique [id], ouvre contact/123
    // ou router.push("/contact"); si tu utilises contact/index page
  }

  return (
    <>
      <Header />

      <div className="mt-6 flex flex-col md:flex-row md:items-center justify-between gap-4">
        <h1 className="text-2xl font-semibold">Bienvenue sur NXAPP</h1>

        <div className="flex gap-2">
          <button
            onClick={gotoLogin}
            className="px-4 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700 transition"
          >
            Login Page
          </button>

          <button
            onClick={gotoContact}
            className="px-4 py-2 rounded-md bg-green-600 text-white hover:bg-green-700 transition"
          >
            Contact Page
          </button>
        </div>
      </div>

      <div className="mt-8 grid gap-6">
        <div className="card">
          <h2 className="text-lg font-medium mb-2">Produits</h2>
          <Products />
        </div>

        <div className="card">
          <h2 className="text-lg font-medium mb-2">Enfants (Child)</h2>
          {/* Passe l'état parent au child */}
          <Child states={states} />
        </div>
      </div>
    </>
  );
}
