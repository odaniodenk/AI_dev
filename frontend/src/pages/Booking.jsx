import React, { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Textarea } from "../components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { Calendar } from "../components/ui/calendar";
import { Badge } from "../components/ui/badge";
import { Popover, PopoverContent, PopoverTrigger } from "../components/ui/popover";
import { toast } from "sonner";
import { 
  Calendar as CalendarIcon, 
  Clock, 
  User, 
  Phone, 
  Mail, 
  FileText, 
  CheckCircle,
  AlertCircle
} from "lucide-react";
import { doctors } from "../data/mock";
import { format } from "date-fns";
import { id } from "date-fns/locale";
import { useLocation } from "react-router-dom";

const Booking = () => {
  const location = useLocation();
  const selectedDoctorFromProps = location.state?.selectedDoctor;
  
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    address: "",
    birthDate: "",
    gender: "",
    doctor: selectedDoctorFromProps?.id?.toString() || "",
    appointmentDate: null,
    timeSlot: "",
    complaints: "",
    paymentMethod: ""
  });

  const [currentStep, setCurrentStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const timeSlots = [
    "08:00", "08:30", "09:00", "09:30", "10:00", "10:30", 
    "11:00", "11:30", "14:00", "14:30", "15:00", "15:30", "16:00", "16:30"
  ];

  const paymentMethods = [
    { value: "bpjs", label: "BPJS Kesehatan" },
    { value: "cash", label: "Tunai" },
    { value: "insurance", label: "Asuransi Swasta" }
  ];

  const handleInputChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const selectedDoctor = doctors.find(doc => doc.id.toString() === formData.doctor);

  const validateStep = (step) => {
    switch (step) {
      case 1:
        return formData.name && formData.phone && formData.email && formData.gender;
      case 2:
        return formData.doctor && formData.appointmentDate && formData.timeSlot;
      case 3:
        return formData.paymentMethod;
      default:
        return false;
    }
  };

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => prev + 1);
    } else {
      toast.error("Mohon lengkapi semua field yang diperlukan");
    }
  };

  const handleSubmit = async () => {
    if (!validateStep(3)) {
      toast.error("Mohon lengkapi semua informasi");
      return;
    }

    setIsSubmitting(true);
    
    // Simulate API call
    setTimeout(() => {
      toast.success("Booking berhasil! Kami akan menghubungi Anda untuk konfirmasi.");
      setIsSubmitting(false);
      setCurrentStep(4); // Success step
    }, 2000);
  };

  const resetForm = () => {
    setFormData({
      name: "",
      phone: "",
      email: "",
      address: "",
      birthDate: "",
      gender: "",
      doctor: "",
      appointmentDate: null,
      timeSlot: "",
      complaints: "",
      paymentMethod: ""
    });
    setCurrentStep(1);
  };

  if (currentStep === 4) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="w-full max-w-md mx-4">
          <CardHeader className="text-center">
            <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="h-8 w-8 text-green-600" />
            </div>
            <CardTitle className="text-xl text-green-800">Booking Berhasil!</CardTitle>
            <CardDescription>
              Janji temu Anda telah berhasil dibuat. Kami akan menghubungi Anda untuk konfirmasi.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg space-y-2">
              <p><strong>Nama:</strong> {formData.name}</p>
              <p><strong>Dokter:</strong> {selectedDoctor?.name}</p>
              <p><strong>Tanggal:</strong> {formData.appointmentDate ? format(formData.appointmentDate, "dd MMMM yyyy", { locale: id }) : ""}</p>
              <p><strong>Waktu:</strong> {formData.timeSlot}</p>
            </div>
            <Button onClick={resetForm} className="w-full">
              Buat Booking Baru
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <section className="bg-white py-16">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-gray-900 mb-4">
              Buat Janji Temu
            </h1>
            <p className="text-xl text-gray-600">
              Isi formulir di bawah untuk membuat janji temu dengan dokter
            </p>
          </div>

          {/* Progress Indicator */}
          <div className="flex justify-center mb-8">
            <div className="flex items-center space-x-4">
              {[1, 2, 3].map((step) => (
                <div key={step} className="flex items-center">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium ${
                    step <= currentStep 
                      ? "bg-blue-600 text-white" 
                      : "bg-gray-200 text-gray-600"
                  }`}>
                    {step}
                  </div>
                  {step < 3 && (
                    <div className={`w-8 h-1 mx-2 ${
                      step < currentStep ? "bg-blue-600" : "bg-gray-200"
                    }`} />
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Form */}
      <section className="py-8">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center">
                {currentStep === 1 && <><User className="mr-2 h-5 w-5" />Data Pasien</>}
                {currentStep === 2 && <><CalendarIcon className="mr-2 h-5 w-5" />Pilih Dokter & Jadwal</>}
                {currentStep === 3 && <><FileText className="mr-2 h-5 w-5" />Konfirmasi & Pembayaran</>}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Step 1: Patient Data */}
              {currentStep === 1 && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-2">
                    <Label htmlFor="name">Nama Lengkap *</Label>
                    <Input
                      id="name"
                      placeholder="Masukkan nama lengkap"
                      value={formData.name}
                      onChange={(e) => handleInputChange("name", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="phone">No. Telepon *</Label>
                    <Input
                      id="phone"
                      placeholder="08xxxxxxxxxx"
                      value={formData.phone}
                      onChange={(e) => handleInputChange("phone", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="email@example.com"
                      value={formData.email}
                      onChange={(e) => handleInputChange("email", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="gender">Jenis Kelamin *</Label>
                    <Select value={formData.gender} onValueChange={(value) => handleInputChange("gender", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih jenis kelamin" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="male">Laki-laki</SelectItem>
                        <SelectItem value="female">Perempuan</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="birthDate">Tanggal Lahir</Label>
                    <Input
                      id="birthDate"
                      type="date"
                      value={formData.birthDate}
                      onChange={(e) => handleInputChange("birthDate", e.target.value)}
                    />
                  </div>
                  <div className="space-y-2 md:col-span-2">
                    <Label htmlFor="address">Alamat</Label>
                    <Textarea
                      id="address"
                      placeholder="Masukkan alamat lengkap"
                      value={formData.address}
                      onChange={(e) => handleInputChange("address", e.target.value)}
                    />
                  </div>
                </div>
              )}

              {/* Step 2: Doctor & Schedule */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <div className="space-y-2">
                    <Label>Pilih Dokter *</Label>
                    <Select value={formData.doctor} onValueChange={(value) => handleInputChange("doctor", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih dokter" />
                      </SelectTrigger>
                      <SelectContent>
                        {doctors.map((doctor) => (
                          <SelectItem key={doctor.id} value={doctor.id.toString()}>
                            {doctor.name} - {doctor.specialty}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  {selectedDoctor && (
                    <Card className="bg-blue-50">
                      <CardContent className="p-4">
                        <div className="flex items-start space-x-4">
                          <img
                            src={selectedDoctor.photo}
                            alt={selectedDoctor.name}
                            className="w-16 h-16 rounded-full object-cover"
                          />
                          <div>
                            <h4 className="font-semibold">{selectedDoctor.name}</h4>
                            <Badge className="mb-2">{selectedDoctor.specialty}</Badge>
                            <p className="text-sm text-gray-600">Pengalaman: {selectedDoctor.experience}</p>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  )}

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-2">
                      <Label>Tanggal Janji *</Label>
                      <Popover>
                        <PopoverTrigger asChild>
                          <Button
                            variant="outline"
                            className="w-full justify-start text-left font-normal"
                          >
                            <CalendarIcon className="mr-2 h-4 w-4" />
                            {formData.appointmentDate ? (
                              format(formData.appointmentDate, "dd MMMM yyyy", { locale: id })
                            ) : (
                              <span>Pilih tanggal</span>
                            )}
                          </Button>
                        </PopoverTrigger>
                        <PopoverContent className="w-auto p-0">
                          <Calendar
                            mode="single"
                            selected={formData.appointmentDate}
                            onSelect={(date) => handleInputChange("appointmentDate", date)}
                            disabled={(date) => date < new Date()}
                            initialFocus
                          />
                        </PopoverContent>
                      </Popover>
                    </div>

                    <div className="space-y-2">
                      <Label>Waktu *</Label>
                      <Select value={formData.timeSlot} onValueChange={(value) => handleInputChange("timeSlot", value)}>
                        <SelectTrigger>
                          <SelectValue placeholder="Pilih waktu" />
                        </SelectTrigger>
                        <SelectContent>
                          {timeSlots.map((time) => (
                            <SelectItem key={time} value={time}>
                              <div className="flex items-center">
                                <Clock className="mr-2 h-4 w-4" />
                                {time}
                              </div>
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="complaints">Keluhan / Gejala</Label>
                    <Textarea
                      id="complaints"
                      placeholder="Jelaskan keluhan atau gejala yang dialami (opsional)"
                      value={formData.complaints}
                      onChange={(e) => handleInputChange("complaints", e.target.value)}
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Confirmation & Payment */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <div className="bg-gray-50 p-6 rounded-lg space-y-4">
                    <h4 className="font-semibold text-lg">Ringkasan Booking</h4>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <p className="text-sm text-gray-600">Nama Pasien</p>
                        <p className="font-medium">{formData.name}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">No. Telepon</p>
                        <p className="font-medium">{formData.phone}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Dokter</p>
                        <p className="font-medium">{selectedDoctor?.name}</p>
                        <p className="text-sm text-gray-500">{selectedDoctor?.specialty}</p>
                      </div>
                      <div>
                        <p className="text-sm text-gray-600">Jadwal</p>
                        <p className="font-medium">
                          {formData.appointmentDate ? format(formData.appointmentDate, "dd MMMM yyyy", { locale: id }) : ""} 
                          {formData.timeSlot && ` - ${formData.timeSlot}`}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label>Metode Pembayaran *</Label>
                    <Select value={formData.paymentMethod} onValueChange={(value) => handleInputChange("paymentMethod", value)}>
                      <SelectTrigger>
                        <SelectValue placeholder="Pilih metode pembayaran" />
                      </SelectTrigger>
                      <SelectContent>
                        {paymentMethods.map((method) => (
                          <SelectItem key={method.value} value={method.value}>
                            {method.label}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="bg-yellow-50 p-4 rounded-lg border border-yellow-200">
                    <div className="flex items-start space-x-3">
                      <AlertCircle className="h-5 w-5 text-yellow-600 mt-0.5" />
                      <div className="text-sm">
                        <p className="font-medium text-yellow-800 mb-1">Informasi Penting:</p>
                        <ul className="space-y-1 text-yellow-700">
                          <li>• Harap datang 15 menit sebelum waktu janji</li>
                          <li>• Bawa kartu identitas dan kartu BPJS (jika ada)</li>
                          <li>• Pembatalan dapat dilakukan maksimal H-1</li>
                        </ul>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between pt-6 border-t">
                <Button
                  variant="outline"
                  onClick={() => setCurrentStep(prev => prev - 1)}
                  disabled={currentStep === 1}
                >
                  Kembali
                </Button>
                
                {currentStep < 3 ? (
                  <Button onClick={handleNext}>
                    Lanjut
                  </Button>
                ) : (
                  <Button 
                    onClick={handleSubmit}
                    disabled={isSubmitting}
                    className="bg-green-600 hover:bg-green-700"
                  >
                    {isSubmitting ? "Memproses..." : "Konfirmasi Booking"}
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Booking;