export type Category = 'substrate' | 'package' | 'custom';

export interface Product {
  slug: string;
  category: Category;
  name: { en: string; zh: string; id: string; th: string; vi: string; fil: string };
  tagline: { en: string; zh: string; id: string; th: string; vi: string; fil: string };
  material: string;
  specs: { label: string; value: string }[];
  badge?: string;
}

export const PRODUCTS: Product[] = [
  {
    slug: 'aln-substrate',
    category: 'substrate',
    badge: 'Best seller',
    name: {
      en: 'AlN Ceramic Substrate',
      zh: '氮化铝陶瓷基板',
      id: 'Substrat AlN',
      th: 'ซับสเตรท AlN',
      vi: 'Tấm nền AlN',
      fil: 'AlN Ceramic Substrate',
    },
    tagline: {
      en: 'Low dielectric loss for high-frequency power modules',
      zh: '低介电损耗，适配高频功率模块',
      id: 'Kehilangan dielektrik rendah untuk modul daya frekuensi tinggi',
      th: 'สูญเสียไดอิเลคตริกต่ำสำหรับโมดูลกำลังความถี่สูง',
      vi: 'Hao phí điện môi thấp cho mô-đun công suất tần số cao',
      fil: 'Mababang dielectric loss para sa high-frequency power modules',
    },
    material: 'AlN · 96%',
    specs: [
      { label: 'Thermal conductivity', value: '170–230 W/m·K' },
      { label: 'Dielectric strength', value: '15 kV/mm' },
      { label: 'Thickness range', value: '0.25–1.0 mm' },
      { label: 'Surface finish', value: 'Ra ≤ 0.4 µm' },
    ],
  },
  {
    slug: 'alumina-substrate',
    category: 'substrate',
    name: {
      en: '96% Alumina Substrate',
      zh: '96% 氧化铝基板',
      id: 'Substrat Alumina 96%',
      th: 'ซับสเตรทอัลูมินา 96%',
      vi: 'Tấm nền Alumina 96%',
      fil: '96% Alumina Substrate',
    },
    tagline: {
      en: 'Proven thick-film platform for LED & hybrid circuits',
      zh: '成熟厚膜平台，适配 LED 与混合电路',
      id: 'Platform thick-film terbukti untuk LED & sirkuit hibrida',
      th: 'แพลตฟอร์ม thick-film ที่พิสูจน์แล้วสำหรับ LED & วงจรไฮบริด',
      vi: 'Nền tảng thick-film đã kiểm chứng cho LED & mạch hỗn hợp',
      fil: 'Proven thick-film platform para sa LED & hybrid circuits',
    },
    material: 'Al₂O₃ · 96%',
    specs: [
      { label: 'Thermal conductivity', value: '24 W/m·K' },
      { label: 'Dielectric strength', value: '15 kV/mm' },
      { label: 'Thickness range', value: '0.25–1.6 mm' },
      { label: 'Compliance', value: 'RoHS · REACH' },
    ],
  },
  {
    slug: 'sic-substrate',
    category: 'substrate',
    name: {
      en: 'SiC Power Substrate',
      zh: '碳化硅功率基板',
      id: 'Substrat Daya SiC',
      th: 'ซับสเตรทกำลัง SiC',
      vi: 'Tấm nền công suất SiC',
      fil: 'SiC Power Substrate',
    },
    tagline: {
      en: 'High thermal shock resistance for EV traction inverters',
      zh: '高抗热震性，适配 EV 牵引逆变器',
      id: 'Tahan guncangan panas tinggi untuk EV traction inverter',
      th: 'ความต้านทานการกระแทกความร้อนสูงสำหรับ EV traction inverter',
      vi: 'Kháng sốc nhiệt cao cho biến áp kéo EV',
      fil: 'High thermal shock resistance para sa EV traction inverters',
    },
    material: 'SiC · 99%',
    specs: [
      { label: 'Thermal conductivity', value: '270 W/m·K' },
      { label: 'CTE match to Si', value: '4.0 ppm/K' },
      { label: 'Max operating temp', value: '1,500 °C' },
      { label: 'Compliance', value: 'IATF 16949' },
    ],
  },
  {
    slug: 'mosfet-package',
    category: 'package',
    badge: 'Automotive grade',
    name: {
      en: 'TO-247 MOSFET Package',
      zh: 'TO-247 MOSFET 封装',
      id: 'Paket TO-247 MOSFET',
      th: 'บรรจุภัณฑ์ TO-247 MOSFET',
      vi: 'Bao gói TO-247 MOSFET',
      fil: 'TO-247 MOSFET Package',
    },
    tagline: {
      en: 'Silver-sintered die-attach for EV & industrial drives',
      zh: '银烧结芯片键合，适配 EV 与工业驱动',
      id: 'Die-attach perak disinter untuk EV & drive industri',
      th: 'Die-attach เงินสึนางสำหรับ EV & มอเตอร์อุตสาหกรรม',
      vi: 'Die-attach bạc sintering cho EV & động cơ industrial',
      fil: 'Silver-sintered die-attach para sa EV & industrial drives',
    },
    material: 'AlN + Cu clip',
    specs: [
      { label: 'Die-attach void rate', value: '< 1%' },
      { label: 'Thermal resistance', value: '0.35 K/W' },
      { label: 'Current rating', value: '200 A' },
      { label: 'Compliance', value: 'AEC-Q101' },
    ],
  },
  {
    slug: 'igbt-modules',
    category: 'package',
    name: {
      en: 'Press-pack IGBT Module',
      zh: '压接 IGBT 模块',
      id: 'Modul IGBT press-pack',
      th: 'โมดูล IGBT press-pack',
      vi: 'Mô-đun IGBT press-pack',
      fil: 'Press-pack IGBT Module',
    },
    tagline: {
      en: 'Double-side cooled packages for rail & grid applications',
      zh: '双面散热封装，适配轨道与电网应用',
      id: 'Paket pendinginan dua sisi untuk aplikasi rel & grid',
      th: 'บรรจุภัณฑ์ระบายความร้อนสองด้านสำหรับระบบรางและกริด',
      vi: 'Bao gói làm mát hai mặt cho ứng dụng đường sắt & lưới điện',
      fil: 'Double-side cooled packages para sa rail & grid applications',
    },
    material: 'AlN + Mo',
    specs: [
      { label: 'Voltage class', value: '3.3–6.5 kV' },
      { label: 'Current rating', value: '1,500 A' },
      { label: 'Thermal resistance', value: '0.12 K/W' },
      { label: 'Compliance', value: 'IEC 60749' },
    ],
  },
  {
    slug: 'custom-solution',
    category: 'custom',
    badge: 'Engineering support',
    name: {
      en: 'Custom Ceramic Solution',
      zh: '定制陶瓷方案',
      id: 'Solusi Keramik Kustom',
      th: 'โซลูชันเซรามิกแบบกำหนดเอง',
      vi: 'Giải pháp gốm sứ tùy chỉnh',
      fil: 'Custom Ceramic Solution',
    },
    tagline: {
      en: 'Co-design from prototype to mass production',
      zh: '从原型到量产的协同设计',
      id: 'Co-design dari prototipe ke produksi massal',
      th: 'Co-design ตั้งแต่ต้นแบบสู่การผลิตจำนวนมาก',
      vi: 'Co-design từ bản mẫu tới sản xuất hàng loạt',
      fil: 'Co-design mula prototype hanggang mass production',
    },
    material: 'AlN / Al₂O₃ / ZTA',
    specs: [
      { label: 'Lead time', value: '8–12 weeks' },
      { label: 'Prototype samples', value: 'Free' },
      { label: 'Design support', value: 'FEA · DFM review' },
      { label: 'Certifications', value: 'ISO 9001 · IATF 16949' },
    ],
  },
];

export const CATEGORY_SLUGS: Record<Category, string> = {
  substrate: 'ceramic-substrates',
  package: 'power-packages',
  custom: 'custom-solutions',
};
