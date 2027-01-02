// Demo PulsaKu: meniru halaman PHP dan trigger database, datanya disimpan di localStorage browser
const KUNCI = 'demo-pulsaku';
const awal = () => ({ ...structuredClone(DATA_AWAL), admin: { password: 'admin123', pemulihan: 'PULSA-2026' } });
let db;
try { db = JSON.parse(localStorage.getItem(KUNCI)); } catch (x) {}
db = db || awal();
const simpanDb = () => { try { localStorage.setItem(KUNCI, JSON.stringify(db)); } catch (x) {} };
const baca = k => { try { return JSON.parse(sessionStorage.getItem(k)); } catch (x) { return null; } };
const tulis = (k, v) => { try { v === null ? sessionStorage.removeItem(k) : sessionStorage.setItem(k, JSON.stringify(v)); } catch (x) {} };
const e = v => String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rupiah = n => 'Rp ' + Number(n || 0).toLocaleString('id-ID');
const sekarang = () => new Date().toLocaleString('sv-SE');
const halaman = document.body.dataset.halaman;
const q = new URLSearchParams(location.search);
const id = +q.get('id') || 0;
const TB = { customer: ['tblcustomer', 'idCustomer', 'Customer'], mitra: ['tblmitra', 'idMitra', 'Mitra'], paket: ['tblpaket', 'idPaket', 'Paket'] };
const cari = (jenis, v) => db[TB[jenis][0]].find(r => r[TB[jenis][1]] === +v);
const baru = (tabel, pk) => Math.max(0, ...db[tabel].map(r => r[pk])) + 1;
const saldo = idm => db.tblsaldomitra.find(s => s.idMitra === +idm);
const dompet = idc => db.tblpulsakuotacustomer.find(s => s.idCustomer === +idc);
const aktifCustomer = () => db.tblcustomer.filter(r => r.statusAktif === '1');
const aktifMitra = () => db.tblmitra.filter(r => r.statusAktif === '1' && r.statusVerifikasi === '1');
const aktifPaket = () => db.tblpaket.filter(r => r.statusAktif === '1');
const opsi = (list, aktif, kosong) => (kosong ? '<option value="">Pilih</option>' : '') + list.map(([v, t]) => `<option value="${e(v)}"${String(v) === String(aktif ?? '') ? ' selected' : ''}>${e(t)}</option>`).join('');
function ke(u, pesan, jenis = 'sukses') { if (pesan) tulis(KUNCI + '-pesan', [pesan, jenis]); simpanDb(); location.href = u; }
const gagal = (u, pesan) => ke(u, pesan, 'gagal');

function tampil(judul, isi) {
  const s = baca(KUNCI), p = s?.peran;
  let nav = '';
  if (p) {
    const menu = p === 'admin' ? [['index.html', 'Dashboard'], ['data.html?t=paket', 'Paket'], ['data.html?t=customer', 'Customer'], ['data.html?t=mitra', 'Mitra'], ['transaksi.html?t=pulsa', 'Jual pulsa'], ['transaksi.html?t=paket', 'Jual paket'], ['transaksi.html?t=saldo', 'Isi saldo'], ['laporan.html', 'Laporan'], ['keamanan.html', 'Keamanan']]
      : [['akun.html', 'Akun saya'], ['profil.html', 'Profil'], ...(p === 'mitra' ? [['laporan.html', 'Laporan']] : [])];
    nav = `<nav><b>PulsaKu</b>${[...menu, ['login.html?keluar=1', 'Keluar']].map(([u, n]) => `<a href="${u}">${n}</a>`).join('')}</nav>`;
  }
  const m = baca(KUNCI + '-pesan'); tulis(KUNCI + '-pesan', null);
  document.body.insertAdjacentHTML('afterbegin', `<div class="demo-bar">VERSI DEMO: data hanya simulasi dan tersimpan di browser ini.<button id="reset">Reset data</button></div>${nav}<main><h1>${e(judul)}</h1>${m ? `<p class="pesan ${m[1]}">${e(m[0])}</p>` : ''}${isi}</main><footer>PulsaKu, sistem penjualan pulsa dan paket data</footer>`);
  document.getElementById('reset').onclick = () => { try { localStorage.removeItem(KUNCI); } catch (x) {} tulis(KUNCI, null); location.href = 'login.html'; };
  document.querySelector('[data-cetak]')?.addEventListener('click', () => window.print());
}
function padaKirim(fn) {
  document.querySelectorAll('form[data-post]').forEach(f => f.addEventListener('submit', ev => {
    ev.preventDefault();
    if (f.dataset.konfirmasi && !confirm(f.dataset.konfirmasi)) return;
    const d = new FormData(f);
    if (ev.submitter?.name) d.set(ev.submitter.name, ev.submitter.value);
    fn(d);
  }));
}
const isi = (d, k) => String(d.get(k) ?? '').trim();
const emailSah = v => /^\S+@\S+\.\S+$/.test(v);
const hpSah = v => /^08\d{8,10}$/.test(v);

