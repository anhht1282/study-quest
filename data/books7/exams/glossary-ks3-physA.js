// 🔑 Key-term cards for the KS3 Physics topic packs "Sound" and "Geological changes" (ks3-phys-sound.js,
// ks3-phys-geology.js). Format: EXAM_GUIDE.md. Rule (tests/exam.test.js): a card never contains the typed answer of a
// part where its word appears — so no card here names the typed rock or fossil answers of the geology part.
window.GAME_TERMS = window.GAME_TERMS || [];
(function () {
  const L = function (unit, sec, idea) { return { unit: unit, sec: sec, idea: idea }; };
  const X = function (unit, sec) { return { unit: unit, sec: sec, focus: "extend" }; };
  const T = function (o) { o.book = "s7"; window.GAME_TERMS.push(o); };
  const F = function (unit, sec, n) { return { unit: unit, sec: sec, n: n }; };
  const C = function (vi, en) { return { vi: vi, en: en }; };

  const S = function (h, body) {
    return "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 320 " + h + "' stroke='currentColor' fill='none' stroke-width='1.5' font-family='sans-serif'>" + body + "</svg>";
  };
  const tx = function (x, y, s, anchor) {
    return "<text x='" + x + "' y='" + y + "' fill='currentColor' stroke='none' font-size='12' text-anchor='" + (anchor || "middle") + "'>" + s + "</text>";
  };
  const r1 = function (v) { return Math.round(v * 10) / 10; };
  const SHADE = " fill='currentColor' fill-opacity='.25'";
  const wave = function (x, y, w, h, amp, cycles) {
    const pts = [];
    const n = Math.max(60, cycles * 24);
    for (let k = 0; k <= n; k++) pts.push(r1(x + (k / n) * w) + "," + r1(y + h / 2 - amp * (h / 2) * Math.sin(2 * Math.PI * cycles * k / n)));
    return "<polyline points='" + pts.join(" ") + "'/>";
  };
  const scr = function (x, amp, cycles, label) {
    return "<rect x='" + x + "' y='10' width='130' height='80'/><line x1='" + x + "' y1='50' x2='" + (x + 130) + "' y2='50' stroke-width='.6'/>" +
      wave(x + 2, 10, 126, 80, amp, cycles) + tx(x + 65, 108, label);
  };

  const SVG_SCOPE = S(116, scr(20, 0.85, 3, "to, trầm · loud, low") + scr(170, 0.3, 8, "nhỏ, cao · quiet, high"));
  const SVG_AMP = S(116, "<rect x='40' y='10' width='240' height='80'/><line x1='40' y1='50' x2='280' y2='50' stroke-width='.6'/>" + wave(42, 10, 236, 80, 0.8, 3) +
    "<path d='M108 50V20M104 26l4-6 4 6M104 44l4 6 4-6' stroke-width='1.2'/>" + tx(160, 108, "↕ từ đường giữa tới đỉnh · middle line to peak"));
  const SVG_FREQ = S(116, scr(20, 0.7, 2, "2 sóng · 2 waves") + scr(170, 0.7, 7, "7 sóng · 7 waves"));
  const SVG_EAR = S(130, "<path d='M50 20C20 26 14 80 30 108C40 124 60 118 52 104C46 92 52 80 60 76'/>" +
    "<path d='M60 64H170M60 92H170' stroke-width='1.6'/><path d='M172 58C178 70 178 88 172 98' stroke-width='3.2'/>" +
    "<path d='M100 78h14M106 72l8 6-8 6' stroke-width='1.2'/><path d='M120 78h14M126 72l8 6-8 6' stroke-width='1.2'/>" +
    "<path d='M196 70l10-6 8 6-6 10ZM216 78l10 0 0 10-10 0Z'" + SHADE + " stroke-width='1'/><path d='M262 86c0-14-20-14-20 0 0 12 24 14 26-4' stroke-width='1.2'/>" +
    tx(110, 120, "sóng âm · sound") + tx(178, 50, "màng · membrane"));
  const SVG_DB = S(124, [[20, "nói thầm", "whisper"], [60, "nói chuyện", "talking"], [100, "nhạc to", "loud music"]].map(function (d, i) {
    const x = 30 + i * 100;
    return "<rect x='" + x + "' y='" + (80 - d[0] * 0.6) + "' width='60' height='" + (d[0] * 0.6) + "'" + SHADE + "/>" + tx(x + 30, 74 - d[0] * 0.6, d[0] + " dB") + tx(x + 30, 98, d[1]) + tx(x + 30, 114, d[2]);
  }).join("") + "<line x1='20' y1='80' x2='300' y2='80'/>");
  const SVG_ULTRA = S(120, "<path d='M20 60C40 40 60 40 70 60C60 80 40 80 20 60Z'" + SHADE + "/>" +
    [90, 120, 150].map(function (x) { return "<path d='M" + x + " 34C" + (x + 14) + " 50 " + (x + 14) + " 70 " + x + " 86'/>"; }).join("") +
    "<rect x='230' y='30' width='60' height='60' rx='6'/>" + tx(70, 108, "nguồn · source") + tx(260, 108, "vật · object") + tx(170, 20, "> 20 000 Hz"));
  const SVG_ROCK_LAYERS = S(132, [0, 1, 2, 3].map(function (i) {
    return "<path d='M20 " + (30 + i * 20) + "H300V" + (50 + i * 20) + "H20Z'" + (i % 2 ? SHADE : "") + "/>";
  }).join("") + "<circle cx='60' cy='40' r='3' fill='currentColor'/><circle cx='150' cy='62' r='4'/><circle cx='230' cy='80' r='3' fill='currentColor'/>" +
    tx(160, 126, "các lớp lắng đọng, bị nén · layers settled and pressed"));
  const SVG_CRYSTAL = S(120, "<path d='M60 20L260 20L280 80L40 80Z'" + SHADE + "/>" +
    [[70, 26, 110, 74], [110, 22, 96, 78], [140, 24, 170, 76], [190, 22, 176, 78], [220, 26, 250, 74], [80, 50, 250, 46], [60, 66, 270, 60]].map(function (l) {
      return "<line x1='" + l[0] + "' y1='" + l[1] + "' x2='" + l[2] + "' y2='" + l[3] + "' stroke-width='1'/>";
    }).join("") + tx(160, 104, "đá lỏng nguội → tinh thể · melted rock cools → crystals"));
  const SVG_SQUEEZE = S(120, "<path d='M90 30H230V80H90Z'" + SHADE + "/><path d='M100 44q15-8 30 0t30 0 30 0 30 0M100 62q15-8 30 0t30 0 30 0 30 0' stroke-width='1'/>" +
    "<path d='M30 55H80M72 49l8 6-8 6M290 55H240M248 49l-8 6 8 6' stroke-width='1.6'/>" + tx(160, 22, "nóng · hot") + tx(160, 104, "nhiệt + áp suất · heat + pressure"));
  const SVG_FREEZE = S(120, "<path d='M20 30H140V100H20Z'" + SHADE + "/><path d='M70 30L80 70L76 100' stroke-width='2'/>" +
    "<path d='M180 30H300V100H180Z'" + SHADE + "/><path d='M226 30L240 74L236 100M254 30L240 74' stroke-width='2'/>" +
    tx(80, 116, "nước vào khe · water in crack") + tx(240, 116, "băng nở ra · ice expands") + "<path d='M150 65h20M164 59l6 6-6 6'/>");
  const SVG_FUEL = S(110, "<path d='M30 80l20-30 30 10 20 20Z'" + SHADE + "/><path d='M140 40h40v50h-40Z'/><path d='M150 40v-10h20v10'/>" +
    "<path d='M240 90c-20-30 10-40 0-70 30 20 30 50 10 70Z'/>" + tx(65, 104, "than · coal") + tx(160, 104, "dầu · oil") + tx(250, 104, "khí · gas"));
  const SVG_STONE = S(110, "<path d='M40 90L70 30H250L280 90Z'" + SHADE + "/>" +
    "<circle cx='110' cy='62' r='6'/><circle cx='170' cy='50' r='4'/><circle cx='220' cy='70' r='5'/>" + tx(160, 104, "đá vôi xám nhạt · pale grey rock"));
  const SVG_GRAN = S(110, "<path d='M40 90L60 26H260L280 90Z'/>" +
    [[80, 40], [120, 60], [160, 36], [200, 70], [240, 44], [100, 76], [180, 56], [230, 80]].map(function (p) {
      return "<path d='M" + p[0] + " " + p[1] + "l8-6 8 6-4 9h-8Z'" + SHADE + " stroke-width='1'/>";
    }).join("") + tx(160, 104, "tinh thể lớn, cứng · big crystals, hard"));

  // ---------------- Sound ----------------
  T({ id: "oscilloscope", term: C("máy hiện sóng", "oscilloscope"), match: ["oscilloscope", "cathode ray oscilloscope", "CRO", "máy hiện sóng"],
    what: C("Máy biến âm thu từ micro thành một đường gợn sóng trên màn hình.", "A machine that turns a sound picked up by a microphone into a wavy line on a screen."),
    use: C("Để «nhìn» thấy âm: chiều cao sóng cho biết độ to, số sóng trên màn hình cho biết độ cao.", "To 'see' a sound: the height of the waves shows loudness, the number of waves on the screen shows pitch."),
    eg: C("Hai màn hình cùng thang chia: sóng cao → âm to; sóng sít → âm cao.", "Two screens on the same scale: tall waves → loud; close waves → high."),
    links: [X(6, "6.1")], svg: SVG_SCOPE, cap: C("Cùng thang chia: trái to và trầm, phải nhỏ và cao.", "Same scale: left loud and low, right quiet and high.") });
  T({ id: "loudness", term: C("độ to", "loudness"), match: ["loudness", "độ to"],
    what: C("Âm nghe to hay nhỏ.", "How loud or quiet a sound is."),
    use: C("Vật dao động càng mạnh (biên độ càng lớn) thì âm càng to; đo bằng decibel.", "The bigger the vibration (amplitude), the louder the sound; measured in decibels."),
    eg: C("Gõ trống mạnh hơn → mặt trống dao động nhiều hơn → âm to hơn.", "Hit a drum harder → it vibrates more → a louder sound."),
    links: [L(6, "6.1", 1), X(6, "6.1")], fig: [F(6, "6.1", 1)] });
  T({ id: "pitch", term: C("độ cao của âm", "pitch"), match: ["pitch"],
    what: C("Âm nghe cao (bổng) hay thấp (trầm).", "How high or low a sound is."),
    use: C("Vật dao động càng nhanh (tần số càng cao) thì âm càng cao.", "The faster something vibrates (the higher the frequency), the higher the pitch."),
    eg: C("Tiếng sấm trầm; tiếng em bé khóc bổng.", "Thunder is low; a crying baby is high."),
    links: [L(6, "6.1", 1), X(6, "6.1")], fig: [F(6, "6.1", 1)] });
  T({ id: "amplitude", term: C("biên độ", "amplitude"), match: ["amplitude", "biên độ"],
    what: C("Độ lớn của dao động: trên hình sóng là khoảng cách từ đường giữa tới đỉnh sóng.", "The size of a vibration: on a wave picture, the distance from the middle line to a peak."),
    use: C("Biên độ lớn hơn nghĩa là âm to hơn (mang nhiều năng lượng hơn).", "A bigger amplitude means a louder sound (more energy)."),
    eg: C("Hai sóng cao bằng nhau thì to bằng nhau, dù số sóng khác nhau.", "Two waves of the same height are equally loud, even with different numbers of waves."),
    links: [X(6, "6.1")], svg: SVG_AMP, cap: C("Biên độ: từ đường giữa lên tới đỉnh.", "Amplitude: from the middle line up to a peak.") });
  T({ id: "frequency", term: C("tần số", "frequency"), match: ["frequency", "frequencies", "tần số"],
    what: C("Số dao động (số sóng) trong mỗi giây, đo bằng hertz (Hz).", "The number of vibrations (waves) each second, measured in hertz (Hz)."),
    use: C("Tần số cao hơn nghĩa là âm cao hơn; trên màn hình cùng thang chia, nhiều sóng hơn là tần số cao hơn.", "A higher frequency means a higher pitch; on screens with the same scale, more waves means a higher frequency."),
    eg: C("Mỗi loài nghe được một khoảng tần số riêng.", "Each species hears its own range of frequencies."),
    links: [X(6, "6.1")], svg: SVG_FREQ, cap: C("Cùng thang chia: bên phải nhiều sóng hơn, tần số cao hơn.", "Same scale: the right has more waves, a higher frequency.") });
  T({ id: "eardrum", term: C("màng nhĩ", "eardrum"), match: ["eardrum", "ear drum", "màng nhĩ"],
    what: C("Một màng mỏng căng ở cuối ống tai.", "A thin skin stretched across the end of the ear canal."),
    use: C("Sóng âm làm nó dao động; dao động đi qua các xương nhỏ vào tai trong rồi lên não.", "Sound waves make it vibrate; the vibrations pass through tiny bones to the inner ear and on to the brain."),
    eg: C("Ráy tai đọng sát nó làm ta nghe kém.", "Wax lying against it makes us hear badly."),
    links: [X(6, "6.1"), L(6, "6.1", 5)], svg: SVG_EAR, cap: C("Âm đi theo ống tai tới màng mỏng, rồi tới xương nhỏ và ốc tai.", "Sound goes along the ear canal to the thin skin, then to tiny bones and the cochlea.") });
  T({ id: "decibel", term: C("decibel (dB)", "decibel (dB)"), match: ["decibel"],
    what: C("Đơn vị đo độ to của âm, viết tắt dB.", "The unit of loudness, written dB."),
    use: C("So sánh độ to và biết âm nào có thể hại tai.", "To compare loudness and know which sounds can harm hearing."),
    eg: C("Nói thầm khoảng 20 dB, nói chuyện khoảng 60 dB, nhạc rất to khoảng 100 dB.", "A whisper is about 20 dB, talking about 60 dB, very loud music about 100 dB."),
    links: [X(6, "6.1"), L(6, "6.1", 6)], svg: SVG_DB, cap: C("Một vài mức độ to.", "Some loudness levels.") });
  T({ id: "ultrasound", term: C("siêu âm", "ultrasound"), match: ["ultrasound", "siêu âm"],
    what: C("Âm có tần số quá cao, tai người không nghe được.", "Sound with a frequency too high for human ears to hear."),
    use: C("Dơi và cá heo dùng để định vị; con người dùng để dò cá, đo độ sâu và nhiều việc khác.", "Bats and dolphins use it to find things; people use it to find fish, measure depth and much more."),
    eg: C("Máy dò cá phát siêu âm xuống nước và chờ tiếng vang quay về.", "A fish finder sends ultrasound into the water and waits for the echo."),
    links: [X(6, "6.1"), X(6, "6.2")], svg: SVG_ULTRA, cap: C("Nguồn phát sóng âm tần số rất cao về phía một vật.", "A source sends very high frequency sound towards an object.") });

  // ---------------- Geological changes ----------------
  T({ id: "magma", term: C("magma", "magma"), match: ["magma", "magma chamber", "khoang chứa magma"],
    what: C("Đá nóng chảy (đá lỏng, rất nóng) ở dưới lòng đất.", "Melted rock (hot, liquid rock) underground."),
    use: C("Magma đi lên qua vết nứt của vỏ Trái Đất và gây ra núi lửa.", "Magma rises through cracks in the Earth's crust and makes volcanoes."),
    eg: C("Khi phun lên mặt đất, nó đổi tên.", "When it erupts onto the surface, it gets a different name."),
    links: [L(6, "6.4", 7), L(6, "6.3", 10)], fig: [F(6, "6.4", 5)] });
  T({ id: "lava", term: C("dung nham", "lava"), match: ["lava", "dung nham"],
    what: C("Đá nóng chảy đã phun lên mặt đất.", "Melted rock that has erupted onto the surface."),
    use: C("Nó chảy xuống sườn núi rồi nguội, cứng lại thành đá mới.", "It flows down the slope, then cools and hardens into new rock."),
    eg: C("Mỗi lần phun, lớp dung nham và tro mới làm núi lửa cao thêm.", "Each eruption adds layers of lava and ash, so the volcano grows."),
    links: [L(6, "6.4", 4), L(6, "6.4", 7)], fig: [F(6, "6.4", 2)] });
  T({ id: "volcano", term: C("núi lửa", "volcano"), match: ["volcano", "núi lửa"],
    what: C("Chỗ đá nóng chảy từ dưới sâu phun lên mặt đất, thường thành một ngọn núi hình nón.", "A place where melted rock from deep down erupts onto the surface, often building a cone-shaped mountain."),
    use: C("Thường ở ranh giới mảng kiến tạo, như quanh Vành đai lửa Thái Bình Dương.", "Usually at plate boundaries, like around the Pacific Ring of Fire."),
    eg: C("Biển Hồ ở Pleiku nằm trong miệng một núi lửa đã tắt.", "Bien Ho lake in Pleiku lies in the crater of an extinct volcano."),
    links: [L(6, "6.4", 7), L(6, "6.4", 9)], fig: [F(6, "6.4", 5)] });
  T({ id: "igneous-rock", term: C("đá magma", "igneous rock"), match: ["igneous", "đá magma"],
    what: C("Đá hình thành khi đá nóng chảy nguội đi và đông đặc, gồm các tinh thể.", "Rock formed when melted rock cools and solidifies, made of crystals."),
    use: C("Nguội chậm dưới lòng đất cho tinh thể lớn; nguội nhanh ngoài không khí cho tinh thể nhỏ.", "Cooling slowly underground gives big crystals; cooling quickly in the air gives small ones."),
    eg: C("Granite là một loại đá như vậy.", "Granite is one example."),
    links: [X(6, "6.3")], svg: SVG_CRYSTAL, cap: C("Đá lỏng nguội đi thành các tinh thể đan vào nhau.", "Melted rock cools into crystals fitted together.") });
  T({ id: "sedimentary-rock", term: C("đá trầm tích", "sedimentary rock"), match: ["sedimentary", "đá trầm tích"],
    what: C("Đá hình thành từ cát, sỏi, bùn, vỏ sinh vật lắng thành từng lớp rồi bị nén chặt qua thời gian dài.", "Rock formed from sand, pebbles, mud and shells that settle in layers and are pressed together over a long time."),
    use: C("Nhìn các lớp đá chồng lên nhau, ta biết đá đã hình thành dần dần.", "Its layers show the rock built up slowly."),
    eg: C("Đá vôi, đá phấn, sa thạch.", "Limestone, chalk and sandstone."),
    links: [X(6, "6.3")], svg: SVG_ROCK_LAYERS, cap: C("Các lớp lắng đọng chồng lên nhau.", "Layers settled one on top of another.") });
  T({ id: "metamorphic-rock", term: C("đá biến chất", "metamorphic rock"), match: ["metamorphic", "đá biến chất"],
    what: C("Đá có sẵn bị biến đổi thành đá mới bởi nhiệt độ cao và áp suất lớn, mà không nóng chảy.", "An existing rock changed into a new rock by high temperature and high pressure, without melting."),
    use: C("Thường gặp sát khối đá nóng chảy hoặc sâu trong lòng núi.", "Often found next to melted rock or deep inside mountains."),
    links: [X(6, "6.3")], svg: SVG_SQUEEZE, cap: C("Nung nóng và ép mạnh đá có sẵn.", "An existing rock heated and squeezed.") });
  T({ id: "weathering", term: C("phong hoá", "weathering"), match: ["weathering", "weathered", "phong hoá", "phong hóa"],
    what: C("Đá bị thời tiết phá vỡ dần ngay tại chỗ.", "Rock being broken down slowly by the weather, where it is."),
    use: C("Có kiểu vật lí (băng nở ra trong khe nứt) và kiểu hoá học (nước mưa có tính acid hoà tan đá).", "It can be physical (ice expanding in cracks) or chemical (acidic rainwater dissolving rock)."),
    eg: C("Chân đế đá ngoài trời lâu năm trở nên sần sùi.", "A stone base left outside for years becomes rough."),
    links: [X(6, "6.4")], svg: SVG_FREEZE, cap: C("Nước trong khe đóng băng, nở ra và làm khe rộng thêm.", "Water in a crack freezes, expands and widens the crack.") });
  T({ id: "fossil-fuel", term: C("nhiên liệu hoá thạch", "fossil fuel"), match: ["fossil fuel", "nhiên liệu hoá thạch", "nhiên liệu hóa thạch"],
    what: C("Nhiên liệu hình thành từ xác sinh vật bị vùi trong lòng đất hàng triệu năm.", "A fuel formed from the remains of living things buried for millions of years."),
    use: C("Đốt để lấy năng lượng; khí thải khi đốt góp phần tạo mưa acid.", "Burned for energy; the gases from burning help make acid rain."),
    eg: C("Than đá, dầu mỏ, khí thiên nhiên.", "Coal, oil and natural gas."),
    links: [X(6, "6.4"), L(3, "3.5", 3)], svg: SVG_FUEL, cap: C("Ba nhiên liệu: rắn, lỏng, khí.", "Three fuels: solid, liquid, gas.") });
  T({ id: "limestone", term: C("đá vôi", "limestone"), match: ["limestone", "đá vôi"],
    what: C("Một loại đá trầm tích làm chủ yếu từ calcium carbonate.", "A sedimentary rock made mostly of calcium carbonate."),
    use: C("Dùng làm vật liệu xây dựng; nước mưa có tính acid hoà tan dần nó.", "Used for building; acidic rainwater slowly dissolves it."),
    eg: C("Vịnh Hạ Long có nhiều đảo đá vôi và hang động.", "Ha Long Bay has many limestone islands and caves."),
    links: [X(6, "6.4"), X(6, "6.3")], svg: SVG_STONE, cap: C("Một khối đá xám nhạt.", "A pale grey block of rock.") });
  T({ id: "granite", term: C("granite", "granite"), match: ["granite"],
    what: C("Một loại đá cứng gồm các tinh thể lớn, hình thành khi đá nóng chảy nguội chậm dưới lòng đất.", "A hard rock of big crystals, formed when melted rock cools slowly underground."),
    use: C("Rất bền, ít bị thời tiết làm hỏng nên dùng làm tượng, bậc thềm, mặt bàn bếp.", "Very tough and hardly harmed by weather, so used for statues, steps and kitchen tops."),
    links: [X(6, "6.3"), X(6, "6.4")], svg: SVG_GRAN, cap: C("Các tinh thể lớn trong một khối đá cứng.", "Big crystals in a hard block of rock.") });
})();
