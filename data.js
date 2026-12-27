/* NU 교환학생 가이드 — 내용 파일 (data.js)
   사이트의 '편집 모드'에서 만든 파일이에요 (2026-12-27).
   GitHub 저장소에 이 파일을 그대로 올리면(Add file → Upload files) 사이트에 반영돼요. */

const CONFIG={"tipFormUrl":"","reviewFormUrl":"","feedbackEmail":"","staleMonths":6};

/* 선배 후기 */
const REVIEWS=[];

/* 첫 화면 슬라이드 [사진 이름, 영문 소제목, 제목, 설명, 버튼들] */
const HERO={
 "ko": [
  [
   "needle",
   "ONE STOP GUIDE",
   "출국부터 귀국까지, 한곳에서",
   "비자와 교통, 은행, 통신, 학교생활, 여행까지. Northwest University 교환학생에게 필요한 정보를 공식 링크와 선배 팁으로 모았어요.",
   [
    [
     "#guide",
     "생활 가이드 보기"
    ],
    [
     "#checklist",
     "시기별 체크리스트"
    ]
   ]
  ],
  [
   "street",
   "GETTING AROUND",
   "공항에서 커클랜드까지, 길 잃지 않게",
   "Link 경전철과 255번 버스로 가는 최신 경로, ORCA 카드 만드는 법, 시애틀 시내로 나가는 방법까지.",
   [
    [
     "#transit",
     "교통 정보 보기"
    ]
   ]
  ],
  [
   "water",
   "WEEKEND IN SEATTLE",
   "주말엔 시애틀로",
   "워터프런트와 시내, 근교 국립공원까지. 학기 중 여행과 학기 끝난 뒤 여행 전에 알아 둘 것들.",
   [
    [
     "#travel",
     "여행 정보 보기"
    ]
   ]
  ],
  [
   "campus",
   "CAMPUS LIFE",
   "수업과 기숙사, 동아리까지",
   "학점 인정부터 첫 주 수업, 기숙사 입주, 동아리 찾기까지. 선배들의 경험이 다음 기수로 이어집니다.",
   [
    [
     "#campus",
     "학교생활 보기"
    ],
    [
     "#reviews",
     "선배 후기"
    ]
   ]
  ]
 ],
 "en": [
  [
   "needle",
   "ONE STOP GUIDE",
   "From departure to return, in one place",
   "Visa, transit, banking, phone, campus life and travel — official links and senior tips for Northwest University exchange students.",
   [
    [
     "#guide",
     "Explore the guide"
    ],
    [
     "#checklist",
     "Checklist by stage"
    ]
   ]
  ],
  [
   "street",
   "GETTING AROUND",
   "From the airport to Kirkland, without getting lost",
   "The current Link + bus 255 route, ORCA cards and getting downtown.",
   [
    [
     "#transit",
     "Transit info"
    ]
   ]
  ],
  [
   "water",
   "WEEKEND IN SEATTLE",
   "Weekends in Seattle",
   "The waterfront, downtown and nearby national parks — and what to know before you travel.",
   [
    [
     "#travel",
     "Travel info"
    ]
   ]
  ],
  [
   "campus",
   "CAMPUS LIFE",
   "Classes, dorms and clubs",
   "From credit transfer to move-in day and finding clubs.",
   [
    [
     "#campus",
     "Campus life"
    ],
    [
     "#reviews",
     "Reviews"
    ]
   ]
  ]
 ]
};

/* 첫 화면 사진 [파일 경로, 컴퓨터에서 보일 위치, 휴대폰에서 보일 위치] */
const PHOTO={"needle":["assets/seattle-needle.jpg","20% 70%","9% 75%"],"street":["assets/seattle-street.jpg","50% 40%","42% 40%"],"water":["assets/seattle-waterfront.jpg","50% 70%","20% 75%"],"campus":["assets/nu-campus.jpg","50% 50%","70% 50%"]};

/* 시기 */
const P=[
 {
  "id": "pre",
  "ko": "출국 전",
  "en": "Before you fly",
  "d": "서류·비자·준비물",
  "dEn": "Papers, visa, packing"
 },
 {
  "id": "arrival",
  "ko": "도착 첫 주",
  "en": "First week",
  "d": "체크인·교통카드·개통",
  "dEn": "Check-in, transit card, phone"
 },
 {
  "id": "living",
  "ko": "생활 중",
  "en": "During the term",
  "d": "수업·동아리·이동·세금",
  "dEn": "Classes, clubs, getting around, tax"
 },
 {
  "id": "return",
  "ko": "귀국 전",
  "en": "Before you leave",
  "d": "해지·정리·인수인계",
  "dEn": "Close out and hand over"
 }
];

