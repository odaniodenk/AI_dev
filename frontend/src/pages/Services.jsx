import React from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "../components/ui/accordion";
import { 
  Heart, 
  Baby, 
  User, 
  Scissors, 
  Eye, 
  Ear, 
  Shield, 
  Smile,
  FlaskConical,
  ScanLine,
  Pill,
  Dumbbell,
  Activity,
  Bed,
  Clock,
  Star,
  CheckCircle
} from "lucide-react";
import { services, facilities } from "../data/mock";
import { Link } from "react-router-dom";

const Services = () => {
  const getIcon = (iconName) => {
    const icons = {
      heart: Heart,
      baby: Baby,
      user: User,
      scissors: Scissors,
      eye: Eye,
      ear: Ear,
      shield: Shield,
      smile: Smile,
      "flask-conical": FlaskConical,
      "scan-line": ScanLine,
      pill: Pill,
      dumbbell: Dumbbell,
      activity: Activity,
      bed: Bed
    };
    return icons[iconName] || Activity;
  };

  const emergencyServices = [
    {
      title: "IGD 24 Jam",
      description: "Pelayanan gawat darurat 24 jam setiap hari",
      features: ["Tim medis berpengalaman", "Ambulans siaga", "Ruang resusitasi", "Triage system"]
    },
    {
      title: "Ambulans",
      description: "Layanan ambulans dengan peralatan medis lengkap",
      features: ["Peralatan life support", "Tenaga medis terlatih", "Siaga 24 jam", "Coverage area luas"]
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-blue-100 text-blue-800 mb-4">Layanan Kesehatan</Badge>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Layanan Medis Komprehensif
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              RSUD dr Abdul Rivai menyediakan berbagai layanan kesehatan dengan teknologi modern 
              dan tenaga medis profesional untuk memberikan pelayanan terbaik bagi masyarakat.
            </p>
          </div>
        </div>
      </section>

      {/* Emergency Services */}
      <section className="py-16 bg-red-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4 flex items-center justify-center">
              <Clock className="mr-3 h-8 w-8 text-red-600" />
              Layanan Darurat
            </h2>
            <p className="text-lg text-gray-600">Siap melayani Anda 24 jam setiap hari</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {emergencyServices.map((service, index) => (
              <Card key={index} className="border-l-4 border-red-500">
                <CardHeader>
                  <CardTitle className="text-xl text-red-800 flex items-center">
                    <Activity className="mr-2 h-6 w-6" />
                    {service.title}
                  </CardTitle>
                  <CardDescription className="text-gray-600">
                    {service.description}
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <ul className="space-y-2">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-700">
                        <CheckCircle className="h-4 w-4 text-green-600 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Medical Services */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Pelayanan Medis
            </h2>
            <p className="text-lg text-gray-600">
              Layanan medis dengan standar kualitas tinggi
            </p>
          </div>

          <Accordion type="single" collapsible className="space-y-4">
            {services.map((category, categoryIndex) => (
              <AccordionItem 
                key={categoryIndex} 
                value={`category-${categoryIndex}`}
                className="bg-gray-50 rounded-lg border"
              >
                <AccordionTrigger className="px-6 py-4 hover:no-underline">
                  <div className="flex items-center space-x-3">
                    <Star className="h-5 w-5 text-blue-600" />
                    <span className="text-lg font-semibold">{category.category}</span>
                    <Badge variant="secondary" className="ml-2">
                      {category.items.length} layanan
                    </Badge>
                  </div>
                </AccordionTrigger>
                <AccordionContent className="px-6 pb-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 mt-4">
                    {category.items.map((service, serviceIndex) => {
                      const IconComponent = getIcon(service.icon);
                      return (
                        <Card key={serviceIndex} className="hover:shadow-md transition-shadow">
                          <CardHeader className="pb-3">
                            <div className="flex items-center space-x-3">
                              <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                                <IconComponent className="h-5 w-5 text-blue-600" />
                              </div>
                              <CardTitle className="text-base">{service.name}</CardTitle>
                            </div>
                          </CardHeader>
                          <CardContent>
                            <CardDescription className="text-sm">
                              {service.description}
                            </CardDescription>
                          </CardContent>
                        </Card>
                      );
                    })}
                  </div>
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </section>

      {/* Room Facilities */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Fasilitas Rawat Inap
            </h2>
            <p className="text-lg text-gray-600">
              Kamar rawat inap dengan berbagai kelas sesuai kebutuhan Anda
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {facilities.map((facility, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg">{facility.name}</CardTitle>
                    <Bed className="h-6 w-6 text-blue-600" />
                  </div>
                  <CardDescription>{facility.description}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="text-xl font-bold text-blue-600">
                    {facility.price}
                  </div>
                  <ul className="space-y-1">
                    {facility.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm text-gray-600">
                        <CheckCircle className="h-3 w-3 text-green-600 mr-2" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* BPJS Information */}
      <section className="py-16 bg-green-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Layanan BPJS Kesehatan
            </h2>
            <p className="text-lg text-gray-600">
              Kami melayani peserta BPJS Kesehatan dengan fasilitas lengkap
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-xl text-green-800">
                  Syarat Berobat dengan BPJS
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {[
                    "Kartu BPJS Kesehatan yang masih aktif",
                    "Surat rujukan dari Faskes tingkat I (untuk rawat jalan spesialis)",
                    "Kartu identitas (KTP/KK)",
                    "Surat keterangan tidak mampu (jika ada)"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>

            <Card className="border-green-200">
              <CardHeader>
                <CardTitle className="text-xl text-green-800">
                  Layanan yang Ditanggung
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3">
                  {[
                    "Rawat jalan spesialis",
                    "Rawat inap kelas III",
                    "Pemeriksaan penunjang (Lab & Radiologi)",
                    "Tindakan medis sesuai indikasi",
                    "Obat-obatan sesuai formularium"
                  ].map((item, index) => (
                    <li key={index} className="flex items-start text-sm text-gray-700">
                      <CheckCircle className="h-4 w-4 text-green-600 mr-2 mt-0.5" />
                      {item}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-blue-600">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Siap Melayani Kebutuhan Kesehatan Anda
          </h2>
          <p className="text-xl text-blue-100 mb-8">
            Hubungi kami untuk informasi lebih lanjut atau buat janji temu dengan dokter spesialis
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg" variant="secondary">
              <Link to="/booking">Buat Janji Temu</Link>
            </Button>
            <Button asChild size="lg" variant="outline" className="border-white text-white hover:bg-white hover:text-blue-600">
              <Link to="/contact">Hubungi Kami</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;