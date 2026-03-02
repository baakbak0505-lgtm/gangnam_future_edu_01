import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  ArrowUpRight, 
  ChevronRight, 
  Sparkles, 
  Rocket, 
  Globe, 
  Zap,
  ArrowRight,
  CheckCircle2,
  School,
  Trophy,
  Users,
  Award,
  Plus,
  LayoutGrid,
  Menu,
  X,
  Target,
  Lightbulb,
  MessageCircle,
  Flag,
  Calendar,
  Camera,
  Star
} from "lucide-react";

// --- 데이터 ---
const PROGRAMS = [
  {
    id: "01",
    title: "강남을 연결하는\n드론 크리에이터",
    type: "기본 과정",
    category: "컴퓨팅사고력",
    desc: "드론 조종과 프로그래밍을 통해 도시 인프라 개선과 사회적 문제 해결을 경험하는 창의 융합 학습",
    image: "https://goormkdx.notion.site/image/attachment%3A3b5ca380-9a59-4ec6-88b7-8fc5c0e24da9%3Aimage.png?table=block&id=317c0ff4-ce31-80a7-9493-ecc65281f29b&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=780&userId=&cache=v2",
    detailImages: [
      "https://goormkdx.notion.site/image/attachment%3A38cf467b-c331-4e7b-9230-f5a9d7653060%3Aimage.png?table=block&id=317c0ff4-ce31-801e-8b21-ced2007d82de&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1080&userId=&cache=v2",
      "https://goormkdx.notion.site/image/attachment%3Ab1c9f723-0b13-45c6-b5f3-7a4c5a129221%3Aimage.png?table=block&id=317c0ff4-ce31-805b-b452-ecfd04cd31d0&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1120&userId=&cache=v2"
    ],
    details: {
      target: "중등",
      total: "8회차(16차시)",
      size: "20명 ~ 30명",
      method: "이론 및 실습(60%) + 프로젝트(팀 활동 및 발표, 40%)",
      tools: "코딩 드론, 자체 PPT 및 개별 학습지"
    },
    content: {
      goal: "드론 조종과 프로그래밍을 통해 도시 인프라 개선과 사회적 문제 해결을 경험하는 창의 융합 학습을 목표로 한다.",
      motivation: "드론 실습 활동으로 자동 배송, 구조, 스마트도시 관리 등 미션을 수행한다. 드론 기술의 발전과 윤리적 문제를 논의하며 안전하고 효과적인 활용 방안을 모색한다.",
      activity: "코딩 드론을 활용해 조종 기술을 익히고 Python으로 자동 비행을 프로그래밍한다. 자동 배송/구조 드론 프로젝트를 설계하고 팀별로 구현한다. 드론 산업의 발전에 따른 윤리적 문제를 분석하고 해결 방안을 탐색한다.",
      selfDirected: "드론 조종과 프로그래밍을 실습하며 원리를 익히고 개선점을 보완한다. 문제 상황에서 드론의 안전하고 효과적으로 활용 방안을 탐색하고 제안한다.",
      outcome: "드론 조종과 프로그래밍을 익히며 논리적 사고력과 문제해결 능력을 키운다. 도시 인프라와 윤리를 탐구하며 드론의 실용적 활용 방안을 모색한다."
    },
    sessions: [
      { id: "1/2", title: "드론과 미래, 디지털 윤리" },
      { id: "3/4", title: "드론 조종과 기초 프로그래밍" },
      { id: "5/6", title: "코딩 활용한 자동 비행" },
      { id: "7/8", title: "자동 배송 드론 프로그래밍" },
      { id: "9/10", title: "드론, 구조 미션 수행" },
      { id: "11/12", title: "미래를 설계하는 드론 프로젝트" },
      { id: "13/14", title: "드론 프로젝트 구현" },
      { id: "15/16", title: "프로젝트 발표 및 드론 시연" }
    ]
  },
  {
    id: "02",
    title: "강남 테마특화 거리\nAI 창작하기",
    type: "기본 과정",
    category: "디지털문화소양",
    desc: "생성형 AI를 활용하여 자신이 상상한 세계를 표현하고 강남 테마특화 거리를 창의적으로 설계",
    image: "https://goormkdx.notion.site/image/attachment%3A4e76e5e2-1d1d-4e77-9ca8-64df64fc0bdc%3Aimage.png?table=block&id=317c0ff4-ce31-80da-939b-ecdb2bda24b3&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1080&userId=&cache=v2",
    detailImages: [
      "https://goormkdx.notion.site/image/attachment%3Ab37521c2-c20e-45ed-98cf-19ec340d95be%3Aimage.png?table=block&id=317c0ff4-ce31-807e-b15c-ef67ac40b70d&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=970&userId=&cache=v2",
      "https://goormkdx.notion.site/image/attachment%3A217d304c-1dbb-41cb-ac49-baf2e9f6620e%3Aimage.png?table=block&id=317c0ff4-ce31-8030-b499-c8152dae9c92&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1130&userId=&cache=v2"
    ],
    details: {
      target: "중등",
      total: "8회차(16차시)",
      size: "20명 ~ 30명",
      method: "이론 및 실습(60%) + 프로젝트(팀 활동 및 발표, 40%)",
      tools: "생성형 AI, 자체 PPT 및 개별 학습지"
    },
    content: {
      goal: "자신이 상상한 세계를 생성형 AI를 활용해서 표현할 수 있다. 자신이 창작한 세상에 대해 다른 사람에게 설명할 수 있다.",
      motivation: "생성형 AI를 활용해 창작한 이전 연도 선배들의 작품을 보여준다. 강남 테마특화 거리의 개념을 설명하고, 거리 창작자로 이입하게 한다.",
      activity: "세상의 다양한 테마특화 거리를 탐색하고 좋은 모델을 찾는다. 생성형 AI를 창작 도구별로 선정하고, 사용법을 익힌다. 프롬프트 수정을 통해 수정 보완한다.",
      selfDirected: "자신이 구현하고 싶은 창작품 아이디어를 구상하고 계획을 수립한다. 공간 구현과 관련된 자료를 스스로 탐색하고 수집한다.",
      outcome: "생성형 AI로 만든 강남 테마특화 거리 결과물 도출. 자신들이 창조한 창작물을 서로 공유한다."
    },
    sessions: [
      { id: "1/2", title: "AI 저작권과 디지털 에티켓" },
      { id: "3/4", title: "챗GPT와 짧은 글쓰기" },
      { id: "5/6", title: "AI로 단편소설 쓰기" },
      { id: "7/8", title: "AI로 이미지 만들기" },
      { id: "9/10", title: "글+그림으로 웹툰 만들기" },
      { id: "11/12", title: "AI로 영상 만들기" },
      { id: "13/14", title: "강남 테마특화 거리 구상" },
      { id: "15/16", title: "강남 테마특화 거리 창작" }
    ]
  },
  {
    id: "03",
    title: "수질 지킴이 AI IoT\n시스템 설계",
    type: "기본 과정",
    category: "인공지능소양",
    desc: "다양한 센서와 IoT 기술을 활용해 도시 환경을 감지하고 능동적으로 해결하는 결과물 제작",
    image: "https://goormkdx.notion.site/image/attachment%3A3f704b99-8991-4534-8cd0-2412578cbc55%3Aimage.png?table=block&id=317c0ff4-ce31-80f9-8b18-fde112a7f898&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=920&userId=&cache=v2",
    detailImages: [
      "https://goormkdx.notion.site/image/attachment%3Ac06b24e0-eb6b-469e-b26b-13660f6dbea5%3Aimage.png?table=block&id=317c0ff4-ce31-80e2-ad32-cbaeaa00bef5&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1060&userId=&cache=v2",
      "https://goormkdx.notion.site/image/attachment%3A02ea0d13-f851-4a4a-85e8-2155ba261976%3Aimage.png?table=block&id=317c0ff4-ce31-8042-bfa9-cd112594cadb&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=840&userId=&cache=v2"
    ],
    details: {
      target: "중등",
      total: "8회차(16차시)",
      size: "20명 ~ 30명",
      method: "이론 및 실습(60%) + 프로젝트(팀 활동 및 발표, 40%)",
      tools: "마이크로비트, IoT키트, 자체 PPT 및 개별 학습지"
    },
    content: {
      goal: "다양한 센서와 이를 통제하는 센서보드를 활용해 IoT 환경을 구축하고, 다양한 도시환경을 감지하고 능동적으로 해결하는 결과물을 만들 수 있다.",
      motivation: "학생 스스로 디지털 기기 활용과 정도를 파악해 상태를 점검해 본다. 실생활에서 발견한 사물인터넷(IoT)에 대한 내용을 퀴즈로 확인해 본다.",
      activity: "마이크로비트의 센서를 활용해 프로그래밍하고 결과를 확인해본다. 마이크로비트와 IoT 센서 키트를 활용한 사물인터넷 상호 연결을 실험한다. 쾌적한 도시환경 구축을 위한 IoT 시스템을 협업을 통해 구축해본다.",
      selfDirected: "주어진 문제에 대한 원리를 이해하고 테스트를 통해 결과를 찾아본다. 오류가 난 동작에 대해 원인을 알아보고, 해결책을 제시해 본다.",
      outcome: "내가 생각하는 강남에 필요한 사물인터넷(IoT)를 구현해보고, 설명해 본다. 친구들과 협업과 소통을 통해 팀만의 강남 도시를 구축해본다."
    },
    sessions: [
      { id: "1/2", title: "사물인터넷 감시와 정보 윤리" },
      { id: "3/4", title: "디지털 기술과 프로그래밍" },
      { id: "5/6", title: "환경 센서의 이해, 데이터값의 이해" },
      { id: "7/8", title: "환경센서 + 이미지 AI 마이크로비트 프로그래밍" },
      { id: "9/10", title: "수질 데이터 수집 및 IoT 활용 전송" },
      { id: "11/12", title: "수질 지킴이 활동의 이해" },
      { id: "13/14", title: "수질 지킴이 AI IoT 시스템 기획" },
      { id: "15/16", title: "수질 지킴이 AI IoT 시스템 구현" }
    ]
  },
  {
    id: "04",
    title: "교통체증 제로,\n자율주행자동차",
    type: "팀 프로젝트 과정",
    category: "컴퓨팅사고력",
    desc: "자율주행차의 원리와 구조를 이해하고 효율적이고 안전한 운행을 위한 지능형 자동차 완성",
    image: "https://goormkdx.notion.site/image/attachment%3Ab93ed87a-8d91-4254-bf7c-1d7d589bb2d2%3Aimage.png?table=block&id=317c0ff4-ce31-80ab-b734-ed29fd068b50&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=920&userId=&cache=v2",
    detailImages: [
      "https://goormkdx.notion.site/image/attachment%3A5e7c2158-56bc-4197-ae02-0d9980bc4100%3Aimage.png?table=block&id=317c0ff4-ce31-80f9-8525-e554ac7e02dd&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1120&userId=&cache=v2",
      "https://goormkdx.notion.site/image/attachment%3A9f852be2-4f62-49fd-881a-23eacc2edcb5%3Aimage.png?table=block&id=317c0ff4-ce31-8097-af39-f2c797768568&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=980&userId=&cache=v2"
    ],
    details: {
      target: "중등",
      total: "8회차(16차시)",
      size: "20명 ~ 30명",
      method: "이론 및 실습(80%) + 프로젝트(팀 활동 및 발표, 20%)",
      tools: "알티노라이트, 자체 PPT 및 개별 학습지"
    },
    content: {
      goal: "자율주행차의 원리와 구조를 이해하고 효율적이고 안전한 운행을 위한 다양한 시도를 통해 에너지를 절감하는 자동차를 완성한다.",
      motivation: "학생 스스로 디지털 기기 활용과 정도를 파악해 상태를 점검해 본다. 자동차의 발전단계를 알고 어떤 에너지를 활용하면 효율적일지 발표해 본다.",
      activity: "알티노라이트의 센서를 활용해 프로그래밍하고 결과를 확인해본다. 자율주행을 위해 어떤 센서값을 설정해야하는지 확인하고 프로그램한다. 장애물, 조도의 상황에 따라 즉각 반응하는 자율주행자동차를 완성한다.",
      selfDirected: "주어진 문제에 대한 원리를 이해하고 테스트를 통해 결과를 찾아본다. 여러 상황에 대한 대응책을 알아보고, 해결책을 제시해 본다.",
      outcome: "자율주행자동차의 편리성과 개선점에 대해 알아본다. 친구들과 협업과 소통을 통해 팀만의 자율주행자동차를 완성해 본다."
    },
    sessions: [
      { id: "1/2", title: "자율주행 디지털 윤리" },
      { id: "3/4", title: "안전한 자율주행자동차" },
      { id: "5/6", title: "원리 이해 자율주행자동차" },
      { id: "7/8", title: "자율주행자동차 조향과 구동" },
      { id: "9/10", title: "위험을 알리는 자율주행자동차" },
      { id: "11/12", title: "디지털아트 자율주행자동차" },
      { id: "13/14", title: "물체를 회피하는 자율주행자동차" },
      { id: "15/16", title: "어디서든 달리는 자율주행자동차" }
    ]
  },
  {
    id: "05",
    title: "고밀복합거점\n운송 시스템",
    type: "팀 프로젝트 과정",
    category: "디지털문화소양",
    desc: "이미지 데이터를 머신러닝하여 직접 만든 AI 모델을 활용해 다양한 문제 상황을 해결하는 로봇 구현",
    image: "https://goormkdx.notion.site/image/attachment%3A80591759-40f6-4b6d-bdd8-cfdbab6301ef%3Aimage.png?table=block&id=317c0ff4-ce31-8025-9b21-ddd8d942f225&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=840&userId=&cache=v2",
    detailImages: [
      "https://goormkdx.notion.site/image/attachment%3A88cc55e6-34d6-4a20-b540-4f845fee5b5c%3Aimage.png?table=block&id=317c0ff4-ce31-805d-9cb6-d4c81f1e5866&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1180&userId=&cache=v2",
      "https://goormkdx.notion.site/image/attachment%3Ad5f94377-69f0-4aee-9fdd-0554e56f8697%3Aimage.png?table=block&id=317c0ff4-ce31-809c-8dc9-ea8534b61542&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1030&userId=&cache=v2"
    ],
    details: {
      target: "중등",
      total: "8회차(16차시)",
      size: "20명 ~ 30명",
      method: "이론 및 실습(60%) + 프로젝트(팀 활동 및 발표, 40%)",
      tools: "핑퐁로봇, AI 카메라, 자체 PPT 및 개별 학습지"
    },
    content: {
      goal: "이미지 데이터를 머신러닝해서 직접 만든 AI모델을 활용해 다양한 문제 상황을 해결할 수 있는 프로그램과 로봇을 구현할 수 있다.",
      motivation: "점검표로 학생 스스로 디지털 기기 활용과 정도를 파악해 상태를 점검한다. 인공지능이 수집하는 데이터가 실생활에 직접 연관됨을 이해시킨다.",
      activity: "핑퐁로봇의 센서를 활용해 프로그래밍하고 결과를 확인해 본다. 핑퐁로봇과 AI모듈카메라를 활용해 데이터를 인식하는 로봇을 만들어 본다. 정확한 데이터 사용을 통해 안전한 생활 환경을 구축해 본다.",
      selfDirected: "주어진 문제에 대한 원리를 이해하고 테스트를 통해 결과를 찾아본다. 오류가 난 동작에 대해 원인을 알아보고, 해결책을 제시해 본다.",
      outcome: "우리 주변에 안전이 필요한 곳에 대해 생각해보고 문제점을 해결해 본다. 친구들과 협업과 소통을 통해 팀만의 안전한 생활환경을 구축해 본다."
    },
    sessions: [
      { id: "1/2", title: "인공지능 디지털 윤리" },
      { id: "3/4", title: "(핑퐁 1개) HW, SW 기본 원리" },
      { id: "5/6", title: "(핑퐁 2개) 오토카 만들기" },
      { id: "7/8", title: "(핑퐁 3개) 로봇 팔 만들기" },
      { id: "9/10", title: "이미지 머신러닝 활용 로봇팔" },
      { id: "11/12", title: "불량택배 판별기" },
      { id: "13/14", title: "고밀복합거점 운송 시스템 기획하기" },
      { id: "15/16", title: "고밀복합거점 운송 시스템 구현하기" }
    ]
  },
  {
    id: "06",
    title: "데이터 기반,\n청정 강남 운영 시스템 설계",
    type: "팀 프로젝트 과정",
    category: "인공지능소양",
    desc: "강남 공공 데이터를 활용하고 바이브 코딩을 통해 시민을 위한 유용한 서비스를 기획 및 개발",
    image: "https://goormkdx.notion.site/image/attachment%3A5e8fdd65-3ee0-4a27-b0aa-5bacf1a0611a%3Aimage.png?table=block&id=317c0ff4-ce31-80b1-818b-dc9ec67a5032&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1420&userId=&cache=v2",
    detailImages: [
      "https://goormkdx.notion.site/image/attachment%3Ac7021995-44ea-41e4-bc16-3ad982f52414%3Aimage.png?table=block&id=317c0ff4-ce31-80a5-a386-ecac908073b9&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1310&userId=&cache=v2"
    ],
    details: {
      target: "중등",
      total: "8회차(16차시)",
      size: "20명 ~ 30명",
      method: "이론 및 실습(60%) + 프로젝트(팀 활동 및 발표, 40%)",
      tools: "바이브코딩(Arkain), 자체 PPT 및 개별 학습지"
    },
    content: {
      goal: "강남 공공 데이터를 활용하고, 바이브 코딩을 통해 강남 시민 대상으로 환경, 교통, 주거 등과 관련한 유용한 서비스를 기획, 개발할 수 있다.",
      motivation: "학생 스스로 자기가 활용할 데이터를 결정한다. 디지털 기술을 활용한 사례를 알아보고 내가 쓴 기술을 친구들과 공유한다.",
      activity: "바이브 코딩을 활용해 프로그래밍하고 결과를 확인해본다. 공공데이터 학습을 통해 어떻게 결과값을 출력할지 논의한다. 데이터를 활용해 동작하는 웹/앱 서비스를 개발한다.",
      selfDirected: "주어진 문제에 대한 원리를 이해하고 테스트를 통해 결과를 찾아본다. 여러 상황에 대한 대응책을 알아보고, 해결책을 제시해 본다.",
      outcome: "바이브 코딩을 특장점/단점에 대해 토론할 수 있다. 데이터를 수집하고 활용할 방법에 대해 토론할 수 있다."
    },
    sessions: [
      { id: "1/2", title: "공공데이터의 활용 윤리" },
      { id: "3/4", title: "데이터강남플랫폼의 이용" },
      { id: "5/6", title: "유용한 데이터 추출하기" },
      { id: "7/8", title: "바이브 코딩 시작하기" },
      { id: "9/10", title: "바이브 코딩과 데이터" },
      { id: "11/12", title: "이미지 시각화의 원리" },
      { id: "13/14", title: "청정 강남 운영 시스템 기획하기" },
      { id: "15/16", title: "청정 강남 운영 시스템 구현 및 피드백" }
    ]
  }
];

