import { Form, redirect, Link } from "react-router";
import { db } from "~/db";
import { tasks } from "~/db/schema";

export async function action({ request }: { request: Request }) {
  const formData = await request.formData();
  const title = formData.get("title")?.toString() || "";
  const description = formData.get("description")?.toString() || "";
  const intent = formData.get("_intent");

  if (!title.trim()) {
    throw new Response("El título es obligatorio", { status: 400 });
  }

    await db.insert(tasks).values({
    title,
    description,
    completed: false,
    createdAt: Date.now(),
  });

  return redirect("/");
}

export default function NewTaskPage() {
    return (
        <main className="p-8 max-w-xl mx-auto">
        <h1 className="text-2xl font-bold mb-4">Nueva Tarea </h1>

    <Form method="post" className="space-y-4">
        <div>
            <label className="block font-semibold mb-1">Título</label>
            <input
                type="text"
                name="title"
                required
                className="w-full border rounded px-3 py-2"
            />
        </div>

        <div>
            <label className="block font-semibold mb-1">Descripción</label>
            <textarea
            name="description"
            rows={3}
            className="w-full border rounded px-3 py-2"
            />
        </div>

        <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700 mr-2"
        >
            Crear
        </button>

        <Link
            to="/"
            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
            >
            Regresar
        </Link>  

    </Form>  

    </main>
    );
}
