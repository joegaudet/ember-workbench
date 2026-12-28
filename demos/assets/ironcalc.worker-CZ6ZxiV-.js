(function() {
	var e = Object.defineProperty, t = (t, n) => {
		let r = Object.setPrototypeOf({}, null);
		for (var o in t) e(r, o, {
			get: t[o],
			enumerable: !0
		});
		return 1 & n || e(r, Symbol.toStringTag, { value: "Module" }), 2 & n ? r : Object.preventExtensions(r);
	};
	const n = [
		"Int8Array",
		"Uint8Array",
		"Uint8ClampedArray",
		"Int16Array",
		"Uint16Array",
		"Int32Array",
		"Uint32Array",
		"Float32Array",
		"Float64Array",
		"BigInt64Array",
		"BigUint64Array"
	], r = [
		"Function",
		"Generator",
		"AsyncGenerator",
		"GeneratorFunction",
		"AsyncGeneratorFunction",
		"AsyncFunction",
		"Observable",
		"Array",
		"Buffer",
		"Blob",
		"Object",
		"RegExp",
		"Date",
		"Error",
		"Map",
		"Set",
		"WeakMap",
		"WeakSet",
		"WeakRef",
		"ArrayBuffer",
		"SharedArrayBuffer",
		"DataView",
		"Promise",
		"URL",
		"FormData",
		"URLSearchParams",
		"HTMLElement",
		"NaN",
		...n
	], o = [
		"null",
		"undefined",
		"string",
		"number",
		"bigint",
		"boolean",
		"symbol"
	], i = (e) => {
		const t = Object.prototype.toString.call(e).slice(8, -1);
		return /HTML\w+Element/.test(t) && A(e) ? "HTMLElement" : (n = t, r.includes(n) ? t : void 0);
		var n;
	};
	function s(e) {
		if (null === e) return "null";
		switch (typeof e) {
			case "undefined": return "undefined";
			case "string": return "string";
			case "number": return Number.isNaN(e) ? "NaN" : "number";
			case "boolean": return "boolean";
			case "function": return "Function";
			case "bigint": return "bigint";
			case "symbol": return "symbol";
		}
		if (x(e)) return "Observable";
		if (d(e)) return "Array";
		if (g(e)) return "Buffer";
		const t = i(e);
		if (t && "Object" !== t) return t;
		if (a(e)) return "Promise";
		if (e instanceof String || e instanceof Boolean || e instanceof Number) throw new TypeError("Please don't use object wrappers for primitive types");
		return "Object";
	}
	function a(e) {
		return b(e?.then) && b(e?.catch);
	}
	const _ = Object.assign(s, {
		all: function(e, ...t) {
			if (Array.isArray(e)) {
				const n = e;
				c(n, 0 === t.length);
				const r = (e) => n.every((t) => t(e));
				return 0 === t.length ? r : W(Array.prototype.every, r, t);
			}
			return W(Array.prototype.every, e, t);
		},
		any: u,
		array: d,
		arrayBuffer: function(e) {
			return "ArrayBuffer" === i(e);
		},
		arrayLike: function(e) {
			return !R(e) && !b(e) && P(e.length);
		},
		asyncFunction: function(e) {
			return "AsyncFunction" === i(e);
		},
		asyncGenerator: function(e) {
			return f(e) && b(e.next) && b(e.throw);
		},
		asyncGeneratorFunction: function(e) {
			return "AsyncGeneratorFunction" === i(e);
		},
		asyncIterable: f,
		bigint: function(e) {
			return "bigint" == typeof e;
		},
		bigInt64Array: function(e) {
			return "BigInt64Array" === i(e);
		},
		bigUint64Array: function(e) {
			return "BigUint64Array" === i(e);
		},
		blob: function(e) {
			return "Blob" === i(e);
		},
		boolean: function(e) {
			return !0 === e || !1 === e;
		},
		boundFunction: function(e) {
			return b(e) && !Object.hasOwn(e, "prototype");
		},
		buffer: g,
		class: function(e) {
			return b(e) && /^class(\s+|{)/.test(e.toString());
		},
		dataView: function(e) {
			return "DataView" === i(e);
		},
		date: m,
		detect: s,
		directInstanceOf: function(e, t) {
			return null != e && Object.getPrototypeOf(e) === t.prototype;
		},
		emptyArray: function(e) {
			return d(e) && 0 === e.length;
		},
		emptyMap: function(e) {
			return E(e) && 0 === e.size;
		},
		emptyObject: function(e) {
			return T(e) && !E(e) && !D(e) && 0 === Object.keys(e).length;
		},
		emptySet: function(e) {
			return D(e) && 0 === e.size;
		},
		emptyString: w,
		emptyStringOrWhitespace: h,
		enumCase: function(e, t) {
			return Object.values(t).includes(e);
		},
		error: function(e) {
			return "Error" === i(e);
		},
		evenInteger: function(e) {
			return l(0)(e);
		},
		falsy: function(e) {
			return !e;
		},
		float32Array: function(e) {
			return "Float32Array" === i(e);
		},
		float64Array: function(e) {
			return "Float64Array" === i(e);
		},
		formData: function(e) {
			return "FormData" === i(e);
		},
		function: b,
		generator: function(e) {
			return v(e) && b(e?.next) && b(e?.throw);
		},
		generatorFunction: function(e) {
			return "GeneratorFunction" === i(e);
		},
		htmlElement: A,
		infinite: function(e) {
			return e === Number.POSITIVE_INFINITY || e === Number.NEGATIVE_INFINITY;
		},
		inRange: function(e, t) {
			if (O(t)) return e >= Math.min(0, t) && e <= Math.max(t, 0);
			if (d(t) && 2 === t.length) return e >= Math.min(...t) && e <= Math.max(...t);
			throw new TypeError(`Invalid range: ${JSON.stringify(t)}`);
		},
		int16Array: function(e) {
			return "Int16Array" === i(e);
		},
		int32Array: function(e) {
			return "Int32Array" === i(e);
		},
		int8Array: function(e) {
			return "Int8Array" === i(e);
		},
		integer: S,
		iterable: v,
		map: E,
		nan: N,
		nativePromise: C,
		negativeNumber: function(e) {
			return O(e) && e < 0;
		},
		nodeStream: function(e) {
			return T(e) && b(e.pipe) && !x(e);
		},
		nonEmptyArray: function(e) {
			return d(e) && e.length > 0;
		},
		nonEmptyMap: function(e) {
			return E(e) && e.size > 0;
		},
		nonEmptyObject: function(e) {
			return T(e) && !E(e) && !D(e) && Object.keys(e).length > 0;
		},
		nonEmptySet: function(e) {
			return D(e) && e.size > 0;
		},
		nonEmptyString: function(e) {
			return U(e) && e.length > 0;
		},
		nonEmptyStringAndNotWhitespace: function(e) {
			return U(e) && !h(e);
		},
		null: I,
		nullOrUndefined: R,
		number: O,
		numericString: function(e) {
			return U(e) && !h(e) && !Number.isNaN(Number(e));
		},
		object: T,
		observable: x,
		oddInteger: function(e) {
			return l(1)(e);
		},
		plainObject: F,
		positiveNumber: function(e) {
			return O(e) && e > 0;
		},
		primitive: function(e) {
			return I(e) || (t = typeof e, o.includes(t));
			var t;
		},
		promise: function(e) {
			return C(e) || a(e);
		},
		propertyKey: function(e) {
			return u([
				U,
				O,
				M
			], e);
		},
		regExp: function(e) {
			return "RegExp" === i(e);
		},
		safeInteger: L,
		set: D,
		sharedArrayBuffer: function(e) {
			return "SharedArrayBuffer" === i(e);
		},
		string: U,
		symbol: M,
		truthy: function(e) {
			return Boolean(e);
		},
		tupleLike: function(e, t) {
			return !(!d(t) || !d(e) || t.length !== e.length) && t.every((t, n) => t(e[n]));
		},
		typedArray: function(e) {
			return t = i(e), n.includes(t);
			var t;
		},
		uint16Array: function(e) {
			return "Uint16Array" === i(e);
		},
		uint32Array: function(e) {
			return "Uint32Array" === i(e);
		},
		uint8Array: function(e) {
			return "Uint8Array" === i(e);
		},
		uint8ClampedArray: function(e) {
			return "Uint8ClampedArray" === i(e);
		},
		undefined: k,
		urlInstance: function(e) {
			return "URL" === i(e);
		},
		urlSearchParams: function(e) {
			return "URLSearchParams" === i(e);
		},
		urlString: function(e) {
			if (!U(e)) return !1;
			try {
				return new URL(e), !0;
			} catch {
				return !1;
			}
		},
		optional: function(e, t) {
			return k(e) || t(e);
		},
		validDate: function(e) {
			return m(e) && !N(Number(e));
		},
		validLength: P,
		weakMap: function(e) {
			return "WeakMap" === i(e);
		},
		weakRef: function(e) {
			return "WeakRef" === i(e);
		},
		weakSet: function(e) {
			return "WeakSet" === i(e);
		},
		whitespaceString: $
	});
	function l(e) {
		return (t) => S(t) && Math.abs(t % 2) === e;
	}
	function c(e, t) {
		if (0 !== e.length) {
			for (const n of e) if (!b(n)) throw new TypeError(`Invalid predicate: ${JSON.stringify(n)}`);
		} else if (!t) throw new TypeError("Invalid predicate array");
	}
	function u(e, ...t) {
		if (Array.isArray(e)) {
			const n = e;
			c(n, 0 === t.length);
			const r = (e) => n.some((t) => t(e));
			return 0 === t.length ? r : W(Array.prototype.some, r, t);
		}
		return W(Array.prototype.some, e, t);
	}
	function d(e, t) {
		return !!Array.isArray(e) && (!b(t) || e.every((e) => t(e)));
	}
	function f(e) {
		return b(e?.[Symbol.asyncIterator]);
	}
	function g(e) {
		return e?.constructor?.isBuffer?.(e) ?? !1;
	}
	function m(e) {
		return "Date" === i(e);
	}
	function w(e) {
		return U(e) && 0 === e.length;
	}
	function h(e) {
		return w(e) || $(e);
	}
	function b(e) {
		return "function" == typeof e;
	}
	const p = 1, y = [
		"innerHTML",
		"ownerDocument",
		"style",
		"attributes",
		"nodeValue"
	];
	function A(e) {
		return T(e) && e.nodeType === p && U(e.nodeName) && !F(e) && y.every((t) => t in e);
	}
	function S(e) {
		return Number.isInteger(e);
	}
	function v(e) {
		return b(e?.[Symbol.iterator]);
	}
	function E(e) {
		return "Map" === i(e);
	}
	function N(e) {
		return Number.isNaN(e);
	}
	function C(e) {
		return "Promise" === i(e);
	}
	function I(e) {
		return null === e;
	}
	function R(e) {
		return I(e) || k(e);
	}
	function O(e) {
		return "number" == typeof e && !Number.isNaN(e);
	}
	function T(e) {
		return !I(e) && ("object" == typeof e || b(e));
	}
	function x(e) {
		return !!e && (void 0 !== Symbol.observable && e === e[Symbol.observable]?.() || e === e["@@observable"]?.());
	}
	function F(e) {
		if ("object" != typeof e || null === e) return !1;
		const t = Object.getPrototypeOf(e);
		return !(null !== t && t !== Object.prototype && null !== Object.getPrototypeOf(t) || Symbol.toStringTag in e || Symbol.iterator in e);
	}
	function L(e) {
		return Number.isSafeInteger(e);
	}
	function D(e) {
		return "Set" === i(e);
	}
	function U(e) {
		return "string" == typeof e;
	}
	function M(e) {
		return "symbol" == typeof e;
	}
	function k(e) {
		return void 0 === e;
	}
	function P(e) {
		return L(e) && e >= 0;
	}
	function $(e) {
		return U(e) && /^\s+$/.test(e);
	}
	function W(e, t, n) {
		if (!b(t)) throw new TypeError(`Invalid predicate: ${JSON.stringify(t)}`);
		if (0 === n.length) throw new TypeError("Invalid number of values");
		return e.call(n, t);
	}
	new Intl.ListFormat("en", {
		style: "long",
		type: "conjunction"
	}), new Intl.ListFormat("en", {
		style: "long",
		type: "disjunction"
	}), B = {
		isArray: "Array",
		isArrayBuffer: "ArrayBuffer",
		isArrayLike: "array-like",
		isAsyncFunction: "AsyncFunction",
		isAsyncGenerator: "AsyncGenerator",
		isAsyncGeneratorFunction: "AsyncGeneratorFunction",
		isAsyncIterable: "AsyncIterable",
		isBigint: "bigint",
		isBigInt64Array: "BigInt64Array",
		isBigUint64Array: "BigUint64Array",
		isBlob: "Blob",
		isBoolean: "boolean",
		isBoundFunction: "Function",
		isBuffer: "Buffer",
		isClass: "Class",
		isDataView: "DataView",
		isDate: "Date",
		isDirectInstanceOf: "T",
		isEmptyArray: "empty array",
		isEmptyMap: "empty map",
		isEmptyObject: "empty object",
		isEmptySet: "empty set",
		isEmptyString: "empty string",
		isEmptyStringOrWhitespace: "empty string or whitespace",
		isEnumCase: "EnumCase",
		isError: "Error",
		isEvenInteger: "even integer",
		isFalsy: "falsy",
		isFloat32Array: "Float32Array",
		isFloat64Array: "Float64Array",
		isFormData: "FormData",
		isFunction: "Function",
		isGenerator: "Generator",
		isGeneratorFunction: "GeneratorFunction",
		isHtmlElement: "HTMLElement",
		isInfinite: "infinite number",
		isInRange: "in range",
		isInt16Array: "Int16Array",
		isInt32Array: "Int32Array",
		isInt8Array: "Int8Array",
		isInteger: "integer",
		isIterable: "Iterable",
		isMap: "Map",
		isNan: "NaN",
		isNativePromise: "native Promise",
		isNegativeNumber: "negative number",
		isNodeStream: "Node.js Stream",
		isNonEmptyArray: "non-empty array",
		isNonEmptyMap: "non-empty map",
		isNonEmptyObject: "non-empty object",
		isNonEmptySet: "non-empty set",
		isNonEmptyString: "non-empty string",
		isNonEmptyStringAndNotWhitespace: "non-empty string and not whitespace",
		isNull: "null",
		isNullOrUndefined: "null or undefined",
		isNumber: "number",
		isNumericString: "string with a number",
		isObject: "Object",
		isObservable: "Observable",
		isOddInteger: "odd integer",
		isPlainObject: "plain object",
		isPositiveNumber: "positive number",
		isPrimitive: "primitive",
		isPromise: "Promise",
		isPropertyKey: "PropertyKey",
		isRegExp: "RegExp",
		isSafeInteger: "integer",
		isSet: "Set",
		isSharedArrayBuffer: "SharedArrayBuffer",
		isString: "string",
		isSymbol: "symbol",
		isTruthy: "truthy",
		isTupleLike: "tuple-like",
		isTypedArray: "TypedArray",
		isUint16Array: "Uint16Array",
		isUint32Array: "Uint32Array",
		isUint8Array: "Uint8Array",
		isUint8ClampedArray: "Uint8ClampedArray",
		isUndefined: "undefined",
		isUrlInstance: "URL",
		isUrlSearchParams: "URLSearchParams",
		isUrlString: "string with a URL",
		isValidDate: "valid Date",
		isValidLength: "valid length",
		isWeakMap: "WeakMap",
		isWeakRef: "WeakRef",
		isWeakSet: "WeakSet",
		isWhitespaceString: "whitespace string"
	}, Object.keys(B);
	var B, j = t({
		ic_tz_all: () => z,
		ic_tz_parts: () => X,
		ic_tz_validate: () => H
	});
	const V = /* @__PURE__ */ new Map();
	function G(e) {
		let t = V.get(e);
		return t || (t = new Intl.DateTimeFormat("en-US", {
			timeZone: e,
			year: "numeric",
			month: "2-digit",
			day: "2-digit",
			hour: "2-digit",
			minute: "2-digit",
			second: "2-digit",
			hourCycle: "h23"
		}), V.set(e, t)), t;
	}
	function H(e) {
		try {
			return G(e), !0;
		} catch (t) {
			return !1;
		}
	}
	function z() {
		try {
			const e = Intl.supportedValuesOf("timeZone"), t = new Set(e);
			for (const n of ["UTC", "GMT"]) t.add(n);
			return Array.from(t);
		} catch (e) {
			return console.log(e), [];
		}
	}
	function X(e, t) {
		const n = {};
		for (const r of G(t).formatToParts(new Date(e))) n[r.type] = 0 | r.value;
		return [
			n.year,
			n.month,
			n.day,
			n.hour,
			n.minute,
			n.second
		];
	}
	var K, Y;
	(function(e) {
		e.All = "All", e.Inner = "Inner", e.Outer = "Outer", e.Top = "Top", e.Right = "Right", e.Bottom = "Bottom", e.Left = "Left", e.CenterH = "CenterH", e.CenterV = "CenterV", e.None = "None";
	})(K || (K = {})), function(e) {
		e.Thin = "thin", e.Medium = "medium", e.Thick = "thick", e.Double = "double", e.Dotted = "dotted", e.SlantDashDot = "slantdashdot", e.MediumDashed = "mediumdashed", e.MediumDashDotDot = "mediumdashdotdot", e.MediumDashDot = "mediumdashdot";
	}(Y || (Y = {}));
	var Z = class e {
		static __wrap(t) {
			const n = Object.create(e.prototype);
			return n.__wbg_ptr = t, J.register(n, n.__wbg_ptr, n), n;
		}
		__destroy_into_raw() {
			const e = this.__wbg_ptr;
			return this.__wbg_ptr = 0, J.unregister(this), e;
		}
		free() {
			const e = this.__destroy_into_raw();
			he.__wbg_model_free(e, 0);
		}
		addConditionalFormatting(e, t, n) {
			const r = ue(t, he.__wbindgen_malloc, he.__wbindgen_realloc), o = be, i = he.model_addConditionalFormatting(this.__wbg_ptr, e, r, o, n);
			if (i[1]) throw de(i[0]);
		}
		applyExternalDiffs(e) {
			const t = ce(e, he.__wbindgen_malloc), n = be, r = he.model_applyExternalDiffs(this.__wbg_ptr, t, n);
			if (r[1]) throw de(r[0]);
		}
		autoFillColumns(e, t) {
			const n = he.model_autoFillColumns(this.__wbg_ptr, e, t);
			if (n[1]) throw de(n[0]);
		}
		autoFillRows(e, t) {
			const n = he.model_autoFillRows(this.__wbg_ptr, e, t);
			if (n[1]) throw de(n[0]);
		}
		canRedo() {
			return 0 !== he.model_canRedo(this.__wbg_ptr);
		}
		canUndo() {
			return 0 !== he.model_canUndo(this.__wbg_ptr);
		}
		copyToClipboard() {
			const e = he.model_copyToClipboard(this.__wbg_ptr);
			if (e[2]) throw de(e[1]);
			return de(e[0]);
		}
		createNamedStyle(e, t, n) {
			const r = ue(e, he.__wbindgen_malloc, he.__wbindgen_realloc), o = be, i = he.model_createNamedStyle(this.__wbg_ptr, r, o, t, n);
			if (i[1]) throw de(i[0]);
		}
		cycleReference(e, t, n) {
			const r = ue(e, he.__wbindgen_malloc, he.__wbindgen_realloc), o = be, i = he.model_cycleReference(this.__wbg_ptr, r, o, t, n);
			if (i[2]) throw de(i[1]);
			return de(i[0]);
		}
		deleteCellLink(e, t, n) {
			const r = he.model_deleteCellLink(this.__wbg_ptr, e, t, n);
			if (r[1]) throw de(r[0]);
		}
		deleteColumns(e, t, n) {
			const r = he.model_deleteColumns(this.__wbg_ptr, e, t, n);
			if (r[1]) throw de(r[0]);
		}
		deleteConditionalFormatting(e, t) {
			const n = he.model_deleteConditionalFormatting(this.__wbg_ptr, e, t);
			if (n[1]) throw de(n[0]);
		}
		deleteDefinedName(e, t) {
			const n = ue(e, he.__wbindgen_malloc, he.__wbindgen_realloc), r = be, o = he.model_deleteDefinedName(this.__wbg_ptr, n, r, le(t) ? Number.MAX_SAFE_INTEGER : t >>> 0);
			if (o[1]) throw de(o[0]);
		}
		deleteNamedStyle(e) {
			const t = ue(e, he.__wbindgen_malloc, he.__wbindgen_realloc), n = be, r = he.model_deleteNamedStyle(this.__wbg_ptr, t, n);
			if (r[1]) throw de(r[0]);
		}
		deleteRows(e, t, n) {
			const r = he.model_deleteRows(this.__wbg_ptr, e, t, n);
			if (r[1]) throw de(r[0]);
		}
		deleteSheet(e) {
			const t = he.model_deleteSheet(this.__wbg_ptr, e);
			if (t[1]) throw de(t[0]);
		}
		duplicateSheet(e) {
			const t = he.model_duplicateSheet(this.__wbg_ptr, e);
			if (t[1]) throw de(t[0]);
		}
		evaluate() {
			he.model_evaluate(this.__wbg_ptr);
		}
		flushSendQueue() {
			const e = he.model_flushSendQueue(this.__wbg_ptr);
			var t = te(e[0], e[1]).slice();
			return he.__wbindgen_free(e[0], 1 * e[1], 1), t;
		}
		static fromBytes(t, n) {
			const r = ce(t, he.__wbindgen_malloc), o = be, i = ue(n, he.__wbindgen_malloc, he.__wbindgen_realloc), s = be, a = he.model_fromBytes(r, o, i, s);
			if (a[2]) throw de(a[1]);
			return e.__wrap(a[0]);
		}
		getBuiltinNamedStyles() {
			const e = he.model_getBuiltinNamedStyles(this.__wbg_ptr);
			if (e[2]) throw de(e[1]);
			return de(e[0]);
		}
		getCellArrayStructure(e, t, n) {
			const r = he.model_getCellArrayStructure(this.__wbg_ptr, e, t, n);
			if (r[2]) throw de(r[1]);
			return de(r[0]);
		}
		getCellContent(e, t, n) {
			let r, o;
			try {
				const a = he.model_getCellContent(this.__wbg_ptr, e, t, n);
				var i = a[0], s = a[1];
				if (a[3]) throw i = 0, s = 0, de(a[2]);
				return r = i, o = s, ie(i, s);
			} finally {
				he.__wbindgen_free(r, o, 1);
			}
		}
		getCellLink(e, t, n) {
			const r = he.model_getCellLink(this.__wbg_ptr, e, t, n);
			if (r[2]) throw de(r[1]);
			return de(r[0]);
		}
		getCellStyle(e, t, n) {
			const r = he.model_getCellStyle(this.__wbg_ptr, e, t, n);
			if (r[2]) throw de(r[1]);
			return de(r[0]);
		}
		getCellType(e, t, n) {
			const r = he.model_getCellType(this.__wbg_ptr, e, t, n);
			if (r[2]) throw de(r[1]);
			return r[0];
		}
		getColumnWidth(e, t) {
			const n = he.model_getColumnWidth(this.__wbg_ptr, e, t);
			if (n[2]) throw de(n[1]);
			return n[0];
		}
		getColumnsWithData(e, t) {
			const n = he.model_getColumnsWithData(this.__wbg_ptr, e, t);
			if (n[3]) throw de(n[2]);
			var r = ee(n[0], n[1]).slice();
			return he.__wbindgen_free(n[0], 4 * n[1], 4), r;
		}
		getConditionalFormattingList(e) {
			const t = he.model_getConditionalFormattingList(this.__wbg_ptr, e);
			if (t[2]) throw de(t[1]);
			return de(t[0]);
		}
		getDefinedNameList() {
			const e = he.model_getDefinedNameList(this.__wbg_ptr);
			if (e[2]) throw de(e[1]);
			return de(e[0]);
		}
		getDxfForConditionalFormatting(e, t) {
			const n = he.model_getDxfForConditionalFormatting(this.__wbg_ptr, e, t);
			if (n[2]) throw de(n[1]);
			return de(n[0]);
		}
		getFirstNonEmptyInRowAfterColumn(e, t, n) {
			const r = he.model_getFirstNonEmptyInRowAfterColumn(this.__wbg_ptr, e, t, n);
			if (r[2]) throw de(r[1]);
			return r[0] === Number.MAX_SAFE_INTEGER ? void 0 : r[0];
		}
		getFmtSettings() {
			const e = he.model_getFmtSettings(this.__wbg_ptr);
			if (e[2]) throw de(e[1]);
			return de(e[0]);
		}
		getFormattedCellValue(e, t, n) {
			let r, o;
			try {
				const a = he.model_getFormattedCellValue(this.__wbg_ptr, e, t, n);
				var i = a[0], s = a[1];
				if (a[3]) throw i = 0, s = 0, de(a[2]);
				return r = i, o = s, ie(i, s);
			} finally {
				he.__wbindgen_free(r, o, 1);
			}
		}
		getFormulaCompletion(e, t, n, r, o) {
			const i = ue(r, he.__wbindgen_malloc, he.__wbindgen_realloc), s = be, a = he.model_getFormulaCompletion(this.__wbg_ptr, e, t, n, i, s, o);
			if (a[2]) throw de(a[1]);
			return de(a[0]);
		}
		getFrozenColumnsCount(e) {
			const t = he.model_getFrozenColumnsCount(this.__wbg_ptr, e);
			if (t[2]) throw de(t[1]);
			return t[0];
		}
		getFrozenRowsCount(e) {
			const t = he.model_getFrozenRowsCount(this.__wbg_ptr, e);
			if (t[2]) throw de(t[1]);
			return t[0];
		}
		getLanguage() {
			let e, t;
			try {
				const n = he.model_getLanguage(this.__wbg_ptr);
				return e = n[0], t = n[1], ie(n[0], n[1]);
			} finally {
				he.__wbindgen_free(e, t, 1);
			}
		}
		getLastNonEmptyInRowBeforeColumn(e, t, n) {
			const r = he.model_getLastNonEmptyInRowBeforeColumn(this.__wbg_ptr, e, t, n);
			if (r[2]) throw de(r[1]);
			return r[0] === Number.MAX_SAFE_INTEGER ? void 0 : r[0];
		}
		getLinks(e) {
			const t = he.model_getLinks(this.__wbg_ptr, e);
			if (t[2]) throw de(t[1]);
			return de(t[0]);
		}
		getLocale() {
			let e, t;
			try {
				const n = he.model_getLocale(this.__wbg_ptr);
				return e = n[0], t = n[1], ie(n[0], n[1]);
			} finally {
				he.__wbindgen_free(e, t, 1);
			}
		}
		getMergedCells(e) {
			const t = he.model_getMergedCells(this.__wbg_ptr, e);
			if (t[2]) throw de(t[1]);
			return de(t[0]);
		}
		getName() {
			let e, t;
			try {
				const n = he.model_getName(this.__wbg_ptr);
				return e = n[0], t = n[1], ie(n[0], n[1]);
			} finally {
				he.__wbindgen_free(e, t, 1);
			}
		}
		getNamedStyleIncludes(e) {
			const t = ue(e, he.__wbindgen_malloc, he.__wbindgen_realloc), n = be, r = he.model_getNamedStyleIncludes(this.__wbg_ptr, t, n);
			if (r[2]) throw de(r[1]);
			return de(r[0]);
		}
		getNamedStyleList() {
			const e = he.model_getNamedStyleList(this.__wbg_ptr);
			var t = function(e, t) {
				e >>>= 0;
				const n = re(), r = [];
				for (let o = e; o < e + 4 * t; o += 4) r.push(he.__wbindgen_externrefs.get(n.getUint32(o, !0)));
				return he.__externref_drop_slice(e, t), r;
			}(e[0], e[1]);
			return he.__wbindgen_free(e[0], 4 * e[1], 4), t;
		}
		getNamedStyle(e) {
			const t = ue(e, he.__wbindgen_malloc, he.__wbindgen_realloc), n = be, r = he.model_getNamedStyle(this.__wbg_ptr, t, n);
			if (r[2]) throw de(r[1]);
			return de(r[0]);
		}
		getRowHeight(e, t) {
			const n = he.model_getRowHeight(this.__wbg_ptr, e, t);
			if (n[2]) throw de(n[1]);
			return n[0];
		}
		getRowsWithData(e, t) {
			const n = he.model_getRowsWithData(this.__wbg_ptr, e, t);
			if (n[3]) throw de(n[2]);
			var r = ee(n[0], n[1]).slice();
			return he.__wbindgen_free(n[0], 4 * n[1], 4), r;
		}
		getScrollX() {
			const e = he.model_getScrollX(this.__wbg_ptr);
			if (e[2]) throw de(e[1]);
			return e[0];
		}
		getScrollY() {
			const e = he.model_getScrollY(this.__wbg_ptr);
			if (e[2]) throw de(e[1]);
			return e[0];
		}
		getSelectedCell() {
			const e = he.model_getSelectedCell(this.__wbg_ptr);
			var t = ee(e[0], e[1]).slice();
			return he.__wbindgen_free(e[0], 4 * e[1], 4), t;
		}
		getSelectedSheet() {
			return he.model_getSelectedSheet(this.__wbg_ptr) >>> 0;
		}
		getSelectedView() {
			return he.model_getSelectedView(this.__wbg_ptr);
		}
		getShowGridLines(e) {
			const t = he.model_getShowGridLines(this.__wbg_ptr, e);
			if (t[2]) throw de(t[1]);
			return 0 !== t[0];
		}
		getTheme() {
			const e = he.model_getTheme(this.__wbg_ptr);
			if (e[2]) throw de(e[1]);
			return de(e[0]);
		}
		getTimezone() {
			let e, t;
			try {
				const n = he.model_getTimezone(this.__wbg_ptr);
				return e = n[0], t = n[1], ie(n[0], n[1]);
			} finally {
				he.__wbindgen_free(e, t, 1);
			}
		}
		getWorksheetsProperties() {
			return he.model_getWorksheetsProperties(this.__wbg_ptr);
		}
		hideSheet(e) {
			const t = he.model_hideSheet(this.__wbg_ptr, e);
			if (t[1]) throw de(t[0]);
		}
		insertColumns(e, t, n) {
			const r = he.model_insertColumns(this.__wbg_ptr, e, t, n);
			if (r[1]) throw de(r[0]);
		}
		insertRows(e, t, n) {
			const r = he.model_insertRows(this.__wbg_ptr, e, t, n);
			if (r[1]) throw de(r[0]);
		}
		isValidDefinedName(e, t, n) {
			const r = ue(e, he.__wbindgen_malloc, he.__wbindgen_realloc), o = be, i = ue(n, he.__wbindgen_malloc, he.__wbindgen_realloc), s = be, a = he.model_isValidDefinedName(this.__wbg_ptr, r, o, le(t) ? Number.MAX_SAFE_INTEGER : t >>> 0, i, s);
			if (a[1]) throw de(a[0]);
		}
		lowerConditionalFormattingPriority(e, t) {
			const n = he.model_lowerConditionalFormattingPriority(this.__wbg_ptr, e, t);
			if (n[1]) throw de(n[0]);
		}
		mergeCellsAcross(e) {
			const t = he.model_mergeCellsAcross(this.__wbg_ptr, e);
			if (t[1]) throw de(t[0]);
		}
		mergeCellsCenter(e) {
			const t = he.model_mergeCellsCenter(this.__wbg_ptr, e);
			if (t[1]) throw de(t[0]);
		}
		mergeCellsDown(e) {
			const t = he.model_mergeCellsDown(this.__wbg_ptr, e);
			if (t[1]) throw de(t[0]);
		}
		mergeCells(e) {
			const t = he.model_mergeCells(this.__wbg_ptr, e);
			if (t[1]) throw de(t[0]);
		}
		moveColumns(e, t, n, r) {
			const o = he.model_moveColumns(this.__wbg_ptr, e, t, n, r);
			if (o[1]) throw de(o[0]);
		}
		moveRows(e, t, n, r) {
			const o = he.model_moveRows(this.__wbg_ptr, e, t, n, r);
			if (o[1]) throw de(o[0]);
		}
		moveSheet(e, t) {
			const n = he.model_moveSheet(this.__wbg_ptr, e, t);
			if (n[1]) throw de(n[0]);
		}
		newDefinedName(e, t, n) {
			const r = ue(e, he.__wbindgen_malloc, he.__wbindgen_realloc), o = be, i = ue(n, he.__wbindgen_malloc, he.__wbindgen_realloc), s = be, a = he.model_newDefinedName(this.__wbg_ptr, r, o, le(t) ? Number.MAX_SAFE_INTEGER : t >>> 0, i, s);
			if (a[1]) throw de(a[0]);
		}
		newSheet() {
			const e = he.model_newSheet(this.__wbg_ptr);
			if (e[1]) throw de(e[0]);
		}
		constructor(e, t, n, r) {
			const o = ue(e, he.__wbindgen_malloc, he.__wbindgen_realloc), i = be, s = ue(t, he.__wbindgen_malloc, he.__wbindgen_realloc), a = be, _ = ue(n, he.__wbindgen_malloc, he.__wbindgen_realloc), l = be, c = ue(r, he.__wbindgen_malloc, he.__wbindgen_realloc), u = be, d = he.model_new(o, i, s, a, _, l, c, u);
			if (d[2]) throw de(d[1]);
			return this.__wbg_ptr = d[0], J.register(this, this.__wbg_ptr, this), this;
		}
		onApplyNamedStyle(e) {
			const t = ue(e, he.__wbindgen_malloc, he.__wbindgen_realloc), n = be, r = he.model_onApplyNamedStyle(this.__wbg_ptr, t, n);
			if (r[1]) throw de(r[0]);
		}
		onAreaSelecting(e, t) {
			const n = he.model_onAreaSelecting(this.__wbg_ptr, e, t);
			if (n[1]) throw de(n[0]);
		}
		onArrowDown() {
			const e = he.model_onArrowDown(this.__wbg_ptr);
			if (e[1]) throw de(e[0]);
		}
		onArrowLeft() {
			const e = he.model_onArrowLeft(this.__wbg_ptr);
			if (e[1]) throw de(e[0]);
		}
		onArrowRight() {
			const e = he.model_onArrowRight(this.__wbg_ptr);
			if (e[1]) throw de(e[0]);
		}
		onArrowUp() {
			const e = he.model_onArrowUp(this.__wbg_ptr);
			if (e[1]) throw de(e[0]);
		}
		onExpandSelectedRange(e) {
			const t = ue(e, he.__wbindgen_malloc, he.__wbindgen_realloc), n = be, r = he.model_onExpandSelectedRange(this.__wbg_ptr, t, n);
			if (r[1]) throw de(r[0]);
		}
		onNavigateToEdgeInDirection(e) {
			const t = ue(e, he.__wbindgen_malloc, he.__wbindgen_realloc), n = be, r = he.model_onNavigateToEdgeInDirection(this.__wbg_ptr, t, n);
			if (r[1]) throw de(r[0]);
		}
		onPageDown() {
			const e = he.model_onPageDown(this.__wbg_ptr);
			if (e[1]) throw de(e[0]);
		}
		onPageUp() {
			const e = he.model_onPageUp(this.__wbg_ptr);
			if (e[1]) throw de(e[0]);
		}
		onPasteStyles(e) {
			const t = he.model_onPasteStyles(this.__wbg_ptr, e);
			if (t[1]) throw de(t[0]);
		}
		pasteCsvText(e, t) {
			const n = ue(t, he.__wbindgen_malloc, he.__wbindgen_realloc), r = be, o = he.model_pasteCsvText(this.__wbg_ptr, e, n, r);
			if (o[1]) throw de(o[0]);
		}
		pasteFromClipboard(e, t, n, r) {
			const o = he.model_pasteFromClipboard(this.__wbg_ptr, e, t, n, r);
			if (o[1]) throw de(o[0]);
		}
		pauseEvaluation() {
			he.model_pauseEvaluation(this.__wbg_ptr);
		}
		raiseConditionalFormattingPriority(e, t) {
			const n = he.model_raiseConditionalFormattingPriority(this.__wbg_ptr, e, t);
			if (n[1]) throw de(n[0]);
		}
		rangeClearAll(e, t, n, r, o) {
			const i = he.model_rangeClearAll(this.__wbg_ptr, e, t, n, r, o);
			if (i[1]) throw de(i[0]);
		}
		rangeClearContents(e, t, n, r, o) {
			const i = he.model_rangeClearContents(this.__wbg_ptr, e, t, n, r, o);
			if (i[1]) throw de(i[0]);
		}
		rangeClearFormatting(e, t, n, r, o) {
			const i = he.model_rangeClearFormatting(this.__wbg_ptr, e, t, n, r, o);
			if (i[1]) throw de(i[0]);
		}
		redo() {
			const e = he.model_redo(this.__wbg_ptr);
			if (e[1]) throw de(e[0]);
		}
		renameSheet(e, t) {
			const n = ue(t, he.__wbindgen_malloc, he.__wbindgen_realloc), r = be, o = he.model_renameSheet(this.__wbg_ptr, e, n, r);
			if (o[1]) throw de(o[0]);
		}
		resolveColor(e) {
			let t, n;
			try {
				const r = he.model_resolveColor(this.__wbg_ptr, e);
				return t = r[0], n = r[1], ie(r[0], r[1]);
			} finally {
				he.__wbindgen_free(t, n, 1);
			}
		}
		resumeEvaluation() {
			he.model_resumeEvaluation(this.__wbg_ptr);
		}
		setAreaWithBorder(e, t) {
			const n = he.model_setAreaWithBorder(this.__wbg_ptr, e, t);
			if (n[1]) throw de(n[0]);
		}
		setCellLink(e, t, n, r, o) {
			var i = le(o) ? 0 : ue(o, he.__wbindgen_malloc, he.__wbindgen_realloc), s = be;
			const a = he.model_setCellLink(this.__wbg_ptr, e, t, n, r, i, s);
			if (a[1]) throw de(a[0]);
		}
		setColumnsHidden(e, t, n, r) {
			const o = he.model_setColumnsHidden(this.__wbg_ptr, e, t, n, r);
			if (o[1]) throw de(o[0]);
		}
		setColumnsWidth(e, t, n, r) {
			const o = he.model_setColumnsWidth(this.__wbg_ptr, e, t, n, r);
			if (o[1]) throw de(o[0]);
		}
		setFrozenColumnsCount(e, t) {
			const n = he.model_setFrozenColumnsCount(this.__wbg_ptr, e, t);
			if (n[1]) throw de(n[0]);
		}
		setFrozenRowsCount(e, t) {
			const n = he.model_setFrozenRowsCount(this.__wbg_ptr, e, t);
			if (n[1]) throw de(n[0]);
		}
		setLanguage(e) {
			const t = ue(e, he.__wbindgen_malloc, he.__wbindgen_realloc), n = be, r = he.model_setLanguage(this.__wbg_ptr, t, n);
			if (r[1]) throw de(r[0]);
		}
		setLocale(e) {
			const t = ue(e, he.__wbindgen_malloc, he.__wbindgen_realloc), n = be, r = he.model_setLocale(this.__wbg_ptr, t, n);
			if (r[1]) throw de(r[0]);
		}
		setName(e) {
			const t = ue(e, he.__wbindgen_malloc, he.__wbindgen_realloc), n = be;
			he.model_setName(this.__wbg_ptr, t, n);
		}
		setRowsHeight(e, t, n, r) {
			const o = he.model_setRowsHeight(this.__wbg_ptr, e, t, n, r);
			if (o[1]) throw de(o[0]);
		}
		setRowsHidden(e, t, n, r) {
			const o = he.model_setRowsHidden(this.__wbg_ptr, e, t, n, r);
			if (o[1]) throw de(o[0]);
		}
		setSelectedCell(e, t) {
			const n = he.model_setSelectedCell(this.__wbg_ptr, e, t);
			if (n[1]) throw de(n[0]);
		}
		setSelectedRange(e, t, n, r) {
			const o = he.model_setSelectedRange(this.__wbg_ptr, e, t, n, r);
			if (o[1]) throw de(o[0]);
		}
		setSelectedSheet(e) {
			const t = he.model_setSelectedSheet(this.__wbg_ptr, e);
			if (t[1]) throw de(t[0]);
		}
		setSheetColor(e, t) {
			const n = he.model_setSheetColor(this.__wbg_ptr, e, t);
			if (n[1]) throw de(n[0]);
		}
		setShowGridLines(e, t) {
			const n = he.model_setShowGridLines(this.__wbg_ptr, e, t);
			if (n[1]) throw de(n[0]);
		}
		setTheme(e) {
			const t = he.model_setTheme(this.__wbg_ptr, e);
			if (t[1]) throw de(t[0]);
		}
		setTimezone(e) {
			const t = ue(e, he.__wbindgen_malloc, he.__wbindgen_realloc), n = be, r = he.model_setTimezone(this.__wbg_ptr, t, n);
			if (r[1]) throw de(r[0]);
		}
		setTopLeftVisibleCell(e, t) {
			const n = he.model_setTopLeftVisibleCell(this.__wbg_ptr, e, t);
			if (n[1]) throw de(n[0]);
		}
		setUserArrayFormula(e, t, n, r, o, i) {
			const s = ue(i, he.__wbindgen_malloc, he.__wbindgen_realloc), a = be, _ = he.model_setUserArrayFormula(this.__wbg_ptr, e, t, n, r, o, s, a);
			if (_[1]) throw de(_[0]);
		}
		setUserInput(e, t, n, r) {
			const o = ue(r, he.__wbindgen_malloc, he.__wbindgen_realloc), i = be, s = he.model_setUserInput(this.__wbg_ptr, e, t, n, o, i);
			if (s[1]) throw de(s[0]);
		}
		setWindowHeight(e) {
			he.model_setWindowHeight(this.__wbg_ptr, e);
		}
		setWindowWidth(e) {
			he.model_setWindowWidth(this.__wbg_ptr, e);
		}
		toBytes() {
			const e = he.model_toBytes(this.__wbg_ptr);
			var t = te(e[0], e[1]).slice();
			return he.__wbindgen_free(e[0], 1 * e[1], 1), t;
		}
		undo() {
			const e = he.model_undo(this.__wbg_ptr);
			if (e[1]) throw de(e[0]);
		}
		unhideSheet(e) {
			const t = he.model_unhideSheet(this.__wbg_ptr, e);
			if (t[1]) throw de(t[0]);
		}
		unmergeCells(e) {
			const t = he.model_unmergeCells(this.__wbg_ptr, e);
			if (t[1]) throw de(t[0]);
		}
		updateConditionalFormatting(e, t, n, r) {
			const o = ue(n, he.__wbindgen_malloc, he.__wbindgen_realloc), i = be, s = he.model_updateConditionalFormatting(this.__wbg_ptr, e, t, o, i, r);
			if (s[1]) throw de(s[0]);
		}
		updateDefinedName(e, t, n, r, o) {
			const i = ue(e, he.__wbindgen_malloc, he.__wbindgen_realloc), s = be, a = ue(n, he.__wbindgen_malloc, he.__wbindgen_realloc), _ = be, l = ue(o, he.__wbindgen_malloc, he.__wbindgen_realloc), c = be, u = he.model_updateDefinedName(this.__wbg_ptr, i, s, le(t) ? Number.MAX_SAFE_INTEGER : t >>> 0, a, _, le(r) ? Number.MAX_SAFE_INTEGER : r >>> 0, l, c);
			if (u[1]) throw de(u[0]);
		}
		updateNamedStyle(e, t, n, r) {
			const o = ue(e, he.__wbindgen_malloc, he.__wbindgen_realloc), i = be, s = ue(t, he.__wbindgen_malloc, he.__wbindgen_realloc), a = be, _ = he.model_updateNamedStyle(this.__wbg_ptr, o, i, s, a, n, r);
			if (_[1]) throw de(_[0]);
		}
		updateRangeStyle(e, t, n) {
			const r = ue(t, he.__wbindgen_malloc, he.__wbindgen_realloc), o = be, i = ue(n, he.__wbindgen_malloc, he.__wbindgen_realloc), s = be, a = he.model_updateRangeStyle(this.__wbg_ptr, e, r, o, i, s);
			if (a[1]) throw de(a[0]);
		}
	};
	function Q() {
		return {
			__proto__: null,
			"./wasm_bg.js": {
				__proto__: null,
				__wbg_Error_30c8987f7c2ed4e2: function(e, t) {
					return Error(ie(e, t));
				},
				__wbg_Number_14af1003b8dd5ead: function(e) {
					return Number(e);
				},
				__wbg_String_8564e559799eccda: function(e, t) {
					const n = ue(String(t), he.__wbindgen_malloc, he.__wbindgen_realloc), r = be;
					re().setInt32(e + 4, r, !0), re().setInt32(e + 0, n, !0);
				},
				__wbg___wbindgen_bigint_get_as_i64_a2383202b9353e4c: function(e, t) {
					const n = "bigint" == typeof t ? t : void 0;
					re().setBigInt64(e + 8, le(n) ? BigInt(0) : n, !0), re().setInt32(e + 0, !le(n), !0);
				},
				__wbg___wbindgen_boolean_get_5b446f51afd21013: function(e) {
					const t = "boolean" == typeof e ? e : void 0;
					return le(t) ? 0xffffff : t ? 1 : 0;
				},
				__wbg___wbindgen_debug_string_4687d8d8c2017d52: function(e, t) {
					const n = ue(q(t), he.__wbindgen_malloc, he.__wbindgen_realloc), r = be;
					re().setInt32(e + 4, r, !0), re().setInt32(e + 0, n, !0);
				},
				__wbg___wbindgen_in_92f62ee1427d9e49: function(e, t) {
					return e in t;
				},
				__wbg___wbindgen_is_bigint_b123553bed3bb382: function(e) {
					return "bigint" == typeof e;
				},
				__wbg___wbindgen_is_function_1f9d30630b8b1d3d: function(e) {
					return "function" == typeof e;
				},
				__wbg___wbindgen_is_object_3c45d4f2dde4e749: function(e) {
					return "object" == typeof e && null !== e;
				},
				__wbg___wbindgen_is_string_90b56bc79aad6f6c: function(e) {
					return "string" == typeof e;
				},
				__wbg___wbindgen_is_undefined_8865fb403f8fe9d8: function(e) {
					return void 0 === e;
				},
				__wbg___wbindgen_jsval_eq_02babf21faa37971: function(e, t) {
					return e === t;
				},
				__wbg___wbindgen_jsval_loose_eq_677f21e468d6b461: function(e, t) {
					return e == t;
				},
				__wbg___wbindgen_number_get_2e0e7dee9f701a71: function(e, t) {
					const n = "number" == typeof t ? t : void 0;
					re().setFloat64(e + 8, le(n) ? 0 : n, !0), re().setInt32(e + 0, !le(n), !0);
				},
				__wbg___wbindgen_string_get_0380ccaa2f57f0d9: function(e, t) {
					const n = "string" == typeof t ? t : void 0;
					var r = le(n) ? 0 : ue(n, he.__wbindgen_malloc, he.__wbindgen_realloc), o = be;
					re().setInt32(e + 4, o, !0), re().setInt32(e + 0, r, !0);
				},
				__wbg___wbindgen_throw_41e9ee4f547fc59a: function(e, t) {
					throw new Error(ie(e, t));
				},
				__wbg_call_6137034ef55c9d0f: function() {
					return _e(function(e, t) {
						return e.call(t);
					}, arguments);
				},
				__wbg_done_b41a1d26cdb37fb6: function(e) {
					return e.done;
				},
				__wbg_entries_fb6397112b1de25f: function(e) {
					return Object.entries(e);
				},
				__wbg_get_658f6698067d9515: function() {
					return _e(function(e, t) {
						return Reflect.get(e, t);
					}, arguments);
				},
				__wbg_get_6c896e0571ddae51: function(e, t) {
					return e[t >>> 0];
				},
				__wbg_get_unchecked_288889d017702237: function(e, t) {
					return e[t >>> 0];
				},
				__wbg_get_with_ref_key_6412cf3094599694: function(e, t) {
					return e[t];
				},
				__wbg_ic_tz_parts_f3f361a1bfbc291f: function(e, t, n) {
					return X(e, ie(t, n));
				},
				__wbg_ic_tz_validate_0ae59f9591df766a: function(e, t) {
					return H(ie(e, t));
				},
				__wbg_instanceof_ArrayBuffer_a99f175873e5d9b8: function(e) {
					let t;
					try {
						t = e instanceof ArrayBuffer;
					} catch (n) {
						t = !1;
					}
					return t;
				},
				__wbg_instanceof_Map_b2611749102d7ba3: function(e) {
					let t;
					try {
						t = e instanceof Map;
					} catch (n) {
						t = !1;
					}
					return t;
				},
				__wbg_instanceof_Uint8Array_828cef2aaacafc31: function(e) {
					let t;
					try {
						t = e instanceof Uint8Array;
					} catch (n) {
						t = !1;
					}
					return t;
				},
				__wbg_isArray_e15a2ff68ffdbef2: function(e) {
					return Array.isArray(e);
				},
				__wbg_isSafeInteger_717808ad6a54bd9e: function(e) {
					return Number.isSafeInteger(e);
				},
				__wbg_iterator_e3c31c892080e444: function() {
					return Symbol.iterator;
				},
				__wbg_length_7f3c00c40364105e: function(e) {
					return e.length;
				},
				__wbg_length_d4bdea10311bd9cf: function(e) {
					return e.length;
				},
				__wbg_new_1dbf7428bba60a42: function(e) {
					return new Uint8Array(e);
				},
				__wbg_new_28744009d011f847: function() {
					return /* @__PURE__ */ new Map();
				},
				__wbg_new_617a8cdb8bb1130e: function() {
					return /* @__PURE__ */ new Object();
				},
				__wbg_new_ee2291f50781bf1d: function() {
					return new Array();
				},
				__wbg_next_33784799010f1bbe: function(e) {
					return e.next;
				},
				__wbg_next_f4aac29c42af995c: function() {
					return _e(function(e) {
						return e.next();
					}, arguments);
				},
				__wbg_now_aa4ccb83129e9e55: function() {
					return Date.now();
				},
				__wbg_prototypesetcall_bc27214492979395: function(e, t, n) {
					Uint8Array.prototype.set.call(te(e, t), n);
				},
				__wbg_random_5a4cafd2f02395ff: function() {
					return Math.random();
				},
				__wbg_set_6ae97e73113c4f0b: function(e, t, n) {
					return e.set(t, n);
				},
				__wbg_set_6be42768c690e380: function(e, t, n) {
					e[t] = n;
				},
				__wbg_set_bea140a88be9b277: function(e, t, n) {
					e[t >>> 0] = n;
				},
				__wbg_value_f3c585ee8f5ba40c: function(e) {
					return e.value;
				},
				__wbindgen_generic_0000000000000001: function(e) {
					return e;
				},
				__wbindgen_generic_0000000000000002: function(e) {
					return e;
				},
				__wbindgen_generic_0000000000000003: function(e, t) {
					return ie(e, t);
				},
				__wbindgen_generic_0000000000000004: function(e) {
					return BigInt.asUintN(64, e);
				},
				__wbindgen_init_externref_table: function() {
					const e = he.__wbindgen_externrefs, t = e.grow(4);
					e.set(0, void 0), e.set(t + 0, void 0), e.set(t + 1, null), e.set(t + 2, !0), e.set(t + 3, !1);
				}
			},
			"./snippets/ironcalc_base-2500202885b2b58f/inline0.js": j
		};
	}
	Symbol.dispose && (Z.prototype[Symbol.dispose] = Z.prototype.free);
	const J = "undefined" == typeof FinalizationRegistry ? {
		register: () => {},
		unregister: () => {}
	} : new FinalizationRegistry((e) => he.__wbg_model_free(e, 1));
	function q(e) {
		const t = typeof e;
		if ("number" == t || "boolean" == t || null == e) return `${e}`;
		if ("string" == t) return `"${e}"`;
		if ("symbol" == t) {
			const t = e.description;
			return null == t ? "Symbol" : `Symbol(${t})`;
		}
		if ("function" == t) {
			const t = e.name;
			return "string" == typeof t && t.length > 0 ? `Function(${t})` : "Function";
		}
		if (Array.isArray(e)) {
			const t = e.length;
			let n = "[";
			t > 0 && (n += q(e[0]));
			for (let r = 1; r < t; r++) n += ", " + q(e[r]);
			return n += "]", n;
		}
		const n = /\[object ([^\]]+)\]/.exec(toString.call(e));
		let r;
		if (!(n && n.length > 1)) return toString.call(e);
		if (r = n[1], "Object" == r) try {
			return "Object(" + JSON.stringify(e) + ")";
		} catch (o) {
			return "Object";
		}
		return e instanceof Error ? `${e.name}: ${e.message}\n${e.stack}` : r;
	}
	function ee(e, t) {
		return e >>>= 0, (null !== oe && 0 !== oe.byteLength || (oe = new Int32Array(he.memory.buffer)), oe).subarray(e / 4, e / 4 + t);
	}
	function te(e, t) {
		return e >>>= 0, ae().subarray(e / 1, e / 1 + t);
	}
	let ne = null;
	function re() {
		return (null === ne || !0 === ne.buffer.detached || void 0 === ne.buffer.detached && ne.buffer !== he.memory.buffer) && (ne = new DataView(he.memory.buffer)), ne;
	}
	let oe = null;
	function ie(e, t) {
		return function(e, t) {
			return me += t, me >= ge && (fe = new TextDecoder("utf-8", {
				ignoreBOM: !0,
				fatal: !0
			}), fe.decode(), me = t), fe.decode(ae().subarray(e, e + t));
		}(e >>> 0, t);
	}
	let se = null;
	function ae() {
		return null !== se && 0 !== se.byteLength || (se = new Uint8Array(he.memory.buffer)), se;
	}
	function _e(e, t) {
		try {
			return e.apply(this, t);
		} catch (n) {
			const e = function(e) {
				const t = he.__externref_table_alloc();
				return he.__wbindgen_externrefs.set(t, e), t;
			}(n);
			he.__wbindgen_exn_store(e);
		}
	}
	function le(e) {
		return null == e;
	}
	function ce(e, t) {
		const n = t(1 * e.length, 1) >>> 0;
		return ae().set(e, n / 1), be = e.length, n;
	}
	function ue(e, t, n) {
		if (void 0 === n) {
			const n = we.encode(e), r = t(n.length, 1) >>> 0;
			return ae().subarray(r, r + n.length).set(n), be = n.length, r;
		}
		let r = e.length, o = t(r, 1) >>> 0;
		const i = ae();
		let s = 0;
		for (; s < r; s++) {
			const t = e.charCodeAt(s);
			if (t > 127) break;
			i[o + s] = t;
		}
		if (s !== r) {
			0 !== s && (e = e.slice(s)), o = n(o, r, r = s + 3 * e.length, 1) >>> 0;
			const t = ae().subarray(o + s, o + r);
			s += we.encodeInto(e, t).written, o = n(o, r, s, 1) >>> 0;
		}
		return be = s, o;
	}
	function de(e) {
		const t = he.__wbindgen_externrefs.get(e);
		return he.__externref_table_dealloc(e), t;
	}
	let fe = new TextDecoder("utf-8", {
		ignoreBOM: !0,
		fatal: !0
	});
	fe.decode();
	const ge = 0x7ff00000;
	let me = 0;
	const we = new TextEncoder();
	"encodeInto" in we || (we.encodeInto = function(e, t) {
		const n = we.encode(e);
		return t.set(n), {
			read: e.length,
			written: n.length
		};
	});
	let he, be = 0;
	function pe(e) {
		return he = e.exports, ne = null, oe = null, se = null, he.__wbindgen_start(), he;
	}
	function ye(e) {
		if (void 0 !== he) return he;
		void 0 !== e && (Object.getPrototypeOf(e) === Object.prototype ? {module: e} = e : console.warn("using deprecated parameters for `initSync()`; pass a single object instead"));
		const t = Q();
		return e instanceof WebAssembly.Module || (e = new WebAssembly.Module(e)), pe(new WebAssembly.Instance(e, t));
	}
	async function Ae(e) {
		if (void 0 !== he) return he;
		void 0 !== e && (Object.getPrototypeOf(e) === Object.prototype ? {module_or_path: e} = e : console.warn("using deprecated parameters for the initialization function; pass a single object instead")), void 0 === e && (e = new URL("/demos/assets/wasm_bg-Cb-KyJwP.wasm", "" + self.location.href));
		const t = Q();
		("string" == typeof e || "function" == typeof Request && e instanceof Request || "function" == typeof URL && e instanceof URL) && (e = fetch(e));
		const { instance: n, module: r } = await async function(e, t) {
			if ("function" == typeof Response && e instanceof Response) {
				if (!e.ok) throw new Error(`failed to fetch Wasm: ${e.status} ${e.statusText} fetching '${e.url}'`);
				if ("function" == typeof WebAssembly.instantiateStreaming) try {
					return await WebAssembly.instantiateStreaming(e, t);
				} catch (n) {
					if (!function(e) {
						switch (e) {
							case "basic":
							case "cors":
							case "default": return !0;
						}
						return !1;
					}(e.type) || "application/wasm" === e.headers.get("Content-Type")) throw n;
					console.warn("`WebAssembly.instantiateStreaming` failed because your server does not serve Wasm with `application/wasm` MIME type. Falling back to `WebAssembly.instantiate` which is slower. Original error:\n", n);
				}
				const r = await e.arrayBuffer();
				return await WebAssembly.instantiate(r, t);
			}
			{
				const n = await WebAssembly.instantiate(e, t);
				return n instanceof WebAssembly.Instance ? {
					instance: n,
					module: e
				} : n;
			}
		}(await e, t);
		return pe(n);
	}
	var Se = String.raw`(?:'((?:[^']|'')+)'|([A-Za-z_][\w.]*))!`, ve = String.raw`(\$?)([A-Za-z]{1,3})(\$?)(\d+)`, Ee = String.raw`(\$?)([A-Za-z]{1,3})`, Ne = String.raw`(\$?)(\d+)`, Ce = `(?:${Se})?(?:${ve}(?::${ve})?|${Ee}:${Ee}|${Ne}:${Ne})` + String.raw`(?![\w.(!\[])`;
	function Ie(e) {
		return (void 0 === e.col ? "" : (e.colAbs ? "$" : "") + function(e) {
			let t = "";
			for (let n = e + 1; n > 0; n = Math.floor((n - 1) / 26)) t = String.fromCharCode(65 + (n - 1) % 26) + t;
			return t;
		}(e.col)) + (void 0 === e.row ? "" : (e.rowAbs ? "$" : "") + (e.row + 1));
	}
	new RegExp(`^${Ce}$`);
	var Re = /[\w.$]/;
	function Oe(e) {
		let t;
		return {
			id: (t) => e[t],
			index: (n) => (t ??= new Map(e.map((e, t) => [e, t]))).get(n) ?? -1
		};
	}
	new RegExp(Ce, "y");
	var Te = /^[\w.-]+$/, xe = String.raw`(\$?)([\w.-]*),(\$?)([\w.-]*)`, Fe = new RegExp(String.raw`\{\{(?:([\w.-]+)!)?${xe}(?::${xe})?\}\}`, "y");
	function Le(e, t, n, r) {
		const o = {
			rowAbs: "$" === n,
			colAbs: "$" === e
		};
		return r && (o.row = r), t && (o.col = t), o;
	}
	function De(e) {
		const t = e.slice(1).map((e) => e ?? ""), n = { start: Le(t[1], t[2], t[3], t[4]) };
		return t[0] && (n.sheet = t[0]), void 0 !== e[6] && (n.end = Le(t[5], t[6], t[7], t[8])), n;
	}
	function Ue(e) {
		if (!Te.test(e)) throw new Error(`Lattice: the ID "${e}" must match ${Te}`);
		return e;
	}
	function Me(e) {
		const t = (e) => (void 0 === e.col ? "" : (e.colAbs ? "$" : "") + Ue(e.col)) + "," + (void 0 === e.row ? "" : (e.rowAbs ? "$" : "") + Ue(e.row));
		return `{{${void 0 === e.sheet ? "" : `${Ue(e.sheet)}!`}${t(e.start)}${e.end ? `:${t(e.end)}` : ""}}}`;
	}
	function ke(e) {
		return function(e, t, n) {
			const r = [];
			let o = "", i = 0;
			const s = () => {
				o && r.push({
					kind: "text",
					text: o
				}), o = "";
			};
			for (; i < e.length;) {
				const a = e[i];
				if ("\"" === a) {
					let t = i + 1;
					for (; t < e.length && ("\"" !== e[t] || "\"" === e[t + 1]);) t += "\"" === e[t] ? 2 : 1;
					o += e.slice(i, t + 1), i = t + 1;
					continue;
				}
				const _ = e[i - 1] ?? "";
				if (!Re.test(_) && "'" !== _ && "]" !== _ && "}" !== _) {
					t.lastIndex = i;
					const o = t.exec(e), a = o ? n(o) : void 0;
					if (o && void 0 !== a) {
						s(), r.push({
							kind: "ref",
							text: o[0],
							ref: a
						}), i += o[0].length;
						continue;
					}
				}
				let l = i + 1;
				if (Re.test(a)) for (; l < e.length && Re.test(e[l]);) l++;
				o += e.slice(i, l), i = l;
			}
			return s(), r;
		}(e, Fe, De);
	}
	function Pe(e) {
		return ke(e).flatMap((e) => "ref" === e.kind ? [e.ref] : []);
	}
	function $e(e, t, n) {
		const r = {
			rowAbs: e.rowAbs,
			colAbs: e.colAbs
		};
		if (void 0 !== e.row) {
			const n = t.index(e.row);
			if (n < 0) return;
			r.row = n;
		}
		if (void 0 !== e.col) {
			const t = n.index(e.col);
			if (t < 0) return;
			r.col = t;
		}
		return r;
	}
	function We(e, t, n) {
		return ke(e).map((e) => {
			if ("text" === e.kind) return e.text;
			const r = function(e, t, n) {
				const r = e.sheet ?? t, o = n.rows(r), i = n.cols(r), s = n.sheetName(r);
				if (!o || !i || void 0 === s) return;
				const a = $e(e.start, o, i), _ = e.end && $e(e.end, o, i);
				if (!a || e.end && !_) return;
				const l = { start: a };
				return void 0 !== e.sheet && (l.sheet = s), _ && (l.end = _), l;
			}(e.ref, t, n);
			return r ? function(e) {
				return (void 0 === e.sheet ? "" : `${t = e.sheet, /^[A-Za-z_][\w.]*$/.test(t) && !/^[A-Za-z]{1,3}\d+$|^R\d*C\d*$/i.test(t) ? t : `'${t.replace(/'/g, "''")}'`}!`) + Ie(e.start) + (e.end ? `:${Ie(e.end)}` : "");
				var t;
			}(r) : "#REF!";
		}).join("");
	}
	function Be(e, t, n, r) {
		return ke(e).map((e) => {
			if ("text" === e.kind) return e.text;
			const o = e.ref;
			if ((o.sheet ?? t) !== r.sheet || !o.end) return e.text;
			const i = {
				...o,
				start: { ...o.start },
				end: { ...o.end }
			};
			for (const [t, s] of [["row", r.rows], ["col", r.cols]]) {
				if (!s?.length) continue;
				const e = new Set(s), o = "row" === t ? n.rows(r.sheet) : n.cols(r.sheet), a = i.start[t], _ = i.end[t];
				if (!o || void 0 === a || void 0 === _) continue;
				const l = o.index(a), c = o.index(_), u = (t, n) => {
					for (; n > 0 ? t <= c : t >= l; t += n) {
						const n = o.id(t);
						if (void 0 !== n && !e.has(n)) return n;
					}
				};
				if (e.has(a)) {
					const e = u(l, 1);
					void 0 !== e && (i.start[t] = e);
				}
				if (e.has(_)) {
					const e = u(c, -1);
					void 0 !== e && (i.end[t] = e);
				}
			}
			return Me(i);
		}).join("");
	}
	var je = String.raw`(?:'((?:[^']|'')+)'|([A-Za-z_][\w.]*))!`, Ve = (e) => String.raw`${e}(?:\[(-?\d+)\]|(\d+))?`, Ge = `(?:${Ve("R")}${Ve("C")}|${Ve("R")}(?![\\w.])|${Ve("C")})`, He = (new RegExp(`(?:${je})?${Ge}(?::${Ge})?(?![\\w.(!\\[])`, "y"), (e) => ({ error: e })), ze = (He("#DIV/0!"), He("#NAME?"), He("#N/A"), {
		ABS: "number",
		ADDRESS: "row_num, column_num, [abs_num], [a1], [sheet_text]",
		AND: "logical1, [logical2], ...",
		AVERAGE: "number1, [number2], ...",
		AVERAGEIF: "range, criteria, [average_range]",
		AVERAGEIFS: "average_range, criteria_range1, criteria1, ...",
		CEILING: "number, significance",
		"CEILING.MATH": "number, [significance], [mode]",
		CELL: "info_type, [reference]",
		CHAR: "number",
		CHOOSE: "index_num, value1, [value2], ...",
		CHOOSECOLS: "array, col_num1, [col_num2], ...",
		CLEAN: "text",
		CODE: "text",
		COLUMN: "[reference]",
		COLUMNS: "array",
		CONCAT: "text1, [text2], ...",
		CONCATENATE: "text1, [text2], ...",
		CONVERT: "number, from_unit, to_unit",
		CORREL: "array1, array2",
		COUNT: "value1, [value2], ...",
		COUNTA: "value1, [value2], ...",
		COUNTBLANK: "range",
		COUNTIF: "range, criteria",
		COUNTIFS: "criteria_range1, criteria1, ...",
		DATE: "year, month, day",
		DATEDIF: "start_date, end_date, unit",
		DATEVALUE: "date_text",
		DAY: "serial_number",
		DAYS: "end_date, start_date",
		DROP: "array, rows, [columns]",
		EDATE: "start_date, months",
		EOMONTH: "start_date, months",
		EXACT: "text1, text2",
		EXP: "number",
		FILTER: "array, include, [if_empty]",
		FIND: "find_text, within_text, [start_num]",
		FIXED: "number, [decimals], [no_commas]",
		FLOOR: "number, significance",
		"FLOOR.MATH": "number, [significance], [mode]",
		"FORECAST.LINEAR": "x, known_y's, known_x's",
		FV: "rate, nper, pmt, [pv], [type]",
		HLOOKUP: "lookup_value, table_array, row_index_num, [range_lookup]",
		HOUR: "serial_number",
		HSTACK: "array1, [array2], ...",
		HYPERLINK: "link_location, [friendly_name]",
		IF: "logical_test, [value_if_true], [value_if_false]",
		IFERROR: "value, value_if_error",
		IFNA: "value, value_if_na",
		IFS: "logical_test1, value_if_true1, ...",
		INDEX: "array, row_num, [column_num]",
		INDIRECT: "ref_text, [a1]",
		INT: "number",
		IPMT: "rate, per, nper, pv, [fv], [type]",
		IRR: "values, [guess]",
		ISBLANK: "value",
		ISERR: "value",
		ISERROR: "value",
		ISEVEN: "number",
		ISFORMULA: "reference",
		ISLOGICAL: "value",
		ISNA: "value",
		ISNUMBER: "value",
		ISODD: "number",
		ISOWEEKNUM: "date",
		ISTEXT: "value",
		LAMBDA: "[parameter1, ...], calculation",
		LARGE: "array, k",
		LEFT: "text, [num_chars]",
		LEN: "text",
		LET: "name1, name_value1, calculation_or_name2, ...",
		LN: "number",
		LOG: "number, [base]",
		LOG10: "number",
		LOOKUP: "lookup_value, lookup_vector, [result_vector]",
		LOWER: "text",
		MATCH: "lookup_value, lookup_array, [match_type]",
		MAX: "number1, [number2], ...",
		MAXIFS: "max_range, criteria_range1, criteria1, ...",
		MEDIAN: "number1, [number2], ...",
		MID: "text, start_num, num_chars",
		MIN: "number1, [number2], ...",
		MINIFS: "min_range, criteria_range1, criteria1, ...",
		MINUTE: "serial_number",
		MOD: "number, divisor",
		MODE: "number1, [number2], ...",
		"MODE.SNGL": "number1, [number2], ...",
		MONTH: "serial_number",
		MROUND: "number, multiple",
		N: "value",
		NA: "",
		NETWORKDAYS: "start_date, end_date, [holidays]",
		"NETWORKDAYS.INTL": "start_date, end_date, [weekend], [holidays]",
		NOT: "logical",
		NOW: "",
		NPER: "rate, pmt, pv, [fv], [type]",
		NPV: "rate, value1, [value2], ...",
		NUMBERVALUE: "text, [decimal_separator], [group_separator]",
		OFFSET: "reference, rows, cols, [height], [width]",
		OR: "logical1, [logical2], ...",
		PERCENTILE: "array, k",
		"PERCENTILE.INC": "array, k",
		PI: "",
		PMT: "rate, nper, pv, [fv], [type]",
		POWER: "number, power",
		PPMT: "rate, per, nper, pv, [fv], [type]",
		PRODUCT: "number1, [number2], ...",
		PROPER: "text",
		PV: "rate, nper, pmt, [fv], [type]",
		QUARTILE: "array, quart",
		RAND: "",
		RANDARRAY: "[rows], [columns], [min], [max], [whole_number]",
		RANDBETWEEN: "bottom, top",
		RANK: "number, ref, [order]",
		"RANK.EQ": "number, ref, [order]",
		RATE: "nper, pmt, pv, [fv], [type], [guess]",
		REPLACE: "old_text, start_num, num_chars, new_text",
		REPT: "text, number_times",
		RIGHT: "text, [num_chars]",
		ROUND: "number, num_digits",
		ROUNDDOWN: "number, num_digits",
		ROUNDUP: "number, num_digits",
		ROW: "[reference]",
		ROWS: "array",
		SEARCH: "find_text, within_text, [start_num]",
		SECOND: "serial_number",
		SEQUENCE: "rows, [columns], [start], [step]",
		SIGN: "number",
		SMALL: "array, k",
		SORT: "array, [sort_index], [sort_order], [by_col]",
		SORTBY: "array, by_array1, [sort_order1], ...",
		SQRT: "number",
		STDEV: "number1, [number2], ...",
		"STDEV.P": "number1, [number2], ...",
		"STDEV.S": "number1, [number2], ...",
		SUBSTITUTE: "text, old_text, new_text, [instance_num]",
		SUBTOTAL: "function_num, ref1, [ref2], ...",
		SUM: "number1, [number2], ...",
		SUMIF: "range, criteria, [sum_range]",
		SUMIFS: "sum_range, criteria_range1, criteria1, ...",
		SUMPRODUCT: "array1, [array2], ...",
		SWITCH: "expression, value1, result1, [default_or_value2], ...",
		T: "value",
		TAKE: "array, rows, [columns]",
		TEXT: "value, format_text",
		TEXTAFTER: "text, delimiter, [instance_num], [match_mode], [match_end], [if_not_found]",
		TEXTBEFORE: "text, delimiter, [instance_num], [match_mode], [match_end], [if_not_found]",
		TEXTJOIN: "delimiter, ignore_empty, text1, [text2], ...",
		TEXTSPLIT: "text, col_delimiter, [row_delimiter], [ignore_empty], [match_mode], [pad_with]",
		TIME: "hour, minute, second",
		TIMEVALUE: "time_text",
		TODAY: "",
		TRANSPOSE: "array",
		TRIM: "text",
		TRUNC: "number, [num_digits]",
		UNICHAR: "number",
		UNIQUE: "array, [by_col], [exactly_once]",
		UPPER: "text",
		VALUE: "text",
		VAR: "number1, [number2], ...",
		"VAR.S": "number1, [number2], ...",
		VLOOKUP: "lookup_value, table_array, col_index_num, [range_lookup]",
		VSTACK: "array1, [array2], ...",
		WEEKDAY: "serial_number, [return_type]",
		WEEKNUM: "serial_number, [return_type]",
		WORKDAY: "start_date, days, [holidays]",
		"WORKDAY.INTL": "start_date, days, [weekend], [holidays]",
		XIRR: "values, dates, [guess]",
		XLOOKUP: "lookup_value, lookup_array, return_array, [if_not_found], [match_mode], [search_mode]",
		XMATCH: "lookup_value, lookup_array, [match_mode], [search_mode]",
		XNPV: "rate, values, dates",
		XOR: "logical1, [logical2], ...",
		YEAR: "serial_number",
		YEARFRAC: "start_date, end_date, [basis]"
	}), Xe = Object.keys(ze), Ke = (e) => `${e}(${ze[e] ?? ""})`;
	function Ye(e, t, n, r, o) {
		let i = e.get(t);
		i || e.set(t, i = /* @__PURE__ */ new Map());
		let s = i.get(n);
		s || i.set(n, s = /* @__PURE__ */ new Map()), s.set(r, o);
	}
	var Ze, Qe = (e) => new Map(e.map((e, t) => [e, t])), Je = class {
		#e;
		#t;
		#n = [];
		#r;
		#o = /* @__PURE__ */ new Map();
		#i = /* @__PURE__ */ new Map();
		#s = /* @__PURE__ */ new Map();
		#a = null;
		constructor(e = {}) {
			this.#e = e;
		}
		get #_() {
			if (!this.#t) throw new Error("Lattice: call load() before you use the engine");
			return this.#t;
		}
		async load(e) {
			this.#t?.free();
			const { locale: t = "en", timezone: n = "UTC" } = this.#e, r = this.#t = new Z("lattice", t, n, "en");
			this.#n = [], this.#o = /* @__PURE__ */ new Map(), this.#i = /* @__PURE__ */ new Map(), this.#s = /* @__PURE__ */ new Map(), this.#r = void 0, r.pauseEvaluation(), e.sheets.forEach((e, t) => this.#l(e.id, e.name, e.rows, e.cols, t));
			for (const { name: o, ref: i } of e.names ?? []) r.newDefinedName(o, null, this.#c(i));
			for (const o of e.sheets) for (const e of o.cells) this.#u(o.id, e.row, e.col, e.value, e.formula);
			r.resumeEvaluation(), r.evaluate(), this.#d();
		}
		async apply(e) {
			const t = this.#_, n = /* @__PURE__ */ new Map();
			t.pauseEvaluation();
			try {
				for (const t of e) this.#f(t, n);
			} finally {
				t.resumeEvaluation();
			}
			t.evaluate();
			const r = this.#d(n);
			for (const [o, i] of n) for (const [e, t] of i) for (const n of t.keys()) null === this.#s.get(o)?.get(e)?.get(n) && this.#o.get(o)?.get(e)?.delete(n);
			return r;
		}
		async evaluate(e, t) {
			const n = this.#_;
			this.#g(e);
			const r = We(ke(t).map((t) => "ref" === t.kind ? Me({
				sheet: e,
				...t.ref
			}) : t.text).join(""), e, this.#m());
			n.newSheet();
			const o = this.#n.length;
			n.renameSheet(o, "__lattice_eval__");
			try {
				return n.setUserInput(o, 1, 1, r), this.#w(o, 1, 1), n.evaluate(), qe(n, o, 1, 1);
			} finally {
				n.deleteSheet(o);
			}
		}
		functions() {
			return Xe.map((e) => ({
				name: e,
				signature: Ke(e)
			}));
		}
		async watch(e) {
			this.#a = e, this.#s = /* @__PURE__ */ new Map(), this.#d();
			const t = [];
			return this.#h(/* @__PURE__ */ new Map(), (e, n, r) => {
				const o = this.#s.get(e)?.get(n)?.get(r);
				void 0 !== o && t.push({
					sheet: e,
					row: n,
					col: r,
					value: o
				});
			}), t;
		}
		dispose() {
			this.#t?.free(), this.#t = void 0;
		}
		#m() {
			return this.#r ??= function(e) {
				const t = new Map(e.sheets.map((e) => [e.id, e])), n = new Map(e.sheets.map((e) => [e.name.toUpperCase(), e.id])), r = /* @__PURE__ */ new Map(), o = (e) => {
					const n = t.get(e);
					if (!n) return;
					let o = r.get(e);
					return o || r.set(e, o = {
						rows: Oe(n.rows),
						cols: Oe(n.cols)
					}), o;
				};
				return {
					sheetId: (e) => n.get(e.toUpperCase()),
					sheetName: (e) => t.get(e)?.name,
					rows: (e) => o(e)?.rows,
					cols: (e) => o(e)?.cols
				};
			}({ sheets: this.#n });
		}
		#g(e) {
			const t = this.#n.find((t) => t.id === e);
			if (!t) throw new Error(`Lattice: no sheet with the ID "${e}"`);
			return t;
		}
		#b(e) {
			return this.#n.indexOf(this.#g(e));
		}
		#c(e) {
			return We(e, this.#n[0]?.id ?? "", this.#m());
		}
		#l(e, t, n, r, o) {
			const i = this.#_;
			o > 0 && i.newSheet(), i.renameSheet(o, t), this.#n.push({
				id: e,
				name: t,
				rows: [...n],
				cols: [...r],
				rowIndex: Qe(n),
				colIndex: Qe(r)
			}), this.#r = void 0;
		}
		#w(e, t, n) {
			this.#_.updateRangeStyle({
				sheet: e,
				row: t,
				column: n,
				width: 1,
				height: 1
			}, "num_fmt", "0.00000000000000E+0");
		}
		#p(e, t, n) {
			const r = this.#g(e), o = r.rowIndex.get(t), i = r.colIndex.get(n);
			if (void 0 === o || void 0 === i) throw new Error(`Lattice: no cell at row "${t}", column "${n}" on sheet "${e}"`);
			return {
				sheet: this.#n.indexOf(r),
				row: o + 1,
				col: i + 1
			};
		}
		#u(e, t, n, r, o) {
			const i = this.#_, s = this.#p(e, t, n), a = o ? We(o, e, this.#m()) : function(e) {
				return null == e ? "" : !0 === e ? "TRUE" : !1 === e ? "FALSE" : _.number(e) ? String(e) : _.string(e) ? "" === e ? "" : `'${e}` : e.error;
			}(r);
			o && Pe(o).some((e) => e.end) ? Ye(this.#i, e, t, n, o) : this.#i.get(e)?.get(t)?.delete(n), "" === a ? i.rangeClearContents(s.sheet, s.row, s.col, s.row, s.col) : (i.setUserInput(s.sheet, s.row, s.col, a), this.#w(s.sheet, s.row, s.col), Ye(this.#o, e, t, n, !0));
		}
		#f(e, t) {
			const n = this.#_;
			switch (e.type) {
				case "setCell":
					this.#u(e.sheet, e.row, e.col, e.value, e.formula), Ye(t, e.sheet, e.row, e.col, !0);
					return;
				case "insertRows":
				case "insertCols": {
					const t = this.#g(e.sheet), r = "insertRows" === e.type, o = r ? t.rows : t.cols, i = null === e.before ? o.length : (r ? t.rowIndex : t.colIndex).get(e.before);
					if (void 0 === i) throw new Error(`Lattice: no row or column "${e.before}"`);
					const s = this.#n.indexOf(t);
					r ? n.insertRows(s, i + 1, e.ids.length) : n.insertColumns(s, i + 1, e.ids.length), o.splice(i, 0, ...e.ids), this.#y(t);
					return;
				}
				case "deleteRows":
				case "deleteCols": {
					const t = this.#g(e.sheet), r = "deleteRows" === e.type, o = r ? t.rowIndex : t.colIndex, i = this.#n.indexOf(t), s = e.ids.map((e) => o.get(e)).filter((e) => void 0 !== e), a = this.#A({
						sheet: e.sheet,
						[r ? "rows" : "cols"]: e.ids
					});
					for (const [e, l] of function(e) {
						const t = [...new Set(e)].sort((e, t) => t - e), n = [];
						for (const r of t) {
							const e = n[n.length - 1];
							e && e[0] - 1 === r ? (e[0] = r, e[1]++) : n.push([r, 1]);
						}
						return n;
					}(s)) r ? n.deleteRows(i, e + 1, l) : n.deleteColumns(i, e + 1, l);
					const _ = new Set(e.ids);
					r ? t.rows = t.rows.filter((e) => !_.has(e)) : t.cols = t.cols.filter((e) => !_.has(e));
					for (const n of [this.#o, this.#s]) {
						const t = n.get(e.sheet);
						if (t) if (r) for (const e of _) t.delete(e);
						else for (const e of t.values()) for (const t of _) e.delete(t);
					}
					this.#y(t);
					for (const e of a) this.#u(e.sheet, e.row, e.col, void 0, e.formula);
					return;
				}
				case "setName": {
					const t = n.getDefinedNameList().some((t) => t.name.toUpperCase() === e.name.toUpperCase());
					null === e.ref ? t && n.deleteDefinedName(e.name, null) : t ? n.updateDefinedName(e.name, null, e.name, null, this.#c(e.ref)) : n.newDefinedName(e.name, null, this.#c(e.ref));
					return;
				}
				case "addSheet":
					this.#l(e.id, e.name, e.rows, e.cols, this.#n.length);
					return;
				case "removeSheet":
					n.deleteSheet(this.#b(e.id)), this.#n = this.#n.filter((t) => t.id !== e.id), this.#o.delete(e.id), this.#s.delete(e.id), this.#r = void 0;
					return;
				case "renameSheet":
					n.renameSheet(this.#b(e.id), e.name), this.#g(e.id).name = e.name, this.#r = void 0;
					return;
				case "setFormat":
				case "setStyle":
				case "merge":
				case "unmerge": return;
			}
		}
		#A(e) {
			const t = [], n = /* @__PURE__ */ new Set([...e.rows ?? [], ...e.cols ?? []]);
			for (const [r, o] of this.#i) for (const [i, s] of o) if (r !== e.sheet || !e.rows || !n.has(i)) for (const [o, a] of s) {
				if (r === e.sheet && n.has(o)) continue;
				const s = Be(a, r, this.#m(), e), _ = Pe(s).some((t) => (t.sheet ?? r) === e.sheet && [t.start, t.end].some((e) => n.has(e?.row ?? "") || n.has(e?.col ?? "")));
				(s !== a || _) && t.push({
					sheet: r,
					row: i,
					col: o,
					formula: s
				});
			}
			return t;
		}
		#y(e) {
			e.rowIndex = Qe(e.rows), e.colIndex = Qe(e.cols), this.#r = void 0;
		}
		#h(e, t) {
			if (this.#a) for (const n of this.#a) for (const e of n.rows) for (const r of n.cols) t(n.sheet, e, r);
			else for (const n of [this.#o, e]) for (const [r, o] of n) for (const [i, s] of o) for (const o of s.keys()) n === e && this.#o.get(r)?.get(i)?.has(o) || t(r, i, o);
		}
		#d(e = /* @__PURE__ */ new Map()) {
			const t = [], n = this.#_, r = new Map(this.#n.map((e, t) => [e.id, {
				sheet: e,
				index: t
			}]));
			return this.#h(e, (e, o, i) => {
				const s = r.get(e), a = s?.sheet.rowIndex.get(o), l = s?.sheet.colIndex.get(i);
				if (!s || void 0 === a || void 0 === l) return;
				const c = qe(n, s.index, a + 1, l + 1), u = this.#s.get(e)?.get(o)?.get(i);
				var d, f;
				(void 0 === u ? null === c : (d = u, f = c, _.plainObject(d) && _.plainObject(f) ? d.error === f.error : d === f)) || t.push({
					sheet: e,
					row: o,
					col: i,
					value: c
				}), Ye(this.#s, e, o, i, c);
			}), t;
		}
	};
	function qe(e, t, n, r) {
		const o = e.getCellType(t, n, r), i = e.getFormattedCellValue(t, n, r);
		if (2 === o) return i;
		if (4 === o) return "TRUE" === i;
		if (16 === o) return { error: i };
		if ("" === i) return null;
		const s = Number(i);
		return Number.isNaN(s) ? i : s;
	}
	(function(e) {
		const t = async function(e = {}) {
			return await function(e) {
				return e ? (ye({ module: e }), Promise.resolve()) : Ze ??= Ae().then(() => {});
			}(e.wasm), new Je(e);
		}();
		e.addEventListener("message", async (n) => {
			const r = n.data;
			try {
				const n = await t;
				let o;
				switch (r.method) {
					case "load":
						await n.load(...r.args), o = n.functions();
						break;
					case "apply":
						o = await n.apply(...r.args);
						break;
					case "evaluate":
						o = await n.evaluate(...r.args);
						break;
					case "watch": o = n.watch ? await n.watch(...r.args) : [];
				}
				e.postMessage({
					id: r.id,
					ok: !0,
					result: o
				});
			} catch (o) {
				const t = o instanceof Error ? o.message : String(o);
				e.postMessage({
					id: r.id,
					ok: !1,
					error: t
				});
			}
		});
	})(self);
})();
