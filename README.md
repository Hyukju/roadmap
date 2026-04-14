# 🚀 교과과정 로드맵 시스템 (Roadmap System)

이 시스템은 **CSS Grid**와 **SVG**를 사용하여 학과별 교과과정과 과목 간의 선후수 관계(Prerequisites)를 시각화합니다.

---

## 📌 데이터 구조 (Curriculum Data)

로드맵의 모든 데이터는 `curriculum` 객체 배열로 관리됩니다. 각 객체는 로드맵상의 하나의 '과목 카드'를 생성합니다.

### 속성 상세 (Properties)

| 속성 | 타입 | 필수 | 설명 |
| :--- | :--- | :---: | :--- |
| **id** | `string` | ✅ | 과목의 고유 식별자 (화살표 연결 시 기준점) |
| **name** | `string` | ✅ | 화면에 표시될 과목 명칭 |
| **sem** | `string` \| `array` | ✅ | 배치될 학기 (`1-1` ~ `4-2`). 여러 학기에 걸칠 경우 `["3-1", "3-2"]` 사용 |
| **parents** | `array` | - | 선수 과목의 `id` 목록. 입력 시 시작 과목부터 화살표가 자동 연결됨 |
| **type** | `string` | - | 셀 스타일 (`required`, `core`, `advanced`, `design`). 미지정 시 일반 표시 |
| **row** | `number` | ✅ | 세로 행 위치 (1부터 시작하며, 숫자가 클수록 아래에 배치) |

---

## 📝 코드 작성 예시

새로운 과목을 추가하거나 수정할 때 아래 형식을 복사하여 사용하세요.

```javascript
const curriculum = [
    // 1. 일반적인 단일 과목
    { id: "수학1", name: "수학1", sem: "1-1", type: "required", row: 1 },

    // 2. 선수 과목으로부터 화살표를 받는 과목
    { id: "기초전자수학", name: "기초전자수학", sem: "1-2", parents: ["수학1"], row: 1 },

    // 3. 여러 학기(컬럼)를 차지하는 과목
    { id: "지능시스템개론", name: "지능시스템개론", sem: ["3-1", "3-2"], type: "advanced", row: 3 },

    // 4. 여러 개의 선수 과목을 가지는 경우
    { 
        id: "논리회로", 
        name: "논리회로", 
        sem: "2-1", 
        type: "core", 
        parents: ["기초전자수학", "공학수학1"], 
        row: 1 
    }
];
```

## 🎨 로드맵 레이아웃
시스템은 8개의 컬럼(1학년 1학기 ~ 4학년 2학기)으로 구성되며, 각 과목은 지정된 row 값에 따라 배치됩니다.

### 1. 학기 구성 (Column)
- 1-1, 1-2, 2-1, 2-2, 3-1, 3-2, 4-1, 4-2
- roadmap.js의 semester 수정 가능 

### 2. 범례 (Legend)
- 🟡 전공필수: 이수 필수 과목
- 🔵 전공핵심: 전공의 근간이 되는 과목
- 🟣 전공심화: 심화 기술 및 이론
- 🟢 설계과목: 종합설계 및 실무 프로젝트
- ⚪ 일반전공: 선택 전공 과목

## 예제 및 결과 그림 