const VISIONS = [
  {
    title: "창의 융합",
    desc: "기술과 예술, 인문학을 넘나드는 유연한 사고",
    icon: <Sparkles className="w-8 h-8" />,
    color: "text-brand-yellow",
    bg: "bg-brand-yellow/10"
  },
  {
    title: "문제 해결",
    desc: "우리 주변의 문제를 디지털 기술로 해결하는 능력",
    icon: <Target className="w-8 h-8" />,
    color: "text-brand-orange",
    bg: "bg-brand-orange/10"
  },
  {
    title: "협력 & 소통",
    desc: "팀 프로젝트를 통한 공동체 의식과 리더십 함양",
    icon: <Users className="w-8 h-8" />,
    color: "text-brand-blue",
    bg: "bg-brand-blue/10"
  },
  {
    title: "디지털 역량",
    desc: "미래 사회의 필수 언어인 코딩과 AI 활용 능력",
    icon: <Zap className="w-8 h-8" />,
    color: "text-brand-mint",
    bg: "bg-brand-mint/10"
  }
];

const EVENTS = [
  {
    title: "미래 인재 경진대회",
    date: "2025. 11. 예정",
    desc: "한 학기 동안 배운 기술을 바탕으로 자신만의 프로젝트를 뽐내는 축제의 장",
    tag: "경진대회"
  },
  {
    title: "디지털 페스티벌",
    date: "2025. 12. 예정",
    desc: "학생, 학부모, 교사가 함께 즐기는 미래 기술 체험 및 전시회",
    tag: "페스티벌"
  }
];

