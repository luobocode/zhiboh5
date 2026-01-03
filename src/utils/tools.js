// import { isUndefined } from 'element-ui/src/utils/types'

// const settings = require('@/settings')
const debug = process.env.NODE_ENV !== 'production'

/**
 * 将秒转成时分秒格式
 * @param s
 * @return {string}
 */
export function secondsFormat(s) {
	let day = Math.floor( s / (24 * 3600) ) // Math.floor()向下取整
	let hour = Math.floor( (s - day * 24 * 3600) / 3600)
	let minute = Math.floor( (s - day * 24 * 3600 - hour * 3600) /60 )
	let second = s - day * 24 * 3600 - hour * 3600 - minute * 60
	let Str = ''
	day > 0 ? Str += day + '天' : ''
	hour > 0 ? Str += hour + '时' : ''
	minute > 0 ? Str += minute + '分' : ''
	second > 0 ? Str += second + '秒' : ''
	return Str
}
/**
 * 获取当前日期时间    年-月-日 时:分:秒    2020-03-20 16:16:16
 * @return {string}
 */
export function curentTime() {
	let now = new Date();

	let year = now.getFullYear()       //年
	let month = now.getMonth() + 1     //月
	let day = now.getDate()            //日

	let hh = now.getHours()            //时
	let mm = now.getMinutes()          //分
	let ss = now.getSeconds()           //秒

	let clock = year + "-"
	if (month < 10) {
		clock += "0"
	}
	clock += month + "-"
	if (day < 10) {
		clock += "0"
	}
	clock += day + " "
	if (hh < 10) {
		clock += "0"
	}
	clock += hh + ":"
	if (mm < 10) {
		clock += '0'
	}
	clock += mm + ":"
	if (ss < 10) {
		clock += '0'
	}
	clock += ss
	return (clock)
}

/**
 * 获取当前日期    年月日    20200320
 * @return {string}
 */
export function getNowFormatDate() {
	const date = new Date();
	const separator = "";
	const year = date.getFullYear();
	let month = date.getMonth() + 1;
	let strDate = date.getDate();
	if (month >= 1 && month <= 9) {
		month = "0" + month;
	}
	if (strDate >= 0 && strDate <= 9) {
		strDate = "0" + strDate;
	}
	return year + separator + month + separator + strDate;
}

/**
 * 将前端的ele radio标签数据重新拼装
 * @param value
 * @param title
 * @return {Array}
 */
export function radioFilter(value, title) {
	const valueArray = value.split(',')
	const titleArray = title.split(',')
	const len = valueArray.length
	let radioArray = []
	for (let i = 0; i < len; i++) {
		radioArray[i] = {}
		radioArray[i]['value'] = valueArray[i]
		radioArray[i]['title'] = titleArray[i]
	}
	return radioArray
}

/**
 * 为空判断
 * @param val
 * @return {boolean}
 */
export function isEmpty(val) {
	// isNaN不能使用该函数，会导致'a1'这种字符串返回false
	if (
		val === 0 ||
		val === '0' ||
		val === null ||
		val === 'null' ||
		val === 'NULL' ||
		val === '' ||
		val === false ||
		val === 'false' ||
		// isUndefined(val) ||
		val === undefined
	) {
		return true
	} else {
		return false
	}
}

/**
 * 根据数组对象的id值获取自定义字段值
 * @param {Array} array
 * @param {int || string} id
 * @param {string} field
 * @return {string|boolean}
 */
export function getFieldById(array, id, field) {
	if (!isEmpty(array) && array.length > 0) {
		for (let i = 0; i < array.length; i++) {
			if (array[i].id === id || array[i].id === id.toString()) {
				return array[i][field]
			}
		}
	}
	return false
}

/**
 * 根据数组对象的某个字段值获取自定义字段值
 * @param array
 * @param fromField
 * @param fromValue
 * @param field
 * @return {*}
 */
export function getFieldByField(array, fromField, fromValue, field) {
	if (!isEmpty(array) && array.length > 0) {
		for (let i = 0; i < array.length; i++) {
			if (array[i][fromField] === fromValue + '' || array[i][fromField] === parseInt(fromValue)) {
				return array[i][field]
			}
		}
	}
	return false
}

/**
 * @param {Array} array
 * @param {int || string} id
 * @param {string} field
 * @return {int || boolean}
 */
export function getIndexByField(array, fromField, fromValue) {
	if (!isEmpty(array) && array.length > 0) {
		for (let i = 0; i < array.length; i++) {
			if (array[i][fromField] === fromValue + '' || array[i][fromField] === parseInt(fromValue)) {
				return i
			}
		}
	}
	return false
}

