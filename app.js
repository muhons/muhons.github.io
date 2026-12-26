const I18N = {
  ko: {
    hero_title: "일상을 편하게 만드는 실용적인 앱",
    hero_desc: "복잡함은 덜어내고 꼭 필요한 기능만 담은 안드로이드 유틸리티 앱을 만듭니다.",
    apps_title: "앱 목록",
    filter_all: "전체",
    filter_tool: "도구",
    filter_life: "생활",
    filter_game: "게임",
    store_btn: "Google Play",
    privacy_link: "개인정보처리방침",
    footer_rights: "All rights reserved.",
    footer_contact: "문의:"
  },
  en: {
    hero_title: "Simple & Practical Utility Apps",
    hero_desc: "Lightweight Android utility apps focused on essential features without the clutter.",
    apps_title: "Apps",
    filter_all: "All",
    filter_tool: "Tools",
    filter_life: "Lifestyle",
    filter_game: "Games",
    store_btn: "Google Play",
    privacy_link: "Privacy Policy",
    footer_rights: "All rights reserved.",
    footer_contact: "Contact:"
  }
};

const APPS = [
  {
    group: "tool",
    icon: "assets/icons/simpleledger.png",
    screenshot: {
      ko: "assets/screenshots/simpleledger_ko.png",
      en: "assets/screenshots/simpleledger_en.png"
    },
    packageId: "com.muhons.simpleledger",
    privacyUrl: "privacy_policy_simpleledger.html",
    ko: {
      name: "간편 가계부",
      category: "도구 / 생산성",
      desc: "계좌 연동이나 문자 권한 없이 3초 계산기 입력으로 매일의 수입·지출을 기록하는 오프라인 가계부입니다.",
      features: [
        "사칙연산 계산기 키패드로 3초 빠른 입력 및 연속 입력 지원",
        "월간 요약·예산 진행률, 월간 달력 뷰, 도넛 차트 통계 제공",
        "100% 오프라인 기기 저장, 다중 통화 및 JSON 백업·복원 지원"
      ]
    },
    en: {
      name: "Simple Ledger",
      category: "Tools / Productivity",
      desc: "A clean, fast, 100% offline personal expense tracker with 3-second calculator keypad entry.",
      features: [
        "3-second quick entry with built-in calculator keypad (+ − × ÷)",
        "Monthly summary, budget progress, calendar view & donut chart stats",
        "100% offline with zero SMS/bank permissions & JSON backup/restore"
      ]
    }
  },
  {
    group: "game",
    icon: "assets/icons/woodnumber.png",
    screenshot: {
      ko: "assets/screenshots/woodnumber_ko.png",
      en: "assets/screenshots/woodnumber_en.png"
    },
    packageId: "com.muhons.woodnumber",
    privacyUrl: "privacy_policy_woodnumber.html",
    ko: {
      name: "우드 넘버",
      category: "게임 / 퍼즐",
      desc: "따뜻한 원목 감성과 경쾌한 손맛으로 즐기는 3×3~8×8 클래식 숫자 슬라이딩 퍼즐 게임입니다.",
      features: [
        "3×3부터 마스터 8×8까지 6가지 보드 크기 잠금 없이 무료 개방",
        "원탭 멀티 슬라이드 조작, 100% 풀리는 보드 및 스마트 힌트",
        "일일 챌린지 달력 도장, 3가지 원목 테마 및 오프라인 지원"
      ]
    },
    en: {
      name: "Wood Number",
      category: "Games / Puzzle",
      desc: "Classic handcrafted wooden sliding number puzzle from 3×3 to 8×8 with Daily Challenge.",
      features: [
        "All 6 board sizes unlocked (3×3 to 8×8) with 100% solvable boards",
        "Smooth one-tap multi-tile slide, drag controls & instant smart hints",
        "Daily Challenge calendar stamps, 3 wood themes & full offline play"
      ]
    }
  },
  {
    group: "tool",
    icon: "assets/icons/multitimer.png",
    screenshot: {
      ko: "assets/screenshots/multitimer_ko.png",
      en: "assets/screenshots/multitimer_en.png"
    },
    packageId: "com.muhons.multitimer",
    privacyUrl: "privacy_policy_multitimer.html",
    ko: {
      name: "멀티 타이머",
      category: "도구 / 생산성",
      desc: "요리·운동·공부를 위한 카운트다운, 인터벌, 스톱워치를 2열 보드에서 동시에 관리하는 앱입니다.",
      features: [
        "여러 타이머·인터벌·스톱워치 2열 동시 실행 및 그룹별 정리",
        "반숙란·라면·타바타·뽀모도로 등 8종 원터치 프리셋 팩 내장",
        "TTS 음성 안내(오디오 덕킹) 및 화면 꺼짐 백그라운드 알림 지원"
      ]
    },
    en: {
      name: "Multi Timer",
      category: "Tools / Productivity",
      desc: "Run multiple countdown timers, interval routines, and stopwatches simultaneously on a 2-column board.",
      features: [
        "Simultaneous 2-column board for timers, intervals & stopwatches",
        "8 one-tap presets for cooking, Tabata HIIT & Pomodoro study",
        "TTS voice alerts with audio ducking & background notifications"
      ]
    }
  },
  {
    group: "tool",
    icon: "assets/icons/textscan.png",
    screenshot: {
      ko: "assets/screenshots/textscan_ko.png",
      en: "assets/screenshots/textscan_en.png"
    },
    packageId: "com.muhons.textscan",
    privacyUrl: "privacy_policy_textscan.html",
    ko: {
      name: "글자 스캔",
      category: "도구 / 생산성",
      desc: "사진·문서·영수증 속 글자를 서버 전송 없이 100% 오프라인으로 추출하는 OCR 스캐너입니다.",
      features: [
        "50개 이상 언어 자동 감지 및 100% 기기 내 오프라인 OCR 처리",
        "영역 자르기·90° 회전 및 원터치 문장 줄바꿈 정리 지원",
        "추출 텍스트 즉시 편집·전체 복사·공유·TXT 저장 및 기록 검색"
      ]
    },
    en: {
      name: "Text Scan",
      category: "Tools / Productivity",
      desc: "100% offline photo-to-text OCR scanner with zero server uploads and auto language detection.",
      features: [
        "Auto-detect 50+ languages completely offline on your device",
        "Smart crop, 90° rotation, and one-tap broken line merging",
        "Instant edit, copy, share, TXT export & local scan history"
      ]
    }
  },
  {
    group: "game",
    icon: "assets/icons/tripletile.png",
    screenshot: {
      ko: "assets/screenshots/tripletile_ko.png",
      en: "assets/screenshots/tripletile_en.png"
    },
    packageId: "com.muhons.tripletile",
    privacyUrl: "privacy_policy_tripletile.html",
    ko: {
      name: "트리플 타일",
      category: "게임 / 퍼즐",
      desc: "손에 가려지지 않는 상단 7칸 트레이로 즐기는 따뜻한 3타일 매치 힐링 퍼즐 게임입니다.",
      features: [
        "100% 솔버 검증된 200개 스테이지와 24종 선명한 감성 타일",
        "보태니컬·베이커리·크리스탈·별빛 호수 4가지 챕터 테마 및 BGM",
        "시간·하트 제한 및 강제 전면 광고 없이 오프라인 자유 플레이"
      ]
    },
    en: {
      name: "Triple Tile",
      category: "Games / Puzzle",
      desc: "A warm botanical 3-tile match puzzle game with a thumb-free top 7-slot bamboo tray.",
      features: [
        "200 solver-verified stages with 24 crisp illustrated tiles",
        "4 unlockable scenic chapters & soothing puzzle BGM tracks",
        "No timers, no energy limits, and full offline play anytime"
      ]
    }
  },
  {
    group: "tool",
    icon: "assets/icons/ratecalc.png",
    screenshot: {
      ko: "assets/screenshots/ratecalc_ko.png",
      en: "assets/screenshots/ratecalc_en.png"
    },
    packageId: "com.muhons.ratecalc",
    privacyUrl: "privacy_policy_ratecalc.html",
    ko: {
      name: "환율 계산기",
      category: "도구 / 유틸리티",
      desc: "전 세계 166개국 통화를 실시간·오프라인으로 동시에 비교하고 계산하는 환율 계산기입니다.",
      features: [
        "166개국 다중 통화 동시 비교 및 기준 통화 원터치 전환",
        "비행기·오프라인 모드에서도 캐시된 최신 환율로 즉시 계산",
        "내장 사칙연산·퍼센트(%) 키패드 및 사용자 지정 환율 지원"
      ]
    },
    en: {
      name: "Currency Converter",
      category: "Tools / Utilities",
      desc: "Fast, clean, and offline-ready currency converter supporting 166 world currencies.",
      features: [
        "Compare multiple currencies at once with one-tap base switching",
        "Works 100% offline using locally cached daily exchange rates",
        "Built-in calculator keypad (+ − × ÷ %) & custom rate spread"
      ]
    }
  },
  {
    group: "tool",
    icon: "assets/icons/pdftool.png",
    screenshot: {
      ko: "assets/screenshots/pdftool_ko.png",
      en: "assets/screenshots/pdftool_en.png"
    },
    packageId: "com.muhons.pdftool",
    privacyUrl: "privacy_policy_pdftool.html",
    ko: {
      name: "PDF 도구",
      category: "도구 / 생산성",
      desc: "서버 전송 없이 기기 내에서 PDF 합치기, 분할, 이미지 변환을 처리하는 오프라인 PDF 유틸리티입니다.",
      features: [
        "여러 PDF를 하나로 합치기 및 페이지 썸네일 보고 분할·추출",
        "사진을 A4 PDF로 변환하거나 PDF 페이지를 JPG·PNG로 저장",
        "100% 오프라인 로컬 처리 및 저장소 권한 없이 안전한 파일 선택"
      ]
    },
    en: {
      name: "PDF Tool",
      category: "Tools / Productivity",
      desc: "Clean, fast, and 100% offline PDF utility to merge, split, and convert images & PDFs.",
      features: [
        "Merge multiple PDFs or visually extract and split pages",
        "Convert gallery photos to PDF or export PDF pages to JPG/PNG",
        "100% on-device offline processing with zero server uploads"
      ]
    }
  },
  {
    group: "life",
    icon: "assets/icons/sleeprain.png",
    screenshot: {
      ko: "assets/screenshots/sleeprain_ko.png",
      en: "assets/screenshots/sleeprain_en.png"
    },
    packageId: "com.muhons.sleeprain",
    privacyUrl: "privacy_policy_sleeprain.html",
    ko: {
      name: "수면 빗소리",
      category: "건강 / 수면",
      desc: "빗소리, 자연의 소리, 백색소음을 자유롭게 믹스해 깊은 숙면과 휴식을 돕는 사운드 믹서 앱입니다.",
      features: [
        "12가지 고음질 자연음·백색소음 자유 믹싱 및 개별 볼륨 조절",
        "화면 꺼짐·백그라운드 연속 재생 및 상단 알림바 제어 지원",
        "30초 부드러운 페이드아웃 수면 타이머 및 5가지 원터치 프리셋"
      ]
    },
    en: {
      name: "Sleep Rain",
      category: "Health & Sleep",
      desc: "Mix rain, nature sounds, and white noise freely to support deep sleep and relaxation.",
      features: [
        "Mix 12 soothing nature and pure noise sounds with individual sliders",
        "Continuous screen-off & background playback with notification controls",
        "Gentle 30-second fade-out sleep timer and 5 one-tap presets"
      ]
    }
  },
  {
    group: "life",
    icon: "assets/icons/prospeed.png",
    screenshot: {
      ko: "assets/screenshots/prospeed_ko.png",
      en: "assets/screenshots/prospeed_en.png"
    },
    packageId: "com.muhons.prospeed",
    privacyUrl: "privacy_policy_prospeed.html",
    ko: {
      name: "GPS 속도계",
      category: "도구 / 내비게이션",
      desc: "운전 중 한눈에 읽히는 초대형 디지털·아날로그·야간 앞유리 HUD GPS 속도계 앱입니다.",
      features: [
        "디지털·아날로그·야간 앞유리 반전 HUD 3가지 계기판 모드",
        "km/h · mph · knots 원터치 전환 및 세로·가로 자동 회전 최적화",
        "오경보를 줄인 과속 경고 및 기기 내 주행 거리·기록 자동 저장"
      ]
    },
    en: {
      name: "GPS Speedometer",
      category: "Tools & Navigation",
      desc: "High-visibility offline GPS speedometer with Digital, Analog, and Night Windshield HUD modes.",
      features: [
        "3 dashboard modes: Digital, Analog gauge, and mirror-flip Night HUD",
        "One-tap unit switch (km/h, mph, knots) & portrait/landscape support",
        "Accurate overspeed alert and local trip odometer auto-save"
      ]
    }
  },
  {
    group: "game",
    icon: "assets/icons/colorpour.png",
    screenshot: {
      ko: "assets/screenshots/colorpour_ko.png",
      en: "assets/screenshots/colorpour_en.png"
    },
    packageId: "com.muhons.colorpour",
    privacyUrl: "privacy_policy_colorpour.html",
    ko: {
      name: "컬러 푸어",
      category: "게임 / 퍼즐",
      desc: "같은 색깔의 물을 병에 맞춰 채우는 시원하고 중독성 있는 워터 소트 퍼즐 게임입니다.",
      features: [
        "한 손가락으로 즐기는 직관적인 원터치 플레이",
        "단계별로 점점 깊어지는 수많은 퍼즐 스테이지",
        "되돌리기·빈 병 추가 등 막힘없는 편의 기능"
      ]
    },
    en: {
      name: "Color Pour",
      category: "Games / Puzzle",
      desc: "A refreshing and addictive water sort puzzle game where you match colors into bottles.",
      features: [
        "Intuitive one-finger tap controls",
        "Hundreds of progressively challenging puzzle levels",
        "Helpful undo and extra bottle options when stuck"
      ]
    }
  },
  {
    group: "game",
    icon: "assets/icons/sudokugarden.png",
    screenshot: {
      ko: "assets/screenshots/sudokugarden_ko.png",
      en: "assets/screenshots/sudokugarden_en.png"
    },
    packageId: "com.muhons.sudokugarden",
    privacyUrl: "privacy_policy_sudokugarden.html",
    ko: {
      name: "스도쿠 가든",
      category: "게임 / 퍼즐",
      desc: "편안한 분위기 속에서 두뇌를 깨우는 깔끔한 스도쿠 퍼즐 게임입니다.",
      features: [
        "초급부터 전문가까지 다양한 난이도 제공",
        "메모 모드, 힌트, 실수 체크 등 편리한 플레이 기능",
        "눈이 편안한 다크 모드 및 깔끔한 디자인"
      ]
    },
    en: {
      name: "Sudoku Garden",
      category: "Games / Puzzle",
      desc: "A clean and relaxing Sudoku puzzle game to train your brain.",
      features: [
        "Multiple difficulty levels from beginner to expert",
        "Helpful notes mode, hints, and mistake checking",
        "Eye-friendly dark mode and clean interface"
      ]
    }
  },
  {
    group: "game",
    icon: "assets/icons/minesweeper.png",
    screenshot: {
      ko: "assets/screenshots/minesweeper_ko.png",
      en: "assets/screenshots/minesweeper_en.png"
    },
    packageId: "com.muhons.minesweeper",
    privacyUrl: "privacy_policy_minesweeper.html",
    ko: {
      name: "지뢰찾기",
      category: "게임 / 퍼즐",
      desc: "클래식한 지뢰찾기의 재미를 모바일에서 깔끔하고 쾌적하게 즐기는 퍼즐 게임입니다.",
      features: [
        "초급·중급·고급 등 다양한 난이도와 맵 크기 지원",
        "깃발 꽂기·열기 전환 및 확대/축소로 편리한 터치 조작",
        "최단 기록 저장 및 통계 확인 기능"
      ]
    },
    en: {
      name: "Minesweeper",
      category: "Games / Puzzle",
      desc: "Enjoy the classic Minesweeper puzzle experience with clean, modern mobile controls.",
      features: [
        "Multiple difficulty levels and board sizes",
        "Easy flag/dig toggle and smooth zoom controls",
        "Best time records and play statistics"
      ]
    }
  },
  {
    group: "game",
    icon: "assets/icons/woodblock.png",
    screenshot: {
      ko: "assets/screenshots/woodblock_ko.png",
      en: "assets/screenshots/woodblock_en.png"
    },
    packageId: "com.muhons.woodblock",
    privacyUrl: "privacy_policy_woodblock.html",
    ko: {
      name: "우드 블록",
      category: "게임 / 퍼즐",
      desc: "따뜻한 원목 감성으로 즐기는 클래식 9×9 우드 블록 퍼즐 게임입니다.",
      features: [
        "클래식 무한 모드 · 어드벤처 100스테이지 · 일일 챌린지 제공",
        "새로고침·3×3 폭탄 부스터 및 정교한 드래그 오프셋 조작",
        "허니 오크·월넛·에메랄드 3가지 원목 테마 및 오프라인 지원"
      ]
    },
    en: {
      name: "Wood Block",
      category: "Games / Puzzle",
      desc: "A warm handcrafted 9x9 wooden block puzzle game playable anytime offline.",
      features: [
        "Classic mode, 100 Adventure stages, and Daily Challenge calendar",
        "Smart drag offset with tactical Reroll & 3x3 Bomb boosters",
        "3 cozy woodcraft themes (Oak, Walnut, Emerald) & acoustic audio"
      ]
    }
  },
  {
    group: "life",
    icon: "assets/icons/glucocalendar.png",
    screenshot: {
      ko: "assets/screenshots/glucocalendar_ko.png",
      en: "assets/screenshots/glucocalendar_en.png"
    },
    packageId: "com.muhons.glucocalendar",
    privacyUrl: "privacy_policy_glucocalendar.html",
    ko: {
      name: "혈당 달력",
      category: "건강 / 피트니스",
      desc: "매일의 혈당 수치를 캘린더에 간편하게 기록하고 추이를 확인하는 앱입니다.",
      features: [
        "공복·식전·식후 혈당 간편 기록 및 캘린더 한눈에 보기",
        "기간별 혈당 변화 그래프 및 통계 확인",
        "블루투스 혈당계 연동 및 기기 내 안전한 데이터 보관"
      ]
    },
    en: {
      name: "GlucoCalendar",
      category: "Health & Fitness",
      desc: "Easily log your daily blood sugar levels on a calendar and track trends.",
      features: [
        "Quick fasting, pre-meal, and post-meal glucose logging",
        "Visual calendar overview and trend statistics",
        "Bluetooth glucometer support with safe local storage"
      ]
    }
  },
  {
    group: "tool",
    icon: "assets/icons/qrbarcode.png",
    screenshot: {
      ko: "assets/screenshots/qrbarcode_ko.png",
      en: "assets/screenshots/qrbarcode_en.png"
    },
    packageId: "com.muhons.qrbarcode",
    privacyUrl: "privacy_policy_qrbarcode.html",
    ko: {
      name: "QR · 바코드 스캔",
      category: "도구",
      desc: "앱을 열자마자 바로 인식하는 빠르고 안전한 QR 코드 · 바코드 스캐너 및 생성기입니다.",
      features: [
        "실행 즉시 카메라 자동 스캔 (1x·2x·3x 줌, 손전등, 갤러리 지원)",
        "연결 도메인 미리보기 및 .apk 설치 링크 2중 보안 경고",
        "간편 QR 코드 만들기 및 기기 내 안전한 기록·즐겨찾기 관리"
      ]
    },
    en: {
      name: "QR & Barcode Scanner",
      category: "Tools",
      desc: "A fast, clean QR code and barcode scanner & generator that works the moment you open it.",
      features: [
        "Instant camera scan on launch with 1x/2x/3x zoom, flash, and gallery support",
        "Target domain preview and double warning alerts for .apk installer links",
        "Easy QR generator with private on-device history and favorites"
      ]
    }
  },
  {
    group: "tool",
    icon: "assets/icons/easyshift.png",
    screenshot: {
      ko: "assets/screenshots/easyshift_ko.png",
      en: "assets/screenshots/easyshift_en.png"
    },
    packageId: "com.muhons.easyshift",
    privacyUrl: "privacy_policy_easyshift.html",
    ko: {
      name: "쉬운 교대근무",
      category: "생산성 / 일정",
      desc: "교대근무 패턴과 근무 일정을 캘린더에서 한눈에 확인하고 관리하는 앱입니다.",
      features: [
        "3조 2교대, 4조 3교대 등 다양한 근무 패턴 간편 설정",
        "근무 형태별 맞춤 알람 및 위젯/캘린더 확인",
        "커스텀 근무 유형 추가 및 일정 메모 지원"
      ]
    },
    en: {
      name: "Easy Shift",
      category: "Productivity",
      desc: "Manage and view your shift work patterns and schedules at a glance.",
      features: [
        "Easy setup for various shift rotation patterns",
        "Custom alarms per shift type and calendar overview",
        "Support for custom shift types and schedule notes"
      ]
    }
  },
  {
    group: "life",
    icon: "assets/icons/easypedometer.png",
    screenshot: {
      ko: "assets/screenshots/easypedometer_ko.png",
      en: "assets/screenshots/easypedometer_en.png"
    },
    packageId: "com.muhons.easypedometer",
    privacyUrl: "privacy_policy_easypedometer.html",
    ko: {
      name: "만보기",
      category: "건강 / 피트니스",
      desc: "매일의 걸음 수를 간편하게 측정하고 기록하는 만보기 앱입니다.",
      features: [
        "실시간 걸음 수 측정 및 일별 기록 확인",
        "배터리 소모를 최소화한 가벼운 백그라운드 동작",
        "목표 걸음 수 설정 및 달성 현황 표시"
      ]
    },
    en: {
      name: "Easy Pedometer",
      category: "Health & Fitness",
      desc: "A simple pedometer app to track and record your daily steps.",
      features: [
        "Real-time step counting and daily history",
        "Battery-friendly lightweight background tracking",
        "Daily step goal setting and progress view"
      ]
    }
  },
  {
    group: "life",
    icon: "assets/icons/ledscroll.png",
    screenshot: {
      ko: "assets/screenshots/ledscroll_ko.png",
      en: "assets/screenshots/ledscroll_en.png"
    },
    packageId: "com.muhons.ledscroll",
    privacyUrl: "privacy_policy_ledscroll.html",
    ko: {
      name: "전광판",
      category: "엔터테인먼트 / 도구",
      desc: "원하는 문구를 크게 띄워 보여주는 LED 전광판 앱입니다.",
      features: [
        "텍스트 크기, 색상, 배경색 자유 설정",
        "스크롤 속도 및 방향 조절 가능",
        "공연장, 응원, 안내 등 다양한 상황에서 활용"
      ]
    },
    en: {
      name: "LED Scroll",
      category: "Tools & Entertainment",
      desc: "Display custom scrolling LED text banners on your screen.",
      features: [
        "Customizable text size, text color, and background",
        "Adjustable scrolling speed and direction",
        "Great for concerts, cheering, and quick announcements"
      ]
    }
  },
  {
    group: "life",
    icon: "assets/icons/easyconverter.png",
    screenshot: {
      ko: "assets/screenshots/easyconverter_ko.png",
      en: "assets/screenshots/easyconverter_en.png"
    },
    packageId: "com.muhons.easyconverter",
    privacyUrl: "privacy_policy_easyconverter.html",
    ko: {
      name: "단위 변환",
      category: "유틸리티",
      desc: "길이, 무게, 온도 등 다양한 단위를 빠르고 쉽게 변환합니다.",
      features: [
        "길이, 무게, 넓이, 부피, 온도 등 핵심 단위 지원",
        "입력과 동시에 실시간 변환 결과 제공",
        "직관적이고 깔끔한 화면 구성"
      ]
    },
    en: {
      name: "Easy Converter",
      category: "Utilities",
      desc: "Convert length, weight, temperature, and everyday units quickly.",
      features: [
        "Supports length, weight, area, volume, temperature, and more",
        "Instant conversion results as you type",
        "Clean and intuitive interface"
      ]
    }
  },
  {
    group: "life",
    icon: "assets/icons/smartlight.png",
    screenshot: {
      ko: "assets/screenshots/smartlight_ko.png",
      en: "assets/screenshots/smartlight_en.png"
    },
    packageId: "com.muhons.easylight",
    privacyUrl: "privacy_policy_smartlight.html",
    ko: {
      name: "손전등",
      category: "도구",
      desc: "어두운 곳에서 즉시 켜고 끌 수 있는 가볍고 빠른 손전등입니다.",
      features: [
        "원터치 즉시 점등 및 소등",
        "화면 밝기 조명 및 SOS 점멸 모드 지원",
        "불필요한 권한 없는 심플한 구성"
      ]
    },
    en: {
      name: "Smart Light",
      category: "Tools",
      desc: "A fast, lightweight flashlight app for instant illumination.",
      features: [
        "One-tap instant on/off flashlight",
        "Screen light mode and SOS blinking support",
        "Simple design with minimal permissions"
      ]
    }
  },
  {
    group: "life",
    icon: "assets/icons/easymagnifier.png",
    screenshot: {
      ko: "assets/screenshots/easymagnifier_ko.png",
      en: "assets/screenshots/easymagnifier_en.png"
    },
    packageId: "com.muhons.easymagnifier",
    privacyUrl: "privacy_policy_easymagnifier.html",
    ko: {
      name: "돋보기",
      category: "도구",
      desc: "작은 글씨나 사물을 크게 확대해서 볼 수 있는 돋보기 앱입니다.",
      features: [
        "부드러운 배율 확대/축소 조절",
        "어두운 환경에서도 볼 수 있는 플래시 연동",
        "화면 정지(프리즈) 기능으로 편하게 읽기"
      ]
    },
    en: {
      name: "Easy Magnifier",
      category: "Tools",
      desc: "Zoom in easily to read small text and inspect fine details.",
      features: [
        "Smooth zoom in and zoom out control",
        "Built-in flashlight toggle for low-light reading",
        "Freeze frame option to inspect details comfortably"
      ]
    }
  },
  {
    group: "life",
    icon: "assets/icons/easycounter.png",
    screenshot: {
      ko: "assets/screenshots/easycounter_ko.png",
      en: "assets/screenshots/easycounter_en.png"
    },
    packageId: "com.muhons.easycounter",
    privacyUrl: "privacy_policy_easycounter.html",
    ko: {
      name: "카운터",
      category: "기타",
      desc: "터치 한 번으로 숫자를 세고 관리할 수 있는 간편 카운터입니다.",
      features: [
        "큰 버튼으로 실수 없이 증가/감소 카운팅",
        "초기화 및 여러 항목 카운트 관리",
        "운동 횟수, 인원 체크, 재고 파악 등에 유용"
      ]
    },
    en: {
      name: "Easy Counter",
      category: "Others",
      desc: "A simple tap counter to keep track of numbers effortlessly.",
      features: [
        "Large tap area for accurate increment/decrement",
        "Easy reset and multiple counter support",
        "Useful for workouts, headcounts, and inventory"
      ]
    }
  },
  {
    group: "life",
    icon: "assets/icons/easylevel.png",
    screenshot: {
      ko: "assets/screenshots/easylevel_ko.png",
      en: "assets/screenshots/easylevel_en.png"
    },
    packageId: "com.muhons.easylevel",
    privacyUrl: "privacy_policy_easylevel.html",
    ko: {
      name: "수평계",
      category: "기타",
      desc: "기울기와 수평을 직관적으로 확인할 수 있는 수평계 앱입니다.",
      features: [
        "가로·세로 수평 및 각도 실시간 표시",
        "직관적인 물방울(버블) UI",
        "가구 배치, 액자 걸기 등 생활 속 수평 측정"
      ]
    },
    en: {
      name: "Easy Level",
      category: "Others",
      desc: "An intuitive bubble level tool to check surface alignment and tilt.",
      features: [
        "Real-time horizontal and vertical angle display",
        "Intuitive bubble level indicator",
        "Handy for hanging frames and leveling furniture"
      ]
    }
  }
];

