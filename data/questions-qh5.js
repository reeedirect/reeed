window.KB_Q_QH5 = [
 {
  "id": "qh-b综合n1",
  "year": 0,
  "type": "综合/硬件",
  "no": 1,
  "source": "强化练习",
  "level": "练习",
  "ch": 8,
  "stem": "1、设 8253 与 8086 相连，8253 的 $CLK_0$ 为 2MHZ，其口地址为 40H-43H，计数器 0 工作于方式 2，要求每 20ms 向 8086 发出一中断请求信号，计数器 1 工作于方式 3，$CLK_1$ 为 1MHZ，要求输出频率为 500HZ 的方波，请编写初始化程序。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c8-3",
   "c8-4",
   "c8-5"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   56
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n2",
  "year": 0,
  "type": "综合/硬件",
  "no": 2,
  "source": "强化练习",
  "level": "练习",
  "ch": 8,
  "stem": "2、编写 8253 初始化程序。如下图所示（注意端口地址），要求3个计数通道分别完成以下功能：\n\n![8253 与 8086 连接电路图](assets/img/qh/comp1_p56_circuit.png)\n\n(1)通道 0 工作于方式 3，输出频率为 2KHZ 的方波；\n\n(2)通道 1 产生宽度为 480us 的脉冲；\n\n(3)通道 2 用硬件方式触发，输出负脉冲，时间常数为 26。\n\n（提示：8253 的端口地址分别为：0310H、0312H、0314H、0316H）",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c8-1",
   "c8-3",
   "c8-4"
  ],
  "blankLabels": [],
  "img": "assets/img/qh/comp1_p56_circuit.png",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n3",
  "year": 0,
  "type": "综合/硬件",
  "no": 3,
  "source": "强化练习",
  "level": "练习",
  "ch": 4,
  "stem": "3、源程序如下：\n\n```asm\n        MOV     CL, 4\n        MOV     AX, [2000H]\n        SHL     AL, CL\n        SHR     AX, CL\n        MOV     [2000H], AX\n```\n\n试问：①若程序执行前，数据段内(2000H)=09H，(2001H)=03H，则执行后有(2000H)=＿＿＿＿，(2001H)=＿＿＿＿。\n\n②本程序段的功能＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c4-2",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   57
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n4",
  "year": 0,
  "type": "综合/硬件",
  "no": 4,
  "source": "强化练习",
  "level": "练习",
  "ch": 4,
  "stem": "4、源程序如下：\n\n```asm\n        MOV     AL, 0B7H\n        AND     AL, 0DDH\n        XOR     AL, 81H\n        OR      AL, 33H\n        JP      LAB1\n        JMP     LAB2\n```\n\n试问：①执行程序后 AL=＿＿＿＿；\n\n②程序将转到哪一个地址执行：＿＿＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "无答案",
  "concepts": [],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n5",
  "year": 0,
  "type": "综合/硬件",
  "no": 5,
  "source": "强化练习",
  "level": "练习",
  "ch": 4,
  "stem": "5、源程序如下：\n\n```asm\n        MOV     CX, 9\n        MOV     AL, 01H\n        MOV     SI, 1000H\nNEXT:   MOV     [SI], AL\n        INC     SI\n        SHL     AL, 1\n        LOOP    NEXT\n```\n\n试问：①执行本程序后有：AL=＿＿＿＿；SI=＿＿＿＿；CX=＿＿＿＿；\n\n②本程序的功能是＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c4-6",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n6",
  "year": 0,
  "type": "综合/硬件",
  "no": 6,
  "source": "强化练习",
  "level": "练习",
  "ch": 8,
  "stem": "6、某系统中 8253 占用地址为 100H-103H。初始化程序如下：\n\n```asm\n        MOV     DX, 103H\n        MOV     AL, 16H\n        OUT     DX, AL\n        SUB     DX, 3\n        OUT     DX, AL\n```\n\n试问：①此段程序是给 8253 的哪一个计数器初始化？安排工作在哪种工作方式？＿＿＿＿＿＿＿＿＿＿＿＿；\n\n\n②若该计数器的输入脉冲的频率为 1MHZ，则其输出脉冲的频率为：＿＿＿＿＿＿＿＿＿＿＿＿。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c8-4",
   "c8-5",
   "c9-5"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   58
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n7",
  "year": 0,
  "type": "综合/硬件",
  "no": 7,
  "source": "强化练习",
  "level": "练习",
  "ch": 9,
  "stem": "7、已知某 8255A 在系统中占用 88~8BH 号端口地址，现欲安排其 PA，PB，PC 口全部为输出，PA，PB 口均工作于方式 0 模式，并将 $PC_6$ 置位，使 $PC_3$ 复位，试编写出相应的初始化程序。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c9-1",
   "c9-4",
   "c9-5"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n8",
  "year": 0,
  "type": "综合/硬件",
  "no": 8,
  "source": "强化练习",
  "level": "练习",
  "ch": 9,
  "stem": "8、若要求从 8255A 的 A 端口输出数据 82H，请编写 8255A 的初始化程序和数据输出程序。现已知 A 口地址为 80H，B 口地址为 81H，C 口地址为 82H，控制字寄存器地址为 83H，8255A 的方式控制字各位的含义如下表：\n\n![8255A 方式控制字各位含义表](assets/img/qh/comp1_p58_ctrl_table.png)",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c9-1",
   "c9-2",
   "c9-5"
  ],
  "blankLabels": [],
  "img": "assets/img/qh/comp1_p58_ctrl_table.png",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n9",
  "year": 0,
  "type": "综合/硬件",
  "no": 9,
  "source": "强化练习",
  "level": "练习",
  "ch": 9,
  "stem": "9、若 A 口方式 2 要求发两个中断允许，即 $PC_4$ 和 $PC_6$ 均需置位。B 口方式 1 要求使 $PC_2$ 置位来开放中断。8255 的端口地址为 60~63H，请写出其初始化程序。\n\n\n![8255A 方式控制字格式图](assets/img/qh/comp1_p59_ctrlword.png)",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c9-1",
   "c9-4",
   "c9-5"
  ],
  "blankLabels": [],
  "img": "assets/img/qh/comp1_p59_ctrlword.png",
  "pages": [
   59
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n10",
  "year": 0,
  "type": "综合/硬件",
  "no": 10,
  "source": "强化练习",
  "level": "练习",
  "ch": 9,
  "stem": "10、某系统要求使用 8255A 的 A 口方式 0 输入，B 口方式 0 输出，C 口高 4 位方式 0 输出，C 口低 4 位方式 0 输入，8255 的端口地址为 60~63H。请写出其初始化程序。\n\n![端口 C 置 1/0 控制字](assets/img/qh/comp1_p59_portc_setreset.png)",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c9-1",
   "c9-5",
   "c6-2"
  ],
  "blankLabels": [],
  "img": "assets/img/qh/comp1_p59_portc_setreset.png",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n11",
  "year": 0,
  "type": "综合/硬件",
  "no": 11,
  "source": "强化练习",
  "level": "练习",
  "ch": 9,
  "stem": "11、若 8255 端口 A 工作于方式 0 输出，端口 B 工作于方式 1 输入，用 $PC_2$ 置位来自动开启 STB 选通信号，请写出其初始化程序。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c9-1",
   "c9-3",
   "c9-4"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   60
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n12",
  "year": 0,
  "type": "综合/硬件",
  "no": 12,
  "source": "强化练习",
  "level": "练习",
  "ch": 9,
  "stem": "12、设 8255A 的控制口地址为 00EEH，要求对端口 C 的 $PC_7$ 置 1，则控制字 00001111B=0FH，要求对端口 C 的 $PC_3$ 置 0，控制字为 00000110B=06H。\n\n下面的程序可以实现上述要求：",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c9-1",
   "c9-4",
   "c3-4"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n15",
  "year": 0,
  "type": "综合/硬件",
  "no": 15,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "15、编写程序：完成两个 4 字节无符号数加法，即 0107 A379H+1006 7E4FH=?结果存放在哪里？\n\n```asm\n        MOV     DX, 0107H       ; 第一个数高 16 位送 DX\n```",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n16",
  "year": 0,
  "type": "综合/硬件",
  "no": 16,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "16、用乘法指令完成 4902H×403AH，结果送内存(0510H)~(0513H)单元。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n17",
  "year": 0,
  "type": "综合/硬件",
  "no": 17,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "17、写程序：用除法指令完成 390AH÷1024H，并将商和余数顺序存放到数据段[2000H]开始的内存单元。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c4-2"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n18",
  "year": 0,
  "type": "综合/硬件",
  "no": 18,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "18、下列字符表示成相应的 ASCII 码是多少？\n\n\n(1) 换行　　(2) 字母\"Q\"\n\n(3) 空格",
  "grade": "self",
  "status": "无答案",
  "concepts": [],
  "blankLabels": [],
  "img": "",
  "pages": [
   61
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n19",
  "year": 0,
  "type": "综合/硬件",
  "no": 19,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "19、下列各机器数所表示数的范围是多少？\n\n(1) 8 位二进制无符号定点整数；\n\n(2) 8 位二进制无符号定点小数；\n\n(3) 16 位二进制无符号定点整数；\n\n(4) 用补码表示的 16 位二进制有符号整数；",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c1-1",
   "c1-3"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n21",
  "year": 0,
  "type": "综合/硬件",
  "no": 21,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "21、有两个二进制数 X=01101010，Y=10001100，试比较它们的大小。\n\n(1) X 和 Y 两个数均为无符号数；\n\n(2) X 和 Y 两个数均为有符号的补码数。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c1-1",
   "c1-3"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n22",
  "year": 0,
  "type": "综合/硬件",
  "no": 22,
  "source": "强化练习",
  "level": "练习",
  "ch": 4,
  "stem": "22、试编一程序将字符串'a'~'j'转换为大写字母'A'~'J'。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n23",
  "year": 0,
  "type": "综合/硬件",
  "no": 23,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "23、在以 BLOCK 为首地址的内存单元中存放着 15 个字节数(数据可以自己假设)，试将其中所有的负数依次存放在以 DEST 开始的存储单元中。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c5-5"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n24",
  "year": 0,
  "type": "综合/硬件",
  "no": 24,
  "source": "强化练习",
  "level": "练习",
  "ch": 0,
  "stem": "24、计算 (V-X*Y+Z-540) / X，结果商、余数分别存放在 $R_1$、$R_2$ 单元中。其中，X、Y、Z、V 均为 16 位带符号数，已分别存放在 X、Y、Z、V 单元中。",
  "grade": "self",
  "status": "无答案",
  "concepts": [],
  "blankLabels": [],
  "img": "",
  "pages": [
   62
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n25",
  "year": 0,
  "type": "综合/硬件",
  "no": 25,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "25、接口如图所示，设： 8259A 边沿触发，八个中断类型码为 60～67H。写出对以内存 DSR 开始连续 10 个字节数进行打印的汇编程序片段。\n注：未用的地址线可设为 0。\n\n![题25接口电路图](assets/img/qh/comp2_q25_circuit.png)",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c7-2",
   "c7-5",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "assets/img/qh/comp2_q25_circuit.png",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n26",
  "year": 0,
  "type": "综合/硬件",
  "no": 26,
  "source": "强化练习",
  "level": "练习",
  "ch": 9,
  "stem": "26、有如下接口原理图，如图所示。要求发光二极管 $L_0$ 亮 5 秒后就熄灭； $L_1$ 在 $K_1$ 启动后亮 6 秒后就熄灭； $L_2$ 亮 4 秒灭 4 秒交替进行。写出源程序片段（段定义语句可以省略）\n\n\n![题26接口原理图](assets/img/qh/comp2_q26_circuit.png)",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c9-6",
   "c4-1"
  ],
  "blankLabels": [],
  "img": "assets/img/qh/comp2_q26_circuit.png",
  "pages": [
   63
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n27",
  "year": 0,
  "type": "综合/硬件",
  "no": 27,
  "source": "强化练习",
  "level": "练习",
  "ch": 11,
  "stem": "27、有如下接口原理图，如图所示。编写出对 $IN_0$～$IN_7$ 八个模拟量各采样 100 个点的简化汇编源程序。\n\n![题27接口原理图](assets/img/qh/comp2_q27_circuit.png)",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c11-1"
  ],
  "blankLabels": [],
  "img": "assets/img/qh/comp2_q27_circuit.png",
  "pages": [
   64
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n28",
  "year": 0,
  "type": "综合/硬件",
  "no": 28,
  "source": "强化练习",
  "level": "练习",
  "ch": 0,
  "stem": "28、编程题，读程序，写出该程序的功能，直接写在右边空处。\n\n```asm\nDATA SEGMENT\nFIRST DB 0BH,8AH,0H\nSECOND DB 05H,0D7H\nDATA ENDS\nCODE SEGMENT\n...\nMOV CX,  2\nMOV SI,  0\nCLC\nNEXT:  MOV AL,  SECOND[SI]\nADC FIRST[SI],  AL\nINC SI\nLOOP NEXT\nMOV AL,  0\nADC AL,  0\nMOV FIRST[SI],  AL\n...\nCODE ENDS\n```",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n29",
  "year": 0,
  "type": "综合/硬件",
  "no": 29,
  "source": "强化练习",
  "level": "练习",
  "ch": 4,
  "stem": "29、在内存首地址为 TAB 开始的 10 个单元内连续存放着 0～9 的平方值，在内存 X 单元中存放着 0～9 中的任意一个数，查表求其平方值，并把结果存入 Y 单元中。写出完整的汇编语言源程序。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c4-6",
   "c5-5"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n30",
  "year": 0,
  "type": "综合/硬件",
  "no": 30,
  "source": "强化练习",
  "level": "练习",
  "ch": 8,
  "stem": "30、接口设计题\n某系统中,8254 芯片的计数器 0,计数器 1,计数器 2 及控制端口地址分别为 70H,71H,72H,73H。若利用计数器 1 对外部事件计数，其 GATE 接高电平，当计数\n\n\n计满 50 次向 CPU 发出中断申请；且利用计数器 2 输出频率为 200HZ 的方波，$CLK_2$=4MHZ。试编写 8254 的初始化程序片段。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c8-3",
   "c8-4",
   "c8-5"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   65
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n31",
  "year": 0,
  "type": "综合/硬件",
  "no": 31,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "31、接口程序填空\n接口图如图一所示，设： 8259A 边沿触发，八个中断类型码为 80～87H。下面写出了对以内存 BLOCK 开始连续 20 个字节数进行打印的汇编程序片段，请填空补充完整。\n\n![题31接口电路图](assets/img/qh/comp2_q31_circuit.png)\n\n汇编程序片段如下：\n\n```asm\nMOV AL,  ＿＿\nOUT ＿＿, AL\nMOV AL,  ＿＿\nOUT ＿＿, AL\nMOV AL,  ＿＿\nOUT ＿＿, AL\nPUSH DS\nMOV AX, 0\nMOV DS, AX\nMOV SI, OFFSET XY\n```\n\n\n```asm\nMOV DI,  SEG XY\nMOV ＿＿, SI\nMOV ＿＿, DI\n＿＿\nMOV AL,  ＿＿\nOUT 8BH, AL\nMOV AL,  ＿＿\nOUT 8BH, AL\nMOV ＿＿, 20\nLEA BX, BLOCK\nW: HLT\nLOOP W\n......\n; 中断服务程序\nXY: MOV AL,  ＿＿\nOUT ＿＿, AL\nINC BX\n```",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c7-2",
   "c7-5",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "assets/img/qh/comp2_q31_circuit.png",
  "pages": [
   66
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n32",
  "year": 0,
  "type": "综合/硬件",
  "no": 32,
  "source": "强化练习",
  "level": "练习",
  "ch": 0,
  "stem": "32、在 STRING 至 STRING+99 的单元中存放着一个字符串，下列程序段实现测试该字符串中是否存在数字，若有数字则将 DL 的各位置 1，否则各位清 0，程序中有 5 处错误，试改正之。\n\n```asm\nDATA SEGMENT\nSTRING DB 100 DUP(?)\nDATA ENDS\nCODE SEGMENT\n...\nMOV CX,  99\nMOV SI,  OFFSET STRING\n```\n\n\n```asm\nREPEAT: MOV AL,  [SI]\nCMP AL,  30H\nJL NEXT\nCMP AL,  39H\nJGE NEXT\nAND DL,  0FFH\nJMP DOWN\nNEXT: INC SI\nLOOP REPEAT\nOR DL,  00H\nDOWN: RET\nCODE ENDS\n      END\n```",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c3-4"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   67
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n33",
  "year": 0,
  "type": "综合/硬件",
  "no": 33,
  "source": "强化练习",
  "level": "练习",
  "ch": 0,
  "stem": "33、读程序题，指出下列程序完成什么功能。\n\n```asm\nDATA SEGMENT\nBUF DB 'abcdefghij'\nDATA ENDS\nCODE SEGMENT\n...\nMOV SI,  0\nMOV CX,  10\nMOV AL,  20H\nNEXT: SUB BUF[SI],  AL\nINC SI\nLOOP NEXT\n...\nCODE ENDS\n```\n\n\n```asm\nEND\n```",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   68,
   68
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n34",
  "year": 0,
  "type": "综合/硬件",
  "no": 34,
  "source": "强化练习",
  "level": "练习",
  "ch": 0,
  "stem": "34、编程，在内存 AGE 开始的单元中存放 15 个人的年龄，编程取出其中最大的年龄，送入 OLD 单元中。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n35",
  "year": 0,
  "type": "综合/硬件",
  "no": 35,
  "source": "强化练习",
  "level": "练习",
  "ch": 4,
  "stem": "35、试编写一个汇编语言程序，要求对键盘输入的小写字母用大写字母显示出来。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c9-6"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n36",
  "year": 0,
  "type": "综合/硬件",
  "no": 36,
  "source": "强化练习",
  "level": "练习",
  "ch": 0,
  "stem": "36、编写程序，比较两个字符串 STRING1 和 STRING2 所含字符是否完全相同，若相同则显示“MATCH”，若不同则显示“NO MATCH”。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n37",
  "year": 0,
  "type": "综合/硬件",
  "no": 37,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "37、试编写程序，要求从键盘输入 3 个 16 进制数，并根据对 3 个数的比较显示如下信息：\n（1）如果 3 个数都不相等则显示 0；\n（2）如果 3 个数中有 2 个数相等则显示 2；\n（3）如果 3 个数都相等则显示 3。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c1-3",
   "c4-6",
   "c9-6"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n38",
  "year": 0,
  "type": "综合/硬件",
  "no": 38,
  "source": "强化练习",
  "level": "练习",
  "ch": 0,
  "stem": "38、已知整数变量 A 和 B，试编写完成下述操作的程序：\n（1）若两个数中有一个是奇数，则将该奇数存入 A 中，偶数存入 B 中；\n（2）若两个数均为奇数，则两数分别加 1，并存回原变量；\n（3）若两个数均为偶数，则两变量不变。",
  "grade": "self",
  "status": "无答案",
  "concepts": [],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n39",
  "year": 0,
  "type": "综合/硬件",
  "no": 39,
  "source": "强化练习",
  "level": "练习",
  "ch": 0,
  "stem": "39、把 0~10010 之间的 30 个数，存入首地址为 GRADE 的字数组中，GRADE+i 表示学号为 i+1 的学生成绩。另一个数组 RANK 是 30 个学生的名次序表，其中 RANK+I 的内容是学号为 i+1 的学生的名次。试编写程序，根据 GRADE 中的学生成绩，将排列的名次填入 RANK 数组中提示：一个学生的名次等于成绩高于这个学生的人数加 1）。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c4-6",
   "c5-5"
  ],
  "blankLabels": [],
  "img": "",
  "pages": [
   69
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n40",
  "year": 0,
  "type": "综合/硬件",
  "no": 40,
  "source": "强化练习",
  "level": "练习",
  "ch": 6,
  "stem": "40、试编写程序，它轮流测试两个设备的状态寄存器，只要一个状态寄存器的第 0 位为 1，则与其相应的设备就输入一个字符；如果其中任一状态寄存器的第 3 位为 1，则整个输入过程结束。两个状态寄存器的端口地址分别是 0024 和 0036，与其相应的数据输入寄存器的端口则为 0026 和 0038，输入字符分别存入首地址为 BUFF1 和 BUFF2 的存储区中。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c6-2",
   "c2-2",
   "c4-4"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n41",
  "year": 0,
  "type": "综合/硬件",
  "no": 41,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "41、编写一个程序，接收从键盘输入的 10 个十进制数字，输入回车符则停止输入，然后将这些数字加密后（用 XLAT 指令变换）存入内存缓冲区 BUFFER。加密表为：\n输入数字：0，1，2，3，4，5，6，7，8，9\n密码数字：7，5，9，1，3，6，8，0，2，4",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c3-2",
   "c1-3",
   "c9-6"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n42",
  "year": 0,
  "type": "综合/硬件",
  "no": 42,
  "source": "强化练习",
  "level": "练习",
  "ch": 8,
  "stem": "42、接口编程，有如下接口原理图，如图一所示。要求发光二极管 $L_0$ 在 $K_1$ 启动后亮 20 秒后就熄灭;$L_1$ 亮 4 秒熄灭 4 秒交替进行。要求:1、写出 8253 的端口地址(3分);2、写出每个计数器的计数初值(3 分);3、写出每个计数器的工作方式(3 分);4 写出 8253 初始化程序(6 分)。\n\n![图一 接口原理图](assets/img/qh/comp3_q42_circuit.png)",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c8-1",
   "c8-4",
   "c8-5"
  ],
  "blankLabels": [],
  "img": "assets/img/qh/comp3_q42_circuit.png",
  "pages": [
   70
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n43",
  "year": 0,
  "type": "综合/硬件",
  "no": 43,
  "source": "强化练习",
  "level": "练习",
  "ch": 9,
  "stem": "43、有如下接口原理图，如图二所示。设:8255A 的 A 口地址为 70H，B 口地址为 71H，C 口地址为 72H，控制端口地址为 73H。要求编写出从输入机连续输入 30 个数据并存入以 BUFF1 开始的存储器单元中，再由打印机打印出该 30 个数据的汇编源程序。\n\n![图二 接口原理图](assets/img/qh/comp3_q43_circuit.png)",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c9-1",
   "c9-6",
   "c6-2"
  ],
  "blankLabels": [],
  "img": "assets/img/qh/comp3_q43_circuit.png",
  "pages": [
   71
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n44",
  "year": 0,
  "type": "综合/硬件",
  "no": 44,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "44、有如下接口原理图，如图三所示。8259A 的中断类型码 70H～77H，边沿触发。请对下面 $IN_0$～$IN_7$ 八个模拟量各采样 50 个点的简化汇编源程序填空补充完整。\n\n![图三 接口原理图](assets/img/qh/comp3_q44_circuit.png)\n\n程序如下：\n\n```asm\nWP   DB   400   DUP(?)\nMOV   AL,  ＿＿\nOUT  ＿＿,  AL\nMOV AL,  ＿＿\nOUT ＿＿,  AL\nPUSH   DS\nMOV   AX,  ＿＿\nMOV   DS, AX\nMOV   BX,  ＿＿ XY\nMOV   SI ,  ＿＿ XY\nMOV ＿＿,  BX\nMOV  ＿＿ ,  SI\nPOP DS\nMOV CX, 50\nMOV DI, OFFSET WP\nPP:  MOV DX,  ＿＿\nLL:  OUT DX, AL\nHLT\n＿＿\n```",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c7-2",
   "c7-5",
   "c11-1"
  ],
  "blankLabels": [],
  "img": "assets/img/qh/comp3_q44_circuit.png",
  "pages": [
   72,
   72
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n45",
  "year": 0,
  "type": "综合/硬件",
  "no": 45,
  "source": "强化练习",
  "level": "练习",
  "ch": 3,
  "stem": "45、根据题意各写一条指令\n①用逻辑指令将 EAX 清 0\n②将 BX 的高 8 位置 1\n③将 CX 的低 4 位和高 4 位取反\n④将 DX 的高 8 位清 0\n⑤对 AX 的内容算术右移两位（两条指令）",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c3-4",
   "c2-2"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n46",
  "year": 0,
  "type": "综合/硬件",
  "no": 46,
  "source": "强化练习",
  "level": "练习",
  "ch": 0,
  "stem": "46、编程题\n\n在内存 STRING 单元开始存放了一串字符，用回车符（0DH）作为结束标志。编程统计字符串中的个数，且把它送入 NUM 单元。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c4-6"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n47",
  "year": 0,
  "type": "综合/硬件",
  "no": 47,
  "source": "强化练习",
  "level": "练习",
  "ch": 5,
  "stem": "47、接口编程填空题\n\n有如下接口原理图，如图一所示。设：输入机启动一次输入一个数据；打印机启动一次打印一个数据。打印机启动信号为正脉冲，输入机启动信号为高电平。要求编写出从输入机输入一个数并存入存储器中，然后再由打印机将该数打印出来！一共输入十个数，打印 10 个数。程序填空。\n\n\n![图一 接口原理图](assets/img/qh/comp4_q47_fig.png)\n\n先输入后打印，程序片段为：\n\n```asm\nMOV AL,  ＿＿\nOUT ＿＿,  AL\nMOV CX,  10\nMOV BX,  OFFSET WP\nAGAIN:  MOV AL,  ＿＿\nOUT ＿＿,  AL\nPRT:  IN AL,  ＿＿\nTEST AL,  ＿＿\nJZ PRT\nIN AL,  ＿＿\nMOV [BX],  AL\nMOV AL,  ＿＿\nOUT ＿＿,  AL\nPST:  IN AL,  ＿＿\nTEST AL,  ＿＿\nJNZ PST\nMOV AL,  [BX]\nOUT ＿＿,  AL\nMOV AL,  ＿＿\nOUT ＿＿,  AL\nMOV AL,  00001010B\nOUT ＿＿,  AL\nLOOP AGAIN\nHLT\n```",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c4-6",
   "c9-6"
  ],
  "blankLabels": [],
  "img": "assets/img/qh/comp4_q47_fig.png",
  "pages": [
   73,
   74
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n48",
  "year": 0,
  "type": "综合/硬件",
  "no": 48,
  "source": "强化练习",
  "level": "练习",
  "ch": 8,
  "stem": "48、接口编程题，某系统中，8253 芯片的 $A_0$ 和 $A_1$ 分别接 CPU 的 $A_1$ 和 $A_2$，若利用计数器 0 对外部事件计数，其 GATE 接高电平，当计数计满 5000 次向 CPU 发出中断申请；且利用计数器 1 输出频率为 100HZ 的方波，$CLK_1$=2MHZ。试编写 8253 的初始化程序片段，口地址可合理假设。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c8-3",
   "c8-4",
   "c8-5"
  ],
  "blankLabels": [],
  "img": "",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n49",
  "year": 0,
  "type": "综合/硬件",
  "no": 49,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "49、有如下接口原理图，如图二所示。设：该系统 8259A 的八个中断类型码为 50H~57H，边沿触发，自动结束方式。写出对 $IN_4$ 一个模拟量采样并转换 100 个点的程序（段定义语句可省略）。\n\n\n![图二 接口原理图](assets/img/qh/comp4_q49_fig.png)",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c7-2",
   "c7-5",
   "c4-1"
  ],
  "blankLabels": [],
  "img": "assets/img/qh/comp4_q49_fig.png",
  "pages": [
   75
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n50",
  "year": 0,
  "type": "综合/硬件",
  "no": 50,
  "source": "强化练习",
  "level": "练习",
  "ch": 1,
  "stem": "50、接口连接图如图 1 所示，写出连续向打印机输送 10 个字节的程序。（提示：当 CPU 的 $A_0$，$A_1$ 均为 0 时，$\\overline{\\mathrm{BE}_0}$=0）\n\n![图1 打印机接口连接图](assets/img/qh/comp4_q50_fig.png)",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c9-6"
  ],
  "blankLabels": [],
  "img": "assets/img/qh/comp4_q50_fig.png",
  "pages": [
   76
  ],
  "diff": "综合"
 },
 {
  "id": "qh-b综合n51",
  "year": 0,
  "type": "综合/硬件",
  "no": 51,
  "source": "强化练习",
  "level": "练习",
  "ch": 8,
  "stem": "51、有如下接口原理图。要求发光二极管 $L_0$ 亮 2 秒后就熄灭；$L_1$ 在 $K_1$ 启动后亮 4 秒后就熄灭；$L_2$ 亮 2 秒灭 2 秒交替进行。写出 8254 初始化源程序片段。\n\n![第51题接口原理图](assets/img/qh/comp4_q51_fig.png)\n\n由译码电路分析可知，8254 芯片计数器 0、计数器 1、计数器 2 及控制端口的地址分别为 81H，85H，89H，8DH。根据接口图及题目要求，8254 的计数器 0 应该工作在方式 0，计数初值 $N_0$=4000；计数器 1 应工作在方式 1，$N_1$=8000；计数器 2 应工作在方式 3，$N_2$=8000。\n\n根据以上分析，可以编写出 8254 初始化程序。",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c8-4",
   "c8-5",
   "c5-4"
  ],
  "blankLabels": [],
  "img": "assets/img/qh/comp4_q51_fig.png",
  "diff": "综合"
 },
 {
  "id": "qh-b综合n52",
  "year": 0,
  "type": "综合/硬件",
  "no": 52,
  "source": "强化练习",
  "level": "练习",
  "ch": 7,
  "stem": "52、有如下下图所示的接口原理图。设：该系统 8259A 的八个中断类型码为 80H～87H，边沿触发。写出对 $IN_0$～$IN_7$ 八个通道各采样 50 个点并转换的程序片段。将此接口程序补充完整。\n\n接口程序如下：\n\n```asm\nDATA SEGMENT\nB1 DB 400 DUP(?)\nDATA ENDS\nCODE SEGMENT\n....\nLEA BX,  ＿＿\nMOV CX,  ＿＿\nMOV AL,  ＿＿\nOUT 0B0H,  AL\nMOV AL,  ＿＿\nOUT 0B1H,  AL\nMOV AL,  ＿＿\nOUT ＿＿,  AL\nPUSH DS\nMOV AX,  0\nMOV DS,  AX\nMOV AX,  OFFSET WP\nMOV ＿＿,  AX\nMOV AX,  SEG WP\nMOV ＿＿,  AX\nPOP DS\nQ:  MOV DX,  0090H\nW:  OUT DX,  AL\nHLT\n＿＿\nCMP DX,  ＿＿\n＿＿ W\nLOOP Q\nJMP DOWN\nWP:  PUSH AX ; 中断服务程序\n＿＿ AL,  0A0H\nMOV [BX],  AL\nINC ＿＿\n＿＿ AX\n＿＿\nDOWN:  RET\nCODE ENDS\n```\n\n\n![第52题接口原理图](assets/img/qh/comp4_q52_fig.png)",
  "grade": "self",
  "status": "无答案",
  "concepts": [
   "c7-2",
   "c7-5",
   "c4-6"
  ],
  "blankLabels": [],
  "img": "assets/img/qh/comp4_q52_fig.png",
  "pages": [
   78
  ],
  "diff": "综合"
 }
];
