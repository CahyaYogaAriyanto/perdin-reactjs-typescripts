import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus, Search, Edit, Trash2, Globe, Download, FileSpreadsheet, FileText } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/Card';
import { Button } from '../components/ui/Button';
import { Input } from '../components/ui/Input';
import { Modal } from '../components/ui/Modal';
import { Badge } from '../components/ui/Badge';
import { useCityStore } from '../store/cityStore';
import { toast } from 'sonner';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { citySchema, type CityFormData } from '../lib/validations';
import { exportCitiesToExcel, exportCitiesToPDF } from '../utils/export';

export function CitiesPage() {
  const { cities, addCity, updateCity, deleteCity } = useCityStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingCity, setEditingCity] = useState<string | null>(null);
  const [deleteConfirm, setDeleteConfirm] = useState<string | null>(null);
  
  const { register, handleSubmit, reset, setValue, formState: { errors } } = useForm({
    resolver: zodResolver(citySchema),
    defaultValues: {
      name: '',
      latitude: 0,
      longitude: 0,
      province: '',
      island: '',
      isInternational: false,
    },
  });
  
  const filteredCities = cities.filter((city) =>
    city.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    city.province.toLowerCase().includes(searchQuery.toLowerCase())
  );
  
  const handleOpenModal = (cityId?: string) => {
    if (cityId) {
      const city = cities.find(c => c.id === cityId);
      if (city) {
        setValue('name', city.name);
        setValue('latitude', city.latitude);
        setValue('longitude', city.longitude);
        setValue('province', city.province);
        setValue('island', city.island);
        setValue('isInternational', city.isInternational);
        setEditingCity(cityId);
      }
    } else {
      reset();
      setEditingCity(null);
    }
    setIsModalOpen(true);
  };
  
  const handleCloseModal = () => {
    setIsModalOpen(false);
    setEditingCity(null);
    reset();
  };
  
  const onSubmit = (data: any) => {
    if (editingCity) {
      updateCity(editingCity, data as CityFormData);
      toast.success('Kota berhasil diupdate');
    } else {
      addCity(data as CityFormData);
      toast.success('Kota berhasil ditambahkan');
    }
    handleCloseModal();
  };
  
  const handleDelete = (id: string) => {
    deleteCity(id);
    toast.success('Kota berhasil dihapus');
    setDeleteConfirm(null);
  };
  
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Master Kota
          </h1>
          <p className="text-gray-600 dark:text-gray-400 mt-1">
            Kelola data kota untuk perjalanan dinas
          </p>
        </div>
        <div className="flex items-center space-x-3">
          {/* Export Dropdown */}
          <div className="relative group">
            <Button variant="secondary">
              <Download className="w-4 h-4 mr-2" />
              Export
            </Button>
            <div className="absolute right-0 top-full mt-2 w-48 bg-white dark:bg-gray-900 rounded-xl shadow-lg border border-gray-200 dark:border-gray-800 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-10">
              <button
                onClick={() => exportCitiesToExcel(cities)}
                className="flex items-center w-full px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-t-xl"
              >
                <FileSpreadsheet className="w-4 h-4 mr-3 text-green-500" />
                Export Excel
              </button>
              <button
                onClick={() => exportCitiesToPDF(cities)}
                className="flex items-center w-full px-4 py-3 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-b-xl"
              >
                <FileText className="w-4 h-4 mr-3 text-red-500" />
                Export PDF
              </button>
            </div>
          </div>
          
          <Button onClick={() => handleOpenModal()}>
            <Plus className="w-4 h-4 mr-2" />
            Tambah Kota
          </Button>
        </div>
      </div>
      
      {/* Search */}
      <Card>
        <CardContent className="p-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <Input
              placeholder="Cari kota atau provinsi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </CardContent>
      </Card>
      
      {/* Cities Table */}
      <Card>
        <CardHeader>
          <CardTitle>Daftar Kota ({filteredCities.length})</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-gray-200 dark:border-gray-800">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Nama Kota
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Provinsi
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Pulau
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Koordinat
                  </th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Status
                  </th>
                  <th className="text-right py-3 px-4 text-sm font-semibold text-gray-700 dark:text-gray-300">
                    Aksi
                  </th>
                </tr>
              </thead>
              <tbody>
                {filteredCities.map((city, index) => (
                  <motion.tr
                    key={city.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/50"
                  >
                    <td className="py-3 px-4">
                      <div className="flex items-center space-x-2">
                        {city.isInternational && (
                          <Globe className="w-4 h-4 text-primary-500" />
                        )}
                        <span className="font-medium text-gray-900 dark:text-gray-100">
                          {city.name}
                        </span>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                      {city.province}
                    </td>
                    <td className="py-3 px-4 text-gray-600 dark:text-gray-400">
                      {city.island}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600 dark:text-gray-400">
                      {city.latitude.toFixed(4)}, {city.longitude.toFixed(4)}
                    </td>
                    <td className="py-3 px-4">
                      <Badge variant={city.isInternational ? 'info' : 'default'}>
                        {city.isInternational ? 'Luar Negeri' : 'Domestik'}
                      </Badge>
                    </td>
                    <td className="py-3 px-4">
                      <div className="flex items-center justify-end space-x-2">
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => handleOpenModal(city.id)}
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => setDeleteConfirm(city.id)}
                        >
                          <Trash2 className="w-4 h-4 text-red-500" />
                        </Button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
            
            {filteredCities.length === 0 && (
              <div className="text-center py-12 text-gray-500 dark:text-gray-400">
                Tidak ada data kota
              </div>
            )}
          </div>
        </CardContent>
      </Card>
      
      {/* Add/Edit Modal */}
      <Modal
        isOpen={isModalOpen}
        onClose={handleCloseModal}
        title={editingCity ? 'Edit Kota' : 'Tambah Kota'}
        size="lg"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <Input
            label="Nama Kota"
            {...register('name', { required: 'Nama kota wajib diisi' })}
            error={errors.name?.message}
          />
          
          <div className="grid grid-cols-2 gap-4">
            <Input
              label="Latitude"
              type="number"
              step="any"
              {...register('latitude', { 
                required: 'Latitude wajib diisi',
                valueAsNumber: true 
              })}
              error={errors.latitude?.message}
            />
            <Input
              label="Longitude"
              type="number"
              step="any"
              {...register('longitude', { 
                required: 'Longitude wajib diisi',
                valueAsNumber: true 
              })}
              error={errors.longitude?.message}
            />
          </div>
          
          <Input
            label="Provinsi"
            {...register('province', { required: 'Provinsi wajib diisi' })}
            error={errors.province?.message}
          />
          
          <Input
            label="Pulau"
            {...register('island', { required: 'Pulau wajib diisi' })}
            error={errors.island?.message}
          />
          
          <div className="flex items-center space-x-2">
            <input
              type="checkbox"
              id="isInternational"
              {...register('isInternational')}
              className="w-4 h-4 text-primary-600 rounded focus:ring-primary-500"
            />
            <label htmlFor="isInternational" className="text-sm text-gray-700 dark:text-gray-300">
              Luar Negeri
            </label>
          </div>
          
          <div className="flex justify-end space-x-3 pt-4">
            <Button type="button" variant="secondary" onClick={handleCloseModal}>
              Batal
            </Button>
            <Button type="submit">
              {editingCity ? 'Update' : 'Tambah'}
            </Button>
          </div>
        </form>
      </Modal>
      
      {/* Delete Confirmation */}
      <Modal
        isOpen={!!deleteConfirm}
        onClose={() => setDeleteConfirm(null)}
        title="Konfirmasi Hapus"
      >
        <p className="text-gray-600 dark:text-gray-400 mb-6">
          Apakah Anda yakin ingin menghapus kota ini?
        </p>
        <div className="flex justify-end space-x-3">
          <Button variant="secondary" onClick={() => setDeleteConfirm(null)}>
            Batal
          </Button>
          <Button variant="danger" onClick={() => deleteConfirm && handleDelete(deleteConfirm)}>
            Hapus
          </Button>
        </div>
      </Modal>
    </div>
  );
}