// --- 컴포넌트 ---

const Navbar = () => {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-slate-100 shadow-sm">
      <div className="container-custom h-20 flex items-center justify-between">
        <div className="flex items-center gap-3 md:gap-5">
          <img 
            src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv9gllvVgzy8HHGsFopA5tK3Awk0hhJv5POA&s" 
            alt="강남구" 
            className="h-7 md:h-8 object-contain" 
            referrerPolicy="no-referrer" 
          />
          <div className="w-px h-4 bg-slate-200" />
          <img 
            src="https://statics.goorm.io/logo/goorm.svg" 
            alt="구름" 
            className="h-5 md:h-6 object-contain" 
            referrerPolicy="no-referrer" 
          />
          <div className="w-px h-4 bg-slate-200" />
          <img 
            src="https://cdn.irobotnews.com/news/photo/202409/36020_76106_214.jpg" 
            alt="에이럭스" 
            className="h-7 md:h-8 object-contain" 
            referrerPolicy="no-referrer" 
          />
        </div>
        
        <div className="hidden md:flex items-center gap-8">
          {[
            { label: "사업 소개", id: "overview" },
            { label: "교육 과정", id: "curriculum" },
            { label: "비전", id: "vision" },
            { label: "행사 안내", id: "events" }
          ].map((item) => (
            <a key={item.id} href={`#${item.id}`} className="text-[15px] font-bold text-slate-700 hover:text-brand-blue transition-colors">
              {item.label}
            </a>
          ))}
          <div className="h-4 w-[1px] bg-slate-200 mx-2" />
          <button className="text-slate-400 hover:text-brand-dark transition-colors">
            <Star className="w-5 h-5" />
          </button>
        </div>

        <button className="md:hidden p-2 text-slate-900" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* 모바일 메뉴 */}
      {isOpen && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="md:hidden bg-white border-t border-slate-100 p-6 flex flex-col gap-6"
        >
          {["사업 소개", "비전", "교육 과정", "행사 안내"].map((item) => (
            <a key={item} href="#" className="font-bold text-lg text-slate-900" onClick={() => setIsOpen(false)}>
              {item}
            </a>
          ))}
          <button className="btn-vibrant-primary w-full">신청하기</button>
        </motion.div>
      )}
    </nav>
  );
};

