// ============================================================
// 역할: 한자 단어 학습 데이터 (100개 이상, 6개 카테고리)
//
// 각 단어가 가진 정보
//   - word     : 한자어                  (예: '學校')
//   - reading  : 한글 독음               (예: '학교')
//   - meaning  : 전체 단어의 의미
//   - easy     : 쉬운 설명
//   - example  : 예문
//   - level    : 난이도 ('기초' | '보통' | '심화')
//   - category : 카테고리
//   - parts    : 한자별 음과 뜻 → 아래 코드가 hanjaData.js 의 한자 정보로 자동으로 만들어 줍니다.
//                (예: [{ char:'學', sound:'학', meaning:'배울' }, { char:'校', sound:'교', meaning:'학교' }])
//
// ※ 단어에 쓰인 한자는 모두 hanjaData.js 에 들어 있어야 합니다. (npm run check:data 로 검사)
// ※ id 는 순서대로 자동으로 붙습니다. (w001, w002 ...) 새 단어는 맨 아래에 추가하세요.
// ※ 모든 내용은 교육용으로 직접 구성한 예시 데이터입니다.
// ============================================================
import { makeParts } from './hanjaData.js';

export const WORD_CATEGORIES = [
  '학교와 교육',
  '가족과 인간관계',
  '자연과 환경',
  '사회와 생활',
  '인성과 도덕',
  '시간과 숫자',
];

const C1 = WORD_CATEGORIES[0];
const C2 = WORD_CATEGORIES[1];
const C3 = WORD_CATEGORIES[2];
const C4 = WORD_CATEGORIES[3];
const C5 = WORD_CATEGORIES[4];
const C6 = WORD_CATEGORIES[5];

