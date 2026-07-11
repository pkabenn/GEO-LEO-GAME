/**
 * คลังข้อมูลสำหรับด่านต่างๆ ในเกม
 * แต่ละด่านประกอบด้วยชุดของโจทย์ปัญหา
 * โครงสร้างนี้ช่วยให้ง่ายต่อการเพิ่ม/แก้ไขด่านและโจทย์ในอนาคต
 */
export const topics = [
    {
        id: "topic-1",
        title: "เรขาคณิตวิเคราะห์พื้นฐาน",
        review: [
            {
                title: "สูตรระยะห่างระหว่างจุดสองจุด (d)",
                content: "d = √<span class='formula'>((x₂ - x₁)² + (y₂ - y₁)²)</span>"
            },
            {
                title: "สูตรความชัน (m)",
                content: "m = <span class='formula'>(y₂ - y₁) / (x₂ - x₁)</span>"
            },
            {
                title: "สมการเส้นตรง (Point-Slope Form)",
                content: "y - y₁ = m(x - x₁)"
            },
            {
                title: "ความชันของเส้นตรงที่ตั้งฉากกัน",
                content: "m₁ × m₂ = -1"
            },
            {
                title: "ระยะห่างระหว่างจุดกับเส้นตรง",
                content: "d = <span class='formula'>|Ax₁ + By₁ + C| / √(A² + B²)</span>"
            }
        ],
        stages: [
            {
                id: "stage-1-1",
                title: "จุด ความชัน และเส้นตรง",
                description: "ทดสอบความเข้าใจเรื่องจุด, ความชัน, และสมการเส้นตรง",
                problems: [
                    {
                        id: "s1p1-distance",
                        type: "multiple-choice",
                        questionText: "ระยะห่างระหว่างจุด A(1, 2) และจุด B(4, 6) มีค่าเท่ากับกี่หน่วย",
                        options: [
                            { id: "opt1", text: "3 หน่วย" },
                            { id: "opt2", text: "4 หน่วย" },
                            { id: "opt3", text: "5 หน่วย" },
                            { id: "opt4", text: "7 หน่วย" },
                        ],
                        correctOptionId: "opt3",
                        explanation: "ใช้สูตรระยะทาง d = √((x₂-x₁)<sup>2</sup> + (y₂-y₁)<sup>2</sup>). จะได้ d = √((4-1)<sup>2</sup> + (6-2)<sup>2</sup>) = √(3<sup>2</sup> + 4<sup>2</sup>) = √(9 + 16) = √(25) = 5 หน่วย"
                    },
                    {
                        id: "s1p2-slope",
                        type: "multiple-choice",
                        questionText: "ความชัน (m) ของเส้นตรงที่ผ่านจุด (2, 3) และจุด (5, 9) มีค่าเท่ากับข้อใด",
                        options: [
                            { id: "opt1", text: "2" },
                            { id: "opt2", text: "3" },
                            { id: "opt3", text: "4" },
                            { id: "opt4", text: "6" },
                        ],
                        correctOptionId: "opt1",
                        explanation: "สูตรความชัน m = (y₂ - y₁) / (x₂ - x₁). จะได้ m = (9 - 3) / (5 - 2) = 6 / 3 = 2"
                    },
                    {
                        id: "s1p3-line-equation",
                        type: "multiple-choice",
                        questionText: "สมการเส้นตรงที่ผ่านจุด (1, -1) และมีความชันเท่ากับ 3 ตรงกับข้อใด",
                        options: [
                            { id: "opt1", text: "y = 3x - 4" },
                            { id: "opt2", text: "y = 3x + 4" },
                            { id: "opt3", text: "y = 3x - 2" },
                            { id: "opt4", text: "y = -3x + 2" },
                        ],
                        correctOptionId: "opt1",
                        explanation: "จากสมการ y - y₁ = m(x - x₁). จะได้ y - (-1) = 3(x - 1) ซึ่งคือ y + 1 = 3x - 3. ย้ายข้างจะได้ y = 3x - 4"
                    },
                    {
                        id: "s1p4-perpendicular-slope",
                        type: "multiple-choice",
                        questionText: "เส้นตรงที่ตั้งฉากกับเส้นตรง y = 2x + 5 จะต้องมีความชันเท่ากับข้อใด",
                        options: [
                            { id: "opt1", text: "2" },
                            { id: "opt2", text: "-2" },
                            { id: "opt3", text: "1/2" },
                            { id: "opt4", text: "-1/2" },
                        ],
                        correctOptionId: "opt4",
                        explanation: "เส้นตรงสองเส้นตั้งฉากกันเมื่อผลคูณของความชัน (m₁ * m₂) เท่ากับ -1. ความชันเส้นแรกคือ 2 ดังนั้น 2 * m₂ = -1 จะได้ m₂ = -1/2"
                    },
                    {
                        id: "s1p5-point-to-line-distance",
                        type: "multiple-choice",
                        questionText: "ระยะห่างระหว่างจุด (1, 2) กับเส้นตรง 3x + 4y - 1 = 0 มีค่าเท่ากับกี่หน่วย",
                        options: [
                            { id: "opt1", text: "1 หน่วย" },
                            { id: "opt2", text: "2 หน่วย" },
                            { id: "opt3", text: "3 หน่วย" },
                            { id: "opt4", text: "5 หน่วย" },
                        ],
                        correctOptionId: "opt2",
                        explanation: "จากสูตร d = |Ax₁ + By₁ + C| / √(A<sup>2</sup> + B<sup>2</sup>). จะได้ d = |3(1) + 4(2) - 1| / √(3<sup>2</sup> + 4<sup>2</sup>) = |3 + 8 - 1| / √(9 + 16) = |10| / 5 = 2 หน่วย"
                    }
                ],
            },
        ]
    },
    {
        id: "topic-2",
        title: "ภาคตัดกรวย - วงกลม",
        review: [
            {
                title: "สมการวงกลม (รูปมาตรฐาน)",
                content: "(x - h)² + (y - k)² = r²<br>โดยที่ (h, k) คือจุดศูนย์กลาง และ r คือรัศมี"
            },
            {
                title: "สมการวงกลม (รูปทั่วไป)",
                content: "x² + y² + Ax + By + C = 0"
            },
            {
                title: "การหารัศมีจากจุดศูนย์กลางไปยังจุดบนเส้นรอบวง",
                content: "ใช้สูตรระยะห่างระหว่างจุดสองจุดเพื่อหาค่า r"
            }
        ],
        stages: [
            {
                id: "stage-2-1",
                title: "สมการวงกลม",
                description: "ทดสอบความรู้เรื่องสมการวงกลม, จุดศูนย์กลาง, และรัศมี",
                problems: [
                    {
                        id: "s2p1-circle-center-radius",
                        type: "multiple-choice",
                        questionText: "จุดศูนย์กลาง (h, k) และรัศมี (r) ของวงกลมที่มีสมการเป็น (x - 2)<sup>2</sup> + (y + 3)<sup>2</sup> = 16 คือข้อใด",
                        options: [
                            { id: "opt1", text: "ศูนย์กลาง (2, 3), รัศมี 4" },
                            { id: "opt2", text: "ศูนย์กลาง (2, -3), รัศมี 4" },
                            { id: "opt3", text: "ศูนย์กลาง (-2, 3), รัศมี 16" },
                            { id: "opt4", text: "ศูนย์กลาง (2, -3), รัศมี 16" },
                        ],
                        correctOptionId: "opt2",
                        explanation: "เทียบกับรูปมาตรฐาน (x - h)<sup>2</sup> + (y - k)<sup>2</sup> = r<sup>2</sup>. จะได้ h = 2, k = -3 และ r<sup>2</sup> = 16 ดังนั้น r = √16 = 4"
                    },
                    {
                        id: "s2p2-circle-origin-equation",
                        type: "multiple-choice",
                        questionText: "สมการวงกลมที่มีจุดศูนย์กลางอยู่ที่จุดกำเนิด (0, 0) และกราฟผ่านจุด (3, 4) คือข้อใด",
                        options: [
                            { id: "opt1", text: "x<sup>2</sup> + y<sup>2</sup> = 5" },
                            { id: "opt2", text: "x<sup>2</sup> + y<sup>2</sup> = 7" },
                            { id: "opt3", text: "x<sup>2</sup> + y<sup>2</sup> = 25" },
                            { id: "opt4", text: "x<sup>2</sup> + y<sup>2</sup> = 49" },
                        ],
                        correctOptionId: "opt3",
                        explanation: "รัศมี (r) คือระยะทางจากจุดศูนย์กลาง (0,0) ไปยังจุดบนกราฟ (3,4). r = √(3<sup>2</sup> + 4<sup>2</sup>) = √25 = 5. สมการคือ x<sup>2</sup> + y<sup>2</sup> = r<sup>2</sup> ซึ่งก็คือ x<sup>2</sup> + y<sup>2</sup> = 5<sup>2</sup> = 25"
                    },
                    {
                        id: "s2p3-circle-standard-form",
                        type: "multiple-choice",
                        questionText: "เมื่อจัดรูปสมการวงกลม x<sup>2</sup> + y<sup>2</sup> - 4x + 6y - 3 = 0 ให้อยู่ในรูปมาตรฐาน จะได้รัศมียาวกี่หน่วย",
                        options: [
                            { id: "opt1", text: "3 หน่วย" },
                            { id: "opt2", text: "4 หน่วย" },
                            { id: "opt3", text: "5 หน่วย" },
                            { id: "opt4", text: "16 หน่วย" },
                        ],
                        correctOptionId: "opt2",
                        explanation: "จัดกำลังสองสมบูรณ์: (x<sup>2</sup> - 4x) + (y<sup>2</sup> + 6y) = 3. จะได้ (x-2)<sup>2</sup> - 4 + (y+3)<sup>2</sup> - 9 = 3. ย้ายข้างได้ (x-2)<sup>2</sup> + (y+3)<sup>2</sup> = 16. ดังนั้น r<sup>2</sup> = 16 และ r = 4 หน่วย"
                    },
                    {
                        id: "s2p4-circle-diameter-ends",
                        type: "multiple-choice",
                        questionText: "วงกลมวงหนึ่งมีจุดปลายของเส้นผ่านศูนย์กลางอยู่ที่จุด (-1, 2) และ (5, 2) จะมีสมการตรงกับข้อใด",
                        options: [
                            { id: "opt1", text: "(x - 2)<sup>2</sup> + (y - 2)<sup>2</sup> = 9" },
                            { id: "opt2", text: "(x - 2)<sup>2</sup> + (y - 2)<sup>2</sup> = 3" },
                            { id: "opt3", text: "(x - 3)<sup>2</sup> + (y - 2)<sup>2</sup> = 9" },
                            { id: "opt4", text: "(x + 1)<sup>2</sup> + (y - 2)<sup>2</sup> = 25" },
                        ],
                        correctOptionId: "opt1",
                        explanation: "จุดศูนย์กลางคือจุดกึ่งกลางของปลายเส้นผ่านศูนย์กลาง: ((-1+5)/2, (2+2)/2) = (2, 2). เส้นผ่านศูนย์กลางยาว 5 - (-1) = 6 หน่วย ดังนั้นรัศมี r = 3. สมการคือ (x-2)<sup>2</sup> + (y-2)<sup>2</sup> = 3<sup>2</sup> = 9"
                    },
                    {
                        id: "s2p5-circle-tangent-axis",
                        type: "multiple-choice",
                        questionText: "สมการวงกลมที่มีจุดศูนย์กลางอยู่ที่จุด (2, 1) และมีเส้นรอบวงสัมผัสกับแกน X คือข้อใด",
                        options: [
                            { id: "opt1", text: "(x - 2)<sup>2</sup> + (y - 1)<sup>2</sup> = 4" },
                            { id: "opt2", text: "(x - 2)<sup>2</sup> + (y - 1)<sup>2</sup> = 1" },
                            { id: "opt3", text: "(x - 1)<sup>2</sup> + (y - 2)<sup>2</sup> = 4" },
                            { id: "opt4", text: "(x - 1)<sup>2</sup> + (y - 2)<sup>2</sup> = 1" },
                        ],
                        correctOptionId: "opt2",
                        explanation: "วงกลมสัมผัสแกน X หมายความว่าระยะทางจากจุดศูนย์กลาง (2, 1) ไปยังแกน X คือรัศมี. ระยะทางนี้เท่ากับค่า y ของจุดศูนย์กลาง คือ 1. ดังนั้น r = 1. สมการคือ (x - 2)<sup>2</sup> + (y - 1)<sup>2</sup> = 1<sup>2</sup> = 1"
                    }
                ]
            }
        ]
    },
    {
        id: "topic-3",
        title: "ภาคตัดกรวย - พาราโบลา",
        review: [
            {
                title: "สมการพาราโบลา (รูปมาตรฐาน)",
                content: "พาราโบลาหงาย/คว่ำ: (x - h)² = 4c(y - k)<br>พาราโบลาตะแคงซ้าย/ขวา: (y - k)² = 4c(x - h)"
            },
            {
                title: "จุดยอด (Vertex)",
                content: "คือจุด (h, k) ในสมการรูปมาตรฐาน"
            },
            {
                title: "จุดโฟกัส (Focus)",
                content: "อยู่ห่างจากจุดยอดเป็นระยะ |c| หน่วย ในทิศทางที่พาราโบลาเปิด"
            },
            {
                title: "เส้นไดเรกตริกซ์ (Directrix)",
                content: "เป็นเส้นตรงที่อยู่ตรงข้ามกับจุดโฟกัส และห่างจากจุดยอดเป็นระยะ |c| หน่วย"
            }
        ],
        stages: [
            {
                id: "stage-3-1",
                title: "สมการพาราโบลา",
                description: "ทดสอบความรู้เรื่องสมการพาราโบลา, จุดยอด, และจุดโฟกัส",
                problems: [
                    {
                        id: "s3p1-parabola-from-table",
                        type: "multiple-choice-table",
                        questionText: "จากตารางค่า x และ y ต่อไปนี้ สอดคล้องกับสมการพาราโบลาในข้อใด",
                        data: {
                            headers: ["x", "y"],
                            rows: [
                                { x: 0, y: 3 }, { x: 1, y: 0 }, { x: 2, y: -1 }, { x: 3, y: 0 }, { x: 4, y: 3 },
                            ]
                        },
                        options: [
                            { id: "opt1", text: "y = (x - 2)<sup>2</sup> - 1" },
                            { id: "opt2", text: "y = (x - 2)<sup>2</sup> + 1" },
                            { id: "opt3", text: "y = -(x - 2)<sup>2</sup> - 1" },
                            { id: "opt4", text: "y = (x - 1)<sup>2</sup> - 2" },
                        ],
                        correctOptionId: "opt1",
                        explanation: "จากตาราง จะเห็นว่าจุดยอด (vertex) ของพาราโบลาคือ (2, -1) ซึ่งเป็นจุดที่ค่า y ต่ำที่สุด. ดังนั้นสมการในรูป y = a(x-h)<sup>2</sup> + k จะมี h=2 และ k=-1. ทำให้ได้ y = a(x-2)<sup>2</sup> - 1. เมื่อแทนค่าจุดอื่น เช่น (1, 0) จะได้ 0 = a(1-2)<sup>2</sup> - 1 ซึ่งทำให้ a=1. ดังนั้นสมการคือ y = (x-2)<sup>2</sup> - 1"
                    },
                    {
                        id: "s3p2-parabola-standard-form",
                        type: "multiple-choice",
                        questionText: "สมการพาราโบลา y = -2x<sup>2</sup> + 8x - 5 เมื่อจัดให้อยู่ในรูปมาตรฐาน y = a(x - h)<sup>2</sup> + k จะมีจุดยอดอยู่ที่จุดใด",
                        options: [
                            { id: "opt1", text: "(2, 5)" }, { id: "opt2", text: "(-2, 3)" }, { id: "opt3", text: "(2, 3)" }, { id: "opt4", text: "(4, 3)" },
                        ],
                        correctOptionId: "opt3",
                        explanation: "จัดรูปโดยใช้กำลังสองสมบูรณ์: y = -2(x<sup>2</sup> - 4x) - 5 = -2[(x-2)<sup>2</sup> - 4] - 5 = -2(x-2)<sup>2</sup> + 8 - 5 = -2(x-2)<sup>2</sup> + 3. เทียบกับรูปมาตรฐาน y = a(x-h)<sup>2</sup>+k จะได้จุดยอด (h, k) คือ (2, 3)"
                    },
                    {
                        id: "s3p3-parabola-focus",
                        type: "multiple-choice",
                        questionText: "พาราโบลาที่มีสมการเป็น (x - 1)<sup>2</sup> = 8(y - 2) จะมีจุดโฟกัสอยู่ที่พิกัดใด",
                        options: [
                            { id: "opt1", text: "(1, 4)" }, { id: "opt2", text: "(1, 0)" }, { id: "opt3", text: "(3, 2)" }, { id: "opt4", text: "(-1, 2)" },
                        ],
                        correctOptionId: "opt1",
                        explanation: "เป็นพาราโบลาหงาย (เนื่องจาก x<sup>2</sup> และ y เป็นบวก). จุดยอดคือ (h, k) = (1, 2). เทียบกับรูปมาตรฐาน (x-h)<sup>2</sup> = 4c(y-k) จะได้ 4c = 8 ดังนั้น c = 2. จุดโฟกัสจะอยู่เหนือจุดยอด c หน่วย คือ (h, k+c) = (1, 2+2) = (1, 4)"
                    },
                    {
                        id: "s3p4-parabola-directrix",
                        type: "multiple-choice",
                        questionText: "พาราโบลาที่มีจุดยอดอยู่ที่ (0, 0) และมีเส้นไดเรกตริกซ์คือ y = -3 จะมีสมการตรงกับข้อใด",
                        options: [
                            { id: "opt1", text: "y = 12x<sup>2</sup>" }, { id: "opt2", text: "x<sup>2</sup> = 12y" }, { id: "opt3", text: "x<sup>2</sup> = -12y" }, { id: "opt4", text: "y<sup>2</sup> = 12x" },
                        ],
                        correctOptionId: "opt2",
                        explanation: "เส้นไดเรกตริกซ์ y = -3 อยู่ใต้จุดยอด (0, 0) แสดงว่าเป็นพาราโบลาหงาย. ระยะจากจุดยอดไปยังไดเรกตริกซ์คือ c = 3. รูปสมการคือ x<sup>2</sup> = 4cy. แทนค่า c จะได้ x<sup>2</sup> = 4(3)y หรือ x<sup>2</sup> = 12y"
                    },
                    {
                        id: "s3p5-parabola-point-on-graph",
                        type: "multiple-choice",
                        questionText: "กราฟพาราโบลาหงายที่มีจุดยอดอยู่ที่จุด (0, 1) และกราฟผ่านจุด (2, 3) มีสมการตรงกับข้อใด",
                        options: [
                            { id: "opt1", text: "y = x<sup>2</sup> + 1" }, { id: "opt2", text: "y = 2x<sup>2</sup> + 1" }, { id: "opt3", text: "y = 0.5x<sup>2</sup> + 1" }, { id: "opt4", text: "y = 0.25x<sup>2</sup> + 1" },
                        ],
                        correctOptionId: "opt3",
                        explanation: "พาราโบลาหงายมีจุดยอดที่ (0, 1) รูปสมการคือ y = a(x-0)<sup>2</sup> + 1 หรือ y = ax<sup>2</sup> + 1. แทนจุด (2, 3) ที่กราฟผ่านลงไป: 3 = a(2)<sup>2</sup> + 1 -> 2 = 4a -> a = 0.5. ดังนั้นสมการคือ y = 0.5x<sup>2</sup> + 1"
                    }
                ]
            }
        ]
    },
    {
        id: "topic-4",
        title: "ภาคตัดกรวย - วงรี",
        review: [
            {
                title: "สมการวงรี (รูปมาตรฐาน)",
                content: "แกนเอกแนวนอน: <span class='formula'>((x-h)²/a²) + ((y-k)²/b²) = 1</span><br>แกนเอกแนวตั้ง: <span class='formula'>((x-h)²/b²) + ((y-k)²/a²) = 1</span><br>โดยที่ a > b เสมอ"
            },
            {
                title: "ความสัมพันธ์ของ a, b, c",
                content: "c² = a² - b²"
            },
            {
                title: "ความยาวแกน",
                content: "แกนเอกยาว 2a, แกนโทยาว 2b"
            },
            {
                title: "จุดโฟกัส (Foci)",
                content: "อยู่บนแกนเอก ห่างจากจุดศูนย์กลาง (h, k) เป็นระยะ c หน่วย"
            }
        ],
        stages: [
            {
                id: "stage-4-1",
                title: "สมการวงรี",
                description: "ทดสอบความรู้เรื่องสมการวงรี, แกนเอก, และจุดโฟกัส",
                problems: [
                    {
                        id: "s4p1-ellipse-center",
                        type: "multiple-choice",
                        questionText: "จุดศูนย์กลางของวงรีที่มีสมการเป็น ((x + 2)<sup>2</sup> / 9) + ((y - 4)<sup>2</sup> / 25) = 1 คือจุดใด",
                        options: [
                            { id: "opt1", text: "(2, -4)" }, { id: "opt2", text: "(-2, 4)" }, { id: "opt3", text: "(3, 5)" }, { id: "opt4", text: "(-2, -4)" },
                        ],
                        correctOptionId: "opt2",
                        explanation: "เทียบกับรูปมาตรฐาน ((x - h)<sup>2</sup> / a<sup>2</sup>) + ((y - k)<sup>2</sup> / b<sup>2</sup>) = 1. จาก x + 2 จะได้ h = -2 และจาก y - 4 จะได้ k = 4. ดังนั้นจุดศูนย์กลาง (h, k) คือ (-2, 4)"
                    },
                    {
                        id: "s4p2-ellipse-focal-distance",
                        type: "multiple-choice",
                        questionText: "จากสมการวงรี (x<sup>2</sup> / 16) + (y<sup>2</sup> / 7) = 1 ระยะห่างจากจุดศูนย์กลางไปยังจุดโฟกัส (ค่า c) มีค่ากี่หน่วย",
                        options: [
                            { id: "opt1", text: "3 หน่วย" }, { id: "opt2", text: "4 หน่วย" }, { id: "opt3", text: "9 หน่วย" }, { id: "opt4", text: "√(23) หน่วย" },
                        ],
                        correctOptionId: "opt1",
                        explanation: "ในวงรี, a<sup>2</sup> คือตัวส่วนที่มากกว่า (a<sup>2</sup>=16) และ b<sup>2</sup> คือตัวส่วนที่น้อยกว่า (b<sup>2</sup>=7). ความสัมพันธ์คือ c<sup>2</sup> = a<sup>2</sup> - b<sup>2</sup>. ดังนั้น c<sup>2</sup> = 16 - 7 = 9. จะได้ c = √9 = 3 หน่วย"
                    },
                    {
                        id: "s4p3-ellipse-axes-equation",
                        type: "multiple-choice",
                        questionText: "สมการวงรีที่มีจุดศูนย์กลางอยู่ที่ (0, 0) แกนเอกอยู่บนแกน X ยาว 10 หน่วย แกนโทยาว 6 หน่วย คือข้อใด",
                        options: [
                            { id: "opt1", text: "(x<sup>2</sup> / 100) + (y<sup>2</sup> / 36) = 1" }, { id: "opt2", text: "(x<sup>2</sup> / 25) + (y<sup>2</sup> / 9) = 1" }, { id: "opt3", text: "(x<sup>2</sup> / 9) + (y<sup>2</sup> / 25) = 1" }, { id: "opt4", text: "(x<sup>2</sup> / 5) + (y<sup>2</sup> / 3) = 1" },
                        ],
                        correctOptionId: "opt2",
                        explanation: "แกนเอกยาว 2a = 10 ดังนั้น a = 5 (a<sup>2</sup> = 25). แกนโทยาว 2b = 6 ดังนั้น b = 3 (b<sup>2</sup> = 9). เนื่องจากแกนเอกอยู่บนแกน X, a<sup>2</sup> จะอยู่ใต้ x<sup>2</sup>. สมการคือ (x<sup>2</sup>/25) + (y<sup>2</sup>/9) = 1"
                    },
                    {
                        id: "s4p4-ellipse-major-axis-length",
                        type: "multiple-choice",
                        questionText: "ความยาวของแกนเอกของวงรีที่มีสมการเป็น 4x<sup>2</sup> + 9y<sup>2</sup> = 36 มีค่าเท่ากับกี่หน่วย",
                        options: [
                            { id: "opt1", text: "4 หน่วย" }, { id: "opt2", text: "6 หน่วย" }, { id: "opt3", text: "9 หน่วย" }, { id: "opt4", text: "12 หน่วย" },
                        ],
                        correctOptionId: "opt2",
                        explanation: "จัดรูปสมการโดยนำ 36 หารตลอด: (4x<sup>2</sup>/36) + (9y<sup>2</sup>/36) = 36/36. จะได้ (x<sup>2</sup>/9) + (y<sup>2</sup>/4) = 1. ค่า a<sup>2</sup> คือตัวส่วนที่มากกว่า, a<sup>2</sup> = 9 ดังนั้น a = 3. ความยาวแกนเอกคือ 2a = 2(3) = 6 หน่วย"
                    },
                    {
                        id: "s4p5-ellipse-foci-coordinates",
                        type: "multiple-choice",
                        questionText: "จุดโฟกัสทั้งสองของวงรีที่มีสมการ ((x - 1)<sup>2</sup> / 25) + ((y - 2)<sup>2</sup> / 16) = 1 คือข้อใด",
                        options: [
                            { id: "opt1", text: "(-2, 2) และ (4, 2)" }, { id: "opt2", text: "(1, -1) และ (1, 5)" }, { id: "opt3", text: "(1, 2) และ (4, 2)" }, { id: "opt4", text: "(-3, 2) และ (3, 2)" },
                        ],
                        correctOptionId: "opt1",
                        explanation: "จุดศูนย์กลางคือ (1, 2). a<sup>2</sup> = 25, b<sup>2</sup> = 16. หาค่า c จาก c<sup>2</sup> = a<sup>2</sup> - b<sup>2</sup> = 25 - 16 = 9, ดังนั้น c = 3. แกนเอกขนานแกน X (เพราะ a<sup>2</sup> อยู่ใต้ x). จุดโฟกัสจึงขยับซ้าย-ขวาจากจุดศูนย์กลางไป c หน่วย: (1±3, 2). จะได้จุดโฟกัสคือ (-2, 2) และ (4, 2)"
                    }
                ]
            }
        ]
    },
    {
        id: "topic-5",
        title: "ภาคตัดกรวย - ไฮเพอร์โบลา",
        review: [
            {
                title: "สมการไฮเพอร์โบลา (รูปมาตรฐาน)",
                content: "แกนตามขวางแนวนอน: <span class='formula'>((x-h)²/a²) - ((y-k)²/b²) = 1</span><br>แกนตามขวางแนวตั้ง: <span class='formula'>((y-k)²/a²) - ((x-h)²/b²) = 1</span>"
            },
            {
                title: "ความสัมพันธ์ของ a, b, c",
                content: "c² = a² + b²"
            },
            {
                title: "สมการเส้นกำกับ (Asymptotes)",
                content: "y - k = ±(b/a)(x - h)  (สำหรับแกนแนวนอน)<br>y - k = ±(a/b)(x - h)  (สำหรับแกนแนวตั้ง)"
            },
            {
                title: "จุดยอด (Vertices)",
                content: "อยู่บนแกนตามขวาง ห่างจากจุดศูนย์กลาง (h, k) เป็นระยะ a หน่วย"
            }
        ],
        stages: [
            {
                id: "stage-5-1",
                title: "สมการไฮเพอร์โบลา",
                description: "ทดสอบความรู้เรื่องสมการไฮเพอร์โบลา, จุดยอด, และเส้นกำกับ",
                problems: [
                    {
                        id: "s5p1-hyperbola-center",
                        type: "multiple-choice",
                        questionText: "จุดศูนย์กลางของไฮเพอร์โบลาที่มีสมการเป็น ((y - 3)<sup>2</sup> / 16) - ((x + 1)<sup>2</sup> / 9) = 1 คือจุดใด",
                        options: [
                            { id: "opt1", text: "(3, -1)" }, { id: "opt2", text: "(-1, 3)" }, { id: "opt3", text: "(1, -3)" }, { id: "opt4", text: "(-3, 1)" },
                        ],
                        correctOptionId: "opt2",
                        explanation: "เทียบกับรูปมาตรฐาน ((y - k)<sup>2</sup> / a<sup>2</sup>) - ((x - h)<sup>2</sup> / b<sup>2</sup>) = 1. จาก x + 1 จะได้ h = -1 และจาก y - 3 จะได้ k = 3. ดังนั้นจุดศูนย์กลาง (h, k) คือ (-1, 3)"
                    },
                    {
                        id: "s5p2-hyperbola-identification",
                        type: "multiple-choice",
                        questionText: "สมการในข้อใดต่อไปนี้มีลักษณะกราฟเป็นรูป 'ไฮเพอร์โบลา'",
                        options: [
                            { id: "opt1", text: "x<sup>2</sup> + 4y<sup>2</sup> = 16" }, { id: "opt2", text: "x<sup>2</sup> - 2y<sup>2</sup> - 4 = 0" }, { id: "opt3", text: "y = x<sup>2</sup> - 4x" }, { id: "opt4", text: "x<sup>2</sup> + y<sup>2</sup> = 9" },
                        ],
                        correctOptionId: "opt2",
                        explanation: "ไฮเพอร์โบลามีลักษณะเด่นคือพจน์ x<sup>2</sup> และ y<sup>2</sup> มีเครื่องหมายต่างกัน. ข้อ 2) จัดรูปได้เป็น x<sup>2</sup> - 2y<sup>2</sup> = 4 ซึ่งมีพจน์ x<sup>2</sup> เป็นบวกและ y<sup>2</sup> เป็นลบ. (ข้อ 1 คือวงรี, ข้อ 3 คือพาราโบลา, ข้อ 4 คือวงกลม)"
                    },
                    {
                        id: "s5p3-hyperbola-focal-distance",
                        type: "multiple-choice",
                        questionText: "ไฮเพอร์โบลา (x<sup>2</sup> / 9) - (y<sup>2</sup> / 16) = 1 จะมีระยะห่างระหว่างจุดโฟกัสทั้งสองเท่ากับกี่หน่วย",
                        options: [
                            { id: "opt1", text: "5 หน่วย" }, { id: "opt2", text: "7 หน่วย" }, { id: "opt3", text: "10 หน่วย" }, { id: "opt4", text: "14 หน่วย" },
                        ],
                        correctOptionId: "opt3",
                        explanation: "ในไฮเพอร์โบลา, ความสัมพันธ์คือ c<sup>2</sup> = a<sup>2</sup> + b<sup>2</sup>. จากสมการ a<sup>2</sup> = 9 และ b<sup>2</sup> = 16. ดังนั้น c<sup>2</sup> = 9 + 16 = 25, จะได้ c = 5. ระยะห่างระหว่างโฟกัสทั้งสองคือ 2c = 2(5) = 10 หน่วย"
                    },
                    {
                        id: "s5p4-hyperbola-asymptotes",
                        type: "multiple-choice",
                        questionText: "สมการของเส้นกำกับ (Asymptotes) ของไฮเพอร์โบลา (x<sup>2</sup> / 4) - (y<sup>2</sup> / 9) = 1 คือข้อใด",
                        options: [
                            { id: "opt1", text: "y = ± (2/3)x" }, { id: "opt2", text: "y = ± (3/2)x" }, { id: "opt3", text: "y = ± (4/9)x" }, { id: "opt4", text: "y = ± (9/4)x" },
                        ],
                        correctOptionId: "opt2",
                        explanation: "ไฮเพอร์โบลาเปิดตามแนวแกน X (เพราะพจน์ x<sup>2</sup> เป็นบวก). จากสมการ a<sup>2</sup>=4 (a=2) และ b<sup>2</sup>=9 (b=3). สูตรเส้นกำกับสำหรับไฮเพอร์โบลาแนวนอนคือ y - k = ±(b/a)(x - h). ในที่นี้ (h,k) คือ (0,0) ดังนั้น y = ±(3/2)x"
                    },
                    {
                        id: "s5p5-hyperbola-vertices",
                        type: "multiple-choice",
                        questionText: "จุดยอด (Vertices) ของไฮเพอร์โบลาที่มีสมการเป็น ((x - 2)<sup>2</sup> / 16) - ((y - 1)<sup>2</sup> / 9) = 1 คือข้อใด",
                        options: [
                            { id: "opt1", text: "(-2, 1) และ (6, 1)" }, { id: "opt2", text: "(2, -2) และ (2, 4)" }, { id: "opt3", text: "(2, 1) และ (6, 1)" }, { id: "opt4", text: "(0, 1) และ (4, 1)" },
                        ],
                        correctOptionId: "opt1",
                        explanation: "ไฮเพอร์โบลาเปิดตามแนวแกน X (เพราะพจน์ x เป็นบวก). จุดศูนย์กลางคือ (2, 1). ค่า a<sup>2</sup> = 16 ดังนั้น a = 4. จุดยอดหาได้จากการขยับซ้าย-ขวาจากจุดศูนย์กลางไป a หน่วย: (2±4, 1). จะได้จุดยอดคือ (-2, 1) และ (6, 1)"
                    }
                ]
            }
        ]
    }
];