const Hero = () => {
  const [currentImage, setCurrentImage] = React.useState(0);
  const images = [
    "https://goormkdx.notion.site/image/attachment%3A9d86badb-678d-44a5-b08d-e8b73e04e740%3Aimage.png?table=block&id=316c0ff4-ce31-807f-98a3-dd430ea4a140&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=590&userId=&cache=v2",
    "https://goormkdx.notion.site/image/attachment%3A1a907765-4b6b-4d7d-8dca-ce8581cc4fda%3Aimage.png?table=block&id=316c0ff4-ce31-8071-aed3-fc7364c3165f&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1420&userId=&cache=v2",
    "https://goormkdx.notion.site/image/attachment%3Aa7a2dd3e-406c-41d3-a38f-3600c22abe32%3Aimage.png?table=block&id=316c0ff4-ce31-80eb-8e36-c26130d965a3&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=970&userId=&cache=v2"
  ];

  React.useEffect(() => {
    const timer = setInterval(() => {
      setCurrentImage((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section id="overview" className="pt-32 pb-12 bg-white">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Main Large Card */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 relative aspect-[16/9] lg:aspect-auto lg:h-[540px] rounded-[2rem] overflow-hidden group cursor-pointer bg-black"
          >
            <AnimatePresence initial={false}>
              <motion.img 
                key={currentImage}
                src={images[currentImage]} 
                alt="Main Hero" 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.2, ease: "easeInOut" }}
                className="absolute inset-0 w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
            </AnimatePresence>
            <div className="absolute inset-0 bg-black/20" />
            <div className="absolute bottom-12 left-12 right-12">
              <h1 className="text-3xl md:text-5xl font-black text-white leading-tight mb-4">
                강남의 미래를 이끌<br />
                디지털 인재 양성 프로젝트
              </h1>
              <p className="text-lg text-white/80 font-medium">
                2026 강남, 미래를 준비하는 교육의 기준
              </p>
            </div>
          </motion.div>

        {/* Side Illustrative Card */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="relative rounded-[2rem] h-[400px] lg:h-auto overflow-hidden group cursor-pointer"
        >
          <img 
            src="https://goormkdx.notion.site/image/attachment%3A2a3a1ecd-7b50-4436-8bd5-b3a7bf5547b0%3Aimage.png?table=block&id=316c0ff4-ce31-80c6-967f-dd4ff57d403e&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1420&userId=&cache=v2" 
            alt="Future Skills" 
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            referrerPolicy="no-referrer"
          />
        </motion.div>
      </div>

      {/* Info Banner Section */}
      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="bg-blue-50 rounded-[2rem] p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-blue-100"
      >
        <div>
          <h3 className="text-2xl font-black text-blue-900 mb-4">2026 강남 미래인재 양성 과정 접수</h3>
          <p className="text-blue-700 font-bold mb-2">
            강남의 미래를 여는 디지털 교육, 지금 바로 신청하고 함께 성장하세요.
          </p>
        </div>
        <button className="bg-blue-600 text-white px-12 py-5 rounded-2xl font-black text-lg hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/10 whitespace-nowrap">
          신청하기
        </button>
      </motion.div>
    </div>
  </section>
  );
};

const Vision = () => {
  return (
    <section id="vision" className="pt-3 pb-32 md:pt-5 md:pb-48 bg-white relative overflow-hidden">
      {/* Background Accents */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-20 w-[600px] h-[600px] bg-brand-blue/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-1/4 -right-20 w-[600px] h-[600px] bg-brand-orange/5 rounded-full blur-[120px]" />
      </div>

      <div className="container-custom relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-4xl mx-auto mb-8 md:mb-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-brand-blue font-black text-sm tracking-[0.3em] uppercase mb-6"
          >
            Our Mission & Vision
          </motion.div>
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-black text-brand-dark leading-[1.1] tracking-tighter"
          >
            우리가 꿈꾸는 <br />
            <span className="text-brand-blue">디지털 미래의 강남</span>
          </motion.h2>
        </div>

        {/* Narrative Flow */}
        <div className="max-w-7xl mx-auto space-y-14 md:space-y-20">
          {/* 1. Gangnam's Plan */}
          <div className="flex flex-col gap-12 md:gap-16">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-center max-w-4xl mx-auto"
            >
              <p className="text-lg md:text-2xl text-slate-600 font-bold leading-relaxed">
                강남구는 스마트도시 종합계획을 기반으로 미래 도시 경쟁력 강화를 추진하고 있습니다. 
                단순한 물리적 인프라 확충을 넘어, 인공지능(AI)과 빅데이터 등 디지털 기술을 행정과 도시 운영에 접목하여 
                교통·안전·복지 분야의 서비스 고도화를 진행하고 있습니다. 
                이를 통해 구민의 생활 편의를 높이고, 기술 기반의 지속가능한 도시 환경 조성을 목표로 합니다.
              </p>
            </motion.div>
            
            <motion.div 
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="w-full rounded-[3.5rem] overflow-hidden shadow-[0_40px_100px_rgba(0,0,0,0.15)] border border-slate-100 bg-slate-50 relative group"
            >
              <img 
                src="https://goormkdx.notion.site/image/attachment%3A418fc332-55ee-4ccb-a7c5-012c8b553462%3Aimage.png?table=block&id=317c0ff4-ce31-80b8-9d1c-d164626b2e78&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1420&userId=&cache=v2" 
                alt="Gangnam Future Plan" 
                className="w-full h-auto object-cover transition-transform duration-700 group-hover:scale-[1.02]" 
                referrerPolicy="no-referrer" 
              />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-24 md:mt-32">
              {[
                "https://goormkdx.notion.site/image/attachment%3A1a907765-4b6b-4d7d-8dca-ce8581cc4fda%3Aimage.png?table=block&id=316c0ff4-ce31-8071-aed3-fc7364c3165f&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1420&userId=&cache=v2",
                "https://goormkdx.notion.site/image/attachment%3Ad2ec9efa-1ca8-4f4f-9574-742df1226649%3Aimage.png?table=block&id=317c0ff4-ce31-8088-97ff-e60debe2330d&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=780&userId=&cache=v2",
                "https://goormkdx.notion.site/image/attachment%3A02ccf229-3652-40af-90ff-30b32e360323%3Aimage.png?table=block&id=317c0ff4-ce31-8017-a424-ffb0483c3661&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1260&userId=&cache=v2"
              ].map((img, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-[2.5rem] overflow-hidden shadow-lg aspect-[4/3]"
                >
                  <img src={img} alt="vision" className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </motion.div>
              ))}
            </div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="max-w-4xl mx-auto mt-4 md:mt-6 text-center"
            >
              <h3 className="text-3xl md:text-5xl font-black text-brand-dark leading-tight mb-8">
                우리는 <span className="text-brand-blue">강남의 미래를 그릴 인재</span>를 양성합니다.
              </h3>
              <p className="text-lg md:text-xl text-slate-600 font-bold leading-relaxed">
                단순한 기술 교육을 넘어, 학생들이 도시의 문제를 스스로 발견하고 <br className="hidden md:block" />
                디지털 기술로 해결책을 제시하며 내일의 강남을 직접 디자인하는 <br className="hidden md:block" />
                가장 실천적인 교육의 장을 만들어갑니다.
              </p>
            </motion.div>
          </div>

          {/* 3. Closing Message */}
          <motion.div 
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center pt-20 border-t border-slate-100"
          >
            <h4 className="text-4xl md:text-5xl font-black text-brand-dark mb-16 leading-tight">
              미래를 그리는 <span className="text-brand-blue">강남</span>,<br/>
              구름과 에이럭스가 <span className="text-brand-blue">함께합니다.</span>
            </h4>
            <div className="flex flex-wrap justify-center items-center gap-16 md:gap-24 opacity-60 grayscale hover:grayscale-0 transition-all duration-700">
              <img 
                src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTv9gllvVgzy8HHGsFopA5tK3Awk0hhJv5POA&s" 
                alt="강남구" 
                className="h-12 md:h-16 object-contain" 
                referrerPolicy="no-referrer" 
              />
              <img 
                src="https://statics.goorm.io/logo/goorm.svg" 
                alt="구름" 
                className="h-10 md:h-12 object-contain" 
                referrerPolicy="no-referrer" 
              />
              <img 
                src="https://cdn.irobotnews.com/news/photo/202409/36020_76106_214.jpg" 
                alt="에이럭스" 
                className="h-12 md:h-16 object-contain" 
                referrerPolicy="no-referrer" 
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

const Curriculum = () => {
  const [selectedProgram, setSelectedProgram] = React.useState<typeof PROGRAMS[0] | null>(null);

  return (
    <section id="curriculum" className="pt-20 pb-16 md:pt-28 md:pb-24 bg-white">
      <div className="container-custom">
        <div className="mb-20">
          <h2 className="text-3xl md:text-4xl font-black text-brand-dark">전체 교육 프로그램</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {PROGRAMS.map((p, i) => (
            <motion.div 
              key={p.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.8, 
                delay: i % 3 * 0.1,
                ease: [0.21, 0.47, 0.32, 0.98]
              }}
              whileHover={{ y: -10 }}
              onClick={() => setSelectedProgram(p)}
              className="group cursor-pointer bg-white rounded-[2.5rem] p-4 border border-slate-100 shadow-[0_10px_40px_rgba(0,0,0,0.02)] hover:shadow-[0_20px_60px_rgba(0,0,0,0.06)] transition-all duration-500"
            >
              {/* Card Top: Gradient + Visual */}
              <div className="relative aspect-[16/10] rounded-[2rem] overflow-hidden mb-6 bg-slate-100 flex items-center justify-center">
                <div className={`absolute top-6 left-6 text-white text-[11px] font-black px-3 py-1.5 rounded-lg z-10 shadow-lg ${
                  p.type === "기본 과정" ? "bg-brand-blue" : "bg-brand-orange"
                }`}>
                  {p.type}
                </div>
                <img 
                  src={p.image} 
                  alt={p.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/5 transition-colors duration-500" />
              </div>

              {/* Card Bottom: Content */}
              <div className="px-4 pb-4">
                <div className="text-xs font-black text-brand-blue mb-2 tracking-widest uppercase">{p.category}</div>
                <h3 className="text-2xl font-black text-brand-dark mb-3 group-hover:text-brand-blue transition-colors leading-tight whitespace-pre-line">
                  {p.title}
                </h3>
                <p className="text-slate-500 text-sm font-bold line-clamp-2 mb-6 leading-relaxed">
                  {p.desc}
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2 text-brand-blue text-sm font-black">
                    상세보기 <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-300 group-hover:bg-brand-blue/10 group-hover:text-brand-blue transition-colors">
                    <Plus className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Modal for Details */}
      {selectedProgram && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8">
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            onClick={() => setSelectedProgram(null)}
            className="absolute inset-0 bg-brand-dark/60 backdrop-blur-sm"
          />
          <motion.div 
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            className="relative w-full max-w-6xl bg-white rounded-[2.5rem] shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
          >
            {/* Modal Header */}
            <div className="p-8 md:p-10 border-b border-slate-100 flex justify-between items-start shrink-0 bg-white z-10">
              <div>
                <div className="flex items-center gap-3 mb-4">
                  <span className={`px-4 py-1.5 rounded-full text-xs font-black text-white ${
                    selectedProgram.type === "기본 과정" ? "bg-brand-blue" : "bg-brand-orange"
                  }`}>
                    {selectedProgram.type}
                  </span>
                  <span className="text-slate-400 text-xs font-black tracking-widest uppercase">{selectedProgram.category}</span>
                </div>
                <h3 className="text-3xl md:text-4xl font-black text-brand-dark whitespace-pre-line">{selectedProgram.title}</h3>
              </div>
              <button 
                onClick={() => setSelectedProgram(null)}
                className="p-3 bg-slate-100 rounded-2xl text-slate-400 hover:text-brand-dark transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="flex-1 overflow-y-auto p-8 md:p-10">
              <div className="grid lg:grid-cols-2 gap-12">
                {/* Left: Program Info */}
                <div className="space-y-10">
                  <section>
                    <h4 className="text-xl font-black text-brand-dark mb-6 flex items-center gap-3">
                      <div className="w-2 h-8 bg-brand-blue rounded-full" /> 프로그램 기본 정보
                    </h4>
                    <div className="grid grid-cols-2 gap-4 mb-4">
                      <div className="bg-slate-50 p-5 rounded-2xl">
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">교육 대상</div>
                        <div className="text-base font-black text-brand-dark">{selectedProgram.details.target}</div>
                      </div>
                      <div className="bg-slate-50 p-5 rounded-2xl">
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">총 차시</div>
                        <div className="text-base font-black text-brand-dark">{selectedProgram.details.total}</div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="bg-slate-50 p-5 rounded-2xl">
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">수업 형태</div>
                        <div className="text-base font-black text-brand-dark">{selectedProgram.details.method}</div>
                      </div>
                      <div className="bg-slate-50 p-5 rounded-2xl">
                        <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest mb-1">활용 교구</div>
                        <div className="text-base font-black text-brand-dark">{selectedProgram.details.tools}</div>
                      </div>
                    </div>
                  </section>

                  <section className="space-y-4">
                    <h4 className="text-xl font-black text-brand-dark mb-6 flex items-center gap-3">
                      <div className="w-2 h-8 bg-brand-orange rounded-full" /> 상세 교육 내용
                    </h4>
                    {[
                      { label: "교육 목표", content: selectedProgram.content?.goal },
                      { label: "동기 유발", content: selectedProgram.content?.motivation },
                      { label: "활동 요소", content: selectedProgram.content?.activity },
                      { label: "자기 주도", content: selectedProgram.content?.selfDirected },
                      { label: "학습 결과", content: selectedProgram.content?.outcome }
                    ].map((item, idx) => (
                      <div key={idx} className="flex gap-4 p-5 rounded-2xl bg-slate-50/50 border border-slate-100">
                        <div className="shrink-0 w-20 text-[11px] font-black text-brand-blue uppercase tracking-tighter pt-1">{item.label}</div>
                        <div className="text-slate-600 text-sm font-bold leading-relaxed">{item.content}</div>
                      </div>
                    ))}
                  </section>
                </div>

                {/* Right: Session Plan & Images */}
                <div className="space-y-10">
                  <section>
                    <h4 className="text-xl font-black text-brand-dark mb-6 flex items-center gap-3">
                      <div className="w-2 h-8 bg-brand-mint rounded-full" /> 차시 운영 계획
                    </h4>
                    <div className="grid grid-cols-1 gap-2">
                      {selectedProgram.sessions.map((session, idx) => (
                        <div key={idx} className="flex items-center gap-4 p-3 rounded-xl hover:bg-slate-50 transition-colors border border-transparent hover:border-slate-100">
                          <div className="w-10 h-10 shrink-0 rounded-lg bg-slate-100 flex items-center justify-center text-brand-blue font-black text-xs">
                            {session.id}
                          </div>
                          <div className="text-slate-700 font-black text-sm">{session.title}</div>
                        </div>
                      ))}
                    </div>
                  </section>

                  {selectedProgram.detailImages && (
                    <section>
                      <h4 className="text-xl font-black text-brand-dark mb-6 flex items-center gap-3">
                        <div className="w-2 h-8 bg-brand-yellow rounded-full" /> 활동 갤러리
                      </h4>
                      <div className="grid grid-cols-1 gap-4">
                        {selectedProgram.detailImages.map((img, idx) => (
                          <div key={idx} className="rounded-2xl overflow-hidden border border-slate-100 shadow-sm">
                            <img src={img} alt="activity" className="w-full h-auto" referrerPolicy="no-referrer" />
                          </div>
                        ))}
                      </div>
                    </section>
                  )}
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-8 md:p-10 border-t border-slate-100 bg-slate-50/50 shrink-0">
              <button className="w-full btn-vibrant-primary !py-5 !text-lg">
                이 과정 신청하기
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </section>
  );
};

const FESTIVAL_IMAGES = {
  main: [
    "https://goormkdx.notion.site/image/attachment%3A5fd7a2e0-c59d-4c47-81ca-8f5e98e9c0e9%3Aimage.png?table=block&id=317c0ff4-ce31-8005-86ad-fd7e8d2bac16&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1420&userId=&cache=v2",
    "https://goormkdx.notion.site/image/attachment%3Aa743a84a-e7dd-4820-9c1a-755a93a2a34d%3Aimage.png?table=block&id=317c0ff4-ce31-80f6-92f8-dbf9cb26cf56&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1420&userId=&cache=v2"
  ],
  sub: [
    "https://goormkdx.notion.site/image/attachment%3Af80cc35a-1eb9-4693-bac5-f1d3551cb13b%3Aimage.png?table=block&id=317c0ff4-ce31-8097-8535-d62f9974e78c&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1190&userId=&cache=v2",
    "https://goormkdx.notion.site/image/attachment%3A145728be-5fed-43e0-872d-06d1e37f8ee5%3Aimage.png?table=block&id=317c0ff4-ce31-8096-8310-d46d3dc67488&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1420&userId=&cache=v2",
    "https://goormkdx.notion.site/image/attachment%3Ae05c29ac-5e60-4572-b6df-cf9c4eaebcd4%3Aimage.png?table=block&id=317c0ff4-ce31-8039-b2e2-e3d83b240209&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=950&userId=&cache=v2",
    "https://goormkdx.notion.site/image/attachment%3Ad2ec9efa-1ca8-4f4f-9574-742df1226649%3Aimage.png?table=block&id=317c0ff4-ce31-8088-97ff-e60debe2330d&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=780&userId=&cache=v2"
  ]
};

const HACKATHON_IMAGES = {
  main: [
    "https://goormkdx.notion.site/image/attachment%3Ae596d7d4-b008-4ba3-84e3-7bd9461d103c%3Aimage.png?table=block&id=317c0ff4-ce31-8072-b62f-c95cd153b7af&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=800&userId=&cache=v2",
    "https://goormkdx.notion.site/image/attachment%3A13b4cda3-8650-477a-94b6-0eba3a1d2dc2%3Aimage.png?table=block&id=317c0ff4-ce31-80b2-8c5e-c4decb2196a6&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=790&userId=&cache=v2"
  ],
  sub: [
    "https://goormkdx.notion.site/image/attachment%3Ad9b1ee5c-f2be-462c-b096-2b94c16fd0ec%3Aimage.png?table=block&id=317c0ff4-ce31-80a0-a64c-f6df6b49715e&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=780&userId=&cache=v2",
    "https://goormkdx.notion.site/image/attachment%3Aeeee8ad3-bf1a-4175-ba52-505853426622%3Aimage.png?table=block&id=317c0ff4-ce31-80c1-9027-ca6940986e1a&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1000&userId=&cache=v2"
  ]
};

const VISION_IMAGES = {
  plan: "https://goormkdx.notion.site/image/attachment%3Af6b5cd65-3798-4304-b9e4-1e6d9e534d3b%3Aimage.png?table=block&id=316c0ff4-ce31-80fa-9daf-f3efc4297997&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1420&userId=&cache=v2",
  goal: "https://goormkdx.notion.site/image/attachment%3A3447425e-fb7c-4eec-91f6-3360bb5ede41%3Aimage.png?table=block&id=316c0ff4-ce31-8090-9d60-ff6b0fa8e7ee&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1420&userId=&cache=v2",
  planning: "https://goormkdx.notion.site/image/attachment%3A8b2e0202-eb4e-404c-83d5-7b427d59d6ea%3Aimage.png?table=block&id=316c0ff4-ce31-80c7-97ad-cab760246304&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1420&userId=&cache=v2",
  implementation: "https://goormkdx.notion.site/image/attachment%3Ad2c6c4b2-f487-4944-b2bb-4d65d947bfef%3Aimage.png?table=block&id=316c0ff4-ce31-8060-bd5d-e72abf3865e5&spaceId=8b6f698e-8a67-4ad1-94b0-53ee956264c9&width=1420&userId=&cache=v2"
};

const Events = () => (
  <section id="events" className="pt-16 pb-32 md:pt-24 md:pb-48 bg-white overflow-hidden relative">
    {/* Floating Accents */}
    <div className="absolute top-1/2 left-0 w-96 h-96 bg-brand-blue/5 rounded-full blur-[100px] -translate-x-1/2" />
    <div className="absolute top-3/4 right-0 w-96 h-96 bg-brand-orange/5 rounded-full blur-[100px] translate-x-1/2" />

    <div className="container-custom relative z-10">
      {/* Section Header: Editorial Style */}
      <div className="max-w-4xl mb-32">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="text-brand-blue font-black text-sm tracking-[0.3em] uppercase mb-6"
        >
          2026 Future Vision
        </motion.div>
        <motion.h2 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-5xl md:text-7xl font-black text-brand-dark leading-[1.1] tracking-tighter mb-10"
        >
          상상을 코딩하고, <br />
          <span className="text-brand-blue">미래를 현실로 만들다</span>
        </motion.h2>
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="text-xl md:text-2xl text-slate-500 font-bold leading-relaxed max-w-2xl"
        >
          강남의 중학생들이 일 년간 갈고닦은 창의적 에너지가 폭발하는 시간! <br className="hidden md:block" />
          상상이 현실이 되는 가장 뜨거운 디지털 축제에 여러분을 초대합니다
        </motion.p>
      </div>

      {/* 01. Hackathon: Focus on Intensity & Creation */}
      <div className="mb-48">
        <div className="grid lg:grid-cols-12 gap-16 items-center mb-16">
          <motion.div 
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="px-4 py-1.5 bg-brand-orange/10 text-brand-orange rounded-full text-xs font-black tracking-widest uppercase">
                Phase 01
              </div>
              <div className="h-px flex-1 bg-slate-100" />
            </div>
            <h3 className="text-4xl md:text-5xl font-black text-brand-dark mb-8">미래 인재 해커톤</h3>
            <p className="text-lg text-slate-500 font-bold leading-relaxed mb-10">
              "강남 AI 헤리티지"를 주제로 우리 지역의 가치를 AI 기술로 재해석합니다. 
              전문 멘토링과 집중 몰입 과정을 통해 단순한 아이디어를 실제 작동하는 디지털 결과물로 구현합니다.
            </p>
            <div className="flex flex-wrap gap-3">
              {["AI 영상 제작", "3D 공간 개발", "이미지북 창작"].map((tag, i) => (
                <motion.span 
                  key={i} 
                  initial={{ opacity: 0, scale: 0.8 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.1 }}
                  className="px-5 py-2.5 bg-slate-50 rounded-2xl text-xs font-black text-slate-400 border border-slate-100 hover:border-brand-orange/30 hover:text-brand-orange transition-all cursor-default"
                >
                  {tag}
                </motion.span>
              ))}
            </div>
          </motion.div>
          <div className="lg:col-span-7">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, x: 40 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="relative aspect-[16/9] rounded-[3.5rem] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.12)] group"
            >
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1.5 }}
                src={HACKATHON_IMAGES.main[0]} 
                alt="hackathon" 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              <div className="absolute bottom-12 left-12 text-white">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-brand-orange flex items-center justify-center">
                    <Zap className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-sm font-black tracking-widest uppercase opacity-80">Main Stage</div>
                </div>
                <div className="text-3xl font-black">아이디어가 현실이 되는 순간</div>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-8">
          {[HACKATHON_IMAGES.sub[0], HACKATHON_IMAGES.sub[1], HACKATHON_IMAGES.main[1]].map((img, i) => (
            <motion.div 
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1, duration: 0.8 }}
              className={`rounded-[2.5rem] overflow-hidden shadow-xl group ${i === 2 ? 'hidden lg:block' : ''}`}
            >
              <img src={img} alt="hackathon" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" referrerPolicy="no-referrer" />
            </motion.div>
          ))}
        </div>
      </div>

      {/* 02. Festival: Focus on Celebration & Experience */}
      <div>
        <div className="grid lg:grid-cols-12 gap-16 items-center mb-16">
          <div className="lg:col-span-7 order-2 lg:order-1">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, x: -40 }}
              whileInView={{ opacity: 1, scale: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.21, 0.47, 0.32, 0.98] }}
              className="relative aspect-[16/9] rounded-[3.5rem] overflow-hidden shadow-[0_30px_80px_rgba(0,0,0,0.12)] group"
            >
              <motion.img 
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 1.5 }}
                src={FESTIVAL_IMAGES.main[0]} 
                alt="festival" 
                className="w-full h-full object-cover" 
                referrerPolicy="no-referrer" 
              />
              <div className="absolute inset-0 bg-gradient-to-t from-brand-dark/60 via-transparent to-transparent opacity-60 group-hover:opacity-80 transition-opacity" />
              <div className="absolute bottom-12 left-12 text-white">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-full bg-brand-blue flex items-center justify-center">
                    <Star className="w-4 h-4 text-white" />
                  </div>
                  <div className="text-sm font-black tracking-widest uppercase opacity-80">DNA Festival</div>
                </div>
                <div className="text-3xl font-black">강남구 전체가 즐기는 디지털 축제</div>
              </div>
            </motion.div>
          </div>
          <motion.div 
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="lg:col-span-5 order-1 lg:order-2"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="h-px flex-1 bg-slate-100" />
              <div className="px-4 py-1.5 bg-brand-blue/10 text-brand-blue rounded-full text-xs font-black tracking-widest uppercase">
                Phase 02
              </div>
            </div>
            <h3 className="text-4xl md:text-5xl font-black text-brand-dark mb-8 whitespace-nowrap">디지털 DNA 페스티벌</h3>
            <p className="text-lg text-slate-500 font-bold leading-relaxed mb-10">
              학생, 학부모, 지역사회가 함께하는 강남구 시그니처 축제입니다. 
              50여 개의 진로 체험 부스와 미래 기술 전시를 통해 디지털 미래의 주인공이 되는 경험을 선사합니다.
            </p>
            <div className="grid grid-cols-2 gap-6">
              <motion.div 
                whileHover={{ y: -5 }}
                className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-sm"
              >
                <div className="text-brand-blue font-black text-3xl mb-1">50+</div>
                <div className="text-sm font-bold text-slate-400 uppercase tracking-wider">진로 체험 부스</div>
              </motion.div>
              <motion.div 
                whileHover={{ y: -5 }}
                className="p-6 bg-slate-50 rounded-[2rem] border border-slate-100 shadow-sm"
              >
                <div className="text-brand-mint font-black text-3xl mb-1">3,000+</div>
                <div className="text-sm font-bold text-slate-400 uppercase tracking-wider">연간 참여 인원</div>
              </motion.div>
            </div>
          </motion.div>
        </div>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {FESTIVAL_IMAGES.sub.map((img, i) => (
            <motion.div 
              key={i} 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 + i * 0.1 }}
              className="aspect-[4/3] rounded-[2rem] overflow-hidden shadow-lg group"
            >
              <img src={img} alt="festival" className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" referrerPolicy="no-referrer" />
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  </section>
);





const Footer = () => (
  <footer className="py-16 bg-slate-900 text-white/40">
    <div className="container-custom">
      <div className="flex flex-col md:flex-row justify-between items-start gap-12 mb-16">
        <div className="max-w-xs">
          <div className="flex items-center gap-4 mb-6">
            <span className="font-black text-2xl tracking-tighter text-white">미래 <span className="text-brand-orange">인재</span></span>
          </div>
          <p className="text-sm leading-relaxed font-medium">
            창의적 문제해결력을 갖춘 디지털 미래 인재 양성 프로젝트.<br />
            강남구청과 구름, 에이럭스가 함께합니다.
          </p>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-12 md:gap-24">
          <div>
            <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] mb-6 block">탐색</span>
            <ul className="space-y-3 text-sm font-bold">
              <li><a href="#overview" className="hover:text-white transition-colors">사업 소개</a></li>
              <li><a href="#vision" className="hover:text-white transition-colors">비전</a></li>
              <li><a href="#curriculum" className="hover:text-white transition-colors">교육 과정</a></li>
            </ul>
          </div>
          <div>
            <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] mb-6 block">문의처</span>
            <ul className="space-y-3 text-sm font-bold">
              <li className="text-white/60">edu@goorm.io</li>
              <li className="text-white/60">010-7906-5285</li>
            </ul>
          </div>
          <div className="hidden md:block">
            <span className="text-[10px] font-black text-white/20 uppercase tracking-[0.2em] mb-6 block">소셜</span>
            <ul className="space-y-3 text-sm font-bold">
              <li><a href="#" className="hover:text-white transition-colors">인스타그램</a></li>
              <li><a href="#" className="hover:text-white transition-colors">유튜브</a></li>
            </ul>
          </div>
        </div>
      </div>
      <div className="h-[1px] bg-white/5 mb-10" />
      <div className="flex flex-col md:flex-row justify-between items-center gap-6 text-xs font-medium text-white/20">
        <span>© 2026 구름. 모든 권리 보유.</span>
        <div className="flex gap-8">
          <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
          <a href="#" className="hover:text-white transition-colors">이용약관</a>
        </div>
      </div>
    </div>
  </footer>
);

export default function LandingPage() {
  return (
    <div className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Curriculum />
      <Events />
      <Vision />
      <Footer />

      {/* Floating Action Button */}
      <motion.button
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        className="fixed bottom-8 right-8 w-16 h-16 bg-brand-blue text-white rounded-full shadow-2xl flex items-center justify-center z-50 group"
      >
        <MessageCircle className="w-8 h-8" />
        <div className="absolute right-full mr-4 bg-white text-brand-dark px-4 py-2 rounded-xl shadow-xl opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap font-bold text-sm pointer-events-none border border-slate-100">
          궁금한 점이 있으신가요?
        </div>
      </motion.button>
    </div>
  );
}
