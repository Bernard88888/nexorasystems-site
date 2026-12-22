/* Demo data for ?demo=1 (sales demos). Same shape as "20. App load". Nothing is sent. */
window.NX_DEMO_DATA = function(role){
  function d(n){ var x = new Date(); x.setDate(x.getDate() + n); return x.getFullYear() + "-" + ("0" + (x.getMonth()+1)).slice(-2) + "-" + ("0" + x.getDate()).slice(-2); }
  var settings = [["company_name","ABC Electric (demo)"],["owner_email","owner@abcelectric.example"],["pm_email",""],["office_email",""],["labour_rate","95"],["overtime_rate","140"],["markup_pct","15"],["labour_rates","Journeyman|95\nLead hand|105\nApprentice 1st year|45\nApprentice 2nd year|55\nApprentice 3rd year|65\nApprentice 4th year|75\nOvertime journeyman|140"]];
  var parts = [["Company name","ABC Electric (demo)"],["Who approves parts orders","owner"],["Approver name","Dan (owner)"],["Approver email",""],["Approver cell","780-555-0100"],["Review key (secret)","demo"],["PO number format","[YYYY]-[SEQ]"]];
  var co = [
    [d(-2),"CO-2611","Westbrook Mall lighting","Mike R.","Added a dedicated circuit for the coffee machine","1","3","20 ft 12/2, 1 receptacle","Dave, Ledcor super","285","38","15","328.70","Approved","","","Dan (owner)",d(-2),"","","Approved by Dave Wilson, Dec 19, 2026 2:14 PM (by link)","DEMOdemoDEMOdemoDEM1"],
    [d(0),"CO-2614","Westbrook Mall lighting","Mike R.","Moved 6 pot lights at the food court","2","10","40 ft 14/2, 6 boxes","Dave, Ledcor super","950","120","15","1088","Pending PM approval","","Dave asked us to move 6 pot lights at the food court, not on the drawings. 2 of us 5 hours, 40 ft of 14/2 and 6 new boxes.","","","","","","DEMOdemoDEMOdemoDEM2"],
    [d(-1),"CO-2612","Westbrook Mall lighting","Kyle T.","Moved two receptacles in room 104 for the GC super","2","","","","0","0","15","0","Sent back - needs: How many hours, and who asked for it? Add the super's name.","","","Dan (owner)",d(-1),"How many hours, and who asked for it? Add the super's name.",""],
    [d(-1),"CO-2613","Leduc Fire Hall","Kyle T.","Extra receptacles in the apparatus bay","2","6","4 weatherproof receptacles","PCL super","570","96","15","680.40","Pending PM approval","","PCL wants 4 more weatherproof plugs in the bay.","","","",""]];
  var delays = [[d(-1),"Leduc Fire Hall","Kyle T.","Delay","Inspection","City inspector","Inspector did not show for rough-in. Crew waited, then moved to the mezzanine.","Apparatus bay","3","6","Pulled wire on the mezzanine","Inspector no show, 3 of us waited 2 hours","",""]];
  var orders = [
    ["R261213-0912AB",d(0)+" 09:12","Pending","Smith panel upgrade","Mike R.","EECOL Sherwood Park","Today","Pick up","12 four inch boxes, 2 rolls 14/2, 6 twenty amp breakers",JSON.stringify({lines:[{qty:12,unit:"ea",said:"4 inch boxes",supplier_part:"EEC-4SB",description:"4\" square box 1-1/2 deep",match:"known"},{qty:2,unit:"roll",said:"14/2",supplier_part:"EEC-142",description:"14/2 NMD90 75 m",match:"known"},{qty:6,unit:"ea",said:"20 amp breakers",supplier_part:"EEC-QO120",mfr_part:"QO120",description:"Square D QO 20A 1P",match:"known"}]}),"","","","","","",""],
    ["R261211-1440KD",d(-2)+" 14:40","Ordered","Westbrook Mall lighting","Mike R.","EECOL Sherwood Park",d(1),"Deliver to site","LED pot lights for food court","","2026-0148","","Dan (owner)",d(-2),"","",""]];
  var quotes = [
    [d(-1),"Q-261212-0930","Draft","Northgate Dental","office@northgate.example","2nd floor, 10210 Jasper Ave, Edmonton","Mike R.","Dentist office reno | Photo 1: Reception ceiling: add 6 pot lights, open T-bar, 1 day for 2 guys | Photo 2: Panel is full, needs a 12-circuit sub-panel | Photo 3: 3 dedicated 20A circuits for the chairs, core drill through block",JSON.stringify({scope:["Add 6 LED pot lights in reception","Supply and install a 12-circuit sub-panel","Run 3 dedicated 20A circuits to the operatories"],items:[{type:"material",desc:"LED pot light 4 inch",qty:"6",unit:"ea"},{type:"material",desc:"Sub-panel 12 circuit",qty:"1",unit:"ea"},{type:"material",desc:"20A breaker",qty:"3",unit:"ea"},{type:"material",desc:"Core drill bit rental",qty:"1",unit:"day"},{type:"labour",desc:"Pot lights and sub-panel",qty:"16",unit:"hr"},{type:"labour",desc:"Operatory circuits",qty:"12",unit:"hr"}],questions:["Is the block wall load-bearing (core drill OK)?","After-hours work required?"]}),"","","3",""],
    [d(-4),"Q-261209-1105","Sent","R. Bell","rbell@example.com","St. Albert","Dan (owner)","Garage sub-panel and 4 plugs","{}","3120",d(-3),"2","Y"]];
  var jobs = [
    ["J-2026-004","Westbrook Mall lighting","Ledcor","ap@ledcor.example","Dana","dana@abc.example","Active","","640","38600"],
    ["J-2026-006","Leduc Fire Hall","PCL","ap@pcl.example","Sam","sam@abc.example","Active","","900","61000"],
    ["J-2026-007","Smith panel upgrade","J. Smith","jsmith@example.com","","","Active","","24","1900"],
    ["J-2026-002","Stantec office fit-out","Stantec Build","ap@stantec.example","Dana","","Done","","300","21500"]];
  var inv = [
    ["INV-2026-041",d(-49),"J-2026-004","Ledcor","ap@ledcor.example","12000","600","12600","10","1200",d(-14),"Sent","","","",d(-53),d(7),"","Held",d(7)],
    ["INV-2026-045",d(-32),"J-2026-006","PCL","ap@pcl.example","8400","420","8820","10","840",d(3),"Sent","","","","","","","Held",""],
    ["INV-2026-047",d(-10),"J-2026-007","J. Smith","jsmith@example.com","2400","120","2520","0","0",d(25),"Sent","","","","","","","",""],
    ["INV-2026-038",d(-69),"J-2026-002","Stantec Build","ap@stantec.example","5000","250","5250","10","500",d(-34),"Paid",d(-18),"5250","",d(-59),"","","Held",d(1)]];
  var gp = [["Days","35"],["Holdback %","10"],["Lien days","60"],["Warn","10"],["Holdback ask days","60"],["Province","AB"],["Reminder",""]];
  var bids = [
    [d(-1),"Public tender","Parkland County","Lighting retrofit, county shops","AB-2026-09871","Stony Plain","LED retrofit of 3 county shop buildings with new controls.",d(9),"Open to any contractor | Submit on Alberta Purchasing Connection (free account) | COR required","180000","","https://purchasing.alberta.ca"],
    [d(-1),"Service contract","City of Red Deer","Electrical maintenance contract, 3 years","AB-2026-09902","Red Deer","Call-out and preventive maintenance for city buildings.",d(14),"Open to any contractor | Bid on SAP Ariba (account needed) | COR and $5M liability","","",""],
    [d(0),"Permit lead","Town of Whitecourt permit","New commercial building, 4,200 sq ft retail","WC-2026-311","Whitecourt","New retail building. Builder named on the permit.","","Private job: contact the builder","1400000","",""],
    [d(0),"Property manager","Boardwalk property manager","Condo common-area lighting upgrade","","Edmonton","Common-area LED upgrade, 3 floors.",d(6),"Quote by email | Insurance certificate requested","","",""]];
  var subs = [["Prairie Plumbing","Plumbing","Dave","dave@prairie.example","","x","1234567",d(12),d(200),"Lump sum","","Active",""],["Northline HVAC","HVAC","Sara","sara@northline.example","","y","7654321",d(110),d(90),"Hourly","","Active",""]];
  var tickets = [["Kyle T.","","Standard First Aid",d(-3),"",""],["Mike R.","","H2S Alive",d(240),"",""]];
  var paper = [["Certificate of Recognition (COR)","COR-12345","ACSA",d(204),"","Current",""],["WCB clearance letter","998877","WCB Alberta",d(23),"","Current",""]];
  var stores = [["EECOL Sherwood Park","counter@eecol.example","100234"],["Gescan Edmonton","orders@gescan.example","55871"]];
  var prices = [["EEC-LED4","LED pot light 4 inch","EECOL Sherwood Park","54.20",d(-30),"Invoice"],["SP12","Sub-panel 12 circuit 100A","Gescan Edmonton","268.00",d(-31),"Invoice"],["QO120","Square D QO 20A 1P breaker","EECOL Sherwood Park","16.95",d(-71),"Invoice"]];
  var calls = [[d(-1) + " 16:40","+15875550188","No message left","","Called back",d(-1),"CA1"],[d(0) + " 09:12","+17805550143","Hi, this is Linda on 92 Street. Our kitchen breaker keeps tripping and now the fridge is off. Can someone come this week? My number is 780 555 0143.","","New","","CA2"]];
  var search = [["Service area","Within 200 km of Edmonton"]];
  if(role !== "owner") return { ok: true, ranges: [ { values: [["ABC Electric (demo)"]] }, { values: jobs.map(function(j){ return j.slice(0,3); }) }, { values: jobs.map(function(j){ return [j[6]]; }) },
    { values: co.map(function(c){ return c.slice(0,5); }) }, { values: co.map(function(c){ return [c[13]]; }) }, { values: delays.map(function(x){ return x.slice(0,5); }) },
    { values: orders.map(function(o){ return o.slice(0,9); }) }, { values: orders.map(function(o){ return [o[10]]; }) }, { values: [["Mike R."],["Kyle T."]] }, { values: stores.map(function(s){ return [s[0]]; }) }, { values: co.map(function(c){ return [c[20] || "", c[21] || ""]; }) } ] };
  return { ok: true, ranges: [settings, parts, co, delays, orders, quotes, jobs, inv, gp, bids, subs, tickets, paper, [], search, stores, prices, calls].map(function(v){ return { values: v }; }) };
};
