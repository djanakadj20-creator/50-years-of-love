import React, { useState } from 'react';
import { 
  ArrowLeft, Search, Eye, EyeOff, Trash2, 
  Users, CheckCircle2, XCircle, Shield, 
  RefreshCw, Check, X, Sparkles, MessageSquare 
} from 'lucide-react';
import { Wish } from '../types';

interface AdminDashboardProps {
  wishes: Wish[];
  onToggleVisibility: (id: string) => void;
  onDeleteWish: (id: string) => void;
  onResetWishes?: () => void;
  onClose: () => void;
}

export default function AdminDashboard({ 
  wishes, 
  onToggleVisibility, 
  onDeleteWish, 
  onResetWishes,
  onClose 
}: AdminDashboardProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'attending' | 'not_attending' | 'hidden'>('all');
  const [confirmDeleteId, setConfirmDeleteId] = useState<string | null>(null);

  // Statistics calculation
  const totalResponses = wishes.length;
  
  const attendingWishes = wishes.filter(w => w.attendance === 'attending');
  const totalAttendingGuests = attendingWishes.reduce((sum, w) => {
    return sum + (w.guestsCount || 1);
  }, 0);

  const totalNotAttending = wishes.filter(w => w.attendance === 'not_attending').length;
  const totalHidden = wishes.filter(w => w.hidden).length;

  // Filtered wishes
  const filteredWishes = wishes.filter(wish => {
    const matchesSearch = wish.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          wish.message.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          wish.relation.toLowerCase().includes(searchTerm.toLowerCase());
    
    if (!matchesSearch) return false;

    if (statusFilter === 'all') return true;
    if (statusFilter === 'attending') return wish.attendance === 'attending';
    if (statusFilter === 'not_attending') return wish.attendance === 'not_attending';
    if (statusFilter === 'hidden') return !!wish.hidden;
    
    return true;
  });

  const handleResetClick = () => {
    if (onResetWishes && window.confirm('Apakah Anda yakin ingin menyetel ulang semua data ucapan & RSVP ke contoh bawaan?')) {
      onResetWishes();
    }
  };

  const executeDelete = (id: string) => {
    onDeleteWish(id);
    setConfirmDeleteId(null);
  };

  return (
    <div className="min-h-screen bg-[#fffcf9] text-[#211a12] font-sans">
      {/* Top Header */}
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#faebde] px-6 py-4 shadow-sm">
        <div className="max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={onClose}
              className="p-2.5 hover:bg-[#fff8f4] text-[#855300] rounded-full transition-all cursor-pointer border border-transparent hover:border-[#faebde]"
              title="Kembali ke Undangan"
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div>
              <h1 className="font-serif text-xl md:text-2xl font-bold text-[#855300] flex items-center gap-2">
                <Shield className="w-5 h-5" />
                Panel Admin RSVP
              </h1>
              <p className="text-[11px] text-[#524435]/60 font-medium">
                Kelola Daftar Kehadiran & Moderasi Ucapan Doa Restu
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {onResetWishes && (
              <button
                onClick={handleResetClick}
                className="text-xs text-red-600 hover:bg-red-50 border border-red-200/50 hover:border-red-200 px-3 py-1.5 rounded-xl transition-all font-semibold flex items-center gap-1 cursor-pointer"
                title="Reset ke Data Bawaan"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Setel Ulang Data</span>
              </button>
            )}
            <button
              onClick={onClose}
              className="bg-[#855300] hover:bg-[#6e4400] text-white text-xs font-bold px-4 py-2 rounded-xl transition-all shadow-sm cursor-pointer"
            >
              Kembali ke Undangan
            </button>
          </div>
        </div>
      </header>

      {/* Main Content Dashboard */}
      <main className="max-w-6xl mx-auto px-6 py-8">
        
        {/* RSVP Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {/* Card 1: Total Respon */}
          <div className="bg-white border border-[#faebde] rounded-2xl p-5 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-amber-50 text-[#855300] rounded-xl">
              <MessageSquare className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#524435]/60 uppercase tracking-wider">Total Respon</p>
              <h3 className="text-2xl font-bold text-[#855300] mt-0.5">{totalResponses}</h3>
              <p className="text-[11px] text-gray-400 mt-0.5">formulir masuk</p>
            </div>
          </div>

          {/* Card 2: Hadir Headcount */}
          <div className="bg-white border border-[#faebde] rounded-2xl p-5 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-green-50 text-green-600 rounded-xl">
              <Users className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#524435]/60 uppercase tracking-wider">Total Pax Hadir</p>
              <h3 className="text-2xl font-bold text-green-700 mt-0.5">{totalAttendingGuests}</h3>
              <p className="text-[11px] text-green-600/80 mt-0.5">pax konfirmasi hadir</p>
            </div>
          </div>

          {/* Card 3: Berhalangan */}
          <div className="bg-white border border-[#faebde] rounded-2xl p-5 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-gray-50 text-gray-500 rounded-xl">
              <XCircle className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#524435]/60 uppercase tracking-wider">Berhalangan</p>
              <h3 className="text-2xl font-bold text-gray-700 mt-0.5">{totalNotAttending}</h3>
              <p className="text-[11px] text-gray-500/80 mt-0.5">tamu berhalangan</p>
            </div>
          </div>

          {/* Card 4: Disembunyikan */}
          <div className="bg-white border border-[#faebde] rounded-2xl p-5 shadow-sm flex items-center gap-4">
            <div className="p-3 bg-red-50 text-red-500 rounded-xl">
              <EyeOff className="w-6 h-6" />
            </div>
            <div>
              <p className="text-xs font-medium text-[#524435]/60 uppercase tracking-wider">Disembunyikan</p>
              <h3 className="text-2xl font-bold text-red-700 mt-0.5">{totalHidden}</h3>
              <p className="text-[11px] text-red-500/80 mt-0.5">disaring dari undangan</p>
            </div>
          </div>
        </div>

        {/* Filter & Search Bar Area */}
        <div className="bg-white border border-[#faebde] rounded-2xl p-4 mb-6 shadow-sm flex flex-col md:flex-row items-center justify-between gap-4">
          
          {/* Status Tabs */}
          <div className="flex flex-wrap gap-1 w-full md:w-auto bg-[#fffcf9] p-1 rounded-xl border border-[#faebde]/55">
            <button
              onClick={() => setStatusFilter('all')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                statusFilter === 'all'
                  ? 'bg-[#855300] text-white shadow-sm'
                  : 'text-[#524435]/70 hover:text-[#855300] hover:bg-[#faebde]/30'
              }`}
            >
              Semua ({totalResponses})
            </button>
            <button
              onClick={() => setStatusFilter('attending')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                statusFilter === 'attending'
                  ? 'bg-green-600 text-white shadow-sm'
                  : 'text-[#524435]/70 hover:text-green-600 hover:bg-green-50'
              }`}
            >
              Hadir ({attendingWishes.length})
            </button>
            <button
              onClick={() => setStatusFilter('not_attending')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                statusFilter === 'not_attending'
                  ? 'bg-gray-600 text-white shadow-sm'
                  : 'text-[#524435]/70 hover:text-gray-600 hover:bg-gray-50'
              }`}
            >
              Absen ({totalNotAttending})
            </button>
            <button
              onClick={() => setStatusFilter('hidden')}
              className={`px-3 py-1.5 text-xs font-bold rounded-lg transition-all cursor-pointer ${
                statusFilter === 'hidden'
                  ? 'bg-red-600 text-white shadow-sm'
                  : 'text-[#524435]/70 hover:text-red-600 hover:bg-red-50'
              }`}
            >
              Disembunyikan ({totalHidden})
            </button>
          </div>

          {/* Search box */}
          <div className="relative w-full md:w-72">
            <span className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none text-gray-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              placeholder="Cari nama atau ucapan..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full bg-[#fffcf9] border border-[#d8c3ae] focus:border-[#855300] focus:ring-1 focus:ring-[#855300] rounded-xl pl-10 pr-4 py-2 text-xs text-[#211a12] outline-none transition-all"
            />
          </div>
        </div>

        {/* RSVP Wishes Interactive Table / List */}
        <div className="space-y-4">
          {filteredWishes.length === 0 ? (
            <div className="bg-white border border-[#faebde] rounded-2xl py-16 text-center text-gray-400 text-sm italic">
              Tidak ada data RSVP yang sesuai dengan kriteria pencarian Anda.
            </div>
          ) : (
            filteredWishes.map((wish) => (
              <div 
                key={wish.id}
                className={`bg-white border rounded-2xl p-6 shadow-sm transition-all relative ${
                  wish.hidden ? 'border-red-100 bg-red-50/5' : 'border-[#faebde] hover:border-[#855300]/30'
                }`}
              >
                {/* Item header */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-4">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h4 className="font-serif font-bold text-[#855300] text-lg">
                        {wish.name}
                      </h4>
                      <span className="bg-[#855300]/10 text-[#855300] text-[10px] font-bold px-2 py-0.5 rounded-full uppercase tracking-wider">
                        {wish.relation}
                      </span>
                      {wish.hidden && (
                        <span className="bg-red-100 text-red-700 border border-red-200/40 text-[10px] px-2 py-0.5 rounded-full font-bold uppercase tracking-wider flex items-center gap-1">
                          <EyeOff className="w-3 h-3" />
                          Disembunyikan
                        </span>
                      )}
                    </div>
                    
                    <p className="text-[11px] text-gray-400 mt-1 font-mono">
                      Dikirim pada: {new Date(wish.timestamp).toLocaleString('id-ID', {
                        day: 'numeric',
                        month: 'long',
                        year: 'numeric',
                        hour: '2-digit',
                        minute: '2-digit'
                      })} WIB
                    </p>
                  </div>

                  {/* Attendance Badge & Guest counts */}
                  <div className="flex flex-wrap items-center gap-2">
                    {wish.attendance === 'attending' ? (
                      <span className="bg-green-50 text-green-700 border border-green-200 text-xs px-3 py-1 rounded-full font-bold flex items-center gap-1.5">
                        <CheckCircle2 className="w-4 h-4 text-green-600" />
                        Hadir ({wish.guestsCount || 1} Pax)
                      </span>
                    ) : (
                      <span className="bg-gray-50 text-gray-500 border border-gray-200 text-xs px-3 py-1 rounded-full font-bold flex items-center gap-1.5">
                        <XCircle className="w-4 h-4 text-gray-400" />
                        Berhalangan
                      </span>
                    )}
                  </div>
                </div>

                {/* Blessing message text box */}
                <div className="bg-[#fffdfb] border border-[#faebde]/50 rounded-xl p-4 mb-4 text-[#524435] text-sm italic leading-relaxed">
                  "{wish.message}"
                </div>

                {/* Interactive Moderation Actions row */}
                <div className="flex flex-wrap items-center justify-between gap-4 pt-3 border-t border-[#faebde]/30">
                  <div className="text-xs text-gray-400">
                    ID Respon: <span className="font-mono bg-gray-100 px-1.5 py-0.5 rounded text-[10px]">{wish.id}</span>
                  </div>

                  {/* Action Button Controls */}
                  <div className="flex items-center gap-2">
                    {/* Toggle show/hide visibility on public invitation wall */}
                    <button
                      onClick={() => onToggleVisibility(wish.id)}
                      className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 border ${
                        wish.hidden
                          ? 'bg-amber-50 border-amber-200 text-amber-700 hover:bg-amber-100'
                          : 'bg-gray-50 border-gray-200 text-gray-600 hover:bg-gray-100'
                      }`}
                      title={wish.hidden ? 'Tampilkan ke daftar publik' : 'Sembunyikan dari daftar publik'}
                    >
                      {wish.hidden ? (
                        <>
                          <Eye className="w-4 h-4" />
                          <span>Tampilkan Ucapan</span>
                        </>
                      ) : (
                        <>
                          <EyeOff className="w-4 h-4" />
                          <span>Sembunyikan Ucapan</span>
                        </>
                      )}
                    </button>

                    {/* Inline Delete Confirmation to bypass sandbox window.confirm locks */}
                    {confirmDeleteId === wish.id ? (
                      <div className="flex items-center gap-1.5 bg-red-50 border border-red-200 p-1 rounded-xl animate-fade-in">
                        <span className="text-[11px] font-bold text-red-700 px-2">Yakin hapus?</span>
                        <button
                          onClick={() => executeDelete(wish.id)}
                          className="px-2.5 py-1 bg-red-600 hover:bg-red-700 text-white rounded-lg text-xs font-bold transition-all cursor-pointer"
                        >
                          Ya, Hapus
                        </button>
                        <button
                          onClick={() => setConfirmDeleteId(null)}
                          className="p-1 text-gray-500 hover:text-gray-700 transition-all cursor-pointer"
                          title="Batal"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <button
                        onClick={() => setConfirmDeleteId(wish.id)}
                        className="px-3 py-1.5 bg-red-50 hover:bg-red-100 border border-red-200 text-red-600 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5"
                        title="Hapus permanen dari sistem"
                      >
                        <Trash2 className="w-4 h-4" />
                        <span>Hapus</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </main>
    </div>
  );
}
