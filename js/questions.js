/* 题库只存放适龄、非露骨的表达；reverse 表示该题按 6 - 原始分反向计分。 */
window.HeartQuestions = [
  { id: 1, dimension: "awareness", text: "我能分辨“欣赏一个人”和“想与对方发展恋爱关系”的区别。" },
  { id: 2, dimension: "awareness", text: "当我真正对一个人心动时，我会期待得到对方特别的关注。" },
  { id: 3, dimension: "awareness", text: "我有时会把崇拜、依赖或强烈友情误认为恋爱心动。", reverse: true },
  { id: 4, dimension: "awareness", text: "我对自己是否喜欢一个人，通常有比较清楚的感受。" },

  { id: 5, dimension: "maleAttraction", text: "我曾经对某位男生产生过“想和他谈恋爱”的想法。" },
  { id: 6, dimension: "maleAttraction", text: "当我对某位男生有好感时，我会期待与他单独相处。" },
  { id: 7, dimension: "maleAttraction", text: "我能够想象自己与喜欢的男生牵手、拥抱或者约会。" },
  { id: 8, dimension: "maleAttraction", text: "在不考虑他人评价的情况下，我愿意认真了解自己对男生的心动感受。" },

  { id: 9, dimension: "femaleAttraction", text: "我曾经对某位女生产生过“想和她谈恋爱”的想法。" },
  { id: 10, dimension: "femaleAttraction", text: "当我对某位女生有好感时，我会期待与她单独相处。" },
  { id: 11, dimension: "femaleAttraction", text: "我能够想象自己与喜欢的女生牵手、拥抱或者约会。" },
  { id: 12, dimension: "femaleAttraction", text: "在不考虑他人评价的情况下，我愿意认真了解自己对女生的心动感受。" },

  { id: 13, dimension: "genderOpenness", text: "对我来说，一个人的性格和相处感受可能比性别更重要。" },
  { id: 14, dimension: "genderOpenness", text: "即使一个人不把自己简单定义为男生或女生，我也可能对对方产生心动。" },
  { id: 15, dimension: "genderOpenness", text: "我觉得自己有可能被不止一种性别的人吸引。" },
  { id: 16, dimension: "genderOpenness", text: "我的心动对象不一定符合我过去设想的“理想类型”。" },

  { id: 17, dimension: "emotionalConnection", text: "我通常需要先熟悉和信任一个人，才会产生比较明显的心动。" },
  { id: 18, dimension: "emotionalConnection", text: "当一个人理解、尊重并认真倾听我时，我更容易对对方产生好感。" },
  { id: 19, dimension: "emotionalConnection", text: "比起外貌，我更容易被一个人的交流方式、价值观和性格吸引。" },
  { id: 20, dimension: "emotionalConnection", text: "即使一开始没有特别的感觉，深入相处以后，我也可能逐渐心动。" },

  { id: 21, dimension: "selfAcceptance", text: "我有时会因为担心别人怎么看，而不敢面对自己的真实感受。", reverse: true },
  { id: 22, dimension: "selfAcceptance", text: "我觉得自己现在不需要急着为心动方式找到一个固定标签。" },
  { id: 23, dimension: "selfAcceptance", text: "我能够接受自己的心动体验可能随着成长和经历发生变化。" },
  { id: 24, dimension: "selfAcceptance", text: "即使测试结果与我的预期不同，我也能把它当作一次自我观察，而不是最终结论。" }
];

window.HeartDimensions = [
  { key: "awareness", name: "心动辨识度", short: "辨识" },
  { key: "maleAttraction", name: "男性向浪漫吸引", short: "男性向" },
  { key: "femaleAttraction", name: "女性向浪漫吸引", short: "女性向" },
  { key: "genderOpenness", name: "性别开放度", short: "开放" },
  { key: "emotionalConnection", name: "情感连接驱动", short: "连接" },
  { key: "selfAcceptance", name: "自我接纳与探索安全感", short: "接纳" }
];

window.HeartOptions = [
  { label: "完全不符合", score: 1 },
  { label: "比较不符合", score: 2 },
  { label: "不确定", score: 3 },
  { label: "比较符合", score: 4 },
  { label: "非常符合", score: 5 },
  { label: "暂时不愿回答", score: null }
];