/* 분야 */
const C=[
 {
  "id": "visa",
  "ko": "비자",
  "en": "Visa",
  "d": "SEVIS 비, 비자 인터뷰, I-94, 신분 유지와 체류 기간",
  "dEn": "SEVIS fee, interview, I-94, status and stay limits",
  "intro": "F-1·J-1 신분으로 공부하려면 출국 전부터 귀국 후까지 챙길 서류가 있어요. 내 I-20(DS-2019)과 I-94에 적힌 날짜를 기준으로 확인하세요.",
  "introEn": "Documents to handle from before departure to after you leave. Always go by the dates on your I-20/DS-2019 and I-94.",
  "note": "신분 관련 질문은 NU 국제학생 서비스(ISS) 담당자(DSO)에게",
  "noteEn": "Ask NU ISS (your DSO) about anything status-related",
  "warn": [
   "수업을 줄이거나 휴학하기 전에는 반드시 국제교육처와 먼저 상의하세요.",
   "미국 밖으로 나갔다 오는 여행 전에는 I-20 여행 서명이 유효한지 확인하세요.",
   "2026년 가을 유학생 체류 기간 규정이 바뀌었다는 안내가 있어요. 블로그 정보보다 I-94와 국제교육처 안내를 따르세요.",
   "비자·신분 관련 서류는 원본과 사본을 따로 보관하세요."
  ],
  "warnEn": [
   "Talk to the international office before dropping classes.",
   "Check your I-20 travel signature before leaving the US.",
   "Stay-limit rules changed in fall 2026 — follow your I-94 and the office, not blogs.",
   "Keep originals and copies separately."
  ],
  "who": [
   [
    "NU 국제학생 서비스(ISS)",
    "비자·이민 상담, 학업 상담",
    "international@northwestu.edu"
   ],
   [
    "주한미국대사관",
    "비자 신청·인터뷰 예약",
    "kr.usembassy.gov"
   ],
   [
    "Study in the States (DHS)",
    "F·J 신분 규정 공식 안내",
    "studyinthestates.dhs.gov"
   ]
  ]
 },
 {
  "id": "admin",
  "ko": "행정처리",
  "en": "Admin",
  "d": "국제교육처 체크인, 보험, 세금 서류, 성적표 발송",
  "dEn": "Check-in, insurance, tax form, transcripts",
  "intro": "도착 체크인부터 세금 서류, 귀국 전 성적표 발송까지 학교와 기관에 내야 하는 것들이에요.",
  "introEn": "Paperwork with the school and agencies, from check-in to transcripts.",
  "note": "국제교육처: Hurst Library H-102",
  "noteEn": "International office: Hurst Library H-102",
  "warn": [
   "체크인 때는 여권과 서명된 I-20을 꼭 가져가세요.",
   "미국 소득이 없어도 Form 8843은 따로 제출해야 해요.",
   "성적표·학점 인정 서류는 귀국 후에 요청하면 오래 걸릴 수 있어요."
  ],
  "warnEn": [
   "Bring your passport and signed I-20 to check-in.",
   "File Form 8843 even with no US income.",
   "Request transcripts before you leave."
  ],
  "who": [
   [
    "NU International Education",
    "체크인, 보험 가입 조율, 학업 상담",
    "international@northwestu.edu"
   ],
   [
    "Northwest University 대표",
    "학교 일반 문의",
    "425-822-8266"
   ],
   [
    "IRS",
    "Form 8843 안내",
    "irs.gov"
   ]
  ]
 },
 {
  "id": "transit",
  "ko": "교통",
  "en": "Transit",
  "d": "교통 앱, ORCA 카드, 공항→NU, 커클랜드↔시애틀",
  "dEn": "Apps, ORCA card, airport route, Kirkland↔Seattle",
  "intro": "커클랜드는 버스, 시애틀은 경전철(Link)이 중심이에요. ORCA 카드 하나로 지역 교통기관을 갈아탈 수 있어요.",
  "introEn": "Buses in Kirkland, Link light rail in Seattle — one ORCA card for transfers.",
  "note": "ORCA 고객센터 888-988-6722",
  "noteEn": "ORCA customer service 888-988-6722",
  "warn": [
   "NU의 'Getting to NU' 페이지는 255번을 International District에서 타라고 적혀 있지만, 255번은 2020년부터 UW Station까지만 운행해요.",
   "버스↔경전철 환승 할인은 ORCA 카드로만 돼요. 모바일 승차권(Transit GO)은 기관 간 환승이 안 돼요.",
   "주말·밤에는 배차가 줄어요. 막차 시간을 먼저 확인하세요."
  ],
  "warnEn": [
   "NU's older page still says to catch the 255 in the International District — it has ended at UW Station since 2020.",
   "Only ORCA gives bus↔rail transfers.",
   "Service is thinner at night and on weekends."
  ],
  "who": [
   [
    "King County Metro",
    "버스, Transit GO Ticket",
    "kingcounty.gov/metro"
   ],
   [
    "Sound Transit",
    "Link 경전철",
    "soundtransit.org"
   ],
   [
    "ORCA",
    "교통카드 구매·충전",
    "myorca.com · 888-988-6722"
   ]
  ]
 },
 {
  "id": "bank",
  "ko": "은행",
  "en": "Banking",
  "d": "초기 생활비, 계좌 개설, 해외 송금, 계좌 해지",
  "dEn": "First-month money, accounts, transfers, closing",
  "intro": "미국 계좌를 열기 전 몇 주를 버틸 돈과, 계좌 개설·송금·해지까지의 흐름이에요.",
  "introEn": "Getting through the first weeks, then opening, using and closing a US account.",
  "note": "필요 서류는 은행·지점마다 달라요",
  "noteEn": "Requirements vary by bank and branch",
  "warn": [
   "계좌 개설 서류는 은행마다 달라요. 방문 전에 지점에 꼭 확인하세요.",
   "계좌번호·카드번호를 문자나 전화로 요구하는 연락은 사기일 수 있어요.",
   "계좌 해지는 보증금 환불 등 받을 돈이 다 들어온 뒤에 하세요."
  ],
  "warnEn": [
   "Requirements differ by bank — call ahead.",
   "Never give account or card numbers by text or phone.",
   "Close your account only after refunds arrive."
  ],
  "who": [
   [
    "이용할 은행 지점",
    "계좌 개설 서류 확인",
    "지점 방문·전화"
   ],
   [
    "NU International Education",
    "재학 증명 등 학교 서류",
    "international@northwestu.edu"
   ]
  ]
 },
 {
  "id": "phone",
  "ko": "통신",
  "en": "Phone",
  "d": "요금제·eSIM 비교, 개통, 데이터 관리, 해지",
  "dEn": "Plans, eSIM, activation, cancelling",
  "intro": "한국 번호를 어떻게 유지할지와 미국 번호를 어떻게 쓸지 함께 정해야 해요.",
  "introEn": "Decide how to keep your Korean number and how to get a US one.",
  "note": "한국 본인인증 문자를 받을 방법을 꼭 정해 두세요",
  "noteEn": "Plan how you'll receive Korean verification texts",
  "warn": [
   "한국 번호를 장기정지하면 은행·정부 앱 인증 문자를 못 받을 수 있어요.",
   "선불 요금제는 자동 충전 날짜를 놓치면 번호가 끊길 수 있어요.",
   "귀국 전 자동 결제를 꼭 해지하세요."
  ],
  "warnEn": [
   "Suspending your Korean number may block verification texts.",
   "Missed prepaid refills can cut service.",
   "Turn off auto-pay before leaving."
  ],
  "who": [
   [
    "이용할 통신사",
    "요금제·eSIM 개통",
    "통신사 매장·웹사이트"
   ],
   [
    "NU International Education",
    "학교에 연락처 등록",
    "international@northwestu.edu"
   ]
  ]
 },
 {
  "id": "campus",
  "ko": "학교생활",
  "en": "Campus life",
  "d": "수업, 기숙사, 클럽·활동, 캠퍼스 시설",
  "dEn": "Classes, dorms, clubs, campus",
  "subs": 1,
  "intro": "수업과 학점 인정, 기숙사 생활, 동아리 활동까지 NU에서 한 학기를 보내는 법이에요.",
  "introEn": "Classes, credit transfer, dorm life and clubs at NU.",
  "note": "학업 상담: NU 국제학생 서비스(ISS)",
  "noteEn": "Academic advising: NU ISS",
  "warn": [
   "학점 인정 과목은 출국 전에 한국 소속 학교와 먼저 확인하세요.",
   "강의계획서(syllabus)는 귀국 후 학점 인정에 필요해요. 학기 초에 모아 두세요.",
   "연휴·방학 중 기숙사와 식당 운영은 미리 확인하세요."
  ],
  "warnEn": [
   "Confirm credit transfer with your home school before leaving.",
   "Save every syllabus.",
   "Check dorm and dining hours over breaks."
  ],
  "who": [
   [
    "NU International Student Services",
    "국제학생 학업 상담",
    "international@northwestu.edu"
   ],
   [
    "NU 주거 안내",
    "기숙사 선택지",
    "northwestu.edu/international/housing"
   ]
  ]
 },
 {
  "id": "travel",
  "ko": "여행",
  "en": "Travel",
  "d": "항공권, 짐 싸기, 주말 근교 여행, 학기 후 여행",
  "dEn": "Flights, packing, weekend trips, after the term",
  "intro": "오가는 비행기부터 학기 중 근교 여행, 프로그램이 끝난 뒤의 여행까지 챙길 것들이에요.",
  "introEn": "From flights to weekend trips and travel after your program.",
  "note": "미국 밖으로 나갈 땐 재입국 서류부터",
  "noteEn": "Leaving the US? Check re-entry papers first",
  "warn": [
   "캐나다 등 미국 밖 여행은 출발 전 I-20 여행 서명과 재입국 서류를 국제교육처에 확인하세요.",
   "프로그램이 끝난 뒤 미국을 한 번 떠나면 같은 서류로 다시 들어올 수 없어요.",
   "국립공원은 계절에 따라 도로가 닫힐 수 있으니 공식 사이트를 확인하세요."
  ],
  "warnEn": [
   "Check re-entry papers before leaving the US.",
   "After your program ends, leaving the US ends your stay.",
   "Park roads close seasonally — check NPS."
  ],
  "who": [
   [
    "NU International Education",
    "재입국·여행 서명",
    "international@northwestu.edu"
   ],
   [
    "National Park Service",
    "국립공원 운영 정보",
    "nps.gov"
   ]
  ]
 }
];

