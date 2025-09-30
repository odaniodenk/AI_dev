export const hospitalInfo = {
  name: "RSUD dr Abdul Rivai",
  tagline: "Melayani Dengan Hati, Mengobati Dengan Ilmu",
  address: "Jl. Lintas Sumatera KM 7, Martapura, Kabupaten Ogan Komering Ulu Timur",
  phone: "(0735) 324567",
  emergency: "119",
  email: "info@rsudabdulrivai.go.id",
  website: "www.rsudabdulrivai.go.id"
};

export const doctors = [
  {
    id: 1,
    name: "dr. Sari Indah, Sp.PD",
    specialty: "Penyakit Dalam",
    education: "Universitas Sriwijaya",
    experience: "15 tahun",
    schedule: [
      { day: "Senin", time: "08:00 - 12:00" },
      { day: "Rabu", time: "08:00 - 12:00" },
      { day: "Jumat", time: "08:00 - 12:00" }
    ],
    photo: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?w=400&h=400&fit=crop"
  },
  {
    id: 2,
    name: "dr. Ahmad Bahri, Sp.A",
    specialty: "Anak",
    education: "Universitas Padjadjaran",
    experience: "12 tahun",
    schedule: [
      { day: "Selasa", time: "08:00 - 12:00" },
      { day: "Kamis", time: "08:00 - 12:00" },
      { day: "Sabtu", time: "08:00 - 11:00" }
    ],
    photo: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?w=400&h=400&fit=crop"
  },
  {
    id: 3,
    name: "dr. Maya Sari, Sp.OG",
    specialty: "Kandungan & Kebidanan",
    education: "Universitas Indonesia",
    experience: "10 tahun",
    schedule: [
      { day: "Senin", time: "14:00 - 17:00" },
      { day: "Rabu", time: "14:00 - 17:00" },
      { day: "Jumat", time: "14:00 - 17:00" }
    ],
    photo: "https://images.unsplash.com/photo-1594824985128-28b919b2a71e?w=400&h=400&fit=crop"
  },
  {
    id: 4,
    name: "dr. Budi Santoso, Sp.B",
    specialty: "Bedah Umum",
    education: "Universitas Gadjah Mada",
    experience: "18 tahun",
    schedule: [
      { day: "Selasa", time: "14:00 - 17:00" },
      { day: "Kamis", time: "14:00 - 17:00" }
    ],
    photo: "https://images.unsplash.com/photo-1582750433449-648ed127bb54?w=400&h=400&fit=crop"
  },
  {
    id: 5,
    name: "dr. Lisa Putri, Sp.M",
    specialty: "Mata",
    education: "Universitas Airlangga",
    experience: "8 tahun",
    schedule: [
      { day: "Senin", time: "08:00 - 12:00" },
      { day: "Kamis", time: "08:00 - 12:00" }
    ],
    photo: "https://images.unsplash.com/photo-1594824985128-28b919b2a71e?w=400&h=400&fit=crop"
  }
];

export const services = [
  {
    category: "Pelayanan Medis Unggulan",
    items: [
      {
        name: "IGD 24 Jam",
        description: "Pelayanan gawat darurat 24 jam dengan tim medis berpengalaman",
        icon: "activity"
      },
      {
        name: "Bedah Umum",
        description: "Pelayanan bedah dengan teknologi modern dan tim ahli",
        icon: "scissors"
      },
      {
        name: "Rawat Inap",
        description: "Kamar rawat inap dengan fasilitas lengkap dan nyaman",
        icon: "bed"
      }
    ]
  },
  {
    category: "Poliklinik Spesialis",
    items: [
      { name: "Poli Penyakit Dalam", description: "Konsultasi dan pengobatan penyakit dalam", icon: "heart" },
      { name: "Poli Anak", description: "Pelayanan kesehatan khusus anak", icon: "baby" },
      { name: "Poli Kandungan", description: "Pelayanan kesehatan reproduksi wanita", icon: "user" },
      { name: "Poli Bedah", description: "Konsultasi dan tindakan bedah", icon: "scissors" },
      { name: "Poli Mata", description: "Pemeriksaan dan pengobatan mata", icon: "eye" },
      { name: "Poli THT", description: "Telinga, hidung, dan tenggorokan", icon: "ear" },
      { name: "Poli Kulit & Kelamin", description: "Pengobatan penyakit kulit dan kelamin", icon: "shield" },
      { name: "Poli Gigi", description: "Perawatan dan pengobatan gigi", icon: "smile" }
    ]
  },
  {
    category: "Fasilitas Penunjang",
    items: [
      { name: "Laboratorium", description: "Pemeriksaan laboratorium lengkap", icon: "flask-conical" },
      { name: "Radiologi", description: "Rontgen, USG, CT Scan", icon: "scan-line" },
      { name: "Farmasi", description: "Apotek dengan obat lengkap", icon: "pill" },
      { name: "Fisioterapi", description: "Rehabilitasi medik dan fisioterapi", icon: "dumbbell" }
    ]
  }
];

export const facilities = [
  {
    name: "Kamar VIP",
    description: "Kamar dengan fasilitas premium dan nyaman",
    price: "Rp 500.000/hari",
    features: ["AC", "TV", "Kulkas", "Sofa", "Kamar mandi dalam"]
  },
  {
    name: "Kamar Kelas I",
    description: "Kamar dengan fasilitas lengkap untuk 2 pasien",
    price: "Rp 300.000/hari",
    features: ["AC", "TV", "Kamar mandi dalam"]
  },
  {
    name: "Kamar Kelas II",
    description: "Kamar ekonomis untuk 4 pasien",
    price: "Rp 200.000/hari",
    features: ["Kipas angin", "Kamar mandi dalam"]
  },
  {
    name: "Kamar Kelas III",
    description: "Kamar dengan subsidi BPJS",
    price: "Ditanggung BPJS",
    features: ["Fasilitas standar", "Kamar mandi bersama"]
  }
];

export const announcements = [
  {
    date: "15 Januari 2024",
    title: "Jadwal Libur Tahun Baru Imlek",
    content: "Pelayanan normal kecuali IGD tetap 24 jam"
  },
  {
    date: "10 Januari 2024",
    title: "Program Vaksinasi COVID-19 Booster",
    content: "Tersedia setiap hari Senin-Jumat pukul 08:00-12:00"
  },
  {
    date: "5 Januari 2024",
    title: "Pelayanan BPJS Kesehatan",
    content: "Pastikan kartu BPJS aktif sebelum berobat"
  }
];