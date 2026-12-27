<div align="center"><a href="README.md">English</a><span> · </span><a href="README.fr.md">Français</a><span> · </span><a href="README.de.md">Deutsch</a><span> · </span><strong>Español</strong><span> · </span><a href="README.pt-BR.md">Português (Brasil)</a><span> · </span><a href="README.it.md">Italiano</a><span> · </span><a href="README.ja.md">日本語</a><span> · </span><a href="README.zh-CN.md">简体中文</a><span> · </span><a href="README.ar.md">العربية</a><span> · </span><a href="README.tr.md">Türkçe</a><span> · </span><a href="README.vi.md">Tiếng Việt</a><span> · </span><a href="README.ru.md">Русский</a><span> · </span><a href="README.uk.md">Українська</a></div>
<br />

<p align="center"><a href="https://yogurt.so?utm_source=github&utm_medium=readme&utm_campaign=gogurt"><picture><source media="(prefers-color-scheme: dark)" srcset="docs/assets/readme-banner-app-dark.webp"><img src="docs/assets/readme-banner-app-light.webp" width="880" alt="GoGurt. Notas de reuniones con IA y sin bots. La aplicación muestra una reunión para planificar un lanzamiento con el panel Preguntar abierto."></picture></a></p>

<div align="center"><strong>GoGurt</strong></div>
<div align="center">a yogurt fork</div>
<br />
<div align="center">
<a href="https://yogurt.so?utm_source=github&utm_medium=readme&utm_campaign=gogurt">Sitio web</a>
<span> · </span>
<a href="https://github.com/jxnvst/gogurt">GitHub</a>
</div>

<div align="center"><sub><i>Traducción del <a href="README.md">README en inglés</a>. Si hay diferencias, la versión en inglés es la vigente.</i></sub></div>

## Introducción

GoGurt graba el audio del micrófono y de la llamada, y después transcribe y resume la conversación en tu Mac o en tu equipo con Windows o Linux. Identifica por su nombre a quienes hablan en Zoom, Teams y Meet y responde a preguntas sobre varias reuniones citando las fuentes.

## Por qué creamos GoGurt

Nuestras conversaciones deberían quedar entre nosotros. Para tomar buenas notas no debería hacer falta una cuenta ni recurrir a servidores de terceros. Por eso creamos GoGurt para grabar, transcribir y resumir en tu equipo. Solo se conecta a internet para descargar modelos y buscar actualizaciones.

## Conoce GoGurt

https://github.com/user-attachments/assets/0d5ea4bd-7c03-4f00-9da4-a591dcf5c482

## Descarga

