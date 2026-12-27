var com = JSON.parse(localStorage.getItem("PIR_Commodity"));
if (com === null) {
  document.location = 'commodity.html'
}
var lot = com.lot_size;
var glass = com.glass;	
var special = com.special;
var init = InitialTare(lot, glass);

var optRandom = {
  autoOpen: false,
  modal: false,
  show: {
    effect: "blind",
    duration: 1000
  },
  hide: {
    effect: "fade",
    duration: 1000
  }
};	

$(document).ready(function(){
  if (init == 3) {
    AddInitial();
  } 
  AddSample();
  LoadInitial();
  var t = localStorage.PIR_total_tare_calculated;
  if (t == "true" || special == 4) {
    CalculateOnLoad();
  }
    
  LoadSample();

  $("#cssmenu li:eq(0)").click(function(){
    Save();
    document.location = 'index-2.html'
  });

  $("#cssmenu li:eq(1)").click(function(){
    Save();
    document.location = 'location.html'
  });

  $("#cssmenu li:eq(2)").click(function(){
    Save();
    document.location = 'commodity.html'
  });

  $("#cssmenu li:eq(4)").click(function(){
    Save();
    document.location = 'results.html'
  });
});

$("#txtTare_1").change('input', function(){
  Calculate();
});

$("#txtTare_2").change('input', function(){
  Calculate();
});

$(document).on('change', '#txtTare_3', function(){
  if (init == 3) {
    Calculate();
  }
});

function BlockMove(event) {
  // Tell Safari not to move the window.
  event.preventDefault();
}

$("#btnRandom").click(function () {
  var ss = SampleSize(lot)
  var uniques = chance.unique(chance.natural, ss, {min: 1, max: lot});
  $("#dlgRandom").dialog(optRandom).dialog("open");
  document.getElementById("pRandom").innerHTML = JSON.stringify(uniques);
});

$("#btnCalculate").click(function () {
  Calculate();
});

function Fill() {
  if (!com.per_pound) {
    var l=document.getElementsByName("labeled");
    var val = l[0].value;
    for(var i=1; i < l.length; i++){
      l[i].value = val;
    }
  }
};

function CalculateOnLoad() {
  var t = TotalTare();//total tare
  if (t>init) {
    AddSampleTare(t);
  }
};

function Calculate() {
  var t = TotalTare();
  var tl=document.getElementsByName("tare");	
    if (tl.length<t)     {
      AddSampleTare(t);
    }else if (tl.length>t) {
      DeleteSampleTare(t-1, tl.length);
      if (t<=init) {
        document.getElementById("hdTare").style.visibility="hidden";
      }	
    }
  localStorage.setItem("PIR_total_tare_calculated","true");
};

function AddInitial() {
  var table = document.getElementById("initial");
  var rowCount = table.rows.length;
  var row = table.insertRow(rowCount);
  var cell1 = row.insertCell(0);
  cell1.innerHTML = rowCount;
  var cell2 = row.insertCell(1);
  var element2 = document.createElement("input");
  element2.type = "number";
  element2.name="labeled";
  element2.id="txtLabeled_3";
  //element2.size="20"
  element2.maxlength="10";
  element2.step="any"
  cell2.appendChild(element2);
  var cell3 = row.insertCell(2);
  var element3 = document.createElement("input");
  element3.type = "number";
  element3.name="gross";
  element3.id="txtGross_3";
  //element3.size="20"
  element3.maxlength="10";
  element3.step="any"
  cell3.appendChild(element3); 
  var cell4 = row.insertCell(3);
  var element4 = document.createElement("input");
  element4.type = "number";
  element4.name="tare";
  element4.id="txtTare_3";
  //element4.size="20"
  element4.maxlength="10";
  element4.step="any"
  cell4.appendChild(element4); 
};

function Save() {
  var labeled = [];
  var l=document.getElementsByName("labeled");
  for(var i=0; i < l.length; i++){
    labeled[i] = l[i].value;
  }
  var gross = [];
  var g=document.getElementsByName("gross");
  for(var i=0; i < g.length; i++){
    gross[i] = g[i].value;
  }
  var tare = [];
  var t=document.getElementsByName("tare");
  for(var i=0; i < t.length; i++){
    tare[i] = t[i].value;
  }
  localStorage.setItem("PIR_sample_gross",JSON.stringify(gross));
  localStorage.setItem("PIR_sample_labeled",JSON.stringify(labeled));  
  localStorage.setItem("PIR_sample_tare",JSON.stringify(tare));
};

