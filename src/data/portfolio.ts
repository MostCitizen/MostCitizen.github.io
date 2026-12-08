export interface Skill {
  name: string;
  category: "Backend" | "Desktop / Client" | "Mobile" | "Database" | "DevOps" | "Others";
  level: number; // 1-5
}

export interface Project {
  title: string;
  description: string;
  thumbnail?: string;
  techStack: string[];
  githubUrl?: string;
  liveUrl?: string;
  playStoreUrl?: string;
  appStoreUrl?: string;
  period: string;
  longDescription?: string;
  keyAchievements?: string[];
  challenges?: string;
  role?: string;
  contribution?: string;
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  description: string[];
}

export const portfolioData = {
  name: "이호윤",
  title: "Software Engineer",
  email: "wjsghk1588@gmail.com",
  phone: "010-9426-6153",
  github: "https://github.com/MostCitizen",
  about:
    "의료 CRM/EMR 환경에서 C#/.NET 레거시 현대화와 성능 최적화를 주도해 왔습니다.\n최근에는 Flutter·Node.js 상용 앱('마이피티') 출시와 AI 운영 자동화로 영역을 넓히고 있습니다.",
  highlights: [
    { value: "3~5s → <1s", label: "초기 실행 80%+ 단축 (MMF)" },
    { value: "30%+", label: "주요 화면 로딩 단축 (EF N+1)" },
    { value: "iOS · Android", label: "마이피티 양대 마켓 출시" },
    { value: "2년 10개월", label: "의료 CRM/EMR · .NET 실무" },
  ],
  skills: [
    { name: "C#", category: "Backend", level: 5 },
    { name: ".NET / .NET Core (.NET 6)", category: "Backend", level: 5 },
    { name: "Entity Framework (EF6)", category: "Backend", level: 5 },
    { name: "Node.js (Express)", category: "Backend", level: 4 },
    { name: "TypeScript / JavaScript", category: "Backend", level: 4 },
    { name: "Python", category: "Backend", level: 3 },
    { name: "WPF (MVVM)", category: "Desktop / Client", level: 5 },
    { name: "WinForm", category: "Desktop / Client", level: 5 },
    { name: "DevExpress", category: "Desktop / Client", level: 4 },
    { name: "MMF / Shared Memory", category: "Desktop / Client", level: 4 },
    { name: "Flutter", category: "Mobile", level: 4 },
    { name: "Dart", category: "Mobile", level: 4 },
    { name: "MSSQL", category: "Database", level: 5 },
    { name: "MongoDB", category: "Database", level: 4 },
    { name: "dotTrace", category: "Others", level: 5 },
    { name: "ORM & Query Optimization", category: "Others", level: 5 },
    { name: "AWS S3", category: "Others", level: 4 },
    { name: "AI Auto-Patch PR / Multi-Agent", category: "Others", level: 4 },
    { name: "Git / GitHub", category: "Others", level: 4 },
    { name: "JIRA / Linear", category: "Others", level: 4 },
  ] as Skill[],
  experiences: [
    {
      company: "마이피티 (상용 앱 출시 · 운영)",
      role: "Flutter 클라이언트 리드 & Node.js 백엔드 개발",
      period: "2025.11 - Present",
      description: [
        "Flutter(Dart) 클라이언트 및 Node.js(Express)·TypeScript·MongoDB 백엔드 아키텍처 설계 및 양대 앱 마켓(App Store / Google Play) 정식 출시·운영",
        "Riverpod 기반 MVVM 클라이언트 구조 수립, Socket.io 실시간 채팅 및 백그라운드 JWT 자동 갱신·소켓 재연결 파이프라인 구현",
        "Android 14+ Foreground Service 및 raw PCM 파일 스트리밍 기반 백그라운드 무중단 녹음 최적화",
        "Crashlytics 웹훅 연동 AI 자동 패치 PR 파이프라인 및 멀티 에이전트 개발 워크플로우 구축으로 개발·운영 생산성 향상",
      ],
    },
    {
      company: "전능아이티 (개발2팀)",
      role: "소프트웨어 개발자 (프리랜서)",
      period: "2024.12 - 2025.02",
      description: [
        ".NET 6 및 WPF 아키텍처 마이그레이션 이후 실사용 환경의 엣지 케이스 예외 처리 및 시스템 안정성 고도화",
        "고객관리(CRM) 및 차트 프로그램 운영 중 발생하는 긴급 트러블슈팅·버그 패치 대응 및 CS 인입 요구사항 분석·개선",
      ],
    },
    {
      company: "전능아이티 (개발2팀)",
      role: "소프트웨어 개발자 (프리랜서)",
      period: "2024.06 - 2024.08",
      description: [
        "노후화된 .NET Framework 기반 시스템을 .NET 6 환경으로 단독 마이그레이션하고 구버전 외부 종속 DLL 호환성 전수 분석·교체 주도",
        "System.Data.SqlClient → Microsoft.Data.SqlClient DB Provider 전환 및 .NET 6·EF6 환경에 맞춘 LINQ 쿼리 호환성 리팩토링 완수",
      ],
    },
    {
      company: "전능아이티 (개발2팀)",
      role: "소프트웨어 개발자 (프리랜서)",
      period: "2024.01 - 2024.02",
      description: [
        "기존 WinForm 기반 메인 View를 WPF로 전환하고 UI/UX 디자인 전면 개편, MVVM 패턴 도입으로 UI-비즈니스 로직 결합도 분리",
        "통계·예약 화면 새로고침 로직 프로파일링 및 불필요한 중복 재조회 제거·데이터 로딩 쿼리 최적화",
      ],
    },
    {
      company: "전능아이티(주) (개발2팀)",
      role: "소프트웨어 개발자 (정규직)",
      period: "2021.06 - 2023.07",
      description: [
        "MMF(Memory Mapped File) 기반 Shared Memory 도입으로 이미지 관리 프로그램 초기 실행 속도 80% 이상 단축 (3~5초 → 1초 미만)",
        "JetBrains dotTrace 프로파일링(UI 스레드 블로킹 제거) 및 EF N+1 쿼리(Include/Select 프로젝션) 개선으로 통계·예약 화면 로딩 속도 30% 이상 단축",
        "계층형 아키텍처 도입, AWS S3 이미지 스토리지 연동 및 State 패턴 적용(S3/DB 클래스 분리, 예약 현황 다중 뷰 확장 구조 설계)",
        "고객관리 티켓 전산화 시스템 풀스택 설계(RDB 스키마·EF6 비즈니스 로직·카카오 알림톡/SMS API 연동), 신규 수납 통계·휴진·인센티브 기능 개발 및 레거시 리팩토링",
      ],
    },
  ] as Experience[],
  projects: [
    {
      title: "마이피티 - PT 예약·회원관리·AI 피드백",
      description:
        "Flutter·Node.js(Express)·MongoDB로 직접 설계해 양대 앱 마켓에 정식 출시·운영 중인 상용 앱입니다. raw PCM 무중단 백그라운드 녹음 최적화와 Crashlytics 웹훅 연동 AI 자동 패치 PR 파이프라인까지 구축했습니다.",
      techStack: ["Flutter", "Node.js", "TypeScript", "MongoDB", "Firebase", "AI Automation"],
      period: "2025.11 - Present",
      playStoreUrl: "https://play.google.com/store/apps/details?id=com.routn.mypt",
      appStoreUrl: "https://apps.apple.com/kr/app/id6760650802",
      role: "클라이언트 리드 (Flutter) & 백엔드 개발 (Node.js)",
      contribution: "클라이언트(Flutter) 설계·개발 주도, 백엔드 API 및 AI 운영 자동화 구축",
      longDescription:
        "1:1 PT 수업 이후 운동 기록이 휘발되고 트레이너의 피드백 작성 부하가 커지는 문제를 해결하기 위해 클라이언트와 백엔드를 직접 설계해 양대 앱 마켓에 정식 출시·운영 중인 플랫폼입니다.",
      keyAchievements: [
        "Google Play Store 및 Apple App Store 정식 출시 완료 및 지속적 운영·업데이트 수행",
        "Flutter + Riverpod 기반 MVVM 아키텍처 및 추상화 Repository 패턴 설계(환경변수 분기로 Real API / Mock Data 무변경 스위칭)",
        "Crashlytics 웹훅과 연동해 크래시 발생 시 자동으로 패치 PR을 생성하는 AI 파이프라인 및 멀티 에이전트 개발 워크플로우 구축",
        "Socket.io 기반 실시간 채팅(isTyping, 룸 Join/Leave)과 네트워크 단절 자동 재연결(Backoff) + 백그라운드 JWT 만료 자동 갱신 파이프라인 구현",
        "Node.js(Express)·TypeScript·MongoDB 백엔드에서 수업 예약, PT 패키지(이용권) 관리, 알림 및 Google Calendar 단방향 자동 동기화 API 개발",
        "Firebase Cloud Messaging(FCM) 푸시 알림 및 Firebase Crashlytics 모니터링 인프라 연동",
      ],
      challenges:
        "가장 큰 난관은 백그라운드 음성 녹음 안정성과 전화 수신 등 OS 오디오 인터럽트 대응이었습니다. Android 14+ 제약을 해결하기 위해 Foreground Service를 적용했고, 전화 수신 시 AudioSession 인터럽트 스트림을 감지해 Android는 일시 정지 후 자동 재개(Auto-Resume), iOS는 안전 저장 후 정지하도록 플랫폼별 분기 처리했습니다. 또한 메모리 오버헤드를 막기 위해 raw PCM 바이트 스트림으로 파일에 직접 기록(File Streaming)한 뒤, 종료 시 44바이트 WAV RIFF 헤더를 결합하고 AAC(.m4a) 32kbps로 압축·변환해 디바이스 리소스와 네트워크 대역폭을 최적화했습니다.",
    },
    {
      title: "이미지 관리 프로그램 실행 속도 개선 (MMF)",
      description:
        "자주 열고 닫는 의료 이미지 관리 프로그램의 초기 실행 시간을 3~5초에서 1초 미만(80% 이상 단축)으로 줄였습니다. MMF(Memory Mapped File) 기반 Shared Memory로 프로세스를 상주시키고 데이터만 갱신하는 구조로 전환했습니다.",
      techStack: ["C#", "MMF / Shared Memory", "IPC", "dotTrace"],
      period: "2021.06 - 2023.07",
      role: "소프트웨어 개발자",
      contribution: "원인 분석 및 구조 설계·구현 전담 (100%)",
      longDescription:
        "의료 현장에서 반복적으로 열고 닫는 이미지 관리 프로그램이 매 실행마다 3~5초씩 지연되어 업무 흐름이 끊기는 문제를 구조적으로 해결한 프로젝트입니다.",
      keyAchievements: [
        "초기 실행 지연을 구간별로 분해해 ORM DB 연결 지연(1~2초), UI 렌더링, 이미지 로드가 겹쳐 발생하는 근본 원인 파악",
        "MMF(Memory Mapped File) 기반 Shared Memory를 도입해 프로그램을 백그라운드 상주 상태로 유지하고, 호출 시 필요한 데이터만 갱신하는 구조로 전환",
        "반복적인 프로세스 초기화 비용을 제거해 초기 실행 시간을 3~5초에서 1초 미만으로 80% 이상 단축",
      ],
      challenges:
        "단순히 쿼리나 렌더링 하나를 튜닝하는 것만으로는 DB 연결과 UI 초기화가 매번 반복되는 구조적 비용을 없앨 수 없었습니다. '실행할 때마다 처음부터 초기화하는 구조' 자체를 문제로 재정의하고, 프로세스 상주 + Shared Memory(IPC) 데이터 갱신 방식으로 전환해 체감 속도를 근본적으로 해결했습니다.",
    },
    {
      title: "Framework Update (.NET 6 단독 마이그레이션)",
      description:
        "노후화된 .NET Framework 시스템을 .NET 6로 단독 마이그레이션했습니다. 구버전 외부 DLL 교체, Microsoft.Data.SqlClient 전환, EF6·LINQ 호환성 리팩토링까지 완수했습니다.",
      techStack: [".NET 6", "C#", "EF6", "Microsoft.Data.SqlClient", "Migration"],
      period: "2024.06 - 2024.08",
      role: "소프트웨어 개발자",
      contribution: "이관 작업 전담 (100%)",
      longDescription:
        "노후화된 기존 .NET Framework 기반 의료 CRM/차트 시스템을 .NET 6 환경으로 단독 마이그레이션하여 런타임과 라이브러리 환경을 현대화하고 유지보수성을 개선한 프로젝트입니다.",
      keyAchievements: [
        "구버전 외부 종속 DLL 패키지의 호환성을 전수 분석하고 대체 라이브러리 교체를 주도해 마이그레이션 완수",
        "DB Provider를 System.Data.SqlClient에서 최신 Microsoft.Data.SqlClient로 전환하고 커넥션·연동 이슈 해결",
        "런타임 차이로 이상 동작하는 LINQ 쿼리를 전수 분석해 .NET 6 및 EF6 환경에 맞게 리팩토링 및 예외 해결",
      ],
      challenges:
        "DB Provider 전환과 .NET 6 런타임 호환성 차이로 인해 기존에 정상 동작하던 일부 LINQ 쿼리가 의도와 다르게 실행되거나 런타임 예외를 발생시켰습니다. 이상 동작 구문을 전수 조사하고 실행 쿼리를 검증하며 .NET 6/EF6 호환 형태로 리팩토링해 운영 안정성을 확보했습니다.",
    },
    {
      title: "WinForm to WPF Modernization (MVVM)",
      description:
        "기존 WinForm 기반 메인 View를 WPF로 전환하며 UI/UX를 전면 개편했습니다. MVVM 패턴을 도입해 화면과 비즈니스 로직의 결합도를 분리하고 유지보수성을 높였습니다.",
      techStack: ["WPF", "MVVM", "XAML", "C#"],
      period: "2024.01 - 2024.02",
      role: "소프트웨어 개발자",
      contribution: "설계 및 개발 전담 (100%)",
      longDescription:
        "Windows Forms 기반으로 구축되어 UI와 비즈니스 로직이 강하게 결합되어 있던 메인 화면을 WPF 아키텍처로 전환하고 디자인을 전면 개편한 프로젝트입니다.",
      keyAchievements: [
        "기존 WinForm 메인 View를 WPF(XAML)로 전환함과 동시에 사용자 UI/UX 디자인 전면 개편",
        "MVVM 패턴을 적용해 UI와 비즈니스 로직 간 강한 의존성을 분리하고 코드 가독성·유지보수성 향상",
        "요구사항 추가로 느려진 통계·예약 화면의 새로고침 로직을 프로파일링해 불필요한 중복 재조회 제거 및 조회 속도 개선",
      ],
    },
    {
      title: "프로그램 속도 개선 (dotTrace · EF N+1 최적화)",
      description:
        "JetBrains dotTrace 프로파일링과 쿼리 로그 분석으로 UI 스레드 블로킹과 Entity Framework N+1 쿼리를 해결해 통계·예약 화면 로딩 속도를 30% 이상 단축했습니다.",
      techStack: ["dotTrace", "C#", "Entity Framework", "MSSQL", "Query Optimization"],
      period: "2021.06 - 2023.07",
      role: "소프트웨어 개발자",
      contribution: "병목 진단 및 최적화 전담 (100%)",
      longDescription:
        "사용자가 빈번히 조회하는 통계 및 예약 현황 화면의 지연을 프로파일러와 쿼리 로그 데이터 기반으로 추적해 개선한 성능 최적화 프로젝트입니다.",
      keyAchievements: [
        "JetBrains dotTrace 성능 프로파일러 분석으로 UI 스레드를 블로킹하는 동기 예약 조회 메서드를 색출 및 리팩토링",
        "Entity Framework 사용 시 빈번하던 N+1 쿼리 문제를 쿼리 로그 분석으로 파악하고 Include 및 Select 프로젝션을 적용해 로딩 속도 30% 이상 단축",
        "비효율적인 Subquery와 중복 재조회 로직을 정리해 실사용 환경의 화면 응답성 개선",
      ],
    },
    {
      title: "티켓 전산화 시스템 풀스택 설계 및 구축",
      description:
        "수작업 티켓 관리의 누락 오류를 없애기 위해 RDB 스키마 설계부터 C#/EF6 비즈니스 로직, 카카오 알림톡·SMS 외부 API 연동까지 전담 구축했습니다.",
      techStack: ["C#", "Entity Framework 6", "MSSQL", "카카오 알림톡/SMS API"],
      period: "2021.12 - 2022.02",
      role: "소프트웨어 개발자",
      contribution: "DB 설계 및 비즈니스 로직 전담 (100%)",
      longDescription:
        "고객관리 프로그램에서 이벤트 티켓을 수작업으로 관리하며 발생하던 불편함과 정보 누락 오류를 해결하기 위해 기획·디자인 초기 시안 단계부터 협업해 구축한 티켓 전산화 시스템입니다.",
      keyAchievements: [
        "기획·디자인팀과 초기 시안 단계부터 소통하며 개발 가능성 검토 및 UI/UX 개선 피드백 제공",
        "고객·티켓·Log·상태 등 RDB 테이블 스키마 설계 및 관계 정립",
        "C# 및 Entity Framework 6 기반 티켓 생성·예약·사용·구매·수정·환불 비즈니스 로직 전담 구현",
        "티켓 상태 변화(구매·사용·만료 예고 등)에 반응하는 카카오 알림톡 및 문자(SMS) 외부 API 연동",
        "기존 고객관리 기능과의 결합도를 낮춘 구조로 설계해 이후 기능 확장·유지보수성 확보",
      ],
    },
  ] as Project[],
};
