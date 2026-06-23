// ==================== CONFIGURATION ====================
const WHATSAPP_NUMBER = "21658885114";
const CURRENCY = { symbol: 'DT', position: 'after', decimals: 3 };

// ==================== CATEGORIES ====================🚗

const CATEGORIES = [
  { section: 'Popular', items: [
    { id: 'all', name: 'All', icon: '🔥', color: '#ff4444' },
    { id: 'trending', name: 'Trending', icon: '📈', color: '#FF6B35' },
    { id: 'new', name: 'New', icon: '✨', color: '#8B5CF6' },
    { id: 'car', name: 'Cars ', icon: '🚗', color: '#EC4899' },
  ]},
  { section: 'anime', items: [
    { id: 'anime', name: 'anime ', icon: '🎌', color: '#EC4899' },
    { id: 'naruto', name: 'Naruto', icon: '🍥', color: '#F97316' },
    { id: 'one-piece', name: 'One Piece', icon: '🏴‍☠️', color: '#EF4444' },
    { id: 'demon-slayer', name: 'Demon Slayer', icon: '⚔️', color: '#06B6D4' },
    { id: 'jujutsu-kaisen', name: 'Jujutsu Kaisen', icon: '👁️', color: '#8B5CF6' },
    { id: 'attack-on-titan', name: 'Attack on Titan', icon: '🦅', color: '#6B7280' },
    { id: 'dragon-ball', name: 'Dragon Ball', icon: '🐉', color: '#F59E0B' },
    { id: 'bleach', name: 'Bleach', icon: '💀', color: '#EC4899' },
    { id: 'death-note', name: 'Death Note', icon: '📓', color: '#374151' },
    { id: 'tokyo-ghoul', name: 'Tokyo Ghoul', icon: '👹', color: '#DC2626' },
  ]},
  { section: 'Shows', items: [
    { id: 'Adventure time', name: 'Adventure Time', icon: '⚔️', color: '#3B82F6' },
    { id: 'Cuphead', name: 'Cuphead', icon: '☕', color: '#EF4444' },
    { id: 'Games', name: 'Gaming', icon: '🎮', color: '#8B5CF6' },
    { id: 'Marvel', name: 'Marvel', icon: '🦸', color: '#E24B4A' },
    { id: 'rick-morty', name: 'Rick & Morty', icon: '🧪', color: '#10B981' },
  ]},
  { section: 'Style', items: [
    { id: 'dark', name: 'Dark', icon: '🌙', color: '#6B7280' },
    { id: 'Old', name: 'Retro', icon: '📻', color: '#D97706' },
    { id: 'Black & White', name: 'B&W', icon: '🎨', color: '#374151' },
    { id: 'minimalist', name: 'Mini', icon: '◻️', color: '#9CA3AF' },
    { id: 'space', name: 'Space', icon: '🌌', color: '#7C3AED' },
    { id: 'pik', name: 'pik art', icon: '🎆', color: '#7C3AED' },
  ]},
  { section: '🇹🇳 Tounsi', items: [
    { id: 'ri9-tounsi', name: 'Ri9 Tounsi', icon: '🇹🇳', color: '#E24B4A' },
  ]},
  { section: 'More', items: [
    { id: 'custom', name: 'Custom Order', icon: '🎨', color: '#ff4444', link: 'custom-order.html' },
  ]}
];

