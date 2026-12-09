import { useState, type FormEvent, type KeyboardEvent } from 'react';
import {
  Calculator,
  Drop,
  Gauge,
  SealCheck,
  Wrench,
} from '@phosphor-icons/react';
import {
  Alert,
  Badge,
  Button,
  Select,
  TextInput,
  Textarea,
} from '@nigerian-design-system/react';
import { withBase } from '../../site/basePath';

export type WorkbenchTabId = 'calculator' | 'meter' | 'validate' | 'report';

type CustomerCategory = 'residential' | 'commercial' | 'institutional';

// Indicative sample rates in NGN per cubic metre (m³) for template demonstration only.
const SAMPLE_RATES: Record<CustomerCategory, { label: string; ratePerM3: number; fixedFee: number }> = {
  residential: { label: 'Residential household (₦185 / m³ sample rate)', ratePerM3: 185, fixedFee: 500 },
  commercial: { label: 'Commercial / business (₦340 / m³ sample rate)', ratePerM3: 340, fixedFee: 1500 },
  institutional: { label: 'Institutional / public facility (₦250 / m³ sample rate)', ratePerM3: 250, fixedFee: 1000 },
};

const FCT_DISTRICTS = [
  'Garki (Areas 1–11)',
  'Wuse I & II',
  'Maitama',
  'Asokoro',
  'Gwarinpa',
  'Kubwa',
  'Lugbe',
  'Karu',
  'Nyanya',
  'Bwari',
];

const TAB_ITEMS: { id: WorkbenchTabId; label: string; icon: typeof Calculator }[] = [
  { id: 'calculator', label: 'Water consumption calculator', icon: Calculator },
  { id: 'meter', label: 'Apply for a water meter', icon: Gauge },
  { id: 'validate', label: 'Validate account or RRR', icon: SealCheck },
  { id: 'report', label: 'Report leak or share ideas', icon: Wrench },
];

export type FctwbWorkbenchProps = {
  activeTab?: WorkbenchTabId;
  onSelectTab?: (tab: WorkbenchTabId) => void;
};

