/* ==========================================================================
   Art Dot Studio — site content.
   Everything the site says and shows is in this file. See README.md.

   PROJECT FIELDS
     id        URL slug (#/work/<id>). Do not change once published.
     name      Project name.
     type      Short typology line, e.g. "Jazz Bar".
     cat       restaurant | bar | cafe | residence   (drives the Work filters)
     status    "built" | "design" | "concept"
     imagery   "photo" (photographs of the finished space) or
               "render" (visualisation). Shown on the project page so a
               visualisation is never presented as a photograph.
     place, year   Optional. Leave "" until confirmed; empty rows are hidden.
     tone      "dark" or "light" — page background for that project's story.
     line      One-sentence statement.
     tension, room, matter, light   Optional paragraphs.
     cover     Image key used wherever the project appears as a card (cropped 3:2,
               shown black and white until hovered; set images[key].pos to move the crop).
     hero      Image key that opens the project page (defaults to cover).
     story     The editorial sequence of the project page, top to bottom:
                 "F:key"        full-bleed image
                 "W:key"        wide image inside the margins
                 "L:key"        image left, caption in the right margin
                 "R:key"        image right, caption in the left margin
                 "P:a,b"        two images side by side
                 "S:a,b"        staggered pair (large + smaller, offset)
                 "V:a,b"        two portrait images
                 "3:a,b,c"      three portrait images
                 "D:key"        one small image in white space
                 "T:matter"     text block (matter | light | room | tension)
     images    key -> { cap: caption, pos: "x% y%" focal point for crops }
     th        Thai text for line / tension / room / matter / light / type.

   Image keys resolve to img/<key>.jpg. After adding files run
   `python tools/build_images.py`.
   ========================================================================== */
