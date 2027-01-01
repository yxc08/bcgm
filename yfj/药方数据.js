// ===== 药方公共数据：目录页和明细页都读这一份，只在这里维护即可 =====
// name 方名 / cat 分类 / source 出处 / composition 组成 / effect 功效
// indication 主治 / analysis 方解 / usage 用法 / taboo 宜忌
// 字段留空 "" 明细页显示“待录入”；新增药方照下面格式再复制一段，最后一条末尾不要加逗号。
window.formulas = [
	{
    "name": "独参汤",
    "composition": "人参，分两随人,随证添加",
    "effect": "元气大虚,昏厥,脉微欲绝.及妇人崩产,脱血,血晕.",
    "usage": "浓煎顿服,待元气渐回,随证加减.",
    "taboo": "实热证,如高热便秘,不能与藜芦,五灵脂等中药同用。"
  },
	{
    "name": "参附汤",
    "composition": "人参，附子（制）",
    "effect": "阴阳气血暴脱等证",
    "usage": "水煎服",
    "taboo": "实热证,如高热便秘,藜芦,五灵脂等中药同用。"
  },
	{
    "name": "生脉饮",
    "composition": "人参，麦门冬，五味子",
    "effect": "治热伤元气,气短倦怠,口渴出汗,益气复脉,养阴生津。",
    "usage": "水煎服",
    "taboo": "忌油腻生冷食物"
  },
	{
    "name": "保元汤",
    "composition": "黄耆三钱,　人参二钱　,甘草一钱,　肉桂春夏二三分,　秋冬六七分,",
    "effect": "男妇气虚之总方也.婴儿惊怯,痘家虚者,最宜.",
    "usage": "水煎服",
    "taboo": "忌油腻生冷食物"
  },
	{
    "name": "四君子汤",
    "composition": "人参，白术，茯苓，甘草各二钱",
    "effect": "面色痿白,言语轻微,四肢无力,脉来虚弱者.若内伤虚热,或饮食难化作酸,须加炮姜.",
    "usage": "加姜,枣,水煎服",
    "taboo": "忌油腻生冷食物"
  },
	{
    "name": "七味白术散",
    "composition": "人参,白术,茯苓,木香,藿香,葛根,甘草各二钱",
    "effect": "健脾益气,和胃生津,脾胃虚弱,津虚内热证,呕吐泄泻,肌热烦渴。",
    "usage": "加姜,枣,水煎服",
    "taboo": "忌油腻生冷食物"
  },{
    "name": "五味异功散",
    "composition": "人参,白术,茯苓,陈皮,甘草各二钱",
    "effect": "健脾理气。治脾胃虚弱，中焦气滞，饮食减少，大便溏薄，胸脘痞闷不舒，或呕吐泄泻。现用于小儿消化不良属脾虚气滞者。",
    "usage": "加姜,枣,水煎服",
    "taboo": "忌油腻生冷食物"
  },
	{
    "name": "六君子汤",
    "composition": "人参,白术,茯苓,陈皮,半夏,甘草各二钱",
    "effect": "脾胃虚弱，面黄体瘦，或久患疟痢，不思饮食，或呕吐泄泻，饮食不化，或时患饮食停滞，或母有前症，致儿为患。",
    "usage": "加姜,枣,水煎服",
    "taboo": "忌油腻生冷食物"
  },
	{
    "name": "香砂六君子汤",
    "composition": ".人参一钱,白术二钱,茯苓二钱,甘草七分,陈皮八分,半夏一钱,砂仁八分,木香七分,生姜二钱",
    "effect": "气虚痿饮,呕吐痞闷,脾胃不和,变生诸证者.",
    "usage": "加姜,枣,水煎服",
    "taboo": "忌油腻生冷食物"
  },
	{
    "name": "当归补血汤",
    "composition": "当归二钱，黄耆一两",
    "effect": "男妇血虚似白虎证,肌热面赤,烦渴引饮,脉来洪大而虚,重按则微.",
    "usage": "水煎服",
    "taboo": "忌油腻生冷食物"
  },
	{
    "name": "佛手散",
    "composition": "当归二两或三两，川芎一两,锉粗末合均,",
    "effect": "妊娠胎动下血,故因伤动,子死腹中,下血疼痛,口噤欲死,服此探之,不损则痛止,已损则立下.及横生倒生,交骨不开,产后血晕昏乱,崩中金疮,去血过多等证.",
    "usage": "每服五钱,水一盏,酒半盏,煎八分,热服.未效再服.",
    "taboo": "忌油腻生冷食物"
  },
	{
    "name": "开骨散",
    "composition": "当归二两或三两，川芎一两,败龟板一具,梳发一团,锉粗末合均",
    "effect": "主治交骨不开而致的难产",
    "usage": "每服五钱,水一盏,酒半盏,煎八分,热服.未效再服",
    "taboo": "忌油腻生冷食物"
  },
	{
    "name": "四物汤",
    "composition": "当归，熟地各三钱，川芎一钱五分，白芍（酒沙），二钱,",
    "effect": "补血和血，调经化瘀,月经不调，脐腹亏痛，崩中漏下，血瘕块硬，时发疼痛；妊娠将理失宜，胎动不安，腹痛血下；及产后恶露不下，结生瘕聚，少腹坚痛，时作寒热；跌打损伤，腹内积有瘀血",
    "usage": "水煎服.",
    "taboo": "忌油腻生冷食物"
  },
	{
    "name": "圣愈汤",
    "composition": "当归，熟地各三钱，川芎一钱五分，白芍（酒沙）,人参,黄芪(一方去芍药)二钱,",
    "effect": "一切失血过多,阴亏气弱,烦热作渴,睡卧不宁等证.",
    "usage": "水煎服",
    "taboo": "忌油腻生冷食物"
  },
	{
    "name": "地骨皮饮",
    "composition": "当归,熟地各三钱,川芎一钱五分,白芍（酒沙,地骨皮,牡丹皮各三钱,",
    "effect": "治阴虚火旺,骨蒸发热,日静夜剧者;妇人热入血室,胎前发热者",
    "usage": "水煎服",
    "taboo": "忌油腻生冷食物"
  },
	{
    "name": "犀角地黄汤",
    "composition": "生犀角,生地黄,白芍,牡丹皮,",
    "effect": "热伤吐衄,便血,妇人血崩,赤淋.",
    "usage": "先用三物水煎,去滓,入生犀汁,热服.",
    "taboo": "忌油腻生冷食物"
  },
	{
    "name": "四生丸",
    "composition": "生地黄，生柏叶，生荷叶，生艾叶各等分,",
    "effect": "治阳盛阴虚,血热妄行,或吐或衄者",
    "usage": "四味,捣烂为丸,如鸡子大,每服一丸,滚汤化服.",
    "taboo": "忌油腻生冷食物"
  },
	{
    "name": "当归六黄汤",
    "composition": "当归，生地，熟地，黄芪，黄芩，黄连，黄柏,",
    "effect": "阴虚有火,令人盗汗者.",
    "usage": "水煎服.",
    "taboo": "忌油腻生冷食物"
  },
	{
    "name": "黄芪建中汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "双和饮",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
 {
    "name": "人参养荣汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "归脾汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "妙香散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "天王补心丹",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "酸枣仁汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "朱砂安神丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "补中益气汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "升阳益胃汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "补脾胃泻阴火升阳汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "清暑益气汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "白术附子汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "清燥汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "葛花解酲汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "平胃散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "枳术丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "资生丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "六味地黄丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "八味地黄丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "资生肾气丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "大补阴丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "封髓丹",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "虎潜丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "滋肾丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "琼玉膏",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "龟鹿二仙胶",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "四神丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "二神丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "续命汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "三生饮",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "稀涎千缗汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "秦艽升麻汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "防风黄耆汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "玉屏风散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "黄芪五物汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "羌活愈风汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "清热化痰汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
{
    "name": "防风通圣散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "九味羌活汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "活人败毒散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "柴葛解肌汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "升麻葛根汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "参苏饮",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "藿香正气散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "桂枝附子汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "栝蒌桂枝汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "水解散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "麻黄加术汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "二圣救苦丹",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
{
    "name": "天水散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "黄连解毒汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "三黄汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "二黄汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "三黄石膏汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "凉膈散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "竹叶黄耆汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "清胃散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "导赤散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "五淋散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "八正散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "逍遥散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
{
    "name": "龙胆泻肝汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "左金丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "泻青丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "当归龙荟丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "越婢加半夏汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "小青龙加石膏汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "清燥救肺汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "麦门冬汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "人参清肺汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "人参定喘汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "人参泻肺汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "泻白散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "阿胶散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "二陈汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
{
    "name": "温胆汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "小半夏汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "小半夏加茯苓汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "外台茯苓饮",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "礞石滚痰丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "指迷茯苓丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "金匮枳术汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "桂苓甘术汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "疏凿饮子",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "葶苈大枣泻肺汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "苏葶定喘丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "舟车神佑丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
{
    "name": "实脾饮",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "清脾饮",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "芍药汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "温脾汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "大黄附子汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "越鞠汤丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "四磨饮",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "备急丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "磁朱丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "石斛夜光丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "洗刀散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "失笑散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
{
    "name": "独圣散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "大黄虫丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "仙方活命饮",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "托里消毒散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "桂枝汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "麻黄汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "大青龙汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "小青龙汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "葛根汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "桂枝麻黄各半汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "桂枝二麻一汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "桂枝二越婢一汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
{
    "name": "越婢汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "麻黄杏仁甘草石膏汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "麻黄附子细辛汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "桂枝加附子汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "芍药甘草附子汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "桂枝甘草汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "桂枝加芍药加大黄汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "桂枝加芍药汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "桂枝加大黄汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "小建中汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "炙甘草汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "桂枝人参葛根黄芩黄连二汤合论",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
{
    "name": "桂枝人参汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "葛根黄芩黄连汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "白虎汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "白虎加人参汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "猪苓汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "五苓散附茵陈五苓散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "桂枝汤去芍药加茯苓白术汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "十枣汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "大承气汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "小承气汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "调胃承气汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "更衣丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
{
    "name": "麻仁丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "桃仁承气汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "抵当汤并丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "栀子豉汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "瓜蒂散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "小陷胸汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "大陷胸汤丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "大黄黄连泻心汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "附子泻心汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "甘草泻心汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "生姜泻心汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "旋覆代赭石汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
{
    "name": "栀子柏皮汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "麻黄连轺赤小豆汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "三物白散",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "茵陈蒿汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "小柴胡汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "大柴胡汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "柴胡桂枝汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "黄芩汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "黄连阿胶汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "理中汤丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "干姜附子汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
{
    "name": "茯苓四逆汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "附子汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "四逆汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "通脉四逆汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "白通汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "白通加猪胆汁汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "真武汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "当归四逆汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "当归四逆加吴茱萸生姜汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "吴茱萸汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "乌梅丸",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "赤石脂禹余粮汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
{
    "name": "白头翁汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
  {
    "name": "化疔内消散",
    "composition": "知母，贝母（去心，研），穿山甲（炙，研），蚤休，白及，乳香 ，天花粉，皂角刺，金银花，当归，赤芍药，生甘草，各3克。",
    "effect": "清热解毒、散结消肿，活血化瘀，消肿止痛之功效。主治疔疮初起。适用于疔疮初起、局部红肿热痛或未化脓的痈肿",
    "usage": "水1茶钟，酒1茶钟，煎1半，量病上下，食前后服之",
    "taboo": "忌食辛辣温燥之品。"
  },
	{
    "name": "宁肺桔梗汤",
    "composition": "桔梗二钱　贝母三钱　当归三钱　瓜蒌仁三钱　黄芪四钱　枳壳一钱　甘草一钱　防己二钱　百合三钱　桑白皮三钱　苡仁三钱　知母三钱　五味子一钱　地骨皮三钱　杏仁三钱　葶苈子二钱　生姜三钱 ",
    "effect": "利气疏痰，降火排脓,肺痈由热蒸肺窍，致咳吐臭痰，胸胁刺痛，呼吸不利。",
    "usage": "水二钟，姜三片，煎八分，不拘时服。咳甚倍加百合。身热加柴胡、黄芩。大便不利，加蜜炙大黄一钱。小水涩滞，加灯心、木通。烦躁痰血加白茅根。胸痛加人参、白芷。",
    "taboo": "忌油腻生冷食物"
  },
	{
    "name": "射干麻黄汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "葶苈大枣汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "千金苇茎汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
	{
    "name": "射干麻黄汤",
    "composition": "",
    "effect": "",
    "usage": "",
    "taboo": ""
  },
];
//（注：内容由AI生成）
