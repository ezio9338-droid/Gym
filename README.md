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
4. En la línea `const CLAVE = 'CAMBIA_ESTA_CLAVE';` pon una contraseña larga que solo sepas tú. **No la subas nunca al repositorio.**
5. Guarda (icono del disquete).
6. **Implementar › Nueva implementación** › tipo **Aplicación web**:
   - Ejecutar como: **Yo**
   - Quién tiene acceso: **Cualquier usuario**
7. Autoriza los permisos (en «Google no ha verificado esta aplicación», pulsa Configuración avanzada › Ir a… — es tu propio script).
8. Copia la **URL de la aplicación web** (termina en `/exec`).

> Si más adelante cambias el script: **Implementar › Gestionar implementaciones › editar › Versión: nueva versión**. Así la URL no cambia.

### 2. GitHub Pages
Repositorio › **Settings › Pages** › Source: *Deploy from a branch* › Branch: `main` / `(root)` › Save.
En un minuto estará en `https://<usuario>.github.io/Gym/`.

### 3. El móvil
1. Abre la URL de Pages en Safari (iPhone) o Chrome (Android).
2. **Ajustes** de la app: pega la URL del Apps Script y tu clave, y pulsa **Guardar y sincronizar**.
3. Instálala: Safari › Compartir › **Añadir a pantalla de inicio** (en Android, menú › *Instalar app*).

La hoja creará sola las pestañas `Series`, `Cardio` y `Config`.

## Uso
- **Hoy:** te propone el día siguiente de la rotación (Pierna 1 → Push → Pull → Pierna 2); puedes elegir otro.
- **Ejercicio:** muestra lo que hiciste la última vez, sugiere subir peso si completaste todo y lanza el descanso al guardar cada serie.
- **Superseries:** un ejercicio con descanso 0 te lleva directo al siguiente y vuelve después del descanso.
- **Rutinas:** edita días, ejercicios, series, repeticiones, descansos y notas de técnica. Se guardan también en la hoja.
- **Historial:** calendario de las últimas 12 semanas, gráfica de progreso por ejercicio y sesiones recientes.

## Archivos
| Archivo | Qué es |
| --- | --- |
| `index.html`, `styles.css`, `app.js` | La app |
| `sw.js`, `manifest.json`, `icons/` | Instalación en el móvil y modo sin conexión |
| `apps-script/Code.gs` | Backend que se pega en la hoja de Google |

Al cambiar archivos de la app, sube `VERSION` en `sw.js` para que el móvil se actualice.
