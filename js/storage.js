/* 默认使用 sessionStorage：关闭当前浏览器会话后，进度可以自然失效。 */
(function () {
  var KEY = "heart-spectrum-youth-state-v1";

  function fallbackState() {
    return {
      view: "welcome",
      currentIndex: 0,
      confirmations: {},
      answers: {},
      result: null
    };
  }

  function load() {
    try {
      var raw = window.sessionStorage.getItem(KEY);
      if (!raw) return fallbackState();
      var parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== "object") return fallbackState();
      return Object.assign(fallbackState(), parsed);
    } catch (error) {
      console.warn("读取本机记录失败，已恢复为初始状态。", error);
      return Object.assign(fallbackState(), { storageError: true });
    }
  }

  function save(state) {
    try {
      var safeState = Object.assign({}, state);
      window.sessionStorage.setItem(KEY, JSON.stringify(safeState));
      return true;
    } catch (error) {
      console.warn("保存本机记录失败。", error);
      return false;
    }
  }

  function clear() {
    try {
      window.sessionStorage.removeItem(KEY);
      return true;
    } catch (error) {
      console.warn("清除本机记录失败。", error);
      return false;
    }
  }

  window.HeartStorage = {
    load: load,
    save: save,
    clear: clear,
    fallbackState: fallbackState
  };
})();
