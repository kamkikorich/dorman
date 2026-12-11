import { useEffect, useState, type ComponentProps, type CSSProperties } from 'react';
import { Controller, useForm, type Control, type Path } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { REGEXP_ONLY_DIGITS } from 'input-otp';
import { SegmentedInput } from './components/SegmentedInput';
import { BoxCheckbox, LineInput } from './components/controls';
import { sip1DefaultValues, sip1Schema, type Sip1FormValues } from './sip1Schema';

const SIP_REG_WIDTHS = [15.0, 15.0, 15.0, 15.0, 15.5, 14.5, 15.0, 14.5, 14.0, 15.0, 15.5, 14.5, 15.0, 14.5, 15.0, 15.0, 15.0, 15.0, 15.0, 14.0];
const SIP_COMPANY_WIDTHS = [17.28, 17.28, 17.28, 17.28, 17.6, 17.28, 17.92, 17.28, 17.6, 17.28, 17.6, 17.6, 17.6, 17.28, 17.6, 17.28, 17.6, 17.6, 17.28, 17.6, 17.28, 17.6, 17.6, 17.28, 17.6];
const SIP_A2_WIDTHS = [17.28, 18.56, 17.92, 17.92, 17.28, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 27.52];
const SIP_A3_WIDTHS = [17.92, 17.92, 17.92, 17.28, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92];
const SIP_PHONE_DIGIT_WIDTHS = [17.92, 17.92, 18.56, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92];
const SIP_MOBILE_DIGIT_WIDTHS = [17.92, 17.92, 18.56, 17.92, 18.56, 17.92, 16.0, 17.92, 18.56, 17.92, 17.92];
const SIP_MOBILE_ALT_WIDTHS = [17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 16.0, 17.92, 18.56, 17.92, 17.92];
const SIP_FAX_DIGIT_WIDTHS = [17.92, 18.56, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56, 17.92, 17.92, 18.56];
const SIP_DATE_CELL_WIDTHS = [17.4, 17.5, 17.5, 17.4, 17.4, 17.2, 17.1, 17.1];
const SIP_A2_PETI_WIDTHS = [17.92, 17.28, 18.56, 17.92, 17.92, 17.28];
const SIP_A2_BEG_WIDTHS = [17.92, 18.56, 17.92, 17.92, 18.56];
const SIP_A2_WDT_WIDTHS = [18.56, 19.2, 16.64, 17.92, 17.92];
const SIP_A3_PETI_WIDTHS = [18.56, 17.6, 18.24, 17.92, 17.92, 17.28];
const SIP_A3_BEG_WIDTHS = [17.28, 17.6, 17.6, 17.6, 17.28];
const SIP_A3_WDT_WIDTHS = [17.28, 17.6, 17.6, 17.6, 17.28];

type SegmentedProps = ComponentProps<typeof SegmentedInput>;

type ControlledSegmentedProps = Omit<SegmentedProps, 'name' | 'value' | 'onChange' | 'onBlur' | 'ref'> & {
  control: Control<Sip1FormValues>;
  name: Path<Sip1FormValues>;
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
        />
      )}
    />
  );
}

type ErrorEntry = { path: string; message: string };

function collectErrors(value: unknown, path: string[] = []): ErrorEntry[] {
  if (!value || typeof value !== 'object') return [];
  const record = value as Record<string, unknown>;
  if (typeof record.message === 'string') {
    return [{ path: path.join('.'), message: record.message }];
  }

  return Object.entries(record).flatMap(([key, child]) => collectErrors(child, [...path, key]));
}