// Sama seperti includes/proses.php ditambah trigger database
function konfirmasi(t, idTrx, idMitraDipilih) {
  const r = db['tbltransaksi' + t].find(x => x['idTransaksi' + TB_T[t]] === idTrx && x.statusTransaksi === 'diproses');
  if (!r) return 'Transaksi sudah diproses atau tidak ada.';
  if (t !== 'saldo' && cari('customer', r.idCustomer)?.statusAktif !== '1') return 'Customer tidak aktif.';
  const idm = +(r.idMitra || idMitraDipilih || 0);
  if (t !== 'paket' && !aktifMitra().some(m => m.idMitra === idm)) return 'Pilih mitra yang aktif dan terverifikasi.';
  if (t === 'pulsa') {
    if (saldo(idm).saldoMitra < r.jumlahPulsa) return 'Saldo mitra tidak cukup.';
    saldo(idm).saldoMitra -= r.jumlahPulsa; dompet(r.idCustomer).pulsaCustomer += r.jumlahPulsa; r.idMitra = idm;
  } else if (t === 'paket') {
    const p = cari('paket', r.idPaket), w = dompet(r.idCustomer);
    if (w.pulsaCustomer < p.hargaPaket) return 'Pulsa customer tidak cukup.';
    w.pulsaCustomer -= p.hargaPaket; w.kuotaCustomer += p.kuota;
  } else saldo(idm).saldoMitra += r.jumlahSaldo;
  r.statusTransaksi = 'selesai';
}
const TB_T = { pulsa: 'Pulsa', paket: 'Paket', saldo: 'Saldo' };
function tambahTransaksi(t, data) {
  const pk = 'idTransaksi' + TB_T[t];
  db['tbltransaksi' + t].push({ [pk]: baru('tbltransaksi' + t, pk), ...data, waktuTransaksi: sekarang(), statusTransaksi: 'diproses', statusAktif: '1' });
}
function buatAkun(peran, d, password) {
  if (peran === 'customer') {
    const idc = baru('tblcustomer', 'idCustomer');
    db.tblcustomer.push({ idCustomer: idc, namaCustomer: d.nama, nomorHpCustomer: d.hp, emailCustomer: d.email, passwordCustomer: password, statusAktif: '1' });
    db.tblpulsakuotacustomer.push({ idPulsaKuotaCustomer: idc, idCustomer: idc, pulsaCustomer: 0, kuotaCustomer: 0 });
  } else {
    const idm = baru('tblmitra', 'idMitra');
    db.tblmitra.push({ idMitra: idm, namaMitra: d.nama, emailMitra: d.email, passwordMitra: password, statusVerifikasi: '0', statusAktif: '1' });
    db.tblsaldomitra.push({ idSaldoMitra: idm, idMitra: idm, saldoMitra: 0 });
  }
}
function cekAkun(peran, d, idSendiri = 0) {
  const [tabel, pk, P] = TB[peran];
  if (!d.nama || d.nama.length > 255) return 'Nama wajib diisi (maksimal 255 karakter).';
  if (!emailSah(d.email)) return 'Format email tidak valid.';
  if (db[tabel].some(r => r['email' + P] === d.email && r[pk] !== idSendiri)) return 'Email sudah terdaftar.';
  if (peran === 'customer') {
    if (!hpSah(d.hp)) return 'Nomor HP harus diawali 08, 10 sampai 12 angka.';
    if (db[tabel].some(r => r.nomorHpCustomer === d.hp && r[pk] !== idSendiri)) return 'Nomor HP sudah terdaftar.';
  }
}
const isianAkun = (peran, d = {}) => `<label>Nama <input name="nama" value="${e(d.nama)}" required></label><label>Email <input type="email" name="email" value="${e(d.email)}" required></label>${peran === 'customer' ? `<label>Nomor HP <input type="tel" name="hp" pattern="08[0-9]{8,10}" value="${e(d.hp)}" required></label>` : ''}`;
const ambilIsian = d => ({ nama: isi(d, 'nama'), email: isi(d, 'email'), hp: isi(d, 'hp') });

