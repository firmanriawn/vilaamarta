import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { CheckCircle2, Copy, MessageCircle } from 'lucide-react';

export const Payment = () => {
  const navigate = useNavigate();

  return (
    <div className="pt-32 pb-16 min-h-screen flex items-center justify-center px-4">
      <Card className="max-w-md w-full p-8 text-center">
        <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
          <CheckCircle2 className="w-8 h-8 text-green-600" />
        </div>
        
        <h1 className="font-heading text-2xl font-bold mb-2">Pesanan Dikonfirmasi!</h1>
        <p className="text-[var(--color-text-muted)] mb-8">Reservasi Anda untuk Villa Amarta telah berhasil dibuat.</p>

        <div className="bg-[var(--color-background)] p-4 rounded-lg mb-8 text-left border border-[var(--color-secondary)]">
          <p className="text-sm text-gray-500 mb-1">ID Pesanan</p>
          <div className="flex justify-between items-center mb-4">
            <p className="font-mono font-medium">#VL-847291</p>
            <button className="text-[var(--color-primary)] hover:opacity-80"><Copy className="w-4 h-4" /></button>
          </div>
          <p className="text-sm text-gray-500 mb-1">Total Pembayaran</p>
          <p className="font-bold text-xl">Rp 7.900.000</p>
        </div>

        <div className="space-y-4">
          <Button className="w-full flex items-center justify-center gap-2" variant="outline" onClick={() => window.open('https://wa.me/1234567890', '_blank')}>
            <MessageCircle className="w-5 h-5" />
            Hubungi via WhatsApp
          </Button>
          <Button className="w-full" onClick={() => navigate('/history')}>
            Lihat Riwayat Pesanan
          </Button>
        </div>
      </Card>
    </div>
  );
};
