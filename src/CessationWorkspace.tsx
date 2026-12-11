import { useCallback, useMemo, useState, type CSSProperties } from 'react';
import Borang1AForm, { usePaperScale } from './Borang1AForm';
import Sip3MirrorForm from './Sip3MirrorForm';
import {
  loadCessationDraft,
  saveCessationDraft,
  saveIncludeSip3,
} from './cessationStorage';
import type { Borang1AFormValues } from './schema';

export default function CessationWorkspace({
  includeSip3,
  onIncludeSip3Change,
  onNavigateHome,
}: {
  includeSip3: boolean;
  onIncludeSip3Change: (include: boolean) => void;
  onNavigateHome: () => void;
}) {
  const [initialValues] = useState(loadCessationDraft);
  const [formData, setFormData] = useState<Borang1AFormValues>(initialValues);
  const [notice, setNotice] = useState('');
  const paperScale = usePaperScale();

  const handleDataChange = useCallback((data: Borang1AFormValues) => {
    setFormData(data);
  }, []);

  const saveDraft = useCallback(() => {
    saveCessationDraft(formData);
    setNotice('Draf telah disimpan dalam PC ini menggunakan storan pelayar.');
    window.setTimeout(() => setNotice(''), 4000);
  }, [formData]);

  const downloadDraft = useCallback(() => {
    const blob = new Blob([JSON.stringify(formData, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'draf-pemberhentian-majikan-perkeso-keningau.json';
    link.click();
    URL.revokeObjectURL(url);
  }, [formData]);

  const mirror = useMemo(() => {
    if (!includeSip3) return null;
    return (
      <>
        <h2 className="mirror-heading no-print">Pratonton Borang SIP 3 — diisi secara serentak</h2>
        <div className="paper-viewport sip3-print-sheet" style={{ '--paper-scale': paperScale } as CSSProperties}>
          <Sip3MirrorForm data={formData} />
        </div>
      </>
    );
  }, [includeSip3, formData, paperScale]);

  return (
    <>
      {notice ? <div className="draft-notice no-print" role="status">{notice}</div> : null}
      <Borang1AForm
        initialValues={initialValues}
        includeSip3={includeSip3}
        mirror={mirror}
        onDataChange={handleDataChange}
        onIncludeSip3Change={(include) => {
          saveIncludeSip3(include);
          onIncludeSip3Change(include);
        }}
        onNavigateHome={onNavigateHome}
        onSaveDraft={saveDraft}
        onDownloadDraft={downloadDraft}
      />
    </>
  );
}
