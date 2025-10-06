# Descripcion General
Aplicación simple de gestión de tareas (To-Do List) que demuestra conocimientos básicos de Remix, TypeScript y manejo de base de datos con Drizzle ORM.


## Carpeta app

### ./app/
├── routes.ts Definicion de rutas (index, tasks/id, tasks/new)

### ./app/db
├── schema.ts   ← Definición de tabla tasks

└── index.ts    ← Conexión a la base de datos SQLite
### ./app/routes
├── _index.tsx ← Ruta base donde se listan las tareas y se accede a otras rutas

└── tasks.$id.tsx ← Detallas y acciones sobre una tarea en especifico

└── tasks.new.tsx ← Inserción de nueva tarea en la base de datos

