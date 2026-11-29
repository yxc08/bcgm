// ===== 药方公共数据：目录页和明细页都读这一份，只在这里维护即可 =====
// name 方名 / cat 分类 / composition 组成 / indication 主治 / usage 用法
// 留空 "" 明细页显示“待录入”；新增药方照下面格式再复制一段，最后一条末尾不要加逗号。
window.formulas = [
  { name: "麻黄汤",     cat: "解表剂", composition: "麻黄、桂枝、杏仁、炙甘草", indication: "外感风寒表实证", usage: "水煎温服" },
  { name: "桂枝汤",     cat: "解表剂", composition: "", indication: "", usage: "" },
  { name: "银翘散",     cat: "解表剂", composition: "", indication: "", usage: "" },
  { name: "桑菊饮",     cat: "解表剂", composition: "", indication: "", usage: "" },
  { name: "大承气汤",   cat: "泻下剂", composition: "", indication: "", usage: "" },
  { name: "小柴胡汤",   cat: "和解剂", composition: "", indication: "", usage: "" },
  { name: "四君子汤",   cat: "补益剂", composition: "", indication: "", usage: "" },
  { name: "四物汤",     cat: "补益剂", composition: "", indication: "", usage: "" },
  { name: "补中益气汤", cat: "补益剂", composition: "", indication: "", usage: "" },
  { name: "归脾汤",     cat: "补益剂", composition: "", indication: "", usage: "" },
  { name: "六味地黄丸", cat: "补益剂", composition: "", indication: "", usage: "" },
  { name: "逍遥散",     cat: "理气剂", composition: "", indication: "", usage: "" },
  { name: "平胃散",     cat: "祛湿剂", composition: "", indication: "", usage: "" },
  { name: "二陈汤",     cat: "祛痰剂", composition: "", indication: "", usage: "" },
  { name: "藿香正气散", cat: "祛湿剂", composition: "", indication: "", usage: "" },
  { name: "保和丸",     cat: "消导剂", composition: "", indication: "", usage: "" },
	{ name: "九味羌活汤",     cat: "消导剂", composition: "", indication: "", usage: "" },
	{ name: "白虎汤",     cat: "消导剂", composition: "", indication: "", usage: "" },
	{ name: "黄连解毒汤",     cat: "消导剂", composition: "", indication: "", usage: "" },
	{ name: "龙胆泻肝汤",     cat: "消导剂", composition: "", indication: "", usage: "" },
];
//（注：内容由AI生成）