/**
 * @param {Object} Obj
 */
export function log(Obj) {
	if (debug) {
		console.log(Obj)
	}
}

/**
 * 根据分获得元的显示方式，保留2位小数
 * @param x
 * @return {string}
 */
export function getMoneyYuan(x) {
	const f = Math.round(x) / 100
	let s = f.toString()
	let rs = s.indexOf('.')
	if (rs < 0) {
		rs = s.length
		s += '.'
	}
	while (s.length <= rs + 2) {
		s += '0'
	}
	return s
}

export function getTeacher(teacher) {
	if (teacher === 0 || teacher === '0') {
		return '学生'
	} else if (teacher === 1 || teacher === '1') {
		return '老师'
	}
}

/**
 * 获取性别对应的值
 * @param gender
 * @return {string}
 */
export function getGender(gender) {
	if (gender === 0 || gender === '0') {
		return '未知'
	} else if (gender === 1 || gender === '1') {
		return '男'
	} else if (gender === 2 || gender === '2') {
		return '女'
	}
}

/**
 * 显示状态
 * @param {int || string} status
 * @returns {string}
 */
export function getStatus(status) {
	if (status === 0 || status === '0') {
		return '隐藏'
	} else {
		return '显示'
	}
}

/**
 * 启用状态
 * @param {int || string} status
 * @returns {string}
 */
export function getOpenStatus(status) {
	if (status === 0 || status === '0') {
		return '未启用'
	} else {
		return '启用'
	}
}

/**
 * 是否缓存
 * @param {int || string} status
 * @returns {string}
 */
export function getCacheStatus(status) {
	if (status === 0 || status === '0') {
		return '不缓存'
	} else {
		return '缓存'
	}
}

/**
 * 时间戳格式化函数
 * @param  {int}    timestamp 要格式化的时间 默认为当前时间
 * @param  {string} format    格式
 * @return {string}           格式化的时间字符串
 * @example date('Y-m-d','1350052653')// 2012-10-11
 * @example date('Y-m-d H:i:s','1350052653')// 2012-10-12 22:37:33
 */
