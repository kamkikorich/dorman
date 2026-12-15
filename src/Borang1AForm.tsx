import { useEffect, useRef, useState, type ChangeEvent, type ComponentProps, type CSSProperties, type ReactNode } from 'react';
import { Controller, useForm, useWatch, type Control, type Path } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { REGEXP_ONLY_DIGITS } from 'input-otp';
import { CalendarPopover, DateSelect, isoToCompactDate } from './components/DatePicker';
import { normalizeCessationDraft } from './cessationStorage';
import { SegmentedInput } from './components/SegmentedInput';
import SignaturePadModal from './components/SignaturePadModal';
import { BoxCheckbox, LineInput, SectionBar, VisuallyHiddenLabel } from './components/controls';
import { borang1ADefaultValues, borang1ASchema, type Borang1AFormValues } from './schema';

export const EMPLOYER_CODE_CELL_WIDTHS = [15.7, 15.8, 16.0, 15.9, 16.0, 16.0, 15.8, 16.2, 16.0, 15.9, 15.9, 15.8, 16.4, 15.8, 16.0, 15.8, 16.0, 16.0, 15.9, 15.5];
export const REGISTRATION_CELL_WIDTHS = [19.2, 19.5, 19.5, 19.4, 19.5, 19.5, 19.5, 19.5, 19.6, 19.5, 19.5, 19.1, 17.5, 17.4, 18.2, 17.5, 17.6, 17.4, 17.9, 17.6];
export const COMPANY_NAME_CELL_WIDTHS = [17.6, 17.4, 17.5, 17.5, 17.5, 17.6, 17.4, 17.6, 17.6, 17.6, 17.5, 17.5, 17.5, 17.4, 17.6, 17.5, 17.6, 17.4, 17.5, 17.6, 17.4, 17.6, 17.4, 17.6, 17.6];
export const A2_CELL_WIDTHS = [17.7, 18.3, 18.0, 18.3, 18.1, 18.0, 18.3, 18.1, 18.2, 18.1, 18.2, 18.1, 18.2, 18.1, 18.3, 18.0, 18.3, 18.1, 18.2, 18.1, 18.2, 18.1, 18.1, 18.2, 18.1, 18.2, 18.1, 18.3, 18.0, 18.3, 18.1, 18.2, 18.1, 18.2, 18.1, 18.2, 18.1, 18.3, 17.6];
export const A3_CELL_WIDTHS = [17.8, 18.2, 18.1, 18.2, 18.1, 18.2, 18.1, 18.3, 18.0, 18.3, 21.1, 18.1, 18.2, 18.1, 18.2, 18.1, 18.3, 18.0, 18.3, 18.1, 18.2, 18.1, 18.2, 18.1, 18.1, 18.2, 18.1, 18.2, 18.1, 18.3, 18.0, 18.3, 18.1, 18.2, 18.1, 18.2, 18.1, 18.2, 17.6];
export const A2_ROW_HEIGHTS = [17.8, 18.3, 19.2];
export const A3_ROW_HEIGHTS = [17.6, 18.0, 18.3];
export const CONFIRMATION_DATE_CELL_WIDTHS = [17.3, 18.1, 17.3, 18.1, 17.3, 17.5, 17.8, 18.0];

export function sumWidths(widths: number[]) {
  return widths.reduce((total, width) => total + width, 0);
}

type SegmentedProps = ComponentProps<typeof SegmentedInput>;

type ControlledSegmentedProps = Omit<SegmentedProps, 'name' | 'value' | 'onChange' | 'onBlur' | 'ref'> & {
  control: Control<Borang1AFormValues>;
  name: Path<Borang1AFormValues>;
};

function ControlledSegmented({ control, name, ...props }: ControlledSegmentedProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field, fieldState }) => (
        <SegmentedInput
          {...props}
          {...field}
          value={typeof field.value === 'string' ? field.value : ''}
          aria-invalid={fieldState.invalid || undefined}
          onChange={(value) => field.onChange(value.toUpperCase())}
        />
      )}
    />
  );
}

type ControlledDateSelectProps = {
  control: Control<Borang1AFormValues>;
  name: Path<Borang1AFormValues>;
  id: string;
  className?: string;
  ariaLabel: string;
  disabled?: boolean;
};

