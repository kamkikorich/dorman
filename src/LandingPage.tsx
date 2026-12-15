export default function LandingPage({
  includeSip3,
  onIncludeSip3Change,
  onStart,
}: {
  includeSip3: boolean;
  onIncludeSip3Change: (include: boolean) => void;
  onStart: () => void;
}) {
  return (
    <main className="landing-shell">
      <section className="landing-hero">
        <div className="landing-hero-content">
          <div className="landing-brand-row">
            <img src="portal-logo.svg" alt="Logo Portal Borang Pemberhentian Majikan" />
            <div>
              <span>PERKESO KENINGAU</span>
              <strong>Portal Borang Pemberhentian Majikan</strong>
            </div>
          </div>
          <h1>Satu pengisian. Dua borang rasmi. Satu cetakan A4.</h1>
          <p>
            Sistem ini membantu majikan menyediakan Borang 1A dan Borang SIP 3 untuk urusan
            pemberhentian sebagai majikan, khusus untuk rujukan Pejabat PERKESO Keningau.
          </p>
          <div className="landing-actions">
            <button type="button" onClick={onStart}>
              Mula Isi Borang
            </button>
            <label className="landing-include-toggle">
              <input type="checkbox" checked={includeSip3} onChange={(event) => onIncludeSip3Change(event.target.checked)} />
              Sertakan Borang SIP 3 dalam cetakan
            </label>
          </div>
        </div>
        <aside className="landing-notice-card" aria-label="Nota penting">
          <span>NOTA RASMI</span>
          <strong>Tempoh 30 hari</strong>
          <p>
            Borang 1A bagi Akta 4 dan Borang SIP 3 bagi Akta 800 perlu dikemukakan bersama dokumen
            berkaitan dalam tempoh 30 hari dari tarikh pemberhentian melalui Portal ASSIST.
          </p>
        </aside>
      </section>

      <section className="landing-feature-grid" aria-label="Ciri utama">
        <article>
          <span>01</span>
          <h2>Isi Sekali Sahaja</h2>
          <p>Maklumat syarikat, alamat, tarikh dan pengesahan dikongsi secara automatik antara Borang 1A dan SIP 3.</p>
        </article>
        <article>
          <span>02</span>
          <h2>Kotak Tepat</h2>
          <p>Input aksara menggunakan ukuran grid borang asal supaya huruf besar berada di tengah kotak cetakan.</p>
        </article>
        <article>
          <span>03</span>
          <h2>Tandatangan Digital</h2>
          <p>Tandatangan boleh dilukis menggunakan tetikus atau skrin sentuh dan akan muncul pada kedua-dua borang.</p>
        </article>
        <article>
          <span>04</span>
          <h2>Cetak / PDF A4</h2>
          <p>Satu butang cetak menghasilkan kedua-dua borang dalam satu kerja cetak, setiap borang pada halaman A4 berasingan.</p>
        </article>
      </section>

      <section className="landing-corporate-panel">
        <div>
          <span className="panel-kicker">CAWANGAN KHUSUS</span>
          <h2>Pejabat PERKESO Keningau</h2>
          <address>
            Tingkat 1 &amp; 2, Lot 22, Blok B,<br />
            ADIKA Commercial Complex,<br />
            Peti Surat 704, 89008 Keningau, Sabah
          </address>
        </div>
        <dl>
          <div>
            <dt>Telefon</dt>
            <dd>087-332 578</dd>
          </div>
          <div>
            <dt>Faks</dt>
            <dd>087-336 722</dd>
          </div>
          <div>
            <dt>E-mel</dt>
            <dd>pkskeningau@perkeso.gov.my</dd>
          </div>
          <div>
            <dt>Talian Khidmat Pelanggan</dt>
            <dd>1-300-22-8000</dd>
          </div>
        </dl>
      </section>

      <section className="landing-process" aria-label="Aliran penggunaan">
        <h2>Aliran ringkas</h2>
        <ol>
          <li>Pilih sama ada Borang SIP 3 perlu disertakan.</li>
          <li>Isi Borang 1A; pratonton SIP 3 dikemas kini secara serentak.</li>
          <li>Gunakan pemilih tarikh dan tandatangan digital tanpa menaip manual.</li>
          <li>Simpan draf pada PC, muat turun data JSON sebagai sandaran, atau muat naik semula fail tersebut.</li>
          <li>Cetak atau pilih “Save as PDF” dalam dialog cetak untuk menyimpan PDF A4.</li>
        </ol>
      </section>
    </main>
  );
}
