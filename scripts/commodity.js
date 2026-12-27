var ozFactors=[1,0.0625,28.349523125,0.028349523125],
    lbFactors=[16,1,453.59237,0.45359237],
    gFactors=[0.03527396194958,0.002204622621849,1,0.001],
    kgFactors=[35.27396194958,2.204622621849,1000,1],
    weightFactors=[ozFactors,lbFactors,gFactors,kgFactors];

var fl_ozFactors=[1,0.03125,0.0078125,29.57352956,0.02957353],
    qtFactors=[32,1,0.025,946.352946,0.946352946],
    galFactors=[128,4,1,3785.411784,3.785411784],
    mlFactors=[0.033814023,0.001056688,0.000264172,1,0.001],
    lFactors=[33.8140227,1.056688209,0.24172052,1000,1],
    volumeFactors=[fl_ozFactors,qtFactors,galFactors,mlFactors,lFactors];

var inFactors=[1,0.0833333,.0277777778,25.4,2.54,0.0254],
    ftFactors=[12,1,0.33333333,304.8,30.48,0.3048],
    ydFactors=[36,3,1,914.4,91.44,0.9144],
    mmFactors=[0.039370079,0.00328084,0.001093613,1,0.1,0.001],
    cmFactors=[0.393700787,0.032808399,0.010936133,10,1,0.01],
    mFactors=[39.37007874,3.280839895,1.093613298,1000,100,1],
    lengthFactors=[inFactors,ftFactors,ydFactors,mmFactors,cmFactors,mFactors];