const HALAMAN = {};
HALAMAN.login = () => {
  if (q.get('keluar')) tulis(KUNCI, null);
  tampil('Masuk', `<form data-post class="kartu"><label>Masuk sebagai <select name="peran"><option value="customer">Customer</option><option value="mitra">Mitra</option><option value="admin">Admin</option></select></label>
<label>Email (customer boleh nomor HP, admin: username) <input name="username" required></label><label>Password <input type="password" name="password" required></label>
<button>Masuk</button> <a href="lupa_password.html">Lupa password?</a> | <a href="daftar.html">Daftar akun</a></form>
<div class="kartu"><b>Akun demo</b><br>Admin: admin / admin123<br>Customer: widi@gmail.com / widi123<br>Mitra: fitri@gmail.com / fitri123</div>`);
  padaKirim(d => {
    const peran = d.get('peran'), user = isi(d, 'username'), pass = d.get('password');
    let idu = null;
    if (peran === 'admin') { if (user === 'admin' && pass === db.admin.password) idu = 0; }
    else {
      const [tabel, pk, P] = TB[peran];
      const r = db[tabel].find(x => (x['email' + P] === user || (peran === 'customer' && x.nomorHpCustomer === user)) && x['password' + P] === pass && x.statusAktif === '1' && (peran !== 'mitra' || x.statusVerifikasi === '1'));
      if (r) idu = r[pk];
    }
    if (idu === null) return gagal('login.html', 'Login gagal. Periksa peran, username, dan password. Akun harus aktif, dan mitra harus sudah diverifikasi.');
    tulis(KUNCI, { peran, id: idu }); ke(peran === 'admin' ? 'index.html' : 'akun.html');
  });
};
HALAMAN.daftar = () => {
  const peran = q.get('peran') === 'mitra' ? 'mitra' : 'customer';
  tampil('Daftar ' + peran, `<p>Daftar sebagai <a href="daftar.html?peran=customer">customer</a> atau <a href="daftar.html?peran=mitra">mitra</a>.</p>
<form data-post class="kartu">${isianAkun(peran)}<label>Password <input type="password" name="password" minlength="6" required></label><label>Ulangi password <input type="password" name="ulang" minlength="6" required></label><button>Daftar</button> <a href="login.html">Kembali</a></form>`);
  padaKirim(d => {
    const data = ambilIsian(d), pass = d.get('password'), url = 'daftar.html?peran=' + peran;
    const salah = cekAkun(peran, data) || (pass.length < 6 || pass !== d.get('ulang') ? 'Password minimal 6 karakter dan kedua isian harus sama.' : '');
    if (salah) return gagal(url, salah);
    buatAkun(peran, data, pass);
    ke('login.html', peran === 'mitra' ? 'Pendaftaran berhasil. Tunggu verifikasi admin sebelum masuk.' : 'Pendaftaran berhasil. Silakan masuk.');
  });
};
HALAMAN.lupa_password = () => {
  tampil('Lupa password', `<p>Customer dan mitra: hubungi admin untuk mengganti password. Formulir ini khusus admin.</p><p>Kode pemulihan demo: PULSA-2026</p>
<form data-post class="kartu"><label>Kode pemulihan <input name="kode" required></label><label>Password baru <input type="password" name="baru" minlength="6" required></label><label>Ulangi password baru <input type="password" name="ulang" minlength="6" required></label><button>Ganti password</button> <a href="login.html">Kembali</a></form>`);
  padaKirim(d => {
    if (d.get('kode') !== db.admin.pemulihan) return gagal('lupa_password.html', 'Kode pemulihan salah.');
    if (d.get('baru').length < 6 || d.get('baru') !== d.get('ulang')) return gagal('lupa_password.html', 'Password minimal 6 karakter dan kedua isian harus sama.');
    db.admin.password = d.get('baru'); ke('login.html', 'Password diganti. Silakan masuk.');
  });
};
HALAMAN.keamanan = () => {
  tampil('Keamanan admin', `<form data-post class="kartu"><label>Password saat ini <input type="password" name="lama" required></label><label>Password baru (kosongkan jika tetap) <input type="password" name="baru" minlength="6"></label><label>Kode pemulihan baru (kosongkan jika tetap) <input name="kode" minlength="8"></label><button>Simpan</button></form>`);
  padaKirim(d => {
    const baruP = d.get('baru'), kode = d.get('kode'), u = 'keamanan.html';
    if (d.get('lama') !== db.admin.password) return gagal(u, 'Password saat ini salah.');
    if (!baruP && !kode) return gagal(u, 'Isi password baru atau kode pemulihan baru.');
    if (kode === 'PULSA-2026') return gagal(u, 'Kode pemulihan tidak boleh kode bawaan.');
    if (baruP) db.admin.password = baruP;
    if (kode) db.admin.pemulihan = kode;
    ke(u, 'Pengaturan keamanan disimpan.');
  });
};
HALAMAN.index = () => {
  const n = (t, f) => db[t].filter(f).length, proses = r => r.statusTransaksi === 'diproses' && r.statusAktif === '1', aktif = r => r.statusAktif === '1';
  tampil('Dashboard', `<div class="ringkas">${[['Paket aktif', n('tblpaket', aktif)], ['Customer aktif', n('tblcustomer', aktif)], ['Mitra aktif', n('tblmitra', aktif)], ['Pulsa diproses', n('tbltransaksipulsa', proses)], ['Paket diproses', n('tbltransaksipaket', proses)], ['Saldo diproses', n('tbltransaksisaldo', proses)]].map(([l, v]) => `<div><strong>${v}</strong>${l}</div>`).join('')}</div>`);
};

