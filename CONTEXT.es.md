# CONTEXT — Nexova Solutions

> Fuente única de verdad del dominio para este monorepo. Toda app, servicio, agente o prompt debe usar estos nombres, reglas y restricciones.
> Fuentes: `BRIEFING.md` y los anexos de Nexova (`service-lines`, `pricing-model`, `hiring-process-sla`, `objection-handling`) del syllabus de 4Geeks.
> Los nombres de entidades y campos son una **propuesta de modelado** derivada del briefing (el briefing no define esquemas); se ajustarán en cada milestone.

---

## 1. Resumen de la empresa

| Campo | Valor |
|---|---|
| Nombre | Nexova Solutions |
| Sector | Consultoría de RR. HH. y selección de talento (B2B) |
| Fundación | 2011 |
| Sedes | Valencia, España (HQ) · Miami, Florida (expansión) |
| Empleados | 120 |
| Facturación | ~8 M USD/año |
| Clientes | Medianas empresas de tecnología, retail y servicios financieros |
| CEO | Laura Mendoza |
| Idiomas de trabajo | Español (base) e inglés |

**Problema central:** la empresa opera a escala con procesos manuales y herramientas desconectadas; los datos de dirección llegan con una semana de retraso.

---

## 2. Líneas de servicio

Cada línea se contrata de forma independiente; un cliente puede contratar una, dos o las tres.

| ID | Línea | Descripción | Datos clave |
|---|---|---|---|
| `headhunting` | Headhunting ejecutivo y de mandos medios | Búsqueda directa, evaluación por competencias, verificación de referencias | Entrega de terna en 5–8 semanas según tipo |
| `support_outsourcing` | Outsourcing de soporte al cliente | Agentes de Nexova que trabajan bajo la marca del cliente, con supervisión de calidad y reporting mensual de SLAs | Equipo mínimo: 5 agentes |
| `training` | Formación corporativa | Habilidades blandas y liderazgo; presencial, virtual o híbrida; diagnóstico, sesiones en vivo y certificado | Programas de 4, 8 o 12 semanas |

---

## 3. Reglas de negocio

### 3.1 Tarifas

**Headhunting**
- Fee: **22 %** del salario anual bruto del puesto cubierto.
- Facturación en tres hitos: **30 %** al iniciar la búsqueda · **30 %** al presentar la terna final · **40 %** en la contratación.
- Garantía: reemplazo gratuito si el candidato sale antes de **6 meses** por causas atribuibles al proceso.
- Descuentos sobre el 22 %: solo con aprobación de **Marcos Ibáñez** (Ventas).
- El esquema 30/30/40 no es negociable para clientes nuevos; solo clientes con **> 2 años** de relación pueden pedir otro esquema, con aprobación de Finanzas.
- Si ningún candidato de la terna es aceptable y el cliente da feedback específico, hay **una ronda adicional sin coste**.

**Outsourcing de soporte**
- **1.800–2.400 USD** por agente y mes, según especialización e idioma.
- Contrato mínimo de **6 meses**; la cancelación anticipada penaliza con **1 mes** de tarifa.
- Reclutamiento y rotación de agentes incluidos en la tarifa.

**Formación** (grupos de hasta 15 personas)
- 4 semanas: desde **3.500 USD** · 8 semanas: desde **6.200 USD** · 12 semanas: desde **8.900 USD**.
- Más de 15 personas: cotización personalizada (no hay tarifa publicada).

### 3.2 SLA del proceso de selección

| `search_type` | Perfil | Plazo medio de terna | Tamaño de terna |
|---|---|---|---|
| `executive` | C-level, VP | 8 semanas | 3 |
| `managerial` | Director, gerente | 6 semanas | 3–4 |
| `technical_specialist` | Especialista técnico | 5 semanas | 3 |

- Son **promedios, no garantías contractuales**, salvo que el contrato diga lo contrario.
- **Regla de escalado:** si a las **4 semanas** de una búsqueda `executive` no se ha presentado al menos un candidato calificado, el consultor escala a **Javier Almeida** y notifica proactivamente al cliente con un plan de acción.
- Sin plazo garantizado para búsquedas con restricciones geográficas muy fuertes.

### 3.3 SLA de soporte externalizado
- SLA comprometido de resolución: **24 h**. Situación actual: **48 h** de media.
- Objetivo del chatbot de primera línea: resolver **≥ 40 %** de las consultas sin intervención humana.

### 3.4 Conflictos de interés
- No se aceptan búsquedas simultáneas para dos empresas en conflicto directo en el mismo proceso.
- Haber trabajado con competidores en el pasado se comunica con transparencia, nunca se oculta.

---

## 4. Departamentos, responsables y KPIs actuales

| Departamento | Responsable | Equipo | Situación actual (baseline) |
|---|---|---|---|
| Operaciones de Selección | Javier Almeida | 40 consultores | 30–80 CVs leídos a mano por proceso; sin estado en tiempo real; matching por intuición |
| Formación Corporativa | Elena Vargas | 12 | Catálogo en PDF trimestral; inscripciones por Google Form; asistencia en Excel |
| Atención al Cliente (outsourcing) | Roberto Díaz | 30 agentes | Resolución media de 48 h vs SLA de 24 h; conocimiento en un Word compartido |
| Ventas y Desarrollo de Negocio | Marcos Ibáñez* | 18 (6 AM + 12 SDR) | Solo el 40 % actualiza HubSpot; prospección manual en LinkedIn |
| Marketing y Comunicación | Carmen Ruiz | Pequeño | Web de 2019 lenta y no accesible; sin medición de conversión |
| Recursos Humanos (interno) | Patricia Solís | 4 | Vacaciones y consultas por email; evaluaciones en Google Forms; sin KPIs |
| Tecnología e Infraestructura | Sergio Molina (CTO) | 6 | Sin telemetría ni logging; despliegues manuales |
| Dirección Ejecutiva | Laura Mendoza (CEO) | — | 4–8 h por manager para el informe semanal en PDF |