const SUB=[{"id":"class","ko":"수업","en":"Classes"},{"id":"dorm","ko":"기숙사","en":"Dorm"},{"id":"club","ko":"클럽·활동","en":"Clubs"},{"id":"facility","ko":"캠퍼스","en":"Campus"}];

/* 공식 링크 모음 */
const L={
 "nu": [
  "NU International Education",
  "https://www.northwestu.edu/international/"
 ],
 "nuIss": [
  "NU International Student Services",
  "https://www.northwestu.edu/international/student-services"
 ],
 "nuRes": [
  "NU Student Resources (보험·I-20 서명)",
  "https://www.northwestu.edu/international/student-resources"
 ],
 "nuVisa": [
  "NU Visa Information",
  "https://www.northwestu.edu/international/visa"
 ],
 "nuHouse": [
  "NU Housing Options",
  "https://www.northwestu.edu/international/housing"
 ],
 "nuGet": [
  "NU 'Getting to NU' (예전 경로 주의)",
  "https://eagle.northwestu.edu/departments/international-student-services/?p=578"
 ],
 "oba": [
  "OneBusAway Puget Sound",
  "https://pugetsound.onebusaway.org/"
 ],
 "go": [
  "King County Metro · Transit GO Ticket",
  "https://kingcounty.gov/en/dept/metro/fares-and-payment/ways-to-pay/transit-go-ticket"
 ],
 "orca": [
  "myORCA (카드 구매·충전)",
  "https://myorca.com/"
 ],
 "orcaInfo": [
  "ORCA Adult 카드 안내",
  "https://info.myorca.com/using-orca/ways-to-save/adult/"
 ],
 "trip": [
  "King County Trip Planner",
  "https://tripplanner.kingcounty.gov/"
 ],
 "st": [
  "Sound Transit · Link light rail",
  "https://www.soundtransit.org/"
 ],
 "sevis": [
  "FMJfee.com · I-901 SEVIS Fee",
  "https://www.fmjfee.com/"
 ],
 "sits": [
  "Study in the States (DHS)",
  "https://studyinthestates.dhs.gov/"
 ],
 "emb": [
  "주한미국대사관 비자 안내",
  "https://kr.usembassy.gov/ko/visas-ko/"
 ],
 "i94": [
  "CBP · I-94 기록 조회",
  "https://i94.cbp.dhs.gov/"
 ],
 "irs": [
  "IRS · About Form 8843",
  "https://www.irs.gov/forms-pubs/about-form-8843"
 ],
 "nps": [
  "National Park Service",
  "https://www.nps.gov/"
 ],
 "sea": [
  "Seattle-Tacoma International Airport",
  "https://www.portseattle.org/sea-tac"
 ]
};

