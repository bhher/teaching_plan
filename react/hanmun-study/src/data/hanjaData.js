// ============================================================
// 역할: 한자 학습 데이터 (중학교 1학년 수준의 기초 한자 + 시험에 자주 나오는 한자)
//
// 각 한자가 가진 정보
//   - hanja    : 한자                      (예: '學')
//   - sound    : 음 (소리)                 (예: '학')
//   - meaning  : 뜻 (훈)                   (예: '배울')   → 화면에는 "배울 학" 처럼 뜻 + 음으로 보여 줍니다.
//   - strokes  : 획수
//   - radical  : 부수
//   - level    : 난이도 ('기초' | '보통' | '심화')   ※ 획수가 적은 한자는 대체로 '기초'
//   - examples : 예시 단어  (예: '學校(학교)')
//   - desc     : 간단한 설명
//
// ※ id 는 아래 RAW_HANJA 순서대로 자동으로 붙습니다. (h001, h002 ...)
//    → 한자를 추가할 때는 맨 아래에 한 줄을 더하면 됩니다. (중간에 끼워 넣으면 id 가 바뀌어
//      저장된 "암기 완료" 기록이 어긋날 수 있습니다.)
// ※ 모든 내용은 교육용으로 직접 구성한 예시 데이터입니다.
// ============================================================

export const HANJA_LEVELS = ['기초', '보통', '심화'];