window.SITE = {
  config: {
    /* the live address, used for share previews, canonical links and the sitemap (tools/build_site.js) */
    siteUrl: "https://artdot-studio.com",
    email: "admin@artdot-studio.com",
    line: "@004znpac",
    lineUrl: "https://lin.ee/ow4n0pN",
    phone: "+66 87 550 1155",
    facebook: "https://www.facebook.com/1367354169790186",
    messenger: "https://m.me/1367354169790186",
    instagram: "https://www.instagram.com/art.studiobkk/",
    whatsapp: "https://wa.me/66875501155",
    founderPhoto: "/assets/founder.webp",
    city: "Bangkok, Thailand",
    founder: { name: "", role: "Art Director", bio: "" }
  },

  /* Home (brand 11.3): one project in colour, everything else in black and white.
     hero      the one colour photograph, full-bleed, with the studio headline
     selected  project ids shown below as black-and-white cards (colour on hover) */
  home: {
    hero: { id: "mien-thonglor", img: "mien-08", pos: "50% 45%" },   /* share image for the home page */
    /* hero slideshow: one image per project, shown in this order from a random start,
       crossfading every 7 seconds with a slow zoom. pos = which part stays in frame. */
    slides: [
      { id: "mien-thonglor", img: "mien-08", pos: "50% 45%" },
      { id: "tankyu", img: "tankyu-09", pos: "50% 50%" },
      { id: "house-885", img: "h885-11", pos: "50% 55%" },
      { id: "kagego", img: "kagego-01", pos: "50% 40%" },
      { id: "koona", img: "koona-06", pos: "50% 45%" },
      { id: "kkh", img: "kkh-01", pos: "50% 55%" },
      { id: "stream", img: "stream-08", pos: "50% 45%" },
      { id: "monnaie", img: "monnaie-03", pos: "50% 50%" },
      { id: "ribs", img: "ribs-05", pos: "50% 55%" },
      { id: "urban-district", img: "ud-6", pos: "50% 50%" },
      { id: "table-of-contents-01", img: "toc01-06", pos: "50% 50%" },
      { id: "house-08", img: "h08-05", pos: "50% 55%" },
      { id: "stolen-suan-plu", img: "ssp-02", pos: "50% 50%" },
      { id: "a-day-off", img: "ado-03", pos: "50% 50%" }
    ],
    selected: ["tankyu", "kkh", "monnaie", "koona", "house-885", "table-of-contents"]
  },

  /* Studio and Contact page images. */
  studioImages: { lead: "kkh-01", second: "stream-07", third: "tankyu-06" },
  contactImage: "kagego-04",

  projects: [
    {
      id: "urban-district", name: "Urban District", type: "Bar & Lounge", cat: "bar",
      status: "built", imagery: "photo", place: "Bangkok", year: "2026", tone: "dark",
      line: "Baroque gilt, held against the street.",
      tension: "A palace salon, tagged overnight. Old-world ornament set against the energy of the street, so the room feels unlike anything else on the block.",
      room: "A sequence of scenes rather than one open floor: the bar under crystal, curved banquettes, a gilded booth, a tiled stair. Guests move through the night and find something new at each turn.",
      matter: "Gilt frames, carved doors, stained glass and porcelain against black walls and graffiti.",
      light: "The room is held dark. Amber runs under the seating, and each object is lit as its own small stage.",
      cover: "ud-6", hero: "ud-14",
      story: ["F:ud-6", "V:ud-17,ud-7", "T:room", "F:ud-20", "L:ud-5", "V:ud-3,ud-24", "T:matter", "R:ud-9", "V:ud-18,ud-23", "P:ud-1,ud-12", "T:light", "W:ud-16", "V:ud-8,ud-22", "D:ud-2", "F:ud-4"],
      images: {
        "ud-14": { cap: "Lounge under crystal" }, "ud-6": { cap: "Bar", pos: "45% 50%" }, "ud-4": { cap: "Amber light", pos: "70% 80%" },
        "ud-18": { cap: "Pixel tile" }, "ud-12": { cap: "Amber sconce" }, "ud-3": { cap: "DJ booth" }, "ud-1": { cap: "Installation" },
        "ud-24": { cap: "Back-bar" }, "ud-16": { cap: "Lounge floor" }, "ud-23": { cap: "Pixel stair" }, "ud-22": { cap: "Chandelier axis" },
        "ud-8": { cap: "Gilded booth" }, "ud-17": { cap: "Stained glass door" }, "ud-7": { cap: "Framed still life on graffiti" },
        "ud-20": { cap: "Banquettes and carved door" }, "ud-5": { cap: "Chandelier" }, "ud-9": { cap: "Gilt headboard" }, "ud-2": { cap: "Stained glass, close" }
      },
      th: { type: "บาร์และเลานจ์", line: "ทองแบบบาโรก ปะทะพลังของท้องถนน", tension: "ซาลอนในวังที่ถูกพ่นกราฟฟิตีข้ามคืน งานประดับแบบโลกเก่าวางเคียงพลังของท้องถนน จนห้องนี้ไม่เหมือนที่ไหนในย่านเดียวกัน", room: "ห้องถูกแบ่งเป็นฉากต่อเนื่องแทนพื้นที่โล่งผืนเดียว ทั้งบาร์ใต้แชนเดอเลียร์คริสตัล โซฟาโค้ง บูธประดับทอง และบันไดกระเบื้อง ลูกค้าเดินผ่านทั้งคืนและเจอสิ่งใหม่ทุกมุม", matter: "กรอบทอง ประตูแกะสลัก กระจกสี และเครื่องลายคราม บนผนังดำและกราฟฟิตี", light: "ห้องถูกคุมให้มืด แสงอำพันลอดใต้ที่นั่ง และวัตถุแต่ละชิ้นได้แสงเหมือนเวทีเล็กๆ ของตัวเอง" }
    },
    {
      id: "tankyu", name: "Tankyu", type: "Japanese Restaurant", cat: "restaurant",
      status: "built", imagery: "render", place: "", year: "", tone: "light",
      line: "Timber lattice and warm light, held low.",
      matter: "Walnut, textured plaster and washi screens, with a rust-red wall behind the counter.",
      room: "One long hall under a timber lattice ceiling, with the counter at its heart and booths and private rooms along the edges.",
      light: "Warm light falls through the lattice and glows along the counter, keeping the room low and calm.",
      draft: ["room", "light"],  /* DRAFT: written from the images, please confirm */
      cover: "tankyu-09", hero: "tankyu-12",
      story: ["W:tankyu-09", "T:room", "S:tankyu-01,tankyu-06", "T:matter", "F:tankyu-05", "P:tankyu-02,tankyu-03", "P:tankyu-10,tankyu-11", "W:tankyu-08", "T:light", "F:tankyu-04"],
      images: {
        "tankyu-09": { cap: "Counter" }, "tankyu-12": { cap: "Arrival at dusk", pos: "50% 60%" }, "tankyu-01": { cap: "Dining hall, timber lattice" },
        "tankyu-05": { cap: "Counter and booths" }, "tankyu-06": { cap: "Maple painting" }, "tankyu-04": { cap: "Terrace front" }, "tankyu-02": { cap: "Entry" },
        "tankyu-03": { cap: "Booth seating" }, "tankyu-10": { cap: "Private room" }, "tankyu-11": { cap: "Private room, ceiling" }, "tankyu-08": { cap: "Main hall" }
      },
      th: { type: "ร้านอาหารญี่ปุ่น", line: "ระแนงไม้และแสงอุ่น ในระดับที่ต่ำและนิ่ง", matter: "ไม้วอลนัต ปูนฉาบผิวหยาบ และฉากกระดาษวาชิ กับผนังสีสนิมแดงหลังเคาน์เตอร์", room: "ห้องยาวหนึ่งห้องใต้ฝ้าระแนงไม้ เคาน์เตอร์อยู่กลางห้อง บูธและห้องส่วนตัวเรียงอยู่ตามขอบ", light: "แสงอุ่นลอดผ่านระแนงและเรืองตามแนวเคาน์เตอร์ ห้องจึงต่ำและนิ่ง" }
    },
    {
      id: "koona", name: "Koona", type: "Café & Roastery", cat: "cafe",
      status: "built", imagery: "render", place: "", year: "", tone: "light",
      line: "Red timber, cut with yellow.",
      matter: "Red-brown timber panels, yellow steel edges, grey brick and exposed services, with the roaster in full view.",
      room: "Two floors around the roaster: a timber portal frames the counter, a red stair rises past the machines, and yellow booths sit above.",
      light: "Daylight from the street front, with linear lights tracing the yellow edges.",
      draft: ["room", "light"],  /* DRAFT: written from the images, please confirm */
      cover: "koona-06", hero: "koona-01",
      story: ["W:koona-06", "T:room", "S:koona-08,koona-04", "T:matter", "F:koona-05", "P:koona-09,koona-07", "R:koona-12", "L:koona-13", "P:koona-03,koona-02", "D:koona-11", "T:light", "F:koona-10"],
      images: {
        "koona-01": { cap: "Street front" }, "koona-08": { cap: "Counter" }, "koona-04": { cap: "Elevation" }, "koona-11": { cap: "Back bar" },
        "koona-05": { cap: "Roaster and stair" }, "koona-10": { cap: "Ground floor" }, "koona-07": { cap: "Counter and roaster" }, "koona-09": { cap: "Grinders" },
        "koona-06": { cap: "Corner portal" }, "koona-12": { cap: "Booths" }, "koona-03": { cap: "Entrance" }, "koona-13": { cap: "Upper floor" }, "koona-02": { cap: "Façade" }
      },
      th: { type: "คาเฟ่และโรงคั่วกาแฟ", line: "ไม้แดง ตัดด้วยสีเหลือง", matter: "แผ่นไม้สีน้ำตาลแดง ขอบเหล็กสีเหลือง อิฐเทา และงานระบบเปลือย โดยมีเครื่องคั่วอยู่ในสายตาเต็มที่", room: "สองชั้นที่ล้อมรอบเครื่องคั่ว กรอบไม้รับเคาน์เตอร์ บันไดสีแดงไต่ผ่านเครื่องจักร และบูธสีเหลืองอยู่ชั้นบน", light: "แสงธรรมชาติจากหน้าร้านริมถนน และไฟเส้นที่วิ่งตามขอบสีเหลือง" }
    },
    {
      id: "mien-thonglor", name: "Mien Thonglor", type: "Jazz Bar", cat: "bar",
      status: "built", imagery: "render", place: "", year: "", tone: "dark",
      line: "Mid-century red, under amber light.",
      matter: "Oxblood walls, velvet curtains, walnut and brass, with round cream panels and mirror balls.",
      room: "A stage at one end, a long bar at the other and small tables between, so the whole room turns toward the music.",
      light: "Amber from the bottle wall and table lamps, with mirror balls catching the stage.",
      draft: ["room", "light"],  /* DRAFT: written from the images, please confirm */
      cover: "mien-01", hero: "mien-01",
      story: ["W:mien-08", "T:room", "S:mien-06,mien-11", "T:matter", "F:mien-09", "P:mien-02,mien-04", "R:mien-05", "P:mien-07,mien-03", "T:light", "F:mien-10"],
      images: {
        "mien-01": { cap: "Stage" }, "mien-08": { cap: "Bar" }, "mien-06": { cap: "Banquette" }, "mien-09": { cap: "Lounge" }, "mien-11": { cap: "Reception" },
        "mien-10": { cap: "Room toward the bar" }, "mien-02": { cap: "Stage, side" }, "mien-04": { cap: "Stage and city" }, "mien-05": { cap: "Front window" },
        "mien-07": { cap: "Stage to bar" }, "mien-03": { cap: "Bar and stage" }
      },
      th: { type: "แจ๊สบาร์", line: "สีแดงแบบมิดเซนจูรี ใต้แสงอำพัน", matter: "ผนังสีแดงเลือดนก ม่านกำมะหยี่ ไม้วอลนัต และทองเหลือง กับแผงกลมสีครีมและมิร์เรอร์บอล", room: "เวทีอยู่ปลายด้านหนึ่ง บาร์ยาวอยู่อีกด้าน และโต๊ะเล็กอยู่ระหว่างกลาง ทั้งห้องจึงหันหาดนตรี", light: "แสงอำพันจากผนังขวดและโคมโต๊ะ มิร์เรอร์บอลรับแสงจากเวที" }
    },
    {
      id: "table-of-contents", name: "Table of Contents", type: "Café", cat: "cafe",
      status: "built", imagery: "render", place: "", year: "", tone: "light",
      line: "Pop colour inside a raw shell.",
      matter: "Bare concrete and white brick, with steel, pink floors and furniture in red, blue and green.",
      room: "An open floor broken by arches, a spiral stair and curved walls, with corners for working, meeting and lounging.",
      light: "Bright and even: daylight from the windows, with spots picking out the colour of red sofas, blue floors and orange rings.",
      draft: ["room", "light"],  /* DRAFT: written from the images, please confirm */
      cover: "toc-06", hero: "toc-01",
      story: ["W:toc-04", "T:room", "S:toc-06,toc-02", "T:matter", "F:toc-07", "P:toc-11,toc-10", "R:toc-05", "L:toc-13", "P:toc-08,toc-09", "W:toc-03", "T:light", "F:toc-12"],
      images: {
        "toc-01": { cap: "Façade" }, "toc-07": { cap: "Upper floor" }, "toc-04": { cap: "Blue room" }, "toc-06": { cap: "Spiral stair" }, "toc-02": { cap: "Elevation" },
        "toc-03": { cap: "Ground floor" }, "toc-11": { cap: "Red sofa" }, "toc-10": { cap: "Game table" }, "toc-05": { cap: "Steel counter" }, "toc-12": { cap: "Upper lounge" },
        "toc-08": { cap: "Relief wall" }, "toc-09": { cap: "Curtain room" }, "toc-13": { cap: "Lilac portal" }
      },
      th: { type: "คาเฟ่", line: "สีสันแบบป๊อป ในโครงอาคารดิบ", matter: "คอนกรีตเปลือยและอิฐขาว กับสเตนเลส พื้นสีชมพู และเฟอร์นิเจอร์สีแดง น้ำเงิน และเขียว", room: "พื้นที่เปิดที่ถูกแบ่งด้วยซุ้มโค้ง บันไดเวียน และผนังโค้ง มีมุมสำหรับทำงาน นัดคุย และนั่งพัก", light: "สว่างและสม่ำเสมอ แสงธรรมชาติจากหน้าต่าง กับไฟส่องที่เน้นสีของโซฟาแดง พื้นสีน้ำเงิน และวงสีส้ม" }
    },
    {
      id: "monnaie", name: "Monnaie", type: "Bakery & Café", cat: "cafe",
      status: "built", imagery: "render", place: "", year: "", tone: "light",
      line: "A shophouse bakery, told in rabbits and bread.",
      matter: "Pale oak, terracotta floor tile, red-and-white check, saffron-yellow tile on the shopfront, with pink and red accents.",
      room: "Bread on show from the door: timber shelves line the walls, a checkered island holds the centre, a mezzanine of pink and yellow chairs looks down, and a baking workshop sits behind timber frames.",
      light: "Warm and soft: a glowing Monnaie globe over the island, pastry icons lit on a red frame, and daylight at the shopfront.",
      draft: ["room", "light"],  /* DRAFT: written from the images, please confirm */
      cover: "monnaie-03", hero: "monnaie-01",
      story: ["W:monnaie-03", "T:room", "S:monnaie-08,monnaie-05", "F:monnaie-06", "T:matter", "P:monnaie-02,monnaie-10", "W:monnaie-07", "T:light", "P:monnaie-09,monnaie-11"],
      images: {
        "monnaie-01": { cap: "Shopfront" }, "monnaie-03": { cap: "Bread island" }, "monnaie-08": { cap: "Shelving and globe sign" }, "monnaie-05": { cap: "Display table" },
        "monnaie-06": { cap: "Counter and pastry icons" }, "monnaie-02": { cap: "Bread Lover wall" }, "monnaie-10": { cap: "Rabbit mural bar" }, "monnaie-07": { cap: "Mezzanine" },
        "monnaie-09": { cap: "Yellow door" }, "monnaie-11": { cap: "Workshop entrance" }
      },
      th: { type: "เบเกอรีและคาเฟ่", line: "เบเกอรีในตึกแถว เล่าเรื่องด้วยกระต่ายและขนมปัง", matter: "ไม้โอ๊กสีอ่อน กระเบื้องดินเผา ลายตารางแดงขาว กระเบื้องสีเหลืองหญ้าฝรั่นที่หน้าร้าน และสีชมพูกับแดงแต่งแต้ม", room: "ขนมปังโชว์ตั้งแต่ประตู ชั้นไม้เรียงตามผนัง เกาะลายตารางอยู่กลางร้าน ชั้นลอยมีเก้าอี้ชมพูและเหลืองมองลงมา และครัวเวิร์กช็อปอยู่หลังกรอบไม้", light: "แสงอุ่นนุ่ม ลูกโลกป้าย Monnaie เรืองแสงเหนือเกาะ ไอคอนขนมบนกรอบแดง และแสงธรรมชาติที่หน้าร้าน" }
    },
    {
      id: "stolen-sala", name: "Stolen Sala", type: "Café", cat: "cafe",
      status: "built", imagery: "render", place: "", year: "", tone: "light",
      line: "Pink resin on steel, in a white pavilion.",
      matter: "Translucent pink resin, brushed stainless steel, oak and ivory joinery.",
      room: "One white room around a pink counter, so the bar and the machines are the whole show.",
      light: "Daylight from tall windows; the pink counter glows against white and steel.",
      draft: ["room", "light"],  /* DRAFT: written from the images, please confirm */
      cover: "stolen-01", hero: "stolen-01",
      story: ["S:stolen-02,stolen-03", "T:room", "T:matter", "F:stolen-04", "D:stolen-05", "T:light", "W:stolen-06"],
      images: {
        "stolen-01": { cap: "Resin counter" }, "stolen-02": { cap: "Back bar" }, "stolen-03": { cap: "Resin and steel" }, "stolen-05": { cap: "Oak stool" },
        "stolen-04": { cap: "From above" }, "stolen-06": { cap: "Open to the sky" }
      },
      th: { type: "คาเฟ่", line: "เรซินสีชมพูบนสเตนเลส ในศาลาสีขาว", matter: "เรซินสีชมพูโปร่งแสง สเตนเลสแฮร์ไลน์ ไม้โอ๊ก และงานไม้สีงาช้าง", room: "ห้องสีขาวห้องเดียวรอบเคาน์เตอร์สีชมพู บาร์และเครื่องชงจึงเป็นจุดเด่นทั้งหมด", light: "แสงธรรมชาติจากหน้าต่างสูง เคาน์เตอร์ชมพูเด่นขึ้นบนพื้นสีขาวและเหล็ก" }
    },
    {
      id: "stream", name: "Stream", type: "Live Music Club", cat: "bar",
      status: "design", imagery: "render", place: "", year: "", tone: "dark",
      line: "A stage set in bronze.",
      matter: "Bronze fins, hammered metal, dark stone and brown leather, behind a perforated concrete front.",
      room: "A stage framed by vertical timber, a lounge of deep leather booths, and a long bar beneath a rippling ceiling.",
      light: "Kept low and golden, with light washing down the timber and grazing the wave ceiling.",
      draft: ["room", "light"],  /* DRAFT: written from the images, please confirm */
      cover: "stream-08", hero: "stream-09",
      story: ["W:stream-01", "T:room", "V:stream-04,stream-05", "T:matter", "F:stream-02", "S:stream-03,stream-10", "L:stream-07", "R:stream-08", "T:light", "F:stream-06"],
      images: {
        "stream-09": { cap: "Main hall" }, "stream-01": { cap: "Façade at dusk", pos: "50% 55%" }, "stream-04": { cap: "Bar wall" }, "stream-05": { cap: "Stage" },
        "stream-10": { cap: "Leather banquette" }, "stream-02": { cap: "Stage, bronze fins" }, "stream-03": { cap: "Bar" }, "stream-07": { cap: "Stone bar edge" },
        "stream-06": { cap: "Entrance" }, "stream-08": { cap: "Stage from the floor" }
      },
      th: { type: "ไลฟ์มิวสิกคลับ", line: "เวทีที่ตั้งอยู่ในสีบรอนซ์", matter: "ครีบบรอนซ์ โลหะตีลาย หินสีเข้ม และหนังสีน้ำตาล หลังฟาซาดคอนกรีตเจาะรู", room: "เวทีที่มีกรอบเป็นไม้แนวตั้ง เลานจ์โซฟาหนังลึก และบาร์ยาวใต้ฝ้าลอนคลื่น", light: "คุมให้ต่ำและเป็นสีทอง แสงไล้ลงตามไม้และกวาดผ่านฝ้าลอนคลื่น" }
    },
    {
      id: "kkh", name: "KKH", type: "Residence", cat: "residence",
      status: "design", imagery: "render", place: "", year: "", tone: "light",
      line: "Oak, stone and soft daylight.",
      matter: "Oak panelling, split-face limestone and lime plaster, opened to the garden.",
      room: "Rooms open to the garden through a stone portal and wide glass, with timber and stone carried from outside in.",
      light: "Daylight through the trees, falling in patterns across stone walls and timber floors.",
      draft: ["room", "light"],  /* DRAFT: written from the images, please confirm */
      cover: "kkh-01", hero: "kkh-06",
      story: ["W:kkh-07", "T:room", "S:kkh-02,kkh-12", "T:matter", "F:kkh-01", "P:kkh-08,kkh-05", "R:kkh-10", "D:kkh-14", "L:kkh-13", "P:kkh-09,kkh-11", "W:kkh-04", "T:light", "F:kkh-03"],
      images: {
        "kkh-06": { cap: "Arrival" }, "kkh-07": { cap: "Living room" }, "kkh-02": { cap: "Dining" }, "kkh-10": { cap: "Bedroom" }, "kkh-01": { cap: "Court" },
        "kkh-08": { cap: "Dining hall" }, "kkh-14": { cap: "Bath" }, "kkh-12": { cap: "Window niche" }, "kkh-13": { cap: "Listening room" }, "kkh-09": { cap: "Study" },
        "kkh-05": { cap: "Kitchen" }, "kkh-11": { cap: "Family table" }, "kkh-04": { cap: "Entry screen" }, "kkh-03": { cap: "Garden front" }
      },
      th: { type: "บ้านพักอาศัย", line: "ไม้โอ๊ก หิน และแสงธรรมชาติที่นุ่มนวล", matter: "ผนังกรุไม้โอ๊ก หินปูนผิวแตกธรรมชาติ และปูนฉาบ เปิดรับสวนรอบบ้าน", room: "ห้องต่าง ๆ เปิดสู่สวนผ่านซุ้มหินและกระจกบานกว้าง ไม้และหินต่อเนื่องจากภายนอกเข้าสู่ภายใน", light: "แสงธรรมชาติลอดผ่านต้นไม้ ตกเป็นลวดลายบนผนังหินและพื้นไม้" }
    },
    {
      id: "khao-soi-song-wat", name: "Khao Soi Song Wat", type: "Restaurant", cat: "restaurant",
      status: "design", imagery: "render", place: "", year: "", tone: "light",
      line: "An old shophouse, kept warm and bright.",
      matter: "Lime-washed walls, arched windows, dark green ironwork and a collage mural.",
      room: "A tall dining hall behind arched windows, with a bright mural on one wall and a mix of tables, banquettes and bar seats.",
      light: "Daylight through the arches, with pendant rings overhead.",
      draft: ["room", "light"],  /* DRAFT: written from the images, please confirm */
      cover: "kssw-07", hero: "kssw-06",
      story: ["W:kssw-05", "T:room", "S:kssw-01,kssw-02", "T:matter", "F:kssw-07", "P:kssw-04,kssw-09", "R:kssw-03", "L:kssw-08", "T:light", "F:kssw-10"],
      images: {
        "kssw-06": { cap: "Upper dining hall" }, "kssw-05": { cap: "Mural wall" }, "kssw-01": { cap: "Ground floor" }, "kssw-04": { cap: "Banquette" },
        "kssw-02": { cap: "Shophouse façade" }, "kssw-10": { cap: "Hall toward the windows" }, "kssw-07": { cap: "Arched windows" }, "kssw-09": { cap: "High tables" },
        "kssw-03": { cap: "Entrance" }, "kssw-08": { cap: "Table setting" }
      },
      th: { type: "ร้านอาหาร", line: "ตึกแถวเก่า ที่ยังอบอุ่นและสว่าง", matter: "ผนังปูนสีอ่อน หน้าต่างโค้ง งานเหล็กสีเขียวเข้ม และจิตรกรรมคอลลาจบนผนัง", room: "ห้องอาหารเพดานสูงหลังหน้าต่างโค้ง มีภาพวาดสีสดบนผนังหนึ่งด้าน และที่นั่งหลายแบบทั้งโต๊ะ เบาะยาว และบาร์", light: "แสงธรรมชาติลอดผ่านหน้าต่างโค้ง กับโคมวงแหวนเหนือศีรษะ" }
    },
    {
      id: "house-885", name: "House 885", type: "Residence", cat: "residence",
      status: "design", imagery: "render", place: "", year: "", tone: "light",
      line: "Ivory stone, set on water.",
      matter: "Ivory limestone, green marble, bronze screens and timber soffits around reflecting pools.",
      room: "Arcades and reflecting pools lead to tall living rooms finished in stone, marble and timber.",
      light: "Daylight off the water, softened by arches and screens.",
      draft: ["room", "light"],  /* DRAFT: written from the images, please confirm */
      cover: "h885-11", hero: "h885-04",
      story: ["W:h885-13", "T:room", "S:h885-14,h885-02", "T:matter", "F:h885-11", "P:h885-08,h885-10", "R:h885-09", "L:h885-03", "P:h885-07,h885-06", "W:h885-05", "T:light", "F:h885-12"],
      images: {
        "h885-04": { cap: "Garden front" }, "h885-14": { cap: "Sunken lounge" }, "h885-02": { cap: "Living room" }, "h885-08": { cap: "Dining room" },
        "h885-10": { cap: "Kitchen island" }, "h885-07": { cap: "Entrance" }, "h885-05": { cap: "Pool terrace" }, "h885-06": { cap: "Arrival court" },
        "h885-11": { cap: "Pool pavilion" }, "h885-13": { cap: "Water axis", pos: "50% 60%" }, "h885-03": { cap: "Living hall" }, "h885-09": { cap: "Colonnade" },
        "h885-12": { cap: "Reflecting pool" }, "h885-01": { cap: "From the garden" }
      },
      th: { type: "บ้านพักอาศัย", line: "หินสีงาช้าง วางอยู่บนผืนน้ำ", matter: "หินปูนสีงาช้าง หินอ่อนสีเขียว ฉากบรอนซ์ และฝ้าไม้ ล้อมสระสะท้อนเงา", room: "แนวซุ้มโค้งและสระสะท้อนเงานำไปสู่ห้องนั่งเล่นเพดานสูง ที่เก็บงานด้วยหิน หินอ่อน และไม้", light: "แสงธรรมชาติสะท้อนจากผิวน้ำ ถูกทำให้นุ่มลงด้วยซุ้มโค้งและฉากกั้น" }
    },
    {
      id: "kagego", name: "Kagego", type: "Japanese Restaurant", cat: "restaurant",
      status: "design", imagery: "render", place: "", year: "", tone: "dark",
      line: "Wabi-sabi, lit like paper.",
      matter: "Clay plaster, timber, rough stone and paper lanterns.",
      room: "A counter room and a dining room in timber, divided by screens, with a mountain landscape set into the back wall.",
      light: "Paper lanterns and a lit frame hang over the tables while the walls stay warm and dim.",
      draft: ["room", "light"],  /* DRAFT: written from the images, please confirm */
      cover: "kagego-01", hero: "kagego-01",
      story: ["S:kagego-03,kagego-04", "T:room", "T:matter", "F:kagego-07", "P:kagego-05,kagego-06", "T:light", "W:kagego-02"],
      images: {
        "kagego-01": { cap: "Counter under paper lanterns" }, "kagego-03": { cap: "Tables, glass wall" }, "kagego-02": { cap: "Counter" }, "kagego-05": { cap: "Counter, side" },
        "kagego-04": { cap: "Bonsai corner" }, "kagego-06": { cap: "Dining room" }, "kagego-07": { cap: "Mountain relief wall" }
      },
      th: { type: "ร้านอาหารญี่ปุ่น", line: "วาบิซาบิ ที่เรืองแสงเหมือนกระดาษ", matter: "ปูนดิน ไม้ หินผิวหยาบ และโคมกระดาษ", room: "ห้องเคาน์เตอร์และห้องอาหารที่เป็นงานไม้ คั่นด้วยฉาก และมีภาพทิวเขาฝังอยู่ในผนังด้านหลัง", light: "โคมกระดาษและกรอบไฟแขวนเหนือโต๊ะ ผนังคงความอุ่นและสลัว" }
    },
    {
      id: "rustic-work", name: "Rustic Work", type: "Restaurant & Bar", cat: "bar",
      status: "design", imagery: "render", place: "", year: "", tone: "dark",
      line: "Smoked oak and amber, kept dark.",
      matter: "Smoked oak, dark tile, bronze mesh and cage lanterns.",
      room: "A long dark room of bar, high tables and booths, reached through a narrow lit corridor.",
      light: "Neon signs and hanging bulbs against black, with the light kept on the tables.",
      draft: ["room", "light"],  /* DRAFT: written from the images, please confirm */
      cover: "rustic-02", hero: "rustic-02",
      story: ["W:rustic-01", "T:room", "S:rustic-03,rustic-06", "T:matter", "F:rustic-05", "T:light", "R:rustic-04"],
      images: {
        "rustic-02": { cap: "Stage" }, "rustic-01": { cap: "Bar" }, "rustic-03": { cap: "Dining floor" }, "rustic-05": { cap: "Sign wall" },
        "rustic-06": { cap: "Bronze corridor" }, "rustic-04": { cap: "Banquette" }
      },
      th: { type: "ร้านอาหารและบาร์", line: "ไม้โอ๊กรมควันและแสงอำพัน ในความมืด", matter: "ไม้โอ๊กรมควัน กระเบื้องสีเข้ม ตะแกรงบรอนซ์ และโคมโครงเหล็ก", room: "ห้องยาวโทนมืดที่มีบาร์ โต๊ะสูง และบูธ เข้าถึงผ่านทางเดินแคบที่มีไฟนำทาง", light: "ป้ายนีออนและหลอดไฟห้อยบนพื้นหลังสีดำ แสงตกอยู่ที่โต๊ะ" }
    },
    {
      id: "ribs", name: "Ribs", type: "Residence", cat: "residence",
      status: "design", imagery: "render", place: "", year: "", tone: "light",
      line: "Curved ribs of stone, over water.",
      matter: "Ivory stone columns, timber soffits and glass, with pools running under the house.",
      room: "Living spaces open onto the pool, with a sculptural stair rising over the water and a deep covered terrace.",
      light: "Open to the outside, so daylight comes off the pool and into the rooms.",
      draft: ["room", "light"],  /* DRAFT: written from the images, please confirm */
      cover: "ribs-05", hero: "ribs-01",
      story: ["W:ribs-02", "T:room", "S:ribs-04,ribs-05", "T:matter", "F:ribs-06", "T:light", "R:ribs-03"],
      images: {
        "ribs-02": { cap: "Garden front" }, "ribs-01": { cap: "Curved terraces" }, "ribs-04": { cap: "Water court" }, "ribs-05": { cap: "Stair over water" },
        "ribs-03": { cap: "Arrival court" }, "ribs-06": { cap: "Pool terrace" }
      },
      th: { type: "บ้านพักอาศัย", line: "ซี่โครงหินโค้ง เหนือผืนน้ำ", matter: "เสาหินสีงาช้าง ฝ้าไม้ และกระจก โดยมีสระน้ำไหลลอดใต้ตัวบ้าน", room: "พื้นที่นั่งเล่นเปิดออกสู่สระว่ายน้ำ บันไดรูปทรงประติมากรรมลอยเหนือผิวน้ำ และมีระเบียงหลังคาลึก", light: "เปิดรับภายนอก แสงธรรมชาติสะท้อนจากสระเข้าสู่ห้อง" }
    },
    {
      id: "table-of-contents-01", name: "Table of Contents 01", type: "Café", cat: "cafe",
      status: "design", imagery: "render", place: "", year: "", tone: "light",
      line: "Art and coffee in an industrial frame.",
      matter: "Raw concrete, a black steel grid, travertine and blue-and-white tile.",
      room: "A raw concrete floor with a round travertine counter at the centre and a white stair to the upper level.",
      light: "Daylight through glass block and windows, with paper-white pendants and blue tiles for colour.",
      draft: ["room", "light"],  /* DRAFT: written from the images, please confirm */
      cover: "toc01-06", hero: "toc01-01",
      story: ["W:toc01-14", "T:room", "S:toc01-04,toc01-02", "T:matter", "F:toc01-10", "P:toc01-07,toc01-05", "R:toc01-06", "L:toc01-08", "P:toc01-03,toc01-13", "F:toc01-15", "P:toc01-09,toc01-11", "R:toc01-16", "T:light", "W:toc01-12"],
      images: {
        "toc01-14": { cap: "Round counter" }, "toc01-01": { cap: "Shopfront" }, "toc01-04": { cap: "Window seats" }, "toc01-07": { cap: "Lounge and stair" },
        "toc01-02": { cap: "Scaffold façade" }, "toc01-06": { cap: "Travertine counter" }, "toc01-03": { cap: "Service counter" }, "toc01-13": { cap: "Menu screens" },
        "toc01-05": { cap: "Stair" }, "toc01-10": { cap: "Atrium" }, "toc01-08": { cap: "Blue relief" }, "toc01-17": { cap: "Front room" }, "toc01-09": { cap: "Pattern wall" },
        "toc01-15": { cap: "Atrium lanterns" }, "toc01-11": { cap: "Platform" }, "toc01-18": { cap: "Platform, side" }, "toc01-16": { cap: "Espresso counter" }, "toc01-12": { cap: "Along the glass" }
      },
      th: { type: "คาเฟ่", line: "ศิลปะและกาแฟ ในโครงแบบอินดัสเทรียล", matter: "คอนกรีตดิบ กริดเหล็กสีดำ หินทราเวอร์ทีน และกระเบื้องน้ำเงินขาว", room: "พื้นที่คอนกรีตเปลือย มีเคาน์เตอร์ทรงกลมหินทราเวอร์ทีนอยู่ตรงกลาง และบันไดสีขาวขึ้นสู่ชั้นบน", light: "แสงธรรมชาติผ่านบล็อกแก้วและหน้าต่าง กับโคมสีขาวและกระเบื้องสีน้ำเงินที่เติมสีสัน" }
    },
    {
      id: "paradolar", name: "Paradolar", type: "Residence", cat: "residence",
      status: "design", imagery: "render", place: "", year: "", tone: "light",
      line: "A long colonnade in ivory limestone.",
      matter: "Ivory limestone, arched colonnades and bronze-framed glass.",
      light: "Daylight along a deep arcade, against a façade in pale stone.",
      draft: ["room", "light"],  /* DRAFT: written from the images, please confirm */
      cover: "paradolar-01", hero: "paradolar-02",
      story: ["T:matter", "W:paradolar-01", "T:light", "R:paradolar-03"],
      images: { "paradolar-02": { cap: "Garden front" }, "paradolar-01": { cap: "Colonnade" }, "paradolar-03": { cap: "Arrival and garage" } },
      th: { type: "บ้านพักอาศัย", line: "แนวเสาโค้งยาว ในหินปูนสีงาช้าง", matter: "หินปูนสีงาช้าง แนวเสาโค้ง และกระจกกรอบบรอนซ์", light: "แสงธรรมชาติตามแนวซุ้มทางเดินลึก บนด้านหน้าอาคารหินสีอ่อน" }
    },
    {
      id: "house-08", name: "House 08", type: "Residence", cat: "residence",
      status: "design", imagery: "render", place: "", year: "", tone: "light",
      line: "Ivory panelling and warm oak, behind sheer light.",
      matter: "Oak veneer, ivory wall panelling, white marble, linen and jute, with brass inlays on the wardrobe doors and a green marble edge.",
      room: "An open floor of living, dining and a home bar under an arched niche, then a timber-lined suite: bedroom, TV wall and walk-in wardrobe.",
      light: "Daylight filtered through sheer curtains by day; paper lanterns and warm shelf light by night.",
      draft: ["room", "matter", "light"],  /* DRAFT: written from the images, please confirm */
      cover: "h08-05", hero: "h08-08",
      story: ["W:h08-05", "T:room", "S:h08-04,h08-03", "F:h08-06", "P:h08-02,h08-07", "T:matter", "W:h08-01", "P:h08-13,h08-10", "F:h08-11", "T:light", "S:h08-09,h08-12"],
      images: {
        "h08-08": { cap: "Living, dining and bar" }, "h08-05": { cap: "Living room" }, "h08-04": { cap: "Dining and home bar" }, "h08-03": { cap: "Arched bar niche" },
        "h08-06": { cap: "Leaf pendant" }, "h08-02": { cap: "TV wall" }, "h08-07": { cap: "From the bar" }, "h08-01": { cap: "Oak screen door" },
        "h08-13": { cap: "Walk-in wardrobe" }, "h08-10": { cap: "Bedroom TV wall" }, "h08-11": { cap: "Bedroom" }, "h08-09": { cap: "Through the slats" }, "h08-12": { cap: "Bedroom, section" }
      },
      th: { type: "บ้านพักอาศัย", line: "ผนังบัวสีงาช้างและไม้โอ๊คอุ่น หลังแสงผ้าม่านโปร่ง", matter: "ไม้โอ๊ค ผนังบัวสีงาช้าง หินอ่อนขาว ผ้าลินินและพรมปอ กับแผ่นทองเหลืองบนบานตู้เสื้อผ้าและขอบหินอ่อนเขียว", room: "ชั้นเปิดโล่งของห้องนั่งเล่น ห้องทานข้าว และบาร์ในซุ้มโค้ง ต่อด้วยห้องชุดที่บุไม้ทั้งห้องนอน ผนังทีวี และห้องแต่งตัว", light: "กลางวันแสงลอดผ่านผ้าม่านโปร่ง กลางคืนเป็นแสงโคมกระดาษและไฟอุ่นใต้ชั้นวาง" }
    },
    {
      id: "stolen-suan-plu", name: "Stolen Coffee at Suan-Plu", type: "Café", cat: "cafe",
      status: "design", imagery: "render", place: "Suan Plu, Bangkok", year: "", tone: "dark",
      line: "A coffee bar fitted into an old garage, behind a blue awning.",
      matter: "Reclaimed red brick, textured plaster, a terrazzo bar, brushed stainless steel, blue-grey folding frames and curtains, under a perforated black metal ceiling.",
      room: "The old garage keeps its structure and roof; the floor is raised and a single bar runs the length of it, open to the street through folding glass doors.",
      light: "Track lights between the ceiling bays and a warm strip under the bar; by day, leaf shadow from the street.",
      draft: ["room", "matter", "light"],  /* DRAFT: written from the images, please confirm */
      cover: "ssp-01", hero: "ssp-02",
      story: ["W:ssp-01", "T:room", "S:ssp-03,ssp-04", "T:matter", "F:ssp-05", "T:light", "D:ssp-06"],
      images: {
        "ssp-01": { cap: "Façade, folding doors open" }, "ssp-02": { cap: "Bar and perforated ceiling" }, "ssp-03": { cap: "Espresso bar" },
        "ssp-04": { cap: "Product wall" }, "ssp-05": { cap: "Plaster, steel and curtain" }, "ssp-06": { cap: "Door handle" }
      },
      th: { type: "คาเฟ่", line: "บาร์กาแฟในโรงรถเก่า หลังกันสาดสีฟ้า", matter: "อิฐแดงเก่า ปูนฉาบผิวหยาบ บาร์เทอราซโซ สแตนเลสขัดลาย กรอบบานพับและผ้าม่านสีฟ้าเทา ใต้ฝ้าเหล็กเจาะรูสีดำ", room: "โรงรถเก่าเก็บโครงสร้างและหลังคาเดิมไว้ ยกพื้นขึ้น แล้ววางบาร์ยาวเส้นเดียว เปิดออกสู่ถนนด้วยประตูกระจกบานพับ", light: "ไฟรางระหว่างช่องฝ้าและไฟอุ่นใต้บาร์ กลางวันมีเงาใบไม้จากถนน" }
    },
    {
      id: "a-day-off", name: "A Day Off", type: "Café", cat: "cafe",
      status: "design", imagery: "render", place: "", year: "", tone: "light",
      line: "A timber-lidded pavilion, open to the hills.",
      matter: "Walnut slats on the roof edge and ceiling, walnut joinery, hand-textured plaster, cream stone tiles at the entrance, cane chairs and a stone-topped bar.",
      room: "One long timber lid over a glass room: the bar on the solid side, tables along the glazing, and the terrace and umbrellas outside facing the view.",
      light: "Low evening sun across the floor and through leaves; inside, paper pendants and a warm strip under the bar.",
      draft: ["room", "matter", "light"],  /* DRAFT: written from the images, please confirm */
      cover: "ado-11", hero: "ado-03",
      story: ["W:ado-06", "T:room", "S:ado-07,ado-01", "F:ado-04", "T:matter", "P:ado-08,ado-05", "W:ado-02", "T:light", "S:ado-09,ado-10"],
      images: {
        "ado-06": { cap: "Terrace front" }, "ado-01": { cap: "Toward the terrace" }, "ado-08": { cap: "Glass front" }, "ado-04": { cap: "Plaster wall and pendants" },
        "ado-07": { cap: "Bar and plaster block" }, "ado-05": { cap: "Corner" }, "ado-02": { cap: "Dining room" }, "ado-03": { cap: "Bar, facing the hills" },
        "ado-09": { cap: "Cane chairs" }, "ado-10": { cap: "Long façade" }, "ado-11": { cap: "Entrance" }
      },
      th: { type: "คาเฟ่", line: "ศาลาใต้หลังคาไม้ เปิดออกสู่ภูเขา", matter: "ระแนงไม้วอลนัทที่ขอบหลังคาและฝ้า งานไม้วอลนัท ผนังปูนฉาบผิวมือ กระเบื้องหินสีครีมที่ทางเข้า เก้าอี้หวาย และบาร์ท็อปหิน", room: "หลังคาไม้ยาวผืนเดียวคลุมห้องกระจก บาร์อยู่ฝั่งผนังทึบ โต๊ะเรียงตามแนวกระจก ด้านนอกเป็นลานร่มหันหน้าออกวิว", light: "แดดเย็นทอดผ่านพื้นและลอดใบไม้ ภายในเป็นโคมกระดาษและไฟอุ่นใต้บาร์" }
    }
  ]
};
