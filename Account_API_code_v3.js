const sha256 = (function(){
function sha256(input) {
  const str = unescape(encodeURIComponent(String(input)));
  const rotr = (v, n) => (v >>> n) | (v << (32 - n));
  const K = [], H = [];
  let primeCounter = 0;
  const isComposite = {};
  for (let c = 2; primeCounter < 64; c++) {
    if (!isComposite[c]) {
      for (let i = c * c; i < 313; i += c) isComposite[i] = true;
      if (primeCounter < 8) H[primeCounter] = (Math.pow(c, 1 / 2) * 4294967296) | 0;
      K[primeCounter++] = (Math.pow(c, 1 / 3) * 4294967296) | 0;
    }
  }
  const bytes = [];
  for (let i = 0; i < str.length; i++) bytes.push(str.charCodeAt(i));
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while ((bytes.length % 64) !== 56) bytes.push(0);
  const hi = Math.floor(bitLen / 4294967296), lo = bitLen >>> 0;
  bytes.push((hi >>> 24) & 255, (hi >>> 16) & 255, (hi >>> 8) & 255, hi & 255, (lo >>> 24) & 255, (lo >>> 16) & 255, (lo >>> 8) & 255, lo & 255);
  const h = H.slice(0);
  for (let j = 0; j < bytes.length; j += 64) {
    const w = new Array(64);
    for (let i = 0; i < 16; i++) w[i] = (bytes[j + i * 4] << 24) | (bytes[j + i * 4 + 1] << 16) | (bytes[j + i * 4 + 2] << 8) | bytes[j + i * 4 + 3];
    for (let i = 16; i < 64; i++) {
      const s0 = rotr(w[i - 15], 7) ^ rotr(w[i - 15], 18) ^ (w[i - 15] >>> 3);
      const s1 = rotr(w[i - 2], 17) ^ rotr(w[i - 2], 19) ^ (w[i - 2] >>> 10);
      w[i] = (w[i - 16] + s0 + w[i - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, hh] = h;
    for (let i = 0; i < 64; i++) {
      const S1 = rotr(e, 6) ^ rotr(e, 11) ^ rotr(e, 25);
      const ch = (e & f) ^ (~e & g);
      const t1 = (hh + S1 + ch + K[i] + w[i]) | 0;
      const S0 = rotr(a, 2) ^ rotr(a, 13) ^ rotr(a, 22);
      const mj = (a & b) ^ (a & c) ^ (b & c);
      const t2 = (S0 + mj) | 0;
      hh = g; g = f; f = e; e = (d + t1) | 0; d = c; c = b; b = a; a = (t1 + t2) | 0;
    }
    h[0] = (h[0] + a) | 0; h[1] = (h[1] + b) | 0; h[2] = (h[2] + c) | 0; h[3] = (h[3] + d) | 0;
    h[4] = (h[4] + e) | 0; h[5] = (h[5] + f) | 0; h[6] = (h[6] + g) | 0; h[7] = (h[7] + hh) | 0;
  }
  return h.map(x => ('00000000' + (x >>> 0).toString(16)).slice(-8)).join('');
}

return sha256;})();
const CATALOG = {"cats":{"mobiles":{"ar":"موبايلات","en":"Mobiles","icon":"mobile-screen"},"laptops":{"ar":"لابتوب وكمبيوتر","en":"Laptops & PCs","icon":"laptop"},"appliances":{"ar":"أجهزة منزلية","en":"Home appliances","icon":"blender"},"tv":{"ar":"شاشات وصوتيات","en":"TVs & audio","icon":"tv"},"furniture":{"ar":"موبيليا","en":"Furniture","icon":"couch"},"fashion":{"ar":"ملابس وأحذية","en":"Fashion","icon":"shirt"},"education":{"ar":"تعليم وكورسات","en":"Education","icon":"graduation-cap"},"medical":{"ar":"طب الأسنان والعيادات","en":"Dental & clinics","icon":"tooth"},"travel":{"ar":"سفر وسياحة","en":"Travel","icon":"plane"},"auto":{"ar":"قطع غيار وخدمة سيارات","en":"Auto care","icon":"car"},"sports":{"ar":"رياضة وجيم","en":"Sports & gym","icon":"dumbbell"},"optics":{"ar":"نظارات وبصريات","en":"Optics","icon":"glasses"},"solar":{"ar":"طاقة شمسية","en":"Solar energy","icon":"solar-panel"},"gaming":{"ar":"ألعاب فيديو","en":"Gaming","icon":"gamepad"},"baby":{"ar":"مستلزمات أطفال","en":"Baby & kids","icon":"baby-carriage"},"motors":{"ar":"موتوسيكلات وعجل","en":"Bikes & scooters","icon":"motorcycle"},"jewelry":{"ar":"ذهب ومجوهرات","en":"Jewellery","icon":"gem"},"kitchen":{"ar":"مطابخ وأدوات","en":"Kitchens","icon":"kitchen-set"}},"merchants":[{"id":"M001","ar":"إسماعيلية للإلكترونيات","en":"Ismailia Electronics","cat":"appliances","city_ar":"الإسماعيلية","city_en":"Ismailia","color":"#0F766E","rating":4.5,"reviews":1340,"since":2021,"branches":13,"products":[{"id":"M001-P01","ar":"ثلاجة نوفروست 18 قدم","en":"18 cu.ft no-frost fridge","price":28000,"sale":0,"zero":true,"hot":false,"stock":40},{"id":"M001-P02","ar":"ميكروويف 30 لتر بالشواية","en":"30L grill microwave","price":5549,"sale":10,"zero":false,"hot":false,"stock":60},{"id":"M001-P03","ar":"تكييف سبليت 1.5 حصان إنفرتر","en":"1.5HP inverter split AC","price":36949,"sale":0,"zero":false,"hot":true,"stock":20},{"id":"M001-P04","ar":"بوتاجاز 5 شعلة ستانلس","en":"5-burner stainless cooker","price":17449,"sale":0,"zero":false,"hot":false,"stock":3},{"id":"M001-P05","ar":"مبرد مياه بثلاث حنفيات","en":"3-tap water dispenser","price":7150,"sale":0,"zero":true,"hot":false,"stock":12},{"id":"M001-P06","ar":"ديب فريزر 7 درج","en":"7-drawer upright freezer","price":20750,"sale":0,"zero":false,"hot":false,"stock":12},{"id":"M001-P07","ar":"مكنسة كهربائية 2200 وات","en":"2200W vacuum cleaner","price":4500,"sale":15,"zero":false,"hot":false,"stock":20},{"id":"M001-P08","ar":"تكييف 3 حصان بارد ساخن","en":"3HP hot/cold AC","price":53549,"sale":20,"zero":false,"hot":true,"stock":20},{"id":"M001-P09","ar":"سخان غاز 10 لتر","en":"10L gas water heater","price":5499,"sale":0,"zero":false,"hot":true,"stock":40},{"id":"M001-P10","ar":"غسالة أطباق 12 فرد","en":"12-place dishwasher","price":24299,"sale":0,"zero":false,"hot":false,"stock":20}]},{"id":"M002","ar":"القناة للموبيليا","en":"Canal Furniture","cat":"furniture","city_ar":"الإسماعيلية","city_en":"Ismailia","color":"#9A3412","rating":4.7,"reviews":1543,"since":2008,"branches":1,"products":[{"id":"M002-P01","ar":"كرسي مكتب طبي","en":"Ergonomic office chair","price":6700,"sale":15,"zero":false,"hot":false,"stock":5},{"id":"M002-P02","ar":"نيش وبوفيه","en":"Display cabinet & buffet","price":29299,"sale":15,"zero":false,"hot":false,"stock":20},{"id":"M002-P03","ar":"أنتريه مودرن 3 قطع","en":"3-piece modern sofa set","price":38600,"sale":15,"zero":false,"hot":false,"stock":3},{"id":"M002-P04","ar":"مكتب ودولاب أطفال","en":"Kids desk & wardrobe","price":21749,"sale":0,"zero":false,"hot":false,"stock":5},{"id":"M002-P05","ar":"سفرة 8 كراسي","en":"8-chair dining set","price":60400,"sale":0,"zero":false,"hot":false,"stock":12},{"id":"M002-P06","ar":"غرفة نوم كاملة زان","en":"Complete beech bedroom","price":80349,"sale":0,"zero":false,"hot":true,"stock":3},{"id":"M002-P07","ar":"مرتبة طبية سوستة منفصلة","en":"Pocket-spring orthopaedic mattress","price":12799,"sale":0,"zero":false,"hot":false,"stock":5},{"id":"M002-P08","ar":"ركنة L شكل","en":"L-shaped corner sofa","price":37699,"sale":0,"zero":false,"hot":false,"stock":40}]},{"id":"M004","ar":"نيل موبايل","en":"Nile Mobile","cat":"mobiles","city_ar":"القاهرة","city_en":"Cairo","color":"#1D4ED8","rating":4.3,"reviews":2250,"since":2010,"branches":13,"products":[{"id":"M004-P01","ar":"موبايل نوڤا 5G ‏256 جيجا","en":"Nova 5G phone 256GB","price":14699,"sale":0,"zero":false,"hot":false,"stock":12},{"id":"M004-P02","ar":"تابلت تاب 11 بوصة","en":"Tab 11-inch tablet","price":12750,"sale":0,"zero":false,"hot":false,"stock":3},{"id":"M004-P03","ar":"موبايل إيكو 64 جيجا","en":"Eco phone 64GB","price":4699,"sale":0,"zero":true,"hot":false,"stock":40},{"id":"M004-P04","ar":"تابلت تعليمي للأطفال","en":"Kids learning tablet","price":4099,"sale":15,"zero":false,"hot":false,"stock":5},{"id":"M004-P05","ar":"موبايل بيكسل-إكس قابل للطي","en":"Pixel-X foldable phone","price":50700,"sale":0,"zero":false,"hot":false,"stock":40},{"id":"M004-P06","ar":"موبايل نوڤا لايت 128 جيجا","en":"Nova Lite phone 128GB","price":8399,"sale":0,"zero":true,"hot":false,"stock":60},{"id":"M004-P07","ar":"ساعة ذكية فيت 3","en":"Fit 3 smartwatch","price":4949,"sale":0,"zero":false,"hot":false,"stock":3}]},{"id":"M005","ar":"دلتا تك","en":"Delta Tech","cat":"laptops","city_ar":"المنصورة","city_en":"Mansoura","color":"#4338CA","rating":4.7,"reviews":515,"since":2020,"branches":6,"products":[{"id":"M005-P01","ar":"لابتوب ألترابوك 14 بوصة i7","en":"14\" ultrabook i7","price":40449,"sale":10,"zero":true,"hot":true,"stock":20},{"id":"M005-P02","ar":"شاشة كمبيوتر 27 بوصة 2K","en":"27\" 2K monitor","price":8699,"sale":0,"zero":false,"hot":false,"stock":60},{"id":"M005-P03","ar":"لابتوب أعمال 13 بوصة","en":"13\" business laptop","price":33049,"sale":15,"zero":false,"hot":false,"stock":60},{"id":"M005-P04","ar":"كيبورد وماوس لاسلكي","en":"Wireless keyboard & mouse","price":1950,"sale":0,"zero":true,"hot":true,"stock":20},{"id":"M005-P05","ar":"كمبيوتر مكتبي All-in-One","en":"All-in-one desktop","price":38500,"sale":25,"zero":false,"hot":false,"stock":20},{"id":"M005-P06","ar":"لابتوب جيمنج RTX ‏16 بوصة","en":"16\" RTX gaming laptop","price":77400,"sale":20,"zero":true,"hot":false,"stock":3},{"id":"M005-P07","ar":"طابعة ليزر واي فاي","en":"Wi-Fi laser printer","price":6900,"sale":0,"zero":false,"hot":false,"stock":5}]},{"id":"M006","ar":"بيت الأجهزة","en":"Appliance House","cat":"appliances","city_ar":"الجيزة","city_en":"Giza","color":"#0E7490","rating":4.3,"reviews":1781,"since":2016,"branches":7,"products":[{"id":"M006-P01","ar":"غسالة أطباق 12 فرد","en":"12-place dishwasher","price":22800,"sale":0,"zero":false,"hot":true,"stock":5},{"id":"M006-P02","ar":"بوتاجاز 5 شعلة ستانلس","en":"5-burner stainless cooker","price":15299,"sale":0,"zero":false,"hot":false,"stock":60},{"id":"M006-P03","ar":"ثلاجة نوفروست 18 قدم","en":"18 cu.ft no-frost fridge","price":33999,"sale":0,"zero":false,"hot":false,"stock":20},{"id":"M006-P04","ar":"مكنسة كهربائية 2200 وات","en":"2200W vacuum cleaner","price":4849,"sale":0,"zero":false,"hot":false,"stock":12},{"id":"M006-P05","ar":"ميكروويف 30 لتر بالشواية","en":"30L grill microwave","price":6900,"sale":0,"zero":false,"hot":false,"stock":40},{"id":"M006-P06","ar":"سخان غاز 10 لتر","en":"10L gas water heater","price":5750,"sale":10,"zero":false,"hot":true,"stock":40},{"id":"M006-P07","ar":"تكييف سبليت 1.5 حصان إنفرتر","en":"1.5HP inverter split AC","price":31199,"sale":0,"zero":false,"hot":false,"stock":60},{"id":"M006-P08","ar":"تكييف 3 حصان بارد ساخن","en":"3HP hot/cold AC","price":53450,"sale":0,"zero":false,"hot":false,"stock":3},{"id":"M006-P09","ar":"غسالة أوتوماتيك 9 كيلو","en":"9kg automatic washer","price":21900,"sale":0,"zero":false,"hot":true,"stock":3},{"id":"M006-P10","ar":"مبرد مياه بثلاث حنفيات","en":"3-tap water dispenser","price":6449,"sale":5,"zero":false,"hot":true,"stock":20}]},{"id":"M007","ar":"شاشتي","en":"Shashty Screens","cat":"tv","city_ar":"الإسكندرية","city_en":"Alexandria","color":"#7C3AED","rating":4.9,"reviews":2223,"since":2017,"branches":13,"products":[{"id":"M007-P01","ar":"حامل شاشة متحرك","en":"Full-motion TV mount","price":1100,"sale":20,"zero":false,"hot":false,"stock":8},{"id":"M007-P02","ar":"شاشة 55 بوصة 4K سمارت","en":"55\" 4K smart TV","price":19550,"sale":0,"zero":false,"hot":true,"stock":5},{"id":"M007-P03","ar":"شاشة 43 بوصة FHD","en":"43\" FHD TV","price":12200,"sale":0,"zero":false,"hot":false,"stock":8},{"id":"M007-P04","ar":"شاشة 75 بوصة 4K","en":"75\" 4K TV","price":60849,"sale":0,"zero":false,"hot":true,"stock":60},{"id":"M007-P05","ar":"ريسيفر 4K أندرويد","en":"4K Android receiver","price":2849,"sale":0,"zero":false,"hot":false,"stock":60},{"id":"M007-P06","ar":"شاشة 65 بوصة QLED","en":"65\" QLED TV","price":43699,"sale":0,"zero":false,"hot":false,"stock":8},{"id":"M007-P07","ar":"سماعة بلوتوث محمولة","en":"Portable Bluetooth speaker","price":2350,"sale":0,"zero":false,"hot":false,"stock":5},{"id":"M007-P08","ar":"بروجيكتور منزلي 1080p","en":"1080p home projector","price":14249,"sale":15,"zero":false,"hot":false,"stock":40},{"id":"M007-P09","ar":"ساوند بار 5.1 مع صب ووفر","en":"5.1 soundbar with subwoofer","price":8600,"sale":0,"zero":false,"hot":true,"stock":3}]},{"id":"M008","ar":"خشب ودهب","en":"Wood & Gold Furniture","cat":"furniture","city_ar":"دمياط","city_en":"Damietta","color":"#92400E","rating":4.4,"reviews":711,"since":2011,"branches":3,"products":[{"id":"M008-P01","ar":"مكتبة حائط خشب","en":"Wooden wall bookcase","price":10400,"sale":0,"zero":false,"hot":false,"stock":20},{"id":"M008-P02","ar":"مرتبة طبية سوستة منفصلة","en":"Pocket-spring orthopaedic mattress","price":14250,"sale":0,"zero":true,"hot":true,"stock":12},{"id":"M008-P03","ar":"نيش وبوفيه","en":"Display cabinet & buffet","price":26399,"sale":25,"zero":false,"hot":true,"stock":8},{"id":"M008-P04","ar":"كرسي مكتب طبي","en":"Ergonomic office chair","price":5949,"sale":10,"zero":true,"hot":false,"stock":3},{"id":"M008-P05","ar":"مكتب ودولاب أطفال","en":"Kids desk & wardrobe","price":21200,"sale":0,"zero":true,"hot":false,"stock":60},{"id":"M008-P06","ar":"ركنة L شكل","en":"L-shaped corner sofa","price":42950,"sale":20,"zero":true,"hot":false,"stock":5},{"id":"M008-P07","ar":"ترابيزة وسط وجنبيات","en":"Coffee & side tables","price":8749,"sale":0,"zero":false,"hot":true,"stock":8}]},{"id":"M009","ar":"ستايل هاوس","en":"Style House","cat":"fashion","city_ar":"القاهرة","city_en":"Cairo","color":"#BE185D","rating":4.7,"reviews":1177,"since":2013,"branches":10,"products":[{"id":"M009-P01","ar":"شنطة يد جلد","en":"Leather handbag","price":3250,"sale":10,"zero":false,"hot":false,"stock":20},{"id":"M009-P02","ar":"جاكيت جلد طبيعي","en":"Genuine leather jacket","price":5499,"sale":0,"zero":false,"hot":false,"stock":8},{"id":"M009-P03","ar":"بالطو صوف","en":"Wool overcoat","price":4950,"sale":20,"zero":false,"hot":false,"stock":40},{"id":"M009-P04","ar":"عباية مطرزة","en":"Embroidered abaya","price":3650,"sale":0,"zero":false,"hot":false,"stock":40},{"id":"M009-P05","ar":"ساعة يد كلاسيك","en":"Classic wristwatch","price":6400,"sale":25,"zero":true,"hot":true,"stock":40},{"id":"M009-P06","ar":"بدلة رجالي كلاسيك","en":"Men's classic suit","price":7800,"sale":10,"zero":false,"hot":false,"stock":60},{"id":"M009-P07","ar":"حذاء رياضي للجري","en":"Running sneakers","price":3200,"sale":5,"zero":true,"hot":false,"stock":20}]},{"id":"M010","ar":"أكاديمية المستقبل","en":"Future Academy","cat":"education","city_ar":"القاهرة","city_en":"Cairo","color":"#1E40AF","rating":4.7,"reviews":1477,"since":2014,"branches":6,"products":[{"id":"M010-P01","ar":"شهادة إدارة مشروعات","en":"Project management certificate","price":13100,"sale":0,"zero":false,"hot":false,"stock":60},{"id":"M010-P02","ar":"كورس لغة إنجليزية 6 مستويات","en":"English course (6 levels)","price":8550,"sale":10,"zero":true,"hot":false,"stock":5},{"id":"M010-P03","ar":"كورس ذكاء اصطناعي تطبيقي","en":"Applied AI course","price":21149,"sale":10,"zero":false,"hot":false,"stock":60},{"id":"M010-P04","ar":"دبلومة تحليل بيانات","en":"Data analytics diploma","price":18750,"sale":0,"zero":true,"hot":true,"stock":5},{"id":"M010-P05","ar":"كورس تصميم جرافيك","en":"Graphic design course","price":9450,"sale":0,"zero":true,"hot":false,"stock":60},{"id":"M010-P06","ar":"دبلومة برمجة Full-Stack","en":"Full-stack coding diploma","price":21899,"sale":0,"zero":true,"hot":false,"stock":20},{"id":"M010-P07","ar":"مصاريف ترم جامعي","en":"University term fees","price":44600,"sale":0,"zero":false,"hot":false,"stock":40},{"id":"M010-P08","ar":"كورس أمن معلومات","en":"Cybersecurity course","price":15149,"sale":20,"zero":false,"hot":false,"stock":3},{"id":"M010-P09","ar":"مصاريف مدرسة دولية (ترم)","en":"International school term","price":60349,"sale":20,"zero":false,"hot":false,"stock":12}]},{"id":"M011","ar":"ابتسامة كلينك","en":"Smile Dental Clinic","cat":"medical","city_ar":"الجيزة","city_en":"Giza","color":"#0891B2","rating":4.2,"reviews":1066,"since":2010,"branches":7,"products":[{"id":"M011-P01","ar":"زراعة سنة كاملة","en":"Single dental implant","price":17849,"sale":15,"zero":false,"hot":true,"stock":8},{"id":"M011-P02","ar":"جهاز سمع رقمي","en":"Digital hearing aid","price":25650,"sale":25,"zero":false,"hot":true,"stock":12},{"id":"M011-P03","ar":"تقويم أسنان شفاف","en":"Clear aligners treatment","price":55400,"sale":0,"zero":false,"hot":false,"stock":20},{"id":"M011-P04","ar":"علاج طبيعي (12 جلسة)","en":"Physiotherapy (12 sessions)","price":5850,"sale":0,"zero":false,"hot":false,"stock":20},{"id":"M011-P05","ar":"تبييض أسنان بالليزر","en":"Laser teeth whitening","price":5300,"sale":0,"zero":false,"hot":false,"stock":3},{"id":"M011-P06","ar":"تركيبات زيركون (4 وحدات)","en":"Zirconia crowns (4 units)","price":18500,"sale":5,"zero":false,"hot":false,"stock":60},{"id":"M011-P07","ar":"عملية تصحيح نظر بالليزر","en":"Laser vision correction","price":39900,"sale":0,"zero":false,"hot":false,"stock":5}]},{"id":"M012","ar":"رحلات الفيروز","en":"Turquoise Travel","cat":"travel","city_ar":"الغردقة","city_en":"Hurghada","color":"#0369A1","rating":4.4,"reviews":195,"since":2009,"branches":9,"products":[{"id":"M012-P01","ar":"تذكرة طيران دولي ذهاب وعودة","en":"International return flight","price":31449,"sale":0,"zero":false,"hot":false,"stock":40},{"id":"M012-P02","ar":"رحلة دهب 3 ليالي","en":"Dahab 3 nights","price":10350,"sale":25,"zero":false,"hot":true,"stock":40},{"id":"M012-P03","ar":"عمرة 15 يوم","en":"15-day Umrah package","price":72100,"sale":0,"zero":false,"hot":true,"stock":20},{"id":"M012-P04","ar":"رحلة الأقصر وأسوان نيلية","en":"Luxor & Aswan Nile cruise","price":19850,"sale":0,"zero":false,"hot":false,"stock":40},{"id":"M012-P05","ar":"رحلة سيوة 4 أيام","en":"Siwa 4-day trip","price":13649,"sale":20,"zero":false,"hot":false,"stock":8},{"id":"M012-P06","ar":"رحلة الغردقة 5 أيام شامل","en":"Hurghada 5 days all-inclusive","price":17949,"sale":15,"zero":false,"hot":false,"stock":12},{"id":"M012-P07","ar":"رحلة إسطنبول 6 أيام","en":"Istanbul 6-day trip","price":49149,"sale":0,"zero":false,"hot":true,"stock":3},{"id":"M012-P08","ar":"رحلة شرم الشيخ 4 ليالي","en":"Sharm El-Sheikh 4 nights","price":15499,"sale":0,"zero":false,"hot":false,"stock":60}]},{"id":"M013","ar":"أوتو كير برو","en":"AutoCare Pro","cat":"auto","city_ar":"القاهرة","city_en":"Cairo","color":"#B91C1C","rating":4.3,"reviews":1999,"since":2015,"branches":9,"products":[{"id":"M013-P01","ar":"بطارية عربية 70 أمبير","en":"70Ah car battery","price":4650,"sale":10,"zero":false,"hot":false,"stock":8},{"id":"M013-P02","ar":"صيانة 40 ألف كيلو شاملة","en":"40,000 km full service","price":8800,"sale":0,"zero":true,"hot":false,"stock":20},{"id":"M013-P03","ar":"طقم تيل فرامل وأسطوانات","en":"Brake pads & discs kit","price":6449,"sale":0,"zero":true,"hot":true,"stock":40},{"id":"M013-P04","ar":"حماية زجاج وفيلم حراري","en":"Window film & glass protection","price":6100,"sale":0,"zero":false,"hot":true,"stock":12},{"id":"M013-P05","ar":"نانو سيراميك كامل","en":"Full nano-ceramic coating","price":16299,"sale":0,"zero":false,"hot":false,"stock":8},{"id":"M013-P06","ar":"طقم 4 كاوتش 16 بوصة","en":"Set of 4 tyres 16\"","price":17500,"sale":15,"zero":false,"hot":false,"stock":12},{"id":"M013-P07","ar":"كاميرا عربية أمامية وخلفية","en":"Front & rear dash cam","price":2800,"sale":0,"zero":false,"hot":false,"stock":20},{"id":"M013-P08","ar":"شاشة أندرويد للعربية","en":"Android car head unit","price":4950,"sale":0,"zero":false,"hot":false,"stock":40}]},{"id":"M014","ar":"فيت زون","en":"FitZone Sports","cat":"sports","city_ar":"الإسكندرية","city_en":"Alexandria","color":"#15803D","rating":4.6,"reviews":654,"since":2013,"branches":4,"products":[{"id":"M014-P01","ar":"دراجة جبلية 29 بوصة","en":"29\" mountain bike","price":12349,"sale":0,"zero":false,"hot":false,"stock":20},{"id":"M014-P02","ar":"جهاز إليبتكال","en":"Elliptical trainer","price":16699,"sale":0,"zero":true,"hot":true,"stock":3},{"id":"M014-P03","ar":"طقم دمبلز قابل للتعديل","en":"Adjustable dumbbell set","price":8349,"sale":0,"zero":false,"hot":true,"stock":20},{"id":"M014-P04","ar":"مشاية كهربائية 2.5 حصان","en":"2.5HP treadmill","price":30500,"sale":0,"zero":true,"hot":true,"stock":12},{"id":"M014-P05","ar":"ترابيزة بينج بونج","en":"Table-tennis table","price":11149,"sale":0,"zero":true,"hot":false,"stock":60},{"id":"M014-P06","ar":"اشتراك جيم سنوي","en":"Annual gym membership","price":8749,"sale":0,"zero":true,"hot":false,"stock":20},{"id":"M014-P07","ar":"مالتي جيم منزلي","en":"Home multi-gym","price":34099,"sale":15,"zero":false,"hot":false,"stock":3}]},{"id":"M015","ar":"عين البصريات","en":"Ain Optics","cat":"optics","city_ar":"طنطا","city_en":"Tanta","color":"#0F766E","rating":4.5,"reviews":2191,"since":2005,"branches":14,"products":[{"id":"M015-P01","ar":"عدسات لاصقة سنة كاملة","en":"Contact lenses (1 year)","price":4300,"sale":10,"zero":false,"hot":false,"stock":20},{"id":"M015-P02","ar":"نظارة طبية بعدسات ضد الأزرق","en":"Blue-cut prescription glasses","price":2799,"sale":0,"zero":false,"hot":false,"stock":60},{"id":"M015-P03","ar":"عدسات تقدمية متعددة البؤر","en":"Progressive lenses","price":7950,"sale":0,"zero":false,"hot":true,"stock":60},{"id":"M015-P04","ar":"فحص نظر + نظارة أطفال","en":"Kids eye test + frames","price":2300,"sale":0,"zero":false,"hot":true,"stock":5},{"id":"M015-P05","ar":"نظارة شمس مستقطبة","en":"Polarised sunglasses","price":2000,"sale":0,"zero":false,"hot":false,"stock":40},{"id":"M015-P06","ar":"نظارة رياضية بمقاس طبي","en":"Prescription sports glasses","price":5900,"sale":0,"zero":false,"hot":false,"stock":40}]},{"id":"M016","ar":"شمس للطاقة","en":"Shams Solar","cat":"solar","city_ar":"أسيوط","city_en":"Assiut","color":"#CA8A04","rating":4.8,"reviews":1076,"since":2019,"branches":14,"products":[{"id":"M016-P01","ar":"سخان شمسي 200 لتر","en":"200L solar water heater","price":16549,"sale":0,"zero":false,"hot":true,"stock":8},{"id":"M016-P02","ar":"طلمبة ري بالطاقة الشمسية","en":"Solar irrigation pump","price":70199,"sale":20,"zero":false,"hot":false,"stock":20},{"id":"M016-P03","ar":"إنفرتر هايبرد 5 كيلو","en":"5kW hybrid inverter","price":30950,"sale":10,"zero":false,"hot":false,"stock":12},{"id":"M016-P04","ar":"منظومة شمسية منزلية 3 كيلو","en":"3kW home solar system","price":73799,"sale":10,"zero":false,"hot":false,"stock":12},{"id":"M016-P05","ar":"بطارية ليثيوم 5 كيلووات","en":"5kWh lithium battery","price":44850,"sale":20,"zero":false,"hot":true,"stock":60},{"id":"M016-P06","ar":"كشاف شمسي للأسطح (طقم 4)","en":"Solar flood lights (set of 4)","price":3399,"sale":0,"zero":false,"hot":true,"stock":3},{"id":"M016-P07","ar":"منظومة 5 كيلو أون جريد","en":"5kW on-grid system","price":107599,"sale":0,"zero":false,"hot":false,"stock":20}]},{"id":"M017","ar":"جيم أرينا","en":"Game Arena","cat":"gaming","city_ar":"القاهرة","city_en":"Cairo","color":"#6D28D9","rating":4.7,"reviews":1298,"since":2012,"branches":8,"products":[{"id":"M017-P01","ar":"كرسي جيمنج","en":"Gaming chair","price":11349,"sale":10,"zero":false,"hot":false,"stock":8},{"id":"M017-P02","ar":"جهاز ألعاب الجيل الجديد","en":"Next-gen game console","price":31449,"sale":5,"zero":true,"hot":false,"stock":5},{"id":"M017-P03","ar":"شاشة جيمنج 165 هرتز","en":"165Hz gaming monitor","price":13200,"sale":25,"zero":true,"hot":false,"stock":3},{"id":"M017-P04","ar":"دراع تحكم لاسلكي","en":"Wireless controller","price":3050,"sale":0,"zero":false,"hot":false,"stock":5},{"id":"M017-P05","ar":"جهاز ألعاب محمول","en":"Handheld game console","price":19400,"sale":20,"zero":false,"hot":false,"stock":3},{"id":"M017-P06","ar":"كمبيوتر جيمنج متجمع","en":"Custom gaming PC","price":71149,"sale":10,"zero":false,"hot":true,"stock":20},{"id":"M017-P07","ar":"سماعة جيمنج 7.1","en":"7.1 gaming headset","price":2549,"sale":0,"zero":true,"hot":false,"stock":3},{"id":"M017-P08","ar":"نظارة واقع افتراضي","en":"VR headset","price":21899,"sale":0,"zero":false,"hot":false,"stock":12}]},{"id":"M018","ar":"عالم البيبي","en":"Baby World","cat":"baby","city_ar":"الزقازيق","city_en":"Zagazig","color":"#DB2777","rating":4.4,"reviews":2152,"since":2015,"branches":14,"products":[{"id":"M018-P01","ar":"عربية أطفال 3 في 1","en":"3-in-1 baby stroller","price":9150,"sale":0,"zero":true,"hot":false,"stock":12},{"id":"M018-P02","ar":"سرير أطفال خشب","en":"Wooden baby cot","price":8699,"sale":0,"zero":true,"hot":true,"stock":8},{"id":"M018-P03","ar":"كرسي عربية للأطفال","en":"Child car seat","price":6400,"sale":0,"zero":true,"hot":false,"stock":12},{"id":"M018-P04","ar":"عجلة أطفال كهربائية","en":"Kids electric ride-on","price":8450,"sale":0,"zero":true,"hot":false,"stock":3},{"id":"M018-P05","ar":"غرفة أطفال كاملة","en":"Complete kids bedroom","price":48850,"sale":10,"zero":false,"hot":true,"stock":12},{"id":"M018-P06","ar":"جهاز مراقبة أطفال بالكاميرا","en":"Video baby monitor","price":4450,"sale":0,"zero":false,"hot":false,"stock":20},{"id":"M018-P07","ar":"كرسي أكل أطفال","en":"Baby high chair","price":2899,"sale":20,"zero":false,"hot":false,"stock":20}]},{"id":"M019","ar":"سبيد موتورز","en":"Speed Motors","cat":"motors","city_ar":"بني سويف","city_en":"Beni Suef","color":"#C2410C","rating":4.5,"reviews":487,"since":2021,"branches":13,"products":[{"id":"M019-P01","ar":"تروسيكل بضاعة","en":"Cargo tricycle","price":80750,"sale":0,"zero":true,"hot":false,"stock":8},{"id":"M019-P02","ar":"عجلة سباق كربون","en":"Carbon road bike","price":55300,"sale":0,"zero":true,"hot":false,"stock":12},{"id":"M019-P03","ar":"سكوتر كهربائي 350 وات","en":"350W electric scooter","price":19799,"sale":0,"zero":true,"hot":false,"stock":3},{"id":"M019-P04","ar":"موتوسيكل 150 سي سي","en":"150cc motorcycle","price":58349,"sale":10,"zero":false,"hot":false,"stock":40},{"id":"M019-P05","ar":"خوذة وجاكيت حماية","en":"Helmet & protective jacket","price":3949,"sale":0,"zero":true,"hot":true,"stock":8},{"id":"M019-P06","ar":"فيسبا 125 سي سي","en":"125cc scooter","price":52900,"sale":0,"zero":false,"hot":true,"stock":60},{"id":"M019-P07","ar":"عجلة كهربائية","en":"Electric bicycle","price":29850,"sale":0,"zero":true,"hot":false,"stock":12}]},{"id":"M020","ar":"لؤلؤة الصاغة","en":"Pearl Jewellers","cat":"jewelry","city_ar":"القاهرة","city_en":"Cairo","color":"#A16207","rating":4.4,"reviews":2225,"since":2009,"branches":9,"products":[{"id":"M020-P01","ar":"سلسلة فضة استرليني","en":"Sterling silver necklace","price":2849,"sale":10,"zero":false,"hot":false,"stock":3},{"id":"M020-P02","ar":"غويشة ذهب عيار 21","en":"21K gold bangle","price":35699,"sale":20,"zero":false,"hot":false,"stock":12},{"id":"M020-P03","ar":"أنسيال فضة بالحروف","en":"Silver name bracelet","price":2749,"sale":0,"zero":false,"hot":false,"stock":60},{"id":"M020-P04","ar":"دبلة ذهب عيار 21","en":"21K gold wedding band","price":23849,"sale":0,"zero":false,"hot":false,"stock":8},{"id":"M020-P05","ar":"طقم ذهب عيار 18","en":"18K gold jewellery set","price":44750,"sale":0,"zero":false,"hot":true,"stock":60},{"id":"M020-P06","ar":"خاتم سوليتير ألماظ","en":"Diamond solitaire ring","price":53000,"sale":0,"zero":false,"hot":false,"stock":8}]},{"id":"M021","ar":"مطابخ الريادة","en":"Riyada Kitchens","cat":"kitchen","city_ar":"6 أكتوبر","city_en":"6th of October","color":"#374151","rating":4.4,"reviews":924,"since":2010,"branches":1,"products":[{"id":"M021-P01","ar":"ماكينة قهوة إسبريسو","en":"Espresso machine","price":9800,"sale":0,"zero":false,"hot":false,"stock":5},{"id":"M021-P02","ar":"مطبخ خشب HPL ‏3 متر","en":"3m HPL wood kitchen","price":102299,"sale":0,"zero":true,"hot":false,"stock":5},{"id":"M021-P03","ar":"محضر طعام متعدد الوظائف","en":"Multi-function food processor","price":4899,"sale":10,"zero":false,"hot":false,"stock":3},{"id":"M021-P04","ar":"طقم سكاكين ستانلس","en":"Stainless knife set","price":2250,"sale":15,"zero":false,"hot":false,"stock":8},{"id":"M021-P05","ar":"قلاية هوائية 6 لتر","en":"6L air fryer","price":5400,"sale":0,"zero":false,"hot":false,"stock":12},{"id":"M021-P06","ar":"مطبخ ألوميتال كامل","en":"Complete aluminium kitchen","price":89399,"sale":10,"zero":false,"hot":false,"stock":3},{"id":"M021-P07","ar":"طقم حلل جرانيت 10 قطع","en":"10-piece granite cookware","price":5149,"sale":0,"zero":false,"hot":false,"stock":20},{"id":"M021-P08","ar":"شفاط مطبخ 90 سم","en":"90cm kitchen hood","price":6900,"sale":5,"zero":true,"hot":false,"stock":40}]},{"id":"M022","ar":"الصعيد موبايل","en":"Upper Egypt Mobile","cat":"mobiles","city_ar":"سوهاج","city_en":"Sohag","color":"#2563EB","rating":4.7,"reviews":1212,"since":2021,"branches":4,"products":[{"id":"M022-P01","ar":"تابلت تعليمي للأطفال","en":"Kids learning tablet","price":3950,"sale":0,"zero":true,"hot":true,"stock":60},{"id":"M022-P02","ar":"ساعة ذكية فيت 3","en":"Fit 3 smartwatch","price":4399,"sale":0,"zero":true,"hot":true,"stock":60},{"id":"M022-P03","ar":"تابلت تاب 11 بوصة","en":"Tab 11-inch tablet","price":9950,"sale":0,"zero":true,"hot":false,"stock":20},{"id":"M022-P04","ar":"موبايل إيكو 64 جيجا","en":"Eco phone 64GB","price":5300,"sale":0,"zero":true,"hot":true,"stock":40},{"id":"M022-P05","ar":"باور بانك 20000 مللي","en":"20,000mAh power bank","price":1300,"sale":0,"zero":false,"hot":true,"stock":20},{"id":"M022-P06","ar":"سماعات لاسلكية بعزل ضوضاء","en":"Noise-cancelling earbuds","price":3449,"sale":0,"zero":true,"hot":true,"stock":60},{"id":"M022-P07","ar":"موبايل نوڤا 5G ‏256 جيجا","en":"Nova 5G phone 256GB","price":18000,"sale":5,"zero":false,"hot":false,"stock":20},{"id":"M022-P08","ar":"موبايل أورا برو 512 جيجا","en":"Aura Pro phone 512GB","price":35199,"sale":0,"zero":false,"hot":true,"stock":3},{"id":"M022-P09","ar":"موبايل بيكسل-إكس قابل للطي","en":"Pixel-X foldable phone","price":52999,"sale":0,"zero":false,"hot":true,"stock":20}]},{"id":"M023","ar":"سمارت هوم ستور","en":"Smart Home Store","cat":"tv","city_ar":"القاهرة الجديدة","city_en":"New Cairo","color":"#7E22CE","rating":4.3,"reviews":2123,"since":2020,"branches":14,"products":[{"id":"M023-P01","ar":"شاشة 65 بوصة QLED","en":"65\" QLED TV","price":44199,"sale":0,"zero":true,"hot":false,"stock":3},{"id":"M023-P02","ar":"حامل شاشة متحرك","en":"Full-motion TV mount","price":1349,"sale":0,"zero":true,"hot":true,"stock":8},{"id":"M023-P03","ar":"شاشة 75 بوصة 4K","en":"75\" 4K TV","price":67449,"sale":25,"zero":false,"hot":false,"stock":60},{"id":"M023-P04","ar":"ريسيفر 4K أندرويد","en":"4K Android receiver","price":2900,"sale":0,"zero":false,"hot":false,"stock":3},{"id":"M023-P05","ar":"بروجيكتور منزلي 1080p","en":"1080p home projector","price":12400,"sale":0,"zero":true,"hot":true,"stock":40},{"id":"M023-P06","ar":"شاشة 55 بوصة 4K سمارت","en":"55\" 4K smart TV","price":19050,"sale":5,"zero":true,"hot":false,"stock":60},{"id":"M023-P07","ar":"شاشة 43 بوصة FHD","en":"43\" FHD TV","price":10049,"sale":0,"zero":true,"hot":false,"stock":5},{"id":"M023-P08","ar":"سماعة بلوتوث محمولة","en":"Portable Bluetooth speaker","price":1900,"sale":0,"zero":true,"hot":false,"stock":8}]},{"id":"M024","ar":"كمبيو سيتي","en":"Compu City","cat":"laptops","city_ar":"الإسكندرية","city_en":"Alexandria","color":"#3730A3","rating":4.3,"reviews":1177,"since":2009,"branches":2,"products":[{"id":"M024-P01","ar":"راوتر Wi-Fi 6 منزلي","en":"Wi-Fi 6 home router","price":4100,"sale":5,"zero":false,"hot":false,"stock":60},{"id":"M024-P02","ar":"لابتوب جيمنج RTX ‏16 بوصة","en":"16\" RTX gaming laptop","price":85199,"sale":0,"zero":true,"hot":false,"stock":3},{"id":"M024-P03","ar":"هارد SSD خارجي 1 تيرا","en":"1TB external SSD","price":3650,"sale":15,"zero":true,"hot":false,"stock":40},{"id":"M024-P04","ar":"كيبورد وماوس لاسلكي","en":"Wireless keyboard & mouse","price":2050,"sale":0,"zero":true,"hot":false,"stock":8},{"id":"M024-P05","ar":"شاشة كمبيوتر 27 بوصة 2K","en":"27\" 2K monitor","price":10200,"sale":0,"zero":true,"hot":false,"stock":20},{"id":"M024-P06","ar":"لابتوب طلابي 15.6 بوصة","en":"15.6\" student laptop","price":18199,"sale":0,"zero":false,"hot":true,"stock":5},{"id":"M024-P07","ar":"لابتوب ألترابوك 14 بوصة i7","en":"14\" ultrabook i7","price":42200,"sale":10,"zero":true,"hot":false,"stock":20},{"id":"M024-P08","ar":"كمبيوتر مكتبي All-in-One","en":"All-in-one desktop","price":30049,"sale":10,"zero":false,"hot":false,"stock":40},{"id":"M024-P09","ar":"طابعة ليزر واي فاي","en":"Wi-Fi laser printer","price":8550,"sale":0,"zero":true,"hot":false,"stock":40},{"id":"M024-P10","ar":"لابتوب أعمال 13 بوصة","en":"13\" business laptop","price":43649,"sale":0,"zero":false,"hot":false,"stock":60}]},{"id":"M025","ar":"هيلث بلس","en":"Health Plus Centre","cat":"medical","city_ar":"المنصورة","city_en":"Mansoura","color":"#0E7490","rating":4.5,"reviews":460,"since":2015,"branches":7,"products":[{"id":"M025-P01","ar":"زراعة سنة كاملة","en":"Single dental implant","price":16199,"sale":0,"zero":false,"hot":false,"stock":8},{"id":"M025-P02","ar":"عملية تصحيح نظر بالليزر","en":"Laser vision correction","price":36100,"sale":15,"zero":false,"hot":false,"stock":60},{"id":"M025-P03","ar":"تركيبات زيركون (4 وحدات)","en":"Zirconia crowns (4 units)","price":14899,"sale":10,"zero":false,"hot":false,"stock":12},{"id":"M025-P04","ar":"تبييض أسنان بالليزر","en":"Laser teeth whitening","price":5949,"sale":0,"zero":false,"hot":false,"stock":5},{"id":"M025-P05","ar":"باكدج كشف شامل","en":"Full health check-up","price":4249,"sale":10,"zero":false,"hot":false,"stock":8},{"id":"M025-P06","ar":"جهاز سمع رقمي","en":"Digital hearing aid","price":19900,"sale":0,"zero":false,"hot":false,"stock":20},{"id":"M025-P07","ar":"تقويم أسنان شفاف","en":"Clear aligners treatment","price":56650,"sale":20,"zero":false,"hot":false,"stock":40},{"id":"M025-P08","ar":"علاج طبيعي (12 جلسة)","en":"Physiotherapy (12 sessions)","price":6799,"sale":5,"zero":false,"hot":false,"stock":5}]},{"id":"M026","ar":"سفريات النخبة","en":"Elite Journeys","cat":"travel","city_ar":"القاهرة","city_en":"Cairo","color":"#075985","rating":4.2,"reviews":108,"since":2013,"branches":3,"products":[{"id":"M026-P01","ar":"رحلة الغردقة 5 أيام شامل","en":"Hurghada 5 days all-inclusive","price":14700,"sale":0,"zero":false,"hot":false,"stock":3},{"id":"M026-P02","ar":"رحلة شرم الشيخ 4 ليالي","en":"Sharm El-Sheikh 4 nights","price":12949,"sale":0,"zero":false,"hot":false,"stock":12},{"id":"M026-P03","ar":"رحلة الأقصر وأسوان نيلية","en":"Luxor & Aswan Nile cruise","price":20799,"sale":0,"zero":false,"hot":true,"stock":8},{"id":"M026-P04","ar":"تذكرة طيران دولي ذهاب وعودة","en":"International return flight","price":29550,"sale":20,"zero":false,"hot":false,"stock":3},{"id":"M026-P05","ar":"رحلة سيوة 4 أيام","en":"Siwa 4-day trip","price":15600,"sale":0,"zero":false,"hot":false,"stock":8},{"id":"M026-P06","ar":"رحلة إسطنبول 6 أيام","en":"Istanbul 6-day trip","price":49799,"sale":0,"zero":false,"hot":true,"stock":20},{"id":"M026-P07","ar":"رحلة دهب 3 ليالي","en":"Dahab 3 nights","price":7349,"sale":0,"zero":false,"hot":true,"stock":5}]},{"id":"M027","ar":"ركن الأناقة","en":"Elegance Corner","cat":"fashion","city_ar":"الإسكندرية","city_en":"Alexandria","color":"#9D174D","rating":4.5,"reviews":1021,"since":2014,"branches":2,"products":[{"id":"M027-P01","ar":"جاكيت جلد طبيعي","en":"Genuine leather jacket","price":7799,"sale":0,"zero":false,"hot":true,"stock":5},{"id":"M027-P02","ar":"شنطة يد جلد","en":"Leather handbag","price":2999,"sale":0,"zero":false,"hot":false,"stock":60},{"id":"M027-P03","ar":"فستان سهرة","en":"Evening dress","price":7050,"sale":10,"zero":false,"hot":false,"stock":20},{"id":"M027-P04","ar":"طقم شتوي أطفال","en":"Kids winter outfit","price":2100,"sale":0,"zero":false,"hot":false,"stock":60},{"id":"M027-P05","ar":"بدلة رجالي كلاسيك","en":"Men's classic suit","price":7800,"sale":0,"zero":false,"hot":true,"stock":3},{"id":"M027-P06","ar":"ساعة يد كلاسيك","en":"Classic wristwatch","price":7350,"sale":0,"zero":false,"hot":true,"stock":12},{"id":"M027-P07","ar":"بالطو صوف","en":"Wool overcoat","price":6199,"sale":25,"zero":false,"hot":false,"stock":20},{"id":"M027-P08","ar":"حذاء رياضي للجري","en":"Running sneakers","price":4600,"sale":0,"zero":false,"hot":false,"stock":40},{"id":"M027-P09","ar":"عباية مطرزة","en":"Embroidered abaya","price":4449,"sale":20,"zero":false,"hot":false,"stock":3}]},{"id":"M028","ar":"المعرفة للتدريب","en":"Maarefa Training","cat":"education","city_ar":"أسيوط","city_en":"Assiut","color":"#1D4ED8","rating":4.5,"reviews":1870,"since":2010,"branches":11,"products":[{"id":"M028-P01","ar":"دبلومة برمجة Full-Stack","en":"Full-stack coding diploma","price":19950,"sale":0,"zero":true,"hot":false,"stock":40},{"id":"M028-P02","ar":"شهادة إدارة مشروعات","en":"Project management certificate","price":12450,"sale":0,"zero":false,"hot":false,"stock":60},{"id":"M028-P03","ar":"كورس ذكاء اصطناعي تطبيقي","en":"Applied AI course","price":25800,"sale":0,"zero":false,"hot":false,"stock":40},{"id":"M028-P04","ar":"دبلومة تحليل بيانات","en":"Data analytics diploma","price":21449,"sale":0,"zero":false,"hot":false,"stock":40},{"id":"M028-P05","ar":"كورس لغة إنجليزية 6 مستويات","en":"English course (6 levels)","price":11400,"sale":0,"zero":false,"hot":false,"stock":3},{"id":"M028-P06","ar":"كورس تصميم جرافيك","en":"Graphic design course","price":10449,"sale":0,"zero":false,"hot":false,"stock":40},{"id":"M028-P07","ar":"مصاريف ترم جامعي","en":"University term fees","price":22250,"sale":0,"zero":false,"hot":false,"stock":60},{"id":"M028-P08","ar":"مصاريف مدرسة دولية (ترم)","en":"International school term","price":41249,"sale":0,"zero":true,"hot":true,"stock":20}]},{"id":"M029","ar":"بيت الراحة","en":"Comfort Home","cat":"furniture","city_ar":"القاهرة","city_en":"Cairo","color":"#78350F","rating":4.6,"reviews":1744,"since":2021,"branches":1,"products":[{"id":"M029-P01","ar":"نيش وبوفيه","en":"Display cabinet & buffet","price":35499,"sale":15,"zero":true,"hot":true,"stock":5},{"id":"M029-P02","ar":"كرسي مكتب طبي","en":"Ergonomic office chair","price":8900,"sale":0,"zero":true,"hot":false,"stock":5},{"id":"M029-P03","ar":"مكتب ودولاب أطفال","en":"Kids desk & wardrobe","price":16999,"sale":10,"zero":false,"hot":false,"stock":3},{"id":"M029-P04","ar":"غرفة نوم كاملة زان","en":"Complete beech bedroom","price":109349,"sale":0,"zero":true,"hot":false,"stock":60},{"id":"M029-P05","ar":"أنتريه مودرن 3 قطع","en":"3-piece modern sofa set","price":41499,"sale":0,"zero":false,"hot":true,"stock":40},{"id":"M029-P06","ar":"ركنة L شكل","en":"L-shaped corner sofa","price":39700,"sale":0,"zero":true,"hot":false,"stock":8},{"id":"M029-P07","ar":"مرتبة طبية سوستة منفصلة","en":"Pocket-spring orthopaedic mattress","price":13999,"sale":10,"zero":false,"hot":true,"stock":60}]},{"id":"M030","ar":"باور أب","en":"PowerUp Electronics","cat":"appliances","city_ar":"بورسعيد","city_en":"Port Said","color":"#0F766E","rating":4.4,"reviews":368,"since":2009,"branches":10,"products":[{"id":"M030-P01","ar":"تكييف 3 حصان بارد ساخن","en":"3HP hot/cold AC","price":53299,"sale":0,"zero":true,"hot":false,"stock":3},{"id":"M030-P02","ar":"تكييف سبليت 1.5 حصان إنفرتر","en":"1.5HP inverter split AC","price":35249,"sale":5,"zero":false,"hot":false,"stock":5},{"id":"M030-P03","ar":"مبرد مياه بثلاث حنفيات","en":"3-tap water dispenser","price":7699,"sale":0,"zero":true,"hot":false,"stock":20},{"id":"M030-P04","ar":"سخان غاز 10 لتر","en":"10L gas water heater","price":6599,"sale":0,"zero":true,"hot":true,"stock":3},{"id":"M030-P05","ar":"ميكروويف 30 لتر بالشواية","en":"30L grill microwave","price":5100,"sale":0,"zero":false,"hot":false,"stock":40},{"id":"M030-P06","ar":"مكنسة كهربائية 2200 وات","en":"2200W vacuum cleaner","price":4350,"sale":0,"zero":false,"hot":false,"stock":12},{"id":"M030-P07","ar":"ثلاجة نوفروست 18 قدم","en":"18 cu.ft no-frost fridge","price":29599,"sale":5,"zero":false,"hot":false,"stock":12},{"id":"M030-P08","ar":"بوتاجاز 5 شعلة ستانلس","en":"5-burner stainless cooker","price":16600,"sale":0,"zero":true,"hot":false,"stock":12}]},{"id":"M031","ar":"طاقة النور","en":"Noor Energy","cat":"solar","city_ar":"المنيا","city_en":"Minya","color":"#A16207","rating":4.8,"reviews":2035,"since":2014,"branches":7,"products":[{"id":"M031-P01","ar":"منظومة شمسية منزلية 3 كيلو","en":"3kW home solar system","price":91899,"sale":0,"zero":true,"hot":false,"stock":12},{"id":"M031-P02","ar":"طلمبة ري بالطاقة الشمسية","en":"Solar irrigation pump","price":69200,"sale":5,"zero":false,"hot":false,"stock":12},{"id":"M031-P03","ar":"منظومة 5 كيلو أون جريد","en":"5kW on-grid system","price":119449,"sale":5,"zero":false,"hot":false,"stock":20},{"id":"M031-P04","ar":"سخان شمسي 200 لتر","en":"200L solar water heater","price":22399,"sale":0,"zero":true,"hot":false,"stock":12},{"id":"M031-P05","ar":"بطارية ليثيوم 5 كيلووات","en":"5kWh lithium battery","price":42149,"sale":0,"zero":false,"hot":false,"stock":8},{"id":"M031-P06","ar":"كشاف شمسي للأسطح (طقم 4)","en":"Solar flood lights (set of 4)","price":4049,"sale":0,"zero":true,"hot":false,"stock":5},{"id":"M031-P07","ar":"إنفرتر هايبرد 5 كيلو","en":"5kW hybrid inverter","price":30149,"sale":0,"zero":false,"hot":false,"stock":40}]},{"id":"M032","ar":"كيدز لاند","en":"Kids Land","cat":"baby","city_ar":"القاهرة","city_en":"Cairo","color":"#BE185D","rating":4.8,"reviews":1878,"since":2012,"branches":7,"products":[{"id":"M032-P01","ar":"كرسي أكل أطفال","en":"Baby high chair","price":3299,"sale":0,"zero":false,"hot":true,"stock":5},{"id":"M032-P02","ar":"كرسي عربية للأطفال","en":"Child car seat","price":7349,"sale":0,"zero":true,"hot":false,"stock":40},{"id":"M032-P03","ar":"عربية أطفال 3 في 1","en":"3-in-1 baby stroller","price":12600,"sale":0,"zero":true,"hot":false,"stock":20},{"id":"M032-P04","ar":"سرير أطفال خشب","en":"Wooden baby cot","price":8000,"sale":0,"zero":true,"hot":false,"stock":60},{"id":"M032-P05","ar":"غرفة أطفال كاملة","en":"Complete kids bedroom","price":49399,"sale":0,"zero":true,"hot":true,"stock":60},{"id":"M032-P06","ar":"عجلة أطفال كهربائية","en":"Kids electric ride-on","price":9699,"sale":0,"zero":false,"hot":false,"stock":12},{"id":"M032-P07","ar":"جهاز مراقبة أطفال بالكاميرا","en":"Video baby monitor","price":3000,"sale":0,"zero":true,"hot":false,"stock":3}]},{"id":"M033","ar":"تايرز آند مور","en":"Tyres & More","cat":"auto","city_ar":"طنطا","city_en":"Tanta","color":"#991B1B","rating":4.7,"reviews":1611,"since":2008,"branches":10,"products":[{"id":"M033-P01","ar":"نانو سيراميك كامل","en":"Full nano-ceramic coating","price":10849,"sale":10,"zero":false,"hot":false,"stock":5},{"id":"M033-P02","ar":"شاشة أندرويد للعربية","en":"Android car head unit","price":7400,"sale":15,"zero":false,"hot":false,"stock":20},{"id":"M033-P03","ar":"طقم 4 كاوتش 16 بوصة","en":"Set of 4 tyres 16\"","price":17450,"sale":10,"zero":false,"hot":false,"stock":3},{"id":"M033-P04","ar":"حماية زجاج وفيلم حراري","en":"Window film & glass protection","price":5750,"sale":0,"zero":false,"hot":false,"stock":3},{"id":"M033-P05","ar":"طقم تيل فرامل وأسطوانات","en":"Brake pads & discs kit","price":5149,"sale":10,"zero":false,"hot":false,"stock":5},{"id":"M033-P06","ar":"بطارية عربية 70 أمبير","en":"70Ah car battery","price":4550,"sale":0,"zero":false,"hot":false,"stock":5},{"id":"M033-P07","ar":"صيانة 40 ألف كيلو شاملة","en":"40,000 km full service","price":5650,"sale":0,"zero":false,"hot":false,"stock":12},{"id":"M033-P08","ar":"كاميرا عربية أمامية وخلفية","en":"Front & rear dash cam","price":3949,"sale":0,"zero":false,"hot":false,"stock":40}]},{"id":"M034","ar":"بلاي ستيشن هب","en":"Play Hub","cat":"gaming","city_ar":"المنصورة","city_en":"Mansoura","color":"#5B21B6","rating":4.2,"reviews":549,"since":2014,"branches":12,"products":[{"id":"M034-P01","ar":"شاشة جيمنج 165 هرتز","en":"165Hz gaming monitor","price":12500,"sale":10,"zero":true,"hot":false,"stock":12},{"id":"M034-P02","ar":"كرسي جيمنج","en":"Gaming chair","price":6950,"sale":5,"zero":true,"hot":false,"stock":3},{"id":"M034-P03","ar":"سماعة جيمنج 7.1","en":"7.1 gaming headset","price":2999,"sale":0,"zero":true,"hot":true,"stock":20},{"id":"M034-P04","ar":"جهاز ألعاب محمول","en":"Handheld game console","price":16849,"sale":0,"zero":true,"hot":false,"stock":3},{"id":"M034-P05","ar":"كمبيوتر جيمنج متجمع","en":"Custom gaming PC","price":71699,"sale":0,"zero":true,"hot":false,"stock":20},{"id":"M034-P06","ar":"دراع تحكم لاسلكي","en":"Wireless controller","price":2599,"sale":0,"zero":true,"hot":false,"stock":12},{"id":"M034-P07","ar":"جهاز ألعاب الجيل الجديد","en":"Next-gen game console","price":32099,"sale":0,"zero":false,"hot":false,"stock":3},{"id":"M034-P08","ar":"نظارة واقع افتراضي","en":"VR headset","price":27200,"sale":0,"zero":false,"hot":false,"stock":3}]},{"id":"M035","ar":"رويال جولد","en":"Royal Gold","cat":"jewelry","city_ar":"الإسكندرية","city_en":"Alexandria","color":"#854D0E","rating":4.5,"reviews":1167,"since":2020,"branches":1,"products":[{"id":"M035-P01","ar":"خاتم سوليتير ألماظ","en":"Diamond solitaire ring","price":60949,"sale":0,"zero":true,"hot":false,"stock":5},{"id":"M035-P02","ar":"دبلة ذهب عيار 21","en":"21K gold wedding band","price":16950,"sale":5,"zero":false,"hot":false,"stock":60},{"id":"M035-P03","ar":"طقم ذهب عيار 18","en":"18K gold jewellery set","price":71000,"sale":0,"zero":false,"hot":false,"stock":60},{"id":"M035-P04","ar":"غويشة ذهب عيار 21","en":"21K gold bangle","price":29050,"sale":10,"zero":true,"hot":true,"stock":8},{"id":"M035-P05","ar":"أنسيال فضة بالحروف","en":"Silver name bracelet","price":2099,"sale":10,"zero":false,"hot":false,"stock":20},{"id":"M035-P06","ar":"سلسلة فضة استرليني","en":"Sterling silver necklace","price":3899,"sale":10,"zero":false,"hot":false,"stock":8}]},{"id":"M036","ar":"سيتي بايكس","en":"City Bikes","cat":"motors","city_ar":"الإسماعيلية","city_en":"Ismailia","color":"#EA580C","rating":4.3,"reviews":125,"since":2013,"branches":12,"products":[{"id":"M036-P01","ar":"فيسبا 125 سي سي","en":"125cc scooter","price":59700,"sale":0,"zero":false,"hot":false,"stock":5},{"id":"M036-P02","ar":"موتوسيكل 150 سي سي","en":"150cc motorcycle","price":57150,"sale":0,"zero":true,"hot":false,"stock":12},{"id":"M036-P03","ar":"عجلة سباق كربون","en":"Carbon road bike","price":43250,"sale":0,"zero":true,"hot":false,"stock":12},{"id":"M036-P04","ar":"سكوتر كهربائي 350 وات","en":"350W electric scooter","price":14650,"sale":5,"zero":true,"hot":false,"stock":40},{"id":"M036-P05","ar":"تروسيكل بضاعة","en":"Cargo tricycle","price":87800,"sale":0,"zero":false,"hot":false,"stock":12},{"id":"M036-P06","ar":"خوذة وجاكيت حماية","en":"Helmet & protective jacket","price":6100,"sale":0,"zero":true,"hot":true,"stock":8},{"id":"M036-P07","ar":"عجلة كهربائية","en":"Electric bicycle","price":29299,"sale":20,"zero":false,"hot":false,"stock":20}]}]};
// ===== FlexiPay core: shared by the website (browser) and the n8n "Account API" Code node =====
// Needs: sha256(), CATALOG (injected by the build).
const FP = (() => {
  const PLANS = [
    { id: 'zero', ar: 'بدون فوايد', en: 'Zero interest', rate: 0, tenors: [3, 6], minDown: 0.15, zeroOnly: true },
    { id: 'easy', ar: 'ميسّر', en: 'Easy', rate: 0.015, tenors: [3, 6, 9, 12], minDown: 0.20 },
    { id: 'flex', ar: 'مرن', en: 'Flex', rate: 0.0199, tenors: [3, 6, 9, 12, 18, 24], minDown: 0.10 },
    { id: 'max', ar: 'ماكس', en: 'Max', rate: 0.0245, tenors: [6, 9, 12, 18, 24, 36], minDown: 0 }
  ];
  const MIN_FINANCED = 500;
  const GOV = { '01': 'القاهرة', '02': 'الإسكندرية', '03': 'بورسعيد', '04': 'السويس', '11': 'دمياط', '12': 'الدقهلية', '13': 'الشرقية', '14': 'القليوبية', '15': 'كفر الشيخ', '16': 'الغربية', '17': 'المنوفية', '18': 'البحيرة', '19': 'الإسماعيلية', '21': 'الجيزة', '22': 'بني سويف', '23': 'الفيوم', '24': 'المنيا', '25': 'أسيوط', '26': 'سوهاج', '27': 'قنا', '28': 'أسوان', '29': 'الأقصر', '31': 'البحر الأحمر', '32': 'الوادي الجديد', '33': 'مطروح', '34': 'شمال سيناء', '35': 'جنوب سيناء', '88': 'خارج الجمهورية' };
  const CUST_COLS = 'customer_id created_at updated_at full_name phone email national_id_masked national_id_hash date_of_birth gender birth_governorate governorate city address employment_status employer job_title monthly_income marital_status dependents password_hash session_hash session_expires application_id status_token kyc_status credit_limit flag flag_override flag_note blocked last_login_at failed_logins locked_until consent_at terms_version'.split(' ');
  const ORDER_COLS = 'order_id created_at customer_id customer_name customer_phone application_id merchant_id merchant_name product_id product_name list_price sale_percent sale_price down_payment financed plan monthly_rate tenor monthly_installment last_installment total_interest total_payable apr_percent first_due_date status pickup_code contract_id contract_hash signed_name signed_at'.split(' ');
  const STAFF_ROLES = ['admin', 'analyst', 'compliance', 'risk_manager', 'ops'];
  const SESSION_DAYS = 7, MAX_FAILS = 5, LOCK_MIN = 15, STALE_MIN = 20;

  const digits = s => String(s == null ? '' : s).replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
  const num = (v, d = 0) => { const n = Number(v); return isFinite(n) ? n : d; };
  const str = v => (v == null ? '' : String(v)).trim();
  const np = v => digits(v).replace(/\D/g, '').replace(/^0+/, '');

  // ---------- validation ----------
  function parseNid(raw, nowMs) {
    const id = digits(raw).replace(/\D/g, '');
    if (id.length !== 14) return { ok: false, error: 'NID_LENGTH' };
    const c = id[0]; if (c !== '2' && c !== '3') return { ok: false, error: 'NID_CENTURY' };
    const y = (c === '2' ? 1900 : 2000) + Number(id.slice(1, 3)), m = Number(id.slice(3, 5)), d = Number(id.slice(5, 7));
    const dt = new Date(Date.UTC(y, m - 1, d));
    if (dt.getUTCFullYear() !== y || dt.getUTCMonth() !== m - 1 || dt.getUTCDate() !== d) return { ok: false, error: 'NID_DATE' };
    const gov = id.slice(7, 9); if (!GOV[gov]) return { ok: false, error: 'NID_GOV' };
    const now = new Date(nowMs || Date.now());
    let age = now.getUTCFullYear() - y; if (now.getUTCMonth() < m - 1 || (now.getUTCMonth() === m - 1 && now.getUTCDate() < d)) age--;
    return { ok: true, id, dob: dt.toISOString().slice(0, 10), age, gender: Number(id[12]) % 2 ? 'male' : 'female', gov, gov_name: GOV[gov] };
  }
  const maskNid = id => id.slice(0, 1) + '*********' + id.slice(-4);
  const validPhone = p => /^01[0125]\d{8}$/.test(p);
  const validEmail = e => /^[^\s@]{1,64}@[^\s@]{1,190}\.[a-z]{2,}$/i.test(e);
  const validPassword = p => typeof p === 'string' && p.length >= 8 && p.length <= 128 && /[A-Za-z]/.test(p) && /\d/.test(p);

  // ---------- instalment maths (flat monthly rate, rounded to whole EGP) ----------
  function findProduct(mid, pid) {
    const m = (CATALOG.merchants || []).find(x => x.id === mid); if (!m) return {};
    return { m, p: m.products.find(x => x.id === pid) };
  }
  const salePrice = p => Math.round(p.price * (1 - (p.sale || 0) / 100));
  function minDownFor(price, plan) { return Math.max(Math.ceil(price * plan.minDown), 0); }
  function apr(financed, monthly, last, n) {
    if (financed <= 0) return 0;
    let r = 0.02;
    for (let k = 0; k < 60; k++) {
      let f = -financed, df = 0;
      for (let i = 1; i <= n; i++) { const pay = i === n ? last : monthly; f += pay / Math.pow(1 + r, i); df -= i * pay / Math.pow(1 + r, i + 1); }
      if (Math.abs(df) < 1e-12) break;
      const nr = r - f / df; if (!isFinite(nr)) break; if (Math.abs(nr - r) < 1e-10) { r = nr; break; } r = Math.max(nr, -0.99);
    }
    return r <= 0 ? 0 : Math.round((Math.pow(1 + r, 12) - 1) * 1000) / 10;
  }
  // a merchant can set its own financing terms per product: monthly flat rate %, minimum down payment %, longest tenor (months)
  const storePlan = t => { const mx = Math.max(3, Math.min(36, Math.round(num(t.maxTenor, 12)))); let tn = [3, 6, 9, 12, 18, 24, 36].filter(x => x <= mx); if (!tn.includes(mx)) tn.push(mx); tn.sort((a, b) => a - b);
    return { id: 'store', ar: 'عرض المحل', en: 'Store offer', rate: Math.max(0, Math.min(10, num(t.rate))) / 100, tenors: tn, minDown: Math.max(0, Math.min(90, num(t.minDown))) / 100 }; };
  const plansOf = p => (p && p.terms ? [storePlan(p.terms)] : PLANS);
  function calc(price, down, tenor, planId, isZero, terms) {
    const plan = terms ? (planId === 'store' ? storePlan(terms) : null) : PLANS.find(p => p.id === planId);
    const errors = [];
    if (!plan) return { ok: false, errors: ['PLAN'] };
    if (plan.zeroOnly && !isZero) errors.push('PLAN_NOT_ELIGIBLE');
    if (!plan.tenors.includes(tenor)) errors.push('TENOR');
    down = Math.round(num(down));
    const minDown = minDownFor(price, plan), maxDown = Math.max(price - MIN_FINANCED, 0);
    if (down < minDown) errors.push('DOWN_MIN');
    if (down > maxDown) errors.push('DOWN_MAX');
    const financed = Math.max(price - down, 0);
    const interest = Math.round(financed * plan.rate * tenor);
    const total = financed + interest;
    const monthly = tenor ? Math.ceil(total / tenor) : 0;
    const last = total - monthly * (tenor - 1);
    return { ok: !errors.length, errors, plan: plan.id, rate: plan.rate, price, down, minDown, maxDown, financed, interest, total, tenor, monthly, last,
      apr: apr(financed, monthly, last, tenor), grand: total + down };
  }
  function schedule(c, startIso) {
    const s = new Date(startIso || Date.now()), out = [];
    let bal = c.total;
    for (let i = 1; i <= c.tenor; i++) {
      const d = new Date(Date.UTC(s.getUTCFullYear(), s.getUTCMonth() + i, 1));
      const dim = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, 0)).getUTCDate();
      d.setUTCDate(Math.min(s.getUTCDate(), dim));
      const pay = i === c.tenor ? c.last : c.monthly; bal -= pay;
      out.push({ n: i, date: d.toISOString().slice(0, 10), pay, balance: Math.max(bal, 0) });
    }
    return out;
  }
  // "smart" suggestion: every valid plan/tenor whose instalment fits the monthly budget, cheapest total first
  function suggest(price, isZero, budget, down, terms) {
    const res = [];
    for (const pl of (terms ? [storePlan(terms)] : PLANS)) {
      if (pl.zeroOnly && !isZero) continue;
      for (const t of pl.tenors) {
        const d = Math.max(minDownFor(price, pl), Math.round(num(down)));
        const c = calc(price, d, t, pl.id, isZero, terms);
        if (c.ok && (!budget || c.monthly <= budget)) res.push(c);
      }
    }
    return res.sort((a, b) => a.grand - b.grand || a.monthly - b.monthly);
  }

  // ---------- account API (pure function; storage is done by the caller) ----------
  function api(ctx) {
    const b = ctx.body || {}, now = ctx.now || Date.now(), nowIso = new Date(now).toISOString();
    const customers = (ctx.customers || []).filter(c => c && c.customer_id);
    const apps = (ctx.apps || []).filter(a => a && a.application_id);
    const orders = (ctx.orders || []).filter(o => o && o.order_id);
    const users = (ctx.users || []).filter(u => u && u.token);
    const R = (code, response, write, row) => ({ http_code: code, response, write: write || 'none', row: row || null });
    const err = (code, e, extra) => R(code, Object.assign({ ok: false, error: e }, extra || {}));
    const pickCols = (o, cols) => { const r = {}; cols.forEach(k => { const v = o[k]; r[k] = v == null ? '' : (typeof v === 'object' ? JSON.stringify(v) : v); }); return r; };
    const custRow = c => pickCols(Object.assign({}, c, { updated_at: nowIso }), CUST_COLS);
    const action = str(b.action);

    // ---- multi-device sessions (kept in the workflow's static data; the sheet keeps only the latest one for backward compatibility)
    const kvg = k => (ctx.kv ? ctx.kv.get(k) : null), kvs = (k, v) => { if (ctx.kv) ctx.kv.set(k, v); };
    let curH = '';

    // ---- merchants created from the site (stored in the workflow's static data, merged into the catalogue for every request)
    const MX_CATS = Object.keys(CATALOG.cats || {});
    const clean = (v, n) => str(v).replace(/[<>]/g, '').replace(/\s+/g, ' ').slice(0, n);
    const img = (v, max) => { v = str(v); return /^data:image\/(png|jpeg|webp);base64,[A-Za-z0-9+/=]+$/.test(v) && v.length <= max ? v : ''; };
    const mxList = () => { const idx = kvg('mxidx') || []; return idx.map(id => kvg('mx:' + id)).filter(Boolean); };
    const ORIG = CATALOG.__o || (CATALOG.__o = {});          // the built-in stores whose owners edited them: keep the original to restore on every call
    for (const id in ORIG) { const i = CATALOG.merchants.findIndex(m => m.id === id); if (i >= 0) CATALOG.merchants[i] = ORIG[id]; }
    for (let i = CATALOG.merchants.length - 1; i >= 0; i--) if (CATALOG.merchants[i].dyn) CATALOG.merchants.splice(i, 1);
    mxList().forEach(r => { if (r.m.override) { const i = CATALOG.merchants.findIndex(m => m.id === r.m.id); if (i >= 0) { if (!ORIG[r.m.id]) ORIG[r.m.id] = CATALOG.merchants[i]; CATALOG.merchants[i] = r.m; } } else CATALOG.merchants.push(r.m); });
    // built-in stores sign in with the rows of the "Merchants" sheet (ctx.merchants: merchant_id, email, Password, active). Without the sheet: the demo rule  mNNN@example.com / m0000NNN
    const legacyOk = (lg, pw) => {
      const rows = (ctx.merchants || []).filter(x => x && x.merchant_id);
      const baseM = id => ORIG[id] || (CATALOG.merchants || []).find(m => m.id === id && !m.dyn);
      if (rows.length) { const x = rows.find(r => str(r.email).toLowerCase() === lg && str(r.Password || r.password) === pw); return x && str(x.active).toUpperCase() !== 'FALSE' && baseM(str(x.merchant_id)) ? str(x.merchant_id) : ''; }
      const mm = lg.match(/^m(\d{3})@example\.com$/); if (!mm) return ''; const id = 'M' + mm[1];
      return baseM(id) && id !== 'M003' && pw === 'm0000' + mm[1] ? id : '';
    };
    const pubM = r => r.m;
    const mxAuth = () => { const t = str(b.mx_session); if (t.length < 20) return null; const d = kvg('mxs:' + sha256('MXS|' + t)); if (!d || d.exp < now) return null; const r = kvg('mx:' + d.id); return r ? { r, h: sha256('MXS|' + t) } : null; };
    const mxSession = id => { const t = ctx.rnd(24); kvs('mxs:' + sha256('MXS|' + t), { id, exp: now + 14 * 864e5, at: now }); return t; };
    const mxStats = id => { const os = orders.filter(o => o.merchant_id === id); return { orders: os.length, revenue: os.reduce((s, o) => s + num(o.sale_price), 0), financed: os.reduce((s, o) => s + num(o.financed), 0) }; };
    const prodIn = (p, mid, n) => {
      const price = Math.round(num(p.price)); if (!(price >= 50 && price <= 2000000)) return { e: 'BAD_PRICE' };
      const ar = clean(p.ar, 80); if (ar.length < 2) return { e: 'BAD_NAME' };
      const out = { id: n, ar, en: clean(p.en, 80) || ar, price, sale: Math.max(0, Math.min(80, Math.round(num(p.sale)))), zero: !!p.zero, hot: !!p.hot, stock: Math.max(0, Math.min(99999, Math.round(num(p.stock, 10)))) };
      const t = p.terms || {}; if (t && (t.rate != null || t.minDown != null || t.maxTenor != null) && !p.zero) out.terms = { rate: Math.max(0, Math.min(10, Math.round(num(t.rate) * 100) / 100)), minDown: Math.max(0, Math.min(90, Math.round(num(t.minDown)))), maxTenor: Math.max(3, Math.min(36, Math.round(num(t.maxTenor, 12)))) };
      if (p.zero) out.terms = { rate: 0, minDown: Math.max(0, Math.min(90, Math.round(num((p.terms || {}).minDown, 15)))), maxTenor: Math.max(3, Math.min(36, Math.round(num((p.terms || {}).maxTenor, 6)))) };
      const g = clean(p.glyph, 30); if (/^[a-z0-9-]+$/.test(g)) out.glyph = g;
      const im = img(p.img, 42000); if (im) out.img = im;
      return { p: out };
    };
    const newSession = (c, noSheet) => {
      const token = ctx.rnd(24), h = sha256('SES|' + token), exp = now + SESSION_DAYS * 864e5;
      if (!noSheet) { c.session_hash = h; c.session_expires = new Date(exp).toISOString(); }
      if (ctx.kv) {
        const id = ctx.rnd(6), kind = str(b.device_kind) === 'phone' ? 'phone' : 'desktop', name = str(b.device_name).replace(/[<>]/g, '').slice(0, 60) || (kind === 'phone' ? 'Phone' : 'Computer');
        kvs('dh:' + h, { cid: c.customer_id, id, exp, at: now });
        const l = kvg('dl:' + c.customer_id) || { list: [] };
        l.list = (l.list || []).filter(d => kvg('dh:' + d.h)).concat([{ id, h, name, kind, created: now, seen: now }]).slice(-8); l.at = now;
        kvs('dl:' + c.customer_id, l);
      }
      return token;
    };
    const auth = () => {
      const t = str(b.session); if (t.length < 20) return null;
      const h = sha256('SES|' + t); curH = h;
      let c = customers.find(x => str(x.session_hash) === h && Date.parse(x.session_expires) > now);
      if (!c) { const d = kvg('dh:' + h); if (d && d.exp > now) c = customers.find(x => x.customer_id === d.cid); }
      return c ? Object.assign({}, c) : null;
    };
    const custOrders = c => orders.filter(o => o.customer_id === c.customer_id).sort((x, y) => String(y.created_at).localeCompare(String(x.created_at)));
    const used = c => custOrders(c).filter(o => !['CANCELLED', 'REJECTED'].includes(str(o.status).toUpperCase())).reduce((s, o) => s + num(o.financed), 0);

    function sync(c) {
      const before = [c.kyc_status, c.credit_limit, c.flag].join('|');
      let kyc = 'NEW', limit = 0, note = '';
      if (str(c.blocked).toUpperCase() === 'TRUE') kyc = 'BLOCKED';
      else if (c.application_id) {
        const a = apps.find(x => x.application_id === c.application_id);
        if (!a) {
          const pend = str(c.status_token);   // 'P<iso>' = submitted, pipeline result not recorded yet
          kyc = pend[0] === 'P' && now - Date.parse(pend.slice(1)) > STALE_MIN * 6e4 ? 'NEW' : 'PROCESSING';
        }
        else {
          const h = str(a.national_id_hash);
          let flag = '';
          if (h && c.status_token && str(c.status_token)[0] !== 'P' && sha256('ST|' + a.application_id + '|' + h).slice(0, 16) !== str(c.status_token)) flag = 'TOKEN_MISMATCH';
          if (h && str(c.national_id_hash) && h !== str(c.national_id_hash)) flag = 'ID_MISMATCH';
          if (str(c.flag_override).toUpperCase() === 'CLEARED') flag = '';
          c.flag = flag;
          const d = str(a.decision).toUpperCase();
          kyc = d === 'APPROVED' ? 'APPROVED' : d === 'REJECTED' ? 'REJECTED' : d === 'MORE_INFO' ? 'MORE_INFO' : ['REVIEW', 'AML_HOLD'].includes(d) ? 'REVIEW' : 'PROCESSING';
          if (kyc === 'APPROVED' && flag) kyc = 'REVIEW';
          if (kyc === 'APPROVED') limit = num(a.credit_limit);
          if (kyc === 'MORE_INFO') note = str(a.review_reason);
        }
      }
      c.kyc_status = kyc; c.credit_limit = limit;
      return { changed: before !== [c.kyc_status, c.credit_limit, c.flag].join('|'), note };
    }
    const profile = (c, note) => {
      const lim = num(c.credit_limit), u = used(c);
      return {
        customer_id: c.customer_id, full_name: c.full_name, phone: c.phone, email: c.email, national_id_masked: c.national_id_masked,
        date_of_birth: c.date_of_birth, gender: c.gender, governorate: c.governorate, city: c.city, address: c.address,
        employment_status: c.employment_status, employer: c.employer, job_title: c.job_title, monthly_income: num(c.monthly_income),
        marital_status: c.marital_status, dependents: num(c.dependents),
        application_id: c.application_id, status_token: c.status_token, kyc_status: c.kyc_status || 'NEW', review_note: note || '',
        credit_limit: lim, used_limit: u, available_limit: Math.max(lim - u, 0),
        orders: custOrders(c).slice(0, 50).map(o => pickCols(o, ORDER_COLS))
      };
    };

    if (action === 'signup') {
      const e = {};
      const full_name = str(b.full_name).replace(/\s+/g, ' ');
      const phone = digits(b.phone).replace(/\D/g, ''), email = str(b.email).toLowerCase();
      const nid = parseNid(b.national_id, now);
      if (full_name.split(' ').length < 3 || full_name.length > 120) e.full_name = 'NAME_3_PARTS';
      if (!validPhone(phone)) e.phone = 'PHONE_INVALID';
      if (!validEmail(email)) e.email = 'EMAIL_INVALID';
      if (!validPassword(b.password)) e.password = 'PASSWORD_WEAK';
      if (!nid.ok) e.national_id = nid.error; else if (nid.age < 21 || nid.age > 65) e.national_id = 'AGE_RANGE';
      if (!str(b.governorate)) e.governorate = 'REQUIRED';
      if (!str(b.city)) e.city = 'REQUIRED';
      if (str(b.address).length < 8) e.address = 'ADDRESS_SHORT';
      if (!['employed', 'self_employed', 'business_owner', 'retired', 'student', 'unemployed'].includes(str(b.employment_status))) e.employment_status = 'REQUIRED';
      const income = num(digits(b.monthly_income), -1); if (income < 0 || income > 10000000) e.monthly_income = 'INCOME_INVALID';
      if (!['single', 'married', 'divorced', 'widowed'].includes(str(b.marital_status))) e.marital_status = 'REQUIRED';
      if (b.consent !== true) e.consent = 'CONSENT_REQUIRED';
      const idHash = nid.ok ? sha256('OBX|' + nid.id) : '';
      if (!e.phone && customers.some(c => np(c.phone) === np(phone))) e.phone = 'PHONE_EXISTS';
      if (!e.email && customers.some(c => str(c.email).toLowerCase() === email)) e.email = 'EMAIL_EXISTS';
      if (idHash && !e.national_id && customers.some(c => str(c.national_id_hash) === idHash)) e.national_id = 'NID_EXISTS';
      if (Object.keys(e).length) return err(400, 'VALIDATION', { fields: e });
      const c = {
        customer_id: 'CUS-' + ctx.rnd(5).toUpperCase(), created_at: nowIso, full_name, phone, email,
        national_id_masked: maskNid(nid.id), national_id_hash: idHash, date_of_birth: nid.dob, gender: nid.gender, birth_governorate: nid.gov_name,
        governorate: str(b.governorate).slice(0, 40), city: str(b.city).slice(0, 60), address: str(b.address).slice(0, 200),
        employment_status: str(b.employment_status), employer: str(b.employer).slice(0, 80), job_title: str(b.job_title).slice(0, 60),
        monthly_income: income, marital_status: str(b.marital_status), dependents: Math.min(Math.max(Math.round(num(digits(b.dependents))), 0), 15),
        password_hash: ctx.hashPw(String(b.password)), kyc_status: 'NEW', credit_limit: 0, failed_logins: 0,
        last_login_at: nowIso, consent_at: nowIso, terms_version: 'v1.0', blocked: 'FALSE'
      };
      const session = newSession(c);
      return R(200, { ok: true, session, profile: profile(c) }, 'customer', custRow(c));
    }


    if (action === 'merchants_public') return R(200, { ok: true, merchants: mxList().map(pubM) });
    if (action === 'mx_signup') {
      if (!ctx.kv) return err(500, 'NO_STORAGE');
      if (mxList().length >= 60) return err(429, 'MX_LIMIT');
      const ar = clean(b.name_ar, 50), en = clean(b.name_en, 50) || ar, cat = str(b.cat), phone = digits(b.phone), email = str(b.email).toLowerCase(), pw = str(b.password);
      if (ar.length < 2) return err(400, 'BAD_NAME'); if (!MX_CATS.includes(cat)) return err(400, 'BAD_CATEGORY');
      if (!validPhone(phone)) return err(400, 'BAD_PHONE'); if (!validEmail(email)) return err(400, 'BAD_EMAIL'); if (!validPassword(pw)) return err(400, 'WEAK_PASSWORD');
      if (mxList().some(r => r.owner.email === email || r.owner.phone === phone)) return err(409, 'MX_EXISTS');
      let id; do { id = 'X' + ctx.rnd(3).toUpperCase(); } while ((CATALOG.merchants || []).some(m => m.id === id));
      const color = /^#[0-9a-fA-F]{6}$/.test(str(b.color)) ? str(b.color) : '#0F766E';
      const m = { id, ar, en, cat, city_ar: clean(b.city_ar, 40) || 'القاهرة', city_en: clean(b.city_en, 40) || clean(b.city_ar, 40) || 'Cairo', color, rating: 0, reviews: 0, since: new Date(now).getFullYear(), branches: 1, products: [], dyn: true };
      const lg = img(b.logo, 16000); if (lg) m.logo = lg;
      kvs('mx:' + id, { m, owner: { name: clean(b.owner_name, 60), phone, email, pw: ctx.hashPw(pw) }, at: now });
      kvs('mxidx', (kvg('mxidx') || []).concat([id]));
      return R(200, { ok: true, session: mxSession(id), merchant: m, stats: mxStats(id) });
    }
    if (action === 'mx_login') {
      const lg = str(b.login).toLowerCase(), key = 'mxa:' + sha256(lg), a = kvg(key) || { n: 0, until: 0 };
      if (a.until > now) return err(429, 'LOCKED');
      let r = mxList().find(x => !x.m.override && (x.owner.email === lg || x.owner.phone === digits(lg)));
      if (r && !ctx.verifyPw(str(b.password), r.owner.pw)) r = null;
      if (!r) { const lid = legacyOk(lg, str(b.password)); if (lid) { r = kvg('mx:' + lid); if (!r) { const base = JSON.parse(JSON.stringify((ORIG[lid] || CATALOG.merchants.find(mm => mm.id === lid)))); delete base.dyn; base.override = true;
        r = { m: base, owner: { name: base.ar, email: lg, legacy: true }, seq: base.products.reduce((mx, p) => Math.max(mx, parseInt(String(p.id).split('-P')[1], 10) || 0), 0), at: now }; kvs('mx:' + lid, r); kvs('mxidx', (kvg('mxidx') || []).concat([lid])); } } }
      if (!r) { a.n++; if (a.n >= 5) { a.until = now + 15 * 60000; a.n = 0; } kvs(key, a); return err(401, 'BAD_CREDENTIALS'); }
      kvs(key, null); return R(200, { ok: true, session: mxSession(r.m.id), merchant: r.m, stats: mxStats(r.m.id) });
    }
    if (action.startsWith('mx_')) {
      const a = mxAuth(); if (!a) return err(401, 'SESSION_EXPIRED');
      const r = a.r, m = r.m, save = () => kvs('mx:' + m.id, r);
      if (action === 'mx_me') return R(200, { ok: true, merchant: m, stats: mxStats(m.id), owner: { name: r.owner.name, phone: r.owner.phone, email: r.owner.email },
        orders: orders.filter(o => o.merchant_id === m.id).slice(-40).reverse().map(o => ({ order_id: o.order_id, created_at: o.created_at, product_name: o.product_name, sale_price: o.sale_price, down_payment: o.down_payment, tenor: o.tenor, monthly_installment: o.monthly_installment, status: o.status, pickup_code: o.pickup_code })) });
      if (action === 'mx_logout') { kvs('mxs:' + a.h, null); return R(200, { ok: true }); }
      if (action === 'mx_profile') {
        const ar = clean(b.name_ar, 50); if (ar.length >= 2) { m.ar = ar; m.en = clean(b.name_en, 50) || ar; }
        if (MX_CATS.includes(str(b.cat))) m.cat = str(b.cat);
        if (b.city_ar != null) { m.city_ar = clean(b.city_ar, 40) || m.city_ar; m.city_en = clean(b.city_en, 40) || m.city_ar; }
        if (/^#[0-9a-fA-F]{6}$/.test(str(b.color))) m.color = str(b.color);
        if (b.logo === '') delete m.logo; else { const lg = img(b.logo, 16000); if (lg) m.logo = lg; }
        save(); return R(200, { ok: true, merchant: m });
      }
      if (action === 'mx_product_save') {
        const pb = b.product || {}, ex = pb.id ? m.products.findIndex(p => p.id === str(pb.id)) : -1;
        if (ex < 0 && m.products.length >= 60) return err(400, 'PRODUCT_LIMIT');
        let pid; if (ex >= 0) pid = m.products[ex].id; else { do { pid = m.id + '-P' + String((r.seq = (r.seq || 0) + 1)).padStart(2, '0'); } while (m.products.some(x => x.id === pid)); }
        const v = prodIn(pb, m.id, pid); if (v.e) return err(400, v.e);
        if (ex >= 0) m.products[ex] = v.p; else m.products.push(v.p);
        save(); return R(200, { ok: true, product: v.p, merchant: m });
      }
      if (action === 'mx_store_delete') {
        const pw = str(b.password), okpw = r.owner.legacy ? !!legacyOk(str(r.owner.email).toLowerCase(), pw) : ctx.verifyPw(pw, r.owner.pw);
        if (!okpw) return err(401, 'BAD_CREDENTIALS');
        kvs('mx:' + m.id, null); kvs('mxidx', (kvg('mxidx') || []).filter(x => x !== m.id)); kvs('mxs:' + a.h, null);
        return R(200, { ok: true, reset: !!r.owner.legacy });
      }
      if (action === 'mx_product_delete') { m.products = m.products.filter(p => p.id !== str(b.id)); save(); return R(200, { ok: true, merchant: m }); }
      return err(400, 'UNKNOWN_ACTION');
    }
    if (action === 'link_claim') {       // the phone scanned the QR shown on the signed-in computer
      const code = str(b.code).replace(/[^A-Za-z0-9]/g, ''), v = code.length >= 8 ? kvg('link:' + code) : null;
      if (!v || now - v.at > 180000) return err(410, 'LINK_EXPIRED');
      const c0 = customers.find(x => x.customer_id === v.cid); if (!c0) return err(404, 'NOT_FOUND');
      if (str(c0.blocked).toUpperCase() === 'TRUE') return err(403, 'BLOCKED');
      kvs('link:' + code, null);
      const c = Object.assign({}, c0), session = newSession(c, true), s = sync(c);
      return R(200, { ok: true, session, profile: profile(c, s.note) }, 'none');
    }
    if (action === 'signin') {
      const login = str(b.login).toLowerCase(), ld = digits(login).replace(/\D/g, '');
      const c0 = customers.find(x => str(x.email).toLowerCase() === login || (ld.length === 11 && np(x.phone) === np(ld)));
      if (!c0) return err(401, 'BAD_CREDENTIALS');
      const c = Object.assign({}, c0);
      if (Date.parse(c.locked_until) > now) return err(423, 'LOCKED', { until: c.locked_until });
      if (!ctx.verifyPw(String(b.password || ''), str(c.password_hash))) {
        c.failed_logins = num(c.failed_logins) + 1;
        if (c.failed_logins >= MAX_FAILS) { c.locked_until = new Date(now + LOCK_MIN * 6e4).toISOString(); c.failed_logins = 0; }
        return R(401, { ok: false, error: c.locked_until && Date.parse(c.locked_until) > now ? 'LOCKED' : 'BAD_CREDENTIALS', attempts_left: c.locked_until && Date.parse(c.locked_until) > now ? 0 : MAX_FAILS - c.failed_logins }, 'customer', custRow(c));
      }
      if (str(c.blocked).toUpperCase() === 'TRUE') return err(403, 'BLOCKED');
      c.failed_logins = 0; c.locked_until = ''; c.last_login_at = nowIso;
      const session = newSession(c); const s = sync(c);
      return R(200, { ok: true, session, profile: profile(c, s.note) }, 'customer', custRow(c));
    }

    // ---------- public: system health (aggregate counts only, no personal data) ----------
    if (action === 'health') {
      return R(200, { ok: true, service: 'flexipay-account-api', version: '3.0', time: nowIso,
        counts: { customers: customers.length, applications: apps.length, orders: orders.length },
        catalog: { merchants: CATALOG.merchants.length, products: CATALOG.merchants.reduce((s, m) => s + m.products.length, 0) } });
    }

    // ---------- public: track an application or an order (reference + the phone number used) ----------
    if (action === 'track') {
      const ref = str(b.ref).toUpperCase().replace(/\s+/g, ''), ph = digits(b.phone).replace(/\D/g, '');
      if (!ref || !validPhone(ph)) return err(400, 'VALIDATION', { fields: { ref: ref ? undefined : 'REQUIRED', phone: validPhone(ph) ? undefined : 'PHONE_INVALID' } });
      const pub = d => (d === 'APPROVED' ? 'APPROVED' : d === 'REJECTED' ? 'REJECTED' : d === 'MORE_INFO' ? 'MORE_INFO' : ['REVIEW', 'AML_HOLD'].includes(d) ? 'REVIEW' : 'PROCESSING');
      if (/^OBX-\d{8}-[A-Z0-9]{6}$/.test(ref)) {
        const cust = customers.find(x => x.application_id === ref && np(x.phone) === np(ph));
        const a = apps.find(x => x.application_id === ref);
        if (!cust && !(a && np(a.phone) === np(ph))) return err(404, 'NOT_FOUND');
        let status;
        if (cust) { const c2 = Object.assign({}, cust); sync(c2); status = c2.kyc_status; }
        else status = pub(str(a.decision).toUpperCase());
        const steps = [{ key: 'SUBMITTED', at: a ? str(a.created_at) : '' }, { key: 'CHECKED', at: a ? str(a.created_at) : '' }];
        if (a && str(a.reviewed_at)) steps.push({ key: 'REVIEWED', at: str(a.reviewed_at) });
        return R(200, { ok: true, type: 'application', ref, status, channel: a ? str(a.channel) : 'web', merchant: a ? str(a.merchant_name) : '',
          created_at: a ? str(a.created_at) : '', updated_at: a ? str(a.updated_at || a.reviewed_at || a.created_at) : '',
          credit_limit: status === 'APPROVED' ? num(cust ? cust.credit_limit : a.credit_limit) : 0, steps });
      }
      if (/^ORD-\d{8}-[A-Z0-9]{6}$/.test(ref)) {
        const o = orders.find(x => str(x.order_id).toUpperCase() === ref && np(x.customer_phone) === np(ph));
        if (!o) return err(404, 'NOT_FOUND');
        return R(200, { ok: true, type: 'order', ref, status: str(o.status), created_at: str(o.created_at), merchant: str(o.merchant_name), product: str(o.product_name),
          sale_price: num(o.sale_price), down_payment: num(o.down_payment), financed: num(o.financed), plan: str(o.plan), tenor: num(o.tenor),
          monthly_installment: num(o.monthly_installment), last_installment: num(o.last_installment), first_due_date: str(o.first_due_date) });
      }
      return err(400, 'BAD_REFERENCE');
    }

    // ---------- staff endpoints (token from the Users sheet) ----------
    if (action.startsWith('admin_')) {
      const em = str(b.staff_email).toLowerCase(); const u = users.find(x => str(x.token) && str(x.token) === str(b.staff_token) && str(x.active).toUpperCase() !== 'FALSE' && (!em || str(x.email).toLowerCase() === em));
      if (!u || !STAFF_ROLES.includes(str(u.role))) return err(401, 'INVALID_TOKEN');
      const role = str(u.role);
      if (action === 'admin_overview') {
        const list = customers.map(c0 => { const c = Object.assign({}, c0); const s = sync(c); const p = profile(c, s.note); delete p.status_token; delete p.orders;
          return Object.assign(p, { created_at: c.created_at, last_login_at: c.last_login_at, flag: c.flag, flag_override: c.flag_override, flag_note: c.flag_note, blocked: str(c.blocked).toUpperCase() === 'TRUE', orders_count: custOrders(c).length }); })
          .sort((x, y) => String(y.created_at).localeCompare(String(x.created_at)));
        const ord = orders.slice().sort((x, y) => String(y.created_at).localeCompare(String(x.created_at))).slice(0, 500).map(o => pickCols(o, ORDER_COLS));
        const stats = { customers: list.length, approved: list.filter(c => c.kyc_status === 'APPROVED').length, review: list.filter(c => c.kyc_status === 'REVIEW').length,
          flagged: list.filter(c => c.flag).length, orders: orders.length, financed: orders.reduce((s, o) => s + num(o.financed), 0) };
        return R(200, { ok: true, me: { name: u.name, role }, stats, customers: list, orders: ord });
      }
      if (action === 'admin_customer') {
        if (!['admin', 'analyst', 'compliance'].includes(role)) return err(403, 'FORBIDDEN');
        const c0 = customers.find(x => x.customer_id === str(b.customer_id)); if (!c0) return err(404, 'NOT_FOUND');
        const reason = str(b.reason); if (reason.length < 5) return err(400, 'REASON_REQUIRED');
        const c = Object.assign({}, c0), op = str(b.op);
        if (op === 'clear_flag') c.flag_override = 'CLEARED';
        else if (op === 'block') c.blocked = 'TRUE';
        else if (op === 'unblock') c.blocked = 'FALSE';
        else return err(400, 'UNKNOWN_OP');
        if (op === 'block') c.session_hash = '';
        c.flag_note = (op + ' by ' + u.name + ' (' + role + ') ' + nowIso.slice(0, 16) + ': ' + reason).slice(0, 300);
        sync(c);
        return R(200, { ok: true, customer_id: c.customer_id, kyc_status: c.kyc_status }, 'customer', custRow(c));
      }
      return err(400, 'UNKNOWN_ACTION');
    }

    // ---------- signed-in customer ----------
    const c = auth();
    if (!c) return err(401, 'SESSION_EXPIRED');
    if (str(c.blocked).toUpperCase() === 'TRUE') return err(403, 'BLOCKED');

    if (action === 'me') { const s = sync(c); return R(200, { ok: true, profile: profile(c, s.note) }, s.changed ? 'customer' : 'none', s.changed ? custRow(c) : null); }

    // ---------- store unlock (QR scanned on the phone -> the other device continues)
    if (action === 'store_unlock') {
      const mid = str(b.m).toUpperCase(); if (!(CATALOG.merchants || []).some(x => x.id === mid)) return err(404, 'UNKNOWN_STORE');
      if (ctx.kv) ctx.kv.set('unlock:' + c.customer_id, { m: mid, at: now });
      return R(200, { ok: true, m: mid });
    }
    if (action === 'store_poll') {
      const v = ctx.kv ? ctx.kv.get('unlock:' + c.customer_id) : null;
      if (v && now - v.at < 15 * 60000 && v.at > num(b.since)) { if (b.consume && ctx.kv) ctx.kv.set('unlock:' + c.customer_id, null); return R(200, { ok: true, unlocked: true, m: v.m, at: v.at }); }
      return R(200, { ok: true, unlocked: false });
    }

    if (action === 'devices') {
      const l = kvg('dl:' + c.customer_id) || { list: [] };
      const list = (l.list || []).filter(d => kvg('dh:' + d.h)).map(d => ({ id: d.id, name: d.name, kind: d.kind, created: d.created, current: d.h === curH }));
      return R(200, { ok: true, devices: list, storage: !!ctx.kv });
    }
    if (action === 'device_remove') {
      const l = kvg('dl:' + c.customer_id) || { list: [] }, d = (l.list || []).find(x => x.id === str(b.id)); if (!d) return err(404, 'NOT_FOUND');
      kvs('dh:' + d.h, null); l.list = l.list.filter(x => x.id !== d.id); kvs('dl:' + c.customer_id, l);
      return R(200, { ok: true, signed_out: d.h === curH });
    }
    if (action === 'link_create') {
      if (!ctx.kv) return err(500, 'NO_STORAGE');
      const code = ctx.rnd(12); kvs('link:' + code, { cid: c.customer_id, at: now });
      return R(200, { ok: true, code, ttl: 180 });
    }
    if (action === 'signout') {
      const d = kvg('dh:' + curH); if (d) { kvs('dh:' + curH, null); const l = kvg('dl:' + c.customer_id); if (l) { l.list = (l.list || []).filter(x => x.h !== curH); kvs('dl:' + c.customer_id, l); } }
      if (str(c.session_hash) === curH) { c.session_hash = ''; c.session_expires = ''; return R(200, { ok: true }, 'customer', custRow(c)); }
      return R(200, { ok: true });
    }

    if (action === 'link_application') {
      const id = str(b.application_id), tok = str(b.status_token);
      if (!/^OBX-\d{8}-[A-Z0-9]{6}$/.test(id)) return err(400, 'BAD_APPLICATION_ID');
      sync(c);
      if (c.application_id && c.application_id !== id && !['REJECTED', 'NEW'].includes(str(c.kyc_status))) {
        const prev = apps.find(a => a.application_id === c.application_id);
        if (!prev || str(prev.decision) !== 'REJECTED') return err(409, 'APPLICATION_EXISTS');
      }
      if (customers.some(x => x.customer_id !== c.customer_id && x.application_id === id)) return err(409, 'APPLICATION_TAKEN');
      const same = c.application_id === id;
      c.application_id = id; c.status_token = tok || (same && c.status_token ? c.status_token : 'P' + nowIso); if (!same) { c.flag = ''; c.flag_override = ''; }
      const s = sync(c);
      return R(200, { ok: true, profile: profile(c, s.note) }, 'customer', custRow(c));
    }

    if (action === 'create_order') {
      sync(c);
      if (c.kyc_status !== 'APPROVED') return err(403, 'NOT_APPROVED', { kyc_status: c.kyc_status });
      const { m, p } = findProduct(str(b.merchant_id), str(b.product_id));
      if (!p) return err(404, 'PRODUCT_NOT_FOUND');
      const price = salePrice(p);
      const k = calc(price, num(b.down_payment), Math.round(num(b.tenor)), str(b.plan), !!p.zero, p.terms || null);
      if (!k.ok) return err(400, 'INVALID_PLAN', { errors: k.errors, calc: k });
      if (b.expected_monthly != null && num(b.expected_monthly) !== k.monthly) return err(409, 'PRICE_CHANGED', { calc: k });
      const avail = Math.max(num(c.credit_limit) - used(c), 0);
      if (k.financed > avail) return err(400, 'LIMIT_EXCEEDED', { available_limit: avail, needed_down: price - avail });
      const ct = b.contract || {};
      if (!ct.consent) return err(400, 'CONTRACT_REQUIRED');
      const normN = v => str(digits(v)).replace(/[\u064B-\u0652\u0640]/g, '').replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه').replace(/\s+/g, ' ').toLowerCase();
      if (!str(ct.signed_name) || normN(ct.signed_name) !== normN(c.full_name)) return err(400, 'CONTRACT_NAME_MISMATCH');
      if (!ct.drawn) return err(400, 'CONTRACT_SIGNATURE_MISSING');
      const sch = schedule(k, nowIso);
      const orderId = 'ORD-' + nowIso.slice(0, 10).replace(/-/g, '') + '-' + ctx.rnd(3).toUpperCase();
      const o = {
        order_id: orderId, created_at: nowIso, customer_id: c.customer_id,
        customer_name: c.full_name, customer_phone: c.phone, application_id: c.application_id, merchant_id: m.id, merchant_name: m.en,
        product_id: p.id, product_name: p.en, list_price: p.price, sale_percent: p.sale || 0, sale_price: price, down_payment: k.down,
        financed: k.financed, plan: k.plan, monthly_rate: k.rate, tenor: k.tenor, monthly_installment: k.monthly, last_installment: k.last,
        total_interest: k.interest, total_payable: k.total, apr_percent: k.apr, first_due_date: sch[0].date, status: 'PENDING_PICKUP',
        pickup_code: ctx.rnd(3).toUpperCase(),
        contract_id: 'CTR-' + orderId.slice(4), signed_name: str(ct.signed_name), signed_at: nowIso
      };
      o.contract_hash = sha256([o.order_id, o.customer_id, o.merchant_id, o.product_id, o.sale_price, o.down_payment, o.financed, o.plan, o.tenor, o.monthly_installment, o.last_installment, o.total_payable, o.signed_name, o.signed_at, 'FLEXIPAY-CONTRACT-V1'].join('|'));
      return Object.assign(R(200, { ok: true, order: o, schedule: sch, available_limit: avail - k.financed }, 'order', pickCols(o, ORDER_COLS)), { contract_name: o.order_id + '.html', contract_html: contractHtml(o, c) });
    }
    return err(400, 'UNKNOWN_ACTION');
  }


  // ---- standalone contract file (HTML, RTL) saved to Drive by the workflow
  function contractHtml(o, c) {
    const E = v => String(v == null ? '' : v).replace(/[&<>"]/g, ch => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[ch]));
    const M = v => Number(v).toLocaleString('en-US', { maximumFractionDigits: 2 }) + ' EGP';
    const k = { total: num(o.total_payable), tenor: num(o.tenor), monthly: num(o.monthly_installment), last: num(o.last_installment) };
    const sch = schedule(k, o.created_at), pl = PLANS.find(x => x.id === o.plan);
    const rows = sch.map(r => `<tr><td>${r.n}</td><td>${E(r.date)}</td><td>${M(r.pay)}</td><td>${M(r.balance)}</td></tr>`).join('');
    const terms = ['يلتزم العميل بسداد الأقساط في مواعيدها الموضحة في الجدول بالجنيه المصري.', 'المبلغ الممول والفائدة الشهرية وعدد الأقساط ثابتة كما هي موضحة ولا تتغير بعد التوقيع.',
      'يتم استلام المنتج من المحل الشريك بعد إظهار كود الاستلام للكاشير، وتنتقل الملكية للعميل عند الاستلام.', 'للعميل حق السداد المبكر في أي وقت بسداد الرصيد المتبقي.',
      'يقر العميل بأن البيانات التي قدمها صحيحة وأن توثيق هويته تم بمعرفته وموافقته.', 'تُعالج البيانات الشخصية وفق قانون حماية البيانات الشخصية رقم 151 لسنة 2020، ولا يُخزَّن الرقم القومي كاملاً.',
      'التوقيع الإلكتروني (رسم التوقيع والاسم المطابق للحساب) يُعتد به كتوقيع العميل، ويُحفظ ختم تحقق (hash) لمحتوى العقد.'];
    return `<!doctype html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>${E(o.contract_id)}</title><meta name="viewport" content="width=device-width,initial-scale=1">
<style>body{font-family:Tahoma,Arial,sans-serif;max-width:800px;margin:24px auto;padding:0 16px;color:#0F1A17;line-height:1.6}h1{margin:0;color:#0B6B57}h2{border-bottom:1px solid #ddd;padding-bottom:4px;color:#0B6B57;font-size:1.05rem;margin-top:22px}
header{display:flex;justify-content:space-between;border-bottom:3px solid #0B6B57;padding-bottom:10px;flex-wrap:wrap;gap:8px}table{width:100%;border-collapse:collapse;font-size:.92rem}td,th{border:1px solid #ddd;padding:6px 8px;text-align:right}th{background:#f4f2ec}
dl{display:grid;grid-template-columns:max-content 1fr;gap:4px 18px}dt{color:#5B6964}dd{margin:0;font-weight:600}.sig{border:1px dashed #9fb7ad;padding:14px;text-align:center;font-size:1.8rem;font-family:'Segoe Script','Brush Script MT',cursive;color:#0B3B5E;margin:8px 0}
.small{color:#5B6964;font-size:.85rem;word-break:break-all}@media print{body{margin:0}}</style></head><body>
<header><div><h1>FlexiPay</h1><div>عقد بيع بالتقسيط · Instalment sale agreement</div></div><div class="small">رقم العقد: <b>${E(o.contract_id)}</b><br>رقم الطلب: <b>${E(o.order_id)}</b><br>التاريخ: ${E(String(o.signed_at || o.created_at).slice(0, 10))}</div></header>
<h2>1. الأطراف</h2><dl><dt>العميل</dt><dd>${E(o.customer_name)}</dd><dt>الرقم القومي</dt><dd>${E(c && c.national_id_masked || '—')}</dd><dt>الموبايل</dt><dd>${E(o.customer_phone)}</dd><dt>المحل البائع</dt><dd>${E(o.merchant_name)} (${E(o.merchant_id)})</dd><dt>الممول</dt><dd>FlexiPay (OnboardX)</dd></dl>
<h2>2. المنتج والتمويل</h2><dl><dt>المنتج</dt><dd>${E(o.product_name)}</dd><dt>السعر بعد الخصم</dt><dd>${M(o.sale_price)}</dd><dt>المقدم</dt><dd>${M(o.down_payment)}</dd><dt>المبلغ الممول</dt><dd>${M(o.financed)}</dd>
<dt>الخطة</dt><dd>${E(pl ? pl.ar : o.plan)} · ${(num(o.monthly_rate) * 100).toFixed(2)}% شهرياً</dd><dt>عدد الأقساط</dt><dd>${E(o.tenor)} شهر</dd><dt>القسط الشهري</dt><dd>${M(o.monthly_installment)}</dd><dt>آخر قسط</dt><dd>${M(o.last_installment)}</dd>
<dt>إجمالي الفوائد</dt><dd>${M(o.total_interest)}</dd><dt>إجمالي المستحق</dt><dd>${M(o.total_payable)}</dd><dt>APR</dt><dd>${E(o.apr_percent)}%</dd></dl>
<h2>3. جدول الأقساط</h2><table><thead><tr><th>#</th><th>تاريخ الاستحقاق</th><th>القسط</th><th>المتبقي</th></tr></thead><tbody>${rows}</tbody></table>
<h2>4. الشروط</h2><ol>${terms.map(t => `<li>${t}</li>`).join('')}</ol><p class="small">نموذج تجريبي لمشروع تخرج (DEPI)، والأسماء والمحلات والمنتجات وهمية، وليس له أثر قانوني.</p>
<h2>5. التوقيع الإلكتروني</h2><div class="sig">${E(o.signed_name)}</div><dl><dt>وُقّع بواسطة</dt><dd>${E(o.signed_name)}</dd><dt>وقت التوقيع</dt><dd>${E(o.signed_at)}</dd><dt>ختم التحقق (SHA-256)</dt><dd class="small">${E(o.contract_hash)}</dd></dl></body></html>`;
  }

  return { contractHtml, PLANS, storePlan, plansOf, MIN_FINANCED, GOV, CUST_COLS, ORDER_COLS, parseNid, validPhone, validEmail, validPassword, digits, salePrice, minDownFor, calc, schedule, suggest, findProduct, api };
})();

// ===== n8n wrapper: reads the sheets, runs FP.api, returns {write,row,response,http_code} =====
const rows = (name, key) => { try { return $(name).all().map(i => i.json).filter(r => r && r[key]).map(r => { const o = {}; for (const k in r) o[k] = r[k] == null ? '' : (typeof r[k] === 'object' ? JSON.stringify(r[k]) : String(r[k])); return o; }); } catch (e) { return []; } };
let nodeCrypto = null; try { nodeCrypto = require('crypto'); } catch (e) {}
const rnd = n => {
  if (nodeCrypto) return nodeCrypto.randomBytes(n).toString('hex');
  try { const a = new Uint8Array(n); globalThis.crypto.getRandomValues(a); return Array.from(a, b => b.toString(16).padStart(2, '0')).join(''); } catch (e) {}
  let s = ''; for (let i = 0; i < n; i++) s += Math.floor(Math.random() * 256).toString(16).padStart(2, '0'); return s;
};
const hashPw = p => {
  const salt = rnd(16);
  if (nodeCrypto && nodeCrypto.pbkdf2Sync) return `pbkdf2$120000$${salt}$${nodeCrypto.pbkdf2Sync(p, salt, 120000, 32, 'sha256').toString('hex')}`;
  let h = salt + '|' + p; for (let i = 0; i < 2000; i++) h = sha256(h); return `s256$2000$${salt}$${h}`;
};
const verifyPw = (p, stored) => {
  const [alg, it, salt, hash] = String(stored).split('$'); if (!hash) return false;
  if (alg === 'pbkdf2') { if (!nodeCrypto) return false; return nodeCrypto.pbkdf2Sync(p, salt, Number(it), 32, 'sha256').toString('hex') === hash; }
  if (alg === 's256') { let h = salt + '|' + p; for (let i = 0; i < Number(it); i++) h = sha256(h); return h === hash; }
  return false;
};
const sd = $getWorkflowStaticData('global'); sd.kv = sd.kv || {};
{ const t = Date.now(); for (const k in sd.kv) { const v = sd.kv[k]; if (!v || ((k.startsWith('unlock:') || k.startsWith('link:')) && t - v.at > 3600000) || (k.startsWith('dh:') && v.exp < t)) delete sd.kv[k]; } }
const kv = { get: k => sd.kv[k] || null, set: (k, v) => { if (v == null) delete sd.kv[k]; else sd.kv[k] = v; } };
const req = $('Webhook: FlexiPay API').first().json;
const body = (req.body && typeof req.body === 'object') ? req.body : {};
let out;
try {
  out = FP.api({ body, customers: rows('Read Customers', 'customer_id'), apps: rows('Read Applications1', 'application_id'),
    orders: rows('Read Orders', 'order_id'), users: rows('Read Users1', 'token'), rnd, hashPw, verifyPw, kv });
} catch (e) { out = { http_code: 500, response: { ok: false, error: 'SERVER_ERROR' }, write: 'none', row: null }; }
return [{ json: out }];
