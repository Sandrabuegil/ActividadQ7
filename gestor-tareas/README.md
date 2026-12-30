# 1 MAPA DE COMPONENTES
## Wireframe de pntalla de Inicio
![Wireframe de la página inicio](public/images/wireframe-inicio.png)

## Wireframe de pantalla de Nueva Tarea
![Wireframe de la página de nueva taarea](public/images/wireframe-nuevaTarea.png)
## Componentes

- **Magenta**: Header
- **Verde**: Página de inicio.
- **Azul**: Calendario.
- **Amarillo**: Tabla de tareas.
- **Naranja**: Tarjeta de tareas.
- **Marrón**: Página de nueva tarea.

# 2 TABLA DE COMPONENTES
| Componente | Tipo | Qué es en el wireframe | ¿Se reutiliza? | Motivo de separación |
| :--- | :--- | :--- | :--- | :--- |
| `Header` | Layout / UI | Cabecera con logotipo, título `The planner 4you`, bloque de usuario y enlaces `Inicio \| Nueva tarea` | Sí (global en `app.html`) | Evita duplicar navegación y cabecera en todas las vistas |
| `Inicio` | Página (Ruta) | Vista principal con calendario, tabla con listado de tareas, bloque de hoy, frase y tablero | No (es la vista `/inicio`) | Es una página que contiene un mismo tipo de contenido diferenciado de las demás.|
| `NuevaTarea` | Página (Ruta) | Vista de formulario para crear tareas | No (es la vista `/nueva-tarea`) | Separa el flujo de alta de datos de la consulta |
| `Calendario` | Componente | Selector/control de calendario junto a las tareas de hoy | No en estas paginas pero sí es reutilizable | Es un componente que se puede reutilizar fácilmente en otro momento. |
| `TablaTareas` | Componente | Tabla con las tareas del día actual, fechas, prioridad y estado | No en estas paginas pero sí es reutilizable | Facilita cambiar columnas, ordenación o fuente de datos sin tocar Inicio |
| `TarjetaTarea` | Componente | Tarjeta visual con imagen, título, resumen y enlace `Read more` | Sí (3 columnas: `TO-DO`, `DOING`, `DO`) | Evita repetir el mismo `<article>` tres veces y permite parametrizar por entrada |

---

## 3 DECISIONES DE DISEÑO
- El footer, en este caso, he decidio no separarlo en un componete ya que para la práctica no contiene infromación que vaya a variar. Pero podría separarse para, en caso de que tuviera info o enlaces, poder modificarla desde un único sitio.
- De igual forma, la frase motivacional no la he separado por la misma razón.

## 4 PROBLEMAS REALES
- Las imágenes al principi no me cargaban y era por la ruta, Angular ya lee las rutas desde la carpeta public, por lo que no tenia que poner la ruta completa si no desde esa carpeta.
- A la hora de insertar la tabla usando Angular Material me ha costado un poco enteder como funcionaba, pero con la documentación de la página he podido solucionarlo.

## 5 DECLARACIÓN DE LA IA
He usado Gemini, sobre todo para pregutas de por qué se hacen x cosas. Como el PDF del ejercicio explicaba cómo se generaban los componentes y como se enlazaban para usarse los enlaces, el uso de la IA ha quedado más para entender por qué se hace o en qué casos.