var fail = false;
//var doc = new jsPDF("p", "in", "letter");
var page = 1;

function row(n) {
   return 1 / 12 * n + .5;
}

function newLine(doc, reset) {
  reset = reset || false;
  newLine.count = ++newLine.count || 1 
  if (newLine.count > 58){
    ++page;
    var str = "page 1 of 2"
    doc.text(row(90 - str.length), 10.5, str);
    doc.addPage();
    newLine.count = 1;  
  }
  var l = newLine.count * (1 / 6) + 0.5
  if (reset) {
      newLine.count = 0;
   }
   return l
}

function line(n) {
   return 1 / 6 * n + .5;
}

function wordwrap( str, width, brk, cut ) {
  brk = brk || '\n';
  width = width || 75;
  cut = cut || false;
  if (!str) { return str;}
  var regex = '.{1,' +width+ '}(\\s|$)' + (cut ? '|.{' +width+ '}|.+$' : '|\\S+?(\\s|$)');
  return str.match( RegExp(regex, 'g') ).join( brk );
}

function UOM() {
  var u = com.uom;
  switch (u)
  {
    case '2':
      return "oz";
    case '3':
      return "kg";
    case '4':
      return "g";
    case '5': 
      return "fl oz";
    case '6':
      return "qt";
    case '7':
      return "gallon";
    case '8':
      return "l";
    case '9': 
      return "ml";  
    case '10':
      return "cu in";
    case '11':
      return "cu ft";
    case '12':
      return "cu yd";
    case '13': 
      return "m";
    case '14':
      return "cm";
    case '15':
      return "mm";
    case '16':
      return "yard";
    case '17': 
      return "foot";  
    case '18':
      return "inch";
    case '19':
      return "area";
    case '20': 
      return "count";  
    default: 
      return "lb";
   }  
}

function Special() {
  var s = parseInt(com.special);
  switch (s)
  {
    case 2:
      return "U.S. Department of Agriculture, Meat and Poultry";
    case 3:
      return "Homogeneous, Fluid when Filled(e.g., baby food or containers of lard)";
    case 4:
      return "Glazed Raw Seafod & Fish";
    case 5:
      return "Packaged Firewood and Packages Labeled By Count with Less Than 50 Items";
    case 6:
      return "Polyethylene Sheeting And Film";
    case 7:
      return "Mulch and Soil Labeled by Volume";
    case 8:
      return "Textiles: For packages labeled with dimensions of 60 cm (24 in) or more";
    case 9:
      return "Textiles: For packages labeled with dimensions less than 60 cm (24 in)";
    default: 
      return "No special contiditions";
  }
}

function Disposition() {
  if (document.getElementById("rdoCorrected").checked) {
    return "Corrected and Released";
  } else if(document.getElementById("rdoDestroyed").checked) {
    return "Destroyed";
  } else if(document.getElementById("rdoShipped").checked) {
    return "Shipped to Responsible";
  } else {
    return "Disposition Not Determined";
  }
}

function Report(nov) {
  var doc = new jsPDF("p", "in", "letter");
  doc.setFont("courier");
  //doc.setLineWidth(0.01);
  //doc.setDrawColor(255,0,0);
  //doc.rect(.5, .5, 7.5, 10);
  Header(doc);
  Address(doc);
  Commodity(doc);
  Package(doc);
  Table(doc);
  Data(doc);
  if (fail){
    Offsale(doc);
  }
  Remarks(doc);
  County(doc);
  Signature(doc);
  Footer(doc);
  if (nov) {
    NOV(doc);
  }
  //if (document.getElementById("chkFile").checked) {
    doc.save('PIR_' + localStorage.getItem("PIR_OSO") + '.pdf');
  //} else {
  //  doc.output('dataurlnewwindow');
  //}
  var l = newLine(doc, true);
}

