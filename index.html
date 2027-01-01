<!DOCTYPE html>
<html lang="sr-Latn-ME">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
    <meta name="theme-color" content="#667eea">
    <title>Dokumenti ☁️</title>
    <link rel="manifest" href="/manifest.json">
    <script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2"></script>
    <script src="https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js"></script>
    <script src="https://cdn.jsdelivr.net/npm/@pdf-lib/fontkit@1.1.1/dist/fontkit.umd.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js"></script>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { font-family: 'Segoe UI', sans-serif; background: #f0f2f5; }
        .container { max-width: 1300px; margin: 0 auto; padding: 20px; }
        .header { background: white; padding: 15px 20px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); margin-bottom: 20px; display: flex; justify-content: space-between; align-items: center; flex-wrap: wrap; gap: 10px; }
        .header h1 { font-size: 22px; }
        .header-actions { display: flex; gap: 8px; flex-wrap: wrap; }
        .btn { padding: 9px 16px; border: none; border-radius: 5px; cursor: pointer; font-weight: bold; color: white; font-size: 13px; }
        .btn:hover { opacity: 0.9; }
        .btn-primary { background: #667eea; } .btn-success { background: #28a745; } .btn-danger { background: #dc3545; }
        .btn-warning { background: #ffc107; color: black; } .btn-secondary { background: #6c757d; }
        .btn-info { background: #17a2b8; } .btn-purple { background: #6f42c1; }
        .btn-sm { padding: 5px 10px; font-size: 12px; }
        .grid { display: grid; grid-template-columns: repeat(auto-fill, minmax(280px, 1fr)); gap: 15px; }
        .card { background: white; border-radius: 8px; padding: 20px; box-shadow: 0 2px 5px rgba(0,0,0,0.1); cursor: pointer; border-left: 5px solid #667eea; transition: 0.2s; position: relative; }
        .card:hover { box-shadow: 0 4px 12px rgba(0,0,0,0.15); transform: translateY(-2px); }
        .card h3 { margin: 0 0 10px 0; font-size: 17px; padding-right: 60px; }
        .card .actions { position: absolute; top: 10px; right: 10px; display: flex; gap: 3px; }
        .breadcrumb { margin-bottom: 20px; font-size: 15px; color: #666; }
        .breadcrumb a { color: #667eea; text-decoration: none; cursor: pointer; font-weight: bold; }
        .modal { display: none; position: fixed; top: 0; left: 0; width: 100%; height: 100%; background: rgba(0,0,0,0.5); align-items: center; justify-content: center; z-index: 1000; overflow-y: auto; padding: 10px; }
        .modal.active { display: flex; }
        .modal-content { background: white; padding: 25px; border-radius: 10px; max-width: 900px; width: 95%; max-height: 90vh; overflow-y: auto; }
        .modal-content.wide { max-width: 1200px; }
        .modal-header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 20px; }
        .modal-header h2 { margin: 0; font-size: 20px; }
        .form-group { margin-bottom: 14px; }
        .form-group label { display: block; font-weight: bold; margin-bottom: 5px; font-size: 13px; }
        .form-group input, .form-group textarea, .form-group select { width: 100%; padding: 10px; border: 1px solid #ddd; border-radius: 5px; font-size: 14px; font-family: inherit; }
        .grid-2 { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .info-box { padding: 12px; border-radius: 6px; margin-bottom: 15px; }
        .info-success { background: #d4edda; color: #155724; } .info-warning { background: #fff3cd; color: #856404; }
        .info-info { background: #d1ecf1; color: #0c5460; } .info-danger { background: #f8d7da; color: #721c24; }
        table { width: 100%; border-collapse: collapse; background: white; }
        th, td { border: 1px solid #eee; padding: 8px; text-align: left; font-size: 13px; }
        .radnik-card { background: white; padding: 12px; border-radius: 8px; margin-bottom: 8px; box-shadow: 0 1px 3px rgba(0,0,0,0.1); display: flex; justify-content: space-between; align-items: center; cursor: pointer; }
        .radnik-card:hover { background: #f8f9fa; }
        .radnik-info { flex: 1; } .radnik-info strong { font-size: 14px; }
        .radnik-info small { color: #666; display: block; font-size: 12px; margin-top: 3px; }
        .toast { position: fixed; bottom: 20px; right: 20px; padding: 15px 20px; background: #28a745; color: white; border-radius: 6px; z-index: 2000; box-shadow: 0 4px 12px rgba(0,0,0,0.2); display: none; font-weight: bold; }
        .toast.error { background: #dc3545; }
        .no-data { text-align: center; color: #999; padding: 40px; }
        .badge { display: inline-block; padding: 3px 8px; border-radius: 10px; font-size: 11px; font-weight: bold; background: #e9ecef; margin-left: 5px; }
        .preview-frame { width: 100%; height: 70vh; border: 1px solid #ddd; border-radius: 6px; background: #fff; }
        .viza-editor-wrap { position: relative; display: inline-block; border: 2px solid #667eea; border-radius: 6px; overflow: auto; max-height: 68vh; background: #fff; }
        .viza-canvas { position: relative; }
        .viza-canvas img { display: block; }
        .viza-field { position: absolute; border: 1px dashed #dc3545; background: rgba(220,53,69,0.12); cursor: move; touch-action: none; transform: translateY(-100%); line-height: 1.1; font-size: 10px; padding: 1px 3px; color: #b00020; white-space: nowrap; user-select: none; }
        .viza-field.selected { border: 2px solid #28a745; background: rgba(40,167,69,0.18); color: #155724; }
        .editor-toolbar { display: flex; gap: 8px; flex-wrap: wrap; margin-bottom: 10px; align-items: center; }
        .editor-toolbar label { font-size: 12px; display: flex; align-items: center; gap: 4px; }
        .editor-toolbar input[type=number] { width: 70px; padding: 4px; }
        @media (max-width: 600px) { .grid-2 { grid-template-columns: 1fr; } .modal-content { padding: 15px; } }
    </style>
</head>
<body>

<div id="loginScreen" style="display: flex; justify-content: center; align-items: center; height: 100vh; background: linear-gradient(135deg, #667eea, #764ba2);">
    <div style="background: white; padding: 40px; border-radius: 10px; text-align: center; width: 90%; max-width: 380px; box-shadow: 0 10px 30px rgba(0,0,0,0.2);">
        <div style="font-size: 4rem;">📄</div>
        <h1 style="margin: 15px 0;">Dokumenti</h1>
        <p style="color: #666; margin-bottom: 20px;">Sistem za radne dozvole i vize</p>
        <form onsubmit="event.preventDefault(); login();">
            <div class="form-group"><input type="email" id="loginEmail" placeholder="Email" autocomplete="username" aria-label="Email" required></div>
            <div class="form-group"><input type="password" id="loginLozinka" placeholder="Lozinka" autocomplete="current-password" aria-label="Lozinka" required></div>
            <button type="submit" class="btn btn-primary" style="width: 100%; padding: 12px; font-size: 16px;">Prijavi se</button>
        </form>
    </div>
</div>

<div id="appContent" style="display: none;">
    <div class="header">
        <h1>📄 Dokumenti</h1>
        <div class="header-actions">
            <button onclick="openVizaEditor()" class="btn btn-purple">⚙️ Uredi vizu</button>
            <button onclick="showNoviObjekt()" class="btn btn-success">+ Novi objekat</button>
            <button onclick="logout()" class="btn btn-danger">Odjava</button>
        </div>
    </div>
    <div class="container"><div id="mainContent"></div></div>
</div>

<!-- OBJEKAT MODAL -->
<div id="objektModal" class="modal">
    <div class="modal-content">
        <div class="modal-header"><h2 id="objektTitle">Novi objekat</h2><button onclick="closeModal('objektModal')" style="font-size:28px;background:none;border:none;cursor:pointer;">&times;</button></div>
        <div class="grid-2">
            <div class="form-group"><label>Naziv firme:</label><input type="text" id="objNaziv"></div>
            <div class="form-group"><label>PIB:</label><input type="text" id="objPIB"></div>
            <div class="form-group"><label>PDV:</label><input type="text" id="objPDV"></div>
            <div class="form-group"><label>Adresa sjedišta firme:</label><input type="text" id="objAdresa"></div>
            <div class="form-group"><label>Adresa smještaja radnika:</label><input type="text" id="objSmjestaj"></div>
            <div class="form-group"><label>Telefon:</label><input type="text" id="objTelefon"></div>
            <div class="form-group"><label>Email:</label><input type="text" id="objEmail"></div>
            <div class="form-group"><label>Direktor:</label><input type="text" id="objDirektor"></div>
            <div class="form-group"><label>JMBG direktora:</label><input type="text" id="objJMBG"></div>
            <div class="form-group"><label>Mjesto izdavanja:</label><input type="text" id="objMjesto"></div>
            <div class="form-group"><label>Kontakt telefon:</label><input type="text" id="objKontakt"></div>
            <div class="form-group"><label>List nepokretnosti / kat. parcela:</label><input type="text" id="objKatastar"></div>
        </div>
        <div class="form-group"><label>Banka / žiro računi (u zaglavlju dokumenata):</label><input type="text" id="objBanka"></div>
        <div class="form-group"><label>Zaposleni stranci (Šablon za vizu D, pitanje 5):</label><textarea id="objStranci" style="min-height:60px;"></textarea></div>
        <div class="form-group"><label>Opis firme (koristi se u Izjavi firme):</label><textarea id="objInfo" style="min-height:100px;"></textarea></div>
        <div class="form-group"><label>Logo firme:</label><input type="file" id="objLogo" accept="image/*" onchange="ucitajLogo(event)"><div id="objLogoPreview" style="margin-top:8px;"></div></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <button onclick="izveziSablonFirmeCSV()" class="btn btn-info btn-sm">📤 Izvezi prazan šablon firme (CSV)</button>
            <label class="btn btn-info btn-sm" style="cursor:pointer;">📥 Uvezi firmu iz CSV<input type="file" accept=".csv,text/csv" onchange="uveziFirmuCSV(event)" style="display:none;"></label>
        </div>
        <button onclick="sacuvajObjekt()" class="btn btn-success" style="width:100%;padding:12px;">💾 Sačuvaj</button>
    </div>
</div>

<!-- UVOZ RADNIKA MODAL -->
<div id="uvozModal" class="modal">
    <div class="modal-content">
        <div class="modal-header"><h2>📥 Uvoz radnika</h2><button onclick="closeModal('uvozModal')" style="font-size:28px;background:none;border:none;cursor:pointer;">&times;</button></div>
        <div class="info-box info-info">💡 Zalijepi redove iz Excela ili uvezi CSV koji je radnik popunio.</div>
        <div class="form-group"><textarea id="uvozTekst" style="min-height:160px;"></textarea></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px;">
            <button onclick="parsirajUvoz()" class="btn btn-primary">🔍 Prepoznaj radnike</button>
            <button onclick="izveziPrazanObrazacRadnika()" class="btn btn-info btn-sm">📤 Izvezi prazan obrazac radnika (CSV)</button>
            <label class="btn btn-info btn-sm" style="cursor:pointer;">📥 Uvezi CSV radnika<input type="file" accept=".csv,text/csv" onchange="uveziRadnikeCSV(event)" style="display:none;"></label>
        </div>
        <div id="uvozPreview" style="margin-top:15px;"></div>
    </div>
</div>

<!-- GENERISI MODAL -->
<div id="generisiModal" class="modal">
    <div class="modal-content">
        <div class="modal-header"><h2>📄 Generisanje dokumenata</h2><button onclick="closeModal('generisiModal')" style="font-size:28px;background:none;border:none;cursor:pointer;">&times;</button></div>
        <div id="generisiContent"></div>
    </div>
</div>

<!-- PREVIEW MODAL -->
<div id="previewModal" class="modal">
    <div class="modal-content wide">
        <div class="modal-header"><h2 id="previewTitle">📄 Pregled</h2><button onclick="closeModal('previewModal')" style="font-size:28px;background:none;border:none;cursor:pointer;">&times;</button></div>
        <div style="display:flex;gap:8px;margin-bottom:12px;flex-wrap:wrap;">
            <button onclick="printPreview()" class="btn btn-success">🖨️ Štampaj / Sačuvaj PDF</button>
            <button id="btnDownload" onclick="downloadPreview()" class="btn btn-primary">⬇️ Preuzmi</button>
            <button onclick="openPreviewNewTab()" class="btn btn-info">↗️ Otvori u novom tabu</button>
        </div>
        <iframe id="previewFrame" class="preview-frame"></iframe>
    </div>
</div>

<!-- RADNIK MODAL -->
<div id="radnikModal" class="modal">
    <div class="modal-content">
        <div class="modal-header"><h2>✏️ Uredi radnika</h2><button onclick="closeModal('radnikModal')" style="font-size:28px;background:none;border:none;cursor:pointer;">&times;</button></div>
        <div class="grid-2">
            <div class="form-group"><label>Ime:</label><input type="text" id="radIme"></div>
            <div class="form-group"><label>Prezime:</label><input type="text" id="radPrezime"></div>
            <div class="form-group"><label>Datum rođenja:</label><input type="text" id="radDatumRodjenja"></div>
            <div class="form-group"><label>Mjesto rođenja:</label><input type="text" id="radMjestoRodjenja"></div>
            <div class="form-group"><label>Državljanstvo:</label><input type="text" id="radDrzavljanstvo"></div>
            <div class="form-group"><label>Broj pasoša:</label><input type="text" id="radPasos"></div>
            <div class="form-group"><label>Mjesto izdavanja pasoša:</label><input type="text" id="radMjestoIzdavanja"></div>
            <div class="form-group"><label>Datum izdavanja pasoša:</label><input type="text" id="radDatumIzdavanja"></div>
            <div class="form-group"><label>Datum važenja pasoša:</label><input type="text" id="radDatumVazenja"></div>
            <div class="form-group"><label>Adresa:</label><input type="text" id="radAdresa"></div>
            <div class="form-group"><label>Telefon:</label><input type="text" id="radTelefon"></div>
            <div class="form-group"><label>Zanimanje:</label><input type="text" id="radZanimanje"></div>
            <div class="form-group"><label>Kontakt osoba u CG:</label><input type="text" id="radKontakt"></div>
            <div class="form-group"><label>Radno mjesto:</label><input type="text" id="radRadnoMjesto"></div>
            <div class="form-group"><label>Ugovor od:</label><input type="text" id="radUgovorOd"></div>
            <div class="form-group"><label>Ugovor do:</label><input type="text" id="radUgovorDo"></div>
            <div class="form-group"><label>Plata (€):</label><input type="text" id="radPlata"></div>
            <div class="form-group"><label>Ime oca i majke:</label><input type="text" id="radRoditelji"></div>
            <div class="form-group"><label>Pol:</label><select id="radPol"><option value="M">M</option><option value="Ž">Ž</option></select></div>
            <div class="form-group"><label>Bračno stanje:</label><select id="radBracno"><option value="Single">Single</option><option value="Married">Married</option><option value="Divorced">Divorced</option><option value="Widow">Widow</option></select></div>
            <div class="form-group"><label>Tip vize:</label><select id="radTipVize"><option value="Nova viza">Nova viza</option><option value="Produžetak">Produžetak</option></select></div>
            <div class="form-group"><label>Trajanje boravka (dana):</label><input type="text" id="radTrajanjeBoravka"></div>
            <div class="form-group"><label>Način putovanja:</label><input type="text" id="radNacinPutovanja"></div>
            <div class="form-group"><label>Zanimanje na engleskom:</label><input type="text" id="radZanimanjeEn"></div>
            <div class="form-group"><label>Posrednik (ime i prezime):</label><input type="text" id="radPosrednikIme"></div>
            <div class="form-group"><label>Broj radne dozvole posrednika:</label><input type="text" id="radPosrednikDozvola"></div>
            <div class="form-group"><label>Dozvola izdata u:</label><input type="text" id="radPosrednikIzdata"></div>
            <div class="form-group"><label>Firma posrednika:</label><input type="text" id="radPosrednikFirma"></div>
            <div class="form-group"><label>Ranije boravio van zemlje (prazno = NE):</label><input type="text" id="radBoravio"></div>
            <div class="form-group"><label>Ranije radio van zemlje (prazno = NE):</label><input type="text" id="radRadio"></div>
            <div class="form-group"><label>Spajanje porodice (prazno = NE):</label><input type="text" id="radPorodica"></div>
            <div class="form-group"><label>Posrednik je rođak:</label><select id="radPosrednikRodbina"><option value="Ne">Ne</option><option value="Da">Da</option></select></div>
        </div>
        <div class="form-group"><label>Radno iskustvo (svaki posao u novom redu):</label><textarea id="radIskustvo" style="min-height:60px;"></textarea></div>
        <div class="form-group"><label>Slika pasoša:</label><input type="file" id="radSlikaPasoša" accept="image/*" onchange="previewPasoš(event)"><div id="radSlikaPreview" style="margin-top:10px;"></div></div>
        <button onclick="sacuvajRadnika()" class="btn btn-success" style="width:100%;padding:12px;">💾 Sačuvaj</button>
    </div>
</div>

<!-- VIZA EDITOR -->
<div id="vizaEditorModal" class="modal">
    <div class="modal-content wide">
        <div class="modal-header"><h2>⚙️ Uredi vizu — PDF pozicije</h2><button onclick="closeModal('vizaEditorModal')" style="font-size:28px;background:none;border:none;cursor:pointer;">&times;</button></div>
        <div class="info-box info-info">💡 Vidiš originalni viza.pdf. Prevuci kvadrate na tačna polja. Sačuvaj — pamti se i koristi pri generisanju PDF-a.</div>
        <div class="editor-toolbar">
            <select id="vizaPageSelect" onchange="renderVizaEditor()">
                <option value="0">Stranica 1 (1–16)</option>
                <option value="1">Stranica 2 (17–32)</option>
                <option value="2">Stranica 3 (33–43)</option>
            </select>
            <select id="vizaFieldSelect" onchange="selectVizaField()"></select>
            <label>Veličina: <input type="number" id="vfSize" step="0.5" min="5" max="20" value="8.5"></label>
            <label><input type="checkbox" id="vfBold"> Bold</label>
            <label>Max širina: <input type="number" id="vfMaxW" step="10" min="40" max="600" value="200"></label>
            <button onclick="applyVizaField()" class="btn btn-info btn-sm">Primijeni</button>
            <button onclick="resetVizaLayout()" class="btn btn-warning btn-sm">Reset</button>
        </div>
        <div id="vizaEditorArea" class="viza-editor-wrap"></div>
        <div style="margin-top:12px;display:flex;gap:8px;">
            <button onclick="saveVizaFields()" class="btn btn-success">💾 Sačuvaj pozicije vize</button>
            <span id="vizaEditorStatus" style="font-size:13px;color:#666;align-self:center;"></span>
        </div>
    </div>
</div>

<div class="toast" id="toast"></div>

<script>
// ==================== KONFIG ====================
const SUPABASE_URL = 'https://itoyvqqssqmeyxawvulq.supabase.co';
const SUPABASE_ANON_KEY = 'sb_publishable_nbUWlCIXbB48NoBRhH4ucg_PfCAmau1';
let supabaseClient = null;
try { supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY); } catch(e) {}

var data = { objekti: [] };
var aktivniObjektId = null, aktivniFolder = null;
var editingObjektId = null, editingRadnikIndex = null;
var trenutniUvoz = [];
var previewBlobUrl = null, previewFileName = 'dokument.pdf', previewIsPDF = false;

const FOLDERI = [
    { id: 'ambasada', naziv: '🏛️ Ambasada', boja: '#17a2b8' },
    { id: 'inspektor', naziv: '👮 Inspektor za strance', boja: '#ffc107' },
    { id: 'viza', naziv: '🛂 Viza', boja: '#6f42c1' }
];

// TAČNO 5 u ambasadi, 4 u inspektoru
const TIPOVI_DOK = {
    ambasada: [
        { id: 'confirmation', naziv: '1. Confirmation Letter' },
        { id: 'invitation', naziv: '2. Invitation Letter (hotel)' },
        { id: 'invitation_legal', naziv: '3. Invitation Letter (pravno lice)' },
        { id: 'pozivno', naziv: '4. Pozivno pismo pravnog lica' },
        { id: 'ponuda', naziv: '5. Ponuda o radu (2 A4)' }
    ],
    inspektor: [
        { id: 'izjava_firma', naziv: '1. Izjava firme' },
        { id: 'izjava_smjestaj', naziv: '2. Izjava o smještaju' },
        { id: 'izjava_notar', naziv: '3. Notarska izjava' },
        { id: 'sablon_d', naziv: '4. Šablon za vizu D' }
    ],
    viza: [{ id: 'viza_obrazac', naziv: 'Zahtjev za vizu (43 polja)' }]
};

const DOC_BACKGROUNDS = {
    confirmation: `
        <h2 style="margin-top:38mm;">CONFIRMATION LETTER</h2>
        <p style="margin-top:12mm;"><strong>To Whom it May Concern</strong></p>
        <p style="margin-top:12mm;">That <strong>{{ime}} {{prezime}}</strong>, born on {{datum_rodenja}}, passport number <strong>{{pasos}}</strong> with permanent address on {{adresa}}, has been appointed to work in our company on the position of {{zanimanje_en}}. This letter is issued due to regulation of consular affairs and issuance of work permit and can not be used for other purposes. If you need additional information do not hesitate to contact us.</p>
        <p style="margin-top:14mm;">Sincerely,</p>
        <div class="potpis" style="margin-top:45mm;">{{direktor}}<br><br>director</div>
    `,
    invitation: `
        <p style="margin-top:30mm;"><strong>To Whom it May Concern</strong></p>
        <h2 style="margin-top:30mm;">INVITATION LETTER</h2>
        <p style="margin-top:12mm;">That <strong>{{ime}} {{prezime}}</strong>, born on {{datum_rodenja}}, passport number <strong>{{pasos}}</strong> with permanent address in {{adresa}}, has been appointed to visit our hotel.</p>
        <p>This letter is issued due to regulation of consular affairs and issuance of visa and can not be used for other purposes.</p>
        <p>If you need additional information do not hesitate to contact us.</p>
        <p style="margin-top:5mm;">Sincerely,</p>
        <p>{{mjesto}}, {{datum}} godine</p>
        <div class="potpis" style="margin-top:32mm;">{{direktor}}<br><br>director</div>
    `,
    invitation_legal: `
        <div class="obrazac">
        <div style="text-align:right;font-weight:bold;font-size:9pt;margin-top:8mm;">INVITATION LETTER OF A LEGAL ENTITY</div>
        <h3 style="text-decoration:underline;">INVITATION LETTER</h3>
        <p><strong class="veliko">{{naziv}}, {{adresa_firme}}, MONTENEGRO</strong><br>(name and headquarters of the legal entity - company)</p>
        <p><strong>PIB {{pib}}</strong> represented by <strong>{{direktor}}</strong><br>(tax identification number) (name and surname of the person authorized for representation)</p>
        <p><strong>JMBG: {{jmbg}}</strong> hereby invites:<br>(unique identification number)</p>
        <div style="margin-left:10mm;">
        <div style="display:flex;justify-content:space-between;font-size:11.5pt;"><span>1. {{ime}} {{prezime}}</span><span>born <strong>{{datum_rodenja}}</strong></span></div>
        <div>(name and surname) (date and place of birth)</div>
        <p>Citizen of <strong>{{drz_en}}</strong>, holder of travel document no. <strong>{{pasos}}</strong>,<br>issued in {{drz_en}}, on <strong>{{datum_izdavanja}}</strong>, valid until <strong>{{datum_vazenja}}</strong><br>with residence/stay in {{drz_en}},<br>occupation <strong>{{zanimanje_en}}</strong>, employed at <strong class="veliko">{{naziv}}, {{adresa_firme}}, MONTENEGRO</strong><br>(name and address of employer)</p>
        <p>Visiting <strong class="veliko">{{naziv}}, {{adresa_firme}}, MONTENEGRO</strong> from <strong>{{ugovor_od}}</strong>,<br><strong>1 (ONCE) visit</strong> until <strong>{{ugovor_do}}</strong>, with<br>(specify number of visits: 1, 2 or more times)<br>the total duration of stay of the appointed person(s) in Montenegro being <strong>{{trajanje_dani}} days</strong>, for the purpose of <strong>WORKING ENGAGEMENT.</strong></p>
        <p>The appointed person(s) will stay at the address: <strong>{{adresa_smjestaja}}</strong></p>
        <p>Contact details for all detailed information: <strong>{{kontakt}}</strong></p>
        <p>The costs arising from the visitor's stay are borne by:</p>
        <p>□ visitor personally: □ accommodation □ sustenance □ travel expenses<br>□ inviter (guarantor): □ accommodation □ sustenance □ travel expenses<br>□ third party bearing the costs: <strong class="veliko">{{naziv}}, {{adresa_firme}}, MONTENEGRO</strong><br>(specify name of natural person/name of legal entity)</p>
        <p><strong>As a person authorized to represent the legal entity, I take full responsibility that, if necessary, I will bear all costs of the appointed person's stay in Montenegro, including costs of accommodation and sustenance, as well as costs of leaving Montenegro.</strong></p>
        <p><strong>I also undertake to fulfill all obligations of the appointed person arising towards the Ministry of Internal Affairs of Montenegro by possibly placing the appointed person(s) in the Reception Center for Foreigners until forced removal from Montenegro.</strong></p>
        <p>In {{mjesto}}, <strong>{{datum}}</strong>.<br>(place and date)</p>
        </div>
        <div class="potpis"><strong>{{direktor}}<br>Director</strong></div>
        </div>
    `,
    pozivno: `
        <div class="obrazac">
        <div style="display:flex;justify-content:flex-end;gap:14mm;align-items:baseline;margin-top:8mm;"><strong style="letter-spacing:4px;font-size:12pt;">POZIVNO PISMO</strong><span style="font-size:8pt;">POZIVNO PISMO PRAVNOG LICA</span></div>
        <p style="text-align:center;margin-top:3mm;"><strong class="veliko" style="font-size:11pt;">{{naziv}}, {{adresa_firme}}, MONTENEGRO</strong><br>(naziv i sjedište pravnog lica - društva)</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;"><div>PIB <strong>{{pib}}</strong><br>(poresko identifikacioni broj)</div><div>koju zastupa <strong>{{direktor}}</strong><br>[Ime i prezime ovlašćenog lica],</div></div>
        <p style="margin-top:3mm;">JMBG: <strong>{{jmbg}}</strong> &nbsp;&nbsp;&nbsp;&nbsp; ovim poziva:<br>(jedinstveni matični broj)</p>
        <div style="display:flex;justify-content:space-between;margin-top:3mm;"><strong>1. {{ime}} {{prezime}}</strong><span>rođen <strong>{{datum_rodenja}}</strong>,</span></div>
        <p>(ime i prezime) (datum i mjesto rođenja)</p>
        <p>Državljanin <strong>{{drz_gen}}</strong>, nosilac putne isprave br. <strong>{{pasos}}</strong><br>izdate u <strong>{{drz_lok}}</strong>, dana <strong>{{datum_izdavanja}}</strong>, sa rokom važenja do <strong>{{datum_vazenja}}</strong> godine s prebivalištem/boravištem u <strong>{{drz_lok}}</strong>, zanimanje <strong class="veliko">{{zanimanje}}</strong>, zaposlen u <strong class="veliko">{{naziv}}, {{adresa_firme}}, MONTENEGRO</strong><br>(naziv i adresa poslodavca)</p>
        <p>U posjetu <strong class="veliko">{{naziv}}, {{adresa_firme}}, MONTENEGRO</strong> u periodu od <strong>{{ugovor_od}}</strong>,<br>1 <strong>(JEDNA)</strong> posjeta <strong>do {{ugovor_do}}</strong>, s tim<br>(navesti broj posjeta: 1, 2 ili više puta)<br>što će ukupno trajanje boravka imenovanog/ih u Crnoj Gori biti <strong>{{trajanje_dani}}</strong> dana, u svrhu <strong>ZASNIVANJA RADNOG ODNOSA.</strong></p>
        <p>Imenovani/e će boraviti na adresi <strong>{{adresa_smjestaja}}</strong></p>
        <p>Podaci za kontakt za sve detaljnije informacije: [telefon poslodavca] <strong>{{kontakt}}</strong></p>
        <p>Troškove koji proizilaze iz boravka posjetioca snosi:</p>
        <p>□ posjetilac lično: □ smještaj □ izdržavanje □ putni troškovi<br>□ pozivar (garant): □ smještaj □ izdržavanje □ putni troškovi<br>□ treća osoba koja snosi troškove <strong class="veliko">{{naziv}}, {{adresa_firme}}, MONTENEGRO</strong><br>(navesti ime fizičke osobe/naziv pravne osobe)</p>
        <p>Kao osoba ovlašćena za zastupanje pravne osobe preuzimam punu odgovornost da ću, ukoliko bude potrebno, snositi sve troškove boravka imenovanog/ih u Crnoj Gori, uključujući i troškove smještaja i izdržavanja te troškove napuštanja Crne Gore.</p>
        <p>Takođe se obavezujem da ću ispuniti sve obaveze imenovanog koje nastanu prema Ministarstvu unutrašnjih poslova Crne Gore eventualnim smještajem imenovanog/ih u Prihvatilište za strance do prinudnog udaljenja iz Crne Gore.</p>
        <div style="display:flex;justify-content:space-between;margin-top:6mm;"><div>U {{mjesto_lok}}, <strong>{{datum}}</strong>.<br>(mjesto i datum)</div><div style="text-align:center;">{{direktor}}<br>director</div></div>
        </div>
    `,
    ponuda: `
        <div class="ponuda">
        <p style="text-align:center;margin-top:8mm;">Po odluci menadžmenta preduzeća dana {{datum}} godine zaključuje se</p>
        <h2>PONUDA O RADU</h2>
        <p><strong>{{naziv}}, {{adresa_firme}}, PIB: {{pib}} PDV: {{pdv}},</strong> kao poslodavac (u daljem tekstu Poslodavac), s jedne strane</p>
        <p style="text-align:center;">i</p>
        <p><strong>{{ime}} {{prezime}}</strong>, državljanin <strong>{{drz_gen}}</strong>, broj pasoša <strong>{{pasos}}</strong> izdatom <strong>{{datum_izdavanja}}</strong> godine sa rokom važenja do <strong>{{datum_vazenja}}</strong> godine kao zaposleni (u daljem tekstu Zaposleni) sa druge strane.</p>
        <h4>Član 1.</h4>
        <p><strong>{{naziv}}, {{adresa_firme}}</strong>, planira da zasnuje radni odnos sa <strong>{{ime}} {{prezime}}</strong>, državljaninom <strong>{{drz_gen}}</strong> sa nivoom kvalifikacije obrazovanja I i II. Prijavljen na adresi {{adresa_smjestaja}}. Zaposleni će obavljati poslove <strong>{{zanimanje}}</strong> u [{{radno_mjesto}}], sa svim aktivnostima koje se odnose na ovo radno mjesto.</p>
        <h4>Član 2.</h4><p>Zaposleni i Poslodavac prihvataju sva prava, obaveze i odgovornosti utvrđene zakonom.</p>
        <h4>Član 3.</h4><p>Zaposleni zasniva radni odnos na određeno vrijeme u trajanju od <strong>{{ugovor_od}}–{{ugovor_do}}.</strong> godine, a u periodu od dana dobijanja radne dozvole za privremeni boravak.</p>
        <h4>Član 4.</h4><p>Zaposleni će obavljati poslove u {{mjesto_lok}}.</p>
        <h4>Član 5.</h4><p>Zaposleni zasniva radni odnos sa punim radnim vremenom u trajanju od 8 časova dnevno.</p>
        <h4>Član 6.</h4><p>Radno vrijeme iznosi 40 časova nedeljno i raspoređuje se na sledeći način: osam časova dnevno od 08:00 do 16:00 časova jednokratno.</p>
        <h4>Član 7.</h4><p>Zaposleni ima pravo na odmor u toku dnevnog rada u trajanju od 30 minuta.</p>
        <h4>Član 8.</h4><p>Zaposleni ima, u skladu sa zakonom i kolektivnim ugovorom, pravo na korišćenje nedeljnog i godišnjeg odmora.</p>
        <h4>Član 9.</h4><p>Zarada zaposlenog utvrđuje se na osnovu dogovora sa poslodavcem, imajući u vidu kriterijume utvrđene zakonom i kolektivnim ugovorom.<br>Zaposlenom pripada mjesečna zarada u iznosu od <strong>{{plata}},00 EUR.</strong><br>Poslodavac se obavezuje da Zaposlenom najmanje jednom mjesečno izvrši obračun zarade u skladu sa zakonom i isplati Zaposlenom neto zaradu i to najkasnije do 5-og dana svakog mjeseca.</p>
        <div style="break-before:page;page-break-before:always;height:12mm;"></div>
        <h4>Član 10.</h4><p>Zaposleni ima pravo na naknadu zarade u visini određeno Opštim kolektivnim ugovorom, za dane praznika u kojima se ne radi, za vrijeme godišnjeg odmora, plaćenog odsustva i slično.</p>
        <h4>Član 11.</h4><p>Poslodavac se obavezuje da obezbjedi i sprovodi zaštitu na radu u skladu sa zakonom, propisanim mjerama i normativima zaštite na radu, odnosno kolektivnim ugovorom.</p>
        <h4>Član 12.</h4><p>Zaposleni podliježe disciplinskoj odgovornosti u skladu sa zakonom.</p>
        <h4>Član 13.</h4><p>Ako Zaposleni u radu, odnosno u vezi sa radom, namjerom ili iz krajnje nepažnje prouzrokuje štetu Poslodavcu, dužan je štetu nadoknaditi, u skladu sa zakonom i kolektivnim ugovorom.</p>
        <h4>Član 14.</h4><p>Poslodavac se obavezuje da odmah po postupanju Zaposlenog na rad podnese propisane prijave i uplaćuje propisane doprinose na zaradu.</p>
        <h4>Član 15.</h4><p>Poslodavac se obavezuje da za slučaj prestanka radnog odnosa Zaposlenom vrati uredno popunjenu radnu knjižicu.</p>
        <h4>Član 16.</h4><p>Ova ponuda je sačinjena u dva primjerka od kojih svaka strana zadržava po dva, a jedan primjerak se prilaže Ministarstvu unutrašnjih poslova u svrhu dobijanja dozvole za privremeni boravak i rad Zaposlenog.</p>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:20mm;text-align:center;margin-top:16mm;">
            <div><strong>Zaposleni<br><br>{{ime}} {{prezime}}</strong><div style="border-bottom:1px solid #000;height:12mm;"></div></div>
            <div><strong>Poslodavac/Direktor</strong><br><br>{{direktor}}<div style="border-bottom:1px solid #000;height:12mm;"></div></div>
        </div>
        <p style="text-align:center;margin-top:12mm;"><strong>M.P</strong></p>
        </div>
    `,
    izjava_firma: `
        <h2 style="margin-top:8mm;">IZJAVA</h2>
        <p style="white-space:pre-line;">{{info}}</p>
        <p>Dodatno napominjemo da, uprkos kontinuiranim pokušajima zapošljavanja radne snage iz Crne Gore i regiona, nijesmo bili u mogućnosti da obezbijedimo dovoljan broj kvalifikovanih radnika za potrebe nesmetanog odvijanja poslovnih aktivnosti tokom turističke sezone. Iz navedenog razloga postoji opravdana i realna potreba za angažovanjem radnika iz inostranstva, naročito za deficitarna zanimanja u oblasti ugostiteljstva.</p>
        <p>Ovim putem potvrđujemo da je <strong>{{ime}} {{prezime}}</strong>, rođen <strong>{{datum_rodenja}} godine</strong>, broj pasoša <strong>{{pasos}}</strong>, sa stalnom adresom <strong>{{adresa}}</strong>, imenovan da radi u našoj kompaniji na poziciji <span class="veliko">{{zanimanje}}</span>.</p>
        <p>Vrijeme Trajanja ugovora na {{mjeseci}} i planirana plata: <strong>{{plata}} eura</strong></p>
        {{@iskustvo}}
        {{@posrednik}}
        <p>Ova izjava se izdaje u svrhu <strong>regulisanja konzularnih poslova i dobijanja radne dozvole</strong> i ne može se koristiti u druge svrhe.<br>Ukoliko su vam potrebne dodatne informacije, slobodno nas kontaktirajte.</p>
        <p><strong>S poštovanjem</strong></p>
        <p>{{direktor}}<br>Izvršni direktor / Executive Director</p>
        <p>Telefon: {{telefon_direktora}}</p>
    `,
    izjava_smjestaj: `
        <div class="obrazac" style="font-size:11.5pt;line-height:1.8;">
        <h2 style="margin-top:10mm;text-decoration:underline;">IZJAVA</h2>
        <p>Kojom {{naziv}}, PIB: {{pib}}, a kojeg zastupa Izvršni direktor {{direktor}}, iz {{mjesto_gen}} JMBG: {{jmbg}}</p>
        <h3 style="margin:10mm 0 6mm;font-size:13pt;text-decoration:underline;">IZJAVLJUJEM DA</h3>
        <p><strong>{{ime}} {{prezime}}</strong>, državljanin/ka <strong class="veliko">{{drz_gen}}</strong>, rođen/a dana <strong>{{datum_rodenja}}</strong> godine, sa brojem pasoša: <strong>{{pasos}}</strong>, izdatom od strane <strong>{{mjesto_izdavanja}}</strong>, dana <strong>{{datum_izdavanja}}</strong> godine, koja važi do <strong>{{datum_vazenja}}</strong> godine,</p>
        <p>stanuje u mom stanu na adresi <strong>{{adresa_smjestaja}}</strong>, upisanom u "Listu nepokretnosti <strong>{{katastar}}</strong>",</p>
        <p>i ovim potvrđujem da je navedeno lice stambeno obezbijeđeno (bez novčane nadoknade).</p>
        <div class="potpis" style="margin-top:28mm;"><strong>DAVALAC IZJAVE</strong><div style="border-bottom:1px solid #000;width:50mm;height:16mm;"></div></div>
        </div>
    `,
    izjava_notar: `
        <div class="obrazac" style="font-size:13pt;line-height:1.45;">
        <h2 style="margin-top:14mm;text-decoration:underline;font-size:18pt;">IZJAVA</h2>
        <p style="margin-top:22mm;">Ja <strong><u>{{direktor}}</u></strong> jmbg:<strong><u>{{jmbg}}</u></strong> kao osoba ovlašćena za zastupanje pravne osobe preuzimam punu odgovornost da ću, ukoliko bude potrebno, snositi sve troškove boravka stranca:</p>
        <p style="margin-top:6mm;"><strong><u>{{ime}} {{prezime}}</u></strong>, koji se poziva u Crnoj Gori, uključujući i troškove smještaja i izdržavanja te troškove napuštanja Crne Gore.</p>
        <p style="margin-top:6mm;">Takođe prilažem i potpisanu i kod notara ovjerenu izjavu da će se za stranca koji se poziva ispuniti sve obaveze koje nastanu prema Ministarstvu unutrašnjih poslova Crne Gore eventualnim smještajem imenovanog, u Prihvatilište za strance do prinudnog udaljenja iz Crne Gore, kao i da su upoznati sa kaznenim odredbama koje su propisane zakonom o strancima (Sl. list CG broj 12/2018 i 3/2019).</p>
        <div style="display:flex;justify-content:space-between;margin-top:45mm;"><strong>U {{mjesto_lok}}, {{datum_bez_tacke}}</strong><div style="text-align:right;"><u>Davalac Izjave</u><br>{{direktor}}</div></div>
        </div>
    `,
    sablon_d: `
        <div class="sablon">
        <h2 style="margin-top:8mm;">ŠABLON ZA VIZU „D“</h2>
        <h3>{{ime}} {{prezime}}</h3>
        <p>1. KAKO JE KONTAKT SA STRANCEM OSTVAREN?</p><p class="odg">{{kontakt_put}}</p>
        <p>2. DA LI JE STRANAC RANIJE BORAVIO VAN SVOJE ZEMLJE I DOKAZ?</p><p class="odg">{{boravio}}</p>
        <p>3. DA LI JE STRANAC RANIJE RADIO VAN SVOJE ZEMLJE I DOKAZ?</p><p class="odg">{{radio}}</p>
        <p>4. KOLIKA ĆE BITI BUDUĆA ZARADA STRANCU?</p><p class="odg">{{plata}} EURA</p>
        <p>5. KOLIKO POZIVAR VEĆ IMA ZAPOSLENIH STRANACA, I KOJE JE DRŽAVLJANSTVO ZAPOSLENIH STRANACA?</p><p class="odg">{{stranci}}</p>
        <p>6. DA LI ĆE STRANAC POZVATI ČLANA PORODICE U SVRHU SPAJANJA ISTE?</p><p class="odg">{{porodica}}</p>
        <p>7. SMJEŠTAJ STRANCA – ADRESA?</p><p class="odg">{{adresa_smjestaja}} UPISANOM U "LISTU NEPOKRETNOSTI {{katastar}}"</p>
        <p>8. ODGOVORNA OSOBA FIRMA</p><p class="odg">{{naziv}}, PIB: {{pib}}, A KOJEG ZASTUPA IZVRŠNI DIREKTOR {{direktor}}, IZ {{mjesto_gen}} JMBG: {{jmbg}}</p>
        </div>
    `
};

const DOC_CSS = `
    @page { size: A4 portrait; margin: 12mm 18mm; }
    body { font-family: Cambria, 'Times New Roman', serif; font-size: 11.5pt; line-height: 1.35; color: #000; padding: 8px; }
    p { margin: 0 0 3.5mm; }
    h2 { text-align: center; font-size: 13pt; margin: 0 0 5mm; }
    h3 { text-align: center; font-size: 11pt; margin: 3mm 0; }
    h4 { text-align: center; font-size: 11pt; margin: 2mm 0 1mm; }
    ul { margin: 0 0 3.5mm 10mm; }
    .veliko { text-transform: uppercase; }
    .potpis { margin-left: auto; width: max-content; text-align: right; }
    .obrazac { font-family: Calibri, Carlito, Arial, sans-serif; font-size: 10pt; line-height: 1.25; }
    .obrazac p { margin-bottom: 2.6mm; }
    .ponuda { font-size: 11pt; line-height: 1.25; }
    .ponuda p { margin-bottom: 2mm; }
    .sablon { text-align: center; }
    .sablon .odg { font-weight: bold; text-transform: uppercase; margin-bottom: 5mm; }
`;
// Dokumenti koji se štampaju bez memoranduma firme
const BEZ_MEMORANDUMA = ['ponuda', 'izjava_notar', 'sablon_d'];

function drzavaOblici(d) {
    if (!d || /egy|egip/i.test(d)) return { en: 'Egypt', gen: 'Egipta', lok: 'Egiptu' };
    return { en: d, gen: d, lok: d };
}
const GRADOVI = { 'bar': ['Bara', 'Baru'], 'budva': ['Budve', 'Budvi'], 'podgorica': ['Podgorice', 'Podgorici'], 'ulcinj': ['Ulcinja', 'Ulcinju'], 'kotor': ['Kotora', 'Kotoru'], 'tivat': ['Tivta', 'Tivtu'], 'herceg novi': ['Herceg Novog', 'Herceg Novom'] };
function gradOblik(g, i) { const x = GRADOVI[String(g || '').trim().toLowerCase()]; return x ? x[i] : (g || ''); }

// ==================== CSV ====================
function csvEscape(v) { v = String(v ?? ''); return /[;"\r\n]/.test(v) ? '"' + v.replace(/"/g, '""') + '"' : v; }
function downloadCSV(rows, filename) {
    const csv = rows.map(r => r.map(csvEscape).join(';')).join('\r\n');
    const blob = new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = filename; document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
}
// Jedan separator po fajlu (tab, ; ili ,), tako da zarezi u adresi ne kvare kolone
function parseCSV(text) {
    text = String(text).replace(/^\ufeff/, '');
    const prva = text.split(/\r?\n/)[0];
    const sep = prva.includes('\t') ? '\t' : prva.includes(';') ? ';' : ',';
    const rows = []; let row = [], cur = '', inQ = false;
    for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (inQ) { if (ch === '"' && text[i+1] === '"') { cur += '"'; i++; } else if (ch === '"') inQ = false; else cur += ch; }
        else if (ch === '"' && cur === '') inQ = true;
        else if (ch === sep) { row.push(cur); cur = ''; }
        else if (ch === '\n') { row.push(cur); rows.push(row); row = []; cur = ''; }
        else if (ch !== '\r') cur += ch;
    }
    row.push(cur); rows.push(row);
    return rows.filter(r => r.some(x => x.trim()));
}
// Excel često snima CSV kao Windows-1250, pa se č, ć, š pokvare ako se čita samo kao UTF-8
async function citajTekst(file) {
    const buf = await file.arrayBuffer();
    try { return new TextDecoder('utf-8', { fatal: true }).decode(buf); }
    catch(e) { return new TextDecoder('windows-1250').decode(buf); }
}
function bezKvaka(s) { return String(s).toLowerCase().replace(/đ/g, 'dj').normalize('NFD').replace(/[\u0300-\u036f]/g, '').trim(); }

function izveziSablonFirmeCSV() {
    const headers = ['Naziv','PIB','PDV','Adresa sjedista','Adresa smjestaja','Telefon','Email','Direktor','JMBG','Mjesto','Kontakt','Katastar','Opis firme','Banka','Zaposleni stranci'];
    downloadCSV([headers, headers.map(() => '')], 'sablon_firma.csv');
    toast('📤 Prazan šablon firme preuzet');
}
function uveziFirmuCSV(event) {
    const file = event.target.files[0]; if (!file) return;
    citajTekst(file).then((tekst) => {
        event.target.value = '';
        const rows = parseCSV(tekst);
        if (rows.length < 2) { toast('CSV nema podatke', true); return; }
        const r = rows[1];
        document.getElementById('objNaziv').value = r[0] || '';
        document.getElementById('objPIB').value = r[1] || '';
        document.getElementById('objPDV').value = r[2] || '';
        document.getElementById('objAdresa').value = r[3] || '';
        document.getElementById('objSmjestaj').value = r[4] || '';
        document.getElementById('objTelefon').value = r[5] || '';
        document.getElementById('objEmail').value = r[6] || '';
        document.getElementById('objDirektor').value = r[7] || '';
        document.getElementById('objJMBG').value = r[8] || '';
        document.getElementById('objMjesto').value = r[9] || '';
        document.getElementById('objKontakt').value = r[10] || '';
        document.getElementById('objKatastar').value = r[11] || '';
        document.getElementById('objInfo').value = r[12] || '';
        document.getElementById('objBanka').value = r[13] || '';
        document.getElementById('objStranci').value = r[14] || '';
        toast('✅ Firma uvezena');
    });
}
async function uveziRadnikeCSV(event) {
    const file = event.target.files[0]; if (!file) return;
    document.getElementById('uvozTekst').value = await citajTekst(file);
    event.target.value = '';
    parsirajUvoz();
}
function izveziPrazanObrazacRadnika() {
    const headers = ['Ime','Prezime','Datum rodjenja','Mjesto rodjenja','Drzavljanstvo','Broj pasosa','Mjesto izdavanja','Datum izdavanja','Datum vazenja','Adresa','Telefon','Zanimanje','Pol','Bracno stanje','Tip vize','Trajanje boravka','Nacin putovanja','Plata','Ugovor od','Ugovor do','Radno mjesto','Kontakt osoba','Roditelji','Iskustvo','Zanimanje engleski','Posrednik ime','Posrednik dozvola','Posrednik izdata','Posrednik firma','Posrednik rodbina','Boravio van zemlje','Radio van zemlje','Porodica'];
    downloadCSV([headers, headers.map(() => '')], 'obrazac_radnik.csv');
    toast('📤 Prazan obrazac radnika preuzet');
}

// ==================== STORAGE ====================
// Svaka izmjena u bazi dobija novi broj (rev), da jedan uređaj ne prepiše drugi bez pitanja
let redSnimanja = Promise.resolve();
async function citajCloud() {
    const { data: red, error } = await supabaseClient.from('dokumenti_data').select('*').eq('id', 1).maybeSingle();
    if (error) throw error;
    return red && red.podaci ? red.podaci : null;
}
function preuzmiCloud(cloud) { data = cloud; localStorage.removeItem('dokumenti_dirty'); saveLocal(); }
async function posalji() {
    if (!supabaseClient) return false;
    try {
        const cloud = await citajCloud();
        if (cloud && (cloud.rev || 0) !== (data.rev || 0)) {
            const zadrziMoje = confirm('Podaci su u međuvremenu promijenjeni na drugom uređaju.\n\nU redu = sačuvaj verziju sa OVOG uređaja\nOtkaži = učitaj verziju iz baze');
            try { localStorage.setItem('dokumenti_backup', JSON.stringify(zadrziMoje ? cloud : data)); } catch(e) {}
            if (!zadrziMoje) { preuzmiCloud(cloud); renderMain(); return false; }
            data.rev = cloud.rev || 0;
        }
        const novi = { ...data, rev: (data.rev || 0) + 1 };
        const { error } = await supabaseClient.from('dokumenti_data').upsert({ id: 1, podaci: novi });
        if (error) throw error;
        data.rev = novi.rev; localStorage.removeItem('dokumenti_dirty'); saveLocal();
        return true;
    } catch(e) {
        console.error(e);
        toast('⚠️ Nije sačuvano u bazu, samo na ovom uređaju', true);
        return false;
    }
}
function saveToCloud() {
    try { localStorage.setItem('dokumenti_dirty', '1'); } catch(e) {}
    saveLocal();
    redSnimanja = redSnimanja.then(posalji);
    return redSnimanja;
}
async function loadFromCloud() {
    loadLocal();
    if (!supabaseClient) return;
    try {
        if (localStorage.getItem('dokumenti_dirty') === '1') { await (redSnimanja = redSnimanja.then(posalji)); return; }
        const cloud = await citajCloud();
        if (cloud) preuzmiCloud(cloud);
    } catch(e) { toast('⚠️ Baza nije dostupna, prikazani su podaci sa uređaja', true); }
}
function loadLocal() { try { var s = localStorage.getItem('dokumenti_data'); if (s) { var p = JSON.parse(s); if (p && Array.isArray(p.objekti)) data = p; } } catch(e) {} }
function saveLocal() { try { localStorage.setItem('dokumenti_data', JSON.stringify(data)); } catch(e) { toast('⚠️ Memorija uređaja je puna', true); } }

function esc(v) { return String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function putanjaSlike(r) {
    if (r.slika_path) return r.slika_path;
    const m = String(r.slika_pasosa || '').match(/\/object\/public\/pasosi\/([^?]+)/);
    return m ? decodeURIComponent(m[1]) : null;
}
async function urlSlike(r) {
    const p = putanjaSlike(r);
    if (!p) return r.slika_pasosa || '';
    if (!supabaseClient) return '';
    const { data: d } = await supabaseClient.storage.from('pasosi').createSignedUrl(p, 600);
    return d ? d.signedUrl : '';
}

function kompresujSliku(file, maxSize = 1200, quality = 0.82) {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            const img = new Image();
            img.onload = () => {
                let w = img.width, h = img.height;
                if (w > maxSize || h > maxSize) { if (w > h) { h = Math.round(h * maxSize / w); w = maxSize; } else { w = Math.round(w * maxSize / h); h = maxSize; } }
                const canvas = document.createElement('canvas');
                canvas.width = w; canvas.height = h;
                canvas.getContext('2d').drawImage(img, 0, 0, w, h);
                canvas.toBlob((blob) => { const fr = new FileReader(); fr.onload = () => resolve(fr.result); fr.readAsDataURL(blob); }, 'image/jpeg', quality);
            };
            img.onerror = () => resolve(e.target.result);
            img.src = e.target.result;
        };
        reader.readAsDataURL(file);
    });
}
async function uploadPasoš(file) {
    const slika = await kompresujSliku(file);
    const lokalno = { slika_pasosa: slika };
    if (!supabaseClient) return lokalno;
    try {
        const fileName = `${crypto.randomUUID()}.jpg`;
        const blob = await (await fetch(slika)).blob();
        const { error } = await supabaseClient.storage.from('pasosi').upload(fileName, blob, { contentType: 'image/jpeg' });
        if (error) throw error;
        return { slika_path: fileName };
    } catch(e) { console.error(e); return lokalno; }
}

// Viza default polja
function getDefaultVizaFields() {
    return {
        prezime: { page: 0, x: 330, y: 633, size: 9, bold: true, maxWidth: 130, label: 'Prezime (1)' },
        ime: { page: 0, x: 330, y: 598, size: 9, bold: true, maxWidth: 130, label: 'Ime (2)' },
        roditelji: { page: 0, x: 57, y: 563, size: 8.5, bold: false, maxWidth: 400, label: 'Roditelji (3)' },
        datum_rodenja: { page: 0, x: 330, y: 548, size: 8.5, bold: false, maxWidth: 125, label: 'Datum rođenja (4)' },
        mjesto_rodenja: { page: 0, x: 57, y: 512, size: 8.5, bold: false, maxWidth: 400, label: 'Mjesto rođenja (5)' },
        drzavljanstvo: { page: 0, x: 57, y: 486, size: 8.5, bold: false, maxWidth: 400, label: 'Državljanstvo (6)' },
        orig_drz: { page: 0, x: 57, y: 460, size: 8.5, bold: false, maxWidth: 400, label: 'Orig. drž. (7)' },
        pasos: { page: 0, x: 360, y: 169, size: 9, bold: true, maxWidth: 95, label: 'Broj pasoša (11)' },
        mjesto_izdavanja: { page: 0, x: 260, y: 152, size: 8.5, bold: false, maxWidth: 195, label: 'Izdata od (12)' },
        datum_izdavanja: { page: 0, x: 290, y: 136, size: 8.5, bold: false, maxWidth: 165, label: 'Datum izdavanja (13)' },
        datum_vazenja: { page: 0, x: 310, y: 119, size: 8.5, bold: false, maxWidth: 145, label: 'Rok važenja (14)' },
        zanimanje: { page: 1, x: 320, y: 802, size: 8.5, bold: false, maxWidth: 145, label: 'Zanimanje (17)' },
        poslodavac: { page: 1, x: 56, y: 730, size: 8, bold: false, maxWidth: 400, label: 'Poslodavac (18)' },
        drzava_odredista: { page: 1, x: 340, y: 709, size: 8.5, bold: false, maxWidth: 125, label: 'Država odredišta (19)' },
        trajanje_boravka: { page: 1, x: 335, y: 499, size: 8, bold: false, maxWidth: 60, label: 'Trajanje boravka (24)' },
        svrha: { page: 1, x: 135, y: 418, size: 8.5, bold: false, maxWidth: 320, label: 'Svrha (25)' },
        host: { page: 1, x: 56, y: 361, size: 8, bold: false, maxWidth: 400, label: 'Host (26)' },
        adresa_cg: { page: 1, x: 56, y: 309, size: 8.5, bold: false, maxWidth: 400, label: 'Adresa u CG (27)' },
        troskovi: { page: 1, x: 56, y: 229, size: 8, bold: false, maxWidth: 400, label: 'Troškovi (28)' },
        datum_dolaska: { page: 1, x: 340, y: 94, size: 8.5, bold: false, maxWidth: 120, label: 'Datum dolaska (30)' },
        datum_odlaska: { page: 1, x: 340, y: 70, size: 8.5, bold: false, maxWidth: 120, label: 'Datum odlaska (31)' },
        nacin_putovanja: { page: 1, x: 380, y: 45, size: 8.5, bold: false, maxWidth: 80, label: 'Način putovanja (32)' },
        sup_ime: { page: 2, x: 360, y: 801, size: 8.5, bold: false, maxWidth: 200, label: 'Supružnik ime (33)' },
        sup_prezime: { page: 2, x: 360, y: 775, size: 8.5, bold: false, maxWidth: 200, label: 'Supružnik prezime (34)' },
        sup_prezime_rodj: { page: 2, x: 300, y: 739, size: 8.5, bold: false, maxWidth: 250, label: 'Prezime pri rođenju (35)' },
        sup_datum_rodj: { page: 2, x: 370, y: 712, size: 8.5, bold: false, maxWidth: 180, label: 'Datum rođenja supružnika (36)' },
        sup_mjesto_rodj: { page: 2, x: 370, y: 685, size: 8.5, bold: false, maxWidth: 180, label: 'Mjesto rođenja supružnika (37)' },
        djeca_1: { page: 2, x: 75, y: 616, size: 8, bold: false, maxWidth: 400, label: 'Dijete 1 (38)' },
        djeca_2: { page: 2, x: 75, y: 598, size: 8, bold: false, maxWidth: 400, label: 'Dijete 2 (38)' },
        djeca_3: { page: 2, x: 75, y: 579, size: 8, bold: false, maxWidth: 400, label: 'Dijete 3 (38)' },
        adresa: { page: 2, x: 57, y: 137, size: 8.5, bold: false, maxWidth: 450, label: 'Adresa podnosioca (40)' },
        telefon: { page: 2, x: 57, y: 105, size: 8.5, bold: false, maxWidth: 300, label: 'Telefon (41)' },
        datum_mjesto: { page: 2, x: 330, y: 93, size: 8.5, bold: false, maxWidth: 220, label: 'Datum i mjesto (42)' }
    };
}
var vizaFields = {};
var selectedVizaFieldKey = null;
var vizaImgCache = {};

async function loadVizaFields() {
    if (data.vizaFieldsV2 && Object.keys(data.vizaFieldsV2).length > 0) vizaFields = JSON.parse(JSON.stringify(data.vizaFieldsV2));
    else vizaFields = getDefaultVizaFields();
}
async function saveVizaFields() {
    data.vizaFieldsV2 = JSON.parse(JSON.stringify(vizaFields));
    if (!await saveToCloud()) return;
    document.getElementById('vizaEditorStatus').textContent = '✅ Sačuvano';
    toast('✅ Pozicije vize sačuvane');
}

// ==================== INIT ====================
async function udji() {
    document.getElementById('loginScreen').style.display = 'none';
    document.getElementById('appContent').style.display = 'block';
    loadLocal(); renderMain();
    await loadFromCloud(); await loadVizaFields(); renderMain();
}
window.login = async function() {
    if (!supabaseClient) { toast('Nema veze sa serverom. Osvježite stranicu.', true); return; }
    const email = document.getElementById('loginEmail').value.trim();
    const password = document.getElementById('loginLozinka').value;
    const { error } = await supabaseClient.auth.signInWithPassword({ email, password });
    if (error) { toast('Prijava nije uspjela. Provjerite email, lozinku i internet vezu.', true); return; }
    document.getElementById('loginLozinka').value = '';
    await udji();
};
window.logout = async function() {
    await redSnimanja;
    const nesacuvano = localStorage.getItem('dokumenti_dirty') === '1';
    if (supabaseClient) await supabaseClient.auth.signOut({ scope: 'local' });
    if (!nesacuvano) { localStorage.removeItem('dokumenti_data'); data = { objekti: [] }; }
    document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
    document.getElementById('mainContent').innerHTML = '';
    document.getElementById('loginScreen').style.display = 'flex';
    document.getElementById('appContent').style.display = 'none';
    aktivniObjektId = null; aktivniFolder = null;
};

// ==================== RENDER ====================
function renderMain() {
    if (!aktivniObjektId) renderObjekti();
    else if (!aktivniFolder) renderFolderi();
    else renderRadnici();
}
function renderObjekti() {
    const c = document.getElementById('mainContent');
    if (data.objekti.length === 0) { c.innerHTML = '<div class="no-data">Nema objekata.</div>'; return; }
    let html = '<div class="grid">';
    data.objekti.forEach(o => {
        const br = (o.radnici || []).length;
        html += `<div class="card" onclick="otvoriObjekt('${o.id}')">
            <div class="actions" onclick="event.stopPropagation()">
                <button class="btn btn-sm btn-warning" onclick="urediObjekt('${o.id}')">✏️</button>
                <button class="btn btn-sm btn-danger" onclick="obrisiObjekt('${o.id}')">🗑</button>
            </div>
            <h3>🏢 ${esc(o.naziv)}</h3>
            <div style="font-size:13px;color:#666;">${esc(o.adresa)}<br>Smještaj: ${esc(o.adresa_smjestaja || '-')}<br>PIB: ${esc(o.pib || '-')}<br>👥 ${br} radnika</div>
        </div>`;
    });
    c.innerHTML = html + '</div>';
}
function renderFolderi() {
    const c = document.getElementById('mainContent');
    const o = data.objekti.find(x => x.id === aktivniObjektId);
    if (!o) { aktivniObjektId = null; renderMain(); return; }
    let html = `<div class="breadcrumb"><a onclick="idiNaObjekte()">🏢 Objekti</a> › <b>${esc(o.naziv)}</b></div><div class="grid">`;
    FOLDERI.forEach(f => {
        const br = (o.radnici || []).filter(r => r.dokumenti && r.dokumenti[f.id]).length;
        html += `<div class="card" onclick="otvoriFolder('${f.id}')" style="border-left-color:${f.boja};"><h3>${f.naziv}</h3><div style="font-size:13px;color:#666;">👥 ${br} radnika sa dokumentima</div></div>`;
    });
    c.innerHTML = html + '</div>';
}
function renderRadnici() {
    const c = document.getElementById('mainContent');
    const o = data.objekti.find(x => x.id === aktivniObjektId);
    const f = FOLDERI.find(x => x.id === aktivniFolder);
    let html = `<div class="breadcrumb"><a onclick="idiNaObjekte()">🏢 Objekti</a> › <a onclick="idiNaFoldere()">${esc(o.naziv)}</a> › <b>${f.naziv}</b></div>`;
    html += '<div style="margin-bottom:15px;display:flex;gap:8px;flex-wrap:wrap;"><button onclick="showUvoz()" class="btn btn-primary">📥 Uvezi radnike</button><button onclick="dodajRadnikaRucno()" class="btn btn-success">+ Dodaj ručno</button></div>';
    if (!o.radnici || o.radnici.length === 0) html += '<div class="no-data">Nema radnika.</div>';
    else {
        o.radnici.forEach((r, idx) => {
            const ima = r.dokumenti && r.dokumenti[aktivniFolder];
            html += `<div class="radnik-card">
                <div class="radnik-info" onclick="generisiDokumente(${idx})" style="display:flex;align-items:center;gap:10px;">
                    ${r.slika_pasosa || r.slika_path ? `<img data-idx="${idx}" alt="" style="width:40px;height:40px;object-fit:cover;border-radius:5px;border:1px solid #ddd;">` : `<div style="width:40px;height:40px;background:#eee;border-radius:5px;display:flex;align-items:center;justify-content:center;font-size:10px;color:#999;">Nema</div>`}
                    <div>
                        <strong>${esc(r.ime)} ${esc(r.prezime)}</strong>
                        <small>Pasoš: ${esc(r.pasos || '-')} | ${esc(r.zanimanje || '-')} | ${esc(r.mjesto_rodenja || '-')}</small>
                        ${ima ? '<span class="badge" style="background:#d4edda;color:#155724;">✅ Ima dokumente</span>' : '<span class="badge" style="background:#fff3cd;color:#856404;">⚠️ Nema</span>'}
                        ${r.tip_vize ? `<span class="badge" style="background:#e2e3ff;color:#3d3db3;">${esc(r.tip_vize)}</span>` : ''}
                    </div>
                </div>
                <div style="display:flex;gap:5px;">
                    <button onclick="generisiDokumente(${idx})" class="btn btn-sm btn-info">📄 Generiši</button>
                    <button onclick="urediRadnika(${idx})" class="btn btn-sm btn-warning">✏️</button>
                    <button onclick="obrisiRadnika(${idx})" class="btn btn-sm btn-danger">🗑</button>
                </div>
            </div>`;
        });
    }
    c.innerHTML = html;
    c.querySelectorAll('img[data-idx]').forEach(async img => { img.src = await urlSlike(o.radnici[img.dataset.idx]); });
}
function idiNaObjekte() { aktivniObjektId = null; aktivniFolder = null; renderMain(); }
function idiNaFoldere() { aktivniFolder = null; renderMain(); }
function otvoriObjekt(id) { aktivniObjektId = id; aktivniFolder = null; renderMain(); }
function otvoriFolder(id) { aktivniFolder = id; renderMain(); }

// ==================== OBJEKTI ====================
function showNoviObjekt() {
    editingObjektId = null;
    document.getElementById('objektTitle').textContent = 'Novi objekat';
    ['Naziv','PIB','PDV','Adresa','Smjestaj','Telefon','Email','Direktor','JMBG','Mjesto','Kontakt','Katastar','Info','Banka','Stranci'].forEach(k => { document.getElementById('obj' + k).value = ''; });
    document.getElementById('objLogoPreview').innerHTML = '';
    showModal('objektModal');
}
function urediObjekt(id) {
    const o = data.objekti.find(x => x.id === id); if (!o) return;
    editingObjektId = id;
    document.getElementById('objektTitle').textContent = 'Uredi objekat';
    document.getElementById('objNaziv').value = o.naziv || '';
    document.getElementById('objPIB').value = o.pib || '';
    document.getElementById('objPDV').value = o.pdv || '';
    document.getElementById('objAdresa').value = o.adresa || '';
    document.getElementById('objSmjestaj').value = o.adresa_smjestaja || '';
    document.getElementById('objTelefon').value = o.telefon || '';
    document.getElementById('objEmail').value = o.email || '';
    document.getElementById('objDirektor').value = o.direktor || '';
    document.getElementById('objJMBG').value = o.jmbg || '';
    document.getElementById('objMjesto').value = o.mjesto || '';
    document.getElementById('objKontakt').value = o.kontakt || '';
    document.getElementById('objKatastar').value = o.katastar || '';
    document.getElementById('objInfo').value = o.info || '';
    document.getElementById('objBanka').value = o.banka || '';
    document.getElementById('objStranci').value = o.stranci || '';
    document.getElementById('objLogoPreview').innerHTML = '';
    if (o.logo) document.getElementById('objLogoPreview').innerHTML = `<img src="${o.logo}" style="max-height:80px;">`;
    showModal('objektModal');
}
async function sacuvajObjekt() {
    const naziv = document.getElementById('objNaziv').value.trim();
    if (!naziv) { toast('Unesite naziv firme', true); return; }
    const logo = document.getElementById('objLogoPreview').querySelector('img')?.src || null;
    const podaci = { naziv, pib: document.getElementById('objPIB').value, pdv: document.getElementById('objPDV').value, adresa: document.getElementById('objAdresa').value, adresa_smjestaja: document.getElementById('objSmjestaj').value, telefon: document.getElementById('objTelefon').value, email: document.getElementById('objEmail').value, direktor: document.getElementById('objDirektor').value, jmbg: document.getElementById('objJMBG').value, mjesto: document.getElementById('objMjesto').value, kontakt: document.getElementById('objKontakt').value, katastar: document.getElementById('objKatastar').value, info: document.getElementById('objInfo').value, banka: document.getElementById('objBanka').value, stranci: document.getElementById('objStranci').value };
    if (editingObjektId) { const o = data.objekti.find(x => x.id === editingObjektId); Object.assign(o, podaci); if (logo) o.logo = logo; }
    else data.objekti.push({ id: 'o_' + Date.now(), ...podaci, logo, radnici: [] });
    const ok = await saveToCloud(); closeModal('objektModal'); renderMain(); if (ok) toast('✅ Objekat sačuvan');
}
function ucitajLogo(event) {
    const file = event.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => {
        const img = new Image();
        img.onload = () => {
            const k = Math.min(1, 400 / Math.max(img.width, img.height));
            const c = document.createElement('canvas'); c.width = Math.round(img.width * k); c.height = Math.round(img.height * k);
            c.getContext('2d').drawImage(img, 0, 0, c.width, c.height);
            document.getElementById('objLogoPreview').innerHTML = `<img src="${c.toDataURL('image/png')}" style="max-height:80px;">`;
        };
        img.src = e.target.result;
    };
    reader.readAsDataURL(file);
}
async function obrisiObjekt(id) {
    const o = data.objekti.find(x => x.id === id); if (!o) return;
    if (!confirm(`Obrisati objekat "${o.naziv}" i sve njegove radnike (${(o.radnici || []).length})?`)) return;
    data.objekti = data.objekti.filter(x => x.id !== id);
    const ok = await saveToCloud(); renderMain(); if (ok) toast('🗑 Obrisano');
}

// ==================== UVOZ ====================
function showUvoz() {
    document.getElementById('uvozTekst').value = '';
    document.getElementById('uvozPreview').innerHTML = '';
    trenutniUvoz = [];
    showModal('uvozModal');
}
function normalizujDatum(v) {
    if (!v) return '';
    let s = String(v).trim().replace(/[^\d\/\-\.]/g, '');
    if (!s) return String(v).trim();
    let p = s.split(/[\/\-\.]+/).filter(x => x !== '');
    if (p.length === 3) { if (p[0].length === 4) p.reverse(); let d = p[0].padStart(2, '0'), m = p[1].padStart(2, '0'), y = p[2]; if (y.length === 2) y = '20' + y; return `${d}.${m}.${y}`; }
    return String(v).trim();
}
function ocistiTelefon(v) {
    if (!v) return '';
    let s = String(v).trim();
    if (/^\d+(\.\d+)?E\+\d+$/i.test(s)) { try { return Number(s).toLocaleString('fullwide', { useGrouping: false }); } catch(e) {} }
    return s;
}
function parsirajUvoz() {
    const tekst = document.getElementById('uvozTekst').value.trim();
    if (!tekst) { toast('Zalijepi tekst!', true); return; }
    const linije = tekst.split(/\r?\n/);
    const radnici = [];
    let trenutni = null;

    const prva = bezKvaka(linije[0] || '');
    if (prva.includes('ime') && prva.includes('prezime') && prva.includes('pasos')) {
        const redovi = parseCSV(tekst);
        const zag = redovi[0].map(bezKvaka);
        const find = (fn) => zag.findIndex(h => fn(h));
        const je = (...n) => find(h => n.includes(h));
        const ima = (...n) => find(h => n.every(x => h.includes(x)));
        const idx = {
            ime: je('ime'), prezime: je('prezime'),
            datum_rodenja: ima('datum', 'rodjenja'), mjesto_rodenja: ima('mjesto', 'rodjenja'),
            drzavljanstvo: je('drzavljanstvo'), pasos: je('broj pasosa', 'pasos'),
            mjesto_izdavanja: ima('mjesto izdavanja'), datum_izdavanja: ima('datum izdavanja'),
            datum_vazenja: ima('datum vazenja'), adresa: je('adresa'), telefon: je('telefon'),
            zanimanje: je('zanimanje'), radno_mjesto: je('radno mjesto'),
            kontakt_osoba: ima('kontakt osoba'), roditelji: find(h => h.includes('ime oca') || h === 'roditelji'),
            pol: je('pol'), bracno: ima('bracno'), plata: ima('plata'), ugovor_od: je('ugovor od'), ugovor_do: je('ugovor do'),
            tip_vize: ima('tip vize'), trajanje_boravka: ima('trajanje boravka'), nacin_putovanja: ima('nacin putovanja'), iskustvo: je('iskustvo'),
            zanimanje_en: je('zanimanje engleski'), posrednik_ime: je('posrednik ime'), posrednik_dozvola: je('posrednik dozvola'), posrednik_izdata: je('posrednik izdata'), posrednik_firma: je('posrednik firma'), posrednik_rodbina: je('posrednik rodbina'), boravio: je('boravio van zemlje'), radio: je('radio van zemlje'), porodica: je('porodica')
        };
        for (const red of redovi.slice(1)) {
            const r = {};
            Object.entries(idx).forEach(([k, ci]) => { const v = (red[ci] || '').trim(); if (ci >= 0 && v) r[k] = v; });
            if (!r.ime && !r.prezime && !r.pasos) continue;
            ['datum_rodenja','datum_izdavanja','datum_vazenja','ugovor_od','ugovor_do'].forEach(k => { if (r[k]) r[k] = normalizujDatum(r[k]); });
            if (r.telefon) r.telefon = ocistiTelefon(r.telefon);
            finalizujRadnika(r); radnici.push(r);
        }
        trenutniUvoz = radnici; prikaziUvozPreview(); return;
    }

    // Copy-paste fallback
    function uzmiVrij(d) { for (let i = 1; i < d.length; i++) if (d[i] && d[i].trim()) return d[i].trim(); return ''; }
    function uzmiSve(d) { return d.slice(1).map(x => (x || '').trim()).filter(x => x); }
    linije.forEach(linija => {
        if (!linija.trim()) return;
        const cols = linija.split('\t').map(x => (x || '').trim());
        const kljuc = (cols[0] || '').toLowerCase().replace(/[\(\):\.,\/\\]/g, ' ').replace(/\s+/g, ' ').trim();
        if (!kljuc || kljuc === 'applicant' || kljuc.startsWith('child')) return;
        const vrijed = uzmiVrij(cols);
        const sve = uzmiSve(cols);
        const jeName = /^(name|ime)(\s|$)/.test(kljuc) && !kljuc.includes('father') && !kljuc.includes('mother') && !kljuc.includes('spouse');
        const jeSurname = kljuc.includes('surname') && !kljuc.includes('spouse') && !kljuc.includes('spuoses');
        if (jeName) {
            if (trenutni && (trenutni.ime || (trenutni.prezime && trenutni.pasos))) { finalizujRadnika(trenutni); radnici.push(trenutni); trenutni = {}; }
            if (!trenutni) trenutni = {};
            trenutni.ime = vrijed;
            if (sve.length > 1 && !trenutni.zanimanje) trenutni.zanimanje = sve.slice(1).join(' ').trim();
            return;
        }
        if (jeSurname) {
            if (trenutni && trenutni.prezime && (trenutni.ime || trenutni.pasos)) { finalizujRadnika(trenutni); radnici.push(trenutni); trenutni = {}; }
            if (!trenutni) trenutni = {};
            trenutni.prezime = vrijed;
            return;
        }
        if (!trenutni) trenutni = {};
        if (kljuc.includes('job') || kljuc.includes('position') || kljuc.includes('occupation')) { if (vrijed && !trenutni.zanimanje) trenutni.zanimanje = vrijed; }
        else if (kljuc.includes('place of birth')) trenutni.mjesto_rodenja = vrijed;
        else if (kljuc.includes('addr') || kljuc.includes('adresa')) trenutni.adresa = vrijed;
        else if (kljuc.includes('practical experience') || kljuc.includes('working outside')) trenutni.iskustvo = sve.join(' | ');
        else if (kljuc.includes('place of passport issuance') || kljuc.includes('passport issuing')) trenutni.mjesto_izdavanja = vrijed;
        else if (kljuc.includes('passport number') || kljuc.includes('no of passport')) trenutni.pasos = vrijed.replace(/\s+/g, '');
        else if (kljuc.includes('contact person')) trenutni.kontakt_osoba = vrijed;
        else if (kljuc.includes('nominated workplace') || kljuc.includes('workplace')) trenutni.radno_mjesto = vrijed;
        else if (kljuc.includes('name of father')) trenutni.roditelji = vrijed;
        else if (kljuc.includes('mother')) trenutni.roditelji = (trenutni.roditelji ? trenutni.roditelji + ' / ' : '') + vrijed;
        else if (kljuc.includes('date of birth') && !kljuc.includes('spouse') && !kljuc.includes('children')) trenutni.datum_rodenja = normalizujDatum(vrijed);
        else if (kljuc.includes('current nationality')) trenutni.drzavljanstvo = vrijed;
        else if (kljuc.includes('date of issue')) trenutni.datum_izdavanja = normalizujDatum(vrijed);
        else if (kljuc.includes('passport expiry') || kljuc.includes('valid until')) trenutni.datum_vazenja = normalizujDatum(vrijed);
        else if (kljuc.includes('phone number')) trenutni.telefon = ocistiTelefon(vrijed);
    });
    if (trenutni && (trenutni.ime || trenutni.prezime || trenutni.pasos)) { finalizujRadnika(trenutni); radnici.push(trenutni); }
    trenutniUvoz = radnici; prikaziUvozPreview();
}
function finalizujRadnika(r) {
    if (!r) return;
    if (!r.drzavljanstvo) r.drzavljanstvo = 'Egyptian';
    if (!r.ime) r.ime = 'Nepoznato'; if (!r.prezime) r.prezime = 'Nepoznato';
    r.pol = /^(ž|z|f)/i.test(r.pol || '') ? 'Ž' : 'M';
    const b = bezKvaka(r.bracno || '');
    r.bracno = /^(married|ozenjen|udata|udat)/.test(b) ? 'Married' : /^(divorced|razveden)/.test(b) ? 'Divorced' : /^(widow|udov)/.test(b) ? 'Widow' : 'Single';
    r.tip_vize = /prod|extension/.test(bezKvaka(r.tip_vize || '')) ? 'Produžetak' : 'Nova viza';
    if (!r.plata) r.plata = '850';
    r.posrednik_rodbina = /^da$/i.test(r.posrednik_rodbina || '') ? 'Da' : 'Ne';
    if (!r.tip_vize) r.tip_vize = 'Nova viza';
    if (!r.trajanje_boravka) r.trajanje_boravka = '180';
    if (!r.nacin_putovanja) r.nacin_putovanja = 'Avionom';
}
function prikaziUvozPreview() {
    const radnici = trenutniUvoz;
    if (radnici.length === 0) { document.getElementById('uvozPreview').innerHTML = '<div class="info-box info-danger">❌ Nisam prepoznao nijednog radnika.</div>'; return; }
    let html = `<div class="info-box info-success">✅ Prepoznato <strong>${radnici.length}</strong> radnika:</div><div style="overflow-x:auto;"><table><thead><tr><th>Ime</th><th>Prezime</th><th>Pasoš</th><th>Zanimanje</th></tr></thead><tbody>`;
    radnici.forEach(r => { html += `<tr><td>${esc(r.ime || '-')}</td><td>${esc(r.prezime || '-')}</td><td>${esc(r.pasos || '-')}</td><td>${esc(r.zanimanje || '-')}</td></tr>`; });
    html += `</tbody></table></div><button onclick="potvrdiUvoz()" class="btn btn-success" style="width:100%;padding:12px;margin-top:15px;">✅ Dodaj ${radnici.length} radnika</button>`;
    document.getElementById('uvozPreview').innerHTML = html;
}
async function potvrdiUvoz() {
    const o = data.objekti.find(x => x.id === aktivniObjektId); if (!o) return;
    if (!o.radnici) o.radnici = [];
    let dodano = 0;
    trenutniUvoz.forEach(r => {
        let postoji = false;
        if (r.pasos) postoji = o.radnici.some(x => x.pasos === r.pasos);
        if (!postoji) { o.radnici.push(r); dodano++; }
    });
    const ok = await saveToCloud(); closeModal('uvozModal'); renderMain(); if (ok) toast(`✅ Dodano ${dodano}, preskočeno ${trenutniUvoz.length - dodano} (isti pasoš)`);
}

// ==================== RADNIK CRUD ====================
function dodajRadnikaRucno() {
    editingRadnikIndex = null;
    ['Ime','Prezime','DatumRodjenja','MjestoRodjenja','Pasos','MjestoIzdavanja','DatumIzdavanja','DatumVazenja','Adresa','Telefon','Zanimanje','Kontakt','RadnoMjesto','UgovorOd','UgovorDo','Plata','Roditelji','Iskustvo','TrajanjeBoravka','NacinPutovanja','ZanimanjeEn','PosrednikIme','PosrednikDozvola','PosrednikIzdata','PosrednikFirma','Boravio','Radio','Porodica'].forEach(k => { const el = document.getElementById('rad' + k); if (el) el.value = ''; });
    document.getElementById('radDrzavljanstvo').value = 'Egyptian';
    document.getElementById('radPol').value = 'M';
    document.getElementById('radBracno').value = 'Single';
    document.getElementById('radPosrednikRodbina').value = 'Ne';
    document.getElementById('radTipVize').value = 'Nova viza';
    document.getElementById('radSlikaPreview').innerHTML = '';
    showModal('radnikModal');
}
function urediRadnika(idx) {
    const o = data.objekti.find(x => x.id === aktivniObjektId);
    const r = o.radnici[idx];
    editingRadnikIndex = idx;
    document.getElementById('radIme').value = r.ime || '';
    document.getElementById('radPrezime').value = r.prezime || '';
    document.getElementById('radDatumRodjenja').value = r.datum_rodenja || '';
    document.getElementById('radMjestoRodjenja').value = r.mjesto_rodenja || '';
    document.getElementById('radDrzavljanstvo').value = r.drzavljanstvo || '';
    document.getElementById('radPasos').value = r.pasos || '';
    document.getElementById('radMjestoIzdavanja').value = r.mjesto_izdavanja || '';
    document.getElementById('radDatumIzdavanja').value = r.datum_izdavanja || '';
    document.getElementById('radDatumVazenja').value = r.datum_vazenja || '';
    document.getElementById('radAdresa').value = r.adresa || '';
    document.getElementById('radTelefon').value = r.telefon || '';
    document.getElementById('radZanimanje').value = r.zanimanje || '';
    document.getElementById('radKontakt').value = r.kontakt_osoba || '';
    document.getElementById('radRadnoMjesto').value = r.radno_mjesto || '';
    document.getElementById('radUgovorOd').value = r.ugovor_od || '';
    document.getElementById('radUgovorDo').value = r.ugovor_do || '';
    document.getElementById('radPlata').value = r.plata || '850';
    document.getElementById('radRoditelji').value = r.roditelji || '';
    document.getElementById('radPol').value = r.pol || 'M';
    document.getElementById('radBracno').value = r.bracno || 'Single';
    document.getElementById('radTipVize').value = r.tip_vize || 'Nova viza';
    document.getElementById('radTrajanjeBoravka').value = r.trajanje_boravka || '180';
    document.getElementById('radNacinPutovanja').value = r.nacin_putovanja || 'Avionom';
    document.getElementById('radIskustvo').value = r.iskustvo || '';
    document.getElementById('radZanimanjeEn').value = r.zanimanje_en || '';
    document.getElementById('radPosrednikIme').value = r.posrednik_ime || '';
    document.getElementById('radPosrednikDozvola').value = r.posrednik_dozvola || '';
    document.getElementById('radPosrednikIzdata').value = r.posrednik_izdata || '';
    document.getElementById('radPosrednikFirma').value = r.posrednik_firma || '';
    document.getElementById('radBoravio').value = r.boravio || '';
    document.getElementById('radRadio').value = r.radio || '';
    document.getElementById('radPorodica').value = r.porodica || '';
    document.getElementById('radPosrednikRodbina').value = r.posrednik_rodbina || 'Ne';
    document.getElementById('radSlikaPreview').innerHTML = '';
    showModal('radnikModal');
    urlSlike(r).then(u => { if (u && editingRadnikIndex === idx) document.getElementById('radSlikaPreview').innerHTML = `<img src="${esc(u)}" style="max-height:100px;">`; });
}
function previewPasoš(event) {
    const file = event.target.files[0]; if (!file) return;
    const reader = new FileReader();
    reader.onload = (e) => { document.getElementById('radSlikaPreview').innerHTML = `<img src="${e.target.result}" style="max-height:100px;">`; };
    reader.readAsDataURL(file);
}
async function sacuvajRadnika() {
    const o = data.objekti.find(x => x.id === aktivniObjektId); if (!o) return;
    if (!o.radnici) o.radnici = [];
    const novi = {
        ime: document.getElementById('radIme').value.trim(), prezime: document.getElementById('radPrezime').value.trim(),
        datum_rodenja: document.getElementById('radDatumRodjenja').value.trim(), mjesto_rodenja: document.getElementById('radMjestoRodjenja').value.trim(),
        drzavljanstvo: document.getElementById('radDrzavljanstvo').value.trim(),
        pasos: document.getElementById('radPasos').value.trim(), mjesto_izdavanja: document.getElementById('radMjestoIzdavanja').value.trim(),
        datum_izdavanja: document.getElementById('radDatumIzdavanja').value.trim(), datum_vazenja: document.getElementById('radDatumVazenja').value.trim(),
        adresa: document.getElementById('radAdresa').value.trim(), telefon: document.getElementById('radTelefon').value.trim(),
        zanimanje: document.getElementById('radZanimanje').value.trim(), kontakt_osoba: document.getElementById('radKontakt').value.trim(),
        radno_mjesto: document.getElementById('radRadnoMjesto').value.trim(), ugovor_od: document.getElementById('radUgovorOd').value.trim(),
        ugovor_do: document.getElementById('radUgovorDo').value.trim(), plata: document.getElementById('radPlata').value.trim() || '850',
        roditelji: document.getElementById('radRoditelji').value.trim(), pol: document.getElementById('radPol').value,
        bracno: document.getElementById('radBracno').value, tip_vize: document.getElementById('radTipVize').value,
        trajanje_boravka: document.getElementById('radTrajanjeBoravka').value.trim() || '180',
        nacin_putovanja: document.getElementById('radNacinPutovanja').value.trim() || 'Avionom',
        zanimanje_en: document.getElementById('radZanimanjeEn').value.trim(),
        posrednik_ime: document.getElementById('radPosrednikIme').value.trim(),
        posrednik_dozvola: document.getElementById('radPosrednikDozvola').value.trim(),
        posrednik_izdata: document.getElementById('radPosrednikIzdata').value.trim(),
        posrednik_firma: document.getElementById('radPosrednikFirma').value.trim(),
        boravio: document.getElementById('radBoravio').value.trim(),
        radio: document.getElementById('radRadio').value.trim(),
        porodica: document.getElementById('radPorodica').value.trim(),
        posrednik_rodbina: document.getElementById('radPosrednikRodbina').value,
        iskustvo: document.getElementById('radIskustvo').value.trim()
    };
    const fi = document.getElementById('radSlikaPasoša');
    const stari = editingRadnikIndex !== null ? o.radnici[editingRadnikIndex] : {};
    const spojen = { ...stari, ...novi };
    if (fi && fi.files.length > 0) { toast('⏳ Upload...'); delete spojen.slika_pasosa; delete spojen.slika_path; Object.assign(spojen, await uploadPasoš(fi.files[0])); }
    if (editingRadnikIndex !== null) o.radnici[editingRadnikIndex] = spojen;
    else o.radnici.push(spojen);
    document.getElementById('radSlikaPasoša').value = '';
    document.getElementById('radSlikaPreview').innerHTML = '';
    const ok = await saveToCloud(); closeModal('radnikModal'); renderMain(); if (ok) toast('✅ Radnik sačuvan');
}
async function obrisiRadnika(idx) {
    if (!confirm('Obrisati radnika?')) return;
    const o = data.objekti.find(x => x.id === aktivniObjektId);
    o.radnici.splice(idx, 1);
    const ok = await saveToCloud(); renderMain(); if (ok) toast('🗑 Obrisano');
}

// ==================== GENERISANJE ====================
function generisiDokumente(idx) {
    const o = data.objekti.find(x => x.id === aktivniObjektId);
    const r = o.radnici[idx];
    const tipovi = TIPOVI_DOK[aktivniFolder] || [];
    let html = `<div class="info-box info-info"><strong>Radnik:</strong> ${esc(r.ime)} ${esc(r.prezime)}<br><strong>Pasoš:</strong> ${esc(r.pasos || '-')}<br><strong>Tip vize:</strong> ${esc(r.tip_vize || 'Nova viza')}</div>`;
    html += '<div class="grid-2"><div class="form-group"><label>Datum izdavanja:</label>';
    html += `<input type="date" id="genDatum" value="${new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0,10)}"></div>`;
    html += '<div class="form-group"><label>Mjesto:</label>';
    html += `<input type="text" id="genMjesto" value="${esc(o.mjesto || 'Budva')}"></div></div>`;
    html += '<div style="margin:10px 0;"><button onclick="stiklirajSve()" class="btn btn-secondary btn-sm">✅ Štikliraj sve</button> <button onclick="odstiklirajSve()" class="btn btn-secondary btn-sm">⬜ Odštikliraj sve</button></div>';
    html += '<h3 style="margin-top:15px;font-size:16px;">Odaberi dokumente:</h3><div style="background:#f8f9fa;padding:15px;border-radius:6px;">';
    tipovi.forEach(t => {
        html += `<label style="display:block;padding:8px;cursor:pointer;"><input type="checkbox" class="genDok" value="${t.id}" style="margin-right:8px;">${t.naziv}</label>`;
    });
    html += `</div><button onclick="generisiOdabrane(${idx})" class="btn btn-success" style="width:100%;padding:14px;margin-top:15px;font-size:15px;">📄 Generiši odabrane</button>`;
    document.getElementById('generisiContent').innerHTML = html;
    showModal('generisiModal');
}
function stiklirajSve() { document.querySelectorAll('.genDok').forEach(c => c.checked = true); }
function odstiklirajSve() { document.querySelectorAll('.genDok').forEach(c => c.checked = false); }

async function generisiOdabrane(idx) {
    const o = data.objekti.find(x => x.id === aktivniObjektId);
    const r = o.radnici[idx];
    const datum = document.getElementById('genDatum').value;
    const mjesto = document.getElementById('genMjesto').value;
    const odabrani = Array.from(document.querySelectorAll('.genDok:checked')).map(c => c.value);
    if (odabrani.length === 0) { toast('Odaberi barem jedan', true); return; }
    if (!r.dokumenti) r.dokumenti = {};
    if (!r.dokumenti[aktivniFolder]) r.dokumenti[aktivniFolder] = {};
    odabrani.forEach(tip => { r.dokumenti[aktivniFolder][tip] = { datum, mjesto, kreirano: new Date().toISOString() }; });
    saveToCloud();

    const htmlTipovi = odabrani.filter(t => t !== 'viza_obrazac');
    const imaVizu = odabrani.includes('viza_obrazac');

    if (htmlTipovi.length > 0 && !imaVizu) {
        const dijelovi = htmlTipovi.map((tip, i) => {
            const html = generisiHTMLDokumenta(o, r, tip, datum, mjesto);
            const bodyMatch = html.match(/<body[^>]*>([\s\S]*)<\/body>/i);
            const body = bodyMatch ? bodyMatch[1] : html;
            return `<div class="dokument" style="${i > 0 ? 'page-break-before:always;' : ''}">${body}</div>`;
        }).join('');
        const fullHtml = `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${esc(r.ime)} ${esc(r.prezime)}</title>
        <style>${DOC_CSS}
            @media print { .no-print { display:none !important; } .dokument { page-break-after: always; break-after: page; } .dokument:last-child { page-break-after: auto; } }
        </style></head><body>
        <div class="no-print" style="background:#fff3cd;padding:8px 12px;border-radius:6px;margin-bottom:15px;font-family:Segoe UI,sans-serif;font-size:12px;">
            💡 Klikni <strong>Štampaj / Sačuvaj PDF</strong>.
        </div>
        ${dijelovi}</body></html>`;
        otvoriPreviewHTML(fullHtml, `Dokumenti_${r.prezime || 'radnik'}_${r.ime || ''}.html`);
    }

    if (imaVizu) {
        await generisiVizaPDFPreview(o, r, datum, mjesto);
    }

    closeModal('generisiModal'); renderMain(); toast(`📄 Generisano ${odabrani.length}`);
}

// ==================== PREVIEW ====================
function otvoriPreviewHTML(html, fileName) {
    previewIsPDF = false;
    if (previewBlobUrl) { URL.revokeObjectURL(previewBlobUrl); previewBlobUrl = null; }
    previewFileName = fileName || 'dokument.html';
    document.getElementById('previewFrame').srcdoc = html;
    document.getElementById('previewTitle').textContent = '📄 ' + previewFileName;
    document.getElementById('btnDownload').textContent = '⬇️ Preuzmi HTML';
    showModal('previewModal');
}
function otvoriPreviewPDF(pdfBytes, fileName) {
    previewIsPDF = true;
    if (previewBlobUrl) URL.revokeObjectURL(previewBlobUrl);
    const blob = new Blob([pdfBytes], { type: 'application/pdf' });
    previewBlobUrl = URL.createObjectURL(blob);
    previewFileName = fileName || 'dokument.pdf';
    document.getElementById('previewFrame').removeAttribute('srcdoc');
    document.getElementById('previewFrame').src = previewBlobUrl;
    document.getElementById('previewTitle').textContent = '📄 ' + previewFileName;
    document.getElementById('btnDownload').textContent = '⬇️ Preuzmi PDF';
    showModal('previewModal');
}
function printPreview() {
    if (previewIsPDF && previewBlobUrl) {
        const win = window.open(previewBlobUrl, '_blank');
        if (win) setTimeout(() => { try { win.print(); } catch(e){} }, 500);
        return;
    }
    const f = document.getElementById('previewFrame');
    if (f && f.contentWindow) { f.contentWindow.focus(); f.contentWindow.print(); }
}
function downloadPreview() {
    if (previewIsPDF && previewBlobUrl) {
        const a = document.createElement('a'); a.href = previewBlobUrl; a.download = previewFileName;
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        return;
    }
    const html = document.getElementById('previewFrame').srcdoc || '';
    const blob = new Blob([html], { type: 'text/html;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a'); a.href = url; a.download = previewFileName;
    document.body.appendChild(a); a.click(); document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 5000);
}
function openPreviewNewTab() {
    if (previewIsPDF && previewBlobUrl) { window.open(previewBlobUrl, '_blank'); return; }
    const win = window.open('', '_blank');
    if (win) { win.document.write(document.getElementById('previewFrame').srcdoc); win.document.close(); }
    else toast('⚠️ Browser je blokirao novi tab.', true);
}

// ==================== GENERISANJE HTML DOKUMENTA ====================
function formatDatum(d) { const m = String(d || '').match(/^(\d{4})-(\d{2})-(\d{2})$/); return m ? `${m[3]}.${m[2]}.${m[1]}.` : (d || ''); }
function generisiHTMLDokumenta(o, r, tip, datum, mjesto) {
    const drz = drzavaOblici(r.drzavljanstvo);
    const dani = r.trajanje_boravka || '180';
    const datumTekst = formatDatum(datum).replace(/\.$/, '');
    const godina = (String(r.ugovor_od || datum).match(/\d{4}/) || [''])[0];
    const posrednik = r.posrednik_ime
        ? `${r.posrednik_ime}${r.posrednik_dozvola ? `, koji radi u Crnoj Gori i posjeduje radnu dozvolu broj ${r.posrednik_dozvola}, izdatu u ${r.posrednik_izdata || ''}, kompanija ${r.posrednik_firma || ''}` : ''}` : '';
    const values = {
        ime: r.ime, prezime: r.prezime, datum_rodenja: r.datum_rodenja, pasos: r.pasos, adresa: r.adresa,
        mjesto_izdavanja: r.mjesto_izdavanja, datum_izdavanja: r.datum_izdavanja, datum_vazenja: r.datum_vazenja,
        zanimanje: r.zanimanje, zanimanje_en: r.zanimanje_en || r.zanimanje, radno_mjesto: r.radno_mjesto,
        ugovor_od: r.ugovor_od, ugovor_do: r.ugovor_do, plata: r.plata || '850',
        trajanje_dani: dani, mjeseci: Math.round((parseInt(dani) || 180) / 30) + ' mjeseci',
        drz_en: drz.en, drz_gen: drz.gen, drz_lok: drz.lok,
        naziv: o.naziv, adresa_firme: o.adresa, adresa_smjestaja: o.adresa_smjestaja || o.adresa,
        pib: o.pib, pdv: o.pdv, direktor: o.direktor, jmbg: o.jmbg, kontakt: o.kontakt || o.telefon,
        telefon_direktora: o.kontakt || o.telefon, katastar: o.katastar, info: o.info,
        stranci: o.stranci,
        mjesto, mjesto_gen: gradOblik(o.mjesto || mjesto, 0), mjesto_lok: gradOblik(mjesto, 1),
        datum: datumTekst, datum_bez_tacke: datumTekst,
        kontakt_put: posrednik ? `PUTEM ${r.posrednik_rodbina === 'Da' ? 'RODJAKA ' : ''}${posrednik}` : '',
        boravio: r.boravio || 'NE', radio: r.radio || 'NE',
        porodica: r.porodica || `NE (imenovani će biti u Crnoj Gori za ljetnju sezonu ${godina})`
    };
    const poslovi = String(r.iskustvo || '').split(/\n|\|/).map(x => x.trim()).filter(Boolean);
    const blokovi = {
        iskustvo: poslovi.length ? `<p>Imenovani posjeduje značajno radno iskustvo u ${esc(drz.lok)}, i to:</p><ul>${poslovi.map(p => `<li>${esc(p)}</li>`).join('')}</ul>` : '',
        posrednik: posrednik ? `<p>Do gospodina <strong>${esc(r.ime)} ${esc(r.prezime)}</strong>, došli smo putem gospodina ${esc(posrednik)}.${r.posrednik_rodbina === 'Da' ? ` Gospodin <strong>${esc(r.posrednik_ime)}</strong> je u srodstvu sa gospodinom <strong>${esc(r.ime)} ${esc(r.prezime)}</strong>.` : ''}</p>` : ''
    };
    const filled = (DOC_BACKGROUNDS[tip] || '')
        .replace(/\{\{@(\w+)\}\}/g, (m, k) => blokovi[k] || '')
        .replace(/\{\{(\w+)\}\}/g, (m, k) => esc(values[k]));
    const memorandum = BEZ_MEMORANDUMA.includes(tip) ? '' : `
        <div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10mm;font-size:11pt;line-height:1.2;">
            <div>
                ${esc(o.naziv)}<br>adresa: ${esc(o.adresa)}<br>pib ${esc(o.pib)}, pdv ${esc(o.pdv)}<br>kontakt telefon ${esc(o.telefon)}<br>mail: ${esc(o.email)}${o.banka ? '<br>' + esc(o.banka) : ''}
            </div>
            ${o.logo ? `<img src="${o.logo}" style="max-height:26mm;max-width:50mm;">` : ''}
        </div>
    `;
    return `<!DOCTYPE html><html><head><meta charset="UTF-8"><title>${tip}</title>
    <style>${DOC_CSS}</style></head><body>
    ${memorandum}
    <div class="dokument">${filled}</div>
    </body></html>`;
}

// ==================== VIZA PDF ====================
async function generisiVizaPDFPreview(o, r, datum, mjesto) {
    try {
        if (typeof PDFLib === 'undefined') {
            await new Promise((res, rej) => { const s = document.createElement('script'); s.src = 'https://unpkg.com/pdf-lib@1.17.1/dist/pdf-lib.min.js'; s.onload = res; s.onerror = rej; document.head.appendChild(s); });
        }
        if (!vizaFields || Object.keys(vizaFields).length === 0) await loadVizaFields();
        const res = await fetch('viza.pdf', { cache: 'no-store' });
        if (!res.ok) throw new Error('viza.pdf nije nađen na serveru');
        const bytes = await res.arrayBuffer();
        const pdfDoc = await PDFLib.PDFDocument.load(bytes);
        const pages = pdfDoc.getPages();
        let font, fontBold, bezKvacica = false;
        try {
            const ucitaj = async (u) => { const x = await fetch(u); if (!x.ok) throw new Error(u); return x.arrayBuffer(); };
            pdfDoc.registerFontkit(fontkit);
            font = await pdfDoc.embedFont(await ucitaj('LiberationSans-Regular.ttf'), { subset: false });
            fontBold = await pdfDoc.embedFont(await ucitaj('LiberationSans-Bold.ttf'), { subset: false });
        } catch(e) {
            console.error(e); bezKvacica = true;
            font = await pdfDoc.embedFont(PDFLib.StandardFonts.Helvetica);
            fontBold = await pdfDoc.embedFont(PDFLib.StandardFonts.HelveticaBold);
        }
        // Rezerva ako font ne može da se učita: osnovni PDF font nema č, ć, đ
        const ocisti = (t) => bezKvacica ? String(t).replace(/đ/g, 'dj').replace(/Đ/g, 'Dj').replace(/[čć]/g, 'c').replace(/[ČĆ]/g, 'C').replace(/[^\x20-\x7EšžŠŽ]/g, '?') : String(t);

        function wrapText(text, maxW, size, f) {
            if (!text) return [];
            const words = String(text).replace(/\s+/g, ' ').trim().split(' ');
            const lines = []; let cur = '';
            for (const w of words) { const test = cur ? cur + ' ' + w : w; if (f.widthOfTextAtSize(test, size) > maxW && cur) { lines.push(cur); cur = w; } else cur = test; }
            if (cur) lines.push(cur);
            return lines;
        }
        function drawField(key, value) {
            const f = vizaFields[key];
            if (!f || !value) return;
            const page = pages[f.page]; if (!page) return;
            const ff = f.bold ? fontBold : font;
            const lines = wrapText(ocisti(value), f.maxWidth || 200, f.size || 8.5, ff);
            lines.slice(0, 3).forEach((line, i) => {
                page.drawText(line, { x: f.x, y: f.y - i * ((f.size || 8.5) + 1.5), size: f.size || 8.5, font: ff, color: PDFLib.rgb(0,0,0) });
            });
        }
        function drawX(pageIdx, x, y, size = 9) {
            const p = pages[pageIdx]; if (p) p.drawText('X', { x, y, size, font: fontBold, color: PDFLib.rgb(0,0,0) });
        }
        const ime = (r.ime || '').toUpperCase(), prezime = (r.prezime || '').toUpperCase();
        const drz = r.drzavljanstvo || 'Egyptian', origDrz = r.originalno_drzavljanstvo || drz;
        const poslodavac = `${o.naziv || ''} ${o.adresa || ''} ${o.telefon || ''}`.trim();
        const host = `${o.naziv || ''} ${o.adresa || ''} ${o.kontakt || o.telefon || ''}`.trim();

        drawField('prezime', prezime);
        drawField('ime', ime);
        drawField('roditelji', r.roditelji);
        drawField('datum_rodenja', r.datum_rodenja);
        drawField('mjesto_rodenja', r.mjesto_rodenja);
        drawField('drzavljanstvo', drz);
        drawField('orig_drz', origDrz);
        drawField('pasos', r.pasos);
        drawField('mjesto_izdavanja', r.mjesto_izdavanja);
        drawField('datum_izdavanja', r.datum_izdavanja);
        drawField('datum_vazenja', r.datum_vazenja);
        drawField('zanimanje', r.zanimanje);
        drawField('poslodavac', poslodavac);
        drawField('drzava_odredista', 'Crna Gora');
        drawField('svrha', 'Zaposlenje / Employment');
        drawField('host', host);
        drawField('adresa_cg', o.adresa_smjestaja || o.adresa || '');
        drawField('troskovi', o.naziv || '');
        drawField('sredstva', 'Smještaj, hrana obezbjeđeni');
        drawField('datum_dolaska', r.ugovor_od);
        drawField('datum_odlaska', r.ugovor_do);
        drawField('nacin_putovanja', r.nacin_putovanja || 'Avionom');
        drawField('trajanje_boravka', r.trajanje_boravka || '180');
        drawField('adresa', r.adresa);
        drawField('telefon', r.telefon);
        drawField('datum_mjesto', `${mjesto || 'Budva'}, ${formatDatum(datum)}`);

        // Kvadratići: koordinate su uzete iz samog viza.pdf. Potpis i fotografija ostaju prazni.
        const X = (str, x, y) => drawX(str, x + 1.3, y + 1.5, 8);
        X(0, (r.tip_vize || '').toLowerCase().includes('produž') ? 437 : 240, 685);
        X(0, r.pol === 'Ž' ? 339 : 152, 445);
        X(0, 152, { single: 427, married: 416, divorced: 405, widow: 383 }[(r.bracno || 'Single').toLowerCase()] || 372);
        X(0, 152, 337);   // običan pasoš
        X(0, 57, 51);     // 16: NE
        X(1, 124, 572);   // viza D
        X(1, 202, 543);   // jedan ulazak
        X(1, 129, 435);   // svrha: ostalo
        X(1, 56, 247);    // troškove snosi pravno lice
        X(1, 202, 177);   // smještaj
        const pdfBytes = await pdfDoc.save();
        otvoriPreviewPDF(pdfBytes, `Viza_${prezime || 'radnik'}_${ime || ''}_${r.tip_vize === 'Produžetak' ? 'Produzetak' : 'Nova'}.pdf`);
        toast('✅ Viza PDF spremna u pregledu!');
    } catch (error) {
        console.error(error);
        toast('⚠️ Greška vize: ' + error.message, true);
    }
}

// ==================== VIZA EDITOR ====================
async function openVizaEditor() {
    if (!vizaFields || Object.keys(vizaFields).length === 0) await loadVizaFields();
    showModal('vizaEditorModal');
    await renderVizaEditor();
}
async function renderVizaEditor() {
    const area = document.getElementById('vizaEditorArea');
    const pageIdx = parseInt(document.getElementById('vizaPageSelect').value || '0');
    if (!vizaImgCache[pageIdx]) {
        try {
            if (!window.pdfjsLib) throw new Error('pdf.js nije učitan');
            window.pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
            const res = await fetch('viza.pdf', { cache: 'no-store' });
            if (!res.ok) throw new Error('viza.pdf nije nađen');
            const buf = await res.arrayBuffer();
            const pdf = await window.pdfjsLib.getDocument({ data: buf }).promise;
            const page = await pdf.getPage(pageIdx + 1);
            const viewport = page.getViewport({ scale: 1.6 });
            const canvas = document.createElement('canvas');
            canvas.width = viewport.width; canvas.height = viewport.height;
            await page.render({ canvasContext: canvas.getContext('2d'), viewport }).promise;
            vizaImgCache[pageIdx] = { dataUrl: canvas.toDataURL('image/png'), width: viewport.width, height: viewport.height, pdfW: page.getViewport({scale:1}).width, pdfH: page.getViewport({scale:1}).height };
        } catch(e) { area.innerHTML = '<div class="info-box info-danger">Greška: ' + e.message + '</div>'; return; }
    }
    const info = vizaImgCache[pageIdx];
    const scale = info.width / info.pdfW;
    const H = info.pdfH;
    const fieldsOnPage = Object.entries(vizaFields).filter(([k, f]) => f.page === pageIdx);
    const selField = document.getElementById('vizaFieldSelect');
    selField.innerHTML = '<option value="">-- izaberi polje --</option>' + fieldsOnPage.map(([k, f]) => `<option value="${k}">${f.label || k}</option>`).join('');
    let html = `<div class="viza-canvas" style="width:${info.width}px;height:${info.height}px;"><img src="${info.dataUrl}" style="width:${info.width}px;height:${info.height}px;">`;
    fieldsOnPage.forEach(([k, f]) => {
        const leftPx = f.x * scale; const topPx = (H - f.y) * scale;
        html += `<div class="viza-field" data-key="${k}" style="left:${leftPx}px;top:${topPx}px;">${f.label || k}</div>`;
    });
    html += '</div>';
    area.innerHTML = html;
    area.querySelectorAll('.viza-field').forEach(el => {
        el.addEventListener('pointerdown', (ev) => {
            ev.preventDefault();
            const key = el.dataset.key;
            selectedVizaFieldKey = key;
            document.querySelectorAll('.viza-field').forEach(x => x.classList.remove('selected'));
            el.classList.add('selected');
            document.getElementById('vizaFieldSelect').value = key;
            const f = vizaFields[key];
            document.getElementById('vfSize').value = f.size;
            document.getElementById('vfBold').checked = !!f.bold;
            document.getElementById('vfMaxW').value = f.maxWidth || 200;
            const startX = ev.clientX, startY = ev.clientY;
            const origLeft = parseFloat(el.style.left), origTop = parseFloat(el.style.top);
            function onMove(e2) { const dx = e2.clientX - startX, dy = e2.clientY - startY; el.style.left = (origLeft + dx) + 'px'; el.style.top = (origTop + dy) + 'px'; }
            function onUp() { document.removeEventListener('pointermove', onMove); document.removeEventListener('pointerup', onUp); document.removeEventListener('pointercancel', onUp); f.x = Math.round((parseFloat(el.style.left) / scale) * 10) / 10; f.y = Math.round((H - (parseFloat(el.style.top) / scale)) * 10) / 10; }
            document.addEventListener('pointermove', onMove);
            document.addEventListener('pointerup', onUp);
            document.addEventListener('pointercancel', onUp);
        });
    });
}
function selectVizaField() {
    const key = document.getElementById('vizaFieldSelect').value;
    selectedVizaFieldKey = key || null;
    document.querySelectorAll('.viza-field').forEach(x => x.classList.toggle('selected', x.dataset.key === key));
    if (key) { const f = vizaFields[key]; document.getElementById('vfSize').value = f.size; document.getElementById('vfBold').checked = !!f.bold; document.getElementById('vfMaxW').value = f.maxWidth || 200; }
}
function applyVizaField() {
    if (!selectedVizaFieldKey) { toast('Izaberi polje prvo', true); return; }
    const f = vizaFields[selectedVizaFieldKey];
    f.size = parseFloat(document.getElementById('vfSize').value) || 8.5;
    f.bold = document.getElementById('vfBold').checked;
    f.maxWidth = parseInt(document.getElementById('vfMaxW').value) || 200;
    renderVizaEditor(); toast('✅ Primijenjeno');
}
function resetVizaLayout() {
    if (!confirm('Vratiti vizu na default?')) return;
    vizaFields = getDefaultVizaFields();
    renderVizaEditor(); toast('🔄 Vraćeno');
}

// ==================== UTILS ====================
function showModal(id) {
    const m = document.getElementById(id);
    m.querySelectorAll('input[type=file]').forEach(i => { i.value = ''; });   // da slika od prethodnog radnika ne ostane izabrana
    m.classList.add('active');
}
function closeModal(id) { document.getElementById(id).classList.remove('active'); }
let toastTimer;
function toast(msg, error = false) {
    const t = document.getElementById('toast');
    t.textContent = msg; t.className = 'toast' + (error ? ' error' : '');
    t.style.display = 'block';
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => t.style.display = 'none', error ? 6000 : 3000);
}
// Klik pored prozora zatvara samo preglede, ne i forme sa unesenim podacima
window.onclick = function(e) { if (['previewModal', 'generisiModal'].includes(e.target.id)) e.target.classList.remove('active'); };

if ('serviceWorker' in navigator) navigator.serviceWorker.register('/sw.js').catch(console.warn);
if (supabaseClient) supabaseClient.auth.getSession().then(({ data: d }) => { if (d.session) udji(); });
console.log('✅ Aplikacija učitana.');
</script>
</body>
</html>
