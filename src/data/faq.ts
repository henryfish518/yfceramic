// FAQ 问答数据：六大主题对应采集方案 analyze_qa.py 的主题聚类。
// 后续可用 data/topics/top50.csv 的采集结果替换/扩充 items。
export type Lang = 'en' | 'zh' | 'id' | 'th' | 'vi' | 'fil';

export interface FaqItem {
  q: Record<Lang, string>;
  a: Record<Lang, string>;
}

export interface FaqTopic {
  slug: string;
  label: Record<Lang, string>;
  items: FaqItem[];
}

export const FAQ_TOPICS: FaqTopic[] = [
  {
    slug: 'thermal',
    label: {
      en: 'Thermal Performance', zh: '热性能', id: 'Performa Termal', th: 'ประสิทธิภาพความร้อน', vi: 'Hiệu suất nhiệt', fil: 'Thermal Performance',
    },
    items: [
      {
        q: {
          en: 'What temperature can your ceramic substrates handle continuously?',
          zh: '你们的陶瓷基板能长期承受多高的工作温度？',
          id: 'Suhu kerja berkelanjutan apa yang bisa ditahan substrat keramik Anda?',
          th: 'ซับสเตรทเซรามิกของคุณทนต่อสภาวะที่อุณหภูมิทำงานสูงได้ต่อเนื่องเท่าใด?',
          vi: 'Substrat gốm sứ của bạn chịu đựng nhiệt độ làm việc liên tục ở mức nào?',
          fil: 'Anong temperatura ng pagtatrabaho ang matitiyag ng mga ceramic substrate ninyo nang tuloy-tuloy?',
        },
        a: {
          en: 'Our alumina substrates operate continuously up to 500 °C, and AlN up to 650 °C. For short-term peaks we recommend derating by 15–20% to protect solder joints and metallization.',
          zh: '氧化铝基板长期工作温度可达 500 °C，氮化铝可达 650 °C。短时峰值工况建议按 15–20% 降额使用，以保护焊点与金属化层。',
          id: 'Substrat alumina kami beroperasi terus menerus hingga 500 °C, dan AlN hingga 650 °C. Untuk puncak jangka pendek kami menyarankan derating 15–20% untuk melindungi solder joint dan metalisasi.',
          th: 'ซับสเตรทอัลูมินาของเราทำงานต่อเนื่องได้ถึง 500 °C และ AlN ถึง 650 °C สำหรับช่วงสูงสุดระยะสั้น เราแนะนำให้ derating 15–20% เพื่อปกป้อง solder joint และเมทัลไลเซชัน',
          vi: 'Tấm nền alumina của chúng tôi vận hành liên tục đến 500 °C, AlN đến 650 °C. Với đỉnh ngắn hạn, chúng tôi khuyên giảm 15–20% để bảo vệ nút solder và kim loại hóa.',
          fil: 'Ang aming mga alumina substrate ay nagtatrabaho nang tuloy-tuloy hanggang 500 °C, at AlN hanggang 650 °C. Para sa maikling peak ay inirerekomenda namin ang 15–20% derating para protektahan ang mga solder joint at metallization.',
        },
      },
      {
        q: {
          en: 'How do I choose between alumina, AlN and LTCC for thermal management?',
          zh: '在热管理场景下，如何在氧化铝、氮化铝和 LTCC 之间做选择？',
          id: 'Bagaimana memilih antara alumina, AlN, dan LTCC untuk manajemen panas?',
          th: 'จะเลือกระหว่าง alumina, AlN และ LTCC สำหรับการจัดการความร้อนอย่างไร?',
          vi: 'Làm thế nào để chọn giữa alumina, AlN và LTCC cho quản lý nhiệt?',
          fil: 'Paano pumili sa pagitan ng alumina, AlN at LTCC para sa thermal management?',
        },
        a: {
          en: 'Match conductivity to your heat flux: 96% alumina (24 W/m·K) suits standard LED and hybrid circuits; AlN (170–230 W/m·K) is the go-to for power modules and high-flux LED boards; LTCC trades conductivity for multilayer integration and hermetic packaging.',
          zh: '按热流密度匹配导热系数：96% 氧化铝（24 W/m·K）适配标准 LED 与混合电路；氮化铝（170–230 W/m·K）是功率模块与高流密度 LED 板的首选；LTCC 以牺牲部分导热换取多层集成与气密封装。',
          id: 'Cocokkan konduktivitas dengan fluks panas Anda: alumina 96% (24 W/m·K) sesuai untuk LED & sirkuit hibrida standar; AlN (170–230 W/m·K) pilihan utama untuk modul daya dan papan LED fluks tinggi; LTCC menukar konduktivitas dengan integrasi multilayer dan kemasan hermetik.',
          th: 'จับคู่ความนำความร้อนกับฟลักซ์ความร้อนของคุณ: alumina 96% (24 W/m·K) เหมาะสำหรับ LED & วงจรไฮบริดมาตรฐาน; AlN (170–230 W/m·K) คือตัวเลือกหลักสำหรับโมดูลกำลังและบอร์ด LED ฟลักซ์สูง; LTCC แลก konduktivitas เพื่อการรวม multilayer และบรรจุภัณฑ์ hermetic',
          vi: 'Khớp độ dẫn nhiệt với mật độ dòng nhiệt: alumina 96% (24 W/m·K) phù hợp mạch LED & hỗn hợp tiêu chuẩn; AlN (170–230 W/m·K) là lựa chọn chính cho mô-đun công suất và bảng LED mật độ cao; LTCC trao đổi nhiệt dẫn để tích hợp lớp lẻ và bao bì kín hơi.',
          fil: 'Magkasanib ang conductivity sa heat flux ng inyong proyek: 96% alumina (24 W/m·K) angkop sa standard LED & hybrid circuits; AlN (170–230 W/m·K) ang pangunahing pili para sa power modules at high-flux LED boards; LTCC ay nag-trade conductivity para sa multilayer integration at hermetic packaging.',
        },
      },
    ],
  },
  {
    slug: 'precision',
    label: {
      en: 'Dimensional Precision', zh: '尺寸精度', id: 'Presisi Dimensi', th: 'ความแม่นยำของมิติ', vi: 'Chính xác kích thước', fil: 'Dimensional Precision',
    },
    items: [
      {
        q: {
          en: 'What dimensional tolerances can you hold on ceramic substrates?',
          zh: '陶瓷基板的尺寸公差能做到多少？',
          id: 'Toleransi dimensi apa yang bisa dipertahankan pada substrat keramik?',
          th: 'สามารถควบคุมความคลาดเคลืองของมิติได้เท่าใดบนซับสเตรทเซรามิก?',
          vi: 'Kinh độ cho độ chính xác kích thước nào trên tấm nền gốm sứ?',
          fil: 'Anong dimensional tolerances ang naipapanatili sa mga ceramic substrate?',
        },
        a: {
          en: 'Standard sintered parts hold ±0.1 mm on outline dimensions; laser-cut finished parts reach ±0.05 mm. Flatness stays under 0.2% for 100 mm parts. Tighter specs are quoted per drawing — send us your print and we will confirm feasibility within 48 hours.',
          zh: '常规烧结件外形尺寸公差 ±0.1 mm，激光切割精加工件可达 ±0.05 mm；100 mm 件平面度优于 0.2%。更紧公差可按图纸报价——把图纸发给我们，48 小时内确认可行性。',
          id: 'Bagian disinter standar mempertahankan ±0.1 mm pada dimensi outline; bagian selesai laser cut mencapai ±0.05 mm. Kekeratan tetap di bawah 0.2% untuk bagian 100 mm. Spesifikasi lebih ketat kami kutip per gambar — kirim print Anda dan kami konfirmasi kelayakan dalam 48 jam.',
          th: 'ชิ้นส่วนสึนางมาตรฐานควบคุม ±0.1 mm บนมิติ outline; ชิ้นส่วนเสร็จจากเลเซอร์คัตทำได้ ±0.05 mm ความแบนราบต่ำกว่า 0.2% สำหรับชิ้น 100 mm สเปคที่กระชับกว่านี้พิจารณาตามแบบ — ส่ง print ของคุณมา เรายืนยันความเป็นไปได้ภายใน 48 ชั่วโมง',
          vi: 'Chi tiết nung tiêu chuẩn giữ ±0.1 mm trên kích thước bao quát; chi tiết laser cắt hoàn thiện đạt ±0.05 mm. Sự phẳng dưới 0.2% cho chi tiết 100 mm. Các thông số chặt hơn được báo giá theo bản vẽ — gửi bản in của bạn, chúng tôi xác nhận khả thi trong 48 giờ.',
          fil: 'Ang karaniwang sintered parts ay napanatili ang ±0.1 mm sa outline dimensions; ang laser-cut finished parts ayabot ng ±0.05 mm. Ang flatness ay nasa ilalim ng 0.2% para sa 100 mm parts. Ang mas mahigpit na specs ay sinusunod namin ayon sa drawing — ipadala ang print ninyo at kokohninamin ang feasibility sa loob ng 48 oras.',
        },
      },
    ],
  },
  {
    slug: 'custom',
    label: {
      en: 'Customization & Sampling', zh: '定制与打样', id: 'Kustomisasi & Sampel', th: 'การกำหนดเอง & ตัวอย่าง', vi: 'Tùy chỉnh & Mẫu', fil: 'Customization & Sampling',
    },
    items: [
      {
        q: {
          en: 'What is your minimum order quantity for custom ceramic parts?',
          zh: '定制陶瓷件的最小起订量（MOQ）是多少？',
          id: 'Berapa MOQ minimum untuk bagian keramik kustom?',
          th: 'MOQ ขั้นต่ำสำหรับชิ้นส่วนเซรามิกแบบกำหนดเองคือเท่าใด?',
          vi: 'Số lượng đặt tối thiểu (MOQ) cho chi tiết gốm sứ tùy chỉnh là bao nhiêu?',
          fil: 'Ano ang minimum order quantity (MOQ) para sa custom ceramic parts?',
        },
        a: {
          en: 'Standard catalog parts start at 100 pcs; custom geometries start at 500 pcs per design. Prototype quantities below that are quoted separately — we usually run 5–20 pcs for engineering validation, with tooling amortized into the first production batch.',
          zh: '标准目录件 100 件起订；定制几何结构按图纸 500 件起订。更小量的原型需求单独报价——工程验证通常打 5–20 件，模具费摊入首批量产。',
          id: 'Bagian katalog standar mulai 100 pcs; geometri kustom mulai 500 pcs per desain. Kuantitas prototipe di bawah itu dikutip terpisah — kami biasanya menjalankan 5–20 pcs untuk validasi teknik, dengan tooling diamortisasi ke batch produksi pertama.',
          th: 'ชิ้นส่วนแคตตาล็อกมาตรฐานเริ่มต้นที่ 100 pcs; เรขากำหนดเองเริ่มต้นที่ 500 pcs ต่อดีไซน์ ปริมาณต้นแบบต่ำกว่านี้ราคาแยกต่างหน้า — เรามักทดสอบ 5–20 pcs สำหรับการยืนยันทางวิศวกรรม โดยค่า tooling จะกระจายไปยังชุดผลิตแรก',
          vi: 'Chi tiết danh mục tiêu chuẩn bắt đầu từ 100 pcs; hình dạng tùy chỉnh bắt đầu từ 500 pcs mỗi thiết kế. Số lượng bản mẫu thấp hơn được báo giá riêng — thường chạy 5–20 pcs để kiểm chứng kỹ thuật, chi phí khuôn dập vào lô sản xuất đầu tiên.',
          fil: 'Ang standard catalog parts ay nagsisimula sa 100 pcs; ang custom geometries ay nagsisimula sa 500 pcs bawat disenyo. Ang prototype quantities sa ilalim nito ay sinusunod nang hiwalay — karaniwan naming i-run ang 5–20 pcs para sa engineering validation, na-amortize ang tooling sa unang production batch.',
        },
      },
      {
        q: {
          en: 'Do you offer free samples, and how fast can I get a prototype?',
          zh: '你们提供免费样品吗？原型件多久能到手？',
          id: 'Apakah Anda menawarkan sampel gratis, dan seberapa cepat saya bisa dapatkan prototipe?',
          th: 'คุณเสนอตัวอย่างฟรีหรือไม่ และฉันจะได้รับต้นแบบเร็วแค่ไหน?',
          vi: 'Bạn có cung cấp mẫu miễn phí không, và lấy bản mẫu nhanh đến mức nào?',
          fil: 'Nag-aalok kayo ng libreng samples, at gaano kabilis ang makakakuha ng prototype?',
        },
        a: {
          en: 'Qualified projects get free samples — send your drawing via the RFQ form and our engineers reply within 24 hours. Standard prototype lead time is 2–3 weeks; existing material platforms can ship in 10 working days.',
          zh: '合格项目享免费样品——通过询价表提交图纸，工程师 24 小时内回复。标准打样周期 2–3 周；现有材料平台最快 10 个工作日发货。',
          id: 'Proyek yang memenuhi syarat mendapatkan sampel gratis — kirim gambar Anda melalui formulir RFQ dan insinyur kami membalas dalam 24 jam. Lead time prototipe standar 2–3 minggu; platform material yang sudah ada dapat dikirim dalam 10 hari kerja.',
          th: 'โครงการที่ผ่านเกณฑ์ได้รับตัวอย่างฟรี — ส่งแบบของคุณผ่านแบบฟอร์ม RFQ และวิศวกรของเราตอบกลับภายใน 24 ชั่วโมง ระยะเวลาต้นแบบมาตรฐาน 2–3 สัปดาห์ แพลตฟอร์มวัสดุที่มีอยู่สามารถจัดส่งได้ภายใน 10 วันทำงาน',
          vi: 'Dự án đủ điều kiện được mẫu miễn phí — gửi bản vẽ qua biểu mẫu RFQ, kỹ sư của chúng tôi trả lời trong 24 giờ. Thời gian mẫu tiêu chuẩn 2–3 tuần; nền tảng vật liệu hiện có có thể giao trong 10 ngày làm việc.',
          fil: 'Ang qualified projects ay nakakatang ng libreng samples — ipadala ang drawing ninyo sa RFQ form at sasagutin ng aming mga engineer sa loob ng 24 oras. Ang standard prototype lead time ay 2–3 linggo; ang existing material platforms ay maaaring ship sa 10 working days.',
        },
      },
    ],
  },
  {
    slug: 'delivery',
    label: {
      en: 'Lead Time & Supply', zh: '交期与供货', id: 'Lead Time & Pasokan', th: 'ระยะเวลาจัดส่ง & การจัดหา', vi: 'Thời gian giao & Cung ứng', fil: 'Lead Time & Supply',
    },
    items: [
      {
        q: {
          en: 'What are typical lead times for stock items vs. custom production?',
          zh: '现货与标准定制生产的典型交期分别是多少？',
          id: 'Berapa lead time tipikal untuk item stok vs produksi kustom?',
          th: 'ระยะเวลาจัดส่งมาตรฐานสำหรับสินค้าสต็อกเทียบกับการผลิตแบบกำหนดเองคือเท่าใด?',
          vi: 'Thời gian giao điển hình cho hàng tồn kho so với sản xuất tùy chỉnh là gì?',
          fil: 'Ano ang typical lead times para sa stock items vs custom production?',
        },
        a: {
          en: 'Stock items ship in 3–5 days; standard custom production runs 4–6 weeks from drawing approval, including tooling. For urgent programs we offer expedited sintering slots with a 20% rush premium.',
          zh: '现货件 3–5 天发货；标准定制生产自图纸确认起 4–6 周（含开模）。紧急项目可加急烧结档期，加急费为 20%。',
          id: 'Item stok dikirim dalam 3–5 hari; produksi kustom standar 4–6 minggu sejak persetujuan gambar, termasuk tooling. Untuk program mendesak kami menawarkan slot sintering dipercepat dengan premi rush 20%.',
          th: 'สินค้าสต็อกจัดส่งภายใน 3–5 วัน; การผลิตแบบกำหนดเองมาตรฐาน 4–6 สัปดาห์นับจากอนุมัติแบบ รวม tooling สำหรับโครงการเร่งด่วน เราเสนอช่อง sintering เร่งด่วนพร้อมส่วนเพิ่ม rush 20%',
          vi: 'Hàng tồn kho giao trong 3–5 ngày; sản xuất tùy chỉnh tiêu chuẩn 4–6 tuần kể từ phê duyệt bản vẽ, bao gồm khuôn. Cho chương trình khẩn cấp, chúng tôi cung cấp slot sintering khẩn cấp với mức phí rush 20%.',
          fil: 'Ang stock items ay na-shipped sa loob ng 3–5 araw; ang standard custom production ay 4–6 linggo mula sa pag-aprubba ng drawing, kabilang ang tooling. Para sa urgent programs, nag-aalok kami ng expedited sintering slots na may 20% rush premium.',
        },
      },
    ],
  },
  {
    slug: 'soldering',
    label: {
      en: 'Soldering & Metallization', zh: '焊接与金属化', id: 'Solder & Metalisasi', th: 'การเชื่อม & เมทัลไลเซชัน', vi: 'Soldering & kim loại hóa', fil: 'Soldering & Metallization',
    },
    items: [
      {
        q: {
          en: 'Which solder processes are compatible with your ceramic metallization?',
          zh: '你们的陶瓷金属化面兼容哪些焊接工艺？',
          id: 'Proses solder apa yang kompatibel dengan metalisasi keramik Anda?',
          th: 'กระบวนการเชื่อมแบบใดที่เข้ากันได้กับเมทัลไลเซชันเซรามิกของคุณ?',
          vi: 'Quá trình soldering nào tương thích với kim loại hóa gốm sứ của bạn?',
          fil: 'Ano ang mga solder process na compatible sa metallization ng inyong ceramic?',
        },
        a: {
          en: 'Our Au/Ni and Ag metallization supports eutectic die-attach, reflow and selective soldering up to 350 °C. For harsh environments we offer W-based metallization rated to 800 °C. We provide process guides and joint-strength test data with every metallized batch.',
          zh: '我们的 Au/Ni 与 Ag 金属化支持共晶贴片、回流焊与选择性焊接，最高 350 °C。恶劣工况可选 W 系金属化，耐温达 800 °C。每批金属化件随附工艺指南与焊点强度测试数据。',
          id: 'Metalisasi Au/Ni dan Ag kami mendukung die-attach eutectik, reflow dan solder selektif hingga 350 °C. Untuk lingkungan keras kami menawarkan metalisasi berbasis W yang tahan hingga 800 °C. Kami menyediakan panduan proses dan data pengujian kekuatan joint dengan setiap batch metalisasi.',
          th: 'เมทัลไลเซชัน Au/Ni และ Ag ของเรารองรับ die-attach eutectic, reflow และ solder แบบเลือกส่วนจนถึง 350 °C สำหรับสภาพแวดล้อมที่ก้าวร้าว เราเสนอเมทัลไลเซชันที่ใช้ W ทนได้ถึง 800 °C เรามอบคู่มือกระบวนการและข้อมูลทดสอบความแข็งแรงของ joint พร้อมทุก batch เมทัลไลเซชัน',
          vi: 'Kim loại hóa Au/Ni và Ag của chúng tôi hỗ trợ die-attach eutectic, reflow và soldering chọn lọc lên đến 350 °C. Môi trường khắc nghiệt, chúng tôi cung cấp kim loại hóa dựa trên W chịu đến 800 °C. Mỗi batch kim loại hóa kèm hướng dẫn quy trình và dữ liệu kiểm tra độ bền nối.',
          fil: 'Ang aming Au/Ni at Ag metallization ay suportado ang eutectic die-attach, reflow at selective soldering hanggang 350 °C. Para sa mahigpit na kapaligiran, nag-aalok kami ng W-based metallization na rated hanggang 800 °C. Bawat metallized batch ay kasama ang process guides at joint-strength test data.',
        },
      },
    ],
  },
  {
    slug: 'reliability',
    label: {
      en: 'Reliability & Certification', zh: '可靠性与认证', id: 'Keandalan & Sertifikasi', th: 'ความน่าเชื่อถือ & การรับรอง', vi: 'Độ tin cậy & Chứng nhận', fil: 'Reliability & Certification',
    },
    items: [
      {
        q: {
          en: 'What certifications and traceability do you provide with shipments?',
          zh: '发货时能提供哪些认证与追溯文件？',
          id: 'Sertifikasi dan keterlacakan apa yang Anda sediakan dengan pengiriman?',
          th: 'คุณจัดเตรียมการรับรองและความสามารถตรวจสอบย้อนกลับอะไรกับการจัดส่ง?',
          vi: 'Bạn cung cấp chứng nhận và khả năng truy xuất gì kèm theo hàng giao?',
          fil: 'Anong certifications at traceability ang inyong ibinibigay kasama ang paghahatid?',
        },
        a: {
          en: 'All shipments follow ISO 9001 and IATF 16949 processes, with RoHS and REACH declarations included. Every batch ships with material certs, sintering logs and dimensional reports — full traceability from powder lot to finished part.',
          zh: '全部发货遵循 ISO 9001 与 IATF 16949 流程，随附 RoHS 与 REACH 声明。每批随货提供材质证明、烧结记录与尺寸报告——从粉料到成品件全程可追溯。',
          id: 'Semua pengiriman mengikuti proses ISO 9001 dan IATF 16949, dengan deklarasi RoHS dan REACH disertakan. Setiap batch dikirim dengan sertifikat material, log sintering, dan laporan dimensional — keterlacakan penuh dari lot bubuk ke bagian selesai.',
          th: 'การจัดส่งทุกครั้งปฏิบัติตามกระบวนการ ISO 9001 และ IATF 16949 พร้อมประกาศ RoHS และ REACH ทุก batch จัดส่งพร้อมใบรับรองวัสดุ บันทึกการเผา และรายงานมิติ ความสามารถตรวจสอบย้อนกลับเต็มรูปแบบจากล็อตผงสู่ชิ้นส่วนเสร็จ',
          vi: 'Tất cả lô hàng tuân quy trình ISO 9001 và IATF 16949, kèm tuyên bố RoHS và REACH. Mỗi lô giao kèm chứng chỉ vật liệu, nhật ký sintering và báo cáo kích thước — truy xuất đầy đủ từ lô bột đến chi tiết hoàn thiện.',
          fil: ' ang lahat ng shipments ay sumusunod sa ISO 9001 at IATF 16949 na proseso, kasama ang RoHS at REACH na deklarasyon. Bawat batch ay kasama ang material certs, sintering logs at dimensional reports — buong traceability mula sa powder lot hanggang sa finished part.',
        },
      },
    ],
  },
];