// ---------- data master ----------
const MASTER = {
  paket: { judul: 'Paket data', kolom: [['namaPaket', 'Nama paket', 'text'], ['deskripsiPaket', 'Deskripsi', 'textarea'], ['kuota', 'Kuota (GB)', 'number'], ['hargaPaket', 'Harga (Rp)', 'number'], ['statusAktif', 'Status', 'aktif']] },
  customer: { judul: 'Customer', kolom: [['namaCustomer', 'Nama', 'text'], ['nomorHpCustomer', 'Nomor HP', 'hp'], ['emailCustomer', 'Email', 'email'], ['passwordCustomer', 'Password', 'password'], ['statusAktif', 'Status', 'aktif']] },
  mitra: { judul: 'Mitra', kolom: [['namaMitra', 'Nama mitra', 'text'], ['emailMitra', 'Email', 'email'], ['passwordMitra', 'Password', 'password'], ['statusVerifikasi', 'Verifikasi', 'verif'], ['statusAktif', 'Status', 'aktif']] }
};
const PILIHAN = { aktif: [['1', 'Aktif'], ['0', 'Nonaktif']], verif: [['0', 'Belum diverifikasi'], ['1', 'Terverifikasi']] };
const nilai = (j, v) => e(PILIHAN[j]?.find(p => p[0] === v)?.[1] ?? v);
function master() {
  const t = q.get('t');
  if (!Object.hasOwn(MASTER, t)) { location.replace('index.html'); return null; }
  const [tabel, pk] = TB[t];
  return { t, tabel, pk, ...MASTER[t] };
}
HALAMAN.data = () => {
  const m = master(); if (!m) return;
  const kata = q.get('cari') || '', kolom = m.kolom.filter(k => !['password', 'textarea'].includes(k[2]));
  const rows = db[m.tabel].filter(r => r[m.kolom[0][0]].toLowerCase().includes(kata.toLowerCase())).sort((a, b) => b[m.pk] - a[m.pk]);
  tampil(m.judul, `<div class="alat"><a class="tombol" href="form.html?t=${m.t}">Tambah</a><form><input type="hidden" name="t" value="${m.t}"><input name="cari" value="${e(kata)}" placeholder="Cari nama"> <button>Cari</button></form></div>
<div class="gulir"><table><tr>${kolom.map(k => `<th>${k[1]}</th>`).join('')}<th>Aksi</th></tr>${rows.map(r => `<tr>${kolom.map(([k, , j]) => `<td>${nilai(j, r[k])}</td>`).join('')}<td class="aksi"><a href="detail.html?t=${m.t}&id=${r[m.pk]}">Detail</a> <a href="form.html?t=${m.t}&id=${r[m.pk]}">Edit</a>${r.statusAktif === '1' ? ` <form data-post data-konfirmasi="Hapus data ini?"><input type="hidden" name="id" value="${r[m.pk]}"><button class="bahaya">Hapus</button></form>` : ''}</td></tr>`).join('') || '<tr><td colspan="6">Data tidak ditemukan.</td></tr>'}</table></div>`);
  padaKirim(d => { cari(m.t, d.get('id')).statusAktif = '0'; ke('data.html?t=' + m.t, 'Data dihapus (dinonaktifkan).'); });
};
HALAMAN.detail = () => {
  const m = master(); if (!m) return;
  const r = cari(m.t, id);
  if (!r) return gagal('data.html?t=' + m.t, 'Data tidak ditemukan.');
  let dl = m.kolom.filter(k => k[2] !== 'password').map(([k, l, j]) => `<dt>${l}</dt><dd>${nilai(j, r[k])}</dd>`).join('');
  if (m.t === 'customer') dl += `<dt>Pulsa</dt><dd>${rupiah(dompet(id)?.pulsaCustomer)}</dd><dt>Kuota</dt><dd>${e(dompet(id)?.kuotaCustomer)} GB</dd>`;
  if (m.t === 'mitra') dl += `<dt>Saldo</dt><dd>${rupiah(saldo(id)?.saldoMitra)}</dd>`;
  tampil('Detail ' + m.judul, `<dl class="kartu">${dl}</dl><a href="data.html?t=${m.t}">Kembali</a>`);
};
HALAMAN.form = () => {
  const m = master(); if (!m) return;
  const r = id ? cari(m.t, id) : null;
  if (id && !r) return gagal('data.html?t=' + m.t, 'Data tidak ditemukan.');
  const url = `form.html?t=${m.t}${id ? '&id=' + id : ''}`;
  tampil((id ? 'Edit ' : 'Tambah ') + m.judul, `<form data-post class="kartu">${m.kolom.map(([k, l, j]) => {
    const v = j === 'password' ? '' : e(r?.[k]);
    if (j === 'textarea') return `<label>${l} <textarea name="${k}" maxlength="255" required>${v}</textarea></label>`;
    if (PILIHAN[j]) return `<label>${l} <select name="${k}">${opsi(PILIHAN[j], r?.[k] ?? (j === 'aktif' ? '1' : '0'))}</select></label>`;
    let atr = j === 'password' ? (id ? 'minlength="6" placeholder="Kosongkan jika tidak diganti"' : 'minlength="6" required') : 'required';
    if (j === 'hp') atr += ' pattern="08[0-9]{8,10}" maxlength="12"';
    if (j === 'number') atr += ' min="1"';
    return `<label>${l} <input type="${j === 'hp' ? 'tel' : j}" name="${k}" value="${v}" ${atr}></label>`;
  }).join('')}<button>Simpan</button> <a href="data.html?t=${m.t}">Kembali</a></form>`);
  padaKirim(d => {
    const hasil = {};
    for (const [k, l, j] of m.kolom) {
      const v = isi(d, k);
      if (j === 'password') { if (!v && id) continue; if (v.length < 6) return gagal(url, l + ' minimal 6 karakter.'); hasil[k] = v; continue; }
      if (!v) return gagal(url, l + ' wajib diisi.');
      if (j === 'email' && !emailSah(v)) return gagal(url, 'Format email tidak valid.');
      if (j === 'hp' && !hpSah(v)) return gagal(url, 'Nomor HP harus diawali 08, 10 sampai 12 angka.');
      if (j === 'number' && !(Number.isInteger(+v) && +v > 0 && +v <= 2e9)) return gagal(url, l + ' harus angka bulat lebih dari 0.');
      hasil[k] = j === 'number' ? +v : v;
    }
    const lain = db[m.tabel].filter(x => x !== r);
    for (const k of ['nomorHpCustomer', 'emailCustomer', 'emailMitra']) if (hasil[k] && lain.some(x => x[k] === hasil[k])) return gagal(url, 'Email atau nomor HP sudah terdaftar.');
    if (r) Object.assign(r, hasil);
    else if (m.t === 'paket') db.tblpaket.push({ idPaket: baru('tblpaket', 'idPaket'), ...hasil });
    else {
      buatAkun(m.t, { nama: hasil['nama' + TB[m.t][2]], email: hasil['email' + TB[m.t][2]], hp: hasil.nomorHpCustomer }, hasil['password' + TB[m.t][2]]);
      Object.assign(db[m.tabel].at(-1), hasil);
    }
    ke('data.html?t=' + m.t, 'Data berhasil disimpan.');
  });
};

