import {
  Fragment,
  computed,
  createBaseVNode,
  createBlock,
  createCommentVNode,
  createElementBlock,
  createSlots,
  createTextVNode,
  createVNode,
  defineComponent,
  getCurrentInstance,
  getCurrentScope,
  guardReactiveProps,
  inject,
  nextTick,
  normalizeClass,
  normalizeProps,
  normalizeStyle,
  onMounted,
  onScopeDispose,
  onUnmounted,
  openBlock,
  provide,
  reactive,
  ref,
  renderList,
  renderSlot,
  resolveDynamicComponent,
  toDisplayString,
  toRef,
  toValue,
  unref,
  useSlots,
  watch,
  watchEffect,
  withCtx
} from "./chunk-6KNCG46H.js";

// node_modules/.pnpm/vue-demi@0.14.10_vue@3.5.40_typescript@7.0.2_/node_modules/vue-demi/lib/index.mjs
var isVue2 = false;

// node_modules/.pnpm/@vueuse+shared@10.11.1_vue@3.5.40_typescript@7.0.2_/node_modules/@vueuse/shared/index.mjs
function tryOnScopeDispose(fn2) {
  if (getCurrentScope()) {
    onScopeDispose(fn2);
    return true;
  }
  return false;
}
function toValue2(r) {
  return typeof r === "function" ? r() : unref(r);
}
var isClient = typeof window !== "undefined" && typeof document !== "undefined";
var isWorker = typeof WorkerGlobalScope !== "undefined" && globalThis instanceof WorkerGlobalScope;
var isIOS = getIsIOS();
function getIsIOS() {
  var _a, _b;
  return isClient && ((_a = window == null ? void 0 : window.navigator) == null ? void 0 : _a.userAgent) && (/iP(?:ad|hone|od)/.test(window.navigator.userAgent) || ((_b = window == null ? void 0 : window.navigator) == null ? void 0 : _b.maxTouchPoints) > 2 && /iPad|Macintosh/.test(window == null ? void 0 : window.navigator.userAgent));
}
function cacheStringFunction(fn2) {
  const cache = /* @__PURE__ */ Object.create(null);
  return (str) => {
    const hit = cache[str];
    return hit || (cache[str] = fn2(str));
  };
}
var hyphenateRE = /\B([A-Z])/g;
var hyphenate = cacheStringFunction((str) => str.replace(hyphenateRE, "-$1").toLowerCase());
var camelizeRE = /-(\w)/g;
var camelize = cacheStringFunction((str) => {
  return str.replace(camelizeRE, (_, c2) => c2 ? c2.toUpperCase() : "");
});
function identity(arg) {
  return arg;
}

// node_modules/.pnpm/@vueuse+core@10.11.1_vue@3.5.40_typescript@7.0.2_/node_modules/@vueuse/core/index.mjs
function unrefElement(elRef) {
  var _a;
  const plain = toValue2(elRef);
  return (_a = plain == null ? void 0 : plain.$el) != null ? _a : plain;
}
var defaultWindow = isClient ? window : void 0;
var defaultDocument = isClient ? window.document : void 0;
var defaultNavigator = isClient ? window.navigator : void 0;
var defaultLocation = isClient ? window.location : void 0;
function useMounted() {
  const isMounted = ref(false);
  const instance = getCurrentInstance();
  if (instance) {
    onMounted(() => {
      isMounted.value = true;
    }, isVue2 ? void 0 : instance);
  }
  return isMounted;
}
function useSupported(callback) {
  const isMounted = useMounted();
  return computed(() => {
    isMounted.value;
    return Boolean(callback());
  });
}
var _global = typeof globalThis !== "undefined" ? globalThis : typeof window !== "undefined" ? window : typeof global !== "undefined" ? global : typeof self !== "undefined" ? self : {};
var globalKey = "__vueuse_ssr_handlers__";
var handlers = getHandlers();
function getHandlers() {
  if (!(globalKey in _global))
    _global[globalKey] = _global[globalKey] || {};
  return _global[globalKey];
}
function useResizeObserver(target, callback, options = {}) {
  const { window: window2 = defaultWindow, ...observerOptions } = options;
  let observer;
  const isSupported = useSupported(() => window2 && "ResizeObserver" in window2);
  const cleanup = () => {
    if (observer) {
      observer.disconnect();
      observer = void 0;
    }
  };
  const targets = computed(() => Array.isArray(target) ? target.map((el) => unrefElement(el)) : [unrefElement(target)]);
  const stopWatch = watch(
    targets,
    (els) => {
      cleanup();
      if (isSupported.value && window2) {
        observer = new ResizeObserver(callback);
        for (const _el of els)
          _el && observer.observe(_el, observerOptions);
      }
    },
    { immediate: true, flush: "post" }
  );
  const stop = () => {
    cleanup();
    stopWatch();
  };
  tryOnScopeDispose(stop);
  return {
    isSupported,
    stop
  };
}
var defaultState = {
  x: 0,
  y: 0,
  pointerId: 0,
  pressure: 0,
  tiltX: 0,
  tiltY: 0,
  width: 0,
  height: 0,
  twist: 0,
  pointerType: null
};
var keys = Object.keys(defaultState);
var DEFAULT_UNITS = [
  { max: 6e4, value: 1e3, name: "second" },
  { max: 276e4, value: 6e4, name: "minute" },
  { max: 72e6, value: 36e5, name: "hour" },
  { max: 5184e5, value: 864e5, name: "day" },
  { max: 24192e5, value: 6048e5, name: "week" },
  { max: 28512e6, value: 2592e6, name: "month" },
  { max: Number.POSITIVE_INFINITY, value: 31536e6, name: "year" }
];
var _TransitionPresets = {
  easeInSine: [0.12, 0, 0.39, 0],
  easeOutSine: [0.61, 1, 0.88, 1],
  easeInOutSine: [0.37, 0, 0.63, 1],
  easeInQuad: [0.11, 0, 0.5, 0],
  easeOutQuad: [0.5, 1, 0.89, 1],
  easeInOutQuad: [0.45, 0, 0.55, 1],
  easeInCubic: [0.32, 0, 0.67, 0],
  easeOutCubic: [0.33, 1, 0.68, 1],
  easeInOutCubic: [0.65, 0, 0.35, 1],
  easeInQuart: [0.5, 0, 0.75, 0],
  easeOutQuart: [0.25, 1, 0.5, 1],
  easeInOutQuart: [0.76, 0, 0.24, 1],
  easeInQuint: [0.64, 0, 0.78, 0],
  easeOutQuint: [0.22, 1, 0.36, 1],
  easeInOutQuint: [0.83, 0, 0.17, 1],
  easeInExpo: [0.7, 0, 0.84, 0],
  easeOutExpo: [0.16, 1, 0.3, 1],
  easeInOutExpo: [0.87, 0, 0.13, 1],
  easeInCirc: [0.55, 0, 1, 0.45],
  easeOutCirc: [0, 0.55, 0.45, 1],
  easeInOutCirc: [0.85, 0, 0.15, 1],
  easeInBack: [0.36, 0, 0.66, -0.56],
  easeOutBack: [0.34, 1.56, 0.64, 1],
  easeInOutBack: [0.68, -0.6, 0.32, 1.6]
};
var TransitionPresets = Object.assign({}, { linear: identity }, _TransitionPresets);