const RAW_HANJA = [
  // ----- 학교·교육의 기본 한자 -----
  { hanja: '學', sound: '학', meaning: '배울', strokes: 16, radical: '子(아들 자)', level: '심화', examples: ['學校(학교)', '學生(학생)'], desc: '배우고 익힌다는 뜻이에요. 學校·學習에 써요.' },
  { hanja: '校', sound: '교', meaning: '학교', strokes: 10, radical: '木(나무 목)', level: '보통', examples: ['校長(교장)', '校門(교문)'], desc: '학교와 관련된 말에 써요.' },
  { hanja: '生', sound: '생', meaning: '날', strokes: 5, radical: '生(날 생)', level: '기초', examples: ['學生(학생)', '生活(생활)'], desc: '태어나다, 살다의 뜻이에요. 生日·生活에 써요.' },
  { hanja: '先', sound: '선', meaning: '먼저', strokes: 6, radical: '儿(어진사람 인)', level: '기초', examples: ['先生(선생)', '先後(선후)'], desc: '시간이나 순서가 앞선다는 뜻이에요.' },
  { hanja: '友', sound: '우', meaning: '벗', strokes: 4, radical: '又(또 우)', level: '기초', examples: ['友情(우정)', '友愛(우애)'], desc: '친구를 뜻해요. 友情·友愛에 써요.' },
  { hanja: '愛', sound: '애', meaning: '사랑', strokes: 13, radical: '心(마음 심)', level: '심화', examples: ['愛國(애국)', '愛情(애정)'], desc: '사랑하는 마음을 나타내요.' },
  { hanja: '家', sound: '가', meaning: '집', strokes: 10, radical: '宀(갓머리)', level: '보통', examples: ['家族(가족)', '國家(국가)'], desc: '집, 가족을 뜻해요.' },
  { hanja: '國', sound: '국', meaning: '나라', strokes: 11, radical: '囗(에운담)', level: '보통', examples: ['國民(국민)', '國語(국어)'], desc: '나라를 뜻해요. 國民·國家에 써요.' },
  { hanja: '文', sound: '문', meaning: '글월', strokes: 4, radical: '文(글월 문)', level: '기초', examples: ['文化(문화)', '文字(문자)'], desc: '글, 글자, 문화와 관련된 말에 써요.' },
  { hanja: '明', sound: '명', meaning: '밝을', strokes: 8, radical: '日(날 일)', level: '보통', examples: ['文明(문명)', '明月(명월)'], desc: '밝다는 뜻이에요. 해(日)와 달(月)이 함께 있어요.' },

  // ----- 사람·크기·방향 -----
  { hanja: '人', sound: '인', meaning: '사람', strokes: 2, radical: '人(사람 인)', level: '기초', examples: ['人間(인간)', '人生(인생)'], desc: '사람을 뜻해요.' },
  { hanja: '大', sound: '대', meaning: '큰', strokes: 3, radical: '大(큰 대)', level: '기초', examples: ['大門(대문)', '大小(대소)'], desc: '크다는 뜻이에요.' },
  { hanja: '小', sound: '소', meaning: '작을', strokes: 3, radical: '小(작을 소)', level: '기초', examples: ['大小(대소)', '小心(소심)'], desc: '작다는 뜻이에요.' },
  { hanja: '中', sound: '중', meaning: '가운데', strokes: 4, radical: '丨(뚫을 곤)', level: '기초', examples: ['中學(중학)', '中心(중심)'], desc: '가운데, 안쪽을 뜻해요.' },
  { hanja: '上', sound: '상', meaning: '윗', strokes: 3, radical: '一(한 일)', level: '기초', examples: ['上下(상하)', '地上(지상)'], desc: '위쪽을 뜻해요.' },
  { hanja: '下', sound: '하', meaning: '아래', strokes: 3, radical: '一(한 일)', level: '기초', examples: ['上下(상하)', '下山(하산)'], desc: '아래쪽을 뜻해요.' },

  // ----- 자연 -----
  { hanja: '山', sound: '산', meaning: '메', strokes: 3, radical: '山(메 산)', level: '기초', examples: ['山川(산천)', '火山(화산)'], desc: '산을 뜻해요. 산봉우리 모양에서 온 글자예요.' },
  { hanja: '川', sound: '천', meaning: '내', strokes: 3, radical: '川(내 천)', level: '기초', examples: ['山川(산천)', '河川(하천)'], desc: '시냇물, 내를 뜻해요.' },
  { hanja: '水', sound: '수', meaning: '물', strokes: 4, radical: '水(물 수)', level: '기초', examples: ['海水(해수)', '雨水(우수)'], desc: '물을 뜻해요.' },
  { hanja: '火', sound: '화', meaning: '불', strokes: 4, radical: '火(불 화)', level: '기초', examples: ['火山(화산)', '火氣(화기)'], desc: '불을 뜻해요.' },
  { hanja: '木', sound: '목', meaning: '나무', strokes: 4, radical: '木(나무 목)', level: '기초', examples: ['草木(초목)', '木石(목석)'], desc: '나무를 뜻해요.' },
  { hanja: '金', sound: '금', meaning: '쇠', strokes: 8, radical: '金(쇠 금)', level: '보통', examples: ['金石(금석)', '黃金(황금)'], desc: '쇠, 금속을 뜻해요. 성(姓)으로 쓰면 "김"이라고 읽어요.' },
  { hanja: '土', sound: '토', meaning: '흙', strokes: 3, radical: '土(흙 토)', level: '기초', examples: ['土地(토지)', '國土(국토)'], desc: '흙, 땅을 뜻해요.' },
  { hanja: '日', sound: '일', meaning: '날', strokes: 4, radical: '日(날 일)', level: '기초', examples: ['日光(일광)', '生日(생일)'], desc: '해, 하루를 뜻해요.' },
  { hanja: '月', sound: '월', meaning: '달', strokes: 4, radical: '月(달 월)', level: '기초', examples: ['月光(월광)', '三月(삼월)'], desc: '달, 한 달을 뜻해요.' },
  { hanja: '天', sound: '천', meaning: '하늘', strokes: 4, radical: '大(큰 대)', level: '기초', examples: ['天地(천지)', '天然(천연)'], desc: '하늘을 뜻해요.' },
  { hanja: '地', sound: '지', meaning: '땅', strokes: 6, radical: '土(흙 토)', level: '기초', examples: ['天地(천지)', '土地(토지)'], desc: '땅을 뜻해요.' },

  // ----- 가족·인간관계 -----
  { hanja: '父', sound: '부', meaning: '아버지', strokes: 4, radical: '父(아비 부)', level: '기초', examples: ['父母(부모)', '父子(부자)'], desc: '아버지를 뜻해요.' },
  { hanja: '母', sound: '모', meaning: '어머니', strokes: 5, radical: '毋(말 무)', level: '기초', examples: ['父母(부모)', '母女(모녀)'], desc: '어머니를 뜻해요. 부수가 母가 아니라 毋인 점에 주의해요.' },
  { hanja: '兄', sound: '형', meaning: '형', strokes: 5, radical: '儿(어진사람 인)', level: '기초', examples: ['兄弟(형제)', '父兄(부형)'], desc: '형, 손위 형제를 뜻해요.' },
  { hanja: '弟', sound: '제', meaning: '아우', strokes: 7, radical: '弓(활 궁)', level: '기초', examples: ['兄弟(형제)', '弟子(제자)'], desc: '아우, 동생을 뜻해요.' },
  { hanja: '子', sound: '자', meaning: '아들', strokes: 3, radical: '子(아들 자)', level: '기초', examples: ['弟子(제자)', '孝子(효자)'], desc: '아들, 또는 사람을 높여 부르는 말이에요.' },
  { hanja: '女', sound: '녀', meaning: '계집', strokes: 3, radical: '女(계집 녀)', level: '기초', examples: ['男女(남녀)', '女子(여자)'], desc: '여자를 뜻해요. 단어 첫머리에서는 "여"로 읽어요.' },
  { hanja: '男', sound: '남', meaning: '사내', strokes: 7, radical: '田(밭 전)', level: '기초', examples: ['男女(남녀)', '男子(남자)'], desc: '남자를 뜻해요.' },
  { hanja: '孝', sound: '효', meaning: '효도', strokes: 7, radical: '子(아들 자)', level: '기초', examples: ['孝子(효자)', '孝道(효도)'], desc: '부모를 잘 섬기는 마음이에요.' },

  // ----- 마음·인성·도덕 -----
  { hanja: '心', sound: '심', meaning: '마음', strokes: 4, radical: '心(마음 심)', level: '기초', examples: ['中心(중심)', '安心(안심)'], desc: '마음을 뜻해요.' },
  { hanja: '情', sound: '정', meaning: '뜻', strokes: 11, radical: '心(마음 심)', level: '보통', examples: ['友情(우정)', '愛情(애정)'], desc: '느낌, 사랑하는 마음을 뜻해요.' },
  { hanja: '正', sound: '정', meaning: '바를', strokes: 5, radical: '止(그칠 지)', level: '기초', examples: ['正直(정직)', '正答(정답)'], desc: '바르다, 옳다는 뜻이에요.' },
  { hanja: '直', sound: '직', meaning: '곧을', strokes: 8, radical: '目(눈 목)', level: '보통', examples: ['正直(정직)', '直立(직립)'], desc: '곧다, 바르다는 뜻이에요.' },
  { hanja: '信', sound: '신', meaning: '믿을', strokes: 9, radical: '人(사람 인)', level: '보통', examples: ['信義(신의)', '自信(자신)'], desc: '믿음을 뜻해요.' },
  { hanja: '義', sound: '의', meaning: '옳을', strokes: 13, radical: '羊(양 양)', level: '심화', examples: ['信義(신의)', '正義(정의)'], desc: '옳은 도리를 뜻해요.' },
  { hanja: '禮', sound: '례', meaning: '예도', strokes: 18, radical: '示(보일 시)', level: '심화', examples: ['敬禮(경례)', '禮節(예절)'], desc: '예절, 예의를 뜻해요. 단어 첫머리에서는 "예"로 읽어요.' },
  { hanja: '智', sound: '지', meaning: '슬기', strokes: 12, radical: '日(날 일)', level: '심화', examples: ['智力(지력)', '智者(지자)'], desc: '슬기, 지혜를 뜻해요.' },
  { hanja: '仁', sound: '인', meaning: '어질', strokes: 4, radical: '人(사람 인)', level: '기초', examples: ['仁愛(인애)', '仁者(인자)'], desc: '어진 마음을 뜻해요.' },
  { hanja: '誠', sound: '성', meaning: '정성', strokes: 14, radical: '言(말씀 언)', level: '심화', examples: ['誠實(성실)', '誠意(성의)'], desc: '정성스럽고 참된 마음이에요.' },
  { hanja: '敬', sound: '경', meaning: '공경', strokes: 12, radical: '攴(칠 복)', level: '심화', examples: ['敬禮(경례)', '敬愛(경애)'], desc: '높이어 존경한다는 뜻이에요.' },
  { hanja: '善', sound: '선', meaning: '착할', strokes: 12, radical: '口(입 구)', level: '심화', examples: ['善意(선의)', '善惡(선악)'], desc: '착하고 좋다는 뜻이에요.' },
  { hanja: '惡', sound: '악', meaning: '악할', strokes: 12, radical: '心(마음 심)', level: '심화', examples: ['惡意(악의)', '善惡(선악)'], desc: '악하고 나쁘다는 뜻이에요. "미워할 오"로도 읽어요.' },
  { hanja: '美', sound: '미', meaning: '아름다울', strokes: 9, radical: '羊(양 양)', level: '보통', examples: ['美人(미인)', '美術(미술)'], desc: '아름답다는 뜻이에요.' },
  { hanja: '好', sound: '호', meaning: '좋을', strokes: 6, radical: '女(계집 녀)', level: '기초', examples: ['好意(호의)', '好感(호감)'], desc: '좋아하다, 좋다는 뜻이에요.' },
  { hanja: '同', sound: '동', meaning: '한가지', strokes: 6, radical: '口(입 구)', level: '기초', examples: ['同生(동생)', '同學(동학)'], desc: '같다, 함께라는 뜻이에요.' },
  { hanja: '苦', sound: '고', meaning: '쓸', strokes: 8, radical: '艸(풀 초)', level: '보통', examples: ['苦生(고생)', '苦行(고행)'], desc: '쓰다, 괴롭다는 뜻이에요.' },
  { hanja: '甘', sound: '감', meaning: '달', strokes: 5, radical: '甘(달 감)', level: '기초', examples: ['甘味(감미)', '甘草(감초)'], desc: '달다, 달게 여긴다는 뜻이에요.' },
  { hanja: '盡', sound: '진', meaning: '다할', strokes: 14, radical: '皿(그릇 명)', level: '심화', examples: ['盡力(진력)', '無盡(무진)'], desc: '다하다, 끝나다는 뜻이에요.' },
  { hanja: '來', sound: '래', meaning: '올', strokes: 8, radical: '人(사람 인)', level: '보통', examples: ['來日(내일)', '來年(내년)'], desc: '오다는 뜻이에요. 단어 첫머리에서는 "내"로 읽어요.' },
  { hanja: '有', sound: '유', meaning: '있을', strokes: 6, radical: '月(달 월)', level: '기초', examples: ['有名(유명)', '有力(유력)'], desc: '있다는 뜻이에요.' },
  { hanja: '無', sound: '무', meaning: '없을', strokes: 12, radical: '火(불 화)', level: '심화', examples: ['無事(무사)', '無名(무명)'], desc: '없다는 뜻이에요. 有의 반대말이에요.' },
  { hanja: '備', sound: '비', meaning: '갖출', strokes: 12, radical: '人(사람 인)', level: '심화', examples: ['準備(준비)', '對備(대비)'], desc: '미리 갖춘다는 뜻이에요.' },
  { hanja: '患', sound: '환', meaning: '근심', strokes: 11, radical: '心(마음 심)', level: '보통', examples: ['患者(환자)', '病患(병환)'], desc: '걱정, 근심을 뜻해요.' },

  // ----- 숫자 -----
  { hanja: '一', sound: '일', meaning: '한', strokes: 1, radical: '一(한 일)', level: '기초', examples: ['一生(일생)', '一日(일일)'], desc: '숫자 1이에요.' },
  { hanja: '二', sound: '이', meaning: '두', strokes: 2, radical: '二(두 이)', level: '기초', examples: ['二月(이월)', '二重(이중)'], desc: '숫자 2예요.' },
  { hanja: '三', sound: '삼', meaning: '석', strokes: 3, radical: '一(한 일)', level: '기초', examples: ['三月(삼월)', '三國(삼국)'], desc: '숫자 3이에요.' },
  { hanja: '四', sound: '사', meaning: '넉', strokes: 5, radical: '囗(에운담)', level: '기초', examples: ['四方(사방)', '四月(사월)'], desc: '숫자 4예요.' },
  { hanja: '五', sound: '오', meaning: '다섯', strokes: 4, radical: '二(두 이)', level: '기초', examples: ['五月(오월)', '五色(오색)'], desc: '숫자 5예요.' },
  { hanja: '六', sound: '륙', meaning: '여섯', strokes: 4, radical: '八(여덟 팔)', level: '기초', examples: ['六月(유월)', '六十(육십)'], desc: '숫자 6이에요. 六月은 "유월"로 읽는 점에 주의해요.' },
  { hanja: '七', sound: '칠', meaning: '일곱', strokes: 2, radical: '一(한 일)', level: '기초', examples: ['七月(칠월)', '七日(칠일)'], desc: '숫자 7이에요.' },
  { hanja: '八', sound: '팔', meaning: '여덟', strokes: 2, radical: '八(여덟 팔)', level: '기초', examples: ['八月(팔월)', '八方(팔방)'], desc: '숫자 8이에요.' },
  { hanja: '九', sound: '구', meaning: '아홉', strokes: 2, radical: '乙(새 을)', level: '기초', examples: ['九月(구월)', '九十(구십)'], desc: '숫자 9예요.' },
  { hanja: '十', sound: '십', meaning: '열', strokes: 2, radical: '十(열 십)', level: '기초', examples: ['十月(시월)', '十字(십자)'], desc: '숫자 10이에요. 十月은 "시월"로 읽는 점에 주의해요.' },
  { hanja: '百', sound: '백', meaning: '일백', strokes: 6, radical: '白(흰 백)', level: '기초', examples: ['百年(백년)', '百日(백일)'], desc: '숫자 100이에요.' },
  { hanja: '千', sound: '천', meaning: '일천', strokes: 3, radical: '十(열 십)', level: '기초', examples: ['千年(천년)', '千金(천금)'], desc: '숫자 1000이에요.' },

  // ----- 사자성어·한자어에 자주 나오는 한자 -----
  { hanja: '石', sound: '석', meaning: '돌', strokes: 5, radical: '石(돌 석)', level: '기초', examples: ['石山(석산)', '木石(목석)'], desc: '돌을 뜻해요.' },
  { hanja: '鳥', sound: '조', meaning: '새', strokes: 11, radical: '鳥(새 조)', level: '보통', examples: ['白鳥(백조)', '花鳥(화조)'], desc: '새를 뜻해요.' },
  { hanja: '自', sound: '자', meaning: '스스로', strokes: 6, radical: '自(스스로 자)', level: '기초', examples: ['自然(자연)', '自信(자신)'], desc: '스스로, 저절로를 뜻해요.' },
  { hanja: '然', sound: '연', meaning: '그러할', strokes: 12, radical: '火(불 화)', level: '심화', examples: ['自然(자연)', '天然(천연)'], desc: '그러하다, 그러한 모양을 뜻해요.' },
  { hanja: '業', sound: '업', meaning: '업', strokes: 13, radical: '木(나무 목)', level: '심화', examples: ['農業(농업)', '工業(공업)'], desc: '일, 직업, 지은 행동의 결과를 뜻해요.' },
  { hanja: '得', sound: '득', meaning: '얻을', strokes: 11, radical: '彳(두인변)', level: '보통', examples: ['得失(득실)', '得意(득의)'], desc: '얻는다는 뜻이에요.' },
  { hanja: '器', sound: '기', meaning: '그릇', strokes: 16, radical: '口(입 구)', level: '심화', examples: ['食器(식기)', '樂器(악기)'], desc: '그릇, 도구를 뜻해요.' },
  { hanja: '成', sound: '성', meaning: '이룰', strokes: 6, radical: '戈(창 과)', level: '기초', examples: ['成功(성공)', '成長(성장)'], desc: '이룬다는 뜻이에요.' },
  { hanja: '晩', sound: '만', meaning: '늦을', strokes: 11, radical: '日(날 일)', level: '보통', examples: ['晩年(만년)', '晩秋(만추)'], desc: '늦다, 저녁을 뜻해요.' },
  { hanja: '聞', sound: '문', meaning: '들을', strokes: 14, radical: '耳(귀 이)', level: '심화', examples: ['新聞(신문)', '見聞(견문)'], desc: '듣는다는 뜻이에요.' },
  { hanja: '見', sound: '견', meaning: '볼', strokes: 7, radical: '見(볼 견)', level: '기초', examples: ['意見(의견)', '見聞(견문)'], desc: '본다는 뜻이에요.' },
  { hanja: '如', sound: '여', meaning: '같을', strokes: 6, radical: '女(계집 녀)', level: '기초', examples: ['如前(여전)', '如一(여일)'], desc: '같다는 뜻이에요.' },
  { hanja: '不', sound: '불', meaning: '아닐', strokes: 4, radical: '一(한 일)', level: '기초', examples: ['不安(불안)', '不正(부정)'], desc: '아니다는 뜻의 부정어예요. 뒤에 ㄷ·ㅈ이 오면 "부"로 읽어요.' },
  { hanja: '溫', sound: '온', meaning: '따뜻할', strokes: 13, radical: '水(물 수)', level: '심화', examples: ['溫情(온정)', '溫水(온수)'], desc: '따뜻하다는 뜻이에요. 溫故知新에서는 "익히다"의 뜻으로도 써요.' },
  { hanja: '故', sound: '고', meaning: '연고', strokes: 9, radical: '攴(칠 복)', level: '보통', examples: ['事故(사고)', '故事(고사)'], desc: '옛, 까닭, 일을 뜻해요. 溫故知新에서는 "옛것"이라는 뜻이에요.' },
  { hanja: '知', sound: '지', meaning: '알', strokes: 8, radical: '矢(화살 시)', level: '보통', examples: ['知識(지식)', '知人(지인)'], desc: '안다는 뜻이에요.' },
  { hanja: '新', sound: '신', meaning: '새', strokes: 13, radical: '斤(도끼 근)', level: '심화', examples: ['新聞(신문)', '新年(신년)'], desc: '새롭다는 뜻이에요.' },
  { hanja: '古', sound: '고', meaning: '예', strokes: 5, radical: '口(입 구)', level: '기초', examples: ['古代(고대)', '古今(고금)'], desc: '옛날, 오래됨을 뜻해요.' },
  { hanja: '今', sound: '금', meaning: '이제', strokes: 4, radical: '人(사람 인)', level: '기초', examples: ['今日(금일)', '古今(고금)'], desc: '지금, 오늘을 뜻해요.' },

  // ----- 시간·방향 -----
  { hanja: '時', sound: '시', meaning: '때', strokes: 10, radical: '日(날 일)', level: '보통', examples: ['時間(시간)', '時代(시대)'], desc: '때, 시간을 뜻해요.' },
  { hanja: '間', sound: '간', meaning: '사이', strokes: 12, radical: '門(문 문)', level: '심화', examples: ['時間(시간)', '人間(인간)'], desc: '사이, 동안을 뜻해요.' },
  { hanja: '年', sound: '년', meaning: '해', strokes: 6, radical: '干(방패 간)', level: '기초', examples: ['新年(신년)', '年間(연간)'], desc: '한 해를 뜻해요. 단어 첫머리에서는 "연"으로 읽어요.' },
  { hanja: '方', sound: '방', meaning: '모', strokes: 4, radical: '方(모 방)', level: '기초', examples: ['方向(방향)', '四方(사방)'], desc: '모, 방향, 방법을 뜻해요.' },
  { hanja: '東', sound: '동', meaning: '동녘', strokes: 8, radical: '木(나무 목)', level: '보통', examples: ['東西(동서)', '東海(동해)'], desc: '동쪽을 뜻해요.' },
  { hanja: '西', sound: '서', meaning: '서녘', strokes: 6, radical: '襾(덮을 아)', level: '기초', examples: ['東西(동서)', '西海(서해)'], desc: '서쪽을 뜻해요.' },
  { hanja: '南', sound: '남', meaning: '남녘', strokes: 9, radical: '十(열 십)', level: '보통', examples: ['南北(남북)', '南山(남산)'], desc: '남쪽을 뜻해요.' },
  { hanja: '北', sound: '북', meaning: '북녘', strokes: 5, radical: '匕(비수 비)', level: '기초', examples: ['南北(남북)', '北風(북풍)'], desc: '북쪽을 뜻해요.' },

  // ----- 자연·환경 -----
  { hanja: '花', sound: '화', meaning: '꽃', strokes: 7, radical: '艸(풀 초)', level: '기초', examples: ['花草(화초)', '花木(화목)'], desc: '꽃을 뜻해요.' },
  { hanja: '草', sound: '초', meaning: '풀', strokes: 9, radical: '艸(풀 초)', level: '보통', examples: ['草木(초목)', '花草(화초)'], desc: '풀을 뜻해요.' },
  { hanja: '林', sound: '림', meaning: '수풀', strokes: 8, radical: '木(나무 목)', level: '보통', examples: ['山林(산림)', '林業(임업)'], desc: '나무가 많은 숲을 뜻해요. 단어 첫머리에서는 "임"으로 읽어요.' },
  { hanja: '江', sound: '강', meaning: '강', strokes: 6, radical: '水(물 수)', level: '기초', examples: ['江山(강산)', '江村(강촌)'], desc: '강을 뜻해요.' },
  { hanja: '海', sound: '해', meaning: '바다', strokes: 10, radical: '水(물 수)', level: '보통', examples: ['海水(해수)', '東海(동해)'], desc: '바다를 뜻해요.' },
  { hanja: '空', sound: '공', meaning: '빌', strokes: 8, radical: '穴(구멍 혈)', level: '보통', examples: ['空氣(공기)', '空間(공간)'], desc: '비어 있다, 하늘을 뜻해요.' },
  { hanja: '氣', sound: '기', meaning: '기운', strokes: 10, radical: '气(기운 기)', level: '보통', examples: ['空氣(공기)', '氣力(기력)'], desc: '기운, 공기를 뜻해요.' },
  { hanja: '風', sound: '풍', meaning: '바람', strokes: 9, radical: '風(바람 풍)', level: '보통', examples: ['北風(북풍)', '風力(풍력)'], desc: '바람을 뜻해요.' },
  { hanja: '雨', sound: '우', meaning: '비', strokes: 8, radical: '雨(비 우)', level: '보통', examples: ['雨水(우수)', '雨天(우천)'], desc: '비를 뜻해요.' },
  { hanja: '光', sound: '광', meaning: '빛', strokes: 6, radical: '儿(어진사람 인)', level: '기초', examples: ['日光(일광)', '月光(월광)'], desc: '빛을 뜻해요.' },
  { hanja: '色', sound: '색', meaning: '빛', strokes: 6, radical: '色(빛 색)', level: '기초', examples: ['五色(오색)', '色彩(색채)'], desc: '빛깔을 뜻해요. 光(빛 광)과 헷갈리지 않게 주의해요.' },
  { hanja: '動', sound: '동', meaning: '움직일', strokes: 11, radical: '力(힘 력)', level: '보통', examples: ['動物(동물)', '活動(활동)'], desc: '움직인다는 뜻이에요.' },
  { hanja: '物', sound: '물', meaning: '물건', strokes: 8, radical: '牛(소 우)', level: '보통', examples: ['動物(동물)', '植物(식물)'], desc: '물건, 생물을 뜻해요.' },
  { hanja: '植', sound: '식', meaning: '심을', strokes: 12, radical: '木(나무 목)', level: '심화', examples: ['植物(식물)', '植木(식목)'], desc: '나무를 심는다는 뜻이에요.' },
  { hanja: '食', sound: '식', meaning: '밥', strokes: 9, radical: '食(밥 식)', level: '보통', examples: ['食事(식사)', '食水(식수)'], desc: '먹다, 밥을 뜻해요.' },
  { hanja: '道', sound: '도', meaning: '길', strokes: 12, radical: '辵(쉬엄쉬엄 갈 착)', level: '심화', examples: ['道路(도로)', '孝道(효도)'], desc: '길, 도리를 뜻해요.' },
  { hanja: '路', sound: '로', meaning: '길', strokes: 13, radical: '足(발 족)', level: '심화', examples: ['道路(도로)', '路上(노상)'], desc: '사람이나 차가 다니는 길을 뜻해요.' },

  // ----- 사회·생활 -----
  { hanja: '工', sound: '공', meaning: '장인', strokes: 3, radical: '工(장인 공)', level: '기초', examples: ['工事(공사)', '工業(공업)'], desc: '물건을 만드는 일, 장인을 뜻해요.' },
  { hanja: '農', sound: '농', meaning: '농사', strokes: 13, radical: '辰(별 진)', level: '심화', examples: ['農業(농업)', '農村(농촌)'], desc: '농사를 뜻해요.' },
  { hanja: '商', sound: '상', meaning: '장사', strokes: 11, radical: '口(입 구)', level: '보통', examples: ['商業(상업)', '商人(상인)'], desc: '장사, 물건을 사고파는 일을 뜻해요.' },
  { hanja: '市', sound: '시', meaning: '저자', strokes: 5, radical: '巾(수건 건)', level: '기초', examples: ['市民(시민)', '市場(시장)'], desc: '시장, 도시를 뜻해요.' },
  { hanja: '社', sound: '사', meaning: '모일', strokes: 8, radical: '示(보일 시)', level: '보통', examples: ['社會(사회)', '會社(회사)'], desc: '모임, 단체를 뜻해요.' },
  { hanja: '會', sound: '회', meaning: '모일', strokes: 13, radical: '曰(가로 왈)', level: '심화', examples: ['社會(사회)', '會話(회화)'], desc: '모이다, 만나다를 뜻해요.' },
  { hanja: '話', sound: '화', meaning: '말씀', strokes: 13, radical: '言(말씀 언)', level: '심화', examples: ['會話(회화)', '對話(대화)'], desc: '말, 이야기를 뜻해요.' },
  { hanja: '言', sound: '언', meaning: '말씀', strokes: 7, radical: '言(말씀 언)', level: '기초', examples: ['言語(언어)', '言行(언행)'], desc: '말, 말하다를 뜻해요.' },
  { hanja: '語', sound: '어', meaning: '말씀', strokes: 14, radical: '言(말씀 언)', level: '심화', examples: ['言語(언어)', '國語(국어)'], desc: '말, 언어를 뜻해요.' },
  { hanja: '讀', sound: '독', meaning: '읽을', strokes: 22, radical: '言(말씀 언)', level: '심화', examples: ['讀書(독서)', '讀者(독자)'], desc: '읽는다는 뜻이에요. 획수가 많아 쓰기 어려운 한자예요.' },
  { hanja: '書', sound: '서', meaning: '글', strokes: 10, radical: '曰(가로 왈)', level: '보통', examples: ['讀書(독서)', '書堂(서당)'], desc: '글, 책, 글씨를 쓰다를 뜻해요.' },
  { hanja: '字', sound: '자', meaning: '글자', strokes: 6, radical: '子(아들 자)', level: '기초', examples: ['文字(문자)', '漢字(한자)'], desc: '글자를 뜻해요.' },
  { hanja: '室', sound: '실', meaning: '집', strokes: 9, radical: '宀(갓머리)', level: '보통', examples: ['敎室(교실)', '室內(실내)'], desc: '집, 방을 뜻해요.' },
  { hanja: '敎', sound: '교', meaning: '가르칠', strokes: 11, radical: '攴(칠 복)', level: '보통', examples: ['敎室(교실)', '敎育(교육)'], desc: '가르친다는 뜻이에요.' },
  { hanja: '習', sound: '습', meaning: '익힐', strokes: 11, radical: '羽(깃 우)', level: '보통', examples: ['學習(학습)', '自習(자습)'], desc: '익힌다는 뜻이에요.' },
  { hanja: '勉', sound: '면', meaning: '힘쓸', strokes: 9, radical: '力(힘 력)', level: '보통', examples: ['勉學(면학)', '勤勉(근면)'], desc: '힘써 노력한다는 뜻이에요.' },
  { hanja: '力', sound: '력', meaning: '힘', strokes: 2, radical: '力(힘 력)', level: '기초', examples: ['學力(학력)', '體力(체력)'], desc: '힘을 뜻해요. 단어 첫머리에서는 "역"으로 읽어요.' },
  { hanja: '事', sound: '사', meaning: '일', strokes: 8, radical: '亅(갈고리 궐)', level: '보통', examples: ['工事(공사)', '食事(식사)'], desc: '일, 사건을 뜻해요.' },
  { hanja: '理', sound: '리', meaning: '다스릴', strokes: 11, radical: '玉(구슬 옥)', level: '보통', examples: ['理由(이유)', '地理(지리)'], desc: '다스리다, 이치를 뜻해요. 단어 첫머리에서는 "이"로 읽어요.' },
  { hanja: '問', sound: '문', meaning: '물을', strokes: 11, radical: '口(입 구)', level: '보통', examples: ['問答(문답)', '質問(질문)'], desc: '묻는다는 뜻이에요.' },
  { hanja: '答', sound: '답', meaning: '대답', strokes: 12, radical: '竹(대 죽)', level: '심화', examples: ['問答(문답)', '正答(정답)'], desc: '대답, 답을 뜻해요.' },
  { hanja: '安', sound: '안', meaning: '편안', strokes: 6, radical: '宀(갓머리)', level: '기초', examples: ['安全(안전)', '平安(평안)'], desc: '편안하다는 뜻이에요.' },
  { hanja: '全', sound: '전', meaning: '온전할', strokes: 6, radical: '入(들 입)', level: '기초', examples: ['安全(안전)', '全國(전국)'], desc: '온전하다, 모두를 뜻해요.' },
  { hanja: '平', sound: '평', meaning: '평평할', strokes: 5, radical: '干(방패 간)', level: '기초', examples: ['平和(평화)', '公平(공평)'], desc: '평평하다, 고르다를 뜻해요.' },
  { hanja: '和', sound: '화', meaning: '화할', strokes: 8, radical: '口(입 구)', level: '보통', examples: ['平和(평화)', '調和(조화)'], desc: '화목하다, 서로 맞는다는 뜻이에요.' },
  { hanja: '公', sound: '공', meaning: '공평할', strokes: 4, radical: '八(여덟 팔)', level: '기초', examples: ['公平(공평)', '公正(공정)'], desc: '공평하다, 여럿이 함께한다는 뜻이에요.' },
  { hanja: '王', sound: '왕', meaning: '임금', strokes: 4, radical: '玉(구슬 옥)', level: '기초', examples: ['國王(국왕)', '王國(왕국)'], desc: '임금을 뜻해요.' },
  { hanja: '民', sound: '민', meaning: '백성', strokes: 5, radical: '氏(성씨 씨)', level: '기초', examples: ['國民(국민)', '市民(시민)'], desc: '백성, 사람들을 뜻해요.' },
  { hanja: '主', sound: '주', meaning: '주인', strokes: 5, radical: '丶(점 주)', level: '기초', examples: ['主人(주인)', '民主(민주)'], desc: '주인, 중심이 되는 것을 뜻해요.' },
  { hanja: '衣', sound: '의', meaning: '옷', strokes: 6, radical: '衣(옷 의)', level: '기초', examples: ['衣食(의식)', '白衣(백의)'], desc: '옷을 뜻해요.' },
  { hanja: '住', sound: '주', meaning: '살', strokes: 7, radical: '人(사람 인)', level: '기초', examples: ['住民(주민)', '住所(주소)'], desc: '머물러 산다는 뜻이에요.' },
  { hanja: '活', sound: '활', meaning: '살', strokes: 9, radical: '水(물 수)', level: '보통', examples: ['生活(생활)', '活動(활동)'], desc: '살아 움직인다는 뜻이에요.' },
  { hanja: '重', sound: '중', meaning: '무거울', strokes: 9, radical: '里(마을 리)', level: '보통', examples: ['重要(중요)', '重力(중력)'], desc: '무겁다, 중요하다는 뜻이에요.' },
  { hanja: '要', sound: '요', meaning: '요긴할', strokes: 9, radical: '襾(덮을 아)', level: '보통', examples: ['重要(중요)', '要點(요점)'], desc: '중요하다, 필요하다는 뜻이에요.' },
  { hanja: '長', sound: '장', meaning: '긴', strokes: 8, radical: '長(길 장)', level: '보통', examples: ['校長(교장)', '成長(성장)'], desc: '길다, 어른, 자라다를 뜻해요.' },
  { hanja: '高', sound: '고', meaning: '높을', strokes: 10, radical: '高(높을 고)', level: '보통', examples: ['高山(고산)', '高空(고공)'], desc: '높다는 뜻이에요.' },
  { hanja: '立', sound: '립', meaning: '설', strokes: 5, radical: '立(설 립)', level: '기초', examples: ['自立(자립)', '立春(입춘)'], desc: '선다는 뜻이에요. 단어 첫머리에서는 "입"으로 읽어요.' },
  { hanja: '出', sound: '출', meaning: '날', strokes: 5, radical: '凵(위튼입구몸)', level: '기초', examples: ['出入(출입)', '出生(출생)'], desc: '나가다, 나오다는 뜻이에요.' },
  { hanja: '入', sound: '입', meaning: '들', strokes: 2, radical: '入(들 입)', level: '기초', examples: ['出入(출입)', '入學(입학)'], desc: '들어간다는 뜻이에요.' },
  { hanja: '門', sound: '문', meaning: '문', strokes: 8, radical: '門(문 문)', level: '보통', examples: ['校門(교문)', '大門(대문)'], desc: '문을 뜻해요.' },
  { hanja: '族', sound: '족', meaning: '겨레', strokes: 11, radical: '方(모 방)', level: '보통', examples: ['家族(가족)', '民族(민족)'], desc: '겨레, 같은 혈통의 무리를 뜻해요.' },
  { hanja: '孫', sound: '손', meaning: '손자', strokes: 10, radical: '子(아들 자)', level: '보통', examples: ['子孫(자손)', '孫子(손자)'], desc: '손자, 후손을 뜻해요.' },
  { hanja: '老', sound: '로', meaning: '늙을', strokes: 6, radical: '老(늙을 로)', level: '기초', examples: ['老人(노인)', '老少(노소)'], desc: '늙다는 뜻이에요. 단어 첫머리에서는 "노"로 읽어요.' },
  { hanja: '少', sound: '소', meaning: '적을', strokes: 4, radical: '小(작을 소)', level: '기초', examples: ['老少(노소)', '少年(소년)'], desc: '적다, 젊다는 뜻이에요.' },
  { hanja: '春', sound: '춘', meaning: '봄', strokes: 9, radical: '日(날 일)', level: '보통', examples: ['立春(입춘)', '春秋(춘추)'], desc: '봄을 뜻해요.' },
  { hanja: '夏', sound: '하', meaning: '여름', strokes: 10, radical: '夊(천천히걸을 쇠)', level: '보통', examples: ['立夏(입하)', '初夏(초하)'], desc: '여름을 뜻해요.' },
  { hanja: '秋', sound: '추', meaning: '가을', strokes: 9, radical: '禾(벼 화)', level: '보통', examples: ['晩秋(만추)', '春秋(춘추)'], desc: '가을을 뜻해요.' },
  { hanja: '冬', sound: '동', meaning: '겨울', strokes: 5, radical: '冫(이수변)', level: '기초', examples: ['立冬(입동)', '冬至(동지)'], desc: '겨울을 뜻해요.' },

  // ----- 사자성어에 쓰이는 추가 한자 -----
  { hanja: '樂', sound: '락', meaning: '즐길', strokes: 15, radical: '木(나무 목)', level: '심화', examples: ['同樂(동락)', '樂器(악기)'], desc: '"즐길 락"으로 읽고, 樂器처럼 음악과 관련되면 "악"으로 읽어요.' },
  { hanja: '口', sound: '구', meaning: '입', strokes: 3, radical: '口(입 구)', level: '기초', examples: ['入口(입구)', '食口(식구)'], desc: '입을 뜻해요.' },
  { hanja: '手', sound: '수', meaning: '손', strokes: 4, radical: '手(손 수)', level: '기초', examples: ['手足(수족)', '手工(수공)'], desc: '손을 뜻해요.' },
  { hanja: '實', sound: '실', meaning: '열매', strokes: 14, radical: '宀(갓머리)', level: '심화', examples: ['誠實(성실)', '實力(실력)'], desc: '열매, 참됨, 실제를 뜻해요.' },
  { hanja: '意', sound: '의', meaning: '뜻', strokes: 13, radical: '心(마음 심)', level: '심화', examples: ['意見(의견)', '好意(호의)'], desc: '뜻, 마음속 생각을 뜻해요.' },
  { hanja: '化', sound: '화', meaning: '될', strokes: 4, radical: '匕(비수 비)', level: '기초', examples: ['文化(문화)', '變化(변화)'], desc: '되다, 변하다는 뜻이에요.' },
];

