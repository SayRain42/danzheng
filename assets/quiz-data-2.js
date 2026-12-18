/* 单证通关 · 题库（第 6—10 章） */
window.QUIZ_QUESTIONS = (window.QUIZ_QUESTIONS || []).concat([
  // ================= 第 6 章 =================
  {
    id: "q601", ch: 6, type: "single", source: "2022真题改编", difficulty: "基础",
    stem: "海运提单的三个基本当事人通常是？",
    options: ["托运人、承运人、收货人", "开证申请人、受益人、通知行", "保险人、被保险人、受益人", "出口商、海关、银行"],
    answer: ["A"],
    explain: "海运提单的基本当事人是托运人（Shipper）、承运人（Carrier）和收货人（Consignee）。通知人（Notify Party）是到货通知对象，不是基本当事人。"
  },
  {
    id: "q602", ch: 6, type: "single", source: "原创", difficulty: "基础",
    stem: "“B/L”是下列哪种单据的英文缩写？",
    options: ["Bill of Lading（海运提单）", "Bill of Exchange（汇票）", "Bank Guarantee（银行保函）", "Packing List（装箱单）"],
    answer: ["A"],
    explain: "B/L = Bill of Lading，海运提单。汇票的缩写是 B/E 或 Draft；银行保函是 L/G 或 BG。"
  },
  {
    id: "q603", ch: 6, type: "judge", source: "2022真题改编", difficulty: "基础",
    stem: "指示提单可以通过背书转让，具有物权凭证功能。",
    options: ["正确", "错误"],
    answer: ["A"],
    explain: "正确。指示提单（To Order / To Order of ...）经托运人背书后可以转让，持有人可凭以提货，具有物权凭证功能。"
  },
  {
    id: "q604", ch: 6, type: "single", source: "原创", difficulty: "进阶",
    stem: "提单收货人栏填写“ABC Trading Co., Ltd.”，这种提单通常属于什么提单？",
    options: ["记名提单，一般不能背书转让", "不记名提单，谁持有谁提货", "指示提单，凭背书转让", "舱面提单"],
    answer: ["A"],
    explain: "收货人栏直接填写具体公司名称的是记名提单（Straight B/L），通常只能由记名收货人提货，不能通过背书自由转让。"
  },
  {
    id: "q605", ch: 6, type: "multi", source: "原创", difficulty: "基础",
    stem: "按货物是否已经装船划分，提单可分为下列哪些？",
    options: ["已装船提单", "备运提单", "清洁提单", "不清洁提单"],
    answer: ["A", "B"],
    explain: "按货物是否已装船，分为已装船提单（Shipped B/L）和备运提单（Received for Shipment B/L）。清洁/不清洁提单是按有无不良批注划分。"
  },
  {
    id: "q606", ch: 6, type: "single", source: "原创", difficulty: "基础",
    stem: "信用证要求提交“Ocean Bill of Lading”，受益人却提交了货代收据（FCR），银行通常会怎么处理？",
    options: ["视为相符交单", "构成单据种类不符，可能拒付", "自动把 FCR 换成提单", "只要货物已装船就付款"],
    answer: ["B"],
    explain: "信用证明确要求海运提单，提交货代收据（Forwarder's Certificate of Receipt）属于单据种类不符，银行可拒付。货代收据一般也不是物权凭证。"
  },
  {
    id: "q607", ch: 6, type: "judge", source: "原创", difficulty: "进阶",
    stem: "根据 UCP600，银行一律不接受租船合约提单，即使信用证明确允许也不行。",
    options: ["正确", "错误"],
    answer: ["B"],
    explain: "错误。UCP600 第22条规定，银行接受租船合约提单，如果信用证要求或允许提交此类单据，并且单据符合该条要求。"
  },
  {
    id: "q608", ch: 6, type: "single", source: "原创", difficulty: "基础",
    stem: "提单上批注“Clean on Board”表示什么？",
    options: ["货物表面状况良好且已装船", "货物已经投保", "运费已经预付", "货物在目的港清关"],
    answer: ["A"],
    explain: "Clean 表示货物表面状况良好，承运人未加不良批注；On Board 表示货物已装上船。信用证通常要求清洁已装船提单。"
  },
  {
    id: "q609", ch: 6, type: "multi", source: "原创", difficulty: "基础",
    stem: "出口商向承运人订舱时，通常需要提供下列哪些信息？",
    options: ["托运人、收货人、通知人", "装运港、目的港", "货物名称、件数、毛重、体积", "预计装运日期"],
    answer: ["A", "B", "C", "D"],
    explain: "订舱委托书通常包括收发货人、通知人、装卸港、货物描述、件数、毛重、体积、装运期、运费支付方式等，以便承运人配舱和缮制提单。"
  },
  {
    id: "q610", ch: 6, type: "single", source: "原创", difficulty: "基础",
    stem: "海运提单中的“Notify Party”通常是指？",
    options: ["到货通知人，通常为进口商或其代理", "船舶所有人", "出口商的开户行", "海关"],
    answer: ["A"],
    explain: "Notify Party 是货物到达目的港后承运人发出到货通知的对象，通常填写进口商或其代理，并显示地址、电话等。"
  },
  {
    id: "q611", ch: 6, type: "single", source: "原创", difficulty: "基础",
    stem: "缮制提单时，装货港和卸货港应按照什么填写？",
    options: ["出口商随意选择", "信用证规定；若信用证与合同不一致，应先改证", "承运人临时决定", "一律填上海和纽约"],
    answer: ["B"],
    explain: "提单的装货港、卸货港应符合信用证规定。若信用证与合同不一致，应要求买方改证，避免按合同制单导致不符或按证履约导致违约。"
  },
  {
    id: "q612", ch: 6, type: "judge", source: "原创", difficulty: "基础",
    stem: "海运提单的签发日期不得晚于信用证规定的最迟装运期。",
    options: ["正确", "错误"],
    answer: ["A"],
    explain: "正确。已装船提单的装运日期通常以提单签发日期或装船批注日期为准，不得晚于信用证规定的最迟装运期，否则构成迟装运不符点。"
  },
  {
    id: "q613", ch: 6, type: "single", source: "2022真题改编", difficulty: "基础",
    stem: "航空运输中，由承运人签发的航空运单英文是？",
    options: ["Air Waybill", "Ocean Bill of Lading", "Railway Bill", "Sea Waybill"],
    answer: ["A"],
    explain: "航空运单英文为 Air Waybill（AWB），是航空公司或其代理签发的货物收据和运输合同证明。"
  },
  {
    id: "q614", ch: 6, type: "judge", source: "原创", difficulty: "基础",
    stem: "航空运单和海运提单一样，是物权凭证，可以通过背书转让。",
    options: ["正确", "错误"],
    answer: ["B"],
    explain: "错误。航空运单（AWB）是货物收据和运输合同证明，但不是物权凭证，不能背书转让；收货人凭到货通知和身份证明提货。"
  },
  {
    id: "q615", ch: 6, type: "multi", source: "2022真题改编", difficulty: "基础",
    stem: "海运提单的主要作用包括下列哪些？",
    options: ["承运人收到货物的收据", "运输合同的证明", "物权凭证（指示提单等可转让）", "处理货损货差、索赔的依据"],
    answer: ["A", "B", "C", "D"],
    explain: "海运提单是收据、运输合同证明和物权凭证，也是索赔、结算和通关的重要单据。"
  },
  {
    id: "q616", ch: 6, type: "single", source: "2022真题改编", difficulty: "基础",
    stem: "信用证规定“Freight Collect”，提单的运费栏应如何显示？",
    options: ["运费预付", "运费到付", "运费已免", "不显示任何运费信息"],
    answer: ["B"],
    explain: "Freight Collect 意为运费到付，提单运费栏应显示 Freight Collect（或运费到付）。Freight Prepaid 是运费预付。"
  },
  {
    id: "q617", ch: 6, type: "single", source: "2022真题改编", difficulty: "基础",
    stem: "信用证规定“Freight Prepaid”，提单的运费栏应如何显示？",
    options: ["运费到付", "运费预付", "运费由收货人付", "空白即可"],
    answer: ["B"],
    explain: "Freight Prepaid 意为运费预付，提单运费栏应显示 Freight Prepaid（或运费预付），与信用证规定一致。"
  },
  {
    id: "q618", ch: 6, type: "judge", source: "原创", difficulty: "进阶",
    stem: "根据 UCP600，信用证未规定正本提单份数时，银行可接受提交全套正本提单（或表明为唯一正本）的提单。",
    options: ["正确", "错误"],
    answer: ["A"],
    explain: "正确。UCP600 第20条(a)(iv)：提单必须看起来是唯一正本，或如果签发多于一份正本，则提交全套正本。"
  },
  {
    id: "q619", ch: 6, type: "single", source: "原创", difficulty: "基础",
    stem: "提单中的“Port of Discharge”是指？",
    options: ["装货港", "卸货港（目的港）", "承运人所在地", "开证行所在地"],
    answer: ["B"],
    explain: "Port of Discharge 是卸货港/目的港；Port of Loading 是装货港。缮制提单时要按信用证规定填写。"
  },
  {
    id: "q620", ch: 6, type: "multi", source: "原创", difficulty: "基础",
    stem: "出口商选择货代时，通常应考虑下列哪些因素？",
    options: ["资质和信誉", "航线覆盖和船期稳定性", "运价及费用透明度", "缮制提单、处理单据的能力"],
    answer: ["A", "B", "C", "D"],
    explain: "货代服务质量直接影响船期、运费和提单准确性。选择货代要综合考察资质、航线、船期、运价、单证能力及售后服务。"
  },

  // ================= 第 7 章 =================
  {
    id: "q701", ch: 7, type: "single", source: "原创", difficulty: "基础",
    stem: "出口货物运输保险中，保险公司签发的正式保险单据英文是？",
    options: ["Insurance Policy", "Bill of Lading", "Packing List", "Certificate of Origin"],
    answer: ["A"],
    explain: "Insurance Policy 是保险单，是保险人签发的正式保险单据；Insurance Certificate 是保险凭证。"
  },
  {
    id: "q702", ch: 7, type: "single", source: "原创", difficulty: "进阶",
    stem: "按照 Incoterms 2020，CIF 术语下卖方投保时，最低应投保哪一险别？",
    options: ["Institute Cargo Clauses (A)", "Institute Cargo Clauses (B)", "Institute Cargo Clauses (C)", "一切险"],
    answer: ["C"],
    explain: "Incoterms 2020 的 CIF 规则要求卖方投保最低承保范围为协会货物条款（C）或类似条款，保险金额至少为合同价款的 110%。"
  },
  {
    id: "q703", ch: 7, type: "judge", source: "原创", difficulty: "基础",
    stem: "按照 Incoterms 2020，CIF 术语下卖方投保金额最低应为合同价款的 110%。",
    options: ["正确", "错误"],
    answer: ["A"],
    explain: "正确。CIF 下卖方应自付费用取得货物保险，保险金额至少为合同价款的 110%，并采用合同货币。"
  },
  {
    id: "q704", ch: 7, type: "single", source: "原创", difficulty: "基础",
    stem: "信用证项下，保险单的“被保险人（Insured）”通常填写谁？",
    options: ["出口商/受益人（再背书转让给进口商）", "承运人", "通知行", "海关"],
    answer: ["A"],
    explain: "出口货物运输保险单的被保险人通常填出口商/信用证受益人，然后通过背书将保险权益转让给进口商。若信用证对抬头有特别规定，应按信用证填写。"
  },
  {
    id: "q705", ch: 7, type: "multi", source: "原创", difficulty: "基础",
    stem: "保险单通常包含下列哪些内容？",
    options: ["保险人名称", "被保险人名称", "保险金额和承保险别", "运输工具、开航日期、起讫地点"],
    answer: ["A", "B", "C", "D"],
    explain: "保险单一般包括保险人、被保险人、保险金额、承保险别、保险货物描述、运输工具、开航日期、运输路线、保险责任起讫等。"
  },
  {
    id: "q706", ch: 7, type: "single", source: "原创", difficulty: "进阶",
    stem: "根据 UCP600，信用证项下保险单的日期一般不得晚于什么日期？",
    options: ["发票日期", "货物装运日期", "信用证开证日期", "合同签订日期"],
    answer: ["B"],
    explain: "UCP600 第28条(e)：保险单据日期不得晚于装运日期。除非保险单据表明保险责任最迟于装运日期起生效，否则银行不接受迟于装运日期的保险单。"
  },
  {
    id: "q707", ch: 7, type: "judge", source: "原创", difficulty: "基础",
    stem: "信用证规定最低投保金额为发票金额的 110%，受益人提交的保险单金额为发票金额的 100%，只要保险费便宜就符合要求。",
    options: ["正确", "错误"],
    answer: ["B"],
    explain: "错误。保险金额低于信用证规定的最低金额构成不符点，银行可拒付。投保金额必须符合信用证要求。"
  },
  {
    id: "q708", ch: 7, type: "single", source: "原创", difficulty: "基础",
    stem: "信用证要求“Insurance Policy for 110% of invoice value against All Risks”，受益人提交保险单金额为发票金额的 110%、险别为一切险。该保险单通常如何？",
    options: ["符合信用证要求", "金额不符", "险别不符", "份数不符"],
    answer: ["A"],
    explain: "保险金额为发票金额的110%，险别为一切险，与信用证要求一致。All Risks 通常译为一切险。"
  },
  {
    id: "q709", ch: 7, type: "multi", source: "原创", difficulty: "基础",
    stem: "中国海洋货物运输保险条款中，下列哪些属于常见的基本险或附加险？",
    options: ["平安险（F.P.A.）", "水渍险（W.P.A.）", "一切险（All Risks）", "战争险、罢工险等附加险"],
    answer: ["A", "B", "C", "D"],
    explain: "基本险包括平安险、水渍险、一切险；附加险包括战争险、罢工险、偷窃提货不着险、淡水雨淋险等。附加险一般不能单独投保，需在基本险基础上加保。"
  },
  {
    id: "q710", ch: 7, type: "judge", source: "原创", difficulty: "基础",
    stem: "出口货物保险单可以通过背书转让，使受让人享有保险权益。",
    options: ["正确", "错误"],
    answer: ["A"],
    explain: "正确。保险单经被保险人背书后可以随货物所有权或风险转移而转让，受让人在保险责任范围内享有保险权益。"
  },
  {
    id: "q711", ch: 7, type: "single", source: "原创", difficulty: "基础",
    stem: "CIF 条件下，保险金额通常按什么计算？",
    options: ["发票金额的 100%", "发票金额的 110%", "货物毛重的 10%", "运费金额的 120%"],
    answer: ["B"],
    explain: "按 CIF 习惯做法和 Incoterms 2020 最低要求，保险金额一般为 CIF 价（或发票金额）的 110%，即发票金额加成10%。"
  },
  {
    id: "q712", ch: 7, type: "judge", source: "原创", difficulty: "基础",
    stem: "FOB 术语下，卖方没有义务办理货物运输保险，但可以接受买方委托代为办理。",
    options: ["正确", "错误"],
    answer: ["A"],
    explain: "正确。FOB 下买方负责运输和保险，卖方没有投保义务；但卖方可以应买方请求，在买方承担风险和费用的情况下协助办理保险。"
  },

  // ================= 第 8 章 =================
  {
    id: "q801", ch: 8, type: "single", source: "2022真题改编", difficulty: "基础",
    stem: "证明出口货物原产于中国的一般原产地证书，其英文名称是？",
    options: ["Certificate of Origin", "Packing List", "Insurance Policy", "Bill of Exchange"],
    answer: ["A"],
    explain: "一般原产地证书的英文是 Certificate of Origin（C/O），用于证明货物原产国/地区，是进口国通关、征税和贸易统计的重要依据。"
  },
  {
    id: "q802", ch: 8, type: "judge", source: "原创", difficulty: "基础",
    stem: "原产地证书是证明货物原产于某一国家或地区的文件，是进口国确定关税待遇和贸易统计的重要依据。",
    options: ["正确", "错误"],
    answer: ["A"],
    explain: "正确。原产地证用于证明货物的原产资格，便于进口国海关确定适用关税税率、实施贸易统计和配额管理等。"
  },
  {
    id: "q803", ch: 8, type: "single", source: "2022真题改编", difficulty: "基础",
    stem: "普惠制原产地证书的格式通常称为？",
    options: ["FORM A", "FORM E", "FORM B", "FORM C"],
    answer: ["A"],
    explain: "普惠制原产地证书通常使用格式 A（FORM A），英文为 Generalized System of Preferences Certificate of Origin。FORM E 是中国—东盟自贸协定原产地证书。"
  },
  {
    id: "q804", ch: 8, type: "single", source: "原创", difficulty: "基础",
    stem: "《区域全面经济伙伴关系协定》项下的原产地证书通常简称为什么？",
    options: ["RCEP 原产地证书", "FORM A", "FORM E", "GSP 证书"],
    answer: ["A"],
    explain: "RCEP 原产地证书是 RCEP 项下证明货物原产资格并享受协定税率的凭证。FORM E 是中国—东盟自贸区原产地证书，FORM A 是普惠制证书。"
  },
  {
    id: "q805", ch: 8, type: "multi", source: "原创", difficulty: "基础",
    stem: "原产地证书的常见作用包括下列哪些？",
    options: ["确定进口关税待遇", "贸易统计", "进口国海关清关", "证明货物的原产资格"],
    answer: ["A", "B", "C", "D"],
    explain: "原产地证是享受优惠关税、实施贸易统计、进口通关和证明原产资格的重要单据，也是反倾销、配额管理等贸易措施的参考。"
  },
  {
    id: "q806", ch: 8, type: "single", source: "原创", difficulty: "基础",
    stem: "在我国，一般原产地证通常可以由下列哪个机构签发？",
    options: ["出口商自行签发即可", "海关（或中国国际贸易促进委员会）", "承运人", "保险公司"],
    answer: ["B"],
    explain: "我国一般原产地证可由海关（原出入境检验检疫机构）或中国国际贸易促进委员会（贸促会）签发。具体以当地规定和证书类型为准。"
  },
  {
    id: "q807", ch: 8, type: "judge", source: "原创", difficulty: "基础",
    stem: "原产地证书上的发票号码、发票日期通常应与商业发票保持一致。",
    options: ["正确", "错误"],
    answer: ["A"],
    explain: "正确。原产地证上的发票号码、发票日期、货物描述、数量、金额等应与商业发票一致，做到单单相符。"
  },
  {
    id: "q808", ch: 8, type: "single", source: "原创", difficulty: "基础",
    stem: "出口商品检验检疫的主要目的不包括下列哪项？",
    options: ["保障出口商品质量安全", "符合进口国技术法规和要求", "维护对外贸易秩序", "替出口商决定出口价格"],
    answer: ["D"],
    explain: "检验检疫的目的是保障质量安全、符合进口国要求、维护贸易秩序和消费者权益等，并不替企业决定出口价格。"
  },
  {
    id: "q809", ch: 8, type: "multi", source: "原创", difficulty: "基础",
    stem: "出口货物报检时通常需要提供下列哪些材料？",
    options: ["报检单", "外贸合同", "商业发票", "装箱单"],
    answer: ["A", "B", "C", "D"],
    explain: "报检通常需提交报检单、合同、发票、装箱单、厂检单等，具体要求按商品和检验检疫类别而定。"
  },
  {
    id: "q810", ch: 8, type: "judge", source: "原创", difficulty: "基础",
    stem: "信用证要求提交检验证书时，受益人应按信用证规定的检验机构、检验项目和份数办理。",
    options: ["正确", "错误"],
    answer: ["A"],
    explain: "正确。检验证书是信用证要求的单据之一，必须由信用证指定的机构出具，内容、份数和措辞符合信用证要求，否则可能构成不符点。"
  },
  {
    id: "q811", ch: 8, type: "single", source: "原创", difficulty: "基础",
    stem: "信用证要求“Inspection Certificate issued by CIQ”，出口商应当向谁申请办理？",
    options: ["海关检验检疫部门", "承运人", "开证行", "保险公司"],
    answer: ["A"],
    explain: "CIQ 原指中国出入境检验检疫机构，现职能已并入海关。信用证要求由 CIQ 出具检验证书时，应向海关检验检疫部门申请。"
  },
  {
    id: "q812", ch: 8, type: "judge", source: "原创", difficulty: "基础",
    stem: "出口货物原产地证书上的原产地标准必须与货物实际生产情况相符，不能随意填报。",
    options: ["正确", "错误"],
    answer: ["A"],
    explain: "正确。原产地证书具有法律效力，虚假申报原产地可能构成违法，并导致进口国拒绝给予优惠关税或处罚。"
  },

  // ================= 第 9 章 =================
  {
    id: "q901", ch: 9, type: "single", source: "原创", difficulty: "基础",
    stem: "信用证要求提交“Beneficiary's Certificate”时，该证明通常由谁出具？",
    options: ["受益人（出口商）", "开证申请人（进口商）", "承运人", "保险公司"],
    answer: ["A"],
    explain: "Beneficiary's Certificate 是受益人证明，由信用证受益人（通常为出口商）出具，用来证明已按信用证要求办理了某项事宜，如已寄送副本单据、已发装船通知等。"
  },
  {
    id: "q902", ch: 9, type: "single", source: "原创", difficulty: "基础",
    stem: "装船通知（Shipping Advice）通常由谁发给谁？",
    options: ["卖方/出口商发给买方/进口商", "买方发给卖方", "承运人发给海关", "银行发给承运人"],
    answer: ["A"],
    explain: "装船通知通常由卖方/出口商在货物装运后发给买方/进口商，告知船名、航次、装运日期、货物数量、金额等，便于买方办理保险、安排提货等。"
  },
  {
    id: "q903", ch: 9, type: "judge", source: "原创", difficulty: "基础",
    stem: "在 CFR、FOB 等由买方办理保险的术语下，装船通知的重要作用之一是让买方及时办理进口货物运输保险。",
    options: ["正确", "错误"],
    answer: ["A"],
    explain: "正确。CFR、FOB 下风险在装运港转移，买方需要及时投保。卖方发出装船通知，买方才能了解船名、航次、装运日期等信息并办理保险。"
  },
  {
    id: "q904", ch: 9, type: "single", source: "原创", difficulty: "基础",
    stem: "信用证规定“Shipping Advice must be sent to the applicant within 2 days after shipment”，受益人应当怎么做？",
    options: ["装运后2天内向开证申请人发出装船通知，并提交符合信用证要求的通知副本", "等买方来问再发", "只口头通知货代", "不用发，因为提单已经证明装运"],
    answer: ["A"],
    explain: "信用证明确要求装船通知的发送时间、对象和提交单据时，受益人必须照办，并在交单时提交信用证要求的装船通知副本或电报、电传等证明。"
  },
  {
    id: "q905", ch: 9, type: "multi", source: "原创", difficulty: "基础",
    stem: "除发票、装箱单、提单、保险单、原产地证外，外贸业务中还常见下列哪些单据？",
    options: ["受益人证明", "装船通知", "寄单证明", "汇票"],
    answer: ["A", "B", "C", "D"],
    explain: "受益人证明、装船通知、寄单证明、汇票、检验证书、报关单等都属于外贸业务常见单据，具体需要哪些取决于合同、信用证和贸易术语。"
  },
  {
    id: "q906", ch: 9, type: "single", source: "2022真题改编", difficulty: "基础",
    stem: "国际贸易结算中使用的“汇票”，其英文名称是？",
    options: ["Bill of Exchange（Draft）", "Bill of Lading", "Promissory Note", "Letter of Credit"],
    answer: ["A"],
    explain: "汇票的英文是 Bill of Exchange，简称 Draft。Bill of Lading 是海运提单，Promissory Note 是本票，Letter of Credit 是信用证。"
  },
  {
    id: "q907", ch: 9, type: "judge", source: "原创", difficulty: "基础",
    stem: "信用证项下，汇票的出票人（Drawer）通常是受益人（出口商）。",
    options: ["正确", "错误"],
    answer: ["A"],
    explain: "正确。信用证项下通常由受益人出具汇票，出票人是受益人（出口商），受票人通常是开证行或指定付款行，收款人可以是受益人自己或议付行。"
  },
  {
    id: "q908", ch: 9, type: "single", source: "2022真题改编", difficulty: "基础",
    stem: "信用证项下，汇票的受票人（Drawee）通常是？",
    options: ["开证行或信用证指定的付款行", "出口商", "承运人", "通知行"],
    answer: ["A"],
    explain: "信用证项下汇票通常以开证行或信用证指定的付款行为受票人。受票人是汇票的付款人，不是出票人，也不是承运人。"
  },
  {
    id: "q909", ch: 9, type: "multi", source: "原创", difficulty: "基础",
    stem: "一张汇票通常应当具备下列哪些项目？",
    options: ["表明“汇票”的字样", "无条件支付的委托", "确定的金额、付款人名称、收款人名称", "出票人签章和出票日期"],
    answer: ["A", "B", "C", "D"],
    explain: "汇票是要式证券，通常需载明“汇票”字样、无条件支付委托、确定金额、付款人名称、收款人名称、出票日期和出票人签章等。"
  },
  {
    id: "q910", ch: 9, type: "judge", source: "原创", difficulty: "基础",
    stem: "信用证项下汇票的金额可以超过信用证金额，只要货物价值足够即可。",
    options: ["正确", "错误"],
    answer: ["B"],
    explain: "错误。信用证项下汇票金额一般不得超过信用证金额（除非信用证允许相应增减或另有规定）。超过信用证金额可能构成不符点。"
  },
  {
    id: "q911", ch: 9, type: "single", source: "原创", difficulty: "基础",
    stem: "装船通知或运输单据中的“ETA”通常表示什么？",
    options: ["预计到达时间", "实际装运时间", "信用证到期日", "预计开航时间"],
    answer: ["A"],
    explain: "ETA = Estimated Time of Arrival，预计到达时间。ETD = Estimated Time of Departure，预计离港/开航时间。"
  },
  {
    id: "q912", ch: 9, type: "judge", source: "原创", difficulty: "基础",
    stem: "受益人证明的内容应严格按信用证要求出具，不能擅自增加与信用证矛盾的内容。",
    options: ["正确", "错误"],
    answer: ["A"],
    explain: "正确。受益人证明是信用证要求的单据之一，其措辞、签署、份数、出具日期等应符合信用证规定，不能与信用证要求相矛盾。"
  },

  // ================= 第 10 章 =================
  {
    id: "q1001", ch: 10, type: "single", source: "原创", difficulty: "基础",
    stem: "出口商向银行交单时，单据审核的核心标准是什么？",
    options: ["单证相符、单单相符", "货物质量最好", "价格最高", "承运人最有名"],
    answer: ["A"],
    explain: "信用证项下银行审单的核心是单证相符（单据与信用证一致）和单单相符（各单据之间一致），同时不违反 UCP600 和 ISBP 等适用规则。"
  },
  {
    id: "q1002", ch: 10, type: "judge", source: "2022真题改编", difficulty: "基础",
    stem: "信用证业务中，银行审单只审查单据表面是否与信用证条款相符，不负责核实货物的实际状况。",
    options: ["正确", "错误"],
    answer: ["A"],
    explain: "正确。UCP600 第5条：银行处理的是单据，不是货物；第14条(a)：银行仅基于单据本身确定其是否在表面上构成相符交单。"
  },
  {
    id: "q1003", ch: 10, type: "single", source: "2022真题改编", difficulty: "基础",
    stem: "根据 UCP600，开证行收到单据后审核并决定是否拒付的合理时间最长为多少个银行工作日？",
    options: ["3 个银行工作日", "5 个银行工作日", "7 个银行工作日", "10 个银行工作日"],
    answer: ["B"],
    explain: "UCP600 第14条(b)：开证行、保兑行（如有）或指定银行应有最多自收到单据翌日起5个银行工作日的时间，用以确定交单是否相符。"
  },
  {
    id: "q1004", ch: 10, type: "judge", source: "原创", difficulty: "进阶",
    stem: "开证行发现不符点后，可以在任何时间拒付，没有时间限制。",
    options: ["正确", "错误"],
    answer: ["B"],
    explain: "错误。开证行须在收到单据后最多5个银行工作日内决定是否拒付，并须在合理时间内发出拒付通知，说明每个不符点及单据处理方式。"
  },
  {
    id: "q1005", ch: 10, type: "single", source: "原创", difficulty: "基础",
    stem: "开证行发出的拒付通知中，通常应当列明什么？",
    options: ["每个不符点以及银行对单据的处理方式", "进口商的个人意见", "货物的市场价格", "承运人的船期安排"],
    answer: ["A"],
    explain: "UCP600 第16条规定，拒付通知必须说明银行拒绝接受单据，并列出每个不符点，同时说明单据是代为保管、退回还是按先前指示处理。"
  },
  {
    id: "q1006", ch: 10, type: "multi", source: "原创", difficulty: "基础",
    stem: "出口商交单前的内部审单，应重点核对下列哪些对应关系？",
    options: ["信用证与合同", "发票与装箱单", "提单与发票", "保险单与发票"],
    answer: ["A", "B", "C", "D"],
    explain: "内部审单要横向核对信用证与合同、发票与装箱单、提单与发票、保险单与发票、原产地证与发票等，确保单证相符、单单相符。"
  },
  {
    id: "q1007", ch: 10, type: "single", source: "原创", difficulty: "进阶",
    stem: "出口商发现提单上的装运日期晚于信用证最迟装运期，应当优先如何处理？",
    options: ["倒签提单，把日期改早", "联系承运人核实并更正单据，或及时联系买方改证", "涂改提单日期后交单", "直接交单，银行不会注意"],
    answer: ["B"],
    explain: "装运日期晚于最迟装运期属于不符点。倒签、涂改提单属于伪造/欺诈行为，不能采用。应联系承运人核实更正，或与买方协商改证，确保单据真实、相符。"
  },
  {
    id: "q1008", ch: 10, type: "judge", source: "原创", difficulty: "基础",
    stem: "受益人可以在信用证到期日之后交单，只要开证行愿意接受就当然可以。",
    options: ["正确", "错误"],
    answer: ["B"],
    explain: "错误。迟于信用证到期日交单构成不符点，银行有权拒收。即使开证行可能联系申请人放弃不符点，也属于银行/申请人酌情处理，受益人不应依赖。"
  },
  {
    id: "q1009", ch: 10, type: "single", source: "原创", difficulty: "进阶",
    stem: "信用证交单期限的最后一天适逢银行休假日，交单期限应如何处理？",
    options: ["提前到前一个营业日", "顺延至下一个银行营业日", "视为自动放弃交单", "由受益人自行决定"],
    answer: ["B"],
    explain: "UCP600 第29条(a)：如果交单截止日适逢提交单据的银行因第36条所述原因休业，交单截止日可顺延至该银行恢复营业的第一个营业日。"
  },
  {
    id: "q1010", ch: 10, type: "judge", source: "原创", difficulty: "基础",
    stem: "信用证的到期日是受益人提交单据的最后期限，而不是开证行付款的最后期限。",
    options: ["正确", "错误"],
    answer: ["A"],
    explain: "正确。到期日是受益人交单的截止期限；开证行在收到相符单据后应在规定期限内付款，付款期限与交单到期日是不同概念。"
  },
  {
    id: "q1011", ch: 10, type: "multi", source: "原创", difficulty: "基础",
    stem: "出口单据归档的主要作用包括下列哪些？",
    options: ["便于日后查询和核对", "应对索赔、争议时提供证据", "满足退税、核销等财务或税务需要", "为后续业务积累资料"],
    answer: ["A", "B", "C", "D"],
    explain: "出口单据是履约、结算、索赔、退税和后续业务的重要凭证，应按业务顺序或发票号码分类归档，并按规定期限保存。"
  },
  {
    id: "q1012", ch: 10, type: "single", source: "原创", difficulty: "基础",
    stem: "出口企业在办理出口退税、收汇核销等后续工作时，通常需要留存下列哪些单据？",
    options: ["报关单、商业发票、提单等", "只留信用证即可", "只留装箱单即可", "不需要留任何单据"],
    answer: ["A"],
    explain: "出口退税、收汇管理、海关稽查等通常需要报关单、发票、提单、合同、收汇凭证等资料。具体按税务和外汇管理规定执行。"
  },
  {
    id: "q1013", ch: 10, type: "judge", source: "原创", difficulty: "基础",
    stem: "出口商应将信用证、修改书、提单、保险单、报关单等重要单据按业务顺序归档，便于日后查证。",
    options: ["正确", "错误"],
    answer: ["A"],
    explain: "正确。完整、有序的单据档案是后续收汇、退税、索赔、审计和争议处理的重要依据。"
  },
  {
    id: "q1014", ch: 10, type: "single", source: "原创", difficulty: "基础",
    stem: "下列哪项通常属于信用证结算中的“不符点”？",
    options: ["发票金额超过信用证允许金额", "提单日期早于发票日期", "装箱单显示了毛重", "发票显示了合同号"],
    answer: ["A"],
    explain: "发票金额超过信用证允许金额可能构成不符点。提单日期早于发票日期、装箱单显示毛重、发票显示合同号本身并不当然构成不符，关键看信用证是否有相反要求。"
  },
  {
    id: "q1015", ch: 10, type: "multi", source: "原创", difficulty: "基础",
    stem: "出口单证工作“及时”的要求通常包括下列哪些？",
    options: ["及时审核信用证", "及时订舱", "及时投保", "及时交单"],
    answer: ["A", "B", "C", "D"],
    explain: "出口履约和单证工作时间性强：收到信用证要及时审核，装运前要及时订舱、投保，取得单据后要在交单期内及时交单，避免逾期。"
  }
]);
