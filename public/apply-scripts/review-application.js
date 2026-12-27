(function () {
  const STORAGE_KEY = "westbridge-pending-application";
  const DRAFT_KEY = "ppm-application-draft";
  const review = document.getElementById("application-review");
  const form = document.getElementById("application-form");
  const message = document.getElementById("review-message");
  const continueButton = document.getElementById("review-continue");
  const backLink = document.getElementById("review-back-to-application");
  const params = new URLSearchParams(window.location.search);
  const language = params.get("lang") === "es" || localStorage.getItem("westbridge-language") === "es" ? "es" : "en";

  const text = {
    en: {
      missing: "We couldn't find a saved application to review. Return to the application form and try again.",
      missingLink: "Return to application",
      notProvided: "Not provided",
      noInformation: "No information provided",
      yes: "Yes",
      no: "No",
      edit: "Edit this section",
      editShort: "Edit",
      continue: "Submit application and continue to payment instructions",
      values: {},
      labels: {
        property: "Property applying for", "application-date": "Date of application", "move-date": "Desired move-in date", "lease-term": "Lease duration",
        name: "Full legal name", email: "Email address", phone: "Mobile number", dob: "Date of birth", "residency-status": "Citizenship/residency status",
        "current-address": "Current address (with dates of residency)", "previous-address": "Previous address", employer: "Current employer", "monthly-income": "Monthly gross income", "other-income-source": "Other sources of income", "lease-term-other": "Other lease duration", "residency-status-other": "Other citizenship/residency status", "other-income-source-other": "Other source of income", "number-applicants-other": "Other number of applicants", "number-occupants-other": "Other number of occupants",
        "credit-score": "Credit score", evicted: "Have you ever been evicted?", "eviction-explanation": "Eviction details", convicted: "Have you ever been convicted of a crime?", "convicted-explanation": "Conviction details",
        "reason-moving": "Reason for moving", "number-applicants": "Number of applicants or adults", "applicant-names": "Names of applicants", "number-occupants": "Number of occupants", pets: "Pet information, type and breed",
        "vehicle-information": "Vehicle information, make, model, color and plate number", references: "References", "emergency-contact-full": "Emergency contact, full name, relationship and phone"
      },
      groups: [["Property information", ["property", "application-date", "move-date", "lease-term", "lease-term-other"]], ["Applicant information", ["name", "email", "phone", "dob", "residency-status", "residency-status-other"]], ["Residency history", ["current-address", "previous-address"]], ["Employment and income", ["employer", "monthly-income", "other-income-source", "other-income-source-other"]], ["Financial and background", ["credit-score", "evicted", "eviction-explanation", "convicted", "convicted-explanation"]], ["Additional information", ["reason-moving", "number-applicants", "number-applicants-other", "applicant-names", "number-occupants", "number-occupants-other", "pets", "vehicle-information", "references"]], ["Emergency contact", ["emergency-contact-full"]]]
    },
    es: {
      missing: "No encontramos una solicitud guardada para revisar. Vuelva al formulario y inténtelo de nuevo.",
      missingLink: "Volver a la solicitud",
      notProvided: "No proporcionado",
      noInformation: "No se proporcionó información",
      yes: "Sí",
      no: "No",
      edit: "Editar esta sección",
      editShort: "Editar",
      continue: "Enviar solicitud y continuar a las instrucciones de pago",
      values: {
        "Month to month": "Mes a mes", "6 months": "6 meses", "12 months (1 year)": "12 meses (1 año)", "18 months": "18 meses", "24 months (2 years)": "24 meses (2 años)",
        "Other - please specify": "Otro — especifique", "US Citizen": "Ciudadano estadounidense", "Permanent Resident (Green Card Holder)": "Residente permanente (titular de tarjeta verde)",
        "Non-Citizen / Temporary Resident (Visa Holder)": "No ciudadano / residente temporal (titular de visa)", Other: "Otro", None: "Ninguno", Alimony: "Pensión alimenticia", "Child support": "Manutención de menores",
        "Disability benefits": "Beneficios por discapacidad", "Retirement income": "Ingreso de jubilación", "Previous landlord": "Arrendador anterior", Employer: "Empleador", "Personal reference": "Referencia personal", "Family member": "Familiar", "Co-worker": "Compañero de trabajo"
      },
      labels: {
        property: "Propiedad solicitada", "application-date": "Fecha de solicitud", "move-date": "Fecha deseada de mudanza", "lease-term": "Duración del contrato",
        name: "Nombre legal completo", email: "Correo electrónico", phone: "Número de móvil", dob: "Fecha de nacimiento", "residency-status": "Ciudadanía/estatus de residencia",
        "current-address": "Dirección actual (con fechas de residencia)", "previous-address": "Dirección anterior", employer: "Empleador actual", "monthly-income": "Ingreso bruto mensual", "other-income-source": "Otras fuentes de ingreso", "lease-term-other": "Otra duración del arrendamiento", "residency-status-other": "Otra ciudadanía/estatus de residencia", "other-income-source-other": "Otra fuente de ingreso", "number-applicants-other": "Otro número de solicitantes", "number-occupants-other": "Otro número de ocupantes",
        "credit-score": "Puntaje de crédito", evicted: "¿Alguna vez ha sido desalojado?", "eviction-explanation": "Detalles del desalojo", convicted: "¿Alguna vez ha sido condenado por un delito?", "convicted-explanation": "Detalles de la condena",
        "reason-moving": "Motivo de la mudanza", "number-applicants": "Número de solicitantes o adultos", "applicant-names": "Nombres de los solicitantes", "number-occupants": "Número de ocupantes", pets: "Información de mascotas, tipo y raza",
        "vehicle-information": "Información del vehículo, marca, modelo, color y matrícula", references: "Referencias", "emergency-contact-full": "Contacto de emergencia, nombre completo, relación y teléfono"
      },
      groups: [["Información de la propiedad", ["property", "application-date", "move-date", "lease-term", "lease-term-other"]], ["Información del solicitante", ["name", "email", "phone", "dob", "residency-status", "residency-status-other"]], ["Historial de residencia", ["current-address", "previous-address"]], ["Empleo e ingresos", ["employer", "monthly-income", "other-income-source", "other-income-source-other"]], ["Información financiera y antecedentes", ["credit-score", "evicted", "eviction-explanation", "convicted", "convicted-explanation"]], ["Información adicional", ["reason-moving", "number-applicants", "number-applicants-other", "applicant-names", "number-occupants", "number-occupants-other", "pets", "vehicle-information", "references"]], ["Contacto de emergencia", ["emergency-contact-full"]]]
    }
  }[language];

  document.documentElement.lang = language;
  backLink.href = `apply.html?lang=${language}`;

  function showMissingApplication() {
    const intro = document.querySelector(".review-intro");
    if (intro) {
      intro.hidden = true;
    }
    message.hidden = false;
    message.textContent = text.missing;
    const returnLink = document.createElement("a");
    returnLink.href = backLink.href;
    returnLink.textContent = ` ${text.missingLink}`;
    message.append(returnLink);
    review.hidden = true;
    form.hidden = true;
  }

  let saved;
  try {
    saved = JSON.parse(
      sessionStorage.getItem(STORAGE_KEY) || localStorage.getItem(STORAGE_KEY) || "null"
    );
  } catch (error) {
    console.warn("Could not read the application review data:", error);
  }

  if (!saved?.data || !form || !review) {
    showMissingApplication();
    return;
  }

  const data = saved.data;
  const hiddenFields = { ...data };
  hiddenFields["selected-language"] = language;
  hiddenFields["application-id"] = "";
  hiddenFields.application_id = "";
  hiddenFields.support_email = data.support_email || "privatepropertyg@gmail.com";
  hiddenFields._subject = data._subject || "New Rental Application - Westbridge Properties";

  Object.entries(hiddenFields).forEach(([name, value]) => {
    const input = document.createElement("input");
    input.type = "hidden";
    input.name = name;
    input.value = String(value ?? "");
    form.prepend(input);
  });

  const sectionTargets = ["property-information", "applicant-information", "residency-history", "employment-income", "financial-background", "additional-information", "emergency-contact"];
  text.groups.forEach(([heading, keys], index) => {
    const section = document.createElement("section");
    section.className = "application-review-section";
    const sectionHeader = document.createElement("div");
    sectionHeader.className = "application-review-section__header";
    const title = document.createElement("h2");
    title.textContent = heading;
    const editButton = document.createElement("a");
    editButton.className = "review-edit-button";
    editButton.href = `${backLink.href}&editing=1#${sectionTargets[index]}`;
    editButton.setAttribute("aria-label", text.edit);
    editButton.title = text.edit;
    editButton.innerHTML = `
      <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" focusable="false">
        <path d="M13 5H5a2 2 0 0 0-2 2v12a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
        <path d="m16.5 3.5 4 4M10 14l7.8-7.8a2.1 2.1 0 0 1 3 3L13 17l-4 1 1-4Z" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/>
      </svg><span>${text.editShort}</span>`;
    editButton.addEventListener("click", () => {
      try {
        localStorage.setItem(DRAFT_KEY, JSON.stringify({ savedAt: Date.now(), data }));
      } catch (error) {
        console.warn("Could not restore the application draft for editing:", error);
      }
    });
    sectionHeader.append(title, editButton);
    section.append(sectionHeader);
    const list = document.createElement("dl");
    let providedCount = 0;
    keys.forEach((key) => {
      const answer = data[key];
      if (answer === undefined || answer === null || String(answer).trim() === "") {
        return;
      }

      providedCount += 1;
      const row = document.createElement("div");
      row.className = "application-review-row";
      const label = document.createElement("dt");
      label.textContent = text.labels[key];
      const value = document.createElement("dd");
      value.textContent = answer === "Yes" ? text.yes : answer === "No" ? text.no : text.values[answer] || String(answer || text.notProvided);
      row.append(label, value);
      list.append(row);
    });
    if (!providedCount) {
      const row = document.createElement("div");
      row.className = "application-review-row application-review-row--empty";
      const value = document.createElement("dd");
      value.textContent = text.noInformation;
      row.append(value);
      list.append(row);
    }
    section.append(list);
    review.append(section);
  });

  continueButton.textContent = text.continue;
  continueButton.disabled = false;

  window.addEventListener("ppm-language-changed", (event) => {
    const nextLanguage = event.detail?.language;
    if (!nextLanguage || nextLanguage === language) {
      return;
    }

    const url = new URL(window.location.href);
    if (nextLanguage === "en") {
      url.searchParams.delete("lang");
    } else {
      url.searchParams.set("lang", nextLanguage);
    }
    window.location.replace(url.toString());
  });
})();
