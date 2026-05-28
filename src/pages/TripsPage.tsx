import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Plus, Calendar, MapPin, DollarSign, Download, FileSpreadsheet, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Select } from '../components/ui/Select';
import { Modal } from '../components/ui/Modal';
import { Badge } from '../components/ui/Badge';
import { useTripStore } from '../store/tripStore';
import { useCityStore } from '../store/cityStore';
import { useAuthStore } from '../store/authStore';
import { calculateDistance } from '../utils/distance';
import { calculateAllowance, formatCurrency, getCategoryLabel, getCategoryColor } from '../utils/allowance';
import { calculateDuration, formatDate } from '../utils/date';
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { businessTripSchema, type BusinessTripFormData } from '../lib/validations';
import { exportTripsToExcel, exportTripsToPDF } from '../utils/export';
import logo from '../assets/logo.png';

export function TripsPage() {
  const { trips, addTrip } = useTripStore();
  const { cities, getCityById } = useCityStore();
  const { user } = useAuthStore();
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preview, setPreview] = useState<any>(null);
  
  const { register, handleSubmit, watch, reset, formState: { errors } } = useForm<BusinessTripFormData>({
    resolver: zodResolver(businessTripSchema),
  });
  
  const userTrips = user?.role === 'PEGAWAI' 
    ? trips.filter(t => t.userId === user.id)
    : trips;
  
  // Watch form values for real-time calculation
  const watchOrigin = watch('originCityId');
  const watchDestination = watch('destinationCityId');
  const watchDeparture = watch('departureDate');
  const watchReturn = watch('returnDate');
  
  useEffect(() => {
    if (watchOrigin && watchDestination && watchDeparture && watchReturn) {
      const originCity = getCityById(watchOrigin);
      const destinationCity = getCityById(watchDestination);
      
      if (originCity && destinationCity) {
        const distance = calculateDistance(
          originCity.latitude,
          originCity.longitude,
          destinationCity.latitude,
          destinationCity.longitude
        );
        
        const duration = calculateDuration(watchDeparture, watchReturn);
        const { category, dailyAllowance, totalAllowance, currency } = calculateAllowance(
          distance,
          duration,
          originCity,
          destinationCity
        );
        
        setPreview({
          distance,
          duration,
          category,
          dailyAllowance,
          totalAllowance,
          currency,
        });
      }
    } else {
      setPreview(null);
    }
  }, [watchOrigin, watchDestination, watchDeparture, watchReturn, getCityById]);
  
  const onSubmit = (data: BusinessTripFormData) => {
    if (data.originCityId === data.destinationCityId) {
      toast.error('Kota asal dan tujuan tidak boleh sama');
      return;
    }
    
    addTrip(data);
    toast.success('Pengajuan perjalanan dinas berhasil dibuat');
    handleCloseModal();
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    reset();
    setPreview(null);
  };
  
  const cityOptions = cities.map(city => ({
    value: city.id,
    label: `${city.name} (${city.province})`,
  }));
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Pengajuan Perjalanan Dinas
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Kelola pengajuan perjalanan dinas Anda
          </p>
        </div>
        <div className="flex items-center space-x-3">
          {/* Export Dropdown */}
          {userTrips.length > 0 && (
            <div className="relative group">
              <Button variant="secondary">
                <Download className="w-4 h-4 mr-2" />
                Export
              </Button>
              <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
                <button
                  onClick={() => exportTripsToExcel(userTrips)}
                  className="flex items-center w-full px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-t-xl"
                >
                  <FileSpreadsheet className="w-4 h-4 mr-3 text-green-500" />
                  Export Excel
                </button>
                <button
                  onClick={() => exportTripsToPDF(userTrips)}
                  className="flex items-center w-full px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-b-xl"
                >
                  <FileText className="w-4 h-4 mr-3 text-red-500" />
                  Export PDF
                </button>
              </div>
            </div>
          )}
          
          {user?.role === 'PEGAWAI' && (
            <Button onClick={() => setIsModalOpen(true)}>
              <Plus className="w-4 h-4 mr-2" />
              Ajukan Perdin
            </Button>
          )}
        </div>
      </div>
      
      {/* Trips List */}
      <div className="grid gap-4">
        {userTrips.map((trip, index) => (
          <motion.div
            key={trip.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {trip.originCityName} → {trip.destinationCityName}
                      </h3>
                      <Badge
                        variant={
                          trip.status === 'APPROVED'
                            ? 'success'
                            : trip.status === 'REJECTED'
                            ? 'danger'
                            : 'warning'
                        }
                      >
                        {trip.status}
                      </Badge>
                      <Badge className={getCategoryColor(trip.category)}>
                        {getCategoryLabel(trip.category)}
                      </Badge>
                    </div>
                    
                    <p className="text-gray-600 dark:text-gray-400 mb-4">
                      {trip.purpose}
                    </p>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      <div className="flex items-center space-x-2 text-sm">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">Tanggal</p>
                          <p className="font-medium text-gray-900 dark:text-gray-100">
                            {formatDate(trip.departureDate, 'dd MMM')} - {formatDate(trip.returnDate, 'dd MMM yyyy')}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-sm">
                        <MapPin className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">Jarak</p>
                          <p className="font-medium text-gray-900 dark:text-gray-100">
                            {trip.distance} km
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-sm">
                        <Calendar className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">Durasi</p>
                          <p className="font-medium text-gray-900 dark:text-gray-100">
                            {trip.duration} hari
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex items-center space-x-2 text-sm">
                        <DollarSign className="w-4 h-4 text-gray-400" />
                        <div>
                          <p className="text-gray-500 dark:text-gray-400">Uang Saku</p>
                          <p className="font-medium text-gray-900 dark:text-gray-100">
                            {formatCurrency(trip.totalAllowance, trip.currency)}
                          </p>
                        </div>
                      </div>
                    </div>
                    
                    {trip.approvedBy && (
                      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-800">
                        <p className="text-sm text-gray-600 dark:text-gray-400">
                          Disetujui oleh: <span className="font-medium">{trip.approvedBy}</span>
                        </p>
                      </div>
                    )}
                    
                    {trip.rejectionReason && (
                      <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-800">
                        <p className="text-sm text-red-600 dark:text-red-400">
                          Alasan ditolak: {trip.rejectionReason}
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
        
        {userTrips.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <div className="w-16 h-16 mx-auto mb-4 opacity-30">
                <img src={logo} alt="icon" className="w-full h-full object-cover" />
              </div>
              <p className="text-gray-500 dark:text-gray-400">
                Belum ada pengajuan perjalanan dinas
              </p>
            </CardContent>
          </Card>
        )}
      </div>
      
      {/* Add Trip Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title="Ajukan Perjalanan Dinas"
        size="xl"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <Select
              label="Kota Asal"
              options={cityOptions}
              {...register('originCityId', { required: 'Kota asal wajib dipilih' })}
              error={errors.originCityId?.message}
            />
            
            <Select
              label="Kota Tujuan"
              options={cityOptions}
              {...register('destinationCityId', { required: 'Kota tujuan wajib dipilih' })}
              error={errors.destinationCityId?.message}
            />
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Tanggal Berangkat"
              type="date"
              {...register('departureDate', { required: 'Tanggal berangkat wajib diisi' })}
              error={errors.departureDate?.message}
            />
            
            <Input
              label="Tanggal Pulang"
              type="date"
              {...register('returnDate', { required: 'Tanggal pulang wajib diisi' })}
              error={errors.returnDate?.message}
            />
          </div>
          
          <Input
            label="Tujuan Perjalanan"
            {...register('purpose', { required: 'Tujuan perjalanan wajib diisi' })}
            error={errors.purpose?.message}
            placeholder="Contoh: Meeting dengan klien, Training karyawan, dll"
          />
          
          {/* Preview Calculation */}
          {preview && (
            <Card className="bg-primary-50 dark:bg-primary-900/20 border-primary-200 dark:border-primary-800">
              <CardHeader>
                <CardTitle className="text-primary-700 dark:text-primary-400">
                  Ringkasan Perhitungan
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Jarak</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      {preview.distance} km
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Durasi</p>
                    <p className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                      {preview.duration} hari
                    </p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Kategori</p>
                    <Badge className={getCategoryColor(preview.category)}>
                      {getCategoryLabel(preview.category)}
                    </Badge>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">Total Uang Saku</p>
                    <p className="text-lg font-semibold text-primary-600 dark:text-primary-400">
                      {formatCurrency(preview.totalAllowance, preview.currency)}
                    </p>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-primary-200 dark:border-primary-800">
                  <p className="text-sm text-gray-600 dark:text-gray-400">
                    Uang saku per hari: <span className="font-semibold">{formatCurrency(preview.dailyAllowance, preview.currency)}</span>
                  </p>
                </div>
              </CardContent>
            </Card>
          )}
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="secondary" onClick={handleCloseModal}>
              Batal
            </Button>
            <Button type="submit">
              Ajukan
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