function ControlledDateSelect({ control, name, id, className, ariaLabel, disabled }: ControlledDateSelectProps) {
  return (
    <Controller
      control={control}
      name={name}
      render={({ field }) => (
        <span className={disabled ? 'date-control-disabled' : undefined}>
          <DateSelect
            id={id}
            className={className}
            ariaLabel={ariaLabel}
            value={typeof field.value === 'string' ? field.value : ''}
            interactive={!disabled}
            onChange={(value) => field.onChange(value)}
          />
        </span>
      )}
    />
  );
}

function DateBoxSelect({
  id,
  value,
  onChange,
  label,
}: {
  id: string;
  value: string;
  onChange: (value: string) => void;
  label: string;
}) {
  const [open, setOpen] = useState(false);

  return (
    <span className="date-box-select">
      <SegmentedInput
        className="date-boxes"
        value={isoToCompactDate(value)}
        maxLength={8}
        cellWidths={CONFIRMATION_DATE_CELL_WIDTHS}
        cellHeight={17.5}
        inputMode="numeric"
        pattern={REGEXP_ONLY_DIGITS}
        slotsBeforeGap={[1, 3]}
        gapWidth={12.6}
        readOnly
        tabIndex={-1}
        onChange={() => undefined}
        aria-hidden="true"
      />
      <button
        type="button"
        id={id}
        className="date-box-trigger no-print"
        aria-label={label}
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen((current) => !current)}
      />
      {open ? (
        <CalendarPopover
          value={value}
          onChange={(nextValue) => {
            onChange(nextValue);
            setOpen(false);
          }}
          onClose={() => setOpen(false)}
        />
      ) : null}
    </span>
  );
}

function ControlledDateBoxes({
  id,
  name,
  label,
  control,
}: {
  id: string;
  name: Path<Borang1AFormValues>;
  label: string;
  control: Control<Borang1AFormValues>;
}) {
  return (
    <>
      <VisuallyHiddenLabel htmlFor={id}>{label}</VisuallyHiddenLabel>
      <Controller
        control={control}
        name={name}
        render={({ field }) => (
          <DateBoxSelect
            id={id}
            label={label}
            value={typeof field.value === 'string' ? field.value : ''}
            onChange={(value) => field.onChange(value)}
          />
        )}
      />
    </>
  );
}

function StaticGridRow({ widths }: { widths: number[] }) {
  return (
    <div className="static-grid-row" aria-hidden="true">
      {widths.map((width, index) => (
        <span key={index} style={{ width, flexBasis: width }} />
      ))}
    </div>
  );
}

function AddressBottomRow({
  className,
  prefix,
  control,
}: {
  className: string;
  prefix: 'a2' | 'a3';
  control: Control<Borang1AFormValues>;
}) {
  const cellWidths = prefix === 'a2' ? A2_CELL_WIDTHS : A3_CELL_WIDTHS;
  const postcodeOffset = 5;
  const stateOffset = 14;

  return (
    <div className={`address-bottom-row ${className}`} style={{ width: sumWidths(cellWidths) }}>
      <StaticGridRow widths={cellWidths} />
      <span className="grid-label grid-label-poskod">Poskod</span>
      <span className="grid-label grid-label-negeri">Negeri</span>
      <VisuallyHiddenLabel htmlFor={`${prefix}-poskod`}>Poskod</VisuallyHiddenLabel>
      <ControlledSegmented
        control={control}
        id={`${prefix}-poskod`}
        name={`${prefix}.poskod`}
        className="poskod-input"
        maxLength={5}
        columns={5}
        cellWidths={cellWidths}
        columnOffset={postcodeOffset}
        cellHeight={17.5}
        style={{ left: sumWidths(cellWidths.slice(0, postcodeOffset)) }}
        borderless
        inputMode="numeric"
        pattern={REGEXP_ONLY_DIGITS}
        aria-label="Poskod"
      />
      <VisuallyHiddenLabel htmlFor={`${prefix}-negeri`}>Negeri</VisuallyHiddenLabel>
      <ControlledSegmented
        control={control}
        id={`${prefix}-negeri`}
        name={`${prefix}.negeri`}
        className="negeri-input"
        maxLength={20}
        columns={20}
        cellWidths={cellWidths}
        columnOffset={stateOffset}
        cellHeight={17.5}
        style={{ left: sumWidths(cellWidths.slice(0, stateOffset)) }}
        borderless
        aria-label="Negeri"
      />
    </div>
  );
}