// node_modules/.pnpm/@vueuse+gesture@2.0.0-beta.1_vue@3.5.40_typescript@7.0.2_/node_modules/@vueuse/gesture/dist/index.mjs
function supportsGestureEvents() {
  try {
    return "constructor" in GestureEvent;
  } catch (e) {
    return false;
  }
}
function supportsTouchEvents() {
  return typeof window !== "undefined" && "ontouchstart" in window;
}
function getEventTouches(event) {
  if ("pointerId" in event)
    return null;
  return event.type === "touchend" ? event.changedTouches : event.targetTouches;
}
function getTouchIds(event) {
  return Array.from(getEventTouches(event)).map((t) => t.identifier);
}
function getGenericEventData(event) {
  const buttons = "buttons" in event ? event.buttons : 0;
  const { shiftKey, altKey, metaKey, ctrlKey } = event;
  return { buttons, shiftKey, altKey, metaKey, ctrlKey };
}
var identity$1 = (xy) => xy;
function getPointerEventValues(event, transform = identity$1) {
  const touchEvents = getEventTouches(event);
  const { clientX, clientY } = touchEvents ? touchEvents[0] : event;
  return transform([clientX, clientY]);
}
function getTwoTouchesEventValues(event, pointerIds, transform = identity$1) {
  const [A, B2] = Array.from(event.touches).filter((t) => pointerIds.includes(t.identifier));
  if (!A || !B2)
    throw Error(`The event doesn't have two pointers matching the pointerIds`);
  const dx = B2.clientX - A.clientX;
  const dy = B2.clientY - A.clientY;
  const cx = (B2.clientX + A.clientX) / 2;
  const cy = (B2.clientY + A.clientY) / 2;
  const distance = Math.hypot(dx, dy);
  const angle = -(Math.atan2(dx, dy) * 180) / Math.PI;
  const values = transform([distance, angle]);
  const origin = transform([cx, cy]);
  return { values, origin };
}
function getScrollEventValues(event, transform = identity$1) {
  const {
    scrollX,
    scrollY,
    scrollLeft,
    scrollTop
  } = event.currentTarget;
  return transform([scrollX || scrollLeft || 0, scrollY || scrollTop || 0]);
}
var LINE_HEIGHT = 40;
var PAGE_HEIGHT = 800;
function getWheelEventValues(event, transform = identity$1) {
  let { deltaX, deltaY, deltaMode } = event;
  if (deltaMode === 1) {
    deltaX *= LINE_HEIGHT;
    deltaY *= LINE_HEIGHT;
  } else if (deltaMode === 2) {
    deltaX *= PAGE_HEIGHT;
    deltaY *= PAGE_HEIGHT;
  }
  return transform([deltaX, deltaY]);
}
function getWebkitGestureEventValues(event, transform = identity$1) {
  return transform([event.scale, event.rotation]);
}
function noop2() {
}
function chainFns(...fns) {
  if (fns.length === 0)
    return noop2;
  if (fns.length === 1)
    return fns[0];
  return function() {
    var result;
    for (let fn2 of fns) {
      result = fn2.apply(this, arguments) || result;
    }
    return result;
  };
}
function ensureVector(value, fallback) {
  if (value === void 0) {
    if (fallback === void 0) {
      throw new Error("Must define fallback value if undefined is expected");
    }
    value = fallback;
  }
  if (Array.isArray(value))
    return value;
  return [value, value];
}
function assignDefault(value, fallback) {
  return Object.assign({}, fallback, value || {});
}
function valueFn(v, ...args) {
  if (typeof v === "function") {
    return v(...args);
  } else {
    return v;
  }
}
function getInitial(mixed) {
  return {
    _active: false,
    _blocked: false,
    _intentional: [false, false],
    _movement: [0, 0],
    _initial: [0, 0],
    _bounds: [
      [-Infinity, Infinity],
      [-Infinity, Infinity]
    ],
    _lastEventType: void 0,
    _dragStarted: false,
    _dragPreventScroll: false,
    _dragIsTap: true,
    _dragDelayed: false,
    event: void 0,
    intentional: false,
    values: [0, 0],
    velocities: [0, 0],
    delta: [0, 0],
    movement: [0, 0],
    offset: [0, 0],
    lastOffset: [0, 0],
    direction: [0, 0],
    initial: [0, 0],
    previous: [0, 0],
    first: false,
    last: false,
    active: false,
    timeStamp: 0,
    startTime: 0,
    elapsedTime: 0,
    cancel: noop2,
    canceled: false,
    memo: void 0,
    args: void 0,
    ...mixed
  };
}
function getInitialState() {
  const shared = {
    hovering: false,
    scrolling: false,
    wheeling: false,
    dragging: false,
    moving: false,
    pinching: false,
    touches: 0,
    buttons: 0,
    down: false,
    shiftKey: false,
    altKey: false,
    metaKey: false,
    ctrlKey: false,
    locked: false
  };
  const drag = getInitial({
    _pointerId: void 0,
    axis: void 0,
    xy: [0, 0],
    vxvy: [0, 0],
    velocity: 0,
    distance: 0,
    tap: false,
    swipe: [0, 0]
  });
  const pinch = getInitial({
    _pointerIds: [],
    da: [0, 0],
    vdva: [0, 0],
    origin: void 0,
    turns: 0
  });
  const wheel = getInitial({
    axis: void 0,
    xy: [0, 0],
    vxvy: [0, 0],
    velocity: 0,
    distance: 0
  });
  const move = getInitial({
    axis: void 0,
    xy: [0, 0],
    vxvy: [0, 0],
    velocity: 0,
    distance: 0
  });
  const scroll = getInitial({
    axis: void 0,
    xy: [0, 0],
    vxvy: [0, 0],
    velocity: 0,
    distance: 0
  });
  return { shared, drag, pinch, wheel, move, scroll };
}
var Controller = class {
  constructor(classes) {
    this.classes = classes;
    this.pointerIds = /* @__PURE__ */ new Set();
    this.touchIds = /* @__PURE__ */ new Set();
    this.supportsTouchEvents = supportsTouchEvents();
    this.supportsGestureEvents = supportsGestureEvents();
    this.bind = (...args) => {
      const bindings = {};
      for (let RecognizerClass2 of this.classes)
        new RecognizerClass2(this, args).addBindings(bindings);
      for (let eventKey in this.nativeRefs) {
        addBindings(bindings, eventKey, (event) => this.nativeRefs[eventKey]({ ...this.state.shared, event, args }));
      }
      if (this.config.domTarget) {
        return updateDomListeners(this, bindings);
      } else {
        return getPropsListener(this, bindings);
      }
    };
    this.clean = () => {
      const { eventOptions, domTarget } = this.config;
      const _target = unref(domTarget);
      if (_target)
        removeListeners(_target, takeAll(this.domListeners), eventOptions);
      Object.values(this.timeouts).forEach(clearTimeout);
      clearAllWindowListeners(this);
    };
    this.classes = classes;
    this.state = getInitialState();
    this.timeouts = {};
    this.domListeners = [];
    this.windowListeners = {};
  }
};
function addEventIds(controller, event) {
  if ("pointerId" in event) {
    controller.pointerIds.add(event.pointerId);
  } else {
    controller.touchIds = new Set(getTouchIds(event));
  }
}
function removeEventIds(controller, event) {
  if ("pointerId" in event) {
    controller.pointerIds.delete(event.pointerId);
  } else {
    getTouchIds(event).forEach((id) => controller.touchIds.delete(id));
  }
}
function clearAllWindowListeners(controller) {
  const {
    config: { window: el, eventOptions },
    windowListeners
  } = controller;
  const _el = unref(el);
  if (!_el)
    return;
  for (let stateKey in windowListeners) {
    const handlers2 = windowListeners[stateKey];
    removeListeners(_el, handlers2, eventOptions);
  }
  controller.windowListeners = {};
}
function clearWindowListeners({ config, windowListeners }, stateKey, options = config.eventOptions) {
  const _window = unref(config.window);
  if (!_window)
    return;
  removeListeners(_window, windowListeners[stateKey], options);
  delete windowListeners[stateKey];
}
function updateWindowListeners({ config, windowListeners }, stateKey, listeners = [], options = config.eventOptions) {
  const _window = unref(config.window);
  if (!_window)
    return;
  removeListeners(_window, windowListeners[stateKey], options);
  addListeners(_window, windowListeners[stateKey] = listeners, options);
}
function updateDomListeners({ config, domListeners }, bindings) {
  const { eventOptions, domTarget } = config;
  const _target = unref(domTarget);
  if (!_target)
    throw new Error("domTarget must be defined");
  removeListeners(_target, takeAll(domListeners), eventOptions);
  for (let [key, fns] of Object.entries(bindings)) {
    const name = key.slice(2).toLowerCase();
    domListeners.push([name, chainFns(...fns)]);
  }
  addListeners(_target, domListeners, eventOptions);
}
function getPropsListener({ config }, bindings) {
  const props = {};
  const captureString = config.eventOptions.capture ? "Capture" : "";
  for (let [event, fns] of Object.entries(bindings)) {
    const fnsArray = Array.isArray(fns) ? fns : [fns];
    const key = event + captureString;
    props[key] = chainFns(...fnsArray);
  }
  return props;
}
function takeAll(array = []) {
  return array.splice(0, array.length);
}
function addBindings(bindings, name, fn2) {
  if (!bindings[name])
    bindings[name] = [];
  bindings[name].push(fn2);
}
function addListeners(el, listeners = [], options = {}) {
  if (!el)
    return;
  for (let [eventName, eventHandler] of listeners) {
    el.addEventListener(eventName, eventHandler, options);
  }
}
function removeListeners(el, listeners = [], options = {}) {
  if (!el)
    return;
  for (let [eventName, eventHandler] of listeners) {
    el.removeEventListener(eventName, eventHandler, options);
  }
}
function addV(v1, v2) {
  return v1.map((v, i) => v + v2[i]);
}
function subV(v1, v2) {
  return v1.map((v, i) => v - v2[i]);
}
function calculateDistance(movement) {
  return Math.hypot(...movement);
}
function calculateAllGeometry(movement, delta = movement) {
  const dl = calculateDistance(delta);
  const alpha = dl === 0 ? 0 : 1 / dl;
  const direction = delta.map((v) => alpha * v);
  const distance = calculateDistance(movement);
  return { distance, direction };
}
function calculateAllKinematics(movement, delta, dt2) {
  const dl = calculateDistance(delta);
  const alpha = dl === 0 ? 0 : 1 / dl;
  const beta = dt2 === 0 ? 0 : 1 / dt2;
  const velocity = beta * dl;
  const velocities = delta.map((v) => beta * v);
  const direction = delta.map((v) => alpha * v);
  const distance = calculateDistance(movement);
  return { velocities, velocity, distance, direction };
}
function sign(x) {
  if (Math.sign)
    return Math.sign(x);
  return Number(x > 0) - Number(x < 0) || +x;
}
function minMax(value, min, max) {
  return Math.max(min, Math.min(value, max));
}
function rubberband2(distance, constant) {
  return Math.pow(distance, constant * 5);
}
function rubberband(distance, dimension, constant) {
  if (dimension === 0 || Math.abs(dimension) === Infinity)
    return rubberband2(distance, constant);
  return distance * dimension * constant / (dimension + constant * distance);
}
function rubberbandIfOutOfBounds(position, min, max, constant = 0.15) {
  if (constant === 0)
    return minMax(position, min, max);
  if (position < min)
    return -rubberband(min - position, max - min, constant) + min;
  if (position > max)
    return +rubberband(position - max, max - min, constant) + max;
  return position;
}
var RecognizersMap = /* @__PURE__ */ new Map();
var identity2 = (xy) => xy;
var Recognizer = class {
  constructor(controller, args = []) {
    this.controller = controller;
    this.args = args;
    this.debounced = true;
    this.setTimeout = (callback, ms = 140, ...args2) => {
      clearTimeout(this.controller.timeouts[this.stateKey]);
      this.controller.timeouts[this.stateKey] = window.setTimeout(callback, ms, ...args2);
    };
    this.clearTimeout = () => {
      clearTimeout(this.controller.timeouts[this.stateKey]);
    };
    this.fireGestureHandler = (forceFlag = false) => {
      if (this.state._blocked) {
        if (!this.debounced) {
          this.state._active = false;
          this.clean();
        }
        return null;
      }
      if (!forceFlag && !this.state.intentional && !this.config.triggerAllEvents)
        return null;
      if (this.state.intentional) {
        const prev_active = this.state.active;
        const next_active = this.state._active;
        this.state.active = next_active;
        this.state.first = next_active && !prev_active;
        this.state.last = prev_active && !next_active;
        this.controller.state.shared[this.ingKey] = next_active;
      }
      const touches = this.controller.pointerIds.size || this.controller.touchIds.size;
      const down = this.controller.state.shared.buttons > 0 || touches > 0;
      const state = {
        ...this.controller.state.shared,
        ...this.state,
        ...this.mapStateValues(this.state),
        locked: !!document.pointerLockElement,
        touches,
        down
      };
      const newMemo = this.handler(state);
      this.state.memo = newMemo !== void 0 ? newMemo : this.state.memo;
      return state;
    };
    this.controller = controller;
    this.args = args;
  }
  get config() {
    return this.controller.config[this.stateKey];
  }
  get enabled() {
    return this.controller.config.enabled && this.config.enabled;
  }
  get state() {
    return this.controller.state[this.stateKey];
  }
  get handler() {
    return this.controller.handlers[this.stateKey];
  }
  get transform() {
    return this.config.transform || this.controller.config.transform || identity2;
  }
  updateSharedState(sharedState) {
    Object.assign(this.controller.state.shared, sharedState);
  }
  updateGestureState(gestureState) {
    Object.assign(this.state, gestureState);
  }
  checkIntentionality(_intentional, _movement) {
    return { _intentional, _blocked: false };
  }
  getMovement(values) {
    const { rubberband: rubberband3, threshold: T } = this.config;
    const {
      _bounds,
      _initial,
      _active,
      _intentional: wasIntentional,
      lastOffset,
      movement: prevMovement
    } = this.state;
    const M = this.getInternalMovement(values, this.state);
    const _T = this.transform(T).map(Math.abs);
    const i0 = wasIntentional[0] === false ? getIntentionalDisplacement(M[0], _T[0]) : wasIntentional[0];
    const i1 = wasIntentional[1] === false ? getIntentionalDisplacement(M[1], _T[1]) : wasIntentional[1];
    const intentionalityCheck = this.checkIntentionality([i0, i1], M);
    if (intentionalityCheck._blocked) {
      return { ...intentionalityCheck, _movement: M, delta: [0, 0] };
    }
    const _intentional = intentionalityCheck._intentional;
    const _movement = M;
    let movement = [
      _intentional[0] !== false ? M[0] - _intentional[0] : 0,
      _intentional[1] !== false ? M[1] - _intentional[1] : 0
    ];
    const offset = addV(movement, lastOffset);
    const _rubberband = _active ? rubberband3 : [0, 0];
    movement = computeRubberband(_bounds, addV(movement, _initial), _rubberband);
    return {
      ...intentionalityCheck,
      intentional: _intentional[0] !== false || _intentional[1] !== false,
      _initial,
      _movement,
      movement,
      values,
      offset: computeRubberband(_bounds, offset, _rubberband),
      delta: subV(movement, prevMovement)
    };
  }
  clean() {
    this.clearTimeout();
  }
};
function getIntentionalDisplacement(movement, threshold) {
  if (Math.abs(movement) >= threshold) {
    return sign(movement) * threshold;
  } else {
    return false;
  }
}
function computeRubberband(bounds, [Vx, Vy], [Rx, Ry]) {
  const [[X1, X2], [Y1, Y2]] = bounds;
  return [
    rubberbandIfOutOfBounds(Vx, X1, X2, Rx),
    rubberbandIfOutOfBounds(Vy, Y1, Y2, Ry)
  ];
}
function getGenericPayload({ state }, event, isStartEvent) {
  const { timeStamp, type: _lastEventType } = event;
  const previous = state.values;
  const elapsedTime = isStartEvent ? 0 : timeStamp - state.startTime;
  return { _lastEventType, event, timeStamp, elapsedTime, previous };
}
function getStartGestureState({ state, config, stateKey, args }, values, event) {
  const offset = state.offset;
  const startTime = event.timeStamp;
  const { initial, bounds } = config;
  const _state = {
    ...getInitialState()[stateKey],
    _active: true,
    args,
    values,
    initial: values,
    offset,
    lastOffset: offset,
    startTime
  };
  return {
    ..._state,
    _initial: valueFn(initial, _state),
    _bounds: valueFn(bounds, _state)
  };
}
var CoordinatesRecognizer = class extends Recognizer {
  getInternalMovement(values, state) {
    return subV(values, state.initial);
  }
  checkIntentionality(_intentional, _movement) {
    if (_intentional[0] === false && _intentional[1] === false) {
      return { _intentional, axis: this.state.axis };
    }
    const [absX, absY] = _movement.map(Math.abs);
    const axis = this.state.axis || (absX > absY ? "x" : absX < absY ? "y" : void 0);
    if (!this.config.axis && !this.config.lockDirection)
      return { _intentional, _blocked: false, axis };
    if (!axis)
      return { _intentional: [false, false], _blocked: false, axis };
    if (!!this.config.axis && axis !== this.config.axis)
      return { _intentional, _blocked: true, axis };
    _intentional[axis === "x" ? 1 : 0] = false;
    return { _intentional, _blocked: false, axis };
  }
  getKinematics(values, event) {
    const state = this.getMovement(values);
    if (!state._blocked) {
      const dt2 = event.timeStamp - this.state.timeStamp;
      Object.assign(state, calculateAllKinematics(state.movement, state.delta, dt2));
    }
    return state;
  }
  mapStateValues(state) {
    return { xy: state.values, vxvy: state.velocities };
  }
};
var TAP_DISTANCE_THRESHOLD = 3;
function persistEvent(event) {
  "persist" in event && typeof event.persist === "function" && event.persist();
}
var DragRecognizer = class extends CoordinatesRecognizer {
  constructor() {
    super(...arguments);
    this.ingKey = "dragging";
    this.stateKey = "drag";
    this.setPointerCapture = (event) => {
      if (this.config.useTouch || document.pointerLockElement)
        return;
      const { target, pointerId } = event;
      if (target && "setPointerCapture" in target) {
        target.setPointerCapture(pointerId);
      }
      this.updateGestureState({
        _dragTarget: target,
        _dragPointerId: pointerId
      });
    };
    this.releasePointerCapture = () => {
      if (this.config.useTouch || document.pointerLockElement)
        return;
      const { _dragTarget, _dragPointerId } = this.state;
      if (_dragPointerId && _dragTarget && "releasePointerCapture" in _dragTarget) {
        if (!("hasPointerCapture" in _dragTarget) || _dragTarget.hasPointerCapture(_dragPointerId))
          try {
            _dragTarget.releasePointerCapture(_dragPointerId);
          } catch (e) {
          }
      }
    };
    this.preventScroll = (event) => {
      if (this.state._dragPreventScroll && event.cancelable) {
        event.preventDefault();
      }
    };
    this.getEventId = (event) => {
      if (this.config.useTouch)
        return event.changedTouches[0].identifier;
      return event.pointerId;
    };
    this.isValidEvent = (event) => {
      return this.state._pointerId === this.getEventId(event);
    };
    this.shouldPreventWindowScrollY = this.config.preventWindowScrollY && this.controller.supportsTouchEvents;
    this.setUpWindowScrollDetection = (event) => {
      persistEvent(event);
      updateWindowListeners(this.controller, this.stateKey, [
        ["touchmove", this.preventScroll],
        ["touchend", this.clean.bind(this)],
        ["touchcancel", this.clean.bind(this)]
      ], { passive: false });
      this.setTimeout(this.startDrag.bind(this), 250, event);
    };
    this.setUpDelayedDragTrigger = (event) => {
      this.state._dragDelayed = true;
      persistEvent(event);
      this.setTimeout(this.startDrag.bind(this), this.config.delay, event);
    };
    this.setStartState = (event) => {
      const values = getPointerEventValues(event, this.transform);
      this.updateSharedState(getGenericEventData(event));
      this.updateGestureState({
        ...getStartGestureState(this, values, event),
        ...getGenericPayload(this, event, true),
        _pointerId: this.getEventId(event)
      });
      this.updateGestureState(this.getMovement(values));
    };
    this.onDragStart = (event) => {
      addEventIds(this.controller, event);
      if (!this.enabled || this.state._active)
        return;
      this.setStartState(event);
      this.setPointerCapture(event);
      if (this.shouldPreventWindowScrollY)
        this.setUpWindowScrollDetection(event);
      else if (this.config.delay > 0)
        this.setUpDelayedDragTrigger(event);
      else
        this.startDrag(event, true);
    };
    this.onDragChange = (event) => {
      if (this.state.canceled || !this.state._active || !this.isValidEvent(event) || this.state._lastEventType === event.type && event.timeStamp === this.state.timeStamp)
        return;
      let values;
      if (document.pointerLockElement) {
        const { movementX, movementY } = event;
        values = addV(this.transform([movementX, movementY]), this.state.values);
      } else
        values = getPointerEventValues(event, this.transform);
      const kinematics = this.getKinematics(values, event);
      if (!this.state._dragStarted) {
        if (this.state._dragDelayed) {
          this.startDrag(event);
          return;
        }
        if (this.shouldPreventWindowScrollY) {
          if (!this.state._dragPreventScroll && kinematics.axis) {
            if (kinematics.axis === "x") {
              this.startDrag(event);
            } else {
              this.state._active = false;
              return;
            }
          } else
            return;
        } else
          return;
      }
      const genericEventData = getGenericEventData(event);
      this.updateSharedState(genericEventData);
      const genericPayload = getGenericPayload(this, event);
      const realDistance = calculateDistance(kinematics._movement);
      let { _dragIsTap } = this.state;
      if (_dragIsTap && realDistance >= TAP_DISTANCE_THRESHOLD)
        _dragIsTap = false;
      this.updateGestureState({ ...genericPayload, ...kinematics, _dragIsTap });
      this.fireGestureHandler();
    };
    this.onDragEnd = (event) => {
      removeEventIds(this.controller, event);
      if (!this.isValidEvent(event))
        return;
      this.clean();
      if (!this.state._active)
        return;
      this.state._active = false;
      const tap = this.state._dragIsTap;
      const [vx, vy] = this.state.velocities;
      const [mx, my] = this.state.movement;
      const [ix, iy] = this.state._intentional;
      const [svx, svy] = this.config.swipeVelocity;
      const [sx, sy] = this.config.swipeDistance;
      const sd = this.config.swipeDuration;
      const endState = {
        ...getGenericPayload(this, event),
        ...this.getMovement(this.state.values)
      };
      const swipe = [0, 0];
      if (endState.elapsedTime < sd) {
        if (ix !== false && Math.abs(vx) > svx && Math.abs(mx) > sx)
          swipe[0] = sign(vx);
        if (iy !== false && Math.abs(vy) > svy && Math.abs(my) > sy)
          swipe[1] = sign(vy);
      }
      this.updateSharedState({ buttons: 0 });
      this.updateGestureState({ ...endState, tap, swipe });
      this.fireGestureHandler(this.config.filterTaps && tap === true);
    };
    this.clean = () => {
      super.clean();
      this.state._dragStarted = false;
      this.releasePointerCapture();
      clearWindowListeners(this.controller, this.stateKey);
    };
    this.onCancel = () => {
      if (this.state.canceled)
        return;
      this.updateGestureState({ canceled: true, _active: false });
      this.updateSharedState({ buttons: 0 });
      nextTick(this.fireGestureHandler);
    };
    this.onClick = (event) => {
      if (!this.state._dragIsTap)
        event.stopPropagation();
    };
  }
  startDrag(event, onDragIsStart = false) {
    if (!this.state._active || this.state._dragStarted)
      return;
    if (!onDragIsStart)
      this.setStartState(event);
    this.updateGestureState({
      _dragStarted: true,
      _dragPreventScroll: true,
      cancel: this.onCancel
    });
    this.clearTimeout();
    this.fireGestureHandler();
  }
  addBindings(bindings) {
    if (this.config.useTouch) {
      addBindings(bindings, "onTouchStart", this.onDragStart);
      addBindings(bindings, "onTouchMove", this.onDragChange);
      addBindings(bindings, "onTouchEnd", this.onDragEnd);
      addBindings(bindings, "onTouchCancel", this.onDragEnd);
    } else {
      addBindings(bindings, "onPointerDown", this.onDragStart);
      addBindings(bindings, "onPointerMove", this.onDragChange);
      addBindings(bindings, "onPointerUp", this.onDragEnd);
      addBindings(bindings, "onPointerCancel", this.onDragEnd);
    }
    if (this.config.filterTaps) {
      const handler = this.controller.config.eventOptions.capture ? "onClick" : "onClickCapture";
      addBindings(bindings, handler, this.onClick);
    }
  }
};
function memoizeOne(resultFn, isEqual2) {
  let lastThis;
  let lastArgs = [];
  let lastResult;
  let calledOnce = false;
  function memoized(...newArgs) {
    if (calledOnce && lastThis === this && isEqual2(newArgs, lastArgs)) {
      return lastResult;
    }
    lastResult = resultFn.apply(this, newArgs);
    calledOnce = true;
    lastThis = this;
    lastArgs = newArgs;
    return lastResult;
  }
  return memoized;
}
function equal(a, b) {
  if (a === b)
    return true;
  if (a && b && typeof a == "object" && typeof b == "object") {
    if (a.constructor !== b.constructor)
      return false;
    let length, i, keys2;
    if (Array.isArray(a)) {
      length = a.length;
      if (length !== b.length)
        return false;
      for (i = length; i-- !== 0; )
        if (!equal(a[i], b[i]))
          return false;
      return true;
    }
    let it2;
    if (typeof Map === "function" && a instanceof Map && b instanceof Map) {
      if (a.size !== b.size)
        return false;
      it2 = a.entries();
      while (!(i = it2.next()).done)
        if (!b.has(i.value[0]))
          return false;
      it2 = a.entries();
      while (!(i = it2.next()).done)
        if (!equal(i.value[1], b.get(i.value[0])))
          return false;
      return true;
    }
    if (typeof Set === "function" && a instanceof Set && b instanceof Set) {
      if (a.size !== b.size)
        return false;
      it2 = a.entries();
      while (!(i = it2.next()).done)
        if (!b.has(i.value[0]))
          return false;
      return true;
    }
    if (a.constructor === RegExp)
      return a.source === b.source && a.flags === b.flags;
    if (a.valueOf !== Object.prototype.valueOf)
      return a.valueOf() === b.valueOf();
    if (a.toString !== Object.prototype.toString)
      return a.toString() === b.toString();
    keys2 = Object.keys(a);
    length = keys2.length;
    if (length !== Object.keys(b).length)
      return false;
    for (i = length; i-- !== 0; )
      if (!Object.prototype.hasOwnProperty.call(b, keys2[i]))
        return false;
    if (typeof Element !== "undefined" && a instanceof Element)
      return false;
    for (i = length; i-- !== 0; ) {
      if (keys2[i] === "_owner" && a.$$typeof)
        continue;
      if (!equal(a[keys2[i]], b[keys2[i]]))
        return false;
    }
    return true;
  }
  return a !== a && b !== b;
}
function isEqual(a, b) {
  try {
    return equal(a, b);
  } catch (error) {
    if ((error.message || "").match(/stack|recursion/i)) {
      console.warn("react-fast-compare cannot handle circular refs");
      return false;
    }
    throw error;
  }
}
function resolveWith(config = {}, resolvers) {
  const result = {};
  for (const [key, resolver] of Object.entries(resolvers))
    switch (typeof resolver) {
      case "function":
        result[key] = resolver.call(result, config[key], key, config);
        break;
      case "object":
        result[key] = resolveWith(config[key], resolver);
        break;
      case "boolean":
        if (resolver)
          result[key] = config[key];
        break;
    }
  return result;
}
var DEFAULT_DRAG_DELAY = 180;
var DEFAULT_RUBBERBAND = 0.15;
var DEFAULT_SWIPE_VELOCITY = 0.5;
var DEFAULT_SWIPE_DISTANCE = 50;
var DEFAULT_SWIPE_DURATION = 250;
var InternalGestureOptionsNormalizers = {
  threshold(value = 0) {
    return ensureVector(value);
  },
  rubberband(value = 0) {
    switch (value) {
      case true:
        return ensureVector(DEFAULT_RUBBERBAND);
      case false:
        return ensureVector(0);
      default:
        return ensureVector(value);
    }
  },
  enabled(value = true) {
    return value;
  },
  triggerAllEvents(value = false) {
    return value;
  },
  initial(value = 0) {
    if (typeof value === "function")
      return value;
    return ensureVector(value);
  },
  transform: true
};
var InternalCoordinatesOptionsNormalizers = {
  ...InternalGestureOptionsNormalizers,
  axis: true,
  lockDirection(value = false) {
    return value;
  },
  bounds(value = {}) {
    if (typeof value === "function")
      return (state) => InternalCoordinatesOptionsNormalizers.bounds(value(state));
    const {
      left = -Infinity,
      right = Infinity,
      top = -Infinity,
      bottom = Infinity
    } = value;
    return [
      [left, right],
      [top, bottom]
    ];
  }
};
var isBrowser = typeof window !== "undefined" && window.document && window.document.createElement;
var InternalGenericOptionsNormalizers = {
  enabled(value = true) {
    return value;
  },
  domTarget: true,
  window(value = isBrowser ? window : void 0) {
    return value;
  },
  eventOptions({ passive = true, capture = false } = {}) {
    return { passive, capture };
  },
  transform: true
};
var InternalDistanceAngleOptionsNormalizers = {
  ...InternalGestureOptionsNormalizers,
  bounds(_value, _key, { distanceBounds = {}, angleBounds = {} }) {
    const _distanceBounds = (state) => {
      const D = assignDefault(valueFn(distanceBounds, state), {
        min: -Infinity,
        max: Infinity
      });
      return [D.min, D.max];
    };
    const _angleBounds = (state) => {
      const A = assignDefault(valueFn(angleBounds, state), {
        min: -Infinity,
        max: Infinity
      });
      return [A.min, A.max];
    };
    if (typeof distanceBounds !== "function" && typeof angleBounds !== "function")
      return [_distanceBounds(), _angleBounds()];
    return (state) => [_distanceBounds(state), _angleBounds(state)];
  }
};
var InternalDragOptionsNormalizers = {
  ...InternalCoordinatesOptionsNormalizers,
  useTouch(value = true) {
    return value && supportsTouchEvents();
  },
  preventWindowScrollY(value = false) {
    return value;
  },
  threshold(v, _k, { filterTaps = false, lockDirection = false, axis = void 0 }) {
    const A = ensureVector(v, filterTaps ? 3 : lockDirection ? 1 : axis ? 1 : 0);
    this.filterTaps = filterTaps;
    return A;
  },
  swipeVelocity(v = DEFAULT_SWIPE_VELOCITY) {
    return ensureVector(v);
  },
  swipeDistance(v = DEFAULT_SWIPE_DISTANCE) {
    return ensureVector(v);
  },
  swipeDuration(value = DEFAULT_SWIPE_DURATION) {
    return value;
  },
  delay(value = 0) {
    switch (value) {
      case true:
        return DEFAULT_DRAG_DELAY;
      case false:
        return 0;
      default:
        return value;
    }
  }
};
function getInternalGenericOptions(config) {
  return resolveWith(config, InternalGenericOptionsNormalizers);
}
function getInternalCoordinatesOptions(config = {}) {
  return resolveWith(config, InternalCoordinatesOptionsNormalizers);
}
function getInternalDistanceAngleOptions(config = {}) {
  return resolveWith(config, InternalDistanceAngleOptionsNormalizers);
}
function getInternalDragOptions(config = {}) {
  return resolveWith(config, InternalDragOptionsNormalizers);
}
function _buildDragConfig({
  domTarget,
  eventOptions,
  window: window2,
  enabled,
  ...rest
}) {
  const opts = getInternalGenericOptions({
    domTarget,
    eventOptions,
    window: window2,
    enabled
  });
  opts.drag = getInternalDragOptions(rest);
  return opts;
}
function buildComplexConfig(config, actions = /* @__PURE__ */ new Set()) {
  const {
    drag,
    wheel,
    move,
    scroll,
    pinch,
    hover,
    eventOptions,
    window: window2,
    transform,
    domTarget,
    enabled
  } = config;
  const mergedConfig = getInternalGenericOptions({
    domTarget,
    eventOptions,
    transform,
    window: window2,
    enabled
  });
  if (actions.has("onDrag"))
    mergedConfig.drag = getInternalDragOptions(drag);
  if (actions.has("onWheel"))
    mergedConfig.wheel = getInternalCoordinatesOptions(wheel);
  if (actions.has("onScroll"))
    mergedConfig.scroll = getInternalCoordinatesOptions(scroll);
  if (actions.has("onMove"))
    mergedConfig.move = getInternalCoordinatesOptions(move);
  if (actions.has("onPinch"))
    mergedConfig.pinch = getInternalDistanceAngleOptions(pinch);
  if (actions.has("onHover"))
    mergedConfig.hover = { enabled: true, ...hover };
  return mergedConfig;
}
function useRecognizers(handlers2, config, nativeHandlers = {}) {
  const classes = resolveClasses(handlers2);
  const controller = new Controller(classes);
  controller.config = config;
  controller.handlers = handlers2;
  controller.nativeRefs = nativeHandlers;
  if (getCurrentInstance() && !config.manual) {
    onMounted(controller.bind);
    onUnmounted(controller.clean);
  }
  return controller;
}
function resolveClasses(internalHandlers) {
  const classes = /* @__PURE__ */ new Set();
  if (internalHandlers.drag)
    classes.add(RecognizersMap.get("drag"));
  if (internalHandlers.wheel)
    classes.add(RecognizersMap.get("wheel"));
  if (internalHandlers.scroll)
    classes.add(RecognizersMap.get("scroll"));
  if (internalHandlers.move)
    classes.add(RecognizersMap.get("move"));
  if (internalHandlers.pinch)
    classes.add(RecognizersMap.get("pinch"));
  if (internalHandlers.hover)
    classes.add(RecognizersMap.get("hover"));
  return classes;
}
function useDrag(handler, config = {}) {
  RecognizersMap.set("drag", DragRecognizer);
  const buildDragConfig = ref();
  if (!buildDragConfig.value) {
    buildDragConfig.value = memoizeOne(_buildDragConfig, isEqual);
  }
  return useRecognizers({ drag: handler }, buildDragConfig.value(config));
}
var MoveRecognizer = class extends CoordinatesRecognizer {
  constructor() {
    super(...arguments);
    this.ingKey = "moving";
    this.stateKey = "move";
    this.debounced = true;
    this.onMove = (event) => {
      if (!this.enabled)
        return;
      this.setTimeout(this.onMoveEnd);
      if (!this.state._active)
        this.onMoveStart(event);
      else
        this.onMoveChange(event);
    };
    this.onMoveStart = (event) => {
      this.updateSharedState(getGenericEventData(event));
      const values = getPointerEventValues(event, this.transform);
      this.updateGestureState({
        ...getStartGestureState(this, values, event),
        ...getGenericPayload(this, event, true)
      });
      this.updateGestureState(this.getMovement(values));
      this.fireGestureHandler();
    };
    this.onMoveChange = (event) => {
      this.updateSharedState(getGenericEventData(event));
      const values = getPointerEventValues(event, this.transform);
      this.updateGestureState({
        ...getGenericPayload(this, event),
        ...this.getKinematics(values, event)
      });
      this.fireGestureHandler();
    };
    this.onMoveEnd = () => {
      this.clean();
      if (!this.state._active)
        return;
      const values = this.state.values;
      this.updateGestureState(this.getMovement(values));
      this.updateGestureState({ velocities: [0, 0], velocity: 0, _active: false });
      this.fireGestureHandler();
    };
    this.hoverTransform = () => {
      return this.controller.config.hover.transform || this.controller.config.transform;
    };
    this.onPointerEnter = (event) => {
      this.controller.state.shared.hovering = true;
      if (!this.controller.config.enabled)
        return;
      if (this.controller.config.hover.enabled) {
        const values = getPointerEventValues(event, this.hoverTransform());
        const state = {
          ...this.controller.state.shared,
          ...this.state,
          ...getGenericPayload(this, event, true),
          args: this.args,
          values,
          active: true,
          hovering: true
        };
        this.controller.handlers.hover({
          ...state,
          ...this.mapStateValues(state)
        });
      }
      if ("move" in this.controller.handlers)
        this.onMoveStart(event);
    };
    this.onPointerLeave = (event) => {
      this.controller.state.shared.hovering = false;
      if ("move" in this.controller.handlers)
        this.onMoveEnd();
      if (!this.controller.config.hover.enabled)
        return;
      const values = getPointerEventValues(event, this.hoverTransform());
      const state = {
        ...this.controller.state.shared,
        ...this.state,
        ...getGenericPayload(this, event),
        args: this.args,
        values,
        active: false
      };
      this.controller.handlers.hover({ ...state, ...this.mapStateValues(state) });
    };
  }
  addBindings(bindings) {
    if ("move" in this.controller.handlers) {
      addBindings(bindings, "onPointerMove", this.onMove);
    }
    if ("hover" in this.controller.handlers) {
      addBindings(bindings, "onPointerEnter", this.onPointerEnter);
      addBindings(bindings, "onPointerLeave", this.onPointerLeave);
    }
  }
};
var DistanceAngleRecognizer = class extends Recognizer {
  getInternalMovement(values, state) {
    const prev_a = state.values[1];
    let [d, a = prev_a] = values;
    let delta_a = a - prev_a;
    let next_turns = state.turns;
    if (Math.abs(delta_a) > 270)
      next_turns += sign(delta_a);
    return subV([d, a - 360 * next_turns], state.initial);
  }
  getKinematics(values, event) {
    const state = this.getMovement(values);
    const turns = (values[1] - state._movement[1] - this.state.initial[1]) / 360;
    const dt2 = event.timeStamp - this.state.timeStamp;
    const { distance, velocity, ...kinematics } = calculateAllKinematics(state.movement, state.delta, dt2);
    return { turns, ...state, ...kinematics };
  }
  mapStateValues(state) {
    return { da: state.values, vdva: state.velocities };
  }
};
var ZOOM_CONSTANT = 7;
var WEBKIT_DISTANCE_SCALE_FACTOR = 260;
var PinchRecognizer = class extends DistanceAngleRecognizer {
  constructor() {
    super(...arguments);
    this.ingKey = "pinching";
    this.stateKey = "pinch";
    this.onPinchStart = (event) => {
      addEventIds(this.controller, event);
      const touchIds = this.controller.touchIds;
      if (!this.enabled)
        return;
      if (this.state._active) {
        if (this.state._pointerIds.every((id) => touchIds.has(id)))
          return;
      }
      if (touchIds.size < 2)
        return;
      const _pointerIds = Array.from(touchIds).slice(0, 2);
      const { values, origin } = getTwoTouchesEventValues(event, _pointerIds, this.transform);
      this.updateSharedState(getGenericEventData(event));
      this.updateGestureState({
        ...getStartGestureState(this, values, event),
        ...getGenericPayload(this, event, true),
        _pointerIds,
        cancel: this.onCancel,
        origin
      });
      this.updateGestureState(this.getMovement(values));
      this.fireGestureHandler();
    };
    this.onPinchChange = (event) => {
      const { canceled, _active } = this.state;
      if (canceled || !_active || event.timeStamp === this.state.timeStamp)
        return;
      const genericEventData = getGenericEventData(event);
      this.updateSharedState(genericEventData);
      try {
        const { values, origin } = getTwoTouchesEventValues(event, this.state._pointerIds, this.transform);
        const kinematics = this.getKinematics(values, event);
        this.updateGestureState({
          ...getGenericPayload(this, event),
          ...kinematics,
          origin
        });
        this.fireGestureHandler();
      } catch (e) {
        this.onPinchEnd(event);
      }
    };
    this.onPinchEnd = (event) => {
      removeEventIds(this.controller, event);
      const pointerIds = getTouchIds(event);
      if (this.state._pointerIds.every((id) => !pointerIds.includes(id)))
        return;
      this.clean();
      if (!this.state._active)
        return;
      this.updateGestureState({
        ...getGenericPayload(this, event),
        ...this.getMovement(this.state.values),
        _active: false
      });
      this.fireGestureHandler();
    };
    this.onCancel = () => {
      if (this.state.canceled)
        return;
      this.updateGestureState({ _active: false, canceled: true });
      this.fireGestureHandler();
    };
    this.onGestureStart = (event) => {
      if (!this.enabled)
        return;
      event.preventDefault();
      const values = getWebkitGestureEventValues(event, this.transform);
      this.updateSharedState(getGenericEventData(event));
      this.updateGestureState({
        ...getStartGestureState(this, values, event),
        ...getGenericPayload(this, event, true),
        origin: [event.clientX, event.clientY],
        cancel: this.onCancel
      });
      this.updateGestureState(this.getMovement(values));
      this.fireGestureHandler();
    };
    this.onGestureChange = (event) => {
      const { canceled, _active } = this.state;
      if (canceled || !_active)
        return;
      event.preventDefault();
      const genericEventData = getGenericEventData(event);
      this.updateSharedState(genericEventData);
      const values = getWebkitGestureEventValues(event, this.transform);
      values[0] = (values[0] - this.state.event.scale) * WEBKIT_DISTANCE_SCALE_FACTOR + this.state.values[0];
      const kinematics = this.getKinematics(values, event);
      this.updateGestureState({
        ...getGenericPayload(this, event),
        ...kinematics,
        origin: [event.clientX, event.clientY]
      });
      this.fireGestureHandler();
    };
    this.onGestureEnd = (event) => {
      this.clean();
      if (!this.state._active)
        return;
      this.updateGestureState({
        ...getGenericPayload(this, event),
        ...this.getMovement(this.state.values),
        _active: false,
        origin: [event.clientX, event.clientY]
      });
      this.fireGestureHandler();
    };
    this.wheelShouldRun = (event) => {
      return this.enabled && event.ctrlKey;
    };
    this.getWheelValuesFromEvent = (event) => {
      const [, delta_d] = getWheelEventValues(event, this.transform);
      const {
        values: [prev_d, prev_a]
      } = this.state;
      const d = prev_d - delta_d * ZOOM_CONSTANT;
      const a = prev_a !== void 0 ? prev_a : 0;
      return {
        values: [d, a],
        origin: [event.clientX, event.clientY],
        delta: [0, delta_d]
      };
    };
    this.onWheel = (event) => {
      if (!this.wheelShouldRun(event))
        return;
      this.setTimeout(this.onWheelEnd);
      if (!this.state._active)
        this.onWheelStart(event);
      else
        this.onWheelChange(event);
    };
    this.onWheelStart = (event) => {
      const { values, delta, origin } = this.getWheelValuesFromEvent(event);
      if (event.cancelable)
        event.preventDefault();
      else if (true) {
        console.warn("To properly support zoom on trackpads, try using the `domTarget` option and `config.eventOptions.passive` set to `false`. This message will only appear in development mode.");
      }
      this.updateSharedState(getGenericEventData(event));
      this.updateGestureState({
        ...getStartGestureState(this, values, event),
        ...getGenericPayload(this, event, true),
        initial: this.state.values,
        offset: values,
        delta,
        origin
      });
      this.updateGestureState(this.getMovement(values));
      this.fireGestureHandler();
    };
    this.onWheelChange = (event) => {
      if (event.cancelable)
        event.preventDefault();
      this.updateSharedState(getGenericEventData(event));
      const { values, origin, delta } = this.getWheelValuesFromEvent(event);
      this.updateGestureState({
        ...getGenericPayload(this, event),
        ...this.getKinematics(values, event),
        origin,
        delta
      });
      this.fireGestureHandler();
    };
    this.onWheelEnd = () => {
      this.clean();
      if (!this.state._active)
        return;
      this.state._active = false;
      this.updateGestureState(this.getMovement(this.state.values));
      this.fireGestureHandler();
    };
  }
  addBindings(bindings) {
    if (this.controller.config.domTarget && !this.controller.supportsTouchEvents && this.controller.supportsGestureEvents) {
      addBindings(bindings, "onGestureStart", this.onGestureStart);
      addBindings(bindings, "onGestureChange", this.onGestureChange);
      addBindings(bindings, "onGestureEnd", this.onGestureEnd);
    } else {
      addBindings(bindings, "onTouchStart", this.onPinchStart);
      addBindings(bindings, "onTouchMove", this.onPinchChange);
      addBindings(bindings, "onTouchEnd", this.onPinchEnd);
      addBindings(bindings, "onTouchCancel", this.onPinchEnd);
      addBindings(bindings, "onWheel", this.onWheel);
    }
  }
};
var ScrollRecognizer = class extends CoordinatesRecognizer {
  constructor() {
    super(...arguments);
    this.ingKey = "scrolling";
    this.stateKey = "scroll";
    this.debounced = true;
    this.handleEvent = (event) => {
      if (!this.enabled)
        return;
      this.clearTimeout();
      this.setTimeout(this.onEnd);
      const values = getScrollEventValues(event, this.transform);
      this.updateSharedState(getGenericEventData(event));
      if (!this.state._active) {
        this.updateGestureState({
          ...getStartGestureState(this, values, event),
          ...getGenericPayload(this, event, true),
          initial: this.state.values
        });
        const movementDetection = this.getMovement(values);
        const geometry = calculateAllGeometry(movementDetection.delta);
        this.updateGestureState(movementDetection);
        this.updateGestureState(geometry);
      } else {
        this.updateGestureState({
          ...getGenericPayload(this, event),
          ...this.getKinematics(values, event)
        });
      }
      this.fireGestureHandler();
    };
    this.onEnd = () => {
      this.clean();
      if (!this.state._active)
        return;
      this.updateGestureState({
        ...this.getMovement(this.state.values),
        _active: false,
        velocities: [0, 0],
        velocity: 0
      });
      this.fireGestureHandler();
    };
  }
  addBindings(bindings) {
    addBindings(bindings, "onScroll", this.handleEvent);
  }
};
var WheelRecognizer = class extends CoordinatesRecognizer {
  constructor() {
    super(...arguments);
    this.ingKey = "wheeling";
    this.stateKey = "wheel";
    this.debounced = true;
    this.handleEvent = (event) => {
      if (event.ctrlKey && "pinch" in this.controller.handlers)
        return;
      if (!this.enabled)
        return;
      this.setTimeout(this.onEnd);
      this.updateSharedState(getGenericEventData(event));
      const values = addV(getWheelEventValues(event, this.transform), this.state.values);
      if (!this.state._active) {
        this.updateGestureState({
          ...getStartGestureState(this, values, event),
          ...getGenericPayload(this, event, true),
          initial: this.state.values
        });
        const movement = this.getMovement(values);
        const geometry = calculateAllGeometry(movement.delta);
        this.updateGestureState(movement);
        this.updateGestureState(geometry);
      } else {
        this.updateGestureState({
          ...getGenericPayload(this, event),
          ...this.getKinematics(values, event)
        });
      }
      this.fireGestureHandler();
    };
    this.onEnd = () => {
      this.clean();
      if (!this.state._active)
        return;
      const movement = this.getMovement(this.state.values);
      this.updateGestureState(movement);
      this.updateGestureState({ _active: false, velocities: [0, 0], velocity: 0 });
      this.fireGestureHandler();
    };
  }
  addBindings(bindings) {
    addBindings(bindings, "onWheel", this.handleEvent);
  }
};
var RE_NOT_NATIVE = /^on(Drag|Wheel|Scroll|Move|Pinch|Hover)/;
function sortHandlers(handlers2) {
  const native = {};
  const handle = {};
  const actions = /* @__PURE__ */ new Set();
  for (let key in handlers2) {
    if (RE_NOT_NATIVE.test(key)) {
      actions.add(RegExp.lastMatch);
      handle[key] = handlers2[key];
    } else {
      native[key] = handlers2[key];
    }
  }
  return [handle, native, actions];
}
function useGesture(_handlers, config) {
  const [handlers2, nativeHandlers, actions] = sortHandlers(_handlers);
  RecognizersMap.set("drag", DragRecognizer);
  RecognizersMap.set("hover", MoveRecognizer);
  RecognizersMap.set("move", MoveRecognizer);
  RecognizersMap.set("pinch", PinchRecognizer);
  RecognizersMap.set("scroll", ScrollRecognizer);
  RecognizersMap.set("wheel", WheelRecognizer);
  const mergedConfig = buildComplexConfig(config, actions);
  const internalHandlers = {};
  if (actions.has("onDrag"))
    internalHandlers.drag = includeStartEndHandlers(handlers2, "onDrag");
  if (actions.has("onWheel"))
    internalHandlers.wheel = includeStartEndHandlers(handlers2, "onWheel");
  if (actions.has("onScroll"))
    internalHandlers.scroll = includeStartEndHandlers(handlers2, "onScroll");
  if (actions.has("onMove"))
    internalHandlers.move = includeStartEndHandlers(handlers2, "onMove");
  if (actions.has("onPinch"))
    internalHandlers.pinch = includeStartEndHandlers(handlers2, "onPinch");
  if (actions.has("onHover"))
    internalHandlers.hover = handlers2.onHover;
  return useRecognizers(internalHandlers, mergedConfig, nativeHandlers);
}
function includeStartEndHandlers(handlers2, handlerKey) {
  const startKey = handlerKey + "Start";
  const endKey = handlerKey + "End";
  const fn2 = (state) => {
    let memo = void 0;
    if (state.first && startKey in handlers2)
      handlers2[startKey](state);
    if (handlerKey in handlers2)
      memo = handlers2[handlerKey](state);
    if (state.last && endKey in handlers2)
      handlers2[endKey](state);
    return memo;
  };
  return fn2;
}

