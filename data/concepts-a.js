/* 知识卡 A：第 1—4 章（绪论 / 8086系统结构 / 寻址与指令 / 汇编程序设计）
   卡片按「可独立训练的技能」拆分：def=适用场景与定义，steps=解题步骤，points=必须掌握要点，pitfalls=常见失分点 */
window.KB_CONCEPTS_A = [

/* ================= 第1章 绪论：数制与码制 ================= */
{ id:'c1-1', req:2, ch:1, name:'原码、反码与补码', aliases:['机器数','真值','[-X]补'], en:'sign-magnitude / one\u2019s / two\u2019s complement',
  def:'用机器数表示带符号数的三种编码。正数三者相同；负数原码符号位为 1、数值位取绝对值，反码在原码基础上数值位按位取反，补码＝反码＋1（或「按位取反加一」）。',
  steps:[
    '先按符号位判断正负：正数原＝反＝补，直接写出；',
    '负数：写绝对值的二进制 → 加符号位得原码 → 数值位取反得反码 → 加 1 得补码；',
    '由补码求真值：看符号位，1 为负数，先减 1 再取反（或取反加 1）得到绝对值。',
    '16 位（字）表示时把 8 位结果整体写进低 8 位，高 8 位按符号扩展（正数补 00H，负数补 FFH）。'
  ],
  points:[
    '8 位补码表示范围：-128 ～ +127；16 位补码：-32768 ～ +32767；无符号 8 位 0 ～ 255（课件第 1 章明确）。',
    '同一编码 10000000B：原码中为 -0、反码中为 -127、补码中为 -128、无符号数为 128——四种含义判读是选择高频。',
    '几个特殊值：(-1)补 = FFH（8位）；(-128)补 = 80H；0 的补码唯一为 00H（[-0]补=[+0]补=00000000）。',
    '[-X]补：对 [X]补 连同符号位一起按位取反再加 1；符号位参与运算。',
    '补码加减公式：[X+Y]补=[X]补+[Y]补；[X-Y]补=[X]补+[-Y]补——减法转加法。',
    '课件例题：[+32]=[+100]=01100100B；-12 原/反/补=10001100/11110011/11110100B；-92 补=10100100B。',
    '历年原题：-20、-100、-85、-128、-96、-5 等的原/反/补码；[X]反=A3CH 类反推题。'
  ],
  pitfalls:[
    '负数补码只取反不加 1；或把符号位也参与「取反加一」的顺序搞反（正确顺序：先数值位取反得反码，再整体加 1）。',
    '-128 的 8 位补码写成 10000000B 后又去求「反码=01111111」——反码范围没有 -128，它没有原码/反码表示。',
    '16 位补码漏写高 8 位：-85 的字形式是 FFABH，不是 FFH。',
    '判断溢出用「双高位进位法」：次高位进位 ⊕ 最高位进位 = 1 则 OF=1；CF 看最高位进位，两者互不相干。'
  ],
  src:[{doc:'考试大纲',page:'第1章 ※※'},{doc:'课件第1章',page:'数据格式'}] },

{ id:'c1-2', req:2, ch:1, name:'BCD 码（压缩与非压缩）', aliases:['8421码','组合BCD','非组合BCD'], en:'Binary-Coded Decimal',
  def:'用 4 位二进制表示 1 位十进制数的编码。压缩（组合）BCD 一个字节放 2 位十进制数；非压缩（非组合）BCD 一个字节只放低 4 位 1 位十进制数，高 4 位为 0。',
  steps:[
    '十进制 → 压缩 BCD：每位十进制数字写成 4 位二进制，依次拼接。例：36 → 0011 0110 = 36H。',
    '十进制 → 非压缩 BCD：每位占一个字节。例：36 → 0306H（两字节）。',
    '压缩 BCD → 二进制：按 16 权展开（36H 的 BCD 表示 36D = 00100100B）。',
    'DAA 加法调整（课件第 3 章细化）：AL 低 4 位>9 或 AF=1 → 加 06H；高 4 位>9 或 CF=1 → 加 60H；两者同时>9 → 加 66H。DAS 为减 6 修正。'
  ],
  points:[
    '8421BCD 码中不允许出现 1010～1111（A～F）。',
    'ASCII 常用值（课件第 1 章）：数字 0～9 = 30H～39H、A～Z = 41H～5AH、a～z = 61H～7AH、空格 = 20H、回车 CR = 0DH、换行 LF = 0AH、\u2019$\u2019 = 24H。',
    '非压缩 BCD 调整口诀（课件第 3 章）：AAA 加后调、AAS 减后调、AAM 乘后拆、AAD 除前合——AAD 在 DIV 之前执行（AL=AH×10+AL）。',
    '历年原题：32D → 压缩 32H / 非压缩 0302H；36 → 压缩 36H；011001B（25D）→ 二进制 11001B。',
    '压缩 BCD 与十六进制数形式相同但值不同：BCD 36H 表示十进制 36，而 36H 作为十六进制数是 54D。'
  ],
  pitfalls:[
    '把十进制 36 直接写成 24H（二进制值）当作压缩 BCD——压缩 BCD 应为 36H。',
    '「011001 是压缩 BCD」判题时忘了校验 4 位组是否超出 9。',
    '非压缩 BCD 写成一字节两位。'
  ],
  src:[{doc:'考试大纲',page:'第1章 ※※'},{doc:'课件第1章',page:'BCD码'}] },

{ id:'c1-3', req:2, ch:1, name:'数制转换', aliases:['进制转换','二进制','十六进制'], en:'number system conversion',
  def:'二/八/十/十六进制间的换算。整数部分除基取余（自下而上），小数部分乘基取整（自上而下）；二↔十六按 4 位一组直接映射。',
  steps:[
    '十→二：整数除 2 取余逆序，小数乘 2 取整顺序；',
    '二↔十六：从小数点向两侧每 4 位一组（不足补 0）查表；',
    '二↔八：每 3 位一组；',
    '比较大小：统一化成十进制或二进制再比。'
  ],
  points:[
    '常用对照：10111B=17H；1101.01B=13.25D；0.65625D=0.A8H=0.52Q；76D=4CH；254D=FEH；128D=10000000B=80H。',
    '56D=111000B；59D=73Q；58.75D=3A.CH；2B.4H=43.25D；30.375D=1E.6H；11.375D=1011.011B。',
    '课件例题：125.6875D=1111101.1011B；1000110.01B=106.2Q=46.4H；0A7H=10100111B（无符号 167 / 有符号 -89）；10010100B 三种解释：无符号 148、原码 -20、补码 -108。',
    '熟练记住 A=10、B=11、C=12、D=13、E=14、F=15 与 1KB=2^10、1MB=2^20、1GB=2^30、1TB=2^40。'
  ],
  pitfalls:[
    '小数转换漏写「乘 2 取整」的顺序（整数逆序、小数顺序）。',
    '十六进制小数分组时只在左边补 0，忘右侧也要补。',
    '0E12H → 二进制写成 E12 而不展开：应写 0000 1110 0001 0010B。'
  ],
  src:[{doc:'考试大纲',page:'第1章 ※※'},{doc:'课件第1章',page:'数制'}] },

{ id:'c1-4', req:2, ch:1, name:'微机系统组成与总线分类', aliases:['冯诺依曼','微处理器','字长','三大总线'], en:'microcomputer system & bus',
  def:'微处理器（CPU）＝运算器＋控制器；微型计算机＝微处理器＋存储器＋I/O接口＋系统总线；微型计算机系统＝微型计算机＋软件＋外设。总线按传送信息分为数据总线、地址总线、控制总线。',
  points:[
    '冯·诺依曼结构五部件：运算器、控制器、存储器、输入设备、输出设备；程序与数据均以二进制存于存储器（存储程序原理）。',
    '字长是 CPU 一次能处理的二进制位数；字节固定 8 位，与机器无关；8086 的字 = 16 位 = 2 字节。',
    '地址总线 AB 单向三态、决定寻址容量（20 根→1MB）；数据总线 DB 双向三态、决定字长；控制总线 CB 双向（CPU 发出控制信号，也接收中断请求/总线请求等）。',
    '总线使用特点（课件第 1 章）：某一时刻只能有一个总线主控设备控制总线（主控：CPU 和 DMA 控制器）；同一时刻只能一个发送者，但可多个设备同时接收。',
    '内存按字存放：低字节在低地址（(0000H)字=02D8H 表示 0000H 存 D8H、0001H 存 02H）。',
    '软件分类：系统软件（操作系统 MS-DOS/Windows、汇编程序 MASM、连接程序 LINK、调试程序 DEBUG、编译程序）与应用软件。',
    '存储单位：1B=8bit，1KB=2^10 B，1MB=2^20 B，1GB=2^30 B。',
    'MIPS：每秒百万条指令。例：主频 10MHz、速度 2.5MIPS → 每秒执行 250 万条指令。'
  ],
  pitfalls:[
    '「微处理器＝微机＝微机系统」三者混为一谈——答题时按三级展开。',
    '把 USB、RS-232 说成「内总线」：USB 是外部总线，系统总线（内总线）指 CPU 与内存/接口之间的公共通道。',
    '性能指标题：字长决定一次处理的位数，不是主频。'
  ],
  src:[{doc:'考试大纲',page:'第1章 ※※'},{doc:'课件第1章',page:'绪论'}] },

/* ================= 第2章 8086 系统结构 ================= */
{ id:'c2-1', req:2, ch:2, name:'EU 与 BIU、指令队列', aliases:['总线接口单元','执行单元','流水'], en:'EU / BIU',
  def:'8086 由总线接口单元 BIU 与执行单元 EU 组成。BIU 负责取指令、读/写操作数、形成物理地址与总线控制；EU 负责译码与执行指令。两者可并行重叠工作，取指与执行重叠提高了 CPU 速度。',
  points:[
    'BIU 含：4 个段寄存器、指令指针 IP、地址加法器、指令队列（8086 为 6 字节，8088 为 4 字节）、总线控制逻辑。',
    'EU 含：通用寄存器组、ALU、标志寄存器 FLAGS、控制电路；EU 从 BIU 的指令队列取指令，不直接访问内存。',
    '队列空/转移指令（JMP/CALL/INT/RET 等）会清空队列重新填充；EU 执行而 BIU 无访存请求时 BIU 处于空闲状态。',
    '取指令与执行指令重叠进行的技术称为流水线（8086 由 BIU/EU 分离实现）。',
    '20 位物理地址由 BIU 内的地址加法器合成：段基址×16＋偏移。'
  ],
  pitfalls:[
    '答「EU 直接从内存取指令」——EU 只从队列取。',
    '8086/8088 队列长度写反（6 / 4）。',
    '把地址加法器说成属于 EU。'
  ],
  src:[{doc:'考试大纲',page:'2-1 ※※'},{doc:'课件第2章',page:'内部结构'}] },

{ id:'c2-2', req:2, ch:2, name:'8086 寄存器组与职责', aliases:['通用寄存器','段寄存器','SP','BP','SI','DI'], en:'registers of 8086',
  def:'14 个 16 位寄存器：4 个数据寄存器 AX/BX/CX/DX（可拆 AH/AL 等 8 位用）、4 个指针与变址 SP/BP/SI/DI、4 个段寄存器 CS/DS/SS/ES、指令指针 IP 与标志寄存器 FLAGS。',
  points:[
    'AX 累加器（乘除、I/O 指令固定用）；BX 基址（默认 DS 段，可作内存寻址唯一通用寄存器）；CX 计数（LOOP/串指令隐含）；DX 数据（乘除扩展、I/O 间接端口地址 IN AL,DX）。',
    '专用细分（课件第 2 章表）：AH=LAHF 目标寄存器；AL=XLAT/十进制调整累加器；CL=移位/循环移位计数器；BX=XLAT 基址；DX=字乘除高位/余数。',
    'SP 堆栈指针（始终指向栈顶，与 SS 配合）；BP 基址指针（默认 SS 段，指向堆栈段任意位置）；SI 源变址（串操作默认 DS:SI）；DI 目的变址（串操作默认 ES:DI）。',
    'CS:IP 指向下一条指令；IP 只能由 BIU 自动修改，用户程序不能对 IP 存取；段寄存器不能互相传送、不能直接赋立即数（须经通用寄存器）。',
    '隐含专用：MUL/DIV 用 AX(DX:AX)；循环与串计数用 CX；I/O 间址用 DX；堆栈用 SS:SP。'
  ],
  pitfalls:[
    'BP 与 BX 默认段写混：BP→SS，BX→DS。',
    '认为 IP 属于通用寄存器（错，IP 是专用控制寄存器且不可直接赋值）。',
    '多选「能作内存间址的寄存器」漏 BP 或把 CX 算进去（只有 BX/BP/SI/DI）。'
  ],
  src:[{doc:'考试大纲',page:'2-1 ※※'},{doc:'课件第2章',page:'寄存器结构'}] },

{ id:'c2-3', req:1, ch:2, name:'逻辑地址与物理地址计算', aliases:['段基址','偏移地址','分段'], en:'logical / physical address',
  def:'物理地址（20 位）＝段基址×10H＋偏移地址。逻辑地址「段:偏移」由程序使用，物理地址是 CPU 实际输出的地址。',
  steps:[
    '把段基址左移 4 位（×10H），再加偏移；',
    '例：CS=3000H，IP=1000H → PA=31000H；7380H:400H → 73800+0400=73C00H；1280H:0400H → 12C00H；2000H:1234H → 21234H；',
    '反推：给定物理地址与段基址，偏移=PA−段×10H；同一段内偏移 0000～FFFF。',
    '默认段选择：取指令 CS、堆栈 SS、BP 间址 SS、目的串 ES，其余一般 DS（可段超越前缀改变）。'
  ],
  points:[
    '每段最大 64KB；段可分开、连续或重叠；段起始地址必须为 16 的倍数（低 4 位 0），段结束地址=段起始+FFFFH。',
    '同一物理地址对应多个逻辑地址：12340H = 1234H:0000H = 1000H:2340H——物理地址唯一、逻辑地址不唯一。',
    '逻辑地址共 2^32 种组合（段×偏移各 16 位），但大量重叠映射到 1MB 物理空间。',
    '段寄存器与偏移搭配表（课件第 2 章）：CS:IP 取指令、SS:SP/SS:BP 堆栈、DS:BX/SI/DI/位移量 数据、ES:DI 目的串。',
    '1MB 空间由 20 根地址线（A0～A19）寻址。',
    '连续分段例题（课件第 2 章）：从 10000H 起代码段 4KB、数据段 2KB、堆栈段 512B → CS=1000H、DS=1100H、SS=1180H。',
    '复位启动地址 FFFF0H = FFFFH:0000H。'
  ],
  pitfalls:[
    '×16 与 ×10H 混淆（×10H 即乘 16）。',
    'BP 间址却用 DS 计算物理地址。',
    '物理地址写成「段:偏移」逻辑形式（要给出 5 位十六进制）。'
  ],
  src:[{doc:'考试大纲',page:'2-3 ※'},{doc:'课件第2章',page:'存储器组织'}] },

{ id:'c2-4', req:1, ch:2, name:'BHE 与奇偶存储体', aliases:['高字节允许','对准','奇地址'], en:'bus high enable',
  def:'1MB 内存分成两个 512KB 存储体：偶地址体（D7～D0，由 A0=0 选通）与奇地址体（D15～D8，由 BHE=0 选通）。字节访问选一个体；偶地址字（对准字）一次访问；奇地址字（未对准）需两个总线周期。',
  points:[
    'BHE̅ 与 A0 四种组合（课件表 2.2）：00=选两体传一个字 D15~D0（对准字一个周期）；01=奇地址体高字节 D15~D8；10=偶地址体低字节 D7~D0；11=无效。',
    '奇地址字节：BHE̅=0、A0=1；偶地址字节：BHE̅=1、A0=0。',
    '奇地址字：分两次访问（先奇体字节后偶体字节），两个总线周期。',
    '堆栈中的数据必须保证低字节在偶地址（对准字操作）。',
    '8086 数据线 16 根分时复用；8088 数据线 8 根，一个字必占两个总线周期。'
  ],
  pitfalls:[
    'BHE 低电平有效写成高电平选通。',
    '「未对准字只需一个周期」——错，奇地址字必须两个周期。',
    '与 8088 混淆：8088 无 BHE 分体概念（8 位数据线）。'
  ],
  src:[{doc:'考试大纲',page:'2-3 ※'},{doc:'课件第2章',page:'存储器组织'}] },

{ id:'c2-5', req:2, ch:2, name:'关键引脚信号判读', aliases:['M/IO','RD','WR','ALE','READY','DT/R'], en:'pins of 8086',
  def:'读写操作由 M/IO̅（1=存储器，0=I/O）、RD̅（读，低有效）、WR̅（写，低有效）三信号组合判别；ALE 在 T1 锁存地址；DT/R̅ 控制收发方向（1=CPU 发送）；READY 无效时插入 Tw。',
  steps:[
    '判读三步：先看 M/IO̅ 定对象（存储器/IO），再看 RD̅ 与 WR̅ 谁为 0 定方向。',
    'M/IO̅=1,RD̅=0 → 存储器读；M/IO̅=0,RD̅=0 → I/O 读；M/IO̅=1,WR̅=0 → 存储器写；M/IO̅=0,WR̅=0 → I/O 写。',
    '执行 OUT DX,AL：M/IO̅=0、WR̅=0、DT/R̅=1，地址总线输出 DX 内容，数据总线输出 AL。',
    'READY=0 时在 T3 与 T4 间插入等待状态 Tw。'
  ],
  points:[
    '地址/数据线分时复用：AD0～AD15 在 T1 传地址、T2 起传数据（双向三态）；A16/S3～A19/S6 为地址/状态复用（输出）；T1 必须用 ALE 把地址锁存进 8282/74LS373。',
    'DEN̅ 数据允许（低有效，允许收发数据）与 DT/R̅ 配合控制 8286 收发器；TEST̅=0 时 WAIT 指令等效 NOP，=1 时 CPU 等待。',
    'NMI 上升沿（边沿）触发、不受 IF 控制、固定类型号 2；INTR 高电平有效、受 IF 控制。',
    'RESET 高电平有效，至少维持 4 个时钟周期；复位后 DS/ES/SS/FLAGS/IF 清 0、指令队列清空。',
    '8086 共 40 引脚；CLK 由 8284A 时钟产生器提供（5MHz）。',
    '8086/8088 差异表（课件第 2 章）：数据总线 16 位/8 位（内部均 16 位）、队列 6/4 字节、M/IO̅ vs IO/M̅ 极性相反、地址锁存器 3 片/2 片、数据缓冲器（74LS244）2 片/1 片。',
    '总线请求：HOLD/HLDA（最小模式）；RQ̅/GT̅（最大模式）。',
    'MN/MX̅=1（接+5V）最小模式；=0 最大模式（由 8288 产生控制信号）。'
  ],
  pitfalls:[
    'M/IO̅ 与 8088 的 IO/M̅ 极性相反——看清是 8086 还是 8088 题。',
    'RD̅ 与 WR̅ 同时为 0 不存在；把「1,0,1」读成读操作时忘了 M/IO̅ 的含义。',
    'ALE 是锁存「地址」，不是锁存数据。'
  ],
  src:[{doc:'考试大纲',page:'2-2 ※※'},{doc:'课件第2章',page:'引脚'}] },

{ id:'c2-6', req:1, ch:2, name:'最小模式与最大模式配置', aliases:['8288','8282','8286','锁存','单主多主'], en:'min / max mode',
  def:'最小模式：MN/MX̅=1，系统只有 8086 一个处理器，CPU 自己发全部控制信号；最大模式：MN/MX̅=0，可接 8087/8089 等协处理器，由总线控制器 8288 译码状态信号 S2̅S1̅S0̅ 产生控制信号。',
  points:[
    '最小模式三件套：1 片时钟发生器 8284A + 3 片地址锁存器 8282（74LS373）锁存 A19～A0 与 BHE̅ + 2 片双向总线收发器 8286（8287/74LS245）缓冲数据。',
    '8088 最小模式：地址锁存器 2 片（8 位数据线无 BHE̅ 分体）、数据缓冲器 1 片。',
    '最大模式由 8288 产生 MREQ 类控制信号（MRDC̅、MWTC̅、IORC̅、IOWC̅ 等）；主控权仲裁用 RQ̅/GT̅。',
    '地址锁存原因：AD 线分时复用，T1 后地址撤消，须锁存保持整个周期稳定。'
  ],
  pitfalls:[
    '把 8286 当锁存器（8286 是收发器）、8282 当收发器。',
    '最小模式数量写错：锁存器 3 片（A19-A0 共 20 位+BHE̅=21 位信号÷8 向上取整 3 片）、收发器 2 片。',
    '最大模式仍由 8284 提供时钟，不是 8288。'
  ],
  src:[{doc:'考试大纲',page:'2-4 ※'},{doc:'课件第2章',page:'系统配置'}] },

{ id:'c2-7', req:1, ch:2, name:'总线周期与时序', aliases:['T状态','时钟周期','Tw','主频'], en:'bus cycle timing',
  def:'总线周期=CPU 完成一次访存或 I/O 操作的时间，8086 基本总线周期含 4 个时钟周期 T1～T4；时钟周期=1/主频；READY 无效时在 T3 后插入 Tw。',
  steps:[
    '主频 → 时钟周期：T=1/f。5MHz→200ns；10MHz→100ns。',
    '总线周期=4T：5MHz→800ns；10MHz→400ns。',
    'T1 输出地址并 ALE 锁存；T2 撤地址、发 RD̅/WR̅；T3 采样 READY 决定是否插入 Tw；T4 完成数据传送。'
  ],
  points:[
    '指令周期＞总线周期＞时钟周期（一个指令周期含若干总线周期）。',
    '8086 主频 5MHz 时典型总线周期 800ns；填空常考。',
    'T 状态细分（课件第 2 章）：T1 发地址+ALE；T2 撤地址，读周期发 RD̅ 并使 AD 线转数据/高阻，写周期发 WR̅ 且 T2~T4 数据一直在总线上；T3 采样 READY；T4 完成传输。',
    '复位后 CS=FFFFH、IP=0000H，从 FFFF0H 执行第一条指令。'
  ],
  pitfalls:[
    '把「总线周期 4 个时钟」与「8086 队列 6 字节」之外的细节张冠李戴。',
    '主频 10MHz 算出 100ns 后误写成总线周期。',
    'Tw 插入位置答成 T2/T3 之间。'
  ],
  src:[{doc:'考试大纲',page:'2-4 ※'},{doc:'课件第2章',page:'时序'}] },

{ id:'c2-8', req:2, ch:2, name:'堆栈操作与 SS:SP', aliases:['PUSH','POP','栈顶','后进先出'], en:'stack',
  def:'堆栈按「后进先出」组织，位置和长度由 SS:SP 设定；PUSH 先 SP−2 再存字（SP 向低地址生长），POP 先取字再 SP+2。堆栈用于保存返回地址、断点与现场。',
  steps:[
    'PUSH AX：SP←SP−2；低字节存 [SP]，高字节存 [SP+1]（低字节在低地址）。',
    '物理地址=SS×10H+SP。例：SS=1060H、SP=0010H、PUSH AX(1234H) → SP=000EH，(1060EH)=34H、(1060FH)=12H。',
    'PUSHF/POPF 存取标志寄存器；段寄存器可以 PUSH/POP（POP CS 非法）。',
    '中断响应自动依次压入 FLAGS、CS、IP（IRET 逆序弹出）。'
  ],
  points:[
    '每次 PUSH/POP 均以字为单位，SP 变化 ±2；堆栈地址向下（向低地址）增长，堆栈段可在 1MB 内任意浮动。',
    'SP 永远指向栈顶；栈底是初始 SP 位置，保持不变。',
    '建栈：MOV AX,2000H / MOV SS,AX / MOV SP,0100H（课件例：栈顶物理地址 C000H:1000H=C1000H）。',
    'PUSH/POP 必须成对匹配：少弹一组会使 RET 取错返回地址（课件例 2-6）；利用 POP 顺序错位可实现两寄存器交换（例 2-5）。',
    '数据 20H 个字节入栈 → SP 减 20H（字节计数，非字）。'
  ],
  pitfalls:[
    '高/低字节存放顺序颠倒（低字节在低地址）。',
    'PUSH 后 SP 算成 +2。',
    '字节入栈按字处理。'
  ],
  src:[{doc:'考试大纲',page:'2-1/4-5'},{doc:'课件第2章',page:'堆栈'}] },

{ id:'c2-9', req:2, ch:2, name:'复位后的初始状态', aliases:['FFFF0H','上电复位','重新启动'], en:'reset state',
  def:'8086 上电或复位后：CS=FFFFH、IP=0000H，第一条指令从物理地址 FFFF0H 取出；DS/ES/SS 清 0，标志寄存器清 0，指令队列清空。',
  points:[
    'FFFF0H 处通常放一条段间 JMP，跳转到系统程序入口。',
    '复位后 IF=0（关中断）、DF=0；FLAGS、DS、ES、SS 全部清 0。',
    'RESET 信号高电平有效，须至少维持 4 个时钟周期。',
    '填空高频：「8086 复位后从＿＿开始执行」答 FFFF0H 或 FFFFH:0000H。'
  ],
  pitfalls:[
    '把启动地址写成 00000H。',
    'CS 写成 0000H、IP 写成 FFF0H。'
  ],
  src:[{doc:'考试大纲',page:'2-1 ※※'},{doc:'课件第2章',page:'时序'}] },

/* ================= 第3章 寻址方式与指令系统 ================= */
{ id:'c3-1', req:2, ch:3, name:'七种寻址方式判定', aliases:['立即','直接','寄存器间接','基址变址','相对基址变址'], en:'addressing modes',
  def:'寻找操作数的方式。判定口诀：跟的是数→立即；只有寄存器→寄存器；[常数]→直接；[寄存器]→间接；[寄存器+常数]→相对；[基址+变址]→基址变址；[基址+变址+常数]→相对基址变址。',
  steps:[
    '1) 看源/目的操作数分别属于哪种：立即数 1234H、寄存器 BX、[1200H] 直接、[BX] 间接、[BX+1100H] 寄存器相对、[BX+SI] 基址变址、[BX+SI+1234H] 相对基址变址；',
    '2) 内存寻址只有 4 个可用寄存器：BX/BP（基址）、SI/DI（变址）；[AX] 非法；BX+BP、SI+DI 同类组合非法；',
    '3) 算物理地址：默认段 BX/SI/DI→DS，BP→SS；段超越前缀（ES:[BX]）优先；',
    '4) I/O 指令 IN/OUT 的端口寻址：直接寻址（8 位端口 IN AL,80H）与 DX 间接寻址（IN AL,DX）。'
  ],
  points:[
    '执行速度：寄存器寻址最快（无需总线周期），立即数次之，存储器寻址最慢。',
    '段超越约定表（课件第 3 章）：取指令 CS（不可超越）、堆栈操作 SS（不可超越）、目的串 ES（不可超越）、源串 DS（可超越 CS/ES/SS）、BP 基址 SS（可超越）、通用数据读写 DS（可超越）。',
    '方括号 4 规则：立即数在[]内为直接地址；只有 BX/BP/SI/DI 可入[]（BX+BP、SI+DI 同类组合非法）；[BX][SI]=[BX+SI]；含 BP 隐含 SS 段其余隐含 DS 段。',
    '符号地址：AREA1 EQU 0867H（常量=立即数）与 AREA1 DW 0867H（变量=内存地址）靠伪指令区分；MOV AX,AREA1 与 MOV AX,[AREA1] 含义不同。',
    '立即数以 A~F 开头时前面必须加 0：MOV AL,B5H 非法 → MOV AL,0B5H。',
    'MOV AX,1234H 立即；MOV AX,BX 寄存器；MOV AX,[1234H] 直接；MOV AX,[BX] 间接；MOV AX,COUNT[BX][SI]=相对基址变址（LEA 取的是偏移，AX=0070H 这类偏移计算题）。',
    'LEA 与 MOV [BX] 的区别：LEA 取有效地址，MOV 取内容。',
    'XLAT 隐含 DS:BX（AL=DS:[BX+AL]）；串指令隐含 DS:SI 与 ES:DI。'
  ],
  pitfalls:[
    'MOV AX,1234H 与 MOV AX,[1234H] 寻址方式答混（立即 vs 直接）。',
    '把 [BX][SI] 答成「寄存器间接」——是基址变址。',
    '相对基址变址写成 [BX+BP]（两个基址）或 [SI+DI]（两个变址）——非法。',
    'XLAT 默认段答成 ES。'
  ],
  src:[{doc:'考试大纲',page:'3-1 ※※'},{doc:'课件第3章',page:'寻址方式'}] },

{ id:'c3-2', req:1, ch:3, name:'传送类指令规则', aliases:['MOV','XCHG','LEA','PUSH','IN','OUT'], en:'data transfer instructions',
  def:'MOV dst,src 在寄存器/存储器/立即数间传送，但两个内存操作数、立即数→段寄存器、段寄存器→段寄存器均非法；XCHG 不允许段寄存器与立即数；IN/OUT 只用 AL/AX 与端口。',
  steps:[
    'MOV 合法性四查：①两操作数不能同为内存；②立即数不能直接进段寄存器；③段寄存器之间不能直接传送；④CS 不能作目的。',
    '内存↔内存须经寄存器中转：MOV AL,[2000H] → MOV [1000H],AL。',
    '立即数给内存要指明类型：MOV BYTE PTR[BX],23H（无 PTR 时类型不明则报错）。',
    'IN/OUT：端口 ≤FFH 可直接寻址；≥100H 必须先 MOV DX,端口 再 IN AL,DX / OUT DX,AL。'
  ],
  points:[
    '非法集：MOV IP,0FFH、MOV CS,AX、MOV DS,1000H、OUT AL,80H（方向反）、IN BL,55H（只能 AL/AX）、PUSH AL（字节压栈非法）、MOV [BX],[SI]、XCHG [3000H],[1200H]。',
    '合法易漏：PUSH CS 合法；MOV AL,ES:[BP] 合法（段超越）；MOV AX,ES:[3000H] 合法。',
    'LEA BX,TABLE ≡ MOV BX,OFFSET TABLE；LDS/LES 一次装 32 位：源操作数是 32 位（mem32），前 2 字节（低字）→指定 16 位寄存器，后 2 字节（高字）→DS（LDS）/ES（LES）。',
    '标志传送四条：LAHF（FLAGS 低 8 位→AH）、SAHF（AH→FLAGS 低 8 位）、PUSHF/POPF（FLAGS 与栈）；SAHF 和 POPF 是仅有的两条影响标志位的传送指令。',
    '类型可判断则立即数可直写内存：MOV B,0 合法（B 是字节变量）；MOV [BX],1 非法（类型不明，须 MOV BYTE PTR [BX],1）。',
    'XCHG 可在寄存器↔寄存器/存储器间交换（除段寄存器）；交换两内存变量可经寄存器或堆栈（字节变量不能用堆栈实现）。',
    'XLAT 查表 AL←[BX+AL]，七段码表例：TABLE DB 40H,79H,24H,30H,19H…（共阴极 0~9），MOV AL,5 → XLAT → AL=12H。'
  ],
  pitfalls:[
    'OUT AL,80H 写反（应为 OUT 80H,AL）。',
    'MOV AX,ES:[BP] 段超越后仍按 SS 算物理地址。',
    '「MOV AX,2100H[BP]」合法（BP 基址相对，默认 SS）但 2025 判断题常考；MOV ES,1000H 非法。'
  ],
  src:[{doc:'考试大纲',page:'3-2 ※'},{doc:'课件第3章',page:'传送指令'}] },

{ id:'c3-3', req:1, ch:3, name:'算术运算指令与标志位影响', aliases:['ADD','SUB','MUL','DIV','CBW','INC'], en:'arithmetic instructions',
  def:'加减类（ADD/ADC/SUB/SBB/CMP/NEG）影响全部 6 个状态标志；INC/DEC 不影响 CF；MUL（无符号）与 IMUL（带符号）结果在 AX 或 DX:AX；DIV/IDIV 商在 AL/AX、余数在 AH/DX。',
  steps:[
    '读程序三步：先把初值写成二进制对齐 → 逐位运算 → 由结果判 CF/ZF/SF/OF/PF/AF。',
    'CF：无符号数溢出（最高位进/借位）；OF：带符号溢出（双高位进位异或）；ZF 结果为 0；SF 取最高位；PF 低 8 位 1 的个数为偶。',
    '例：AL=4AH,BL=86H,ADD AL,BL → D0H：CF=0,AF=1,SF=1,ZF=0,OF=1,PF=0。',
    '除法：AX÷BL→商 AL 余 AH；DX:AX÷BX→商 AX 余 DX；除数为 0 或商溢出 → 0 号中断。'
  ],
  points:[
    'MUL BL：AX=AL×BL（8 位）；MUL BX：DX:AX=AX×BX（16 位）；MUL 不写目的操作数（隐含 AL/AX），源操作数不允许立即数；MUL/IMUL 只影响 CF、OF（其余标志无定义）。',
    'DIV/IDIV 结果对标志无定义；IDIV 余数符号与被除数相同；除数为 0 或商溢出 → 0 号中断。',
    'CBW：AL<80H → AH=00H，否则 AH=0FFH；CWD：AX<8000H → DX=0000H，否则 DX=0FFFFH。CBW/CWD 不影响标志。',
    'CMP 只改标志不改操作数；TEST 与 AND 同但不下结果；NEG 求补（0FFFFH−OPR+1）不是「求补码指令」，可用来求负数绝对值（AL=0AH → NEG → F6H）。',
    'INC/DEC 对内存操作数须指明类型：INC [SI] 非法 → INC WORD PTR [SI]。',
    '十进制调整族：DAA/DAS（压缩 BCD）、AAA/AAS/AAM/AAD（非压缩）；AAD 在 DIV 之前执行。',
    '多精度运算：低字先算，高字用 ADC/SBB 传递进位（课件 32 位三数相加例）；SBB 常用于多精度减法。',
    '带符号比较看 SF⊕OF 与 ZF；无符号比较只看 CF 与 ZF。'
  ],
  pitfalls:[
    'INC/DEC 影响 OF、SF 等，但唯独不影响 CF——考选择。',
    'MUL 隐含操作数忘写结果寄存器位置（8 位→AX）。',
    '把 OF 当成「无符号溢出」（那是 CF）。',
    'DIV 后余数/商位置写反。'
  ],
  src:[{doc:'考试大纲',page:'3-2 ※'},{doc:'课件第3章',page:'算术指令'}] },

{ id:'c3-4', req:1, ch:3, name:'逻辑与移位指令', aliases:['AND','OR','XOR','TEST','SHL','SHR','SAR','ROL'], en:'logic & shift',
  def:'逻辑指令按位操作：AND 清零指定位、OR 置 1、XOR 取反/清零、TEST 只测不改、NOT 不影响标志。移位分逻辑（SHL/SHR 补 0）、算术（SAR 保留符号）与循环（ROL/ROR/RCL/RCR 带进位环移）；移位超过 1 位必须用 CL。',
  steps:[
    '位操作配方：清零→AND；置 1→OR；取反→XOR；测试→TEST；高位清零低 4 位保留→AND AL,0FH。',
    'SHL AL,1 左移低位补 0，CF=移出的位；SHR 右移高位补 0；SAR 右移高位补符号位（带符号÷2）。',
    '循环移位：ROL/ROR 首尾相接；RCL/RCR 经 CF 一起循环（17 位环）。',
    '移位 n>1：MOV CL,4 → SHL AX,CL（SHL AX,5 非法）。'
  ],
  points:[
    'XOR AX,AX 清零并清 CF/SF 置 ZF；AND AX,AX / OR AX,AX 不清零但刷新标志；MOV AX,0 不影响标志。',
    'SHL 与 SAL 完全等价；SHL 一次=无符号×2；SHR=÷2；SAR=带符号÷2（-128÷8：MOV AL,-128 / MOV CL,3 / SAR AL,CL → AL=F0H=-16）。',
    '课件移位例题（AL=10110100B、CF=1）：SHL→01101000B CF=1；SHR→01011010B CF=0；SAR→11011010B CF=0；ROL→01101001B CF=1；ROR→01011010B CF=0；RCL→01101001B CF=1；RCR→11011010B CF=0。',
    'BCD 合并套路：SHL BL,CL（高 4 位就位）→ AND AL,0FH（清 AL 高 4 位）→ OR AL,BL。',
    'ASCII↔BCD 转换：AND AX,0F0FH（ASCII 3538H→0508H）；OR AX,3030H（0508H→3538H）。',
    '移位实现乘法：Y=5X → MOV CL,2 / SHL AL,CL（4X）/ ADD AL,X；-128÷8 用 SAR。',
    '2024 大题：AX=ABCDH 逐条 ADD/ADC/SUB/XOR/OR/CMP/AND/IMUL/NEG/NOT 后 AX 的值——逐条手算。',
    'AND/OR/XOR/TEST 均清 CF、OF；SF/ZF/PF 按结果；NOT 不影响任何标志。',
    'TEST 配 JNZ 判位：TEST AL,00101001B → JNZ ERROR（0/3/5 位任一为 1 转出错）。'
  ],
  pitfalls:[
    'SHL AL,3 直接写多位立即数（非法，须 CL）。',
    'SAR 左补 0（错，补符号位）。',
    'NOT 影响 CF（NOT 不影响任何标志）。',
    'XCHG 与 XOR 取反高 4 位：XOR AX,0F000H。'
  ],
  src:[{doc:'考试大纲',page:'3-2 ※'},{doc:'课件第3章',page:'逻辑指令'}] },

{ id:'c3-5', req:1, ch:3, name:'串操作指令与前缀', aliases:['MOVS','STOS','LODS','SCAS','REP','DF'], en:'string instructions',
  def:'串指令按块处理内存：源串隐含 DS:SI，目的串隐含 ES:DI；方向由 DF 决定（CLD 后 DF=0 增量，STD 后减量）；REP 前缀以 CX 计数重复 MOVS/STOS/LODS；REPE/REPNE 配 SCAS/CMPS 按 CX 且 ZF 条件退出。',
  steps:[
    '写串程序四件套：CLD/STD 定方向 → 初始化 DS:SI、ES:DI → CX 装次数 → REP 指令。',
    'REP MOVSB：把 DS:[SI] 的 CX 个字节搬到 ES:[DI]；等价循环 MOV AL,[SI]→MOV ES:[DI],AL→INC SI→INC DI→LOOP。',
    'REP STOSB：把 AL 填充到 ES:[DI] 的 CX 个单元（清零/赋值区）。',
    'REPE SCASB：查找不相等元素（相等则继续）；REPNE SCASB：查找相等元素；退出时 CX 剩余次数、DI 停在匹配位置+方向增量。'
  ],
  points:[
    'MOVS 源串 DS:SI、目的串 ES:DI——目的串必须在附加段且不允许段超越。',
    '串指令自动修改 SI/DI（按方向标志和字节/字），不需要 INC；LODS 一般不用 REP 前缀（每次覆盖 AL，无意义）。',
    '重复前缀表（课件第 3 章）：REP 配 MOVS/STOS；REPE/REPNE 配 CMPS/SCAS；LODS 无前缀。',
    'REP 执行过程：CX=0 退出 → CX−1 → 执行串指令 → 循环。',
    'CMPS/SCAS 退出后地址已指向下一元素：找首个不等字符要 DEC SI/DEC DI 还原；SCAS 找到关键字同样 DEC DI。',
    '正负数分离模式（课件例 3.75）：LODSB 取数 → TEST AL,80H → JNZ 负数分支 → STOSB 存正数区；负数区用 XCHG BX,DI 交换指针后 STOSB。',
    '清零填充：XOR AX,AX / MOV CX,50 / REP STOSW 清 100 个字节（字计数）。',
    '2020/2011 填空：STD+MOVSW 后 SI、DI 均减 2。'
  ],
  pitfalls:[
    '忘记 CLD/STD，方向不定。',
    'REP 前缀用于 CMPS/SCAS 时漏 ZF 条件。',
    '目的串段寄存器写成 DS。'
  ],
  src:[{doc:'考试大纲',page:'3-2 ※'},{doc:'课件第3章',page:'串指令'}] },

{ id:'c3-6', req:1, ch:3, name:'控制转移与程序结构指令', aliases:['JMP','LOOP','CALL','RET','INT n'], en:'control transfer',
  def:'无条件 JMP；条件转移 Jcc 只支持段内短转移（-128～+127）；LOOP 用 CX 计数（先减后判，CX=0 退出）；CALL/RET 子程序；INT n/IRET 中断。无符号数比较用 JA/JB/CF，带符号用 JG/JL/SF⊕OF。',
  steps:[
    'LOOP NEXT：CX←CX−1，CX≠0 转 NEXT；等价 DEC CX + JNZ。',
    'LOOPE/LOOPZ：CX≠0 且 ZF=1 才转；LOOPNE：CX≠0 且 ZF=0。',
    '分支比较：CMP 后按数据类型选指令——无符号：JA(>)/JAE/JB(<)/JBE；带符号：JG/JGE/JL/JLE；相等/不等 JZ/JNZ 通用。',
    'N 分支结构至少用 N−1 条条件转移 + 1 条 JMP（N−1 条 JMP 出口说法：填空答 N−1 条 JMP 或「至少 N−1」按教材）。'
  ],
  points:[
    '段内转移只改 IP；段间转移改 CS:IP；条件转移全部段内短转移（位移量 -128~+127）。',
    'JMP 类型表（课件表 3.10）：段内短 SHORT/近 NEAR PTR/段内间接 JMP BX、JMP WORD PTR 5[BX]；段间直接 FAR PTR/段间间接 JMP DWORD PTR [DI]（低字→IP、高字→CS）。',
    '短转移位移量：DISP=目的地址偏移量−IP 当前值（IP 已指向下一条指令）。',
    'CALL 内部动作：SP−2、返回地址（CALL 下一条指令地址）入栈、转到子程序；段间 CALL 先压 CS 再压 IP；RET n 弹出后再 SP+=n；IRET 弹出 IP、CS、FLAGS。',
    '循环四条：LOOP（CX−1≠0 转）、LOOPE/LOOPZ（CX≠0 且 ZF=1）、LOOPNE/LOOPNZ（CX≠0 且 ZF=0）、JCXZ（CX=0 转，先判后执行）。',
    '条件转移三类（课件）：简单条件 10 条（JC/JNC/JZ/JNZ/JS/JNS/JO/JNO/JP/JNP）；无符号 4 条 JA/JAE/JB/JBE（Above/Below）；带符号 4 条 JG/JGE/JL/JLE（Great/Less）。',
    '处理机控制指令（课件第 3 章）：CLC/STC/CMC 清/置/取反 CF；CLD/STD、CLI/STI；HLT 暂停（INTR/NMI/RESET 可退出）；NOP 空操作占 3 个时钟周期；WAIT/LOCK/ESC 外部同步。',
    'N 分支结构至少用 N−1 条条件转移 + 1 条 JMP（N−1 条 JMP 出口说法：填空答 N−1 条 JMP 或「至少 N−1」按教材）。'
  ],
  pitfalls:[
    '无符号/带符号条件指令混用（JG 用于无符号比较）。',
    'LOOP 先判后减（错：先减后判）。',
    '条件转移当远转移用（只能是短转移）。'
  ],
  src:[{doc:'考试大纲',page:'3-2 ※'},{doc:'课件第3章',page:'控制转移'}] },

{ id:'c3-7', req:1, ch:3, name:'标志寄存器 FLAGS 九个标志位', aliases:['CF','ZF','SF','OF','PF','AF','DF','IF','TF'], en:'flags register',
  def:'6 个状态标志（CF 进位、ZF 零、SF 符号、OF 溢出、PF 奇偶、AF 辅助进位）记录运算结果特征；3 个控制标志（DF 方向、IF 中断允许、TF 单步）可由指令设置。控制标志位是 TF、IF、DF。',
  points:[
    'CF：最高位进/借位（无符号溢出，只有无符号运算才有意义）；OF：带符号溢出（双高位进位异或，只有带符号运算才有意义）；AF：低 4 位进/借位（只有 BCD 运算才有意义）；PF：低 8 位中 1 的个数为偶 → PF=1。',
    'DF：CLD=0（串增量）、STD=1（减量）；IF：STI=1 允许 INTR、CLI=0 关中断（不影响 NMI）；TF=1 单步调试。',
    '课件标志例题：69H+32H（105+50）→ 10011011B：CF=0、PF=0、AF=0、ZF=0、SF=1、OF=1（正+正得负溢出）；CEH+FBH（-50-5）→ C9H=-55：CF=1、OF=0（带符号结果正确、无符号超范围）。',
    '16 位例：5394H+(-777FH)补=8891H → 和=DC15H：CF=0、SF=1、OF=0。',
    '影响标志的指令族：算术全影响（乘除只定 CF/OF 或无定义）；逻辑运算清 CF/OF、按结果置 SF/ZF/PF；INC/DEC 不影响 CF；MOV/LEA/PUSH 不影响；条件转移本身不改标志。',
    '指令 MOV AX,1234H 后标志不变——考判断。'
  ],
  pitfalls:[
    'PF 按 16 位全结果数 1（错，只看低 8 位）。',
    'IF=0 就「屏蔽所有中断」（NMI 不受 IF 控制）。',
    '控制标志与状态标志混答。'
  ],
  src:[{doc:'考试大纲',page:'3-1/3-2'},{doc:'课件第2/3章',page:'标志位'}] },

{ id:'c3-8', req:1, ch:3, name:'指令合法性判断套路', aliases:['合法','非法','判断指令'], en:'instruction legality',
  def:'2024—2026 连考 10～20 分成组判断。非法的六大类：双内存操作数、立即数进段寄存器、段寄存器互传、CS 作目的、IP/CS 直接赋值、类型不明（BYTE PTR 缺失）与端口方向/寄存器错误。',
  steps:[
    '逐条四问：①操作数类型尺寸匹配吗？②有没有两个内存数？③段寄存器规则破了吗？④专用寄存器（IP/CS）被写了吗？',
    'I/O 专项：IN/OUT 目的/源只能是 AL 或 AX；直接寻址端口 ≤FFH；OUT CX,AL 非法（须 DX）。',
    '堆栈专项：PUSH AL（字节）非法；PUSH CS 合法；POP CS 非法。',
    '寻址组合专项：[BX+BP]、[SI+DI]、[AX] 非法；MOV AX,[BX+SI+6] 合法。'
  ],
  points:[
    '高频非法例：MOV AX,DL（位宽不等）、MOV 3000H,AL（立即数作目的）、MOV DS,0500H、MOV [AX],[1500H]、MOV IP,0FFFFH、MOV [BX][SI],IP、XCHG AX,0500H、IN BL,55H、OUT AL,0FEH、MOV CS,0200H、MOV [BX],[BX]。',
    '高频合法例：MOV AL,ES:[BP]、MOV CS:[DI],AL（段超越目的）、PUSH CS、MOV AX,[BX+SI+6]、MOV AL,OFFSET TABLE、MOV [1200H],23H（有 PTR 或默认不定——2026 答案判√ 时按常量可确定类型处理，注意个别争议题按卷面答案记）。',
    '课件立场（第 3 章）：MOV B,0 合法（B 为已定义变量，类型可判断）；MOV [BX],1 非法（类型不明，须 BYTE PTR）；INC [SI] 非法（须 WORD PTR/BYTE PTR）。',
    '2025 判断 20 条：MOV SP,DL(×)、POP CS(×)、MOV [BP][SI],[DI](×)、MOV ES,1000H(×)、PUSH CS(√)、OUT CX,AL(×)、MOV CL,3300H(×) 等。'
  ],
  pitfalls:[
    '把 MOV CS:[DI],AL 判非法——段超越前缀写目的操作数是合法的。',
    '忘记 MOV AX,DL 属于「尺寸不匹配」而非寻址问题。',
    '对 [1200H],23H 这类类型不明题：教材严格判错（需 BYTE PTR），个别答案册判对——以卷面答案为准并记入争议。'
  ],
  src:[{doc:'考试大纲',page:'3-2 ※'},{doc:'2024/2025/2026 真题',page:'判断板块'}] },

/* ================= 第4章 汇编语言程序设计 ================= */
{ id:'c4-1', req:2, ch:4, name:'程序完整框架与段定义', aliases:['SEGMENT','ASSUME','程序框架','返回DOS'], en:'program skeleton',
  def:'完整源程序 = 数据段/堆栈段/代码段定义 + ASSUME 说明段寄存器用途 + 初始化 DS + 程序体 + 返回 DOS（INT 21H 的 4CH 功能或 RET 到 PSP）。SEGMENT…ENDS 定义段，END START 结束源程序并指明入口。',
  steps:[
    '模板：DATA SEGMENT …DATA ENDS / STACK SEGMENT DB 100 DUP(?) STACK ENDS / CODE SEGMENT / ASSUME CS:CODE,DS:DATA,SS:STACK / START: MOV AX,DATA → MOV DS,AX / 程序体 / MOV AH,4CH → INT 21H / CODE ENDS / END START。',
    'ASSUME 只做「段分配」说明，不装填段址；DS/ES 须用 MOV AX,段名 + MOV DS,AX 初始化（CS 由系统自动装）。',
    '编程题按框架给分：缺初始化 DS、缺返回 DOS、缺 END 均扣分。'
  ],
  points:[
    '段分配伪指令：ASSUME；源代码结束：END；过程定义 PROC…ENDP。',
    '段定义完整格式（课件第 4 章）：段名 SEGMENT [定位类型][组合类型][\u2019类别\u2019]；定位类型 PAGE/PARA/WORD/BYTE；组合类型 NONE(缺省)/PUBLIC/COMMON/AT/STACK/MEMORY；堆栈段的组合类型必须写 STACK 且不可省略。',
    'STACK 段模板：STACK SEGMENT PARA STACK \u2019STACK\u2019 / STAPN DB 100 DUP(?) / TOP EQU LENGTH STAPN / STACK ENDS。',
    'ORG 伪指令指定下一语句的起始偏移（ORG 1200H → A1 偏移 1200H）；EVEN 将下一变量对准到偶地址。',
    '数据段基值存 DS、扩展段 ES、堆栈段 SS、代码段 CS。'
  ],
  pitfalls:[
    '把 ASSUME 当成装填段址（B 选项类错误）。',
    '漏 END START 或写成 END（不知入口）。',
    '数据段初始化写成 MOV DS,DATA（立即数不能进段寄存器）。'
  ],
  src:[{doc:'考试大纲',page:'4-1 ※※'},{doc:'课件第4章',page:'程序框架'}] },

{ id:'c4-2', req:1, ch:4, name:'数据定义伪指令与变量属性', aliases:['DB','DW','DD','DUP','EQU','$'], en:'data definition pseudo-ops',
  def:'DB 定义字节、DW 字、DD 双字、DQ 8字节、DT 10字节；DUP 重复定义（可嵌套）；EQU 赋常量名；$ 表示当前位置偏移，「$−变量」求数据个数。变量三属性：段值、偏移地址、类型（变量 BYTE/WORD/DWORD，标号 NEAR/FAR）。',
  steps:[
    '算偏移：逐项累加字节数。DB 1 字节、DW 2、DD 4、\u2019ABCD\u2019 按字符数、DUP(n) 按 n×单元。',
    '例：A DB \u2019$\u2019,10H（2字节）；B DB \u2019COMPUTER\u2019（8字节）；C DW 1234H,0FFH（4字节）→ B 偏移=0002H，C=000AH。',
    'ORG 改偏移：ORG 1200H 后定义的 A1 DB 12H,34H 偏移即 1200H；ORG 2000H 后 A2 DW 0607H,2830H 偏移 2000H。',
    'COUNT EQU $-LIST：LIST 结束地址−起址=元素个数。LIST DB 38,23,6,9,25 → COUNT=5；COUNT EQU $-BUF 求字符串长度。',
    '字存放：低字节低地址。DW 1234H → 内存 [12]=34H,[13]=12H。'
  ],
  points:[
    'BUFFER DB 100 DUP(?)：100 个字节。',
    '嵌套 DUP：THREE DB 4 DUP(1,2 DUP(20H)) 占 4×3=12 字节。',
    'NUM DB \u2019123456\u2019 占 6 字节（字符串按字符）。',
    'DAT DW 12H,34H → DAT+1 单元是 12H 的高字节=00H；DAT+2=34H 低字节=34H。',
    '指令语句有对应机器码由 CPU 执行；伪指令语句无机器码、仅在汇编过程中完成特定功能——两者区别考选择。'
  ],
  pitfalls:[
    'DW 字符串最多两个字符（\u2019AB\u2019 合法，\u2019ABCD\u2019 用 DW 非法）。',
    '$−变量答成变量长度单位「字」。',
    '高/低字节顺序写反。'
  ],
  src:[{doc:'考试大纲',page:'4-3 ※'},{doc:'课件第4章',page:'伪指令'}] },

{ id:'c4-3', req:1, ch:4, name:'表达式操作符', aliases:['OFFSET','SEG','TYPE','SIZE','HIGH','LOW','PTR'], en:'MASM operators',
  def:'SEG 取段基址、OFFSET 取偏移、TYPE 取类型字节数（DB=1/DW=2/DD=4/DQ=8/DT=10；标号 NEAR=-1(FFH)/FAR=-2(FEH)）、LENGTH 按 DUP 首参返回单元数（非 DUP 定义返回 1）、SIZE=LENGTH×TYPE、HIGH/LOW 取 16 位常量的高/低字节、PTR 临时指定类型。',
  points:[
    'CNT EQU 1223H → LOW CNT=23H；HIGH CNT=12H。',
    'BUFFER DB 100 DUP(?) → LENGTH=100，TYPE=1，SIZE=100；DW 版 SIZE=200。',
    'LENGTH 对非 DUP 变量返回 1：M2 DW 1,2,3 → LENGTH M2=1、SIZE M2=2（=1×TYPE 2）。',
    'TYPE 用于标号：TYPE L1（NEAR 标号）=0FFH；TYPE FAR 标号=0FEH。',
    '算术运算符含 /（商）与 MOD（余数）：DA EQU 28 → DA/5=5、DA MOD 5=3；SHL/SHR 在表达式中为汇编期移位。',
    '关系运算符 EQ/NE/LT/LE/GT/GE：结果为真=全 1、假=全 0（MOV AX,10H GT 16 → 0000H；ADD BL,6 EQ 0110B → FFH）。',
    '逻辑运算符 AND/OR/XOR/NOT 在汇编时完成（与 CPU 指令同名不同时）——2017 原题：OR AX,1234H OR 0FFH 中第一个 OR 由 CPU 程序运行时处理、第二个 OR 由汇编程序处理。',
    'BYTE PTR / WORD PTR 用于类型不明的内存操作数：MOV BYTE PTR[BX],23H。'
  ],
  pitfalls:[
    'SIZE 与 LENGTH 混淆（SIZE=单元字节数×个数）。',
    'OFFSET 用在运行期（错，汇编期确定）。',
    '逻辑运算符与指令执行时机答混。'
  ],
  src:[{doc:'考试大纲',page:'4-2 ※'},{doc:'课件第4章',page:'表达式'}] },

{ id:'c4-4', req:1, ch:4, name:'子程序（过程）定义与参数传递', aliases:['PROC','NEAR','FAR','BP传参'], en:'procedure',
  def:'PROC…ENDP 定义过程，属性 NEAR（段内，RET 弹 IP）或 FAR（段间，RET 弹 IP、CS）。参数可经寄存器、内存或堆栈传递；用 BP 访问栈中参数：CALL 后 [BP+4]（NEAR）或 [BP+6]（FAR）为第一个参数。',
  steps:[
    '栈框架：PUSH BP → MOV BP,SP → 此后 [BP+4]=参数1（NEAR CALL 返回地址占 2 字节；FAR 占 4 字节则 [BP+6]）。',
    '保护现场：用到的寄存器先 PUSH，出口前 POP（逆序）。',
    'RET n：返回后 SP 再加 n（清栈平衡）。'
  ],
  points:[
    '2026 程序题考堆栈概念与画堆栈段图；2010/2012 考 [BP+6] 取参。',
    '远返回 RET 先弹 IP 再弹 CS；IRET 再多弹 FLAGS。',
    '过程属性要与 CALL 匹配：CALL FAR PTR STRLEN ↔ PROC FAR。',
    '伪指令定义过程（课件第 4 章）：过程名 PROC NEAR 或 FAR / … / RET / 过程名 ENDP——ENDP 前必须放 RET。'
  ],
  pitfalls:[
    'NEAR/FAR 返回字节数搞错导致 [BP+x] 错位。',
    '子程序忘保护现场。',
    'RET 与 IRET 混用（中断服务程序必须 IRET）。'
  ],
  src:[{doc:'考试大纲',page:'4-5 ※'},{doc:'课件第4章',page:'子程序'}] },

{ id:'c4-5', req:0, ch:4, name:'DOS 功能调用 INT 21H', aliases:['02H显示','09H串显示','4CH返回'], en:'DOS int 21h',
  def:'常用功能：AH=01H 读字符进 AL（并回显）；02H 显示 DL 中字符；09H 显示 $ 结尾字符串（DS:DX）；0AH 接收字符串到缓冲区（DS:DX）；4CH（MOV AX,4C00H）返回 DOS。调用步骤：功能号→AH → 入参→指定寄存器 → INT 21H → 取出参。',
  points:[
    '显示 DL 低 4 位 ASCII 的套路：AND DL,0FH → CMP DL,9 → JBE → ADD DL,7（字母加 7）→ ADD DL,30H → MOV AH,02H → INT 21H。',
    '09H 要求字符串以 \u2019$\u2019(24H) 结尾；串中可加 CR(0DH)、LF(0AH) 控制换行。',
    '0AH 号缓冲区格式（课件第 4 章）：第 1 字节=最大字符数、第 2 字节=实际输入个数（系统填）、第 3 字节起=输入字符。',
    '返回 DOS 也可用 RET＋PSP 框架（PUSH DS,0 并 RET），教材两种都有。'
  ],
  pitfalls:[
    '忘了 0～9 与 \u2019A\u2019～\u2019F\u2019 的 ASCII 差 7（30H~39H 与 41H~46H）。',
    '09H 串尾写成 0DH。',
    '功能号放 AL（应 AH）。'
  ],
  src:[{doc:'考试大纲',page:'4-4'},{doc:'课件第4章',page:'DOS调用'}] },

{ id:'c4-6', req:1, ch:4, name:'典型程序模式（读程序与编程）', aliases:['最大最小','正负分离','代码转换','排序','求和'], en:'classic program patterns',
  def:'读程序/编程题的固定套路：找最大最小（首元素初始化→逐个 CMP→大则/小则替换→LOOP）、正负分离（TEST AL,80H）、字符串扫描（CMP \u2019$\u2019 终止）、进制转换（除 10 取余/加 30H）、求和统计（ADD+ADC 多字节）。',
  steps:[
    '读程序填空：先写数据段的内存布局（低地址在左）→ 再逐条模拟寄存器 → 最后归纳功能（一句话）。',
    '找最大：MOV AL,[BX] 取首 → CMP AL,[BX+1] → JAE/JB 分支 → 循环 N−1 次。',
    '十六进制→ASCII 模板（课件例 3）：MOV CH,4 → NEXT: MOV CL,4 / ROL BX,CL（高 4 位转到低 4 位）/ MOV AL,BL / AND AL,0FH / ADD AL,30H / CMP AL,3AH / JL STORE / ADD AL,7（≥0AH 补 7 变字母）→ 存 BUF 并显示 → DEC CH / JNZ NEXT。',
    '字符分类统计模板（课件例 2）：CMP AH,30H/39H 判数字（JL 非数字 / JG 转字母判断）→ CMP 41H/5AH 判大写字母 → 其余为其它字符；COUNT EQU $-BUF 求串长。',
    '数据段填表题（2025/2019/2018）：按 DB/DW/DD 与 $ 位置逐字节写十六进制，注意字符串 ASCII（\u2019$\u2019=24H）与负数补码（-3→FDH）。',
    'SHL+LOOP 写数组：AL 从 1 起 SHL 翻倍写 9 个单元 → 1,2,4,8,16,32,64,128,0（2025/2024/2026 同型题）。'
  ],
  points:[
    '功能描述用一句话：「将 1,2,4,…,128 依次存入 1000H 开始的 9 个单元」。',
    '多字节加法：低字节对齐 + ADC 传递进位。',
    '三种基本程序结构（课件第 4 章）：顺序、分支（CMP+条件转移）、循环（CX 计数+LOOP/DEC+JNZ）。',
    '平方表查表模板（课件例 1）：TABLE DB 0,1,4,9,…,81 → 读键 AND AL,0FH → MOV BX,OFFSET TABLE / ADD BX,AX / MOV AL,[BX]。',
    '串传送题必写 CLD、装 DS/SI、ES/DI、CX。'
  ],
  pitfalls:[
    '模拟 LOOP 时 CX 初值与减 1 时机搞错。',
    '内存图从高地址开始写（应从低地址开始）。',
    'SHL 最后一次 128→0（8 位溢出）漏判。'
  ],
  src:[{doc:'考试大纲',page:'4-5 ※'},{doc:'真题 2010-2026',page:'读程序板块'}] }
];
