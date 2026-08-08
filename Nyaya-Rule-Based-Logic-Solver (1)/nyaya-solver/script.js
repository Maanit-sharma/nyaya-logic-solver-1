/* ============================================================
   NYĀYA RULE-BASED LOGIC SOLVER
   Implements:
   - Pañca Avayava (Five-Membered Syllogism) construction
   - Trairūpya (Three Characteristics of valid Hetu) rule engine
   - Hetvābhāsa (fallacy) classification
   Pure client-side JS. No login. No database. No external calls.
   ============================================================ */

const state = {
  pd: null,   // Paksha-dharmata   : Hetu exists in Paksha?      yes/no
  ss: null,   // Sapaksha-sattva   : Hetu exists in Sapaksha?    yes/no
  vv: null    // Vipaksha-vyavritti: Hetu absent from Vipaksha?  yes/no
};

// ---- Toggle button wiring ----
document.querySelectorAll(".toggle-group").forEach(group => {
  const key = group.dataset.key;
  group.querySelectorAll(".toggle-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const val = btn.dataset.val;
      state[key] = val;
      group.querySelectorAll(".toggle-btn").forEach(b => {
        b.classList.remove("active-yes", "active-no");
      });
      btn.classList.add(val === "yes" ? "active-yes" : "active-no");
    });
  });
});

document.getElementById("solveBtn").addEventListener("click", runSolver);

function runSolver() {
  const paksha = valOrDefault("paksha", "the subject");
  const sadhya = valOrDefault("sadhya", "the property in question");
  const hetu = valOrDefault("hetu", "the stated reason");
  const drishtanta = valOrDefault("drishtanta", "a known example");

  if (state.pd === null || state.ss === null || state.vv === null) {
    alert("Please answer all three Trairūpya questions (Yes/No) before running the solver.");
    return;
  }

  const viruddhaFlag = document.getElementById("viruddhaCheck").checked;
  const badhitaFlag = document.getElementById("badhitaCheck").checked;
  const satpratipakshaFlag = document.getElementById("satpratipakshaCheck").checked;

  const verdict = classify({
    pd: state.pd === "yes",
    ss: state.ss === "yes",
    vv: state.vv === "yes",
    viruddhaFlag,
    badhitaFlag,
    satpratipakshaFlag
  });

  renderVerdict(verdict);
  renderRuleBreakdown();
  renderSyllogism({ paksha, sadhya, hetu, drishtanta, verdict });

  document.getElementById("result-card").hidden = false;
  document.getElementById("syllogism-card").hidden = false;
  document.getElementById("result-card").scrollIntoView({ behavior: "smooth", block: "start" });
}

function valOrDefault(id, fallback) {
  const v = document.getElementById(id).value.trim();
  return v.length ? v : fallback;
}

/* ----------------------------------------------------------
   RULE ENGINE
   Priority order mirrors classical Nyāya treatment:
   1. Bādhita        - overridden by direct rule regardless of Trairupya
   2. Asiddha         - Hetu fails to exist in Paksha
   3. Viruddha         - Hetu proves the opposite (flag OR ss=no & vv=no pattern with contradiction)
   4. Satpratipakṣa   - counter-hetu of equal force exists
   5. Savyābhicāra     - Hetu inconclusive (present in both Sapaksha & Vipaksha, or absent from both)
   6. Valid            - all three characteristics satisfied
---------------------------------------------------------- */
function classify({ pd, ss, vv, viruddhaFlag, badhitaFlag, satpratipakshaFlag }) {
  if (badhitaFlag) {
    return {
      status: "invalid",
      fallacy: "Bādhita",
      label: "Non-Inferentially Contradicted Reason",
      explanation: "The Sādhya you are trying to prove is already contradicted by a stronger, independent Pramāṇa (such as direct perception). No amount of inferential support from the Hetu can override this. The inference is void from the outset."
    };
  }

  if (!pd) {
    return {
      status: "invalid",
      fallacy: "Asiddha",
      label: "Unestablished Reason",
      explanation: "Pakṣa-dharmatā fails: the Hetu does not actually exist in the Pakṣa. Since the very first characteristic of a valid Hetu is unmet, the inference cannot proceed."
    };
  }

  if (viruddhaFlag) {
    return {
      status: "invalid",
      fallacy: "Viruddha",
      label: "Contradictory Reason",
      explanation: "The Hetu, instead of establishing the Sādhya, actually proves its opposite. It is found exclusively in Vipakṣa (dissimilar instances) rather than in Sapakṣa, making it a contradictory ground of inference."
    };
  }

  if (satpratipakshaFlag) {
    return {
      status: "invalid",
      fallacy: "Satpratipakṣa",
      label: "Counterbalanced Reason",
      explanation: "An equally strong counter-Hetu exists which proves the opposite conclusion. The two reasons neutralize each other, so neither can establish its Sādhya with certainty."
    };
  }

  if (!ss && !vv) {
    return {
      status: "invalid",
      fallacy: "Savyābhicāra (Anaikāntika)",
      label: "Irregular / Inconclusive Reason",
      explanation: "Sapakṣa-sattva fails and Vipakṣa-vyāvṛtti also fails: the Hetu is not confined to cases where the Sādhya is present, nor properly excluded from cases where it is absent. The connection between Hetu and Sādhya is erratic, so no firm conclusion follows."
    };
  }

  if (!ss && vv) {
    return {
      status: "invalid",
      fallacy: "Savyābhicāra (Anaikāntika)",
      label: "Irregular Reason — no positive concordance",
      explanation: "Sapakṣa-sattva fails: the Hetu is not found to accompany the Sādhya in any known similar instance, so the universal concomitance (Vyāpti) required for inference has not been demonstrated, even though it happens to be absent from dissimilar cases."
    };
  }

  if (ss && !vv) {
    return {
      status: "invalid",
      fallacy: "Savyābhicāra (Anaikāntika)",
      label: "Irregular Reason — present in Vipakṣa",
      explanation: "Vipakṣa-vyāvṛtti fails: the Hetu also occurs in cases where the Sādhya is absent. This means the Hetu could be present without the Sādhya being true, so it cannot conclusively establish the Sādhya in the Pakṣa."
    };
  }

  // pd = true, ss = true, vv = true → all three characteristics satisfied
  return {
    status: "valid",
    fallacy: null,
    label: "Valid Hetu (Su-hetu)",
    explanation: "All three characteristics of the Trairūpya are satisfied: the Hetu exists in the Pakṣa, is found among similar instances (Sapakṣa), and is absent from all dissimilar instances (Vipakṣa). The inference is logically sound according to Nyāya."
  };
}

