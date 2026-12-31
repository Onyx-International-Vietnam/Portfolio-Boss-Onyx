const locales = {
  vi: {
    slideControls:"Chọn dự án", showSlide:"Hiện dự án",
    nextOnyx:"Tiếp theo · Onyx tại Cần Thơ", exploreSite:"Khám phá", contactDetails:"Thông tin liên hệ",
    footerIntro:"Từ Cần Thơ, Onyx phát triển công nghệ cho giáo dục, cộng đồng và đời sống.",
    address:"R1–R2, Đường số 9, Khu đô thị mới Hưng Phú, Phường Cái Răng, TP. Cần Thơ",
    teamLabel:"Onyx United Foundation", teamTitle:"Đội ngũ và hoạt động", teamNav:"Đội ngũ",
    teamMekong:"Đội ngũ Onyx tại Ngày hội Kết nối việc làm và Diễn đàn Thanh niên Inspire Mekong 2026",
    teamBirthday:"Đội ngũ Onyx mừng sinh nhật Tiến sĩ Nguyễn Trung Trực",
    teamChristmas:"Các thành viên Onyx trong buổi gặp mặt Giáng sinh", closePhoto:"Đóng ảnh",
    nameFirst:"Nguyễn", nameRest:"Trung Trực", journey:"Hành trình", projects:"Dự án", role:"Tiến sĩ · Giám đốc điều hành", intro:"Từ những kết nối công nghệ Việt–Mỹ đầu tiên trong thập niên 1990 đến hệ sinh thái Onyx tại Cần Thơ.", explore:"Khám phá hành trình", jt:"Một đời gắn với công nghệ", ct:"Từ Cần Thơ, vì cộng đồng", company:"Công ty TNHH Onyx United Foundation thành lập tháng 11 năm 2025 tại Cần Thơ. Tại Hoa Kỳ, Onyx United Foundation Corp. hỗ trợ công ty. Đội ngũ phát triển các nền tảng giáo dục, giao tiếp và thương mại, đồng thời nghiên cứu ứng dụng AI vào camera và thiết bị thông minh.", quote:"“Một người được giúp đỡ hôm nay có thể giúp nhiều người khác ngày mai.”", ecosystem:"Hệ sinh thái OV", pt:"Công nghệ đi vào đời sống", gallery:"Khám phá các sản phẩm Onyx đã xây dựng cho giáo dục, cộng đồng, thương mại và nhà thông minh.", contact:"Kết nối với Onyx", back:"Trở về đầu trang ↑", visit:"Xem website", groups:["Tất cả","Cộng đồng","Giáo dục","Giao dịch","Nhà thông minh"], history:[["1962","Nguyễn Trung Trực sinh năm 1962. Là doanh nhân người Mỹ gốc Việt và tiến sĩ ngành Điện tử, ông có hơn 40 năm kinh nghiệm trong khoa học và công nghệ."],["1990–1999","Ông tham gia kết nối chuyển giao công nghệ từ Hoa Kỳ vào Việt Nam. Tại Atlantic Energy International, ông đảm nhiệm vai trò Tổng Giám đốc khu vực Đông Nam Á kiêm Trưởng đại diện."],["2025","Sau nhiều năm lãnh đạo trong lĩnh vực viễn thông không dây, điện tử và hàng không vũ trụ, ông điều hành Onyx United Foundation tại Cần Thơ."]]
  },
  en: {
    slideControls:"Choose a project", showSlide:"Show project",
    nextOnyx:"Next · Onyx in Cần Thơ", exploreSite:"Explore", contactDetails:"Contact details",
    footerIntro:"From Cần Thơ, Onyx builds technology for education, community and everyday life.",
    address:"R1–R2, Street 9, Hưng Phú New Urban Area, Cái Răng Ward, Cần Thơ",
    teamLabel:"Onyx United Foundation", teamTitle:"Our people and activities", teamNav:"Team",
    teamMekong:"The Onyx team at the Inspire Mekong 2026 Job Fair and Youth Forum",
    teamBirthday:"The Onyx team celebrating Dr. Nguyen Trung Truc’s birthday",
    teamChristmas:"Onyx team members at a Christmas gathering", closePhoto:"Close photo",
    nameFirst:"Nguyen", nameRest:"Trung Truc", journey:"Journey", projects:"Projects", role:"PhD · Chief Executive Officer", intro:"From connecting technology partners across Vietnam and the United States in the 1990s to leading the Onyx ecosystem in Cần Thơ.", explore:"Explore the journey", jt:"A life in technology", ct:"From Cần Thơ, for the community", company:"Founded in November 2025 in Cần Thơ, Onyx United Foundation Ltd. is supported by Onyx United Foundation Corp. in the United States. Its team builds platforms for learning, communication and commerce, and explores AI applications for cameras and connected devices.", quote:"“One person helped today can help many others tomorrow.”", ecosystem:"The OV ecosystem", pt:"Technology for everyday life", gallery:"Explore what Onyx has built for education, community, commerce and the smart home.", contact:"Connect with Onyx", back:"Back to top ↑", visit:"Visit website",groups:["All","Community","Education","Commerce","Smart home"],history:[["1962","Born in 1962, Nguyen Trung Truc is a Vietnamese-American entrepreneur with a doctorate in Electronics and more than four decades of experience in science and technology."],["1990–1999","He helped bring US technology to Vietnam and served as Southeast Asia regional director and chief representative for Atlantic Energy International."],["2025","Following leadership roles in wireless communications, electronics and aerospace, he leads Onyx United Foundation in Cần Thơ."]]
  }
};
const projects = [
  ["OVStem",2,"stem","ovstem.com","Học sinh lớp 1–12 khám phá khoa học và lập trình, từ kéo thả khối lệnh đến chế tạo robot thật.","Students in grades 1–12 explore science and coding, progressing from block programming to building robots."],
  ["OVFriends",1,"friends","ovfriends.com","Bảng tin, phòng trò chuyện trực tiếp, blog và cơ hội việc làm trong cùng một cộng đồng.","A social space for news feeds, live rooms, blogs and career opportunities."],
  ["OVDiaOc",3,"diaoc","ovdiaoc.com","Khám phá bất động sản qua tour 360° và gọi video cho môi giới để xem nhà từ xa.","Explore properties through 360° tours and remote viewings with an agent."],
  ["OVMonitor",4,"monitor","ovmonitor.com","Bảng điều khiển nhà thông minh để kết nối camera, xem trực tiếp và quản lý thiết bị IoT.","A smart home dashboard for connected cameras, live viewing and IoT devices."],
  ["OVDating",1,"dating","ovdating.com","Hẹn hò qua hồ sơ xác minh và cuộc gọi Blind Call, mở camera khi cả hai đồng ý.","Dating through verified profiles and Blind Calls, with video enabled by mutual consent."],
  ["OVCar",3,"car","ovcar.com","Sàn mua bán và đấu giá ô tô, kết nối người mua, chủ xe và showroom.","A vehicle marketplace connecting buyers, private sellers and showrooms through listings and auctions."],
  ["OVCafe",1,"cafe","ovcafe.com","Một không gian gặp gỡ qua phòng streaming, trò chuyện nhóm và tin tức địa phương.","A gathering place for streaming rooms, group conversations and local news."],
  ["OVMaga",1,"maga","ovmaga.com","Tin tức và diễn đàn thảo luận về phong trào MAGA tại Hoa Kỳ.","News and community discussions about the MAGA movement in the United States."],
  ["OVBay",3,null,"ovbayvn.com","Nền tảng thương mại cho gian hàng, đơn mua và đấu giá trực tiếp.","A commerce platform for storefronts, orders and live auctions."]
].map(([name,group,image,host,vi,en])=>({name,group,image,host,description:{vi,en}}));
const chapterTitles = {
  vi: ["Từ điện tử đến đổi mới sáng tạo", "Cầu nối công nghệ Việt–Mỹ", "Một chương mới tại Cần Thơ"],
  en: ["From electronics to innovation", "A technology bridge across the Pacific", "A new chapter in Cần Thơ"]
};
const photoCaptions = {
  vi: ["Tiến sĩ Nguyễn Trung Trực", "Tư liệu báo chí và vinh danh", "Văn phòng Onyx tại Cần Thơ"],
  en: ["Dr. Nguyen Trung Truc", "Press clippings and honors", "The Onyx office in Cần Thơ"]
};
const keepPhrasesTogether = text => text
  .replaceAll("Cần Thơ", "Cần\u00a0Thơ")
  .replaceAll("Việt–Mỹ", "Việt\u2060–\u2060Mỹ");