function Header(doc) {
  doc.setFontType("bold");
  doc.setFontSize(12);
  //var d = Date.now().toString();
  //var oso = d.substring(4, 10);
  var str = "PACKAGE INSPECTION REPORT [Category A]";
  var line = newLine(doc);
  doc.text(row(0), line, str);
  str = "Report/OSO#" + localStorage.getItem("PIR_OSO");
  doc.text(6.3, line, str);
 
  doc.setFontType("normal");
  doc.setFontSize(10);
  var sig = JSON.parse(localStorage.getItem("PIR_sig"));
  var res = JSON.parse(localStorage.getItem("PIR_Results"))
  line = newLine(doc);
  str = "County:" + sig.county;
  doc.text(row(0), line, str); 
  str = "Date:" + res.date;
  doc.text(row(40), line, str);
  str = "Time:" + res.time;
  doc.text(row(75), line, str);
}

function Address(doc) {
  doc.setFontType("normal");
  doc.setFontSize(10);
  var loc = JSON.parse(localStorage.getItem("PIR_Location"));
  var line = newLine(doc);
  line = newLine(doc);
  doc.text(row(0), line, "Responsible Party");
  line = newLine(doc);
  doc.text(row(0), line, "[ ]Dealer:");
  var str =  loc.dealer_name;
  doc.text(row(16), line, str);
  str =  loc.dealer_address;
  doc.text(row(37), line, str);  
  doc.text(row(87), line, "[ ]");
  if (loc.dealer_responsible){
    doc.text(row(1), line, "x");
  }
  if (loc.dealer_inspected){
    doc.text(row(88), line, "x");
  }
  line = newLine(doc);
  doc.text(row(0), line, "[ ]Packer:");
  str =  loc.packer_name;
  doc.text(row(16), line, str);
  str =  loc.packer_address;
  doc.text(row(37), line, str);
  doc.text(row(87), line, "[ ]");  
  if (loc.packer_responsible){
    doc.text(row(1), line, "x");
  }
  if (loc.packer_inspected){
    doc.text(row(88), line, "x");
  }
  line = newLine(doc);
  doc.text(row(0), line, "[ ]Distributor:");
  str = loc.distributor_name;
  doc.text(row(16), line, str);
  str = loc.distributor_address;
  doc.text(row(37), line, str); 
  doc.text(row(87), line, "[ ]"); 
  if (loc.distributor_responsible){
    doc.text(row(1), line, "x");
  }
  if (loc.distributor_inspected){
    doc.text(row(88), line, "x");
  }
  line = newLine(doc);
  doc.text(row(78), line, "Inspected At");
}

function Commodity(doc) {
  doc.setFontType("normal");
  doc.setFontSize(10);
  var com = JSON.parse(localStorage.getItem("PIR_Commodity"));
  var str =  "Brand:" + com.brand;
  var line = newLine(doc);
  line = newLine(doc);
  doc.text(row(0), line, str);
  str =  "Container:" + com.container;
  doc.text(row(50), line, str);
  line = newLine(doc);
  str =  "Date:" + com.date_code;
  doc.text(row(0), line, str);
  str =  "Other Code:" + com.other_code;
  doc.text(row(49), line, str);
  line = newLine(doc);
  str =  "Commodity:" + com.comm_;
  doc.text(row(0), line, str);
  str =  "Commodity #:" + com.comm_no;
  doc.text(row(90 - str.length), line, str);
}

function Package(doc) {
  doc.setFontType("normal");
  doc.setFontSize(10);
  var com = JSON.parse(localStorage.getItem("PIR_Commodity"));
  if (com.per_pound){
    var str =  "$" + com.price + " per pound";
  } else {
    var str =  "$" + com.price + " per package";
  }
  var line = newLine(doc);
  line = newLine(doc);
  doc.text(row(0), line, str);
  str =  "Lot Size:" + com.lot_size;
  doc.text(row(26), line, str);
  str =  "Divisions:" + com.device +" " + UOM();
  doc.text(row(43), line, str);
  str =  "MLA:" + com.mla + "%";
  doc.text(row(90 - str.length), line, str);
}