const RAW_WORDS = [
  // ===== 학교와 교육 =====
  { word: '學校', reading: '학교', meaning: '학생이 선생님께 배우는 곳', easy: '배울 학 + 학교 교. 배움이 이루어지는 곳이에요.', example: '우리는 매일 아침 학교(學校)에 간다.', level: '보통', category: C1 },
  { word: '學生', reading: '학생', meaning: '학교에 다니며 공부하는 사람', easy: '배울 학 + 날 생. 배우는 사람이라는 뜻이에요.', example: '학생(學生)은 열심히 공부해야 한다.', level: '보통', category: C1 },
  { word: '敎室', reading: '교실', meaning: '학교에서 수업을 하는 방', easy: '가르칠 교 + 집 실. 가르침이 이루어지는 방이에요.', example: '교실(敎室)이 깨끗해서 기분이 좋다.', level: '보통', category: C1 },
  { word: '校長', reading: '교장', meaning: '학교의 가장 높은 책임자', easy: '학교 교 + 긴 장. 학교의 어른이에요.', example: '교장(校長) 선생님께서 조회 시간에 말씀하셨다.', level: '보통', category: C1 },
  { word: '校門', reading: '교문', meaning: '학교의 문', easy: '학교 교 + 문 문. 학교의 출입문이에요.', example: '아침마다 교문(校門) 앞에서 친구를 만난다.', level: '보통', category: C1 },
  { word: '學習', reading: '학습', meaning: '배워서 익힘', easy: '배울 학 + 익힐 습. 배우고 또 익힌다는 뜻이에요.', example: '꾸준한 학습(學習)이 좋은 성적을 만든다.', level: '보통', category: C1 },
  { word: '自習', reading: '자습', meaning: '스스로 공부함', easy: '스스로 자 + 익힐 습. 혼자 힘으로 익히는 공부예요.', example: '선생님이 안 계셔서 자습(自習)을 했다.', level: '보통', category: C1 },
  { word: '讀書', reading: '독서', meaning: '책을 읽음', easy: '읽을 독 + 글 서. 글(책)을 읽는다는 뜻이에요.', example: '주말에는 독서(讀書)를 즐긴다.', level: '심화', category: C1 },
  { word: '問答', reading: '문답', meaning: '묻고 대답함', easy: '물을 문 + 대답 답. 질문과 대답이에요.', example: '선생님과 학생이 문답(問答)을 주고받았다.', level: '보통', category: C1 },
  { word: '正答', reading: '정답', meaning: '옳은 답', easy: '바를 정 + 대답 답. 바른 대답이에요.', example: '시험이 끝나고 정답(正答)을 확인했다.', level: '보통', category: C1 },
  { word: '入學', reading: '입학', meaning: '학교에 들어가 학생이 됨', easy: '들 입 + 배울 학. 배우는 곳에 들어간다는 뜻이에요.', example: '3월에 중학교에 입학(入學)했다.', level: '기초', category: C1 },
  { word: '中學', reading: '중학', meaning: '중학교 (초등학교와 고등학교 사이의 학교)', easy: '가운데 중 + 배울 학. 가운데 단계의 배움이에요.', example: '나는 중학(中學) 1학년이다.', level: '기초', category: C1 },
  { word: '勉學', reading: '면학', meaning: '학문에 힘씀', easy: '힘쓸 면 + 배울 학. 열심히 배운다는 뜻이에요.', example: '도서관은 면학(勉學) 분위기가 좋다.', level: '보통', category: C1 },
  { word: '學力', reading: '학력', meaning: '배워서 얻은 지식이나 실력', easy: '배울 학 + 힘 력. 배움으로 생긴 힘이에요.', example: '시험은 학력(學力)을 확인하는 방법이다.', level: '기초', category: C1 },
  { word: '文字', reading: '문자', meaning: '말을 적는 기호, 글자', easy: '글월 문 + 글자 자. 글을 이루는 글자예요.', example: '한글은 우리나라의 고유한 문자(文字)이다.', level: '기초', category: C1 },
  { word: '國語', reading: '국어', meaning: '나라의 공용어, 또는 학교 과목', easy: '나라 국 + 말씀 어. 나라의 말이에요.', example: '국어(國語) 시간에 시를 읽었다.', level: '심화', category: C1 },
  { word: '先生', reading: '선생', meaning: '학생을 가르치는 사람', easy: '먼저 선 + 날 생. 먼저 태어나 가르치는 사람이에요.', example: '선생(先生)님께 공손히 인사를 드렸다.', level: '기초', category: C1 },
  { word: '實力', reading: '실력', meaning: '실제로 갖춘 능력', easy: '열매 실 + 힘 력. 실제로 가진 힘이에요.', example: '꾸준한 연습으로 실력(實力)이 늘었다.', level: '심화', category: C1 },
  { word: '學問', reading: '학문', meaning: '배우고 익힌 지식이나 이론', easy: '배울 학 + 물을 문. 배우고 묻는 일이에요.', example: '학문(學問)에는 끝이 없다.', level: '보통', category: C1 },

  // ===== 가족과 인간관계 =====
  { word: '家族', reading: '가족', meaning: '부모, 자녀, 형제 등 한집안을 이루는 사람들', easy: '집 가 + 겨레 족. 한집에 사는 겨레붙이예요.', example: '주말에 가족(家族)과 함께 여행을 갔다.', level: '보통', category: C2 },
  { word: '父母', reading: '부모', meaning: '아버지와 어머니', easy: '아버지 부 + 어머니 모.', example: '부모(父母)님께 감사한 마음을 전했다.', level: '기초', category: C2 },
  { word: '兄弟', reading: '형제', meaning: '형과 아우', easy: '형 형 + 아우 제.', example: '우리 형제(兄弟)는 사이가 좋다.', level: '기초', category: C2 },
  { word: '子孫', reading: '자손', meaning: '아들딸과 손자, 후손', easy: '아들 자 + 손자 손.', example: '조상은 자손(子孫)의 행복을 바랐다.', level: '보통', category: C2 },
  { word: '孝子', reading: '효자', meaning: '부모를 정성껏 모시는 아들', easy: '효도 효 + 아들 자.', example: '그는 마을에서 소문난 효자(孝子)이다.', level: '기초', category: C2 },
  { word: '孝道', reading: '효도', meaning: '부모를 잘 섬기는 도리', easy: '효도 효 + 길 도. 부모를 섬기는 길이에요.', example: '효도(孝道)는 부모님을 공경하는 일이다.', level: '심화', category: C2 },
  { word: '友情', reading: '우정', meaning: '친구 사이의 정', easy: '벗 우 + 뜻 정. 벗과 나누는 마음이에요.', example: '오랜 우정(友情)이 우리를 이어 준다.', level: '보통', category: C2 },
  { word: '友愛', reading: '우애', meaning: '형제나 친구 사이의 사랑', easy: '벗 우 + 사랑 애.', example: '두 형제는 우애(友愛)가 깊다.', level: '심화', category: C2 },
  { word: '男女', reading: '남녀', meaning: '남자와 여자', easy: '사내 남 + 계집 녀.', example: '남녀(男女) 모두 참여할 수 있는 행사이다.', level: '기초', category: C2 },
  { word: '男子', reading: '남자', meaning: '남성인 사람', easy: '사내 남 + 아들 자.', example: '저 남자(男子) 아이는 축구를 좋아한다.', level: '기초', category: C2 },
  { word: '女子', reading: '여자', meaning: '여성인 사람', easy: '계집 녀 + 아들 자. 첫머리의 女는 "여"로 읽어요.', example: '그 여자(女子) 선수는 대회에서 우승했다.', level: '기초', category: C2 },
  { word: '父子', reading: '부자', meaning: '아버지와 아들', easy: '아버지 부 + 아들 자.', example: '부자(父子)가 함께 낚시를 갔다.', level: '기초', category: C2 },
  { word: '弟子', reading: '제자', meaning: '스승에게 배우는 사람', easy: '아우 제 + 아들 자. 스승을 따르는 후배예요.', example: '제자(弟子)는 스승의 가르침을 마음에 새겼다.', level: '기초', category: C2 },
  { word: '同生', reading: '동생', meaning: '같은 부모에게서 태어난 아랫사람', easy: '한가지 동 + 날 생. 같은 부모에게서 난 사람이에요.', example: '나는 동생(同生)과 자주 놀아 준다.', level: '기초', category: C2 },
  { word: '家門', reading: '가문', meaning: '집안, 또는 한 집안의 사회적 지위', easy: '집 가 + 문 문. 한 집안의 대문, 곧 집안을 뜻해요.', example: '그 가문(家門)은 대대로 학자를 배출했다.', level: '보통', category: C2 },
  { word: '愛情', reading: '애정', meaning: '사랑하는 마음', easy: '사랑 애 + 뜻 정.', example: '반려동물에게 애정(愛情)을 쏟았다.', level: '심화', category: C2 },
  { word: '子女', reading: '자녀', meaning: '아들과 딸', easy: '아들 자 + 계집 녀. 가운데에서는 女를 "녀"로 읽어요.', example: '부모는 자녀(子女)의 행복을 바란다.', level: '기초', category: C2 },
  { word: '老人', reading: '노인', meaning: '나이가 많은 사람', easy: '늙을 로 + 사람 인. 첫머리의 老는 "노"로 읽어요.', example: '버스에서 노인(老人)께 자리를 양보했다.', level: '기초', category: C2 },

  // ===== 자연과 환경 =====
  { word: '自然', reading: '자연', meaning: '사람의 손을 거치지 않고 저절로 이루어진 산, 강, 바다, 동식물 등', easy: '스스로 자 + 그러할 연. 스스로 그러한 대로의 모습이에요.', example: '자연(自然)을 아끼고 보호해야 한다.', level: '심화', category: C3 },
  { word: '天地', reading: '천지', meaning: '하늘과 땅', easy: '하늘 천 + 땅 지.', example: '천지(天地)가 온통 눈으로 덮였다.', level: '기초', category: C3 },
  { word: '山川', reading: '산천', meaning: '산과 내, 곧 자연의 경치', easy: '메 산 + 내 천.', example: '우리나라의 산천(山川)은 사계절이 아름답다.', level: '기초', category: C3 },
  { word: '山林', reading: '산림', meaning: '산과 숲', easy: '메 산 + 수풀 림.', example: '산림(山林)을 가꾸면 공기가 맑아진다.', level: '보통', category: C3 },
  { word: '江山', reading: '강산', meaning: '강과 산, 곧 자연의 경치', easy: '강 강 + 메 산.', example: '금수강산(錦繡江山)이라는 말처럼 우리 강산(江山)은 아름답다.', level: '기초', category: C3 },
  { word: '海水', reading: '해수', meaning: '바닷물', easy: '바다 해 + 물 수.', example: '해수(海水)는 짠맛이 난다.', level: '보통', category: C3 },
  { word: '空氣', reading: '공기', meaning: '지구를 둘러싼 투명한 기체', easy: '빌 공 + 기운 기. 비어 보이지만 기운이 가득한 것이에요.', example: '숲속은 공기(空氣)가 맑다.', level: '보통', category: C3 },
  { word: '火山', reading: '화산', meaning: '땅속의 마그마가 땅 위로 분출하는 산', easy: '불 화 + 메 산. 불을 뿜는 산이에요.', example: '화산(火山)이 폭발하면 용암이 흘러나온다.', level: '기초', category: C3 },
  { word: '植物', reading: '식물', meaning: '나무와 풀 같은 생물', easy: '심을 식 + 물건 물. 심어서 기르는 생물이에요.', example: '식물(植物)은 햇빛을 받아 자란다.', level: '심화', category: C3 },
  { word: '動物', reading: '동물', meaning: '스스로 움직이며 사는 생물', easy: '움직일 동 + 물건 물. 움직이는 생물이에요.', example: '동물(動物)원에서 코끼리를 보았다.', level: '보통', category: C3 },
  { word: '草木', reading: '초목', meaning: '풀과 나무', easy: '풀 초 + 나무 목.', example: '봄이 되자 초목(草木)이 푸르게 변했다.', level: '보통', category: C3 },
  { word: '花草', reading: '화초', meaning: '꽃이 피는 풀과 나무', easy: '꽃 화 + 풀 초.', example: '베란다에서 화초(花草)를 키운다.', level: '보통', category: C3 },
  { word: '北風', reading: '북풍', meaning: '북쪽에서 불어오는 바람', easy: '북녘 북 + 바람 풍.', example: '차가운 북풍(北風)이 불어 겨울이 왔다.', level: '보통', category: C3 },
  { word: '日光', reading: '일광', meaning: '햇빛', easy: '날 일 + 빛 광. 해에서 오는 빛이에요.', example: '일광(日光)이 창문으로 들어왔다.', level: '기초', category: C3 },
  { word: '月光', reading: '월광', meaning: '달빛', easy: '달 월 + 빛 광.', example: '월광(月光)이 호수에 비쳤다.', level: '기초', category: C3 },
  { word: '東海', reading: '동해', meaning: '동쪽 바다', easy: '동녘 동 + 바다 해.', example: '동해(東海)에서 떠오르는 해를 보았다.', level: '보통', category: C3 },
  { word: '土地', reading: '토지', meaning: '땅', easy: '흙 토 + 땅 지.', example: '비옥한 토지(土地)에서 곡식이 잘 자란다.', level: '기초', category: C3 },
  { word: '天然', reading: '천연', meaning: '사람의 손을 거치지 않은 그대로의 상태', easy: '하늘 천 + 그러할 연. 하늘이 만든 그대로예요.', example: '천연(天然) 재료로 만든 비누를 샀다.', level: '심화', category: C3 },

  // ===== 사회와 생활 =====
  { word: '社會', reading: '사회', meaning: '함께 모여 살아가는 사람들의 집단', easy: '모일 사 + 모일 회. 사람들이 모인 곳이에요.', example: '사회(社會)에는 지켜야 할 규칙이 있다.', level: '심화', category: C4 },
  { word: '市民', reading: '시민', meaning: '도시에 사는 사람', easy: '저자 시 + 백성 민.', example: '시민(市民)들이 함께 공원을 청소했다.', level: '기초', category: C4 },
  { word: '國民', reading: '국민', meaning: '한 나라를 이루는 사람', easy: '나라 국 + 백성 민.', example: '국민(國民)은 나라의 주인이다.', level: '보통', category: C4 },
  { word: '國家', reading: '국가', meaning: '일정한 땅과 국민으로 이루어진 나라', easy: '나라 국 + 집 가. 나라를 하나의 큰 집으로 본 말이에요.', example: '국가(國家)는 국민을 보호해야 한다.', level: '보통', category: C4 },
  { word: '農業', reading: '농업', meaning: '곡식, 채소 등을 길러 얻는 산업', easy: '농사 농 + 업 업. 농사를 짓는 일이에요.', example: '농업(農業)은 우리 식탁을 책임진다.', level: '심화', category: C4 },
  { word: '商業', reading: '상업', meaning: '물건을 사고팔아 이익을 얻는 일', easy: '장사 상 + 업 업.', example: '시장 거리는 상업(商業)이 발달했다.', level: '심화', category: C4 },
  { word: '工業', reading: '공업', meaning: '원료를 가공하여 물건을 만드는 산업', easy: '장인 공 + 업 업.', example: '자동차는 대표적인 공업(工業) 제품이다.', level: '심화', category: C4 },
  { word: '工事', reading: '공사', meaning: '건물이나 길 등을 만드는 일', easy: '장인 공 + 일 사.', example: '집 앞 도로에서 공사(工事)를 하고 있다.', level: '보통', category: C4 },
  { word: '生活', reading: '생활', meaning: '살아서 활동함, 또는 일상의 삶', easy: '날 생 + 살 활. 살아가는 모습이에요.', example: '규칙적인 생활(生活)이 건강에 좋다.', level: '보통', category: C4 },
  { word: '食事', reading: '식사', meaning: '음식을 먹는 일', easy: '밥 식 + 일 사. 밥을 먹는 일이에요.', example: '가족과 함께 식사(食事)를 했다.', level: '보통', category: C4 },
  { word: '住民', reading: '주민', meaning: '그 지역에 살고 있는 사람', easy: '살 주 + 백성 민.', example: '아파트 주민(住民)들이 회의를 열었다.', level: '기초', category: C4 },
  { word: '道路', reading: '도로', meaning: '사람과 차가 다니는 길', easy: '길 도 + 길 로.', example: '도로(道路)에서는 신호를 지켜야 한다.', level: '심화', category: C4 },
  { word: '平和', reading: '평화', meaning: '전쟁이나 다툼 없이 평온한 상태', easy: '평평할 평 + 화할 화. 고르고 화목한 모습이에요.', example: '모든 나라가 평화(平和)롭게 지내기를 바란다.', level: '보통', category: C4 },
  { word: '安全', reading: '안전', meaning: '위험이 없어 편안하고 온전함', easy: '편안 안 + 온전할 전.', example: '공사장에서는 안전(安全)에 주의해야 한다.', level: '기초', category: C4 },
  { word: '公平', reading: '공평', meaning: '한쪽으로 치우치지 않고 고름', easy: '공평할 공 + 평평할 평.', example: '심판은 공평(公平)하게 경기를 진행했다.', level: '기초', category: C4 },
  { word: '民主', reading: '민주', meaning: '국민이 나라의 주인이 됨', easy: '백성 민 + 주인 주.', example: '민주(民主) 사회에서는 투표로 대표를 뽑는다.', level: '기초', category: C4 },
  { word: '活動', reading: '활동', meaning: '몸을 움직여 행동함', easy: '살 활 + 움직일 동.', example: '동아리 활동(活動)에 참여했다.', level: '보통', category: C4 },
  { word: '文化', reading: '문화', meaning: '사회가 이루어 낸 생활 방식과 예술 등', easy: '글월 문 + 될 화. 글과 학문으로 세상을 변화시킨다는 뜻이에요.', example: '한복은 우리의 전통 문화(文化)이다.', level: '보통', category: C4 },
  { word: '文明', reading: '문명', meaning: '인류가 이룩한 물질적·정신적 발전', easy: '글월 문 + 밝을 명. 글로 세상이 밝아졌다는 뜻이에요.', example: '고대 문명(文明)은 큰 강 주변에서 발달했다.', level: '보통', category: C4 },
  { word: '會話', reading: '회화', meaning: '서로 마주 대하여 주고받는 말', easy: '모일 회 + 말씀 화.', example: '영어 회화(會話) 수업을 신청했다.', level: '심화', category: C4 },
  { word: '重要', reading: '중요', meaning: '매우 귀중하고 요긴함', easy: '무거울 중 + 요긴할 요.', example: '시험 전날에는 잠이 중요(重要)하다.', level: '보통', category: C4 },
  { word: '衣食', reading: '의식', meaning: '옷과 음식', easy: '옷 의 + 밥 식. 의식주의 앞 두 글자예요.', example: '의식(衣食)이 넉넉해야 마음도 편안하다.', level: '기초', category: C4 },

  // ===== 인성과 도덕 =====
  { word: '正直', reading: '정직', meaning: '마음이 바르고 거짓이 없음', easy: '바를 정 + 곧을 직. 바르고 곧은 마음이에요.', example: '민수는 거짓말을 하지 않고 정직(正直)하게 말한다.', level: '보통', category: C5 },
  { word: '信義', reading: '신의', meaning: '믿음과 의리', easy: '믿을 신 + 옳을 의.', example: '친구 사이에는 신의(信義)가 중요하다.', level: '심화', category: C5 },
  { word: '敬禮', reading: '경례', meaning: '존경의 뜻으로 하는 인사', easy: '공경 경 + 예도 례.', example: '국기에 경례(敬禮)를 했다.', level: '심화', category: C5 },
  { word: '仁愛', reading: '인애', meaning: '어질고 사랑이 깊음', easy: '어질 인 + 사랑 애.', example: '그분은 인애(仁愛)가 깊어 모두에게 존경받는다.', level: '심화', category: C5 },
  { word: '誠實', reading: '성실', meaning: '정성스럽고 참됨', easy: '정성 성 + 열매 실. 정성을 다해 열매를 맺는 태도예요.', example: '성실(誠實)한 태도로 숙제를 해 갔다.', level: '심화', category: C5 },
  { word: '誠意', reading: '성의', meaning: '정성스러운 뜻', easy: '정성 성 + 뜻 의.', example: '사과할 때는 성의(誠意)를 보여야 한다.', level: '심화', category: C5 },
  { word: '善意', reading: '선의', meaning: '착한 마음, 좋은 뜻', easy: '착할 선 + 뜻 의.', example: '그는 선의(善意)로 도와주려고 했다.', level: '심화', category: C5 },
  { word: '惡意', reading: '악의', meaning: '나쁜 마음, 해치려는 뜻', easy: '악할 악 + 뜻 의. 善意의 반대말이에요.', example: '악의(惡意) 없이 한 말이었다.', level: '심화', category: C5 },
  { word: '善惡', reading: '선악', meaning: '착함과 악함', easy: '착할 선 + 악할 악.', example: '이야기 속에서 선악(善惡)이 뚜렷하게 나뉜다.', level: '심화', category: C5 },
  { word: '好意', reading: '호의', meaning: '친절한 마음', easy: '좋을 호 + 뜻 의.', example: '친구의 호의(好意)에 감사했다.', level: '심화', category: C5 },
  { word: '自信', reading: '자신', meaning: '자기 능력을 믿는 마음', easy: '스스로 자 + 믿을 신.', example: '충분히 연습해서 자신(自信)이 생겼다.', level: '보통', category: C5 },
  { word: '公正', reading: '공정', meaning: '공평하고 올바름', easy: '공평할 공 + 바를 정.', example: '선생님은 공정(公正)하게 점수를 매기셨다.', level: '기초', category: C5 },
  { word: '正義', reading: '정의', meaning: '올바른 도리', easy: '바를 정 + 옳을 의.', example: '정의(正義)로운 사람이 되고 싶다.', level: '심화', category: C5 },
  { word: '不正', reading: '부정', meaning: '올바르지 않음', easy: '아닐 불 + 바를 정. 뒤에 ㅈ이 와서 "부"로 읽어요.', example: '시험에서 부정(不正) 행위를 하면 안 된다.', level: '기초', category: C5 },
  { word: '敬愛', reading: '경애', meaning: '공경하고 사랑함', easy: '공경 경 + 사랑 애.', example: '우리는 선생님을 경애(敬愛)한다.', level: '심화', category: C5 },
  { word: '智力', reading: '지력', meaning: '지혜의 힘, 생각하는 능력', easy: '슬기 지 + 힘 력.', example: '퍼즐은 지력(智力)을 키우는 데 도움이 된다.', level: '심화', category: C5 },
  { word: '意見', reading: '의견', meaning: '어떤 일에 대한 생각', easy: '뜻 의 + 볼 견. 마음속 뜻을 밖으로 보이는 것이에요.', example: '회의에서 자기 의견(意見)을 발표했다.', level: '심화', category: C5 },
  { word: '愛國', reading: '애국', meaning: '나라를 사랑함', easy: '사랑 애 + 나라 국.', example: '애국(愛國)가를 힘차게 불렀다.', level: '심화', category: C5 },
  { word: '自立', reading: '자립', meaning: '남의 도움 없이 스스로 섬', easy: '스스로 자 + 설 립.', example: '이제 스스로 자립(自立)할 준비를 한다.', level: '기초', category: C5 },

  // ===== 시간과 숫자 =====
  { word: '時間', reading: '시간', meaning: '때와 때 사이, 또는 어떤 일에 쓰는 때', easy: '때 시 + 사이 간.', example: '시간(時間)을 아껴 쓰는 습관을 들였다.', level: '심화', category: C6 },
  { word: '今日', reading: '금일', meaning: '오늘', easy: '이제 금 + 날 일. 지금의 날이에요.', example: '금일(今日) 수업은 여기까지입니다.', level: '기초', category: C6 },
  { word: '來日', reading: '내일', meaning: '오늘의 바로 다음 날', easy: '올 래 + 날 일. 오는 날이에요.', example: '내일(來日)은 한문 시험이 있다.', level: '보통', category: C6 },
  { word: '來年', reading: '내년', meaning: '올해의 바로 다음 해', easy: '올 래 + 해 년. 오는 해예요.', example: '내년(來年)에는 2학년이 된다.', level: '보통', category: C6 },
  { word: '新年', reading: '신년', meaning: '새해', easy: '새 신 + 해 년.', example: '신년(新年) 계획을 세웠다.', level: '심화', category: C6 },
  { word: '古今', reading: '고금', meaning: '옛날과 지금', easy: '예 고 + 이제 금.', example: '고금(古今)을 막론하고 정직은 중요하다.', level: '기초', category: C6 },
  { word: '年間', reading: '연간', meaning: '한 해 동안', easy: '해 년 + 사이 간. 年이 단어 첫머리에 오면 "년"이 아니라 "연"으로 읽어요.', example: '연간(年間) 강수량을 조사했다.', level: '심화', category: C6 },
  { word: '春秋', reading: '춘추', meaning: '봄과 가을, 또는 한 해, 나이', easy: '봄 춘 + 가을 추.', example: '춘추(春秋)로 나누어 계절 행사를 한다.', level: '보통', category: C6 },
  { word: '立春', reading: '입춘', meaning: '봄이 시작되는 날', easy: '설 립 + 봄 춘. 봄이 선다는 뜻이에요.', example: '입춘(立春)이 지났지만 아직 춥다.', level: '보통', category: C6 },
  { word: '立冬', reading: '입동', meaning: '겨울이 시작되는 날', easy: '설 립 + 겨울 동.', example: '입동(立冬)이 되자 찬바람이 불었다.', level: '기초', category: C6 },
  { word: '百年', reading: '백년', meaning: '일백 년', easy: '일백 백 + 해 년.', example: '이 가게는 백년(百年)이 넘은 역사가 있다.', level: '기초', category: C6 },
  { word: '一生', reading: '일생', meaning: '살아 있는 동안의 전부', easy: '한 일 + 날 생. 태어나 죽을 때까지예요.', example: '그는 일생(一生)을 교육에 바쳤다.', level: '기초', category: C6 },
  { word: '三月', reading: '삼월', meaning: '한 해의 셋째 달', easy: '석 삼 + 달 월.', example: '삼월(三月)에 새 학년이 시작된다.', level: '기초', category: C6 },
  { word: '六月', reading: '유월', meaning: '한 해의 여섯째 달', easy: '여섯 륙 + 달 월. 六은 "륙"이지만 月 앞에서는 "유"로 읽는 예외예요.', example: '유월(六月)에는 장마가 시작된다.', level: '기초', category: C6 },
  { word: '十月', reading: '시월', meaning: '한 해의 열째 달', easy: '열 십 + 달 월. 十은 "십"이지만 月 앞에서는 "시"로 읽는 예외예요.', example: '시월(十月)에는 단풍이 곱게 든다.', level: '기초', category: C6 },
  { word: '四方', reading: '사방', meaning: '동서남북 모든 방향, 또는 모든 곳', easy: '넉 사 + 모 방.', example: '사방(四方)이 조용했다.', level: '기초', category: C6 },
  { word: '東西', reading: '동서', meaning: '동쪽과 서쪽', easy: '동녘 동 + 서녘 서.', example: '이 길은 동서(東西)로 길게 뻗어 있다.', level: '보통', category: C6 },
  { word: '南北', reading: '남북', meaning: '남쪽과 북쪽', easy: '남녘 남 + 북녘 북.', example: '남북(南北)으로 이어진 도로를 달렸다.', level: '보통', category: C6 },
  { word: '生日', reading: '생일', meaning: '태어난 날', easy: '날 생 + 날 일.', example: '친구의 생일(生日)을 축하해 주었다.', level: '기초', category: C6 },
  { word: '晩年', reading: '만년', meaning: '나이가 들어 늙어 가는 때', easy: '늦을 만 + 해 년.', example: '그는 만년(晩年)에 고향에서 지냈다.', level: '보통', category: C6 },
  { word: '晩秋', reading: '만추', meaning: '늦가을', easy: '늦을 만 + 가을 추.', example: '만추(晩秋)의 낙엽 길을 걸었다.', level: '보통', category: C6 },
];

// id 와 한자별 음·뜻(parts) 붙이기
export const WORD_LIST = RAW_WORDS.map((item, index) => ({
  id: `w${String(index + 1).padStart(3, '0')}`,
  ...item,
  parts: makeParts(item.word),
}));