export function date(timestamp, format) {
	if (format === false) {
		format = 'Y-m-d H:i:s'
	}
	var jsdate = ((timestamp) ? new Date(timestamp * 1000) : new Date())
	var pad = function (n, c) {
		if ((n = n + '').length < c) {
			return new Array(++c - n.length).join('0') + n
		} else {
			return n
		}
	}
	var txt_weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
	var txt_ordin = {
		1: 'st', 2: 'nd', 3: 'rd', 21: 'st', 22: 'nd', 23: 'rd', 31: 'st'
	}
	var txt_months = ['', 'January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
	var f = {
		//  Day
		d: function () {
			return pad(f.j(), 2)
		},
		D: function () {
			return f.l().substr(0, 3)
		},
		j: function () {
			return jsdate.getDate()
		},
		l: function () {
			return txt_weekdays[f.w()]
		},
		N: function () {
			return f.w() + 1
		},
		S: function () {
			return txt_ordin[f.j()] ? txt_ordin[f.j()] : 'th'
		},
		w: function () {
			return jsdate.getDay()
		},
		z: function () {
			return (jsdate - new Date(jsdate.getFullYear() + '/1/1')) / 864e5 >> 0
		},

		//  Week
		W: function () {
			var a = f.z()
			var b = 364 + f.L() - a
			var nd = (new Date(jsdate.getFullYear() + '/1/1').getDay() || 7) - 1
			var nd2 = nd
			if (b <= 2 && ((jsdate.getDay() || 7) - 1) <= 2 - b) {
				return 1
			} else {
				if (a <= 2 && nd >= 4 && a >= (6 - nd)) {
					nd2 = new Date(jsdate.getFullYear() - 1 + '/12/31')
					return date('W', Math.round(nd2.getTime() / 1000))
				} else {
					return (1 + (nd <= 3 ? ((a + nd) / 7) : (a - (7 - nd)) / 7) >> 0)
				}
			}
		},

		//  Month
		F: function () {
			return txt_months[f.n()]
		},
		m: function () {
			return pad(f.n(), 2)
		},
		M: function () {
			return f.F().substr(0, 3)
		},
		n: function () {
			return jsdate.getMonth() + 1
		},
		t: function () {
			var n
			if ((n = jsdate.getMonth() + 1) === 2) {
				return 28 + f.L()
			} else {
				if (n & 1 && n < 8 || !(n & 1) && n > 7) {
					return 31
				} else {
					return 30
				}
			}
		},

		//  Year
		L: function () {
			var y = f.Y()
			return (!(y & 3) && (y % 1e2 || !(y % 4e2))) ? 1 : 0
		},
		// o not supported yet
		Y: function () {
			return jsdate.getFullYear()
		},
		y: function () {
			return (jsdate.getFullYear() + '').slice(2)
		},

		//  Time
		a: function () {
			return jsdate.getHours() > 11 ? 'pm' : 'am'
		},
		A: function () {
			return f.a().toUpperCase()
		},
		B: function () {
			//  peter paul koch:
			var off = (jsdate.getTimezoneOffset() + 60) * 60
			var theSeconds = (jsdate.getHours() * 3600) + (jsdate.getMinutes() * 60) + jsdate.getSeconds() + off
			var beat = Math.floor(theSeconds / 86.4)
			if (beat > 1000) beat -= 1000
			if (beat < 0) beat += 1000
			if ((String(beat)).length === 1) beat = '00' + beat
			if ((String(beat)).length === 2) beat = '0' + beat
			return beat
		},
		g: function () {
			return jsdate.getHours() % 12 || 12
		},
		G: function () {
			return jsdate.getHours()
		},
		h: function () {
			return pad(f.g(), 2)
		},
		H: function () {
			return pad(jsdate.getHours(), 2)
		},
		i: function () {
			return pad(jsdate.getMinutes(), 2)
		},
		s: function () {
			return pad(jsdate.getSeconds(), 2)
		},
		// u not supported yet

		//  Timezone
		// e not supported yet
		// I not supported yet
		O: function () {
			var t = pad(Math.abs(jsdate.getTimezoneOffset() / 60 * 100), 4)
			if (jsdate.getTimezoneOffset() > 0) t = '-' + t
			else t = '+' + t
			return t
		},
		P: function () {
			var O = f.O()
			return (O.substr(0, 3) + ':' + O.substr(3, 2))
		},
		// T not supported yet
		// Z not supported yet

		//  Full Date/Time
		c: function () {
			return f.Y() + '-' + f.m() + '-' + f.d() + 'T' + f.h() + ':' + f.i() + ':' + f.s() + f.P()
		},
		// r not supported yet
		U: function () {
			return Math.round(jsdate.getTime() / 1000)
		}
	}

	var ret = ''

	return format.replace(/[\\]?([a-zA-Z])/g, function (t, s) {
		if (t !== s) {
			//  escaped
			ret = s
		} else if (f[s]) {
			//  a date function exists
			ret = f[s]()
		} else {
			//  nothing special
			ret = s
		}
		return ret
	})
}

/**
 * 获取某年某月有多少天
 * @param year            某年
 * @param month            某月
 * @return {number}        某年某月有多少天
 */
export function getDaysByYearMonth(year, month) {
	month = parseInt(month, 10) + 1
	const date = new Date(year, month, 0)
	return date.getDate()
}

/**
 * 生成自定义位数的随机字符串
 * @param {int}    len    生成的长度
 * @param len
 * @return {string|string}
 */
export function randomString(len) {
	len = len || 32
	// 默认去掉了容易混淆的字符oOLl,9gq,Vv,Uu,I1
	const $chars = 'ABCDEFGHJKMNPQRSTWXYZabcdefhijkmnprstwxyz2345678'
	const maxPos = $chars.length
	let pwd = ''
	for (let i = 0; i < len; i++) {
		pwd += $chars.charAt(Math.floor(Math.random() * maxPos))
	}
	return pwd
}

/**
 * 获取数组索引
 * @param array
 * @param val
 * @return {number}
 */
export function arrayIndexOf(array, val) {
	if (!isEmpty(array) && array.length > 0) {
		for (let i = 0; i < array.length; i++) {
			if (array[i] === val) return i
		}
	}
	return -1
}

/**
 * 根据数组的值删除该字段
 * @param arr
 * @param val
 */
export function arrayRemove(arr, val) {
	const index = arrayIndexOf(arr, val)
	if (index > -1) {
		arr.splice(index, 1)
	}
}

/**
 * 是否是手机包含pad
 * @return {RegExpMatchArray}
 */
export function isMobile() {
	const flag = navigator.userAgent.match(/(phone|pad|pod|iPhone|iPod|ios|iPad|Android|Mobile|BlackBerry|IEMobile|MQQBrowser|JUC|Fennec|wOSBrowser|BrowserNG|WebOS|Symbian|Windows Phone)/i)
	return flag
}