export function usePaperScale() {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const updateScale = () => {
      const availableWidth = Math.max(280, document.documentElement.clientWidth - 24);
      setScale(Math.min(1, availableWidth / 816));
    };

    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  return scale;
}

const errorFieldIds: Record<string, string> = {
  employerCode: 'employer-code',
  registrationNumber: 'registration-number',
  companyName: 'company-name',
  correspondenceAddress: 'correspondence-address',
  businessAddress: 'business-address',
  'a2.poskod': 'a2-poskod',
  'a2.negeri': 'a2-negeri',
  'a2.petiSurat': 'a2-po-box',
  'a2.begBerkunci': 'a2-lock-bag',
  'a2.wdt': 'a2-wdt',
  'a3.poskod': 'a3-poskod',
  'a3.negeri': 'a3-negeri',
  'a3.petiSurat': 'a3-po-box',
  'a3.begBerkunci': 'a3-lock-bag',
  'a3.wdt': 'a3-wdt',
  'cessation.type': 'temporary-closure',
  'cessation.temporaryStart': 'temporary-start',
  'cessation.temporaryEnd': 'temporary-end',
  'cessation.permanentDate': 'permanent-date',
  'confirmation.signature': 'signature',
  'confirmation.name': 'signatory-name',
  'confirmation.date': 'confirmation-date',
  'confirmation.kppn': 'kppn',
  'confirmation.position': 'position',
  'confirmation.phone': 'phone',
  'confirmation.fax': 'fax',
  'confirmation.email': 'email',
};

type ErrorEntry = { path: string; message: string };

function collectErrors(value: unknown, path: string[] = []): ErrorEntry[] {
  if (!value || typeof value !== 'object') return [];
  const record = value as Record<string, unknown>;
  if (typeof record.message === 'string') {
    return [{ path: path.join('.'), message: record.message }];
  }

  return Object.entries(record).flatMap(([key, child]) => collectErrors(child, [...path, key]));
}

function ErrorSummary({ errors }: { errors: ErrorEntry[] }) {
  if (errors.length === 0) return null;

  return (
    <aside className="error-summary no-print" role="alert" aria-labelledby="error-summary-title">
      <h2 id="error-summary-title">Terdapat ralat dalam borang</h2>
      <p>Sila semak dan betulkan maklumat berikut:</p>
      <ul>
        {errors.map((error) => {
          const targetId = errorFieldIds[error.path];
          return (
            <li key={`${error.path}-${error.message}`}>
              {targetId ? (
                <a
                  href={`#${targetId}`}
                  onClick={(event) => {
                    event.preventDefault();
                    document.getElementById(targetId)?.focus();
                  }}
                >
                  {error.message}
                </a>
              ) : (
                error.message
              )}
            </li>
          );
        })}
      </ul>
    </aside>
  );
}

type Borang1AFormProps = {
  initialValues?: Borang1AFormValues;
  includeSip3: boolean;
  mirror?: ReactNode;
  onDataChange?: (data: Borang1AFormValues) => void;
  onIncludeSip3Change: (include: boolean) => void;
  onNavigateHome: () => void;
  onSaveDraft: () => void;
  onDownloadDraft: () => void;
};