const clamp = value => Math.max(0, Math.min(1, value));
const stage = document.querySelector(".story-stage");
const caption = stage.querySelector(".story-caption");
const meter = stage.querySelectorAll(".story-meter span");
const frames = stage.querySelectorAll("img");
const inlineStory = matchMedia("(max-width: 720px), (max-height: 500px) and (orientation: landscape), (prefers-reduced-motion: reduce)");
const motion = matchMedia("(prefers-reduced-motion: reduce)");
const root = document.documentElement;
const hero = document.querySelector(".hero");
const siteHeader = document.querySelector("header");
function updateOpeningHeight(){
  root.style.setProperty("--header-height", siteHeader.getBoundingClientRect().height + "px");
  queueScroll();
}
const toTop = document.querySelector(".to-top");
const company = document.querySelector(".company");
const finePointer = matchMedia("(hover: hover) and (pointer: fine)");
const reveal = new IntersectionObserver(entries => {
  entries.forEach(({target, isIntersecting}) => {
    if (!isIntersecting) return;
    target.classList.add("revealed");
    reveal.unobserve(target);
  });
}, {threshold: 0.12});
let rows = [], activeChapter = -1, queued = false;

function updateScroll(){
  queued = false;
  const viewport = innerHeight;
  const range = root.scrollHeight - viewport;
  const companyTop = company.getBoundingClientRect().top;

  toTop.hidden = scrollY < viewport * .75;
  root.style.setProperty("--reading", range > 0 ? clamp(scrollY / range) : 0);
  hero.style.setProperty("--exit", clamp(scrollY / (hero.offsetHeight * .9)));
  company.style.setProperty("--photo-travel", clamp((viewport - companyTop) / (viewport + company.offsetHeight)));
  if (inlineStory.matches) return;

  // Each incoming shot opens over the previous one as its chapter crosses the reading line.
  const readingLine = viewport * .56;
  const starts = rows.map(row => row.getBoundingClientRect().top);
  const transitions = starts.map((top, index) => index === 0 ? 1 :
    clamp((readingLine + viewport * .15 - top) / (viewport * .30)));
  let chapter = 0;
  transitions.forEach((progress, index) => {
    if (progress >= .5) chapter = index;
    frames[index].style.setProperty("--curtain", progress);
    frames[index].style.setProperty("--zoom", Math.abs(progress - .5));
    const end = starts[index + 1] ?? companyTop;
    meter[index].style.setProperty("--fill", clamp((readingLine - starts[index]) / Math.max(1, end - starts[index])));
  });
  if (chapter === activeChapter) return;
  activeChapter = chapter;
  rows.forEach((row, index) => row.classList.toggle("current", index === chapter));
  caption.textContent = keepPhrasesTogether((photoCaptions[language] || photoCaptions.vi)[chapter]);
}

