/* 所有计分都在浏览器本地完成，不会上传答案。 */
(function () {
  function toScoredValue(question, rawScore) {
    if (rawScore === null || rawScore === undefined || rawScore === "skip") return null;
    var numeric = Number(rawScore);
    if (!Number.isFinite(numeric) || numeric < 1 || numeric > 5) return null;
    return question.reverse ? 6 - numeric : numeric;
  }

  function calculateScores(answers) {
    var dimensions = {};
    window.HeartDimensions.forEach(function (dimension) {
      dimensions[dimension.key] = {
        key: dimension.key,
        name: dimension.name,
        short: dimension.short,
        total: 0,
        validCount: 0,
        score: null,
        insufficient: true
      };
    });

    var unansweredCount = 0;
    var uncertainCount = 0;
    var skippedCount = 0;

    window.HeartQuestions.forEach(function (question) {
      var raw = answers[String(question.id)];
      if (raw === undefined) unansweredCount += 1;
      if (Number(raw) === 3) uncertainCount += 1;
      if (raw === null || raw === "skip") skippedCount += 1;

      var value = toScoredValue(question, raw);
      if (value !== null) {
        dimensions[question.dimension].total += value;
        dimensions[question.dimension].validCount += 1;
      }
    });

    Object.keys(dimensions).forEach(function (key) {
      var item = dimensions[key];
      if (item.validCount >= 2) {
        var average = item.total / item.validCount;
        item.score = Math.round(((average - 1) / 4) * 100);
        item.insufficient = false;
      }
    });

    var resultType = pickResultType(dimensions, {
      unansweredCount: unansweredCount,
      uncertainCount: uncertainCount,
      skippedCount: skippedCount
    });

    return {
      dimensions: dimensions,
      resultType: resultType,
      unansweredCount: unansweredCount,
      uncertainCount: uncertainCount,
      skippedCount: skippedCount
    };
  }

  function value(dimensions, key) {
    return dimensions[key] && dimensions[key].score !== null ? dimensions[key].score : null;
  }

  function candidateWeight(dimensions, type) {
    var map = {
      male: "maleAttraction",
      female: "femaleAttraction",
      multi: "genderOpenness",
      genderOpen: "genderOpenness",
      emotional: "emotionalConnection",
      exploring: "selfAcceptance"
    };
    var score = value(dimensions, map[type]);
    return score === null ? -1 : score;
  }

  function pickResultType(dimensions, meta) {
    var male = value(dimensions, "maleAttraction");
    var female = value(dimensions, "femaleAttraction");
    var genderOpen = value(dimensions, "genderOpenness");
    var emotional = value(dimensions, "emotionalConnection");
    var awareness = value(dimensions, "awareness");
    var allScores = Object.keys(dimensions)
      .map(function (key) { return dimensions[key].score; })
      .filter(function (score) { return score !== null; });
    var candidates = [];

    if (male !== null && female !== null && male >= 70 && male - female >= 20) candidates.push("male");
    if (male !== null && female !== null && female >= 70 && female - male >= 20) candidates.push("female");
    if (male !== null && female !== null && male >= 60 && female >= 60) candidates.push("multi");
    if (genderOpen !== null && male !== null && female !== null && genderOpen >= 70 && Math.abs(male - female) < 20) candidates.push("genderOpen");
    if (emotional !== null && emotional >= 75) {
      var others = allScores.filter(function (score) { return score !== emotional; });
      var maxOther = others.length ? Math.max.apply(null, others) : 0;
      if (emotional - maxOther >= 10) candidates.push("emotional");
    }

    var lowAwareness = awareness !== null && awareness < 50;
    var tooManyUnknown = meta.uncertainCount >= 7 || meta.unansweredCount + meta.skippedCount >= 8;
    if (!candidates.length || lowAwareness || tooManyUnknown) candidates.push("exploring");

    var unique = candidates.filter(function (type, index) {
      return candidates.indexOf(type) === index;
    });

    unique.sort(function (a, b) {
      return candidateWeight(dimensions, b) - candidateWeight(dimensions, a);
    });

    var primary = unique[0] || "exploring";
    var helper = unique.find(function (type) { return type !== primary && type !== "exploring"; }) || null;

    return {
      key: primary,
      helperKey: helper
    };
  }

  window.HeartScoring = {
    calculateScores: calculateScores
  };
})();
