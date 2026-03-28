import React, { useState } from 'react';
import './UniversityHelper.css';

// ─── Static data ─────────────────────────────────────────────────────────────

const DOCUMENT_GROUPS = [
  {
    id: 'personal',
    title: '🪪 Personal Documents',
    items: [
      { id: 'd1', label: 'National Identity Card (NIC) / Passport', note: 'Clear scanned copy, both sides' },
      { id: 'd2', label: 'Birth Certificate', note: 'Certified copy required' },
      { id: 'd3', label: 'Passport-size Photographs', note: 'Recent, white background, 4 copies' },
    ],
  },
  {
    id: 'academic',
    title: '📚 Academic Records',
    items: [
      { id: 'd4', label: 'A/L Results Slip (Original)', note: 'Official results from the Department of Examinations' },
      { id: 'd5', label: 'O/L Certificate', note: 'Certified true copy accepted' },
      { id: 'd6', label: 'School Leaving Certificate', note: 'Signed and stamped by principal' },
      { id: 'd7', label: 'Z-Score / District Rank Document', note: 'Issued by University Grants Commission' },
    ],
  },
  {
    id: 'supporting',
    title: '📋 Supporting Documents',
    items: [
      { id: 'd8', label: 'Character Certificate', note: 'From your principal or a Justice of Peace' },
      { id: 'd9', label: 'Medical Certificate', note: 'From a registered government medical officer' },
      { id: 'd10', label: 'Guarantor Letter / Parent Consent', note: 'If under 18 years of age' },
      { id: 'd11', label: 'Proof of Address', note: 'GN certificate or utility bill (not older than 3 months)' },
    ],
  },
  {
    id: 'financial',
    title: '💰 Financial Documents (if applicable)',
    items: [
      { id: 'd12', label: 'Scholarship Application Form', note: 'Bursary / Mahapola — must be submitted separately' },
      { id: 'd13', label: 'Income Certificate of Parents / Guardian', note: 'Issued by Divisional Secretariat' },
      { id: 'd14', label: 'Bank Statement (last 3 months)', note: 'For fee-levying or private degree programmes' },
    ],
  },
];

const FORM_INSTRUCTIONS = [
  {
    title: 'Read the Guide Carefully',
    body: 'Before filling anything, read the entire application guide booklet provided by your university. Each university may have specific instructions — do not skip this step.',
  },
  {
    title: 'Use Block Capitals (CAPITAL LETTERS)',
    body: 'Write all your personal information — name, address, NIC number — in BLOCK CAPITAL letters as it appears on your NIC or birth certificate.',
  },
  {
    title: 'Fill Personal Details Accurately',
    body: 'Enter your full legal name, date of birth, gender, religion, nationality, and permanent/current address. Double-check NIC/passport numbers digit by digit.',
  },
  {
    title: 'Enter Academic Results Exactly',
    body: 'Write your A/L and O/L subject results exactly as they appear on your results slip. Include the subject code, subject name, and grade. Do not round GPAs.',
  },
  {
    title: 'Select Programme of Study',
    body: 'Indicate your first, second, and third programme preferences (if the form allows). Use the exact programme name and code from the university prospectus.',
  },
  {
    title: 'Affix Photographs Correctly',
    body: 'Paste your passport-size photograph in the marked box. Do not staple — use glue. Write your name and index/NIC number on the back of each photo.',
  },
  {
    title: 'Sign and Date the Declaration',
    body: 'Read the declaration statement and sign your signature (not a name print) in the designated box. Include the date in DD/MM/YYYY format.',
  },
  {
    title: 'Get the Guarantor Signature',
    body: 'If a guarantor or parent signature is required, let an authorised person sign in the presence of the relevant officer. Their NIC number must also be included.',
  },
  {
    title: 'Review Before Sealing',
    body: 'Review every page before submitting. Cross-check: spelling of name, index number, all grades, address, contact number, and signatures are present.',
  },
];

const FORM_TIPS = [
  'Use a black or dark-blue ballpoint pen — no pencils or markers.',
  'Do not use correction fluid (Tipp-Ex). If you make a mistake, obtain a fresh form.',
  'Keep a photocopy of every page of the completed form before submitting.',
  'Attach only certified true copies of documents — never originals (unless stated).',
  'If filling online, save your progress frequently and screenshot the confirmation.',
];

