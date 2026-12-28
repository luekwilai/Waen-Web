// Server-rendered HTML of the homepage. Behaviour lives in home-script.js, looks in studio.css.
// It is plain markup (not JSX) because the page is animated directly in the DOM and React must not re-render it.
import { articles, questions } from "@/components/creative-home/home-content"
import { CALC_FEATURES, EMAIL, LINE_URL, PRESETS, SCENE, STEPS, WORKS, baht, type Work } from "./home-data"
import { SERVICES } from "@/lib/services"
import { brand, icon } from "./icons"

const workLinks = (work: Work) =>
  (work.caseStudy ? `<a class="b o" href="/work/${work.caseStudy}">อ่านเคสนี้ ${icon("book-open")}</a>` : "") +
  `<a class="b o" href="${work.url}" target="_blank" rel="noreferrer">เปิดเว็บไซต์ ${icon("arrow-up-right")}</a>`

const workBar = (work: Work) =>
  `<button class="w" style="--h:${work.height}%" aria-pressed="false" aria-label="${work.title}"><img src="/studio/img/${work.key}.webp" alt="" loading="lazy" width="760" height="1140"><span>${work.title}</span><em>${icon("plus")}</em></button>`

const workCard = (work: Work) =>
  `<article><img src="/studio/img/${work.key}.webp" alt="หน้าเว็บไซต์ ${work.title}" loading="lazy" width="760" height="1140"><h3>${work.title}</h3><small>${work.category}</small><p>${work.description}</p><div class="lk">${workLinks(work)}</div></article>`

const sceneBox = (box: (typeof SCENE)[number]) =>
  `<div class="${box.role}" style="${box.style}">${box.style ? "<u></u>" : ""}${box.labels.map((label) => `<b>${label}</b>`).join("")}</div>`

/** What the customer sees in each step, played out with an example bakery. */
const JOURNEY = [
  { icon: "message-circle", scene: `<div class="jc"><p>อยากให้ลูกค้าสั่งขนมปังผ่านเว็บ</p><p class="me">ลูกค้าสั่งจากมือถือเป็นหลักใช่ไหม</p><p>ใช่ ส่วนใหญ่สั่งตอนเช้า</p><p class="me">งั้นวางปุ่มสั่งไว้หน้าแรกเลย</p><div><b>หน้าแรก</b><b>เมนู</b><b>สั่งซื้อ</b></div></div>` },
  { icon: "pen-tool", scene: `<div class="jd"><div class="js"><nav>ร้านขนมปัง<i></i></nav><div class="jh"><b>อบสดทุกเช้า</b><em>สั่งเลย</em></div><div class="jg"><i></i><i></i><i></i></div></div><p>ขอปุ่มใหญ่ขึ้นหน่อย</p><ul><li></li><li></li><li></li><li></li></ul></div>` },
  { icon: "code-xml", scene: `<div class="jb"><pre><span>&lt;Header /&gt;</span><span>&lt;Hero title="อบสดทุกเช้า" /&gt;</span><span>&lt;Menu items={ขนมปัง} /&gt;</span><span>&lt;OrderButton /&gt;</span></pre><div class="js"><nav>ร้านขนมปัง<i></i></nav><div class="jh"><b>อบสดทุกเช้า</b><em>สั่งเลย</em></div><div class="jg"><i></i><i></i><i></i></div></div></div>` },
  { icon: "send", scene: `<div class="jl"><div class="js"><nav>ร้านขนมปัง<i></i></nav><div class="jh"><b>อบสดทุกเช้า</b><em>สั่งเลย</em></div></div><ul><li>${icon("check")} แสดงผลบนมือถือ</li><li>${icon("check")} ปุ่มสั่งซื้อใช้งานได้</li><li>${icon("check")} สอนใช้งานแล้ว</li></ul></div>` },
]
const journeyStep = (step: (typeof STEPS)[number], i: number) =>
  `<li class="j${i + 1}"><div class="jt">${icon(JOURNEY[i].icon)}<h4><button type="button" aria-expanded="false">${step.title}</button></h4><div class="jp"><p>${step.text}</p></div></div><div class="jx" aria-hidden="true">${JOURNEY[i].scene}</div></li>`