const errorFieldIds: Record<string, string> = {
  registrationNumber: 'sip-registration-number',
  companyName: 'sip-company-name',
  correspondenceAddress: 'sip-correspondence-address',
  businessAddress: 'sip-business-address',
  'a2.poskod': 'sip-a2-poskod',
  'a2.negeri': 'sip-a2-negeri',
  'a2.petiSurat': 'sip-a2-po-box',
  'a2.begBerkunci': 'sip-a2-lock-bag',
  'a2.wdt': 'sip-a2-wdt',
  'a3.poskod': 'sip-a3-poskod',
  'a3.negeri': 'sip-a3-negeri',
  'a3.petiSurat': 'sip-a3-po-box',
  'a3.begBerkunci': 'sip-a3-lock-bag',
  'a3.wdt': 'sip-a3-wdt',
  'contact.phone': 'sip-phone',
  'contact.mobilePhone': 'sip-mobile-phone',
  'contact.mobilePhoneAlternative': 'sip-mobile-phone-alternative',
  'contact.fax': 'sip-fax',
  'contact.email': 'sip-email',
  'business.type': 'sip-business-type',
  'business.entity.sendirianBerhad': 'sip-entity-sendirian',
  'business.entity.berhad': 'sip-entity-berhad',
  'business.entity.perkongsianLiabilitiTerhad': 'sip-entity-plt',
  'business.entity.tuanpunyaanTunggal': 'sip-entity-tuan',
  'business.entity.tuanBerdaftarSsm': 'sip-entity-tuan-ssm',
  'business.entity.tuanBerdaftarAgensiLain': 'sip-entity-tuan-agensi',
  'business.entity.tuanTidakBerdaftar': 'sip-entity-tuan-tidak',
  'business.entity.perkongsianBerdaftarSsm': 'sip-entity-perkongsian-ssm',
  'business.entity.perkongsianBerdaftarAgensiLain': 'sip-entity-perkongsian-agensi',
  'business.entity.perkongsianTidakBerdaftar': 'sip-entity-perkongsian-tidak',
  'business.other': 'sip-business-other',
  'payment.portalPerkeso': 'sip-payment-portal',
  'payment.internetBanking': 'sip-payment-internet',
  'payment.cd': 'sip-payment-cd',
  'payment.monthlyContributionForm': 'sip-payment-monthly',
  'confirmation.signature': 'sip-signature',
  'confirmation.name': 'sip-signatory-name',
  'confirmation.kppn': 'sip-kppn',
  'confirmation.position': 'sip-position',
  'confirmation.date': 'sip-confirmation-date',
};