function Table(doc) {
  doc.setFontType("normal");
  doc.setFontSize(10);
  var l = JSON.parse(localStorage.getItem("PIR_sample_labeled"));
  var g = JSON.parse(localStorage.getItem("PIR_sample_gross"));
  var n = JSON.parse(localStorage.getItem("PIR_net"));
  var u = JSON.parse(localStorage.getItem("PIR_ume"));
  var e = JSON.parse(localStorage.getItem("PIR_errors"));
  var M = JSON.parse(localStorage.getItem("PIR_mav"));
  var m = JSON.parse(localStorage.getItem("PIR_mla"));
  var line = newLine(doc);
  line = newLine(doc);  
  doc.text(row(6), line, "Labeled");
  doc.text(row(19), line, "Gross");
  doc.text(row(34), line, "Net");
  doc.text(row(45), line, "Error");
  doc.text(row(59), line, "MAV");
  doc.text(row(71), line, "MLA");
  doc.text(row(82), line, "Adj. MAV");
  var num = 0.0;
  var am = 0.0;
  for(var i=0; i < l.length; i++){ 
    line = newLine(doc);  
    str = "(" + (i+1) + ")";
    doc.text(row(0), line, str);
    try {
       num = parseFloat(l[i]);
       if(isNaN(num)) throw "not a number";
    }
    catch(err) {
       num = 0;
    }
    str = num.toFixed(3);
    str = num.toFixed(3);
    doc.text(row(13 - str.length), line, str);
    try {
       num = parseFloat(g[i]);
       if(isNaN(num)) throw "not a number";
    }
    catch(err) {
       num = 0;
    }
    str = num.toFixed(3);
    doc.text(row(24 - str.length), line, str);
    str = n[i];
    doc.text(row(37 - str.length), line, str);
    doc.setTextColor(0);
    if (u[i]) {
      doc.setTextColor(255, 0, 0);
    }
    str = e[i];
    doc.text(row(50 - str.length), line, str);
    doc.setTextColor(0);
    str = M[i];
    doc.text(row(62 - str.length), line, str);
    str = m[i];
    doc.text(row(74 - str.length), line, str);
    num = parseFloat(M[i])+parseFloat(m[i]);
    str = num.toFixed(3);
    doc.text(row(90 - str.length), line, str);
    //alert(str);
  }
}

function Data(doc) {
  doc.setFontType("normal");
  doc.setFontSize(10);
  var U = UMEAllowed(lot, special);
  var u = DoUME();  
  if (u > U) {
    fail = true;
  }  
  var l = parseInt(SampleSize(lot)) + 16;
  var line = newLine(doc);
  var str = "Unreasonable Minus Errors:" + u;
  line = newLine(doc);
  doc.text(row(0), line, str);
  var str = "UME Allowed:" + U;
  doc.text(row(36), line, str);
  if (fail) {
    var str = "REJECT";
    doc.setTextColor(255, 0, 0);
    doc.text(row(84), line, str);
  } else {
    var str = "ACCEPT";
    doc.text(row(84), line, str);
  }
  doc.setTextColor(0);
  line = newLine(doc);
  var str = "Standard Deviation:" + StdDev();
  doc.text(row(0), line, str);
  var str = "Sample Correction Factor:" + SCF();
  doc.text(row(30), line, str);
  var str = "Sample Error Limit:" + SEL();
  doc.text(row(66), line, str);
   line = newLine(doc);
  var str = "Average Error:" + AverageError();
  doc.text(row(0), line, str);
  var str = "Moisture Loss Allowance:" + LotMLA();
  doc.text(row(31), line, str);
  str = LotStatus();
  if (str == "REJECT"){
    fail = true;
    doc.setTextColor(255, 0, 0);
    doc.text(row(90 - str.length), line, str);
  } else if (str == "ACCEPT"){
    doc.text(row(90 - str.length), line, str);
  } else {
    doc.text(row(90 - str.length), line, str);
  }
  doc.setTextColor(0);
  line = newLine(doc);
  line = newLine(doc);
  var str = "Average Tare:" + AverageTare();
  doc.text(row(0), line, str);
  str = "Percent Error:" + PercentError() + "%";
  doc.text(row(41), line, str);
  str = "Dollar Value:$" + DollarValue();
  doc.text(row(90 - str.length), line, str);
}

