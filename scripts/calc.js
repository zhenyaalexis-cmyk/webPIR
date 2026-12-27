var com = JSON.parse(localStorage.getItem("PIR_Commodity"));
var gross = JSON.parse(localStorage.getItem("PIR_sample_gross"));
var labeled = JSON.parse(localStorage.getItem("PIR_sample_labeled"));
var tare = JSON.parse(localStorage.getItem("PIR_sample_tare"));

function SampleSize(l) {
  if (l <= 12){
    return l;
  } else if (l <= 250){
    return 12;
  } else if (l <= 3200){
    return 24;
  } else{
    return 48;
  } 
};

function InitialTare(l, g) {
  if (l > 250 && g){
    return 3;
  } else{
    return 2;
  }
};

function TareRatio(e, t) {
  var ratio = Math.abs(e/t);
  return ratio;
};

function TareTables(r, s) {
  var t;
  if (s == 12){
    t = TareTable12(r);
  } else if (s == 24){
    t = TareTable24(r);
  } else{
    t = TareTable48(r);
  } 
  return t;
};

function TotalTare() {
  var s = SampleSize(lot);
  if (special == 4){
    return s;//sample size
  }
  if (s < 12){
    return init;//sample size
  }
  var t = TRange();
  var e = ERange();
  var r = TareRatio(e, t);
  var val = TareTables(r, s);
  return val;
};

function TRange() {
  var tare = [];
  var t=document.getElementsByName("tare");
  for(var i=0; i < init; i++){
    tare[i] = t[i].value;
  }
  var min = Math.min.apply(Math, tare);
  var max = Math.max.apply(Math, tare);
  var range = max-min;
  return range;
};

function ERange() {
  var t=document.getElementsByName("tare");
  var g=document.getElementsByName("gross");
  var l=document.getElementsByName("labeled");	
  var e = [];
  for(var i=0; i < init; i++){
    e[i] = (g[i].value - t[i].value) - l[i].value;
  }
  var min = Math.min.apply(Math, e);
  var max = Math.max.apply(Math, e);
  var range = max-min;
  return range;
};

function UMEAllowed(l, s) {
  var u = 0;
  if (s == 7){
    if(l < 251){
      u = 1;
    }else if (l < 3201){
      u = 2;
    }else{
      u = 4;
    }		
  } else{
    if (l > 3200){
      u = 1;
    }
  }
  return u;
};

function AverageTare() {
  var sum = 0;
  //var t = JSON.parse(localStorage.getItem("PIR_sample_tare"));
  for(var i=0; i < tare.length; i++){
    sum += parseFloat(tare[i]); 
  }
  try {
    var avg = sum/tare.length;
    if(isNaN(avg)) throw "not a number";
  }
  catch(err) {
    avg = 0;
  }
  return avg.toFixed(3);
};

function AverageLabeled() {
  var sum = 0;
  //var l = JSON.parse(localStorage.getItem("PIR_sample_labeled"));
  for(var i=0; i < labeled.length; i++){
    sum += parseFloat(labeled[i]); 
  }
  try {
    var avg = sum/labeled.length;
    if(isNaN(avg)) throw "not a number";
  }
  catch(err) {
    avg = 0;
  }
  return avg.toFixed(3);
};

function AverageError() {
  var sum = 0;
  var e = JSON.parse(localStorage.getItem("PIR_errors"));
  for(var i=0; i < e.length; i++){
    sum += parseFloat(e[i]); 
  }
  try {
    var avg = sum/e.length;
    if(isNaN(avg)) throw "not a number";
  }
  catch(err) {
    avg = 0;
  }
  return avg.toFixed(3);
};

function DoNet() {
  var a = AverageTare();
  //var g = JSON.parse(localStorage.getItem("PIR_sample_gross"));
  var net = [];
  var n;
  for(var i=0; i < gross.length; i++){
    try{
      if (special == 4){
        n = parseFloat(gross[i])-parseFloat(tare[i]);
      }else{
        n = parseFloat(gross[i])-a; 
      }    
      if(isNaN(n)) throw "not a number";
    }
    catch(err) {
       n = 0;
    }
    net[i] = n.toFixed(3); 
  }
  localStorage.setItem("PIR_net",JSON.stringify(net));
};

