import "./style.css";
import { jsxs as G, jsx as z } from "react/jsx-runtime";
import Y, { useState as le, useRef as Xe, useEffect as ie } from "react";
var se = typeof globalThis < "u" ? globalThis : typeof window < "u" ? window : typeof global < "u" ? global : typeof self < "u" ? self : {};
function Gt(r) {
  return r && r.__esModule && Object.prototype.hasOwnProperty.call(r, "default") ? r.default : r;
}
function Xt(r) {
  if (r.__esModule) return r;
  var e = r.default;
  if (typeof e == "function") {
    var n = function i() {
      return this instanceof i ? Reflect.construct(e, arguments, this.constructor) : e.apply(this, arguments);
    };
    n.prototype = e.prototype;
  } else n = {};
  return Object.defineProperty(n, "__esModule", { value: !0 }), Object.keys(r).forEach(function(i) {
    var t = Object.getOwnPropertyDescriptor(r, i);
    Object.defineProperty(n, i, t.get ? t : {
      enumerable: !0,
      get: function() {
        return r[i];
      }
    });
  }), n;
}
var ut = {}, ct = {}, _e = {}, ft = {};
(function(r) {
  Object.defineProperty(r, "__esModule", {
    value: !0
  }), r.default = void 0;
  var e = {
    animating: !1,
    autoplaying: null,
    currentDirection: 0,
    currentLeft: null,
    currentSlide: 0,
    direction: 1,
    dragging: !1,
    edgeDragged: !1,
    initialized: !1,
    lazyLoadedList: [],
    listHeight: null,
    listWidth: null,
    scrolling: !1,
    slideCount: null,
    slideHeight: null,
    slideWidth: null,
    swipeLeft: null,
    swiped: !1,
    // used by swipeEvent. differentites between touch and swipe.
    swiping: !1,
    touchObject: {
      startX: 0,
      startY: 0,
      curX: 0,
      curY: 0
    },
    trackStyle: {},
    trackWidth: 0,
    targetSlide: 0
  };
  r.default = e;
})(ft);
var Yt = "Expected a function", Ye = NaN, Kt = "[object Symbol]", Vt = /^\s+|\s+$/g, Qt = /^[-+]0x[0-9a-f]+$/i, Zt = /^0b[01]+$/i, Jt = /^0o[0-7]+$/i, er = parseInt, tr = typeof se == "object" && se && se.Object === Object && se, rr = typeof self == "object" && self && self.Object === Object && self, nr = tr || rr || Function("return this")(), ir = Object.prototype, or = ir.toString, ar = Math.max, lr = Math.min, Ee = function() {
  return nr.Date.now();
};
function sr(r, e, n) {
  var i, t, l, o, a, s, c = 0, y = !1, d = !1, m = !0;
  if (typeof r != "function")
    throw new TypeError(Yt);
  e = Ke(e) || 0, ze(n) && (y = !!n.leading, d = "maxWait" in n, l = d ? ar(Ke(n.maxWait) || 0, e) : l, m = "trailing" in n ? !!n.trailing : m);
  function E(C) {
    var D = i, v = t;
    return i = t = void 0, c = C, o = r.apply(v, D), o;
  }
  function _(C) {
    return c = C, a = setTimeout(P, e), y ? E(C) : o;
  }
  function u(C) {
    var D = C - s, v = C - c, g = e - D;
    return d ? lr(g, l - v) : g;
  }
  function p(C) {
    var D = C - s, v = C - c;
    return s === void 0 || D >= e || D < 0 || d && v >= l;
  }
  function P() {
    var C = Ee();
    if (p(C))
      return h(C);
    a = setTimeout(P, u(C));
  }
  function h(C) {
    return a = void 0, m && i ? E(C) : (i = t = void 0, o);
  }
  function S() {
    a !== void 0 && clearTimeout(a), c = 0, i = s = t = a = void 0;
  }
  function b() {
    return a === void 0 ? o : h(Ee());
  }
  function j() {
    var C = Ee(), D = p(C);
    if (i = arguments, t = this, s = C, D) {
      if (a === void 0)
        return _(s);
      if (d)
        return a = setTimeout(P, e), E(s);
    }
    return a === void 0 && (a = setTimeout(P, e)), o;
  }
  return j.cancel = S, j.flush = b, j;
}
function ze(r) {
  var e = typeof r;
  return !!r && (e == "object" || e == "function");
}
function ur(r) {
  return !!r && typeof r == "object";
}
function cr(r) {
  return typeof r == "symbol" || ur(r) && or.call(r) == Kt;
}
function Ke(r) {
  if (typeof r == "number")
    return r;
  if (cr(r))
    return Ye;
  if (ze(r)) {
    var e = typeof r.valueOf == "function" ? r.valueOf() : r;
    r = ze(e) ? e + "" : e;
  }
  if (typeof r != "string")
    return r === 0 ? r : +r;
  r = r.replace(Vt, "");
  var n = Zt.test(r);
  return n || Jt.test(r) ? er(r.slice(2), n ? 2 : 8) : Qt.test(r) ? Ye : +r;
}
var fr = sr, dt = { exports: {} };
/*!
	Copyright (c) 2018 Jed Watson.
	Licensed under the MIT License (MIT), see
	http://jedwatson.github.io/classnames
*/
(function(r) {
  (function() {
    var e = {}.hasOwnProperty;
    function n() {
      for (var l = "", o = 0; o < arguments.length; o++) {
        var a = arguments[o];
        a && (l = t(l, i(a)));
      }
      return l;
    }
    function i(l) {
      if (typeof l == "string" || typeof l == "number")
        return l;
      if (typeof l != "object")
        return "";
      if (Array.isArray(l))
        return n.apply(null, l);
      if (l.toString !== Object.prototype.toString && !l.toString.toString().includes("[native code]"))
        return l.toString();
      var o = "";
      for (var a in l)
        e.call(l, a) && l[a] && (o = t(o, a));
      return o;
    }
    function t(l, o) {
      return o ? l ? l + " " + o : l + o : l;
    }
    r.exports ? (n.default = n, r.exports = n) : window.classNames = n;
  })();
})(dt);
var Pe = dt.exports, f = {}, Fe = {};
(function(r) {
  Object.defineProperty(r, "__esModule", {
    value: !0
  }), r.default = void 0;
  var e = n(Y);
  function n(t) {
    return t && t.__esModule ? t : { default: t };
  }
  var i = {
    accessibility: !0,
    adaptiveHeight: !1,
    afterChange: null,
    appendDots: function(l) {
      return /* @__PURE__ */ e.default.createElement("ul", {
        style: {
          display: "block"
        }
      }, l);
    },
    arrows: !0,
    autoplay: !1,
    autoplaySpeed: 3e3,
    beforeChange: null,
    centerMode: !1,
    centerPadding: "50px",
    className: "",
    cssEase: "ease",
    customPaging: function(l) {
      return /* @__PURE__ */ e.default.createElement("button", null, l + 1);
    },
    dots: !1,
    dotsClass: "slick-dots",
    draggable: !0,
    easing: "linear",
    edgeFriction: 0.35,
    fade: !1,
    focusOnSelect: !1,
    infinite: !0,
    initialSlide: 0,
    lazyLoad: null,
    nextArrow: null,
    onEdge: null,
    onInit: null,
    onLazyLoadError: null,
    onReInit: null,
    pauseOnDotsHover: !1,
    pauseOnFocus: !1,
    pauseOnHover: !0,
    prevArrow: null,
    responsive: null,
    rows: 1,
    rtl: !1,
    slide: "div",
    slidesPerRow: 1,
    slidesToScroll: 1,
    slidesToShow: 1,
    speed: 500,
    swipe: !0,
    swipeEvent: null,
    swipeToSlide: !1,
    touchMove: !0,
    touchThreshold: 5,
    useCSS: !0,
    useTransform: !0,
    variableWidth: !1,
    vertical: !1,
    verticalSwiping: !1,
    waitForAnimate: !0,
    asNavFor: null,
    unslick: !1
  };
  r.default = i;
})(Fe);
Object.defineProperty(f, "__esModule", {
  value: !0
});
f.checkSpecKeys = f.checkNavigable = f.changeSlide = f.canUseDOM = f.canGoNext = void 0;
f.clamp = vt;
f.extractObject = void 0;
f.filterSettings = Tr;
f.validSettings = f.swipeStart = f.swipeMove = f.swipeEnd = f.slidesOnRight = f.slidesOnLeft = f.slideHandler = f.siblingDirection = f.safePreventDefault = f.lazyStartIndex = f.lazySlidesOnRight = f.lazySlidesOnLeft = f.lazyEndIndex = f.keyHandler = f.initializedState = f.getWidth = f.getTrackLeft = f.getTrackCSS = f.getTrackAnimateCSS = f.getTotalSlides = f.getSwipeDirection = f.getSlideCount = f.getRequiredLazySlides = f.getPreClones = f.getPostClones = f.getOnDemandLazySlides = f.getNavigableIndexes = f.getHeight = void 0;
var dr = pt(Y), pr = pt(Fe);
function pt(r) {
  return r && r.__esModule ? r : { default: r };
}
function oe(r) {
  "@babel/helpers - typeof";
  return oe = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, oe(r);
}
function Ve(r, e) {
  var n = Object.keys(r);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(r);
    e && (i = i.filter(function(t) {
      return Object.getOwnPropertyDescriptor(r, t).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function R(r) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Ve(Object(n), !0).forEach(function(i) {
      vr(r, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(n)) : Ve(Object(n)).forEach(function(i) {
      Object.defineProperty(r, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return r;
}
function vr(r, e, n) {
  return (e = hr(e)) in r ? Object.defineProperty(r, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : r[e] = n, r;
}
function hr(r) {
  var e = yr(r, "string");
  return oe(e) == "symbol" ? e : e + "";
}
function yr(r, e) {
  if (oe(r) != "object" || !r) return r;
  var n = r[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(r, e);
    if (oe(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(r);
}
function vt(r, e, n) {
  return Math.max(e, Math.min(r, n));
}
var V = f.safePreventDefault = function(e) {
  var n = ["onTouchStart", "onTouchMove", "onWheel"];
  n.includes(e._reactName) || e.preventDefault();
}, ht = f.getOnDemandLazySlides = function(e) {
  for (var n = [], i = yt(e), t = gt(e), l = i; l < t; l++)
    e.lazyLoadedList.indexOf(l) < 0 && n.push(l);
  return n;
};
f.getRequiredLazySlides = function(e) {
  for (var n = [], i = yt(e), t = gt(e), l = i; l < t; l++)
    n.push(l);
  return n;
};
var yt = f.lazyStartIndex = function(e) {
  return e.currentSlide - gr(e);
}, gt = f.lazyEndIndex = function(e) {
  return e.currentSlide + br(e);
}, gr = f.lazySlidesOnLeft = function(e) {
  return e.centerMode ? Math.floor(e.slidesToShow / 2) + (parseInt(e.centerPadding) > 0 ? 1 : 0) : 0;
}, br = f.lazySlidesOnRight = function(e) {
  return e.centerMode ? Math.floor((e.slidesToShow - 1) / 2) + 1 + (parseInt(e.centerPadding) > 0 ? 1 : 0) : e.slidesToShow;
}, De = f.getWidth = function(e) {
  return e && e.offsetWidth || 0;
}, bt = f.getHeight = function(e) {
  return e && e.offsetHeight || 0;
}, mt = f.getSwipeDirection = function(e) {
  var n = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, i, t, l, o;
  return i = e.startX - e.curX, t = e.startY - e.curY, l = Math.atan2(t, i), o = Math.round(l * 180 / Math.PI), o < 0 && (o = 360 - Math.abs(o)), o <= 45 && o >= 0 || o <= 360 && o >= 315 ? "left" : o >= 135 && o <= 225 ? "right" : n === !0 ? o >= 35 && o <= 135 ? "up" : "down" : "vertical";
}, St = f.canGoNext = function(e) {
  var n = !0;
  return e.infinite || (e.centerMode && e.currentSlide >= e.slideCount - 1 || e.slideCount <= e.slidesToShow || e.currentSlide >= e.slideCount - e.slidesToShow) && (n = !1), n;
};
f.extractObject = function(e, n) {
  var i = {};
  return n.forEach(function(t) {
    return i[t] = e[t];
  }), i;
};
f.initializedState = function(e) {
  var n = dr.default.Children.count(e.children), i = e.listRef, t = Math.ceil(De(i)), l = e.trackRef && e.trackRef.node, o = Math.ceil(De(l)), a;
  if (e.vertical)
    a = t;
  else {
    var s = e.centerMode && parseInt(e.centerPadding) * 2;
    typeof e.centerPadding == "string" && e.centerPadding.slice(-1) === "%" && (s *= t / 100), a = Math.ceil((t - s) / e.slidesToShow);
  }
  var c = i && bt(i.querySelector('[data-index="0"]')), y = c * e.slidesToShow, d = e.currentSlide === void 0 ? e.initialSlide : e.currentSlide;
  e.rtl && e.currentSlide === void 0 && (d = n - 1 - e.initialSlide);
  var m = e.lazyLoadedList || [], E = ht(R(R({}, e), {}, {
    currentSlide: d,
    lazyLoadedList: m
  }));
  m = m.concat(E);
  var _ = {
    slideCount: n,
    slideWidth: a,
    listWidth: t,
    trackWidth: o,
    currentSlide: d,
    slideHeight: c,
    listHeight: y,
    lazyLoadedList: m
  };
  return e.autoplaying === null && e.autoplay && (_.autoplaying = "playing"), _;
};
f.slideHandler = function(e) {
  var n = e.waitForAnimate, i = e.animating, t = e.fade, l = e.infinite, o = e.index, a = e.slideCount, s = e.lazyLoad, c = e.currentSlide, y = e.centerMode, d = e.slidesToScroll, m = e.slidesToShow, E = e.useCSS, _ = e.lazyLoadedList;
  if (n && i) return {};
  var u = o, p, P, h, S = {}, b = {}, j = l ? o : vt(o, 0, a - 1);
  if (t) {
    if (!l && (o < 0 || o >= a)) return {};
    o < 0 ? u = o + a : o >= a && (u = o - a), s && _.indexOf(u) < 0 && (_ = _.concat(u)), S = {
      animating: !0,
      currentSlide: u,
      lazyLoadedList: _,
      targetSlide: u
    }, b = {
      animating: !1,
      targetSlide: u
    };
  } else
    p = u, u < 0 ? (p = u + a, l ? a % d !== 0 && (p = a - a % d) : p = 0) : !St(e) && u > c ? u = p = c : y && u >= a ? (u = l ? a : a - 1, p = l ? 0 : a - 1) : u >= a && (p = u - a, l ? a % d !== 0 && (p = 0) : p = a - m), !l && u + m >= a && (p = a - m), P = pe(R(R({}, e), {}, {
      slideIndex: u
    })), h = pe(R(R({}, e), {}, {
      slideIndex: p
    })), l || (P === h && (u = p), P = h), s && (_ = _.concat(ht(R(R({}, e), {}, {
      currentSlide: u
    })))), E ? (S = {
      animating: !0,
      currentSlide: p,
      trackStyle: wt(R(R({}, e), {}, {
        left: P
      })),
      lazyLoadedList: _,
      targetSlide: j
    }, b = {
      animating: !1,
      currentSlide: p,
      trackStyle: de(R(R({}, e), {}, {
        left: h
      })),
      swipeLeft: null,
      targetSlide: j
    }) : S = {
      currentSlide: p,
      trackStyle: de(R(R({}, e), {}, {
        left: h
      })),
      lazyLoadedList: _,
      targetSlide: j
    };
  return {
    state: S,
    nextState: b
  };
};
f.changeSlide = function(e, n) {
  var i, t, l, o, a, s = e.slidesToScroll, c = e.slidesToShow, y = e.slideCount, d = e.currentSlide, m = e.targetSlide, E = e.lazyLoad, _ = e.infinite;
  if (o = y % s !== 0, i = o ? 0 : (y - d) % s, n.message === "previous")
    l = i === 0 ? s : c - i, a = d - l, E && !_ && (t = d - l, a = t === -1 ? y - 1 : t), _ || (a = m - s);
  else if (n.message === "next")
    l = i === 0 ? s : i, a = d + l, E && !_ && (a = (d + s) % y + i), _ || (a = m + s);
  else if (n.message === "dots")
    a = n.index * n.slidesToScroll;
  else if (n.message === "children") {
    if (a = n.index, _) {
      var u = Or(R(R({}, e), {}, {
        targetSlide: a
      }));
      a > n.currentSlide && u === "left" ? a = a - y : a < n.currentSlide && u === "right" && (a = a + y);
    }
  } else n.message === "index" && (a = Number(n.index));
  return a;
};
f.keyHandler = function(e, n, i) {
  return e.target.tagName.match("TEXTAREA|INPUT|SELECT") || !n ? "" : e.keyCode === 37 ? i ? "next" : "previous" : e.keyCode === 39 ? i ? "previous" : "next" : "";
};
f.swipeStart = function(e, n, i) {
  return e.target.tagName === "IMG" && V(e), !n || !i && e.type.indexOf("mouse") !== -1 ? "" : {
    dragging: !0,
    touchObject: {
      startX: e.touches ? e.touches[0].pageX : e.clientX,
      startY: e.touches ? e.touches[0].pageY : e.clientY,
      curX: e.touches ? e.touches[0].pageX : e.clientX,
      curY: e.touches ? e.touches[0].pageY : e.clientY
    }
  };
};
f.swipeMove = function(e, n) {
  var i = n.scrolling, t = n.animating, l = n.vertical, o = n.swipeToSlide, a = n.verticalSwiping, s = n.rtl, c = n.currentSlide, y = n.edgeFriction, d = n.edgeDragged, m = n.onEdge, E = n.swiped, _ = n.swiping, u = n.slideCount, p = n.slidesToScroll, P = n.infinite, h = n.touchObject, S = n.swipeEvent, b = n.listHeight, j = n.listWidth;
  if (!i) {
    if (t) return V(e);
    l && o && a && V(e);
    var C, D = {}, v = pe(n);
    h.curX = e.touches ? e.touches[0].pageX : e.clientX, h.curY = e.touches ? e.touches[0].pageY : e.clientY, h.swipeLength = Math.round(Math.sqrt(Math.pow(h.curX - h.startX, 2)));
    var g = Math.round(Math.sqrt(Math.pow(h.curY - h.startY, 2)));
    if (!a && !_ && g > 10)
      return {
        scrolling: !0
      };
    a && (h.swipeLength = g);
    var k = (s ? -1 : 1) * (h.curX > h.startX ? 1 : -1);
    a && (k = h.curY > h.startY ? 1 : -1);
    var L = Math.ceil(u / p), T = mt(n.touchObject, a), O = h.swipeLength;
    return P || (c === 0 && (T === "right" || T === "down") || c + 1 >= L && (T === "left" || T === "up") || !St(n) && (T === "left" || T === "up")) && (O = h.swipeLength * y, d === !1 && m && (m(T), D.edgeDragged = !0)), !E && S && (S(T), D.swiped = !0), l ? C = v + O * (b / j) * k : s ? C = v - O * k : C = v + O * k, a && (C = v + O * k), D = R(R({}, D), {}, {
      touchObject: h,
      swipeLeft: C,
      trackStyle: de(R(R({}, n), {}, {
        left: C
      }))
    }), Math.abs(h.curX - h.startX) < Math.abs(h.curY - h.startY) * 0.8 || h.swipeLength > 10 && (D.swiping = !0, V(e)), D;
  }
};
f.swipeEnd = function(e, n) {
  var i = n.dragging, t = n.swipe, l = n.touchObject, o = n.listWidth, a = n.touchThreshold, s = n.verticalSwiping, c = n.listHeight, y = n.swipeToSlide, d = n.scrolling, m = n.onSwipe, E = n.targetSlide, _ = n.currentSlide, u = n.infinite;
  if (!i)
    return t && V(e), {};
  var p = s ? c / a : o / a, P = mt(l, s), h = {
    dragging: !1,
    edgeDragged: !1,
    scrolling: !1,
    swiping: !1,
    swiped: !1,
    swipeLeft: null,
    touchObject: {}
  };
  if (d || !l.swipeLength)
    return h;
  if (l.swipeLength > p) {
    V(e), m && m(P);
    var S, b, j = u ? _ : E;
    switch (P) {
      case "left":
      case "up":
        b = j + Ze(n), S = y ? Qe(n, b) : b, h.currentDirection = 0;
        break;
      case "right":
      case "down":
        b = j - Ze(n), S = y ? Qe(n, b) : b, h.currentDirection = 1;
        break;
      default:
        S = j;
    }
    h.triggerSlideHandler = S;
  } else {
    var C = pe(n);
    h.trackStyle = wt(R(R({}, n), {}, {
      left: C
    }));
  }
  return h;
};
var mr = f.getNavigableIndexes = function(e) {
  for (var n = e.infinite ? e.slideCount * 2 : e.slideCount, i = e.infinite ? e.slidesToShow * -1 : 0, t = e.infinite ? e.slidesToShow * -1 : 0, l = []; i < n; )
    l.push(i), i = t + e.slidesToScroll, t += Math.min(e.slidesToScroll, e.slidesToShow);
  return l;
}, Qe = f.checkNavigable = function(e, n) {
  var i = mr(e), t = 0;
  if (n > i[i.length - 1])
    n = i[i.length - 1];
  else
    for (var l in i) {
      if (n < i[l]) {
        n = t;
        break;
      }
      t = i[l];
    }
  return n;
}, Ze = f.getSlideCount = function(e) {
  var n = e.centerMode ? e.slideWidth * Math.floor(e.slidesToShow / 2) : 0;
  if (e.swipeToSlide) {
    var i, t = e.listRef, l = t.querySelectorAll && t.querySelectorAll(".slick-slide") || [];
    if (Array.from(l).every(function(s) {
      if (e.vertical) {
        if (s.offsetTop + bt(s) / 2 > e.swipeLeft * -1)
          return i = s, !1;
      } else if (s.offsetLeft - n + De(s) / 2 > e.swipeLeft * -1)
        return i = s, !1;
      return !0;
    }), !i)
      return 0;
    var o = e.rtl === !0 ? e.slideCount - e.currentSlide : e.currentSlide, a = Math.abs(i.dataset.index - o) || 1;
    return a;
  } else
    return e.slidesToScroll;
}, Ue = f.checkSpecKeys = function(e, n) {
  return n.reduce(function(i, t) {
    return i && e.hasOwnProperty(t);
  }, !0) ? null : console.error("Keys Missing:", e);
}, de = f.getTrackCSS = function(e) {
  Ue(e, ["left", "variableWidth", "slideCount", "slidesToShow", "slideWidth"]);
  var n, i;
  if (!e.vertical)
    n = wr(e) * e.slideWidth;
  else {
    var t = e.unslick ? e.slideCount : e.slideCount + 2 * e.slidesToShow;
    i = t * e.slideHeight;
  }
  var l = {
    opacity: 1,
    transition: "",
    WebkitTransition: ""
  };
  if (e.useTransform) {
    var o = e.vertical ? "translate3d(0px, " + e.left + "px, 0px)" : "translate3d(" + e.left + "px, 0px, 0px)", a = e.vertical ? "translate3d(0px, " + e.left + "px, 0px)" : "translate3d(" + e.left + "px, 0px, 0px)", s = e.vertical ? "translateY(" + e.left + "px)" : "translateX(" + e.left + "px)";
    l = R(R({}, l), {}, {
      WebkitTransform: o,
      transform: a,
      msTransform: s
    });
  } else
    e.vertical ? l.top = e.left : l.left = e.left;
  return e.fade && (l = {
    opacity: 1
  }), n && (l.width = n), i && (l.height = i), window && !window.addEventListener && window.attachEvent && (e.vertical ? l.marginTop = e.left + "px" : l.marginLeft = e.left + "px"), l;
}, wt = f.getTrackAnimateCSS = function(e) {
  Ue(e, ["left", "variableWidth", "slideCount", "slidesToShow", "slideWidth", "speed", "cssEase"]);
  var n = de(e);
  return e.useTransform ? (n.WebkitTransition = "-webkit-transform " + e.speed + "ms " + e.cssEase, n.transition = "transform " + e.speed + "ms " + e.cssEase) : e.vertical ? n.transition = "top " + e.speed + "ms " + e.cssEase : n.transition = "left " + e.speed + "ms " + e.cssEase, n;
}, pe = f.getTrackLeft = function(e) {
  if (e.unslick)
    return 0;
  Ue(e, ["slideIndex", "trackRef", "infinite", "centerMode", "slideCount", "slidesToShow", "slidesToScroll", "slideWidth", "listWidth", "variableWidth", "slideHeight"]);
  var n = e.slideIndex, i = e.trackRef, t = e.infinite, l = e.centerMode, o = e.slideCount, a = e.slidesToShow, s = e.slidesToScroll, c = e.slideWidth, y = e.listWidth, d = e.variableWidth, m = e.slideHeight, E = e.fade, _ = e.vertical, u = 0, p, P, h = 0;
  if (E || e.slideCount === 1)
    return 0;
  var S = 0;
  if (t ? (S = -fe(e), o % s !== 0 && n + s > o && (S = -(n > o ? a - (n - o) : o % s)), l && (S += parseInt(a / 2))) : (o % s !== 0 && n + s > o && (S = a - o % s), l && (S = parseInt(a / 2))), u = S * c, h = S * m, _ ? p = n * m * -1 + h : p = n * c * -1 + u, d === !0) {
    var b, j = i && i.node;
    if (b = n + fe(e), P = j && j.childNodes[b], p = P ? P.offsetLeft * -1 : 0, l === !0) {
      b = t ? n + fe(e) : n, P = j && j.children[b], p = 0;
      for (var C = 0; C < b; C++)
        p -= j && j.children[C] && j.children[C].offsetWidth;
      p -= parseInt(e.centerPadding), p += P && (y - P.offsetWidth) / 2;
    }
  }
  return p;
}, fe = f.getPreClones = function(e) {
  return e.unslick || !e.infinite ? 0 : e.variableWidth ? e.slideCount : e.slidesToShow + (e.centerMode ? 1 : 0);
}, Sr = f.getPostClones = function(e) {
  return e.unslick || !e.infinite ? 0 : e.variableWidth ? e.slideCount : e.slidesToShow + (e.centerMode ? 1 : 0);
}, wr = f.getTotalSlides = function(e) {
  return e.slideCount === 1 ? 1 : fe(e) + e.slideCount + Sr(e);
}, Or = f.siblingDirection = function(e) {
  return e.targetSlide > e.currentSlide ? e.targetSlide > e.currentSlide + _r(e) ? "left" : "right" : e.targetSlide < e.currentSlide - Pr(e) ? "right" : "left";
}, _r = f.slidesOnRight = function(e) {
  var n = e.slidesToShow, i = e.centerMode, t = e.rtl, l = e.centerPadding;
  if (i) {
    var o = (n - 1) / 2 + 1;
    return parseInt(l) > 0 && (o += 1), t && n % 2 === 0 && (o += 1), o;
  }
  return t ? 0 : n - 1;
}, Pr = f.slidesOnLeft = function(e) {
  var n = e.slidesToShow, i = e.centerMode, t = e.rtl, l = e.centerPadding;
  if (i) {
    var o = (n - 1) / 2 + 1;
    return parseInt(l) > 0 && (o += 1), !t && n % 2 === 0 && (o += 1), o;
  }
  return t ? n - 1 : 0;
};
f.canUseDOM = function() {
  return !!(typeof window < "u" && window.document && window.document.createElement);
};
var kr = f.validSettings = Object.keys(pr.default);
function Tr(r) {
  return kr.reduce(function(e, n) {
    return r.hasOwnProperty(n) && (e[n] = r[n]), e;
  }, {});
}
var ke = {};
Object.defineProperty(ke, "__esModule", {
  value: !0
});
ke.Track = void 0;
var F = Ot(Y), Le = Ot(Pe), ue = f;
function Ot(r) {
  return r && r.__esModule ? r : { default: r };
}
function Z(r) {
  "@babel/helpers - typeof";
  return Z = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, Z(r);
}
function Ne() {
  return Ne = Object.assign ? Object.assign.bind() : function(r) {
    for (var e = 1; e < arguments.length; e++) {
      var n = arguments[e];
      for (var i in n)
        ({}).hasOwnProperty.call(n, i) && (r[i] = n[i]);
    }
    return r;
  }, Ne.apply(null, arguments);
}
function Cr(r, e) {
  if (!(r instanceof e)) throw new TypeError("Cannot call a class as a function");
}
function jr(r, e) {
  for (var n = 0; n < e.length; n++) {
    var i = e[n];
    i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(r, Pt(i.key), i);
  }
}
function Er(r, e, n) {
  return e && jr(r.prototype, e), Object.defineProperty(r, "prototype", { writable: !1 }), r;
}
function Lr(r, e) {
  if (typeof e != "function" && e !== null) throw new TypeError("Super expression must either be null or a function");
  r.prototype = Object.create(e && e.prototype, { constructor: { value: r, writable: !0, configurable: !0 } }), Object.defineProperty(r, "prototype", { writable: !1 }), e && He(r, e);
}
function He(r, e) {
  return He = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
    return n.__proto__ = i, n;
  }, He(r, e);
}
function Mr(r) {
  var e = _t();
  return function() {
    var n, i = ve(r);
    if (e) {
      var t = ve(this).constructor;
      n = Reflect.construct(i, arguments, t);
    } else n = i.apply(this, arguments);
    return xr(this, n);
  };
}
function xr(r, e) {
  if (e && (Z(e) == "object" || typeof e == "function")) return e;
  if (e !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
  return Ae(r);
}
function Ae(r) {
  if (r === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return r;
}
function _t() {
  try {
    var r = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (_t = function() {
    return !!r;
  })();
}
function ve(r) {
  return ve = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  }, ve(r);
}
function Je(r, e) {
  var n = Object.keys(r);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(r);
    e && (i = i.filter(function(t) {
      return Object.getOwnPropertyDescriptor(r, t).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function I(r) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? Je(Object(n), !0).forEach(function(i) {
      Ie(r, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(n)) : Je(Object(n)).forEach(function(i) {
      Object.defineProperty(r, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return r;
}
function Ie(r, e, n) {
  return (e = Pt(e)) in r ? Object.defineProperty(r, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : r[e] = n, r;
}
function Pt(r) {
  var e = Rr(r, "string");
  return Z(e) == "symbol" ? e : e + "";
}
function Rr(r, e) {
  if (Z(r) != "object" || !r) return r;
  var n = r[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(r, e);
    if (Z(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(r);
}
var Me = function(e) {
  var n, i, t, l, o;
  e.rtl ? o = e.slideCount - 1 - e.index : o = e.index, t = o < 0 || o >= e.slideCount, e.centerMode ? (l = Math.floor(e.slidesToShow / 2), i = (o - e.currentSlide) % e.slideCount === 0, o > e.currentSlide - l - 1 && o <= e.currentSlide + l && (n = !0)) : n = e.currentSlide <= o && o < e.currentSlide + e.slidesToShow;
  var a;
  e.targetSlide < 0 ? a = e.targetSlide + e.slideCount : e.targetSlide >= e.slideCount ? a = e.targetSlide - e.slideCount : a = e.targetSlide;
  var s = o === a;
  return {
    "slick-slide": !0,
    "slick-active": n,
    "slick-center": i,
    "slick-cloned": t,
    "slick-current": s
    // dubious in case of RTL
  };
}, zr = function(e) {
  var n = {};
  return (e.variableWidth === void 0 || e.variableWidth === !1) && (n.width = e.slideWidth), e.fade && (n.position = "relative", e.vertical ? n.top = -e.index * parseInt(e.slideHeight) : n.left = -e.index * parseInt(e.slideWidth), n.opacity = e.currentSlide === e.index ? 1 : 0, n.zIndex = e.currentSlide === e.index ? 999 : 998, e.useCSS && (n.transition = "opacity " + e.speed + "ms " + e.cssEase + ", visibility " + e.speed + "ms " + e.cssEase)), n;
}, xe = function(e, n) {
  return e.key || n;
}, Dr = function(e) {
  var n, i = [], t = [], l = [], o = F.default.Children.count(e.children), a = (0, ue.lazyStartIndex)(e), s = (0, ue.lazyEndIndex)(e);
  return F.default.Children.forEach(e.children, function(c, y) {
    var d, m = {
      message: "children",
      index: y,
      slidesToScroll: e.slidesToScroll,
      currentSlide: e.currentSlide
    };
    !e.lazyLoad || e.lazyLoad && e.lazyLoadedList.indexOf(y) >= 0 ? d = c : d = /* @__PURE__ */ F.default.createElement("div", null);
    var E = zr(I(I({}, e), {}, {
      index: y
    })), _ = d.props.className || "", u = Me(I(I({}, e), {}, {
      index: y
    }));
    if (i.push(/* @__PURE__ */ F.default.cloneElement(d, {
      key: "original" + xe(d, y),
      "data-index": y,
      className: (0, Le.default)(u, _),
      tabIndex: "-1",
      "aria-hidden": !u["slick-active"],
      style: I(I({
        outline: "none"
      }, d.props.style || {}), E),
      onClick: function(h) {
        d.props && d.props.onClick && d.props.onClick(h), e.focusOnSelect && e.focusOnSelect(m);
      }
    })), e.infinite && o > 1 && e.fade === !1 && !e.unslick) {
      var p = o - y;
      p <= (0, ue.getPreClones)(e) && (n = -p, n >= a && (d = c), u = Me(I(I({}, e), {}, {
        index: n
      })), t.push(/* @__PURE__ */ F.default.cloneElement(d, {
        key: "precloned" + xe(d, n),
        "data-index": n,
        tabIndex: "-1",
        className: (0, Le.default)(u, _),
        "aria-hidden": !u["slick-active"],
        style: I(I({}, d.props.style || {}), E),
        onClick: function(h) {
          d.props && d.props.onClick && d.props.onClick(h), e.focusOnSelect && e.focusOnSelect(m);
        }
      }))), y < (0, ue.getPostClones)(e) && (n = o + y, n < s && (d = c), u = Me(I(I({}, e), {}, {
        index: n
      })), l.push(/* @__PURE__ */ F.default.cloneElement(d, {
        key: "postcloned" + xe(d, n),
        "data-index": n,
        tabIndex: "-1",
        className: (0, Le.default)(u, _),
        "aria-hidden": !u["slick-active"],
        style: I(I({}, d.props.style || {}), E),
        onClick: function(h) {
          d.props && d.props.onClick && d.props.onClick(h), e.focusOnSelect && e.focusOnSelect(m);
        }
      })));
    }
  }), e.rtl ? t.concat(i, l).reverse() : t.concat(i, l);
};
ke.Track = /* @__PURE__ */ function(r) {
  Lr(n, r);
  var e = Mr(n);
  function n() {
    var i;
    Cr(this, n);
    for (var t = arguments.length, l = new Array(t), o = 0; o < t; o++)
      l[o] = arguments[o];
    return i = e.call.apply(e, [this].concat(l)), Ie(Ae(i), "node", null), Ie(Ae(i), "handleRef", function(a) {
      i.node = a;
    }), i;
  }
  return Er(n, [{
    key: "render",
    value: function() {
      var t = Dr(this.props), l = this.props, o = l.onMouseEnter, a = l.onMouseOver, s = l.onMouseLeave, c = {
        onMouseEnter: o,
        onMouseOver: a,
        onMouseLeave: s
      };
      return /* @__PURE__ */ F.default.createElement("div", Ne({
        ref: this.handleRef,
        className: "slick-track",
        style: this.props.trackStyle
      }, c), t);
    }
  }]), n;
}(F.default.PureComponent);
var Te = {};
function J(r) {
  "@babel/helpers - typeof";
  return J = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, J(r);
}
Object.defineProperty(Te, "__esModule", {
  value: !0
});
Te.Dots = void 0;
var ce = kt(Y), Nr = kt(Pe), et = f;
function kt(r) {
  return r && r.__esModule ? r : { default: r };
}
function tt(r, e) {
  var n = Object.keys(r);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(r);
    e && (i = i.filter(function(t) {
      return Object.getOwnPropertyDescriptor(r, t).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function Hr(r) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? tt(Object(n), !0).forEach(function(i) {
      Ar(r, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(n)) : tt(Object(n)).forEach(function(i) {
      Object.defineProperty(r, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return r;
}
function Ar(r, e, n) {
  return (e = Tt(e)) in r ? Object.defineProperty(r, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : r[e] = n, r;
}
function Ir(r, e) {
  if (!(r instanceof e)) throw new TypeError("Cannot call a class as a function");
}
function Wr(r, e) {
  for (var n = 0; n < e.length; n++) {
    var i = e[n];
    i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(r, Tt(i.key), i);
  }
}
function $r(r, e, n) {
  return e && Wr(r.prototype, e), Object.defineProperty(r, "prototype", { writable: !1 }), r;
}
function Tt(r) {
  var e = qr(r, "string");
  return J(e) == "symbol" ? e : e + "";
}
function qr(r, e) {
  if (J(r) != "object" || !r) return r;
  var n = r[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(r, e);
    if (J(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(r);
}
function Br(r, e) {
  if (typeof e != "function" && e !== null) throw new TypeError("Super expression must either be null or a function");
  r.prototype = Object.create(e && e.prototype, { constructor: { value: r, writable: !0, configurable: !0 } }), Object.defineProperty(r, "prototype", { writable: !1 }), e && We(r, e);
}
function We(r, e) {
  return We = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
    return n.__proto__ = i, n;
  }, We(r, e);
}
function Fr(r) {
  var e = Ct();
  return function() {
    var n, i = he(r);
    if (e) {
      var t = he(this).constructor;
      n = Reflect.construct(i, arguments, t);
    } else n = i.apply(this, arguments);
    return Ur(this, n);
  };
}
function Ur(r, e) {
  if (e && (J(e) == "object" || typeof e == "function")) return e;
  if (e !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
  return Gr(r);
}
function Gr(r) {
  if (r === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return r;
}
function Ct() {
  try {
    var r = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (Ct = function() {
    return !!r;
  })();
}
function he(r) {
  return he = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  }, he(r);
}
var Xr = function(e) {
  var n;
  return e.infinite ? n = Math.ceil(e.slideCount / e.slidesToScroll) : n = Math.ceil((e.slideCount - e.slidesToShow) / e.slidesToScroll) + 1, n;
};
Te.Dots = /* @__PURE__ */ function(r) {
  Br(n, r);
  var e = Fr(n);
  function n() {
    return Ir(this, n), e.apply(this, arguments);
  }
  return $r(n, [{
    key: "clickHandler",
    value: function(t, l) {
      l.preventDefault(), this.props.clickHandler(t);
    }
  }, {
    key: "render",
    value: function() {
      for (var t = this.props, l = t.onMouseEnter, o = t.onMouseOver, a = t.onMouseLeave, s = t.infinite, c = t.slidesToScroll, y = t.slidesToShow, d = t.slideCount, m = t.currentSlide, E = Xr({
        slideCount: d,
        slidesToScroll: c,
        slidesToShow: y,
        infinite: s
      }), _ = {
        onMouseEnter: l,
        onMouseOver: o,
        onMouseLeave: a
      }, u = [], p = 0; p < E; p++) {
        var P = (p + 1) * c - 1, h = s ? P : (0, et.clamp)(P, 0, d - 1), S = h - (c - 1), b = s ? S : (0, et.clamp)(S, 0, d - 1), j = (0, Nr.default)({
          "slick-active": s ? m >= b && m <= h : m === b
        }), C = {
          message: "dots",
          index: p,
          slidesToScroll: c,
          currentSlide: m
        }, D = this.clickHandler.bind(this, C);
        u = u.concat(/* @__PURE__ */ ce.default.createElement("li", {
          key: p,
          className: j
        }, /* @__PURE__ */ ce.default.cloneElement(this.props.customPaging(p), {
          onClick: D
        })));
      }
      return /* @__PURE__ */ ce.default.cloneElement(this.props.appendDots(u), Hr({
        className: this.props.dotsClass
      }, _));
    }
  }]), n;
}(ce.default.PureComponent);
var ee = {};
function te(r) {
  "@babel/helpers - typeof";
  return te = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, te(r);
}
Object.defineProperty(ee, "__esModule", {
  value: !0
});
ee.PrevArrow = ee.NextArrow = void 0;
var Q = Et(Y), jt = Et(Pe), Yr = f;
function Et(r) {
  return r && r.__esModule ? r : { default: r };
}
function ye() {
  return ye = Object.assign ? Object.assign.bind() : function(r) {
    for (var e = 1; e < arguments.length; e++) {
      var n = arguments[e];
      for (var i in n)
        ({}).hasOwnProperty.call(n, i) && (r[i] = n[i]);
    }
    return r;
  }, ye.apply(null, arguments);
}
function rt(r, e) {
  var n = Object.keys(r);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(r);
    e && (i = i.filter(function(t) {
      return Object.getOwnPropertyDescriptor(r, t).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function ge(r) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? rt(Object(n), !0).forEach(function(i) {
      Kr(r, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(n)) : rt(Object(n)).forEach(function(i) {
      Object.defineProperty(r, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return r;
}
function Kr(r, e, n) {
  return (e = xt(e)) in r ? Object.defineProperty(r, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : r[e] = n, r;
}
function Lt(r, e) {
  if (!(r instanceof e)) throw new TypeError("Cannot call a class as a function");
}
function Vr(r, e) {
  for (var n = 0; n < e.length; n++) {
    var i = e[n];
    i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(r, xt(i.key), i);
  }
}
function Mt(r, e, n) {
  return e && Vr(r.prototype, e), Object.defineProperty(r, "prototype", { writable: !1 }), r;
}
function xt(r) {
  var e = Qr(r, "string");
  return te(e) == "symbol" ? e : e + "";
}
function Qr(r, e) {
  if (te(r) != "object" || !r) return r;
  var n = r[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(r, e);
    if (te(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return String(r);
}
function Rt(r, e) {
  if (typeof e != "function" && e !== null) throw new TypeError("Super expression must either be null or a function");
  r.prototype = Object.create(e && e.prototype, { constructor: { value: r, writable: !0, configurable: !0 } }), Object.defineProperty(r, "prototype", { writable: !1 }), e && $e(r, e);
}
function $e(r, e) {
  return $e = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
    return n.__proto__ = i, n;
  }, $e(r, e);
}
function zt(r) {
  var e = Dt();
  return function() {
    var n, i = be(r);
    if (e) {
      var t = be(this).constructor;
      n = Reflect.construct(i, arguments, t);
    } else n = i.apply(this, arguments);
    return Zr(this, n);
  };
}
function Zr(r, e) {
  if (e && (te(e) == "object" || typeof e == "function")) return e;
  if (e !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
  return Jr(r);
}
function Jr(r) {
  if (r === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return r;
}
function Dt() {
  try {
    var r = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return (Dt = function() {
    return !!r;
  })();
}
function be(r) {
  return be = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  }, be(r);
}
ee.PrevArrow = /* @__PURE__ */ function(r) {
  Rt(n, r);
  var e = zt(n);
  function n() {
    return Lt(this, n), e.apply(this, arguments);
  }
  return Mt(n, [{
    key: "clickHandler",
    value: function(t, l) {
      l && l.preventDefault(), this.props.clickHandler(t, l);
    }
  }, {
    key: "render",
    value: function() {
      var t = {
        "slick-arrow": !0,
        "slick-prev": !0
      }, l = this.clickHandler.bind(this, {
        message: "previous"
      });
      !this.props.infinite && (this.props.currentSlide === 0 || this.props.slideCount <= this.props.slidesToShow) && (t["slick-disabled"] = !0, l = null);
      var o = {
        key: "0",
        "data-role": "none",
        className: (0, jt.default)(t),
        style: {
          display: "block"
        },
        onClick: l
      }, a = {
        currentSlide: this.props.currentSlide,
        slideCount: this.props.slideCount
      }, s;
      return this.props.prevArrow ? s = /* @__PURE__ */ Q.default.cloneElement(this.props.prevArrow, ge(ge({}, o), a)) : s = /* @__PURE__ */ Q.default.createElement("button", ye({
        key: "0",
        type: "button"
      }, o), " ", "Previous"), s;
    }
  }]), n;
}(Q.default.PureComponent);
ee.NextArrow = /* @__PURE__ */ function(r) {
  Rt(n, r);
  var e = zt(n);
  function n() {
    return Lt(this, n), e.apply(this, arguments);
  }
  return Mt(n, [{
    key: "clickHandler",
    value: function(t, l) {
      l && l.preventDefault(), this.props.clickHandler(t, l);
    }
  }, {
    key: "render",
    value: function() {
      var t = {
        "slick-arrow": !0,
        "slick-next": !0
      }, l = this.clickHandler.bind(this, {
        message: "next"
      });
      (0, Yr.canGoNext)(this.props) || (t["slick-disabled"] = !0, l = null);
      var o = {
        key: "1",
        "data-role": "none",
        className: (0, jt.default)(t),
        style: {
          display: "block"
        },
        onClick: l
      }, a = {
        currentSlide: this.props.currentSlide,
        slideCount: this.props.slideCount
      }, s;
      return this.props.nextArrow ? s = /* @__PURE__ */ Q.default.cloneElement(this.props.nextArrow, ge(ge({}, o), a)) : s = /* @__PURE__ */ Q.default.createElement("button", ye({
        key: "1",
        type: "button"
      }, o), " ", "Next"), s;
    }
  }]), n;
}(Q.default.PureComponent);
var Nt = function() {
  if (typeof Map < "u")
    return Map;
  function r(e, n) {
    var i = -1;
    return e.some(function(t, l) {
      return t[0] === n ? (i = l, !0) : !1;
    }), i;
  }
  return (
    /** @class */
    function() {
      function e() {
        this.__entries__ = [];
      }
      return Object.defineProperty(e.prototype, "size", {
        /**
         * @returns {boolean}
         */
        get: function() {
          return this.__entries__.length;
        },
        enumerable: !0,
        configurable: !0
      }), e.prototype.get = function(n) {
        var i = r(this.__entries__, n), t = this.__entries__[i];
        return t && t[1];
      }, e.prototype.set = function(n, i) {
        var t = r(this.__entries__, n);
        ~t ? this.__entries__[t][1] = i : this.__entries__.push([n, i]);
      }, e.prototype.delete = function(n) {
        var i = this.__entries__, t = r(i, n);
        ~t && i.splice(t, 1);
      }, e.prototype.has = function(n) {
        return !!~r(this.__entries__, n);
      }, e.prototype.clear = function() {
        this.__entries__.splice(0);
      }, e.prototype.forEach = function(n, i) {
        i === void 0 && (i = null);
        for (var t = 0, l = this.__entries__; t < l.length; t++) {
          var o = l[t];
          n.call(i, o[1], o[0]);
        }
      }, e;
    }()
  );
}(), qe = typeof window < "u" && typeof document < "u" && window.document === document, me = function() {
  return typeof global < "u" && global.Math === Math ? global : typeof self < "u" && self.Math === Math ? self : typeof window < "u" && window.Math === Math ? window : Function("return this")();
}(), en = function() {
  return typeof requestAnimationFrame == "function" ? requestAnimationFrame.bind(me) : function(r) {
    return setTimeout(function() {
      return r(Date.now());
    }, 1e3 / 60);
  };
}(), tn = 2;
function rn(r, e) {
  var n = !1, i = !1, t = 0;
  function l() {
    n && (n = !1, r()), i && a();
  }
  function o() {
    en(l);
  }
  function a() {
    var s = Date.now();
    if (n) {
      if (s - t < tn)
        return;
      i = !0;
    } else
      n = !0, i = !1, setTimeout(o, e);
    t = s;
  }
  return a;
}
var nn = 20, on = ["top", "right", "bottom", "left", "width", "height", "size", "weight"], an = typeof MutationObserver < "u", ln = (
  /** @class */
  function() {
    function r() {
      this.connected_ = !1, this.mutationEventsAdded_ = !1, this.mutationsObserver_ = null, this.observers_ = [], this.onTransitionEnd_ = this.onTransitionEnd_.bind(this), this.refresh = rn(this.refresh.bind(this), nn);
    }
    return r.prototype.addObserver = function(e) {
      ~this.observers_.indexOf(e) || this.observers_.push(e), this.connected_ || this.connect_();
    }, r.prototype.removeObserver = function(e) {
      var n = this.observers_, i = n.indexOf(e);
      ~i && n.splice(i, 1), !n.length && this.connected_ && this.disconnect_();
    }, r.prototype.refresh = function() {
      var e = this.updateObservers_();
      e && this.refresh();
    }, r.prototype.updateObservers_ = function() {
      var e = this.observers_.filter(function(n) {
        return n.gatherActive(), n.hasActive();
      });
      return e.forEach(function(n) {
        return n.broadcastActive();
      }), e.length > 0;
    }, r.prototype.connect_ = function() {
      !qe || this.connected_ || (document.addEventListener("transitionend", this.onTransitionEnd_), window.addEventListener("resize", this.refresh), an ? (this.mutationsObserver_ = new MutationObserver(this.refresh), this.mutationsObserver_.observe(document, {
        attributes: !0,
        childList: !0,
        characterData: !0,
        subtree: !0
      })) : (document.addEventListener("DOMSubtreeModified", this.refresh), this.mutationEventsAdded_ = !0), this.connected_ = !0);
    }, r.prototype.disconnect_ = function() {
      !qe || !this.connected_ || (document.removeEventListener("transitionend", this.onTransitionEnd_), window.removeEventListener("resize", this.refresh), this.mutationsObserver_ && this.mutationsObserver_.disconnect(), this.mutationEventsAdded_ && document.removeEventListener("DOMSubtreeModified", this.refresh), this.mutationsObserver_ = null, this.mutationEventsAdded_ = !1, this.connected_ = !1);
    }, r.prototype.onTransitionEnd_ = function(e) {
      var n = e.propertyName, i = n === void 0 ? "" : n, t = on.some(function(l) {
        return !!~i.indexOf(l);
      });
      t && this.refresh();
    }, r.getInstance = function() {
      return this.instance_ || (this.instance_ = new r()), this.instance_;
    }, r.instance_ = null, r;
  }()
), Ht = function(r, e) {
  for (var n = 0, i = Object.keys(e); n < i.length; n++) {
    var t = i[n];
    Object.defineProperty(r, t, {
      value: e[t],
      enumerable: !1,
      writable: !1,
      configurable: !0
    });
  }
  return r;
}, re = function(r) {
  var e = r && r.ownerDocument && r.ownerDocument.defaultView;
  return e || me;
}, At = Ce(0, 0, 0, 0);
function Se(r) {
  return parseFloat(r) || 0;
}
function nt(r) {
  for (var e = [], n = 1; n < arguments.length; n++)
    e[n - 1] = arguments[n];
  return e.reduce(function(i, t) {
    var l = r["border-" + t + "-width"];
    return i + Se(l);
  }, 0);
}
function sn(r) {
  for (var e = ["top", "right", "bottom", "left"], n = {}, i = 0, t = e; i < t.length; i++) {
    var l = t[i], o = r["padding-" + l];
    n[l] = Se(o);
  }
  return n;
}
function un(r) {
  var e = r.getBBox();
  return Ce(0, 0, e.width, e.height);
}
function cn(r) {
  var e = r.clientWidth, n = r.clientHeight;
  if (!e && !n)
    return At;
  var i = re(r).getComputedStyle(r), t = sn(i), l = t.left + t.right, o = t.top + t.bottom, a = Se(i.width), s = Se(i.height);
  if (i.boxSizing === "border-box" && (Math.round(a + l) !== e && (a -= nt(i, "left", "right") + l), Math.round(s + o) !== n && (s -= nt(i, "top", "bottom") + o)), !dn(r)) {
    var c = Math.round(a + l) - e, y = Math.round(s + o) - n;
    Math.abs(c) !== 1 && (a -= c), Math.abs(y) !== 1 && (s -= y);
  }
  return Ce(t.left, t.top, a, s);
}
var fn = /* @__PURE__ */ function() {
  return typeof SVGGraphicsElement < "u" ? function(r) {
    return r instanceof re(r).SVGGraphicsElement;
  } : function(r) {
    return r instanceof re(r).SVGElement && typeof r.getBBox == "function";
  };
}();
function dn(r) {
  return r === re(r).document.documentElement;
}
function pn(r) {
  return qe ? fn(r) ? un(r) : cn(r) : At;
}
function vn(r) {
  var e = r.x, n = r.y, i = r.width, t = r.height, l = typeof DOMRectReadOnly < "u" ? DOMRectReadOnly : Object, o = Object.create(l.prototype);
  return Ht(o, {
    x: e,
    y: n,
    width: i,
    height: t,
    top: n,
    right: e + i,
    bottom: t + n,
    left: e
  }), o;
}
function Ce(r, e, n, i) {
  return { x: r, y: e, width: n, height: i };
}
var hn = (
  /** @class */
  function() {
    function r(e) {
      this.broadcastWidth = 0, this.broadcastHeight = 0, this.contentRect_ = Ce(0, 0, 0, 0), this.target = e;
    }
    return r.prototype.isActive = function() {
      var e = pn(this.target);
      return this.contentRect_ = e, e.width !== this.broadcastWidth || e.height !== this.broadcastHeight;
    }, r.prototype.broadcastRect = function() {
      var e = this.contentRect_;
      return this.broadcastWidth = e.width, this.broadcastHeight = e.height, e;
    }, r;
  }()
), yn = (
  /** @class */
  /* @__PURE__ */ function() {
    function r(e, n) {
      var i = vn(n);
      Ht(this, { target: e, contentRect: i });
    }
    return r;
  }()
), gn = (
  /** @class */
  function() {
    function r(e, n, i) {
      if (this.activeObservations_ = [], this.observations_ = new Nt(), typeof e != "function")
        throw new TypeError("The callback provided as parameter 1 is not a function.");
      this.callback_ = e, this.controller_ = n, this.callbackCtx_ = i;
    }
    return r.prototype.observe = function(e) {
      if (!arguments.length)
        throw new TypeError("1 argument required, but only 0 present.");
      if (!(typeof Element > "u" || !(Element instanceof Object))) {
        if (!(e instanceof re(e).Element))
          throw new TypeError('parameter 1 is not of type "Element".');
        var n = this.observations_;
        n.has(e) || (n.set(e, new hn(e)), this.controller_.addObserver(this), this.controller_.refresh());
      }
    }, r.prototype.unobserve = function(e) {
      if (!arguments.length)
        throw new TypeError("1 argument required, but only 0 present.");
      if (!(typeof Element > "u" || !(Element instanceof Object))) {
        if (!(e instanceof re(e).Element))
          throw new TypeError('parameter 1 is not of type "Element".');
        var n = this.observations_;
        n.has(e) && (n.delete(e), n.size || this.controller_.removeObserver(this));
      }
    }, r.prototype.disconnect = function() {
      this.clearActive(), this.observations_.clear(), this.controller_.removeObserver(this);
    }, r.prototype.gatherActive = function() {
      var e = this;
      this.clearActive(), this.observations_.forEach(function(n) {
        n.isActive() && e.activeObservations_.push(n);
      });
    }, r.prototype.broadcastActive = function() {
      if (this.hasActive()) {
        var e = this.callbackCtx_, n = this.activeObservations_.map(function(i) {
          return new yn(i.target, i.broadcastRect());
        });
        this.callback_.call(e, n, e), this.clearActive();
      }
    }, r.prototype.clearActive = function() {
      this.activeObservations_.splice(0);
    }, r.prototype.hasActive = function() {
      return this.activeObservations_.length > 0;
    }, r;
  }()
), It = typeof WeakMap < "u" ? /* @__PURE__ */ new WeakMap() : new Nt(), Wt = (
  /** @class */
  /* @__PURE__ */ function() {
    function r(e) {
      if (!(this instanceof r))
        throw new TypeError("Cannot call a class as a function.");
      if (!arguments.length)
        throw new TypeError("1 argument required, but only 0 present.");
      var n = ln.getInstance(), i = new gn(e, n, this);
      It.set(this, i);
    }
    return r;
  }()
);
[
  "observe",
  "unobserve",
  "disconnect"
].forEach(function(r) {
  Wt.prototype[r] = function() {
    var e;
    return (e = It.get(this))[r].apply(e, arguments);
  };
});
var bn = function() {
  return typeof me.ResizeObserver < "u" ? me.ResizeObserver : Wt;
}();
const mn = /* @__PURE__ */ Object.freeze(/* @__PURE__ */ Object.defineProperty({
  __proto__: null,
  default: bn
}, Symbol.toStringTag, { value: "Module" })), Sn = /* @__PURE__ */ Xt(mn);
Object.defineProperty(_e, "__esModule", {
  value: !0
});
_e.InnerSlider = void 0;
var A = ae(Y), wn = ae(ft), On = ae(fr), _n = ae(Pe), N = f, Pn = ke, kn = Te, it = ee, Tn = ae(Sn);
function ae(r) {
  return r && r.__esModule ? r : { default: r };
}
function X(r) {
  "@babel/helpers - typeof";
  return X = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(e) {
    return typeof e;
  } : function(e) {
    return e && typeof Symbol == "function" && e.constructor === Symbol && e !== Symbol.prototype ? "symbol" : typeof e;
  }, X(r);
}
function we() {
  return we = Object.assign ? Object.assign.bind() : function(r) {
    for (var e = 1; e < arguments.length; e++) {
      var n = arguments[e];
      for (var i in n)
        ({}).hasOwnProperty.call(n, i) && (r[i] = n[i]);
    }
    return r;
  }, we.apply(null, arguments);
}
function Cn(r, e) {
  if (r == null) return {};
  var n, i, t = jn(r, e);
  if (Object.getOwnPropertySymbols) {
    var l = Object.getOwnPropertySymbols(r);
    for (i = 0; i < l.length; i++)
      n = l[i], e.includes(n) || {}.propertyIsEnumerable.call(r, n) && (t[n] = r[n]);
  }
  return t;
}
function jn(r, e) {
  if (r == null) return {};
  var n = {};
  for (var i in r)
    if ({}.hasOwnProperty.call(r, i)) {
      if (e.includes(i)) continue;
      n[i] = r[i];
    }
  return n;
}
function ot(r, e) {
  var n = Object.keys(r);
  if (Object.getOwnPropertySymbols) {
    var i = Object.getOwnPropertySymbols(r);
    e && (i = i.filter(function(t) {
      return Object.getOwnPropertyDescriptor(r, t).enumerable;
    })), n.push.apply(n, i);
  }
  return n;
}
function w(r) {
  for (var e = 1; e < arguments.length; e++) {
    var n = arguments[e] != null ? arguments[e] : {};
    e % 2 ? ot(Object(n), !0).forEach(function(i) {
      x(r, i, n[i]);
    }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(r, Object.getOwnPropertyDescriptors(n)) : ot(Object(n)).forEach(function(i) {
      Object.defineProperty(r, i, Object.getOwnPropertyDescriptor(n, i));
    });
  }
  return r;
}
function En(r, e) {
  if (!(r instanceof e)) throw new TypeError("Cannot call a class as a function");
}
function Ln(r, e) {
  for (var n = 0; n < e.length; n++) {
    var i = e[n];
    i.enumerable = i.enumerable || !1, i.configurable = !0, "value" in i && (i.writable = !0), Object.defineProperty(r, qt(i.key), i);
  }
}
function Mn(r, e, n) {
  return e && Ln(r.prototype, e), Object.defineProperty(r, "prototype", { writable: !1 }), r;
}
function xn(r, e) {
  if (typeof e != "function" && e !== null) throw new TypeError("Super expression must either be null or a function");
  r.prototype = Object.create(e && e.prototype, { constructor: { value: r, writable: !0, configurable: !0 } }), Object.defineProperty(r, "prototype", { writable: !1 }), e && Be(r, e);
}
function Be(r, e) {
  return Be = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(n, i) {
    return n.__proto__ = i, n;
  }, Be(r, e);
}
function Rn(r) {
  var e = $t();
  return function() {
    var n, i = Oe(r);
    if (e) {
      var t = Oe(this).constructor;
      n = Reflect.construct(i, arguments, t);
    } else n = i.apply(this, arguments);
    return zn(this, n);
  };
}
function zn(r, e) {
  if (e && (X(e) == "object" || typeof e == "function")) return e;
  if (e !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
  return M(r);
}
function M(r) {
  if (r === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
  return r;
}
function $t() {
  try {
    var r = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
    }));
  } catch {
  }
  return ($t = function() {
    return !!r;
  })();
}
function Oe(r) {
  return Oe = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(e) {
    return e.__proto__ || Object.getPrototypeOf(e);
  }, Oe(r);
}
function x(r, e, n) {
  return (e = qt(e)) in r ? Object.defineProperty(r, e, { value: n, enumerable: !0, configurable: !0, writable: !0 }) : r[e] = n, r;
}
function qt(r) {
  var e = Dn(r, "string");
  return X(e) == "symbol" ? e : e + "";
}
function Dn(r, e) {
  if (X(r) != "object" || !r) return r;
  var n = r[Symbol.toPrimitive];
  if (n !== void 0) {
    var i = n.call(r, e);
    if (X(i) != "object") return i;
    throw new TypeError("@@toPrimitive must return a primitive value.");
  }
  return (e === "string" ? String : Number)(r);
}
_e.InnerSlider = /* @__PURE__ */ function(r) {
  xn(n, r);
  var e = Rn(n);
  function n(i) {
    var t;
    En(this, n), t = e.call(this, i), x(M(t), "listRefHandler", function(o) {
      return t.list = o;
    }), x(M(t), "trackRefHandler", function(o) {
      return t.track = o;
    }), x(M(t), "adaptHeight", function() {
      if (t.props.adaptiveHeight && t.list) {
        var o = t.list.querySelector('[data-index="'.concat(t.state.currentSlide, '"]'));
        t.list.style.height = (0, N.getHeight)(o) + "px";
      }
    }), x(M(t), "componentDidMount", function() {
      if (t.props.onInit && t.props.onInit(), t.props.lazyLoad) {
        var o = (0, N.getOnDemandLazySlides)(w(w({}, t.props), t.state));
        o.length > 0 && (t.setState(function(s) {
          return {
            lazyLoadedList: s.lazyLoadedList.concat(o)
          };
        }), t.props.onLazyLoad && t.props.onLazyLoad(o));
      }
      var a = w({
        listRef: t.list,
        trackRef: t.track
      }, t.props);
      t.updateState(a, !0, function() {
        t.adaptHeight(), t.props.autoplay && t.autoPlay("update");
      }), t.props.lazyLoad === "progressive" && (t.lazyLoadTimer = setInterval(t.progressiveLazyLoad, 1e3)), t.ro = new Tn.default(function() {
        t.state.animating ? (t.onWindowResized(!1), t.callbackTimers.push(setTimeout(function() {
          return t.onWindowResized();
        }, t.props.speed))) : t.onWindowResized();
      }), t.ro.observe(t.list), document.querySelectorAll && Array.prototype.forEach.call(document.querySelectorAll(".slick-slide"), function(s) {
        s.onfocus = t.props.pauseOnFocus ? t.onSlideFocus : null, s.onblur = t.props.pauseOnFocus ? t.onSlideBlur : null;
      }), window.addEventListener ? window.addEventListener("resize", t.onWindowResized) : window.attachEvent("onresize", t.onWindowResized);
    }), x(M(t), "componentWillUnmount", function() {
      t.animationEndCallback && clearTimeout(t.animationEndCallback), t.lazyLoadTimer && clearInterval(t.lazyLoadTimer), t.callbackTimers.length && (t.callbackTimers.forEach(function(o) {
        return clearTimeout(o);
      }), t.callbackTimers = []), window.addEventListener ? window.removeEventListener("resize", t.onWindowResized) : window.detachEvent("onresize", t.onWindowResized), t.autoplayTimer && clearInterval(t.autoplayTimer), t.ro.disconnect();
    }), x(M(t), "componentDidUpdate", function(o) {
      if (t.checkImagesLoad(), t.props.onReInit && t.props.onReInit(), t.props.lazyLoad) {
        var a = (0, N.getOnDemandLazySlides)(w(w({}, t.props), t.state));
        a.length > 0 && (t.setState(function(y) {
          return {
            lazyLoadedList: y.lazyLoadedList.concat(a)
          };
        }), t.props.onLazyLoad && t.props.onLazyLoad(a));
      }
      t.adaptHeight();
      var s = w(w({
        listRef: t.list,
        trackRef: t.track
      }, t.props), t.state), c = t.didPropsChange(o);
      c && t.updateState(s, c, function() {
        t.state.currentSlide >= A.default.Children.count(t.props.children) && t.changeSlide({
          message: "index",
          index: A.default.Children.count(t.props.children) - t.props.slidesToShow,
          currentSlide: t.state.currentSlide
        }), t.props.autoplay ? t.autoPlay("update") : t.pause("paused");
      });
    }), x(M(t), "onWindowResized", function(o) {
      t.debouncedResize && t.debouncedResize.cancel(), t.debouncedResize = (0, On.default)(function() {
        return t.resizeWindow(o);
      }, 50), t.debouncedResize();
    }), x(M(t), "resizeWindow", function() {
      var o = arguments.length > 0 && arguments[0] !== void 0 ? arguments[0] : !0, a = !!(t.track && t.track.node);
      if (a) {
        var s = w(w({
          listRef: t.list,
          trackRef: t.track
        }, t.props), t.state);
        t.updateState(s, o, function() {
          t.props.autoplay ? t.autoPlay("update") : t.pause("paused");
        }), t.setState({
          animating: !1
        }), clearTimeout(t.animationEndCallback), delete t.animationEndCallback;
      }
    }), x(M(t), "updateState", function(o, a, s) {
      var c = (0, N.initializedState)(o);
      o = w(w(w({}, o), c), {}, {
        slideIndex: c.currentSlide
      });
      var y = (0, N.getTrackLeft)(o);
      o = w(w({}, o), {}, {
        left: y
      });
      var d = (0, N.getTrackCSS)(o);
      (a || A.default.Children.count(t.props.children) !== A.default.Children.count(o.children)) && (c.trackStyle = d), t.setState(c, s);
    }), x(M(t), "ssrInit", function() {
      if (t.props.variableWidth) {
        var o = 0, a = 0, s = [], c = (0, N.getPreClones)(w(w(w({}, t.props), t.state), {}, {
          slideCount: t.props.children.length
        })), y = (0, N.getPostClones)(w(w(w({}, t.props), t.state), {}, {
          slideCount: t.props.children.length
        }));
        t.props.children.forEach(function(D) {
          s.push(D.props.style.width), o += D.props.style.width;
        });
        for (var d = 0; d < c; d++)
          a += s[s.length - 1 - d], o += s[s.length - 1 - d];
        for (var m = 0; m < y; m++)
          o += s[m];
        for (var E = 0; E < t.state.currentSlide; E++)
          a += s[E];
        var _ = {
          width: o + "px",
          left: -a + "px"
        };
        if (t.props.centerMode) {
          var u = "".concat(s[t.state.currentSlide], "px");
          _.left = "calc(".concat(_.left, " + (100% - ").concat(u, ") / 2 ) ");
        }
        return {
          trackStyle: _
        };
      }
      var p = A.default.Children.count(t.props.children), P = w(w(w({}, t.props), t.state), {}, {
        slideCount: p
      }), h = (0, N.getPreClones)(P) + (0, N.getPostClones)(P) + p, S = 100 / t.props.slidesToShow * h, b = 100 / h, j = -b * ((0, N.getPreClones)(P) + t.state.currentSlide) * S / 100;
      t.props.centerMode && (j += (100 - b * S / 100) / 2);
      var C = {
        width: S + "%",
        left: j + "%"
      };
      return {
        slideWidth: b + "%",
        trackStyle: C
      };
    }), x(M(t), "checkImagesLoad", function() {
      var o = t.list && t.list.querySelectorAll && t.list.querySelectorAll(".slick-slide img") || [], a = o.length, s = 0;
      Array.prototype.forEach.call(o, function(c) {
        var y = function() {
          return ++s && s >= a && t.onWindowResized();
        };
        if (!c.onclick)
          c.onclick = function() {
            return c.parentNode.focus();
          };
        else {
          var d = c.onclick;
          c.onclick = function(m) {
            d(m), c.parentNode.focus();
          };
        }
        c.onload || (t.props.lazyLoad ? c.onload = function() {
          t.adaptHeight(), t.callbackTimers.push(setTimeout(t.onWindowResized, t.props.speed));
        } : (c.onload = y, c.onerror = function() {
          y(), t.props.onLazyLoadError && t.props.onLazyLoadError();
        }));
      });
    }), x(M(t), "progressiveLazyLoad", function() {
      for (var o = [], a = w(w({}, t.props), t.state), s = t.state.currentSlide; s < t.state.slideCount + (0, N.getPostClones)(a); s++)
        if (t.state.lazyLoadedList.indexOf(s) < 0) {
          o.push(s);
          break;
        }
      for (var c = t.state.currentSlide - 1; c >= -(0, N.getPreClones)(a); c--)
        if (t.state.lazyLoadedList.indexOf(c) < 0) {
          o.push(c);
          break;
        }
      o.length > 0 ? (t.setState(function(y) {
        return {
          lazyLoadedList: y.lazyLoadedList.concat(o)
        };
      }), t.props.onLazyLoad && t.props.onLazyLoad(o)) : t.lazyLoadTimer && (clearInterval(t.lazyLoadTimer), delete t.lazyLoadTimer);
    }), x(M(t), "slideHandler", function(o) {
      var a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, s = t.props, c = s.asNavFor, y = s.beforeChange, d = s.onLazyLoad, m = s.speed, E = s.afterChange, _ = t.state.currentSlide, u = (0, N.slideHandler)(w(w(w({
        index: o
      }, t.props), t.state), {}, {
        trackRef: t.track,
        useCSS: t.props.useCSS && !a
      })), p = u.state, P = u.nextState;
      if (p) {
        y && y(_, p.currentSlide);
        var h = p.lazyLoadedList.filter(function(S) {
          return t.state.lazyLoadedList.indexOf(S) < 0;
        });
        d && h.length > 0 && d(h), !t.props.waitForAnimate && t.animationEndCallback && (clearTimeout(t.animationEndCallback), E && E(_), delete t.animationEndCallback), t.setState(p, function() {
          c && t.asNavForIndex !== o && (t.asNavForIndex = o, c.innerSlider.slideHandler(o)), P && (t.animationEndCallback = setTimeout(function() {
            var S = P.animating, b = Cn(P, ["animating"]);
            t.setState(b, function() {
              t.callbackTimers.push(setTimeout(function() {
                return t.setState({
                  animating: S
                });
              }, 10)), E && E(p.currentSlide), delete t.animationEndCallback;
            });
          }, m));
        });
      }
    }), x(M(t), "changeSlide", function(o) {
      var a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1, s = w(w({}, t.props), t.state), c = (0, N.changeSlide)(s, o);
      if (!(c !== 0 && !c) && (a === !0 ? t.slideHandler(c, a) : t.slideHandler(c), t.props.autoplay && t.autoPlay("update"), t.props.focusOnSelect)) {
        var y = t.list.querySelectorAll(".slick-current");
        y[0] && y[0].focus();
      }
    }), x(M(t), "clickHandler", function(o) {
      t.clickable === !1 && (o.stopPropagation(), o.preventDefault()), t.clickable = !0;
    }), x(M(t), "keyHandler", function(o) {
      var a = (0, N.keyHandler)(o, t.props.accessibility, t.props.rtl);
      a !== "" && t.changeSlide({
        message: a
      });
    }), x(M(t), "selectHandler", function(o) {
      t.changeSlide(o);
    }), x(M(t), "disableBodyScroll", function() {
      var o = function(s) {
        s = s || window.event, s.preventDefault && s.preventDefault(), s.returnValue = !1;
      };
      window.ontouchmove = o;
    }), x(M(t), "enableBodyScroll", function() {
      window.ontouchmove = null;
    }), x(M(t), "swipeStart", function(o) {
      t.props.verticalSwiping && t.disableBodyScroll();
      var a = (0, N.swipeStart)(o, t.props.swipe, t.props.draggable);
      a !== "" && t.setState(a);
    }), x(M(t), "swipeMove", function(o) {
      var a = (0, N.swipeMove)(o, w(w(w({}, t.props), t.state), {}, {
        trackRef: t.track,
        listRef: t.list,
        slideIndex: t.state.currentSlide
      }));
      a && (a.swiping && (t.clickable = !1), t.setState(a));
    }), x(M(t), "swipeEnd", function(o) {
      var a = (0, N.swipeEnd)(o, w(w(w({}, t.props), t.state), {}, {
        trackRef: t.track,
        listRef: t.list,
        slideIndex: t.state.currentSlide
      }));
      if (a) {
        var s = a.triggerSlideHandler;
        delete a.triggerSlideHandler, t.setState(a), s !== void 0 && (t.slideHandler(s), t.props.verticalSwiping && t.enableBodyScroll());
      }
    }), x(M(t), "touchEnd", function(o) {
      t.swipeEnd(o), t.clickable = !0;
    }), x(M(t), "slickPrev", function() {
      t.callbackTimers.push(setTimeout(function() {
        return t.changeSlide({
          message: "previous"
        });
      }, 0));
    }), x(M(t), "slickNext", function() {
      t.callbackTimers.push(setTimeout(function() {
        return t.changeSlide({
          message: "next"
        });
      }, 0));
    }), x(M(t), "slickGoTo", function(o) {
      var a = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
      if (o = Number(o), isNaN(o)) return "";
      t.callbackTimers.push(setTimeout(function() {
        return t.changeSlide({
          message: "index",
          index: o,
          currentSlide: t.state.currentSlide
        }, a);
      }, 0));
    }), x(M(t), "play", function() {
      var o;
      if (t.props.rtl)
        o = t.state.currentSlide - t.props.slidesToScroll;
      else if ((0, N.canGoNext)(w(w({}, t.props), t.state)))
        o = t.state.currentSlide + t.props.slidesToScroll;
      else
        return !1;
      t.slideHandler(o);
    }), x(M(t), "autoPlay", function(o) {
      t.autoplayTimer && clearInterval(t.autoplayTimer);
      var a = t.state.autoplaying;
      if (o === "update") {
        if (a === "hovered" || a === "focused" || a === "paused")
          return;
      } else if (o === "leave") {
        if (a === "paused" || a === "focused")
          return;
      } else if (o === "blur" && (a === "paused" || a === "hovered"))
        return;
      t.autoplayTimer = setInterval(t.play, t.props.autoplaySpeed + 50), t.setState({
        autoplaying: "playing"
      });
    }), x(M(t), "pause", function(o) {
      t.autoplayTimer && (clearInterval(t.autoplayTimer), t.autoplayTimer = null);
      var a = t.state.autoplaying;
      o === "paused" ? t.setState({
        autoplaying: "paused"
      }) : o === "focused" ? (a === "hovered" || a === "playing") && t.setState({
        autoplaying: "focused"
      }) : a === "playing" && t.setState({
        autoplaying: "hovered"
      });
    }), x(M(t), "onDotsOver", function() {
      return t.props.autoplay && t.pause("hovered");
    }), x(M(t), "onDotsLeave", function() {
      return t.props.autoplay && t.state.autoplaying === "hovered" && t.autoPlay("leave");
    }), x(M(t), "onTrackOver", function() {
      return t.props.autoplay && t.pause("hovered");
    }), x(M(t), "onTrackLeave", function() {
      return t.props.autoplay && t.state.autoplaying === "hovered" && t.autoPlay("leave");
    }), x(M(t), "onSlideFocus", function() {
      return t.props.autoplay && t.pause("focused");
    }), x(M(t), "onSlideBlur", function() {
      return t.props.autoplay && t.state.autoplaying === "focused" && t.autoPlay("blur");
    }), x(M(t), "render", function() {
      var o = (0, _n.default)("slick-slider", t.props.className, {
        "slick-vertical": t.props.vertical,
        "slick-initialized": !0
      }), a = w(w({}, t.props), t.state), s = (0, N.extractObject)(a, ["fade", "cssEase", "speed", "infinite", "centerMode", "focusOnSelect", "currentSlide", "lazyLoad", "lazyLoadedList", "rtl", "slideWidth", "slideHeight", "listHeight", "vertical", "slidesToShow", "slidesToScroll", "slideCount", "trackStyle", "variableWidth", "unslick", "centerPadding", "targetSlide", "useCSS"]), c = t.props.pauseOnHover;
      s = w(w({}, s), {}, {
        onMouseEnter: c ? t.onTrackOver : null,
        onMouseLeave: c ? t.onTrackLeave : null,
        onMouseOver: c ? t.onTrackOver : null,
        focusOnSelect: t.props.focusOnSelect && t.clickable ? t.selectHandler : null
      });
      var y;
      if (t.props.dots === !0 && t.state.slideCount >= t.props.slidesToShow) {
        var d = (0, N.extractObject)(a, ["dotsClass", "slideCount", "slidesToShow", "currentSlide", "slidesToScroll", "clickHandler", "children", "customPaging", "infinite", "appendDots"]), m = t.props.pauseOnDotsHover;
        d = w(w({}, d), {}, {
          clickHandler: t.changeSlide,
          onMouseEnter: m ? t.onDotsLeave : null,
          onMouseOver: m ? t.onDotsOver : null,
          onMouseLeave: m ? t.onDotsLeave : null
        }), y = /* @__PURE__ */ A.default.createElement(kn.Dots, d);
      }
      var E, _, u = (0, N.extractObject)(a, ["infinite", "centerMode", "currentSlide", "slideCount", "slidesToShow", "prevArrow", "nextArrow"]);
      u.clickHandler = t.changeSlide, t.props.arrows && (E = /* @__PURE__ */ A.default.createElement(it.PrevArrow, u), _ = /* @__PURE__ */ A.default.createElement(it.NextArrow, u));
      var p = null;
      t.props.vertical && (p = {
        height: t.state.listHeight
      });
      var P = null;
      t.props.vertical === !1 ? t.props.centerMode === !0 && (P = {
        padding: "0px " + t.props.centerPadding
      }) : t.props.centerMode === !0 && (P = {
        padding: t.props.centerPadding + " 0px"
      });
      var h = w(w({}, p), P), S = t.props.touchMove, b = {
        className: "slick-list",
        style: h,
        onClick: t.clickHandler,
        onMouseDown: S ? t.swipeStart : null,
        onMouseMove: t.state.dragging && S ? t.swipeMove : null,
        onMouseUp: S ? t.swipeEnd : null,
        onMouseLeave: t.state.dragging && S ? t.swipeEnd : null,
        onTouchStart: S ? t.swipeStart : null,
        onTouchMove: t.state.dragging && S ? t.swipeMove : null,
        onTouchEnd: S ? t.touchEnd : null,
        onTouchCancel: t.state.dragging && S ? t.swipeEnd : null,
        onKeyDown: t.props.accessibility ? t.keyHandler : null
      }, j = {
        className: o,
        dir: "ltr",
        style: t.props.style
      };
      return t.props.unslick && (b = {
        className: "slick-list"
      }, j = {
        className: o,
        style: t.props.style
      }), /* @__PURE__ */ A.default.createElement("div", j, t.props.unslick ? "" : E, /* @__PURE__ */ A.default.createElement("div", we({
        ref: t.listRefHandler
      }, b), /* @__PURE__ */ A.default.createElement(Pn.Track, we({
        ref: t.trackRefHandler
      }, s), t.props.children)), t.props.unslick ? "" : _, t.props.unslick ? "" : y);
    }), t.list = null, t.track = null, t.state = w(w({}, wn.default), {}, {
      currentSlide: t.props.initialSlide,
      targetSlide: t.props.initialSlide ? t.props.initialSlide : 0,
      slideCount: A.default.Children.count(t.props.children)
    }), t.callbackTimers = [], t.clickable = !0, t.debouncedResize = null;
    var l = t.ssrInit();
    return t.state = w(w({}, t.state), l), t;
  }
  return Mn(n, [{
    key: "didPropsChange",
    value: function(t) {
      for (var l = !1, o = 0, a = Object.keys(this.props); o < a.length; o++) {
        var s = a[o];
        if (!t.hasOwnProperty(s)) {
          l = !0;
          break;
        }
        if (!(X(t[s]) === "object" || typeof t[s] == "function" || isNaN(t[s])) && t[s] !== this.props[s]) {
          l = !0;
          break;
        }
      }
      return l || A.default.Children.count(this.props.children) !== A.default.Children.count(t.children);
    }
  }]), n;
}(A.default.Component);
var Nn = function(r) {
  return r.replace(/[A-Z]/g, function(e) {
    return "-" + e.toLowerCase();
  }).toLowerCase();
}, Hn = Nn, An = Hn, In = function(r) {
  var e = /[height|width]$/;
  return e.test(r);
}, at = function(r) {
  var e = "", n = Object.keys(r);
  return n.forEach(function(i, t) {
    var l = r[i];
    i = An(i), In(i) && typeof l == "number" && (l = l + "px"), l === !0 ? e += i : l === !1 ? e += "not " + i : e += "(" + i + ": " + l + ")", t < n.length - 1 && (e += " and ");
  }), e;
}, Wn = function(r) {
  var e = "";
  return typeof r == "string" ? r : r instanceof Array ? (r.forEach(function(n, i) {
    e += at(n), i < r.length - 1 && (e += ", ");
  }), e) : at(r);
}, $n = Wn;
(function(r) {
  Object.defineProperty(r, "__esModule", {
    value: !0
  }), r.default = void 0;
  var e = o(Y), n = _e, i = o($n), t = o(Fe), l = f;
  function o(v) {
    return v && v.__esModule ? v : { default: v };
  }
  function a(v) {
    "@babel/helpers - typeof";
    return a = typeof Symbol == "function" && typeof Symbol.iterator == "symbol" ? function(g) {
      return typeof g;
    } : function(g) {
      return g && typeof Symbol == "function" && g.constructor === Symbol && g !== Symbol.prototype ? "symbol" : typeof g;
    }, a(v);
  }
  function s() {
    return s = Object.assign ? Object.assign.bind() : function(v) {
      for (var g = 1; g < arguments.length; g++) {
        var k = arguments[g];
        for (var L in k)
          ({}).hasOwnProperty.call(k, L) && (v[L] = k[L]);
      }
      return v;
    }, s.apply(null, arguments);
  }
  function c(v, g) {
    var k = Object.keys(v);
    if (Object.getOwnPropertySymbols) {
      var L = Object.getOwnPropertySymbols(v);
      g && (L = L.filter(function(T) {
        return Object.getOwnPropertyDescriptor(v, T).enumerable;
      })), k.push.apply(k, L);
    }
    return k;
  }
  function y(v) {
    for (var g = 1; g < arguments.length; g++) {
      var k = arguments[g] != null ? arguments[g] : {};
      g % 2 ? c(Object(k), !0).forEach(function(L) {
        j(v, L, k[L]);
      }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(v, Object.getOwnPropertyDescriptors(k)) : c(Object(k)).forEach(function(L) {
        Object.defineProperty(v, L, Object.getOwnPropertyDescriptor(k, L));
      });
    }
    return v;
  }
  function d(v, g) {
    if (!(v instanceof g)) throw new TypeError("Cannot call a class as a function");
  }
  function m(v, g) {
    for (var k = 0; k < g.length; k++) {
      var L = g[k];
      L.enumerable = L.enumerable || !1, L.configurable = !0, "value" in L && (L.writable = !0), Object.defineProperty(v, C(L.key), L);
    }
  }
  function E(v, g, k) {
    return g && m(v.prototype, g), Object.defineProperty(v, "prototype", { writable: !1 }), v;
  }
  function _(v, g) {
    if (typeof g != "function" && g !== null) throw new TypeError("Super expression must either be null or a function");
    v.prototype = Object.create(g && g.prototype, { constructor: { value: v, writable: !0, configurable: !0 } }), Object.defineProperty(v, "prototype", { writable: !1 }), g && u(v, g);
  }
  function u(v, g) {
    return u = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function(k, L) {
      return k.__proto__ = L, k;
    }, u(v, g);
  }
  function p(v) {
    var g = S();
    return function() {
      var k, L = b(v);
      if (g) {
        var T = b(this).constructor;
        k = Reflect.construct(L, arguments, T);
      } else k = L.apply(this, arguments);
      return P(this, k);
    };
  }
  function P(v, g) {
    if (g && (a(g) == "object" || typeof g == "function")) return g;
    if (g !== void 0) throw new TypeError("Derived constructors may only return object or undefined");
    return h(v);
  }
  function h(v) {
    if (v === void 0) throw new ReferenceError("this hasn't been initialised - super() hasn't been called");
    return v;
  }
  function S() {
    try {
      var v = !Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function() {
      }));
    } catch {
    }
    return (S = function() {
      return !!v;
    })();
  }
  function b(v) {
    return b = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function(g) {
      return g.__proto__ || Object.getPrototypeOf(g);
    }, b(v);
  }
  function j(v, g, k) {
    return (g = C(g)) in v ? Object.defineProperty(v, g, { value: k, enumerable: !0, configurable: !0, writable: !0 }) : v[g] = k, v;
  }
  function C(v) {
    var g = D(v, "string");
    return a(g) == "symbol" ? g : g + "";
  }
  function D(v, g) {
    if (a(v) != "object" || !v) return v;
    var k = v[Symbol.toPrimitive];
    if (k !== void 0) {
      var L = k.call(v, g);
      if (a(L) != "object") return L;
      throw new TypeError("@@toPrimitive must return a primitive value.");
    }
    return (g === "string" ? String : Number)(v);
  }
  r.default = /* @__PURE__ */ function(v) {
    _(k, v);
    var g = p(k);
    function k(L) {
      var T;
      return d(this, k), T = g.call(this, L), j(h(T), "innerSliderRefHandler", function(O) {
        return T.innerSlider = O;
      }), j(h(T), "slickPrev", function() {
        return T.innerSlider.slickPrev();
      }), j(h(T), "slickNext", function() {
        return T.innerSlider.slickNext();
      }), j(h(T), "slickGoTo", function(O) {
        var W = arguments.length > 1 && arguments[1] !== void 0 ? arguments[1] : !1;
        return T.innerSlider.slickGoTo(O, W);
      }), j(h(T), "slickPause", function() {
        return T.innerSlider.pause("paused");
      }), j(h(T), "slickPlay", function() {
        return T.innerSlider.autoPlay("play");
      }), T.state = {
        breakpoint: null
      }, T._responsiveMediaHandlers = [], T;
    }
    return E(k, [{
      key: "media",
      value: function(T, O) {
        var W = window.matchMedia(T), H = function(B) {
          var q = B.matches;
          q && O();
        };
        W.addListener(H), this._responsiveMediaHandlers.push({
          mql: W,
          query: T,
          listener: H
        });
      }
      // handles responsive breakpoints
    }, {
      key: "componentDidMount",
      value: function() {
        var T = this;
        if (this.props.responsive) {
          var O = this.props.responsive.map(function(H) {
            return H.breakpoint;
          });
          O.sort(function(H, $) {
            return H - $;
          }), O.forEach(function(H, $) {
            var B;
            $ === 0 ? B = (0, i.default)({
              minWidth: 0,
              maxWidth: H
            }) : B = (0, i.default)({
              minWidth: O[$ - 1] + 1,
              maxWidth: H
            }), (0, l.canUseDOM)() && T.media(B, function() {
              T.setState({
                breakpoint: H
              });
            });
          });
          var W = (0, i.default)({
            minWidth: O.slice(-1)[0]
          });
          (0, l.canUseDOM)() && this.media(W, function() {
            T.setState({
              breakpoint: null
            });
          });
        }
      }
    }, {
      key: "componentWillUnmount",
      value: function() {
        this._responsiveMediaHandlers.forEach(function(T) {
          T.mql.removeListener(T.listener);
        });
      }
    }, {
      key: "render",
      value: function() {
        var T = this, O, W;
        this.state.breakpoint ? (W = this.props.responsive.filter(function(ne) {
          return ne.breakpoint === T.state.breakpoint;
        }), O = W[0].settings === "unslick" ? "unslick" : y(y(y({}, t.default), this.props), W[0].settings)) : O = y(y({}, t.default), this.props), O.centerMode && (O.slidesToScroll > 1 && process.env.NODE_ENV !== "production" && console.warn("slidesToScroll should be equal to 1 in centerMode, you are using ".concat(O.slidesToScroll)), O.slidesToScroll = 1), O.fade && (O.slidesToShow > 1 && process.env.NODE_ENV !== "production" && console.warn("slidesToShow should be equal to 1 when fade is true, you're using ".concat(O.slidesToShow)), O.slidesToScroll > 1 && process.env.NODE_ENV !== "production" && console.warn("slidesToScroll should be equal to 1 when fade is true, you're using ".concat(O.slidesToScroll)), O.slidesToShow = 1, O.slidesToScroll = 1);
        var H = e.default.Children.toArray(this.props.children);
        H = H.filter(function(ne) {
          return typeof ne == "string" ? !!ne.trim() : !!ne;
        }), O.variableWidth && (O.rows > 1 || O.slidesPerRow > 1) && (console.warn("variableWidth is not supported in case of rows > 1 or slidesPerRow > 1"), O.variableWidth = !1);
        for (var $ = [], B = null, q = 0; q < H.length; q += O.rows * O.slidesPerRow) {
          for (var je = [], K = q; K < q + O.rows * O.slidesPerRow; K += O.slidesPerRow) {
            for (var Ge = [], U = K; U < K + O.slidesPerRow && (O.variableWidth && H[U].props.style && (B = H[U].props.style.width), !(U >= H.length)); U += 1)
              Ge.push(/* @__PURE__ */ e.default.cloneElement(H[U], {
                key: 100 * q + 10 * K + U,
                tabIndex: -1,
                style: {
                  width: "".concat(100 / O.slidesPerRow, "%"),
                  display: "inline-block"
                }
              }));
            je.push(/* @__PURE__ */ e.default.createElement("div", {
              key: 10 * q + K
            }, Ge));
          }
          O.variableWidth ? $.push(/* @__PURE__ */ e.default.createElement("div", {
            key: q,
            style: {
              width: B
            }
          }, je)) : $.push(/* @__PURE__ */ e.default.createElement("div", {
            key: q
          }, je));
        }
        if (O === "unslick") {
          var Ut = "regular slider " + (this.props.className || "");
          return /* @__PURE__ */ e.default.createElement("div", {
            className: Ut
          }, H);
        } else $.length <= O.slidesToShow && (O.unslick = !0);
        return /* @__PURE__ */ e.default.createElement(n.InnerSlider, s({
          style: this.props.style,
          ref: this.innerSliderRefHandler
        }, (0, l.filterSettings)(O)), $);
      }
    }]), k;
  }(e.default.Component);
})(ct);
(function(r) {
  Object.defineProperty(r, "__esModule", {
    value: !0
  }), r.default = void 0;
  var e = n(ct);
  function n(i) {
    return i && i.__esModule ? i : { default: i };
  }
  r.default = e.default;
})(ut);
const qn = /* @__PURE__ */ Gt(ut), lt = 150, Bt = 1, Ft = 5, Bn = 4, Fn = /<br\s*\/?>/gi, st = "en", Re = {
  en: { readMore: "Read more", readLess: "Read less" },
  "pt-BR": { readMore: "Ler mais", readLess: "Ler menos" }
};
function Un(r) {
  return [r.text, r.content].filter((e) => typeof e == "string").map((e) => e.replace(Fn, `
`)).find((e) => e.trim() !== "") ?? null;
}
function Gn(r) {
  return Number.isInteger(r) && r >= Bt && r <= Ft;
}
function Xn({ onClick: r }) {
  return /* @__PURE__ */ z("button", { className: "slick-arrow slick-next", onClick: r, children: /* @__PURE__ */ z("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ z("path", { d: "M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" }) }) });
}
function Yn({ onClick: r }) {
  return /* @__PURE__ */ z("button", { className: "slick-arrow slick-prev", onClick: r, children: /* @__PURE__ */ z("svg", { width: "24", height: "24", viewBox: "0 0 24 24", fill: "currentColor", children: /* @__PURE__ */ z("path", { d: "M15.41 16.59L10.83 12l4.58-4.59L14 6l-6 6 6 6 1.41-1.41z" }) }) });
}
function Kn({ filled: r }) {
  return /* @__PURE__ */ z(
    "svg",
    {
      width: "20",
      height: "20",
      viewBox: "0 0 24 24",
      fill: r ? "#fbbc04" : "#e8eaed",
      className: r ? "star-filled" : "star-empty",
      children: /* @__PURE__ */ z("path", { d: "M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" })
    }
  );
}
function Vn({ review: r, isExpanded: e, onToggleExpand: n, strings: i }) {
  const { reviewer: t, starRating: l, comment: o } = r, a = o && o.length > lt, s = a && !e ? o.substring(0, lt) + "..." : o;
  return /* @__PURE__ */ G("div", { className: "review-card", children: [
    /* @__PURE__ */ G("div", { className: "review-header", children: [
      /* @__PURE__ */ z(
        "img",
        {
          src: t.profilePhotoUrl,
          alt: t.displayName,
          className: "review-avatar"
        }
      ),
      /* @__PURE__ */ z("div", { className: "review-name", children: t.displayName })
    ] }),
    /* @__PURE__ */ G("div", { className: "review-text", children: [
      s,
      a && /* @__PURE__ */ z(
        "button",
        {
          className: "read-more-btn",
          onClick: n,
          children: e ? i.readLess : i.readMore
        }
      )
    ] }),
    /* @__PURE__ */ G("div", { className: "review-footer", children: [
      /* @__PURE__ */ z("div", { className: "review-stars", children: [...Array(5)].map((c, y) => /* @__PURE__ */ z(Kn, { filled: y < l }, y)) }),
      /* @__PURE__ */ G("svg", { className: "google-logo", viewBox: "0 0 48 48", children: [
        /* @__PURE__ */ z("path", { fill: "#4285F4", d: "M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z" }),
        /* @__PURE__ */ z("path", { fill: "#34A853", d: "M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.10-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z" }),
        /* @__PURE__ */ z("path", { fill: "#FBBC05", d: "M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24c0 3.55.85 6.91 2.34 9.88l7.35-5.7z" }),
        /* @__PURE__ */ z("path", { fill: "#EA4335", d: "M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z" })
      ] })
    ] })
  ] });
}
function Qn({ currentSlide: r, slideCount: e }) {
  if (e >= 100)
    return /* @__PURE__ */ G("div", { className: "review-counter", children: [
      r + 1,
      " / ",
      e
    ] });
  const n = [];
  for (let i = 0; i < e; i++)
    n.push(
      /* @__PURE__ */ z(
        "span",
        {
          className: i === r ? "dot-active" : "dot-inactive",
          children: "•"
        },
        i
      )
    );
  return /* @__PURE__ */ z("div", { className: "review-dots", children: n });
}
function ei({ src: r, locale: e }) {
  const [n, i] = le(null), [t, l] = le(0), [o, a] = le(3), [s, c] = le(!1), y = Xe(null), d = Xe(null), m = Re[e] ?? Re[st];
  if (ie(() => {
    if (!Re[e]) {
      const u = e ? `Unknown locale "${e}"` : "No locale given";
      console.warn(`[ReviewsWidget] ${u}, falling back to "${st}"`);
    }
  }, [e]), ie(() => {
    const u = () => {
      const p = window.innerWidth;
      p <= 768 ? a(1) : p <= 1200 ? a(2) : a(3);
    };
    return u(), window.addEventListener("resize", u), () => window.removeEventListener("resize", u);
  }, []), ie(() => {
    if (!s) return;
    const u = (p) => {
      y.current && !y.current.contains(p.target) && c(!1);
    };
    return document.addEventListener("pointerdown", u), () => document.removeEventListener("pointerdown", u);
  }, [s]), ie(() => {
    var u;
    s || (u = d.current) == null || u.slickPlay();
  }, [s]), ie(() => {
    fetch(r).then((u) => {
      if (!u.ok)
        throw new Error(`HTTP ${u.status}: ${u.statusText}`);
      return u.json();
    }).then((u) => {
      const p = u.map((b) => ({ r: b, text: Un(b) })).filter(({ text: b }) => b !== null).map(({ r: b, text: j }) => ({
        name: b.name ?? b.authorName ?? b.reviewer_name ?? "Anonymous",
        stars: b.stars ?? b.rating,
        text: j,
        url: b.reviewUrl ?? b.authorUrl ?? b.review_url ?? null,
        photo: b.profilePhotoUrl ?? b.reviewerPhotoUrl ?? b.authorPhoto ?? b.reviewer_photo_url ?? null
      })), P = p.filter((b) => Gn(b.stars)), h = p.length - P.length;
      h > 0 && console.error(`[ReviewsWidget] Dropped ${h} review(s) without an integer rating ${Bt}-${Ft}`);
      const S = P.filter((b) => b.stars >= Bn);
      if (S.length === 0) {
        console.error(`[ReviewsWidget] No renderable reviews found in ${r}`);
        return;
      }
      i(S);
    }).catch((u) => {
      console.error("[ReviewsWidget] Error loading reviews:", u);
    });
  }, [r]), n === null) return null;
  const E = {
    dots: !1,
    infinite: !0,
    speed: 500,
    slidesToShow: o,
    slidesToScroll: 1,
    autoplay: !s,
    autoplaySpeed: 4e3,
    nextArrow: /* @__PURE__ */ z(Xn, {}),
    prevArrow: /* @__PURE__ */ z(Yn, {}),
    beforeChange: (u, p) => l(p)
  }, _ = n.map((u) => {
    let p;
    return u.photo ? p = u.photo : p = `https://api.dicebear.com/7.x/${Math.abs(u.name.split("").reduce((h, S) => h + S.charCodeAt(0), 0)) % 2 === 0 ? "shapes" : "thumbs"}/svg?seed=${encodeURIComponent(u.name)}`, {
      reviewId: u.url,
      reviewer: {
        displayName: u.name,
        profilePhotoUrl: p,
        isAnonymous: !1
      },
      starRating: u.stars,
      comment: u.text
    };
  });
  return /* @__PURE__ */ G("div", { className: "reviews-widget", ref: y, children: [
    /* @__PURE__ */ z(qn, { ref: d, ...E, children: _.map((u, p) => /* @__PURE__ */ z(
      Vn,
      {
        review: u,
        isExpanded: s,
        strings: m,
        onToggleExpand: () => c(!s)
      },
      p
    )) }),
    /* @__PURE__ */ z(Qn, { currentSlide: t, slideCount: n.length })
  ] });
}
export {
  ei as default
};