const stepItem = (step: (typeof STEPS)[number], i: number) =>
  `<li class="stp"><small>ขั้นที่ ${i + 1} ${step.en}</small><h3>${step.title}</h3><p>${step.text}</p><ul class="tg">${step.tags.map((tag) => `<li>${icon("check")} ${tag}</li>`).join("")}</ul></li>`

const packageCard = (item: (typeof PRESETS)[number], i: number) =>
  `<article class="pkg${i === 1 ? " hot sel" : ""}">${i === 1 ? "<span>แนะนำสำหรับธุรกิจ</span>" : ""}<div><h3>${item.name}</h3><p>${item.desc}</p></div><strong>${baht(item.total)}</strong><span>${icon("clock")} ระยะเวลา ${item.time}</span><ul>${item.features.map((text) => `<li>${icon("check")}${text}</li>`).join("")}</ul><div class="sp"></div><button class="b" data-ask="${i}">ปรึกษาแพ็กเกจนี้ ${icon("arrow-up-right")}</button><button class="b o" data-pre="${i}">ปรับต่อจากแพ็กเกจนี้ ${icon("sliders-horizontal")}</button></article>`

const featureRow = (feature: (typeof CALC_FEATURES)[number]) =>
  `<label class="ftr sw">${icon(feature.icon)}<span>${feature.label}<small>${feature.description}</small></span><em>+${baht(feature.price)}</em><input type="checkbox" id="x-${feature.id}"></label>`

const ARTICLE_HEIGHTS = ["clamp(300px,34vw,500px)", "clamp(220px,21vw,300px)", "clamp(260px,28vw,400px)"]
const articleCard = (article: (typeof articles)[number], i: number) =>
  `<a href="${article.href}" style="--h:${ARTICLE_HEIGHTS[i]}"><img src="${article.image}" alt="" loading="lazy" width="1000" height="665"><h3>${article.title}</h3><p>${article.summary}</p><small>${article.category} อ่าน ${article.minutes} นาที</small><br><span class="m">${i === 0 ? "อ่านบทความ" : "อ่านต่อ"} ${icon("arrow-up-right")}</span></a>`