var optMLA = {
  width: 600,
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

var optCom = {
  width: 640,
  autoOpen: false,
  maxHeight: 600,
  modal: false,
  buttons: {
   "Paste": function() {
     var title = $(this).dialog( "option", "title" );
     $("#txtCommodityNo").val(title);
     $(this).dialog("close");
   }
  },
  show: {
    effect: "blind",
    duration: 1000
  },
  hide: {
    effect: "fade",
    duration: 1000
  },
  dialogClass: 'com-dialog'
};

var optLot = {
  width: 300,
  autoOpen: false,
  maxHeight: 600,
  modal: true,
  buttons: {
   "Ok": function() {
     var text1 = $("#txtLotSize");
     var text2 = $("#txtLS");
     if(isNum(text2.val())) {
       text1.val(text2.val());
       $(this).dialog("close");
     }
   },
   "Cancel": function() {
     $(this).dialog("close");
   }
 },
 show: {
   effect: "blind",
   duration: 1000
 },
 hide: {
   effect: "fade",
   duration: 1000
 }
};

var optMAV6 = {
  width: 300,
  autoOpen: false,
  maxHeight: 600,
  modal: false,
  buttons: {
   "Calculate": function() {
     var text = $("#txtWeight");
     if(!isNaN(text.val())) {
       var m = document.getElementById('selUOM').value
       var s = document.getElementById('selSpecial').value;
       var num = Lookup(text.val(),s ,m);
       //var num = MAVLookup(text.val(), m);
       document.getElementById("pMAV").innerHTML = "MAV =" + num;
       var num6 = num/6;
       document.getElementById("pMAV6").innerHTML = "MAV/6 =" + num6.toFixed(3);
     }
   }
 },
 show: {
   effect: "blind",
   duration: 1000
 },
 hide: {
   effect: "fade",
   duration: 1000
 }
};

var optConvert = {
  autoOpen: false,
  modal: false,
  buttons: {
    "Convert": function() {
      ConvertAll();
    },
    "Clear": function() {
      ClearAll();
    }
  },
  show: {
    effect: "blind",
    duration: 1000
  },
  hide: {
    effect: "fade",
    duration: 1000
  }
};


$("#ul_100 li").click(function() {
    var c = parseInt($(this).attr('id'));
    //alert(this.id); // id of clicked li by directly accessing DOMElement property
    //alert($(this).attr('id')); // jQuery's .attr() method, same but more verbose
    //alert($(this).html()); // gets innerHTML of clicked li
    //alert($(this).text()); // gets text contents of clicked li
    $('#dlgCom').dialog('option', 'title', (c/100).toFixed(2));
});

$("#ul_200 li").click(function() {
    var c = parseInt($(this).attr('id'));
   $('#dlgCom').dialog('option', 'title', (c/100).toFixed(2));
});

$("#ul_300 li").click(function() {
    var c = parseInt($(this).attr('id'));
   $('#dlgCom').dialog('option', 'title', (c/100).toFixed(2));
});

$("#ul_400 li").click(function() {
    var c = parseInt($(this).attr('id'));
   $('#dlgCom').dialog('option', 'title', (c/100).toFixed(2));
});

$("#ul_500 li").click(function() {
    var c = parseInt($(this).attr('id'));
   $('#dlgCom').dialog('option', 'title', (c/100).toFixed(2));
});

$("#ul_600 li").click(function() {
    var c = parseInt($(this).attr('id'));
   $('#dlgCom').dialog('option', 'title', (c/100).toFixed(2));
});

$("#ul_700 li").click(function() {
    var c = parseInt($(this).attr('id'));
   $('#dlgCom').dialog('option', 'title', (c/100).toFixed(2));
});

$("#ul_800 li").click(function() {
    var c = parseInt($(this).attr('id'));
   $('#dlgCom').dialog('option', 'title', (c/100).toFixed(2));
});

$("#ul_900 li").click(function() {
    var c = parseInt($(this).attr('id'));
   $('#dlgCom').dialog('option', 'title', (c/100).toFixed(2));
});

$("#ul_1000 li").click(function() {
    var c = parseInt($(this).attr('id'));
   $('#dlgCom').dialog('option', 'title', (c/100).toFixed(2));
});

$("#ul_1100 li").click(function() {
    var c = parseInt($(this).attr('id'));
   $('#dlgCom').dialog('option', 'title', (c/100).toFixed(2));
});

$("#ul_1200 li").click(function() {
    var c = parseInt($(this).attr('id'));
   $('#dlgCom').dialog('option', 'title', (c/100).toFixed(2));
});

$("#ul_1300 li").click(function() {
    var c = parseInt($(this).attr('id'));
   $('#dlgCom').dialog('option', 'title', (c/100).toFixed(2));
});

$("#ul_1400 li").click(function() {
    var c = parseInt($(this).attr('id'));
   $('#dlgCom').dialog('option', 'title', (c/100).toFixed(2));
});

$("#ul_1500 li").click(function() {
    var c = parseInt($(this).attr('id'));
   $('#dlgCom').dialog('option', 'title', (c/100).toFixed(2));
});

$("#ul_1600 li").click(function() {
    var c = parseInt($(this).attr('id'));
   $('#dlgCom').dialog('option', 'title', (c/100).toFixed(2));
});

$("#ul_1700 li").click(function() {
    var c = parseInt($(this).attr('id'));
   $('#dlgCom').dialog('option', 'title', (c/100).toFixed(2));
});

$(document).ready(function () {
  Load();

  $("#cssmenu li:eq(0)").click(function(){
    Save();
    document.location = 'index-2.html'
  });

  $("#cssmenu li:eq(1)").click(function(){
    Save();
    document.location = 'location.html'
  });

  $("#cssmenu li:eq(3)").click(function(){
    if(isNum(document.getElementById("txtLotSize").value)) {
      Save();
      document.location = 'sample.html'
    }else{
      document.getElementById("dlgLot").style.visibility="visible";
      $("#dlgLot").dialog(optLot).dialog("open");
    }
  });
  
});

function BlockMove(event) {
  // Tell Safari not to move the window.
  event.preventDefault();
}

$("#btnMAV6").click(function () {
  //document.getElementById("dlgMAV6").style.visibility="visible";
  $("#dlgMAV6").dialog(optMAV6).dialog("open");
});

$("#btnMLA").click(function () {
  document.getElementById("dlgMLA").style.visibility="visible";
  $("#dlgMLA").dialog(optMLA).dialog("open");
});

$("#btnCom").click(function () {
  document.getElementById("dlgCom").style.visibility="visible";
  $("#dlgCom").dialog(optCom).dialog("open");
});

$("#btnConvert").click(function () {
  document.getElementById("dlgConvert").style.visibility="visible";
  $("#dlgConvert").dialog(optConvert).dialog("open");
});

function toggle(id){
  ul = "ul_" + id;
  img = "img_" + id;
  ulElement = document.getElementById(ul);
  imgElement = document.getElementById(img);
  if (ulElement){
    if (ulElement.className == 'closed'){
      ulElement.className = "open";
      imgElement.src = "img/opened.gif";
      var c = parseInt(id);
      $('#dlgCom').dialog('option', 'title', (c/100).toFixed(2));
    }else{
      ulElement.className = "closed";
      imgElement.src = "img/closed.gif";
    }
  }
}

function ConvertAll()
{
  var fIndex = document.getElementById("selWeightFrom").selectedIndex;
  var tIndex = document.getElementById("selWeightTo").selectedIndex;
  var f = weightFactors[fIndex][tIndex];
  var n = $("#txtUnitWeight");
  if(!isNaN(n.val())) {
    document.getElementById("tdConvertWeight").innerHTML = f * n.val();
  }
  fIndex = document.getElementById("selVolumeFrom").selectedIndex;
  tIndex = document.getElementById("selVolumeTo").selectedIndex;
  f = volumeFactors[fIndex][tIndex];
  n = $("#txtUnitVolume");
  if(!isNaN(n.val())) {
    document.getElementById("tdConvertVolume").innerHTML = f * n.val();
  }
  fIndex = document.getElementById("selLengthFrom").selectedIndex;
  tIndex = document.getElementById("selLengthTo").selectedIndex;
  f = lengthFactors[fIndex][tIndex];
  n = $("#txtUnitLength");
  if(!isNaN(n.val())) {
    document.getElementById("tdConvertLength").innerHTML = f * n.val();
  }
}

function ClearAll()
{
  $("#txtUnitWeight").val("");
  document.getElementById("tdConvertWeight").innerHTML = "";
  $("#selWeightFrom").val("oz");	
  $("#selWeightTo").val("oz");	
  $("#txtUnitVolume").val("");
  document.getElementById("tdConvertVolume").innerHTML = "";
  $("#selVolumeFrom").val("fl oz");	
  $("#selVolumeTo").val("fl oz");	
  $("#txtUnitLength").val("");
  document.getElementById("tdConvertLength").innerHTML = "";
  $("#selLengthFrom").val("in");	
  $("#selLengthTo").val("in");	
}

function Save(){
  var Commodity = 	{
  container : $('#txtContainer').val(),
  date_code : $('#txtDateCode').val(),
  other_code : $('#txtOtherCode').val(),
  brand : $('#txtBrand').val(),
  comm_ : $('#txtCommodity').val(),
  comm_no : $('#txtCommodityNo').val(),
  lot_size : $('#txtLotSize').val(),
  price : $('#txtPrice').val(),
  mla : $('#txtMLA').val(),
  device : $('#txtDevice').val(),
  convert_volume : $('#txtConvertVolume').val(),
  convert_weight : $('#txtConvertWeight').val(),
  glass : document.getElementById("chkGlass").checked,
  convert : document.getElementById("chkConvert").checked,
  per_pound : document.getElementById("chkPerPound").checked,
  uom : document.getElementById('selUOM').value,
  special : document.getElementById('selSpecial').value
  };
  localStorage.setItem("PIR_Commodity",JSON.stringify(Commodity));
};

function Load(){
  var com = JSON.parse(localStorage.getItem("PIR_Commodity"));
  if (com !== null) {
    $("#txtContainer").val(com.container);
    $("#txtDateCode").val(com.date_code);
    $("#txtOtherCode").val(com.other_code);
    $("#txtBrand").val(com.brand);
    $("#txtCommodity").val(com.comm_);
    $("#txtCommodityNo").val(com.comm_no);
    $("#txtLotSize").val(com.lot_size);
    $("#txtPrice").val(com.price);
    $("#txtMLA").val(com.mla);
    $("#txtDevice").val(com.device);
    $("#txtConvertVolume").val(com.convert_volume);
    $("#txtConvertWeight").val(com.convert_weight);
    $("#chkGlass").prop("checked", com.glass);
    $("#chkConvert").prop("checked", com.convert);
    $("#chkPerPound").prop("checked", com.per_pound);
    $("#selSpecial").val(com.special);
    $("#selUOM").val(com.uom);
  }
};


function isNum(str) {
  return /^\d+$/.test(str)
};

