var optUpdate = {
  width: 300,
  autoOpen: false,
  maxHeight: 300,
  modal: true,
  //buttons: {
  //  "Reload": function() {
  //    RefreshPage();
  //  },
  //  "Cancel": function() {
  //   $(this).dialog("close");
  //  }
  //},
  show: {
    effect: "blind",
    duration: 1000
  },
  hide: {
    effect: "fade",
    duration: 1000
  }
};

var optAbort = {
  width: 300,
  autoOpen: false,
  maxHeight: 300,
  modal: true,
  //buttons: {
  //  "OK": function() {
  //    $(this).dialog("close");
  //  },
  //  "Cancel": function() {
  //   $(this).dialog("close");
  //  }
  //},
  show: {
    effect: "blind",
    duration: 1000
  },
  hide: {
    effect: "fade",
    duration: 1000
  }
};

var isIE = !!navigator.userAgent.match(/Trident/g) || !!navigator.userAgent.match(/MSIE/g);

function RefreshPage() {
  try {
    window.applicationCache.swapCache();
    window.location.reload(false);
  }
  catch(err) {
    //no swap file
    location.reload(forceGet);
  }
}

function Clear() {
  localStorage.removeItem('PIR_Commodity');
  localStorage.removeItem('PIR_Location');
  localStorage.removeItem('PIR_Results');
  localStorage.removeItem('PIR_errors');
  localStorage.removeItem('PIR_mav');
  localStorage.removeItem('PIR_mla');
  localStorage.removeItem('PIR_net');
  localStorage.removeItem('PIR_sample_gross');
  localStorage.removeItem('PIR_sample_labeled');
  localStorage.removeItem('PIR_sample_tare');
  localStorage.removeItem('PIR_sig');
  localStorage.removeItem('PIR_ume');
}

function BlockMove(event) {
  // Tell Safari not to move the window.
  //event.preventDefault();
}
 
function AbortMission() {
  // Inform user of IE and send the away
  $("#dlgAbort").dialog(optAbort).dialog({ dialogClass: 'no-close' }).dialog("open");
}

$(document).ready(function() {
  if(isIE){
    AbortMission(); 
  }
  document.getElementById("divMain").style.visibility="visible";
  //document.getElementById("divBrowser").style.visibility="visible";
  var OSO = localStorage.getItem("PIR_OSO");
  if(OSO != null){
    document.getElementById("btnContinue").disabled = false;
    document.getElementById("btnClear").disabled = false;
    document.getElementById("chkLocation").disabled = false;
    document.getElementById("chkCommodity").disabled = false;
    document.getElementById("chkSample").disabled = false;
    document.getElementById("chkResults").disabled = false;
    document.getElementById("btnFinalize").disabled = false;
  } 
  FillTable();
})

$("#btnContinue").click(function () {
    document.location = 'location.html'
});

$("#btnFinalize").click(function () {
  var OSO = localStorage.getItem("PIR_OSO");

  var PIR = {
    commodity : JSON.parse(localStorage.getItem("PIR_Commodity")),
    location : JSON.parse(localStorage.getItem("PIR_Location")),
    results : JSON.parse(localStorage.getItem("PIR_Results")),
    errors : JSON.parse(localStorage.getItem("PIR_errors")),
    mav : JSON.parse(localStorage.getItem("PIR_mav")),
    mla : JSON.parse(localStorage.getItem("PIR_mla")),
    net : JSON.parse(localStorage.getItem("PIR_net")),
    gross : JSON.parse(localStorage.getItem("PIR_sample_gross")),
    labeled : JSON.parse(localStorage.getItem("PIR_sample_labeled")),
    tare : JSON.parse(localStorage.getItem("PIR_sample_tare")),
    sig : JSON.parse(localStorage.getItem("PIR_sig")),
    t : localStorage.PIR_total_tare_calculated,
    ume : JSON.parse(localStorage.getItem("PIR_ume"))
  };
  var p = JSON.stringify(PIR);
  var lz = LZString.compressToUTF16(p);
  localStorage.setItem(OSO,lz);

  try {
    var d = PIR.results.date;
  }
  catch(err) {
    var n = new Date();
    var d = n.toLocaleDateString();
  }
  try {
    var b = PIR.commodity.brand;
  }
  catch(err) {
    var b = "";
  }
  try {
    var c = PIR.commodity.comm_;
  }
  catch(err) {
    var c = "";
  }
  
  //try {
    var stats = JSON.parse(localStorage.getItem('PIR_Stats')) || [];
    for (var i = 0; i < stats.length; i++) {
      if (stats[i].oso == OSO) {
        stats.splice(i,1);
        break;
      }
    }
  //}
  //catch(err) {
    //var c = "";
  //}
  stats.push({oso: OSO, date: d, brand: b, commodity: c});
  localStorage.setItem('PIR_Stats', JSON.stringify(stats));
  
  document.getElementById("btnContinue").disabled = true;
  document.getElementById("btnClear").disabled = true;
  document.getElementById("chkLocation").disabled = true;
  document.getElementById("chkCommodity").disabled = true;
  document.getElementById("chkSample").disabled = true;
  document.getElementById("chkResults").disabled = true;
  document.getElementById("btnFinalize").disabled = true;

  localStorage.removeItem('PIR_OSO');
  Clear();
  window.location.reload(false);
});

$("#btnNew").click(function () {
  //localStorage.clear();
  Clear();
  var d = Date.now().toString();
  var oso = d.substring(4, 10);
  localStorage.setItem("PIR_OSO",oso);
  localStorage.setItem("PIR_total_tare_calculated","false");
  document.location = 'location.html'
});

