import { useState } from 'react';
import { motion } from 'framer-motion';
import { CheckCircle, XCircle, Calendar, MapPin, DollarSign } from 'lucide-react';
import { Card, CardContent } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Modal } from '../components/ui/Modal';
import { Badge } from '../components/ui/Badge';
import { Input } from '../components/ui/Input';
import { useTripStore } from '../store/tripStore';
import type { BusinessTrip } from '../types';
import { formatCurrency, getCategoryLabel, getCategoryColor } from '../utils/allowance';
import { formatDate } from '../utils/date';
import { toast } from 'sonner';

export function ApprovalPage() {
  const { getPendingTrips, approveTrip, rejectTrip } = useTripStore();
  const [selectedTrip, setSelectedTrip] = useState<BusinessTrip | null>(null);
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
  const [rejectionReason, setRejectionReason] = useState('');
  
  const pendingTrips = getPendingTrips();
  
  const handleApprove = (trip: BusinessTrip) => {
    approveTrip(trip.id);
    toast.success(`Pengajuan perjalanan dinas ke ${trip.destinationCityName} disetujui`);
    setSelectedTrip(null);
  };
  
  const handleReject = () => {
    if (!selectedTrip || !rejectionReason.trim()) {
      toast.error('Alasan penolakan wajib diisi');
      return;
    }
    
    rejectTrip(selectedTrip.id, rejectionReason);
    toast.success(`Pengajuan perjalanan dinas ke ${selectedTrip.destinationCityName} ditolak`);
    setIsRejectModalOpen(false);
    setSelectedTrip(null);
    setRejectionReason('');
  };
  
  const openRejectModal = (trip: BusinessTrip) => {
    setSelectedTrip(trip);
    setIsRejectModalOpen(true);
  };
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Approval Perjalanan Dinas
        </h1>
        <p className="text-gray-600 dark:text-gray-400 mt-1">
          Review dan setujui pengajuan perjalanan dinas
        </p>
      </div>
      
      {/* Pending Count */}
      <Card className="bg-gradient-to-br from-primary-50 to-primary-100 dark:from-primary-900/20 dark:to-primary-800/20 border-primary-200 dark:border-primary-800">
        <CardContent className="p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm text-primary-700 dark:text-primary-400 mb-1">
                Menunggu Approval
              </p>
              <p className="text-3xl font-bold text-primary-900 dark:text-primary-300">
                {pendingTrips.length}
              </p>
            </div>
            <div className="w-16 h-16 bg-primary-500 rounded-2xl flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-white" />
            </div>
          </div>
        </CardContent>
      </Card>
      
      {/* Pending Trips */}
      <div className="grid gap-4">
        {pendingTrips.map((trip, index) => (
          <motion.div
            key={trip.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="hover:shadow-lg transition-shadow duration-200">
              <CardContent className="p-6">
                <div className="flex items-start justify-between mb-4">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
                        {trip.originCityName} → {trip.destinationCityName}
                      </h3>
                      <Badge className={getCategoryColor(trip.category)}>
                        {getCategoryLabel(trip.category)}
                      </Badge>
                    </div>
                    
                    <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
                      Pengaju: <span className="font-medium">{trip.userName}</span>
                    </p>
                    
                    <p className="text-gray-600 dark:text-gray-400">
                      {trip.purpose}
                    </p>
                  </div>
                </div>
                
                {/* Trip Details */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6 p-4 bg-gray-50 dark:bg-gray-800 rounded-xl">
                  <div className="flex items-center space-x-2 text-sm">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <div>
                      <p className="text-gray-500 dark:text-gray-400">Tanggal</p>
                      <p className="font-medium text-gray-900 dark:text-gray-100">
                        {formatDate(trip.departureDate, 'dd MMM')} - {formatDate(trip.returnDate, 'dd MMM')}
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
                      <p className="text-gray-500 dark:text-gray-400">Total Uang Saku</p>
                      <p className="font-medium text-primary-600 dark:text-primary-400">
                        {formatCurrency(trip.totalAllowance, trip.currency)}
                      </p>
                    </div>
                  </div>
                </div>
                
                {/* Allowance Breakdown */}
                <div className="mb-6 p-4 bg-primary-50 dark:bg-primary-900/20 rounded-xl border border-primary-200 dark:border-primary-800">
                  <p className="text-sm font-medium text-primary-900 dark:text-primary-300 mb-2">
                    Rincian Uang Saku
                  </p>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Uang saku per hari:</span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {formatCurrency(trip.dailyAllowance, trip.currency)}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600 dark:text-gray-400">Durasi:</span>
                      <span className="font-medium text-gray-900 dark:text-gray-100">
                        {trip.duration} hari
                      </span>
                    </div>
                    <div className="flex justify-between pt-2 border-t border-primary-200 dark:border-primary-800">
                      <span className="font-semibold text-gray-900 dark:text-gray-100">Total:</span>
                      <span className="font-semibold text-primary-600 dark:text-primary-400">
                        {formatCurrency(trip.totalAllowance, trip.currency)}
                      </span>
                    </div>
                  </div>
                </div>
                
                {/* Actions */}
                <div className="flex justify-end space-x-3">
                  <Button
                    variant="danger"
                    onClick={() => openRejectModal(trip)}
                  >
                    <XCircle className="w-4 h-4 mr-2" />
                    Tolak
                  </Button>
                  <Button
                    onClick={() => handleApprove(trip)}
                  >
                    <CheckCircle className="w-4 h-4 mr-2" />
                    Setujui
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
        
        {pendingTrips.length === 0 && (
          <Card>
            <CardContent className="p-12 text-center">
              <CheckCircle className="w-16 h-16 text-gray-300 dark:text-gray-700 mx-auto mb-4" />
              <p className="text-gray-500 dark:text-gray-400">
                Tidak ada pengajuan yang menunggu approval
              </p>
            </CardContent>
          </Card>
        )}
      </div>
      
      {/* Reject Modal */}
      <Modal
        isOpen={isRejectModalOpen}
        onClose={() => {
          setIsRejectModalOpen(false);
          setRejectionReason('');
        }}
        title="Tolak Pengajuan"
      >
        <div className="space-y-4">
          <p className="text-gray-600 dark:text-gray-400">
            Berikan alasan penolakan untuk pengajuan perjalanan dinas ini:
          </p>
          
          <Input
            label="Alasan Penolakan"
            value={rejectionReason}
            onChange={(e) => setRejectionReason(e.target.value)}
            placeholder="Contoh: Budget tidak mencukupi, jadwal bentrok, dll"
          />
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button
              variant="secondary"
              onClick={() => {
                setIsRejectModalOpen(false);
                setRejectionReason('');
              }}
            >
              Batal
            </Button>
            <Button variant="danger" onClick={handleReject}>
              Tolak Pengajuan
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