// ==================== PRODUCTS ====================
const PRODUCTS = [
  { id:1,  name:"Fin",  img:"stickers/1.jpg", cat:"Adventure time",    price:0.700, tag:"" },

  { id:2,  name:"BMO",    img:"stickers/3.jpg", cat:"Adventure time",    price:0.700, tag:"" },

  { id:3,  name:"",img:"stickers/2.jpg", cat:"Cuphead",  price:0.700, tag:"" },

  { id:4,  name:"No Symbol",          img:"stickers/4.jpg", cat:"dark",  price:0.700, tag:"" },

  { id:5,  name:"Kilwa",      img:"stickers/5.jpg", cat:"anime",  price:0.700, tag:"" },

  { id:6,  name:"Jake",         img:"stickers/6.jpg", cat:"Adventure time",  price:0.700, tag:"" },

  { id:7,  name:"Screem",     img:"stickers/7.jpg", cat:"dark",    price:0.700, tag:"" },

  { id:8,  name:"Gojo" ,     img:"stickers/8.jpg", cat:"anime", price:0.700, tag:"" },

  { id:9,  name:"Gojo" ,         img:"stickers/9.png", cat:"anime", price:0.700, tag:"" },

  { id:10, name:"Hellsing",      img:"stickers/10.jpg", cat:"anime",  price:0.700, tag:"" },

  { id:11, name:"Cuphead & mugman",  img:"stickers/11.jpg", cat:"Cuphead",  price:0.700, tag:"" },

  { id:12, name:"Sepii",       img:"stickers/12.jpg", cat:"Cuphead",  price:0.700, tag:"" },

  { id:13, name:"HHH",       img:"stickers/13.jpg", cat:"Cuphead",  price:0.700, tag:"" },

  { id:14, name:"Adventure",       img:"stickers/14.png", cat:"Adventure time",  price:0.700, tag:"" },

  { id:15, name:"Hilda",       img:"stickers/15.jpg", cat:"Cuphead",  price:0.700, tag:"" },

  { id:16, name:"Ribyy & Croakas",       img:"stickers/16.jpg", cat:"Cuphead",  price:0.700, tag:"" },

  { id:17, name:"DJIMMI",       img:"stickers/17.jpg", cat:"Cuphead",  price:0.700, tag:"" },

  { id:18, name:"Baroness",       img:"stickers/18.jpg", cat:"Cuphead",  price:0.700, tag:"" },

  { id:19, name:"The devil",       img:"stickers/19.jpg", cat:"Cuphead",  price:0.700, tag:"" },

  { id:20, name:"Root pack",       img:"stickers/20.jpg", cat:"Cuphead",  price:0.700, tag:"" },

  { id:21, name:"King dice",       img:"stickers/21.jpg", cat:"Cuphead",  price:0.700, tag:"" },

  { id:22, name:"Hollow knight",       img:"stickers/22.jpg", cat:"Games",  price:0.700, tag:"" },

  { id:23, name:"",       img:"stickers/23.jpg", cat:"",  price:0.700, tag:"" },  

  { id:24, name:"Luigi ",       img:"stickers/25.jpg", cat:"Games",  price:0.700, tag:"" },

  { id:25, name:"Spidi ",       img:"stickers/26.jpg", cat:"Marvel",  price:0.700, tag:"" },

  { id:26, name:"Moon ",       img:"stickers/27.jpg", cat:"Marvel",  price:0.700, tag:"" },

  { id:27, name:"Iron Man ",       img:"stickers/29.jpg", cat:"Marvel",  price:0.700, tag:"" },

  { id:28, name:"Iron Man  ",       img:"stickers/30.jpg", cat:"Marvel",  price:0.700, tag:"" },

  { id:29, name:"Capten  ",       img:"stickers/31.jpg", cat:"Marvel",  price:0.700, tag:"" },

  { id:30, name:"Strange ",       img:"stickers/32.jpg", cat:"Marvel",  price:0.700, tag:"" },

  { id:31, name:" Deadpool",       img:"stickers/33.jpg", cat:"Marvel",  price:0.700, tag:"" },

  { id:32, name:"Ghost ",       img:"stickers/34.jpg", cat:"Marvel",  price:0.700, tag:"" },

  { id:33, name:"Spidi ",       img:"stickers/35.jpg", cat:"Marvel",  price:0.700, tag:"" },

  { id:34, name:"Deadpool ",       img:"stickers/36.jpg", cat:"Marvel",  price:0.700, tag:"" },

  { id:35, name:"Crartoon ",       img:"stickers/37.jpg", cat:"Old",  price:0.700, tag:"" },

  { id:36, name:"Fin & Jake ",       img:"stickers/38.jpg", cat:"Old",  price:0.700, tag:"" },

  { id:37, name:"Rick & Morty ",       img:"stickers/39.jpg", cat:"Old",  price:0.700, tag:"" },

  { id:38, name:"Courage ",       img:"stickers/40.jpg", cat:"Old",  price:0.700, tag:"" },

  { id:39, name:"Black clover ",       img:"stickers/41.jpg", cat:"anime",  price:0.700, tag:"" },

  { id:40, name:"Sponch BoB ",       img:"stickers/42.jpg", cat:"Old",  price:0.700, tag:"" },

  { id:41, name:"Adventure time ",       img:"stickers/43.jpg", cat:"Adventure time",  price:0.700, tag:"" },

  { id:42, name:"Old 1 ",       img:"stickers/44.jpg", cat:"Old",  price:0.700, tag:"" },

  { id:43, name:"Spidi ",       img:"stickers/45.jpg", cat:"Marvel",  price:0.700, tag:"" },

  { id:44, name:"Adventure time ",       img:"stickers/46.jpg", cat:"Adventure time",  price:0.700, tag:"" },

  { id:45, name:"Mous ",       img:"stickers/47.jpg", cat:"Old",  price:0.700, tag:"" },

  { id:46, name:"Joker ",       img:"stickers/48.jpg", cat:"Old",  price:0.700, tag:"" },

  { id:47, name:"B&W 1 ",       img:"stickers/49.jpg", cat:"Black & White",  price:0.700, tag:"" },

  { id:48, name:" B&W 2",       img:"stickers/50.jpg", cat:"Black & White",  price:0.700, tag:"" },

  { id:49, name:"B&W 3 ",       img:"stickers/51.jpg", cat:"Black & White",  price:0.700, tag:"" },

  { id:50, name:"B&W 4",       img:"stickers/52.jpg", cat:"Black & White",  price:0.700, tag:"" },

  { id:51, name:" B&W 5",       img:"stickers/53.jpg", cat:"Black & White",  price:0.700, tag:"" },

  { id:52, name:"B&W 6",       img:"stickers/54.jpg", cat:"Black & White",  price:0.700, tag:"" },

  { id:53, name:" B&W 7",       img:"stickers/55.jpg", cat:"Black & White",  price:0.700, tag:"" },

  { id:54, name:"B&W 8  ",       img:"stickers/56.jpg", cat:"Black & White",  price:0.700, tag:"" },

  { id:55, name:" B&W 9 ",       img:"stickers/57.jpg", cat:"Black & White",  price:0.700, tag:"" },

  { id:56, name:" B&W 10",       img:"stickers/58.jpg", cat:"Black & White",  price:0.700, tag:"" },

  { id:57, name:"B&W 11 ",       img:"stickers/59.jpg", cat:"Black & White",  price:0.700, tag:"" },

  { id:58, name:" B&W 12",       img:"stickers/60.jpg", cat:"Black & White",  price:0.700, tag:"" },

  { id:59, name:"B&W 13 ",       img:"stickers/61.jpg", cat:"Black & White",  price:0.700, tag:"" },

  { id:60, name:" 1  ",       img:"stickers/62.png", cat:"anime",  price:0.700, tag:"" },

  { id:61, name:" 2 ",       img:"stickers/63.png", cat:"anime",  price:0.700, tag:"" },

  { id:62, name:" 3 ",       img:"stickers/64.png", cat:"anime",  price:0.700, tag:"" },

  { id:63, name:" 4",       img:"stickers/65.png", cat:"anime",  price:0.700, tag:"" },

  { id:64, name:"  5",       img:"stickers/66.png", cat:"anime",  price:0.700, tag:"" },

  { id:65, name:" 6 ",       img:"stickers/67.png", cat:"anime",  price:0.700, tag:"" },

  { id:66, name:"  7",       img:"stickers/68.png", cat:"anime",  price:0.700, tag:"" },

  { id:67, name:"  8",       img:"stickers/69.png", cat:"anime",  price:0.700, tag:"" },

  { id:68, name:" 9",       img:"stickers/70.png", cat:"anime",  price:0.700, tag:"" },

  { id:69, name:" 10 ",       img:"stickers/71.png", cat:"anime",  price:0.700, tag:"" },

  { id:70, name:" 11",       img:"stickers/72.png", cat:"anime",  price:0.700, tag:"" },

  { id:71, name:" 12",       img:"stickers/73.png", cat:"anime",  price:0.700, tag:"" },

  { id:72, name:"  13",       img:"stickers/74.png", cat:"anime",  price:0.700, tag:"" }, 

  { id:73, name:" p 14",       img:"stickers/24.jpg", cat:"Cuphead",  price:0.700, tag:"" },

  { id:74, name:"ri9-tounsi 1",       img:"stickers/76.jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:75, name:" ri9-tounsi 2",       img:"stickers/77.jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:76, name:"ri9-tounsi 3 ",       img:"stickers/78.jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:77, name:"ri9-tounsi 4 ",       img:"stickers/79.jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:78, name:"pik 1 ",       img:"stickers/80.jpg", cat:"pik",  price:0.700, tag:"" },

  { id:79, name:"pik 2 ",       img:"stickers/81.jpg", cat:"pik",  price:0.700, tag:"" },

  { id:80, name:"pik 3 ",       img:"stickers/82.jpg", cat:"pik",  price:0.700, tag:"" },

  { id:81, name:"pik 4 ",       img:"stickers/84 (1).jpg", cat:"pik",  price:0.700, tag:"" },

  { id:82, name:"ri9-tounsi 5",       img:"stickers/84 (2).jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:83, name:"ri9-tounsi 6 ",       img:"stickers/83.jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:84, name:"pik 5 ",       img:"stickers/85 (1).jpg", cat:"pik",  price:0.700, tag:"" },

  { id:85, name:"pik 6 ",       img:"stickers/85 (2).jpg", cat:"pik",  price:0.700, tag:"" },

  { id:88, name:"pik 8 ",       img:"stickers/85 (4).jpg", cat:"pik",  price:0.700, tag:"" },

  { id:89, name:"pik 9 ",       img:"stickers/85 (5).jpg", cat:"pik",  price:0.700, tag:"" },

  { id:90, name:"pik 10 ",       img:"stickers/85 (8).jpg", cat:"pik",  price:0.700, tag:"" },

  { id:91, name:"pik 11 ",       img:"stickers/85 (10).jpg", cat:"pik",  price:0.700, tag:"" },


  { id:94, name:"pik 14 ",       img:"stickers/85 (13).jpg", cat:"pik",  price:0.700, tag:"" },


  { id:95, name:"ri9-tounsi 7",       img:"stickers/85 (14).jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:96, name:"ri9-tounsi 9 ",       img:"stickers/85 (18).jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:97, name:" ri9-tounsi 8 ",       img:"stickers/85 (17).jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:98, name:"ri9-tounsi 10 ",       img:"stickers/85 (19).jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:99, name:" ri9-tounsi 11",       img:"stickers/85 (20).jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:100, name:" ri9-tounsi 12 ",       img:"stickers/85 (21).jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:101, name:" ri9-tounsi 13 ",       img:"stickers/85 (23).jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:102, name:" ri9-tounsi 14 ",       img:"stickers/85 (24).jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:103, name:" ri9-tounsi 15",       img:"stickers/85 (25).jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:104, name:" ri9-tounsi 16 ",       img:"stickers/85 (26).jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:105, name:" ri9-tounsi 17 ",       img:"stickers/85 (28).jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:106, name:" random 2 ",       img:"stickers/75.jpg", cat:"",  price:0.700, tag:"" },

  { id:107, name:" ri9-tounsi 19",       img:"stickers/85 (30).jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:108, name:" ri9-tounsi 20",       img:"stickers/85 (31).jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:109, name:" ri9-tounsi 21",       img:"stickers/85 (32).jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:110, name:" ri9-tounsi 22",       img:"stickers/85 (35).jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:111, name:" pik 15",       img:"stickers/85 (36).jpg", cat:"ri9-tounsi",  price:0.700, tag:"" },

  { id:112, name:"random 1",       img:"stickers/85 (34).jpg", cat:"",  price:0.700, tag:"" },

  { id:113, name:"1 (1)", img:"stickers/1 (1).jpg", cat:"pik", price:0.700 },
  { id:114, name:"1 (4)", img:"stickers/1 (4).gif", cat:"pik", price:0.700 },
  { id:115, name:"1 (14)", img:"stickers/1 (14).jpg", cat:"pik", price:0.700 },
  { id:116, name:"1 (34)", img:"stickers/1 (34).jpg", cat:"pik", price:0.700 },
  { id:117, name:"1 (47)", img:"stickers/1 (47).jpg", cat:"pik", price:0.700 },
  { id:118, name:"1 (48)", img:"stickers/1 (48).jpg", cat:"pik", price:0.700 },
  { id:119, name:"1 (51)", img:"stickers/1 (51).jpg", cat:"pik", price:0.700 },
  { id:120, name:"1 (53)", img:"stickers/1 (53).jpg", cat:"pik", price:0.700 },
  { id:121, name:"1 (65)", img:"stickers/1 (65).jpg", cat:"pik", price:0.700 },
  { id:122, name:"1 (103)", img:"stickers/1 (103).jpg", cat:"pik", price:0.700 },
  { id:123, name:"1 (106)", img:"stickers/1 (106).jpg", cat:"pik", price:0.700 },
  { id:124, name:"1 (109)", img:"stickers/1 (109).jpg", cat:"pik", price:0.700 },
  { id:125, name:"1 (125)", img:"stickers/1 (125).jpg", cat:"pik", price:0.700 },
  { id:126, name:"1 (149)", img:"stickers/1 (149).jpg", cat:"pik", price:0.700 },
  { id:127, name:"1 (162)", img:"stickers/1 (162).jpg", cat:"pik", price:0.700 },
  { id:128, name:"1 (190)", img:"stickers/1 (190).jpg", cat:"pik", price:0.700 },
  { id:129, name:"1 (202)", img:"stickers/1 (202).jpg", cat:"pik", price:0.700 },
  { id:130, name:"1 (215)", img:"stickers/1 (215).jpg", cat:"pik", price:0.700 },
  { id:131, name:"1 (263)", img:"stickers/1 (263).jpg", cat:"pik", price:0.700 },
  { id:132, name:"1 (290)", img:"stickers/1 (290).jpg", cat:"pik", price:0.700 },
  { id:133, name:"1 (295)", img:"stickers/1 (295).jpg", cat:"pik", price:0.700 },
  { id:134, name:"1 (649)", img:"stickers/1 (649).jpg", cat:"pik", price:0.700 },
  { id:135, name:"1 (626)", img:"stickers/1 (626).jpg", cat:"pik", price:0.700 },
  { id:136, name:"1 (624)", img:"stickers/1 (624).jpg", cat:"pik", price:0.700 },
  { id:137, name:"1 (554)", img:"stickers/1 (554).jpg", cat:"pik", price:0.700 },
  { id:138, name:"1 (541)", img:"stickers/1 (541).jpg", cat:"pik", price:0.700 },
  { id:139, name:"1 (534)", img:"stickers/1 (534).jpg", cat:"pik", price:0.700 },
  { id:140, name:"1 (469)", img:"stickers/1 (469).jpg", cat:"pik", price:0.700 },
  { id:141, name:"1 (454)", img:"stickers/1 (454).jpg", cat:"pik", price:0.700 },
  { id:142, name:"1 (439)", img:"stickers/1 (439).jpg", cat:"pik", price:0.700 },
  { id:143, name:"1 (428)", img:"stickers/1 (428).jpg", cat:"pik", price:0.700 },
  { id:144, name:"1 (399)", img:"stickers/1 (399).jpg", cat:"pik", price:0.700 },
  { id:145, name:"1 (395)", img:"stickers/1 (395).jpg", cat:"pik", price:0.700 },
  { id:146, name:"1 (392)", img:"stickers/1 (392).jpg", cat:"pik", price:0.700 },
  { id:147, name:"1 (388)", img:"stickers/1 (388).jpg", cat:"pik", price:0.700 },
  { id:148, name:"1 (340)", img:"stickers/1 (340).jpg", cat:"pik", price:0.700 },
  { id:149, name:"1 (344)", img:"stickers/1 (344).jpg", cat:"pik", price:0.700 },
  { id:150, name:"1 (345)", img:"stickers/1 (345).jpg", cat:"pik", price:0.700 },
  { id:151, name:"1 (330)", img:"stickers/1 (330).jpg", cat:"pik", price:0.700 },
  { id:152, name:"1 (3)", img:"stickers/1 (3).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:153, name:"1 (155)", img:"stickers/1 (155).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:154, name:"1 (273)", img:"stickers/1 (273).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:155, name:"1 (297)", img:"stickers/1 (297).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:156, name:"1 (298)", img:"stickers/1 (298).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:157, name:"1 (362)", img:"stickers/1 (362).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:158, name:"1 (366)", img:"stickers/1 (366).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:159, name:"1 (370)", img:"stickers/1 (370).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:160, name:"1 (409)", img:"stickers/1 (409).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:161, name:"1 (423)", img:"stickers/1 (423).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:162, name:"1 (448)", img:"stickers/1 (448).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:163, name:"1 (449)", img:"stickers/1 (449).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:164, name:"1 (467)", img:"stickers/1 (467).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:165, name:"1 (468)", img:"stickers/1 (468).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:167, name:"1 (480)", img:"stickers/1 (480).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:168, name:"1 (482)", img:"stickers/1 (482).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:170, name:"1 (531)", img:"stickers/1 (531).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:171, name:"1 (532)", img:"stickers/1 (532).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:172, name:"1 (533)", img:"stickers/1 (533).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:173, name:"1 (529)", img:"stickers/1 (529).jpg", cat:"pik", price:0.700 },
  { id:174, name:"1 (538)", img:"stickers/1 (538).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:175, name:"1 (544)", img:"stickers/1 (544).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:176, name:"1 (549)", img:"stickers/1 (549).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:178, name:"1 (607)", img:"stickers/1 (607).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:179, name:"1 (629)", img:"stickers/1 (629).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:183, name:"1 (656)", img:"stickers/1 (656).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:184, name:"1 (669)", img:"stickers/1 (669).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:187, name:"1 (701)", img:"stickers/1 (701).jpg", cat:"pik", price:0.700 },
  { id:190, name:"1 (4)", img:"stickers/1 (4).jpg", cat:"anime", price:0.700 },
  { id:191, name:"1 (26)", img:"stickers/1 (26).jpg", cat:"anime", price:0.700 },
  { id:192, name:"1 (35)", img:"stickers/1 (35).jpg", cat:"anime", price:0.700 },
  { id:193, name:"1 (36)", img:"stickers/1 (36).jpg", cat:"anime", price:0.700 },
  { id:194, name:"1 (152)", img:"stickers/1 (152).jpg", cat:"attack-on-titan", price:0.700 },
  { id:195, name:"1 (5)", img:"stickers/1 (5).jpg", cat:"attack-on-titan", price:0.700 },
  { id:196, name:"1 (6)", img:"stickers/1 (6).jpg", cat:"minimalist", price:0.700 },
  { id:197, name:"1 (8)", img:"stickers/1 (8).jpg", cat:"Black & White", price:0.700 },
  { id:198, name:"1 (9)", img:"stickers/1 (9).jpg", cat:"attack-on-titan", price:0.700 },
  { id:199, name:"1 (10)", img:"stickers/1 (10).jpg", cat:"death-note", price:0.700 },
  { id:200, name:"1 (11)", img:"stickers/1 (11).jpg", cat:"Old", price:0.700 },
  { id:201, name:"1 (13)", img:"stickers/1 (13).jpg", cat:"anime", price:0.700 },
  { id:202, name:"1 (15)", img:"stickers/1 (15).jpg", cat:"one-piece", price:0.700 },
  { id:203, name:"1 (16)", img:"stickers/1 (16).jpg", cat:"Old", price:0.700 },
  { id:204, name:"1 (18)", img:"stickers/1 (18).jpg", cat:"dark", price:0.700 },
  { id:206, name:"1 (20)", img:"stickers/1 (20).jpg", cat:"naruto", price:0.700 },
  { id:207, name:"1 (24)", img:"stickers/1 (24).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:208, name:"1 (25)", img:"stickers/1 (25).jpg", cat:"demon-slayer", price:0.700 },
  { id:210, name:"1 (27)", img:"stickers/1 (27).jpg", cat:"attack-on-titan", price:0.700 },
  { id:211, name:"1 (28)", img:"stickers/1 (28).jpg", cat:"death-note", price:0.700 },
  { id:212, name:"1 (29)", img:"stickers/1 (29).jpg", cat:"Marvel", price:0.700 },
  { id:214, name:"1 (31)", img:"stickers/1 (31).jpg", cat:"one-piece", price:0.700 },
  { id:216, name:"1 (37)", img:"stickers/1 (37).jpg", cat:"ri9-tounsi", price:0.700 },
  { id:217, name:"1 (39)", img:"stickers/1 (39).jpg", cat:"dragon-ball", price:0.700 },
  { id:218, name:"1 (40)", img:"stickers/1 (40).jpg", cat:"minimalist ", price:0.700 },
  { id:219, name:"1 (42)", img:"stickers/1 (42).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:220, name:"1 (43)", img:"stickers/1 (43).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:221, name:"1 (45)", img:"stickers/1 (45).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:223, name:"1 (46)", img:"stickers/1 (46).jpg", cat:"dark", price:0.700 },
  { id:224, name:"1 (50)", img:"stickers/1 (50).jpg", cat:"space", price:0.700 },
  { id:225, name:"1 (54)", img:"stickers/1 (54).jpg", cat:"bleach", price:0.700 },
  { id:226, name:"1 (55)", img:"stickers/1 (55).jpg", cat:"Games", price:0.700 },
  { id:227, name:"1 (56)", img:"stickers/1 (56).jpg", cat:"bleach", price:0.700 },
  { id:228, name:"1 (57)", img:"stickers/1 (57).jpg", cat:"space", price:0.700 },
  { id:229, name:"1 (58)", img:"stickers/1 (58).jpg", cat:"demon-slayer", price:0.700 },
  { id:300, name:"1 (59)", img:"stickers/1 (59).jpg", cat:"demon-slayer", price:0.700 },
  { id:301, name:"1 (60)", img:"stickers/1 (60).jpg", cat:"dragon-ball", price:0.700 },
  { id:302, name:"1 (61)", img:"stickers/1 (61).jpg", cat:"Black & White", price:0.700 },
  { id:303, name:"1 (62)", img:"stickers/1 (62).jpg", cat:"naruto", price:0.700 },
  { id:306666, name:"1 (63)", img:"stickers/1 (63).jpg", cat:"Marvel", price:0.700 },
  { id:304, name:"1 (64)", img:"stickers/1 (64).jpg", cat:"minimalist", price:0.700 },
  { id:306, name:"1 (66)", img:"stickers/1 (66).jpg", cat:"", price:0.700 },
  { id:307, name:"1 (67)", img:"stickers/1 (67).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:308, name:"1 (68)", img:"stickers/1 (68).jpg", cat:"dragon-ball", price:0.700 },
  { id:309, name:"1 (69)", img:"stickers/1 (69).jpg", cat:"Black & White", price:0.700 },
  { id:310, name:"1 (70)", img:"stickers/1 (70).jpg", cat:"attack-on-titan", price:0.700 },
  { id:311, name:"1 (71)", img:"stickers/1 (71).jpg", cat:"Cuphead", price:0.700 },
  { id:312, name:"1 (72)", img:"stickers/1 (72).jpg", cat:"one-piece", price:0.700 },
  { id:313, name:"1 (73)", img:"stickers/1 (73).jpg", cat:"Black & White", price:0.700 },
  { id:314, name:"1 (74)", img:"stickers/1 (74).jpg", cat:"minimalist", price:0.700 },
  { id:315, name:"1 (75)", img:"stickers/1 (75).jpg", cat:"death-note", price:0.700 },
  { id:316, name:"1 (76)", img:"stickers/1 (76).jpg", cat:"anime", price:0.700 },
  { id:317, name:"1 (77)", img:"stickers/1 (77).jpg", cat:"anime", price:0.700 },
  { id:318, name:"1 (78)", img:"stickers/1 (78).jpg", cat:"space", price:0.700 },
  { id:319, name:"1 (79)", img:"stickers/1 (79).jpg", cat:"dragon-ball", price:0.700 },
  { id:320, name:"1 (80)", img:"stickers/1 (80).jpg", cat:"dragon-ball", price:0.700 },
  { id:321, name:"1 (81)", img:"stickers/1 (81).jpg", cat:"minimalist", price:0.700 },
  { id:322, name:"1 (82)", img:"stickers/1 (82).jpg", cat:"bleach", price:0.700 },
  { id:323, name:"1 (83)", img:"stickers/1 (83).jpg", cat:"dragon-ball", price:0.700 },
  { id:324, name:"1 (84)", img:"stickers/1 (84).jpg", cat:"dark", price:0.700 },
  { id:325, name:"1 (85)", img:"stickers/1 (85).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:326, name:"1 (86)", img:"stickers/1 (86).jpg", cat:"naruto", price:0.700 },
  { id:329, name:"1 (90)", img:"stickers/1 (90).jpg", cat:"Black & White", price:0.700 },
  { id:330, name:"1 (91)", img:"stickers/1 (91).jpg", cat:"demon-slayer", price:0.700 },
  { id:331, name:"1 (93)", img:"stickers/1 (93).jpg", cat:"minimalist ", price:0.700 },
  { id:332, name:"1 (94)", img:"stickers/1 (94).jpg", cat:"demon-slayer", price:0.700 },
  { id:333, name:"1 (95)", img:"stickers/1 (95).jpg", cat:"demon-slayer", price:0.700 },
  { id:334, name:"1 (96)", img:"stickers/1 (96).jpg", cat:"attack-on-titan", price:0.700 },
  { id:335, name:"1 (97)", img:"stickers/1 (97).jpg", cat:"Old", price:0.700 },
  { id:336, name:"1 (98)", img:"stickers/1 (98).jpg", cat:"death-note", price:0.700 },
  { id:337, name:"1 (100)", img:"stickers/1 (100).jpg", cat:"one-piece", price:0.700 },
  { id:338, name:"1 (102)", img:"stickers/1 (102).jpg", cat:"attack-on-titan", price:0.700 },
  { id:339, name:"1 (104)", img:"stickers/1 (104).jpg", cat:"one-piece", price:0.700 },
  { id:340, name:"1 (105)", img:"stickers/1 (105).jpg", cat:"attack-on-titan", price:0.700 },
  { id:341, name:"1 (107)", img:"stickers/1 (107).jpg", cat:"bleach", price:0.700 },
  { id:342, name:"1 (108)", img:"stickers/1 (108).jpg", cat:"space", price:0.700 },
  { id:343, name:"1 (110)", img:"stickers/1 (110).jpg", cat:"attack-on-titan", price:0.700 },
  { id:344, name:"1 (111)", img:"stickers/1 (111).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:345, name:"1 (112)", img:"stickers/1 (112).jpg", cat:"rick-morty", price:0.700 },
  { id:346, name:"1 (113)", img:"stickers/1 (113).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:347, name:"1 (115)", img:"stickers/1 (115).jpg", cat:"minimalist", price:0.700 },
  { id:348, name:"1 (116)", img:"stickers/1 (116).jpg", cat:"Adventure time", price:0.700 },
  { id:349, name:"1 (117)", img:"stickers/1 (117).jpg", cat:"ri9-tounsi", price:0.700 },
  { id:350, name:"1 (118)", img:"stickers/1 (118).jpg", cat:"death-note", price:0.700 },
  { id:351, name:"1 (119)", img:"stickers/1 (119).jpg", cat:"dragon-ball", price:0.700 },
  { id:352, name:"1 (120)", img:"stickers/1 (120).jpg", cat:"space", price:0.700 },
  { id:353, name:"1 (121)", img:"stickers/1 (121).jpg", cat:"one-piece", price:0.700 },
  { id:354, name:"1 (122)", img:"stickers/1 (122).jpg", cat:"space", price:0.700 },
  { id:355, name:"1 (123)", img:"stickers/1 (123).jpg", cat:"anime", price:0.700 },
  { id:356, name:"1 (124)", img:"stickers/1 (124).jpg", cat:"space", price:0.700 },
  { id:357, name:"1 (125)", img:"stickers/1 (125).jpg", cat:"pik", price:0.700 },
  { id:358, name:"1 (127)", img:"stickers/1 (127).jpg", cat:"minimalist", price:0.700 },
  { id:359, name:"1 (128)", img:"stickers/1 (128).jpg", cat:"Black & White", price:0.700 },
  { id:360, name:"1 (129)", img:"stickers/1 (129).jpg", cat:"car", price:0.700 },
  { id:361, name:"1 (130)", img:"stickers/1 (130).jpg", cat:"anime", price:0.700 },
  { id:362, name:"1 (131)", img:"stickers/1 (131).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:364, name:"1 (138)", img:"stickers/1 (138).jpg", cat:"", price:0.700 },
  { id:365, name:"1 (133)", img:"stickers/1 (133).jpg", cat:"", price:0.700 },
  { id:366, name:"1 (134)", img:"stickers/1 (134).jpg", cat:"", price:0.700 },
  { id:367, name:"1 (135)", img:"stickers/1 (135).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:368, name:"1 (139)", img:"stickers/1 (139).jpg", cat:"Old", price:0.700 },
  { id:369, name:"1 (140)", img:"stickers/1 (140).jpg", cat:"bleach", price:0.700 },
  { id:370, name:"1 (141)", img:"stickers/1 (141).jpg", cat:"dragon-ball", price:0.700 },
  { id:371, name:"1 (142)", img:"stickers/1 (142).jpg", cat:"naruto", price:0.700 },
  { id:372, name:"1 (143)", img:"stickers/1 (143).jpg", cat:"death-note", price:0.700 },
  { id:373, name:"1 (144)", img:"stickers/1 (144).jpg", cat:"one-piece", price:0.700 },
  { id:374, name:"1 (145)", img:"stickers/1 (145).jpg", cat:"bleach", price:0.700 },
  { id:375, name:"1 (147)", img:"stickers/1 (147).jpg", cat:"Black & White", price:0.700 },
  { id:376, name:"1 (150)", img:"stickers/1 (150).jpg", cat:"dragon-ball", price:0.700 },
  { id:378, name:"1 (151)", img:"stickers/1 (151).jpg", cat:"Adventure time", price:0.700 },
  { id:379, name:"1 (153)", img:"stickers/1 (153).jpg", cat:"dragon-ball", price:0.700 },
  { id:380, name:"1 (154)", img:"stickers/1 (154).jpg", cat:"anime", price:0.700 },
  { id:381, name:"1 (155)", img:"stickers/1 (155).jpg", cat:" jujutsu-kaisen", price:0.700 },
  { id:383, name:"1 (157)", img:"stickers/1 (157).jpg", cat:"car", price:0.700 },
  { id:384, name:"1 (158)", img:"stickers/1 (158).jpg", cat:"Posters", price:0.700 },
  { id:385, name:"1 (159)", img:"stickers/1 (159).jpg", cat:"demon-slayer", price:0.700 },
  { id:386, name:"1 (160)", img:"stickers/1 (160).jpg", cat:"minimalist", price:0.700 },
  { id:387, name:"1 (161)", img:"stickers/1 (161).jpg", cat:"anime", price:0.700 },
  { id:388, name:"1 (163)", img:"stickers/1 (163).jpg", cat:"naruto", price:0.700 },
  { id:389, name:"1 (165)", img:"stickers/1 (165).jpg", cat:" death-note", price:0.700 },
  { id:390, name:"1 (166)", img:"stickers/1 (166).jpg", cat:" bleach", price:0.700 },
  { id:391, name:"1 (167)", img:"stickers/1 (167).jpg", cat:"anime ", price:0.700 },
  { id:392, name:"1 (168)", img:"stickers/1 (168).jpg", cat:"dark", price:0.700 },
  { id:393, name:"1 (169)", img:"stickers/1 (169).jpg", cat:"one-piece", price:0.700 },
  { id:394, name:"1 (170)", img:"stickers/1 (170).jpg", cat:"one-piece", price:0.700 },
  { id:395, name:"1 (171)", img:"stickers/1 (171).jpg", cat:"naruto", price:0.700 },
  { id:396, name:"1 (172)", img:"stickers/1 (172).jpg", cat:"dragon-ball", price:0.700 },
  { id:397, name:"1 (175)", img:"stickers/1 (175).jpg", cat:"demon-slayer", price:0.700 },
  { id:510, name:"1 (173)", img:"stickers/1 (173).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:398, name:"1 (176)", img:"stickers/1 (176).jpg", cat:"", price:0.700 },
  { id:399, name:"1 (177)", img:"stickers/1 (177).jpg", cat:"Black & White", price:0.700 },
  { id:400, name:"1 (178)", img:"stickers/1 (178).jpg", cat:"one-piece", price:0.700 },
  { id:401, name:"1 (179)", img:"stickers/1 (179).jpg", cat:"Marvel", price:0.700 },
  { id:402, name:"1 (180)", img:"stickers/1 (180).jpg", cat:"dragon-ball", price:0.700 },
  { id:403, name:"1 (181)", img:"stickers/1 (181).jpg", cat:"ri9-tounsi", price:0.700 },
  { id:404, name:"1 (182)", img:"stickers/1 (182).jpg", cat:"Black & White", price:0.700 },
  { id:405, name:"1 (183)", img:"stickers/1 (183).jpg", cat:"Marvel", price:0.700 },
  { id:406, name:"1 (184)", img:"stickers/1 (184).jpg", cat:"death-note", price:0.700 },
  { id:407, name:"1 (185)", img:"stickers/1 (185).jpg", cat:"death-note", price:0.700 },
  { id:408, name:"1 (187)", img:"stickers/1 (187).jpg", cat:"Black & White", price:0.700 },
  { id:409, name:"1 (188)", img:"stickers/1 (188).jpg", cat:"bleach", price:0.700 },
  { id:410, name:"1 (189)", img:"stickers/1 (189).jpg", cat:"dragon-ball", price:0.700 },
  { id:411, name:"1 (190)", img:"stickers/1 (190).jpg", cat:"pik", price:0.700 },
  { id:412, name:"1 (191)", img:"stickers/1 (191).jpg", cat:"space", price:0.700 },
  { id:413, name:"1 (192)", img:"stickers/1 (192).jpg", cat:"minimalist", price:0.700 },
  { id:414, name:"1 (194)", img:"stickers/1 (194).jpg", cat:"Marvel", price:0.700 },
  { id:415, name:"1 (195)", img:"stickers/1 (195).jpg", cat:"dragon-ball", price:0.700 },
  { id:416, name:"1 (196)", img:"stickers/1 (196).jpg", cat:"naruto", price:0.700 },
  { id:417, name:"1 (198)", img:"stickers/1 (198).jpg", cat:"minimalist", price:0.700 },
  { id:418, name:"1 (199)", img:"stickers/1 (199).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:419, name:"1 (200)", img:"stickers/1 (200).jpg", cat:"minimalist", price:0.700 },
  { id:420, name:"1 (201)", img:"stickers/1 (201).jpg", cat:"dark", price:0.700 },
  { id:421, name:"1 (203)", img:"stickers/1 (203).jpg", cat:"death-note", price:0.700 },
  { id:422, name:"1 (204)", img:"stickers/1 (204).jpg", cat:"car", price:0.700 },
  { id:423, name:"1 (205)", img:"stickers/1 (205).jpg", cat:"space", price:0.700 },
  { id:424, name:"1 (206)", img:"stickers/1 (206).jpg", cat:"one-piece", price:0.700 },
  { id:425, name:"1 (207)", img:"stickers/1 (207).jpg", cat:"dragon-ball", price:0.700 },
  { id:426, name:"1 (208)", img:"stickers/1 (208).jpg", cat:"death-note", price:0.700 },
  { id:427, name:"1 (210)", img:"stickers/1 (210).jpg", cat:"dragon-ball", price:0.700 },
  { id:428, name:"1 (212)", img:"stickers/1 (212).jpg", cat:"one-piece", price:0.700 },
  { id:429, name:"1 (213)", img:"stickers/1 (213).jpg", cat:"Marvel", price:0.700 },
  { id:430, name:"1 (214)", img:"stickers/1 (214).jpg", cat:"car", price:0.700 },
  { id:431, name:"1 (216)", img:"stickers/1 (216).jpg", cat:"death-note", price:0.700 },
  { id:432, name:"1 (218)", img:"stickers/1 (218).jpg", cat:"dark", price:0.700 },
  { id:433, name:"1 (219)", img:"stickers/1 (219).jpg", cat:"demon-slayer", price:0.700 },
  { id:434, name:"1 (220)", img:"stickers/1 (220).jpg", cat:"Black & White", price:0.700 },
  { id:435, name:"1 (221)", img:"stickers/1 (221).jpg", cat:"anime", price:0.700 },
  { id:436, name:"1 (222)", img:"stickers/1 (222).jpg", cat:"dragon-ball", price:0.700 },
  { id:437, name:"1 (223)", img:"stickers/1 (223).jpg", cat:"space", price:0.700 },
  { id:438, name:"1 (225)", img:"stickers/1 (225).jpg", cat:"dragon-ball", price:0.700 },
  { id:439, name:"1 (226)", img:"stickers/1 (226).jpg", cat:"Marvel", price:0.700 },
  { id:440, name:"1 (229)", img:"stickers/1 (229).jpg", cat:"Black & White", price:0.700 },
  { id:441, name:"1 (230)", img:"stickers/1 (230).jpg", cat:"pik", price:0.700 },
  { id:442, name:"1 (231)", img:"stickers/1 (231).jpg", cat:"demon-slayer", price:0.700 },
  { id:443, name:"1 (232)", img:"stickers/1 (232).jpg", cat:"minimalist", price:0.700 },
  { id:444, name:"1 (233)", img:"stickers/1 (233).jpg", cat:"dragon-ball", price:0.700 },
  { id:445, name:"1 (234)", img:"stickers/1 (234).jpg", cat:"death-note", price:0.700 },
  { id:446, name:"1 (235)", img:"stickers/1 (235).jpg", cat:"bleach", price:0.700 },
  { id:447, name:"1 (236)", img:"stickers/1 (236).jpg", cat:"minimalist", price:0.700 },
  { id:448, name:"1 (237)", img:"stickers/1 (237).jpg", cat:"space", price:0.700 },
  { id:449, name:"1 (238)", img:"stickers/1 (238).jpg", cat:"naruto", price:0.700 },
  { id:450, name:"1 (239)", img:"stickers/1 (239).jpg", cat:"Black & White", price:0.700 },
  { id:451, name:"1 (240)", img:"stickers/1 (240).jpg", cat:"attack-on-titan", price:0.700 },
  { id:452, name:"1 (241)", img:"stickers/1 (241).jpg", cat:"naruto", price:0.700 },
  { id:453, name:"1 (242)", img:"stickers/1 (242).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:454, name:"1 (243)", img:"stickers/1 (243).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:455, name:"1 (245)", img:"stickers/1 (245).jpg", cat:"anime", price:0.700 },
  { id:456, name:"1 (246)", img:"stickers/1 (246).jpg", cat:"minimalist", price:0.700 },
  { id:457, name:"1 (247)", img:"stickers/1 (247).jpg", cat:"Black & White", price:0.700 },
  { id:458, name:"1 (248)", img:"stickers/1 (248).jpg", cat:"demon-slayer", price:0.700 },
  { id:459, name:"1 (249)", img:"stickers/1 (249).jpg", cat:"", price:0.700 },
  { id:460, name:"1 (250)", img:"stickers/1 (250).jpg", cat:"attack-on-titan", price:0.700 },
  { id:461, name:"1 (251)", img:"stickers/1 (251).jpg", cat:"minimalist", price:0.700 },
  { id:462, name:"1 (252)", img:"stickers/1 (252).jpg", cat:"dragon-ball", price:0.700 },
  { id:463, name:"1 (253)", img:"stickers/1 (253).jpg", cat:"ri9-tounsi", price:0.700 },
  { id:464, name:"1 (254)", img:"stickers/1 (254).jpg", cat:"death-note", price:0.700 },
  { id:465, name:"1 (255)", img:"stickers/1 (255).jpg", cat:"dark", price:0.700 },
  { id:466, name:"1 (257)", img:"stickers/1 (257).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:467, name:"1 (258)", img:"stickers/1 (258).jpg", cat:"demon-slayer", price:0.700 },
  { id:468, name:"1 (259)", img:"stickers/1 (259).jpg", cat:"attack-on-titan", price:0.700 },
  { id:469, name:"1 (260)", img:"stickers/1 (260).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:470, name:"1 (261)", img:"stickers/1 (261).jpg", cat:"dragon-ball", price:0.700 },
  { id:471, name:"1 (262)", img:"stickers/1 (262).jpg", cat:"death-note", price:0.700 },
  { id:472, name:"1 (264)", img:"stickers/1 (264).jpg", cat:"dark", price:0.700 },
  { id:473, name:"1 (265)", img:"stickers/1 (265).jpg", cat:"attack-on-titan", price:0.700 },
  { id:474, name:"1 (266)", img:"stickers/1 (266).jpg", cat:"attack-on-titan", price:0.700 },
  { id:475, name:"1 (267)", img:"stickers/1 (267).jpg", cat:"space", price:0.700 },
  { id:476, name:"1 (268)", img:"stickers/1 (268).jpg", cat:"anime", price:0.700 },
  { id:477, name:"1 (269)", img:"stickers/1 (269).jpg", cat:"anime", price:0.700 },
  { id:478, name:"1 (270)", img:"stickers/1 (270).jpg", cat:"Marvel", price:0.700 },
  { id:479, name:"1 (271)", img:"stickers/1 (271).jpg", cat:"bleach", price:0.700 },
  { id:480, name:"1 (272)", img:"stickers/1 (272).jpg", cat:"demon-slayer", price:0.700 },
  { id:481, name:"1 (274)", img:"stickers/1 (274).jpg", cat:"bleach", price:0.700 },
  { id:482, name:"1 (276)", img:"stickers/1 (276).jpg", cat:"anime", price:0.700 },
  { id:483, name:"1 (277)", img:"stickers/1 (277).jpg", cat:"space", price:0.700 },
  { id:484, name:"1 (278)", img:"stickers/1 (278).jpg", cat:"attack-on-titan", price:0.700 },
  { id:485, name:"1 (279)", img:"stickers/1 (279).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:486, name:"1 (280)", img:"stickers/1 (280).jpg", cat:"dark", price:0.700 },
  { id:487, name:"1 (281)", img:"stickers/1 (281).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:489, name:"1 (282)", img:"stickers/1 (282).jpg", cat:"bleach", price:0.700 },
  { id:490, name:"1 (283)", img:"stickers/1 (283).jpg", cat:"dark", price:0.700 },
  { id:491, name:"1 (284)", img:"stickers/1 (284).jpg", cat:"naruto", price:0.700 },
  { id:492, name:"1 (285)", img:"stickers/1 (285).jpg", cat:"Marvel", price:0.700 },
  { id:493, name:"1 (286)", img:"stickers/1 (286).jpg", cat:"bleach", price:0.700 },
  { id:494, name:"1 (287)", img:"stickers/1 (287).jpg", cat:"attack-on-titan", price:0.700 },
  { id:495, name:"1 (288)", img:"stickers/1 (288).jpg", cat:"one-piece", price:0.700 },
  { id:496, name:"1 (291)", img:"stickers/1 (291).jpg", cat:"demon-slayer", price:0.700 },
  { id:497, name:"1 (292)", img:"stickers/1 (292).jpg", cat:"space", price:0.700 },
  { id:498, name:"1 (293)", img:"stickers/1 (293).jpg", cat:"anime", price:0.700 },
  { id:499, name:"1 (294)", img:"stickers/1 (294).jpg", cat:"space", price:0.700 },
  { id:500, name:"1 (296)", img:"stickers/1 (296).jpg", cat:"dragon-ball", price:0.700 },
  { id:501, name:"1 (299)", img:"stickers/1 (299).jpg", cat:"naruto", price:0.700 },
  { id:502, name:"1 (19)", img:"stickers/1 (19).jpg", cat:"space", price:0.700 },
  { id:503, name:"1 (21)", img:"stickers/1 (21).jpg", cat:"car", price:0.700 },
  { id:504, name:"1 (88)", img:"stickers/1 (88).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:505, name:"1 (114)", img:"stickers/1 (114).jpg", cat:"dark", price:0.700 },
  { id:506, name:"1 (137)", img:"stickers/1 (137).jpg", cat:"bleach", price:0.700 },
  { id:507, name:"1 (156)", img:"stickers/1 (156).jpg", cat:"dragon-ball", price:0.700 },
  { id:509, name:"1 (164)", img:"stickers/1 (164).jpg", cat:"demon-slayer", price:0.700 },
  { id:511, name:"1 (300)", img:"stickers/1 (300).jpg", cat:"dragon-ball", price:0.700 },
  { id:512, name:"1 (301)", img:"stickers/1 (301).jpg", cat:"attack-on-titan", price:0.700 },
  { id:513, name:"1 (302)", img:"stickers/1 (302).jpg", cat:"attack-on-titan", price:0.700 },
  { id:514, name:"1 (303)", img:"stickers/1 (303).jpg", cat:"demon-slayer", price:0.700 },
  { id:515, name:"1 (304)", img:"stickers/1 (304).jpg", cat:"dark", price:0.700 },
  { id:516, name:"1 (305)", img:"stickers/1 (305).jpg", cat:"death-note", price:0.700 },
  { id:517, name:"1 (306)", img:"stickers/1 (306).jpg", cat:"attack-on-titan", price:0.700 },
  { id:518, name:"1 (307)", img:"stickers/1 (307).jpg", cat:"Adventure time", price:0.700 },
  { id:519, name:"1 (308)", img:"stickers/1 (308).jpg", cat:"naruto", price:0.700 },
  { id:520, name:"1 (309)", img:"stickers/1 (309).jpg", cat:"ri9-tounsi", price:0.700 },
  { id:521, name:"1 (310)", img:"stickers/1 (310).jpg", cat:"space", price:0.700 },
  { id:522, name:"1 (311)", img:"stickers/1 (311).jpg", cat:"attack-on-titan", price:0.700 },
  { id:523, name:"1 (312)", img:"stickers/1 (312).jpg", cat:"Marvel", price:0.700 },
  { id:524, name:"1 (313)", img:"stickers/1 (313).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:525, name:"1 (314)", img:"stickers/1 (314).jpg", cat:"death-note", price:0.700 },
  { id:526, name:"1 (315)", img:"stickers/1 (315).jpg", cat:"demon-slayer", price:0.700 },
  { id:527, name:"1 (316)", img:"stickers/1 (316).jpg", cat:"dragon-ball", price:0.700 },
  { id:528, name:"1 (317)", img:"stickers/1 (317).jpg", cat:"demon-slayer", price:0.700 },
  { id:529, name:"1 (319)", img:"stickers/1 (319).jpg", cat:"car", price:0.700 },
  { id:530, name:"1 (320)", img:"stickers/1 (320).jpg", cat:"Cuphead", price:0.700 },
  { id:531, name:"1 (321)", img:"stickers/1 (321).jpg", cat:"attack-on-titan", price:0.700 },
  { id:532, name:"1 (322)", img:"stickers/1 (322).jpg", cat:"naruto", price:0.700 },
  { id:533, name:"1 (323)", img:"stickers/1 (323).jpg", cat:"bleach", price:0.700 },
  { id:534, name:"1 (324)", img:"stickers/1 (324).jpg", cat:"bleach", price:0.700 },
  { id:535, name:"1 (325)", img:"stickers/1 (325).jpg", cat:"bleach", price:0.700 },
  { id:536, name:"1 (326)", img:"stickers/1 (326).jpg", cat:"space", price:0.700 },
  { id:537, name:"1 (327)", img:"stickers/1 (327).jpg", cat:"demon-slayer", price:0.700 },
  { id:538, name:"1 (328)", img:"stickers/1 (328).jpg", cat:"dragon-ball", price:0.700 },
  { id:539, name:"1 (329)", img:"stickers/1 (329).jpg", cat:"dark", price:0.700 },
  { id:540, name:"1 (331)", img:"stickers/1 (331).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:541, name:"1 (332)", img:"stickers/1 (332).jpg", cat:"dragon-ball", price:0.700 },
  { id:542, name:"1 (333)", img:"stickers/1 (333).jpg", cat:"Black & White", price:0.700 },
  { id:543, name:"1 (334)", img:"stickers/1 (334).jpg", cat:"dark", price:0.700 },
  { id:544, name:"1 (335)", img:"stickers/1 (335).jpg", cat:"death-note", price:0.700 },
  { id:545, name:"1 (336)", img:"stickers/1 (336).jpg", cat:"dragon-ball", price:0.700 },
  { id:546, name:"1 (337)", img:"stickers/1 (337).jpg", cat:"anime", price:0.700 },
  { id:547, name:"1 (338)", img:"stickers/1 (338).jpg", cat:"attack-on-titan", price:0.700 },
  { id:548, name:"1 (339)", img:"stickers/1 (339).jpg", cat:"attack-on-titan", price:0.700 },
  { id:549, name:"1 (341)", img:"stickers/1 (341).jpg", cat:"dark", price:0.700 },
  { id:550, name:"1 (342)", img:"stickers/1 (342).jpg", cat:"anime", price:0.700 },
  { id:551, name:"1 (343)", img:"stickers/1 (343).jpg", cat:"attack-on-titan", price:0.700 },
  { id:552, name:"1 (346)", img:"stickers/1 (346).jpg", cat:"attack-on-titan", price:0.700 },
  { id:553, name:"1 (347)", img:"stickers/1 (347).jpg", cat:"anime", price:0.700 },
  { id:554, name:"1 (348)", img:"stickers/1 (348).jpg", cat:"bleach", price:0.700 },
  { id:555, name:"1 (349)", img:"stickers/1 (349).jpg", cat:"space", price:0.700 },
  { id:556, name:"1 (350)", img:"stickers/1 (350).jpg", cat:"space", price:0.700 },
  { id:557, name:"1 (351)", img:"stickers/1 (351).jpg", cat:"Marvel", price:0.700 },
  { id:558, name:"1 (352)", img:"stickers/1 (352).jpg", cat:"dark", price:0.700 },
  { id:559, name:"1 (353)", img:"stickers/1 (353).jpg", cat:"naruto", price:0.700 },
  { id:560, name:"1 (354)", img:"stickers/1 (354).jpg", cat:"ri9-tounsi", price:0.700 },
  { id:561, name:"1 (356)", img:"stickers/1 (356).jpg", cat:"Black & White", price:0.700 },
  { id:562, name:"1 (357)", img:"stickers/1 (357).jpg", cat:"Games", price:0.700 },
  { id:563, name:"1 (358)", img:"stickers/1 (358).jpg", cat:"bleach", price:0.700 },
  { id:564, name:"1 (359)", img:"stickers/1 (359).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:565, name:"1 (360)", img:"stickers/1 (360).jpg", cat:"death-note", price:0.700 },
  { id:566, name:"1 (361)", img:"stickers/1 (361).jpg", cat:"Black & White", price:0.700 },
  { id:567, name:"1 (364)", img:"stickers/1 (364).jpg", cat:"anime", price:0.700 },
  { id:568, name:"1 (365)", img:"stickers/1 (365).jpg", cat:"one-piece", price:0.700 },
  { id:569, name:"1 (367)", img:"stickers/1 (367).jpg", cat:"attack-on-titan", price:0.700 },
  { id:570, name:"1 (368)", img:"stickers/1 (368).jpg", cat:"anime", price:0.700 },
  { id:571, name:"1 (369)", img:"stickers/1 (369).jpg", cat:"attack-on-titan", price:0.700 },
  { id:572, name:"1 (371)", img:"stickers/1 (371).jpg", cat:"naruto", price:0.700 },
  { id:573, name:"1 (372)", img:"stickers/1 (372).jpg", cat:"anime", price:0.700 },
  { id:574, name:"1 (373)", img:"stickers/1 (373).jpg", cat:"naruto", price:0.700 },
  { id:575, name:"1 (374)", img:"stickers/1 (374).jpg", cat:"one-piece", price:0.700 },
  { id:576, name:"1 (375)", img:"stickers/1 (375).jpg", cat:"Black & White", price:0.700 },
  { id:577, name:"1 (376)", img:"stickers/1 (376).jpg", cat:"attack-on-titan", price:0.700 },
  { id:578, name:"1 (378)", img:"stickers/1 (378).jpg", cat:"space", price:0.700 },
  { id:579, name:"1 (379)", img:"stickers/1 (379).jpg", cat:"anime", price:0.700 },
  { id:580, name:"1 (380)", img:"stickers/1 (380).jpg", cat:"minimalist", price:0.700 },
  { id:581, name:"1 (381)", img:"stickers/1 (381).jpg", cat:"attack-on-titan", price:0.700 },
  { id:582, name:"1 (382)", img:"stickers/1 (382).jpg", cat:"one-piece", price:0.700 },
  { id:583, name:"1 (383)", img:"stickers/1 (383).jpg", cat:"ri9-tounsi", price:0.700 },
  { id:584, name:"1 (384)", img:"stickers/1 (384).jpg", cat:"naruto", price:0.700 },
  { id:585, name:"1 (385)", img:"stickers/1 (385).jpg", cat:"naruto", price:0.700 },
  { id:586, name:"1 (386)", img:"stickers/1 (386).jpg", cat:"naruto", price:0.700 },
  { id:587, name:"1 (389)", img:"stickers/1 (389).jpg", cat:"dragon-ball", price:0.700 },
  { id:588, name:"1 (390)", img:"stickers/1 (390).jpg", cat:"naruto", price:0.700 },
  { id:589, name:"1 (391)", img:"stickers/1 (391).jpg", cat:"attack-on-titan", price:0.700 },
  { id:590, name:"1 (393)", img:"stickers/1 (393).jpg", cat:"bleach", price:0.700 },
  { id:591, name:"1 (394)", img:"stickers/1 (394).jpg", cat:"Marvel", price:0.700 },
  { id:592, name:"1 (396)", img:"stickers/1 (396).jpg", cat:"dark", price:0.700 },
  { id:593, name:"1 (397)", img:"stickers/1 (397).jpg", cat:"naruto", price:0.700 },
  { id:594, name:"1 (398)", img:"stickers/1 (398).jpg", cat:"bleach", price:0.700 },
  { id:595, name:"1 (400)", img:"stickers/1 (400).jpg", cat:"bleach", price:0.700 },
  { id:596, name:"1 (401)", img:"stickers/1 (401).jpg", cat:"dragon-ball", price:0.700 },
  { id:597, name:"1 (402)", img:"stickers/1 (402).jpg", cat:"Black & White", price:0.700 },
  { id:598, name:"1 (403)", img:"stickers/1 (403).jpg", cat:"pik", price:0.700 },
  { id:599, name:"1 (405)", img:"stickers/1 (405).jpg", cat:"death-note", price:0.700 },
  { id:600, name:"1 (406)", img:"stickers/1 (406).jpg", cat:"space", price:0.700 },
  { id:601, name:"1 (407)", img:"stickers/1 (407).jpg", cat:"dark", price:0.700 },
  { id:602, name:"1 (408)", img:"stickers/1 (408).jpg", cat:"ri9-tounsi", price:0.700 },
  { id:603, name:"1 (410)", img:"stickers/1 (410).jpg", cat:"naruto", price:0.700 },
  { id:604, name:"1 (411)", img:"stickers/1 (411).jpg", cat:"minimalist", price:0.700 },
  { id:605, name:"1 (412)", img:"stickers/1 (412).jpg", cat:"bleach", price:0.700 },
  { id:606, name:"1 (413)", img:"stickers/1 (413).jpg", cat:"one-piece", price:0.700 },
  { id:607, name:"1 (414)", img:"stickers/1 (414).jpg", cat:"demon-slayer", price:0.700 },
  { id:608, name:"1 (415)", img:"stickers/1 (415).jpg", cat:"death-note", price:0.700 },
  { id:609, name:"1 (416)", img:"stickers/1 (416).jpg", cat:"one-piece", price:0.700 },
  { id:610, name:"1 (417)", img:"stickers/1 (417).jpg", cat:"minimalist", price:0.700 },
  { id:611, name:"1 (418)", img:"stickers/1 (418).jpg", cat:"demon-slayer", price:0.700 },
  { id:612, name:"1 (419)", img:"stickers/1 (419).jpg", cat:"one-piece", price:0.700 },
  { id:613, name:"1 (420)", img:"stickers/1 (420).jpg", cat:"space", price:0.700 },
  { id:614, name:"1 (421)", img:"stickers/1 (421).jpg", cat:"naruto", price:0.700 },
  { id:615, name:"1 (422)", img:"stickers/1 (422).jpg", cat:"demon-slayer", price:0.700 },
  { id:616, name:"1 (423)", img:"stickers/1 (423).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:617, name:"1 (424)", img:"stickers/1 (424).jpg", cat:"dragon-ball", price:0.700 },
  { id:618, name:"1 (425)", img:"stickers/1 (425).jpg", cat:"Black & White", price:0.700 },
  { id:619, name:"1 (426)", img:"stickers/1 (426).jpg", cat:"ri9-tounsi", price:0.700 },
  { id:620, name:"1 (427)", img:"stickers/1 (427).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:621, name:"1 (429)", img:"stickers/1 (429).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:622, name:"1 (430)", img:"stickers/1 (430).jpg", cat:"bleach", price:0.700 },
  { id:623, name:"1 (431)", img:"stickers/1 (431).jpg", cat:"dragon-ball", price:0.700 },
  { id:624, name:"1 (432)", img:"stickers/1 (432).jpg", cat:"dragon-ball", price:0.700 },
  { id:625, name:"1 (433)", img:"stickers/1 (433).jpg", cat:"dark", price:0.700 },
  { id:626, name:"1 (434)", img:"stickers/1 (434).jpg", cat:"demon-slayer", price:0.700 },
  { id:627, name:"1 (435)", img:"stickers/1 (435).jpg", cat:"Black & White", price:0.700 },
  { id:628, name:"1 (436)", img:"stickers/1 (436).jpg", cat:"space", price:0.700 },
  { id:629, name:"1 (438)", img:"stickers/1 (438).jpg", cat:"anime", price:0.700 },
  { id:630, name:"1 (440)", img:"stickers/1 (440).jpg", cat:"space", price:0.700 },
  { id:631, name:"1 (441)", img:"stickers/1 (441).jpg", cat:"one-piece", price:0.700 },
  { id:632, name:"1 (442)", img:"stickers/1 (442).jpg", cat:"naruto", price:0.700 },
  { id:633, name:"1 (443)", img:"stickers/1 (443).jpg", cat:"anime", price:0.700 },
  { id:634, name:"1 (444)", img:"stickers/1 (444).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:635, name:"1 (445)", img:"stickers/1 (445).jpg", cat:"minimalist", price:0.700 },
  { id:636, name:"1 (446)", img:"stickers/1 (446).jpg", cat:"Black & White", price:0.700 },
  { id:637, name:"1 (447)", img:"stickers/1 (447).jpg", cat:"bleach", price:0.700 },
  { id:638, name:"1 (450)", img:"stickers/1 (450).jpg", cat:"attack-on-titan", price:0.700 },
  { id:639, name:"1 (451)", img:"stickers/1 (451).jpg", cat:"minimalist", price:0.700 },
  { id:640, name:"1 (452)", img:"stickers/1 (452).jpg", cat:"one-piece", price:0.700 },
  { id:641, name:"1 (453)", img:"stickers/1 (453).jpg", cat:"death-note", price:0.700 },
  { id:642, name:"1 (455)", img:"stickers/1 (455).jpg", cat:"one-piece", price:0.700 },
  { id:643, name:"1 (456)", img:"stickers/1 (456).jpg", cat:"naruto", price:0.700 },
  { id:644, name:"1 (457)", img:"stickers/1 (457).jpg", cat:"Old", price:0.700 },
  { id:645, name:"1 (458)", img:"stickers/1 (458).jpg", cat:"space", price:0.700 },
  { id:646, name:"1 (459)", img:"stickers/1 (459).jpg", cat:"minimalist", price:0.700 },
  { id:647, name:"1 (460)", img:"stickers/1 (460).jpg", cat:"car", price:0.700 },
  { id:648, name:"1 (461)", img:"stickers/1 (461).jpg", cat:"anime", price:0.700 },
  { id:649, name:"1 (462)", img:"stickers/1 (462).jpg", cat:"Old", price:0.700 },
  { id:650, name:"1 (463)", img:"stickers/1 (463).jpg", cat:"Marvel", price:0.700 },
  { id:651, name:"1 (464)", img:"stickers/1 (464).jpg", cat:"naruto", price:0.700 },
  { id:652, name:"1 (465)", img:"stickers/1 (465).jpg", cat:"dragon-ball", price:0.700 },
  { id:653, name:"1 (466)", img:"stickers/1 (466).jpg", cat:"demon-slayer", price:0.700 },
  { id:654, name:"1 (467)", img:"stickers/1 (467).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:655, name:"1 (468)", img:"stickers/1 (468).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:656, name:"1 (471)", img:"stickers/1 (471).jpg", cat:"dragon-ball", price:0.700 },
  { id:657, name:"1 (472)", img:"stickers/1 (472).jpg", cat:"Old", price:0.700 },
  { id:658, name:"1 (473)", img:"stickers/1 (473).jpg", cat:"one-piece", price:0.700 },
  { id:659, name:"1 (474)", img:"stickers/1 (474).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:660, name:"1 (475)", img:"stickers/1 (475).jpg", cat:"one-piece", price:0.700 },
  { id:661, name:"1 (476)", img:"stickers/1 (476).jpg", cat:"space", price:0.700 },
  { id:662, name:"1 (477)", img:"stickers/1 (477).jpg", cat:"Black & White", price:0.700 },
  { id:663, name:"1 (478)", img:"stickers/1 (478).jpg", cat:"minimalist", price:0.700 },
  { id:664, name:"1 (479)", img:"stickers/1 (479).jpg", cat:"attack-on-titan", price:0.700 },
  { id:665, name:"1 (480)", img:"stickers/1 (480).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:666, name:"1 (481)", img:"stickers/1 (481).jpg", cat:"attack-on-titan", price:0.700 },
  { id:667, name:"1 (482)", img:"stickers/1 (482).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:668, name:"1 (483)", img:"stickers/1 (483).jpg", cat:"Marvel", price:0.700 },
  { id:669, name:"1 (484)", img:"stickers/1 (484).jpg", cat:"minimalist", price:0.700 },
  { id:670, name:"1 (485)", img:"stickers/1 (485).jpg", cat:"death-note", price:0.700 },
  { id:671, name:"1 (486)", img:"stickers/1 (486).jpg", cat:"demon-slayer", price:0.700 },
  { id:672, name:"1 (487)", img:"stickers/1 (487).jpg", cat:"Black & White", price:0.700 },
  { id:673, name:"1 (489)", img:"stickers/1 (489).jpg", cat:"ri9-tounsi", price:0.700 },
  { id:674, name:"1 (490)", img:"stickers/1 (490).jpg", cat:"anime", price:0.700 },
  { id:675, name:"1 (491)", img:"stickers/1 (491).jpg", cat:"attack-on-titan", price:0.700 },
  { id:676, name:"1 (493)", img:"stickers/1 (493).jpg", cat:"naruto", price:0.700 },
  { id:677, name:"1 (494)", img:"stickers/1 (494).jpg", cat:"naruto", price:0.700 },
  { id:678, name:"1 (495)", img:"stickers/1 (495).jpg", cat:"one-piece", price:0.700 },
  { id:679, name:"1 (496)", img:"stickers/1 (496).jpg", cat:"attack-on-titan", price:0.700 },
  { id:680, name:"1 (497)", img:"stickers/1 (497).jpg", cat:"attack-on-titan", price:0.700 },
  { id:681, name:"1 (499)", img:"stickers/1 (499).jpg", cat:"Adventure time", price:0.700 },
  { id:682, name:"1 (500)", img:"stickers/1 (500).jpg", cat:"attack-on-titan", price:0.700 },
  { id:683, name:"1 (501)", img:"stickers/1 (501).jpg", cat:"minimalist", price:0.700 },
  { id:684, name:"1 (502)", img:"stickers/1 (502).jpg", cat:"naruto", price:0.700 },
  { id:685, name:"1 (503)", img:"stickers/1 (503).jpg", cat:"space", price:0.700 },
  { id:686, name:"1 (504)", img:"stickers/1 (504).jpg", cat:"attack-on-titan", price:0.700 },
  { id:687, name:"1 (505)", img:"stickers/1 (505).jpg", cat:"death-note", price:0.700 },
  { id:688, name:"1 (506)", img:"stickers/1 (506).jpg", cat:"naruto", price:0.700 },
  { id:689, name:"1 (507)", img:"stickers/1 (507).jpg", cat:"dragon-ball", price:0.700 },
  { id:690, name:"1 (508)", img:"stickers/1 (508).jpg", cat:"ri9-tounsi", price:0.700 },
  { id:691, name:"1 (509)", img:"stickers/1 (509).jpg", cat:"Games", price:0.700 },
  { id:692, name:"1 (510)", img:"stickers/1 (510).jpg", cat:"anime", price:0.700 },
  { id:693, name:"1 (511)", img:"stickers/1 (511).jpg", cat:"minimalist", price:0.700 },
  { id:694, name:"1 (512)", img:"stickers/1 (512).jpg", cat:"space", price:0.700 },
  { id:695, name:"1 (513)", img:"stickers/1 (513).jpg", cat:"attack-on-titan", price:0.700 },
  { id:696, name:"1 (514)", img:"stickers/1 (514).jpg", cat:"space", price:0.700 },
  { id:697, name:"1 (515)", img:"stickers/1 (515).jpg", cat:"car", price:0.700 },
  { id:698, name:"1 (516)", img:"stickers/1 (516).jpg", cat:"dark", price:0.700 },
  { id:699, name:"1 (517)", img:"stickers/1 (517).jpg", cat:"Marvel", price:0.700 },
  { id:700, name:"1 (518)", img:"stickers/1 (518).jpg", cat:"one-piece", price:0.700 },
  { id:701, name:"1 (519)", img:"stickers/1 (519).jpg", cat:"Games", price:0.700 },
  { id:702, name:"1 (520)", img:"stickers/1 (520).jpg", cat:"space", price:0.700 },
  { id:703, name:"1 (521)", img:"stickers/1 (521).jpg", cat:"demon-slayer", price:0.700 },
  { id:704, name:"1 (522)", img:"stickers/1 (522).jpg", cat:"ri9-tounsi", price:0.700 },
  { id:705, name:"1 (523)", img:"stickers/1 (523).jpg", cat:"attack-on-titan", price:0.700 },
  { id:706, name:"1 (524)", img:"stickers/1 (524).jpg", cat:"anime", price:0.700 },
  { id:708, name:"1 (525)", img:"stickers/1 (525).jpg", cat:"space", price:0.700 },
  { id:709, name:"1 (526)", img:"stickers/1 (526).jpg", cat:"car", price:0.700 },
  { id:710, name:"1 (527)", img:"stickers/1 (527).jpg", cat:"anime", price:0.700 },
  { id:711, name:"1 (528)", img:"stickers/1 (528).jpg", cat:"anime", price:0.700 },
  { id:712, name:"1 (530)", img:"stickers/1 (530).jpg", cat:"death-note", price:0.700 },
  { id:713, name:"1 (531)", img:"stickers/1 (531).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:714, name:"1 (532)", img:"stickers/1 (532).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:715, name:"1 (533)", img:"stickers/1 (533).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:716, name:"1 (535)", img:"stickers/1 (535).jpg", cat:"car", price:0.700 },
  { id:717, name:"1 (536)", img:"stickers/1 (536).jpg", cat:"space", price:0.700 },
  { id:718, name:"1 (537)", img:"stickers/1 (537).jpg", cat:"demon-slayer", price:0.700 },
  { id:719, name:"1 (538)", img:"stickers/1 (538).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:720, name:"1 (539)", img:"stickers/1 (539).jpg", cat:"bleach", price:0.700 },
  { id:721, name:"1 (540)", img:"stickers/1 (540).jpg", cat:"one-piece", price:0.700 },
  { id:722, name:"1 (542)", img:"stickers/1 (542).jpg", cat:"attack-on-titan", price:0.700 },
  { id:723, name:"1 (543)", img:"stickers/1 (543).jpg", cat:"death-note", price:0.700 },
  { id:724, name:"1 (544)", img:"stickers/1 (544).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:725, name:"1 (545)", img:"stickers/1 (545).jpg", cat:"bleach", price:0.700 },
  { id:726, name:"1 (546)", img:"stickers/1 (546).jpg", cat:"one-piece", price:0.700 },
  { id:727, name:"1 (547)", img:"stickers/1 (547).jpg", cat:"minimalist", price:0.700 },
  { id:728, name:"1 (548)", img:"stickers/1 (548).jpg", cat:"bleach", price:0.700 },
  { id:729, name:"1 (549)", img:"stickers/1 (549).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:730, name:"1 (550)", img:"stickers/1 (550).jpg", cat:"anime", price:0.700 },
  { id:731, name:"1 (551)", img:"stickers/1 (551).jpg", cat:"naruto", price:0.700 },
  { id:732, name:"1 (552)", img:"stickers/1 (552).jpg", cat:"anime", price:0.700 },
  { id:733, name:"1 (553)", img:"stickers/1 (553).jpg", cat:"anime", price:0.700 },
  { id:734, name:"1 (555)", img:"stickers/1 (555).jpg", cat:"one-piece", price:0.700 },
  { id:735, name:"1 (556)", img:"stickers/1 (556).jpg", cat:"ri9-tounsi", price:0.700 },
  { id:736, name:"1 (557)", img:"stickers/1 (557).jpg", cat:"attack-on-titan", price:0.700 },
  { id:737, name:"1 (559)", img:"stickers/1 (559).jpg", cat:"dragon-ball", price:0.700 },
  { id:738, name:"1 (560)", img:"stickers/1 (560).jpg", cat:"Games", price:0.700 },
  { id:739, name:"1 (561)", img:"stickers/1 (561).jpg", cat:"one-piece", price:0.700 },
  { id:740, name:"1 (562)", img:"stickers/1 (562).jpg", cat:"minimalist", price:0.700 },
  { id:741, name:"1 (563)", img:"stickers/1 (563).jpg", cat:"one-piece", price:0.700 },
  { id:742, name:"1 (564)", img:"stickers/1 (564).jpg", cat:"space", price:0.700 },
  { id:743, name:"1 (565)", img:"stickers/1 (565).jpg", cat:"death-note", price:0.700 },
  { id:744, name:"1 (566)", img:"stickers/1 (566).jpg", cat:"Old", price:0.700 },
  { id:745, name:"1 (567)", img:"stickers/1 (567).jpg", cat:"Old", price:0.700 },
  { id:746, name:"1 (568)", img:"stickers/1 (568).jpg", cat:"space", price:0.700 },
  { id:747, name:"1 (569)", img:"stickers/1 (569).jpg", cat:"naruto", price:0.700 },
  { id:748, name:"1 (570)", img:"stickers/1 (570).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:749, name:"1 (571)", img:"stickers/1 (571).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:750, name:"1 (572)", img:"stickers/1 (572).jpg", cat:"dragon-ball", price:0.700 },
  { id:751, name:"1 (573)", img:"stickers/1 (573).jpg", cat:"naruto", price:0.700 },
  { id:752, name:"1 (574)", img:"stickers/1 (574).jpg", cat:"demon-slayer", price:0.700 },
  { id:753, name:"1 (575)", img:"stickers/1 (575).jpg", cat:"dark", price:0.700 },
  { id:754, name:"1 (576)", img:"stickers/1 (576).jpg", cat:"demon-slayer", price:0.700 },
  { id:755, name:"1 (577)", img:"stickers/1 (577).jpg", cat:"minimalist", price:0.700 },
  { id:756, name:"1 (578)", img:"stickers/1 (578).jpg", cat:"attack-on-titan", price:0.700 },
  { id:757, name:"1 (579)", img:"stickers/1 (579).jpg", cat:"death-note", price:0.700 },
  { id:758, name:"1 (580)", img:"stickers/1 (580).jpg", cat:"one-piece", price:0.700 },
  { id:759, name:"1 (581)", img:"stickers/1 (581).jpg", cat:"bleach", price:0.700 },
  { id:760, name:"1 (582)", img:"stickers/1 (582).jpg", cat:"dark", price:0.700 },
  { id:761, name:"1 (583)", img:"stickers/1 (583).jpg", cat:"Marvel", price:0.700 },
  { id:762, name:"1 (584)", img:"stickers/1 (584).jpg", cat:"anime", price:0.700 },
  { id:763, name:"1 (585)", img:"stickers/1 (585).jpg", cat:"Black & White", price:0.700 },
  { id:764, name:"1 (586)", img:"stickers/1 (586).jpg", cat:"Black & White", price:0.700 },
  { id:765, name:"1 (587)", img:"stickers/1 (587).jpg", cat:"bleach", price:0.700 },
  { id:766, name:"1 (589)", img:"stickers/1 (589).jpg", cat:"one-piece", price:0.700 },
  { id:767, name:"1 (588)", img:"stickers/1 (588).jpg", cat:"ri9-tounsi", price:0.700 },
  { id:768, name:"1 (590)", img:"stickers/1 (590).jpg", cat:"car", price:0.700 },
  { id:769, name:"1 (591)", img:"stickers/1 (591).jpg", cat:"death-note", price:0.700 },
  { id:770, name:"1 (592)", img:"stickers/1 (592).jpg", cat:"anime", price:0.700 },
  { id:771, name:"1 (593)", img:"stickers/1 (593).jpg", cat:"death-note", price:0.700 },
  { id:772, name:"1 (594)", img:"stickers/1 (594).jpg", cat:"car", price:0.700 },
  { id:773, name:"1 (595)", img:"stickers/1 (595).jpg", cat:"Marvel", price:0.700 },
  { id:774, name:"1 (596)", img:"stickers/1 (596).jpg", cat:"Black & White", price:0.700 },
  { id:775, name:"1 (597)", img:"stickers/1 (597).jpg", cat:"demon-slayer", price:0.700 },
  { id:776, name:"1 (598)", img:"stickers/1 (598).jpg", cat:"ri9-tounsi", price:0.700 },
  { id:777, name:"1 (599)", img:"stickers/1 (599).jpg", cat:"space", price:0.700 },
  { id:778, name:"1 (600)", img:"stickers/1 (600).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:779, name:"1 (601)", img:"stickers/1 (601).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:780, name:"1 (602)", img:"stickers/1 (602).jpg", cat:"dark", price:0.700 },
  { id:781, name:"1 (603)", img:"stickers/1 (603).jpg", cat:"demon-slayer", price:0.700 },
  { id:782, name:"1 (604)", img:"stickers/1 (604).jpg", cat:"space", price:0.700 },
  { id:783, name:"1 (605)", img:"stickers/1 (605).jpg", cat:"anime", price:0.700 },
  { id:784, name:"1 (606)", img:"stickers/1 (606).jpg", cat:"attack-on-titan", price:0.700 },
  { id:785, name:"1 (607)", img:"stickers/1 (607).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:786, name:"1 (608)", img:"stickers/1 (608).jpg", cat:"demon-slayer", price:0.700 },
  { id:787, name:"1 (609)", img:"stickers/1 (609).jpg", cat:"space", price:0.700 },
  { id:788, name:"1 (610)", img:"stickers/1 (610).jpg", cat:"naruto", price:0.700 },
  { id:789, name:"1 (611)", img:"stickers/1 (611).jpg", cat:"dragon-ball", price:0.700 },
  { id:790, name:"1 (612)", img:"stickers/1 (612).jpg", cat:"anime", price:0.700 },
  { id:791, name:"1 (613)", img:"stickers/1 (613).jpg", cat:"Games", price:0.700 },
  { id:792, name:"1 (614)", img:"stickers/1 (614).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:793, name:"1 (615)", img:"stickers/1 (615).jpg", cat:"dragon-ball", price:0.700 },
  { id:794, name:"1 (616)", img:"stickers/1 (616).jpg", cat:"space", price:0.700 },
  { id:795, name:"1 (617)", img:"stickers/1 (617).jpg", cat:"car", price:0.700 },
  { id:796, name:"1 (618)", img:"stickers/1 (618).jpg", cat:"dragon-ball", price:0.700 },
  { id:797, name:"1 (619)", img:"stickers/1 (619).jpg", cat:"Black & White", price:0.700 },
  { id:798, name:"1 (620)", img:"stickers/1 (620).jpg", cat:"", price:0.700 },
  { id:799, name:"1 (623)", img:"stickers/1 (623).jpg", cat:"space", price:0.700 },
  { id:800, name:"1 (625)", img:"stickers/1 (625).jpg", cat:"Black & White", price:0.700 },
  { id:801, name:"1 (627)", img:"stickers/1 (627).jpg", cat:"attack-on-titan", price:0.700 },
  { id:802, name:"1 (628)", img:"stickers/1 (628).jpg", cat:"naruto", price:0.700 },
  { id:803, name:"1 (629)", img:"stickers/1 (629).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:804, name:"1 (630)", img:"stickers/1 (630).jpg", cat:"one-piece", price:0.700 },
  { id:805, name:"1 (631)", img:"stickers/1 (631).jpg", cat:"anime", price:0.700 },
  { id:807, name:"1 (634)", img:"stickers/1 (634).jpg", cat:"space", price:0.700 },
  { id:808, name:"1 (635)", img:"stickers/1 (635).jpg", cat:"space", price:0.700 },
  { id:809, name:"1 (637)", img:"stickers/1 (637).jpg", cat:"space", price:0.700 },
  { id:810, name:"1 (638)", img:"stickers/1 (638).jpg", cat:"one-piece", price:0.700 },
  { id:811, name:"1 (645)", img:"stickers/1 (645).jpg", cat:"car", price:0.700 },
  { id:812, name:"1 (639)", img:"stickers/1 (639).jpg", cat:"death-note", price:0.700 },
  { id:813, name:"1 (640)", img:"stickers/1 (640).jpg", cat:"attack-on-titan", price:0.700 },
  { id:814, name:"1 (647)", img:"stickers/1 (647).jpg", cat:"anime", price:0.700 },
  { id:815, name:"1 (648)", img:"stickers/1 (648).jpg", cat:"one-piece", price:0.700 },
  { id:816, name:"1 (651)", img:"stickers/1 (651).jpg", cat:"space", price:0.700 },
  { id:817, name:"1 (653)", img:"stickers/1 (653).jpg", cat:"naruto", price:0.700 },
  { id:818, name:"1 (654)", img:"stickers/1 (654).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:819, name:"1 (655)", img:"stickers/1 (655).jpg", cat:"attack-on-titan", price:0.700 },
  { id:820, name:"1 (656)", img:"stickers/1 (656).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:821, name:"1 (657)", img:"stickers/1 (657).jpg", cat:"one-piece", price:0.700 },
  { id:822, name:"1 (658)", img:"stickers/1 (658).jpg", cat:"dark", price:0.700 },
  { id:824, name:"1 (660)", img:"stickers/1 (660).jpg", cat:"space", price:0.700 },
  { id:825, name:"1 (661)", img:"stickers/1 (661).jpg", cat:"space", price:0.700 },
  { id:826, name:"1 (662)", img:"stickers/1 (662).jpg", cat:"space", price:0.700 },
  { id:827, name:"1 (663)", img:"stickers/1 (663).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:828, name:"1 (665)", img:"stickers/1 (665).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:829, name:"1 (667)", img:"stickers/1 (667).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:830, name:"1 (669)", img:"stickers/1 (669).jpg", cat:"jujutsu-kaisen", price:0.700 },
  { id:831, name:"1 (670)", img:"stickers/1 (670).jpg", cat:"one-piece", price:0.700 },
  { id:832, name:"1 (671)", img:"stickers/1 (671).jpg", cat:"Black & White", price:0.700 },
  { id:833, name:"1 (673)", img:"stickers/1 (673).jpg", cat:"anime", price:0.700 },
  { id:834, name:"1 (674)", img:"stickers/1 (674).jpg", cat:"space", price:0.700 },
  { id:835, name:"1 (676)", img:"stickers/1 (676).jpg", cat:"one-piece", price:0.700 },
  { id:836, name:"1 (677)", img:"stickers/1 (677).jpg", cat:"one-piece", price:0.700 },
  { id:837, name:"1 (678)", img:"stickers/1 (678).jpg", cat:"tokyo-ghoul", price:0.700 },
  { id:838, name:"1 (679)", img:"stickers/1 (679).jpg", cat:"anime", price:0.700 },
  { id:839, name:"1 (680)", img:"stickers/1 (680).jpg", cat:"anime", price:0.700 },
  { id:840, name:"1 (683)", img:"stickers/1 (683).jpg", cat:"car", price:0.700 },
  { id:841, name:"1 (684)", img:"stickers/1 (684).jpg", cat:"minimalist", price:0.700 },
  { id:842, name:"1 (685)", img:"stickers/1 (635).jpg", cat:"attack-on-titan", price:0.700 },
  { id:843, name:"1 (686)", img:"stickers/1 (686).jpg", cat:"anime", price:0.700 },
  { id:845, name:"1 (687)", img:"stickers/1 (687).jpg", cat:"demon-slayer", price:0.700 },
  { id:846, name:"1 (692)", img:"stickers/1 (692).jpg", cat:"Games", price:0.700 },
  { id:847, name:"1 (694)", img:"stickers/1 (694).jpg", cat:"naruto", price:0.700 },
  { id:848, name:"1 (695)", img:"stickers/1 (695).jpg", cat:"ri9-tounsi", price:0.700 },
  { id:849, name:"1 (696)", img:"stickers/1 (696).jpg", cat:"naruto", price:0.700 },
  { id:850, name:"1 (697)", img:"stickers/1 (697).jpg", cat:"demon-slayer", price:0.700 },
  { id:851, name:"1 (698)", img:"stickers/1 (698).jpg", cat:"demon-slayer", price:0.700 },
  { id:852, name:"1 (699)", img:"stickers/1 (699).jpg", cat:"ri9-tounsi", price:0.700 },
  { id:853, name:"1 (702)", img:"stickers/1 (702).jpg", cat:"minimalist", price:0.700 },
  { id:854, name:"1 (703)", img:"stickers/1 (703).jpg", cat:"Old", price:0.700 },
  { id:855, name:"1 (704)", img:"stickers/1 (704).jpg", cat:"anime", price:0.700 },
  { id:856, name:"1 (705)", img:"stickers/1 (705).jpg", cat:"ri9-tounsi", price:0.700 },
  { id:857, name:"1 (706)", img:"stickers/1 (706).jpg", cat:"minimalist", price:0.700 },
  { id:858, name:"1 (707)", img:"stickers/1 (707).jpg", cat:"space", price:0.700 },
  { id:859, name:"1 (708)", img:"stickers/1 (708).jpg", cat:"death-note", price:0.700 },
  { id:860, name:"1 (710)", img:"stickers/1 (710).jpg", cat:"naruto", price:0.700 },
  { id:861, name:"1 (712)", img:"stickers/1 (712).jpg", cat:"anime", price:0.700 },
  { id:862, name:"1 (713)", img:"stickers/1 (713).jpg", cat:"space", price:0.700 },
  { id:863, name:"1 (714)", img:"stickers/1 (714).jpg", cat:"Black & White", price:0.700 },
  { id:864, name:"1 (715)", img:"stickers/1 (715).jpg", cat:"attack-on-titan", price:0.700 },
  { id:865, name:"1 (717)", img:"stickers/1 (717).jpg", cat:"bleach", price:0.700 },
  { id:866, name:"1 (719)", img:"stickers/1 (719).jpg", cat:"dragon-ball", price:0.700 },
  { id:867, name:"1 (720)", img:"stickers/1 (720).jpg", cat:"minimalist", price:0.700 },
  { id:868, name:"1 (721)", img:"stickers/1 (721).jpg", cat:"dragon-ball", price:0.700 },
  { id:869, name:"1 (722)", img:"stickers/1 (722).jpg", cat:"naruto", price:0.700 },
  { id:870, name:"1 (723)", img:"stickers/1 (723).jpg", cat:"minimalist", price:0.700 },
  { id:871, name:"1 (724)", img:"stickers/1 (724).jpg", cat:"death-note", price:0.700 },
  { id:872, name:"1 (725)", img:"stickers/1 (725).jpg", cat:"anime", price:0.700 },
  { id:873, name:"1 (726)", img:"stickers/1 (726).jpg", cat:"bleach", price:0.700 },
  { id:874, name:"1 (727)", img:"stickers/1 (727).jpg", cat:"space", price:0.700 },
  { id:875, name:"1 (729)", img:"stickers/1 (729).jpg", cat:"pik", price:0.700 },
  { id:876, name:"1 (730)", img:"stickers/1 (730).jpg", cat:"attack-on-titan", price:0.700 },
  { id:877, name:"1 (731)", img:"stickers/1 (731).jpg", cat:"anime", price:0.700 },
  { id:878, name:"1 (732)", img:"stickers/1 (732).jpg", cat:"dragon-ball", price:0.700 },
  { id:879, name:"1 (733)", img:"stickers/1 (733).jpg", cat:"one-piece", price:0.700 },
  { id:880, name:"1 (734)", img:"stickers/1 (734).jpg", cat:"car", price:0.700 },
  { id:881, name:"1 (735)", img:"stickers/1 (735).jpg", cat:"demon-slayer", price:0.700 },




];

let cart = {};
let currentCategory = 'all';
let currentProductId = null;
let currentSize = 'small';
let currentPriceMultiplier = 1;
let modalQuantity = 1;

const sizeLabels = {
  small: 'Small (5×5cm)',
  medium: 'Medium (8×8cm)',
  large: 'Large (12×12cm)',
  xlarge: 'X-Large (15×15cm)'
};

// ==================== UTILS ====================
function formatPrice(p) {
  const f = p.toFixed(CURRENCY.decimals);
  return CURRENCY.position === 'before' ? CURRENCY.symbol + f : f + ' ' + CURRENCY.symbol;
}

// ==================== USER ACCOUNT ====================
class UserAccount {
  constructor() {
    this.currentUser = null;
    this.users = JSON.parse(localStorage.getItem('sd_users') || '{}');
    this.loadSession();
  }
  saveUsers() { localStorage.setItem('sd_users', JSON.stringify(this.users)); }
  loadSession() {
    const s = localStorage.getItem('sd_session');
    if (s) {
      const data = JSON.parse(s);
      if (Date.now() - data.time < 7*24*60*60*1000 && this.users[data.email]) {
        this.currentUser = this.users[data.email];
        if (this.currentUser.cart) cart = JSON.parse(JSON.stringify(this.currentUser.cart));
        updateCartMeta();
      } else {
        localStorage.removeItem('sd_session');
      }
    }
    this.updateUI();
  }
  saveSession(e) { localStorage.setItem('sd_session', JSON.stringify({ email: e, time: Date.now() })); }
  register(n, e, p, ph) {
    if (!ph) ph = '';
    if (this.users[e]) return { s: false, m: 'Email exists' };
    this.users[e] = { name: n, email: e, password: 'h_' + p.length, phone: ph, cart: {}, orders: [], created: new Date().toISOString() };
    this.saveUsers(); this.currentUser = this.users[e]; this.saveSession(e); this.updateUI();
    return { s: true };
  }
  login(e, p) {
    const u = this.users[e];
    if (!u) return { s: false, m: 'No account' };
    if (u.password !== 'h_' + p.length) return { s: false, m: 'Wrong password' };
    this.currentUser = u; this.saveSession(e);
    if (u.cart) cart = JSON.parse(JSON.stringify(u.cart));
    updateCartMeta(); this.updateUI();
    return { s: true };
  }
  logout() {
    if (this.currentUser) { this.users[this.currentUser.email].cart = JSON.parse(JSON.stringify(cart)); this.saveUsers(); }
    this.currentUser = null; localStorage.removeItem('sd_session');
    cart = {}; updateCartMeta(); renderCartItems(); this.updateUI();
  }
  saveCart() { if (this.currentUser) { this.users[this.currentUser.email].cart = JSON.parse(JSON.stringify(cart)); this.saveUsers(); } }
  addOrder(d) { if (!this.currentUser) return; this.users[this.currentUser.email].orders.push({ items: d.items, total: d.total, date: new Date().toISOString() }); this.saveUsers(); }
  getOrders() { return this.currentUser ? this.currentUser.orders : []; }
  updateUI() {
    const dd = document.getElementById('accountDropdown');
    if (this.currentUser) {
      dd.innerHTML = '<div style="padding:8px 14px;font-size:11px;color:var(--text-secondary)">Signed in as<br><strong style="color:var(--text)">' + this.currentUser.email + '</strong></div><div class="dropdown-divider"></div><button class="dropdown-item" onclick="openOrders()"><i class="ti ti-history"></i> Orders</button><div class="dropdown-divider"></div><button class="dropdown-item danger" onclick="account.logout()"><i class="ti ti-logout"></i> Sign Out</button>';
    } else {
      dd.innerHTML = '<button class="dropdown-item" onclick="openLogin()"><i class="ti ti-login"></i> Sign In</button><button class="dropdown-item" onclick="openRegister()"><i class="ti ti-user-plus"></i> Create Account</button>';
    }
  }
}
const account = new UserAccount();

// ==================== CATEGORY SCROLL ====================
function renderCategoryScroll() {
  var el = document.getElementById('categoryScroll');
  if (!el) return;
  var html = '';
  for (var i = 0; i < CATEGORIES.length; i++) {
    for (var j = 0; j < CATEGORIES[i].items.length; j++) {
      var cat = CATEGORIES[i].items[j];
      var active = currentCategory === cat.id ? ' active' : '';
      var accent = cat.link ? ' accent' : '';
      if (cat.link) {
        html += '<a href="' + cat.link + '" class="cat-pill' + accent + '">' + cat.icon + ' ' + cat.name + '</a>';
      } else {
        html += '<button class="cat-pill' + active + accent + '" onclick="selectCategory(\'' + cat.id + '\')">' + cat.icon + ' ' + cat.name + '</button>';
      }
    }
  }
  el.innerHTML = html;
}

function selectCategory(catId) {
  currentCategory = catId;
  renderCategoryScroll();
  renderGrid(catId);
  var catName = 'All Products';
  for (var i = 0; i < CATEGORIES.length; i++) {
    for (var j = 0; j < CATEGORIES[i].items.length; j++) {
      if (CATEGORIES[i].items[j].id === catId) catName = CATEGORIES[i].items[j].icon + ' ' + CATEGORIES[i].items[j].name;
    }
  }
  document.getElementById('grid-label').textContent = catName;
}

// ==================== ACCOUNT DROPDOWN ====================
function toggleAccountDropdown() {
  const d = document.getElementById('accountDropdown');
  d.classList.toggle('show');
  if (d.classList.contains('show')) {
    setTimeout(function() {
      document.addEventListener('click', function h(e) {
        if (!document.getElementById('accountBtn').contains(e.target) && !d.contains(e.target)) {
          d.classList.remove('show');
          document.removeEventListener('click', h);
        }
      });
    }, 0);
  }
}

// ==================== MODALS ====================
function showModal(html) {
  var modals = document.querySelectorAll('.modal-overlay:not(#productModal)');
  for (var i = 0; i < modals.length; i++) { modals[i].remove(); }
  document.body.insertAdjacentHTML('beforeend', html);
}
function closeModal(id) { var m = document.getElementById(id); if (m) m.remove(); }
function showToast(msg) {
  var t = document.getElementById('toast');
  t.textContent = msg; t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(function() { t.classList.remove('show'); }, 2200);
}

function openLogin() {
  document.getElementById('accountDropdown').classList.remove('show');
  showModal('<div class="modal-overlay" id="loginModal"><div class="modal-form"><h3>Welcome Back</h3><p class="modal-subtitle">Sign in to your account</p><div class="form-group"><label>Email</label><input type="email" id="loginEmail"></div><div class="form-group"><label>Password</label><input type="password" id="loginPass"></div><div class="error-message" id="loginErr"></div><div class="form-buttons"><button class="btn-cancel" onclick="closeModal(\'loginModal\')">Cancel</button><button class="btn-submit" onclick="submitLogin()">Sign In</button></div><div class="switch-link">No account? <a onclick="closeModal(\'loginModal\');openRegister()">Create one</a></div></div></div>');
}
function submitLogin() {
  var email = document.getElementById('loginEmail').value.trim();
  var pass = document.getElementById('loginPass').value;
  if (!email || !pass) { document.getElementById('loginErr').textContent = 'Fill all fields'; document.getElementById('loginErr').classList.add('show'); return; }
  var r = account.login(email, pass);
  if (r.s) { closeModal('loginModal'); showToast('Welcome! 🎉'); }
  else { document.getElementById('loginErr').textContent = r.m; document.getElementById('loginErr').classList.add('show'); }
}
function openRegister() {
  document.getElementById('accountDropdown').classList.remove('show');
  showModal('<div class="modal-overlay" id="regModal"><div class="modal-form"><h3>Create Account</h3><p class="modal-subtitle">Join StickerDrop</p><div class="form-group"><label>Name</label><input type="text" id="regName"></div><div class="form-group"><label>Email</label><input type="email" id="regEmail"></div><div class="form-group"><label>Phone</label><input type="tel" id="regPhone"></div><div class="form-group"><label>Password</label><input type="password" id="regPass"></div><div class="error-message" id="regErr"></div><div class="form-buttons"><button class="btn-cancel" onclick="closeModal(\'regModal\')">Cancel</button><button class="btn-submit" onclick="submitRegister()">Create</button></div></div></div>');
}
function submitRegister() {
  var name = document.getElementById('regName').value.trim();
  var email = document.getElementById('regEmail').value.trim();
  var phone = document.getElementById('regPhone').value.trim();
  var pass = document.getElementById('regPass').value;
  if (!name || !email || !pass) { document.getElementById('regErr').textContent = 'Fill required fields'; document.getElementById('regErr').classList.add('show'); return; }
  var r = account.register(name, email, pass, phone);
  if (r.s) { closeModal('regModal'); showToast('Account created! 🎉'); }
  else { document.getElementById('regErr').textContent = r.m; document.getElementById('regErr').classList.add('show'); }
}
function openOrders() {
  document.getElementById('accountDropdown').classList.remove('show');
  var orders = account.getOrders();
  var html = orders.length === 0 ? '<p style="text-align:center;color:var(--text-muted)">No orders yet</p>' : '';
  for (var i = orders.length - 1; i >= 0; i--) {
    html += '<div class="order-item"><div class="order-date">' + new Date(orders[i].date).toLocaleDateString() + '</div><div>' + (orders[i].items || '') + '</div><div class="order-total">' + (orders[i].total || '') + '</div></div>';
  }
  showModal('<div class="modal-overlay" id="ordModal"><div class="modal-form"><h3>Orders</h3>' + html + '<div class="form-buttons"><button class="btn-submit" onclick="closeModal(\'ordModal\')">Close</button></div></div></div>');
}

// ==================== PRODUCT GRID ====================
function renderGrid(cat) {
  var filtered = [];
  for (var i = 0; i < PRODUCTS.length; i++) {
    if (cat === 'all') filtered.push(PRODUCTS[i]);
    else if (cat === 'trending' && PRODUCTS[i].tag === 'hot') filtered.push(PRODUCTS[i]);
    else if (cat === 'new' && PRODUCTS[i].tag === 'new') filtered.push(PRODUCTS[i]);
    else if (PRODUCTS[i].cat === cat) filtered.push(PRODUCTS[i]);
  }
  var html = '';
  for (var i = 0; i < filtered.length; i++) {
    var p = filtered[i];
    html += '<div class="card"><div class="card-img" onclick="openProductModal(' + p.id + ')"><img src="' + p.img + '" alt="' + p.name + '" loading="lazy">';
    if (p.tag) html += '<span class="badge">' + p.tag + '</span>';
    html += '</div><div class="card-body"><div class="card-name">' + p.name + '</div><div class="card-meta">' + (p.cat ? p.cat.replace(/-/g,' ') : '') + ' · Waterproof</div><div class="card-footer"><span class="price">' + formatPrice(p.price) + '</span><button class="add-btn" onclick="event.stopPropagation();addToCart(' + p.id + ')"><i class="ti ti-plus"></i> Add</button></div></div></div>';
  }
  if (!filtered.length) html = '<p style="text-align:center;padding:60px;color:var(--text-muted)">No products found.<br><a href="custom-order.html" style="color:var(--accent)">Custom order?</a></p>';
  document.getElementById('product-grid').innerHTML = html;
  document.getElementById('productCount').textContent = filtered.length + ' products';
}

// ==================== PRODUCT MODAL ====================
function openProductModal(id) {
  var p = null;
  for (var i = 0; i < PRODUCTS.length; i++) { if (PRODUCTS[i].id === id) { p = PRODUCTS[i]; break; } }
  if (!p) return;
  currentProductId = id; currentSize = 'small'; currentPriceMultiplier = 1; modalQuantity = 1;
  document.getElementById('productModalImg').src = p.img;
  document.getElementById('productModalName').textContent = p.name || 'Sticker';
  document.getElementById('productModalCat').textContent = (p.cat ? p.cat.replace(/-/g,' ') : '') + ' · Waterproof Vinyl';
  document.getElementById('modalQty').textContent = '1';
  var opts = document.querySelectorAll('.size-option');
  for (var i = 0; i < opts.length; i++) { opts[i].classList.remove('active'); if (opts[i].dataset.size === 'small') opts[i].classList.add('active'); }
  updateModalPrice();
  document.getElementById('productModal').style.display = 'flex';
  document.body.style.overflow = 'hidden';
}
function closeProductModal() { document.getElementById('productModal').style.display = 'none'; document.body.style.overflow = ''; }
function updateModalPrice() {
  var p = null;
  for (var i = 0; i < PRODUCTS.length; i++) { if (PRODUCTS[i].id === currentProductId) { p = PRODUCTS[i]; break; } }
  if (!p) return;
  var total = p.price * currentPriceMultiplier * modalQuantity;
  document.getElementById('productModalPrice').innerHTML = formatPrice(total) + ' <span style="font-size:12px;color:var(--text-muted);font-weight:400">(' + formatPrice(p.price * currentPriceMultiplier) + ' each)</span>';
}
function changeModalQty(d) { modalQuantity = Math.max(1, modalQuantity + d); document.getElementById('modalQty').textContent = modalQuantity; updateModalPrice(); }
function addToCartFromModal() {
  if (!currentProductId) return;
  var key = currentProductId + '_' + currentSize;
  if (!cart[key]) cart[key] = { qty: 0, size: currentSize, priceMultiplier: currentPriceMultiplier, productId: currentProductId };
  cart[key].qty += modalQuantity;
  updateCartMeta(); renderCartItems(); account.saveCart();
  closeProductModal();
  showToast('Added ' + modalQuantity + 'x ' + sizeLabels[currentSize] + '!');
}

// ==================== SIZE SELECTION ====================
document.addEventListener('click', function(e) {
  var btn = e.target.closest('.size-option');
  if (btn) {
    var opts = document.querySelectorAll('.size-option');
    for (var i = 0; i < opts.length; i++) opts[i].classList.remove('active');
    btn.classList.add('active');
    currentSize = btn.dataset.size;
    currentPriceMultiplier = parseFloat(btn.dataset.priceMultiplier);
    updateModalPrice();
  }
  if (e.target.id === 'productModal') closeProductModal();
  if (e.target.classList.contains('modal-overlay') && e.target.id !== 'productModal') e.target.remove();
});

// ==================== CART ====================
function addToCart(id) {
  var key = id + '_small';
  if (!cart[key]) cart[key] = { qty: 0, size: 'small', priceMultiplier: 1, productId: id };
  cart[key].qty += 1;
  updateCartMeta(); account.saveCart(); showToast('Added!');
}
function removeFromCart(k) { delete cart[k]; updateCartMeta(); renderCartItems(); account.saveCart(); }
function changeQty(k, d) {
  if (!cart[k]) return;
  cart[k].qty += d;
  if (cart[k].qty <= 0) delete cart[k];
  updateCartMeta(); renderCartItems(); account.saveCart();
}
function updateCartMeta() {
  var total = 0, count = 0;
  var keys = Object.keys(cart);
  for (var i = 0; i < keys.length; i++) {
    var v = cart[keys[i]];
    var p = null;
    for (var j = 0; j < PRODUCTS.length; j++) { if (PRODUCTS[j].id === v.productId) { p = PRODUCTS[j]; break; } }
    if (p) { total += p.price * v.priceMultiplier * v.qty; count += v.qty; }
  }
  document.getElementById('cart-count').textContent = count;
  document.getElementById('cart-total').textContent = formatPrice(total);
}
function renderCartItems() {
  var el = document.getElementById('cart-items');
  var keys = Object.keys(cart);
  if (!keys.length) { el.innerHTML = '<p class="cart-empty">Cart is empty</p>'; return; }
  var html = '';
  for (var i = 0; i < keys.length; i++) {
    var k = keys[i], v = cart[k];
    var p = null;
    for (var j = 0; j < PRODUCTS.length; j++) { if (PRODUCTS[j].id === v.productId) { p = PRODUCTS[j]; break; } }
    if (!p) continue;
    html += '<div class="cart-item"><div class="ci-img"><img src="' + p.img + '"></div><div class="ci-info"><div class="ci-name">' + p.name + '</div><div class="ci-unit">' + sizeLabels[v.size] + ' · ' + formatPrice(p.price * v.priceMultiplier) + ' each</div><div class="ci-qty"><button class="qty-btn" onclick="changeQty(\'' + k + '\',-1)">−</button><span class="qty-num">' + v.qty + '</span><button class="qty-btn" onclick="changeQty(\'' + k + '\',1)">+</button></div></div><button class="ci-remove" onclick="removeFromCart(\'' + k + '\')">×</button></div>';
  }
  el.innerHTML = html;
}
function openCart() { renderCartItems(); document.getElementById('cart-panel').classList.add('open'); document.getElementById('overlay').classList.add('open'); }
function closeCart() { document.getElementById('cart-panel').classList.remove('open'); document.getElementById('overlay').classList.remove('open'); }

// ==================== CHECKOUT ====================
function checkout() {
  var keys = Object.keys(cart);
  if (!keys.length) { showToast('Cart empty!'); return; }
  var txt = "🛒 *New Order*\n\n", total = 0, items = '';
  for (var i = 0; i < keys.length; i++) {
    var v = cart[keys[i]];
    var p = null;
    for (var j = 0; j < PRODUCTS.length; j++) { if (PRODUCTS[j].id === v.productId) { p = PRODUCTS[j]; break; } }
    if (p) {
      var ip = p.price * v.priceMultiplier;
      txt += '• ' + p.name + ' [' + sizeLabels[v.size] + '] ×' + v.qty + ' - ' + formatPrice(ip * v.qty) + '\n';
      items += p.name + '(' + sizeLabels[v.size] + ')×' + v.qty + ', ';
      total += ip * v.qty;
    }
  }
  txt += '\n*Total: ' + formatPrice(total) + '*';
  if (account.currentUser) account.addOrder({ items: items, total: formatPrice(total) });
  closeCart();
  var uName = account.currentUser ? account.currentUser.name : '';
  var uEmail = account.currentUser ? account.currentUser.email : '';
  var uPhone = account.currentUser ? account.currentUser.phone : '';
  showModal('<div class="modal-overlay" id="chkModal"><div class="modal-form"><h3>Complete Order</h3><div class="order-total-box"><strong>' + formatPrice(total) + '</strong></div><div class="form-group"><label>Name</label><input type="text" id="chkName" value="' + uName + '"></div><div class="form-group"><label>Email</label><input type="email" id="chkEmail" value="' + uEmail + '"></div><div class="form-group"><label>Phone</label><input type="tel" id="chkPhone" value="' + uPhone + '"></div><div class="form-group"><label>Address</label><textarea id="chkAddr"></textarea></div><div class="form-buttons"><button class="btn-cancel" onclick="closeModal(\'chkModal\')">Cancel</button><button class="btn-submit" onclick="submitCheckout()">Place Order</button></div></div></div>');
  window._o = { text: txt, total: total };
}
function submitCheckout() {
  var n = document.getElementById('chkName').value.trim();
  var e = document.getElementById('chkEmail').value.trim();
  var p = document.getElementById('chkPhone').value.trim();
  var a = document.getElementById('chkAddr').value.trim();
  if (!n || !e || !p || !a) { showToast('Fill all fields'); return; }
  var full = window._o.text + '\n\n👤 ' + n + '\n📧 ' + e + '\n📞 ' + p + '\n📍 ' + a + '\n\n✅ Confirm';
  window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(full), '_blank');
  closeModal('chkModal'); cart = {}; updateCartMeta(); renderCartItems(); account.saveCart();
  showToast('Order sent! 🎉');
}

// ==================== BACK TO TOP ====================
var backToTopBtn = document.createElement('button');
backToTopBtn.className = 'back-to-top';
backToTopBtn.innerHTML = '↑';
backToTopBtn.onclick = function() { window.scrollTo({ top: 0, behavior: 'smooth' }); };
document.body.appendChild(backToTopBtn);
window.addEventListener('scroll', function() {
  backToTopBtn.classList.toggle('show', window.scrollY > 500);
});
// ==================== SCROLL CATEGORIES ====================
function scrollCategories(amount) {
  var slider = document.getElementById('categoryScroll');
  if (slider) {
    slider.scrollBy({ left: amount, behavior: 'smooth' });
  }
}

// ==================== INIT ====================
(function() {
  renderCategoryScroll();
  account.updateUI();
  renderGrid('all');
})();