$("#btnClear").click(function () {
  if (document.getElementById("chkLocation").checked) {
    document.getElementById("chkLocation").checked = false;
    localStorage.removeItem('PIR_Location');
  }
  if (document.getElementById("chkCommodity").checked) {
    document.getElementById("chkCommodity").checked = false;
    localStorage.removeItem('PIR_Commodity');
  }
  if (document.getElementById("chkSample").checked) {
    localStorage.removeItem('PIR_sample_gross');
    localStorage.removeItem('PIR_sample_labeled');
    localStorage.removeItem('PIR_sample_tare');
    localStorage.removeItem('PIR_total_tare_calculated');
    document.getElementById("chkSample").checked = false;
  }
  if (document.getElementById("chkResults").checked) {
    localStorage.removeItem('PIR_Results');
    document.getElementById("chkResults").checked = false;
  }
  //document.location = 'location.html'
});

var appCache = window.applicationCache;

appCache.addEventListener('downloading', function() {
  /* Content is being updated */
  document.getElementById("dlgUpdate").style.visibility="visible";
  $("#dlgUpdate").dialog(optUpdate).dialog("open");
}, false);

appCache.addEventListener('progress', function(e) {
  /* Cache file is being downloaded */
  if (e.lengthComputable) {
    document.getElementById("tdFile").innerHTML = "File " +  e.loaded + " of " + e.total; 
  } else {
    document.getElementById("tdFile").innerHTML = "Please Wait";
  }
}, false);

appCache.addEventListener('updateready', function() {
  /* All resources for update are downloaded */ 
  document.getElementById("tdFile").innerHTML = "Finished."; 
  RefreshPage();
}, false);

function clickOpen() {
  try {
  var oso = $(this).attr('id');
  var lz = localStorage.getItem(oso);
  var string = LZString.decompressFromUTF16(lz);
  var p = JSON.parse(string); 

  localStorage.setItem("PIR_OSO", oso);
  localStorage.setItem("PIR_Commodity", JSON.stringify(p.commodity));
  localStorage.setItem("PIR_Location", JSON.stringify(p.location));
  localStorage.setItem("PIR_Results", JSON.stringify(p.results));
  localStorage.setItem("PIR_errors", JSON.stringify(p.errors));
  localStorage.setItem("PIR_mav", JSON.stringify(p.mav));
  localStorage.setItem("PIR_mla", JSON.stringify(p.mla));  
  localStorage.setItem("PIR_net", JSON.stringify(p.net));
  localStorage.setItem("PIR_sample_gross", JSON.stringify(p.gross));
  localStorage.setItem("PIR_sample_labeled", JSON.stringify(p.labeled));
  localStorage.setItem("PIR_sample_tare", JSON.stringify(p.tare));
  localStorage.setItem("PIR_sig", JSON.stringify(p.sig));
  localStorage.setItem("PIR_total_tare_calculated", p.t);
  localStorage.setItem("PIR_ume", JSON.stringify(p.ume));

  document.location = 'location.html'
  }
  catch(err) {
    alert("Could not open selected PIR");
  }

};

function FillTable() {
  try {
  var OSO = localStorage.getItem("PIR_OSO");
  var stats = JSON.parse(localStorage.getItem('PIR_Stats'));
  var table = document.getElementById("tdPIR");  
  
  for(var r = 0; r < stats.length; r++){
    var row = table.insertRow(r);
    row.style.margin = '0';
    row.style.padding = '0';
    row.style.borderCollapse = 'collapse';
    
    var cell = row.insertCell(0);
    cell.style.border = '1px solid lightgrey';
    var element = document.createElement("input");
    element.type = "checkbox";
    element.setAttribute('name','chkDelete');
    element.setAttribute('id','chkDelete_' + stats[r].oso);
    if (OSO == stats[r].oso)
    {
      element.disabled = true;
      cell.style.background = 'grey';
    }
    cell.appendChild(element);
    var label = document.createElement("label");
    label.appendChild(document.createTextNode(stats[r].oso));
    label.htmlFor =  'chkDelete_' + stats[r].oso;
    cell.appendChild(label);
  
    cell = row.insertCell(1);
    cell.style.border = '1px solid lightgrey';
    cell.innerHTML = stats[r].date;

    cell = row.insertCell(2);
    cell.style.border = '1px solid lightgrey';
    cell.innerHTML = stats[r].brand;

    cell = row.insertCell(3);
    cell.style.border = '1px solid lightgrey';
    cell.innerHTML = stats[r].commodity;

    cell = row.insertCell(4);
    cell.style.border = '1px solid lightgrey';
    var element = document.createElement("input");
    element.type = "button";
    element.setAttribute('value','open');
    element.setAttribute('name','btnOpen');
    element.setAttribute('id',stats[r].oso);
    element.onclick = clickOpen;
    if (OSO == stats[r].oso)
    {
      element.disabled = true;
    }
    cell.appendChild(element);
  }
  document.getElementById("btnDelete").disabled = false;
  }
  catch(err) {
    //no stored files
  }
};


$('#btnDelete').click(function() {
  var stats = JSON.parse(localStorage.getItem('PIR_Stats'));
  var i = 0;
  var p = [];
    $('input[type="checkbox"][id^="chkDelete_"]').each(function()
    {
    var str = $(this).attr('id');
    var oso = str.substring(10);
      if (this.checked)
        {
            //alert(oso);
            localStorage.removeItem(oso);
        }
        else
        {
           p.push({oso: stats[i].oso, date: stats[i].date, brand: stats[i].brand, commodity: stats[i].commodity}); 
           //alert(str + ' is not cheched.');
        }
    i++; 
    });    
    localStorage.setItem('PIR_Stats', JSON.stringify(p));  
    window.location.reload(false);     
});