function LoadSample() {
  var labeled = JSON.parse(localStorage.getItem("PIR_sample_labeled"));
  if (labeled !== null) {
    var l=document.getElementsByName("labeled");	
    for(var i=init; i < labeled.length; i++){
      try {
        l[i].value = labeled[i];
      }catch(err) {
        //oops
      }  
    }
  }
  var gross = JSON.parse(localStorage.getItem("PIR_sample_gross"));
  if (gross !== null) {
    var g=document.getElementsByName("gross");	
    for(var i=init; i < gross.length; i++){
      try {
        g[i].value = gross[i];
      }catch(err) {
        //oops
      }  
    }
  }
  var tare = JSON.parse(localStorage.getItem("PIR_sample_tare"));
  if (tare !== null) {
    var t=document.getElementsByName("tare");	
    for(var i=init; i < tare.length; i++){
      try {
        t[i].value = tare[i];
      }catch(err) {
        //oops
      }  
    }
  }
};

function LoadInitial() {
  var labeled = JSON.parse(localStorage.getItem("PIR_sample_labeled"));
  if (labeled !== null) {
    var l=document.getElementsByName("labeled");	
    for(var i=0; i < init; i++){
      l[i].value = labeled[i];
    }
  }
  var gross = JSON.parse(localStorage.getItem("PIR_sample_gross"));
  if (gross !== null) {
    var g=document.getElementsByName("gross");	
    for(var i=0; i <init; i++){
      g[i].value = gross[i];
    }
  }
  var tare = JSON.parse(localStorage.getItem("PIR_sample_tare"));
  if (tare !== null) {
    var t=document.getElementsByName("tare");	
    for(var i=0; i <init; i++){
      t[i].value = tare[i];
    }
  }	
};

function AddSample() {
  var table = document.getElementById("sample");
  var rowCount = table.rows.length;
  var s = SampleSize(lot);
  var i = InitialTare(lot, glass);
  var additional = s-i;
  var count = i+1;
  for(var r = rowCount; r < additional+1; r++){
    var row = table.insertRow(r);
    var cell1 = row.insertCell(0);
    cell1.innerHTML = count;
    var cell2 = row.insertCell(1);
    var element2 = document.createElement("input");
    element2.type = "number";
    element2.name="labeled";
    element2.id="txtLabeled_" + count;
    //element2.size="20";
    element2.maxlength="10";
    element2.step="any"
    cell2.appendChild(element2);
    var cell3 = row.insertCell(2);
    var element3 = document.createElement("input");
    element3.type = "number";
    element3.name="gross";
    element3.id="txtGross_" + count;
    //element3.size="20";
    element3.maxlength="10";
    element3.step="any"
    cell3.appendChild(element3); 
    count++;
  }
};

function AddSampleTare(t) {
  var table = document.getElementsByName("tare");
  var s = table.length;
  var additional = (t - s) + 1;
  document.getElementById("hdTare").style.visibility="visible";	
  for (var r = 1; r < additional; r++) {
    AddTare();
  }
};


function DeleteSampleTare(s,t) {
  for (var r = s; r < t + 1; r++) {
    DeleteTare(r);
  }
};

function DeleteTare(r) {
  var Row = document.getElementById("sample").rows[r];
  try {
    Row.deleteCell(3);
  }catch(err) {
    //message.innerHTML = "Input " + err;
  }
};

function AddTare() {
    var table = document.getElementsByName("tare");
    var l = table.length;
    var r = (l + 1) - init;
    var tblBodyObj = document.getElementById("sample").tBodies[0];
    var newCell = tblBodyObj.rows[r].insertCell(-1);
    var element = document.createElement("input");
    element.type = "number";
    element.name="tare";
    element.id="txtTare_" + (l + 1);
    element.maxlength="10";
    element.step="any"
    newCell.appendChild(element);
}