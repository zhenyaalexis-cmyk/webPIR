function DoMAV() {
  var l = JSON.parse(localStorage.getItem("PIR_sample_labeled"));
  var mav = [];
  var m;
  var u = com.uom;
  if (com.convert){
      u = "5";
  }
  for(var i=0; i < l.length; i++){
    try {
      
      m = Lookup(l[i], special, u);  
      if(isNaN(m)) throw "not a number";
    }
    catch(err) {
       m = 0;
    }
    mav[i] = m.toFixed(3);
  }
  localStorage.setItem("PIR_mav",JSON.stringify(mav));
};

function USDAlb(l) {
  if (l <= .1875){
    m = l * .1;
  } else if (l <= .4375){
    m = 0.031;
  } else if (l <= 3){
    m = 0.062;
  } else if (l <= 10){
    m = 0.094;
  } else {
    m = l * 0.01;
  }     
  return m
};

function USDAoz(l) {
  if (l <= 3){
    m = l * .1;
  } else if (l <= 7){
    m = 0.5;
  } else if (l <= 48){
    m = 1;
  } else if (l <= 160){
    m = 1.5;
  } else {
    m = l * 0.01;
  }     
  return m
};

function USDAkgg(l) {
  if (l <= 85){
    m = l * .1;
  } else if (l <= 198){
    m = 14.2;
  } else if (l <= 1360){
    m = 28.3;
  } else if (l <= 4530){
    m = 42.5;
  } else {
    m = l * 0.01;
  }     
  return m
};

function USDALookup(l, u) {
  //var u = com.uom;
  switch (u)
  {
    case '1': //lb
      return USDAlb(l);
    case '2': //oz
      return USDAoz(l);
    case '3': //kg
      return USDAkgg(l * 1000) / 1000;
    case '4': //g
      return USDAkgg(l);
    default: //not listed
      return 0;
   }  
};

function Homogenouskgg(l) {
  if (l <= 85){
    m = l * .1;
  } else if (l <= 453){
    m = 7.1;
  } else {
    m = 14.2;
  }     
  return m
};

function Homogenouslb(l) {
  if (l <= .1875){
    m = l * .1;
  } else if (l <= 13){
    m = .016;
  } else {
    m = .031;
  }     
  return m
};

function Homogenousoz(l) {
  if (l <= 3){
    m = l * .1;
  } else if (l <= 16){
    m = .25;
  } else {
    m = .5;
  }     
  return m
};

function HomogenousLookup(l, u) {
  //var u = com.uom;
  switch (u)
  {
    case '1': //lb
      return Homogenouslb(l);
    case '2': //oz
      return Homogenousoz(l);
    case '3': //kg
      return Homogenouskgg(l * 1000) / 1000;
    case '4': //g
      return Homogenouskgg(l);
    default: //not listed
      return 0;
   }  
};

function Lookup(l, s, u) {
  try {
    if (com.convert){
      var v = parseFloat(com.convert_volume);
      var w = parseFloat(com.convert_weight);
      var cv = MAVLookup(v, u);
      return cv * (w / v);
    }
  } catch(err) {
       //m = 0;
  }
   
  switch (s)
  {
    case '2': //USDA
      return USDALookup(l, u)
    case '3': //homo fluid
      return  HomogenousLookup(l, u);
    case '5': //firewood
      return 0;
    case '6': //poly sheeting
      return l * .04;
    case '7': //mulch and soil
      return l * .05;
    case '8': //textiles > 24in
      return l * .03; 
    case '9': //textiles <24 in
      return l * .06;
    default: //none
      return MAVLookup(l, u);
  }  
};