const SUBMIT_TASKS = [
  { id: 's1', label: 'Gather all required documents in original & certified copies' },
  { id: 's2', label: 'Arrange documents in the order listed in the application guide' },
  { id: 's3', label: 'Place documents in a clean A4 envelope or official cover' },
  { id: 's4', label: 'Write your name, index number & programme on the envelope' },
  { id: 's5', label: 'Check submission deadline — submit at least 2 days early' },
  { id: 's6', label: 'Submit to the correct office (Registrar / Faculty office)' },
  { id: 's7', label: 'Collect an acknowledgment receipt after submission' },
  { id: 's8', label: 'Keep a copy of the acknowledgment receipt safely' },
];

const STEPS = [
  { id: 0, icon: '🏫', label: 'Application Overview', sub: 'Process at a glance' },
  { id: 1, icon: '📄', label: 'Prepare Documents', sub: 'Document checklist' },
  { id: 2, icon: '✍️', label: 'Fill the Form', sub: 'Step-by-step guide' },
  { id: 3, icon: '📬', label: 'Submit Application', sub: 'Final submission' },
];

// ─── Component ────────────────────────────────────────────────────────────────

const UniversityHelperBot = () => {
  const [setupDone, setSetupDone] = useState(false);
  const [university, setUniversity] = useState('');
  const [program, setProgram] = useState('');
  const [activeStep, setActiveStep] = useState(0);
  const [checkedDocs, setCheckedDocs] = useState({});
  const [checkedSubmit, setCheckedSubmit] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [completedSteps, setCompletedSteps] = useState([]);

  // Document checklist helpers
  const totalDocs = DOCUMENT_GROUPS.reduce((sum, g) => sum + g.items.length, 0);
  const checkedCount = Object.values(checkedDocs).filter(Boolean).length;

  const toggleDoc = (id) => {
    setCheckedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const toggleSubmit = (id) => {
    setCheckedSubmit((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const submitCheckedCount = Object.values(checkedSubmit).filter(Boolean).length;
  const allSubmitDone = submitCheckedCount === SUBMIT_TASKS.length;

  // Overall progress (steps completed)
  const overallProgress = Math.round(
    ((completedSteps.length + (submitted ? 1 : 0)) / STEPS.length) * 100
  );

  const markStepComplete = (stepId) => {
    if (!completedSteps.includes(stepId)) {
      setCompletedSteps((prev) => [...prev, stepId]);
    }
  };

  const goNext = () => {
    markStepComplete(activeStep);
    setActiveStep((s) => Math.min(s + 1, STEPS.length - 1));
  };

  const goPrev = () => setActiveStep((s) => Math.max(s - 1, 0));

  // ── Setup screen ────────────────────────────────────────────────────────────
  if (!setupDone) {
    return (
      <div className="uh-page">
        <div className="uh-hero">
          <h1>🎓 University Application Helper</h1>
          <p>A step-by-step guide to help you complete your university application</p>
        </div>

        <div className="uh-setup-card">
          <h2>Let's get started</h2>
          <div className="uh-setup-row">
            <div className="uh-field">
              <label>Target University *</label>
              <input
                type="text"
                placeholder="e.g., University of Colombo"
                value={university}
                onChange={(e) => setUniversity(e.target.value)}
              />
            </div>
            <div className="uh-field">
              <label>Programme / Degree *</label>
              <input
                type="text"
                placeholder="e.g., BSc Computer Science"
                value={program}
                onChange={(e) => setProgram(e.target.value)}
              />
            </div>
          </div>
          <button
            className="uh-start-btn"
            onClick={() => setSetupDone(true)}
            disabled={!university.trim() || !program.trim()}
          >
            🚀 Start Application Guide
          </button>
        </div>
      </div>
    );
  }

  // ── Main guided view ─────────────────────────────────────────────────────────
  return (
    <div className="uh-page">
      <div className="uh-hero">
        <h1>🎓 University Application Helper</h1>
        <p>Guided process for your application to <strong>{university}</strong></p>
      </div>

      <div className="uh-main">
        {/* Sidebar */}
        <aside className="uh-sidebar">
          <p className="uh-sidebar-title">Application Guide</p>

          <div className="uh-uni-info">
            <strong>{university}</strong>
            {program}
            <button className="uh-change-btn" onClick={() => setSetupDone(false)}>
              ✏️ Change Details
            </button>
          </div>

          <div className="uh-steps-nav">
            {STEPS.map((step) => (
              <button
                key={step.id}
                className={`uh-step-btn ${activeStep === step.id ? 'active' : ''} ${
                  completedSteps.includes(step.id) ? 'completed' : ''
                }`}
                onClick={() => setActiveStep(step.id)}
              >
                <span className="uh-step-icon">{step.icon}</span>
                <span>
                  <span className="uh-step-label">{step.label}</span>
                  <br />
                  <span className="uh-step-sub">{step.sub}</span>
                </span>
                {completedSteps.includes(step.id) && (
                  <span className="uh-step-check">✅</span>
                )}
              </button>
            ))}
          </div>

          <div className="uh-overall-progress">
            <div className="uh-progress-label">
              <span>Overall Progress</span>
              <span>{overallProgress}%</span>
            </div>
            <div className="uh-progress-track">
              <div className="uh-progress-fill" style={{ width: `${overallProgress}%` }} />
            </div>
          </div>
        </aside>

        {/* Content panel */}
        <div className="uh-content">
          {/* ── STEP 0: Overview ─────────────────────────────────────────── */}
          {activeStep === 0 && (
            <>
              <div className="uh-content-header">
                <h2>📋 Application Overview</h2>
                <p>Understand the full process before you begin</p>
              </div>
              <div className="uh-content-body">
                <div className="uh-alert">
                  <span className="uh-alert-icon">ℹ️</span>
                  <span>
                    This guide walks you through every stage of applying to <strong>{university}</strong> for <strong>{program}</strong>. 
                    Follow each step in order for the best results. Check off items as you complete them.
                  </span>
                </div>

                <div className="uh-overview-cards">
                  {[
                    { icon: '📄', step: 'Step 1', title: 'Prepare Documents', desc: 'Gather & certify all required documents' },
                    { icon: '✍️', step: 'Step 2', title: 'Fill the Form', desc: 'Complete the application form accurately' },
                    { icon: '📬', step: 'Step 3', title: 'Submit', desc: 'Submit before the deadline & get receipt' },
                    { icon: '⏳', step: 'Step 4', title: 'Wait & Track', desc: 'Track your application status' },
                  ].map((c) => (
                    <div key={c.step} className="uh-overview-card">
                      <div className="oc-icon">{c.icon}</div>
                      <h3>{c.title}</h3>
                      <p>{c.desc}</p>
                    </div>
                  ))}
                </div>

                <div className="uh-timeline">
                  <h3>📅 Typical Application Timeline</h3>
                  {[
                    { label: 'Receive Admission Letter / Z-Score Results', detail: 'UGC releases results — confirm your eligibility' },
                    { label: 'Collect Application Form', detail: 'From university Registrar or official website' },
                    { label: 'Prepare All Documents', detail: 'Certified copies, medical certificate, photographs' },
                    { label: 'Fill & Review Application Form', detail: 'Double-check every field, attach documents' },
                    { label: 'Submit Application', detail: 'Hand-deliver or post before the deadline' },
                    { label: 'Attend Registration / Orientation', detail: 'Usually 2–4 weeks after submission deadline' },
                  ].map((item, i) => (
                    <div className="uh-timeline-item" key={i}>
                      <div className="uh-tl-dot">{i + 1}</div>
                      <div className="uh-tl-content">
                        <h4>{item.label}</h4>
                        <p>{item.detail}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <div className="uh-nav-footer">
                <button className="uh-nav-btn next" onClick={goNext}>
                  Next: Prepare Documents →
                </button>
              </div>
            </>
          )}

          {/* ── STEP 1: Documents Checklist ─────────────────────────────── */}
          {activeStep === 1 && (
            <>
              <div className="uh-content-header">
                <h2>📄 Required Documents Checklist</h2>
                <p>Check each item as you prepare and certify it</p>
              </div>
              <div className="uh-content-body">
                <div className="uh-checklist-progress">
                  <span className="uh-cp-text">
                    {checkedCount} / {totalDocs} documents ready
                  </span>
                  <div className="uh-cp-bar">
                    <div
                      className="uh-cp-fill"
                      style={{ width: `${(checkedCount / totalDocs) * 100}%` }}
                    />
                  </div>
                </div>

                <div className="uh-alert">
                  <span className="uh-alert-icon">⚠️</span>
                  <span>
                    Always get certified true copies from a Justice of the Peace (JP), notary public, or a government officer. 
                    Keep originals safe — you may need them at registration.
                  </span>
                </div>

                {DOCUMENT_GROUPS.map((group) => (
                  <div className="uh-checklist-group" key={group.id}>
                    <h3>{group.title}</h3>
                    {group.items.map((item) => (
                      <div
                        key={item.id}
                        className={`uh-checklist-item ${checkedDocs[item.id] ? 'checked' : ''}`}
                        onClick={() => toggleDoc(item.id)}
                      >
                        <input
                          type="checkbox"
                          checked={!!checkedDocs[item.id]}
                          onChange={() => toggleDoc(item.id)}
                          onClick={(e) => e.stopPropagation()}
                        />
                        <div className="uh-item-info">
                          <h4>{item.label}</h4>
                          <p>{item.note}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                ))}
              </div>
              <div className="uh-nav-footer">
                <button className="uh-nav-btn prev" onClick={goPrev}>← Back</button>
                <button className="uh-nav-btn next" onClick={goNext}>
                  Next: Fill the Form →
                </button>
              </div>
            </>
          )}

          {/* ── STEP 2: Fill the Form ────────────────────────────────────── */}
          {activeStep === 2 && (
            <>
              <div className="uh-content-header">
                <h2>✍️ How to Fill the Application Form</h2>
                <p>Follow these instructions carefully to avoid rejection</p>
              </div>
              <div className="uh-content-body">
                <div className="uh-alert">
                  <span className="uh-alert-icon">📌</span>
                  <span>
                    Incomplete or incorrectly filled applications may be rejected without notice. 
                    Read every section of the official form before writing anything.
                  </span>
                </div>

                <ul className="uh-instructions-list">
                  {FORM_INSTRUCTIONS.map((instr, i) => (
                    <li key={i} className="uh-instruction-item">
                      <div className="uh-instruction-num">{i + 1}</div>
                      <div className="uh-instruction-text">
                        <h4>{instr.title}</h4>
                        <p>{instr.body}</p>
                      </div>
                    </li>
                  ))}
                </ul>

                <div className="uh-tips-box">
                  <h4>💡 Important Tips</h4>
                  <ul>
                    {FORM_TIPS.map((tip, i) => (
                      <li key={i}>{tip}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="uh-nav-footer">
                <button className="uh-nav-btn prev" onClick={goPrev}>← Back</button>
                <button className="uh-nav-btn next" onClick={goNext}>
                  Next: Submit Application →
                </button>
              </div>
            </>
          )}

          {/* ── STEP 3: Submit ───────────────────────────────────────────── */}
          {activeStep === 3 && (
            <>
              <div className="uh-content-header">
                <h2>📬 Submit Your Application</h2>
                <p>Final checks before you hand in your application</p>
              </div>
              <div className="uh-content-body">
                {submitted ? (
                  <div className="uh-submitted-banner">
                    <div className="sb-icon">🎉</div>
                    <h3>Application Checklist Complete!</h3>
                    <p>
                      You've completed all submission steps for <strong>{program}</strong> at <strong>{university}</strong>. 
                      Keep your acknowledgment receipt safe and watch for any communication from the university.
                    </p>
                    <p style={{ fontSize: 13, color: '#888' }}>
                      📧 Check your email regularly for offer letters, registration notices, or requests for additional documents.
                    </p>
                    <button
                      className="uh-restart-btn"
                      onClick={() => {
                        setSubmitted(false);
                        setCheckedSubmit({});
                        setCheckedDocs({});
                        setCompletedSteps([]);
                        setActiveStep(0);
                        setSetupDone(false);
                      }}
                    >
                      🔄 Start a New Application
                    </button>
                  </div>
                ) : (
                  <>
                    <div className="uh-alert">
                      <span className="uh-alert-icon">✅</span>
                      <span>
                        Complete every item below before marking your application as submitted. 
                        Missing even one step can cause delays.
                      </span>
                    </div>

                    <ul className="uh-submit-checklist">
                      {SUBMIT_TASKS.map((task) => (
                        <li
                          key={task.id}
                          className={`uh-submit-item ${checkedSubmit[task.id] ? 'done' : ''}`}
                          onClick={() => toggleSubmit(task.id)}
                        >
                          <input
                            type="checkbox"
                            checked={!!checkedSubmit[task.id]}
                            onChange={() => toggleSubmit(task.id)}
                            onClick={(e) => e.stopPropagation()}
                          />
                          {task.label}
                        </li>
                      ))}
                    </ul>

                    <div style={{ fontSize: 13, color: '#888', marginBottom: 16 }}>
                      {submitCheckedCount} of {SUBMIT_TASKS.length} tasks completed
                    </div>

                    <button
                      className="uh-submit-confirm"
                      disabled={!allSubmitDone}
                      onClick={() => {
                        setSubmitted(true);
                        markStepComplete(3);
                      }}
                    >
                      🎓 Mark Application as Submitted
                    </button>
                  </>
                )}
              </div>
              {!submitted && (
                <div className="uh-nav-footer">
                  <button className="uh-nav-btn prev" onClick={goPrev}>← Back</button>
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
};

export default UniversityHelperBot;