// id 붙이기: h001, h002 ...
export const HANJA_LIST = RAW_HANJA.map((item, index) => ({
  id: `h${String(index + 1).padStart(3, '0')}`,
  ...item,
}));

// 한자 글자로 빠르게 찾기 위한 사전 { '學': {...}, '校': {...} }
export const HANJA_MAP = Object.fromEntries(HANJA_LIST.map((item) => [item.hanja, item]));

/** 한자 한 글자의 정보 꺼내기 (없으면 undefined) */
export function getHanjaByChar(char) {
  return HANJA_MAP[char];
}

/** "뜻 + 음" 글자 만들기 → '배울 학' */
export function getHanjaLabel(item) {
  return `${item.meaning} ${item.sound}`;
}

/**
 * 한자어(여러 글자)를 글자별 음과 뜻 목록으로 바꾸기
 *   makeParts('學校') → [{ char:'學', sound:'학', meaning:'배울' }, { char:'校', sound:'교', meaning:'학교' }]
 * ※ 한자 학습 데이터에 없는 글자는 건너뛰지 않고 음·뜻을 빈 글자로 둡니다. (checkData 로 검사)
 */
export function makeParts(text) {
  return [...text].map((char) => {
    const info = HANJA_MAP[char];
    return { char, sound: info ? info.sound : '', meaning: info ? info.meaning : '' };
  });
}