function Offsale(doc) {
  doc.setFontType("bold");
  doc.setFontSize(12);
  doc.setTextColor(255, 0, 0);
  var line = newLine(doc);
  line = newLine(doc);
  var str = "THESE PACKAGES HAVE BEEN ORDERED OFF SALE UNDER THE PROVISIONS OF DIVISION";
  doc.text(row(0), line, str);
  line = newLine(doc);
  str = "FIVE, SECTION 12211 OF THE CALIFORNIA BUSINESS AND PROFESSIONS CODE. DO NOT";
  doc.text(row(0), line, str);
  line = newLine(doc);
  str = "MOVE, TRANSPORT, COMINGLE OR DISPOSE OF WITHOUT WRITTEN AUTOHORIZATION";
  doc.text(row(0), line, str);
  doc.setFontType("normal");
  doc.setFontSize(10); 
  doc.setTextColor(0);
  line = newLine(doc);
  line = newLine(doc);
  str = "Disposition of Lot:" + Disposition();
  doc.text(row(0), line, str);
}

function Remarks(doc) {
  doc.setFontType("normal");
  doc.setFontSize(10);
  doc.setTextColor(0);
  var res = JSON.parse(localStorage.getItem("PIR_Results"));
  var str = "Remarks:" + res.remarks;
  str = str.replace(/(\r\n|\n|\r)/gm," ");
  var line = newLine(doc);
  line = newLine(doc);
  doc.text(row(0), line, wordwrap(str, 90));
  if (str.length > 90) {
    line = newLine(doc);
  }
  str = Special();
  line = newLine(doc);
  line = newLine(doc);
  doc.text(row(0), line, str); 
};

function County(doc) {
  doc.setFontType("normal");
  doc.setFontSize(10);
  var sig = JSON.parse(localStorage.getItem("PIR_sig"));
  var res = JSON.parse(localStorage.getItem("PIR_Results"));
  var str = "Sealer:" + sig.sealer;
  var line = newLine(doc);
  line = newLine(doc);
  doc.text(row(0), line, str);
  str = "Inspector:" + sig.inspector;
  doc.text(row(50), line, str); 
  
};

function Signature(doc) {
  doc.setFontType("normal");
  doc.setFontSize(10);
  var res = JSON.parse(localStorage.getItem("PIR_Results"));
  var str = "Owner/Representative:" + res.owner;
  var line = newLine(doc);
  line = newLine(doc);
  doc.text(row(0), line, str);
  str = "Title:";
  doc.text(row(50), line, str);
  line = newLine(doc);
  line = newLine(doc);
  line = newLine(doc);
  str = "___________________________________________       ________________________________________";
  doc.text(row(0), line, str);
  line = newLine(doc);
  str = "I have received a copy of this report and have been given the opportunity to review it.";
  doc.text(row(0), line, str);
};

function Footer(doc) {
  doc.setFontType("normal");
  doc.setFontSize(10);
  var str = "page " + page + " of " + page;
  doc.text(row(90 - str.length), 10.5, str);
}

