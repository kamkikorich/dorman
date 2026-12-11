import { REGEXP_ONLY_DIGITS } from 'input-otp';
import {
  A2_CELL_WIDTHS,
  A2_ROW_HEIGHTS,
  A3_CELL_WIDTHS,
  A3_ROW_HEIGHTS,
  COMPANY_NAME_CELL_WIDTHS,
  CONFIRMATION_DATE_CELL_WIDTHS,
  REGISTRATION_CELL_WIDTHS,
  sumWidths,
} from './Borang1AForm';
import { formatIsoDate, isoToCompactDate } from './components/DatePicker';
import { BoxCheckbox, LineInput } from './components/controls';
import { SegmentedInput } from './components/SegmentedInput';
import type { Borang1AFormValues } from './schema';

const SIP3_EMPLOYER_CODE_CELL_WIDTHS = [18, 18, 18, 18, 19, 18, 18, 18, 18, 18, 19, 17];

function MirrorSegmented(props: Parameters<typeof SegmentedInput>[0]) {
  return <SegmentedInput {...props} readOnly tabIndex={-1} onChange={() => undefined} />;
}

function AddressMirrorRow({ prefix, data }: { prefix: 'a2' | 'a3'; data: Borang1AFormValues }) {
  const cellWidths = prefix === 'a2' ? A2_CELL_WIDTHS : A3_CELL_WIDTHS;
  const postcodeOffset = 5;
  const stateOffset = 14;
  const values = data[prefix];

  return (
    <div className={`address-bottom-row address-bottom-${prefix}`} style={{ width: sumWidths(cellWidths) }}>
      <MirrorSegmented
        className="poskod-input"
        value={values.poskod}
        maxLength={5}
        columns={5}
        cellWidths={cellWidths}
        columnOffset={postcodeOffset}
        cellHeight={17.5}
        style={{ left: sumWidths(cellWidths.slice(0, postcodeOffset)) }}
        borderless
        inputMode="numeric"
        pattern={REGEXP_ONLY_DIGITS}
        aria-hidden="true"
      />
      <MirrorSegmented
        className="negeri-input"
        value={values.negeri}
        maxLength={20}
        columns={20}
        cellWidths={cellWidths}
        columnOffset={stateOffset}
        cellHeight={17.5}
        style={{ left: sumWidths(cellWidths.slice(0, stateOffset)) }}
        borderless
        aria-hidden="true"
      />
    </div>
  );
}

function SmallBoxesMirrorRow({ prefix, data }: { prefix: 'a2' | 'a3'; data: Borang1AFormValues }) {
  const values = data[prefix];
  return (
    <div className={`small-box-row small-box-row-${prefix}`} aria-hidden="true">
      <MirrorSegmented
        className="po-box-input"
        value={values.petiSurat}
        maxLength={6}
        cellWidth={18}
        cellHeight={prefix === 'a2' ? 17.5 : 17}
        inputMode="numeric"
        pattern={REGEXP_ONLY_DIGITS}
      />
      <MirrorSegmented
        className="lock-bag-input"
        value={values.begBerkunci}
        maxLength={5}
        cellWidth={17.6}
        cellHeight={prefix === 'a2' ? 17.5 : 17}
        inputMode="numeric"
        pattern={REGEXP_ONLY_DIGITS}
      />
      <MirrorSegmented
        className="wdt-input"
        value={values.wdt}
        maxLength={5}
        cellWidth={17.6}
        cellHeight={prefix === 'a2' ? 17.5 : 17}
        inputMode="numeric"
        pattern={REGEXP_ONLY_DIGITS}
      />
    </div>
  );
}