function MAVLookup(l, u) {
 // var u = n || com.uom;
 // try {
  //  if (com.convert){
  //    u = "5";
  //    alert("MAVLookup");
  //  }
  //} catch(err) {
  //     //m = 0;
  //}

  switch (u)
  {
    case '1': //lb
      return MAVlb(l);
    case '2': //oz
      return MAVoz(l);
    case '3': //kg
      return MAVkgg(l * 1000) / 1000;
    case '4': //g
      return MAVkgg(l);
    case '5': //fl oz
      return MAVfl(l);
    case '6': //qt
      return MAVfl(l * 32) / 32;
    case '7': //gallon
      return MAVfl(l * 128) / 128;
    case '8': //l
      return MAVlml(l * 1000) / 1000;
    case '9': //ml
      return MAVlml(l);
    case '10': //cu in
      return MAVcu(l);
    case '11': //cu ft
      return MAVcu(l * 1728) / 1728;
    case '12': //cu yd
      return MAVcu(l * 46656) / 46656;
    case '13': //m
      return MAVm(l);
    case '14': //cm
      return MAVm(l / 100) * 100;
    case '15': //mm
      return MAVm(l / 1000) * 1000;
    case '16': //yard
      return MAVyard(l);
    case '17': //foot
      return MAVyard(l / 3) * 3;
    case '18': //inch
      return MAVyard(l / 36) * 36;
    case '19': //area
      return l * 0.03;
    case '20': //count
      return MAVcount(l);
    default: //none
      return 0;
   }  
};

function MAVlb(l) {
  if (l <= .08){
    m = l * .1;
  } else if (l <= .12){
    m = 0.008;
  } else if (l <= .18){
    m = 0.012;
  } else if (l <= .26){
    m = 0.016;
  } else if (l <= .34){
    m = 0.02;
  } else if (l <= .46){
    m = 0.024;
  } else if (l <= .58){
    m = 0.028;
  } else if (l <= .7){
    m = 0.032;
  } else if (l <= .84){
    m = 0.036;
  } else if (l <= .94){
    m = 0.04;
  } else if (l <= 1.08){
    m = 0.044;
  } else if (l <= 1.26){
    m = 0.048;
  } else if (l <= 1.4){
    m = 0.052;
  } else if (l <= 1.54){
    m = 0.056;
  } else if (l <= 1.7){
    m = 0.06;
  } else if (l <= 1.88){
    m = 0.064;
  } else if (l <= 2.14){
    m = 0.07;
  } else if (l <= 2.48){
    m = 0.078;
  } else if (l <= 2.76){
    m = 0.086;
  } else if (l <= 3.2){
    m = 0.094;
  } else if (l <= 3.9){
    m = 0.11;
  } else if (l <= 4.7){
    m = 0.12;
  } else if (l <= 5.8){
    m = 0.14;
  } else if (l <= 6.8){
    m = 0.15;
  } else if (l <= 7.9){
    m = 0.17;
  } else if (l <= 9.4){
    m = 0.19;
  } else if (l <= 11.7){
    m = 0.22;
  } else if (l <= 14.3){
    m = 0.25;
  } else if (l <= 17.7){
    m = 0.28;
  } else if (l <= 23.2){
    m = 0.31;
  } else if (l <= 31.6){
    m = 0.37;
  } else if (l <= 42.4){
    m = 0.44;
  } else if (l <= 54.4){
    m = 0.5;
  } else {
    m = l * 0.02;
  }     
  return m
};

function MAVoz(l) {
  if (l <= 1.28){
    m = l * .1;
  } else if (l <= 1.92){
    m = .125;
  } else if (l <= 2.88){
    m = .188;
  } else if (l <= 4.166){
    m = .25;
  } else if (l <= 5.44){
    m = 0.313;
  } else if (l <= 7.36){
    m = 0.375;
  } else if (l <= 9.28){
    m = 0.438;
  } else if (l <= 11.20){
    m = 0.5;
  } else if (l <= 13.44){
    m = 0.563;
  } else if (l <= 15.04){
    m = 0.625;
  } else if (l <= 17.28){
    m = 0.688;
  } else if (l <= 20.16){
    m = 0.75;
  } else if (l <= 22.4){
    m = 0.813;
  } else if (l <= 24.64){
    m = 0.875;
  } else if (l <= 27.2){
    m = 0.938;
  } else if (l <= 30.08){
    m = 1.0;
  } else if (l <= 34.24){
    m = 1.125;
  } else if (l <= 39.68){
    m = 1.25;
  } else if (l <= 44.16){
    m = 1.3755;
  } else if (l <= 51.2){
    m = 1.75;
  } else if (l <= 62.4){
    m = 1.75;
  } else if (l <= 75.2){
    m = 2.2;
  } else if (l <= 92.8){
    m = 2.25;
  } else if (l <= 108.8){
    m = 2.5;
  } else if (l <= 126.4){
    m = 2.75;
  } else if (l <= 150.4){
    m = 3.0;
  } else if (l <= 187.2){
    m = 3.5;
  } else if (l <= 228.8){
    m = 4.0;
  } else if (l <= 283.8){
    m = 4.5;
  } else if (l <= 371.2){
    m = 5.0;
  } else if (l <= 505.6){
    m = 7.0;
  } else if (l <= 678.4){
    m = 7.0;
  } else if (l <= 870.4){
    m = 8.0;
  } else {
    m = l * 0.02;
  }     
  return m
};