/* 항목 */
const D=[
 {"p":"pre","c":"visa","key":1,"t":"I-20(DS-2019) 받고 SEVIS 비 납부","en":"Pay the I-901 SEVIS fee","s":["학교에서 I-20(F-1) 또는 DS-2019(J-1)를 받은 뒤, 비자 인터뷰 전에 I-901 SEVIS 비를 내야 해요.","납부는 FMJfee.com에서 하고, 영수증은 인쇄해서 인터뷰 때 가져가요.","금액은 비자 종류마다 다르고 바뀔 수 있으니 납부 화면에서 확인하세요."],"se":"After receiving your I-20/DS-2019, pay the I-901 SEVIS fee at FMJfee.com before the visa interview.","o":[["FMJfee.com · I-901 SEVIS Fee","https://www.fmjfee.com/"],["Study in the States (DHS)","https://studyinthestates.dhs.gov/"]],"chk":"2026-11","tip":"영문 이름 철자를 I-20과 한 글자도 다르지 않게 입력하세요. 영수증 PDF는 메일과 휴대폰 둘 다에 저장해 두면 공항에서도 편해요."},
 {"p":"pre","c":"visa","key":1,"t":"비자 인터뷰 예약","en":"Book the visa interview","s":["주한미국대사관 안내에 따라 DS-160 작성 → 수수료 납부 → 인터뷰 예약 순서로 진행해요.","성수기(6~8월)에는 예약이 밀리니 I-20을 받으면 바로 진행하세요."],"se":"DS-160, fee, then book the interview early.","o":[["주한미국대사관 비자 안내","https://kr.usembassy.gov/ko/visas-ko/"]],"chk":null},
 {"p":"pre","c":"visa","t":"언제부터 입국할 수 있는지 확인","en":"When you can enter the US","s":["처음 입국하는 학생은 보통 I-20(DS-2019)의 프로그램 시작일 30일 전부터 입국할 수 있어요.","항공권을 사기 전에 내 서류의 시작일을 먼저 확인하세요."],"se":"New students can usually enter up to 30 days before the program start date.","o":[["Study in the States (DHS)","https://studyinthestates.dhs.gov/"]],"chk":null},
 {"p":"arrival","c":"visa","t":"I-94 입국 기록 확인·저장","en":"Download your I-94","s":["입국 후 CBP 사이트에서 I-94 기록을 조회하고 PDF로 저장하세요. 은행·세금 서류에 쓰여요.","2026년 가을 체류 기간 규정이 바뀌었다는 안내가 있어요. I-94의 체류 만료일을 확인하고 국제교육처에 꼭 물어보세요."],"se":"Download your I-94 and check the 'admit until' date with the international office.","o":[["CBP · I-94 기록 조회","https://i94.cbp.dhs.gov/"],["Study in the States (DHS)","https://studyinthestates.dhs.gov/"]],"chk":"2026-11"},
 {"p":"living","c":"visa","t":"학기 중 신분 유지","en":"Keep your status","s":["정해진 학점 이상 등록을 유지하고, 주소가 바뀌면 국제교육처에 알리세요.","수업을 줄이거나 해외로 나가기 전엔 먼저 국제교육처와 상의하세요."],"se":"Stay enrolled full-time and report address changes.","o":[["Study in the States (DHS)","https://studyinthestates.dhs.gov/"],["NU International Student Services","https://www.northwestu.edu/international/student-services"]],"chk":null},
 {"p":"return","c":"visa","key":1,"t":"체류 가능 기간·재입국 서명","en":"Stay limit and re-entry signature","s":["프로그램 종료 후 미국에 머물 수 있는 기간은 비자 종류와 입국 시점에 따라 달라요. 2026년 규정 변경도 있었으니 국제교육처에 확인하세요.","중간에 출국했다 다시 들어올 계획이면 I-20 2쪽 여행 서명(출국 6개월 이내)이 필요해요."],"se":"Your stay limit depends on visa type and entry date. Re-entry needs a recent travel signature.","o":[["NU Student Resources (보험·I-20 서명)","https://www.northwestu.edu/international/student-resources"],["Study in the States (DHS)","https://studyinthestates.dhs.gov/"]],"chk":"2026-11"},
 {"p":"pre","c":"admin","t":"건강보험 안내 확인","en":"Check health insurance","s":["비자를 위해서 보험은 필수입니다.","NU 국제교육처가 매 학기 국제학생 보험 가입을 조율합니다.","NU 국제교육처가 보내주는 곳에서 보험 처리를 하면 과정이 어렵지는 않습니다. 하지만 다른 곳에서 따로 찾아보려고 하면 오래 걸릴 수 있으니 참고하세요.","궁금한 점은 international@northwestu.edu로 문의하세요."],"se":"NU coordinates insurance enrollment every semester.","o":[["NU Student Resources (보험·I-20 서명)","https://www.northwestu.edu/international/student-resources"]],"chk":"2026-11"},
 {"p":"arrival","c":"admin","t":"국제교육처 체크인","en":"Check in with International Education","s":["도착 후 Hurst Library의 국제학생 사무실(H-102)을 방문해야 해요.","여권과 서명된 I-20을 가져가세요. 따로 필요한 서류가 있다면 챙겨 가야 합니다."],"se":"Visit Hurst Library H-102 with your passport and signed I-20.","o":[["NU Visa Information","https://www.northwestu.edu/international/visa"],["NU International Education","https://www.northwestu.edu/international/"]],"chk":"2026-11","tip":"오리엔테이션 일정과 겹치지 않게 첫날 오전에 다녀오는 게 편해요. 궁금한 걸 미리 적어 가세요. 친절하게 알려줄 것입니다."},
 {"p":"living","c":"campus","t":"알바","en":"Part-rime job","s":["미국에서는 J1, F1 비자 학생 신분으로 밖에서 돈을 벌 수 없습니다.","하지만 학교 내 교내식당, 카페 알바, 스웁샵 알바 등은 근로로 구분되어 가능합니다."],"se":"File Form 8843 even with no US income — usually by June 15.","o":[["IRS · About Form 8843","https://www.irs.gov/forms-pubs/about-form-8843"]],"chk":"2026-11","sub":"facility"},
 {"p":"return","c":"admin","key":1,"t":"성적표·학점 인정 서류","en":"Transcript and credit transfer","s":["한국 소속 학교로 성적표를 어떻게 보내는지 NU에 확인하고 신청하세요.","사전 학점 인정 및 최종 학점 인정에 필요한 서류(강의계획서 등)는 꼼꼼히 체크한 후, 귀국 전에 모아 두세요."],"se":"Request your transcript and keep syllabi.","o":[["NU International Student Services","https://www.northwestu.edu/international/student-services"]],"chk":null,"tip":"모든 수업은 6번 이상 결석하면 비자 학생 신분에 대한 검토가 필요할 수 있어요! 경험담이니, 결석을 되도록 하지 않는 것을 강추드립니다."},
 {"p":"pre","c":"transit","key":1,"t":"교통 앱 미리 설치","en":"Install transit apps","s":["OneBusAway: 버스 실시간 도착 정보.","Transit GO Ticket: 휴대폰으로 사는 승차권.","myORCA: ORCA 카드 구매·충전·잔액 확인."],"se":"OneBusAway, Transit GO Ticket and myORCA.","o":[["OneBusAway Puget Sound","https://pugetsound.onebusaway.org/"],["King County Metro · Transit GO Ticket","https://kingcounty.gov/en/dept/metro/fares-and-payment/ways-to-pay/transit-go-ticket"],["myORCA (카드 구매·충전)","https://myorca.com/"]],"chk":"2026-11","tip":"한국에서 미리 깔고 로그인까지 해 두세요. 도착 직후엔 데이터가 불안정해서 설치가 생각보다 오래 걸려요."},
 {"p":"pre","c":"transit","key":1,"t":"공항 → NU 가는 길 미리 보기","en":"Airport-to-campus route","s":["시택 공항에서 Link 경전철 1 Line을 타고 UW Station에서 내린 뒤, 커클랜드 방향 255번 버스로 갈아타는 경로가 대표적이에요.","NU의 'Getting to NU' 페이지는 International District에서 255번을 타라고 적혀 있지만, 255번은 2020년부터 UW Station까지만 운행해요.","출발 전 Trip Planner에 'Northwest University'를 넣어 그날 경로를 확인하세요."],"se":"Link 1 Line to UW Station, then bus 255 toward Kirkland.","o":[["King County Trip Planner","https://tripplanner.kingcounty.gov/"],["Sound Transit · Link light rail","https://www.soundtransit.org/"],["NU 'Getting to NU' (예전 경로 주의)","https://eagle.northwestu.edu/departments/international-student-services/?p=578"]],"chk":"2026-11","tip":"밤늦게 도착하면 짐이 많아서 환승이 꽤 힘들어요. 첫날만큼은 우버·리프트 비용도 같이 비교해 보세요."},
 {"p":"arrival","c":"transit","key":1,"t":"ORCA 카드 만들고 충전","en":"Get and load an ORCA card","s":["성인 ORCA 카드는 $3이고, 역 자판기·지정 마트·myORCA 앱이나 웹에서 살 수 있어요(2026.11 기준).","버스↔경전철 환승 할인은 ORCA로만 돼요."],"se":"Adult cards cost $3 (Nov 2026). Only ORCA gives bus↔rail transfers.","o":[["ORCA Adult 카드 안내","https://info.myorca.com/using-orca/ways-to-save/adult/"],["King County Metro · Transit GO Ticket","https://kingcounty.gov/en/dept/metro/fares-and-payment/ways-to-pay/transit-go-ticket"]],"chk":"2026-11","tip":"공항 Link 역 자판기에서 바로 사면 첫날부터 쓸 수 있어요. myORCA에 등록해 두면 잃어버려도 잔액을 옮길 수 있어요."},
 {"p":"living","c":"transit","key":1,"t":"커클랜드 ↔ 시애틀 이동","en":"Kirkland ↔ Seattle","s":["255번 버스로 UW Station까지 간 뒤 Link 1 Line으로 시애틀 시내에 갈 수 있어요.","주말·밤에는 배차가 줄어드니 OneBusAway로 실시간 도착을 확인하세요."],"se":"Bus 255 to UW Station, then the 1 Line downtown.","o":[["OneBusAway Puget Sound","https://pugetsound.onebusaway.org/"],["King County Trip Planner","https://tripplanner.kingcounty.gov/"]],"chk":"2026-11","tip":"돌아오는 막차 시간을 먼저 보고 일정을 짜세요."},
 {"p":"return","c":"transit","t":"시택 공항 가는 법","en":"Getting to SeaTac","s":["오던 길을 거꾸로: 255번 → UW Station → Link 1 Line → SeaTac/Airport 역.","국제선은 여유 있게 출발하세요."],"se":"Reverse the arrival route.","o":[["King County Trip Planner","https://tripplanner.kingcounty.gov/"],["Seattle-Tacoma International Airport","https://www.portseattle.org/sea-tac"]],"chk":null},
 {"p":"pre","c":"bank","t":"해외 결제 카드·초기 생활비","en":"Cards and first-month cash","s":["해외 결제 수수료가 낮은 카드를 하나 준비하고, 미국 계좌를 열기 전 2~4주 생활비를 계획하세요.","분실에 대비해 카드를 두 장으로 나눠 들고 가면 안전해요."],"se":"Bring a low-fee card and budget for the first weeks.","o":[],"chk":null},
 {"p":"arrival","c":"bank","key":1,"t":"은행 계좌 개설","en":"Open a bank account","s":["필요 서류는 은행마다 달라요. 보통 여권, I-20(DS-2019), 학교 서류, 미국 주소를 요구해요.","방문 전 지점에 SSN 없이 개설이 되는지 물어보세요."],"se":"Usually passport, I-20/DS-2019, school letter, US address.","o":[],"chk":null},
 {"p":"living","c":"bank","t":"해외 송금 받기","en":"Receiving money from home","s":["한국에서 송금받으려면 routing number, 계좌번호, SWIFT 코드가 필요해요.","수수료와 환율은 은행·송금 서비스마다 달라요."],"se":"You'll need routing number, account number and SWIFT code.","o":[],"chk":null},
 {"p":"return","c":"bank","t":"계좌 정리·해지","en":"Close your account","s":["보증금 환불 등 받을 돈이 남았는지 확인한 뒤 해지 시점을 정하세요.","남은 잔액을 한국으로 보낼 때 수수료를 비교하세요."],"se":"Close only after refunds arrive.","o":[],"chk":null},
 {"p":"pre","c":"phone","t":"미국 요금제·eSIM 비교","en":"Compare plans and eSIM","s":["선택지는 한국 로밍 유지, 미국 선불(prepaid) 요금제, eSIM 세 가지예요.","내 휴대폰이 eSIM과 미국 통신망을 지원하는지 먼저 확인하세요.","한국 본인인증용 번호를 어떻게 유지할지도 정하세요."],"se":"Roaming, US prepaid, or eSIM.","o":[],"chk":null},
 {"p":"arrival","c":"phone","t":"개통하고 연락처 등록","en":"Activate your phone","s":["미국 번호를 개통하면 국제교육처와 학교 계정에 연락처를 업데이트하세요.","은행 계좌 개설 때도 미국 번호가 필요한 경우가 많아요."],"se":"Update your number with the school.","o":[["NU International Education","https://www.northwestu.edu/international/"]],"chk":null},
 {"p":"living","c":"phone","t":"요금·데이터 관리","en":"Manage your plan","s":["선불 요금제는 자동 충전 날짜를 확인하세요.","캠퍼스에서는 학교 와이파이로 데이터를 아낄 수 있어요. 와이파이 비밀번호는 학교 보안으로 인해 이 사이트에서는 공유할 수 없으니, 학교에 문의하거나 기숙사에 붙어 있는 번호를 찾아보세요."],"se":"Check refill dates; use campus Wi-Fi.","o":[],"chk":null},
 {"p":"return","c":"phone","t":"요금제 해지","en":"Cancel your plan","s":["자동 결제를 끄고 해지 날짜를 출국일에 맞추세요.","한국 번호를 장기정지했다면 해제 일정도 예약하세요."],"se":"Turn off auto-pay before leaving.","o":[],"chk":null},
 {"p":"pre","c":"travel","t":"항공권 예매","en":"Book your flight","s":["입국 가능 날짜(비자 참고)와 기숙사 입주일을 먼저 맞춰 보고 예매하세요.","가능하면 낮에 도착하는 편이 첫날 이동과 체크인이 수월해요.","수하물 개수·무게 규정을 확인하세요."],"se":"Match your arrival to your entry date and move-in day.","o":[],"chk":null},
 {"p":"pre","c":"travel","key":1,"t":"짐 싸기 체크리스트","en":"Packing checklist","s":["여권·I-20(DS-2019)·SEVIS 영수증·입학 서류·보험 서류 원본은 기내 가방에.","미국은 120V·A/B형 플러그라 어댑터가 필요해요.","시애틀 가을·겨울은 비가 잦아 방수 재킷이 유용해요."],"se":"Originals in your cabin bag, plug adapter, rain jacket.","o":[],"chk":"2026-11","tip":"서류는 원본 + 휴대폰 사진 + 클라우드, 세 군데에 두세요. 입국 심사에서 I-20 원본을 보여 달라고 할 수 있어요."},
 {"p":"living","c":"travel","t":"주말 근교 여행","en":"Weekend trips nearby","s":["워싱턴주에는 Mount Rainier, Olympic, North Cascades 국립공원이 있어요. 운영 정보는 국립공원 공식 사이트에서 확인하세요.","캐나다 등 미국 밖으로 나갔다 오는 여행은 출발 전에 재입국 서류를 국제교육처에 먼저 확인하세요."],"se":"Rainier, Olympic and North Cascades are nearby.","o":[["National Park Service","https://www.nps.gov/"],["NU Student Resources (보험·I-20 서명)","https://www.northwestu.edu/international/student-resources"]],"chk":null},
 {"p":"return","c":"travel","t":"학기 끝나고 미국 여행","en":"Traveling after the term","s":["프로그램이 끝난 뒤 머물 수 있는 기간 안에서만 여행할 수 있어요.","그 기간에 미국을 한 번 떠나면 같은 서류로 다시 들어올 수 없으니, 국외 경유 일정은 피하세요."],"se":"Leaving the US after your program ends your stay.","o":[["Study in the States (DHS)","https://studyinthestates.dhs.gov/"]],"chk":"2026-11"},
 {"p":"pre","c":"campus","sub":"class","key":1,"t":"수강 과목·학점 인정 미리 정하기","en":"Plan courses and credit transfer","s":["NU 국제학생 서비스(ISS)는 국제학생 학업 상담을 제공해요.","한국 소속 학교에서 학점 인정되는 과목인지 출국 전에 확인해 두세요."],"se":"NU ISS offers academic advising. Confirm credit transfer first.","o":[["NU International Student Services","https://www.northwestu.edu/international/student-services"]],"chk":"2026-11"},
 {"p":"arrival","c":"campus","sub":"class","t":"첫 주 수업 적응","en":"First week of classes","s":["첫 수업에서 받는 강의계획서(syllabus)에 출석·과제·시험 규정이 다 있어요.","교수님 면담 시간(office hours)을 활용하면 질문하기 훨씬 편해요."],"se":"Save every syllabus and use office hours.","o":[],"chk":null,"tip":"강의계획서는 귀국 후 학점 인정 때도 필요해요. 학기 초에 PDF로 한 폴더에 모아 두세요."},
 {"p":"pre","c":"campus","sub":"dorm","t":"기숙사·주거 안내 확인","en":"Housing options","s":["NU 국제교육처 주거 안내 페이지에서 기숙사 선택지를 확인하세요.","NU는 시애틀이 아니라 바로 옆 도시 커클랜드에 있어요."],"se":"See NU's housing page.","o":[["NU Housing Options","https://www.northwestu.edu/international/housing"]],"chk":"2026-11"},
 {"p":"arrival","c":"campus","sub":"dorm","t":"입주하고 생필품 사기","en":"Move in and buy essentials","s":["첫날 필요한 것: 침구, 세면도구, 우산, 간단한 식료품.","큰 마트는 걸어가기 먼 경우가 많아 버스 노선을 확인하고 가세요."],"se":"Bedding, toiletries, umbrella, groceries.","o":[["OneBusAway Puget Sound","https://pugetsound.onebusaway.org/"]],"chk":null},
 {"p":"living","c":"campus","sub":"dorm","t":"방학·연휴 중 기숙사 운영 확인","en":"Dorms during breaks","s":["추수감사절·겨울방학 같은 연휴에 기숙사와 식당이 어떻게 운영되는지 미리 확인하세요."],"se":"Check dorm and dining over breaks.","o":[["NU Housing Options","https://www.northwestu.edu/international/housing"]],"chk":null},
 {"p":"return","c":"campus","sub":"dorm","t":"퇴실 점검·짐 정리","en":"Move-out","s":["부칠 짐, 택배로 보낼 짐, 처분할 물건을 나누세요.","퇴실 점검 일정과 보증금 환불 방법을 확인하세요."],"se":"Sort, ship, and confirm move-out.","o":[["NU Housing Options","https://www.northwestu.edu/international/housing"]],"chk":null},
 {"p":"arrival","c":"campus","sub":"club","t":"오리엔테이션에서 동아리·행사 찾기","en":"Find clubs at orientation","s":["오리엔테이션 주간에 동아리와 학생 행사 안내를 받을 수 있어요.","관심 있는 곳은 그 자리에서 연락처나 SNS를 받아 두세요."],"se":"Orientation week is the time to find clubs.","o":[["NU International Education","https://www.northwestu.edu/international/"]],"chk":null},
 {"p":"living","c":"campus","sub":"club","t":"교내 활동·봉사 참여","en":"Get involved","s":["한 학기는 짧아서 처음 한 달 안에 참여할 활동을 정하는 게 좋아요.","현지 학생과 친해지는 가장 쉬운 방법이기도 해요."],"se":"Pick an activity in the first month.","o":[],"chk":null},
 {"p":"arrival","c":"campus","sub":"facility","t":"긴급 연락처 저장","en":"Save emergency contacts","s":["긴급 상황은 911.","NU 대표번호 425-822-8266, 국제교육처 international@northwestu.edu를 저장하세요."],"se":"911; NU main line 425-822-8266.","o":[["NU International Education","https://www.northwestu.edu/international/"]],"chk":"2026-11"},
 {"p":"return","c":"campus","sub":"facility","key":1,"t":"다음 기수에게 항목 하나 남기기","en":"Leave one update for the next group","s":["내가 직접 겪은 항목 하나를 골라 팁을 남기거나, 최종 확인 날짜를 갱신해 주세요.","이렇게 이어 쓰는 구조가 정보가 낡지 않게 지켜 줘요."],"se":"Add a tip or re-check one item before you go.","o":[],"chk":null}
];
D.forEach((d,i)=>d.id="i"+i);