function NOV(doc) {
  var sig = JSON.parse(localStorage.getItem("PIR_sig"));
  var loc = JSON.parse(localStorage.getItem("PIR_Location"));
  var res = JSON.parse(localStorage.getItem("PIR_Results"))

  ++page;
  doc.addPage();
  var line = newLine(doc, true);
  doc.setFontType("bold");
  doc.setFontSize(12);
  line = newLine(doc);
  var str = "NOTICE OF VIOLATION";
  doc.text(row(0), line, str);
  str = "Report/OSO#" + localStorage.getItem("PIR_OSO");
  doc.text(6.3, line, str);
  line = newLine(doc);
  doc.setFontType("normal");
  doc.setFontSize(10);
  var str = "State of California";
  doc.text(row(0), line, str);
  str = res.date;
  doc.text(row(90 - str.length), line, str);
  line = newLine(doc);
  str = "County of " + sig.county;
  doc.text(row(0), line, str);
  str = res.time;
  doc.text(row(90 - str.length), line, str);
  line = newLine(doc);
  line = newLine(doc);
  if (loc.dealer_responsible){
    str = loc.dealer_name;
    str1 = loc.dealer_address;
  } else if (loc.packer_responsible) {
    str = loc.packer_name;
    str1 = loc.packer_address;
  } else {
    str = loc.distributor_name;
    str1 = loc.distributor_address;
  }
  doc.text(row(0), line, str);
  line = newLine(doc);
  doc.text(row(0), line, str1);
  line = newLine(doc);
  line = newLine(doc);
  doc.setTextColor(255, 0, 0);
  doc.setFontType("bold");
  str = "YOU ARE HEREBY NOTIFIED THAT YOU ARE IN VIOLATION OF THE FOLLOWING SECTION OF THE";
  doc.text(row(0), line, str);
  line = newLine(doc);
  str = "CALIFORNIA BUSINESS AND PROFESSIONS CODE:";
  doc.text(row(0), line, str);
  doc.setTextColor(0, 0, 0);
  doc.setFontType("normal");
  line = newLine(doc);
  line = newLine(doc);
  str = "12024.3. SELLING PREPACKAGED COMMODITIES IN LESS QUANTITY THAN REPRESENTED.";
  doc.text(row(0), line, str);
  line = newLine(doc);
  str = "(a) For commodities prepackaged and sold or offered for sale on the same premises, a";
  doc.text(row(1), line, str);
  line = newLine(doc);
  str = "violation of Section 12024 is a misdemeanor punishable by a fine of not less than";
  doc.text(row(5), line, str);
  line = newLine(doc);
  str = "fifty dollars ($50) nor more than one thousand dollars ($1,000), by imprisonment in";
  doc.text(row(5), line, str);
  line = newLine(doc);
  str = "the county jail for a period not exceeding one year, or by both, if any of the";
  doc.text(row(5), line, str);
  line = newLine(doc);
  str = "following occurs:";
  doc.text(row(5), line, str);
  line = newLine(doc);
  str = "(1) The violation is willful.";
  doc.text(row(6), line, str);
  line = newLine(doc);
  str = "(2) The total monetary value of the shortage, calculated on the basis of the average";
  doc.text(row(6), line, str);
  line = newLine(doc);
  str = "error of an individual lot, exceeds two dollars ($2), as determined pursuant to";
  doc.text(row(10), line, str);
  line = newLine(doc);
  str = "regulations adopted pursuant to Section 12211.";
  doc.text(row(10), line, str);
  line = newLine(doc);
  str = "(3) The total monetary value of shortages, calculated on the basis of the average";
  doc.text(row(6), line, str);
  line = newLine(doc);
  str = "error of each individual lot, as determined from a sample of packages selected";
  doc.text(row(10), line, str);
  line = newLine(doc);
  str = "pursuant to regulations adopted pursuant to Section 12211, within all lots found";
  doc.text(row(10), line, str);
  line = newLine(doc);
  str = "to be in violation of Section 12024 at a single location, exceeds ten dollars";
  doc.text(row(10), line, str);
  line = newLine(doc);
  str = "($10).";
  doc.text(row(10), line, str);
  line = newLine(doc);
  str = "(b) For commodities prepackaged and sold or offered for sale on the same premises, a";
  doc.text(row(1), line, str);
  line = newLine(doc);
  str = "violation of Section 12024 is an infraction, punishable by a fine of not more than";
  doc.text(row(5), line, str);
  line = newLine(doc);
  str = "one hundred dollars ($100), if the violation is of less monetary value than that";
  doc.text(row(5), line, str);
  line = newLine(doc);
  str = "specified in subdivision (a) and it is not willful.";
  doc.text(row(5), line, str);
  line = newLine(doc);
  line = newLine(doc);
  doc.setTextColor(255, 0, 0);
  doc.setFontType("bold");
  str = "THESE VIOLATION MAY SUBJECT YOU TO PENALTIES AS PROVIDED FOR IN DIVISION 5 OF THE";
  doc.text(row(0), line, str);
  line = newLine(doc);
  str = "BUSINSESS AND PROFESSIONS CODE OF CALIFORNIA OR THE PENAL CODE OF CALIFORNIA.";
  doc.text(row(0), line, str);
  doc.setTextColor(0, 0, 0);
  doc.setFontType("normal");

  line = newLine(doc);
  line = newLine(doc);
  str = "Sealer:" + sig.sealer;
  doc.text(row(0), line, str);
  str = "Inspector:" + sig.inspector;
  doc.text(row(50), line, str); 


  line = newLine(doc);
  line = newLine(doc);
  line = newLine(doc);
  line = newLine(doc);
  str = "Owner/Representative:" + res.owner;
  doc.text(row(0), line, str);
  str = "Title:";
  doc.text(row(50), line, str);
  line = newLine(doc);
  line = newLine(doc);
  line = newLine(doc);
  str = "___________________________________________       ________________________________________";
  doc.text(row(0), line, str);
   
}



