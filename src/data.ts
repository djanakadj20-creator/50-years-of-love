import { Wish } from './types';

export const EVENT_DETAILS = {
  couple: {
    husband: 'Djanaka A.D.',
    wife: 'Ernarytha',
    anniversaryYears: 50,
    startDate: '1976-08-08',
    targetDate: '2026-08-08T10:00:00+07:00', // Bandung time (GMT+7)
  },
  ceremony: {
    day: 'Saturday',
    date: '8 August 2026',
    time: '10.00 AM - Until End',
    venue: 'Gedung Harmoni Abadi',
    address: 'Jl. Bahagia No. 50, Bandung',
    mapsIframeUrl: 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126748.56347862214!2d107.57311641525042!3d-6.903444341615598!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e6398252477f%3A0x146a1f9a0e3d3112!2sBandung%2C%20Bandung%20City%2C%20West%20Java!5e0!3m2!1sen!2sid!4v1700000000000!5m2!1sen!2sid',
    mapsUrl: 'https://maps.google.com/?q=Bandung+West+Java',
    whatsappNumber: '6281234567890', // Default mockup WhatsApp number
  }
};

export const INITIAL_WISHES: Wish[] = [
  {
    id: 'wish-1',
    name: 'Keluarga Besar Sasmitawidjaja',
    relation: 'Keluarga',
    message: 'Selamat ulang tahun pernikahan yang ke-50 (Pernikahan Emas) untuk Bapak Djanaka dan Ibu Ernarytha. Semoga senantiasa diberikan kesehatan, kebahagiaan, dan kasih sayang yang tiada tara. Perjalanan cinta kalian berdua adalah inspirasi terbesar bagi seluruh anak, cucu, dan cicit.',
    timestamp: '11 July 2026, 14:32',
    likes: 24,
  },
  {
    id: 'wish-2',
    name: 'H. Dadang & Ibu Hani',
    relation: 'Sahabat Karib',
    message: 'Wilujeng tepang taun pernikahan anu ka-50 kanggé Kang Djanaka sareng Ceu Erna. Mugia barokah, langgeng, sareng sehat salawasna dina lindungan Allah SWT. sono pisan hoyong tepang dina dinten istimewa ieu.',
    timestamp: '11 July 2026, 11:15',
    likes: 18,
  },
  {
    id: 'wish-3',
    name: 'Siti Rahmasari',
    relation: 'Tetangga',
    message: 'Kisah cinta Bapak Djanaka dan Ibu Ernarytha adalah teladan nyata bagi kami yang muda-muda ini tentang arti kesetiaan dan saling melengkapi. Selamat menyambut Golden Anniversary! Semoga lancar acaranya nanti di Bandung.',
    timestamp: '10 July 2026, 09:40',
    likes: 12,
  },
  {
    id: 'wish-4',
    name: 'Prof. Bambang Prasetyo',
    relation: 'Rekan Kerja',
    message: 'Congratulation on your Golden Wedding Anniversary! 50 years of mutual respect, love, and partnership is a magnificent milestone. Wishing you continued joy and health on this wonderful day.',
    timestamp: '09 July 2026, 18:22',
    likes: 15,
  }
];