let currentLang = "ko";
let currentFilter = "all";

function getAppGroup(app) {
  if (app.group) return app.group;
  if (app.en && app.en.category && app.en.category.startsWith("Games")) return "game";
  return "life";
}

function updateFilterCounts() {
  const visible = APPS.filter((app) => !app.hidden);
  const toolCount = visible.filter((app) => getAppGroup(app) === "tool").length;
  const lifeCount = visible.filter((app) => getAppGroup(app) === "life").length;
  const gameCount = visible.filter((app) => getAppGroup(app) === "game").length;
  const allEl = document.getElementById("count-all");
  const toolEl = document.getElementById("count-tool");
  const lifeEl = document.getElementById("count-life");
  const gameEl = document.getElementById("count-game");
  if (allEl) allEl.textContent = String(visible.length);
  if (toolEl) toolEl.textContent = String(toolCount);
  if (lifeEl) lifeEl.textContent = String(lifeCount);
  if (gameEl) gameEl.textContent = String(gameCount);
}

function detectLanguage() {
  const saved = localStorage.getItem("muhons_lang");
  if (saved === "ko" || saved === "en") return saved;
  const langs = Array.isArray(navigator.languages) && navigator.languages.length
    ? navigator.languages
    : [navigator.language || navigator.userLanguage || "en"];
  return langs.some((l) => String(l).toLowerCase().startsWith("ko")) ? "ko" : "en";
}