GoGurt es gratis para [Mac](https://github.com/jxnvst/gogurt/releases/latest/download/GoGurt-mac-arm64.dmg), [Windows](https://github.com/jxnvst/gogurt/releases/latest/download/GoGurt-windows-x64.exe) y [Linux](https://github.com/jxnvst/gogurt/releases/latest/download/GoGurt-linux-x86_64-setup.AppImage).


## Qué hace GoGurt

- **Transcripción en directo.** GoGurt graba las llamadas y transcribe lo que se dice mientras hablas.
- **Resúmenes de reuniones.** GoGurt resume la conversación e incorpora las notas que añadas.
- **Privacidad por defecto.** El audio y las transcripciones se quedan en tu equipo, donde también se ejecuta la IA.
- **Gratis y de código abierto.** Puedes usar GoGurt sin crear una cuenta.
- **Quién dijo qué.** GoGurt identifica por su nombre a quienes hablan en Zoom, Teams y Meet, tanto en Mac como en Windows y Linux.
- **Idiomas.** Para reuniones en un solo idioma, elige uno de los 99 disponibles o selecciona Automático para que GoGurt siga a cada lado de la llamada en su propio idioma, incluso si alguien cambia de idioma durante la reunión.
- **Recordatorios de grabación.** GoGurt te ofrece grabar cuando empieza una llamada compatible.
- **Respuestas con fuentes.** GoGurt responde a preguntas sobre varias reuniones e incluye un enlace a la fuente.
- **Carpetas y búsqueda.** Puedes buscar reuniones por carpeta, título, notas o transcripción.
- **Copia y exportación.** Puedes copiar las notas o la transcripción, o guardar ambas en Markdown.
- **Servidor MCP local.** Si lo activas, las aplicaciones de tu equipo pueden leer tus notas, transcripciones, audios guardados y los datos del calendario de cada reunión (nombres y correos electrónicos de los asistentes).
- **Fin automático de la grabación.** Por defecto, GoGurt deja de grabar cuando detecta que ha terminado la llamada. Si inicias la grabación con Nueva nota, te pregunta antes de detenerla porque puede que estés grabando algo distinto de una llamada.

## Ver la demo

https://github.com/user-attachments/assets/da16b894-beb1-491a-89e1-fd10666dc9b8

## Cómo funciona

1. **Graba.** Empieza a grabar el audio del micrófono y de la llamada y añade tus propias notas si quieres.
2. **Transcribe.** GoGurt usa whisper.cpp y, en los Mac compatibles, Apple SpeechAnalyzer.
3. **Resume y pregunta.** Un modelo de pesos abiertos se ejecuta en tu equipo con llama.cpp.

Los datos de las reuniones se quedan en tu equipo y GoGurt se conecta a internet para descargar modelos y buscar actualizaciones.

<details><summary>Dónde se guardan tus reuniones, grabaciones, ajustes y modelos</summary>

- En Mac se guardan en `~/Library/Application Support/GoGurt`.
- En Windows se guardan en `%APPDATA%\GoGurt`.
- En Linux se guardan en `~/.config/GoGurt` o, si has definido esa variable, en `$XDG_CONFIG_HOME/GoGurt`.

</details>

## Preguntas frecuentes

<details><summary><strong>¿Qué equipo necesito?</strong></summary>

<br>

> Un Mac con chip de Apple y macOS 14.4 o posterior, un PC de 64 bits con Windows 10 (versión 2004) o posterior, o un equipo Linux de 64 bits con Ubuntu 22.04 o posterior. En todos los casos hacen falta al menos 8 GB de memoria. Si tu equipo es demasiado lento para transcribir en directo, GoGurt transcribe cada reunión en cuanto termina. En Windows y Linux puedes conectar tu calendario mediante un enlace privado.

</details>

<details><summary><strong>¿GoGurt se une a mis reuniones?</strong></summary>

<br>

> No. GoGurt graba el micrófono y el sonido que se reproduce en tu equipo. Como no entra ningún bot en la llamada, avisa a los demás participantes de que estás grabando.

</details>

<details><summary><strong>¿Se guardan las grabaciones?</strong></summary>

<br>

> El audio se guarda por defecto y puedes desactivar esta opción en Ajustes para las próximas reuniones.

</details>

<details><summary><strong>¿GoGurt es gratis?</strong></summary>

<br>

> Sí. GoGurt es gratis y de código abierto, con licencia MIT. No necesitas una cuenta.

</details>

<details><summary><strong>¿GoGurt funciona sin conexión?</strong></summary>

<br>

> Sí. Solo tienes que descargar los modelos de IA una vez para que GoGurt transcriba las reuniones y genere los resúmenes en tu equipo.

</details>

<details><summary><strong>¿GoGurt usa mis reuniones para entrenar su IA? ¿Alguien de GoGurt puede leerlas?</strong></summary>

<br>

> No. Tus grabaciones, transcripciones y notas se quedan en tu equipo y GoGurt no tiene ningún servidor que las reciba, así que nadie de GoGurt puede leerlas. Los modelos de IA se ejecutan en tu equipo y no aprenden de tus reuniones. GoGurt solo se conecta a internet para descargar sus modelos, buscar actualizaciones y consultar tu calendario si añades un enlace.

</details>

<details><summary><strong>¿Es seguro usar GoGurt para reuniones confidenciales?</strong></summary>

<br>

> GoGurt lo guarda todo en tu equipo: el audio, las transcripciones y las notas nunca se suben a internet, y tanto la transcripción como los resúmenes se generan sin conexión. Por eso es una buena opción para llamadas con clientes, sesiones de terapia, asuntos jurídicos y reuniones de consejos de administración en las que el audio no puede enviarse a un servicio en la nube. También puedes desactivar el guardado de audio en **Ajustes** y, como GoGurt es de código abierto, cualquiera puede comprobar cómo funciona. Sigue las normas que te correspondan para obtener el consentimiento de los participantes antes de grabar.

</details>

<details><summary><strong>¿Cuánta memoria necesito?</strong></summary>

<br>

> Al menos 8 GB. Durante la configuración, GoGurt comprueba las características de tu equipo y elige los mejores modelos de transcripción y de notas que puede ejecutar con fluidez. Con 16 GB o más, GoGurt suele poder usar un modelo más grande que redacta mejores notas.

</details>

<details><summary><strong>¿Puedo generar notas a partir de una grabación que ya tengo?</strong></summary>

<br>

> Sí. Usa **Subir un archivo** para añadir una grabación en MP3, M4A o WAV. GoGurt la transcribe en tu equipo y redacta las notas igual que en una reunión en directo.

</details>

<details><summary><strong>¿Puedo hacer preguntas sobre todas mis reuniones a la vez?</strong></summary>

<br>

> Sí. Con **Preguntar** puedes consultar una reunión, una carpeta o todas tus reuniones a la vez, por ejemplo: «¿Qué decidimos sobre los precios?». Las respuestas indican de qué reuniones procede la información y todo se procesa en tu equipo.

</details>

<details><summary><strong>¿Qué precisión tiene frente a la transcripción en la nube?</strong></summary>

<br>

> GoGurt usa Parakeet de NVIDIA para el inglés y otros 24 idiomas europeos, y Whisper para los demás, con una precisión similar a la de la transcripción en la nube. Los equipos demasiado lentos para ejecutar Parakeet usan un modelo de Whisper más pequeño que comete más errores, sobre todo en idiomas distintos del inglés. Puedes añadir nombres y palabras a un vocabulario personalizado para que se escriban correctamente.

</details>

<details><summary><strong>¿Cuántos datos se descargan durante la configuración?</strong></summary>

<br>

> Depende de tu equipo. GoGurt configura primero la transcripción y después descarga los modelos de notas que ha seleccionado para tu equipo. Puedes grabar en cuanto termina la configuración y, una vez descargado el modelo de notas, puedes generar notas y hacer preguntas sin conexión.

</details>

<details><summary><strong>¿Cómo conecto mi asistente de IA?</strong></summary>

<br>

> En **Ajustes → Apps de IA**, activa el acceso, copia el comando del programa auxiliar y añádelo como servidor MCP local en la aplicación de tu asistente. El acceso está desactivado por defecto. La aplicación puede leer tus reuniones (incluidos los datos del calendario, como el evento y los nombres y correos electrónicos de los asistentes), tus notas y tus transcripciones, pero no puede modificarlas. Puede enviar lo que lea a su propio modelo en línea. Desactiva el acceso en GoGurt para impedir que siga leyendo.

</details>

<details><summary><strong>¿Pueden otras aplicaciones leer mis notas mediante MCP?</strong></summary>

<br>

> El acceso está desactivado hasta que lo habilites en **Ajustes → Apps de IA**. Las aplicaciones tienen acceso de solo lectura a tus reuniones (con el evento del calendario y los nombres y correos electrónicos de los asistentes), notas y transcripciones. Mac y Linux usan un socket en tu carpeta de perfil con permisos `0600`, de modo que solo tu cuenta de usuario puede abrirlo. Windows usa una canalización con nombre y, cada vez que se inicia GoGurt, genera un nombre aleatorio nuevo que se guarda únicamente en tu carpeta de perfil. No hay un token por aplicación, así que cualquier aplicación que se ejecute con tu cuenta puede leer los datos mientras el acceso esté activo. En Ajustes, cada aplicación conectada aparece con el nombre que ella misma proporciona.

</details>

<details><summary><strong>¿Qué modelos de IA usa GoGurt?</strong></summary>

<br>

> Para transcribir, GoGurt usa Parakeet TDT 0.6B v3 (NVIDIA, CC BY 4.0) en los 25 idiomas que admite y Whisper en los demás, ambos mediante whisper.cpp (la versión de Whisper es large-v3-turbo o un modelo más pequeño, según tu equipo). En los Mac compatibles, Apple SpeechAnalyzer muestra el texto en directo mientras Parakeet o Whisper genera la transcripción que se guarda. Al terminar la reunión, GoGurt distingue por la voz a quienes hablaban al otro lado de la llamada con TitaNet Large (NVIDIA, CC BY 4.0), mediante sherpa-onnx y ONNX Runtime. Para los resúmenes y las respuestas, GoGurt elige un modelo de pesos abiertos de las familias Gemma 4, gpt-oss o Qwen3 según tu hardware y lo ejecuta en tu equipo con llama.cpp. La aplicación usa Electron y no requiere una cuenta.

</details>

<details><summary><strong>¿Qué idiomas admite GoGurt?</strong></summary>

<br>

> **Idioma hablado** está configurado por defecto solo para inglés. Para usar otros idiomas, selecciona **Otro idioma** en **Ajustes → Grabación y notas → Idioma** o en el menú **Inglés** que aparece debajo de una nota antes de grabar o durante la grabación. La opción inicial es **Automático**, que detecta el idioma por ti, aunque si todas tus reuniones son en el mismo idioma puedes elegirlo en la lista de 99. Al elegir un idioma, GoGurt lo usa sin intentar detectarlo y así evita transcribir frases en otro idioma por un error de detección.
>
> En modo Automático, cada lado de la llamada puede hablar en su propio idioma y GoGurt sigue la conversación aunque alguien cambie de idioma a mitad de la reunión. Los resúmenes se redactan en el idioma principal de la reunión o en el que elijas en **Ajustes → Idioma del resumen**. Las respuestas de Preguntar se dan en el idioma de tu pregunta. En Ajustes también puedes elegir entre 32 idiomas para la aplicación.

</details>

<details><summary><strong>¿Con qué aplicaciones de llamadas funciona GoGurt?</strong></summary>

<br>

> Puedes grabar llamadas en cualquier aplicación porque GoGurt captura el micrófono y el audio del sistema. GoGurt detecta las llamadas de Zoom, Teams y Meet. En Mac, si concedes el permiso de accesibilidad, GoGurt también puede leer los nombres cuando la aplicación de llamadas muestra quién está hablando.

</details>

<details><summary><strong>¿Cómo sabe GoGurt que ha empezado una llamada?</strong></summary>

<br>

> Comprueba qué aplicaciones están usando tu micrófono. Si la llamada es en el navegador, también comprueba el título de la pestaña o si a esa hora hay algún evento en el calendario con un enlace de llamada. Cuando detecta la llamada, te ofrece grabarla y solo empieza a grabar si tú lo decides.

</details>

<details><summary><strong>¿Cómo conecto mi calendario?</strong></summary>

<br>

> En Mac, permite el acceso a Calendario desde Ajustes. GoGurt lee los calendarios que ya tienes en tu equipo y te deja elegir cuáles mostrar. No necesitas iniciar sesión en una cuenta de calendario desde GoGurt.

</details>

## Soporte

- [Ayuda](docs/README.md)
- [Discord](https://yogurt.so/discord)
- [Informar de un error](https://github.com/jxnvst/gogurt/issues)

## Desarrollo

- [Compilar y ejecutar en local](docs/building.md)
- [Cómo contribuir](CONTRIBUTING.md)

---

Creado por [Frigade](https://frigade.com?utm_source=github&utm_medium=readme&utm_campaign=gogurt), con [licencia MIT](LICENSE).