function DoErrors() {
  var a = AverageTare();
  //var g = JSON.parse(localStorage.getItem("PIR_sample_gross"));
  //var l = JSON.parse(localStorage.getItem("PIR_sample_labeled"));
  //var t = JSON.parse(localStorage.getItem("PIR_sample_tare"));
  var error = [];
  var e;
  for(var i=0; i < gross.length; i++){
    try {
      if (special == 4){
        e = parseFloat(gross[i])-parseFloat(labeled[i])-parseFloat(tare[i]);
      }else{
        e = parseFloat(gross[i])-parseFloat(labeled[i])-a;
      }    
      if(isNaN(e)) throw "not a number";
    }
    catch(err) {
      e = 0; 
    }
    error[i] = e.toFixed(3);
  }
  localStorage.setItem("PIR_errors",JSON.stringify(error));
};

function DoMLA() {
  var m = parseFloat(com.mla) / 100;
  //var l = JSON.parse(localStorage.getItem("PIR_sample_labeled"));
  var mla = [];
  var n;
  for(var i=0; i < labeled.length; i++){
    try {
      n = parseFloat(labeled[i])*m; 
      if(isNaN(n)) throw "not a number";
    }
    catch(err) {
      n = 0;
    }
    mla[i] = n.toFixed(3);
  }
  localStorage.setItem("PIR_mla",JSON.stringify(mla));
};

function LotMLA() {
  var m = parseFloat(com.mla) / 100;
  var al = AverageLabeled();
  try {
    var lm = m * al;
    if(isNaN(lm)) throw "not a number";
  }
  catch(err) {
    lm = 0;
  }
  return lm.toFixed(3);
};

function SCF() {
  var s = parseInt(SampleSize(lot));
  switch (s)
  {
    case 2:
      return 8.984;
    case 3:
      return 2.484;
    case 4:
      return 1.591;
    case 5:
      return 1.241;
    case 6:
      return 1.05;
    case 7:
      return 0.925;
    case 8:
      return 0.836;
    case 9:
      return 0.769;
    case 10:
      return 0.715;
    case 11:
      return 0.672;
    case 12:
      return 0.635;
    case 24:
      return 0.422;
    case 48:
      return 0.291;
    default:
      return 0;
    }
};

function StdDev() {
  var e = JSON.parse(localStorage.getItem("PIR_errors"));
  var a = AverageError();
  var er = 0.0;
  var n = 0.0;
  for(var i=0; i < e.length; i++){
    er = parseFloat(e[i]);
    n = n + (er - a) * (er - a); 
  }
  var v = n / (e.length - 1);
  try {
    var sd = Math.sqrt(v);
    if(isNaN(sd)) throw "not a number";
  }
  catch(err) {
    sd = 0;
  }
  return sd.toFixed(3); 
};

function SEL() {
  var s = SCF();
  var sd = StdDev();
  try {
    var n = sd * s;
    if(isNaN(n)) throw "not a number";
  }
  catch(err) {
    n = 0;
  }
  return n.toFixed(3);
};

function PercentError() {
  var e = AverageError();
  var l = AverageLabeled();
  try {
    var p = Math.abs((e / l) * 100);
    if(isNaN(p)) throw "not a number";
  }
  catch(err) {
    p = 0;
  }
  return p.toFixed(3);
};

function DollarValue() {
  var e = PercentError() / 100;
  if (com.per_pound){
    p = AverageLabeled() * parseFloat(com.price);
  } else {
    p = parseFloat(com.price);
  }
  try {
    var d = e * lot * p;
    if(isNaN(d)) throw "not a number";
  }
  catch(err) {
    d = 0;
  }
  return d.toFixed(3);
};

function DoUME() {
  var error = JSON.parse(localStorage.getItem("PIR_errors"));
  var mla = JSON.parse(localStorage.getItem("PIR_mla"));
  var mav = JSON.parse(localStorage.getItem("PIR_mav"));
  var ume = [];
  var count = 0;
  var adj;
  var e;
  for(var i=0; i < error.length; i++){
    adj = parseFloat(mla[i]) + parseFloat(mav[i]);
    e = parseFloat(error[i]);
    if (e + adj < 0 ){
      ume[i] = true;
      count++;
    }else {
      ume[i] = false;
    }
  }
  localStorage.setItem("PIR_ume",JSON.stringify(ume));
  return count;
};

