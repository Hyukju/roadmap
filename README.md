# css/js 로 만든 로드맵

### 행과 열로 구성 
- 행 : roadmap.js -> initRoadmap -> semester
- 열 : roadmap.js -> initRoadmap -> curriculum

### 행 구성 
- { id: <string>, name: <string>, sem: [<string: semester value>], parents: [<이전 id>], type:<string>: row:<int> }
- id / name은 이미지의 문자 동일해도 상관없음
- sem: 학기 열에 해당 복수 열을 가질 경우 []로 여러 값을 가질 수 있음 
- parents: 화살표를 표시하기 위해 사용 []로 여러 값을 가질 수 있음
- type: 셀의 형태를 정의, core, advanced, design, 정의가 되지 않을 경우 일반으로 표시됨 
- row: 행의 위치 1 부터 시작
- 예) 
```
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