export default function Borang1AForm({
  initialValues,
  includeSip3,
  mirror,
  onDataChange,
  onIncludeSip3Change,
  onNavigateHome,
  onSaveDraft,
  onDownloadDraft,
}: Borang1AFormProps) {
  const {
    control,
    register,
    watch,
    getValues,
    reset,
    setValue,
    clearErrors,
    formState: { errors, isSubmitted },
  } = useForm<Borang1AFormValues>({
    resolver: zodResolver(borang1ASchema),
    defaultValues: initialValues ?? borang1ADefaultValues,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  const cessationType = useWatch({ control, name: 'cessation.type' });
  const signatureConsent = useWatch({ control, name: 'confirmation.signatureConsent' });
  const signatureImage = useWatch({ control, name: 'confirmation.signature' });
  const [signatureModalOpen, setSignatureModalOpen] = useState(false);
  const draftFileInputRef = useRef<HTMLInputElement>(null);
  const openSignatureModal = () => {
    if (signatureConsent) setSignatureModalOpen(true);
  };

  const uppercaseRegister = (name: Path<Borang1AFormValues>) => {
    const registration = register(name);
    return {
      ...registration,
      onChange: (event: ChangeEvent<HTMLInputElement>) => {
        event.target.value = event.target.value.toUpperCase();
        registration.onChange(event);
      },
    };
  };

  useEffect(() => {
    const blurPrintFocus = () => {
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    };

    window.addEventListener('beforeprint', blurPrintFocus);
    return () => window.removeEventListener('beforeprint', blurPrintFocus);
  }, []);

  useEffect(() => {
    if (!onDataChange) return;
    onDataChange(getValues());
    const subscription = watch((values) => onDataChange(values as Borang1AFormValues));
    return () => subscription.unsubscribe();
  }, [watch, getValues, onDataChange]);

  useEffect(() => {
    if (cessationType === 'temporary') {
      setValue('cessation.permanentDate', '');
      clearErrors('cessation.permanentDate');
    }
    if (cessationType === 'permanent') {
      setValue('cessation.temporaryStart', '');
      setValue('cessation.temporaryEnd', '');
      clearErrors(['cessation.temporaryStart', 'cessation.temporaryEnd']);
    }
  }, [cessationType, setValue, clearErrors]);

  const uploadDraft = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = '';
    if (!file) return;

    try {
      const data = normalizeCessationDraft(JSON.parse(await file.text()));
      reset(data);
      onDataChange?.(data);
    } catch {
      window.alert('Fail data JSON tidak sah atau tidak dapat dibaca.');
    }
  };

  const errorEntries = collectErrors(errors);
  const paperScale = usePaperScale();

  return (
    <div className="app-shell">
      <header className="app-toolbar no-print">
        <div>
          <strong>Borang 1A + SIP 3</strong>
          <span>Satu pengisian • PERKESO Keningau</span>
        </div>
        <div className="toolbar-actions">
          <label className="include-sip-toggle">
            <input type="checkbox" checked={includeSip3} onChange={(event) => onIncludeSip3Change(event.target.checked)} />
            Sertakan SIP 3
          </label>
          <button type="button" className="secondary-button" onClick={onNavigateHome}>
            Laman Utama
          </button>
          <button
            type="button"
            className="secondary-button"
            disabled={!signatureConsent}
            title={signatureConsent ? undefined : 'Tandakan kebenaran tandatangan digital terlebih dahulu.'}
            onClick={openSignatureModal}
          >
            Tandatangan Digital
          </button>
          <button type="button" className="secondary-button" onClick={onSaveDraft}>
            Simpan Draf
          </button>
          <button type="button" className="secondary-button" onClick={onDownloadDraft}>
            Muat Turun Data
          </button>
          <button type="button" className="secondary-button" onClick={() => draftFileInputRef.current?.click()}>
            Muat Naik Data
          </button>
          <input
            ref={draftFileInputRef}
            id="draft-upload"
            type="file"
            accept="application/json,.json"
            className="visually-hidden"
            aria-label="Muat naik fail data JSON"
            onChange={uploadDraft}
          />
          <button type="button" className="secondary-button" onClick={() => reset(borang1ADefaultValues)}>
            Set Semula
          </button>
          <button type="button" onClick={() => window.print()}>
            Cetak / PDF A4
          </button>
        </div>
      </header>

      <main className="paper-stage">
        <p className="form-note no-print">
          Semua medan tidak diwajibkan. Isian Borang 1A akan dimasukkan secara serentak ke dalam Borang SIP 3.
        </p>
        <div className="signature-consent no-print">
          <label htmlFor="signature-consent">
            <input
              id="signature-consent"
              type="checkbox"
              {...register('confirmation.signatureConsent')}
            />
            <span>
              <strong>Saya memberi kebenaran untuk membuat tandatangan digital.</strong>{' '}
              Tandatangan yang disimpan akan digunakan pada Borang 1A dan Borang SIP 3.
            </span>
          </label>
          {!signatureConsent ? (
            <p className="signature-consent-hint">
              Tandakan kotak ini sebelum membuka atau menyimpan tandatangan digital.
            </p>
          ) : null}
        </div>
        {isSubmitted && errorEntries.length > 0 ? <ErrorSummary errors={errorEntries} /> : null}

        <div
          className="paper-viewport"
          style={{ '--paper-scale': paperScale } as CSSProperties}
        >
        <form
          id="borang-1a-form"
          className="borang-page"
          aria-label="Borang 1A Pemberhentian Sebagai Majikan"
          noValidate
          onSubmit={(event) => event.preventDefault()}
        >
          <img className="form-background" src="borang-1a-background.svg" alt="" aria-hidden="true" />
          <img className="perkeso-logo" src="perkeso-logo.png" alt="Logo PERKESO" />

          <header className="document-heading">
            <p>BORANG 1A</p>
            <p>PEMBERHENTIAN SEBAGAI MAJIKAN</p>
            <p>PERATURAN-PERATURAN (AM) KESELAMATAN SOSIAL PEKERJA 1971</p>
            <p>(Peraturan 11A)</p>
          </header>

          <div className="title-banner">BORANG 1A - PEMBERHENTIAN SEBAGAI MAJIKAN</div>

          <section className="registration-notes" aria-label="Penerangan nombor pendaftaran majikan">
            <p>
              <strong>Nombor Pendaftaran</strong> (No. SSM/MyCoID, Badan Professional, Pertubuhan,
              Persatuan, Koperasi) atau
            </p>
            <p>
              <strong>Nombor Pengenalan Diri Majikan</strong> (yang tidak berdaftar dengan SSM dan
              agensi lain) atau
            </p>
            <p>
              <strong>Nombor PTJ</strong> Kerajaan Persekutuan atau Kerajaan Negeri
            </p>
          </section>

          <section className="employer-code-panel" aria-label="Nombor kod majikan">
            <strong>NOMBOR KOD MAJIKAN</strong>
            <VisuallyHiddenLabel htmlFor="employer-code">Nombor Kod Majikan</VisuallyHiddenLabel>
            <ControlledSegmented
              control={control}
              id="employer-code"
              name="employerCode"
              maxLength={20}
              columns={20}
              cellWidths={EMPLOYER_CODE_CELL_WIDTHS}
              cellHeight={17.5}
              aria-label="Nombor Kod Majikan"
            />
          </section>

          <VisuallyHiddenLabel htmlFor="registration-number">
            Nombor pendaftaran, nombor pengenalan diri majikan atau nombor PTJ
          </VisuallyHiddenLabel>
          <ControlledSegmented
            control={control}
            id="registration-number"
            name="registrationNumber"
            className="registration-input"
            maxLength={20}
            columns={20}
            cellWidths={REGISTRATION_CELL_WIDTHS}
            cellHeight={17.5}
            aria-label="Nombor pendaftaran, nombor pengenalan diri majikan atau nombor PTJ"
          />

          <div className="section-a-bar">
            <SectionBar>A.&nbsp;&nbsp;&nbsp;MAKLUMAT PERUSAHAAN</SectionBar>
          </div>

          <div className="field-caption caption-a1">
            <strong>A1.</strong>
            <span>
              Nama
              <br />
              Perusahaan
            </span>
          </div>
          <VisuallyHiddenLabel htmlFor="company-name">Nama Perusahaan</VisuallyHiddenLabel>
          <ControlledSegmented
            control={control}
            id="company-name"
            name="companyName"
            className="company-name-input"
            maxLength={50}
            columns={25}
            cellWidths={COMPANY_NAME_CELL_WIDTHS}
            rowHeights={[17.6, 17.6]}
            aria-label="Nama Perusahaan"
          />

          <div className="field-caption caption-a2">
            <strong>A2.</strong>
            <span>Alamat surat-menyurat</span>
          </div>
          <VisuallyHiddenLabel htmlFor="correspondence-address">Alamat surat-menyurat</VisuallyHiddenLabel>
          <ControlledSegmented
            control={control}
            id="correspondence-address"
            name="correspondenceAddress"
            className="address-input address-input-a2"
            maxLength={117}
            columns={39}
            cellWidths={A2_CELL_WIDTHS}
            rowHeights={A2_ROW_HEIGHTS}
            aria-label="Alamat surat-menyurat"
          />
          <AddressBottomRow className="address-bottom-a2" prefix="a2" control={control} />

          <div className="small-box-row small-box-row-a2">
            <span className="small-label label-peti">Peti Surat</span>
            <ControlledSegmented
              control={control}
              id="a2-po-box"
              name="a2.petiSurat"
              className="po-box-input"
              maxLength={6}
              cellWidth={18}
              cellHeight={17.5}
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="A2 Peti Surat"
            />
            <span className="small-label label-beg">No. Beg Berkunci</span>
            <ControlledSegmented
              control={control}
              id="a2-lock-bag"
              name="a2.begBerkunci"
              className="lock-bag-input"
              maxLength={5}
              cellWidth={17.6}
              cellHeight={17.5}
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="A2 Nombor Beg Berkunci"
            />
            <span className="small-label label-wdt">WDT</span>
            <ControlledSegmented
              control={control}
              id="a2-wdt"
              name="a2.wdt"
              className="wdt-input"
              maxLength={5}
              cellWidth={17.6}
              cellHeight={17.5}
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="A2 WDT bagi Sabah atau Sarawak"
            />
            <span className="wdt-note">(Bagi Sabah/Sarawak)</span>
          </div>

          <div className="field-caption caption-a3">
            <strong>A3.</strong>
            <span>
              Alamat Perusahaan <em>(Tidak perlu diisi jika alamat adalah sama seperti di A2)</em>
            </span>
          </div>
          <VisuallyHiddenLabel htmlFor="business-address">Alamat Perusahaan</VisuallyHiddenLabel>
          <ControlledSegmented
            control={control}
            id="business-address"
            name="businessAddress"
            className="address-input address-input-a3"
            maxLength={117}
            columns={39}
            cellWidths={A3_CELL_WIDTHS}
            rowHeights={A3_ROW_HEIGHTS}
            aria-label="Alamat Perusahaan"
          />
          <AddressBottomRow className="address-bottom-a3" prefix="a3" control={control} />

          <div className="small-box-row small-box-row-a3">
            <span className="small-label label-peti">Peti Surat</span>
            <ControlledSegmented
              control={control}
              id="a3-po-box"
              name="a3.petiSurat"
              className="po-box-input"
              maxLength={6}
              cellWidth={18}
              cellHeight={17}
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="A3 Peti Surat"
            />
            <span className="small-label label-beg">No. Beg Berkunci</span>
            <ControlledSegmented
              control={control}
              id="a3-lock-bag"
              name="a3.begBerkunci"
              className="lock-bag-input"
              maxLength={5}
              cellWidth={17.6}
              cellHeight={17}
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="A3 Nombor Beg Berkunci"
            />
            <span className="small-label label-wdt">WDT</span>
            <ControlledSegmented
              control={control}
              id="a3-wdt"
              name="a3.wdt"
              className="wdt-input"
              maxLength={5}
              cellWidth={17.6}
              cellHeight={17}
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="A3 WDT bagi Sabah atau Sarawak"
            />
            <span className="wdt-note">(Bagi Sabah/Sarawak)</span>
          </div>

          <section className="cessation-section" aria-labelledby="a4-heading">
            <p id="a4-heading">
              <strong>A4.</strong>
              <span>
                Perusahaan ini *akan/telah (*potong mana yang tidak berkenaan) berhenti daripada
                menjadi majikan di bawah Akta Keselamatan Sosial Pekerja 1969. Sila lengkapkan
                maklumat yang berkenaan:
              </span>
            </p>

            <div className="cessation-option cessation-option-temporary">
              <BoxCheckbox
                type="radio"
                id="temporary-closure"
                value="temporary"
                aria-label="Tutup Sementara / Tiada pekerja mulai dari"
                {...register('cessation.type')}
              />
              <label htmlFor="temporary-closure">Tutup Sementara / Tiada pekerja mulai dari</label>
              <ControlledDateSelect
                control={control}
                id="temporary-start"
                name="cessation.temporaryStart"
                className="dotted-date-start"
                ariaLabel="Pilih tarikh mula tutup sementara"
                disabled={cessationType !== 'temporary'}
              />
              <span>sehingga</span>
              <ControlledDateSelect
                control={control}
                id="temporary-end"
                name="cessation.temporaryEnd"
                className="dotted-date-end"
                ariaLabel="Pilih tarikh tamat tutup sementara"
                disabled={cessationType !== 'temporary'}
              />
            </div>

            <div className="cessation-option cessation-option-permanent">
              <BoxCheckbox
                type="radio"
                id="permanent-closure"
                value="permanent"
                aria-label="Tamat perusahaan mulai dari"
                {...register('cessation.type')}
              />
              <label htmlFor="permanent-closure">Tamat perusahaan mulai dari</label>
              <ControlledDateSelect
                control={control}
                id="permanent-date"
                name="cessation.permanentDate"
                className="dotted-date-permanent"
                ariaLabel="Pilih tarikh tamat perusahaan"
                disabled={cessationType !== 'permanent'}
              />
            </div>
          </section>

          <div className="section-b-bar">
            <SectionBar>B.&nbsp;&nbsp;&nbsp;PENGESAHAN MAJIKAN / WAKIL MAJIKAN</SectionBar>
          </div>

          <p className="declaration-text">
            Saya dengan ini mengesahkan bahawa maklumat di atas adalah benar sepanjang pengetahuan dan
            kepercayaan saya.
          </p>

          <div className="signature-row">
            <label htmlFor="signature">Tandatangan :</label>
            <input type="hidden" {...register('confirmation.signature')} />
            <button
              type="button"
              id="signature"
              className="signature-capture-target"
              aria-label="Buka tandatangan digital"
              disabled={!signatureConsent}
              title={signatureConsent ? undefined : 'Tandakan kebenaran tandatangan digital terlebih dahulu.'}
              onClick={openSignatureModal}
            >
              {signatureImage ? <img src={signatureImage} alt="Tandatangan digital" /> : null}
            </button>
          </div>

          <div className="name-date-row">
            <label htmlFor="signatory-name">Nama:</label>
            <LineInput
              id="signatory-name"
              className="signatory-name-input"
              aria-label="Nama pengesah"
              {...uppercaseRegister('confirmation.name')}
            />
            <label className="date-label" htmlFor="confirmation-date">
              Tarikh:
            </label>
            <div className="confirmation-date-input">
              <ControlledDateBoxes id="confirmation-date" name="confirmation.date" label="Pilih tarikh pengesahan" control={control} />
            </div>
          </div>

          <div className="role-note" aria-label="Kategori wakil majikan">
            <p>{'*(Pengarah  Syarikat/Setiausaha  Syarikat/Tuan  Punya'}</p>
            <p>{'Tunggal/RakanKongsi/Pengerusi/Wakil  Yang  Diberikuasa'}</p>
            <p>{'Secara  Bertulis)'}</p>
            <p className="role-instruction">* Potong mana yang tidak berkenaan</p>
          </div>

          <div className="confirmation-field confirmation-kppn">
            <label htmlFor="kppn">No. KPPN:</label>
            <LineInput id="kppn" aria-label="No. KPPN" {...uppercaseRegister('confirmation.kppn')} />
          </div>
          <div className="confirmation-field confirmation-position">
            <label htmlFor="position">Jawatan:</label>
            <LineInput id="position" aria-label="Jawatan" {...uppercaseRegister('confirmation.position')} />
          </div>
          <div className="confirmation-field confirmation-phone">
            <label htmlFor="phone">No. Telefon Pejabat / No. Telefon Bimbit:</label>
            <LineInput id="phone" inputMode="tel" aria-label="No. Telefon Pejabat atau No. Telefon Bimbit" {...uppercaseRegister('confirmation.phone')} />
          </div>
          <div className="confirmation-field confirmation-fax">
            <label htmlFor="fax">No. Faks:</label>
            <LineInput id="fax" inputMode="tel" aria-label="No. Faks" {...uppercaseRegister('confirmation.fax')} />
          </div>
          <div className="confirmation-field confirmation-email">
            <label htmlFor="email">E-mel:</label>
            <LineInput id="email" inputMode="email" aria-label="Alamat e-mel" {...uppercaseRegister('confirmation.email')} />
          </div>

          <footer className="electronic-note">
            Tandatangan tidak diperlukan sekiranya borang ini dihantar melalui medium elektronik
            tertakluk kepada pengesahan oleh PERKESO
          </footer>
        </form>
        </div>
        {mirror}
      </main>
      {signatureModalOpen ? (
        <SignaturePadModal
          initialImage={signatureImage || ''}
          onSave={(value) => {
            if (!signatureConsent) return;
            setValue('confirmation.signature', value, { shouldDirty: true });
          }}
          onClose={() => setSignatureModalOpen(false)}
        />
      ) : null}
    </div>
  );
}
