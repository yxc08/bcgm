// ===== 药方公共数据：目录页和明细页都读这一份，只在这里维护即可 =====
// name 方名 / cat 分类 / source 出处 / composition 组成 / effect 功效
// indication 主治 / analysis 方解 / usage 用法 / taboo 宜忌
// 字段留空 "" 明细页显示“待录入”；新增药方照下面格式再复制一段，最后一条末尾不要加逗号。
window.formulas = [
  {
    "name": "补中益气汤",
    "cat": "解表剂",
    "source": "无用",
    "composition": "人参各15g，白术、当归各10g，陈皮、升麻各6g，柴胡12g，炙甘草15g。",
    "effect": "疲劳、气短、脱肛、头晕",
    "indication": "补中益气，升阳举陷，主脾胃气虚，少气懒言，四肢无力，困倦少食，饮食乏味，不耐劳累，动则气短；或气虚发热，气高而喘，身热而烦，渴喜热饮，其脉洪大，按之无力，皮肤不任风寒，而生寒热头痛；或气虚下陷，久泻脱肛。现用于子宫下垂；胃下垂或其它内脏下垂者。",
    "analysis": "方解",
    "usage": "上药㕮咀，都作一服。用水300毫升，煎至150毫升，去滓，空腹时稍热服。",
    "taboo": "阴虚发热及内热炽盛者忌用。"
  },
  {
    "name": "化疔内消散",
    "cat": "解表剂",
    "source": "",
    "composition": "知母 贝母（去心，研）穿山甲（炙，研）蚤休 白及 乳香 天花粉 皂角刺 金银花 当归 赤芍药 生甘草各3克。",
    "effect": "",
    "indication": "清热解毒、散结消肿，活血化瘀，消肿止痛之功效。主治疔疮初起。适用于疔疮初起、局部红肿热痛或未化脓的痈肿",
    "analysis": "",
    "usage": "水1茶钟，酒1茶钟，煎1半，量病上下，食前后服之",
    "taboo": "忌食辛辣温燥之品。"
  },
  {
    "name": "独参汤",
    "cat": "补气扶正",
    "source": "人参（常用红参或生晒参）30-60克。",
    "composition": "人参",
    "effect": "大补元气，固脱生津",
    "indication": "补气固脱。主诸般失血与疮疡溃后，气血俱虚，面色苍白，恶寒发热，手足清冷，自汗或出冷汗，脉微细欲绝者。",
    "analysis": "人参味甘微温，专补五脏元气，元气一复，则阴血津液自生，气固则汗止，阳回则肢温。单味力专，故名独参汤",
    "usage": "浓煎顿服或频服，适用于气随血脱、大汗亡阳等急症",
    "taboo": "实证（如高热、气滞）、阴虚火旺者不宜，需严格辨证。"
  },
 
  {
    "name": "参附汤",
    "cat": "大补元气",
    "source": "",
    "composition": "人参，炮附子",
    "effect": "大补元气，固脱生津。",
    "indication": "治阴阳气血暴脱等证，适用于 元气大亏、阳气暴脱 的危急重症，四肢厥冷、面色苍白，冷汗淋漓（自汗不止）呼吸微弱、气短，脉微欲绝，可伴腹冷痛、下利等。",
    "analysis": "人参补气固脱，附子温通阳气，两者合用可快速恢复机体阳气。",
    "usage": "水煎服，附子需先煎 30–60 分钟（去毒），人参可另煎后兑入，以保有效成分。",
    "taboo": "热证，阴虚内热者禁用，孕妇慎用。"
  },
  {
    "name": "生脉饮",
    "cat": "补元气",
    "source": "",
    "composition": "人参　麦门冬　五味子",
    "effect": "",
    "indication": "治热伤元气，气短倦怠，口渴出汗",
    "analysis": "",
    "usage": "水煎服",
    "taboo": ""
  },
  {
    "name": "保元汤",
    "cat": "补元气",
    "source": "",
    "composition": "黄耆三钱　人参二钱　甘草一钱　肉桂春夏二三分　秋冬六七分",
    "effect": "",
    "indication": "治男妇气虚之总方也。婴儿惊怯，痘家虚者，最宜",
    "analysis": "",
    "usage": "水煎服",
    "taboo": ""
  },
  {
    "name": "四君子汤",
    "cat": "补元气",
    "source": "",
    "composition": "人参　白术　茯苓　甘草各二钱，加姜、枣",
    "effect": "",
    "indication": "治面色痿白，言语轻微，四肢无力，脉来虚弱者。若内伤虚热，或饮食难化作酸，须加炮姜",
    "analysis": "",
    "usage": "水煎服",
    "taboo": ""
  },
  {
    "name": "五味异功散",
    "cat": "补元气",
    "source": "",
    "composition": "人参　白术　茯苓　陈皮　甘草各二钱，加姜、枣",
    "effect": "",
    "indication": "治面色痿白，言语轻微，四肢无力，脉来虚弱者。若内伤虚热，或饮食难化作酸，须加炮姜",
    "analysis": "",
    "usage": "水煎服",
    "taboo": ""
  },
  {
    "name": "七味白术散",
    "cat": "补元气",
    "source": "",
    "composition": "人参　白术　茯苓　木香　藿香　葛根　甘草各",
    "effect": "",
    "indication": "治面色痿白，言语轻微，四肢无力，脉来虚弱者。若内伤虚热，或饮食难化作酸，须加炮姜",
    "analysis": "",
    "usage": "粉末",
    "taboo": ""
  },
  {
    "name": "六君子汤",
    "cat": "补元气",
    "source": "",
    "composition": "人参　白术　茯苓　陈皮　半夏　甘草",
    "effect": "",
    "indication": "治面色痿白，言语轻微，四肢无力，脉来虚弱者。若内伤虚热，或饮食难化作酸，须加炮姜",
    "analysis": "",
    "usage": "水煎服",
    "taboo": ""
  },
  {
    "name": "香砂六君子汤",
    "cat": "补元气",
    "source": "",
    "composition": "人参一钱　白术二钱　茯苓二钱　甘草七分　陈皮八分　半夏一钱　砂仁八分　木香七分　生姜二钱",
    "effect": "",
    "indication": "治气虚痿饮，呕吐痞闷，脾胃不和，变生诸证者",
    "analysis": "",
    "usage": "水煎服",
    "taboo": ""
  },
  {
    "name": "当归补血汤",
    "cat": "补元气",
    "source": "",
    "composition": "当归二钱　黄耆一两",
    "effect": "",
    "indication": "治男妇血虚似白虎证，肌热面赤，烦渴引饮，脉来洪大而虚，重按则微",
    "analysis": "",
    "usage": "水煎服",
    "taboo": ""
  },
  {
    "name": "银翘散",
    "cat": "解表剂",
    "source": "",
    "composition": "",
    "effect": "",
    "indication": "",
    "analysis": "",
    "usage": "",
    "taboo": ""
  },
  {
    "name": "桑菊饮",
    "cat": "解表剂",
    "source": "",
    "composition": "",
    "effect": "",
    "indication": "",
    "analysis": "",
    "usage": "",
    "taboo": ""
  },
  {
    "name": "九味羌活汤",
    "cat": "解表剂",
    "source": "",
    "composition": "",
    "effect": "",
    "indication": "",
    "analysis": "",
    "usage": "",
    "taboo": ""
  },
  {
    "name": "大承气汤",
    "cat": "泻下剂",
    "source": "",
    "composition": "",
    "effect": "",
    "indication": "",
    "analysis": "",
    "usage": "",
    "taboo": ""
  },
  {
    "name": "小柴胡汤",
    "cat": "和解剂",
    "source": "",
    "composition": "",
    "effect": "",
    "indication": "",
    "analysis": "",
    "usage": "",
    "taboo": ""
  },
  {
    "name": "四君子汤02",
    "cat": "补益剂",
    "source": "",
    "composition": "",
    "effect": "",
    "indication": "",
    "analysis": "",
    "usage": "",
    "taboo": ""
  },
  {
    "name": "四物汤01",
    "cat": "补益剂",
    "source": "",
    "composition": "",
    "effect": "",
    "indication": "",
    "analysis": "",
    "usage": "",
    "taboo": ""
  },
  {
    "name": "补中益气汤",
    "cat": "补益剂",
    "source": "",
    "composition": "",
    "effect": "",
    "indication": "",
    "analysis": "",
    "usage": "",
    "taboo": ""
  },
  {
    "name": "归脾汤",
    "cat": "补益剂",
    "source": "",
    "composition": "",
    "effect": "",
    "indication": "",
    "analysis": "",
    "usage": "",
    "taboo": ""
  },
  {
    "name": "六味地黄丸",
    "cat": "补益剂",
    "source": "",
    "composition": "",
    "effect": "",
    "indication": "",
    "analysis": "",
    "usage": "",
    "taboo": ""
  },
  {
    "name": "逍遥散",
    "cat": "理气剂",
    "source": "",
    "composition": "",
    "effect": "",
    "indication": "",
    "analysis": "",
    "usage": "",
    "taboo": ""
  },
  {
    "name": "平胃散",
    "cat": "祛湿剂",
    "source": "",
    "composition": "",
    "effect": "",
    "indication": "",
    "analysis": "",
    "usage": "",
    "taboo": ""
  },
  {
    "name": "二陈汤",
    "cat": "祛痰剂",
    "source": "",
    "composition": "",
    "effect": "",
    "indication": "",
    "analysis": "",
    "usage": "",
    "taboo": ""
  },
  {
    "name": "藿香正气散",
    "cat": "祛湿剂",
    "source": "",
    "composition": "",
    "effect": "",
    "indication": "",
    "analysis": "",
    "usage": "",
    "taboo": ""
  },
  {
    "name": "保和丸",
    "cat": "消导剂",
    "source": "",
    "composition": "",
    "effect": "",
    "indication": "",
    "analysis": "",
    "usage": "",
    "taboo": ""
  },
  {
    "name": "白虎汤",
    "cat": "清热剂",
    "source": "",
    "composition": "",
    "effect": "",
    "indication": "",
    "analysis": "",
    "usage": "",
    "taboo": ""
  },
  {
    "name": "黄连解毒汤",
    "cat": "清热剂",
    "source": "",
    "composition": "",
    "effect": "",
    "indication": "",
    "analysis": "",
    "usage": "",
    "taboo": ""
  },
  {
    "name": "龙胆泻肝汤",
    "cat": "清热剂",
    "source": "",
    "composition": "",
    "effect": "",
    "indication": "",
    "analysis": "",
    "usage": "",
    "taboo": ""
  }
];
//（注：内容由AI生成）
