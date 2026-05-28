import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import 'jspdf-autotable';
import type { BusinessTrip, City } from '../types';
import { formatDate } from '../utils/date';
import { formatCurrency } from './allowance';

// Extend jsPDF type to include autoTable
declare module 'jspdf' {
  interface jsPDF {
    autoTable: (options: any) => jsPDF;
  }
}

/**
 * Export business trips to Excel
 */
export function exportTripsToExcel(trips: BusinessTrip[], filename = 'perjalanan-dinas') {
  const data = trips.map((trip) => ({
    'Nama Pegawai': trip.userName,
    'Kota Asal': trip.originCityName,
    'Kota Tujuan': trip.destinationCityName,
    'Tanggal Berangkat': formatDate(trip.departureDate),
    'Tanggal Pulang': formatDate(trip.returnDate),
    'Durasi (Hari)': trip.duration,
    'Jarak (KM)': trip.distance,
    'Kategori': trip.category,
    'Uang Saku Harian': formatCurrency(trip.dailyAllowance),
    'Total Uang Saku': formatCurrency(trip.totalAllowance),
    'Tujuan': trip.purpose,
    'Status': trip.status,
    'Disetujui Oleh': trip.approvedBy || '-',
    'Tanggal Dibuat': formatDate(trip.createdAt),
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  
  // Set column widths
  const colWidths = [
    { wch: 20 }, // Nama Pegawai
    { wch: 15 }, // Kota Asal
    { wch: 15 }, // Kota Tujuan
    { wch: 15 }, // Tanggal Berangkat
    { wch: 15 }, // Tanggal Pulang
    { wch: 12 }, // Durasi
    { wch: 12 }, // Jarak
    { wch: 20 }, // Kategori
    { wch: 18 }, // Uang Saku Harian
    { wch: 18 }, // Total Uang Saku
    { wch: 30 }, // Tujuan
    { wch: 12 }, // Status
    { wch: 20 }, // Disetujui Oleh
    { wch: 15 }, // Tanggal Dibuat
  ];
  worksheet['!cols'] = colWidths;

  XLSX.utils.book_append_sheet(workbook, worksheet, 'Perjalanan Dinas');
  XLSX.writeFile(workbook, `${filename}.xlsx`);
}

/**
 * Export cities to Excel
 */
export function exportCitiesToExcel(cities: City[], filename = 'master-kota') {
  const data = cities.map((city) => ({
    'Nama Kota': city.name,
    'Provinsi': city.province,
    'Pulau': city.island,
    'Latitude': city.latitude,
    'Longitude': city.longitude,
    'Status': city.isInternational ? 'Luar Negeri' : 'Domestik',
    'Tanggal Dibuat': formatDate(city.createdAt),
  }));

  const worksheet = XLSX.utils.json_to_sheet(data);
  const workbook = XLSX.utils.book_new();
  
  const colWidths = [
    { wch: 20 }, // Nama Kota
    { wch: 20 }, // Provinsi
    { wch: 15 }, // Pulau
    { wch: 12 }, // Latitude
    { wch: 12 }, // Longitude
    { wch: 15 }, // Status
    { wch: 15 }, // Tanggal Dibuat
  ];
  worksheet['!cols'] = colWidths;

  XLSX.utils.book_append_sheet(workbook, worksheet, 'Master Kota');
  XLSX.writeFile(workbook, `${filename}.xlsx`);
}

/**
 * Export business trips to PDF
 */
export function exportTripsToPDF(trips: BusinessTrip[], filename = 'perjalanan-dinas') {
  const doc = new jsPDF();
  
  // Title
  doc.setFontSize(16);
  doc.text('Laporan Perjalanan Dinas', 14, 20);
  
  // Date
  doc.setFontSize(10);
  doc.text(`Tanggal: ${formatDate(new Date().toISOString())}`, 14, 30);
  
  // Table
  const tableData = trips.map((trip) => [
    trip.userName,
    `${trip.originCityName} → ${trip.destinationCityName}`,
    formatDate(trip.departureDate),
    formatDate(trip.returnDate),
    trip.duration.toString(),
    `${trip.distance} km`,
    formatCurrency(trip.totalAllowance),
    trip.status,
  ]);

  doc.autoTable({
    head: [['Pegawai', 'Rute', 'Berangkat', 'Pulang', 'Durasi', 'Jarak', 'Uang Saku', 'Status']],
    body: tableData,
    startY: 40,
    styles: {
      fontSize: 8,
      cellPadding: 2,
    },
    headStyles: {
      fillColor: [59, 130, 246], // Primary blue
      textColor: 255,
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252], // Light gray
    },
  });

  doc.save(`${filename}.pdf`);
}

/**
 * Export cities to PDF
 */
export function exportCitiesToPDF(cities: City[], filename = 'master-kota') {
  const doc = new jsPDF();
  
  // Title
  doc.setFontSize(16);
  doc.text('Master Data Kota', 14, 20);
  
  // Date
  doc.setFontSize(10);
  doc.text(`Tanggal: ${formatDate(new Date().toISOString())}`, 14, 30);
  
  // Table
  const tableData = cities.map((city) => [
    city.name,
    city.province,
    city.island,
    city.latitude.toFixed(4),
    city.longitude.toFixed(4),
    city.isInternational ? 'Luar Negeri' : 'Domestik',
  ]);

  doc.autoTable({
    head: [['Kota', 'Provinsi', 'Pulau', 'Latitude', 'Longitude', 'Status']],
    body: tableData,
    startY: 40,
    styles: {
      fontSize: 8,
      cellPadding: 2,
    },
    headStyles: {
      fillColor: [59, 130, 246], // Primary blue
      textColor: 255,
    },
    alternateRowStyles: {
      fillColor: [248, 250, 252], // Light gray
    },
  });

  doc.save(`${filename}.pdf`);
}