export const homeMarkup = () => `
<!-- HERO: sketch outside the glass, finished site inside it -->
<header id="hero">
  <canvas id="gl" role="img" aria-label="แท่งกระจกสี่แท่งรูปโลโก้ waenweb ลากไปบนภาพร่างเว็บไซต์เพื่อเผยเว็บไซต์จริง"></canvas>
  <div id="fall" role="img" aria-label="ตัวอย่างเว็บไซต์ที่ออกแบบโดย waenweb"><div><img src="/studio/img/svnp.webp" fetchpriority="high" width="760" height="1140" alt=""></div></div>
  <div class="top"><a class="logo" href="#hero" aria-label="waenweb หน้าแรก"><svg viewBox="0 0 94 64" aria-hidden="true" fill="currentColor"><rect width="20" height="64" rx="10"/><rect x="24.6" y="27" width="20" height="37" rx="10"/><rect x="49.2" y="12" width="20" height="52" rx="10"/><rect x="74" width="20" height="64" rx="10"/></svg>waenweb<sup>®</sup></a><p>Available for your next project</p></div>
  <div class="hc">
    <h1><span>จากไอเดียของคุณ</span><span>สู่เว็บไซต์ที่ใช่.</span></h1>
    <p>รับทำเว็บไซต์ธุรกิจ WordPress และร้านค้าออนไลน์ ที่เป็นตัวคุณและทำงานให้ธุรกิจคุณ <br>ตั้งแต่ดีไซน์บรรทัดแรก ถึงวันที่พร้อมเติบโตไปด้วยกัน</p>
    <div class="go"><a class="b" href="#contact">คุยเรื่องเว็บไซต์ของคุณ ${icon('arrow-up-right')}</a><a class="b o" href="#pricing">ดูแพ็กเกจ ${icon('arrow-down')}</a></div>
    <ul class="two"><li>${icon('pen-tool')} ออกแบบเพื่อแบรนด์คุณ</li><li>${icon('code-xml')} พัฒนาอย่างใส่ใจ</li></ul>
  </div>
  <div class="cap"><div><strong id="nm">SV AND P</strong><span class="dh">${icon('move-horizontal')} ลากแท่งกระจกได้</span></div><button class="rb" id="pz" type="button" aria-label="หยุดเลื่อน">${icon('pause')}</button><button class="b" id="nx">เว็บถัดไป ${icon('arrow-right')}</button></div>
</header>

<main id="main">
<!-- WORK: twelve bars -->
<div class="tools" id="tools"><div><small>Our toolbox</small><span>${brand('wordpress')}WordPress</span><span>${brand('react')}React</span><span>${brand('nextdotjs')}Next.js</span><span>${brand('typescript')}TypeScript</span><span>${brand('tailwindcss')}Tailwind CSS</span></div></div>
<section id="portfolio"><div class="in">
  <div class="hd"><div><p class="lab">${icon('layout-grid')} ผลงาน</p><h2><span>ผลงานที่ผ่านมา</span></h2></div><p>ผลงานออกแบบและพัฒนาเว็บไซต์สำหรับธุรกิจหลากหลายรูปแบบ<br><b>แตะแท่งไหนก็ได้เพื่อเปิดดูเว็บ</b></p></div>
  <div class="ctl" role="group" aria-label="กรองผลงาน"><button class="ch" data-f="" aria-pressed="true">ทั้งหมด</button><button class="ch" data-f="Corporate" aria-pressed="false">Corporate</button><button class="ch" data-f="E-Commerce" aria-pressed="false">E-Commerce</button><button class="ch" data-f="Real Estate" aria-pressed="false">Real Estate</button><button class="ch" id="asl" aria-pressed="false">${icon('list')} ดูแบบรายการ</button></div>
  <div id="bars">${WORKS.map(workBar).join("")}</div>
  <div id="det" aria-live="polite"></div>
  <div id="list" hidden>${WORKS.map(workCard).join("")}</div>
</div></section>

<!-- SERVICES: each one is a small working demo -->
<section id="services">
  <div class="hd"><div><p class="lab">${icon('sparkles')} บริการ</p><h2><span>เว็บที่ดี ต้องมีมากกว่า</span><span>แค่หน้าตาที่สวย.</span></h2></div><p>เรารวมงานออกแบบ การพัฒนา และการดูแล ไว้ในที่เดียว เพื่อให้คุณโฟกัสกับธุรกิจได้เต็มที่ ทุกช่องมีตัวอย่างให้ลองเล่น</p></div>
  <div class="mo">
    <article class="d1"><header><h3>สวยในทุกหน้าจอ</h3><p>ออกแบบให้ใช้งานลื่นไหล ทั้งบนคอมพิวเตอร์ แท็บเล็ต และมือถือ</p></header>
      <div class="dm"><p class="try">${icon('move-horizontal')} เลื่อนแถบด้านล่าง เพื่อเปลี่ยนขนาดจอ</p><div class="vp" id="vp"><nav>ร้านขนมปังตัวอย่าง<ul><li>เมนู</li><li>สาขา</li><li>สั่งซื้อ</li></ul>${icon('menu')}</nav><div class="hx"></div><div class="g"><div><b style="--p:28% 76%"></b>ครัวซองต์เนย</div><div><b style="--p:62% 80%"></b>ครัวซองต์อัลมอนด์</div><div><b style="--p:26% 22%"></b>ขนมปังซาวโดว์</div></div></div>
      <label class="rg">${icon('smartphone')}<input type="range" id="vw" min="0" max="100" value="100" aria-label="ความกว้างหน้าจอ">${icon('monitor')}<output id="vo">คอมพิวเตอร์</output></label></div></article>
    <article class="d2"><header><h3>พร้อมให้คนค้นเจอ</h3><p>วางโครงสร้าง SEO และปรับความเร็ว เพื่อเพิ่มโอกาสเข้าถึงลูกค้าใหม่</p></header>
      <div class="dm"><p class="try">${icon('keyboard')} พิมพ์ชื่อธุรกิจของคุณ แล้วดูผลค้นหา</p><div class="sn" aria-live="polite"><i id="su">www.example.com</i><b id="st">ร้านของคุณ | เว็บไซต์ทางการ</b><span id="sd">รู้จักร้านของคุณ ดูสินค้า บริการ และช่องทางติดต่อได้ในที่เดียว</span></div>
      <label class="fi">${icon('search')}<input id="biz" maxlength="40" placeholder="พิมพ์ชื่อธุรกิจ ดูตัวอย่างบนหน้าค้นหา" aria-label="ชื่อธุรกิจของคุณ" autocomplete="off"></label></div></article>
    <article class="d3"><header><h3>เปิดร้านได้บนเว็บคุณ</h3><p>จัดการสินค้า ออเดอร์ และการชำระเงิน ด้วยร้านค้าออนไลน์ที่ดูแลเองได้</p></header>
      <div class="dm"><p class="try">${icon('pointer')} แตะปุ่มเพื่อใส่สินค้าลงตะกร้า</p><div class="pd"><div></div><div>ครัวซองต์เนย<strong>฿85</strong><button class="b" id="add">${icon('plus')} ใส่ตะกร้า</button></div></div>
      <div class="rw" aria-live="polite"><span>${icon('shopping-bag')} ในตะกร้า <b id="cn">0</b> ชิ้น</span><b id="ct">฿0</b></div></div></article>
    <article class="d4"><header><h3>ใส่ใจข้อมูลลูกค้า</h3><p>ติดตั้ง Cookie Consent และหน้าข้อมูลความเป็นส่วนตัวสำหรับเว็บไซต์</p></header>
      <div class="dm"><p class="try">${icon('pointer')} แตะสวิตช์เพื่อเปิดหรือปิดการยินยอม</p><div><label class="sw">คุกกี้ที่จำเป็น<input type="checkbox" id="k1" checked disabled></label><label class="sw">วิเคราะห์การใช้งาน<input type="checkbox" id="k2"></label><label class="sw">การตลาด<input type="checkbox" id="k3"></label></div><p id="ks" aria-live="polite">เก็บเฉพาะข้อมูลที่จำเป็น</p></div></article>
    <article class="d5"><header><h3>มีคนช่วยดูแลต่อ</h3><p>อัปเดตระบบ แก้ไขปัญหา และให้คำแนะนำ หลังเว็บไซต์ของคุณเปิดใช้งาน</p></header>
      <div class="dm"><p class="try">${icon('pointer')} แตะปุ่มเพื่อดูการทำงาน</p><ul class="up" id="up"><li>${icon('refresh-cw')} อัปเดตระบบ<i></i></li><li style="--dl:.25s">${icon('wrench')} แก้ไขปัญหา<i></i></li><li style="--dl:.5s">${icon('message-circle')} ให้คำแนะนำ<i></i></li></ul><button class="b" id="fx">ลองส่งงานให้ทีมดูแล</button></div></article>
    <article class="d6"><header><h3>รู้ทุกขั้นตอนของงาน</h3><p>วางแผนร่วมกันตั้งแต่เริ่ม พร้อมกำหนดส่งมอบที่ตกลงกันอย่างชัดเจน</p></header>
      <div class="dm"><p class="try">${icon('pointer')} แตะแต่ละขั้น ดูตัวอย่างงานร้านขนมปังว่าคุณจะได้เห็นอะไร</p><ol class="ln" id="ln">${STEPS.map(journeyStep).join("")}</ol></div></article>
  </div>
  <nav class="sv" aria-label="บริการของเรา"><p><b>ดูรายละเอียดและราคาแต่ละบริการ</b></p>${SERVICES.map((service) => `<a class="b o" href="/services/${service.slug}">${service.keyword} ${icon("arrow-up-right")}</a>`).join("")}</nav>
</section>

<!-- PROCESS: one page assembles itself through four states -->
<section id="process"><div class="in">
  <div class="hd"><div><p class="lab">${icon('route')} ขั้นตอนการทำงาน</p><h2><span>จากไอเดีย</span><span>สู่วันเปิดตัว.</span></h2></div><div><p>คุณมีไอเดีย เรามีวิธีทำให้เกิดขึ้นจริง คุยกันตรง ๆ และเห็นความคืบหน้าไปด้วยกัน</p><a class="b" style="margin-top:18px" href="#contact">เริ่มจากคุยไอเดียของคุณ ${icon('arrow-up-right')}</a></div></div>
  <div class="pr" id="pr"><div class="pin"><div><div class="sg" id="sg" aria-hidden="true"><span id="sgl">ขั้นที่ 1 จาก 4</span><div class="st" id="stg">${SCENE.map(sceneBox).join("")}</div></div></div>
  <div id="sp">${STEPS.map((step, i) => `<button aria-label="ไปขั้นที่ ${i + 1} ${step.title}"><i></i></button>`).join("")}</div><ol id="stps">${STEPS.map(stepItem).join("")}</ol></div></div>
</div></section>

<!-- PRICING: packages are presets of the live calculator -->
<section id="pricing"><span id="packages" class="vh"></span><div class="in">
  <div class="hd"><div><p class="lab">${icon('tag')} แพ็กเกจและราคา</p><h2><span>เลือกจุดเริ่มต้น</span><span>ที่เหมาะกับคุณ.</span></h2></div><p>ขอบเขตชัดเจน วางแผนงบได้ตั้งแต่ต้น เลือกแพ็กเกจ หรือจัดฟีเจอร์และคำนวณราคาเอง<br><small style="font-size:15px">ราคาแพ็กเกจไม่รวม Hosting และ Domain ยืนยันขอบเขตงานก่อนเริ่มโปรเจกต์</small><br><a href="/pricing">ดูตารางราคาทั้งหมด</a></p></div>
  <div id="seg" role="group" aria-label="เลือกแพ็กเกจ">${PRESETS.map((item, i) => `<button aria-pressed="${i === 1}">${item.name}</button>`).join("")}</div>
  <div id="pk">${PRESETS.map(packageCard).join("")}</div>
  <div id="calc"><div class="cg">
    <div><h2><span>เลือกเองได้</span><span>ทุกหน้า ทุกฟีเจอร์</span></h2><p>แพ็กเกจสำเร็จรูปยังไม่พอดี? จัดชุดเว็บไซต์ให้เข้ากับเป้าหมายของคุณ พร้อมเห็นราคาเบื้องต้นทันที</p>
      <div class="pn"><label for="pg"><b>จำนวนหน้าเว็บไซต์</b> <small>1–30 หน้า</small></label><output id="po" for="pg">3</output></div>
      <div class="pgr"><button class="rb" id="pm" aria-label="ลดจำนวนหน้า">${icon('minus')}</button><input type="range" id="pg" min="1" max="30" value="3"><button class="rb" id="pp" aria-label="เพิ่มจำนวนหน้า">${icon('plus')}</button></div>
      <small>เริ่มต้น 10,000 บาท รวม 1 หน้า หน้าที่ 2–3 เพิ่มหน้าละ 3,000 บาท ตั้งแต่หน้าที่ 4 เพิ่มหน้าละ 2,000 บาท</small>
      <div id="ft">${CALC_FEATURES.map(featureRow).join("")}</div><p style="margin-top:14px;font-size:16px">${icon('check')} รองรับมือถือและทุกหน้าจอ รวมอยู่แล้ว</p><div id="mini"><span>ราคาโดยประมาณ</span><b id="mt">฿16,000</b></div></div>
    <div class="sum"><p>ราคาโดยประมาณ</p><strong id="tot">฿16,000</strong><div id="stk" aria-hidden="true"></div><ul id="ls"></ul>
      <p style="margin:12px 0 20px;font-size:15px">ราคาเบื้องต้น ต้องยืนยันขอบเขตก่อนเริ่มงาน และยังไม่รวมโฮสต์ / โดเมน</p>
      <div class="lk"><button class="b" id="use">นำแพ็กเกจนี้ไปสอบถาม ${icon('arrow-up-right')}</button><button class="b o" id="cp">${icon('copy')} <span>คัดลอกสรุป</span></button><a class="b o" href="${LINE_URL}" target="_blank" rel="noreferrer">คุยรายละเอียดใน LINE</a><button class="b o" id="rs">${icon('rotate-ccw')} เริ่มใหม่</button></div></div>
  </div></div>
</div></section>

<!-- ARTICLES -->
<section id="articles"><div class="in">
  <div class="hd"><div><p class="lab">${icon('book-open')} บทความ</p><h2><span>บทความสำหรับ</span><span>คนทำธุรกิจ.</span></h2></div><div><p>มุมมองและเครื่องมือสำหรับคนทำธุรกิจที่อยากให้เว็บไซต์ทำงานได้จริง</p><a class="b o" style="margin-top:18px" href="/blog">คลังบทความทั้งหมด ${icon('arrow-up-right')}</a></div></div>
  <div class="ar">${articles.map(articleCard).join("")}</div>
</div></section>

<!-- FAQ -->
<section id="faq"><div class="in fq">
  <div><p class="lab">${icon('circle-help')} คำถามที่พบบ่อย</p><h2><span>เผื่อคุณ</span><span>กำลังสงสัย.</span></h2><label class="fi">${icon('search')}<input id="fs" placeholder="ค้นคำถาม เช่น ราคา, SEO" aria-label="ค้นคำถาม" autocomplete="off"></label><p>ยังมีคำถามอื่นอยู่ไหม? <a href="${LINE_URL}" target="_blank" rel="noreferrer" style="color:var(--lime)">ทักมาคุยกับเราได้เลย</a></p></div>
  <div id="fl">
    ${questions.map(([question, answer], i) => `<details name="q"${i === 0 ? " open" : ""}><summary>${question} ${icon("plus")}</summary><p>${answer}</p></details>`).join("")}
    <p id="fn" hidden>ไม่พบคำถามนี้ ลองคำอื่น หรือถามเราทาง LINE ได้เลย</p>
  </div>
</div></section>

<!-- CONTACT: the form is a sentence -->
<section id="contact"><div class="in">
  <div class="hd"><div><p class="lab">${icon('message-circle')} ติดต่อเรา</p><h2><span>เล่าไอเดีย</span><span>ให้เราฟัง</span></h2></div><p>บอกเราเกี่ยวกับเว็บไซต์ที่อยากทำ แล้วเราจะติดต่อกลับเพื่อคุยรายละเอียด ปรึกษาและประเมินราคาฟรี</p></div>
  <div class="ct"><form id="fm" novalidate>
    <div class="say"><label class="q"><i>สวัสดี เราชื่อ </i><b>ชื่อผู้ติดต่อ (จำเป็น)</b><input id="f-name" name="name" maxlength="100" placeholder="ชื่อของคุณ *" required autocomplete="name"></label> <label class="q"><i>จาก </i><b>ธุรกิจ / แบรนด์</b><input id="f-biz" name="business" maxlength="120" placeholder="ชื่อธุรกิจของคุณ" autocomplete="organization"></label> <label class="q"><i>สนใจ </i><b>แพ็กเกจที่สนใจ</b><select id="f-pkg" name="package"><option>ขอคำแนะนำ</option><option>แพ็กเกจ Startup</option><option>แพ็กเกจ Business</option><option>แพ็กเกจ E-Commerce</option><option>แพ็กเกจ Custom</option></select></label> <label class="q"><i>งบประมาณ </i><b>งบประมาณของคุณ</b><select id="f-bud" name="budget"><option>ยังไม่แน่ใจ</option><option>ต่ำกว่า 15,000 บาท</option><option>15,000–25,000 บาท</option><option>25,001–40,000 บาท</option><option>40,001–60,000 บาท</option><option>มากกว่า 60,000 บาท</option></select></label> <label class="q"><i>อยากเริ่ม </i><b>อยากเริ่มเมื่อไร</b><select id="f-when" name="timeline"><option>ยังไม่แน่ใจ</option><option>เร็วที่สุด</option><option>ภายใน 1 เดือน</option><option>ภายใน 2–3 เดือน</option><option>ภายใน 4–6 เดือน</option><option>มากกว่า 6 เดือน</option></select></label> <label class="q"><i>ติดต่อกลับที่ </i><b>โทรศัพท์ / LINE (จำเป็น)</b><input id="f-tel" name="contact" maxlength="100" placeholder="เบอร์โทรหรือ LINE ID *" required autocomplete="tel"></label> <label class="q"><i>หรือ </i><b>อีเมลติดต่อกลับ</b><input id="f-mail" name="email" maxlength="180" placeholder="you@company.com" type="email" autocomplete="email"></label> </div>
    <p id="pick" hidden></p><label for="msg" class="ml">รายละเอียดเว็บไซต์</label><textarea id="msg" name="details" maxlength="2000" placeholder="ประเภทเว็บไซต์ ฟีเจอร์ที่ต้องการ หรือเว็บตัวอย่างที่ชอบ"></textarea><small style="font-size:15px">เล่าสั้น ๆ ได้ เราช่วยถามรายละเอียดต่อ</small>
    <div class="snd"><button class="b" id="send">ส่งข้อความ ${icon('send')}</button><p>${icon('lock')} ใช้ข้อมูลเพื่อประเมินงานและติดต่อกลับเท่านั้น <a href="/privacy-policy">นโยบายความเป็นส่วนตัว</a></p></div>
    <p id="fe" role="alert" hidden></p>
    <div id="done" hidden tabindex="-1" role="status"></div>
  </form>
  <aside class="ln2"><span>ยังไม่ต้องตัดสินใจตอนนี้</span><strong>คุยกันก่อนได้</strong><span>เราช่วยประเมินขอบเขตและแนะนำ<span class="nw">แพ็กเกจ</span>ให้ได้ ทัก LINE ได้ ไม่ต้องกรอกฟอร์ม</span><a class="b" href="${LINE_URL}" target="_blank" rel="noreferrer">${brand('line')} LINE: thawatsak</a><a class="b o" href="mailto:${EMAIL}" style="font-size:16px">${EMAIL}</a>
    <details><summary>ขอคำแนะนำแล้วต้องทำอย่างไร?</summary><ol><li>เลือก “ขอคำแนะนำ” แล้วกรอกข้อมูลและไอเดียเว็บไซต์</li><li>กด “ส่งข้อความ” เราจะติดต่อกลับเพื่อคุยความต้องการ</li><li>เราช่วยแนะนำแพ็กเกจและประเมินราคาให้ก่อนตัดสินใจ โดยไม่มีค่าใช้จ่ายในการปรึกษา</li></ol></details></aside></div>
</div></section>
</main>
`