function MAVkgg(l) {
  if (l <= .36){
    m = l * .1;
  } else if (l <= 54){
    m = 3.6;
  } else if (l <= 81){
    m = 5.4;
  } else if (l <= 117){
    m = 7.2;
  } else if (l <= 154){
    m = 9.0;
  } else if (l <= 208){
    m = 10.8;
  } else if (l <= 263){
    m = 12.7;
  } else if (l <= 317){
    m = 14.5;
  } else if (l <= 381){
    m = 16.3;
  } else if (l <= 426){
    m = 18.1;
  } else if (l <= 489){
    m = 19.9;
  } else if (l <= 571){
    m = 21.7;
  } else if (l <= 635){
    m = 23.5;
  } else if (l <= 698){
    m = 25.4;
  } else if (l <= 771){
    m = 27.2;
  } else if (l <= 852){
    m = 29.0;
  } else if (l <= 970){
    m = 31.7;
  } else if (l <= 1120){
    m = 35.3;
  } else if (l <= 1250){
    m = 39.0;
  } else if (l <= 1450){
    m = 42.6;
  } else if (l <= 1760){
    m = 49.0;
  } else if (l <= 2130){
    m = 54.0;
  } else if (l <= 2630){
    m = 63.0;
  } else if (l <= 3080){
    m = 68.0;
  } else if (l <= 3580){
    m = 77.0;
  } else if (l <= 4260){
    m = 86.0;
  } else if (l <= 5300){
    m = 99.0;
  } else if (l <= 6480){
    m = 113.0;
  } else if (l <= 8020){
    m = 127.0;
  } else if (l <= 10520){
    m = 140.0;
  } else if (l <= 14330){
    m = 167.0;
  } else if (l <= 19230){
    m = 199.0;
  } else if (l <= 24670){
    m = 226.0;
  } else {
    m = l * 0.02;
  }     
  return m
};

function MAVfl(l) {
  if (l <= .5){
    m = .02;
  } else if (l <= .75){
    m = 0.06;
  } else if (l <= 2.25){
    m = 0.13;
  } else if (l <= 4.25){
    m = 0.19;
  } else if (l <= 5.75){
    m = 0.25;
  } else if (l <= 7.5){
    m = 0.31;
  } else if (l <= 11.75){
    m = 0.38;
  } else if (l <= 17){
    m = 0.5;
  } else if (l <= 21){
    m = 0.63;
  } else if (l <= 37){
    m = 0.75;
  } else if (l <= 31){
    m = 0.88;
  } else if (l <= 39){
    m = 1.0;
  } else if (l <= 55){
    m = 1.25;
  } else if (l <= 69){
    m = 1.5;
  } else if (l <= 85){
    m = 1.75;
  } else if (l <= 103){
    m = 2.0;
  } else if (l <= 160){
    m = 2.5;
  } else if (l <= 185.6){
    m = 3.0;
  } else if (l <= 240){
    m = 3.5;
  } else if (l <= 272){
    m = 4.0;
  } else if (l <= 344){
    m = 4.5;
  } else if (l <= 392){
    m = 5.0;
  } else if (l <= 560){
    m = 6.0;
  } else if (l <= 640){
    m = 7.0;
  } else if (l <= 800){
    m = 8.0;
  } else if (l <= 904){
    m = 9.0;
  } else {
    m = l * 0.01;
  }     
  return m
};

