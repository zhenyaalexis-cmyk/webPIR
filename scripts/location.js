
$(document).ready(function(){
  Load();

  $("#cssmenu li:eq(0)").click(function(){
    Save();
    document.location = 'index-2.html'
  });

  $("#cssmenu li:eq(2)").click(function(){
    Save();
    document.location = 'commodity.html'
  });

});

function BlockMove(event) {
  // Tell Safari not to move the window.
  event.preventDefault();
}

function Save() {
  var Location = {
    dealer_name : $('#txtDealerName').val(),
    dealer_address : $('#txtDealerAddress').val(),
    packer_name : $('#txtPackerName').val(),
    packer_address : $('#txtPackerAddress').val(),
    distributor_name : $('#txtDistributorName').val(),
    distributor_address : $('#txtDistributorAddress').val(),
    dealer_responsible : document.getElementById("rdoDealerResponsible").checked,
    dealer_inspected : document.getElementById("rdoDealerInspected").checked,
    packer_responsible : document.getElementById("rdoPackerResponsible").checked,
    packer_inspected : document.getElementById("rdoPackerInspected").checked,
    distributor_responsible : document.getElementById("rdoDistributorResponsible").checked,
    distributor_inspected : document.getElementById("rdoDistributorInspected").checked
  };
  localStorage.setItem("PIR_Location",JSON.stringify(Location));
}

function Load() {
  var loc = JSON.parse(localStorage.getItem("PIR_Location"));
  if (loc !== null) {
    $("#txtDealerName").val(loc.dealer_name);
    $("#txtDealerAddress").val(loc.dealer_address);
    $("#txtPackerName").val(loc.packer_name);
    $("#txtPackerAddress").val(loc.packer_address);
    $("#txtDistributorName").val(loc.distributor_name);
    $("#txtDistributorAddress").val(loc.distributor_address);
    $("#rdoDealerResponsible").prop("checked", loc.dealer_responsible);
    $("#rdoDealerInspected").prop("checked", loc.dealer_inspected);
    $("#rdoPackerResponsible").prop("checked", loc.packer_responsible);
    $("#rdoPackerInspected").prop("checked", loc.packer_inspected);
    $("#rdoDistributorResponsible").prop("checked", loc.distributor_responsible);
    $("#rdoDistributorInspected").prop("checked", loc.distributor_inspected);
  }
}