function LotStatus() {
  var e = parseFloat(AverageError());  
    if (e >= 0) {
      return "ACCEPT";
    }
  var m = parseFloat(LotMLA());
  var s = parseFloat(SEL());
  if (Math.abs(e) > (s + m)) {
    return "REJECT";
  } else if (Math.abs(e) <= s) {
    return "ACCEPT";
  } else {
    return "Gray Area";
  }
};

//================================================= Tare Tables ============================================================
function TareTable12(r) {
  if (r <= 1.0){
    return 12;
  } else if (r <= 1.7){
    return 11;
  } else if (r <= 2.3){
    return 10;
  } else if (r <= 2.9){
    return 9;
  } else if (r <= 3.5){
    return 8;
  } else if (r <= 4.2){
    return 7;
  } else if (r <= 4.9){
    return 6;
  } else if (r <= 5.8){
    return 5;
  } else if (r <= 7.0){
    return 4;
  } else if (r <= 8.8){
    return 3; 
  } else{
    return 2;
  }
};

function TareTable24(r) {
  if (r <= 0.7){
    return 24;
  } else if (r <= 1.2){
    return 23;
  } else if (r <= 1.6){
    return 22;
  } else if (r <= 2.2){
    return 21;
  } else if (r <= 2.5){
    return 19;
  } else if (r <= 2.8){
    return 18;
  } else if (r <= 3.1){
    return 17;
  } else if (r <= 3.4){
    return 16;
  } else if (r <= 3.7){
    return 15;
  } else if (r <= 4.0){
    return 14; 
  } else if (r <= 4.3){
    return 13;
  } else if (r <= 4.7){
    return 12;
  } else if (r <= 5.1){
    return 11;
  } else if (r <= 5.6){
    return 10;
  } else if (r <= 6.1){
    return 9;
  } else if (r <= 6.7){
    return 8;
  } else if (r <= 7.4){
    return 7;
  } else if (r <= 8.2){
    return 6;
  } else if (r <= 9.3){
    return 5;
  } else if (r <= 10.9){
    return 4;
  } else if (r <= 13.2){
    return 3; 
  } else{
    return 2;
  }
};

function TareTable48(r) {
  if (r <= 0.6){
    return 48;
  } else if (r <= 0.8){
    return 47;
  } else if (r <= 1.1){
    return 46;
  } else if (r <= 1.3){
    return 45;
  } else if (r <= 1.5){
    return 44;
  } else if (r <= 1.6){
    return 43;
  } else if (r <= 1.8){
    return 42;
  } else if (r <= 2.0){
    return 41;
  } else if (r <= 2.1){
    return 40;
  } else if (r <= 2.3){
    return 39;
  } else if (r <= 2.4){
    return 38;
  } else if (r <= 2.6){
    return 37;
  } else if (r <= 2.7){
    return 36; 
  } else if (r <= 2.8){
    return 35;
  } else if (r <= 3.0){
    return 34;
  } else if (r <= 3.1){
    return 33;
  } else if (r <= 3.3){
    return 32;
  } else if (r <= 3.4){
    return 31;
  } else if (r <= 3.6){
    return 30;
  } else if (r <= 3.7){
    return 29;
  } else if (r <= 3.9){
    return 28;
  } else if (r <= 4.1){
    return 27;
  } else if (r <= 4.2){
    return 26;
  } else if (r <= 4.4){
    return 25; 
  } else if (r <= 4.6){
    return 24; 
  } else if (r <= 4.8){
    return 23;
  } else if (r <= 5.0){
    return 22;
  } else if (r <= 5.2){
    return 21;
  } else if (r <= 5.4){
    return 20;
  } else if (r <= 5.7){
    return 19;
  } else if (r <= 5.9){
    return 18;
  } else if (r <= 6.2){
    return 17;
  } else if (r <= 6.5){
    return 16;
  } else if (r <= 6.8){
    return 15;
  } else if (r <= 7.2){
    return 14; 
  } else if (r <= 7.6){
    return 13;
  } else if (r <= 8.0){
    return 12;
  } else if (r <= 8.5){
    return 11;
  } else if (r <= 9.0){
    return 10;
  } else if (r <= 9.7){
    return 9;
  } else if (r <= 10.4){
    return 8;
  } else if (r <= 11.3){
    return 7;
  } else if (r <= 12.5){
    return 6;
  } else if (r <= 13.9){
    return 5;
  } else if (r <= 16.0){
    return 4;
  } else if (r <= 19.1){
    return 3; 
  } else {
    return 2;
  }
};