function openModal(app) {
  const modal = document.getElementById("app-modal");
  const info = app[currentLang];
  const storeUrl = `https://play.google.com/store/apps/details?id=${app.packageId}`;

  document.getElementById("modal-icon").innerHTML = `<img src="${app.icon}" alt="${info.name}">`;
  document.getElementById("modal-title").textContent = info.name;
  document.getElementById("modal-category").textContent = info.category;
  document.getElementById("modal-desc").textContent = info.desc;
  document.getElementById("modal-store").href = storeUrl;
  document.getElementById("modal-privacy").href = app.privacyUrl;

  const featuresEl = document.getElementById("modal-features");
  featuresEl.innerHTML = info.features.map((f) => `<li>${f}</li>`).join("");

  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeModal() {
  const modal = document.getElementById("app-modal");
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

function renderApps(lang) {
  const grid = document.getElementById("app-grid");
  const t = I18N[lang];
  const filtered = APPS.filter((app) => {
    if (app.hidden) return false;
    if (currentFilter === "all") return true;
    return getAppGroup(app) === currentFilter;
  });
  grid.innerHTML = filtered.map((app) => {
    const info = app[lang];
    const storeUrl = `https://play.google.com/store/apps/details?id=${app.packageId}`;
    const shotUrl = typeof app.screenshot === "string" ? app.screenshot : app.screenshot[lang];
    const featuresHtml = info.features.map((f) => `<li>${f}</li>`).join("");
    const privacyHtml = app.privacyUrl
      ? `<a class="link-privacy" href="${app.privacyUrl}">${t.privacy_link}</a>`
      : "";
    return `
      <article class="app-card">
        <div class="app-main">
          <div>
            <div class="app-head">
              <div class="app-icon" aria-hidden="true"><img src="${app.icon}" alt="${info.name}" loading="lazy"></div>
              <div>
                <h3 class="app-title">${info.name}</h3>
                <span class="app-category">${info.category}</span>
              </div>
            </div>
            <p class="app-desc" style="margin-top: 16px;">${info.desc}</p>
            <ul class="app-features">${featuresHtml}</ul>
          </div>
          <div class="app-actions">
            <a class="btn-store" href="${storeUrl}" target="_blank" rel="noopener noreferrer">
              <span>▶</span>
              <span>${t.store_btn}</span>
            </a>
            ${privacyHtml}
          </div>
        </div>
        <div class="app-shot">
          <img src="${shotUrl}" alt="${info.name} screenshot" loading="lazy">
        </div>
      </article>
    `;
  }).join("");
}

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang;
  const t = I18N[lang];

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    if (t[key]) el.textContent = t[key];
  });

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-lang") === lang);
  });

  renderApps(lang);
}

document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();

  const initialLang = detectLanguage();
  updateFilterCounts();
  applyLanguage(initialLang);

  document.querySelectorAll(".lang-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selected = btn.getAttribute("data-lang");
      localStorage.setItem("muhons_lang", selected);
      applyLanguage(selected);
    });
  });

  document.querySelectorAll(".filter-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentFilter = btn.getAttribute("data-filter") || "all";
      document.querySelectorAll(".filter-btn").forEach((b) => {
        const isActive = b === btn;
        b.classList.toggle("active", isActive);
        b.setAttribute("aria-selected", isActive ? "true" : "false");
      });
      renderApps(currentLang);
    });
  });

  const modal = document.getElementById("app-modal");
  document.getElementById("modal-close").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("open")) closeModal();
  });
});
