var com = JSON.parse(localStorage.getItem("PIR_Commodity"));
if (com === null) {
  document.location = 'commodity.html'
}
var lot = com.lot_size;
var glass = com.glass;	
var special = com.special;
var init = InitialTare(lot, glass);	

$(document).ready(function(){
  Init();
  Load();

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

  $("#cssmenu li:eq(3)").click(function(){
    Save();
    document.location = 'sample.html'
  });
});

function BlockMove(event) {
  // Tell Safari not to move the window.
  event.preventDefault();
}

$("#btnPDF").click(function () {
  Save();
  Report(document.getElementById("chkNOV").checked);
});

function Init() {
  DoNet();
  DoErrors();
  DoMAV();
  DoMLA();
  var u = DoUME();
  var U = UMEAllowed(lot, special);
  var status = "ACCEPT";
  if (u > U) {
    status = "REJECT";
  }  
  document.getElementById("pume").innerHTML = "Unreasonable Minus Errors: " + u;
  document.getElementById("pUME").innerHTML = "Number of Unreasonable Minus Errors allowed: " + U;
  document.getElementById("pstatus").innerHTML = "Status: " + status; 

  document.getElementById("pStdDev").innerHTML = "Standard Deviation: " + StdDev();
  document.getElementById("pSCF").innerHTML = "Sample Correction Factor: " + SCF();
  document.getElementById("pSEL").innerHTML = "Sample Error Limit: " + SEL();
  document.getElementById("pAvgE").innerHTML = "Average Error: " + AverageError();
  document.getElementById("pMLA").innerHTML = "Lot Moisture Loss Allowance: " + LotMLA();
  document.getElementById("pStatus").innerHTML = "Status: " + LotStatus();  
  document.getElementById("pPercentError").innerHTML = "Percent Error: " + PercentError() + "%";
  document.getElementById("pDollar").innerHTML = "Dollar Value: $" + DollarValue();

  if (status == "REJECT" || LotStatus() == "REJECT") {
    document.getElementById("rdoCorrected").disabled = false;
    document.getElementById("rdoDestroyed").disabled = false;
    document.getElementById("rdoShipped").disabled = false;
    document.getElementById("rdoUnknown").disabled = false;
    document.getElementById("chkNOV").disabled = false;
  }

};

$(function() {
  $("#txtDatePicker").datepicker();
});

function Save(){
  var Results = {
    owner : $('#txtOwner').val(),
    date : $('#txtDatePicker').val(),
    time : $('#txtTime').val(),
    corrected : document.getElementById("rdoCorrected").checked,
    destroyed : document.getElementById("rdoDestroyed").checked,
    shipped : document.getElementById("rdoShipped").checked,
    unknown : document.getElementById("rdoUnknown").checked,
    remarks : $('#txtRemarks').val()
  };
  var Sig = {
    inspector : $('#txtInspector').val(),
    sealer : $('#txtSealer').val(),
    county : $('#txtCounty').val()
  };
  localStorage.setItem("PIR_Results",JSON.stringify(Results));
  localStorage.setItem("PIR_sig",JSON.stringify(Sig));
};

function Load() {
  var results = JSON.parse(localStorage.getItem("PIR_Results"));
  var sig = JSON.parse(localStorage.getItem("PIR_sig"));
  if (results !== null) {
    $("#txtOwner").val(results.owner);
    $("#txtDatePicker").val(results.date);
    $("#txtTime").val(results.time);
    $("#rdoCorrected").prop("checked", results.corrected);
    $("#rdoDestroyed").prop("checked", results.destroyed);
    $("#rdoShipped").prop("checked", results.shipped);
    $("#rdoUnknown").prop("checked", results.unknown);
    $("#txtRemarks").val(results.remarks);
  }
  if (sig !== null) {
    $("#txtInspector").val(sig.inspector);
    $("#txtSealer").val(sig.sealer);
    $("#txtCounty").val(sig.county);
  }
}