\* **Inconsistencia en el briefing:** la sección de organización nombra a **Megan Clarke** como responsable de Ventas, mientras que la sección de departamentos y el anexo de objeciones nombran a **Marcos Ibáñez**. Este repo usa **Marcos Ibáñez**; pendiente de confirmar con el instructor.

---

## 5. Stack actual (sistemas legacy)

| Sistema | Uso | Notas |
|---|---|---|
| ATS propio | Seguimiento de candidatos | Construido a principios de los 2010; fuente principal de candidatos |
| HubSpot | CRM de ventas | Uso inconsistente |
| Zendesk (legacy) | Helpdesk de soporte | |
| Google Workspace | Email, Drive, Forms, Sheets | Tejido conectivo entre todo |
| Hojas de cálculo | Inscripciones, asistencia, RR. HH. | Actúan como sistemas de gestión |

No hay telemetría, logging centralizado ni capa de datos compartida.

---

## 6. Modelo de dominio propuesto

Convención: nombres de entidades y campos en **inglés y `snake_case`**; textos visibles al usuario en español (inglés opcional).

### Selección
- **`client`**: `id`, `name`, `industry` (`tech` | `retail` | `financial_services`), `country`, `relationship_start_date`, `services[]`
- **`job_opening`** (vacante / búsqueda): `id`, `client_id`, `title`, `search_type` (`executive` | `managerial` | `technical_specialist`), `annual_salary_gross`, `currency`, `location`, `required_skills[]`, `nice_to_have_skills[]`, `languages[]` (p. ej. `{ "lang": "en", "level": "C1" }`), `assigned_consultant_id`, `status`, `opened_at`, `shortlist_due_at`, `escalated_at`
- **`candidate`**: `id`, `full_name`, `email`, `phone`, `location`, `current_title`, `years_experience`, `skills[]`, `languages[]`, `cv_file_url`, `cv_text`, `consent_given_at`, `created_at`
- **`application`** (candidato en una vacante): `id`, `job_opening_id`, `candidate_id`, `stage`, `ai_score`, `score_breakdown` (criterio → puntuación + evidencia), `consultant_decision`, `updated_at`
- **`shortlist`** (terna): `id`, `job_opening_id`, `candidate_ids[]`, `presented_at`, `client_feedback`, `accepted` (bool)
- **`placement`**: `id`, `application_id`, `start_date`, `fee_amount`, `guarantee_until` (= `start_date` + 6 meses)

Etapas de `application.stage`: `received` → `screened` → `interview` → `shortlisted` → `offer` → `hired` | `rejected` | `withdrawn`

### Soporte externalizado
- **`ticket`**: `id`, `client_id`, `channel` (`phone` | `email` | `chat`), `subject`, `body`, `status`, `priority`, `sentiment` (`positive` | `neutral` | `negative`), `assigned_agent_id`, `resolved_by` (`human` | `bot`), `created_at`, `resolved_at`, `sla_breached` (bool)
- **`kb_article`**: `id`, `client_id`, `title`, `content`, `tags[]`, `updated_at`

### Formación
- **`training_program`**: `id`, `title`, `topic`, `duration_weeks` (4 | 8 | 12), `modality` (`in_person` | `virtual` | `hybrid`), `base_price_usd`, `max_group_size` (15)
- **`enrollment`**: `id`, `program_id`, `client_id`, `participant_email`, `progress_pct`, `completed_at`, `certificate_url`

### Ventas
- **`deal`**: `id`, `client_id`, `service_line`, `stage`, `owner_id`, `value_usd`, `last_activity_at`, `next_step`

### Personas (interno)
- **`employee`**: `id`, `full_name`, `department`, `office` (`valencia` | `miami`), `start_date`, `manager_id`
- **`leave_request`**: `id`, `employee_id`, `type`, `start_date`, `end_date`, `status`

---

## 7. Restricciones transversales

- **Datos personales:** CVs, candidatos y empleados son datos personales sujetos a **RGPD** (España/UE) y normativa de EE. UU. Minimizar datos en logs, no enviar PII innecesaria a modelos y registrar el consentimiento del candidato.
- **IA explicable en selección:** todo score de candidato debe incluir desglose por criterio y evidencia del CV. Prohibido usar atributos protegidos (edad, género, nacionalidad, foto, estado civil, etc.) como señal.
- **Humano en el bucle:** ningún agente descarta candidatos, envía ternas a clientes ni aplica descuentos sin aprobación humana.
- **Dos países, dos monedas:** importes con campo `currency` (USD / EUR); tarifas publicadas en USD.
- **Multidioma:** español como idioma base; inglés recomendado para la oficina de Miami y los clientes de EE. UU.
- **Zonas horarias:** Europe/Madrid y America/New_York. Almacenar fechas en UTC.

---

## 8. Glosario

| Término | Significado |
|---|---|
| Terna | Shortlist final de 3–4 candidatos presentada al cliente |
| Briefing (de vacante) | Definición inicial del puesto acordada con el cliente |
| Cribado | Screening de CVs |
| SDR | Sales Development Representative (prospección) |
| AM | Account Manager (cuentas existentes) |
| SLA | Nivel de servicio comprometido |
| Garantía de reemplazo | Nueva búsqueda gratuita si el contratado sale antes de 6 meses |
