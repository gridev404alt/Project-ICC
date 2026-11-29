import coffeeBeans from "@Components/Assets/coffee-beans.jpg";
import coffeeShop from "@Components/Assets/coffee-shop.jpg";
import heroCoffee from "@Components/Assets/hero-coffee.jpg";

export const Articles = [
  {
    slug: "anaerobic-natural-fermentasi-yang-mengubah-profil-cup",
    tag: "Riset",
    title: "Anaerobic Natural: Fermentasi yang Mengubah Profil Cup",
    date: "12 Jun 2026",
    read: "6 min",
    image: coffeeBeans,
    author: {
      name: "Rizky Chandra",
      role: "Lead Q Grader & Agronomist ICC",
      avatar: "RC",
    },
    excerpt:
      "Bagaimana fermentasi tanpa oksigen menghasilkan profil rasa yang lebih kompleks pada kopi Sumatera.",
    content: [
      {
        type: "paragraph",
        text: "Metode proses pascapanen kopi telah mengalami evolusi luar biasa dalam satu dekade terakhir. Salah satu inovasi paling berpengaruh yang kini mendominasi kompetisi cupping internasional dan rak kedai kopi specialty adalah metode Anaerobic Natural.",
      },
      {
        type: "paragraph",
        text: "Secara sederhana, fermentasi anaerobik dilakukan dengan memasukkan ceri kopi matang yang baru dipetik ke dalam tangki kedap udara (hermetis) berkatup satu arah (one-way valve). Gas karbon dioksida (CO2) yang dihasilkan selama mikroba memfermentasi lendir (mucilage) akan mendesak keluar oksigen, menciptakan lingkungan anaerob sempurna.",
      },
      {
        type: "heading",
        text: "Dampak Biokimia terhadap Profil Rasa Kopi Sumatera",
      },
      {
        type: "paragraph",
        text: "Kopi dari wilayah Sumatera secara tradisional identik dengan proses giling basah (wet-hulled) yang menghasilkan cita rasa earthy, rempah, dan body yang tebal. Namun, ketika varietas Ateng Super dan Sigarar Utang dari dataran tinggi Gayo dan Lintong diproses menggunakan fermentasi anaerobik selama 72 hingga 120 jam, terjadi transformasi asam organik yang mengejutkan.",
      },
      {
        type: "quote",
        text: "Fermentasi anaerobik bukan sekadar tren rasa buah liar; ini adalah cara presisi mengontrol konsistensi metabolisme mikroba tanpa risiko pembusukan oksidatif.",
        author: "Tim Riset Laboratorium ICC",
      },
      {
        type: "paragraph",
        text: "Aktivitas bakteri asam laktat (LAB) dan ragi spesifik menghasilkan pembentukan ester dan asam sitrat-malat yang sangat tinggi. Hasil akhirnya adalah cup profile dengan aroma semerbak buah tropis seperti markisa, beri hitam, dan anggur matang, diimbangi acidity yang sangat bersih dan aftertaste cokelat hitam manis.",
      },
      {
        type: "heading",
        text: "Parameter Kritis yang Wajib Diperhatikan Petani",
      },
      {
        type: "list",
        items: [
          "Brix Content Ceri: Minimal 20° Brix saat pemetikan agar ketersediaan gula cukup untuk mikroba.",
          "Pengukuran pH Tangki: Menghentikan proses saat pH cairan fermentasi mencapai titik optimal antara 3.8 - 4.1 guna menghindari asam asetat berlebih (cuka).",
          "Suhu Ruang Fermentasi: Menjaga suhu tangki tetap sejuk di bawah 22°C untuk memperpanjang waktu interaksi mikroba tanpa merusak embrio biji.",
          "Durasi Penjemuran Terkendali: Pengeringan lambat di atas raised bed dengan sirkulasi udara stabil hingga kadar air mencapai 11-12%.",
        ],
      },
      {
        type: "paragraph",
        text: "Indonesia Coffee Center terus mendampingi lebih dari 120 kelompok tani mitra dalam menerapkan protokol fermentasi anaerobik terkontrol, memastikan setiap lot kopi memiliki nilai cupping score konsisten di atas 86 poin.",
      },
    ],
  },
  {
    slug: "harga-kopi-arabika-global-tembus-usd-4-20-lb",
    tag: "Pasar",
    title: "Harga Kopi Arabika Global Tembus USD 4.20/lb",
    date: "08 Jun 2026",
    read: "4 min",
    image: heroCoffee,
    author: {
      name: "Dian Anggraini",
      role: "Commodity & Market Analyst ICC",
      avatar: "DA",
    },
    excerpt:
      "Analisis kondisi panen Brazil dan dampaknya terhadap eksportir kopi Indonesia tahun ini.",
    content: [
      {
        type: "paragraph",
        text: "Bursa komoditas berjangka ICE New York kembali mencatat lonjakan dramatis di mana harga kontrak kopi arabika C-market menembus rekor level USD 4.20 per pound, level tertinggi dalam dua dekade terakhir.",
      },
      {
        type: "paragraph",
        text: "Kenaikan tajam ini dipicu oleh akumulasi cuaca ekstrem El Nino berkepanjangan di kawasan Minas Gerais dan Sao Paulo, Brazil, yang memangkas proyeksi panen tahun berjalan hingga 25%. Di saat yang sama, stok kopi bersertifikat di pelabuhan Eropa menipis hingga batas cadangan kritis.",
      },
      {
        type: "heading",
        text: "Peluang Emas Eksportir Kopi Indonesia",
      },
      {
        type: "paragraph",
        text: "Kondisi defisit pasokan global ini menempatkan Indonesia pada posisi tawar strategis. Pasar Eropa dan Amerika Serikat yang sebelumnya sangat bergantung pada pasokan Amerika Latin kini aktif mencari alternatif pasokan kopi berkualitas tinggi dari Asia Tenggara.",
      },
      {
        type: "quote",
        text: "Kenaikan harga dunia adalah momentum bagi Indonesia untuk beralih dari sekadar pengekspor komoditas curah menjadi penyuplai specialty coffee dengan transparansi rantai pasok penuh.",
      },
      {
        type: "paragraph",
        text: "ICC mencatat lonjakan permintaan kontrak green beans nusantara sebesar 45% untuk kuartal kedua, khususnya untuk origin Gayo, Java Preanger, dan Toraja.",
      },
    ],
  },
  {
    slug: "pruning-yang-tepat-meningkatkan-yield-hingga-30",
    tag: "Petani",
    title: "Pruning yang Tepat: Meningkatkan Yield Hingga 30%",
    date: "02 Jun 2026",
    read: "8 min",
    image: coffeeShop,
    author: {
      name: "Bambang Sudibyo",
      role: "Field Agronomy Specialist ICC",
      avatar: "BS",
    },
    excerpt: "Panduan teknis pemangkasan tanaman kopi arabika untuk petani di dataran tinggi.",
    content: [
      {
        type: "paragraph",
        text: "Pemangkasan (pruning) adalah salah satu tindakan agronomis paling vital namun sering kali diabaikan atau dilakukan secara kurang tepat oleh petani kopi di Indonesia.",
      },
      {
        type: "paragraph",
        text: "Tanaman kopi yang dibiarkan tumbuh liar tanpa pemangkasan berkala akan mengalokasikan energi fotosintesisnya untuk memanjangkan cabang vegetatif tua yang tidak lagi produktif, alih-alih membentuk mata tunas bunga penghasil ceri.",
      },
      {
        type: "heading",
        text: "Tiga Tahapan Pemangkasan Ideal",
      },
      {
        type: "list",
        items: [
          "Pemangkasan Bentuk: Dilakukan pada tanaman muda umur 1-2 tahun untuk mengatur kerangka cabang primer dan sekunder agar cahaya matahari merata.",
          "Pemangkasan Pemeliharaan: Membuang wiwilan (tunas air liar), cabang cacing, dan daun sakit pasca musim panen raya.",
          "Pemangkasan Peremajaan (Rejuvenasi): Memotong batang utama setinggi 30-40 cm pada pohon tua untuk menumbuhkan tunas produktif baru tanpa perlu tanam ulang.",
        ],
      },
      {
        type: "paragraph",
        text: "Dari data uji coba plot binaan ICC di Jawa Barat dan Aceh, kebun yang menerapkan pemangkasan teratur terbukti mengalami kenaikan produktivitas rata-rata 25% hingga 32% dalam dua siklus panen berturut-turut.",
      },
    ],
  },
  {
    slug: "cupping-101-mengenal-bahasa-rasa-kopi",
    tag: "Edukasi",
    title: "Cupping 101: Mengenal Bahasa Rasa Kopi",
    date: "28 Mei 2026",
    read: "5 min",
    image: coffeeBeans,
    author: {
      name: "Rizky Chandra",
      role: "Lead Q Grader & Agronomist ICC",
      avatar: "RC",
    },
    excerpt: "Pengantar untuk pemula tentang protokol cupping SCA dan istilah penilaian rasa.",
    content: [
      {
        type: "paragraph",
        text: "Cupping adalah bahasa universal industri kopi. Melalui cupping, petani di pedalaman Flores, roaster di Jakarta, dan importir di Tokyo dapat berkomunikasi menggunakan standar penilaian objektif yang sama.",
      },
      {
        type: "paragraph",
        text: "Specialty Coffee Association (SCA) telah merancang protokol baku agar penilaian kopi dilakukan dalam kondisi yang sepenuhnya terkontrol, meminimalkan variabel seduhan manual seperti tekanan atau rasio sembarangan.",
      },
      {
        type: "heading",
        text: "Komponen Utama Lembar Skor Cupping",
      },
      {
        type: "list",
        items: [
          "Fragrance / Aroma: Sensasi aroma bubuk kering sebelum diseduh dan uap basah setelah dituangi air panas.",
          "Flavor & Aftertaste: Kombinasi rasa di langit-langit mulut dan durasi rasa manis yang tertinggal di kerongkongan.",
          "Acidity: Kualitas keasaman yang cerah, menyegarkan, dan hidup, layaknya asam buah segar.",
          "Body: Bobot dan tekstur kekentalan cairan kopi di lidah (creamy, round, silky).",
          "Balance & Overall: Keseimbangan harmoni seluruh atribut tanpa ada satu pun cacat rasa (defect).",
        ],
      },
    ],
  },
  {
    slug: "roastery-mitra-icc-bertambah-12-titik-di-q2-2026",
    tag: "Industri",
    title: "Roastery Mitra ICC Bertambah 12 Titik di Q2 2026",
    date: "20 Mei 2026",
    read: "3 min",
    image: heroCoffee,
    author: {
      name: "Siti Rahmawati",
      role: "Partnership & Community Director ICC",
      avatar: "SR",
    },
    excerpt: "Ekspansi roastery mitra ICC mencakup Lombok, Manado, dan Pontianak.",
    content: [
      {
        type: "paragraph",
        text: "Ekosistem kemitraan Indonesia Coffee Center (ICC) kembali mencatat pencapaian positif dengan bergabungnya 12 roastery independen baru di kuartal kedua tahun 2026.",
      },
      {
        type: "paragraph",
        text: "Ekspansi kali ini memperkuat jaringan distribusi green beans tersertifikasi ke kota-kota berkembang di luar pulau Jawa, termasuk Mataram (Lombok), Manado, Pontianak, dan Balikpapan.",
      },
      {
        type: "heading",
        text: "Standardisasi dan Transparansi Pasokan",
      },
      {
        type: "paragraph",
        text: "Setiap roastery mitra ICC mendapatkan akses langsung ke katalog green beans terkurasi, pelatihan kalibrasi rasa bulanan bersama para Q Grader ICC, serta garansi stabilitas mutu bahan baku sepanjang tahun.",
      },
    ],
  },
];