```javascript
const curriculum = [
    { id: "수학1", name: "수학1", sem: "1-1", type: "required" , row:1  },
    { id: "물리학1", name: "물리학1", sem: "1-1", type: "required", row:2},

    { id: "기초전자수학", name: "기초전자수학", sem: "1-2", parents: ["수학1"], row:1 },
    { id: "기초전자물리학", name: "기초전자물리학", sem: "1-2", parents: ["물리학1"], row:2 },
    { id: "C프로그래밍과실습", name: "C프로그래밍과실습", sem: "1-2", parents: ["컴퓨터학개론"], row:4},
    { id: "공학수학1", name: "공학수학1", sem: "1-2", row:7},
    { id: "기초전자실험및설계", name: "기초전자실험및설계", sem: "1-2", row:8},

    { id: "논리회로", name: "논리회로", sem: "2-1", type: "core", parents: ["기초전자수학","기초전자물리학","C프로그래밍과실습","공학수학1","기초전자실험및설계"], row:1 },
    { id: "인공지능기초와활용", name: "인공지능기초와활용", sem: "2-1", row:3},
    { id: "파이썬프로그래밍", name: "파이썬프로그래밍", sem: "2-1", parents: ["C프로그래밍과실습"], row:4},
    { id: "선형대수", name: "선형대수", sem: "2-1", parents: ["공학수학1"], row:7},
    { id: "전자공학실험1", name: "전자공학실험1", sem: "2-1", parents: ["기초전자실험및설계"], type: "required", row:8},
    
    { id: "이산수학", name: "이산수학", sem: "2-2", parents: ["선형대수"], row:5 },
    { id: "신호및시스템", name: "신호및시스템", sem: "2-2", parents: ["선형대수"], row:6 },
    { id: "수치해석", name: "수치해석", sem: "2-2", parents: ["선형대수"], row:7 },
    { id: "전자공학실험2", name: "전자공학실험2", sem: "2-2", type: "required", parents: ["전자공학실험1"], row:8},

    { id: "논리회로설계", name: "논리회로설계", sem: "3-1", type: "core", parents: ["논리회로"], row:1 },
    { id: "지능시스템개론", name: "지능시스템개론", sem: ["3-1", "3-2"], type: "advanced", parents: ["인공지능기초와활용"], row:3 },
    { id: "알고리즘1", name: "알고리즘1", sem: ["3-1", "3-2"], type: "advanced", parents: ["파이썬프로그래밍"], row:4 },
    { id: "딥러닝", name: "딥러닝", sem: "3-1", type: "advanced", parents: ["알고리즘1"], row:5 },
    { id: "딥러닝프로그램실습", name: "딥러닝프로그램실습", sem: "3-1", type: "advanced", parents: ["딥러닝"], row:6 },
    { id: "확률과정", name: "확률과정", sem: "3-1", type: "", parents: ["이산수학", "신호및시스템", "수치해석"], row:7 },

    { id: "영상처리", name: "영상처리", sem: "3-2", type: "advanced", parents: ["확률과정"], row:7 },

    { id: "디지털신호해석", name: "디지털신호해석", sem: ["4-1", "4-2"], type: "", parents: ["논리회로설계"], row:1},
    { id: "디지털신호처리실험", name: "디지털신호처리실험", sem: ["4-1", "4-2"], type: "", parents: ["논리회로설계"], row:2 },
    { id: "기계학습시스템설계", name: "기계학습시스템설계", sem: ["4-1", "4-2"], type: "", parents: ["지능시스템개론", "알고리즘1"], row:3 },
    { id: "사물컴퓨팅시스템설계", name: "사물컴퓨팅시스템설계", sem: ["4-1", "4-2"], type: "", parents: ["지능시스템개론", "알고리즘1"], row:4 },
    { id: "고급프로그래밍", name: "고급프로그래밍", sem: ["4-1", "4-2"], type: "", parents: ["지능시스템개론", "알고리즘1"], row:5 },
    { id: "컴퓨터비전", name: "컴퓨터비전", sem: ["4-1", "4-2"], type: "", parents: ["영상처리"], row:7 },
    { id: "전자공학종합설계1", name: "전자공학종합설계1", sem: "4-1", type: "design", parents: [""], row:8 },

    { id: "전자공학종합설계2", name: "전자공학종합설계2", sem: "4-2", type: "design", parents: ["전자공학종합설계1"], row:8 },
]
```
<img src=".//images/roadmap.png" width="100%" height="auto">

## 📁 파일 구조
- roadmap.html: 로드맵 데이터 정의 및 초기화 호출
- common/roadmap.js: 로드맵 렌더링 및 하이라이트 로직
- css/roadmap.css: Grid 레이아웃 및 과목별 스타일 정의

## 💡 유지보수 팁
- 과목 추가: curriculum 배열에 새 객체를 추가하고 row 값이 겹치지 않게 배정하세요.
- 화살표 수정: parents 배열에 선수 과목의 id를 추가하면 시스템이 최단 경로로 화살표를 그립니다.
- 폭 조절: roadmap.css의 --cell-w 및 --gap-x 변수를 수정하여 전체 너비를 조절할 수 있습니다.