

var palette;
var paletteIndex = 0;
var paletteNames = ['forest','sunset','dark','paper','pastel','electric'];
var paletteKeys = ['front','back','mono','vivid','alert'];
// vivid is my goto wordle starting word btw ^

function changePalette(scheme = ''){
	

	let root = document.documentElement;
	
	if (scheme.length > 0){
		if (!paletteNames.includes(scheme)){
			unpackPalette(scheme);
		}
		paletteIndex = paletteNames.indexOf(scheme);
	} else {
		paletteIndex = (paletteIndex+1)%paletteNames.length;
	}
	palette = palettes[paletteNames[paletteIndex]];

	for (let k of paletteKeys){
		palette[k] = color(palette[k]);
		root.style.setProperty('--color-' + k, palette[k]);
	}

	palette.dark = lightness(palette.back) < lightness(palette.mono);

	palette.half = lerpColor(color(palette.back),color(palette.mono),0.6);
	palette.backdark = lerpColor(palette.back,color(palette.dark?'#000':palette.mono),palette.dark?0.2:0.1);
	palette.backlight = lerpColor(palette.back,color(palette.dark?palette.mono:'#fff'),palette.dark?0.1:0.2);
	palette.gray = lerpColor(palette.mono,color(palette.dark?'#aaa':'#888'),0.8);
	
	root.style.setProperty('--color-half', palette.half);
	root.style.setProperty('--color-backdark', palette.backdark);
	root.style.setProperty('--color-backlight', palette.backlight);
	root.style.setProperty('--color-gray', palette.gray);

	palette.accent = [palette.vivid,
		palette.mono,
		palette.alert
	];

	if (typeof corePaletteCustom === 'function'){
		corePaletteCustom();
	}
}


function unpackPalette(pName){

	let uPalette = palettes[pName];

	let pCode = uPalette.code.split('-');
	for (let k = 0; k < paletteKeys.length; k++){
		let pKey = paletteKeys[k];
		uPalette[pKey] = color(pCode[k]);
	}
	paletteNames.push(pName);

}

var paletteSuffix = '';
function userPalette(paletteString,initial=false){
	let customColors = paletteString.split('-');
	console.log(customColors);

	if (Object.keys(palettes).includes(customColors[0])){
		if (!paletteNames.includes(customColors[0])){
			unpackPalette(customColors[0]);
		}
		changePalette(customColors[0]);
		setPaletteURL(customColors[0],initial);
		defaultPalette = false;
		return;

	} else if (customColors.length < 5){
		return;
	}

	palettes.custom = {};
	for (let k = 0; k < 5; k++){
		palettes.custom[paletteKeys[k]] = customColors[k];
	}
	if (!(paletteNames.includes('custom'))){
		paletteNames.push('custom');
	}

	changePalette('custom');
	setPaletteURL(paletteToCode(),initial);
	defaultPalette = false;
}

function paletteToCode(){
	let paletteString = '';
	for (let k of paletteKeys){
		paletteString += colorToHex(palette[k]) + '-';
	}
	return paletteString.substring(0,paletteString.length-1);
}

function setPaletteURL(paletteCode,initial){
	paletteSuffix = '?palette:' + paletteCode;

	let thisHref = window.location.href.substring(0,20);
	for (let a of document.getElementsByTagName('a')){
		if (a.href.substring(0,20) == thisHref){
			a.href = updateRefPalette(a.href);
		}
	}
	if (!initial){
		window.history.replaceState(null,'',updateRefPalette(window.location.href));
	
	}
}

function updateRefPalette(urlValue){

	let huhIndex = urlValue.indexOf('?');
	return ((huhIndex==-1) ? urlValue : urlValue.substring(0,huhIndex)) + paletteSuffix;
}

