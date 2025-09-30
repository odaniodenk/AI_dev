import React, { useState, useEffect } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { 
  Bed, 
  Users, 
  Activity, 
  AlertCircle, 
  CheckCircle, 
  Clock,
  Search,
  Filter,
  RefreshCw
} from "lucide-react";
import axios from "axios";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const BedStatus = () => {
  const [beds, setBeds] = useState([]);
  const [availability, setAvailability] = useState(null);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState({
    status: "all",
    roomType: "all",
    department: "all"
  });
  const [searchTerm, setSearchTerm] = useState("");

  const statusColors = {
    available: "bg-green-500",
    occupied: "bg-red-500", 
    maintenance: "bg-yellow-500",
    cleaning: "bg-blue-500"
  };

  const statusLabels = {
    available: "Tersedia",
    occupied: "Terisi",
    maintenance: "Maintenance", 
    cleaning: "Pembersihan"
  };

  const statusIcons = {
    available: CheckCircle,
    occupied: Users,
    maintenance: AlertCircle,
    cleaning: Clock
  };

  useEffect(() => {
    fetchBeds();
    fetchAvailability();
    // Auto-refresh every 30 seconds
    const interval = setInterval(() => {
      fetchBeds();
      fetchAvailability();
    }, 30000);

    return () => clearInterval(interval);
  }, []);

  const fetchBeds = async () => {
    try {
      const response = await axios.get(`${API}/beds`);
      setBeds(response.data);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching beds:', error);
      setLoading(false);
    }
  };

  const fetchAvailability = async () => {
    try {
      const response = await axios.get(`${API}/beds/availability`);
      setAvailability(response.data);
    } catch (error) {
      console.error('Error fetching availability:', error);
    }
  };

  const handleRefresh = () => {
    setLoading(true);
    fetchBeds();
    fetchAvailability();
  };

  const filteredBeds = beds.filter(bed => {
    const matchesSearch = bed.room_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bed.bed_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         bed.patient_name?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = filter.status === "all" || bed.status === filter.status;
    const matchesRoomType = filter.roomType === "all" || bed.room_type === filter.roomType;
    const matchesDepartment = filter.department === "all" || bed.department === filter.department;

    return matchesSearch && matchesStatus && matchesRoomType && matchesDepartment;
  });

  const roomTypes = [...new Set(beds.map(bed => bed.room_type))];
  const departments = [...new Set(beds.map(bed => bed.department))];

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center" role="main">
        <div className="text-center">
          <Activity className="h-12 w-12 animate-spin text-blue-600 mx-auto mb-4" aria-hidden="true" />
          <p className="text-lg text-gray-600">Memuat data tempat tidur...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50" role="main">
      {/* Skip Navigation Link - WCAG Compliance */}
      <a 
        href="#main-content" 
        className="sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-blue-600 text-white p-2 z-50"
        tabIndex="1"
      >
        Lewati ke konten utama
      </a>

      {/* Header */}
      <section className="bg-white py-8 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">
                Status Tempat Tidur
              </h1>
              <p className="text-lg text-gray-600">
                Monitoring real-time ketersediaan tempat tidur rawat inap
              </p>
            </div>
            <Button onClick={handleRefresh} className="mt-4 md:mt-0" aria-label="Refresh data tempat tidur">
              <RefreshCw className="mr-2 h-4 w-4" aria-hidden="true" />
              Refresh
            </Button>
          </div>

          {/* Availability Summary */}
          {availability && (
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-gray-600">Total Tempat Tidur</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-gray-900">{availability.summary.total_beds}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-green-600">Tersedia</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-green-600">{availability.summary.available_beds}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-red-600">Terisi</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-red-600">{availability.summary.occupied_beds}</div>
                </CardContent>
              </Card>
              <Card>
                <CardHeader className="pb-2">
                  <CardTitle className="text-sm font-medium text-blue-600">Tingkat Hunian</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold text-blue-600">{availability.summary.occupancy_rate}%</div>
                </CardContent>
              </Card>
            </div>
          )}
        </div>
      </section>

      {/* Filters */}
      <section className="py-6" aria-label="Filter dan pencarian">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white p-6 rounded-lg shadow-sm">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
              <div>
                <label htmlFor="search" className="block text-sm font-medium text-gray-700 mb-2">
                  Cari
                </label>
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" aria-hidden="true" />
                  <Input
                    id="search"
                    placeholder="Cari kamar atau pasien..."
                    className="pl-10"
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="status-filter" className="block text-sm font-medium text-gray-700 mb-2">
                  Status
                </label>
                <Select value={filter.status} onValueChange={(value) => setFilter({...filter, status: value})}>
                  <SelectTrigger id="status-filter">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Status</SelectItem>
                    <SelectItem value="available">Tersedia</SelectItem>
                    <SelectItem value="occupied">Terisi</SelectItem>
                    <SelectItem value="maintenance">Maintenance</SelectItem>
                    <SelectItem value="cleaning">Pembersihan</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label htmlFor="room-type-filter" className="block text-sm font-medium text-gray-700 mb-2">
                  Tipe Kamar
                </label>
                <Select value={filter.roomType} onValueChange={(value) => setFilter({...filter, roomType: value})}>
                  <SelectTrigger id="room-type-filter">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Tipe</SelectItem>
                    {roomTypes.map((type) => (
                      <SelectItem key={type} value={type}>{type}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div>
                <label htmlFor="department-filter" className="block text-sm font-medium text-gray-700 mb-2">
                  Departemen
                </label>
                <Select value={filter.department} onValueChange={(value) => setFilter({...filter, department: value})}>
                  <SelectTrigger id="department-filter">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">Semua Departemen</SelectItem>
                    {departments.map((dept) => (
                      <SelectItem key={dept} value={dept}>{dept}</SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex items-end">
                <Button 
                  variant="outline" 
                  onClick={() => {
                    setFilter({ status: "all", roomType: "all", department: "all" });
                    setSearchTerm("");
                  }}
                  className="w-full"
                  aria-label="Reset semua filter"
                >
                  <Filter className="mr-2 h-4 w-4" aria-hidden="true" />
                  Reset Filter
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Beds Grid */}
      <section className="pb-16" id="main-content" aria-label="Daftar tempat tidur">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-4 flex justify-between items-center">
            <p className="text-gray-600" aria-live="polite">
              Menampilkan {filteredBeds.length} dari {beds.length} tempat tidur
            </p>
          </div>

          {filteredBeds.length === 0 ? (
            <div className="text-center py-12">
              <Bed className="h-16 w-16 text-gray-300 mx-auto mb-4" aria-hidden="true" />
              <p className="text-lg text-gray-500">Tidak ada tempat tidur yang sesuai dengan filter</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredBeds.map((bed) => {
                const StatusIcon = statusIcons[bed.status];
                
                return (
                  <Card 
                    key={bed.id} 
                    className={`border-l-4 ${statusColors[bed.status]} transition-all duration-200 hover:shadow-lg focus-within:shadow-lg`}
                    tabIndex="0"
                    role="article"
                    aria-label={`Kamar ${bed.room_number} Tempat Tidur ${bed.bed_number} - Status: ${statusLabels[bed.status]}`}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start">
                        <div>
                          <CardTitle className="text-lg">
                            Kamar {bed.room_number}
                          </CardTitle>
                          <CardDescription className="flex items-center mt-1">
                            <Bed className="h-4 w-4 mr-1" aria-hidden="true" />
                            Tempat Tidur {bed.bed_number}
                          </CardDescription>
                        </div>
                        <Badge 
                          variant="secondary" 
                          className={`text-white ${statusColors[bed.status]}`}
                          aria-label={`Status: ${statusLabels[bed.status]}`}
                        >
                          <StatusIcon className="h-3 w-3 mr-1" aria-hidden="true" />
                          {statusLabels[bed.status]}
                        </Badge>
                      </div>
                    </CardHeader>
                    
                    <CardContent className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Tipe:</span>
                        <span className="font-medium">{bed.room_type}</span>
                      </div>
                      
                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Departemen:</span>
                        <span className="font-medium">{bed.department}</span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-sm text-gray-600">Tarif:</span>
                        <span className="font-medium text-green-600">
                          Rp {bed.price.toLocaleString('id-ID')}/hari
                        </span>
                      </div>

                      {bed.status === 'occupied' && (
                        <div className="mt-4 p-3 bg-red-50 rounded-lg border border-red-200">
                          <p className="text-sm font-medium text-red-800">Pasien:</p>
                          <p className="text-red-900">{bed.patient_name}</p>
                          {bed.admission_date && (
                            <p className="text-sm text-red-600 mt-1">
                              Masuk: {new Date(bed.admission_date).toLocaleDateString('id-ID')}
                            </p>
                          )}
                        </div>
                      )}

                      {bed.status === 'available' && bed.features && (
                        <div className="mt-4">
                          <p className="text-sm font-medium text-gray-700 mb-2">Fasilitas:</p>
                          <div className="flex flex-wrap gap-1">
                            {bed.features.slice(0, 3).map((feature, index) => (
                              <Badge key={index} variant="outline" className="text-xs">
                                {feature}
                              </Badge>
                            ))}
                            {bed.features.length > 3 && (
                              <Badge variant="outline" className="text-xs">
                                +{bed.features.length - 3} lainnya
                              </Badge>
                            )}
                          </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default BedStatus;