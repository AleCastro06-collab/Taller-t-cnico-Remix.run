import { Link } from "react-router";
import { useLoaderData, type LoaderFunctionArgs } from "react-router";
import { db } from "~/db";
import { tasks } from "~/db/schema";

export async function loader() {
  const allTasks = await db.select().from(tasks).orderBy(tasks.id);
  return { tasks: allTasks };
}

export default function HomePage() {
  const allTasks = useLoaderData<typeof loader>();

  return (
    <main className="p-8 max-w-xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Lista de Tareas: {""+allTasks.tasks.length} </h1>
      <Link
        to="/tasks/new"
        className="inline-block mb-4 bg-blue-600 text-white px-3 py-1 rounded hover:bg-blue-700"
      >
        Nueva tarea
      </Link>

    {allTasks.tasks.length === 0 ? (
        <p>No hay tareas aún.</p>
        ) : (
        <ul className="space-y-2">
            {allTasks.tasks.map((task) => (
            <li
                key={task.id}
                className={`p-3 border rounded ${
                task.completed ? "bg-green-600" : "bg-pink-700"
                }`}
            >
                <Link to={`/tasks/${task.id}`} className="font-semibold">
                {task.title}
                </Link>
                <span className="ml-2 text-sm text-gray-1000">
                [{task.completed ? "Completada" : "Pendiente"}]
                </span>
            </li>
            ))}
        </ul>
        )}

    </main>
  );
}