/* 자주 묻는 질문 [질문, 답, 연결 분야] */
const FAQ=[
 [
  "공항에서 NU까지 어떻게 가요?",
  "첫날은 NU에서 공항에서 학교까지의 셔틀버스를 운행합니다. 국제처에서 보내는 이메일을 잘 체크하고 따른다면 문제는 없을 것입니다. 하지만 여행 후, 공항에서 NU까지 가는 교통편이 필요하다면 다음을 참고하세요. \nLink 경전철 1 Line으로 UW Station까지 간 뒤 255번 버스(커클랜드 방향)로 갈아타는 경로가 대표적이에요. 하지만 그때마다의 교통 상황을 Google Maps를 통해 확인해 보시길 바랍니다.",
  "transit"
 ],
 [
  "SEVIS 비는 언제, 어디서 내요?",
  "I-20(DS-2019)을 받은 뒤 비자 인터뷰 전에 FMJfee.com에서 내요. 영수증은 인쇄해 두세요. 필요합니다.",
  "visa"
 ],
 [
  "도착하면 가장 먼저 할 일은요?",
  "비자 인터뷰 후, 만나기로 한 장소로 모이세요. 원활한 이동을 위해 개인 행동은 자제해 주세요. NU에 도착한 후에는 국제처의 지시를 따르면 됩니다.",
  "admin"
 ],
 [
  "교통카드는 뭘 써야 해요?",
  "Transit 앱을 다운로드해 버스표를 구매한 뒤 운전기사에게 보여주는 방법이 있고, 은행에서 통장 및 카드를 발급받은 후 Apple Pay에 저장해 카드 단말기에 찍는 방법이 있습니다.",
  "transit"
 ],
 [
  "생활비는 얼마나 필요할까요?",
  "다음 노션 링크를 참고해 주세요. 이는 개인의 경험으로 상황과 개개인에 따라 다를 수 있습니다. https://app.notion.com/p/4299ed6407ae80ca85dedd4ae0d4b026?source=copy_link",
  "admin"
 ],
 [
  "학기 중에 캐나다 여행을 가도 되나요?",
  "가능합니다. 하지만 가기 전에 국제처에 들리셔서 I-20 여행 서명 등 재입국 서류를 먼저 확인하셔야 합니다.",
  "travel"
 ]
];
const FAQ_EN=[["How do I get from the airport to NU?","Link 1 Line to UW Station, then bus 255 toward Kirkland."],["When and where do I pay the SEVIS fee?","After receiving your I-20/DS-2019, at FMJfee.com before the interview."],["What's the first thing to do on arrival?","Check in at Hurst Library H-102 with your passport and signed I-20."],["Which transit card should I use?","ORCA — only ORCA gives bus↔rail transfers."],["Do I file taxes with no income?","Yes, Form 8843 — usually by June 15."],["Can I visit Canada during the term?","Check re-entry papers with the international office first."]];
