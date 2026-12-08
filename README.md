# Gym

App personal para registrar el entrenamiento desde el móvil: series, pesos, descansos, cardio y progreso.

- **Web:** GitHub Pages (solo el código; aquí no hay ningún dato).
- **Datos:** una hoja de Google propia, a través de un Apps Script protegido con clave.
- **Sin conexión:** todo se guarda en el móvil y se sincroniza en cuanto hay internet.

## Puesta en marcha (una sola vez)

### 1. La hoja de Google
1. Crea una hoja nueva en Google Sheets (por ejemplo, «Gym»).
2. Menú **Extensiones › Apps Script**.
3. Borra lo que haya y pega el contenido de [`apps-script/Code.gs`](apps-script/Code.gs).
4. Guarda (icono del disquete).
5. **Configuración del proyecto** (engranaje de la izquierda) › **Propiedades del script** › *Añadir propiedad del script*: propiedad `CLAVE`, valor una contraseña larga que solo sepas tú › Guardar. La clave vive ahí, fuera del código, así que puedes pegar versiones nuevas de `Code.gs` sin tocarla.
6. **Implementar › Nueva implementación** › tipo **Aplicación web**:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
7. Autoriza los permisos (en «Google no ha verificado esta aplicación», pulsa Configuración avanzada › Ir a… — es tu propio script).
8. Copia la **URL de la aplicación web** (termina en `/exec`).

> Si más adelante actualizas `Code.gs`: pega el código nuevo, guarda y ve a **Implementar › Gestionar implementaciones › editar › Versión: nueva versión**. Así la URL y la clave no cambian.

### 2. GitHub Pages
Repositorio › **Settings › Pages** › Source: *Deploy from a branch* › Branch: `main` / `(root)` › Save.
En un minuto estará en `https://<usuario>.github.io/Gym/`.

### 3. El móvil
1. Abre la URL de Pages en Safari (iPhone) o Chrome (Android).
2. **Ajustes** de la app: pega la URL del Apps Script y tu clave, y pulsa **Guardar y sincronizar**.
3. Instálala: Safari › Compartir › **Añadir a pantalla de inicio** (en Android, menú › *Instalar app*).

La hoja creará sola las pestañas `Series`, `Cardio` y `Config`.

## Uso
- **Hoy:** te propone la sesión que toca según la rotación Push → Cardio → Pull → Leg, alternando Leg 1 y Leg 2 en cada vuelta. Puedes elegir otra: la que tocaba queda pendiente para el día siguiente y el resto del ciclo sigue igual (por ejemplo, si toca Cardio y haces Pull, al día siguiente toca Cardio y luego Leg 1).
- **Bloque:** 8 ciclos de 8 sesiones (cada ciclo va de Push a Leg 2). En el ciclo 7 y en el último aparece un aviso en Hoy, y al terminar te pide cambiar de rutina («Empezar nuevo bloque» en Rutinas).
- **Descanso:** pitido mezclado con tu música sin pararla (opcional: que suene también en silencio, pausando la música), cuenta atrás 3-2-1, vibración en Android y pantalla encendida mientras entrenas. Con notificaciones activadas, avisa también si la app está en segundo plano (fiable en Android; en iPhone, solo con la app instalada y no siempre).
- **Modo prueba (Ajustes):** datos aparte para probar sin que cuente; no se sube nada a la hoja ni afecta a la rotación ni al bloque reales.
- **Rotación:** en Rutinas puedes cambiar el orden del ciclo o, si se descuadra, indicar qué toca hoy.
- **Ejercicio:** cada serie se compara con la misma serie de la última sesión: si hiciste más repeticiones que el objetivo sugiere subir, si hiciste menos sugiere bajar y si llegaste justo, repetir. Al guardar cada serie salta el descanso.
- **Superseries:** un ejercicio con descanso 0 te lleva directo al siguiente y vuelve después del descanso.
- **Rutinas:** edita días, ejercicios, series, repeticiones, descansos y notas de técnica. Se guardan también en la hoja.
- **Historial:** calendario mensual con los días entrenados (y la sesión de cada día), resumen del mes comparado con el mismo periodo del mes anterior (días, kg levantados, minutos de cardio, récords), % de mejora por ejercicio (1RM estimado), volumen por rutina, gráfica de evolución y sesiones recientes.

## Archivos
| Archivo | Qué es |
| --- | --- |
| `index.html`, `styles.css`, `app.js` | La app |
| `sw.js`, `manifest.json`, `icons/` | Instalación en el móvil y modo sin conexión |
| `apps-script/Code.gs` | Backend que se pega en la hoja de Google |

Al cambiar archivos de la app, sube `VERSION` en `sw.js` para que el móvil se actualice.
