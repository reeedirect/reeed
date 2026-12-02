window.KB_Q_QH1 = [
 {
  "id": "qh-b选择n1",
  "year": 0,
  "type": "选择",
  "no": 1,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "1、 段寄存器＿＿＿＿＿＿不能从堆栈弹出。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2",
   "c2-8"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   5,
   6
  ],
  "options": [
   "SS",
   "CS",
   "DS",
   "ES"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B",
  "note": "段寄存器 CS 不能从堆栈弹出（不能作为 POP 的目的操作数）。",
  "noteKind": "红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n2",
  "year": 0,
  "type": "选择",
  "no": 2,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "2、中断传送方式下,当外部需要输入输出数据,向 CPU 发出中断请求信号,由接口电路使＿＿＿＿＿＿信号有效，引起中断响应。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c7-1",
   "c7-3",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "HLDA",
   "INTR",
   "HOLD",
   "INTA"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n3",
  "year": 0,
  "type": "选择",
  "no": 3,
  "source": "强化练习",
  "level": "练习",
  "ch": 5,
  "stem": "3、设初值 AX=6264H, CX=0004H, 在执行下列程序段后 AX=＿＿＿＿＿＿。\n\n```asm\n        AND AX, AX\n        JZ DONE\n        SHL CX, 1\n        ROR AX, CL\nDONE:   OR AX, 1234H\n```",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c5-2",
   "c2-2",
   "c8-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "1234H",
   "6264H",
   "7676H",
   "5634H"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "C",
  "correct": "C",
  "note": "移位指令使用 CX 低 8 位（即 CL）；`SHL CX, 1` 后 `CL=8`，`ROR AX, CL` 将 `6264H` 循环右移 8 位得 `6462H`，再与 `1234H` 按位或得 `7676H`。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n4",
  "year": 0,
  "type": "选择",
  "no": 4,
  "source": "强化练习",
  "level": "练习",
  "ch": 6,
  "stem": "4、在微型计算机中使用＿＿＿＿＿＿来区分不同的外设。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c6-2",
   "c2-3",
   "c3-1"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "物理地址",
   "偏移地址",
   "有效地址",
   "I/O 端口地址"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n5",
  "year": 0,
  "type": "选择",
  "no": 5,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "5、正数的反码与原码＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-1"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "不相等",
   "相等",
   "无法确定是否相等"
  ],
  "optMarks": [
   "A",
   "B",
   "C"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n6",
  "year": 0,
  "type": "选择",
  "no": 6,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "6、以下关于字节和字长的说法有误的是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-3",
   "c1-4",
   "c11-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "一个字节由 8 位二进制位组成。",
   "字长是计算机内部一次可以处理的二进制数的位数。",
   "字长依赖于具体的机器，而字节不依赖具体的机器。",
   "字长越长，处理精度越高，但处理速度越慢。"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D",
  "note": "字长越长，处理精度越高，且处理速度越**快**（选项 D 说“越慢”有误）。",
  "noteKind": "错题订正",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n7",
  "year": 0,
  "type": "选择",
  "no": 7,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "7、计算机中，存储信息的最小单位＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [],
  "blankLabels": [],
  "img": "",
  "options": [
   "位",
   "字节",
   "字",
   "存储单元"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A",
  "note": "区分概念：计算机中存储信息的最小单位是**位（bit）**。",
  "noteKind": "红笔标注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n8",
  "year": 0,
  "type": "选择",
  "no": 8,
  "source": "强化练习",
  "level": "练习",
  "ch": 5,
  "stem": "8、存储器中，存储信息的最小单位＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [],
  "blankLabels": [],
  "img": "",
  "options": [
   "位",
   "字节",
   "字",
   "存储单元"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B",
  "note": "结合红笔旁注：**存储容量的基本单位是字节（Byte）**，而存储信息的最小单位是位，注意审题区分“最小单位”与“容量基本单位”。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n9",
  "year": 0,
  "type": "选择",
  "no": 9,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "9、8086 微处理器可寻址访问的 I/O 空间为＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-4"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   7
  ],
  "options": [
   "1KB",
   "64KB",
   "640KB",
   "1MB"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B",
  "note": "8086 使用低 16 位地址线寻址 I/O 端口，I/O 寻址空间为 **64KB**（与第 10 题内存空间 1MB 对比记忆）。",
  "noteKind": "错题 / 红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n10",
  "year": 0,
  "type": "选择",
  "no": 10,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "10、 8086 微处理器可寻址访问的内存存储空间为＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "1KB",
   "64KB",
   "640KB",
   "1M"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n11",
  "year": 0,
  "type": "选择",
  "no": 11,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "11、由 8088CPU 组成的 PC 机的数据线是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c5-3",
   "c9-1",
   "c9-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "8 条单向线",
   "16 条单向线",
   "8 条双向线",
   "16 条双向线"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "8088 **外部**数据总线为 **8 条双向线**（内部 16 位，外部 8 位；8086 外部才是 16 条双向线）。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n12",
  "year": 0,
  "type": "选择",
  "no": 12,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "12、NEG 指令是一个＿＿＿＿＿＿操作数指令。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "单",
   "双",
   "无",
   "任意多个"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n13",
  "year": 0,
  "type": "选择",
  "no": 13,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "13、一个 8259 可提供＿＿＿＿＿＿个类型号。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c7-2",
   "c7-5"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "1",
   "8",
   "16",
   "64"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n14",
  "year": 0,
  "type": "选择",
  "no": 14,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "14、响应 INTR 请求的必要条件是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c7-1",
   "c3-7"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "IF=0",
   "IF=1",
   "TF=0",
   "TF=1"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n15",
  "year": 0,
  "type": "选择",
  "no": 15,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "15、完成将累加器 AL 清零，并使进位标志 CF 清零，下面错误的指令是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-2",
   "c3-3",
   "c3-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "MOV AL,00H",
   "AND AL,00H",
   "XOR AL,AL",
   "SUB AL,AL"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n16",
  "year": 0,
  "type": "选择",
  "no": 16,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "16、二进制数 1101.01 转换成十进制数是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-3",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "17.256",
   "13.5",
   "13.25",
   "17.5"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n17",
  "year": 0,
  "type": "选择",
  "no": 17,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "17、二进制数 111010.11 转换成十六进制数是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-3",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "3A.3",
   "3A.C",
   "E8.3",
   "E8.C"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n18",
  "year": 0,
  "type": "选择",
  "no": 18,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "18、将十六进制数 FF.1 转换成十进制数是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-3",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "255.625",
   "2501625",
   "255.0625",
   "250.0625"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "小数部分计算纠错：$1 \\times 16^{-1} = 0.0625$，故 $FF.1\\text{H} = 255.0625$（原选 A 错把小数部分算成 0.625）。",
  "noteKind": "错题订正",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n19",
  "year": 0,
  "type": "选择",
  "no": 19,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "19、十进制正数 43 的八位二进制原码＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-1",
   "c1-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "00110101",
   "00101011",
   "10110101",
   "10101011"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n20",
  "year": 0,
  "type": "选择",
  "no": 20,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "20、十进制正数 38 的八位二进制补码是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-1",
   "c1-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "00011001",
   "10100110",
   "10011001",
   "00100110"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n21",
  "year": 0,
  "type": "选择",
  "no": 21,
  "source": "强化练习",
  "level": "练习",
  "ch": 0,
  "stem": "21、连接主机与外设间的电路称为＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "接口",
   "端口",
   "数字电路",
   "转换电路"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A",
  "note": "连接主机与外设间的电路称为**接口**（注意区分“接口”与“端口”）。",
  "noteKind": "错题 / 红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n22",
  "year": 0,
  "type": "选择",
  "no": 22,
  "source": "强化练习",
  "level": "练习",
  "ch": 5,
  "stem": "22、地址译码的作用是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c5-4"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   8
  ],
  "options": [
   "设计接口",
   "区分不同外设",
   "接至地址总线",
   "向外设输出数据"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n23",
  "year": 0,
  "type": "选择",
  "no": 23,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "23、中断控制器 8259 可管理＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c7-1",
   "c7-5"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "非屏蔽中断",
   "指令中断",
   "外部中断",
   "可屏蔽中断"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D",
  "note": "8259A 专门用于管理外部**可屏蔽中断**（INTR）。",
  "noteKind": "错题订正",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n24",
  "year": 0,
  "type": "选择",
  "no": 24,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "24、对 INT N 指令，其中断向量存放在内存从＿＿＿＿＿＿开始的地址中。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c7-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "DS*10H+N*4",
   "DS*10H+N",
   "0*10H+N*4",
   "0*10H+N"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n25",
  "year": 0,
  "type": "选择",
  "no": 25,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "25、8259 的中断服务寄存器 ISR 的某一位如果置 1，则表示＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c7-3",
   "c7-5",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "8259 中断服务故障",
   "CPU 正在执行中断服务程序",
   "外部设备可以请求中断服务",
   "中断服务程序刚执行完毕"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n26",
  "year": 0,
  "type": "选择",
  "no": 26,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "26、CPU 执行算术运算指令不会影响的标志位是（　　）。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-7"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "溢出标志",
   "符号标志",
   "零标志",
   "方向标志"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n27",
  "year": 0,
  "type": "选择",
  "no": 27,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "27、指令队列的作用是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-1"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "暂存操作数地址",
   "暂存操作数",
   "暂存指令地址",
   "暂存预取指令"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n28",
  "year": 0,
  "type": "选择",
  "no": 28,
  "source": "强化练习",
  "level": "练习",
  "ch": 6,
  "stem": "28、当 $\\mathrm{M}/\\overline{\\mathrm{IO}}$=0, $\\overline{\\mathrm{RD}}$=0, $\\overline{\\mathrm{WR}}$=1 时，CPU 完成的操作是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-5"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "存储器读",
   "I/O 读",
   "存储器写",
   "I/O 写"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n29",
  "year": 0,
  "type": "选择",
  "no": 29,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "29、对于下列程序段：\n\n```asm\nAGAIN:  MOV ES:[DI], AL\n        INC DI\n        LOOP AGAIN\n```\n\n可用指令＿＿＿＿＿＿完成。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-2",
   "c3-5"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "REP MOVSB",
   "REP LODSB",
   "REP STOSB",
   "REP SCASB"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n30",
  "year": 0,
  "type": "选择",
  "no": 30,
  "source": "强化练习",
  "level": "练习",
  "ch": 6,
  "stem": "30、主机与外设传送数据时,采用＿＿＿＿＿＿，CPU 的效率最高。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c6-4",
   "c6-5",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "程序查询方式",
   "中断方式",
   "DMA 方式",
   "同步方式"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n31",
  "year": 0,
  "type": "选择",
  "no": 31,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "31、除法出错是属于＿＿＿＿＿＿中断。",
  "grade": "self",
  "status": "有答案",
  "concepts": [],
  "blankLabels": [],
  "img": "",
  "options": [
   "线路故障",
   "内部",
   "INTO",
   "单步"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n32",
  "year": 0,
  "type": "选择",
  "no": 32,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "32、下列对立即数寻址方式描述正确的是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-1",
   "c1-3"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   9
  ],
  "options": [
   "立即数只能是 16 位二进制数",
   "立即数可以是小数或者变量",
   "立即数只能是整数",
   "源操作数和目的操作数都可以采用立即数寻址方式"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "立即数只能是**整数**（不能是小数或变量，且不能作目的操作数）。",
  "noteKind": "错题 / 红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n33",
  "year": 0,
  "type": "选择",
  "no": 33,
  "source": "强化练习",
  "level": "练习",
  "ch": 6,
  "stem": "33、DMA 数据传送,是由＿＿＿＿＿＿控制的。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c6-5",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "硬件控制器",
   "程序",
   "CPU",
   "外设"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n34",
  "year": 0,
  "type": "选择",
  "no": 34,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "34、乘法运算是双操作数运算,但是,在指令中却只指定一个操作数,另一个操作数是隐含规定的,隐含操作数为＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "AL/AX",
   "BL/BX",
   "CL/CX",
   "DL/DX"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n35",
  "year": 0,
  "type": "选择",
  "no": 35,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "35、指令 LOOPE X1:＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-6",
   "c3-7",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "当 CX≠0 或者 ZF=0 时转移到 X1",
   "当 CX≠0 或者 ZF=1 时转移到 X1",
   "当 CX=0 而且 ZF=1 时转移到 X1",
   "当 CX≠0 而且 ZF=0 时转移到 X1",
   "当 CX≠0 而且 ZF=1 时转移到 X1",
   "当 CX=0 而且 ZF=0 时转移到 X1"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D",
   "E",
   "F"
  ],
  "diff": "基础",
  "answer": "E",
  "correct": "E"
 },
 {
  "id": "qh-b选择n36",
  "year": 0,
  "type": "选择",
  "no": 36,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "36、在 8086/8088 微机系统中,将 AL 内容送到 I/O 接口中,使用的指令是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-4",
   "c3-2",
   "c6-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "OUT 端口地址, AL",
   "MOV AL, 端口地址",
   "OUT AL, 端口地址",
   "IN AL, 端口地址"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n37",
  "year": 0,
  "type": "选择",
  "no": 37,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "37、下列＿＿＿＿＿＿指令不影响进位标志 CF 的状态。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-3",
   "c3-7"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "`ADD`",
   "`SUB`",
   "`INC`",
   "`CMP`"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "**`INC`、`DEC` 指令不影响进位标志 CF**（ADD、SUB、CMP 均影响 CF）。",
  "noteKind": "红笔标答 / 笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n38",
  "year": 0,
  "type": "选择",
  "no": 38,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "38、8086/8088 系统中把 1M 存储空间分成 16 个逻辑段(0~15), 每个逻辑段的容量＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-4",
   "c5-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "≠64KB",
   "=64KB",
   "≤64KB",
   "≥64KB"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n39",
  "year": 0,
  "type": "选择",
  "no": 39,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "39、已知 DS=2000H, BX=3000H, SI=4000H。执行完毕 `MOV AL,[BX+SI]` 之后,将＿＿＿＿＿＿存储单元的内容送到 AL 寄存器去。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-2",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "27000H",
   "27001H",
   "9000H",
   "9001H"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n40",
  "year": 0,
  "type": "选择",
  "no": 40,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "40、下列四条指令中,＿＿＿＿＿＿是错误的。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-2",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "`LEA AX,[2728H]`",
   "`LEA CX, 6093H`",
   "`LEA SP,[0482H]`",
   "`LEA BX,[BP+SI]`"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n41",
  "year": 0,
  "type": "选择",
  "no": 41,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "41、将 11.375D 转换成二进制数,为＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-3",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   10
  ],
  "options": [
   "1101.011B",
   "1011.011B",
   "1101.101 B",
   "1011.101B"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n42",
  "year": 0,
  "type": "选择",
  "no": 42,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "42、为 8086CPU 提供地址总线需要＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "一个 8286",
   "两个 8286",
   "两个 8282",
   "三个 8282"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D",
  "note": "**8282 是 8 位地址锁存器**（8086 有 20 位地址线，需 **3 片 8282**）；8286 / 74LS244 是数据缓冲器，不要混淆。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n43",
  "year": 0,
  "type": "选择",
  "no": 43,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "43、在 8086/8088 中,一个最基本的总线周期由 4 个时钟周期组成,假设 8086 的主频为 10MHz , 则一个时钟周期是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-7",
   "c8-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "100ns",
   "200ns",
   "250ns",
   "400ns"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n44",
  "year": 0,
  "type": "选择",
  "no": 44,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "44、堆栈的深度由＿＿＿＿＿＿寄存器决定。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2",
   "c2-8"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "SI",
   "DI",
   "SP",
   "BP"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "堆栈深度由堆栈指针寄存器 **SP** 决定。",
  "noteKind": "红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n45",
  "year": 0,
  "type": "选择",
  "no": 45,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "45、在寄存器 AX、BX 中有两个带符号数",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-3",
   "c3-7",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "B, 利用 `CMP AX,BX` 指令比较两者的大小, 若 A>B, 则标志位的状态应是＿＿＿＿＿＿。\nA. OF=0, SF=0",
   "OF=0, SF=1",
   "OF=1, SF=0",
   "CF=1, SF=0"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n46",
  "year": 0,
  "type": "选择",
  "no": 46,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "46、指令 `ADD AX,[BX+DI+20H]` 源操作数的寻址方式为＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-1",
   "c3-3",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "相对基址变址寻址",
   "基址变址寻址",
   "堆栈段基址寻址",
   "数据段基址寻址"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n47",
  "year": 0,
  "type": "选择",
  "no": 47,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "47、将二进制数 1110 1010.0011B 转换为八进制和十六进制数, 分别为＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-3",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "352.14Q; 0EA.3H",
   "352.25Q; 0EB.5H",
   "363.25Q; 0EA.3H",
   "352.14Q; 0FA.3H"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n48",
  "year": 0,
  "type": "选择",
  "no": 48,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "48、8086 有两种工作模式，当＿＿＿＿＿＿时为最小工作模式。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c6-5",
   "c7-1"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "$\\mathrm{MN}/\\overline{\\mathrm{MX}}$ = 0",
   "$\\mathrm{MN}/\\overline{\\mathrm{MX}}$ = 1",
   "INTR = 1",
   "HOLD = 1"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n49",
  "year": 0,
  "type": "选择",
  "no": 49,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "49、采用寄存器寻址方式时，＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-1",
   "c2-2",
   "c2-7"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "对 16 位操作数来说，寄存器只能采用 AX, BX, CX, DX",
   "只能对源操作数采用寄存器寻址方式",
   "比直接寻址方式的指令执行速度要慢",
   "操作就在 CPU 内部进行，不需要使用总线周期"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D",
  "note": "纠错 A 项：16 位寄存器寻址并非只能用 AX/BX/CX/DX，**SI、DI、BP、SP 也可以**；寄存器寻址在 CPU 内部完成，无需使用总线周期。",
  "noteKind": "红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n50",
  "year": 0,
  "type": "选择",
  "no": 50,
  "source": "强化练习",
  "level": "练习",
  "ch": 0,
  "stem": "50、设初值 BX=6D16H, AX=1100H, 则执行下列程序段后, BX=＿＿＿＿＿＿。\n\n```asm\n        MOV CL, 06H\n        ROL AX, CL\n        SHR BX, CL\n```",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2",
   "c8-4"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   11
  ],
  "options": [
   "01B4H",
   "4004H",
   "41B1H",
   "04B1H"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "A",
  "correct": "A",
  "note": "审题提醒：题目问的是最终 **BX** 的值（而非 AX），且 `SHR BX, CL` 为逻辑右移 6 位（高位补 0），得 `01B4H`。",
  "noteKind": "红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n51",
  "year": 0,
  "type": "选择",
  "no": 51,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "51、某微机最大可寻址的内存空间为 16MB, 其 CPU 地址总线至少应有＿＿＿＿＿＿条。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "32",
   "16",
   "20",
   "24"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n52",
  "year": 0,
  "type": "选择",
  "no": 52,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "52、8086 的 SS=1060H, SP=0010H, AX=1234H, 当执行一条 `PUSH AX` 指令时, 1234H 存放的实际地址是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "(10610H)=12H　　(10611H)=34H",
   "(10610H)=34H　　(10611H)=12H",
   "(1060EH)=12H　　(1060FH)=34H",
   "(1060EH)=34H　　(1060FH)=12H"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "D",
  "correct": "D",
  "note": "`PUSH AX` 先 `SP-2` 得 `000EH`，按小端方式“低字节存低地址、高字节存高地址”，即 `(1060EH)=34H`、`(1060FH)=12H`。",
  "noteKind": "红笔标注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n53",
  "year": 0,
  "type": "选择",
  "no": 53,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "53、下面寄存器＿＿＿＿＿＿＿＿使用时的默认段寄存器为 SS。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "AX",
   "BX",
   "SP",
   "SI"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "堆栈操作默认段寄存器对应关系为 **`SS:SP`**（BP 也默认使用 SS）。",
  "noteKind": "红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n54",
  "year": 0,
  "type": "选择",
  "no": 54,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "54、指令＿＿＿＿＿＿的源操作数的寻址方式为直接寻址。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-1",
   "c3-2",
   "c3-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "`MOV [2000H], AL`",
   "`MOV AX, DX`",
   "`MOV AX, 2000H`",
   "`XOR AL, [2000H]`"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D",
  "note": "审题看清是**源操作数**；C 项 `MOV AX, 2000H` 中 `2000H` 是**立即数**寻址，A 项直接寻址在目的操作数，只有 D 项 `XOR AL, [2000H]` 的源操作数为直接寻址。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n55",
  "year": 0,
  "type": "选择",
  "no": 55,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "55、中断向量是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c7-2",
   "c7-3",
   "c4-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "子程序入口地址。",
   "中断服务程序入口地址",
   "中断服务程序出口地址",
   "中断返回地址"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n56",
  "year": 0,
  "type": "选择",
  "no": 56,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "56、微处理器中每个字所包含的二进制位数叫＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-3",
   "c1-4",
   "c11-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "双字",
   "字",
   "字节",
   "字长"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n57",
  "year": 0,
  "type": "选择",
  "no": 57,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "57、8086CPU 中负责与 I/O 端口交换数据的寄存器为＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "AX/AL",
   "BX/BL",
   "CX/CL",
   "DX/DL"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n58",
  "year": 0,
  "type": "选择",
  "no": 58,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "58、十六进制数 2B.4H 转换为二进制数和十进制数分别为＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-3",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   12
  ],
  "options": [
   "00101011.0100 B; 43.25D",
   "00111011.0100 B; 43.15D",
   "10101011.0101 B; 42.55D",
   "01101011.0101 0110 B; 41.35D"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n59",
  "year": 0,
  "type": "选择",
  "no": 59,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "59、[x]补=11011100B, 则 x 的真值为＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-1"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "-36D",
   "92D",
   "-28D",
   "5CH"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n60",
  "year": 0,
  "type": "选择",
  "no": 60,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "60、若指令的运算结果不为 0 且低 8 位中\"1\"的个数为偶数, 则标志寄存器中 ZF 和 PF 的状态为＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-7",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "0, 0",
   "0, 1",
   "1, 0",
   "1, 1"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "B",
  "correct": "B",
  "note": "结果不为 0 则 `ZF=0`，低 8 位中“1”的个数为偶数则 `PF=1`。",
  "noteKind": "红笔标注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n61",
  "year": 0,
  "type": "选择",
  "no": 61,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "61、根据下面定义的数据段:\n\n```asm\nDSEG    SEGMENT\n        DAT1  DB    '1234'\n        DAT2  DW    5678H\n        DAT3  DD    12345678H\n        ADDR  EQU   DAT3-DAT1\nDSEG    ENDS\n```\n\n执行指令 `MOV AX,ADDR` 后, AX 寄存器中的内容是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-2",
   "c3-3",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "5678H",
   "0008H",
   "0006H",
   "0004H"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "C",
  "correct": "C",
  "note": "两个变量标号相减（`DAT3 - DAT1`）表示**两者之间存储单元的字节数（偏移地址差）**；`'1234'` 占 4 字节（ASCII 码 `31H~34H`），`DW 5678H` 占 2 字节，合计 `0006H`。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n62",
  "year": 0,
  "type": "选择",
  "no": 62,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "62、在存储体系中，辅存的作用是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-4",
   "c5-3",
   "c8-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "弥补主存的存取速度不足",
   "缩短主存的读写周期",
   "弥补主存容量不足的缺陷",
   "减少 CPU 访问内存的次数"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "辅存**属于外存**，用于弥补主存容量不足的缺陷。",
  "noteKind": "红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n63",
  "year": 0,
  "type": "选择",
  "no": 63,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "63、8086/8088 在复位之后再重新启动时, 便从内存的＿＿＿＿＿＿处开始执行指令, 使系统在启动时, 能自动进入系统程序。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-9",
   "c9-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "0FFFF0H",
   "0FFFFH",
   "0000H",
   "0001H"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n64",
  "year": 0,
  "type": "选择",
  "no": 64,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "64、8086 的 SS=1060H, SP=0010H, AX=1234H, 当执行一条 `PUSH AX` 指令时, 1234H 存放的实际地址是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "(10610H)=12H　(10611H)=34H",
   "(10610H)=34H　(10611H)=12H",
   "(1060EH)=12H　(1060FH)=34H",
   "(1060EH)=34H　(1060FH)=12H"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n65",
  "year": 0,
  "type": "选择",
  "no": 65,
  "source": "强化练习",
  "level": "练习",
  "ch": 0,
  "stem": "65、CPU 与外设交换信息时,是通过＿＿＿＿＿＿传送外设控制和外设状态信息的。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "数据总线",
   "地址总线",
   "控制总线",
   "局部总线"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A",
  "note": "易错点：外设的**控制信息（控制字）和状态信息（状态字）**均通过**数据总线**传送（而非控制总线，原错选 C）。",
  "noteKind": "错题订正",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n66",
  "year": 0,
  "type": "选择",
  "no": 66,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "66、8086 执行 `OUT DX,AL` 指令时, ＿＿＿＿＿＿的值输出到地址总线上。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2",
   "c6-3"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   13
  ],
  "options": [
   "AL",
   "AX",
   "DL",
   "DX"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n67",
  "year": 0,
  "type": "选择",
  "no": 67,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "67、IO 读有效时要求 8086 的＿＿＿＿＿＿引脚同时输出低电平。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-5",
   "c6-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "IN 和 OUT",
   "$\\mathrm{M}/\\overline{\\mathrm{IO}}$ 和 $\\overline{\\mathrm{RD}}$",
   "ALE 和 $\\overline{\\mathrm{RD}}$",
   "地址和数据"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n68",
  "year": 0,
  "type": "选择",
  "no": 68,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "68、CPU 对非屏蔽中断的响应, 必须根据＿＿＿＿＿＿标志位的状态来决定是否响应。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-7"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "IF",
   "DF",
   "TF",
   "ZF"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n69",
  "year": 0,
  "type": "选择",
  "no": 69,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "69、中断向量表中存放的是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c7-2",
   "c7-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "中断类型码",
   "中断服务程序",
   "中断向量码",
   "中断服务程序入口地址"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n70",
  "year": 0,
  "type": "选择",
  "no": 70,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "70、中断控制器 8259 中没有＿＿＿＿＿＿寄存器。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c7-3",
   "c7-4",
   "c7-5"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "中断服务",
   "中断屏蔽",
   "中断响应",
   "中断请求"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "8259A 内部寄存器包括：**ISR（中断服务）、IRR（中断请求）、IMR（中断屏蔽）、PR（优先级判别）**，没有“中断响应”寄存器。",
  "noteKind": "红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n71",
  "year": 0,
  "type": "选择",
  "no": 71,
  "source": "强化练习",
  "level": "练习",
  "ch": 0,
  "stem": "71、动态基本存储单元内保存电荷的时间有限, 通常在＿＿＿＿＿＿内都必须刷新一次。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c5-1"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "4ms",
   "2ms",
   "2ns",
   "2s"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B",
  "note": "DRAM 动态存储单元通常在 **2ms** 内必须刷新一次。",
  "noteKind": "错题订正",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n72",
  "year": 0,
  "type": "选择",
  "no": 72,
  "source": "强化练习",
  "level": "练习",
  "ch": 5,
  "stem": "72、以下哪项的存在对提高微处理器的处理速度具有重要作用的是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c6-4",
   "c6-5"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "DMA 功能",
   "中断处理",
   "Cache 存储器",
   "微程序控制"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "DMA 的作用是**加速 I/O**（原错选 A）；提高微处理器处理速度靠 **Cache 存储器**。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n73",
  "year": 0,
  "type": "选择",
  "no": 73,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "73、如果有多个中断申请同时发生, 系统将根据中断优先级的高低先响应优先级最高的中断请求。若要调整中断源申请的响应次序，可以利用＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c7-1",
   "c7-2",
   "c7-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "中断响应",
   "中断屏蔽字",
   "中断向量",
   "中断嵌套"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "B",
  "correct": "B",
  "note": "调整中断源申请的响应顺序可利用**中断屏蔽**（通过 IMR 屏蔽字改变优先级/响应次序）。",
  "noteKind": "错题 / 红笔标注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n74",
  "year": 0,
  "type": "选择",
  "no": 74,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "74、8086CPU 响应可屏蔽中断时，CPU＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c7-1",
   "c7-3",
   "c8-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "执行一个中断响应周期",
   "执行两个连续的中断响应周期",
   "执行两个中断响应周期，中间 2~3 个空闲状态",
   "不执行中断响应周期"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B",
  "note": "执行**两个连续的中断响应周期**：第 1 个 $\\overline{\\text{INTA}}$ 告知 8259A 中断已被响应；第 2 个 $\\overline{\\text{INTA}}$ 让 8259A 将中断类型号送到数据总线上。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n75",
  "year": 0,
  "type": "选择",
  "no": 75,
  "source": "强化练习",
  "level": "练习",
  "ch": 6,
  "stem": "75、在程序控制传送方式中, 哪种方式可以提高系统的工作效率＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c6-4",
   "c6-5",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "查询传送",
   "中断传送",
   "前两项均可",
   "DMA 方式"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B",
  "note": "“程序控制传送”属于**软件**控制方式，DMA 属于**硬件**控制方式（排除 D），因此选**中断传送**。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n76",
  "year": 0,
  "type": "选择",
  "no": 76,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "76、串操作时, 地址的修改往往与方向标志 DF 有关, 当 DF=1 时, SI 和 DI 作自动＿＿＿＿＿＿修改。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-5",
   "c3-7",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "增量",
   "减量",
   "不确定"
  ],
  "optMarks": [
   "A",
   "B",
   "C"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n77",
  "year": 0,
  "type": "选择",
  "no": 77,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "77、用＿＿＿＿＿＿能完成把 AX 的低字节清零，高字节不变的要求。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-4",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   14
  ],
  "options": [
   "AND AX,0FF00H",
   "OR BX,00FFH",
   "XOR CX,00FFH",
   "TEST AX,0FF00H"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n78",
  "year": 0,
  "type": "选择",
  "no": 78,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "78、用＿＿＿＿＿＿能完成把 BX 的低字节置成全\"1\"，高字节不变的要求。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-4",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "AND AX,0FF00H",
   "OR BX,00FFH",
   "XOR CX,00FFH",
   "TEST AX,0FF00H"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n79",
  "year": 0,
  "type": "选择",
  "no": 79,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "79、用＿＿＿＿＿＿能完成将 CX 的低字节变反，高字节不变的要求。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-4",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "AND AX,0FF00H",
   "OR BX,00FFH",
   "XOR CX,00FFH",
   "TEST AX,0FF00H"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n80",
  "year": 0,
  "type": "选择",
  "no": 80,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "80、十进制数 30.375 表示成十六进制数为＿＿＿＿＿＿H。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "1F.5",
   "1F.6",
   "1E.5",
   "1E.6"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n81",
  "year": 0,
  "type": "选择",
  "no": 81,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "81、执行完毕下列程序段后, BX 寄存器中的内容是＿＿＿＿＿＿。\n\n```asm\n        MOV CL, 3\n        MOV BX, 00B7H\n        ROL BX, 1\n        ROR BX, CL\n```",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "0C02DH",
   "00EDH",
   "002DH",
   "000DH"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n82",
  "year": 0,
  "type": "选择",
  "no": 82,
  "source": "强化练习",
  "level": "练习",
  "ch": 4,
  "stem": "82、汇编语言中，经过定义的每个变量均有 3 个属性，下列＿＿＿＿＿＿不属于变量的属性。",
  "grade": "self",
  "status": "有答案",
  "concepts": [],
  "blankLabels": [],
  "img": "",
  "options": [
   "段属性",
   "偏移量属性",
   "类型属性",
   "地址属性"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D",
  "note": "变量的 3 个属性为：**段属性、偏移量属性、类型属性**（不包括“地址属性”）。",
  "noteKind": "错题 / 红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n83",
  "year": 0,
  "type": "选择",
  "no": 83,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "83、字符串指令有许多参数是隐含约定的，源字符串的起始地址为＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-5",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "DS:ES",
   "SI:DI",
   "DS:SI",
   "ES:DI"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n84",
  "year": 0,
  "type": "选择",
  "no": 84,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "84、指令 `MOV AL,[BX+SI+25]`, 源操作数字段是＿＿＿＿＿＿寻址方式。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-1",
   "c3-2",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "寄存器",
   "相对基址变址",
   "直接",
   "立即数"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n85",
  "year": 0,
  "type": "选择",
  "no": 85,
  "source": "强化练习",
  "level": "练习",
  "ch": 5,
  "stem": "85、堆栈是一种＿＿＿＿＿＿存储器。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-8"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "顺序",
   "先进先出",
   "只读",
   "先进后出"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n86",
  "year": 0,
  "type": "选择",
  "no": 86,
  "source": "强化练习",
  "level": "练习",
  "ch": 5,
  "stem": "86、CPU 和主存之间增设高速缓存(Cache)的主要目的是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c5-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "扩大主存容量",
   "解决 CPU 和主存之间的速度匹配问题",
   "提高存储器的可靠性",
   "以上均不对"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n87",
  "year": 0,
  "type": "选择",
  "no": 87,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "87、串操作指令中 REPNE/REPNZ 的退出循环操作的条件是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-5",
   "c3-7",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   15
  ],
  "options": [
   "( CX=0 )∧(ZF=0)",
   "( CX=0 )∧(ZF=1)",
   "( CX=0 )∨(ZF=0)",
   "( CX=0 )∨(ZF=1)"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B",
  "note": "**继续循环**需两个条件同时满足（且：$CX \\neq 0 \\land ZF=0$）；**退出循环**只要满足一个条件即可（或：$(CX=0) \\lor (ZF=1)$，原错选 B）。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n88",
  "year": 0,
  "type": "选择",
  "no": 88,
  "source": "强化练习",
  "level": "练习",
  "ch": 10,
  "stem": "88、下面关于 PC 机串行通信接口的叙述中，正确的是＿＿＿＿＿＿",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c10-1",
   "c10-2",
   "c10-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "异步串行通信时，一帧信息以起始位开始，起始位后是数据的最高位",
   "系统A和B以半双工方式进行串行通信时，数据可同时从A传送到B,也能从B传送到A",
   "PC机的串行通信接口采用同步通信方式",
   "PC机的串行通信接口采用 RS-232 标准"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n89",
  "year": 0,
  "type": "选择",
  "no": 89,
  "source": "强化练习",
  "level": "练习",
  "ch": 10,
  "stem": "89、串行通信中传送速度单位\"bps\"的含义是＿＿＿＿＿＿",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c10-2",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "bytes per second",
   "bits per second",
   "baud per second",
   "billion bytes per second"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n90",
  "year": 0,
  "type": "选择",
  "no": 90,
  "source": "强化练习",
  "level": "练习",
  "ch": 6,
  "stem": "90、微处理器通过数据总线向外设输出数据时，接口部分需含有下列＿＿＿＿＿＿部件？",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c6-1",
   "c2-6",
   "c10-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "反相器",
   "放大器",
   "锁存器",
   "TTL/EIA 电平变换器"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D",
  "note": "接口电路基本原则：**输入缓冲（三态缓冲器）、输出锁存（锁存器）**，故输出需含锁存器。",
  "noteKind": "红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n91",
  "year": 0,
  "type": "选择",
  "no": 91,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "91、在对堆栈操作中，保持不变的是＿＿＿＿＿＿\n(",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-8"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "堆栈指针",
   "堆栈中的数据",
   "栈底",
   "栈顶"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n92",
  "year": 0,
  "type": "选择",
  "no": 92,
  "source": "强化练习",
  "level": "练习",
  "ch": 9,
  "stem": "92、8255A的C口执行置位/复位操作时，命令写入(　　)端口。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c9-1",
   "c9-4",
   "c2-9"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "控制端口",
   "端口A",
   "端口C",
   "端口B"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n93",
  "year": 0,
  "type": "选择",
  "no": 93,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "93、下列说法错误的是(　　)。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2",
   "c2-4",
   "c1-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "8086CPU 内存划分的每个逻辑段容量<=64KB",
   "ASSUME 伪指令可以将段地址装入对应的段寄存器(CS除外)。",
   "段间转移要改变CS 和IP的值。",
   "对准伪指令 EVEN 将下一语句所指向的地址调整为偶地址。"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B",
  "note": "**`ASSUME` 伪指令只是逻辑分配/声明对应关系**，并不会把段地址真正装入段寄存器（且代码段寄存器 **CS** 不能用常规 MOV 装入）。",
  "noteKind": "红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n94",
  "year": 0,
  "type": "选择",
  "no": 94,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "94、8086CPU复位后，程序重新开始执行的地址是(　　)。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-9",
   "c9-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "0000:0000H",
   "0FFFFH",
   "FFFF:0000H",
   "FFFF:1000H"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n95",
  "year": 0,
  "type": "选择",
  "no": 95,
  "source": "强化练习",
  "level": "练习",
  "ch": 8,
  "stem": "95、8253工作在单稳态电路状态下，如果所用时钟频率为 1MHz,需要输出宽度为500μs脉冲输出，则其时间常数为(　　)。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c8-3",
   "c8-4",
   "c2-7"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   16
  ],
  "options": [
   "480",
   "1000",
   "2000",
   "500"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n96",
  "year": 0,
  "type": "选择",
  "no": 96,
  "source": "强化练习",
  "level": "练习",
  "ch": 5,
  "stem": "96、最新的外部存储—固态硬盘 SSD 是由（　　）构成的。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c5-1",
   "c5-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "ROM",
   "SDRAM",
   "Flash Memory",
   "RAM"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "RAM（包括 SRAM、DRAM）掉电易失，SSD 属于非易失外存，由 Flash Memory（闪存）构成。",
  "noteKind": "红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n97",
  "year": 0,
  "type": "选择",
  "no": 97,
  "source": "强化练习",
  "level": "练习",
  "ch": 5,
  "stem": "97、为改善高速的CPU与主存存取速度的不平衡，可采用（　　）",
  "grade": "self",
  "status": "有答案",
  "concepts": [],
  "blankLabels": [],
  "img": "",
  "options": [
   "虚拟存储器",
   "高速缓存",
   "辅助存储器",
   "直接数据存储"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n98",
  "year": 0,
  "type": "选择",
  "no": 98,
  "source": "强化练习",
  "level": "练习",
  "ch": 11,
  "stem": "98、ADC0809转换器的基本原理是（　　）。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c11-1",
   "c3-3",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "计数法",
   "并行转化法",
   "逐次逼近法",
   "双斜积分法"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n99",
  "year": 0,
  "type": "选择",
  "no": 99,
  "source": "强化练习",
  "level": "练习",
  "ch": 5,
  "stem": "99、存储器系统中实现片选信号的三种方法中，不会产生地址重叠的是（　　）",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c5-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "全译码法",
   "部分译码法",
   "线选译码法",
   "以上都不会"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n100",
  "year": 0,
  "type": "选择",
  "no": 100,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "100、若(DS)=2000H，(ES)=3000H，(SS)=4000H，(SI)=0010H，(BX)=0020H，(BP)0030H，数据段定义变量COUNT的值为 0040H,则执行指令LEA AX,COUNT[BX][SI]之后，(AX)=（　　）H。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-2",
   "c2-2",
   "c4-1"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "30070H",
   "20070H",
   "0030H",
   "0070H"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n101",
  "year": 0,
  "type": "选择",
  "no": 101,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "101、8086/8088CPU内部有一个始终指向堆栈顶部的地址指针是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2",
   "c2-8"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "SP",
   "IP",
   "BP",
   "BX"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n102",
  "year": 0,
  "type": "选择",
  "no": 102,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "102、8086/8088CPU内部地址指针是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [],
  "blankLabels": [],
  "img": "",
  "options": [
   "20位",
   "8位",
   "16位",
   "24位"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "8086/8088 内部地址指针（偏移地址，如 SP、IP、BP 等）为 **16 位**（注意不要与 20 位物理地址混淆）。",
  "noteKind": "错题 / 红笔标注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n103",
  "year": 0,
  "type": "选择",
  "no": 103,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "103、8086存储段是存储器的一个逻辑单位，其长度可达＿＿＿＿字节",
  "grade": "self",
  "status": "有答案",
  "concepts": [],
  "blankLabels": [],
  "img": "",
  "options": [
   "16K",
   "64K",
   "640K",
   "1M"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B",
  "note": "因为**段内偏移量为 16 位**，所以单个逻辑段最大容量为 $2^{16} = 64\\text{KB}$。",
  "noteKind": "红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n104",
  "year": 0,
  "type": "选择",
  "no": 104,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "104、对于“未对准好”字，8086CPU需要＿＿＿＿＿＿个总线周期完成对该字的访问。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-4",
   "c2-7",
   "c8-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "1",
   "2",
   "3",
   "4"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n105",
  "year": 0,
  "type": "选择",
  "no": 105,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "105、8086/8088 能寻址内部存储器的最大地址范围为＿＿＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c5-5"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   17
  ],
  "options": [
   "64K",
   "512K",
   "1M",
   "10M"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n106",
  "year": 0,
  "type": "选择",
  "no": 106,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "106、中断向量可以提供＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c7-2",
   "c7-3",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "被选中设备的起始地址",
   "传送数据的起始地址",
   "中断服务程序的入口地址",
   "主程序的断点地址"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n107",
  "year": 0,
  "type": "选择",
  "no": 107,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "107、在计算机内部，一切信息的存取、处理和传送都是以＿＿＿＿＿＿＿＿形式进行的",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-2",
   "c1-3",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "EBCDIC码",
   "ASCII码",
   "十六进制编码",
   "二进制编码"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n108",
  "year": 0,
  "type": "选择",
  "no": 108,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "108、与十进制数 56 等值的二进制数是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "111000",
   "111001",
   "101111",
   "110110"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n109",
  "year": 0,
  "type": "选择",
  "no": 109,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "109、十进制数 59 转换成八进制数是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-3",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "73Q",
   "37Q",
   "59Q",
   "112Q"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n110",
  "year": 0,
  "type": "选择",
  "no": 110,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "110、与十进制数 58.75 等值的十六进制数是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "A3.CH",
   "3A.CH",
   "3A.23H",
   "C3AH"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n111",
  "year": 0,
  "type": "选择",
  "no": 111,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "111、当执行指令 ADD AX，BX 后，若 AX 的内容为 2BA0H，设置的奇偶标志位 PF=1，下面的叙述正确的是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-3",
   "c3-7",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "表示结果中含1的个数为偶数",
   "表示结果中含1的个数为奇数",
   "表示该数为偶数",
   "表示结果中低八位含1的个数为偶数"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "D",
  "correct": "D",
  "note": "奇偶标志位 `PF=1` 只反映运算结果**低 8 位**中“1”的个数为偶数（不是整个 16 位结果）。",
  "noteKind": "错题 / 红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n112",
  "year": 0,
  "type": "选择",
  "no": 112,
  "source": "强化练习",
  "level": "练习",
  "ch": 4,
  "stem": "112、在汇编语言程序中，对 END 语句的叙述正确的是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c4-1"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "END 语句是一可执行语句",
   "END 语句表示程序执行到此结束",
   "END 语句表示源程序到此结束",
   "END 语句在汇编后要产生机器码"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "`END` 是伪指令，表示**源程序**到此结束（不是“程序执行到此结束”，且汇编后不产生机器码）。",
  "noteKind": "错题订正",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n113",
  "year": 0,
  "type": "选择",
  "no": 113,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "113、执行下列指令后，正确的结果是＿＿＿＿＿＿＿＿＿＿。\n\n```asm\nMOV AL, 100\nMOV BL, -2\n```",
  "grade": "self",
  "status": "有答案",
  "concepts": [],
  "blankLabels": [],
  "img": "",
  "pages": [
   18
  ],
  "options": [
   "AL=100H  \n　 BL=02H",
   "AL=64H  \n　 BL=0FEH",
   "AL=64H  \n　 BL=82H",
   "AL=100H  \n　 BL=0FEH"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "B",
  "correct": "B",
  "note": "默认无后缀为十进制：`100` $= 6\\times 16+4 = 64\\text{H}$；`-2` 原码 `1000 0010B` → 取反 `1111 1101B` → 补码 `1111 1110B = 0FEH`。",
  "noteKind": "红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n114",
  "year": 0,
  "type": "选择",
  "no": 114,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "114、当一个带符号数大于 0FBH 时程序转移，需选用的条件转移指令是＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "JLE",
   "JNL",
   "JNLE",
   "JL"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "**带符号数**“大于（$>$）”用 `JG / JNLE`（B 项 `JNL` 是不小于即 $\\ge$，注意区分）。",
  "noteKind": "红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n115",
  "year": 0,
  "type": "选择",
  "no": 115,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "115、CPU 执行 OUT DX，AL 指令时，＿＿＿＿＿＿＿＿的值输出到数据总线上。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2",
   "c6-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "AL 寄存器",
   "AX 寄存器",
   "DL 寄存器",
   "DX 寄存器"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A",
  "note": "`OUT DX, AL` 中，**AL** 的值输出到**数据总线**（DX 中的端口地址输出到地址总线）。",
  "noteKind": "红笔标注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n116",
  "year": 0,
  "type": "选择",
  "no": 116,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "116、在 ADD 指令中，两个操作数的物理位置可以安排在＿＿＿＿＿＿中。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-3",
   "c2-2",
   "c2-8"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "两个存储单元",
   "一个存储单元和一个数据寄存器",
   "两个数据寄存器",
   "一个堆栈单元和一个数据寄存器"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "BCD",
  "correct": "BCD",
  "note": "**算术、逻辑、移位指令不允许段寄存器作为操作数**；且两个操作数**不能同时为存储单元**（排除 A）；堆栈单元本质上属于存储单元（如 `[BP]`），可与数据寄存器配合，故多选 BCD。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n117",
  "year": 0,
  "type": "选择",
  "no": 117,
  "source": "强化练习",
  "level": "练习",
  "ch": 6,
  "stem": "117、主机与外围设备传送数据时，采用下列＿＿＿＿＿＿，主机与外设是串行工作的。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c6-4",
   "c6-5",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "程序查询方式",
   "中断方式",
   "DMA 方式",
   "I/O 处理机方式"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A",
  "note": "“串行工作”即主机与外设**不同时**工作（CPU 必须等待外设就绪），对应**程序查询方式**。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n118",
  "year": 0,
  "type": "选择",
  "no": 118,
  "source": "强化练习",
  "level": "练习",
  "ch": 11,
  "stem": "118、关于 DAC0832 或 DAC1210，下列哪些说法正确：＿＿＿＿",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c11-2",
   "c2-6",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "是模→数转换器，可接 8 个模拟量输入",
   "是数→模转换器，电流输出",
   "具有一级锁存器的数→模转换器",
   "具有两级锁存器的数→模转换器"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B",
  "note": "DAC0832/DAC1210 是**电流输出型数→模（D/A）转换器**，且**具有两级锁存器**（输入寄存器 + DAC 寄存器）。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n119",
  "year": 0,
  "type": "选择",
  "no": 119,
  "source": "强化练习",
  "level": "练习",
  "ch": 6,
  "stem": "119、可作简单输入接口的电路是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c6-1",
   "c2-6",
   "c5-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "三态缓冲器",
   "锁存器",
   "反相器",
   "译码器"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A",
  "note": "简单输入接口采用**三态缓冲器**（对应口诀“输入缓冲、输出锁存”）。",
  "noteKind": "错题订正",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n120",
  "year": 0,
  "type": "选择",
  "no": 120,
  "source": "强化练习",
  "level": "练习",
  "ch": 11,
  "stem": "120、当 CPU 使用中断方式从 ADC0809 读取数据时，ADC0809 向 CPU 发出中断请求的信号是＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c11-1",
   "c3-3",
   "c7-1"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   19
  ],
  "options": [
   "START",
   "OE",
   "EOC",
   "INTR"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "C",
  "correct": "C",
  "note": "ADC0809 转换结束信号 **EOC** 可用来向 CPU 发出中断请求。",
  "noteKind": "红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n121",
  "year": 0,
  "type": "选择",
  "no": 121,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "121、指令指针寄存器（IP）中存放的是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "当前指令",
   "下一条要执行的指令",
   "操作数地址",
   "下一条要执行指令的地址"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n122",
  "year": 0,
  "type": "选择",
  "no": 122,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "122、MOV AX，[BX＋SI]的源操作数的物理地址是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-2",
   "c2-2",
   "c2-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "(DS)×16＋(BX)＋(SI)",
   "(ES)×16＋(BX)＋(SI)",
   "(SS)×16＋(BX)＋(SI)",
   "(CS)×16＋(BX)＋(SI)"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A",
  "note": "用 `BX/SI/DI` 间址默认段寄存器为 **DS**；红笔旁注 **`SS:BP`** 对比记忆（基址用 `BP` 时默认段寄存器为 SS）。",
  "noteKind": "红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n123",
  "year": 0,
  "type": "选择",
  "no": 123,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "123、对于下列程序段：\n\n```asm\nAGAIN:  MOV AL, [SI]\n        MOV ES: [DI], AL\n        INC SI\n        INC DI\n        LOOP AGAIN\n```\n\n也可用指令＿＿＿＿＿＿完成同样的功能。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-2",
   "c3-5"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "REP MOVSB",
   "REP LODSB",
   "REP STOSB",
   "REPE SCASB"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n124",
  "year": 0,
  "type": "选择",
  "no": 124,
  "source": "强化练习",
  "level": "练习",
  "ch": 11,
  "stem": "124、（多选）关于 DAC0832 或 DAC1210，哪句说法正确.＿＿＿＿＿＿＿＿",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c11-1",
   "c11-2",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "是模→数转换器，可接 8 个模拟量输入",
   "是数→模转换器，电流输出",
   "具有一级缓冲器的数→模转换器",
   "具有两级缓冲器的数→模转换器",
   "是 A/D、D/A 均可实现的转换器"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D",
   "E"
  ],
  "diff": "基础",
  "answer": "BD",
  "correct": "BD",
  "note": "同第 118 题：电流输出型数→模转换器、具有两级缓冲器。",
  "noteKind": "红笔标答",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n125",
  "year": 0,
  "type": "选择",
  "no": 125,
  "source": "强化练习",
  "level": "练习",
  "ch": 6,
  "stem": "125、可作简单输入接口的电路是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c6-1",
   "c2-6",
   "c5-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "三态缓冲器",
   "锁存器",
   "反相器",
   "译码器"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A",
  "note": "同第 119 题：简单输入接口为**三态缓冲器**。",
  "noteKind": "红笔标答",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n126",
  "year": 0,
  "type": "选择",
  "no": 126,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "126、采用 BCD 码表示的十进制数计算时，先调整后运算的有＿＿＿＿＿＿",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-2",
   "c1-3",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "加法",
   "减法",
   "乘法",
   "除法"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D",
  "note": "BCD 码加减乘（AAA/AAS/AAM）均是先运算后调整，只有**除法（AAD）是先调整后运算**；另注旁记：**乘除法/单操作数指令的操作数不能用立即数**。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n127",
  "year": 0,
  "type": "选择",
  "no": 127,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "127、当多片 8259A 级联使用时，对于从 8259A，信号 $CAS_0$、$CAS_1$和 $CAS_2$ 是＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c7-5"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   20
  ],
  "options": [
   "输入信号",
   "输出信号",
   "输入/输出信号"
  ],
  "optMarks": [
   "A",
   "B",
   "C"
  ],
  "diff": "进阶",
  "answer": "AC",
  "correct": "AC",
  "note": "教材 P203：级联信号 CAS0~CAS2 **对主片为输出，对从片为输入**。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n128",
  "year": 0,
  "type": "选择",
  "no": 128,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "128、（多选）已知中断类型号为 46H，它的中断向量存放在存储器的向量单元＿＿＿＿＿＿中。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c7-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "00118H， 00119H， 0011AH， 0011BH",
   "00184H， 00185H， 00186H， 00187H",
   "0000： 0118H， 0000： 0119H， 0000： 011AH， 0000： 011BH",
   "0000： 0184H， 0000： 0185H， 0000： 0186H， 0000： 0187H"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "DA",
  "correct": "DA",
  "note": "起始偏移地址 $= 46\\text{H} \\times 4 = 118\\text{H}$，占 4 个连续字节，物理地址为 `00118H~0011BH`，逻辑地址为 `0000:0118H~0000:011BH`。",
  "noteKind": "红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n129",
  "year": 0,
  "type": "选择",
  "no": 129,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "129、有一个二进制数为 10101100，表示无符号数，则对应的十进制数为＿＿＿＿，若表示有符号数（补码表示），则对应的十进制数为＿＿＿＿＿＿",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-1",
   "c1-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "-84",
   "-44",
   "-172",
   "172"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "A",
  "correct": "A",
  "note": "无符号数：$128+32+8+4 = 172$（选 D）；有符号补码：符号位为 1 表负数，取反加 1 得 `01010100B` $= 84$，即 `-84`（选 A）。",
  "noteKind": "红笔计算",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n130",
  "year": 0,
  "type": "选择",
  "no": 130,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "130、下列各数不属于 8421BCD 码的是（　）。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "10100101B",
   "01011001B",
   "00110011B",
   "01010100B"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "8421BCD 码每 4 位二进制只能表示 0~9（`0000~1001`），A 项高 4 位为 `1010`（10），非法。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n131",
  "year": 0,
  "type": "选择",
  "no": 131,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "131、下面的中断中，只有哪个中断请求需要硬件提供中断类型号＿＿＿＿＿＿",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c7-1",
   "c7-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "INTO",
   "INT n",
   "NMI",
   "INTR"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D",
  "note": "只有外部可屏蔽中断 **INTR** 需要硬件（8259A）在第二个中断响应周期提供中断类型码（原错选 B）。",
  "noteKind": "错题订正",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n132",
  "year": 0,
  "type": "选择",
  "no": 132,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "132、CPU 响应中断的时机是＿＿＿＿＿＿",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c8-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "一条指令结束",
   "外设提出中断",
   "取指周期结束",
   "当前程序执行完后"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A",
  "note": "CPU 在**当前指令执行完后**（即**一条指令最后一个总线周期的 $T_4$ 状态**）采样并响应中断。",
  "noteKind": "红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n133",
  "year": 0,
  "type": "选择",
  "no": 133,
  "source": "强化练习",
  "level": "练习",
  "ch": 9,
  "stem": "133、8255A 中可以按位置位/复位的端口是＿＿＿＿＿＿",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c9-1",
   "c9-4",
   "c2-9"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "端口 A",
   "端口 B",
   "端口 C",
   "都可以"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n134",
  "year": 0,
  "type": "选择",
  "no": 134,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "134、8086CPU 构成的 PC 机所访问的 I/O 空间有＿＿＿＿＿＿＿＿＿＿＿＿",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-4",
   "c9-1"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "256B",
   "1KB",
   "64KB",
   "1MB"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n135",
  "year": 0,
  "type": "选择",
  "no": 135,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "135、下面是关于可编程中断控制器 8259A 的叙述，其中错误的是＿＿＿＿＿＿",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c7-1",
   "c7-2",
   "c7-4"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   21
  ],
  "options": [
   "8259A 具有优先级管理的功能",
   "8259A 具有辨认中断源的功能",
   "8259A 具有向 CPU 提供中断向量的功能",
   "两片 8259A 可管理 16 级中断"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D",
  "note": "两片 8259A 级联可管理的中断级数为 **$7 + 8 = 15$ 级**（不是 16 级，因主片需占用 1 路 IR 连接从片）。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n136",
  "year": 0,
  "type": "选择",
  "no": 136,
  "source": "强化练习",
  "level": "练习",
  "ch": 5,
  "stem": "136、微处理器由＿＿＿＿＿＿组成。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-4",
   "c6-1"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "运算器和存储器",
   "运算器和接口电路",
   "控制器和存储器",
   "运算器和控制器"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D",
  "note": "微处理器由**运算器、控制器和寄存器组**组成，选运算器和控制器。",
  "noteKind": "红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n137",
  "year": 0,
  "type": "选择",
  "no": 137,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "137、8086 微处理器的段地址寄存器中＿＿＿＿＿＿＿＿＿＿＿＿是代码段寄存器。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "CS",
   "DS",
   "ES",
   "SS"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n138",
  "year": 0,
  "type": "选择",
  "no": 138,
  "source": "强化练习",
  "level": "练习",
  "ch": 6,
  "stem": "138、指令 MOV AX, BX 的寻址方式是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c6-2",
   "c2-2",
   "c3-1"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "立即寻址",
   "寄存器寻址",
   "存储器寻址",
   "I/O 端口寻址"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n139",
  "year": 0,
  "type": "选择",
  "no": 139,
  "source": "强化练习",
  "level": "练习",
  "ch": 6,
  "stem": "139、指令 OUT DX, AL 的寻址方式是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c6-2",
   "c6-3",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "立即寻址",
   "寄存器寻址",
   "存储器寻址",
   "I/O 端口寻址"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n140",
  "year": 0,
  "type": "选择",
  "no": 140,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "140、指令 MOV AX, [1234H]的寻址方式是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-1",
   "c3-2",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "直接寻址",
   "寄存器间接寻址",
   "寄存器相对寻址",
   "基址变址寻址",
   "相对基址变址寻址"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D",
   "E"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n141",
  "year": 0,
  "type": "选择",
  "no": 141,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "141、指令 MOV AX, [BX]的寻址方式是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-1",
   "c3-2",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "直接寻址",
   "寄存器间接寻址",
   "寄存器相对寻址",
   "基址变址寻址",
   "相对基址变址寻址"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D",
   "E"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n142",
  "year": 0,
  "type": "选择",
  "no": 142,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "142、指令 MOV AX, [BX+1234H]的寻址方式是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-1",
   "c3-2",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   22
  ],
  "options": [
   "直接寻址",
   "寄存器间接寻址",
   "寄存器相对寻址",
   "基址变址寻址",
   "相对基址变址寻址"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D",
   "E"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n143",
  "year": 0,
  "type": "选择",
  "no": 143,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "143、指令 MOV AX, [BX+SI]的寻址方式是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-1",
   "c3-2",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "直接寻址",
   "寄存器间接寻址",
   "寄存器相对寻址",
   "基址变址寻址",
   "相对基址变址寻址"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D",
   "E"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n144",
  "year": 0,
  "type": "选择",
  "no": 144,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "144、指令 MOV AX, [BX+SI+1234H]的寻址方式是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-1",
   "c3-2",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "直接寻址",
   "寄存器间接寻址",
   "寄存器相对寻址",
   "基址变址寻址",
   "相对基址变址寻址"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D",
   "E"
  ],
  "diff": "基础",
  "answer": "E",
  "correct": "E"
 },
 {
  "id": "qh-b选择n145",
  "year": 0,
  "type": "选择",
  "no": 145,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "145、定义字节的伪操作助记符是＿＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c4-2",
   "c4-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "DB",
   "DW",
   "DD",
   "DQ",
   "DT"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D",
   "E"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n146",
  "year": 0,
  "type": "选择",
  "no": 146,
  "source": "强化练习",
  "level": "练习",
  "ch": 0,
  "stem": "146、定义字的伪操作助记符是＿＿＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c4-2",
   "c4-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "DB",
   "DW",
   "DD",
   "DQ",
   "DT"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D",
   "E"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n147",
  "year": 0,
  "type": "选择",
  "no": 147,
  "source": "强化练习",
  "level": "练习",
  "ch": 0,
  "stem": "147、定义双字的伪操作助记符是＿＿＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c4-2",
   "c4-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "DB",
   "DW",
   "DD",
   "DQ",
   "DT"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D",
   "E"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n148",
  "year": 0,
  "type": "选择",
  "no": 148,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "148、定义 8 字节的伪操作助记符是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c4-2",
   "c4-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "DB",
   "DW",
   "DD",
   "DQ",
   "DT"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D",
   "E"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n149",
  "year": 0,
  "type": "选择",
  "no": 149,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "149、定义 10 字节的伪操作助记符是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c4-2",
   "c4-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "DB",
   "DW",
   "DD",
   "DQ",
   "DT"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D",
   "E"
  ],
  "diff": "基础",
  "answer": "E",
  "correct": "E"
 },
 {
  "id": "qh-b选择n150",
  "year": 0,
  "type": "选择",
  "no": 150,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "150、在 8086 汇编语言中，求变量基址的操作符是＿＿＿＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2",
   "c3-7",
   "c4-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "SEG",
   "OFFSET",
   "TYPE",
   "SIZE"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n151",
  "year": 0,
  "type": "选择",
  "no": 151,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "151、在 8086 汇编语言中，求变量偏移地址的操作符是＿＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2",
   "c3-7",
   "c4-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "SEG",
   "OFFSET",
   "TYPE",
   "SIZE"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n152",
  "year": 0,
  "type": "选择",
  "no": 152,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "152、在 8086 宏汇编语言中，求变量的类型属性的操作符是＿＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2",
   "c3-7",
   "c4-3"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   23
  ],
  "options": [
   "SEG",
   "OFFSET",
   "TYPE",
   "SIZE"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n153",
  "year": 0,
  "type": "选择",
  "no": 153,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "153、在 8086 宏汇编语言中，求变量包含的总字节数的操作符是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2",
   "c3-7",
   "c4-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "SEG",
   "OFFSET",
   "TYPE",
   "SIZE"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n154",
  "year": 0,
  "type": "选择",
  "no": 154,
  "source": "强化练习",
  "level": "练习",
  "ch": 4,
  "stem": "154、已知 CNT EQU 1223H，则以下与 MOV BL，23H 等效的指令是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c4-2",
   "c4-3",
   "c3-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "MOV BL, TYPE CNT",
   "MOV BL, HIGH CNT",
   "MOV BL, LOW CNT",
   "MOV BL, SHORT CNT"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n155",
  "year": 0,
  "type": "选择",
  "no": 155,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "155、一个静态半导体存贮芯片的引脚有 $A_{13}$~$A_0$、$D_3$~$D_0$，$V_{CC}$，GND 等，该芯片存贮容量为＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-5",
   "c5-1",
   "c5-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "8K x 8",
   "8K x 4",
   "16K x 4",
   "16K x 8"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "C",
  "correct": "C",
  "note": "$A_{13}\\sim A_0$ 共 **14 根**地址线，容量为 $2^{14} = \\mathbf{16K}$（易错算成 8K），$D_3\\sim D_0$ 为 4 位数据线，故为 **$16\\text{K} \\times 4$**。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n156",
  "year": 0,
  "type": "选择",
  "no": 156,
  "source": "强化练习",
  "level": "练习",
  "ch": 9,
  "stem": "156、8255A 在方式 0 工作时，端口",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c9-1"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "B 和 C 的输入输出有＿＿＿＿种组合。  \nA.4",
   "8",
   "16",
   "6"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "方式 0 下 **A 口、B 口、C 口高 4 位、C 口低 4 位**共 4 个部分各自独立设置输入/输出，共有 $2^4 = \\mathbf{16}$ 种组合（原错算为 $2^3=8$）。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n157",
  "year": 0,
  "type": "选择",
  "no": 157,
  "source": "强化练习",
  "level": "练习",
  "ch": 4,
  "stem": "157、BUFFER DB 100 DUP(?)；表示 BUFFER 为＿＿＿＿＿＿＿＿的存储单元，其内容为随机数，通常作为程序的工作单元。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c4-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "100 个字",
   "100 个字节",
   "200 个字节",
   "200 个字"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n158",
  "year": 0,
  "type": "选择",
  "no": 158,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "158、SBB 在形式和功能上都和 SUB 指令类似，只是 SBB 指令在执行减法运算时，还要减去＿＿＿＿＿＿的值。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-3",
   "c3-7"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "SF",
   "OF",
   "CF",
   "ZF"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n159",
  "year": 0,
  "type": "选择",
  "no": 159,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "159、字符串指令有许多参数是隐含约定的，目的字符串的起始地址为＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-5",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "DS:ES",
   "SI:DI",
   "DS:SI",
   "ES:DI"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n160",
  "year": 0,
  "type": "选择",
  "no": 160,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "160、当跟踪标志位 TF=1 时，CPU 每执行完一条指令就产生一个内部中断，处于哪种＿＿＿＿＿＿＿＿状态。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c7-1",
   "c3-7"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "正常工作",
   "暂停",
   "程序调试",
   "无法确定"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n161",
  "year": 0,
  "type": "选择",
  "no": 161,
  "source": "强化练习",
  "level": "练习",
  "ch": 6,
  "stem": "161、采用 DMA 传送数据时，数据传送过程是由＿＿＿＿＿＿＿＿＿＿＿控制的。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c6-5",
   "c4-4",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "软件",
   "CPU",
   "CPU+软件",
   "硬件控制器"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n162",
  "year": 0,
  "type": "选择",
  "no": 162,
  "source": "强化练习",
  "level": "练习",
  "ch": 6,
  "stem": "162、传送数据时，占用 CPU 时间最长的传送方式是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c6-4",
   "c6-5",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "查询",
   "中断",
   "DMA",
   "无条件传送"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n163",
  "year": 0,
  "type": "选择",
  "no": 163,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "163、8086 微处理器的段地址寄存器中＿＿＿＿＿＿＿＿＿＿＿＿是数据段寄存器。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2",
   "c4-2"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   24
  ],
  "options": [
   "CS",
   "DS",
   "ES",
   "SS"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n164",
  "year": 0,
  "type": "选择",
  "no": 164,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "164、8086 微处理器的段地址寄存器中＿＿＿＿＿＿＿＿＿＿＿＿是堆栈段寄存器。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2",
   "c2-8"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "CS",
   "DS",
   "ES",
   "SS"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D"
 },
 {
  "id": "qh-b选择n165",
  "year": 0,
  "type": "选择",
  "no": 165,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "165、8086 微处理器的通用寄存器中＿＿＿＿＿＿＿＿＿＿＿＿是累加器。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "AX",
   "BX",
   "CX",
   "DX"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A",
  "note": "圈注对应关系：**累加器 — AX**。",
  "noteKind": "红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n166",
  "year": 0,
  "type": "选择",
  "no": 166,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "166、8086 微处理器的通用寄存器中＿＿＿＿＿＿＿＿＿＿＿＿是基址寄存器。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "AX",
   "BX",
   "CX",
   "DX"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B",
  "note": "圈注对应关系：**基址寄存器 — BX**。",
  "noteKind": "红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n167",
  "year": 0,
  "type": "选择",
  "no": 167,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "167、8086 微处理器的通用寄存器中＿＿＿＿＿＿＿＿＿＿＿＿是计数寄存器",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "AX",
   "BX",
   "CX",
   "DX"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "圈注对应关系：**计数寄存器 — CX**。",
  "noteKind": "红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n168",
  "year": 0,
  "type": "选择",
  "no": 168,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "168、8086 微处理器的通用寄存器中＿＿＿＿＿＿＿＿＿＿＿＿是数据寄存器。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "AX",
   "BX",
   "CX",
   "DX"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D",
  "note": "圈注并英文助记：**Data — 数据寄存器 DX**。",
  "noteKind": "红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n169",
  "year": 0,
  "type": "选择",
  "no": 169,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "169、8086 微处理器的专用寄存器中＿＿＿＿＿＿＿＿＿＿＿＿是堆栈指针寄存器。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2",
   "c2-8"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "SP",
   "BP",
   "SI",
   "DI"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A",
  "note": "圈注对应关系：**堆栈指针寄存器 — SP**（`SS:SP`）。",
  "noteKind": "红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n170",
  "year": 0,
  "type": "选择",
  "no": 170,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "170、8086 微处理器的专用寄存器中＿＿＿＿＿＿＿＿＿＿＿＿是基址指针寄存器。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "SP",
   "BP",
   "SI",
   "DI"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B",
  "note": "圈注对应关系：**基址指针寄存器 — BP**。",
  "noteKind": "红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n171",
  "year": 0,
  "type": "选择",
  "no": 171,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "171、8086 微处理器的专用寄存器中＿＿＿＿＿＿＿＿＿＿＿＿是源变址寄存器。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "SP",
   "BP",
   "SI",
   "DI"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "圈注对应关系：**源变址寄存器 — SI**。",
  "noteKind": "红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n172",
  "year": 0,
  "type": "选择",
  "no": 172,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "172、8086 微处理器的专用寄存器中＿＿＿＿＿＿＿＿＿＿＿＿是目的变址寄存器。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "SP",
   "BP",
   "SI",
   "DI"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D",
  "note": "圈注对应关系：**目的变址寄存器 — DI**。",
  "noteKind": "红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n173",
  "year": 0,
  "type": "选择",
  "no": 173,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "173、8086CPU 从存储器中取指令，它们采用的存取原则为＿＿＿＿＿＿＿＿＿＿＿＿",
  "grade": "self",
  "status": "有答案",
  "concepts": [],
  "blankLabels": [],
  "img": "",
  "options": [
   "先进先出",
   "先进后出",
   "随情况不同而不同",
   "随机"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A",
  "note": "指令队列采用先进先出（FIFO）原则。",
  "noteKind": "红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n174",
  "year": 0,
  "type": "选择",
  "no": 174,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "174、由 8086CPU 组成 PC 机的数据线是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c5-3",
   "c9-1",
   "c9-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "8 根单向线",
   "16 根单向线",
   "8 根双向线",
   "16 根双向线"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D",
  "note": "**8086CPU** 外部数据线为 **16 根双向线**（与第 11 题 8088 对比）。",
  "noteKind": "红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n175",
  "year": 0,
  "type": "选择",
  "no": 175,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "175、8086CPU 的一个典型总线周期需要＿＿＿＿＿＿＿＿＿＿个 T 状态。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-7",
   "c8-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "4",
   "3",
   "2",
   "1"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A",
  "note": "一个典型总线周期由 **4 个**时钟状态（$T_1\\sim T_4$）组成。",
  "noteKind": "红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n176",
  "year": 0,
  "type": "选择",
  "no": 176,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "176、指令队列的作用是＿＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-1"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   25
  ],
  "options": [
   "暂存操作数",
   "暂存操作地址",
   "暂存指令",
   "暂存指令地址"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "指令队列的作用是**暂存预取的指令**。",
  "noteKind": "红笔标答 / 圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n177",
  "year": 0,
  "type": "选择",
  "no": 177,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "177、在 8086/8088 系统中，内存采用分段结构，段与段之间是＿＿＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "分开的",
   "连续的",
   "重叠的",
   "都可以"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D",
  "note": "逻辑段之间可以是**分开的、连续的或重叠的**（三者均可）。",
  "noteKind": "红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n178",
  "year": 0,
  "type": "选择",
  "no": 178,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "178、8086CPU 存储器可寻址 1MB 的空间，对 I/O 进行读写操作时，20 位地址中只有＿＿＿＿＿＿＿＿＿＿有效。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c1-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "高 16 位",
   "低 16 位",
   "高 8 位",
   "低 8 位"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n179",
  "year": 0,
  "type": "选择",
  "no": 179,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "179、在 8086CPU 从总线上撤消地址，使总线的低 16 位置成高阻态，其最高 4 位用来输出总线周期的＿＿＿＿＿＿＿＿＿＿",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-7",
   "c8-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "数据信息",
   "控制信息",
   "状态信息",
   "地址信息"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "进阶",
  "answer": "C",
  "correct": "C",
  "note": "$A_{19}/S_6 \\sim A_{16}/S_3$ 在撤消地址后，最高 4 位输出总线周期的**状态信息**。",
  "noteKind": "红笔圈注",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n180",
  "year": 0,
  "type": "选择",
  "no": 180,
  "source": "强化练习",
  "level": "练习",
  "ch": 0,
  "stem": "180、CPU 中，运算器的主要功能是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [],
  "blankLabels": [],
  "img": "",
  "options": [
   "算术运算",
   "逻辑运算",
   "算术运算和逻辑运算",
   "函数运算"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C",
  "note": "运算器主要完成**算术运算、逻辑运算**以及**移位**操作。",
  "noteKind": "红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n181",
  "year": 0,
  "type": "选择",
  "no": 181,
  "source": "强化练习",
  "level": "练习",
  "ch": 2,
  "stem": "181、8086/8088CPU 在复位后，程序重新开始执行的逻辑地址是＿＿＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c2-3",
   "c2-9",
   "c9-4"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "0000：00000H",
   "FFFF：0000H",
   "FFFF：FFF0H",
   "0000：FFFFH"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "B",
  "correct": "B"
 },
 {
  "id": "qh-b选择n182",
  "year": 0,
  "type": "选择",
  "no": 182,
  "source": "强化练习",
  "level": "练习",
  "ch": 6,
  "stem": "182、具有指令流水线功能的 CPU 其特点是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c6-5",
   "c2-1"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "提高 CPU 运行速度",
   "提高存储器的存取速度",
   "提高 I/O 处理速度",
   "提高 DMA 的传递速度"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n183",
  "year": 0,
  "type": "选择",
  "no": 183,
  "source": "强化练习",
  "level": "练习",
  "ch": 11,
  "stem": "183、下列指令中，不含有非法操作数寻址的指令是＿＿＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c11-1",
   "c2-2",
   "c3-3"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "ADC [BX], [30]",
   "ADD [SI+DI], AX",
   "SBB AX, CL",
   "SUB [3000H], DX"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "D",
  "correct": "D",
  "note": "合法基址变址寻址规则为 **“一基（BX/BP）+ 一变（SI/DI）”**；A 错在双存储器操作数，B 错在 `[SI+DI]` 两变址相加，C 错在 `AX`（16 位）与 `CL`（8 位）长度不匹配，仅 D 合法。",
  "noteKind": "错题 / 红笔笔记",
  "mark": "注意"
 },
 {
  "id": "qh-b选择n184",
  "year": 0,
  "type": "选择",
  "no": 184,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "184、以下指令中与 SUB AX, AX 作用相同的是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-3",
   "c3-4",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "OR AX, AX",
   "AND AX, AX",
   "XOR AX, AX",
   "PUSH AX"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "C",
  "correct": "C"
 },
 {
  "id": "qh-b选择n185",
  "year": 0,
  "type": "选择",
  "no": 185,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "185、下列指令中，非法指令是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-3",
   "c3-8",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "OUT [BX], AL",
   "ADD [BX+DI], AX",
   "SBB AX, [BX]",
   "SUB [3000H], AX"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n186",
  "year": 0,
  "type": "选择",
  "no": 186,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "186、将十进制数 25 以组合式 BCD 码格式送 AL，正确的传送指令是＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c3-2",
   "c1-2",
   "c1-3"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   26
  ],
  "options": [
   "MOV AX, 0025H",
   "MOV AX, 0025",
   "MOV AX, 0205H",
   "MOV AX, 0205"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 },
 {
  "id": "qh-b选择n187",
  "year": 0,
  "type": "选择",
  "no": 187,
  "source": "强化练习",
  "level": "练习",
  "ch": 6,
  "stem": "187、指令 MOV AX, 1234H 的寻址方式是＿＿＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "有答案",
  "concepts": [
   "c6-2",
   "c2-2",
   "c3-1"
  ],
  "blankLabels": [],
  "img": "",
  "options": [
   "立即寻址",
   "寄存器寻址",
   "存储器寻址",
   "I/O 端口寻址"
  ],
  "optMarks": [
   "A",
   "B",
   "C",
   "D"
  ],
  "diff": "基础",
  "answer": "A",
  "correct": "A"
 }
];