function renderVerdict(verdict) {
  const box = document.getElementById("verdictBox");
  box.className = "verdict-box " + (verdict.status === "valid" ? "valid" : "invalid");

  if (verdict.status === "valid") {
    box.innerHTML = `✅ VALID INFERENCE — ${verdict.label}
      <span class="fallacy-name">${verdict.explanation}</span>`;
  } else {
    box.innerHTML = `❌ INVALID — Hetvābhāsa detected: ${verdict.fallacy} (${verdict.label})
      <span class="fallacy-name">${verdict.explanation}</span>`;
  }
}

function renderRuleBreakdown() {
  const container = document.getElementById("ruleBreakdown");
  const rows = [
    { text: "1. Pakṣa-dharmatā (Hetu exists in Pakṣa)", val: state.pd },
    { text: "2. Sapakṣa-sattva (Hetu exists in Sapakṣa)", val: state.ss },
    { text: "3. Vipakṣa-vyāvṛtti (Hetu absent from Vipakṣa)", val: state.vv }
  ];

  container.innerHTML = rows.map(r => `
    <div class="rule-line">
      <span>${r.text}</span>
      <span class="badge ${r.val === 'yes' ? 'yes' : 'no'}">${r.val === 'yes' ? 'SATISFIED' : 'FAILED'}</span>
    </div>
  `).join("");
}

function renderSyllogism({ paksha, sadhya, hetu, drishtanta, verdict }) {
  const list = document.getElementById("avayavaList");

  const members = [
    {
      title: "1. Pratijñā (Proposition)",
      text: `${paksha} ${sadhya}.`
    },
    {
      title: "2. Hetu (Reason)",
      text: `Because ${paksha} ${hetu}.`
    },
    {
      title: "3. Udāharaṇa (Universal Example)",
      text: `Wherever there is ${stripHas(hetu)}, there is ${stripHas(sadhya)} — as in ${drishtanta}.`
    },
    {
      title: "4. Upanaya (Application)",
      text: `${paksha} ${hetu}, which is invariably associated with ${stripHas(sadhya)}.`
    },
    {
      title: "5. Nigamana (Conclusion)",
      text: verdict.status === "valid"
        ? `Therefore, ${paksha} ${sadhya}.`
        : `Therefore, ${paksha} ${sadhya} — but this conclusion is NOT logically secured, since the Hetu commits the fallacy of ${verdict.fallacy}.`
    }
  ];

  list.innerHTML = members.map(m => `
    <li>
      <span class="avayava-title">${m.title}</span>
      <span class="avayava-text">${escapeHtml(m.text)}</span>
    </li>
  `).join("");
}

function stripHas(phrase) {
  return phrase.replace(/^has\s+/i, "").replace(/^is\s+/i, "");
}

function escapeHtml(str) {
  const div = document.createElement("div");
  div.textContent = str;
  return div.innerHTML;
}
