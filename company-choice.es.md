# Elección de empresa — Nexova Solutions

## Empresa elegida

**Nexova Solutions** — consultora de RR. HH. y selección de talento con sede en Valencia (España) y oficina de expansión en Miami.

## Por qué Nexova

Elegí Nexova porque es la única de las cuatro empresas en la que la IA no es una herramienta de apoyo, sino el núcleo del negocio. Su principal fuente de ingresos (headhunting, facturado al 22% del salario anual del puesto) depende de un proceso casi totalmente manual: cada uno de sus 40 consultores lee entre 30 y 80 CVs por proceso y hace el matching candidato–vacante por intuición. Automatizar ese cribado con un ranking explicable y búsqueda semántica sobre la base de candidatos impacta directamente en la capacidad de la empresa para cumplir sus plazos de 5 a 8 semanas por terna. También me motiva que el problema sea multifuncional: selección, soporte, formación, ventas y RR. HH. internos tienen datos, usuarios y métricas de éxito distintos, lo que obliga a diseñar una plataforma coherente y no herramientas sueltas. Por último, trabajo habitualmente con clientes en España, así que el contexto del mercado y del idioma me resulta cercano y me permite centrarme en la ingeniería.

## Departamentos que más me interesan

**Operaciones de Selección (Javier Almeida).** Es el corazón del negocio y donde más trabajo manual se acumula: cribado de CVs, emails individuales sin plantillas y clientes que llaman para saber el estado de sus procesos porque no existe visibilidad en tiempo real. Aquí conviven scoring, RAG, un portal de candidatos y un agente de comunicación, prácticamente todo el temario del curso en un solo departamento.

**Atención al Cliente externalizada (Roberto Díaz).** Los 30 agentes resuelven en una media de 48 horas cuando el SLA comprometido es de 24, sin base de conocimiento (solo un Word compartido en Drive) y sin visibilidad del backlog. El reto de un chatbot RAG que resuelva el 40% de las consultas, combinado con análisis de sentimiento para detectar clientes a punto de escalar, tiene un objetivo medible muy claro.

**Dirección Ejecutiva (Laura Mendoza)**, como interés secundario: cada responsable de área dedica entre 4 y 8 horas a preparar el informe semanal en PDF. El dashboard unificado y el informe automático de los lunes son la pieza que conecta todo lo demás.

## Reto de IA que más quiero construir

**Pipeline de selección asistido por IA:** scoring y ranking automático de CVs con explicación por criterio, más un sistema RAG sobre la base de candidatos que permita consultas como *"encuentra perfiles con experiencia en ventas B2B y nivel C1 de inglés"*.

## My AI Agent Idea

### Mi idea de Agente de IA: "Agente de cribado y terna"

**Qué haría.** Cuando un consultor abre un nuevo proceso de selección, el agente lee el briefing de la vacante, puntúa y ordena todos los CVs recibidos y los perfiles relevantes de la base histórica de candidatos, y propone una terna (3 o 4 candidatos, según el tipo de búsqueda) con una justificación por criterio. El consultor revisa, ajusta y aprueba. El agente nunca descarta ni contacta candidatos sin validación humana.

**Qué información necesita:**

- El briefing de la vacante: puesto, requisitos obligatorios y deseables, idiomas, ubicación y tipo de búsqueda (ejecutiva, gerencial o técnica especializada).
- Los CVs recibidos para el proceso y la base de datos de candidatos del ATS interno, indexada para búsqueda semántica.
- El historial de procesos anteriores: qué perfiles llegaron a terna, cuáles fueron contratados y el feedback del cliente cuando una terna fue rechazada.
- Las reglas de negocio de Nexova: plazos del SLA por tipo de búsqueda y la regla de escalado (si a las 4 semanas de una búsqueda ejecutiva no hay ningún candidato calificado presentado, se escala a Javier Almeida y se notifica al cliente).

**Qué produciría o desencadenaría:**

- Un ranking de candidatos con puntuación desglosada por criterio y la evidencia del CV que la respalda, para que el score sea explicable y auditable.
- Una propuesta de terna lista para revisión del consultor.
- Borradores de emails a candidatos (avance, entrevista, descarte) usando plantillas.
- Una actualización del estado del proceso, que alimentaría el futuro portal de candidatos y clientes.
- Una alerta automática a Javier Almeida y un borrador de plan de acción para el cliente cuando una búsqueda se acerque al umbral de escalado.

**Límites que tendría en cuenta.** El scoring no usaría atributos protegidos (edad, género, nacionalidad, foto, estado civil) y registraría por qué puntuó cada candidato, porque una decisión de selección debe poder explicarse ante el cliente y ante el propio candidato.