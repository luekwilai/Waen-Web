// The short answer shown at the top of each article, and the service page it leads to.
// Each answer only restates what the article itself says.
export const BLOG_ANSWERS: Record<string, { answer: string; links: { href: string; label: string }[] }> = {
  "wordpress-vs-website-samret-rup-aukhrai-dee": {
    answer:
      "ถ้าธุรกิจต้องพึ่ง Google และอยากปรับแต่งได้เต็มที่ เลือก WordPress เพราะคุณเป็นเจ้าของข้อมูลและย้าย Hosting ได้ ถ้าอยากเริ่มเร็ว ทำเอง และเว็บไม่ซับซ้อน เว็บสำเร็จรูปก็พอ แต่ต้องจ่ายรายเดือนต่อเนื่องและทำได้เท่าที่แพลตฟอร์มกำหนด",
    links: [{ href: "/services/wordpress-website", label: "รับทำเว็บไซต์ WordPress" }, { href: "/pricing", label: "ราคาทำเว็บไซต์" }],
  },
  "seo-khue-arai-thammai-website-thurakit-tong-tham": {
    answer:
      "SEO คือการปรับเว็บไซต์ให้ Google เข้าใจและอยากแสดงในผลการค้นหา โดยไม่ต้องจ่ายค่าคลิก สิ่งที่มีผลคือเนื้อหาที่ตอบคำถามได้จริง ความเร็ว และการใช้งานบนมือถือ โฆษณาช่วยให้ได้ลูกค้าทันที ส่วน SEO ให้ผลระยะยาวและต้องทำต่อเนื่อง",
    links: [{ href: "/services/corporate-website", label: "รับทำเว็บไซต์บริษัท" }, { href: "/pricing", label: "ราคาทำเว็บไซต์" }],
  },
  "tham-web-ranchakha-ounlain-tong-priam-arai": {
    answer:
      "ก่อนทำเว็บขายของออนไลน์ ให้เตรียม 4 อย่าง: ข้อมูลร้านและนโยบายคืนสินค้า ข้อมูลสินค้าพร้อมราคา น้ำหนัก และสต็อก รูปสินค้าอย่างน้อย 2-3 มุม และช่องทางรับชำระเงินกับการจัดส่ง ยิ่งข้อมูลสินค้าพร้อม เว็บยิ่งเสร็จเร็ว",
    links: [{ href: "/services/ecommerce-website", label: "รับทำเว็บไซต์ร้านค้าออนไลน์" }, { href: "/pricing", label: "ราคาทำเว็บไซต์" }],
  },
  "website-roongrub-mue-thue-samkhan-khae-nai": {
    answer:
      "สำคัญมาก เพราะคนส่วนใหญ่เข้าเว็บจากมือถือ และ Google ใช้เวอร์ชันมือถือเป็นหลักในการจัดอันดับ เว็บที่ตัวหนังสือเล็ก ปุ่มกดยาก หรือต้องเลื่อนซ้ายขวา ทำให้เสียทั้งลูกค้าและอันดับ เว็บใหม่ควรเป็น Responsive ตั้งแต่แรก",
    links: [{ href: "/services/wordpress-website", label: "รับทำเว็บไซต์ WordPress" }, { href: "/services/website-care", label: "รับดูแลเว็บไซต์" }],
  },
  "jang-tham-web-tong-ru-arai-kon-jai-ngern": {
    answer:
      "ก่อนจ่ายเงินจ้างทำเว็บ ให้ขอดูผลงานจริง ถามว่าราคารวมอะไรบ้าง ดูแลหลังส่งงานนานแค่ไหน และโดเมนกับ Hosting อยู่ในชื่อใคร ถ้าคำตอบคลุมเครือ ไม่มีเอกสารขอบเขตงาน หรือราคาถูกผิดปกติโดยไม่มีคำอธิบาย ควรระวัง",
    links: [{ href: "/pricing", label: "ราคาทำเว็บไซต์" }, { href: "/work", label: "ดูผลงาน" }],
  },
  "google-my-business-kue-arai-thammai-thurakit-tong-sai": {
    answer:
      "Google My Business ปัจจุบันชื่อ Google Business Profile คือโปรไฟล์ธุรกิจฟรีบน Google Search และ Maps แสดงที่อยู่ เบอร์โทร เวลาเปิด รูป และรีวิว ธุรกิจที่มีหน้าร้านหรือให้บริการในพื้นที่ควรสมัคร เพราะลูกค้าที่ยังไม่รู้จักชื่อร้านก็ค้นเจอได้",
    links: [{ href: "/services/corporate-website", label: "รับทำเว็บไซต์บริษัท" }, { href: "/services/dental-clinic-website", label: "รับทำเว็บไซต์คลินิกทันตกรรม" }],
  },
  "landing-page-vs-website-tang-kan-yang-rai": {
    answer:
      "Landing Page คือหน้าเดียวที่มีเป้าหมายเดียว เช่น ให้กรอกฟอร์มหรือสั่งซื้อ เหมาะกับการยิงโฆษณา ส่วนเว็บไซต์มีหลายหน้า ใช้แนะนำธุรกิจและดึงคนจาก Google ในระยะยาว ถ้ามีแคมเปญเฉพาะให้ทำ Landing Page ถ้าอยากให้ธุรกิจมีตัวตนออนไลน์ให้ทำเว็บไซต์",
    links: [{ href: "/pricing", label: "ราคาทำเว็บไซต์" }, { href: "/services/corporate-website", label: "รับทำเว็บไซต์บริษัท" }],
  },
  "web-nai-chaa-phro-arai-witi-kae-hai-reo": {
    answer:
      "เว็บช้ามักมาจาก 4 สาเหตุ: รูปภาพใหญ่เกินไป Hosting ราคาถูกเกินไป ปลั๊กอินเยอะ และไม่มีระบบแคช เริ่มแก้จากบีบอัดรูปก่อนอัปโหลดเพราะง่ายและเห็นผลชัดสุด จากนั้นลบปลั๊กอินที่ไม่ใช้ เปิดแคช แล้วค่อยพิจารณาเปลี่ยน Hosting",
    links: [{ href: "/services/website-care", label: "รับดูแลเว็บไซต์" }, { href: "/services/wordpress-website", label: "รับทำเว็บไซต์ WordPress" }],
  },
  "portfolio-website-samkhan-khae-nai-samnab-freelance": {
    answer:
      "ฟรีแลนซ์และครีเอเตอร์ควรมีเว็บ Portfolio ของตัวเอง เพราะควบคุมเนื้อหาได้เต็มที่ ดูน่าเชื่อถือกว่าโซเชียล และลูกค้าค้นเจอจาก Google ได้ เว็บที่ดีควรมีหน้าแรกที่บอกชัดว่าคุณคือใคร ผลงานที่คัดแล้ว รีวิว และช่องทางติดต่อ",
    links: [{ href: "/pricing", label: "ราคาทำเว็บไซต์" }, { href: "/services/wordpress-website", label: "รับทำเว็บไซต์ WordPress" }],
  },
  "ux-ui-design-kue-arai-thammai-samkhan-kwa-khwam-suay": {
    answer:
      "UI คือหน้าตาที่เห็น เช่น สี ปุ่ม และการจัดวาง ส่วน UX คือประสบการณ์ทั้งหมดตอนใช้งาน เช่น หาข้อมูลเจอไหม กดแล้วเกิดอะไรขึ้น เว็บที่สวยแต่ใช้ยากทำให้คนออกเร็วและไม่ติดต่อ จึงควรวาง UX ก่อนแล้วค่อยออกแบบหน้าตา",
    links: [{ href: "/work", label: "ดูผลงานออกแบบ" }, { href: "/services/corporate-website", label: "รับทำเว็บไซต์บริษัท" }],
  },
  "pdpa-kue-arai-website-thurakit-tong-priam-tua": {
    answer:
      "PDPA คือกฎหมายคุ้มครองข้อมูลส่วนบุคคลของไทย เว็บไซต์ธุรกิจควรมี 4 อย่าง: หน้านโยบายความเป็นส่วนตัว แบนเนอร์ขอความยินยอมคุกกี้ ช่องยินยอมในทุกฟอร์ม และช่องทางให้คนขอดูหรือลบข้อมูล บทความนี้เป็นข้อมูลทั่วไป ไม่ใช่คำปรึกษาทางกฎหมาย",
    links: [{ href: "/services/dental-clinic-website", label: "รับทำเว็บไซต์คลินิกทันตกรรม" }, { href: "/services/corporate-website", label: "รับทำเว็บไซต์บริษัท" }],
  },
  "duu-lae-website-lang-song-mop-khuan-tham-arai-bang": {
    answer:
      "หลังส่งมอบเว็บ ควรทำทุกเดือน: อัปเดต WordPress ธีม และปลั๊กอิน สำรองข้อมูล ตรวจว่าเว็บเปิดได้ปกติ ตรวจลิงก์เสีย และดู Google Search Console เว็บแนะนำธุรกิจดูแลเองได้ แต่ร้านค้าออนไลน์หรือเว็บที่มีระบบเฉพาะควรมีคนดูแล",
    links: [{ href: "/services/website-care", label: "รับดูแลเว็บไซต์ WordPress" }, { href: "/pricing", label: "ราคาทำเว็บไซต์" }],
  },
  "line-oa-vs-website-tham-ngan-ruam-kan-yang-rai": {
    answer:
      "ควรใช้ทั้งคู่ เว็บไซต์ช่วยให้ลูกค้าใหม่ค้นเจอจาก Google และอ่านข้อมูลครบ ส่วน LINE OA ใช้คุย ปิดการขาย และดูแลลูกค้าเดิม วิธีเชื่อมกันง่ายที่สุดคือใส่ปุ่มหรือ QR ของ LINE ในทุกหน้าเว็บ และส่งลิงก์หน้าเว็บในข้อความ LINE",
    links: [{ href: "/services/corporate-website", label: "รับทำเว็บไซต์บริษัท" }, { href: "/services/ecommerce-website", label: "รับทำเว็บไซต์ร้านค้าออนไลน์" }],
  },
  "an-analytics-website-yang-rai-hai-pen-prayot-tor-thurakit": {
    answer:
      "เจ้าของธุรกิจดู Analytics เดือนละครั้งก็พอ เริ่มจาก 4 เรื่อง: มีคนเข้ากี่คน มาจากช่องทางไหน ดูหน้าไหนมากที่สุด และมีกี่คนที่ติดต่อหรือซื้อ แล้วเทียบกับเดือนก่อน ตัวเลขมีประโยชน์เมื่อเอาไปปรับหน้าเว็บ ไม่ใช่แค่ดูเฉย ๆ",
    links: [{ href: "/services/website-care", label: "รับดูแลเว็บไซต์" }, { href: "/services/corporate-website", label: "รับทำเว็บไซต์บริษัท" }],
  },
  "content-marketing-samnab-website-thurakit-thai": {
    answer:
      "ธุรกิจไทยเริ่ม Content Marketing เองได้ โดยรวบรวมคำถามที่ลูกค้าถามบ่อยใน LINE แล้วเขียนเป็นบทความตอบทีละข้อ เลือกรูปแบบที่ทำไหวจริง ใส่ SEO พื้นฐานทุกบทความ และทำสม่ำเสมอ เริ่มที่เดือนละ 2 บทความก็พอ",
    links: [{ href: "/services/wordpress-website", label: "รับทำเว็บไซต์ WordPress" }, { href: "/pricing", label: "ราคาทำเว็บไซต์" }],
  },
  "website-2026-trend-thurai-thai-tong-ru": {
    answer:
      "สิ่งที่เว็บไซต์ธุรกิจไทยควรทำก่อน ได้แก่ ทำให้เว็บเร็วและผ่าน Core Web Vitals เขียนเนื้อหาจากประสบการณ์จริง ทำ PDPA ให้ครบ ออกแบบจากมือถือก่อน และเก็บอีเมลกับ LINE ของลูกค้าไว้เป็นข้อมูลของตัวเอง",
    links: [{ href: "/services/corporate-website", label: "รับทำเว็บไซต์บริษัท" }, { href: "/pricing", label: "ราคาทำเว็บไซต์" }],
  },
}