// ---------- transaksi ----------
const daftarCustomer = () => aktifCustomer().map(c => [c.idCustomer, `${c.namaCustomer} (${c.nomorHpCustomer})`]);
const daftarMitra = () => aktifMitra().map(m => [m.idMitra, m.namaMitra]);
const daftarPaket = () => aktifPaket().map(p => [p.idPaket, `${p.namaPaket} - Rp ${p.hargaPaket}`]);
const nominalSah = v => Number.isInteger(v) && v >= 5000 && v <= 10000000;
HALAMAN.transaksi = () => {
  const t = q.get('t'), judul = { pulsa: 'Penjualan pulsa', paket: 'Penjualan paket', saldo: 'Isi saldo mitra' };
  if (!Object.hasOwn(judul, t)) return location.replace('index.html');
  const url = 'transaksi.html?t=' + t, pk = 'idTransaksi' + TB_T[t], semua = db['tbltransaksi' + t];
  const edit = t === 'paket' && id ? semua.find(r => r[pk] === id && r.statusTransaksi === 'diproses') : null;
  const isian = { pulsa: [['idCustomer', 'Customer', daftarCustomer()], ['idMitra', 'Mitra', daftarMitra()], ['jumlahPulsa', 'Jumlah pulsa (Rp)']],
    paket: [['idCustomer', 'Customer', daftarCustomer()], ['idPaket', 'Paket', daftarPaket()]],
    saldo: [['idMitra', 'Mitra', daftarMitra()], ['jumlahSaldo', 'Jumlah saldo (Rp)']] }[t];
  const rows = semua.filter(r => r.statusAktif === '1').sort((a, b) => b[pk] - a[pk]);
  const rincian = r => t === 'paket' ? `${e(cari('paket', r.idPaket)?.namaPaket)}, ${rupiah(cari('paket', r.idPaket)?.hargaPaket)}` : rupiah(r['jumlah' + TB_T[t]]) + (t === 'pulsa' ? ' via ' + e(cari('mitra', r.idMitra)?.namaMitra ?? 'belum ada mitra') : '');
  tampil(judul[t], `<form data-post class="kartu">${isian.map(([k, l, o]) => `<label>${l} ${o ? `<select name="${k}" required>${opsi(o, edit?.[k], true)}</select>` : `<input type="number" name="${k}" min="5000" max="10000000" required>`}</label>`).join('')}<button name="aksi" value="simpan">${edit ? 'Simpan perubahan' : 'Tambah transaksi'}</button></form>
<div class="gulir"><table><tr><th>Waktu</th><th>Nama</th><th>Rincian</th><th>Status</th><th>Aksi</th></tr>${rows.map(r => `<tr><td>${e(r.waktuTransaksi)}</td><td>${e(t === 'saldo' ? cari('mitra', r.idMitra)?.namaMitra : cari('customer', r.idCustomer)?.namaCustomer)}</td><td>${rincian(r)}</td><td><span class="${r.statusTransaksi}">${r.statusTransaksi}</span></td><td class="aksi">${r.statusTransaksi === 'diproses' ? `<form data-post><input type="hidden" name="id" value="${r[pk]}">${t === 'pulsa' && !r.idMitra ? `<select name="idMitra" required>${opsi(daftarMitra(), null, true)}</select>` : ''} <button name="aksi" value="konfirmasi">Konfirmasi</button></form>${t === 'paket' ? ` <a href="${url}&id=${r[pk]}">Edit</a>` : ''} <form data-post data-konfirmasi="Batalkan dan hapus transaksi ini?"><input type="hidden" name="id" value="${r[pk]}"><button class="bahaya" name="aksi" value="batal">Batalkan</button></form>` : ''}</td></tr>`).join('')}</table></div>`);
  padaKirim(d => {
    const aksi = d.get('aksi'), idt = +d.get('id');
    if (aksi === 'konfirmasi') { const s = konfirmasi(t, idt, d.get('idMitra')); return s ? gagal(url, s) : ke(url, 'Transaksi selesai.'); }
    if (aksi === 'batal') { db['tbltransaksi' + t] = semua.filter(r => !(r[pk] === idt && r.statusTransaksi === 'diproses')); return ke(url, 'Transaksi dibatalkan dan dihapus.'); }
    const data = {};
    for (const [k, , o] of isian) {
      const v = +d.get(k);
      if (o ? !o.some(x => x[0] === v) : !nominalSah(v)) return gagal(url, 'Lengkapi pilihan. Nominal harus Rp 5.000 sampai Rp 10.000.000.');
      data[k] = v;
    }
    if (edit) { Object.assign(edit, data); ke(url, 'Transaksi diperbarui.'); }
    else { tambahTransaksi(t, data); ke(url, 'Transaksi ditambahkan. Klik Konfirmasi untuk menyelesaikan.'); }
  });
};
HALAMAN.laporan = () => {
  const s = baca(KUNCI), peran = s.peran === 'mitra' ? 'mitra' : 'admin';
  const daftar = { pulsa: 'Penjualan pulsa', paket: 'Penjualan paket', saldo: 'Isi saldo' };
  if (peran === 'mitra') delete daftar.paket;
  const jenis = Object.hasOwn(daftar, q.get('jenis')) ? q.get('jenis') : 'pulsa';
  const dari = q.get('dari') || '2020-01-01', sampai = q.get('sampai') || sekarang().slice(0, 10), status = q.get('status') || '';
  const nama = r => jenis === 'saldo' ? cari('mitra', r.idMitra)?.namaMitra : cari('customer', r.idCustomer)?.namaCustomer + (jenis === 'paket' ? ' - ' + cari('paket', r.idPaket)?.namaPaket : '');
  const nominal = r => jenis === 'paket' ? cari('paket', r.idPaket)?.hargaPaket : r['jumlah' + TB_T[jenis]];
  const rows = db['tbltransaksi' + jenis].filter(r => r.statusAktif === '1' && r.waktuTransaksi.slice(0, 10) >= dari && r.waktuTransaksi.slice(0, 10) <= sampai && (!status || r.statusTransaksi === status) && (peran !== 'mitra' || r.idMitra === s.id))
    .sort((a, b) => b.waktuTransaksi.localeCompare(a.waktuTransaksi));
  const total = rows.filter(r => r.statusTransaksi === 'selesai').reduce((n, r) => n + nominal(r), 0);
  tampil('Laporan ' + daftar[jenis].toLowerCase(), `<form class="kartu tanpa-cetak"><label>Jenis <select name="jenis">${opsi(Object.entries(daftar), jenis)}</select></label><label>Dari <input type="date" name="dari" value="${e(dari)}"></label><label>Sampai <input type="date" name="sampai" value="${e(sampai)}"></label><label>Status <select name="status"><option value="">Semua</option>${opsi([['diproses', 'diproses'], ['selesai', 'selesai']], status)}</select></label><button>Tampilkan</button> <button type="button" data-cetak>Cetak</button></form>
<p>Periode ${e(dari)} sampai ${e(sampai)}. ${rows.length} transaksi, total selesai <b>${rupiah(total)}</b>.</p><div class="gulir"><table><tr><th>Waktu</th><th>Nama</th><th>Nominal</th><th>Status</th></tr>${rows.map(r => `<tr><td>${e(r.waktuTransaksi)}</td><td>${e(nama(r))}</td><td>${rupiah(nominal(r))}</td><td>${r.statusTransaksi}</td></tr>`).join('')}</table></div>`);
};