function bindDepth(surface){
  surface.addEventListener("pointermove", event => {
    if (motion.matches || !finePointer.matches || event.pointerType !== "mouse") return;
    const rect = surface.getBoundingClientRect();
    surface.style.setProperty("--px", clamp((event.clientX - rect.left) / rect.width) - .5);
    surface.style.setProperty("--py", clamp((event.clientY - rect.top) / rect.height) - .5);
  });
  surface.addEventListener("pointerleave", () => {
    surface.style.removeProperty("--px");
    surface.style.removeProperty("--py");
  });
}

function queueScroll(){
  if (queued) return;
  queued = true;
  requestAnimationFrame(updateScroll);
}

const defaultLanguage = "en";
let language = defaultLanguage, category = 0;
try {
  const savedLanguage = localStorage.getItem("onyx-language");
  if (Object.hasOwn(locales, savedLanguage)) language = savedLanguage;
} catch {}
const node=(tag,text)=>{const element=document.createElement(tag);element.textContent=keepPhrasesTogether(text);return element;};
const grid = document.querySelector("#cards");
const projectDots = document.querySelector("#project-dots");
const mobileProjects = matchMedia("(max-width: 720px)");

function syncProjectDots(){
  if (!mobileProjects.matches || !grid.clientWidth) return;
  const index = Math.round(grid.scrollLeft / grid.clientWidth);
  Array.from(projectDots.children).forEach((dot, dotIndex) => {
    if (index === dotIndex) dot.setAttribute("aria-current", "true");
    else dot.removeAttribute("aria-current");
  });
}
grid.addEventListener("scroll", syncProjectDots, {passive:true});
addEventListener("resize", syncProjectDots);