// node_modules/.pnpm/mafs-vue@0.16.2_typescript@7.0.2/node_modules/mafs-vue/dist/index.mjs
var Ce = () => ({ xMin: 0, xMax: 0, yMin: 0, yMax: 0, width: 0, height: 0 });
var Ee = Symbol("CoordinateContextKey");
function tt() {
  const e = reactive(Ce());
  return provide(Ee, e), e;
}
function nt() {
  return inject(Ee, reactive(Ce()));
}
function B(e, t = 0) {
  const a = Math.pow(10, t || 0);
  return Math.round(e * a) / a;
}
function ue(e, t, a = 1) {
  const n = [];
  for (let i = e; i < t - a / 2; i += a)
    n.push(i);
  const s = n[n.length - 1] + a;
  return Math.abs(t - s) < a / 1e-6 ? n.push(t) : n.push(s), n;
}
function Re(e, t, a) {
  return Math.min(Math.max(e, t), a);
}
var Ie = () => ({ xPanes: [], yPanes: [], xPaneRange: [0, 0], yPaneRange: [0, 0] });
var De = Symbol("PaneContextKey");
function at(e) {
  const t = reactive(Ie());
  return watch(
    e,
    () => {
      const a = 2 ** B(Math.log2(e.xMax - e.xMin) - 1), n = 2 ** B(Math.log2(e.yMax - e.yMin) - 1), s = 1 / 8, i = a * Math.floor(e.xMin / a - s), d = a * Math.ceil(e.xMax / a + s), p = n * Math.floor(e.yMin / n - s), u = n * Math.ceil(e.yMax / n + s);
      t.xPanes = ue(i, d - a, a).map(
        (f) => [f, f + a]
      ), t.yPanes = ue(p, u - n, n).map(
        (f) => [f, f + n]
      ), t.xPaneRange = [i, d], t.yPaneRange = [p, u];
    },
    {
      immediate: true
    }
  ), provide(De, t), t;
}
function G() {
  return inject(De, reactive(Ie()));
}
var Ue = () => ({ xSpan: 0, ySpan: 0 });
var Be = Symbol("SpanContextKey");
function st() {
  const e = reactive(Ue());
  return provide(Be, e), e;
}
function Cn() {
  return inject(Be, reactive(Ue()));
}
var c;
((e) => {
  function t(o, l) {
    return [o[0] + l[0], o[1] + l[1]];
  }
  e.add = t;
  function a(o, l) {
    return [o[0] - l[0], o[1] - l[1]];
  }
  e.sub = a;
  function n(o) {
    return Math.sqrt(o[0] * o[0] + o[1] * o[1]);
  }
  e.mag = n;
  function s(o) {
    return [-o[1], o[0]];
  }
  e.normal = s;
  function i(o, l, m) {
    const g = a(l, o), $ = n(g);
    return t(o, d(g, m * $));
  }
  e.lerp = i;
  function d(o, l) {
    const m = n(o);
    return u(o, l / m);
  }
  e.withMag = d;
  function p(o) {
    return d(o, 1);
  }
  e.normalize = p;
  function u(o, l) {
    return [o[0] * l, o[1] * l];
  }
  e.scale = u;
  function f(o, l) {
    return [o[0] * l[0] + o[1] * l[1] + l[2], o[0] * l[3] + o[1] * l[4] + l[5]];
  }
  e.transform = f;
  function v(o, l) {
    return ne(
      o[0] * l[0] + o[1] * l[3],
      o[3] * l[0] + o[4] * l[3],
      o[0] * l[1] + o[1] * l[4],
      o[3] * l[1] + o[4] * l[4],
      o[0] * l[2] + o[1] * l[5] + o[2],
      o[3] * l[2] + o[4] * l[5] + o[5]
    );
  }
  e.matrixMult = v;
  function x(o, l) {
    const m = Math.cos(l), g = Math.sin(l);
    return [o[0] * m - o[1] * g, o[0] * g + o[1] * m];
  }
  e.rotate = x;
  function y(o, l, m) {
    const g = a(o, l);
    return t(l, x(g, m));
  }
  e.rotateAbout = y;
  function _(o, l) {
    return i(o, l, 0.5);
  }
  e.midpoint = _;
  function b(o, l) {
    return Math.sqrt(r(o, l));
  }
  e.dist = b;
  function r(o, l) {
    return Math.pow(l[0] - o[0], 2) + Math.pow(l[1] - o[1], 2);
  }
  e.squareDist = r;
  function k(o, l) {
    return o[0] * l[0] + o[1] * l[1];
  }
  e.dot = k;
  function P(o) {
    return o[0] * o[4] - o[3] * o[1];
  }
  e.det = P;
  function L(o) {
    const l = P(o);
    if (!l)
      return null;
    const m = 1 / l, g = o[0], $ = o[1], R = o[2], D = o[3], V = o[4], q = o[5];
    return ne(
      m * V,
      m * -D,
      m * -$,
      m * g,
      m * (q * $ - R * V),
      m * (-q * g + R * D)
    );
  }
  e.matrixInvert = L;
  function A(o = null) {
    const l = o || ne();
    return {
      mult: (m) => A(v(m, l)),
      translate: (m, g) => A(v(ne(1, 0, 0, 1, m, g), l)),
      rotate: (m) => {
        const g = Math.cos(m), $ = Math.sin(m);
        return A(v(ne(g, $, -$, g), l));
      },
      scale: (m, g) => A(v(ne(m, 0, 0, g), l)),
      shear: (m, g) => A(v(ne(1, g, m, 1), l)),
      get: () => [...l]
    };
  }
  e.matrixBuilder = A;
  function O(o) {
    const [l, m, g, $, R, D] = o;
    return `matrix(${l}, ${$}, ${m}, ${R}, ${g}, ${D})`;
  }
  e.toCSS = O, e.identity = A().get();
})(c || (c = {}));
function ne(e = 1, t = 0, a = 0, n = 1, s = 0, i = 0) {
  return [e, a, s, t, n, i];
}
var We = Symbol("ViewTransformKey");
var Ne = Symbol("UserTransformKey");
function ot() {
  const e = ref(c.identity);
  return provide(We, e), e;
}
function z() {
  return inject(We, ref(c.identity));
}
function Ve() {
  const e = Q(), t = ref(c.identity), a = ref(c.identity);
  return watch(
    [e, t],
    () => {
      a.value = c.matrixMult(e.value, t.value);
    },
    {
      immediate: true
    }
  ), provide(Ne, a), [t, a];
}
function Q() {
  return inject(Ne, ref(c.identity));
}
function rt(e) {
  const t = ref(false), a = ref(0);
  return onMounted(() => {
    watch(
      e,
      (s, i, d) => {
        if (!e.value || !window)
          return;
        const p = () => {
          t.value = false, clearTimeout(a.value), a.value = setTimeout(() => {
            t.value = true;
          }, 500);
        };
        window.addEventListener("scroll", p), d(() => window.removeEventListener("scroll", p));
      },
      {
        immediate: true
      }
    );
  }), { wheelEnabled: t, handleMouseMove: () => {
    t.value = true;
  } };
}
function lt(e, t) {
  const a = ref(c.identity), n = ref(c.identity);
  function s() {
    n.value = a.value;
  }
  function i({ zoom: d, pan: p }) {
    const u = 1 / ((d == null ? void 0 : d.scale) ?? 1), f = (d == null ? void 0 : d.at) ?? [0, 0], v = n.value[0], x = 1 / toValue(t) / v, y = 1 / toValue(e) / v, _ = Re(u, x, y), b = c.matrixBuilder(n.value).translate(...c.scale(f, -1)).scale(_, _).translate(...c.scale(f, 1)).translate(...p ?? [0, 0]).get();
    a.value = b;
  }
  return reactive({ matrix: a, setBase: s, move: i });
}
var it = ["tabindex"];
var ut = ["width", "height", "viewBox"];
var En = defineComponent({
  __name: "Mafs",
  props: {
    width: { default: "auto" },
    height: { default: 500 },
    pan: { type: Boolean, default: true },
    zoom: { type: [Boolean, Object], default: false },
    viewBox: { default: (e) => ({
      x: [-3, 3],
      y: [-3, 3]
    }) },
    preserveAspectRatio: { type: [String, Boolean], default: "contain" }
  },
  emits: ["onClick"],
  setup(e, { emit: t }) {
    const a = e, n = tt(), s = ot(), i = st();
    at(n), Ve();
    const d = ref(null), p = ref(false);
    onMounted(() => {
      setTimeout(() => {
        p.value = true;
      });
    });
    const u = computed(() => a.width === "auto" ? "100%" : `${a.width}px`), f = ref(500);
    useResizeObserver(d, (o) => {
      const l = o[0];
      f.value = l.contentRect.width;
    });
    const v = computed(() => {
      let o = 1, l = 1;
      if (typeof a.zoom == "object") {
        const m = a.zoom;
        o = m.min, l = m.max;
      } else
        a.zoom && (o = 0.5, l = 5);
      return { minZoom: o, maxZoom: l };
    }), x = lt(toRef(v.value.minZoom), toRef(v.value.maxZoom)), y = toRef(a.height), _ = reactive({ x: 0, y: 0 });
    watch(
      [f, x],
      () => {
        var W, ee, te, ce, he, _e, Le, Oe, Ae;
        const o = ((W = a.viewBox) == null ? void 0 : W.padding) ?? 0.5;
        let l = (((te = (ee = a.viewBox) == null ? void 0 : ee.x) == null ? void 0 : te[0]) ?? 0) - o, m = (((he = (ce = a.viewBox) == null ? void 0 : ce.x) == null ? void 0 : he[1]) ?? 0) + o, g = (((Le = (_e = a.viewBox) == null ? void 0 : _e.y) == null ? void 0 : Le[0]) ?? 0) - o, $ = (((Ae = (Oe = a.viewBox) == null ? void 0 : Oe.y) == null ? void 0 : Ae[1]) ?? 0) + o;
        if (a.preserveAspectRatio === "contain") {
          const be = f.value / y.value;
          if ((m - l) / ($ - g) > be) {
            const pe = ($ + g) / 2, fe = (m - l) / be / 2;
            g = pe - fe, $ = pe + fe;
          } else {
            const pe = (m + l) / 2, fe = ($ - g) * be / 2;
            l = pe - fe, m = pe + fe;
          }
        }
        [l, g] = c.transform([l, g], x.matrix), [m, $] = c.transform([m, $], x.matrix);
        const R = m - l, D = $ - g, V = B(1 / R * f.value, 5), q = B(-1 / D * y.value, 5);
        s.value = c.matrixBuilder().scale(V, q).get(), _.x = B(l / (m - l) * f.value, 10), _.y = B($ / (g - $) * y.value, 10), [n.xMin, n.xMax, n.yMin, n.yMax, n.width, n.height] = [l, m, g, $, f.value, y.value], [i.xSpan, i.ySpan] = [R, D];
      },
      {
        immediate: true
      }
    );
    const b = toRef(!!a.zoom), r = rt(b), k = computed(() => c.matrixInvert(s.value)), P = ref([0, 0]), L = ref([0, 0]);
    function A(o) {
      const l = d.value.getBoundingClientRect();
      return c.transform(
        [o[0] - l.left + _.x, o[1] - l.top + _.y],
        k.value
      );
    }
    const O = useGesture(
      {
        onDrag: ({ movement: o, memo: l = [0, 0], first: m, event: g }) => {
          if (g == null || g.stopPropagation(), m && x.setBase(), c.mag(o) === 0)
            return;
          const [$, R] = c.sub(o, l);
          return x.move({ pan: [-$ / f.value * i.xSpan, R / y.value * i.ySpan] }), m ? o : l;
        },
        onPinch: ({ first: o, movement: [l], origin: m, event: g, last: $ }) => {
          if (!g.currentTarget || !k.value)
            return;
          o && (x.setBase(), P.value = m, L.value = a.pan ? A(m) : [(n.xMin + n.xMax) / 2, (n.yMin + n.yMax) / 2]);
          let R = [0, 0];
          a.pan && (R = c.transform(c.sub(m, P.value), k.value)), x.move({ zoom: { at: L.value, scale: l }, pan: c.scale(R, -1) }), $ && x.setBase();
        },
        onWheel: ({ pinching: o, event: l, delta: [, m] }) => {
          if (o)
            return;
          l.preventDefault();
          const g = 2 / (1 + Math.exp(-m / 300)), $ = A([l.clientX, l.clientY]);
          x.setBase(), x.move({ zoom: { at: $, scale: 1 / g } });
        },
        onMousemove: () => {
          b.value && r.handleMouseMove();
        },
        onKeydown: ({ event: o }) => {
          const l = o;
          if (l.metaKey)
            return;
          const m = { Equal: 1, Minus: -1 }[l.code] ?? 0;
          if (!m)
            return;
          let g = 0.1;
          (l.altKey || l.metaKey) && (g = 0.01), l.shiftKey && (g = 0.3);
          const $ = 1 + m * g, R = [(n.xMax + n.xMin) / 2, (n.yMax + n.yMin) / 2];
          x.setBase(), x.move({ zoom: { at: R, scale: $ } });
        },
        onClick: ({ event: o }) => {
          var V;
          const l = o, m = (V = d == null ? void 0 : d.value) == null ? void 0 : V.getBoundingClientRect(), g = l.clientX - m.left, $ = m.bottom - l.clientY, R = g / f.value * i.xSpan + n.xMin, D = $ / y.value * i.ySpan + n.yMin;
          t("onClick", [R, D], l);
        }
      },
      {
        domTarget: d,
        drag: { enabled: a.pan, threshold: 1 },
        pinch: { enabled: !!a.zoom },
        wheel: { enabled: r.wheelEnabled.value },
        eventOptions: { passive: false }
      }
    );
    return watchEffect(() => {
      O.config.wheel.enabled = r.wheelEnabled.value;
    }), (o, l) => (openBlock(), createElementBlock("div", {
      ref_key: "rootRef",
      ref: d,
      class: "MafsView",
      tabindex: o.pan || v.value ? 0 : 1,
      style: normalizeStyle({ width: u.value })
    }, [
      (openBlock(), createElementBlock("svg", {
        width: f.value,
        height: y.value,
        viewBox: `${_.x} ${_.y} ${f.value} ${y.value}`,
        preserveAspectRatio: "xMidYMin",
        style: normalizeStyle({
          width: u.value,
          touchAction: a.pan ? "none" : "auto",
          "--mafs-view-transform": unref(c).toCSS(unref(s)),
          "--mafs-user-transform": "transform(0,0)"
        })
      }, [
        p.value ? renderSlot(o.$slots, "default", { key: 0 }) : createCommentVNode("", true)
      ], 12, ut))
    ], 12, it));
  }
});
var X = {
  foreground: "var(--mafs-fg)",
  background: "var(--mafs-bg)",
  red: "var(--mafs-red)",
  orange: "var(--mafs-orange)",
  green: "var(--mafs-green)",
  blue: "var(--mafs-blue)",
  indigo: "var(--mafs-indigo)",
  violet: "var(--mafs-violet)",
  pink: "var(--mafs-pink)",
  yellow: "var(--mafs-yellow)"
};
var ve = ((e) => (e[e.N = 0] = "N", e[e.NE = 1] = "NE", e[e.E = 2] = "E", e[e.SE = 3] = "SE", e[e.S = 4] = "S", e[e.SW = 5] = "SW", e[e.W = 6] = "W", e[e.NW = 7] = "NW", e))(ve || {});
var N = ((e) => (e[e.HORIZONGTAL = 0] = "HORIZONGTAL", e[e.VERTICAL = 1] = "VERTICAL", e))(N || {});
var oe = {
  color: X.foreground,
  weight: 2,
  fillOpacity: 0.15,
  strokeOpacity: 1,
  strokeStyle: "solid"
};
var j = {
  color: X.foreground,
  weight: 2,
  opacity: 1,
  strokeStyle: "solid"
};
var ct = ["x", "y"];
var Rn = defineComponent({
  name: "Text",
  __name: "Text",
  props: {
    color: { default: X.foreground },
    size: { default: 30 },
    attachDistance: { default: 0 },
    attach: {},
    x: {},
    y: {}
  },
  setup(e) {
    const t = e, a = z(), n = Q(), s = ref("middle"), i = ref("middle"), d = ref([0, 0]);
    watch(
      [() => t.attach, () => t.attachDistance],
      ([u, f]) => {
        let v = 0;
        u == ve.W ? (s.value = "end", v = -1) : u == ve.E && (s.value = "start", v = 1);
        let x = 0;
        u == ve.N ? (i.value = "baseline", x = 1) : u == ve.S && (i.value = "hanging", x = -1), (v !== 0 || x !== 0) && (d.value = c.withMag([v, x], f));
      },
      {
        immediate: true
      }
    );
    const p = computed(
      () => c.transform([t.x, t.y], c.matrixMult(a.value, n.value))
    );
    return (u, f) => (openBlock(), createElementBlock("text", {
      class: "mafs-shadow",
      x: p.value[0] + d.value[0],
      y: p.value[1] + d.value[1],
      style: normalizeStyle({
        fill: u.color,
        fontSize: u.size,
        dominantBaseline: i.value,
        textAnchor: s.value,
        vectorEffect: "non-scaling-stroke"
      })
    }, [
      renderSlot(u.$slots, "default")
    ], 12, ct));
  }
});
var Fe = defineComponent({
  __name: "Polybase",
  props: {
    filled: {},
    type: { default: "polygon" },
    points: {}
  },
  setup(e) {
    const t = e, a = Q(), n = computed(() => ({ ...oe, ...t.filled })), s = computed(() => t.points.map((i) => c.transform(i, a.value).join(" ")).join(" "));
    return (i, d) => (openBlock(), createBlock(resolveDynamicComponent(i.type), {
      points: s.value,
      strokeWidth: n.value.weight,
      "stroke-dasharray": n.value.strokeStyle === "dashed" ? "4,3" : void 0,
      style: normalizeStyle({
        fill: n.value.color,
        fillOpacity: n.value.fillOpacity,
        stroke: n.value.color,
        strokeOpacity: n.value.strokeOpacity,
        strokeWidth: n.value.weight,
        strokeLinejoin: "round",
        vectorEffect: "non-scaling-stroke",
        transform: "var(--mafs-view-transform)"
      })
    }, null, 8, ["points", "strokeWidth", "stroke-dasharray", "style"]));
  }
});
var pt = defineComponent({
  name: "Polygon",
  __name: "Polygon",
  props: {
    filled: { default: (e) => oe },
    points: {}
  },
  setup(e) {
    const t = e;
    return (a, n) => (openBlock(), createBlock(Fe, normalizeProps(guardReactiveProps(t)), null, 16));
  }
});
var In = defineComponent({
  name: "Polyline",
  __name: "Polyline",
  props: {
    filled: { default: (e) => oe },
    points: {}
  },
  setup(e) {
    const t = e, a = computed(() => ({ ...oe, fillOpacity: 0, ...t.filled }));
    return (n, s) => (openBlock(), createBlock(Fe, {
      type: "polyline",
      points: n.points,
      filled: a.value
    }, null, 8, ["points", "filled"]));
  }
});
var ft = ["rx", "ry", "stroke-width", "stroke-dasharray", "transform"];
var dt = defineComponent({
  name: "Ellipse",
  __name: "Ellipse",
  props: {
    filled: { default: (e) => oe },
    center: { default: (e) => [0, 0] },
    radius: { default: (e) => [1, 1] },
    angle: { default: 0 }
  },
  setup(e) {
    const t = e, a = z(), n = Q(), s = computed(() => ({ ...oe, ...t.filled })), i = computed(
      () => c.matrixBuilder().translate(...t.center).mult(n.value).scale(1, -1).mult(a.value).scale(1, -1).get()
    ), d = computed(
      () => `${c.toCSS(i.value)} rotate(${t.angle * (180 / Math.PI)})`
    );
    return (p, u) => (openBlock(), createElementBlock("ellipse", {
      cx: 0,
      cy: 0,
      rx: p.radius[0],
      ry: p.radius[1],
      "stroke-width": s.value.weight,
      "stroke-dasharray": s.value.strokeStyle === "dashed" ? "4,3" : void 0,
      transform: d.value,
      style: normalizeStyle({
        stroke: s.value.color,
        fill: s.value.color,
        fillOpacity: s.value.fillOpacity,
        strokeOpacity: s.value.strokeOpacity,
        vectorEffect: "non-scaling-stroke"
      })
    }, null, 12, ft));
  }
});
var vt = defineComponent({
  name: "Circle",
  __name: "Circle",
  props: {
    filled: { default: (e) => oe },
    center: { default: (e) => [0, 0] },
    radius: { default: 1 }
  },
  setup(e) {
    return (t, a) => (openBlock(), createBlock(dt, {
      center: t.center,
      radius: [t.radius, t.radius],
      filled: t.filled
    }, null, 8, ["center", "radius", "filled"]));
  }
});
var mt = ["cx", "cy"];
var Dn = defineComponent({
  name: "Point",
  __name: "Point",
  props: {
    color: { default: X.foreground },
    opacity: { default: 1 },
    x: {},
    y: {}
  },
  setup(e) {
    const t = e, a = z(), n = Q(), s = computed(
      () => c.transform([t.x, t.y], c.matrixMult(a.value, n.value))
    );
    return (i, d) => (openBlock(), createElementBlock("circle", {
      cx: s.value[0],
      cy: s.value[1],
      r: 6,
      style: normalizeStyle({ fill: i.color, opacity: i.opacity })
    }, null, 12, mt));
  }
});
var yt = 0;
function je() {
  return yt++;
}
var xt = ["fill"];
var ht = ["x1", "y1", "x2", "y2", "marker-end", "stroke-dasharray"];
var Un = defineComponent({
  name: "Vector",
  __name: "Vector",
  props: {
    stroked: { default: (e) => j },
    tail: { default: (e) => [0, 0] },
    tip: { default: (e) => [1, 1] }
  },
  setup(e) {
    const t = e, a = z(), n = Q(), s = `mafs-triangle-${je()}`, i = computed(() => ({ ...j, ...t.stroked })), d = computed(() => {
      const p = c.matrixMult(a.value, n.value), u = c.transform(t.tail, p), f = c.transform(t.tip, p);
      return { pixelTail: u, pixelTip: f };
    });
    return (p, u) => (openBlock(), createElementBlock("g", null, [
      createBaseVNode("defs", null, [
        createBaseVNode("marker", {
          id: s,
          markerWidth: 8,
          markerHeight: 8,
          refX: 8,
          refY: 4,
          orient: "auto"
        }, [
          createBaseVNode("path", {
            d: "M 0 0 L 8 4 L 0 8 z",
            fill: i.value.color || "var(--mafs-fg)"
          }, null, 8, xt)
        ])
      ]),
      createBaseVNode("line", {
        x1: d.value.pixelTail[0],
        y1: d.value.pixelTail[1],
        x2: d.value.pixelTip[0],
        y2: d.value.pixelTip[1],
        "marker-end": `url(#${s})`,
        "stroke-dasharray": i.value.strokeStyle === "dashed" ? "4,3" : void 0,
        style: normalizeStyle({
          stroke: i.value.color,
          strokeOpacity: i.value.opacity,
          strokeWidth: i.value.weight,
          vectorEffect: "non-scaling-stroke"
        })
      }, null, 12, ht)
    ]));
  }
});
var $e = defineComponent({
  name: "Transform",
  __name: "Transform",
  props: {
    matrix: {},
    translate: {},
    scale: {},
    rotate: {},
    shear: {}
  },
  setup(e) {
    const t = e, [a, n] = Ve();
    return watch(
      t,
      () => {
        let s = c.matrixBuilder();
        t.matrix && (s = s.mult(t.matrix)), t.translate && (s = s.translate(...t.translate)), t.scale && (s = typeof t.scale == "number" ? s.scale(t.scale, t.scale) : s.scale(...t.scale)), t.shear && (s = s.shear(...t.shear)), t.rotate && (s = s.rotate(t.rotate)), a.value = s.get();
      },
      {
        immediate: true
      }
    ), (s, i) => (openBlock(), createElementBlock("g", {
      style: normalizeStyle({ "--mafs-user-transform": unref(c).toCSS(unref(n)) })
    }, [
      renderSlot(s.$slots, "default")
    ], 4));
  }
});
function _t(e, t, a) {
  const n = Math.floor(e / a) * a, s = Math.ceil(t / a) * a;
  return n === s - a ? [n] : ue(n, s - a, a);
}
function Bn(e) {
  return e === 0 ? "0" : Math.abs(Math.PI - e) < 1e-3 ? "π" : Math.abs(-Math.PI - e) < 1e-3 ? "-π" : `${B(e / Math.PI, 5)}π`;
}
function gt(e) {
  return (e % 2 + 2) % 2 === 0;
}
function Wn(e) {
  return gt(e) ? e.toString() : "";
}
var Mt = ue(0, 2 * Math.PI, Math.PI / 12);
var kt = { class: "mafs-axis" };
var bt = ["x", "y", "dominant-baseline", "text-anchor"];
var $t = {
  key: 0,
  visibility: "hidden"
};
var ke = defineComponent({
  name: "Labels",
  __name: "Axis",
  props: {
    align: { default: N.HORIZONGTAL },
    separation: {}
  },
  setup(e) {
    const t = e, a = z(), n = G(), s = computed(() => !!useSlots().label), i = computed(() => t.align === N.VERTICAL ? "central" : "hanging"), d = computed(() => t.align === N.VERTICAL ? void 0 : "middle"), p = computed(() => t.align === N.VERTICAL ? n.yPanes : n.xPanes), u = computed(() => t.align === N.VERTICAL ? (x) => 5 : (x) => c.transform([x, 0], a.value)[0]), f = computed(() => t.align === N.VERTICAL ? (x) => c.transform([0, x], a.value)[1] : (x) => 5), v = (x, y) => _t(x, y, t.separation).filter((_) => Math.abs(_) > t.separation / 1e6);
    return (x, y) => (openBlock(), createElementBlock("g", kt, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(p.value, ([_, b]) => (openBlock(), createElementBlock("g", {
        key: `${_}, ${b}`
      }, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(v(_, b), (r) => (openBlock(), createElementBlock("text", {
          key: r,
          x: u.value(r),
          y: f.value(r),
          "dominant-baseline": i.value,
          "text-anchor": d.value,
          style: normalizeStyle({
            fill: "var(--mafs-origin-color)",
            paintOrder: "stroke"
          })
        }, [
          s.value ? renderSlot(x.$slots, "label", {
            key: 0,
            num: r
          }) : renderSlot(x.$slots, "default", {
            key: 1,
            num: r
          }, () => [
            createTextVNode(toDisplayString(r) + " ", 1),
            r < 0 ? (openBlock(), createElementBlock("tspan", $t, "-")) : createCommentVNode("", true)
          ])
        ], 12, bt))), 128))
      ]))), 128))
    ]));
  }
});
var J = {
  axis: true,
  label: true,
  lines: 1
};
var wt = { fill: "none" };
var Pt = ["width", "height"];
var St = ["width", "height", "id"];
var Tt = { stroke: "var(--grid-line-subdivision-color)" };
var Lt = { key: 0 };
var Ot = ["y2"];
var At = ["x1", "x2", "y2"];
var Ct = { key: 1 };
var Et = ["x2"];
var Rt = ["y1", "x2", "y2"];
var It = ["width", "height", "fill"];
var Dt = { stroke: "var(--mafs-line-color)" };
var Ut = { key: 0 };
var Bt = ["x2"];
var Wt = ["y1", "x2", "y2"];
var Nt = { key: 1 };
var Vt = ["y2"];
var Ft = ["x1", "x2", "y2"];
var jt = ["x", "y", "width", "height", "fill"];
var zt = { stroke: "var(--mafs-origin-color)" };
var Ht = ["x1", "x2"];
var Xt = ["y1", "y2"];
var Yt = { class: "mafs-shadow" };
var Nn = defineComponent({
  name: "Cartesian",
  __name: "Cartesian",
  props: {
    xAxis: { type: [Object, Boolean], default: (e) => J },
    yAxis: { type: [Object, Boolean], default: (e) => J },
    subdivisions: { type: [Number, Boolean], default: false }
  },
  setup(e) {
    const t = e, a = z(), n = G(), s = `cartesian-${je()}`, i = computed(() => !!useSlots().xLabel), d = computed(() => !!useSlots().yLabel), p = computed(() => t.xAxis !== false), u = computed(() => t.yAxis !== false), f = computed(() => ({ subdivisions: t.subdivisions, ...J, ...t.xAxis })), v = computed(() => ({ subdivisions: t.subdivisions, ...J, ...t.yAxis })), x = computed(() => f.value.lines || 1), y = computed(() => v.value.lines || 1), _ = computed(() => f.value.subdivisions || 1), b = computed(() => v.value.subdivisions || 1), r = computed(() => {
      const [k, P] = n.xPaneRange, [L, A] = n.yPaneRange, [O, o] = c.transform([k, L], a.value), [l, m] = c.transform([P, A], a.value), [g, $] = c.transform([x.value, -y.value], a.value), R = g / _.value, D = $ / b.value;
      return {
        vxMin: O,
        vxMax: l,
        vyMin: o,
        vyMax: m,
        unitW: g,
        unitH: $,
        subUnitW: R,
        subUnitH: D
      };
    });
    return (k, P) => (openBlock(), createElementBlock("g", wt, [
      createBaseVNode("pattern", {
        x: "0",
        y: "0",
        width: r.value.unitW,
        height: r.value.unitH,
        id: s,
        patternUnits: "userSpaceOnUse"
      }, [
        createBaseVNode("pattern", {
          width: r.value.subUnitW,
          height: r.value.subUnitH,
          id: `${s}-subdivision`,
          patternUnits: "userSpaceOnUse"
        }, [
          createBaseVNode("g", Tt, [
            p.value !== false && _.value > 1 ? (openBlock(), createElementBlock("g", Lt, [
              createBaseVNode("line", {
                x1: 0,
                y1: 0,
                x2: 0,
                y2: r.value.subUnitH
              }, null, 8, Ot),
              createBaseVNode("line", {
                x1: r.value.subUnitW,
                y1: 0,
                x2: r.value.subUnitW,
                y2: r.value.subUnitH
              }, null, 8, At)
            ])) : createCommentVNode("", true),
            u.value !== false && b.value > 1 ? (openBlock(), createElementBlock("g", Ct, [
              createBaseVNode("line", {
                x1: 0,
                y1: 0,
                x2: r.value.subUnitW,
                y2: 0
              }, null, 8, Et),
              createBaseVNode("line", {
                x1: 0,
                y1: r.value.subUnitH,
                x2: r.value.subUnitW,
                y2: r.value.subUnitH
              }, null, 8, Rt)
            ])) : createCommentVNode("", true)
          ])
        ], 8, St),
        createBaseVNode("rect", {
          width: r.value.unitW,
          height: r.value.unitH,
          fill: `url(#${s}-subdivision)`
        }, null, 8, It),
        createBaseVNode("g", Dt, [
          u.value && f.value.lines ? (openBlock(), createElementBlock("g", Ut, [
            createBaseVNode("line", {
              x1: 0,
              y1: 0,
              x2: r.value.unitW,
              y2: 0
            }, null, 8, Bt),
            createBaseVNode("line", {
              x1: 0,
              y1: r.value.unitH,
              x2: r.value.unitW,
              y2: r.value.unitH
            }, null, 8, Wt)
          ])) : createCommentVNode("", true),
          p.value && v.value.lines ? (openBlock(), createElementBlock("g", Nt, [
            createBaseVNode("line", {
              x1: 0,
              y1: 0,
              x2: 0,
              y2: r.value.unitH
            }, null, 8, Vt),
            createBaseVNode("line", {
              x1: r.value.unitW,
              y1: 0,
              x2: r.value.unitW,
              y2: r.value.unitH
            }, null, 8, Ft)
          ])) : createCommentVNode("", true)
        ])
      ], 8, Pt),
      createBaseVNode("rect", {
        x: r.value.vxMin,
        y: r.value.vyMax,
        width: r.value.vxMax - r.value.vxMin,
        height: r.value.vyMin - r.value.vyMax,
        fill: `url(#${s})`
      }, null, 8, jt),
      createBaseVNode("g", zt, [
        p.value && f.value.axis ? (openBlock(), createElementBlock("line", {
          key: 0,
          x1: r.value.vxMin,
          y1: 0,
          x2: r.value.vxMax,
          y2: 0
        }, null, 8, Ht)) : createCommentVNode("", true),
        u.value && v.value.axis ? (openBlock(), createElementBlock("line", {
          key: 1,
          x1: 0,
          y1: r.value.vyMin,
          x2: 0,
          y2: r.value.vyMax
        }, null, 8, Xt)) : createCommentVNode("", true)
      ]),
      createBaseVNode("g", Yt, [
        p.value && f.value.label ? (openBlock(), createBlock(ke, {
          key: 0,
          align: unref(N).HORIZONGTAL,
          separation: x.value
        }, createSlots({ _: 2 }, [
          i.value ? {
            name: "label",
            fn: withCtx(({ num: L }) => [
              renderSlot(k.$slots, "xLabel", { num: L })
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["align", "separation"])) : createCommentVNode("", true),
        u.value && v.value.label ? (openBlock(), createBlock(ke, {
          key: 1,
          align: unref(N).VERTICAL,
          separation: y.value
        }, createSlots({ _: 2 }, [
          d.value ? {
            name: "label",
            fn: withCtx(({ num: L }) => [
              renderSlot(k.$slots, "yLabel", { num: L })
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["align", "separation"])) : createCommentVNode("", true)
      ])
    ]));
  }
});
var qt = { fill: "none" };
var Kt = { stroke: "var(--grid-line-subdivision-color)" };
var Gt = ["x2", "y2"];
var Qt = { stroke: "var(--grid-line-subdivision-color)" };
var Zt = ["data-r", "rx", "ry"];
var Jt = { stroke: "var(--mafs-line-color)" };
var en = ["data-r", "rx", "ry"];
var tn = { stroke: "var(--mafs-origin-color)" };
var nn = ["x1", "x2"];
var an = ["y1", "y2"];
var sn = { class: "mafs-shadow" };
var Vn = defineComponent({
  name: "Polar",
  __name: "Polar",
  props: {
    xAxis: { type: [Object, Boolean], default: (e) => J },
    yAxis: { type: [Object, Boolean], default: (e) => J },
    lines: { default: 1 },
    subdivisions: {}
  },
  setup(e) {
    const t = e, a = z(), n = G(), s = computed(() => !!useSlots().xLabel), i = computed(() => !!useSlots().yLabel), d = computed(() => t.xAxis !== false), p = computed(() => t.yAxis !== false), u = computed(() => ({ ...J, ...t.xAxis })), f = computed(() => ({ ...J, ...t.yAxis })), v = computed(() => u.value.lines || t.lines || 1), x = computed(() => f.value.lines || t.lines || 1), y = computed(() => {
      const _ = t.lines, b = t.subdivisions, [r, k] = n.xPaneRange, [P, L] = n.yPaneRange, [A, O] = c.transform([r, P], a.value), [o, l] = c.transform([k, L], a.value), [m, g] = c.transform([1, -1], a.value), $ = [
        c.mag([r, P]),
        c.mag([r, L]),
        c.mag([k, P]),
        c.mag([k, L]),
        c.mag([(r + k) / 2, (P + L) / 2])
      ], D = Math.min(...$) < Math.max(k - r, L - P) ? 0 : Math.min(...$), V = Math.max(...$), q = Math.floor(D / _) * _, W = Math.ceil(V / _) * _, ee = ue(q, W, _), te = b != null ? ue(q, W, _ / b) : [];
      return {
        vxMin: A,
        vxMax: o,
        vyMin: O,
        vyMax: l,
        scaleX: m,
        scaleY: g,
        maxRadius: W,
        rs: ee,
        subRs: te
      };
    });
    return (_, b) => (openBlock(), createElementBlock("g", qt, [
      createBaseVNode("g", Kt, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(unref(Mt), (r) => (openBlock(), createElementBlock("line", {
          key: r,
          x1: 0,
          y1: 0,
          x2: Math.cos(r) * y.value.maxRadius * y.value.scaleX,
          y2: -Math.sin(r) * y.value.maxRadius * y.value.scaleY
        }, null, 8, Gt))), 128))
      ]),
      createBaseVNode("g", Qt, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(y.value.subRs, (r) => (openBlock(), createElementBlock("ellipse", {
          key: r,
          "data-r": r,
          cx: 0,
          cy: 0,
          rx: r * y.value.scaleX,
          ry: r * y.value.scaleY
        }, null, 8, Zt))), 128))
      ]),
      createBaseVNode("g", Jt, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(y.value.rs, (r) => (openBlock(), createElementBlock("ellipse", {
          key: r,
          "data-r": r,
          cx: 0,
          cy: 0,
          rx: r * y.value.scaleX,
          ry: r * y.value.scaleY
        }, null, 8, en))), 128))
      ]),
      createBaseVNode("g", tn, [
        d.value ? (openBlock(), createElementBlock("line", {
          key: 0,
          x1: y.value.vxMin,
          y1: 0,
          x2: y.value.vxMax,
          y2: 0
        }, null, 8, nn)) : createCommentVNode("", true),
        p.value ? (openBlock(), createElementBlock("line", {
          key: 1,
          x1: 0,
          y1: y.value.vyMin,
          x2: 0,
          y2: y.value.vyMax
        }, null, 8, an)) : createCommentVNode("", true)
      ]),
      createBaseVNode("g", sn, [
        d.value && u.value.label ? (openBlock(), createBlock(ke, {
          key: 0,
          align: unref(N).HORIZONGTAL,
          separation: v.value
        }, createSlots({ _: 2 }, [
          s.value ? {
            name: "label",
            fn: withCtx(({ num: r }) => [
              renderSlot(_.$slots, "xLabel", { num: r })
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["align", "separation"])) : createCommentVNode("", true),
        p.value && f.value.label ? (openBlock(), createBlock(ke, {
          key: 1,
          align: unref(N).VERTICAL,
          separation: x.value
        }, createSlots({ _: 2 }, [
          i.value ? {
            name: "label",
            fn: withCtx(({ num: r }) => [
              renderSlot(_.$slots, "yLabel", { num: r })
            ]),
            key: "0"
          } : void 0
        ]), 1032, ["align", "separation"])) : createCommentVNode("", true)
      ])
    ]));
  }
});
var on = ["x1", "y1", "x2", "y2", "strokeWidth", "opacity", "stroke-dasharray"];
var rn = defineComponent({
  name: "ThroughPoints",
  __name: "ThroughPoints",
  props: {
    stroked: { default: (e) => j },
    point1: { default: (e) => [0, 0] },
    point2: { default: (e) => [0, 0] }
  },
  setup(e) {
    const t = e, a = Q(), n = G(), s = computed(() => ({ ...j, ...t.stroked })), i = computed(() => {
      const [d, p] = n.xPaneRange, [u, f] = n.yPaneRange, v = c.transform(t.point1, a.value), x = c.transform(t.point2, a.value), y = (x[1] - v[1]) / (x[0] - v[0]);
      let _, b;
      return Math.abs(Math.atan(y)) > Math.PI / 4 ? (_ = [(u - v[1]) / y + v[0], u], b = [(f - v[1]) / y + v[0], f]) : (_ = [d, y * (d - v[0]) + v[1]], b = [p, y * (p - v[0]) + v[1]]), { offscreen1: _, offscreen2: b };
    });
    return (d, p) => (openBlock(), createElementBlock("line", {
      x1: unref(B)(i.value.offscreen1[0], 2),
      y1: unref(B)(i.value.offscreen1[1], 2),
      x2: unref(B)(i.value.offscreen2[0], 2),
      y2: unref(B)(i.value.offscreen2[1], 2),
      strokeWidth: s.value.weight,
      opacity: s.value.opacity,
      "stroke-dasharray": s.value.strokeStyle === "dashed" ? "4,3" : void 0,
      style: normalizeStyle({
        stroke: s.value.color,
        transform: "var(--mafs-view-transform)",
        vectorEffect: "non-scaling-stroke"
      })
    }, null, 12, on));
  }
});
var ln = defineComponent({
  name: "PointAngle",
  __name: "PointAngle",
  props: {
    stroked: { default: (e) => j },
    point: {},
    angle: {}
  },
  setup(e) {
    const t = e, a = computed(() => c.add(t.point, c.rotate([1, 0], t.angle)));
    return (n, s) => (openBlock(), createBlock(rn, {
      point1: n.point,
      point2: a.value,
      stroked: n.stroked
    }, null, 8, ["point1", "point2", "stroked"]));
  }
});
var Fn = defineComponent({
  name: "PointSlope",
  __name: "PointSlope",
  props: {
    stroked: { default: (e) => j },
    point: {},
    slope: {}
  },
  setup(e) {
    const t = e, a = computed(() => Math.atan(t.slope));
    return (n, s) => (openBlock(), createBlock(ln, {
      point: n.point,
      angle: a.value,
      stroked: n.stroked
    }, null, 8, ["point", "angle", "stroked"]));
  }
});
var un = ["x1", "y1", "x2", "y2", "strokeWidth", "opacity", "strokeDasharray"];
var jn = defineComponent({
  name: "Segment",
  __name: "Segment",
  props: {
    stroked: { default: (e) => j },
    point1: { default: (e) => [0, 0] },
    point2: { default: (e) => [0, 0] }
  },
  setup(e) {
    const t = e, a = z(), n = Q(), s = computed(() => ({ ...j, ...t.stroked })), i = computed(() => {
      const d = c.matrixMult(a.value, n.value), p = c.transform(t.point1, d), u = c.transform(t.point2, d);
      return { scaledPoint1: p, scaledPoint2: u };
    });
    return (d, p) => (openBlock(), createElementBlock("line", {
      x1: unref(B)(i.value.scaledPoint1[0], 2),
      y1: unref(B)(i.value.scaledPoint1[1], 2),
      x2: unref(B)(i.value.scaledPoint2[0], 2),
      y2: unref(B)(i.value.scaledPoint2[1], 2),
      strokeWidth: s.value.weight,
      opacity: s.value.opacity,
      strokeDasharray: s.value.strokeStyle === "dashed" ? "1,10" : void 0,
      style: normalizeStyle({ stroke: s.value.color })
    }, null, 12, un));
  }
});
function ze({
  domain: e,
  minDepth: t,
  maxDepth: a,
  threshold: n,
  fn: s,
  error: i,
  onPoint: d,
  midpoint: p
}) {
  const [u, f] = e;
  function v(x, y, _, b, r, k, P) {
    const A = x + (y - x) * 0.5, O = s(A);
    if (r < t) {
      v(x, A, true, false, r + 1, k, O), v(A, y, false, true, r + 1, O, P);
      return;
    }
    if (r < a) {
      const o = p(k, P);
      if (i(O, o) > n) {
        v(x, A, true, false, r + 1, k, O), v(A, y, false, true, r + 1, O, P);
        return;
      }
    }
    _ && d(x, k), d(A, O), b && d(y, P);
  }
  v(u, f, true, true, 0, s(u), s(f));
}
function cn(e, t, a, n, s) {
  let i = "M ";
  return ze({
    fn: e,
    error: (d, p) => c.squareDist(d, p),
    onPoint: (d, [p, u]) => {
      Number.isFinite(p) && Number.isFinite(u) && (i += `${p} ${u} L `);
    },
    midpoint: (d, p) => c.midpoint(d, p),
    domain: t,
    minDepth: a,
    maxDepth: n,
    threshold: s
  }), i.substring(0, i.length - 2);
}
function pn(e, t, a, n, s, i, d) {
  const p = { fill: "", upper: "", lower: "" };
  let u = "", f = "", v = false, x = 0, y = 0, _ = 0;
  function b(r, k) {
    return e === "x" ? `${r} ${k}` : `${k} ${r}`;
  }
  return ze({
    domain: n,
    minDepth: s,
    maxDepth: i,
    threshold: d,
    fn: (r) => [
      [r, a(r)],
      [r, t(r)]
    ],
    error: ([r, k], [P, L]) => Math.max(c.squareDist(r, P), c.squareDist(k, L)),
    midpoint: ([r, k], [P, L]) => [c.midpoint(r, P), c.midpoint(k, L)],
    onPoint: (r, [[, k], [, P]]) => {
      const L = P < k && !v, A = P > k && v;
      if (L) {
        if (v = true, u && f) {
          const O = (x + r) / 2, o = (y + P) / 2, l = (_ + k) / 2, m = (o + l) / 2;
          u += ` ${b(O, m)} L `, f = ` ${b(O, m)} L ` + f, p.fill += ` M ${u} ${f.substring(0, f.length - 2)} z `, p.upper += ` M ${u.substring(0, u.length - 2)} `, p.lower += ` M ${f.substring(0, f.length - 2)} `, u = "", f = "";
        }
      } else if (A) {
        v = false;
        const O = (x + r) / 2, o = (y + P) / 2, l = (_ + k) / 2, m = (o + l) / 2;
        u += ` ${b(O, m)} L `, f = ` ${b(O, m)} L ` + f;
      }
      v || (Number.isFinite(P) && (u = u + ` ${b(r, P)} L `), Number.isFinite(k) && (f = ` ${b(r, k)} L ` + f)), x = r, y = P, _ = k;
    }
  }), u && f && (p.fill += ` M ${u} ${f.substring(0, f.length - 2)} z `, p.lower += ` M ${f.substring(0, f.length - 2)} `, p.upper += ` M ${u.substring(0, u.length - 2)} `), p;
}
function fn(e) {
  const t = [], a = 1 / e;
  for (let n = 1; n > 0; n -= a) {
    const s = {
      d: "",
      opacity: n
    };
    t.push(s);
  }
  return t;
}
function dn(e, t) {
  t = Re(t, 0, 1);
  const a = e.length - 1 - Math.round(t * (e.length - 1));
  return e[a];
}
var vn = ["d"];
var He = defineComponent({
  name: "Parametric",
  __name: "Parametric",
  props: {
    stroked: { default: (e) => j },
    xy: {},
    t: {},
    minSamplingDepth: { default: 8 },
    maxSamplingDepth: { default: 14 }
  },
  setup(e) {
    const t = e, a = z(), n = computed(() => ({ ...j, ...t.stroked })), s = computed(() => {
      const i = 0.1 / -c.det(a.value);
      return cn(
        t.xy,
        t.t,
        t.minSamplingDepth,
        t.maxSamplingDepth,
        i
      );
    });
    return (i, d) => (openBlock(), createElementBlock("path", {
      d: s.value,
      fill: "none",
      strokeLinecap: "round",
      strokeLinejoin: "round",
      style: normalizeStyle({
        stroke: n.value.color,
        strokeOpacity: n.value.opacity,
        strokeWidth: n.value.weight,
        strokeDasharray: n.value.strokeStyle === "dashed" ? "1,10" : void 0,
        vectorEffect: "non-scaling-stroke",
        transform: "var(--mafs-view-transform)"
      })
    }, null, 12, vn));
  }
});
var zn = defineComponent({
  name: "OfX",
  __name: "OfX",
  props: {
    stroked: { default: (e) => j },
    y: {},
    minSamplingDepth: {},
    maxSamplingDepth: {}
  },
  setup(e) {
    const t = e, a = G(), n = computed(() => (i) => [i, t.y(i)]), s = computed(() => a.xPaneRange);
    return (i, d) => (openBlock(), createBlock(He, {
      xy: n.value,
      t: s.value,
      minSamplingDepth: i.minSamplingDepth,
      maxSamplingDepth: i.maxSamplingDepth,
      stroked: i.stroked
    }, null, 8, ["xy", "t", "minSamplingDepth", "maxSamplingDepth", "stroked"]));
  }
});
var Hn = defineComponent({
  name: "OfX",
  __name: "OfY",
  props: {
    stroked: { default: (e) => j },
    x: {},
    minSamplingDepth: {},
    maxSamplingDepth: {}
  },
  setup(e) {
    const t = e, a = G(), n = computed(() => (i) => [t.x(i), i]), s = computed(() => a.yPaneRange);
    return (i, d) => (openBlock(), createBlock(He, {
      xy: n.value,
      t: s.value,
      minSamplingDepth: i.minSamplingDepth,
      maxSamplingDepth: i.maxSamplingDepth,
      stroked: i.stroked
    }, null, 8, ["xy", "t", "minSamplingDepth", "maxSamplingDepth", "stroked"]));
  }
});
var H = ((e) => (e[e.UNBOUNDED = 0] = "UNBOUNDED", e[e.EQUAL = 1] = "EQUAL", e[e.INEQUAL = 2] = "INEQUAL", e))(H || {});
var mn = ["d"];
var yn = ["d", "strokeDasharray"];
var xn = ["d", "strokeDasharray"];
var Xn = defineComponent({
  name: "Inequality",
  __name: "Inequality",
  props: {
    x: {},
    y: {},
    color: {},
    weight: {},
    strokeColor: {},
    strokeOpacity: {},
    fillColor: {},
    fillOpacity: {},
    minSamplingDepth: {},
    maxSamplingDepth: {},
    upperColor: {},
    upperOpacity: {},
    upperWeight: {},
    lowerColor: {},
    lowerOpacity: {},
    lowerWeight: {}
  },
  setup(e) {
    const t = e, a = ({
      x: u,
      y: f,
      color: v = X.foreground,
      weight: x = 2,
      strokeColor: y = v,
      strokeOpacity: _ = 1,
      fillColor: b = v,
      fillOpacity: r = 0.15,
      minSamplingDepth: k = 10,
      maxSamplingDepth: P = 14,
      upperColor: L = y,
      upperOpacity: A = _,
      upperWeight: O = x,
      lowerColor: o = y,
      lowerOpacity: l = _,
      lowerWeight: m = x
    }) => ({
      x: u,
      y: f,
      color: v,
      weight: x,
      strokeColor: y,
      strokeOpacity: _,
      fillColor: b,
      fillOpacity: r,
      minSamplingDepth: k,
      maxSamplingDepth: P,
      upperColor: L,
      upperOpacity: A,
      upperWeight: O,
      lowerColor: o,
      lowerOpacity: l,
      lowerWeight: m
    }), n = computed(() => a(t)), s = G(), i = computed(() => {
      const u = t.y !== void 0 ? t.y : t.x;
      let f = H.UNBOUNDED;
      return u !== void 0 && "<=" in u && (f = H.EQUAL), u !== void 0 && "<" in u && (f = H.INEQUAL), f;
    }), d = computed(() => {
      const u = t.y !== void 0 ? t.y : t.x;
      let f = H.UNBOUNDED;
      return u !== void 0 && ">=" in u && (f = H.EQUAL), u !== void 0 && ">" in u && (f = H.INEQUAL), f;
    }), p = computed(() => {
      const u = t.y !== void 0 ? t.y : t.x, [f, v] = s.xPaneRange, [x, y] = s.yPaneRange, _ = t.y !== void 0 ? [f, v] : [x, y], b = t.y !== void 0 ? [x, y] : [f, v];
      let r = u["<"] ?? u["<="] ?? (() => b[1]), k = u[">"] ?? u[">="] ?? (() => b[0]);
      if (typeof r == "number") {
        const L = r;
        r = () => L;
      }
      if (typeof k == "number") {
        const L = k;
        k = () => L;
      }
      return pn(
        t.y !== void 0 ? "x" : "y",
        r,
        k,
        _,
        n.value.minSamplingDepth,
        n.value.maxSamplingDepth,
        0.1
      );
    });
    return (u, f) => (openBlock(), createElementBlock("g", null, [
      createBaseVNode("path", {
        d: p.value.fill,
        style: normalizeStyle({
          fill: n.value.fillColor,
          fillOpacity: n.value.fillOpacity,
          stroke: "none",
          transform: "var(--mafs-view-transform)",
          vectorEffect: "non-scaling-stroke"
        })
      }, null, 12, mn),
      i.value != unref(H).UNBOUNDED ? (openBlock(), createElementBlock("path", {
        key: 0,
        d: p.value.upper,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        strokeDasharray: i.value === unref(H).INEQUAL ? "4,8" : "",
        style: normalizeStyle({
          fill: "none",
          stroke: n.value.upperColor,
          strokeOpacity: n.value.upperOpacity,
          strokeWidth: n.value.upperWeight,
          transform: "var(--mafs-view-transform)",
          vectorEffect: "non-scaling-stroke"
        })
      }, null, 12, yn)) : createCommentVNode("", true),
      d.value != unref(H).UNBOUNDED ? (openBlock(), createElementBlock("path", {
        key: 1,
        d: p.value.lower,
        strokeLinecap: "round",
        strokeLinejoin: "round",
        strokeDasharray: d.value === unref(H).INEQUAL ? "4,8" : "",
        style: normalizeStyle({
          fill: "none",
          stroke: n.value.lowerColor,
          strokeOpacity: n.value.lowerOpacity,
          strokeWidth: n.value.lowerWeight,
          transform: "var(--mafs-view-transform)",
          vectorEffect: "non-scaling-stroke"
        })
      }, null, 12, xn)) : createCommentVNode("", true)
    ]));
  }
});
var hn = ["d"];
var Yn = defineComponent({
  name: "VectorField",
  __name: "VectorField",
  props: {
    xy: { type: Function },
    xyOpacity: { type: Function },
    step: {},
    opacityStep: {},
    color: {}
  },
  setup(e) {
    const t = e, a = () => 1, n = ({
      xy: u,
      step: f = 1,
      xyOpacity: v = a,
      opacityStep: x = v === a ? 1 : 0.2,
      color: y = X.foreground
    }) => ({
      xy: u,
      step: f,
      xyOpacity: v,
      opacityStep: x,
      color: y
    }), s = computed(() => n(t)), i = z(), d = G(), p = computed(() => {
      let u = Math.min(1, Math.max(0.01, s.value.opacityStep));
      const f = Math.ceil(1 / u);
      function v(y, _, b, r, k) {
        const P = s.value.step, L = s.value.xy, A = s.value.xyOpacity;
        for (let O = Math.floor(_); O <= Math.ceil(b); O += P)
          for (let o = Math.floor(r); o <= Math.ceil(k); o += P) {
            const l = [O, o], m = L([O, o]), g = c.mag(m), $ = c.scale(
              c.normalize(m),
              Math.min(g, P * 0.75)
            ), R = c.add(l, $), D = c.transform(l, i.value), V = c.transform($, i.value), q = c.mag(V), W = c.transform(R, i.value), ee = c.scale(c.normalize(V), Math.min(q, 5)), te = c.add(W, c.rotate(ee, 5 / 6 * Math.PI)), ce = c.add(W, c.rotate(ee, -(5 / 6) * Math.PI)), he = A([O, o]), _e = dn(y, he);
            _e.d += ` M ${D[0]} ${D[1]} L ${W[0]} ${W[1]}  L ${te[0]} ${te[1]}  L ${ce[0]} ${ce[1]}  L ${W[0]} ${W[1]} `;
          }
      }
      const x = fn(f);
      for (const [y, _] of d.xPanes)
        for (const [b, r] of d.yPanes)
          v(x, y, _, b, r);
      return x;
    });
    return (u, f) => (openBlock(true), createElementBlock(Fragment, null, renderList(p.value, (v, x) => (openBlock(), createElementBlock("path", {
      d: v.d,
      key: x,
      style: normalizeStyle({
        stroke: s.value.color,
        fill: s.value.color,
        opacity: v.opacity,
        fillOpacity: v.opacity,
        strokeOpacity: v.opacity
      }),
      strokeLinecap: "round",
      strokeLinejoin: "round"
    }, null, 12, hn))), 128));
  }
});
var _n = ["cx", "cy"];
var gn = ["r", "cx", "cy"];
var Mn = ["cx", "cy"];
var kn = ["cx", "cy"];
var we = 15;
var Pe = defineComponent({
  name: "MovablePoint",
  __name: "MovablePoint",
  props: {
    color: { default: X.pink },
    ctx: {}
  },
  setup(e) {
    const t = e, a = z(), n = Q(), s = ref(), i = ref([0, 0]), d = ref(false), p = computed(() => c.transform(t.ctx.point, c.matrixMult(a.value, n.value)));
    return useDrag(
      (u) => {
        const { last: f, movement: v, first: x, event: y } = u;
        y == null || y.stopPropagation();
        const _ = t.ctx.point;
        if (d.value = !f, x && (i.value = c.transform(_, n.value)), c.mag(v) === 0)
          return;
        const b = c.matrixInvert(a.value), r = c.matrixInvert(n.value), k = c.transform(v, b ?? c.identity);
        t.ctx.setPoint(
          c.transform(c.add(i.value, k), r ?? c.identity)
        );
      },
      {
        domTarget: s,
        eventOptions: { passive: false }
      }
    ), (u, f) => (openBlock(), createElementBlock("g", {
      ref_key: "rootRef",
      ref: s,
      class: normalizeClass(`mafs-movable-point ${d.value ? "mafs-movable-point-dragging" : ""}`),
      style: normalizeStyle({
        "--movable-point-color": t.color,
        "--movable-point-ring-size": `${we}px`
      }),
      tabindex: 0
    }, [
      createBaseVNode("circle", {
        class: "mafs-movable-point-hitbox",
        r: 30,
        cx: p.value[0],
        cy: p.value[1]
      }, null, 8, _n),
      createBaseVNode("circle", {
        class: "mafs-movable-point-focus",
        r: we + 1,
        cx: p.value[0],
        cy: p.value[1]
      }, null, 8, gn),
      createBaseVNode("circle", {
        class: "mafs-movable-point-ring",
        r: we,
        cx: p.value[0],
        cy: p.value[1]
      }, null, 8, Mn),
      createBaseVNode("circle", {
        class: "mafs-movable-point-point",
        r: 6,
        cx: p.value[0],
        cy: p.value[1]
      }, null, 8, kn)
    ], 6));
  }
});
function Se(e, { constrain: t = (a) => a } = {}) {
  const [a, n] = e, s = ref(e);
  let i = ([p, u]) => [p, u];
  return t === N.HORIZONGTAL ? i = ([p, u]) => [p, n] : t === N.VERTICAL ? i = ([p, u]) => [a, u] : typeof t == "function" && (i = t), reactive({ point: s, setPoint: (p) => {
    s.value = i(p);
  } });
}
function qn(e) {
  const { startTime: t = 0, endTime: a = 1 / 0 } = e || {}, n = ref(null), s = toRef(t), i = ref(false);
  return onMounted(() => {
    watch(i, (f, v, x) => {
      if (!window)
        return;
      let y = -1;
      const _ = toValue(a);
      function b(r) {
        r = r / 1e3, n.value || (n.value = r);
        const k = r - n.value;
        if (k >= _) {
          n.value = null, s.value = _, i.value = false;
          return;
        }
        s.value = Math.min(k, _), y = window.requestAnimationFrame(b);
      }
      i.value ? y = window.requestAnimationFrame(b) : window.cancelAnimationFrame(y), x(() => window.cancelAnimationFrame(y));
    }, {
      immediate: true
    });
  }), { time: s, playing: i, setTime: (f) => {
    s.value = f * 1e3;
  }, start: () => {
    i.value = true;
  }, stop: () => {
    n.value = null, s.value = toValue(t), i.value = false;
  } };
}
var Kn = defineComponent({
  __name: "TransformWidget",
  setup(e) {
    const t = Se([0, 0]), a = Se([1, 1]), n = Se([1, 0], {
      constrain: (i) => c.normalize(i)
    }), s = computed(() => Math.atan2(n.point[1], n.point[0]));
    return (i, d) => (openBlock(), createElementBlock("g", null, [
      createVNode($e, {
        translate: unref(t).point
      }, {
        default: withCtx(() => [
          createVNode($e, { rotate: s.value }, {
            default: withCtx(() => [
              createVNode($e, {
                scale: unref(a).point
              }, {
                default: withCtx(() => [
                  renderSlot(i.$slots, "default"),
                  createVNode(pt, {
                    points: [[0, 0], [0, 1], [1, 1], [1, 0]],
                    filled: { color: unref(X).blue }
                  }, null, 8, ["filled"])
                ]),
                _: 3
              }, 8, ["scale"]),
              createVNode(vt, {
                center: [0, 0],
                radius: 1,
                filled: { strokeStyle: "dashed", strokeOpacity: 0.5, fillOpacity: 0, color: unref(X).green }
              }, null, 8, ["filled"]),
              createVNode(Pe, {
                ctx: unref(a),
                color: unref(X).blue
              }, null, 8, ["ctx", "color"])
            ]),
            _: 3
          }, 8, ["rotate"]),
          createVNode(Pe, {
            ctx: unref(n),
            color: unref(X).green
          }, null, 8, ["ctx", "color"])
        ]),
        _: 3
      }, 8, ["translate"]),
      createVNode(Pe, { ctx: unref(t) }, null, 8, ["ctx"])
    ]));
  }
});
var bn = {
  class: "mafs-shadow",
  fontFamily: "monospace"
};
var $n = ["x", "y"];
var wn = ["x", "y"];
var Pn = ["x", "y"];
var Sn = ["x", "y"];
var Gn = defineComponent({
  name: "ViewportInfo",
  __name: "ViewportInfo",
  props: {
    precision: { default: 3 }
  },
  setup(e) {
    const t = nt(), a = G(), n = z(), s = computed(() => c.transform([t.xMin, t.yMin], n.value)), i = computed(() => a.xPanes.map((p) => `(${p.join(", ")})`).join("   ")), d = computed(() => a.yPanes.map((p) => `(${p.join(", ")})`).join("   "));
    return (p, u) => (openBlock(), createElementBlock("g", bn, [
      createBaseVNode("text", {
        x: s.value[0] + 10,
        y: s.value[1] - 70
      }, " x: " + toDisplayString(unref(t).xMin.toFixed(p.precision)) + ", " + toDisplayString(unref(t).xMax.toFixed(p.precision)), 9, $n),
      createBaseVNode("text", {
        x: s.value[0] + 10,
        y: s.value[1] - 50
      }, " y: " + toDisplayString(unref(t).yMin.toFixed(p.precision)) + ", " + toDisplayString(unref(t).yMax.toFixed(p.precision)), 9, wn),
      createBaseVNode("text", {
        x: s.value[0] + 10,
        y: s.value[1] - 30
      }, " xPanes: " + toDisplayString(i.value), 9, Pn),
      createBaseVNode("text", {
        x: s.value[0] + 10,
        y: s.value[1] - 10
      }, " yPanes: " + toDisplayString(d.value), 9, Sn)
    ]));
  }
});
export {
  N as AlignType,
  H as BoundType,
  ve as CardinalDirection,
  Nn as Cartesian,
  vt as Circle,
  dt as Ellipse,
  Xn as Inequality,
  En as Mafs,
  Pe as MovablePoint,
  zn as OfX,
  Hn as OfY,
  He as Parametric,
  Dn as Point,
  ln as PointAngle,
  Fn as PointSlope,
  Vn as Polar,
  pt as Polygon,
  In as Polyline,
  jn as Segment,
  Rn as Text,
  X as Theme,
  rn as ThroughPoints,
  $e as Transform,
  Kn as TransformWidget,
  Un as Vector,
  Yn as VectorField,
  Gn as ViewportInfo,
  Re as clamp,
  oe as defaultFilledProps,
  j as defaultStrokedProps,
  dn as findClosetLayer,
  je as genID,
  fn as generateOpacityLayers,
  Wn as markerOdd,
  Bn as markerPi,
  ue as range,
  B as round,
  pn as sampleInequality,
  cn as sampleParametric,
  nt as useInjectCoordinateContext,
  G as useInjectPaneContext,
  Cn as useInjectSpanContext,
  Q as useInjectUserTransform,
  z as useInjectViewTransform,
  Se as useMovablePoint,
  tt as useProvideCoordinateContext,
  at as useProvidePaneContext,
  st as useProvideSpanContext,
  Ve as useProvideUserTransform,
  ot as useProvideViewTransform,
  qn as useStopwatch,
  c as vec
};
//# sourceMappingURL=mafs-vue.js.map