var palettes = {
	electric:{
		front: '#bbdbf3',
		back: '#110a5d',
		mono: '#23d2e8',
		vivid: '#d7f75b',
		alert: '#e185dc'
	},
	sunset:{
		front: '#dcd8f1',
		back: '#2b1752',
		mono: '#c35dff',
		vivid: '#f2c76f',
		alert: '#e5686e'
	},
	forest:{
		front: '#d6ddcb',
		back: '#063a2a',
		mono: '#3fbd75',
		vivid: '#d8b801',
		alert: '#ee8060'
	},
	dark:{
		front: '#c8caf4',
		back: '#20213f',
		mono: '#768FFF',
		vivid: '#2cda9d',
		alert: '#f168a0'
	},
	pastel:{
		front: '#5b2a7d',
		back: '#dfc8f1',
		mono: '#9a63d9',
		vivid: '#5184d2',
		alert: '#c353a0'
	},
	paper:{
		front: '#663F00',
		back: '#e9d8c6',
		mono: '#bf7853',
		vivid: '#ad588b',
		alert: '#729C0E'
	},

	contrast:{
		code: "#FFFFFF-#000000-#00FFFF-#FFFF00-#FF00FF"
	},
	tsartnoc:{
		code: "#000000-#FFFFFF-#0000FF-#00CC00-#CC0000"
	},
	plum:{
		code: "#F1BCD8-#5D0344-#E63F8B-#E456FB-#FFC148"
	},
	seascape:{
		code: "#ADEFE8-#003D41-#1AFDAF-#B489FF-#FD88BE"
	},
	spooky:{
		code: "#FFCA99-#13001D-#FC843F-#9531E3-#D53434"
	},
	bluebird:{
		code: "#E5EDFF-#1D3B72-#1AA7FF-#C67DE8-#CF8363"
	},

}
		
/*
// design more low-key light themes
#18A50F-#AFE0F0-#355BD3-#D6A307-#E2446E // toy
#970A80-#FAE7FF-#E24BC4-#10BCB0-#1090D1 // monocob
#F5E9FF-#2F0655-#8867FE-#4CD6AD-#F569F7 // mystical
#405312-#BED57C-#629306-#B6941B-#8F501B // shrek
#C4C8D4-#4B4D5D-#969DB6-#F5F8FF-#1B1B1D // gray
*/



function onlyStroke(inputColor, inputWeight){
	noFill();
	stroke(inputColor);
	strokeWeight(inputWeight);
}

function onlyFill(inputColor){
	noStroke();
	fill(inputColor);
}

function fillStroke(inputFill,inputStroke,inputWeight){
	fill(inputFill);
	stroke(inputStroke);
	strokeWeight(inputWeight);
}

function copyColor(colorToCopy){
	return color(red(colorToCopy),green(colorToCopy),blue(colorToCopy));
}

function colorToHex(colorToConvert){

	let hexCode = '#' + hex(int(red(colorToConvert))).substring(6) + hex(int(green(colorToConvert))).substring(6) + hex(int(blue(colorToConvert))).substring(6);
	if (alpha(colorToConvert) == 255){
		return hexCode;
	}
	return hexCode + hex(int(alpha(colorToConvert))).substring(6);
}

function colorToVector(colorToConvert){
	return [
			red(colorToConvert)/255,
			green(colorToConvert)/255,
			blue(colorToConvert)/255,
			alpha(colorToConvert)/255
	];
}

function colorWithAlpha(colorToConvert,alphaValue){
	return color(
		red(colorToConvert),
		green(colorToConvert),
		blue(colorToConvert),
		alphaValue
	);
}


function HSVtoRGB(hue,sat,val){
	let chroma = val*sat;
	let hueRegion = modulo(hue,360)/60;
	let secondary = chroma * (1-abs(hueRegion%2-1));

	let rawRGB;
	if (hueRegion < 1){
		rawRGB = [chroma, secondary, 0];
	} else if (hueRegion < 2){
		rawRGB = [secondary, chroma, 0];
	} else if (hueRegion < 3){
		rawRGB = [0, chroma, secondary];
	} else if (hueRegion < 4){
		rawRGB = [0, secondary, chroma];
	} else if (hueRegion < 5){
		rawRGB = [secondary, 0, chroma];
	} else {
		rawRGB = [chroma, 0, secondary];
	}

	let adjust = val - chroma;
	return [
		round((rawRGB[0]+adjust)*255),
		round((rawRGB[1]+adjust)*255),
		round((rawRGB[2]+adjust)*255)
	];
}