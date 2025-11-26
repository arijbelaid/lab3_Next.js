"use client"; // obligatoire si on utilise hooks / useParams
import { useParams } from "next/navigation";

export default function Contact() {
  const params = useParams();
  const id = params?.id ?? "inconnu";

  return (
    <div className="max-w-3xl mx-auto">
      <div className="card">
        <h1 className="text-2xl font-semibold mb-2">Contact</h1>
        <p className="text-sm text-gray-600 mb-4">
          Page de contact — ici on affiche le paramètre dynamique si présent.
        </p>

        <div className="border rounded-lg p-4 bg-white/50">
          <h2 className="text-lg font-medium mb-1">Contact ID</h2>
          <div className="inline-flex items-center gap-3">
            <span className="px-3 py-1 rounded-md bg-gray-100 text-sm font-medium">
              {id}
            </span>

            <button
              onClick={() => alert(`Envoyer message au contact ${id}`)}
              className="px-3 py-1 rounded-md bg-blue-600 text-white text-sm hover:bg-blue-700 transition"
            >
              Envoyer un message
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
