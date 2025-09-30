import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { toast } from "sonner";
import { 
  MapPin, 
  Phone, 
  Mail, 
  Clock, 
  Navigation,
  MessageSquare,
  Send,
  Facebook,
  Instagram,
  Twitter,
  Ambulance,
  Building,
  Users
} from "lucide-react";
import { hospitalInfo } from "../data/mock";

const Contact = () => {
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: ""
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleInputChange = (field, value) => {
    setContactForm(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      toast.error("Mohon lengkapi field yang wajib diisi");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success("Pesan Anda telah terkirim! Kami akan merespon dalam 24 jam.");
      setContactForm({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: ""
      });
      setIsSubmitting(false);
    }, 2000);
  };

  const operationalHours = [
    { service: "IGD", time: "24 Jam Setiap Hari", urgent: true },
    { service: "Rawat Jalan", time: "Senin - Sabtu: 08:00 - 17:00" },
    { service: "Administrasi", time: "Senin - Jumat: 08:00 - 15:00" },
    { service: "Farmasi", time: "Senin - Sabtu: 07:00 - 20:00" },
    { service: "Laboratorium", time: "Senin - Sabtu: 06:00 - 14:00" }
  ];

  const departments = [
    { name: "Informasi Umum", phone: "(0735) 324567", ext: "101" },
    { name: "Pendaftaran", phone: "(0735) 324567", ext: "102" },
    { name: "IGD", phone: "119", ext: "" },
    { name: "Rawat Inap", phone: "(0735) 324567", ext: "103" },
    { name: "Administrasi", phone: "(0735) 324567", ext: "104" }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header Section */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Badge className="bg-blue-100 text-blue-800 mb-4">Kontak Kami</Badge>
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Hubungi {hospitalInfo.name}
            </h1>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Tim customer service kami siap membantu Anda dengan pertanyaan seputar layanan kesehatan, 
              pendaftaran, atau informasi lainnya.
            </p>
          </div>
        </div>
      </section>

      {/* Emergency Contact Banner */}
      <section className="bg-red-600 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row items-center justify-between">
            <div className="flex items-center space-x-4 text-white mb-4 md:mb-0">
              <Ambulance className="h-8 w-8" />
              <div>
                <h3 className="text-xl font-bold">Layanan Darurat 24 Jam</h3>
                <p className="text-red-100">Hubungi segera untuk kondisi gawat darurat</p>
              </div>
            </div>
            <div className="flex flex-col md:flex-row gap-4">
              <a href="tel:119" className="bg-white text-red-600 px-6 py-3 rounded-lg font-bold text-center hover:bg-gray-100 transition-colors">
                <Phone className="inline mr-2 h-5 w-5" />
                119
              </a>
              <a href={`tel:${hospitalInfo.phone}`} className="bg-white text-red-600 px-6 py-3 rounded-lg font-bold text-center hover:bg-gray-100 transition-colors">
                <Phone className="inline mr-2 h-5 w-5" />
                {hospitalInfo.phone}
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Main Contact Section */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Contact Information */}
            <div className="lg:col-span-1 space-y-6">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MapPin className="mr-2 h-5 w-5 text-blue-600" />
                    Alamat
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-gray-600 mb-4">{hospitalInfo.address}</p>
                  <Button variant="outline" className="w-full">
                    <Navigation className="mr-2 h-4 w-4" />
                    Buka di Google Maps
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Phone className="mr-2 h-5 w-5 text-green-600" />
                    Telepon
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {departments.map((dept, index) => (
                    <div key={index} className="flex justify-between items-center">
                      <div>
                        <p className="font-medium text-gray-900">{dept.name}</p>
                        {dept.ext && <p className="text-sm text-gray-500">Ext. {dept.ext}</p>}
                      </div>
                      <a href={`tel:${dept.phone}`} className="text-blue-600 hover:text-blue-800 font-medium">
                        {dept.phone}
                      </a>
                    </div>
                  ))}
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <Mail className="mr-2 h-5 w-5 text-purple-600" />
                    Email & Website
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <div>
                    <p className="text-sm text-gray-500">Email</p>
                    <a href={`mailto:${hospitalInfo.email}`} className="text-blue-600 hover:text-blue-800">
                      {hospitalInfo.email}
                    </a>
                  </div>
                  <div>
                    <p className="text-sm text-gray-500">Website</p>
                    <a href={`https://${hospitalInfo.website}`} className="text-blue-600 hover:text-blue-800">
                      {hospitalInfo.website}
                    </a>
                  </div>
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card>
                <CardHeader>
                  <CardTitle>Media Sosial</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex space-x-4">
                    <a href="#" className="p-3 bg-blue-100 rounded-full hover:bg-blue-200 transition-colors">
                      <Facebook className="h-5 w-5 text-blue-600" />
                    </a>
                    <a href="#" className="p-3 bg-pink-100 rounded-full hover:bg-pink-200 transition-colors">
                      <Instagram className="h-5 w-5 text-pink-600" />
                    </a>
                    <a href="#" className="p-3 bg-blue-100 rounded-full hover:bg-blue-200 transition-colors">
                      <Twitter className="h-5 w-5 text-blue-600" />
                    </a>
                  </div>
                </CardContent>
              </Card>
            </div>

            {/* Contact Form */}
            <div className="lg:col-span-2">
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center">
                    <MessageSquare className="mr-2 h-5 w-5 text-blue-600" />
                    Kirim Pesan
                  </CardTitle>
                  <CardDescription>
                    Isi formulir di bawah untuk mengirim pesan kepada kami. Kami akan merespon dalam 24 jam.
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="name">Nama Lengkap *</Label>
                        <Input
                          id="name"
                          placeholder="Masukkan nama lengkap"
                          value={contactForm.name}
                          onChange={(e) => handleInputChange("name", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="phone">No. Telepon</Label>
                        <Input
                          id="phone"
                          placeholder="08xxxxxxxxxx"
                          value={contactForm.phone}
                          onChange={(e) => handleInputChange("phone", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                      <div className="space-y-2">
                        <Label htmlFor="email">Email *</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="email@example.com"
                          value={contactForm.email}
                          onChange={(e) => handleInputChange("email", e.target.value)}
                          required
                        />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="subject">Subjek</Label>
                        <Input
                          id="subject"
                          placeholder="Subjek pesan"
                          value={contactForm.subject}
                          onChange={(e) => handleInputChange("subject", e.target.value)}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      <Label htmlFor="message">Pesan *</Label>
                      <Textarea
                        id="message"
                        placeholder="Tulis pesan Anda di sini..."
                        className="min-h-[120px]"
                        value={contactForm.message}
                        onChange={(e) => handleInputChange("message", e.target.value)}
                        required
                      />
                    </div>

                    <Button 
                      type="submit" 
                      size="lg" 
                      disabled={isSubmitting}
                      className="w-full md:w-auto"
                    >
                      <Send className="mr-2 h-4 w-4" />
                      {isSubmitting ? "Mengirim..." : "Kirim Pesan"}
                    </Button>
                  </form>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Operational Hours */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Jam Operasional
            </h2>
            <p className="text-lg text-gray-600">
              Jadwal pelayanan dan operasional rumah sakit
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {operationalHours.map((schedule, index) => (
              <Card key={index} className={`${schedule.urgent ? 'border-red-200 bg-red-50' : ''}`}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <CardTitle className="text-lg flex items-center">
                      <Clock className={`mr-2 h-5 w-5 ${schedule.urgent ? 'text-red-600' : 'text-blue-600'}`} />
                      {schedule.service}
                    </CardTitle>
                    {schedule.urgent && (
                      <Badge className="bg-red-100 text-red-800">24 Jam</Badge>
                    )}
                  </div>
                </CardHeader>
                <CardContent>
                  <p className={`font-medium ${schedule.urgent ? 'text-red-800' : 'text-gray-900'}`}>
                    {schedule.time}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Map Section Placeholder */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Lokasi Kami
            </h2>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="h-96 bg-gray-200 flex items-center justify-center">
              <div className="text-center">
                <MapPin className="h-16 w-16 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500 text-lg">
                  Peta lokasi akan ditampilkan di sini
                </p>
                <p className="text-gray-400 text-sm">
                  {hospitalInfo.address}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;