function MAVlml(l) {
  if (l <= 3){
    m = .5;
  } else if (l <= 8){
    m = 1.0;
  } else if (l <= 14){
    m = 1.5;
  } else if (l <= 22){
    m = 1.7;
  } else if (l <= 66){
    m = 3.8;
  } else if (l <= 125){
    m = 5.6;
  } else if (l <= 170){
    m = 7.3;
  } else if (l <= 221){
    m = 9.1;
  } else if (l <= 347){
    m = 11.2;
  } else if (l <= 502){
    m = 14.7;
  } else if (l <= 621){
    m = 18.6;
  } else if (l <= 798){
    m = 22.1;
  } else if (l <= 916){
    m = 26;
  } else if (l <= 1150){
    m = 29;
  } else if (l <= 1620){
    m = 36;
  } else if (l <= 2040){
    m = 44;
  } else if (l <= 2510){
    m = 51;
  } else if (l <= 3040){
    m = 59;
  } else if (l <= 4730){
    m = 73;
  } else if (l <= 5480){
    m = 88;
  } else if (l <= 7090){
    m = 103;
  } else if (l <= 8040){
    m = 118;
  } else if (l <= 10170){
    m = 133;
  } else if (l <= 11590){
    m = 147;
  } else if (l <= 16560){
    m = 177;
  } else if (l <= 18920){
    m = 207;
  } else if (l <= 23650){
    m = 236;
  } else if (l <= 26730){
    m = 266;
  } else {
    m = l * 0.01;
  }     
  return m
};

function MAVcu(l) {
  if (l <= .18){
    m = .03;
  } else if (l <= .49){
    m = .06;
  } else if (l <= .92){
    m = .09;
  } else if (l <= 1.35){
    m = .1;
  } else if (l <= 4.06){
    m = .23;
  } else if (l <= 7.66){
    m = .34;
  } else if (l <= 10.37){
    m = .45;
  } else if (l <= 13.53){
    m = .55;
  } else if (l <= 21.2){
    m = .68;
  } else if (l <= 30.67){
    m = .9;
  } else if (l <= 37.89){
    m = 1.13;
  } else if (l <= 48.72){
    m = 1.35;
  } else if (l <= 55.94){
    m = 1.58;
  } else if (l <= 70.38){
    m = 1.8;
  } else if (l <= 99.25){
    m = 2.25;
  } else if (l <= 124.5){
    m = 2.7;
  } else if (l <= 153.3){
    m = 3.1;
  } else if (l <= 185.8){
    m = 3.6;
  } else if (l <= 288.7){
    m = 4.5;
  } else if (l <= 334.9){
    m = 5.4;
  } else if (l <= 443.1){
    m = 6.3;
  } else if (l <= 490.8){
    m = 7.2;
  } else if (l <= 620.8){
    m = 8.1;
  } else if (l <= 707.4){
    m = 9.0;
  } else if (l <= 1010){
    m = 10.8;
  } else if (l <= 1155){
    m = 12.6;
  } else if (l <= 1443){
    m = 14.4;
  } else if (l <= 1631){
    m = 16.2;
  } else {
    m = l * 0.01;
  }     
  return m
};

function MAVcount(l) {
  if (l <= 17){
    m = 0;
  } else if (l <= 50){
    m = 1;
  } else if (l <= 83){
    m = 2;
  } else if (l <= 116){
    m = 3;
  } else if (l <= 150){
    m = 4;
  } else if (l <= 200){
    m = 5;
  } else if (l <= 240){
    m = 6;
  } else if (l <= 290){
    m = 7;
  } else if (l <= 345){
    m = 88;
  } else if (l <= 400){
    m = 9;
  } else if (l <= 465){
    m = 10;
  } else if (l <= 540){
    m = 11;
  } else if (l <= 625){
    m = 12;
  } else if (l <= 725){
    m = 13;
  } else if (l <= 815){
    m = 14;
  } else if (l <= 900){
    m = 15;
  } else if (l <= 990){
    m = 16;
  } else if (l <= 1075){
    m = 17;
  } else if (l <= 1165){
    m = 18;
  } else if (l <= 1250){
    m = 19;
  } else if (l <= 1333){
    m = 20;
  } else {
    m = l * 0.015;
  }     
  return m
};

function MAVm(l) {
  if (l <= 1){
    m = .03;
  } else if (l <= 43){
    m = .015;
  } else if (l <= 87){
    m = .02;
  } else if (l <= 140){
    m = .025;
  } else if (l <= 301){
    m = .03;
  } else if (l <= 1005){
    m = .04;
  } else {
    m = l * 0.05;
  }     
  return m
};

function MAVyard(l) {
  if (l <= 1){
    m = .03;
  } else if (l <= 48){
    m = .015;
  } else if (l <= 96){
    m = .02;
  } else if (l <= 154){
    m = .025;
  } else if (l <= 330){
    m = .03;
  } else if (l <= 1100){
    m = .04;
  } else {
    m = l * 0.05;
  }     
  return m
};