function renderCards(){
  const copy=locales[language];
  const visibleProjects = projects.filter(item=>!category||item.group===category);
  const cards=visibleProjects.map((item,index)=>{
    const card=node("article","");card.className="card";card.dataset.reveal="";
    card.style.setProperty("--delay", (index % 3) * 85 + "ms");
    const visual = node("div", "");
    visual.className = "card-media";
    visual.dataset.project = item.image || "bay";
    const art = node("div", "");
    art.className = "card-art";
    const img = new Image();
    img.loading = "lazy";
    img.alt = "";
    img.src = "assets/" + (item.image || "bay-product") + ".webp";
    if (!item.image) {
      const logo = new Image();
      logo.src = "assets/bay-logo.webp";
      logo.alt = "";
      logo.className = "bay-logo";
      art.append(logo);
    }
    art.append(img);
    visual.append(art);
    bindDepth(visual);

    const content = node("div", "");
    content.className = "card-content";
    const categoryLabel = node("p", copy.groups[item.group]);
    categoryLabel.className = "card-category";
    content.append(categoryLabel, node("h3", item.name), node("p", item.description[language] || item.description.vi));
    const link = node("a", "");
    link.className = "project-link";
    link.href = "https://" + item.host + "/";
    link.setAttribute("aria-label", copy.visit + " · " + item.name);
    const arrow = node("span", "↗");
    arrow.className = "project-arrow";
    arrow.setAttribute("aria-hidden", "true");
    content.append(arrow);
    link.append(visual, content);
    card.append(link);
    return card;
  });
  grid.replaceChildren(...cards);
  grid.scrollLeft = 0;
  projectDots.setAttribute("aria-label", copy.slideControls);
  projectDots.replaceChildren(...visibleProjects.map((project, index) => {
    const dot = node("button", "");
    dot.type = "button";
    dot.setAttribute("aria-label", copy.showSlide + " · " + project.name);
    if (index === 0) dot.setAttribute("aria-current", "true");
    dot.addEventListener("click", () => {
      grid.scrollTo({left: index * grid.clientWidth, behavior: motion.matches ? "instant" : "smooth"});
    });
    return dot;
  }));
  projectDots.hidden = visibleProjects.length < 2;
  cards.forEach(card => reveal.observe(card));
  queueScroll();
}
function render(){
  const copy=locales[language];document.documentElement.lang=language;
  document.querySelectorAll("[data-i]").forEach(el=>el.textContent=keepPhrasesTogether(copy[el.dataset.i]));
  const fullName = copy.nameFirst + " " + copy.nameRest;
  document.title = fullName + " · Onyx United Foundation";
  hero.querySelector("img.portrait").alt = fullName;
  document.querySelectorAll("[data-lang]").forEach(el=>el.setAttribute("aria-pressed",el.dataset.lang===language));
  document.querySelector("#timeline").replaceChildren(...copy.history.map(([year,text],index)=>{
    const row = node("article", "");
    row.className = "timeline-row";
    const label = node("span", year);
    label.className = "year";
    const figure = node("figure", "");
    figure.className = "timeline-photo";
    figure.dataset.reveal = "";
    const image = frames[index].cloneNode();
    image.removeAttribute("class");
    image.loading = "lazy";
    figure.append(image, node("figcaption", (photoCaptions[language] || photoCaptions.vi)[index]));
    row.append(label, node("h3", (chapterTitles[language] || chapterTitles.vi)[index]), node("p", text), figure);
    if (index === copy.history.length - 1) {
      const next = node("a", copy.nextOnyx + " ↓");
      next.className = "story-next";
      next.href = "#onyx";
      row.append(next);
    }
    return row;
  }));
  rows = [...document.querySelectorAll(".timeline-row")];
  rows.forEach(row => reveal.observe(row.querySelector(".timeline-photo")));
  activeChapter = -1;
  const filters=document.querySelector("#filters");
  filters.replaceChildren(...copy.groups.map((label,i)=>{
    const button=node("button",label);button.setAttribute("aria-pressed",category===i);
    button.onclick=()=>{category=i;Array.from(filters.children).forEach((b,j)=>b.setAttribute("aria-pressed",i===j));renderCards();};return button;
  }));
  renderCards();
}
document.querySelectorAll("[data-lang]").forEach(button=>button.onclick=()=>{
  language=button.dataset.lang;try{localStorage.setItem("onyx-language",language);}catch{}render();
});
render();
bindDepth(hero);
root.classList.add("enhanced");
document.querySelectorAll("[data-reveal]").forEach(el => reveal.observe(el));
addEventListener("scroll", queueScroll, {passive:true});
addEventListener("resize", queueScroll);
motion.addEventListener("change", queueScroll);
new ResizeObserver(updateOpeningHeight).observe(siteHeader);
updateOpeningHeight();

const teamViewer = document.querySelector(".team-viewer");
const viewerImage = teamViewer.querySelector("img");
const viewerCaption = teamViewer.querySelector("#team-viewer-caption");
document.querySelectorAll(".team-photo-link").forEach(link => {
  link.addEventListener("click", event => {
    if (event.metaKey || event.ctrlKey || event.altKey || event.shiftKey) return;
    event.preventDefault();
    viewerImage.src = link.href;
    viewerCaption.textContent = document.getElementById(link.getAttribute("aria-labelledby")).textContent;
    teamViewer.showModal();
  });
});
