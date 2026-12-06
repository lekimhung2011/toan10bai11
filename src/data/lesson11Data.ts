export interface TextbookExample {
  name: string;
  problem: string;
  hint: string;
  solution: string;
}

export interface LessonSection {
  id: string;
  title: string;
  page: number;
  theory: string[];
  pitfall: string;
  examples: TextbookExample[];
}

export interface TextbookExercise {
  id: string;
  name: string;
  page: number;
  category: "practice" | "application" | "exercise";
  problem: string;
  hint: string;
  solution: string;
}

export interface MultipleChoiceQuestion {
  id: string;
  level: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TrueFalseStatement {
  text: string;
  isTrue: boolean;
  explanation: string;
}

export interface TrueFalseQuestion {
  id: string;
  level: string;
  stem: string;
  statements: TrueFalseStatement[];
}

export interface ShortAnswerQuestion {
  id: string;
  level: string;
  question: string;
  answer: string;
  acceptedAnswers: string[];
  explanation: string;
}

export interface SpecialCosineItem {
  degree: number;
  cosLatex: string;
  cosNumeric: number;
  note: string;
}

export const SPECIAL_COSINE_TABLE: SpecialCosineItem[] = [
  { degree: 0, cosLatex: "1", cosNumeric: 1, note: "Cùng hướng" },
  { degree: 30, cosLatex: "\\dfrac{\\sqrt{3}}{2}", cosNumeric: Math.sqrt(3) / 2, note: "Góc nhọn" },
  { degree: 45, cosLatex: "\\dfrac{\\sqrt{2}}{2}", cosNumeric: Math.SQRT1_2, note: "Góc nhọn" },
  { degree: 60, cosLatex: "\\dfrac{1}{2}", cosNumeric: 0.5, note: "Góc nhọn" },
  { degree: 90, cosLatex: "0", cosNumeric: 0, note: "Vuông góc" },
  { degree: 120, cosLatex: "-\\dfrac{1}{2}", cosNumeric: -0.5, note: "Góc tù" },
  { degree: 135, cosLatex: "-\\dfrac{\\sqrt{2}}{2}", cosNumeric: -Math.SQRT1_2, note: "Góc tù" },
  { degree: 150, cosLatex: "-\\dfrac{\\sqrt{3}}{2}", cosNumeric: -Math.sqrt(3) / 2, note: "Góc tù" },
  { degree: 180, cosLatex: "-1", cosNumeric: -1, note: "Ngược hướng" },
];

export const FORMULA_CHEAT_SHEET = [
  {
    group: "Định nghĩa & Độ lớn",
    items: [
      { label: "Định nghĩa tích vô hướng", formula: "\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}| \\cdot |\\overrightarrow{v}| \\cdot \\cos(\\overrightarrow{u}, \\overrightarrow{v})" },
      { label: "Bình phương vô hướng", formula: "\\overrightarrow{u}^2 = |\\overrightarrow{u}|^2" },
      { label: "Công cơ học (Vật lí)", formula: "A = |\\overrightarrow{F}| \\cdot |\\overrightarrow{MN}| \\cdot \\cos(\\overrightarrow{F}, \\overrightarrow{MN})" },
    ],
  },
  {
    group: "Biểu thức toạ độ trong Oxy",
    items: [
      { label: "Tích vô hướng theo toạ độ", formula: "\\overrightarrow{u} = (x; y), \\; \\overrightarrow{v} = (x'; y') \\implies \\overrightarrow{u} \\cdot \\overrightarrow{v} = xx' + yy'" },
      { label: "Độ dài vectơ", formula: "|\\overrightarrow{u}| = \\sqrt{x^2 + y^2}" },
      { label: "Côsin góc giữa hai vectơ", formula: "\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = \\dfrac{xx' + yy'}{\\sqrt{x^2 + y^2}\\sqrt{(x')^2 + (y')^2}}" },
      { label: "Điều kiện vuông góc", formula: "\\overrightarrow{u} \\perp \\overrightarrow{v} \\iff \\overrightarrow{u} \\cdot \\overrightarrow{v} = 0 \\iff xx' + yy' = 0" },
    ],
  },
  {
    group: "Tính chất & Hằng đẳng thức vectơ",
    items: [
      { label: "Giao hoán & Phân phối", formula: "\\overrightarrow{u} \\cdot \\overrightarrow{v} = \\overrightarrow{v} \\cdot \\overrightarrow{u}; \\quad \\overrightarrow{u} \\cdot (\\overrightarrow{v} \\pm \\overrightarrow{w}) = \\overrightarrow{u} \\cdot \\overrightarrow{v} \\pm \\overrightarrow{u} \\cdot \\overrightarrow{w}" },
      { label: "Bình phương tổng / hiệu", formula: "(\\overrightarrow{u} \\pm \\overrightarrow{v})^2 = \\overrightarrow{u}^2 \\pm 2\\overrightarrow{u} \\cdot \\overrightarrow{v} + \\overrightarrow{v}^2" },
      { label: "Hiệu hai bình phương", formula: "(\\overrightarrow{u} + \\overrightarrow{v}) \\cdot (\\overrightarrow{u} - \\overrightarrow{v}) = \\overrightarrow{u}^2 - \\overrightarrow{v}^2" },
    ],
  },
];

export const LESSON_11_DATA: {
  title: string;
  book: string;
  sections: LessonSection[];
  exercises: TextbookExercise[];
  quiz: {
    multipleChoice: MultipleChoiceQuestion[];
    trueFalse: TrueFalseQuestion[];
    shortAnswer: ShortAnswerQuestion[];
  };
} = {
  title: "Bài 11: Tích vô hướng của hai vectơ",
  book: "Toán 10 - Kết nối tri thức với cuộc sống (Trang 66 - 70)",
  sections: [
    {
      id: "muc-1",
      title: "1. Góc giữa hai vectơ",
      page: 66,
      theory: [
        "Cho hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ khác $\\overrightarrow{0}$. Từ một điểm $A$ tuỳ ý, vẽ các vectơ $\\overrightarrow{AB} = \\overrightarrow{u}$ và $\\overrightarrow{AC} = \\overrightarrow{v}$. Khi đó, số đo của góc $BAC$ được gọi là số đo góc giữa hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ hay đơn giản là góc giữa hai vectơ $\\overrightarrow{u}, \\overrightarrow{v}$, kí hiệu là $(\\overrightarrow{u}, \\overrightarrow{v})$.",
        "Quy ước rằng góc giữa hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{0}$ có thể nhận một giá trị tuỳ ý từ $0^\\circ$ đến $180^\\circ$.",
        "Nếu $(\\overrightarrow{u}, \\overrightarrow{v}) = 90^\\circ$ thì ta nói rằng $\\overrightarrow{u}$ và $\\overrightarrow{v}$ vuông góc với nhau, kí hiệu là $\\overrightarrow{u} \\perp \\overrightarrow{v}$ hoặc $\\overrightarrow{v} \\perp \\overrightarrow{u}$.",
        "Khi $(\\overrightarrow{u}, \\overrightarrow{v}) = 0^\\circ$: hai vectơ $\\overrightarrow{u}, \\overrightarrow{v}$ cùng hướng; khi $(\\overrightarrow{u}, \\overrightarrow{v}) = 180^\\circ$: hai vectơ $\\overrightarrow{u}, \\overrightarrow{v}$ ngược hướng (với $\\overrightarrow{u}, \\overrightarrow{v} \\neq \\overrightarrow{0}$)."
      ],
      pitfall: "Bẫy hay gặp: Muốn xác định góc $(\\overrightarrow{AB}, \\overrightarrow{BC})$, phải đưa hai vectơ về chung điểm gốc (ví dụ lấy $D$ trên tia đối của tia $BA$ sao cho $\\overrightarrow{AB} = \\overrightarrow{DB}$, khi đó $(\\overrightarrow{AB}, \\overrightarrow{BC}) = (\\overrightarrow{DB}, \\overrightarrow{BC}) = \\widehat{DBC} = 180^\\circ - \\widehat{ABC}$).",
      examples: [
        {
          name: "HĐ1 (Hình 4.39)",
          problem: "Trong Hình 4.39 (tam giác $ABC$ có $\\widehat{BAC} = 60^\\circ$, $\\widehat{ACB} = 80^\\circ$, tia $CD$ là tia đối của tia $CA$, $\\widehat{CBD} = 30^\\circ$), số đo góc $BAC$ cũng được gọi là số đo góc giữa hai vectơ $\\overrightarrow{AB}$ và $\\overrightarrow{AC}$. Hãy tìm số đo các góc giữa $\\overrightarrow{BC}$ và $\\overrightarrow{BD}$; $\\overrightarrow{DA}$ và $\\overrightarrow{DB}$.",
          hint: "Kiểm tra xem các cặp vectơ đã chung gốc chưa. Với $\\overrightarrow{DA}$ và $\\overrightarrow{DB}$, chú ý tia $DA$ trùng với tia $DC$ và tính $\\widehat{BCD} = 180^\\circ - 80^\\circ$.",
          solution: "1) Hai vectơ $\\overrightarrow{BC}$ và $\\overrightarrow{BD}$ chung gốc $B$ nên $(\\overrightarrow{BC}, \\overrightarrow{BD}) = \\widehat{CBD} = 30^\\circ$.\n2) Hai vectơ $\\overrightarrow{DA}$ và $\\overrightarrow{DB}$ chung gốc $D$ nên $(\\overrightarrow{DA}, \\overrightarrow{DB}) = \\widehat{ADB}$. Trong $\\triangle BCD$ có $\\widehat{BCD} = 180^\\circ - 80^\\circ = 100^\\circ$ và $\\widehat{CBD} = 30^\\circ \\implies \\widehat{ADB} = 180^\\circ - (100^\\circ + 30^\\circ) = 50^\\circ$. Vậy $(\\overrightarrow{DA}, \\overrightarrow{DB}) = 50^\\circ$."
        },
        {
          name: "Ví dụ 1",
          problem: "Cho tam giác $ABC$ vuông tại $A$ và $\\widehat{B} = 30^\\circ$. Tính $(\\overrightarrow{AB}, \\overrightarrow{AC})$, $(\\overrightarrow{CA}, \\overrightarrow{CB})$, $(\\overrightarrow{AB}, \\overrightarrow{BC})$.",
          hint: "Góc $(\\overrightarrow{AB}, \\overrightarrow{AC})$ và $(\\overrightarrow{CA}, \\overrightarrow{CB})$ đã chung gốc. Với $(\\overrightarrow{AB}, \\overrightarrow{BC})$, lấy $D$ sao cho $B$ là trung điểm $AD$ để $\\overrightarrow{AB} = \\overrightarrow{BD}$.",
          solution: "Ta có: $(\\overrightarrow{AB}, \\overrightarrow{AC}) = \\widehat{BAC} = 90^\\circ$; $(\\overrightarrow{CA}, \\overrightarrow{CB}) = \\widehat{ACB} = 60^\\circ$; $(\\overrightarrow{AB}, \\overrightarrow{BC}) = (\\overrightarrow{BD}, \\overrightarrow{BC}) = \\widehat{DBC} = 150^\\circ$."
        },
        {
          name: "Luyện tập 1",
          problem: "Cho tam giác đều $ABC$. Tính $(\\overrightarrow{AB}, \\overrightarrow{BC})$.",
          hint: "Lấy điểm $D$ trên tia đối của tia $BA$ sao cho $BD = BA$, khi đó $\\overrightarrow{AB} = \\overrightarrow{DB}$.",
          solution: "Lấy $D$ trên tia đối của tia $BA$ sao cho $BD = BA \\implies \\overrightarrow{AB} = \\overrightarrow{DB}$. Khi đó $(\\overrightarrow{AB}, \\overrightarrow{BC}) = (\\overrightarrow{DB}, \\overrightarrow{BC}) = \\widehat{DBC} = 180^\\circ - \\widehat{ABC} = 180^\\circ - 60^\\circ = 120^\\circ$."
        }
      ]
    },
    {
      id: "muc-2",
      title: "2. Tích vô hướng của hai vectơ",
      page: 67,
      theory: [
        "Tích vô hướng của hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ là một số, kí hiệu $\\overrightarrow{u} \\cdot \\overrightarrow{v}$, được xác định bởi công thức: $\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}| \\cdot |\\overrightarrow{v}| \\cdot \\cos(\\overrightarrow{u}, \\overrightarrow{v})$.",
        "Liên hệ Vật lí: Nếu lực $\\overrightarrow{F}$ không đổi tác động vào một vật và điểm đặt của lực chuyển động thẳng từ $M$ tới $N$, thì công $A$ của lực $\\overrightarrow{F}$ được tính theo công thức: $A = |\\overrightarrow{F}| \\cdot |\\overrightarrow{MN}| \\cdot \\cos(\\overrightarrow{F}, \\overrightarrow{MN})$.",
        "Tích vô hướng của hai vectơ khác $\\overrightarrow{0}$ là số dương khi $0^\\circ \\le (\\overrightarrow{u}, \\overrightarrow{v}) < 90^\\circ$ (góc nhọn), và là số âm khi $90^\\circ < (\\overrightarrow{u}, \\overrightarrow{v}) \\le 180^\\circ$ (góc tù).",
        "Điều kiện vuông góc: $\\overrightarrow{u} \\perp \\overrightarrow{v} \\iff \\overrightarrow{u} \\cdot \\overrightarrow{v} = 0$.",
        "Bình phương vô hướng: $\\overrightarrow{u} \\cdot \\overrightarrow{u}$ còn được viết là $\\overrightarrow{u}^2$ và có $\\overrightarrow{u}^2 = |\\overrightarrow{u}| \\cdot |\\overrightarrow{u}| \\cdot \\cos 0^\\circ = |\\overrightarrow{u}|^2$ (bình phương vô hướng của một vectơ bằng bình phương độ dài của vectơ đó)."
      ],
      pitfall: "Lưu ý: Kết quả của tích vô hướng là một SỐ THỰC, không phải vectơ. Ngoài ra $(\\overrightarrow{u} \\cdot \\overrightarrow{v})^2 = \\overrightarrow{u}^2 \\cdot \\overrightarrow{v}^2$ chỉ xảy ra khi $\\cos^2(\\overrightarrow{u}, \\overrightarrow{v}) = 1$ (hai vectơ cùng phương) hoặc có ít nhất một vectơ bằng $\\overrightarrow{0}$.",
      examples: [
        {
          name: "Ví dụ 2",
          problem: "Cho hình vuông $ABCD$ có cạnh bằng $a$. Tính các tích vô hướng sau: $\\overrightarrow{AB} \\cdot \\overrightarrow{AD}$, $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$, $\\overrightarrow{AB} \\cdot \\overrightarrow{BD}$.",
          hint: "Hình vuông cạnh $a$ có đường chéo bằng $a\\sqrt{2}$. Chú ý $(\\overrightarrow{AB}, \\overrightarrow{AC}) = 45^\\circ$ và $(\\overrightarrow{AB}, \\overrightarrow{BD}) = 135^\\circ$.",
          solution: "Vì $(\\overrightarrow{AB}, \\overrightarrow{AD}) = 90^\\circ$ nên $\\overrightarrow{AB} \\cdot \\overrightarrow{AD} = 0$.\nHình vuông cạnh $a$ có đường chéo $AC = BD = a\\sqrt{2}$. Mặt khác $(\\overrightarrow{AB}, \\overrightarrow{AC}) = 45^\\circ$, $(\\overrightarrow{AB}, \\overrightarrow{BD}) = 135^\\circ$, do đó:\n$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = AB \\cdot AC \\cdot \\cos 45^\\circ = a \\cdot a\\sqrt{2} \\cdot \\dfrac{\\sqrt{2}}{2} = a^2$;\n$\\overrightarrow{AB} \\cdot \\overrightarrow{BD} = AB \\cdot BD \\cdot \\cos 135^\\circ = a \\cdot a\\sqrt{2} \\cdot \\left(-\\dfrac{\\sqrt{2}}{2}\\right) = -a^2$."
        },
        {
          name: "Luyện tập 2",
          problem: "Cho tam giác $ABC$ có $BC = a$, $CA = b$, $AB = c$. Hãy tính $\\overrightarrow{AB} \\cdot \\overrightarrow{AC}$ theo $a, b, c$.",
          hint: "Sử dụng định nghĩa tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = AB \\cdot AC \\cdot \\cos A$ kết hợp định lí côsin $\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc}$.",
          solution: "Ta có: $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = AB \\cdot AC \\cdot \\cos(\\overrightarrow{AB}, \\overrightarrow{AC}) = c \\cdot b \\cdot \\cos A$.\nÁp dụng định lí côsin trong $\\triangle ABC$: $\\cos A = \\dfrac{b^2 + c^2 - a^2}{2bc}$.\nThay vào trên, ta được: $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = bc \\cdot \\dfrac{b^2 + c^2 - a^2}{2bc} = \\dfrac{b^2 + c^2 - a^2}{2}$."
        }
      ]
    },
    {
      id: "muc-3",
      title: "3. Biểu thức toạ độ và tính chất của tích vô hướng",
      page: 68,
      theory: [
        "Tích vô hướng của hai vectơ $\\overrightarrow{u} = (x; y)$ và $\\overrightarrow{v} = (x'; y')$ được tính theo công thức: $\\overrightarrow{u} \\cdot \\overrightarrow{v} = xx' + yy'$.",
        "Hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ vuông góc với nhau khi và chỉ khi $xx' + yy' = 0$.",
        "Bình phương vô hướng của $\\overrightarrow{u} = (x; y)$ là $\\overrightarrow{u}^2 = x^2 + y^2$.",
        "Nếu $\\overrightarrow{u} \\neq \\overrightarrow{0}$ và $\\overrightarrow{v} \\neq \\overrightarrow{0}$ thì $\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = \\dfrac{\\overrightarrow{u} \\cdot \\overrightarrow{v}}{|\\overrightarrow{u}| \\cdot |\\overrightarrow{v}|} = \\dfrac{xx' + yy'}{\\sqrt{x^2 + y^2}\\sqrt{(x')^2 + (y')^2}}$.",
        "Tính chất của tích vô hướng (với ba vectơ $\\overrightarrow{u}, \\overrightarrow{v}, \\overrightarrow{w}$ bất kì và mọi số thực $k$): $\\overrightarrow{u} \\cdot \\overrightarrow{v} = \\overrightarrow{v} \\cdot \\overrightarrow{u}$ (giao hoán); $\\overrightarrow{u} \\cdot (\\overrightarrow{v} + \\overrightarrow{w}) = \\overrightarrow{u} \\cdot \\overrightarrow{v} + \\overrightarrow{u} \\cdot \\overrightarrow{w}$ (phân phối); $(k\\overrightarrow{u}) \\cdot \\overrightarrow{v} = k(\\overrightarrow{u} \\cdot \\overrightarrow{v}) = \\overrightarrow{u} \\cdot (k\\overrightarrow{v})$.",
        "Hằng đẳng thức vectơ: $\\overrightarrow{u} \\cdot (\\overrightarrow{v} - \\overrightarrow{w}) = \\overrightarrow{u} \\cdot \\overrightarrow{v} - \\overrightarrow{u} \\cdot \\overrightarrow{w}$; $(\\overrightarrow{u} + \\overrightarrow{v})^2 = \\overrightarrow{u}^2 + 2\\overrightarrow{u} \\cdot \\overrightarrow{v} + \\overrightarrow{v}^2$; $(\\overrightarrow{u} - \\overrightarrow{v})^2 = \\overrightarrow{u}^2 - 2\\overrightarrow{u} \\cdot \\overrightarrow{v} + \\overrightarrow{v}^2$; $(\\overrightarrow{u} + \\overrightarrow{v}) \\cdot (\\overrightarrow{u} - \\overrightarrow{v}) = \\overrightarrow{u}^2 - \\overrightarrow{v}^2$."
      ],
      pitfall: "Lưu ý: Tích vô hướng KHÔNG có tính chất kết hợp, tức là $(\\overrightarrow{u} \\cdot \\overrightarrow{v}) \\cdot \\overrightarrow{w}$ nói chung khác $\\overrightarrow{u} \\cdot (\\overrightarrow{v} \\cdot \\overrightarrow{w})$.",
      examples: [
        {
          name: "Ví dụ 3",
          problem: "Trong mặt phẳng toạ độ $Oxy$, tính tích vô hướng của các cặp vectơ sau:\na) $\\overrightarrow{u} = (2; -3)$ và $\\overrightarrow{v} = (5; 3)$;\nb) Hai vectơ đơn vị $\\overrightarrow{i}$ và $\\overrightarrow{j}$ tương ứng của các trục $Ox, Oy$.",
          hint: "Áp dụng công thức $\\overrightarrow{u} \\cdot \\overrightarrow{v} = xx' + yy'$, với $\\overrightarrow{i} = (1; 0)$ và $\\overrightarrow{j} = (0; 1)$.",
          solution: "a) Ta có: $\\overrightarrow{u} \\cdot \\overrightarrow{v} = 2 \\cdot 5 + (-3) \\cdot 3 = 10 - 9 = 1$.\nb) Vì $\\overrightarrow{i} = (1; 0)$ và $\\overrightarrow{j} = (0; 1)$ nên $\\overrightarrow{i} \\cdot \\overrightarrow{j} = 1 \\cdot 0 + 0 \\cdot 1 = 0$."
        },
        {
          name: "Luyện tập 3",
          problem: "Tính tích vô hướng và góc giữa hai vectơ $\\overrightarrow{u} = (0; -5)$, $\\overrightarrow{v} = (\\sqrt{3}; 1)$.",
          hint: "Tính $\\overrightarrow{u} \\cdot \\overrightarrow{v}$, $|\\overrightarrow{u}|$, $|\\overrightarrow{v}|$ rồi thay vào công thức $\\cos(\\overrightarrow{u}, \\overrightarrow{v})$.",
          solution: "Ta có $\\overrightarrow{u} \\cdot \\overrightarrow{v} = 0 \\cdot \\sqrt{3} + (-5) \\cdot 1 = -5$.\nĐộ dài: $|\\overrightarrow{u}| = \\sqrt{0^2 + (-5)^2} = 5$, $|\\overrightarrow{v}| = \\sqrt{(\\sqrt{3})^2 + 1^2} = 2$.\nSuy ra $\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = \\dfrac{-5}{5 \\cdot 2} = -\\dfrac{1}{2} \\implies (\\overrightarrow{u}, \\overrightarrow{v}) = 120^\\circ$."
        },
        {
          name: "Ví dụ 4 (Trang 69)",
          problem: "Cho tam giác $ABC$ vuông tại $A$ có $\\widehat{B} = 60^\\circ$. Gọi $M$ là trung điểm của cạnh $BC$. Trên các cạnh $AB, AC$ lần lượt lấy các điểm $P, Q$. Chứng minh rằng $\\widehat{PMQ} = 90^\\circ$ khi và chỉ khi $BP + \\sqrt{3}CQ = BC$.",
          hint: "Đặt $MB = MC = a$, phân tích $\\overrightarrow{MP} = \\overrightarrow{MB} + \\overrightarrow{BP}$ và $\\overrightarrow{MQ} = \\overrightarrow{MC} + \\overrightarrow{CQ}$ rồi khai triển $\\overrightarrow{MP} \\cdot \\overrightarrow{MQ} = 0$.",
          solution: "Đặt $MB = MC = a$. Ta có $\\widehat{PMQ} = 90^\\circ \\iff \\overrightarrow{MP} \\cdot \\overrightarrow{MQ} = 0 \\iff (\\overrightarrow{MB} + \\overrightarrow{BP}) \\cdot (\\overrightarrow{MC} + \\overrightarrow{CQ}) = 0 \\iff \\overrightarrow{MB} \\cdot \\overrightarrow{MC} + \\overrightarrow{MB} \\cdot \\overrightarrow{CQ} + \\overrightarrow{BP} \\cdot \\overrightarrow{MC} + \\overrightarrow{BP} \\cdot \\overrightarrow{CQ} = 0$ (1).\nMặt khác: $\\overrightarrow{MB} \\cdot \\overrightarrow{MC} = -a^2$; $\\overrightarrow{MB} \\cdot \\overrightarrow{CQ} = \\dfrac{\\sqrt{3}}{2}a \\cdot CQ$; $\\overrightarrow{BP} \\cdot \\overrightarrow{MC} = \\dfrac{1}{2}a \\cdot BP$; $\\overrightarrow{BP} \\cdot \\overrightarrow{CQ} = 0$.\nThay vào (1): $-a^2 + \\dfrac{\\sqrt{3}}{2}a \\cdot CQ + \\dfrac{1}{2}a \\cdot BP = 0 \\iff \\sqrt{3}CQ + BP = 2a = BC$."
        }
      ]
    }
  ],
  exercises: [
    {
      id: "lt-4",
      name: "Luyện tập 4 (Trang 70)",
      page: 70,
      category: "practice",
      problem: "Cho tam giác $ABC$ với $A(-1; 2)$, $B(8; -1)$, $C(8; 8)$. Gọi $H$ là trực tâm của tam giác.\na) Chứng minh rằng $\\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0$ và $\\overrightarrow{BH} \\cdot \\overrightarrow{CA} = 0$.\nb) Tìm toạ độ của $H$.\nc) Giải tam giác $ABC$.",
      hint: "a) Sử dụng tính chất trực tâm $AH \\perp BC$, $BH \\perp CA$.\nb) Gọi $H(x; y)$ và giải hệ 2 phương trình tích vô hướng bằng $0$.\nc) Tính độ dài 3 cạnh và dùng công thức $\\cos(\\overrightarrow{u}, \\overrightarrow{v})$.",
      solution: "a) Vì $H$ là trực tâm $\\triangle ABC$ nên $AH \\perp BC$ và $BH \\perp CA$, suy ra $\\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0$ và $\\overrightarrow{BH} \\cdot \\overrightarrow{CA} = 0$.\nb) Gọi $H(x; y)$. Ta có $\\overrightarrow{AH} = (x + 1; y - 2)$, $\\overrightarrow{BC} = (0; 9)$, $\\overrightarrow{BH} = (x - 8; y + 1)$, $\\overrightarrow{CA} = (-9; -6)$.\nGiải hệ $\\begin{cases} 9(y - 2) = 0 \\\\ -9(x - 8) - 6(y + 1) = 0 \\end{cases} \\iff \\begin{cases} y = 2 \\\\ x = 6 \\end{cases}$. Vậy $H(6; 2)$.\nc) Độ dài các cạnh: $AB = 3\\sqrt{10}$, $BC = 9$, $AC = 3\\sqrt{13}$.\nCác góc: $\\cos A = \\dfrac{7}{\\sqrt{130}} \\implies \\widehat{A} \\approx 52^\\circ 8'$; $\\cos B = \\dfrac{1}{\\sqrt{10}} \\implies \\widehat{B} \\approx 71^\\circ 34'$; $\\widehat{C} \\approx 56^\\circ 18'$."
    },
    {
      id: "vd-1",
      name: "Vận dụng (Trang 70)",
      page: 70,
      category: "application",
      problem: "Một lực $\\overrightarrow{F}$ không đổi tác động vào một vật và điểm đặt của lực chuyển động thẳng từ $A$ đến $B$. Lực $\\overrightarrow{F}$ được phân tích thành hai lực thành phần là $\\overrightarrow{F}_1$ và $\\overrightarrow{F}_2$ ($\\overrightarrow{F} = \\overrightarrow{F}_1 + \\overrightarrow{F}_2$).\na) Dựa vào tính chất của tích vô hướng, hãy giải thích vì sao công sinh bởi lực $\\overrightarrow{F}$ bằng tổng của các công sinh bởi các lực $\\overrightarrow{F}_1$ và $\\overrightarrow{F}_2$.\nb) Giả sử các lực thành phần $\\overrightarrow{F}_1, \\overrightarrow{F}_2$ tương ứng cùng phương, vuông góc với phương chuyển động của vật. Hãy tìm mối quan hệ giữa các công sinh bởi lực $\\overrightarrow{F}$ và lực $\\overrightarrow{F}_1$.",
      hint: "a) Công $A = \\overrightarrow{F} \\cdot \\overrightarrow{AB} = (\\overrightarrow{F}_1 + \\overrightarrow{F}_2) \\cdot \\overrightarrow{AB}$, áp dụng tính chất phân phối.\nb) Chú ý $\\overrightarrow{F}_2 \\perp \\overrightarrow{AB} \\implies \\overrightarrow{F}_2 \\cdot \\overrightarrow{AB} = 0$.",
      solution: "a) Công của lực $\\overrightarrow{F}$ là $A = \\overrightarrow{F} \\cdot \\overrightarrow{AB} = (\\overrightarrow{F}_1 + \\overrightarrow{F}_2) \\cdot \\overrightarrow{AB} = \\overrightarrow{F}_1 \\cdot \\overrightarrow{AB} + \\overrightarrow{F}_2 \\cdot \\overrightarrow{AB} = A_1 + A_2$ (tổng các công sinh bởi $\\overrightarrow{F}_1$ và $\\overrightarrow{F}_2$).\nb) Vì $\\overrightarrow{F}_2$ vuông góc với phương chuyển động $AB$ nên $\\overrightarrow{F}_2 \\cdot \\overrightarrow{AB} = 0 \\implies A_2 = 0$. Do đó $A = A_1$, tức là công sinh bởi lực $\\overrightarrow{F}$ bằng công sinh bởi lực $\\overrightarrow{F}_1$."
    },
    {
      id: "bt-4-21",
      name: "Bài 4.21 (Trang 70)",
      page: 70,
      category: "exercise",
      problem: "Trong mặt phẳng toạ độ $Oxy$, hãy tính góc giữa hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ trong mỗi trường hợp sau:\na) $\\overrightarrow{a} = (-3; 1)$, $\\overrightarrow{b} = (2; 6)$;\nb) $\\overrightarrow{a} = (3; 1)$, $\\overrightarrow{b} = (2; 4)$;\nc) $\\overrightarrow{a} = (-\\sqrt{2}; 1)$, $\\overrightarrow{b} = (2; -\\sqrt{2})$.",
      hint: "Áp dụng công thức $\\cos(\\overrightarrow{a}, \\overrightarrow{b}) = \\dfrac{x_1 x_2 + y_1 y_2}{\\sqrt{x_1^2 + y_1^2}\\sqrt{x_2^2 + y_2^2}}$.",
      solution: "a) $\\overrightarrow{a} \\cdot \\overrightarrow{b} = (-3) \\cdot 2 + 1 \\cdot 6 = 0 \\implies \\overrightarrow{a} \\perp \\overrightarrow{b} \\implies (\\overrightarrow{a}, \\overrightarrow{b}) = 90^\\circ$.\nb) $\\cos(\\overrightarrow{a}, \\overrightarrow{b}) = \\dfrac{3 \\cdot 2 + 1 \\cdot 4}{\\sqrt{10} \\cdot 2\\sqrt{5}} = \\dfrac{10}{10\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2} \\implies (\\overrightarrow{a}, \\overrightarrow{b}) = 45^\\circ$.\nc) $\\cos(\\overrightarrow{a}, \\overrightarrow{b}) = \\dfrac{-3\\sqrt{2}}{\\sqrt{3} \\cdot \\sqrt{6}} = -1 \\implies (\\overrightarrow{a}, \\overrightarrow{b}) = 180^\\circ$."
    },
    {
      id: "bt-4-22",
      name: "Bài 4.22 (Trang 70)",
      page: 70,
      category: "exercise",
      problem: "Tìm điều kiện của $\\overrightarrow{u}, \\overrightarrow{v}$ để:\na) $\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}| \\cdot |\\overrightarrow{v}|$;\nb) $\\overrightarrow{u} \\cdot \\overrightarrow{v} = -|\\overrightarrow{u}| \\cdot |\\overrightarrow{v}|$.",
      hint: "Xét hai trường hợp: có vectơ bằng $\\overrightarrow{0}$ và cả hai vectơ đều khác $\\overrightarrow{0}$ (dùng $\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = 1$ hoặc $-1$).",
      solution: "a) Nếu $\\overrightarrow{u} = \\overrightarrow{0}$ hoặc $\\overrightarrow{v} = \\overrightarrow{0}$ thì đẳng thức luôn đúng. Nếu $\\overrightarrow{u}, \\overrightarrow{v} \\neq \\overrightarrow{0}$ thì $\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = 1 \\iff (\\overrightarrow{u}, \\overrightarrow{v}) = 0^\\circ$ ($\\overrightarrow{u}, \\overrightarrow{v}$ cùng hướng). Vậy ít nhất một vectơ bằng $\\overrightarrow{0}$ hoặc $\\overrightarrow{u}, \\overrightarrow{v}$ cùng hướng.\nb) Tương tự, nếu $\\overrightarrow{u}, \\overrightarrow{v} \\neq \\overrightarrow{0}$ thì $\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = -1 \\iff (\\overrightarrow{u}, \\overrightarrow{v}) = 180^\\circ$ ($\\overrightarrow{u}, \\overrightarrow{v}$ ngược hướng). Vậy ít nhất một vectơ bằng $\\overrightarrow{0}$ hoặc $\\overrightarrow{u}, \\overrightarrow{v}$ ngược hướng."
    },
    {
      id: "bt-4-23",
      name: "Bài 4.23 (Trang 70)",
      page: 70,
      category: "exercise",
      problem: "Trong mặt phẳng toạ độ $Oxy$, cho hai điểm $A(1; 2)$, $B(-4; 3)$. Gọi $M(t; 0)$ là một điểm thuộc trục hoành.\na) Tính $\\overrightarrow{AM} \\cdot \\overrightarrow{BM}$ theo $t$.\nb) Tìm $t$ để $\\widehat{AMB} = 90^\\circ$.",
      hint: "a) Tính $\\overrightarrow{AM} = (t - 1; -2)$ và $\\overrightarrow{BM} = (t + 4; -3)$.\nb) $\\widehat{AMB} = 90^\\circ \\iff \\overrightarrow{AM} \\cdot \\overrightarrow{BM} = 0$.",
      solution: "a) Ta có $\\overrightarrow{AM} = (t - 1; -2)$, $\\overrightarrow{BM} = (t + 4; -3)$. Suy ra $\\overrightarrow{AM} \\cdot \\overrightarrow{BM} = (t - 1)(t + 4) + (-2)(-3) = t^2 + 3t + 2$.\nb) $\\widehat{AMB} = 90^\\circ \\iff \\overrightarrow{AM} \\cdot \\overrightarrow{BM} = 0 \\iff t^2 + 3t + 2 = 0 \\iff t = -1$ hoặc $t = -2$."
    },
    {
      id: "bt-4-24",
      name: "Bài 4.24 (Trang 70)",
      page: 70,
      category: "exercise",
      problem: "Trong mặt phẳng toạ độ $Oxy$, cho ba điểm không thẳng hàng $A(-4; 1)$, $B(2; 4)$, $C(2; -2)$.\na) Giải tam giác $ABC$.\nb) Tìm toạ độ trực tâm $H$ của tam giác $ABC$.",
      hint: "a) Kiểm tra độ dài $AB, AC, BC$ (tam giác cân tại $A$).\nb) Giải hệ $\\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0$ và $\\overrightarrow{BH} \\cdot \\overrightarrow{AC} = 0$.",
      solution: "a) Ta có $AB = 3\\sqrt{5}$, $AC = 3\\sqrt{5}$, $BC = 6$. $\\cos A = \\dfrac{3}{5} \\implies \\widehat{A} \\approx 53^\\circ 8'$. Vì $\\triangle ABC$ cân tại $A$ nên $\\widehat{B} = \\widehat{C} \\approx 63^\\circ 26'$.\nb) Gọi $H(x; y)$. Giải hệ $\\begin{cases} -6(y - 1) = 0 \\\\ 6(x - 2) - 3(y - 4) = 0 \\end{cases} \\iff \\begin{cases} y = 1 \\\\ x = \\dfrac{1}{2} \\end{cases}$. Vậy $H\\left(\\dfrac{1}{2}; 1\\right)$."
    },
    {
      id: "bt-4-25",
      name: "Bài 4.25 (Trang 70)",
      page: 70,
      category: "exercise",
      problem: "Chứng minh rằng với mọi tam giác $ABC$, $S_{ABC} = \\dfrac{1}{2}\\sqrt{AB^2 \\cdot AC^2 - (\\overrightarrow{AB} \\cdot \\overrightarrow{AC})^2}$.",
      hint: "Thay $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = AB \\cdot AC \\cdot \\cos A$ và dùng $1 - \\cos^2 A = \\sin^2 A$.",
      solution: "Ta có $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = AB \\cdot AC \\cdot \\cos A$. Khi đó:\n$AB^2 \\cdot AC^2 - (\\overrightarrow{AB} \\cdot \\overrightarrow{AC})^2 = AB^2 \\cdot AC^2 (1 - \\cos^2 A) = AB^2 \\cdot AC^2 \\cdot \\sin^2 A$.\nVì $0^\\circ < A < 180^\\circ$ nên $\\sin A > 0$, suy ra vế phải bằng $\\dfrac{1}{2} AB \\cdot AC \\cdot \\sin A = S_{ABC}$ (đpcm)."
    },
    {
      id: "bt-4-26",
      name: "Bài 4.26 (Trang 70)",
      page: 70,
      category: "exercise",
      problem: "Cho tam giác $ABC$ có trọng tâm $G$. Chứng minh rằng với mọi điểm $M$, $MA^2 + MB^2 + MC^2 = 3MG^2 + GA^2 + GB^2 + GC^2$.",
      hint: "Viết $MA^2 = \\overrightarrow{MA}^2 = (\\overrightarrow{MG} + \\overrightarrow{GA})^2$, làm tương tự cho $MB^2, MC^2$ và dùng $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\overrightarrow{0}$.",
      solution: "Ta có $MA^2 + MB^2 + MC^2 = (\\overrightarrow{MG} + \\overrightarrow{GA})^2 + (\\overrightarrow{MG} + \\overrightarrow{GB})^2 + (\\overrightarrow{MG} + \\overrightarrow{GC})^2$\n$= 3\\overrightarrow{MG}^2 + 2\\overrightarrow{MG} \\cdot (\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC}) + \\overrightarrow{GA}^2 + \\overrightarrow{GB}^2 + \\overrightarrow{GC}^2$.\nVì $G$ là trọng tâm $\\triangle ABC$ nên $\\overrightarrow{GA} + \\overrightarrow{GB} + \\overrightarrow{GC} = \\overrightarrow{0}$, suy ra $MA^2 + MB^2 + MC^2 = 3MG^2 + GA^2 + GB^2 + GC^2$ (đpcm)."
    }
  ],
  quiz: {
    multipleChoice: [
      {
        id: "mcq-1",
        level: "Nhận biết",
        question: "Cho hai vectơ $\\overrightarrow{u}$ và $\\overrightarrow{v}$ khác $\\overrightarrow{0}$. Khẳng định nào sau đây đúng?",
        options: [
          "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}| \\cdot |\\overrightarrow{v}| \\cdot \\sin(\\overrightarrow{u}, \\overrightarrow{v})$",
          "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}| \\cdot |\\overrightarrow{v}| \\cdot \\cos(\\overrightarrow{u}, \\overrightarrow{v})$",
          "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = -|\\overrightarrow{u}| \\cdot |\\overrightarrow{v}| \\cdot \\cos(\\overrightarrow{u}, \\overrightarrow{v})$",
          "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u} + \\overrightarrow{v}| \\cdot \\cos(\\overrightarrow{u}, \\overrightarrow{v})$"
        ],
        correctIndex: 1,
        explanation: "Theo định nghĩa tích vô hướng của hai vectơ khác $\\overrightarrow{0}$, $\\overrightarrow{u} \\cdot \\overrightarrow{v} = |\\overrightarrow{u}| \\cdot |\\overrightarrow{v}| \\cdot \\cos(\\overrightarrow{u}, \\overrightarrow{v})$."
      },
      {
        id: "mcq-2",
        level: "Nhận biết",
        question: "Trong mặt phẳng toạ độ $Oxy$, cho $\\overrightarrow{u} = (x_1; y_1)$ và $\\overrightarrow{v} = (x_2; y_2)$. Tích vô hướng $\\overrightarrow{u} \\cdot \\overrightarrow{v}$ bằng:",
        options: [
          "$x_1 y_2 + x_2 y_1$",
          "$x_1 x_2 - y_1 y_2$",
          "$x_1 x_2 + y_1 y_2$",
          "$(x_1 + x_2)(y_1 + y_2)$"
        ],
        correctIndex: 2,
        explanation: "Biểu thức toạ độ của tích vô hướng là hoành nhân hoành cộng tung nhân tung: $x_1 x_2 + y_1 y_2$."
      },
      {
        id: "mcq-3",
        level: "Nhận biết",
        question: "Cho hai vectơ $\\overrightarrow{a} = (2; -4)$ và $\\overrightarrow{b} = (6; m)$. Giá trị của $m$ để $\\overrightarrow{a} \\perp \\overrightarrow{b}$ là:",
        options: ["$m = 3$", "$m = -3$", "$m = 12$", "$m = -12$"],
        correctIndex: 0,
        explanation: "$\\overrightarrow{a} \\perp \\overrightarrow{b} \\iff \\overrightarrow{a} \\cdot \\overrightarrow{b} = 0 \\iff 2 \\cdot 6 + (-4) \\cdot m = 0 \\iff 12 - 4m = 0 \\iff m = 3$."
      },
      {
        id: "mcq-4",
        level: "Thông hiểu",
        question: "Cho tam giác đều $ABC$ có cạnh bằng $a$. Giá trị của tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{BC}$ bằng:",
        options: [
          "$\\dfrac{a^2}{2}$",
          "$-\\dfrac{a^2}{2}$",
          "$\\dfrac{a^2\\sqrt{3}}{2}$",
          "$-\\dfrac{a^2\\sqrt{3}}{2}$"
        ],
        correctIndex: 1,
        explanation: "Vì $(\\overrightarrow{AB}, \\overrightarrow{BC}) = 180^\\circ - 60^\\circ = 120^\\circ$ nên $\\overrightarrow{AB} \\cdot \\overrightarrow{BC} = a \\cdot a \\cdot \\cos 120^\\circ = -\\dfrac{a^2}{2}$."
      },
      {
        id: "mcq-5",
        level: "Thông hiểu",
        question: "Trong mặt phẳng toạ độ $Oxy$, cho $\\overrightarrow{u} = (1; -2)$ và $\\overrightarrow{v} = (-1; -3)$. Số đo góc $(\\overrightarrow{u}, \\overrightarrow{v})$ bằng:",
        options: ["$30^\\circ$", "$45^\\circ$", "$60^\\circ$", "$135^\\circ$"],
        correctIndex: 1,
        explanation: "$\\cos(\\overrightarrow{u}, \\overrightarrow{v}) = \\dfrac{1 \\cdot (-1) + (-2) \\cdot (-3)}{\\sqrt{5} \\cdot \\sqrt{10}} = \\dfrac{5}{5\\sqrt{2}} = \\dfrac{\\sqrt{2}}{2} \\implies (\\overrightarrow{u}, \\overrightarrow{v}) = 45^\\circ$."
      },
      {
        id: "mcq-6",
        level: "Thông hiểu",
        question: "Cho hình vuông $ABCD$ tâm $O$ cạnh $2$. Giá trị của biểu thức $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} + \\overrightarrow{AD} \\cdot \\overrightarrow{BD}$ bằng:",
        options: ["$0$", "$4$", "$8$", "$-4$"],
        correctIndex: 2,
        explanation: "$AC = BD = 2\\sqrt{2}$; $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 2 \\cdot 2\\sqrt{2} \\cdot \\cos 45^\\circ = 4$; $\\overrightarrow{AD} \\cdot \\overrightarrow{BD} = 2 \\cdot 2\\sqrt{2} \\cdot \\cos 45^\\circ = 4$. Tổng bằng $8$."
      }
    ],
    trueFalse: [
      {
        id: "tf-1",
        level: "Thông hiểu",
        stem: "Trong mặt phẳng toạ độ $Oxy$, cho ba điểm $A(1; 2)$, $B(-2; 6)$ và $C(4; 6)$. Xét tính đúng sai của các khẳng định sau:",
        statements: [
          {
            text: "$\\overrightarrow{AB} = (-3; 4)$ và $\\overrightarrow{AC} = (3; 4)$.",
            isTrue: true,
            explanation: "$\\overrightarrow{AB} = (-2 - 1; 6 - 2) = (-3; 4)$ và $\\overrightarrow{AC} = (4 - 1; 6 - 2) = (3; 4)$."
          },
          {
            text: "Tích vô hướng $\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = 25$.",
            isTrue: false,
            explanation: "$\\overrightarrow{AB} \\cdot \\overrightarrow{AC} = (-3) \\cdot 3 + 4 \\cdot 4 = -9 + 16 = 7 \\neq 25$."
          },
          {
            text: "Tam giác $ABC$ là tam giác cân tại $A$.",
            isTrue: true,
            explanation: "$AB = \\sqrt{(-3)^2 + 4^2} = 5$ và $AC = \\sqrt{3^2 + 4^2} = 5 \\implies AB = AC = 5$."
          },
          {
            text: "$\\cos \\widehat{BAC} = \\dfrac{7}{25}$.",
            isTrue: true,
            explanation: "$\\cos \\widehat{BAC} = \\dfrac{\\overrightarrow{AB} \\cdot \\overrightarrow{AC}}{AB \\cdot AC} = \\dfrac{7}{5 \\cdot 5} = \\dfrac{7}{25}$."
          }
        ]
      },
      {
        id: "tf-2",
        level: "Vận dụng",
        stem: "Cho hình thang vuông $ABCD$ vuông tại $A$ và $D$ có $AB = 2a$, $AD = a$, $DC = a$. Gọi $M$ là trung điểm của cạnh $AB$. Xét tính đúng sai của các khẳng định sau:",
        statements: [
          {
            text: "Tứ giác $AMCD$ là hình vuông cạnh $a$.",
            isTrue: true,
            explanation: "$AM = \\dfrac{AB}{2} = a = DC$, $AM \\parallel DC$ và $\\widehat{A} = \\widehat{D} = 90^\\circ$ nên $AMCD$ là hình vuông cạnh $a$."
          },
          {
            text: "$\\overrightarrow{AC} \\cdot \\overrightarrow{BD} = 0$.",
            isTrue: false,
            explanation: "Chọn toạ độ $D(0;0), C(a;0), A(0;a), B(2a;a) \\implies \\overrightarrow{AC} = (a; -a), \\overrightarrow{BD} = (-2a; -a) \\implies \\overrightarrow{AC} \\cdot \\overrightarrow{BD} = -2a^2 + a^2 = -a^2 \\neq 0$."
          },
          {
            text: "$\\overrightarrow{BC} \\cdot \\overrightarrow{AC} = 0$.",
            isTrue: true,
            explanation: "$\\overrightarrow{BC} = (-a; -a), \\overrightarrow{AC} = (a; -a) \\implies \\overrightarrow{BC} \\cdot \\overrightarrow{AC} = -a^2 + a^2 = 0$."
          },
          {
            text: "Số đo góc giữa hai vectơ $\\overrightarrow{BD}$ và $\\overrightarrow{BC}$ bằng $45^\\circ$.",
            isTrue: false,
            explanation: "$\\cos(\\overrightarrow{BD}, \\overrightarrow{BC}) = \\dfrac{(-2a)(-a) + (-a)(-a)}{\\sqrt{5}a \\cdot \\sqrt{2}a} = \\dfrac{3}{\\sqrt{10}} \\neq \\dfrac{\\sqrt{2}}{2}$."
          }
        ]
      }
    ],
    shortAnswer: [
      {
        id: "sa-1",
        level: "Thông hiểu",
        question: "Trong mặt phẳng toạ độ $Oxy$, cho hai vectơ $\\overrightarrow{u} = (3; -4)$ và $\\overrightarrow{v} = (5; 12)$. Tính giá trị của $\\cos(\\overrightarrow{u}, \\overrightarrow{v})$ (làm tròn kết quả đến hàng phần trăm).",
        answer: "-0.51",
        acceptedAnswers: ["-0.51", "-0,51", "-33/65"],
        explanation: "$\\overrightarrow{u} \\cdot \\overrightarrow{v} = 3 \\cdot 5 + (-4) \\cdot 12 = -33$; $|\\overrightarrow{u}| = 5$, $|\\overrightarrow{v}| = 13 \\implies \\cos(\\overrightarrow{u}, \\overrightarrow{v}) = -\\dfrac{33}{65} \\approx -0.51$."
      },
      {
        id: "sa-2",
        level: "Thông hiểu",
        question: "Một người kéo một thùng hàng chuyển động thẳng trên sàn ngang một đoạn $15\\text{ m}$ bằng một lực không đổi có độ lớn $F = 80\\text{ N}$ hợp với phương ngang một góc $60^\\circ$. Tính công của lực kéo đó (đơn vị: Jun).",
        answer: "600",
        acceptedAnswers: ["600"],
        explanation: "$A = |\\overrightarrow{F}| \\cdot |\\overrightarrow{MN}| \\cdot \\cos 60^\\circ = 80 \\cdot 15 \\cdot \\dfrac{1}{2} = 600\\text{ (J)}$."
      },
      {
        id: "sa-3",
        level: "Vận dụng",
        question: "Cho hai vectơ $\\overrightarrow{a}$ và $\\overrightarrow{b}$ thoả mãn $|\\overrightarrow{a}| = 3$, $|\\overrightarrow{b}| = 4$ và $|\\overrightarrow{a} - \\overrightarrow{b}| = \\sqrt{13}$. Tính tích vô hướng $\\overrightarrow{a} \\cdot \\overrightarrow{b}$.",
        answer: "6",
        acceptedAnswers: ["6"],
        explanation: "Bình phương hai vế: $|\\overrightarrow{a} - \\overrightarrow{b}|^2 = 13 \\iff \\overrightarrow{a}^2 - 2\\overrightarrow{a} \\cdot \\overrightarrow{b} + \\overrightarrow{b}^2 = 13 \\iff 9 - 2\\overrightarrow{a} \\cdot \\overrightarrow{b} + 16 = 13 \\iff \\overrightarrow{a} \\cdot \\overrightarrow{b} = 6$."
      },
      {
        id: "sa-4",
        level: "Vận dụng",
        question: "Trong mặt phẳng toạ độ $Oxy$, cho tam giác $ABC$ có $A(2; 1)$, $B(-1; 3)$, $C(4; 5)$. Tìm hoành độ trực tâm $H$ của tam giác $ABC$ (viết dưới dạng số thập phân).",
        answer: "2.4",
        acceptedAnswers: ["2.4", "2,4", "12/5"],
        explanation: "Gọi $H(x; y)$. Giải hệ $\\begin{cases} \\overrightarrow{AH} \\cdot \\overrightarrow{BC} = 0 \\\\ \\overrightarrow{BH} \\cdot \\overrightarrow{AC} = 0 \\end{cases} \\iff \\begin{cases} 5(x - 2) + 2(y - 1) = 0 \\\\ 2(x + 1) + 4(y - 3) = 0 \\end{cases} \\iff \\begin{cases} 5x + 2y = 12 \\\\ 2x + 4y = 10 \\end{cases} \\implies x = \\dfrac{12}{5} = 2.4$."
      }
    ]
  }
};