export default function Sip3MirrorForm({ data }: { data: Borang1AFormValues }) {
  const confirmationDate = isoToCompactDate(data.confirmation.date);

  return (
    <div className="borang-page sip3-mirror-page" aria-label="Pratonton Borang SIP 3">
      <img className="form-background" src="borang-sip-3-background.svg" alt="" aria-hidden="true" />
      <img className="sip3-clean-logo" src="perkeso-logo.png" alt="" aria-hidden="true" />

      <section className="employer-code-panel" aria-hidden="true">
        <MirrorSegmented
          value={data.employerCode.slice(0, 12)}
          maxLength={12}
          columns={12}
          cellWidths={SIP3_EMPLOYER_CODE_CELL_WIDTHS}
          cellHeight={17.5}
          style={{ left: 103 }}
        />
      </section>

      <MirrorSegmented
        className="registration-input"
        value={data.registrationNumber}
        maxLength={20}
        columns={20}
        cellWidths={REGISTRATION_CELL_WIDTHS}
        cellHeight={17.5}
        aria-hidden="true"
      />

      <MirrorSegmented
        className="company-name-input"
        value={data.companyName}
        maxLength={50}
        columns={25}
        cellWidths={COMPANY_NAME_CELL_WIDTHS}
        rowHeights={[17.6, 17.6]}
        aria-hidden="true"
      />

      <MirrorSegmented
        className="address-input address-input-a2"
        value={data.correspondenceAddress}
        maxLength={117}
        columns={39}
        cellWidths={A2_CELL_WIDTHS}
        rowHeights={A2_ROW_HEIGHTS}
        aria-hidden="true"
      />
      <AddressMirrorRow prefix="a2" data={data} />
      <SmallBoxesMirrorRow prefix="a2" data={data} />

      <MirrorSegmented
        className="address-input address-input-a3"
        value={data.businessAddress}
        maxLength={117}
        columns={39}
        cellWidths={A3_CELL_WIDTHS}
        rowHeights={A3_ROW_HEIGHTS}
        aria-hidden="true"
      />
      <AddressMirrorRow prefix="a3" data={data} />
      <SmallBoxesMirrorRow prefix="a3" data={data} />

      <section className="cessation-section" aria-hidden="true">
        <p>
          <strong>A4.</strong>
          <span>
            Perusahaan ini *akan/telah (*potong mana yang tidak berkenaan) berhenti daripada
            menjadi majikan di bawah Akta Sistem Insurans Pekerjaan 2017. Sila lengkapkan
            maklumat yang berkenaan:
          </span>
        </p>
        <div className="cessation-option cessation-option-temporary">
          <BoxCheckbox type="radio" checked={data.cessation.type === 'temporary'} readOnly tabIndex={-1} />
          <label>Tutup Sementara / Tiada pekerja mulai dari</label>
          <span className="dotted-date static-date-value">{formatIsoDate(data.cessation.temporaryStart)}</span>
          <span>sehingga</span>
          <span className="dotted-date static-date-value">{formatIsoDate(data.cessation.temporaryEnd)}</span>
        </div>
        <div className="cessation-option cessation-option-permanent">
          <BoxCheckbox type="radio" checked={data.cessation.type === 'permanent'} readOnly tabIndex={-1} />
          <label>Tamat perusahaan mulai dari</label>
          <span className="dotted-date static-date-value">{formatIsoDate(data.cessation.permanentDate)}</span>
        </div>
      </section>

      <div className="signature-row" aria-hidden="true">
        <label>Tandatangan :</label>
        <span className="static-signature-line">
          {data.confirmation.signature ? <img src={data.confirmation.signature} alt="" /> : null}
        </span>
      </div>

      <div className="name-date-row" aria-hidden="true">
        <label>Nama:</label>
        <LineInput className="signatory-name-input" value={data.confirmation.name} readOnly tabIndex={-1} />
        <label className="date-label">Tarikh:</label>
        <div className="confirmation-date-input">
          <MirrorSegmented
            className="date-boxes"
            value={confirmationDate}
            maxLength={8}
            cellWidths={CONFIRMATION_DATE_CELL_WIDTHS}
            cellHeight={17.5}
            inputMode="numeric"
            pattern={REGEXP_ONLY_DIGITS}
            slotsBeforeGap={[1, 3]}
            gapWidth={12.6}
          />
        </div>
      </div>

      <div className="confirmation-field confirmation-kppn" aria-hidden="true">
        <label>No. KPPN:</label>
        <LineInput value={data.confirmation.kppn} readOnly tabIndex={-1} />
      </div>
      <div className="confirmation-field confirmation-position" aria-hidden="true">
        <label>Jawatan:</label>
        <LineInput value={data.confirmation.position} readOnly tabIndex={-1} />
      </div>
      <div className="confirmation-field confirmation-phone" aria-hidden="true">
        <label>No. Telefon Pejabat / No. Telefon Bimbit:</label>
        <LineInput value={data.confirmation.phone} readOnly tabIndex={-1} />
      </div>
      <div className="confirmation-field confirmation-fax" aria-hidden="true">
        <label>No. Faks:</label>
        <LineInput value={data.confirmation.fax} readOnly tabIndex={-1} />
      </div>
      <div className="confirmation-field confirmation-email" aria-hidden="true">
        <label>E-mel:</label>
        <LineInput value={data.confirmation.email} readOnly tabIndex={-1} />
      </div>
    </div>
  );
}
