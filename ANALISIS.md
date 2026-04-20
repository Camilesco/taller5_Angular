# Análisis - Taller Angular

## 1. Asincronismo
**Pregunta:** ¿Por qué usamos un Observable y un `.subscribe()` en lugar de simplemente asignar el resultado de `http.get()` a una variable?

**Respuesta:** Porque las peticiones HTTP (como la que se hace para obtener el JSON de series) son operaciones **asíncronas**. Esto significa que la respuesta toma un tiempo en llegar a través de la red y el hilo de ejecución principal de JavaScript no se detiene a esperar. 

El método `http.get()` en Angular no devuelve los datos de la respuesta directamente, sino que devuelve un objeto **Observable**, el cual representa una colección futura de eventos o valores. Usamos `.subscribe()` por dos motivos principales:
1.  **Es perezoso (Lazy):** Un Observable frío de peticiones HTTP en Angular no se ejecuta ni envía la petición de red hasta que haya al menos un "suscriptor". Si solo igualáramos el `http.get()` a una variable sin el `.subscribe()`, la petición jamás saldría.
2.  **Asignación de la data:** El método `.subscribe()` permite registrar un bloque de código o *callback* (como por ejemplo, el que usamos para asignar los valores y calcular el promedio) que únicamente se va a ejecutar de manera segura en el momento exacto en el que el servidor haya retornado la respuesta y los datos estén disponibles.

---

## 2. Modularización
**Pregunta:** ¿Qué sucede si olvidamos declarar `SerieListComponent` en el arreglo de `declarations` del módulo, pero intentamos usar su selector en `app.component.html` (o `app.html`)?

**Respuesta:** Angular arrojará un error de compilación o error de "Template Parsing" en la consola, que generalmente dice que `app-serie-list` no es un elemento conocido (`'app-serie-list' is not a known element`).

Esto se debe a que los Módulos de Angular organizan qué elementos (componentes, directivas, pipes) están disponibles internamente o hacia el exterior. Si el `SerieListComponent` no se declara en el arreglo `declarations` de ningún módulo y no se exporta mediante su arreglo `exports`, el compilador de Angular que lee `app.html` no tiene manera de reconocer a qué clase o lógica de componente pertenece la etiqueta personalizada `<app-serie-list>`. Para que esto funcione, el componente debe estar declarado en su propio módulo y exportado, y ese módulo debe ser importado por el `AppModule` para que su plantilla lo pueda emplear adecuadamente.
