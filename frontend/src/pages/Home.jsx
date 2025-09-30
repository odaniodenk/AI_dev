import React from "react";
import { Link } from "react-router-dom";
import { Button } from "../components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { 
  Heart, 
  Clock, 
  Shield, 
  Users, 
  Activity, 
  Stethoscope,
  Phone,
  MapPin,
  Calendar,
  Award
} from "lucide-react";
import { useState, useEffect } from "react";
import { api } from "../services/api";
import { toast } from "sonner";

const Home = () => {
  const [hospitalInfo, setHospitalInfo] = useState(null);
  const [services, setServices] = useState([]);
  const [doctors, setDoctors] = useState([]);
  const [dashboardStats, setDashboardStats] = useState(null);
  const [loading, setLoading] = useState(true);

  const announcements = [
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

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [hospitalResponse, servicesResponse, doctorsResponse, statsResponse] = await Promise.all([
        api.getHospitalInfo(),
        api.getServicesGrouped(),
        api.getDoctors({ active_only: true }),
        api.getDashboardStats()
      ]);
      
      setHospitalInfo(hospitalResponse.data);
      setServices(servicesResponse.data);
      setDoctors(doctorsResponse.data);
      setDashboardStats(statsResponse.data);
    } catch (error) {
      toast.error("Gagal memuat data. Menggunakan data default.");
      // Fallback to default data
      setHospitalInfo({
        name: "RSUD dr Abdul Rivai",
        tagline: "Melayani Dengan Hati, Mengobati Dengan Ilmu",
        address: "Jl. Lintas Sumatera KM 7, Martapura, Kabupaten Ogan Komering Ulu Timur",
        phone: "(0735) 324567",
        emergency: "119",
        email: "info@rsudabdulrivai.go.id",
        website: "www.rsudabdulrivai.go.id"
      });
      setServices([{
        category: "Pelayanan Medis Unggulan",
        items: [
          { name: "IGD 24 Jam", description: "Pelayanan gawat darurat 24 jam" },
          { name: "Bedah Umum", description: "Pelayanan bedah modern" },
          { name: "Rawat Inap", description: "Kamar rawat inap nyaman" }
        ]
      }]);
    } finally {
      setLoading(false);
    }
  };

  const stats = [
    { 
      icon: Users, 
      label: "Pasien Terlayani", 
      value: "50,000+", 
      color: "text-blue-600" 
    },
    { 
      icon: Stethoscope, 
      label: "Dokter Ahli", 
      value: dashboardStats?.overview.total_doctors || "25+", 
      color: "text-green-600" 
    },
    { 
      icon: Activity, 
      label: "Layanan", 
      value: dashboardStats?.overview.total_services || "15+", 
      color: "text-purple-600" 
    },
    { 
      icon: Award, 
      label: "Pengalaman", 
      value: "20+ Tahun", 
      color: "text-orange-600" 
    }
  ];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <Activity className="h-12 w-12 animate-spin text-blue-600 mx-auto mb-4" />
          <p className="text-lg text-gray-600">Memuat halaman...</p>
        </div>
      </div>
    );
  }

  if (!hospitalInfo) {
    return null;
  }

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-blue-50 to-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-8">
              <div className="space-y-4">
                <Badge className="bg-blue-100 text-blue-800 px-3 py-1">
                  Rumah Sakit Terpercaya
                </Badge>
                <h1 className="text-4xl md:text-5xl font-bold text-gray-900 leading-tight">
                  Pelayanan Kesehatan <br />
                  <span className="text-blue-600">Terdepan</span> untuk Keluarga
                </h1>
                <p className="text-xl text-gray-600 leading-relaxed">
                  {hospitalInfo.name} hadir dengan komitmen memberikan pelayanan kesehatan berkualitas 
                  tinggi dengan teknologi modern dan tenaga medis berpengalaman.
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <Button asChild size="lg" className="bg-blue-600 hover:bg-blue-700">
                  <Link to="/booking">
                    <Calendar className="mr-2 h-5 w-5" />
                    Buat Janji Sekarang
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link to="/services">
                    <Heart className="mr-2 h-5 w-5" />
                    Lihat Layanan
                  </Link>
                </Button>
              </div>

              {/* Emergency Info */}
              <div className="flex items-center space-x-4 p-4 bg-red-50 rounded-lg border border-red-200">
                <Phone className="h-6 w-6 text-red-600" />
                <div>
                  <p className="font-semibold text-red-800">Darurat 24 Jam</p>
                  <p className="text-red-600">{hospitalInfo.emergency} | {hospitalInfo.phone}</p>
                </div>
              </div>
            </div>

            <div className="relative">
              <div className="bg-white rounded-2xl shadow-xl p-6 space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center p-4 bg-gray-50 rounded-xl">
                      <stat.icon className={`h-8 w-8 mx-auto mb-2 ${stat.color}`} />
                      <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
                      <div className="text-sm text-gray-600">{stat.label}</div>
                    </div>
                  ))}
                </div>
                <div className="text-center p-4 bg-blue-50 rounded-xl">
                  <Shield className="h-8 w-8 mx-auto mb-2 text-blue-600" />
                  <div className="font-semibold text-blue-800">Terakreditasi</div>
                  <div className="text-sm text-blue-600">Standar Kemenkes RI</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Overview */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Layanan Unggulan Kami
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Kami menyediakan berbagai layanan kesehatan komprehensif dengan teknologi modern 
              dan tenaga medis berpengalaman.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services[0]?.items?.map((service, index) => (
              <Card key={index} className="group hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-blue-200 transition-colors">
                    <Activity className="h-8 w-8 text-blue-600" />
                  </div>
                  <CardTitle className="text-xl">{service.name}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-center text-gray-600">
                    {service.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
              <Link to="/services">
                Lihat Semua Layanan
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Featured Doctors */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Dokter Spesialis Kami
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tim dokter berpengalaman dan bersertifikat siap melayani Anda dengan sepenuh hati.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {doctors.slice(0, 3).map((doctor) => (
              <Card key={doctor.id} className="group hover:shadow-lg transition-shadow duration-300">
                <CardHeader className="text-center">
                  <div className="w-24 h-24 mx-auto mb-4 rounded-full overflow-hidden">
                    <img
                      src={doctor.photo}
                      alt={doctor.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <CardTitle className="text-lg">{doctor.name}</CardTitle>
                  <Badge variant="secondary">{doctor.specialty}</Badge>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2 text-sm text-gray-600">
                    <p><strong>Pengalaman:</strong> {doctor.experience}</p>
                    <p><strong>Pendidikan:</strong> {doctor.education}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button asChild variant="outline" size="lg">
              <Link to="/doctors">
                Lihat Semua Dokter
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Announcements */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Pengumuman & Informasi
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {announcements.map((announcement, index) => (
              <Card key={index}>
                <CardHeader>
                  <div className="text-sm text-blue-600 font-medium">{announcement.date}</div>
                  <CardTitle className="text-lg">{announcement.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription>{announcement.content}</CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-white mb-4">
              Butuh Konsultasi Medis?
            </h2>
            <p className="text-xl text-blue-100 mb-8">
              Tim medis kami siap membantu Anda 24/7. Buat janji temu sekarang untuk mendapatkan 
              pelayanan kesehatan terbaik.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button asChild size="lg" variant="secondary">
                <Link to="/booking">
                  <Calendar className="mr-2 h-5 w-5" />
                  Buat Janji Temu
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
                <Link to="/contact">
                  <MapPin className="mr-2 h-5 w-5" />
                  Lokasi & Kontak
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;