// ---------- customer dan mitra ----------
HALAMAN.akun = () => {
  const s = baca(KUNCI), peran = s.peran, [, , P] = TB[peran], aku = cari(peran, s.id);
  const riwayat = (judul, rows, proses) => `<h2>${judul}</h2><div class="gulir"><table><tr><th>Waktu</th><th>Rincian</th><th>Nominal</th><th>Status</th><th></th></tr>${rows.map(r => `<tr><td>${e(r.waktu)}</td><td>${e(r.rincian)}</td><td>${rupiah(r.nominal)}</td><td>${r.status}</td><td>${proses && r.status === 'diproses' ? `<form data-post><input type="hidden" name="id" value="${r.id}"><button name="aksi" value="konfirmasi">Konfirmasi</button></form>` : ''}</td></tr>`).join('') || '<tr><td colspan="5">Belum ada transaksi.</td></tr>'}</table></div>`;
  const form = (aksi, tombol, o, label, nominal) => `<form data-post class="kartu">${o ? `<label>${label} <select name="pilihan" required>${opsi(o)}</select></label>` : ''}${nominal ? '<label>Nominal (Rp) <input type="number" name="jumlah" min="5000" max="10000000" required></label>' : ''}<button name="aksi" value="${aksi}">${tombol}</button></form>`;
  const milik = (t, k) => db['tbltransaksi' + t].filter(r => r[k] === s.id && r.statusAktif === '1').sort((a, b) => b['idTransaksi' + TB_T[t]] - a['idTransaksi' + TB_T[t]]);
  const baris = (r, t, rincian, nom) => ({ id: r['idTransaksi' + TB_T[t]], waktu: r.waktuTransaksi, status: r.statusTransaksi, rincian, nominal: nom });
  let html;
  if (peran === 'customer') {
    const w = dompet(s.id);
    html = `<div class="ringkas"><div><strong>${rupiah(w?.pulsaCustomer)}</strong>Pulsa</div><div><strong>${w?.kuotaCustomer || 0} GB</strong>Kuota</div></div><h2>Beli paket data</h2>${form('paket', 'Beli paket', daftarPaket(), 'Paket')}<h2>Isi pulsa</h2>${form('pulsa', 'Minta isi pulsa', daftarMitra(), 'Mitra', true)}`
      + riwayat('Riwayat pulsa', milik('pulsa', 'idCustomer').map(r => baris(r, 'pulsa', 'via ' + (cari('mitra', r.idMitra)?.namaMitra ?? '-'), r.jumlahPulsa)))
      + riwayat('Riwayat paket', milik('paket', 'idCustomer').map(r => baris(r, 'paket', cari('paket', r.idPaket)?.namaPaket, cari('paket', r.idPaket)?.hargaPaket)));
  } else {
    html = `<div class="ringkas"><div><strong>${rupiah(saldo(s.id)?.saldoMitra)}</strong>Saldo</div></div>`
      + riwayat('Permintaan pulsa dari customer', milik('pulsa', 'idMitra').map(r => baris(r, 'pulsa', `${cari('customer', r.idCustomer)?.namaCustomer} ${cari('customer', r.idCustomer)?.nomorHpCustomer}`, r.jumlahPulsa)), true)
      + `<h2>Ajukan isi saldo</h2>${form('saldo', 'Ajukan saldo', null, '', true)}` + riwayat('Riwayat isi saldo', milik('saldo', 'idMitra').map(r => baris(r, 'saldo', 'Isi saldo', r.jumlahSaldo)));
  }
  tampil('Halo, ' + aku['nama' + P], `${html}<h2>Ganti password</h2><form data-post class="kartu"><label>Password lama <input type="password" name="lama" required></label><label>Password baru <input type="password" name="baru" minlength="6" required></label><button name="aksi" value="password">Ganti password</button></form>`);
  padaKirim(d => {
    const aksi = d.get('aksi'), n = +d.get('jumlah'), x = +d.get('pilihan');
    if (aksi === 'konfirmasi') {
      const err = konfirmasi('pulsa', +d.get('id'));
      return err ? gagal('akun.html', err) : ke('akun.html', 'Transaksi selesai.');
    }
    if (aksi === 'paket') tambahTransaksi('paket', { idCustomer: s.id, idPaket: x });
    else if (aksi === 'pulsa' && nominalSah(n)) tambahTransaksi('pulsa', { idCustomer: s.id, idMitra: x, jumlahPulsa: n });
    else if (aksi === 'saldo' && nominalSah(n)) tambahTransaksi('saldo', { idMitra: s.id, jumlahSaldo: n });
    else if (aksi === 'password' && d.get('lama') === aku['password' + P] && d.get('baru').length >= 6) { aku['password' + P] = d.get('baru'); return ke('akun.html', 'Password diganti.'); }
    else return gagal('akun.html', 'Gagal. Periksa isian (nominal Rp 5.000 sampai Rp 10.000.000, password minimal 6 karakter).');
    ke('akun.html', 'Permintaan dikirim, menunggu diproses.');
  });
};
HALAMAN.profil = () => {
  const s = baca(KUNCI), peran = s.peran, [, , P] = TB[peran], aku = cari(peran, s.id);
  tampil('Edit profil', `<form data-post class="kartu">${isianAkun(peran, { nama: aku['nama' + P], email: aku['email' + P], hp: aku.nomorHpCustomer })}<label>Password saat ini (untuk konfirmasi) <input type="password" name="password" required></label><button>Simpan</button> <a href="akun.html">Kembali</a></form>`);
  padaKirim(d => {
    const data = ambilIsian(d), salah = cekAkun(peran, data, s.id) || (d.get('password') !== aku['password' + P] ? 'Password salah.' : '');
    if (salah) return gagal('profil.html', salah);
    aku['nama' + P] = data.nama; aku['email' + P] = data.email;
    if (peran === 'customer') aku.nomorHpCustomer = data.hp;
    ke('profil.html', 'Profil diperbarui.');
  });
};

// ---------- hak akses, sama seperti wajibLogin() ----------
(function mulai() {
  if (['login', 'daftar', 'lupa_password'].includes(halaman)) return HALAMAN[halaman]();
  const s = baca(KUNCI);
  if (!s) return location.replace('login.html');
  if (s.peran !== 'admin' && (cari(s.peran, s.id)?.statusAktif !== '1' || (s.peran === 'mitra' && cari('mitra', s.id).statusVerifikasi !== '1'))) return location.replace('login.html?keluar=1');
  const boleh = { akun: ['customer', 'mitra'], profil: ['customer', 'mitra'], laporan: ['admin', 'mitra'] }[halaman] || ['admin'];
  if (!boleh.includes(s.peran)) return location.replace(s.peran === 'admin' ? 'index.html' : 'akun.html');
  HALAMAN[halaman]();
})();
