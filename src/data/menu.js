import asamPedasTenggiri from '../assets/kampung/asam-pedas-tenggiri.jpg';
import asamPedasKembung from '../assets/kampung/asam-pedas-kembung.jpg';
import masakLemakDaging from '../assets/kampung/masak-lemak-daging-salai.jpg';
import masakLemakItik from '../assets/kampung/masak-lemak-itik-salai.jpg';
import ikanBakar from '../assets/kampung/ikan-bakar.jpg';
import rendang from '../assets/kampung/rendang-daging.jpg';
import ayamKunyit from '../assets/kampung/ayam-goreng-kunyit.jpg';
import ulam from '../assets/kampung/ulam-sambal-belacan.jpg';
import lodeh from '../assets/kampung/sayur-lodeh.jpg';
import kuih from '../assets/kampung/kuih-muih.jpg';
import heroAsamPedas from '../assets/kampung/hero-asam-pedas.jpg';
import heroMasakLemak from '../assets/kampung/hero-masak-lemak.jpg';
import heroRendang from '../assets/kampung/hero-rendang.jpg';
import heroIkanBakar from '../assets/kampung/hero-ikan-bakar.jpg';
import nasiLemak from '../assets/dishes/nasi-lemak.jpg';
import kayaToast from '../assets/dishes/kaya-toast.jpg';
import charKueyTeow from '../assets/dishes/char-kuey-teow.jpg';
import rotiCanai from '../assets/dishes/roti-canai.jpg';
import kopiO from '../assets/dishes/kopi-o.jpg';
import tehTarik from '../assets/dishes/teh-tarik.jpg';

// Gambar dalam assets/kampung dijana AI. Ganti fail dengan nama yang sama
// apabila foto sebenar dari kedai sudah ada.

export const CATEGORIES = [
  {
    id: 'berkuah',
    label: 'Lauk Berkuah',
    dishes: [
      { name: 'Asam Pedas Ikan Tenggiri', img: asamPedasTenggiri, tag: 'Pedas', note: 'Kuah merah pekat, asam jawa, daun kesum dan bendi.' },
      { name: 'Asam Pedas Ikan Kembung', img: asamPedasKembung, tag: 'Pedas', note: 'Ikan segar, bunga kantan dan cili kisar, masam yang menyengat.' },
      { name: 'Masak Lemak Daging Salai', img: masakLemakDaging, tag: 'Pedas gila', note: 'Santan, kunyit hidup, cili padi dan belimbing buluh.' },
      { name: 'Masak Lemak Itik Salai', img: masakLemakItik, tag: 'Pedas gila', note: 'Bau salai yang dalam, mangga muda, kuah lemak berkrim.' },
    ],
  },
  {
    id: 'panas',
    label: 'Bakar & Goreng',
    dishes: [
      { name: 'Ikan Bakar Daun Pisang', img: ikanBakar, note: 'Disapu rempah, dibakar, dicicah air asam.' },
      { name: 'Rendang Daging', img: rendang, note: 'Dikacau perlahan sampai kering dan berminyak.' },
      { name: 'Ayam Goreng Kunyit', img: ayamKunyit, note: 'Garing di luar, wangi kunyit hingga ke tulang.' },
    ],
  },
  {
    id: 'sayur',
    label: 'Sayur & Ulam',
    dishes: [
      { name: 'Ulam & Sambal Belacan', img: ulam, note: 'Ulam raja, pegaga, petai dan sambal tumbuk segar.' },
      { name: 'Sayur Lodeh', img: lodeh, note: 'Sayur campur dalam kuah santan yang ringan.' },
    ],
  },
  {
    id: 'sarapan',
    label: 'Sarapan',
    dishes: [
      { name: 'Nasi Lemak Kampung', img: nasiLemak, note: 'Sambal pekat, ikan bilis, telur dan timun.' },
      { name: 'Roti Bakar Kaya', img: kayaToast, note: 'Mentega dan kaya homemade, dibakar atas arang.' },
      { name: 'Roti & Kuah Kampung', img: rotiCanai, note: 'Lembut, panas, dicicah kuah sambal.' },
      { name: 'Char Kuey Teow', img: charKueyTeow, note: 'Kuali panas, wok hei, terpaling mantap.' },
    ],
  },
  {
    id: 'minum',
    label: 'Minum & Manis',
    dishes: [
      { name: 'Kopi O Kaw', img: kopiO, note: 'Ditapis dengan sarung kain sejak 1987.' },
      { name: 'Teh Tarik', img: tehTarik, note: 'Ditarik tinggi, berbuih, klasik.' },
      { name: 'Kuih-muih Petang', img: kuih, note: 'Kuih lapis, seri muka, onde-onde untuk teman kopi.' },
    ],
  },
];

// Versi lebar untuk background hero: lauk di kanan, ruang gelap di kiri untuk teks.
export const HERO_DISHES = [
  { name: 'Asam Pedas', img: heroAsamPedas },
  { name: 'Masak Lemak Cili Api', img: heroMasakLemak },
  { name: 'Rendang Daging', img: heroRendang },
  { name: 'Ikan Bakar', img: heroIkanBakar },
];
