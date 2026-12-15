import { describe, expect, it } from 'vitest';
import { normalizeCessationDraft } from './cessationStorage';
import { borang1ADefaultValues, borang1ASchema, type Borang1AFormValues } from './schema';

function validForm(): Borang1AFormValues {
  return {
    ...borang1ADefaultValues,
    employerCode: 'F9402000001A',
    registrationNumber: 'A123456789',
    companyName: 'SYARIKAT CONTOH SDN BHD',
    correspondenceAddress: 'LOT 1 JALAN CONTOH KUALA LUMPUR',
    a2: {
      poskod: '89008',
      negeri: 'SABAH',
      petiSurat: '',
      begBerkunci: '',
      wdt: '',
    },
    cessation: {
      type: 'temporary',
      temporaryStart: '2026-01-01',
      temporaryEnd: '2026-01-31',
      permanentDate: '',
    },
    confirmation: {
      signatureConsent: true,
      signature: '',
      name: 'AHMAD BIN ALI',
      date: '2026-02-11',
      kppn: 'KPPN123456',
      position: 'PENGARAH',
      phone: '087332578',
      fax: '',
      email: '',
    },
  };
}

describe('borang1ASchema', () => {
  it('accepts a completely blank form because fields are not mandatory', () => {
    expect(borang1ASchema.safeParse(borang1ADefaultValues).success).toBe(true);
  });

  it('accepts an alphanumeric PERKESO employer code with leading and trailing letters', () => {
    const data = validForm();
    data.employerCode = 'F9402000001A';
    expect(borang1ASchema.safeParse(data).success).toBe(true);
  });

  it('accepts a valid temporary closure form', () => {
    expect(borang1ASchema.safeParse(validForm()).success).toBe(true);
  });

  it('accepts a valid permanent cessation form', () => {
    const data = validForm();
    data.cessation = {
      type: 'permanent',
      temporaryStart: '',
      temporaryEnd: '',
      permanentDate: '2026-02-01',
    };

    expect(borang1ASchema.safeParse(data).success).toBe(true);
  });


  it('defaults signature consent to false and preserves it in drafts', () => {
    expect(normalizeCessationDraft({}).confirmation.signatureConsent).toBe(false);
    expect(
      normalizeCessationDraft({ confirmation: { signatureConsent: true } }).confirmation.signatureConsent,
    ).toBe(true);
  });

  it('normalizes imported draft text to uppercase without altering signature data', () => {
    const signature = 'data:image/png;base64,aBcDeF';
    const data = normalizeCessationDraft({
      employerCode: 'f9402000001a',
      companyName: 'syarikat huruf kecil',
      confirmation: { signature, name: 'nama kecil' },
    });

    expect(data.employerCode).toBe('F9402000001A');
    expect(data.companyName).toBe('SYARIKAT HURUF KECIL');
    expect(data.confirmation.name).toBe('NAMA KECIL');
    expect(data.confirmation.signature).toBe(signature);
  });

  it('rejects a malformed A2 postcode only when a value is supplied', () => {
    const data = validForm();
    data.a2.poskod = '123';

    const result = borang1ASchema.safeParse(data);
    expect(result.success).toBe(false);
    expect(result.error?.issues.some((issue) => issue.path.join('.') === 'a2.poskod')).toBe(true);
  });

  it('rejects an invalid ISO date', () => {
    const data = validForm();
    data.confirmation.date = '2026-02-31';

    const result = borang1ASchema.safeParse(data);
    expect(result.success).toBe(false);
    expect(result.error?.issues.some((issue) => issue.path.join('.') === 'confirmation.date')).toBe(true);
  });

  it('allows optional email to be empty but rejects malformed email', () => {
    expect(borang1ASchema.safeParse(validForm()).success).toBe(true);

    const data = validForm();
    data.confirmation.email = 'bukan-email';
    const invalid = borang1ASchema.safeParse(data);
    expect(invalid.success).toBe(false);
    expect(invalid.error?.issues.some((issue) => issue.path.join('.') === 'confirmation.email')).toBe(true);
  });
});
