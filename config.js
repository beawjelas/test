/* ===== KONFIGURASI FORM =====
   File ini dimuat oleh index.html. Letakkan di folder yang sama.
   Pastikan tanda kutip dan koma tetap benar (item terakhir dalam daftar tanpa koma).

   docNo  : nomor form di bagian bawah halaman.
   shifts : pilihan shift.
   shiftLabels : tulisan shift di kolom SHIFT file Excel.
   statuses : pilihan Status di form Unit (kolom STATUS di Excel). defaultStatus = yang terpilih otomatis.
   noteChips : tombol cepat di kotak Catatan kondisi (langkah Info).
   dayStartHour : jam awal hari kerja. Sebelum jam ini, tanggal otomatis masih tanggal kemarin.
   shiftHours : rentang jam tiap shift [mulai, selesai) untuk shift otomatis.
   Tujuan/asal transfer oli diatur di file terpisah transfer-points.js.

   oils   : KATALOG jenis oli beserta component yang valid untuknya (dari D_ValidList).
            k     = kode unik (huruf kecil, tanpa spasi)
            n     = nama jenis oli (tampil di form dan kolom Excel)
            comps = daftar component yang boleh dipilih untuk jenis oli itu.
                    Tulis persis seperti di D_ValidList.
            Menambah component untuk satu oli: tambahkan satu baris teks di comps oli itu.
            Menambah jenis oli baru: tambahkan satu blok {"k":..., "n":..., "comps":[...]} di katalog.

   lubecars : oli apa saja yang dipakai di tiap lubecar. Urutan blok = urutan pilihan di pojok atas.
            "oils" berisi kode (k) dari katalog di atas. Setiap kode otomatis menjadi
            (1) pilihan jenis oli di form Unit dan (2) kartu di langkah Meter (flow dan sounding).
            Menambah oli di satu lubecar: tambahkan kodenya di "oils" lubecar itu. Lubecar lain tidak terpengaruh.
            u     = satuan (UOM) jumlah oli. Kosong = L (liter). Grease memakai "Kg".
*/
window.FORM_CONFIG = {
  "docNo": "© beawjelas",
  "shifts": ["Shift 1", "Shift 2"],
  "shiftLabels": {"Shift 1": "Day", "Shift 2": "Night"},
  "statuses": ["INCIDENT", "FLUSHING", "BREAKDOWN", "PLANNED MAINTENANCE", "TOP UP", "LEAKING", "COMPONENT RECONDITION", "NON PM OIL CHANGE"],
  "defaultStatus": "TOP UP",
  "noteChips": ["Hujan", "Unit tidak jalan", "Breakdown"],
  "dayStartHour": 6,
  "shiftHours": {"Shift 1": [6, 18], "Shift 2": [18, 6]},

  "oils": [
    {"k": "atf", "n": "ATF", "comps": [
      "ATF",
      "STEERING",
      "TRANSMISSION CASE OIL"
    ]},
    {"k": "coolant", "n": "COOLANT", "comps": [
      "COOLANT DELVAC",
      "COOLANT STARKEM",
      "COOLANT AFNAC",
      "COOLANT HD50"
    ]},
    {"k": "coolant_liebheer", "n": "COOLANT LIEBHEER", "comps": ["COOLANT DELVAC", "WATER COOLANT"]},
    {"k": "dot_3", "n": "DOT 3", "comps": ["BRAKE OIL"]},
    {"k": "dot_4", "n": "DOT 4", "comps": ["BRAKE OIL"]},
    {"k": "grease_ep_2", "n": "GREASE EP 2", "comps": ["GREASING"], "u": "Kg"},
    {"k": "iso_vg68", "n": "ISO VG68", "comps": ["HYDRAULIC OIL", "ENGINE OIL"]},
    {"k": "iso_vg46", "n": "ISO VG46", "comps": ["HYDRAULIC OIL", "TRANSMISSION CASE OIL"]},
    {"k": "iso_vg32", "n": "ISO VG32", "comps": ["HYDRAULIC OIL"]},
    {"k": "sae_10w", "n": "SAE 10W", "comps": ["HYDRAULIC OIL", "ENGINE OIL"]},
    {"k": "sae_15w_40", "n": "SAE 15W-40", "comps": [
      "ENGINE OIL",
      "TRANSMISSION CASE OIL",
      "HYDRAULIC OIL"
    ]},
    {"k": "sae_30w", "n": "SAE 30W", "comps": [
      "FINAL DRIVE CASE OIL LH",
      "FINAL DRIVE CASE OIL RH",
      "HYDRAULIC OIL",
      "TRANSMISSION CASE OIL",
      "TANDEM DRIVE CASE OIL LEFT",
      "TANDEM DRIVE CASE OIL RIGHT",
      "DIFFERENTIAL CASE OIL",
      "DIFFERENTIAL CASE OIL FRONT",
      "DIFFERENTIAL CASE OIL FRONT REAR",
      "DIFFERENTIAL CASE OIL REAR",
      "REAR HUB REDUCTION CENTRE LEFT",
      "REAR HUB REDUCTION CENTRE RIGHT",
      "REAR HUB REDUCTION FRONT LEFT",
      "REAR HUB REDUCTION FRONT RIGHT",
      "REAR HUB REDUCTION FRONT REAR LEFT",
      "REAR HUB REDUCTION FRONT REAR RIGHT",
      "REAR HUB REDUCTION REAR LEFT",
      "REAR HUB REDUCTION REAR RIGHT",
      "SWING REDUCTION GEAR CASE OIL",
      "SWING REDUCTION GEAR CASE FRONT/LEFT",
      "SWING REDUCTION GEAR CASE REAR/RIGHT"
    ]},
    {"k": "sae_50w", "n": "SAE 50W", "comps": ["TRANSMISSION OIL"]},
    {"k": "sae_80w_90", "n": "SAE 80W-90", "comps": [
      "FINAL DRIVE CASE OIL LH",
      "FINAL DRIVE CASE OIL RH",
      "GEAR FOR ROTARY DRIVE OIL",
      "HYDRAULIC OIL",
      "TANDEM DRIVE CASE OIL LEFT",
      "TANDEM DRIVE CASE OIL RIGHT",
      "TRANSMISSION CASE OIL",
      "TRAVEL MOTOR OIL",
      "DIFFERENTIAL CASE OIL",
      "DIFFERENTIAL CASE OIL FRONT",
      "DIFFERENTIAL CASE OIL FRONT REAR",
      "DIFFERENTIAL CASE OIL REAR",
      "REAR HUB REDUCTION CENTRE LEFT",
      "REAR HUB REDUCTION CENTRE RIGHT",
      "REAR HUB REDUCTION FRONT LEFT",
      "REAR HUB REDUCTION FRONT RIGHT",
      "REAR HUB REDUCTION FRONT REAR LEFT",
      "REAR HUB REDUCTION FRONT REAR RIGHT",
      "REAR HUB REDUCTION REAR LEFT",
      "REAR HUB REDUCTION REAR RIGHT",
      "SWING REDUCTION GEAR CASE OIL",
      "SWING REDUCTION GEAR CASE FRONT/LEFT",
      "SWING REDUCTION GEAR CASE REAR/RIGHT"
    ]},
    {"k": "sae_85w_140", "n": "SAE 85W-140", "comps": [
      "FINAL DRIVE CASE OIL LH",
      "FINAL DRIVE CASE OIL RH",
      "ENGINE OIL",
      "SPILTER BOX",
      "TRANSMISSION CASE OIL",
      "DIFFERENTIAL CASE OIL",
      "DIFFERENTIAL CASE OIL FRONT",
      "DIFFERENTIAL CASE OIL FRONT REAR",
      "DIFFERENTIAL CASE OIL REAR",
      "TANDEM DRIVE CASE OIL LEFT",
      "TANDEM DRIVE CASE OIL RIGHT",
      "REAR HUB REDUCTION CENTRE LEFT",
      "REAR HUB REDUCTION CENTRE RIGHT",
      "REAR HUB REDUCTION FRONT LEFT",
      "REAR HUB REDUCTION FRONT RIGHT",
      "REAR HUB REDUCTION FRONT REAR LEFT",
      "REAR HUB REDUCTION FRONT REAR RIGHT",
      "REAR HUB REDUCTION REAR LEFT",
      "REAR HUB REDUCTION REAR RIGHT",
      "SWING REDUCTION GEAR CASE OIL",
      "SWING REDUCTION GEAR CASE FRONT/LEFT",
      "SWING REDUCTION GEAR CASE REAR/RIGHT"
    ]},
    {"k": "sae_140", "n": "SAE-140", "comps": [
      "FINAL DRIVE FR-RH OIL",
      "FINAL DRIVE FR-LH OIL",
      "FINAL DRIVE RR-RH OIL",
      "FINAL DRIVE RR-LH OIL",
      "SWING CIRCLE OIL",
      "TRANSMISSION CASE OIL",
      "SPILTER BOX",
      "DIFFERENTIAL CASE OIL",
      "DIFFERENTIAL CASE OIL FRONT",
      "DIFFERENTIAL CASE OIL FRONT REAR",
      "DIFFERENTIAL CASE OIL REAR",
      "REAR HUB REDUCTION CENTRE LEFT",
      "REAR HUB REDUCTION CENTRE RIGHT",
      "REAR HUB REDUCTION FRONT LEFT",
      "REAR HUB REDUCTION FRONT RIGHT",
      "REAR HUB REDUCTION FRONT REAR LEFT",
      "REAR HUB REDUCTION FRONT REAR RIGHT",
      "REAR HUB REDUCTION REAR LEFT",
      "REAR HUB REDUCTION REAR RIGHT",
      "SWING REDUCTION GEAR CASE OIL",
      "SWING REDUCTION GEAR CASE FRONT/LEFT",
      "SWING REDUCTION GEAR CASE REAR/RIGHT"
    ]},
    {"k": "sae_46", "n": "SAE-46", "comps": ["HYDRAULIC OIL"]},
    {"k": "sae_90", "n": "SAE-90", "comps": [
      "DIFFERENTIAL CASE OIL",
      "DIFFERENTIAL CASE OIL FRONT",
      "DIFFERENTIAL CASE OIL FRONT REAR",
      "DIFFERENTIAL CASE OIL REAR",
      "FINAL DRIVE CASE OIL LH",
      "FINAL DRIVE CASE OIL RH",
      "TRANSMISSION CASE OIL",
      "REAR HUB REDUCTION CENTRE LEFT",
      "REAR HUB REDUCTION CENTRE RIGHT",
      "REAR HUB REDUCTION FRONT LEFT",
      "REAR HUB REDUCTION FRONT RIGHT",
      "REAR HUB REDUCTION FRONT REAR LEFT",
      "REAR HUB REDUCTION FRONT REAR RIGHT",
      "REAR HUB REDUCTION REAR LEFT",
      "REAR HUB REDUCTION REAR RIGHT",
      "SWING REDUCTION GEAR CASE OIL",
      "SWING REDUCTION GEAR CASE FRONT/LEFT",
      "SWING REDUCTION GEAR CASE REAR/RIGHT"
    ]},
    {"k": "xhp_462_moly", "n": "XHP 462 MOLY", "comps": ["AUTOLUBE", "GREASING"], "u": "Kg"},
    {"k": "ad_blue", "n": "AD BLUE", "comps": ["AD BLUE"]},
    {"k": "chemical_wash", "n": "CHEMICAL WASH", "comps": ["CHEMICAL WASH"]},
    {"k": "grease_ll_gps_d180", "n": "GREASE LL GPS D180", "comps": ["GREASE LL GPS D180"], "u": "Kg"},
    {"k": "xhp_222", "n": "XHP 222", "comps": ["XHP 222"], "u": "Kg"},
    {"k": "grease_shell", "n": "GREASE SHELL", "comps": ["GREASE SHELL"], "u": "Kg"},
    {"k": "mobil_dte_26_ultra", "n": "MOBIL DTE 26 ULTRA", "comps": ["HYDRAULIC OIL"]},
    {"k": "coolant_starkem", "n": "COOLANT STARKEM", "comps": ["RADIATOR"]},
    {"k": "coolant_delvac", "n": "COOLANT DELVAC", "comps": ["RADIATOR"]},
    {"k": "mc_blue", "n": "MC BLUE", "comps": ["MC BLUE"]},
    {"k": "corena", "n": "CORENA", "comps": ["HYDRAULIC OIL"]},
    {"k": "nuto_46", "n": "NUTO 46", "comps": ["HYDRAULIC OIL"]},
    {"k": "coolant_afnac", "n": "COOLANT AFNAC", "comps": ["RADIATOR"]},
    {"k": "coolant_panaoil", "n": "COOLANT PANAOIL", "comps": ["RADIATOR"]},
    {"k": "atf_pana", "n": "ATF PANA", "comps": [
      "ATF",
      "STEERING",
      "TRANSMISSION CASE OIL"
    ]}
  ],

  "lubecars": {
    "STHN015": {
      "oils": [
        "sae_15w_40",
        "sae_10w",
        "sae_85w_140",
        "xhp_462_moly",
        "grease_ep_2",
        "coolant_panaoil",
        "coolant_afnac"
      ]
    },
    "STSC017": {
      "oils": [
        "sae_15w_40",
        "sae_10w",
        "sae_85w_140",
        "xhp_462_moly",
        "grease_ep_2",
        "coolant_panaoil",
        "coolant_afnac",
        "atf_pana"
      ]
    }
  }
};
