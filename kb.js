/* 東華僑生小幫手：內建知識庫。要改內建資料就改這個檔；管理後台新增的資料存在 Supabase。 */
const BASE=[
// 選課
{id:"c1",cat:"選課",t:"選課的三個階段：初選 → 加退選 → 加簽",a:"東華選課分階段：①網路初選（依年級分段，結束後依各課設定的篩選方式排序，例如本系優先、大一優先、先上網優先等）；②網路加退選（只有「先上網選課優先」，先選先贏）；③人工加簽（課程額滿時，需授課老師同意）。之後還有停修。每學期的確切日期請看校務行事曆與教務處公告。",src:"https://aa.ndhu.edu.tw/var/file/4/1004/attach/24/pta_96621_5630598_27656.pdf"},
{id:"c2",cat:"選課",t:"一定要參加初選嗎？",a:"教務處建議務必參加初選：導師可以先給選課建議，老師也能依選課名單調整教學。初選篩選後沒選上的，可以在加退選時再搶。",src:"https://aa.ndhu.edu.tw/var/file/4/1004/attach/24/pta_96621_5630598_27656.pdf"},
{id:"c3",cat:"選課",t:"初選時校核心（通識）課能選幾門？",a:"學士班初選時校核心課程有科目數上限：大一不限、大二 5 科、大三 4 科、大四以上 3 科（不含體育、軍訓、服務學習）。加退選不受此限制。此規定以教務處當學期公告為準。",src:"https://aa.ndhu.edu.tw/var/file/4/1004/attach/24/pta_96621_5630598_27656.pdf"},
{id:"c4",cat:"選課",t:"大一的體育、中文能力與涵養要自己選嗎？",a:"不用。大一新生的「體育(一)」「體育(二)」和「中文能力與涵養」由學校統一匯入課表。有的系在大一下才開中文課，所以上學期課表沒有是正常的。英語課洽語言中心（分機5492、5497），體育課洽體育中心（#6613），通識課洽通識中心（#6602、6603、6605）。",src:"https://aa.ndhu.edu.tw/var/file/4/1004/attach/24/pta_96621_5630598_27656.pdf"},
{id:"c5",cat:"選課",t:"課程額滿怎麼加簽？",a:"網路選課達到限修人數後才能加簽；需授課老師同意，再到教務處網頁下載「學生課程加簽粘貼單」，依系辦流程送出。建議加退選前先去旁聽想加的課。（以歷史系作業流程為例，各系細節可能不同，請問系辦。）",src:"https://dhist.ndhu.edu.tw/var/file/60/1060/img/4182/318686084.doc"},
{id:"c6",cat:"選課",t:"選課消息去哪裡看？",a:"選課資訊會寄到學校信箱，也可以到教務處網頁（aa.ndhu.edu.tw）的「公告事項」或校園公告系統（announce.ndhu.edu.tw）查詢。",src:"https://aa.ndhu.edu.tw/var/file/4/1004/attach/24/pta_96621_5630598_27656.pdf"},
// 學分
{id:"k1",cat:"學分",t:"「學分」是什麼？怎麼算？",a:"在台灣，1 學分大約是每週上課 1 小時、上一整個學期（約 18 週）。所以一門 3 學分的課，通常每週上 3 小時。畢業要修滿系上規定的總學分，而且必修、選修、通識各類別都要達標，不是只看總數。",src:"https://aa.ndhu.edu.tw/var/file/4/1004/attach/85/pta_155402_1984165_78623.pdf"},
{id:"k2",cat:"學分",t:"畢業要幾學分？",a:"東華多數學系學士班是 128 學分以上才能畢業（例如資工系、教育行政與管理學系），並且要滿足校核心課程和系上學程的規定。不同學程中相同的課可同時認列，但畢業學分只算一次。確切規定請看自己學系當屆的「課規」。",src:"https://www.csie.ndhu.edu.tw/?p=21518"},
{id:"k3",cat:"學分",t:"海外中五生畢業學分要多修？",a:"有些學系規定：持海外中五生學制（例如香港舊制、部分馬來西亞獨中/國中中五畢業）入學的學生，畢業學分至少要多修 12 學分，總共至少 140 學分。資工系課規就有這條。請到自己學系課規確認是否適用。",src:"https://www.csie.ndhu.edu.tw/?p=21518"},
{id:"k4",cat:"學分",t:"每學期最多能修幾學分？",a:"每學期最高、最低學分依各學系規定。以資工系為例：除體育、軍訓外每學期上限 24 學分，成績在全班前 25% 可增加到 27 學分。",src:"https://www.csie.ndhu.edu.tw/?p=21518"},
{id:"k5",cat:"學分",t:"英文畢業門檻",a:"學士班除了修校核心英語必修 6 學分，還要通過語言中心規定的英語能力檢測並登錄成績，才達到英語畢業標準。符合條件可申請英語免修，通過後給 6 學分。",src:"https://www.csie.ndhu.edu.tw/?p=21518"},
// 證件與保險
{id:"d1",cat:"證件保險",t:"居留證要多久內辦？",a:"持中華民國護照或入境許可證入境、在台沒有戶籍者：入境 15 天內到移民署花蓮服務站辦臺灣地區居留證（有戶籍者則 30 天內到戶政事務所遷入）。港澳生到移民署線上系統申辦。線上系統：coa.immigration.gov.tw。",src:"https://exam.ndhu.edu.tw/var/file/104/1104/attach/7/pta_136973_6203232_38609.pdf"},
{id:"d2",cat:"證件保險",t:"健保什麼時候可以加入？",a:"僑生拿到居留證後，在台連續居住滿 6 個月（或期間只出境一次且不超過 30 天，扣掉出境天數累計滿 6 個月）就要以學校為投保單位加入全民健保。",src:"https://www.nhi.gov.tw/ch/dl-72718-2f56651c5a814b4cae4b8176333914e7-1.pdf"},
{id:"d3",cat:"證件保險",t:"還沒有健保前怎麼辦？費用多少？",a:"還不符合健保資格的新生必須參加學校的醫療保險，每學期開學註冊時收 3,000 元。已符合健保資格的，每學期註冊時收 6 個月健保費 4,956 元，國際事務處協助轉入。",src:"https://exam.ndhu.edu.tw/var/file/104/1104/attach/7/pta_136973_6203232_38609.pdf"},
{id:"d4",cat:"證件保險",t:"可以打工嗎？",a:"可以，但一定要先向勞動部申請工作許可。學期中每週最多 20 小時，寒暑假不受 20 小時限制。工作許可最長 1 年，到期要重新申請。沒有許可就打工會被罰，情節重大可能被遣返且 3 年內不能入境。",src:"https://www.ocac.gov.tw/OCAC/Pages/List.aspx?nodeid=4490"},
{id:"d5",cat:"證件保險",t:"清寒僑生助學金",a:"二年級以上、前一學年成績平均及格、沒有申誡以上處分的僑生可申請，每人每月 3,000 元（研究生不適用）。已領其他政府學雜費補助者不能重複申請。依國際事務處每年公告辦理。",src:"https://oia.ndhu.edu.tw/?p=16337"},
// 找誰幫忙
{id:"h1",cat:"找誰幫忙",t:"國際事務處（僑生窗口）",a:"國際事務處在行政大樓 6 樓。僑生、港澳生業務可洽魏小姐 03-8905119；也可寄信 issa@gms.ndhu.edu.tw。新生開學當天要到國際事務處報到。",src:"https://exam.ndhu.edu.tw/var/file/104/1104/attach/7/pta_136973_6203232_38609.pdf"},
{id:"h2",cat:"找誰幫忙",t:"生病了去哪？",a:"健康中心在行政大樓一樓 114 室，週一到週五 8:00–17:00，特定時段有醫師看診。到學校特約醫院看病記得帶健保卡和學生證，掛號費有優惠。",src:"https://faculty.ndhu.edu.tw/~ndhu_iso/health.htm"},
{id:"h3",cat:"找誰幫忙",t:"新生註冊系統帳密",a:"網路註冊系統 sys.ndhu.edu.tw/AA/REG/register/，帳號是學號，預設密碼是「學號+0」。戶籍地址填原居住國家的地址。",src:"https://oia.ndhu.edu.tw/var/file/27/1027/img/4764/632112259.pdf"},
{id:"h4",cat:"找誰幫忙",t:"寒暑假可以住宿舍嗎？",a:"暑假有開放暑期住宿，需在每年 5 月左右上網申請（sys.ndhu.edu.tw/sa/summer/login.aspx），由生輔組統一安排房間。例如 2025 年暑宿期間是 6/23 到 8/25。費用與開放宿舍每年公告不同。",src:"https://osa.ndhu.edu.tw/p/406-1005-239713,r356.php?Lang=zh-tw"},
// 交通
{id:"t1",cat:"交通",t:"花蓮火車站怎麼到東華？",a:"①太魯閣客運 301：花蓮轉運站發車，約 40–50 分鐘，校內停圖書館、育成中心、原住民學院、行政大樓，可刷一卡通/悠遊卡；②統聯（花蓮客運）1121 往光復，校內停行政大樓、育成中心、圖書館；③計程車約 20–30 分鐘，約 400–500 元，學生證搭特約計程車有優惠。",src:"https://ga.ndhu.edu.tw/p/16-1006-150910.php?Lang=en"},
{id:"t2",cat:"交通",t:"志學火車站離學校多遠？",a:"志學站離東華後門（志學門）約 750 公尺、離前門約 2 公里。只有部分班次停志學站，大部分人坐到花蓮站再轉車。台北到花蓮搭普悠瑪/太魯閣號約 2–2.5 小時。",src:"https://osa.ndhu.edu.tw/var/file/5/1005/attach/52/pta_140236_6076851_50017.pdf"},
{id:"t3",cat:"交通",t:"連假回宿舍有公車嗎？",a:"1121 在兩天以上連假的前一天和收假當天，最後三班會繞進宿舍區。",src:"https://ndhufreshman.ndhu.edu.tw/var/file/159/1159/img/162649715.pdf"},
{id:"t4",cat:"交通",t:"特約計程車電話",a:"中美計程車 03-8234432；名星汽車行 0800-432-432；國風汽車行 0800-097-097；仟合 0800-353-600。",src:"https://faculty.ndhu.edu.tw/~artsusr/2024arts/2024%E7%A0%94%E8%A8%8E%E6%9C%83%E4%BA%A4%E9%80%9A%E4%BD%8F%E5%AE%BF%E8%B3%87%E8%A8%8A.pdf"},
// 志學街
{id:"f1",cat:"志學街",t:"志學街在哪？",a:"「志學街」是學生對志學村中正路一帶的叫法，就在東華後門（志學門）外，是學校附近餐廳和商店最集中的地方。很多學生會用 LINE 帳號「NDHU menu」查菜單。",src:"https://www.dcard.tw/f/ndhu/p/239732612"},
{id:"f2",cat:"志學街",t:"早餐 / 早午餐推薦",a:"盛夏果實早午餐（中正路95號，09:00–16:00，奶茶可續）；zero距離早午餐（招牌超長「大阪燒狂蛋餅」）；熊屋（有賣飯）；麥樂多（6:00 就開，有素食）；呼朋（薯條、翡翠抓餅）；麥味登套餐划算。",src:"https://travel.yam.com/article/119164"},
{id:"f3",cat:"志學街",t:"100 元內吃飽的正餐",a:"學生常推：蘭州拉麵（一餐約 100 元）、樂和（炸豬排飯約 80 元）、心饗食城招牌飯、好佳和極鮮坊炒飯、宜親木盒便當、李桑爌肉飯（每天例湯不同）、老師傅乾麵。想吃到飽可以去呼呼鍋或韓屋。價格會變動。",src:"https://www.dcard.tw/f/ndhu/p/239732612"},
{id:"f4",cat:"志學街",t:"素食",a:"有素食選擇的店：吮八芳、好佳、朱緣、八方、賀田屋、麥樂多。",src:"https://www.dcard.tw/f/ndhu/p/239732612"},
{id:"f5",cat:"志學街",t:"宵夜、手搖飲、餐車",a:"宵夜有很多滷味（涵築、林記興、惠阿姨）、東山鴨頭、鹽水雞、雞排、串燒。手搖飲學生說啵比最便宜，老莊、叮哥珍奶評價高。下午後門外空地常有餐車：蔥抓餅、章魚燒、車輪餅、大腸包小腸等。",src:"https://www.dcard.tw/f/ndhu/p/239732612"},
{id:"f6",cat:"學長姐經驗",t:"店家會不會倒？",a:"志學的店家變動很快，例如吖樣已經歇業。去之前建議先看 Google 地圖或店家粉專的最新營業時間。",src:"https://www.dcard.tw/f/ndhu/p/239800296"},
{id:"h5",cat:"找誰幫忙",t:"境外生住宿舍有優先嗎？",a:"有。學校宿舍床位優先分配的對象包含「具當學年住宿資格之境外生」和境外碩博新生，另外大一新生、大一升大二生也優先。申請期間和方式依生輔組每學期公告。",src:"https://osa.ndhu.edu.tw/var/file/5/1005/attach/84/pta_107751_5220335_68825.pdf"},
{id:"x1",cat:"學長姐經驗",t:"初選沒選上怎麼辦？",a:"學長姐經驗：先別慌。初選是篩選制，加退選才是「先上網先選上」，所以加退選一開放就上線搶；想加的課先去旁聽，確定要修再加簽。初選前也可以先找導師諮詢。",src:"https://aa.ndhu.edu.tw/var/file/4/1004/attach/24/pta_96621_5630598_27656.pdf"},
{id:"x2",cat:"學長姐經驗",t:"剛到志學不知道吃什麼",a:"學長姐經驗：很多新生剛開學一直吃便利商店。可以先加 LINE 的「NDHU menu」看各店菜單，或看 Dcard 東華版的志學美食整理文，每年都有人更新愛店清單和票選。",src:"https://www.dcard.tw/f/ndhu/p/239732612"},
];
const EN={c1:"Course selection stages",c2:"Must I join pre-registration?",c3:"Core-course limits in pre-registration",c4:"Are PE and Chinese auto-enrolled?",c5:"How to get instructor permission (add slip)",c6:"Where are course notices posted?",k1:"What is a credit?",k2:"Credits needed to graduate",k3:"Extra credits for Form 5 (中五) students",k4:"Max credits per semester",k5:"English graduation requirement",d1:"Resident certificate deadline",d2:"When can I join NHI?",d3:"Insurance before NHI and its cost",d4:"Can I work part-time?",d5:"Need-based grant for overseas students",h1:"Office of International Affairs contact",h2:"Where to see a doctor",h3:"Registration system login",h4:"Summer dorm housing",h5:"Dorm priority for international students",t1:"Hualien Station to campus",t2:"How far is Zhixue Station?",t3:"Holiday buses to the dorms",t4:"Partner taxi numbers",f1:"Where is Zhixue Street?",f2:"Breakfast & brunch picks",f3:"Meals under NT$100",f4:"Vegetarian options",f5:"Late-night food, drinks, food trucks",f6:"Do shops close often?",x1:"Didn't get a course in pre-registration?",x2:"New here and don't know where to eat"};
const TAGS={c1:["全體"],c2:["新生"],c3:["全體"],c4:["新生"],c5:["全體"],c6:["全體"],k1:["新生"],k2:["全體"],k3:["中五生","港澳生"],k4:["全體"],k5:["全體"],d1:["新生","僑生","港澳生"],d2:["僑生","港澳生"],d3:["新生","僑生","港澳生"],d4:["僑生","港澳生"],d5:["僑生"],h1:["僑生","港澳生"],h2:["全體"],h3:["新生"],h4:["全體"],h5:["新生","僑生","港澳生"],t1:["新生"],t2:["新生"],t3:["全體"],t4:["全體"],f1:["新生"],f2:["全體"],f3:["全體"],f4:["全體"],f5:["全體"],f6:["全體"],x1:["全體"],x2:["新生"]};
for(const k of BASE){k.en=EN[k.id]||"";k.tags=TAGS[k.id]||["全體"];k.checked="2026-12-15"}
const GLOSS=[["初選","Pre-registration"],["加退選","Add/Drop period"],["加簽","Instructor permission to add (add slip)"],["停修","Course withdrawal"],["學分","Credit"],["課規","Curriculum requirements"],["校核心課程（通識）","University core / general education courses"],["必修／選修","Required / Elective"],["學程","Program (module)"],["系辦","Department office"],["國際事務處","Office of International Affairs (OIA)"],["居留證","Resident Certificate (ARC)"],["全民健保","National Health Insurance (NHI)"],["工作許可","Work permit"],["一卡通／悠遊卡","iPASS / EasyCard (transit cards)"],["志學街","Zhixue Street (Zhongzheng Rd., Zhixue Village)"],["中五生","Form 5 (secondary) graduate"]];
const STALE_DAYS=180;
const CATS=["選課","學分","證件保險","找誰幫忙","交通","志學街","學長姐經驗","其他"];
const IDS=["僑生新生","僑生舊生","港澳生","海外中五生"];
