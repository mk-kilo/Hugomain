/* Light syntax color for static code samples. Spans are visual only; copy uses textContent/innerText. */
(function () {
  var KEYWORDS = {
    import: 1, from: 1, const: 1, await: 1, curl: 1,
    export: 1, async: 1, let: 1, var: 1, new: 1,
    return: 1, def: 1, class: 1, function: 1,
    else: 1, elif: 1, while: 1, try: 1, except: 1,
    True: 1, False: 1, None: 1, pass: 1, break: 1, continue: 1,
    yield: 1, lambda: 1, for: 1, if: 1
  };
  var PARAMS = { base_url: 1, baseURL: 1, api_key: 1, apiKey: 1, model: 1 };
  var URL = "https://api.ofox.ai/v1";
  var ENV = "OFOX_API_KEY";

  function isWord(ch) {
    return !!ch && /[A-Za-z0-9_]/.test(ch);
  }

  function lineStart(src, i) {
    var j = i - 1;
    while (j >= 0 && (src.charAt(j) === " " || src.charAt(j) === "\t")) j -= 1;
    return j < 0 || src.charAt(j) === "\n";
  }

  function tokens(src) {
    var out = [];
    var i = 0;
    function push(text, cls) {
      if (!text) return;
      var last = out[out.length - 1];
      if (last && last.cls === cls) last.text += text;
      else out.push({ text: text, cls: cls });
    }
    while (i < src.length) {
      if (src.substr(i, URL.length) === URL) {
        push(URL, "url");
        i += URL.length;
        continue;
      }
      if (src.substr(i, ENV.length) === ENV && !isWord(src.charAt(i + ENV.length))) {
        push(ENV, "key");
        i += ENV.length;
        continue;
      }
      if ((i === 0 || !isWord(src.charAt(i - 1))) && src.substr(i, 2) === "-H" && !isWord(src.charAt(i + 2))) {
        push("-H", "kw");
        i += 2;
        continue;
      }
      var word = /^[A-Za-z_][A-Za-z0-9_]*/.exec(src.slice(i));
      if (word) {
        var w = word[0];
        var cls = "";
        if (PARAMS[w]) cls = "key";
        else if (KEYWORDS[w] && (w !== "if" && w !== "for" || lineStart(src, i))) cls = "kw";
        push(w, cls);
        i += w.length;
        continue;
      }
      push(src.charAt(i), "");
      i += 1;
    }
    return out;
  }

  function paint(el) {
    if (!el) return;
    var text = el.textContent;
    if (!text || !/\S/.test(text)) return;
    var frag = document.createDocumentFragment();
    tokens(text).forEach(function (tok) {
      if (!tok.cls) {
        frag.appendChild(document.createTextNode(tok.text));
        return;
      }
      var span = document.createElement("span");
      span.className = "tok-" + tok.cls;
      span.textContent = tok.text;
      frag.appendChild(span);
    });
    while (el.firstChild) el.removeChild(el.firstChild);
    el.appendChild(frag);
  }

  function highlightElement(el) {
    if (!el) return;
    var code = el.tagName === "CODE" ? el : (el.querySelector ? el.querySelector("code") : null);
    paint(code || el);
  }

  function highlightAll() {
    var blocks = document.querySelectorAll("pre");
    for (var i = 0; i < blocks.length; i++) highlightElement(blocks[i]);
  }

  if (typeof document !== "undefined") {
    window.jxzneHighlightElement = highlightElement;
    document.addEventListener("DOMContentLoaded", highlightAll);
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { tokens: tokens };
  }
})();