function ErrorSummary({ errors }: { errors: ErrorEntry[] }) {
  if (errors.length === 0) return null;

  return (
    <aside className="error-summary no-print" role="alert" aria-labelledby="sip-error-summary-title">
      <h2 id="sip-error-summary-title">Terdapat ralat dalam borang</h2>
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

function usePaperScale() {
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

export default function Sip1Form({ onNavigateBorang1A }: { onNavigateBorang1A: () => void }) {
  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitted, isSubmitSuccessful },
  } = useForm<Sip1FormValues>({
    resolver: zodResolver(sip1Schema),
    defaultValues: sip1DefaultValues,
    mode: 'onSubmit',
    reValidateMode: 'onChange',
  });

  useEffect(() => {
    const blurPrintFocus = () => {
      if (document.activeElement instanceof HTMLElement) document.activeElement.blur();
    };

    window.addEventListener('beforeprint', blurPrintFocus);
    return () => window.removeEventListener('beforeprint', blurPrintFocus);
  }, []);

  const errorEntries = collectErrors(errors);
  const paperScale = usePaperScale();

  const renderCheckbox = (
    id: string,
    name: Path<Sip1FormValues>,
    label: string,
    x: number,
    y: number,
    width = 18,
    height = 17.5,
  ) => (
    <BoxCheckbox
      type="checkbox"
      id={id}
      className="sip-checkbox"
      aria-label={label}
      style={{ left: x, top: y, width, height }}
      {...register(name)}
    />
  );

  return (
    <div className="app-shell">
      <header className="app-toolbar no-print">
        <div>
          <strong>Borang SIP 1</strong>
          <span>Borang Pendaftaran Majikan</span>
        </div>
        <div className="toolbar-actions">
          <button type="button" className="secondary-button" onClick={onNavigateBorang1A}>
            Borang 1A
          </button>
          <button type="button" className="secondary-button" onClick={() => reset()}>
            Set Semula
          </button>
          <button type="submit" form="borang-sip-1-form">
            Semak Borang
          </button>
          <button type="button" className="secondary-button" onClick={() => window.print()}>
            Cetak
          </button>
        </div>
      </header>

      <main className="paper-stage">
        {isSubmitted && errorEntries.length > 0 ? <ErrorSummary errors={errorEntries} /> : null}
        {isSubmitSuccessful ? (
          <aside className="success-summary no-print" role="status">
            Borang lengkap dan sah mengikut validasi semasa. Tiada data dihantar ke pelayan.
          </aside>
        ) : null}

        <div className="paper-viewport" style={{ '--paper-scale': paperScale } as CSSProperties}>
          <form
            id="borang-sip-1-form"
            className="borang-page sip1-page"
            aria-label="Borang SIP 1 Borang Pendaftaran Majikan"
            noValidate
            onSubmit={handleSubmit((data) => {
              console.info('Borang SIP 1 valid', data);
            })}
          >
            <img className="form-background" src="borang-sip-1-background.svg" alt="" aria-hidden="true" />

            <ControlledSegmented
              control={control}
              id="sip-registration-number"
              name="registrationNumber"
              className="sip-registration-input"
              maxLength={20}
              columns={20}
              cellWidths={SIP_REG_WIDTHS}
              cellHeight={18.2}
              aria-label="Nombor pendaftaran atau nombor pengenalan diri majikan"
            />

            <ControlledSegmented
              control={control}
              id="sip-company-name"
              name="companyName"
              className="sip-company-input"
              maxLength={50}
              columns={25}
              cellWidths={SIP_COMPANY_WIDTHS}
              rowHeights={[17.28, 17.28]}
              aria-label="Nama Perusahaan"
            />

            <ControlledSegmented
              control={control}
              id="sip-correspondence-address"
              name="correspondenceAddress"
              className="sip-address-input sip-address-a2"
              maxLength={114}
              columns={38}
              cellWidths={SIP_A2_WIDTHS}
              rowHeights={[17.92, 17.92, 21.12]}
              aria-label="Alamat surat-menyurat"
            />
            <ControlledSegmented
              control={control}
              id="sip-a2-poskod"
              name="a2.poskod"
              className="sip-a2-poskod"
              maxLength={5}
              columns={5}
              cellWidths={SIP_A2_WIDTHS}
              columnOffset={5}
              cellHeight={17.28}
              borderless
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="Poskod alamat surat-menyurat"
            />
            <ControlledSegmented
              control={control}
              id="sip-a2-negeri"
              name="a2.negeri"
              className="sip-a2-negeri"
              maxLength={20}
              columns={20}
              cellWidths={SIP_A2_WIDTHS}
              columnOffset={15}
              cellHeight={17.28}
              borderless
              aria-label="Negeri alamat surat-menyurat"
            />
            <ControlledSegmented
              control={control}
              id="sip-a2-po-box"
              name="a2.petiSurat"
              className="sip-a2-po-box"
              maxLength={6}
              cellWidths={SIP_A2_PETI_WIDTHS}
              cellHeight={18.56}
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="A2 Peti Surat"
            />
            <ControlledSegmented
              control={control}
              id="sip-a2-lock-bag"
              name="a2.begBerkunci"
              className="sip-a2-lock-bag"
              maxLength={5}
              cellWidths={SIP_A2_BEG_WIDTHS}
              cellHeight={18.56}
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="A2 Nombor Beg Berkunci"
            />
            <ControlledSegmented
              control={control}
              id="sip-a2-wdt"
              name="a2.wdt"
              className="sip-a2-wdt"
              maxLength={5}
              cellWidths={SIP_A2_WDT_WIDTHS}
              cellHeight={18.56}
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="A2 WDT bagi Sabah atau Sarawak"
            />

            <ControlledSegmented
              control={control}
              id="sip-business-address"
              name="businessAddress"
              className="sip-address-input sip-address-a3"
              maxLength={117}
              columns={39}
              cellWidths={SIP_A3_WIDTHS}
              rowHeights={[18.56, 17.92, 18.56]}
              aria-label="Alamat Perusahaan"
            />
            <ControlledSegmented
              control={control}
              id="sip-a3-poskod"
              name="a3.poskod"
              className="sip-a3-poskod"
              maxLength={5}
              columns={5}
              cellWidths={SIP_A3_WIDTHS}
              columnOffset={5}
              cellHeight={17.28}
              borderless
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="Poskod alamat perusahaan"
            />
            <ControlledSegmented
              control={control}
              id="sip-a3-negeri"
              name="a3.negeri"
              className="sip-a3-negeri"
              maxLength={20}
              columns={20}
              cellWidths={SIP_A3_WIDTHS}
              columnOffset={15}
              cellHeight={17.28}
              borderless
              aria-label="Negeri alamat perusahaan"
            />
            <ControlledSegmented
              control={control}
              id="sip-a3-po-box"
              name="a3.petiSurat"
              className="sip-a3-po-box"
              maxLength={6}
              cellWidths={SIP_A3_PETI_WIDTHS}
              cellHeight={17.28}
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="A3 Peti Surat"
            />
            <ControlledSegmented
              control={control}
              id="sip-a3-lock-bag"
              name="a3.begBerkunci"
              className="sip-a3-lock-bag"
              maxLength={5}
              cellWidths={SIP_A3_BEG_WIDTHS}
              cellHeight={17.28}
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="A3 Nombor Beg Berkunci"
            />
            <ControlledSegmented
              control={control}
              id="sip-a3-wdt"
              name="a3.wdt"
              className="sip-a3-wdt"
              maxLength={5}
              cellWidths={SIP_A3_WDT_WIDTHS}
              cellHeight={17.28}
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="A3 WDT bagi Sabah atau Sarawak"
            />

            <ControlledSegmented
              control={control}
              id="sip-phone"
              name="contact.phone"
              className="sip-phone-input"
              maxLength={13}
              columns={13}
              cellWidths={SIP_PHONE_DIGIT_WIDTHS}
              cellHeight={17.28}
              slotsBeforeGap={[2]}
              gapWidth={17.92}
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="No. Telefon"
            />
            <ControlledSegmented
              control={control}
              id="sip-mobile-phone"
              name="contact.mobilePhone"
              className="sip-mobile-input"
              maxLength={11}
              columns={11}
              cellWidths={SIP_MOBILE_DIGIT_WIDTHS}
              cellHeight={17.28}
              slotsBeforeGap={[2]}
              gapWidth={17.92}
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="No. Telefon Bimbit"
            />
            <ControlledSegmented
              control={control}
              id="sip-mobile-phone-alternative"
              name="contact.mobilePhoneAlternative"
              className="sip-mobile-alt-input"
              maxLength={12}
              columns={12}
              cellWidths={SIP_MOBILE_ALT_WIDTHS}
              cellHeight={17.92}
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="No. Telefon Bimbit kedua"
            />
            <ControlledSegmented
              control={control}
              id="sip-fax"
              name="contact.fax"
              className="sip-fax-input"
              maxLength={13}
              columns={13}
              cellWidths={SIP_FAX_DIGIT_WIDTHS}
              cellHeight={17.28}
              slotsBeforeGap={[2]}
              gapWidth={17.92}
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="No. Faks"
            />
            <LineInput
              id="sip-email"
              className="sip-line-input sip-email-input"
              inputMode="email"
              aria-label="E-mel"
              {...register('contact.email')}
            />

            <LineInput
              id="sip-business-type"
              className="sip-line-input sip-business-type-input"
              aria-label="Jenis Perusahaan"
              {...register('business.type')}
            />
            {renderCheckbox('sip-entity-sendirian', 'business.entity.sendirianBerhad', 'Sendirian Berhad', 125.1, 634.4, 17.6, 17.4)}
            {renderCheckbox('sip-entity-berhad', 'business.entity.berhad', 'Berhad', 262.1, 631.7, 17, 17.4)}
            {renderCheckbox('sip-entity-plt', 'business.entity.perkongsianLiabilitiTerhad', 'Perkongsian Liabiliti Terhad', 126.2, 657, 17.6, 17.6)}
            {renderCheckbox('sip-entity-tuan', 'business.entity.tuanpunyaanTunggal', 'Tuanpunyaan Tunggal', 384, 622.4, 18.9, 17.4)}
            {renderCheckbox('sip-entity-tuan-ssm', 'business.entity.tuanBerdaftarSsm', 'Tuanpunyaan Tunggal berdaftar dengan SSM', 384, 640.5, 18.9, 17.4)}
            {renderCheckbox('sip-entity-tuan-agensi', 'business.entity.tuanBerdaftarAgensiLain', 'Tuanpunyaan Tunggal berdaftar dengan agensi lain', 384.2, 658.6, 18.6, 17.4)}
            {renderCheckbox('sip-entity-tuan-tidak', 'business.entity.tuanTidakBerdaftar', 'Tuanpunyaan Tunggal tidak berdaftar', 383.8, 675.4, 20.3, 18.2)}
            {renderCheckbox('sip-entity-perkongsian-ssm', 'business.entity.perkongsianBerdaftarSsm', 'Perkongsian berdaftar dengan SSM', 586.6, 641.6, 18.7, 17.4)}
            {renderCheckbox('sip-entity-perkongsian-agensi', 'business.entity.perkongsianBerdaftarAgensiLain', 'Perkongsian berdaftar dengan agensi lain', 586.6, 659.5, 18.7, 17.6)}
            {renderCheckbox('sip-entity-perkongsian-tidak', 'business.entity.perkongsianTidakBerdaftar', 'Perkongsian tidak berdaftar', 586.6, 677.6, 18.6, 17.4)}
            <LineInput
              id="sip-business-other"
              className="sip-line-input sip-business-other-input"
              aria-label="Lain-lain jenis perusahaan"
              {...register('business.other')}
            />

            {renderCheckbox('sip-payment-portal', 'payment.portalPerkeso', 'Portal PERKESO', 237.8, 724.2, 17.6, 17.4)}
            {renderCheckbox('sip-payment-internet', 'payment.internetBanking', 'Perbankan Internet', 366.4, 723.2, 17.6, 17.4)}
            {renderCheckbox('sip-payment-cd', 'payment.cd', 'CD', 488.2, 722.9, 17.6, 17.6)}
            {renderCheckbox('sip-payment-monthly', 'payment.monthlyContributionForm', 'Borang Caruman Bulanan', 579, 722.2, 20.3, 18.2)}

            <LineInput
              id="sip-signature"
              className="sip-line-input sip-signature-input"
              aria-label="Tandatangan"
              {...register('confirmation.signature')}
            />
            <LineInput
              id="sip-signatory-name"
              className="sip-line-input sip-signatory-name-input"
              aria-label="Nama Majikan atau Nama Wakil Majikan"
              {...register('confirmation.name')}
            />
            <LineInput
              id="sip-kppn"
              className="sip-line-input sip-kppn-input"
              aria-label="No. KPPN"
              {...register('confirmation.kppn')}
            />
            <LineInput
              id="sip-position"
              className="sip-line-input sip-position-input"
              aria-label="Jawatan"
              {...register('confirmation.position')}
            />
            <ControlledSegmented
              control={control}
              id="sip-confirmation-date"
              name="confirmation.date"
              className="sip-date-input"
              maxLength={8}
              columns={8}
              cellWidths={SIP_DATE_CELL_WIDTHS}
              cellHeight={17.28}
              slotsBeforeGap={[1, 3]}
              gapWidths={{ 1: 15.8, 3: 21.4 }}
              inputMode="numeric"
              pattern={REGEXP_ONLY_DIGITS}
              aria-label="Tarikh dalam format hari bulan tahun"
            />
          </form>
        </div>
      </main>
    </div>
  );
}
