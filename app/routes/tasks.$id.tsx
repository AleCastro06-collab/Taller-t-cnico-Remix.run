import { useLoaderData, Form, redirect, Link } from "react-router";
import { db } from "~/db";
import { tasks } from "~/db/schema";
import { eq } from "drizzle-orm";

export async function loader({ params }: { params: { id?: string } }) {
  const id = Number(params.id);
  const [task] = await db.select().from(tasks).where(eq(tasks.id, id));

  if (!task) {
    throw new Response("Tarea no encontrada", { status: 404 });
  }

  return { task };
}

export async function action({ request, params }: { request: Request; params: { id?: string } }) {
  const id = Number(params.id);
  const formData = await request.formData();
  const intent = formData.get("_intent");

  if (intent === "toggle") {
    
    const [task] = await db.select().from(tasks).where(eq(tasks.id, id));
    if (task) {
      await db
        .update(tasks)
        .set({ completed: !task.completed })
        .where(eq(tasks.id, id));
    }
  }

  if (intent === "delete") {
    await db.delete(tasks).where(eq(tasks.id, id));
  }

  return redirect("/");
}

export default function TaskDetail() {
  const { task } = useLoaderData() as { task: typeof tasks.$inferSelect };

  return (
    <main className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-2">{task.title}</h1>
      <p className="text-withe-700 mb-4">{"Descripcion: "+task.description || "Sin descripción."}</p>

      <p className="mb-4">
        Estado:{" "}
        <span className={task.completed ? "text-green-600" : "text-red-600"}>
          {task.completed ? "Completada" : "Pendiente"}
        </span>
      </p>

      <Form method="post" className="flex gap-2">
        <button
          type="submit"
          name="_intent"
          value="toggle"
          className="bg-yellow-600 text-white px-3 py-1 rounded hover:bg-yellow-700"
        >
          {task.completed ? "Marcar como pendiente" : "Marcar como completada"}
        </button>

        <button
          type="submit"
          name="_intent"
          value="delete"
          className="bg-red-600 text-white px-3 py-1 rounded hover:bg-red-700"
        >
          Eliminar
        </button>

        <Link
            to="/"
            className="bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
            >
            Regresar
        </Link> 
        
        
      </Form>
    </main>
  );
}