export function FctwbWorkbench({ activeTab: controlledTab, onSelectTab }: FctwbWorkbenchProps) {
  const [internalTab, setInternalTab] = useState<WorkbenchTabId>('calculator');
  const activeTab = controlledTab ?? internalTab;
  const setTab = (tab: WorkbenchTabId) => {
    setInternalTab(tab);
    onSelectTab?.(tab);
  };

  // Water Consumption Calculator state
  const [category, setCategory] = useState<CustomerCategory>('residential');
  const [prevReading, setPrevReading] = useState('142');
  const [currReading, setCurrReading] = useState('168');

  const prevVal = Number(prevReading);
  const currVal = Number(currReading);
  const validReadings =
    Number.isFinite(prevVal) &&
    Number.isFinite(currVal) &&
    prevVal >= 0 &&
    currVal >= 0 &&
    currVal >= prevVal;
  const volumeM3 = validReadings ? Math.max(0, Math.round((currVal - prevVal) * 10) / 10) : 0;
  const volumeLitres = Math.round(volumeM3 * 1000);
  const tariff = SAMPLE_RATES[category];
  const estimatedBill = validReadings ? Math.round(volumeM3 * tariff.ratePerM3 + tariff.fixedFee) : 0;
  const bandLabel =
    volumeM3 <= 15 ? 'Lifeline / low usage' : volumeM3 <= 40 ? 'Standard monthly band' : 'High volume tier';

  // Meter Application state
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [meterEmail, setMeterEmail] = useState('');
  const [meterPhone, setMeterPhone] = useState('');
  const [meterDistrict, setMeterDistrict] = useState(FCT_DISTRICTS[0]);
  const [meterAddress, setMeterAddress] = useState('');
  const [meterSubmitted, setMeterSubmitted] = useState(false);

  // Account / RRR Validation state
  const [validateQuery, setValidateQuery] = useState('FCT-042891');
  const [validatedRef, setValidatedRef] = useState<string | null>('FCT-042891');

  // Report a Leak / Share Ideas state
  const [reportTopic, setReportTopic] = useState('leak');
  const [reportDistrict, setReportDistrict] = useState(FCT_DISTRICTS[4]);
  const [reportLandmark, setReportLandmark] = useState('');
  const [reportDetails, setReportDetails] = useState('');
  const [reportSubmitted, setReportSubmitted] = useState(false);

  const handleTabKeyDown = (event: KeyboardEvent<HTMLButtonElement>, currentIndex: number) => {
    if (event.key !== 'ArrowRight' && event.key !== 'ArrowLeft' && event.key !== 'Home' && event.key !== 'End') {
      return;
    }
    event.preventDefault();
    let nextIndex = currentIndex;
    if (event.key === 'ArrowRight') nextIndex = (currentIndex + 1) % TAB_ITEMS.length;
    if (event.key === 'ArrowLeft') nextIndex = (currentIndex - 1 + TAB_ITEMS.length) % TAB_ITEMS.length;
    if (event.key === 'Home') nextIndex = 0;
    if (event.key === 'End') nextIndex = TAB_ITEMS.length - 1;
    const nextTab = TAB_ITEMS[nextIndex];
    setTab(nextTab.id);
    document.getElementById(`fctwb-wb-tab-${nextTab.id}`)?.focus();
  };

  const handleMeterSubmit = (e: FormEvent) => {
    e.preventDefault();
    setMeterSubmitted(true);
  };

  const handleValidateSubmit = (e: FormEvent) => {
    e.preventDefault();
    const cleaned = validateQuery.trim();
    setValidatedRef(cleaned.length > 0 ? cleaned : null);
  };

  const handleReportSubmit = (e: FormEvent) => {
    e.preventDefault();
    setReportSubmitted(true);
  };

  return (
    <section
      id="self-service"
      aria-labelledby="self-service-heading"
      className="nds-patterns-section nds-patterns-section--editorial"
    >
      <div className="nds-container">
        <div className="nds-patterns-section-row" data-animate="reveal">
          <header className="nds-patterns-section-header">
            <h2 id="self-service-heading" className="nds-patterns-section-title">
              Interactive utility desk
            </h2>
            <p className="nds-patterns-section-intro">
              Calculate monthly water consumption, start a meter application, verify your account or RRR code,
              or submit a leak report directly below.
            </p>
          </header>
          <Badge label="Template demo tools · No live backend" variant="info" />
        </div>

        <div className="fctwb-workbench" data-animate="reveal">
          <div className="fctwb-workbench__tablist" role="tablist" aria-label="FCT Water Board self-service tools">
            {TAB_ITEMS.map((item, idx) => {
              const Icon = item.icon;
              const isSelected = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`fctwb-wb-tab-${item.id}`}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  aria-controls={`fctwb-wb-panel-${item.id}`}
                  tabIndex={isSelected ? 0 : -1}
                  className={
                    isSelected
                      ? 'fctwb-workbench__tab fctwb-workbench__tab--active'
                      : 'fctwb-workbench__tab'
                  }
                  onClick={() => setTab(item.id)}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                >
                  <Icon size={20} weight="fill" aria-hidden="true" />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </div>

          {activeTab === 'calculator' ? (
            <div
              id="fctwb-wb-panel-calculator"
              role="tabpanel"
              aria-labelledby="fctwb-wb-tab-calculator"
              className="fctwb-workbench__panel"
            >
              <div className="fctwb-workbench__split">
                <div className="fctwb-workbench__form">
                  <Select
                    id="fctwb-calc-category"
                    name="category"
                    label="Customer category"
                    value={category}
                    onChange={(e) => setCategory(e.target.value as CustomerCategory)}
                  >
                    <option value="residential">{SAMPLE_RATES.residential.label}</option>
                    <option value="commercial">{SAMPLE_RATES.commercial.label}</option>
                    <option value="institutional">{SAMPLE_RATES.institutional.label}</option>
                  </Select>

                  <div className="fctwb-workbench__two-fields">
                    <TextInput
                      id="fctwb-calc-prev"
                      name="prevReading"
                      type="number"
                      min={0}
                      step="1"
                      inputMode="numeric"
                      label="Previous meter reading (m³)"
                      value={prevReading}
                      onChange={(e) => setPrevReading(e.target.value)}
                    />
                    <TextInput
                      id="fctwb-calc-curr"
                      name="currReading"
                      type="number"
                      min={0}
                      step="1"
                      inputMode="numeric"
                      label="Current meter reading (m³)"
                      value={currReading}
                      onChange={(e) => setCurrReading(e.target.value)}
                    />
                  </div>
                  <p className="fctwb-workbench__hint">
                    One cubic metre (1 m³) equals 1,000 litres of treated potable water.
                  </p>
                </div>

                <div className="fctwb-calc-result" aria-live="polite">
                  {validReadings ? (
                    <>
                      <div className="fctwb-calc-result__head">
                        <span className="fctwb-calc-result__icon" aria-hidden="true">
                          <Drop size={22} weight="fill" />
                        </span>
                        <Badge label={bandLabel} variant="success" />
                      </div>
                      <dl className="fctwb-calc-metrics">
                        <div className="fctwb-calc-metric">
                          <dt>Estimated volume</dt>
                          <dd>
                            {volumeM3.toLocaleString('en-NG')} m³ ({volumeLitres.toLocaleString('en-NG')} L)
                          </dd>
                        </div>
                        <div className="fctwb-calc-metric">
                          <dt>Indicative monthly estimate</dt>
                          <dd className="fctwb-calc-metric__price">₦{estimatedBill.toLocaleString('en-NG')}</dd>
                        </div>
                      </dl>
                      <p className="fctwb-calc-result__note">
                        Sample indicative tariff estimate (includes ₦{tariff.fixedFee.toLocaleString('en-NG')} sample
                        standing charge) — confirm official billing rates on your FCT Water Board statement.
                      </p>
                      <div className="fctwb-calc-result__actions">
                        <Button href={withBase('/templates/fctwb-home/service/pay-bill')} variant="primary" size="sm">
                          Proceed to pay bill
                        </Button>
                        <Button
                          type="button"
                          variant="outline"
                          size="sm"
                          onClick={() => setTab('validate')}
                        >
                          Validate account first
                        </Button>
                      </div>
                    </>
                  ) : (
                    <Alert
                      status="warning"
                      title="Check your meter readings"
                      message="Current meter reading should be zero or higher and greater than or equal to the previous reading."
                    />
                  )}
                </div>
              </div>
            </div>
          ) : null}

          {activeTab === 'meter' ? (
            <div
              id="fctwb-wb-panel-meter"
              role="tabpanel"
              aria-labelledby="fctwb-wb-tab-meter"
              className="fctwb-workbench__panel"
            >
              <form className="fctwb-workbench__form" onSubmit={handleMeterSubmit}>
                <div className="fctwb-workbench__two-fields">
                  <TextInput
                    id="fctwb-meter-fname"
                    name="firstName"
                    label="Applicant first name"
                    placeholder="Enter first name"
                    required
                    value={firstName}
                    onChange={(e) => {
                      setFirstName(e.target.value);
                      setMeterSubmitted(false);
                    }}
                  />
                  <TextInput
                    id="fctwb-meter-lname"
                    name="lastName"
                    label="Last name"
                    placeholder="Enter last name"
                    required
                    value={lastName}
                    onChange={(e) => {
                      setLastName(e.target.value);
                      setMeterSubmitted(false);
                    }}
                  />
                </div>
                <div className="fctwb-workbench__two-fields">
                  <TextInput
                    id="fctwb-meter-email"
                    name="email"
                    type="email"
                    label="Active email address"
                    placeholder="name@example.com"
                    required
                    value={meterEmail}
                    onChange={(e) => {
                      setMeterEmail(e.target.value);
                      setMeterSubmitted(false);
                    }}
                  />
                  <TextInput
                    id="fctwb-meter-phone"
                    name="phone"
                    fieldType="phone"
                    type="tel"
                    label="Active phone number"
                    placeholder="805 000 0000"
                    required
                    value={meterPhone}
                    onChange={(e) => {
                      setMeterPhone(e.target.value);
                      setMeterSubmitted(false);
                    }}
                  />
                </div>
                <div className="fctwb-workbench__two-fields">
                  <Select
                    id="fctwb-meter-district"
                    name="district"
                    label="District"
                    value={meterDistrict}
                    onChange={(e) => {
                      setMeterDistrict(e.target.value);
                      setMeterSubmitted(false);
                    }}
                  >
                    {FCT_DISTRICTS.map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </Select>
                  <TextInput
                    id="fctwb-meter-address"
                    name="address"
                    label="Property street address"
                    placeholder="House number, street, nearest landmark"
                    required
                    value={meterAddress}
                    onChange={(e) => {
                      setMeterAddress(e.target.value);
                      setMeterSubmitted(false);
                    }}
                  />
                </div>
                <div className="fctwb-workbench__actions-row">
                  <Button type="submit" variant="primary">
                    Submit demo meter request
                  </Button>
                  <span className="fctwb-workbench__hint">
                    Template preview only — connect to your FCTWB application endpoint before going live.
                  </span>
                </div>
                {meterSubmitted ? (
                  <Alert
                    status="success"
                    title="Demo application prepared (FCTWB-MTR-2026)"
                    message={`Sample preview for ${firstName || 'Applicant'} ${lastName || ''} in ${meterDistrict}. In production, a technical inspection date is scheduled via SMS and email.`}
                  />
                ) : null}
              </form>
            </div>
          ) : null}

          {activeTab === 'validate' ? (
            <div
              id="fctwb-wb-panel-validate"
              role="tabpanel"
              aria-labelledby="fctwb-wb-tab-validate"
              className="fctwb-workbench__panel"
            >
              <div className="fctwb-workbench__split">
                <form className="fctwb-workbench__form" onSubmit={handleValidateSubmit}>
                  <TextInput
                    id="fctwb-val-ref"
                    name="reference"
                    label="Customer account number or 12-digit RRR"
                    placeholder="e.g. FCT-042891 or 3201-8842-9104"
                    value={validateQuery}
                    onChange={(e) => setValidateQuery(e.target.value)}
                  />
                  <div className="fctwb-workbench__actions-row">
                    <Button type="submit" variant="primary">
                      Check sample status
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setValidateQuery('FCT-042891');
                        setValidatedRef('FCT-042891');
                      }}
                    >
                      Try Account FCT-042891
                    </Button>
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => {
                        setValidateQuery('3201-8842-9104');
                        setValidatedRef('3201-8842-9104');
                      }}
                    >
                      Try RRR 3201-8842-9104
                    </Button>
                  </div>
                </form>

                <div className="fctwb-calc-result" aria-live="polite">
                  {validatedRef ? (
                    <Alert
                      status="info"
                      title={`Sample verification result for ${validatedRef}`}
                      message={
                        validatedRef.replace(/\D/g, '').length >= 10
                          ? 'Sample RRR matched: Residential Monthly Billing · Garki Phase 1 · Status: Ready for payment confirmation.'
                          : 'Sample Customer ID matched: Metered Connection (20 mm) · District: Wuse II · Billing Status: Active.'
                      }
                    />
                  ) : (
                    <Alert
                      status="warning"
                      title="Enter a reference to check"
                      message="Provide an account number or Remita Retrieval Reference (RRR) above."
                    />
                  )}
                </div>
              </div>
            </div>
          ) : null}

          {activeTab === 'report' ? (
            <div
              id="fctwb-wb-panel-report"
              role="tabpanel"
              aria-labelledby="fctwb-wb-tab-report"
              className="fctwb-workbench__panel"
            >
              <form className="fctwb-workbench__form" onSubmit={handleReportSubmit}>
                <div className="fctwb-workbench__two-fields">
                  <Select
                    id="fctwb-report-type"
                    name="reportType"
                    label="What would you like to send?"
                    value={reportTopic}
                    onChange={(e) => {
                      setReportTopic(e.target.value);
                      setReportSubmitted(false);
                    }}
                  >
                    <option value="leak">Report a burst pipe or street leakage</option>
                    <option value="pressure">Report low pressure or no water supply</option>
                    <option value="idea">Share your ideas to improve water service</option>
                  </Select>
                  <Select
                    id="fctwb-report-district"
                    name="reportDistrict"
                    label="District"
                    value={reportDistrict}
                    onChange={(e) => {
                      setReportDistrict(e.target.value);
                      setReportSubmitted(false);
                    }}
                  >
                    {FCT_DISTRICTS.map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </Select>
                </div>
                <TextInput
                  id="fctwb-report-landmark"
                  name="landmark"
                  label="Exact street address or nearest landmark"
                  placeholder="Enter address where leakage or issue occurred"
                  required
                  value={reportLandmark}
                  onChange={(e) => {
                    setReportLandmark(e.target.value);
                    setReportSubmitted(false);
                  }}
                />
                <Textarea
                  id="fctwb-report-details"
                  name="details"
                  label="Brief description"
                  placeholder="Describe what you noticed or share your suggestion for FCT Water Board"
                  rows={3}
                  value={reportDetails}
                  onChange={(e) => {
                    setReportDetails(e.target.value);
                    setReportSubmitted(false);
                  }}
                />
                <div className="fctwb-workbench__actions-row">
                  <Button type="submit" variant="primary">
                    Log demo report
                  </Button>
                  <span className="fctwb-workbench__hint">
                    Urgent main bursts: call +234 805 971 0600 immediately (24/7 emergency desk).
                  </span>
                </div>
                {reportSubmitted ? (
                  <Alert
                    status="success"
                    title="Demo ticket created (FCTWB-OPS-2026)"
                    message={`Logged sample ${reportTopic === 'idea' ? 'community suggestion' : 'maintenance dispatch notice'} for ${reportDistrict}${reportLandmark ? ` near ${reportLandmark}` : ''}.`}
                  />
                ) : null}
              </form>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  );
}
