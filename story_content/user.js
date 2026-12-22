window.InitUserScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script1 = function()
{
  var player = GetPlayer();
var text = player.GetVar("TextEntry");

// Create a new document
var printDocument = document.createElement('div');

var currentDate = new Date();
var formattedDate = currentDate.getFullYear() + '-' + (currentDate.getMonth() + 1) + '-' + currentDate.getDate();


var notes_ev = player.GetVar("notes_ev");
var notes_p = player.GetVar("notes_p");
var notes_dx = player.GetVar("notes_dx");
var notes_pc = player.GetVar("notes_pc");
var notes_ke = player.GetVar("notes_ke");


var ibt = player.GetVar("ibt");
var ibt_lead = player.GetVar("ibt_lead");
var ibt_colead = player.GetVar("ibt_colead");
var tumor_area = player.GetVar("tumor_area");
var indication = player.GetVar("indication");
var brands = player.GetVar("brands");
var date = player.GetVar("date");
var tool_owner_name = player.GetVar("tool_owner_name");
var other_name = player.GetVar("other_name");

var title = "MarketShapingPlan_" + ibt + "_" + indication + "_" + date + "_.pdf";
document.title = title;

var Other_contributor_name1 = player.GetVar("Other_contributor_name1");
var Other_contributor_name2 = player.GetVar("Other_contributor_name2");
var Other_contributor_name3 = player.GetVar("Other_contributor_name3");
var Other_contributor_name4 = player.GetVar("Other_contributor_name4");
var Other_contributor_name5 = player.GetVar("Other_contributor_name5");
var Other_contributor_name6 = player.GetVar("Other_contributor_name6");

var other_contributor_function1 = player.GetVar("other_contributor_function1");
var other_contributor_function2 = player.GetVar("other_contributor_function2");
var other_contributor_function3 = player.GetVar("other_contributor_function3");
var other_contributor_function4 = player.GetVar("other_contributor_function4");
var other_contributor_function5 = player.GetVar("other_contributor_function5");
var other_contributor_function6 = player.GetVar("other_contributor_function6");

var other_contri_names = [
    Other_contributor_name1,
    Other_contributor_name2,
    Other_contributor_name3,
    Other_contributor_name4,
    Other_contributor_name5,
    Other_contributor_name6
];

var other_contri_functions = [
    other_contributor_function1,
    other_contributor_function2,
    other_contributor_function3,
    other_contributor_function4,
    other_contributor_function5,
    other_contributor_function6
];

var other_contri_count = 0;

for (var f = 0; f < 6; f++) {
    if (other_contri_names[f] !== "" || other_contri_functions[f] !== "") {
        other_contri_count++;
    }
}

// Now, other_contri_count contains the count of non-empty contributor names and functions.



var ev_1 = player.GetVar("ev_1");
var ev_2 = player.GetVar("ev_2");
var ev_3 = player.GetVar("ev_3");
var ev_4 = player.GetVar("ev_4");

var p_1 = player.GetVar("p_1");
var p_2 = player.GetVar("p_2");
var p_3 = player.GetVar("p_3");
var p_4 = player.GetVar("p_4");
var p_5 = player.GetVar("p_5");
var p_6 = player.GetVar("p_6");

var dx_1 = player.GetVar("dx_1");
var dx_2 = player.GetVar("dx_2");
var dx_3 = player.GetVar("dx_3");

var pc_1 = player.GetVar("pc_1");
var pc_2 = player.GetVar("pc_2");
var pc_3 = player.GetVar("pc_3");
var pc_4 = player.GetVar("pc_4");
var pc_5 = player.GetVar("pc_5");
var pc_6 = player.GetVar("pc_6");

var ke_1 = player.GetVar("ke_1");
var ke_2 = player.GetVar("ke_2");
var ke_3 = player.GetVar("ke_3");
var ke_4 = player.GetVar("ke_4");
var ke_5 = player.GetVar("ke_5");
var ke_6 = player.GetVar("ke_6");

var ev = [ev_1, ev_2, ev_3, ev_4];
var p = [p_1, p_2, p_3, p_4, p_5, p_6];
var dx = [dx_1, dx_2, dx_3];
var pc = [pc_1, pc_2, pc_3, pc_4, pc_5, pc_6];
var ke = [ke_1, ke_2, ke_3, ke_4, ke_5, ke_6];


var priority_1 = player.GetVar("priority_1");
var priority_2 = player.GetVar("priority_2");
var priority_3 = player.GetVar("priority_3");
var priority_4 = player.GetVar("priority_4");
var priority_5 = player.GetVar("priority_5");
var priority_6 = player.GetVar("priority_6");
var priority_7 = player.GetVar("priority_7");
var priority_8 = player.GetVar("priority_8");
var priority_9 = player.GetVar("priority_9");
var priority_10 = player.GetVar("priority_10");
var priority_11 = player.GetVar("priority_11");
var priority_12 = player.GetVar("priority_12");
var priority_13 = player.GetVar("priority_13");
var priority_14 = player.GetVar("priority_14");
var priority_15 = player.GetVar("priority_15");
var priority_16 = player.GetVar("priority_16");
var priority_17 = player.GetVar("priority_17");
var priority_18 = player.GetVar("priority_18");
var priority_19 = player.GetVar("priority_19");
var priority_20 = player.GetVar("priority_20");
var priority_21 = player.GetVar("priority_21");
var priority_22 = player.GetVar("priority_22");
var priority_23 = player.GetVar("priority_23");
var priority_24 = player.GetVar("priority_24");
var priority_25 = player.GetVar("priority_25");


var priority = [priority_1, priority_2, priority_3, priority_4, priority_5, priority_6, priority_7, priority_8, priority_9, priority_10, priority_11, priority_12, priority_13, priority_14, priority_15, priority_16, priority_17, priority_18, priority_19, priority_20, priority_21, priority_22, priority_23, priority_24, priority_25];

var priority_string = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];

for (var i = 0; i < 25; i++) {
    if (priority[i] == 1) {
        priority_string[i] = "Low";
    }

    if (priority[i] == 2) {
        priority_string[i] = "Medium";
    }

    if (priority[i] == 3) {
        priority_string[i] = "High";
    }
}


var sq_1 = player.GetVar("sq_1");
var sq_2 = player.GetVar("sq_2");
var sq_3 = player.GetVar("sq_3");
var sq_4 = player.GetVar("sq_4");
var sq_5 = player.GetVar("sq_5");
var sq_6 = player.GetVar("sq_6");
var sq_7 = player.GetVar("sq_7");
var sq_8 = player.GetVar("sq_8");
var sq_9 = player.GetVar("sq_9");
var sq_10 = player.GetVar("sq_10");
var sq_11 = player.GetVar("sq_11");
var sq_12 = player.GetVar("sq_12");
var sq_13 = player.GetVar("sq_13");
var sq_14 = player.GetVar("sq_14");
var sq_15 = player.GetVar("sq_15");
var sq_16 = player.GetVar("sq_16");
var sq_17 = player.GetVar("sq_17");
var sq_18 = player.GetVar("sq_18");
var sq_19 = player.GetVar("sq_19");
var sq_20 = player.GetVar("sq_20");
var sq_21 = player.GetVar("sq_21");
var sq_22 = player.GetVar("sq_22");
var sq_23 = player.GetVar("sq_23");
var sq_24 = player.GetVar("sq_24");
var sq_25 = player.GetVar("sq_25");

var sq = [sq_1, sq_2, sq_3, sq_4, sq_5, sq_6, sq_7, sq_8, sq_9, sq_10, sq_11, sq_12, sq_13, sq_14, sq_15, sq_16, sq_17, sq_18, sq_19, sq_20, sq_21, sq_22, sq_23, sq_24, sq_25];


var what_1 = player.GetVar("what_1");
var what_2 = player.GetVar("what_2");
var what_3 = player.GetVar("what_3");
var what_4 = player.GetVar("what_4");
var what_5 = player.GetVar("what_5");
var what_6 = player.GetVar("what_6");
var what_7 = player.GetVar("what_7");
var what_8 = player.GetVar("what_8");
var what_9 = player.GetVar("what_9");
var what_10 = player.GetVar("what_10");
var what_11 = player.GetVar("what_11");
var what_12 = player.GetVar("what_12");
var what_13 = player.GetVar("what_13");
var what_14 = player.GetVar("what_14");
var what_15 = player.GetVar("what_15");
var what_16 = player.GetVar("what_16");
var what_17 = player.GetVar("what_17");
var what_18 = player.GetVar("what_18");
var what_19 = player.GetVar("what_19");
var what_20 = player.GetVar("what_20");
var what_21 = player.GetVar("what_21");
var what_22 = player.GetVar("what_22");
var what_23 = player.GetVar("what_23");
var what_24 = player.GetVar("what_24");
var what_25 = player.GetVar("what_25");

var what = [what_1, what_2, what_3, what_4, what_5, what_6, what_7, what_8, what_9, what_10, what_11, what_12, what_13, what_14, what_15, what_16, what_17, what_18, what_19, what_20, what_21, what_22, what_23, what_24, what_25];


var how_1 = player.GetVar("how_1");
var how_2 = player.GetVar("how_2");
var how_3 = player.GetVar("how_3");
var how_4 = player.GetVar("how_4");
var how_5 = player.GetVar("how_5");
var how_6 = player.GetVar("how_6");
var how_7 = player.GetVar("how_7");
var how_8 = player.GetVar("how_8");
var how_9 = player.GetVar("how_9");
var how_10 = player.GetVar("how_10");
var how_11 = player.GetVar("how_11");
var how_12 = player.GetVar("how_12");
var how_13 = player.GetVar("how_13");
var how_14 = player.GetVar("how_14");
var how_15 = player.GetVar("how_15");
var how_16 = player.GetVar("how_16");
var how_17 = player.GetVar("how_17");
var how_18 = player.GetVar("how_18");
var how_19 = player.GetVar("how_19");
var how_20 = player.GetVar("how_20");
var how_21 = player.GetVar("how_21");
var how_22 = player.GetVar("how_22");
var how_23 = player.GetVar("how_23");
var how_24 = player.GetVar("how_24");
var how_25 = player.GetVar("how_25");

var how = [how_1, how_2, how_3, how_4, how_5, how_6, how_7, how_8, how_9, how_10, how_11, how_12, how_13, how_14, how_15, how_16, how_17, how_18, how_19, how_20, how_21, how_22, how_23, how_24, how_25];


var ownername1 = player.GetVar("ownername1");
var ownername2 = player.GetVar("ownername2");
var ownername3 = player.GetVar("ownername3");
var ownername4 = player.GetVar("ownername4");
var ownername5 = player.GetVar("ownername5");
var ownername6 = player.GetVar("ownername6");
var ownername7 = player.GetVar("ownername7");
var ownername8 = player.GetVar("ownername8");
var ownername9 = player.GetVar("ownername9");
var ownername10 = player.GetVar("ownername10");
var ownername11 = player.GetVar("ownername11");
var ownername12 = player.GetVar("ownername12");
var ownername13 = player.GetVar("ownername13");
var ownername14 = player.GetVar("ownername14");
var ownername15 = player.GetVar("ownername15");
var ownername16 = player.GetVar("ownername16");
var ownername17 = player.GetVar("ownername17");
var ownername18 = player.GetVar("ownername18");
var ownername19 = player.GetVar("ownername19");
var ownername20 = player.GetVar("ownername20");
var ownername21 = player.GetVar("ownername21");
var ownername22 = player.GetVar("ownername22");
var ownername23 = player.GetVar("ownername23");
var ownername24 = player.GetVar("ownername24");
var ownername25 = player.GetVar("ownername25");

var ownername = [ownername1, ownername2, ownername3, ownername4, ownername5, ownername6, ownername7, ownername8, ownername9, ownername10, ownername11, ownername12, ownername13, ownername14, ownername15, ownername16, ownername17, ownername18, ownername19, ownername20, ownername21, ownername22, ownername23, ownername24, ownername25];

var ownerfunction1 = player.GetVar("ownerfunction1");
var ownerfunction2 = player.GetVar("ownerfunction2");
var ownerfunction3 = player.GetVar("ownerfunction3");
var ownerfunction4 = player.GetVar("ownerfunction4");
var ownerfunction5 = player.GetVar("ownerfunction5");
var ownerfunction6 = player.GetVar("ownerfunction6");
var ownerfunction7 = player.GetVar("ownerfunction7");
var ownerfunction8 = player.GetVar("ownerfunction8");
var ownerfunction9 = player.GetVar("ownerfunction9");
var ownerfunction10 = player.GetVar("ownerfunction10");
var ownerfunction11 = player.GetVar("ownerfunction11");
var ownerfunction12 = player.GetVar("ownerfunction12");
var ownerfunction13 = player.GetVar("ownerfunction13");
var ownerfunction14 = player.GetVar("ownerfunction14");
var ownerfunction15 = player.GetVar("ownerfunction15");
var ownerfunction16 = player.GetVar("ownerfunction16");
var ownerfunction17 = player.GetVar("ownerfunction17");
var ownerfunction18 = player.GetVar("ownerfunction18");
var ownerfunction19 = player.GetVar("ownerfunction19");
var ownerfunction20 = player.GetVar("ownerfunction20");
var ownerfunction21 = player.GetVar("ownerfunction21");
var ownerfunction22 = player.GetVar("ownerfunction22");
var ownerfunction23 = player.GetVar("ownerfunction23");
var ownerfunction24 = player.GetVar("ownerfunction24");
var ownerfunction25 = player.GetVar("ownerfunction25");

var ownerfunction = [ownerfunction1, ownerfunction2, ownerfunction3, ownerfunction4, ownerfunction5, ownerfunction6, ownerfunction7, ownerfunction8, ownerfunction9, ownerfunction10, ownerfunction11, ownerfunction12, ownerfunction13, ownerfunction14, ownerfunction15, ownerfunction16, ownerfunction17, ownerfunction18, ownerfunction19, ownerfunction20, ownerfunction21, ownerfunction22, ownerfunction23, ownerfunction24, ownerfunction25];


var ev_count = 0;
var p_count = 0;
var dx_count = 0;
var pc_count = 0;
var ke_count = 0;

var j = 0;


var d_ev_sq = ["", "", "", ""];
var d_ev_what = ["", "", "", ""];
var d_ev_how = ["", "", "", ""];
var d_ev_priority = ["", "", "", ""];
var d_ev_owner = ["", "", "", ""];
var d_ev_ownerf = ["", "", "", ""];


for (var a = 0; a < 4; a++) {
    if (ev[a] == 1) {
        d_ev_sq[ev_count] = sq[j];
        d_ev_what[ev_count] = what[j];
        d_ev_how[ev_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_ev_priority[ev_count] = priority_string[j];
        d_ev_owner[ev_count] = ownername[j];
        d_ev_ownerf[ev_count] = ownerfunction[j];
        
        ev_count++;
        j++;
    }
}




var d_p_sq = ["", "", "", "", "", ""];
var d_p_what = ["", "", "", "", "", ""];
var d_p_how = ["", "", "", "", "", ""];
var d_p_priority = ["", "", "", "", "", ""];
var d_p_owner = ["", "", "", "", "", ""];
var d_p_ownerf = ["", "", "", "", "", ""];

for (var b = 0; b < 6; b++) {
    if (p[b] == 1) {
        d_p_sq[p_count] = sq[j];
        d_p_what[p_count] = what[j];
        d_p_how[p_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_p_priority[p_count] = priority_string[j];
        d_p_owner[p_count] = ownername[j];
        d_p_ownerf[p_count] = ownerfunction[j];
        
        p_count++;
        j++;
    }
}



var d_dx_sq = ["", "", ""];
var d_dx_what = ["", "", ""];
var d_dx_how = ["", "", ""];
var d_dx_priority = ["", "", ""];
var d_dx_owner = ["", "", ""];
var d_dx_ownerf = ["", "", ""];

for (var c = 0; c < 3; c++) {
    if (dx[c] == 1) {
        d_dx_sq[dx_count] = sq[j];
        d_dx_what[dx_count] = what[j];
        d_dx_how[dx_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_dx_priority[dx_count] = priority_string[j];
        d_dx_owner[dx_count] = ownername[j];
        d_dx_ownerf[dx_count] = ownerfunction[j];
        
        dx_count++;
        j++;
    }
}



var d_pc_sq = ["", "", "", "", "", ""];
var d_pc_what = ["", "", "", "", "", ""];
var d_pc_how = ["", "", "", "", "", ""];
var d_pc_priority = ["", "", "", "", "", ""];
var d_pc_owner = ["", "", "", "", "", ""];
var d_pc_ownerf = ["", "", "", "", "", ""];

for (var d = 0; d < 6; d++) {
    if (pc[d] == 1) {
        d_pc_sq[pc_count] = sq[j];
        d_pc_what[pc_count] = what[j];
        d_pc_how[pc_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_pc_priority[pc_count] = priority_string[j];
        d_pc_owner[pc_count] = ownername[j];
        d_pc_ownerf[pc_count] = ownerfunction[j];
        
        pc_count++;
        j++;
    }
}



var d_ke_sq = ["", "", "", "", "", ""];
var d_ke_what = ["", "", "", "", "", ""];
var d_ke_how = ["", "", "", "", "", ""];
var d_ke_priority = ["", "", "", "", "", ""];
var d_ke_owner = ["", "", "", "", "", ""];
var d_ke_ownerf = ["", "", "", "", "", ""];

for (var e = 0; e < 6; e++) {
    if (ke[e] == 1) {
        d_ke_sq[ke_count] = sq[j];
        d_ke_what[ke_count] = what[j];
        d_ke_how[ke_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_ke_priority[ke_count] = priority_string[j];
        d_ke_owner[ke_count] = ownername[j];
        d_ke_ownerf[ke_count] = ownerfunction[j];
        
        
        ke_count++;
        j++;
    }
}





// ...


printDocument.innerHTML = `


<html>
    <head>
        <title>${title}</title>
        
        
<style type="text/css" media="print">


 
    * {
        -webkit-print-color-adjust: exact !important; /*Chrome, Safari */
        color-adjust: exact !important;  /*Firefox*/
    }



body {
      font-family: 'Helvetica Neue Light', sans-serif;
    }



            h1 {
                color: #3498DB;
                font-size: 12px;
            }

            h2 {
                color: #2ECC71;
                font-size: 12px;
            }

        .grey-rounded-rectangle {
        background-color: #EBEFEE;
        padding: 10px; /* Add padding to give space for text */
        margin-top: 10px;
        margin-bottom: 10px;
        
        }



        /* Style for the text inside the grey rounded rectangle */
        .rectangle-text-inside {
        color: #000000; /* Text color */
        font-size: 12px; /* Adjust font size as needed */
        }
            

        .bold-text{
            font-weight: bold;
        }


            .profile_rectangle-container {
                margin-top: 20px;
                width: 100%;
                font-size: 12px;
            }

            .profile_rectangle {
                background-color: #233A9F;            
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
            }

            .intro_rectangle {
                background-color: #233A9F;            
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                page-break-before: always;
            }

            .profile_table {                
                width: 100%;
                border-collapse: collapse;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }


            .profile_table td {
                border: 1px solid #ECF0F1;
                padding: 5px;
                text-align: left;
                font-size: 12px;
                height: 30px;
            }

            .profile_table tr:nth-child(even) {
                background-color: #EBEFEE;
                font-size: 12px;
            }

            .profile_table tr:nth-child(odd) {
                background-color: #FFFFFF;
                font-size: 12px;
            }



            .other_table {                
                width: 100%;
                border-collapse: collapse;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }


            .other_table td {
                border: 1px solid #ECF0F1;
                padding: 5px;
                text-align: left;
                font-size: 12px;
                min-height:100px ;
            }

            .other_table tr:nth-child(even) {
                background-color: #EBEFEE;
                font-size: 12px;
                min-height:100px ;
            }

            .other_table tr:nth-child(odd) {
                background-color: #FFFFFF;
                font-size: 12px;
                min-height:100px ;
            }

            table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 5px;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }

            th, td {
                border: 1px solid #000000;
                padding: 5px;
                text-align: left;
                font-size: 12px;
            }

            th {
                background-color: #F0AB00;
                color: #FFFFFF;
                font-size: 12px;
                
                
            }

            tr {
                background-color: #FFFFFF;                
                font-size: 12px;
            }
            
            
            th:nth-child(1),
            td:nth-child(1) {
                width: 20%; /* Adjust the width as needed */
            }

            th:nth-child(2),
            td:nth-child(2) {
                width: 22%; /* Adjust the width as needed */
            }

            th:nth-child(3),
            td:nth-child(3) {
                width: 38%; /* Adjust the width as needed */
            }

            th:nth-child(4),
            td:nth-child(4) {
                width: 12%; /* Adjust the width as needed */
            }

            th:nth-child(5),
            td:nth-child(5) {
                width: 8%; /* Adjust the width as needed */
            }
            

            .header {
                display: flex;
                align-items: center;
                justify-content: center;
                margin-top: 0;
                background-color: #233A9F;
                text-align: center;
                margin-bottom: 20px;
                height: 30px;
                position: relative;                
                /* Add more styles as needed, e.g., padding, font color */
            }

            .header-h4{
                color: white;
                font-family: 'Lexia Light', sans-serif;
            }

            .pdf-icon-container {
                position: absolute;
                top: 50%;
                left: 10px;
                transform: translateY(-50%);
            }

            .pdf-icon {
                color: #FFFFFF;
                font-size: 20px;
                /* Add any additional styles for the PDF icon */
            }

            .rectangle-container {
                margin-top: 20px;
                width: 25%;
                margin-bottom: 10px;
                font-size: 12px;
            }

            .rectangle {
                background-color: #F0AB00;            
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                page-break-before: always;
            }

            .rectangle-text {
                color: white;
                font-
                size: 12px;
            }

            .first-table {
                margin-top: 5px;
                width: 100%;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }

            .first-table th {
                background-color: #F0AB00;
                color: #FFFFFF;
                font-size: 12px;
                
            }

            .first-table tr {
                background-color: #FFFFFF;
                font-size: 12px;
            }


            .first-table td {
                padding: 5px;
                text-align: left;
                font-size: 12px;
            }


            .second-rectangle {
                background-color: #233A9F;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                margin-top: 30px;
                page-break-before: always;
            }

            

            /* Styles for the second table */
            .second-table {
                margin-top: 5px;
                width: 100%;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }

            .second-table th {
                background-color: #233A9F;
                color: #FFFFFF;
                font-size: 12px;
            }

            .second-table tr {
                background-color: #FFFFFF;
                font-size: 12px;
            }


            .second-table td {
                padding: 5px;
                text-align: left;
                font-size: 12px;
            }



            .third-rectangle {
                background-color: #003865;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                margin-top: 30px;
                page-break-before: always;
            }



            .third-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
            }            


            .third-table th {
            background-color: #003865;
            color: #FFFFFF;
            font-size: 12px;
        }

        .third-table tr {
            background-color: #FFFFFF;
            font-size: 12px;
        }

        .third-table td {
            padding: 5px;
            text-align: left;
            font-size: 12px;
        }




        .fourth-rectangle {
                background-color: #20E8DC;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                margin-top: 30px;
                page-break-before: always;
            }

        /* Fourth Table Styles */
        .fourth-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
        }

        .fourth-table th {
            background-color: #20E8DC;
            color: #FFFFFF;
            font-size: 12px;
        }

        .fourth-table tr {
            background-color: #FFFFFF;
            font-size: 12px;
        }

        .fourth-table td {
            padding: 5px;
            text-align: left;
            font-size: 12px;


        }


        .fifth-rectangle {
                background-color: #122163;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                margin-top: 30px;
                page-break-before: always;
            }
        
        
        /* Fifth Table Styles */
        .fifth-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
        }

        .fifth-table th {
            background-color: #122163;
            color: #FFFFFF;
            font-size: 12px;
        }

        .fifth-table tr {
            background-color: #FFFFFF;
            font-size: 12px;
        }

        .fifth-table td {
            padding: 5px;
            text-align: left;
            font-size: 12px;


        }

            .transparent-block {
            width: 100%;
            height: 25px;
            background-color: transparent; /* Semi-transparent red */

            }

            .container {
      width: 95%;
      margin: 0 auto; /* Center the container horizontally */
      display: flex;
      align-items: center;
      justify-content: center; /* Center the content horizontally */
    }
    .arrow-rectangle {
      position: relative;
      width: 500px;
      height: 30px;
      background-color: #9AB4F7;
      border-radius: 10px;
      margin-right: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #FFFFFF;
      font-size: 12px;
    }

    
    
     
    .arrow-rectangle:nth-child(1) {
    background-color: #98B2FA;
    }
    .arrow-rectangle:nth-child(3){
    background-color: #98B2FA;
    }
    .arrow-rectangle:nth-child(5){
        background-color: #233A9F; /* Set the background color for the 3rd rectangle */
    border: 2px dashed #FFFFFF; /* Add a dashed white border for a unique look */
    box-shadow: 0 0 10px rgba(255, 255, 255, 0.8); /* Add a subtle shadow effect */
}
    .arrow-rectangle:nth-child(7){
    background-color: #20E8DC;
    }
    .arrow-rectangle:nth-child(9){
    background-color: #122163;
    }


    .arrow {
      width: 40px;
      height: 20px;
      background-color: #98B2FA;
      margin-right: 20px;
      clip-path: polygon(0 0, 100% 0, 50% 100%);
      top: 50%;
      left: calc(100% + 5px);
      transform: rotate(270deg);
    }



    ol {
      list-style-type: decimal; /* Set numeric bullet points */
      font-size: 12px;
    }

    li {
      margin-bottom: 10px; /* Adjust spacing between points if needed */
      
    }


    .text-below {
      text-align: center;
      font-size: 12px;
      margin-top: 10px; /* Adjust the margin for spacing */
    }

    .comment-box-1{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }
    .comment-box-2{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }
    .comment-box-3{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }
    .comment-box-4{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }
    .comment-box-5{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }

    .subhead{
        margin-top: 5px;
        font-size: 12px;
        font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
        color: #233A9F;
        text-decoration: underline;
        font-weight: bold;
    }


    .resource_centre {
    background-color: #233A9F;
    height: 30px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: bold;
    color: white;
    margin-top: 30px;
    width: 25vw;
    }

    .plan-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
            border-collapse: collapse;
        }

        .plan-table th, .plan-table td {
            padding: 5px;
            text-align: left;
            font-size: 12px;
            width: 20%;
        }

        .plan-table th:nth-child(1) {
            background-color: #233A9F; /* Blue color for the first header cell */
            color: #FFFFFF;

        }

        .plan-table th:nth-child(2) {
            background-color: #3C58B7; /* Red color for the second header cell */
            color: #FFFFFF;

        }

        .plan-table th:nth-child(3) {
            background-color: #6680CA; /* Green color for the third header cell */
            color: #FFFFFF;
            border: 2px solid #3D5FF4;

        }

        .plan-table th:nth-child(4) {
            background-color: #97AADB; /* Orange color for the fourth header cell */
            color: #FFFFFF;

        }

        .plan-table th:nth-child(5) {
            background-color: #D7D1E5; /* Orange color for the fourth header cell */
            color: #FFFFFF;

        }

        .plan-table tr {
            background-color: #FFFFFF; /* Light yellow background for table rows */
            color: #000000;
        }

        .plan-table td{
            vertical-align: top;
        }

        .plan-table td:nth-child(3) {
            border: 2px solid #3D5FF4; /* Red border to highlight the third column cells */
        }

        .downward-triangle-container {
            display: flex;
            justify-content: center;
            margin-bottom: 10px;
        }
        .downward-triangle {
            width: 0;
            height: 0;
            border-left: 10px solid transparent;
            border-right: 10px solid transparent;
            border-top: 15px solid #3D5FF4; /* Set the color of the triangle */
        }

        .point-text-container{
            display: flex;
            justify-content: center;
            margin-bottom: 5px;
        }

        .point-text{
            text-align: centre;
            font-size: 12px;
        }

        .grey-dot{
            color : #EBEFEE
        }



        .table tbody tr,
.second-table tbody tr,
.third-table tbody tr,
.fourth-table tbody tr,
.fifth-table tbody tr {
    page-break-inside: avoid;
}



    .pillar-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
            border-collapse: collapse;
        }

        .pillar-table th, .pillar-table td {
            padding: 5px;
            text-align: center;
            font-size: 12px;
            width: 20%;
        }

        .pillar-table th:nth-child(1) {
            background-color: #F0AB00; /* Blue color for the first header cell */
            color: #FFFFFF;

        }

        .pillar-table th:nth-child(2) {
            background-color: #233A9F; /* Red color for the second header cell */
            color: #FFFFFF;

        }

        .pillar-table th:nth-child(3) {
            background-color: #003865; /* Green color for the third header cell */
            color: #FFFFFF;


        }

        .pillar-table th:nth-child(4) {
            background-color: #20E8DC; /* Orange color for the fourth header cell */
            color: #FFFFFF;

        }

        .pillar-table th:nth-child(5) {
            background-color: #122163; /* Orange color for the fourth header cell */
            color: #FFFFFF;

        }

        .pillar-table tr {
            background-color: #FFFFFF; /* Light yellow background for table rows */
            color: #000000;
        }

        .pillar-table td{
            vertical-align: top;
            text-align: left;
        }

        .hyperlink{
            font-size: 12px;
        }

        .resource {
  border-collapse: collapse; /* This removes the default cell spacing */
  width: 100%; /* Adjust the width as needed */
}

.resource td {
  border: none; /* Remove cell borders */
  padding: 10px; /* Add padding for cell content */
  background-color: white; /* Set white fill color */
}

.note {
        color: #000000; /* Text color */
        font-size: 12px; /* Adjust font size as needed */
        text-align: center;
        }

        


    
       </style>
        


        
    </head>


        <div class="profile_rectangle-container">
            <div class="profile_rectangle">
            <div class="rectangle-text">IBT profile
            </div>
            </div>
            </div>

        <table class="profile_table">

            <tr>
                <td>Date: ${date}</td>
                <td>Tool owner: ${tool_owner_name}</td>
            </tr>
            <tr>
                <td>IBT Name: ${ibt}</td>
                <td>Tumor area: ${tumor_area}</td>
                
            </tr>
            <tr>
                <td>Brand(s): ${brands}</td>
                <td>Study/indication: ${indication}</td>
            </tr>
            </table>

            <table class = profile_table>
                <tr>
                <td class = subhead>Contributors:</td>
            </tr>
            <tr>
                <td>IBT lead: ${ibt_lead}</td>
                <td>IBT co-lead: ${ibt_colead}</td>
            </tr></table>
            
            <table class = profile_table>
            <tr>
                <td class = subhead>Other global contributors (including project manager):</td>
            </tr>
            <tr>
                <td>Name </td>
                <td>Function </td>
            </tr>
                        <tr>
                            <td>${other_contri_names[0]}</td>
                            <td>${other_contri_functions[0]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[1]}</td>
                            <td>${other_contri_functions[1]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[2]}</td>
                            <td>${other_contri_functions[2]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[3]}</td>
                            <td>${other_contri_functions[3]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[4]}</td>
                            <td>${other_contri_functions[4]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[5]}</td>
                            <td>${other_contri_functions[5]}</td>
                        </tr>
            
        </table>
        
        <table class = other_table>
            <tr><td class = subhead>Other regional / market contributors:</td>
            </tr>
            <tr>
                <td>${other_name}<br><p class = "grey-dot">.</p><br><p class = "grey-dot">.</p></td>
            </tr></table>

            <div class="profile_rectangle-container">
                <div class="profile_rectangle">
                <div class="rectangle-text"> Resource Centre
                </div>
                </div>
                </div>
          <ol>
              <li>
                  <a href="https://example.com/resource-centre">Market Shaping SharePoint Site</a>
              </li>
              <li>
                  <a href="https://example.com/reference-document">Market Shaping Plan Development & Governance</a>
              </li>
              <li>
                  <a href="https://example.com/reference-document">IEP (Integrated Evidence Plan) Playbook</a>
              </li>
              <li>
                  <a href="https://example.com/reference-document">Diagnostics Playbook</a>
              </li>
              <li>
                <a href="https://example.com/reference-document">Payer Playbook</a>
            </li>
          </ol>




          <div class="profile_rectangle-container">
            <div class="intro_rectangle">
            <div class="rectangle-text">Market shaping pillars
            </div>
            </div>
            </div>

            <div class ="grey-rounded-rectangle">
            <div class = "text-box">
                <div class="rectangle-text-inside">The tool assesses market shaping needs across 5 key pillars<br><div class = "grey-dot">.</div>


                    <table class = "pillar-table">
                        <th>Evidence <br>Generation</th>
                        <th>Payer Planning <br>& Evidence</th>
                        <th>Diagnostics</th>
                        <th>Patient Care Pathway</th>
                        <th>KEE, Advocacy, & Policy</th>
            
                        <tr>
                            <td>
                                Assesses the <b>additional evidence to be generated</b> for a new indication 
                            </td>
                            <td>
                                Tasks needed to <b>enable greater acceptance and subsequent reimbursement</b> by access stakeholders 
                            </td>
                            <td>
                                Identifies the <b>diagnostic requirements (landscape, testing, etc.) to be fulfilled</b> for the indication   
                            </td>
                            <td>
                                Maps the <b>patient's journey within the tumor setting</b> to find gaps, opportunities and market variability
                            </td>
                            <td>
                                Identifies the <b>key global stakeholders</b> and activities needed to educate on unmet needs and improve patient care  
                            </td>
                        </tr>
                      </table>
                    
            </div>
        </div>
         </div>       

            




            <div class="profile_rectangle-container">
                <div class="profile_rectangle">
                <div class="rectangle-text">Introduction
                </div>
                </div>
                </div>

                    

        <div class="grey-rounded-rectangle">
            
            <div class = "text-box">
                <div class="rectangle-text-inside"><strong>This report provides an overview of the identified strategic objectives and tasks based on your inputs in the tool. It's now time to prioritise your market shaping activities. </strong>
               <br>
               <br>
               Use the following tool output to inform your team's market shaping strategy based on your indication, study, brand. 

            
        </div>
        </div>
        <div class = "transparent-block"></div>   


        <div class ="point-text-container">
         <div class = "point-text">You are here
         </div>   
        </div>
        
        <div class = "downward-triangle-container">
            <div class = "downward-triangle">
            </div>
        </div>
        <table class="plan-table">
            <thead>
                <tr>
                    <th>Identification</th>
                    <th>Development</th>
                    <th>Approval</th>
                    <th>Execution/check-ins</th>
                    <!-- Add more header cells as needed -->
                </tr>
            </thead>
            <tbody>
                <!-- Add table rows and data cells as needed -->
                <tr>
                    <td>OBU LT will utilize <b>Market Shaping Screener</b> to:<br><br>Identify <b>indications requiring long lead time</b> market shaping activities post- Ph3ID DRC, prior to/in coordination with FRC<br><br>Identify <b>“at-risk” indications</b> to review annually</td>
                    <td>IBTs will use <b>Market Shaping Planning Tool</b> to identify and prioritize strategic objectives and activities<br><br>Create <b>Market Shaping Plan</b> to include:<br>
                        <li>Activities </li>
                        <li>Milestones</li>
                        <li>KPIs</li>
                        <li>Global & Local investment</li>                     
                        
                        </td>
                    <td>IBTs to <b>present Market Shaping Plan</b> and risk/mitigation to subset of OBU LT <br><br> <b>Obtain Market Shaping Plan approval:</b> <br> <li>OBU market shaping investment (Activity and FTE) to address gaps</li> <li>Market shaping strategic imperatives and KPI's</li></td>
                    <td>Communicate <b>progress on Market Shaping Plan/contract,</b> including risks <br> Discuss treatment landscape <b>status</b> of previously identified <b>“at-risk” indications</b> </td>
                    <!-- Add more data cells as needed -->
                </tr>
                <!-- Add more table rows as needed -->
            </tbody>
        </table>


          <div class = "transparent-block"></div>  

          <ol>

            <li>IBT Lead and Co-Lead should review the identified objectives and determine which are most relevant to pursue for shaping your market. These are based on your “yes” responses across all sub-question prompts.</li>

            <li>Ideate specific market shaping initiatives to fill resource gaps, tailored to your unique market challenges and opportunities. Refer to the playbooks for sparks - but innovation is encouraged!

                <br>
                <br>

                For additional details or inspiration, refer to the resource section to reference appropriate playbook resources and  best practice industry examples
            </li>

            <li>Evaluate existing resources against strategic objectives to identify gaps requiring supplemental activities within your integrated plan. Assign an IBT team member drive action for each strategic objective.</li>

          </ol>     



          <div class = "transparent-block"></div>
          <div class = "transparent-block"></div>

          

        </div>





       
        ${j > 0 ? `        
            <div class="rectangle-container">
                <div class="rectangle">
                    <div class="rectangle-text">Evidence Generation</div>
                </div>
            </div>
            
            <table class="first-table">
                <thead>
                    <tr>
                        <th>Market Shaping Need</th>
                        <th>Strategic Objective</th>
                        <th>Market Shaping Activity</th>
                        <th>Assign owner</th>
                        <th>Priority</th>
                    </tr>
                </thead>
                <tbody>
                    ${(() => {
                        let tableRows = '';
                        for (let index = 0; index < ev_count; index++) {
                            tableRows += `
                                <tr>
                                    <td>${d_ev_sq[index]}</td>
                                    <td>${d_ev_what[index]}</td>
                                    <td>${d_ev_how[index]}</td>
                                    <td>Name: ${d_ev_owner[index]} <br> Function: ${d_ev_ownerf[index]}</td>
                                    <td>${d_ev_priority[index]}</td>
                                </tr>
                            `;
                        }
                        return tableRows;
                    })()}
                </tbody>
            </table>
            
            ${ev_count === 0 ? `
                <div class="transparent-block"></div>
                <div class="note"><b>No market shaping needs have been selected for this pillar</b></div>
            ` : `
                <div class="transparent-block"></div>
                <div class="hyperlink">
                    Portfolio sample. Nuvora is a fictional company; content adapted for demonstration. 
                    <a href="https://example.com/reference-document">
                    See IEP Playbook
                    </a> 
                    for guidance and templates on: 1) identifying evidence objectives, 2) assessing evidence supply & demand, 3) prioritizing evidence gaps, 4) creating evidence plan, 5) generating & monitoring evidence; All individual activities/tactics are subject to appropriate review and approval prior to implementation.
                </div>
            `}
            
            <div class="transparent-block"></div>
            <div class="comment-box-1">Notes: ${notes_ev}</div>
        ` : ''}
        





${j > 0 ? `

    <div class="rectangle-container">
        <div class="second-rectangle">
            <div class="rectangle-text">Payer Planning & Evidence</div>
        </div>
    </div>

    <table class="second-table">
        <thead>
            <tr>
                <th>Market Shaping Need</th>
                <th>Strategic Objective</th>
                <th>Market Shaping Activity</th>
                <th>Assign owner</th>
                <th>Priority</th>
            </tr>
        </thead>
        <tbody>
            ${(() => {
                let tableRows = '';
                for (let index = 0; index < p_count; index++) {
                    tableRows += `
                        <tr>
                            <td>${d_p_sq[index]}</td>
                            <td>${d_p_what[index]}</td>
                            <td>${d_p_how[index]}</td>
                            <td>Name: ${d_p_owner[index]} <br> Function: ${d_p_ownerf[index]}</td>
                            <td>${d_p_priority[index]}</td>
                        </tr>
                    `;
                }
                return tableRows;
            })()}
        </tbody>
    </table>

    ${p_count === 0 ? `
        <div class="transparent-block"></div>
        <div class="note"><b>No market shaping needs have been selected for this pillar</b></div>
    ` : `
    
    <div class="transparent-block"></div>

    <div class="hyperlink">Portfolio sample. Nuvora is a fictional company; content adapted for demonstration. <a href="https://example.com/reference-document">See IEP Playbook</a> for guidance and templates on: 1) identifying evidence objectives, 2) assessing evidence supply & demand, 3) prioritizing evidence gaps, 4) creating evidence plan, 5) generating & monitoring evidence; <a href="https://example.com/reference-document">See Dx Playbook</a> for detailed guidance on 5A framework: 1) Dx Needs Assessment, 2) Awareness & Adoption, 3) Market Access, 4) Availability, 5) Accuracy; <u>See Payer Playbook</u> for detailed guidance on each Strategic Objective</div>

    <br>

    <div class="rectangle-text-inside">Notes: In this context, 'we' refers to the IBT; All individual activities/tactics are subject to appropriate review and approval prior to implementation.</div>
    `}

    <div class="transparent-block"></div>

    <div class="comment-box-2">Notes: ${notes_p}</div>

` : ''}






    
    
    
    
    ${j > 0 ? `

        <div class="rectangle-container">
            <div class="third-rectangle">
                <div class="rectangle-text">Diagnostics</div>
            </div>
        </div>
    
        <table class="third-table">
            <thead>
                <tr>
                    <th>Market Shaping Need</th>
                    <th>Strategic Objective</th>
                    <th>Market Shaping Activity</th>
                    <th>Assign owner</th>
                    <th>Priority</th>
                </tr>
            </thead>
            <tbody>
                ${(() => {
                    let tableRows = '';
                    for (let index = 0; index < dx_count; index++) {
                        tableRows += `
                            <tr>
                                <td>${d_dx_sq[index]}</td>
                                <td>${d_dx_what[index]}</td>
                                <td>${d_dx_how[index]}</td>
                                <td>Name: ${d_dx_owner[index]} <br> Function: ${d_dx_ownerf[index]}</td>
                                <td>${d_dx_priority[index]}</td>
                            </tr>
                        `;
                    }
                    return tableRows;
                })()}
            </tbody>
        </table>
    
        ${dx_count === 0 ? `
            <div class="transparent-block"></div>
            <div class="note"><b>No market shaping needs have been selected for this pillar</b></div>
        ` : `
            <div class="transparent-block"></div>
            
    
            <div class="hyperlink">Biomarker: any patient selection marker, e.g., genetic alterations or histological subtypes.
                <br>
                <br>
                Portfolio sample. Nuvora is a fictional company; content adapted for demonstration. <a href="https://example.com/reference-document">See IEP Playbook</a> for guidance and templates on: 1) identifying evidence objectives, 2) assessing evidence supply & demand, 3) prioritizing evidence gaps, 4) creating evidence plan, 5) generating & monitoring evidence; <a href="https://example.com/reference-document">See Dx Playbook</a> for detailed guidance on 5A framework: 1) Dx Needs Assessment, 2) Awareness & Adoption, 3) Market Access, 4) Availability, 5) Accuracy;</div>
    
            <br>
    
            <div class="rectangle-text-inside">Notes: In this context, 'we' refers to the IBT; All individual activities/tactics are subject to appropriate review and approval prior to implementation.</div>
        `}
    
        <div class="transparent-block"></div>
    
        <div class="comment-box-3">Notes: ${notes_dx}</div>
    
    ` : ''}
    
    
    
    
        ${j > 0 ? `

            <div class="rectangle-container">
                <div class="fourth-rectangle">
                    <div class="rectangle-text">Patient Care Pathway</div>
                </div>
            </div>
        
            <table class="fourth-table">
                <thead>
                    <tr>
                        <th>Market Shaping Need</th>
                        <th>Strategic Objective</th>
                        <th>Market Shaping Activity</th>
                        <th>Assign owner</th>
                        <th>Priority</th>
                    </tr>
                </thead>
                <tbody>
                    ${(() => {
                        let tableRows = '';
                        for (let index = 0; index < pc_count; index++) {
                            tableRows += `
                                <tr>
                                    <td>${d_pc_sq[index]}</td>
                                    <td>${d_pc_what[index]}</td>
                                    <td>${d_pc_how[index]}</td>
                                    <td>Name: ${d_pc_owner[index]} <br> Function: ${d_pc_ownerf[index]}</td>
                                    <td>${d_pc_priority[index]}</td>
                                </tr>
                            `;
                        }
                        return tableRows;
                    })()}
                </tbody>
            </table>
        
            ${pc_count === 0 ? `
                <div class="transparent-block"></div>
                <div class="note"><b>No market shaping needs have been selected for this pillar</b></div>
            ` : `
                <div class="transparent-block"></div>
                <div class="hyperlink">Portfolio sample. Nuvora is a fictional company; content adapted for demonstration. <a href="https://example.com/reference-document">See IEP Playbook</a> for guidance and templates on: 1) identifying evidence objectives, 2) assessing evidence supply & demand, 3) prioritizing evidence gaps, 4) creating evidence plan, 5) generating & monitoring evidence;</div>
                
                <br>
        
                <div class="rectangle-text-inside">Notes: In this context, 'we' refers to the IBT; All individual activities/tactics are subject to appropriate review and approval prior to implementation.</div>
            `}
        
            <div class="transparent-block"></div>
            <div class="comment-box-4">Notes: ${notes_pc}</div>
        
        ` : ''}
        




        ${j > 0 ? `

            <div class="rectangle-container">
                <div class="fifth-rectangle">
                    <div class="rectangle-text">KEE, Advocacy, & Policy</div>
                </div>
            </div>
        
            <table class="fifth-table">
                <thead>
                    <tr>
                        <th>Market Shaping Need</th>
                        <th>Strategic Objective</th>
                        <th>Market Shaping Activity</th>
                        <th>Assign owner</th>
                        <th>Priority</th>
                    </tr>
                </thead>
                <tbody>
                    ${(() => {
                        let tableRows = '';
                        for (let index = 0; index < ke_count; index++) {
                            tableRows += `
                                <tr>
                                    <td>${d_ke_sq[index]}</td>
                                    <td>${d_ke_what[index]}</td>
                                    <td>${d_ke_how[index]}</td>
                                    <td>Name: ${d_ke_owner[index]} <br> Function: ${d_ke_ownerf[index]}</td>
                                    <td>${d_ke_priority[index]}</td>
                                </tr>
                            `;
                        }
                        return tableRows;
                    })()}
                </tbody>
            </table>
        
            ${ke_count === 0 ? `
        
                <div class="transparent-block"></div>
                <div class="note"><b>No market shaping needs have been selected for this pillar</b></div>
            ` : `
            
                <div class="transparent-block"></div>
        
        
                <div class="hyperlink">Note: Policy: guidance, recommendations or regulation from government or private health bodies.
                    <br>
                    <br>
                    Portfolio sample. Nuvora is a fictional company; content adapted for demonstration. 
                    <a href="https://example.com/reference-document">See IEP Playbook</a> 
                    for guidance and templates on: 1) identifying evidence objectives, 2) assessing evidence supply & demand, 3) prioritizing evidence gaps, 4) creating evidence plan, 5) generating & monitoring evidence.
                </div>
            
                <br>
            
                <div class="rectangle-text-inside">Notes: In this context, 'we' refers to the IBT; All individual activities/tactics are subject to appropriate review and approval prior to implementation.</div>
            `}
        
            <div class="transparent-block"></div>
            
            <div class="comment-box-5">Notes: ${notes_ke}</div>
        
            <div class="transparent-block"></div>
        
        ` : ''}
        






    </body>
</html>
`;



// ...



var printWindow = window.open('', '_blank');
printWindow.document.write(printDocument.innerHTML);

// Listen for the afterprint event
printWindow.onafterprint = function () {
    // Close the window after printing is complete
    printWindow.close();
};

// Use setTimeout to give the browser time to process the document
setTimeout(function () {
    // Print the content
    printWindow.print();
}, 00);

}

window.Script2 = function()
{
  var player = GetPlayer();
var email="feedback@nuvora.example";
var subject="Feedback: Market Shaping Planning Tool";
var body_start="";
var mailto_link='mailto:'+email+'?subject='+subject+'&body='+escape(body_start);
win=window.open(mailto_link,'emailWin');
}

window.Script3 = function()
{
  var player = GetPlayer();
var email="feedback@nuvora.example";
var subject="Feedback: Market Shaping Planning Tool";
var body_start="";
var mailto_link='mailto:'+email+'?subject='+subject+'&body='+escape(body_start);
win=window.open(mailto_link,'emailWin');
}

window.Script4 = function()
{
  var player = GetPlayer();
var email="feedback@nuvora.example";
var subject="Feedback: Market Shaping Planning Tool";
var body_start="";
var mailto_link='mailto:'+email+'?subject='+subject+'&body='+escape(body_start);
win=window.open(mailto_link,'emailWin');
}

window.Script5 = function()
{
  var player = GetPlayer();
var email="feedback@nuvora.example";
var subject="Feedback: Market Shaping Planning Tool";
var body_start="";
var mailto_link='mailto:'+email+'?subject='+subject+'&body='+escape(body_start);
win=window.open(mailto_link,'emailWin');
}

window.Script6 = function()
{
  var player = GetPlayer();
var email="feedback@nuvora.example";
var subject="Feedback: Market Shaping Planning Tool";
var body_start="";
var mailto_link='mailto:'+email+'?subject='+subject+'&body='+escape(body_start);
win=window.open(mailto_link,'emailWin');
}

window.Script7 = function()
{
  var player = GetPlayer();
var email="feedback@nuvora.example";
var subject="Feedback: Market Shaping Planning Tool";
var body_start="";
var mailto_link='mailto:'+email+'?subject='+subject+'&body='+escape(body_start);
win=window.open(mailto_link,'emailWin');
}

window.Script8 = function()
{
  var player = GetPlayer();
var email="feedback@nuvora.example";
var subject="Feedback: Market Shaping Planning Tool";
var body_start="";
var mailto_link='mailto:'+email+'?subject='+subject+'&body='+escape(body_start);
win=window.open(mailto_link,'emailWin');
}

window.Script9 = function()
{
  var player = GetPlayer();
var email="feedback@nuvora.example";
var subject="Feedback: Market Shaping Planning Tool";
var body_start="";
var mailto_link='mailto:'+email+'?subject='+subject+'&body='+escape(body_start);
win=window.open(mailto_link,'emailWin');
}

window.Script10 = function()
{
  var player = GetPlayer();
var text = player.GetVar("TextEntry");

// Create a new document
var printDocument = document.createElement('div');

var currentDate = new Date();
var formattedDate = currentDate.getFullYear() + '-' + (currentDate.getMonth() + 1) + '-' + currentDate.getDate();


var notes_ev = player.GetVar("notes_ev");
var notes_p = player.GetVar("notes_p");
var notes_dx = player.GetVar("notes_dx");
var notes_pc = player.GetVar("notes_pc");
var notes_ke = player.GetVar("notes_ke");


var ibt = player.GetVar("ibt");
var ibt_lead = player.GetVar("ibt_lead");
var ibt_colead = player.GetVar("ibt_colead");
var tumor_area = player.GetVar("tumor_area");
var indication = player.GetVar("indication");
var brands = player.GetVar("brands");
var date = player.GetVar("date");
var tool_owner_name = player.GetVar("tool_owner_name");
var other_name = player.GetVar("other_name");

var title = "MarketShapingPlan_" + ibt + "_" + indication + "_" + date + "_.pdf";
document.title = title;

var Other_contributor_name1 = player.GetVar("Other_contributor_name1");
var Other_contributor_name2 = player.GetVar("Other_contributor_name2");
var Other_contributor_name3 = player.GetVar("Other_contributor_name3");
var Other_contributor_name4 = player.GetVar("Other_contributor_name4");
var Other_contributor_name5 = player.GetVar("Other_contributor_name5");
var Other_contributor_name6 = player.GetVar("Other_contributor_name6");

var other_contributor_function1 = player.GetVar("other_contributor_function1");
var other_contributor_function2 = player.GetVar("other_contributor_function2");
var other_contributor_function3 = player.GetVar("other_contributor_function3");
var other_contributor_function4 = player.GetVar("other_contributor_function4");
var other_contributor_function5 = player.GetVar("other_contributor_function5");
var other_contributor_function6 = player.GetVar("other_contributor_function6");

var other_contri_names = [
    Other_contributor_name1,
    Other_contributor_name2,
    Other_contributor_name3,
    Other_contributor_name4,
    Other_contributor_name5,
    Other_contributor_name6
];

var other_contri_functions = [
    other_contributor_function1,
    other_contributor_function2,
    other_contributor_function3,
    other_contributor_function4,
    other_contributor_function5,
    other_contributor_function6
];

var other_contri_count = 0;

for (var f = 0; f < 6; f++) {
    if (other_contri_names[f] !== "" || other_contri_functions[f] !== "") {
        other_contri_count++;
    }
}

// Now, other_contri_count contains the count of non-empty contributor names and functions.



var ev_1 = player.GetVar("ev_1");
var ev_2 = player.GetVar("ev_2");
var ev_3 = player.GetVar("ev_3");
var ev_4 = player.GetVar("ev_4");

var p_1 = player.GetVar("p_1");
var p_2 = player.GetVar("p_2");
var p_3 = player.GetVar("p_3");
var p_4 = player.GetVar("p_4");
var p_5 = player.GetVar("p_5");
var p_6 = player.GetVar("p_6");

var dx_1 = player.GetVar("dx_1");
var dx_2 = player.GetVar("dx_2");
var dx_3 = player.GetVar("dx_3");

var pc_1 = player.GetVar("pc_1");
var pc_2 = player.GetVar("pc_2");
var pc_3 = player.GetVar("pc_3");

var ke_1 = player.GetVar("ke_1");
var ke_2 = player.GetVar("ke_2");
var ke_3 = player.GetVar("ke_3");

var ev = [ev_1, ev_2, ev_3, ev_4];
var p = [p_1, p_2, p_3, p_4, p_5, p_6];
var dx = [dx_1, dx_2, dx_3];
var pc = [pc_1, pc_2, pc_3];
var ke = [ke_1, ke_2, ke_3];


var priority_1 = player.GetVar("priority_1");
var priority_2 = player.GetVar("priority_2");
var priority_3 = player.GetVar("priority_3");
var priority_4 = player.GetVar("priority_4");
var priority_5 = player.GetVar("priority_5");
var priority_6 = player.GetVar("priority_6");
var priority_7 = player.GetVar("priority_7");
var priority_8 = player.GetVar("priority_8");
var priority_9 = player.GetVar("priority_9");
var priority_10 = player.GetVar("priority_10");
var priority_11 = player.GetVar("priority_11");
var priority_12 = player.GetVar("priority_12");
var priority_13 = player.GetVar("priority_13");
var priority_14 = player.GetVar("priority_14");
var priority_15 = player.GetVar("priority_15");
var priority_16 = player.GetVar("priority_16");
var priority_17 = player.GetVar("priority_17");
var priority_18 = player.GetVar("priority_18");
var priority_19 = player.GetVar("priority_19");


var priority = [priority_1, priority_2, priority_3, priority_4, priority_5, priority_6, priority_7, priority_8, priority_9, priority_10, priority_11, priority_12, priority_13, priority_14, priority_15, priority_16, priority_17, priority_18, priority_19];

var priority_string = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];

for (var i = 0; i < 19; i++) {
    if (priority[i] == 1) {
        priority_string[i] = "Low";
    }

    if (priority[i] == 2) {
        priority_string[i] = "Medium";
    }

    if (priority[i] == 3) {
        priority_string[i] = "High";
    }
}


var sq_1 = player.GetVar("sq_1");
var sq_2 = player.GetVar("sq_2");
var sq_3 = player.GetVar("sq_3");
var sq_4 = player.GetVar("sq_4");
var sq_5 = player.GetVar("sq_5");
var sq_6 = player.GetVar("sq_6");
var sq_7 = player.GetVar("sq_7");
var sq_8 = player.GetVar("sq_8");
var sq_9 = player.GetVar("sq_9");
var sq_10 = player.GetVar("sq_10");
var sq_11 = player.GetVar("sq_11");
var sq_12 = player.GetVar("sq_12");
var sq_13 = player.GetVar("sq_13");
var sq_14 = player.GetVar("sq_14");
var sq_15 = player.GetVar("sq_15");
var sq_16 = player.GetVar("sq_16");
var sq_17 = player.GetVar("sq_17");
var sq_18 = player.GetVar("sq_18");
var sq_19 = player.GetVar("sq_19");

var sq = [sq_1, sq_2, sq_3, sq_4, sq_5, sq_6, sq_7, sq_8, sq_9, sq_10, sq_11, sq_12, sq_13, sq_14, sq_15, sq_16, sq_17, sq_18, sq_19];


var what_1 = player.GetVar("what_1");
var what_2 = player.GetVar("what_2");
var what_3 = player.GetVar("what_3");
var what_4 = player.GetVar("what_4");
var what_5 = player.GetVar("what_5");
var what_6 = player.GetVar("what_6");
var what_7 = player.GetVar("what_7");
var what_8 = player.GetVar("what_8");
var what_9 = player.GetVar("what_9");
var what_10 = player.GetVar("what_10");
var what_11 = player.GetVar("what_11");
var what_12 = player.GetVar("what_12");
var what_13 = player.GetVar("what_13");
var what_14 = player.GetVar("what_14");
var what_15 = player.GetVar("what_15");
var what_16 = player.GetVar("what_16");
var what_17 = player.GetVar("what_17");
var what_18 = player.GetVar("what_18");
var what_19 = player.GetVar("what_19");

var what = [what_1, what_2, what_3, what_4, what_5, what_6, what_7, what_8, what_9, what_10, what_11, what_12, what_13, what_14, what_15, what_16, what_17, what_18, what_19];


var how_1 = player.GetVar("how_1");
var how_2 = player.GetVar("how_2");
var how_3 = player.GetVar("how_3");
var how_4 = player.GetVar("how_4");
var how_5 = player.GetVar("how_5");
var how_6 = player.GetVar("how_6");
var how_7 = player.GetVar("how_7");
var how_8 = player.GetVar("how_8");
var how_9 = player.GetVar("how_9");
var how_10 = player.GetVar("how_10");
var how_11 = player.GetVar("how_11");
var how_12 = player.GetVar("how_12");
var how_13 = player.GetVar("how_13");
var how_14 = player.GetVar("how_14");
var how_15 = player.GetVar("how_15");
var how_16 = player.GetVar("how_16");
var how_17 = player.GetVar("how_17");
var how_18 = player.GetVar("how_18");
var how_19 = player.GetVar("how_19");

var how = [how_1, how_2, how_3, how_4, how_5, how_6, how_7, how_8, how_9, how_10, how_11, how_12, how_13, how_14, how_15, how_16, how_17, how_18, how_19];


var ownername1 = player.GetVar("ownername1");
var ownername2 = player.GetVar("ownername2");
var ownername3 = player.GetVar("ownername3");
var ownername4 = player.GetVar("ownername4");
var ownername5 = player.GetVar("ownername5");
var ownername6 = player.GetVar("ownername6");
var ownername7 = player.GetVar("ownername7");
var ownername8 = player.GetVar("ownername8");
var ownername9 = player.GetVar("ownername9");
var ownername10 = player.GetVar("ownername10");
var ownername11 = player.GetVar("ownername11");
var ownername12 = player.GetVar("ownername12");
var ownername13 = player.GetVar("ownername13");
var ownername14 = player.GetVar("ownername14");
var ownername15 = player.GetVar("ownername15");
var ownername16 = player.GetVar("ownername16");
var ownername17 = player.GetVar("ownername17");
var ownername18 = player.GetVar("ownername18");
var ownername19 = player.GetVar("ownername19");

var ownername = [ownername1, ownername2, ownername3, ownername4, ownername5, ownername6, ownername7, ownername8, ownername9, ownername10, ownername11, ownername12, ownername13, ownername14, ownername15, ownername16, ownername17, ownername18, ownername19];

var ownerfunction1 = player.GetVar("ownerfunction1");
var ownerfunction2 = player.GetVar("ownerfunction2");
var ownerfunction3 = player.GetVar("ownerfunction3");
var ownerfunction4 = player.GetVar("ownerfunction4");
var ownerfunction5 = player.GetVar("ownerfunction5");
var ownerfunction6 = player.GetVar("ownerfunction6");
var ownerfunction7 = player.GetVar("ownerfunction7");
var ownerfunction8 = player.GetVar("ownerfunction8");
var ownerfunction9 = player.GetVar("ownerfunction9");
var ownerfunction10 = player.GetVar("ownerfunction10");
var ownerfunction11 = player.GetVar("ownerfunction11");
var ownerfunction12 = player.GetVar("ownerfunction12");
var ownerfunction13 = player.GetVar("ownerfunction13");
var ownerfunction14 = player.GetVar("ownerfunction14");
var ownerfunction15 = player.GetVar("ownerfunction15");
var ownerfunction16 = player.GetVar("ownerfunction16");
var ownerfunction17 = player.GetVar("ownerfunction17");
var ownerfunction18 = player.GetVar("ownerfunction18");
var ownerfunction19 = player.GetVar("ownerfunction19");

var ownerfunction = [ownerfunction1, ownerfunction2, ownerfunction3, ownerfunction4, ownerfunction5, ownerfunction6, ownerfunction7, ownerfunction8, ownerfunction9, ownerfunction10, ownerfunction11, ownerfunction12, ownerfunction13, ownerfunction14, ownerfunction15, ownerfunction16, ownerfunction17, ownerfunction18, ownerfunction19];


var ev_count = 0;
var p_count = 0;
var dx_count = 0;
var pc_count = 0;
var ke_count = 0;

var j = 0;


var d_ev_sq = ["", "", "", ""];
var d_ev_what = ["", "", "", ""];
var d_ev_how = ["", "", "", ""];
var d_ev_priority = ["", "", "", ""];
var d_ev_owner = ["", "", "", ""];
var d_ev_ownerf = ["", "", "", ""];


for (var a = 0; a < 4; a++) {
    if (ev[a] == 1) {
        d_ev_sq[ev_count] = sq[j];
        d_ev_what[ev_count] = what[j];
        d_ev_how[ev_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_ev_priority[ev_count] = priority_string[j];
        d_ev_owner[ev_count] = ownername[j];
        d_ev_ownerf[ev_count] = ownerfunction[j];
        
        ev_count++;
        j++;
    }
}




var d_p_sq = ["", "", "", "", "", ""];
var d_p_what = ["", "", "", "", "", ""];
var d_p_how = ["", "", "", "", "", ""];
var d_p_priority = ["", "", "", "", "", ""];
var d_p_owner = ["", "", "", "", "", ""];
var d_p_ownerf = ["", "", "", "", "", ""];

for (var b = 0; b < 6; b++) {
    if (p[b] == 1) {
        d_p_sq[p_count] = sq[j];
        d_p_what[p_count] = what[j];
        d_p_how[p_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_p_priority[p_count] = priority_string[j];
        d_p_owner[p_count] = ownername[j];
        d_p_ownerf[p_count] = ownerfunction[j];
        
        p_count++;
        j++;
    }
}



var d_dx_sq = ["", "", ""];
var d_dx_what = ["", "", ""];
var d_dx_how = ["", "", ""];
var d_dx_priority = ["", "", ""];
var d_dx_owner = ["", "", ""];
var d_dx_ownerf = ["", "", ""];

for (var c = 0; c < 3; c++) {
    if (dx[c] == 1) {
        d_dx_sq[dx_count] = sq[j];
        d_dx_what[dx_count] = what[j];
        d_dx_how[dx_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_dx_priority[dx_count] = priority_string[j];
        d_dx_owner[dx_count] = ownername[j];
        d_dx_ownerf[dx_count] = ownerfunction[j];
        
        dx_count++;
        j++;
    }
}



var d_pc_sq = ["", "", ""];
var d_pc_what = ["", "", ""];
var d_pc_how = ["", "", ""];
var d_pc_priority = ["", "", ""];
var d_pc_owner = ["", "", ""];
var d_pc_ownerf = ["", "", ""];

for (var d = 0; d < 3; d++) {
    if (pc[d] == 1) {
        d_pc_sq[pc_count] = sq[j];
        d_pc_what[pc_count] = what[j];
        d_pc_how[pc_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_pc_priority[pc_count] = priority_string[j];
        d_pc_owner[pc_count] = ownername[j];
        d_pc_ownerf[pc_count] = ownerfunction[j];
        
        pc_count++;
        j++;
    }
}



var d_ke_sq = ["", "", ""];
var d_ke_what = ["", "", ""];
var d_ke_how = ["", "", ""];
var d_ke_priority = ["", "", ""];
var d_ke_owner = ["", "", ""];
var d_ke_ownerf = ["", "", ""];

for (var e = 0; e < 3; e++) {
    if (ke[e] == 1) {
        d_ke_sq[ke_count] = sq[j];
        d_ke_what[ke_count] = what[j];
        d_ke_how[ke_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_ke_priority[ke_count] = priority_string[j];
        d_ke_owner[ke_count] = ownername[j];
        d_ke_ownerf[ke_count] = ownerfunction[j];
        
        
        ke_count++;
        j++;
    }
}





// ...


printDocument.innerHTML = `


<html>
    <head>
        <title>${title}</title>
        
        
<style>


body {
      font-family: 'Helvetica Neue Light', sans-serif;
    }



            h1 {
                color: #3498DB;
                font-size: 12px;
            }

            h2 {
                color: #2ECC71;
                font-size: 12px;
            }

        .grey-rounded-rectangle {
        background-color: #EBEFEE;
        padding: 10px; /* Add padding to give space for text */
        margin-top: 10px;
        margin-bottom: 10px;
        
        }



        /* Style for the text inside the grey rounded rectangle */
        .rectangle-text-inside {
        color: #000000; /* Text color */
        font-size: 12px; /* Adjust font size as needed */
        }
            

        .bold-text{
            font-weight: bold;
        }


            .profile_rectangle-container {
                margin-top: 20px;
                width: 100%;
                font-size: 12px;
            }

            .profile_rectangle {
                background-color: #233A9F;            
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
            }

            .intro_rectangle {
                background-color: #233A9F;            
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                page-break-before: always;
            }

            .profile_table {                
                width: 100%;
                border-collapse: collapse;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }


            .profile_table td {
                border: 1px solid #ECF0F1;
                padding: 5px;
                text-align: left;
                font-size: 12px;
                height: 30px;
            }

            .profile_table tr:nth-child(even) {
                background-color: #EBEFEE;
                font-size: 12px;
            }

            .profile_table tr:nth-child(odd) {
                background-color: #FFFFFF;
                font-size: 12px;
            }



            .other_table {                
                width: 100%;
                border-collapse: collapse;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }


            .other_table td {
                border: 1px solid #ECF0F1;
                padding: 5px;
                text-align: left;
                font-size: 12px;
                min-height:100px ;
            }

            .other_table tr:nth-child(even) {
                background-color: #EBEFEE;
                font-size: 12px;
                min-height:100px ;
            }

            .other_table tr:nth-child(odd) {
                background-color: #FFFFFF;
                font-size: 12px;
                min-height:100px ;
            }

            table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 5px;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }

            th, td {
                border: 1px solid #000000;
                padding: 5px;
                text-align: left;
                font-size: 12px;
            }

            th {
                background-color: #F0AB00;
                color: #FFFFFF;
                font-size: 12px;
            }

            tr {
                background-color: #FFFFFF;                
                font-size: 12px;
            }
            
            
            th:nth-child(1),
            td:nth-child(1) {
                width: 20%; /* Adjust the width as needed */
            }

            th:nth-child(2),
            td:nth-child(2) {
                width: 22%; /* Adjust the width as needed */
            }

            th:nth-child(3),
            td:nth-child(3) {
                width: 38%; /* Adjust the width as needed */
            }

            th:nth-child(4),
            td:nth-child(4) {
                width: 12%; /* Adjust the width as needed */
            }

            th:nth-child(5),
            td:nth-child(5) {
                width: 8%; /* Adjust the width as needed */
            }
            

            .header {
                display: flex;
                align-items: center;
                justify-content: center;
                margin-top: 0;
                background-color: #233A9F;
                text-align: center;
                margin-bottom: 20px;
                height: 30px;
                position: relative;                
                /* Add more styles as needed, e.g., padding, font color */
            }

            .header-h4{
                color: white;
                font-family: 'Lexia Light', sans-serif;
            }

            .pdf-icon-container {
                position: absolute;
                top: 50%;
                left: 10px;
                transform: translateY(-50%);
            }

            .pdf-icon {
                color: #FFFFFF;
                font-size: 20px;
                /* Add any additional styles for the PDF icon */
            }

            .rectangle-container {
                margin-top: 20px;
                width: 25%;
                margin-bottom: 10px;
                font-size: 12px;
            }

            .rectangle {
                background-color: #F0AB00;            
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                page-break-before: always;
            }

            .rectangle-text {
                color: white;
                font-
                size: 12px;
            }

            .first-table {
                margin-top: 5px;
                width: 100%;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }

            .first-table th {
                background-color: #F0AB00;
                color: #FFFFFF;
                font-size: 12px;
            }

            .first-table tr {
                background-color: #FFFFFF;
                font-size: 12px;
            }


            .first-table td {
                padding: 5px;
                text-align: left;
                font-size: 12px;
            }


            .second-rectangle {
                background-color: #233A9F;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                margin-top: 30px;
                page-break-before: always;
            }

            

            /* Styles for the second table */
            .second-table {
                margin-top: 5px;
                width: 100%;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }

            .second-table th {
                background-color: #233A9F;
                color: #FFFFFF;
                font-size: 12px;
            }

            .second-table tr {
                background-color: #FFFFFF;
                font-size: 12px;
            }


            .second-table td {
                padding: 5px;
                text-align: left;
                font-size: 12px;
            }



            .third-rectangle {
                background-color: #003865;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                margin-top: 30px;
                page-break-before: always;
            }



            .third-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
            }            


            .third-table th {
            background-color: #003865;
            color: #FFFFFF;
            font-size: 12px;
        }

        .third-table tr {
            background-color: #FFFFFF;
            font-size: 12px;
        }

        .third-table td {
            padding: 5px;
            text-align: left;
            font-size: 12px;
        }




        .fourth-rectangle {
                background-color: #44E3D8;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                margin-top: 30px;
                page-break-before: always;
            }

        /* Fourth Table Styles */
        .fourth-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
        }

        .fourth-table th {
            background-color: #44E3D8;
            color: #FFFFFF;
            font-size: 12px;
        }

        .fourth-table tr {
            background-color: #FFFFFF;
            font-size: 12px;
        }

        .fourth-table td {
            padding: 5px;
            text-align: left;
            font-size: 12px;


        }


        .fifth-rectangle {
                background-color: #122163;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                margin-top: 30px;
                page-break-before: always;
            }
        
        
        /* Fifth Table Styles */
        .fifth-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
        }

        .fifth-table th {
            background-color: #122163;
            color: #FFFFFF;
            font-size: 12px;
        }

        .fifth-table tr {
            background-color: #FFFFFF;
            font-size: 12px;
        }

        .fifth-table td {
            padding: 5px;
            text-align: left;
            font-size: 12px;


        }

            .transparent-block {
            width: 100%;
            height: 25px;
            background-color: transparent; /* Semi-transparent red */

            }

            .container {
      width: 95%;
      margin: 0 auto; /* Center the container horizontally */
      display: flex;
      align-items: center;
      justify-content: center; /* Center the content horizontally */
    }
    .arrow-rectangle {
      position: relative;
      width: 500px;
      height: 30px;
      background-color: #9AB4F7;
      border-radius: 10px;
      margin-right: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #FFFFFF;
      font-size: 12px;
    }

    
    
     
    .arrow-rectangle:nth-child(1) {
    background-color: #98B2FA;
    }
    .arrow-rectangle:nth-child(3){
    background-color: #98B2FA;
    }
    .arrow-rectangle:nth-child(5){
        background-color: #233A9F; /* Set the background color for the 3rd rectangle */
    border: 2px dashed #FFFFFF; /* Add a dashed white border for a unique look */
    box-shadow: 0 0 10px rgba(255, 255, 255, 0.8); /* Add a subtle shadow effect */
}
    .arrow-rectangle:nth-child(7){
    background-color: #44E3D8;
    }
    .arrow-rectangle:nth-child(9){
    background-color: #122163;
    }


    .arrow {
      width: 40px;
      height: 20px;
      background-color: #98B2FA;
      margin-right: 20px;
      clip-path: polygon(0 0, 100% 0, 50% 100%);
      top: 50%;
      left: calc(100% + 5px);
      transform: rotate(270deg);
    }



    ol {
      list-style-type: decimal; /* Set numeric bullet points */
      font-size: 12px;
    }

    li {
      margin-bottom: 10px; /* Adjust spacing between points if needed */
      
    }


    .text-below {
      text-align: center;
      font-size: 12px;
      margin-top: 10px; /* Adjust the margin for spacing */
    }

    .comment-box-1{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }
    .comment-box-2{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }
    .comment-box-3{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }
    .comment-box-4{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }
    .comment-box-5{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }

    .subhead{
        margin-top: 5px;
        font-size: 12px;
        font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
        color: #233A9F;
        text-decoration: underline;
        font-weight: bold;
    }


    .resource_centre {
    background-color: #233A9F;
    height: 30px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: bold;
    color: white;
    margin-top: 30px;
    width: 25vw;
    }

    .plan-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
            border-collapse: collapse;
        }

        .plan-table th, .plan-table td {
            padding: 5px;
            text-align: left;
            font-size: 12px;
            width: 20%;
        }

        .plan-table th:nth-child(1) {
            background-color: #233A9F; /* Blue color for the first header cell */
            color: #FFFFFF;

        }

        .plan-table th:nth-child(2) {
            background-color: #3C58B7; /* Red color for the second header cell */
            color: #FFFFFF;

        }

        .plan-table th:nth-child(3) {
            background-color: #6680CA; /* Green color for the third header cell */
            color: #FFFFFF;
            border: 2px solid #3D5FF4;

        }

        .plan-table th:nth-child(4) {
            background-color: #97AADB; /* Orange color for the fourth header cell */
            color: #FFFFFF;

        }

        .plan-table th:nth-child(5) {
            background-color: #D7D1E5; /* Orange color for the fourth header cell */
            color: #FFFFFF;

        }

        .plan-table tr {
            background-color: #FFFFFF; /* Light yellow background for table rows */
            color: #000000;
        }

        .plan-table td{
            vertical-align: top;
        }

        .plan-table td:nth-child(3) {
            border: 2px solid #3D5FF4; /* Red border to highlight the third column cells */
        }

        .downward-triangle-container {
            display: flex;
            justify-content: center;
            margin-bottom: 10px;
        }
        .downward-triangle {
            width: 0;
            height: 0;
            border-left: 10px solid transparent;
            border-right: 10px solid transparent;
            border-top: 15px solid #3D5FF4; /* Set the color of the triangle */
        }

        .point-text-container{
            display: flex;
            justify-content: center;
            margin-bottom: 5px;
        }

        .point-text{
            text-align: centre;
            font-size: 12px;
        }

        .grey-dot{
            color : #EBEFEE
        }



        .table tbody tr,
.second-table tbody tr,
.third-table tbody tr,
.fourth-table tbody tr,
.fifth-table tbody tr {
    page-break-inside: avoid;
}



    .pillar-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
            border-collapse: collapse;
        }

        .pillar-table th, .pillar-table td {
            padding: 5px;
            text-align: center;
            font-size: 12px;
            width: 20%;
        }

        .pillar-table th:nth-child(1) {
            background-color: #F0AB00; /* Blue color for the first header cell */
            color: #FFFFFF;

        }

        .pillar-table th:nth-child(2) {
            background-color: #233A9F; /* Red color for the second header cell */
            color: #FFFFFF;

        }

        .pillar-table th:nth-child(3) {
            background-color: #003865; /* Green color for the third header cell */
            color: #FFFFFF;


        }

        .pillar-table th:nth-child(4) {
            background-color: #44E3D8; /* Orange color for the fourth header cell */
            color: #FFFFFF;

        }

        .pillar-table th:nth-child(5) {
            background-color: #122163; /* Orange color for the fourth header cell */
            color: #FFFFFF;

        }

        .pillar-table tr {
            background-color: #FFFFFF; /* Light yellow background for table rows */
            color: #000000;
        }

        .pillar-table td{
            vertical-align: top;
            text-align: left;
        }

        .hyperlink{
            font-size: 12px;
        }

        .resource {
  border-collapse: collapse; /* This removes the default cell spacing */
  width: 100%; /* Adjust the width as needed */
}

.resource td {
  border: none; /* Remove cell borders */
  padding: 10px; /* Add padding for cell content */
  background-color: white; /* Set white fill color */
}

        


    
       </style>
        


        
    </head>


        <div class="profile_rectangle-container">
            <div class="profile_rectangle">
            <div class="rectangle-text">IBT profile
            </div>
            </div>
            </div>

        <table class="profile_table">

            <tr>
                <td>Date: ${date}</td>
                <td>Tool owner: ${tool_owner_name}</td>
            </tr>
            <tr>
                <td>IBT Name: ${ibt}</td>
                <td>Tumor area: ${tumor_area}</td>
                
            </tr>
            <tr>
                <td>Brand(s): ${brands}</td>
                <td>Study/indication: ${indication}</td>
            </tr>
            </table>

            <table class = profile_table>
                <tr>
                <td class = subhead>Contributors:</td>
            </tr>
            <tr>
                <td>IBT lead: ${ibt_lead}</td>
                <td>IBT co-lead: ${ibt_colead}</td>
            </tr></table>
            
            <table class = profile_table>
            <tr>
                <td class = subhead>Other global contributors (including project manager):</td>
            </tr>
            <tr>
                <td>Name </td>
                <td>Function </td>
            </tr>
                        <tr>
                            <td>${other_contri_names[0]}</td>
                            <td>${other_contri_functions[0]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[1]}</td>
                            <td>${other_contri_functions[1]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[2]}</td>
                            <td>${other_contri_functions[2]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[3]}</td>
                            <td>${other_contri_functions[3]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[4]}</td>
                            <td>${other_contri_functions[4]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[5]}</td>
                            <td>${other_contri_functions[5]}</td>
                        </tr>
            
        </table>
        
        <table class = other_table>
            <tr><td class = subhead>Other regional / market contributors:</td>
            </tr>
            <tr>
                <td>${other_name}<br><p class = "grey-dot">.</p><br><p class = "grey-dot">.</p></td>
            </tr></table>

            <div class="profile_rectangle-container">
                <div class="profile_rectangle">
                <div class="rectangle-text"> Resource Centre
                </div>
                </div>
                </div>
          <ol>
              <li>
                  <a href="https://example.com/resource-centre">Market Shaping SharePoint Site</a>
              </li>
              <li>
                  <a href="https://example.com/reference-document">Market Shaping Plan Development & Governance</a>
              </li>
              <li>
                  <a href="https://example.com/reference-document">IEP (Integrated Evidence Plan) Playbook</a>
              </li>
              <li>
                  <a href="https://example.com/resource-centre">Diagnostics Playbook</a>
              </li>
              <li>
                <a href="https://example.com/reference-document">Payer Playbook</a>
            </li>
          </ol>




          <div class="profile_rectangle-container">
            <div class="intro_rectangle">
            <div class="rectangle-text">Market shaping pillars
            </div>
            </div>
            </div>

            <div class ="grey-rounded-rectangle">
            <div class = "text-box">
                <div class="rectangle-text-inside">The tool assesses market shaping needs across 5 key pillars<br><div class = "grey-dot">.</div>


                    <table class = "pillar-table">
                        <th>Evidence <br>Generation</th>
                        <th>Payer Planning <br>& Evidence</th>
                        <th>Diagnostics</th>
                        <th>Patient Care Pathway</th>
                        <th>KEE Advocacy</th>
            
                        <tr>
                            <td>
                                Assesses the <b>additional evidence to be generated</b> for a new indication 
                            </td>
                            <td>
                                Tasks needed to <b>enable greater acceptance and subsequent reimbursement</b> by access stakeholders 
                            </td>
                            <td>
                                Identifies the <b>diagnostic requirements (landscape, testing, etc.) to be fulfilled</b> for the indication   
                            </td>
                            <td>
                                An evaluation to determine the appropriate <b>path forward on the patient care pathway, outcomes, and system relationships</b> for market shaping  
                            </td>
                            <td>
                                Identifies the <b>necessary partnerships, engagement touchpoints, and patient services that will sufficiently shape the market</b> for a particular indication  
                            </td>
                        </tr>
                      </table>
                    
            </div>
        </div>
         </div>       

            




            <div class="profile_rectangle-container">
                <div class="profile_rectangle">
                <div class="rectangle-text">Introduction
                </div>
                </div>
                </div>

                    

        <div class="grey-rounded-rectangle">
            
            <div class = "text-box">
                <div class="rectangle-text-inside"><strong>This report provides an overview of the identified strategic objectives and tasks based on your inputs in the tool. It's now time to prioritise your market shaping activities. </strong>
               <br>
               <br>
               Use the following tool output to inform your team's market shaping strategy based on your indication, study, brand. 

            
        </div>
        </div>
        <div class = "transparent-block"></div>   


        <div class ="point-text-container">
         <div class = "point-text">You are here
         </div>   
        </div>
        
        <div class = "downward-triangle-container">
            <div class = "downward-triangle">
            </div>
        </div>
        <table class="plan-table">
            <thead>
                <tr>
                    <th>Identification</th>
                    <th>Development</th>
                    <th>Approval</th>
                    <th>Execution/check-ins</th>
                    <!-- Add more header cells as needed -->
                </tr>
            </thead>
            <tbody>
                <!-- Add table rows and data cells as needed -->
                <tr>
                    <td>OBU LT will utilize <b>Market Shaping Screener</b> to:<br><br>Identify <b>indications requiring long lead time</b> market shaping activities after Ph3ID DRC, alongside FRC<br><br>Identify <b>“at-risk” indications</b> to review annually</td>
                    <td>IBTs will use <b>Market Shaping Planning Tool</b> to identify and prioritize strategic objectives and activities<br><br>Create <b>Market Shaping Plan</b> to include:<br>
                        <li>Activities </li>
                        <li>Milestones</li>
                        <li>KPIs</li>
                        <li>Global & Local investment</li>                     
                        
                        </td>
                    <td>IBTs to <b>present Market Shaping Plan</b> and risk/ mitigation to subset of OBU LT <br><br> <b>Obtain Market Shaping Plan approval:</b> <br> <li>OBU market shaping investment (Activity and FTE) to address gaps</li> <li>Market shaping strategic imperatives and KPI's</li></td>
                    <td>Communicate <b>progress on Market Shaping Plan/ contract,</b> including risks <br> Discuss treatment landscape <b>status</b> of previously identified <b>“at-risk” indications</b> </td>
                    <!-- Add more data cells as needed -->
                </tr>
                <!-- Add more table rows as needed -->
            </tbody>
        </table>


          <div class = "transparent-block"></div>  

          <ol>

            <li>IBT Lead and Co-Lead should review the identified objectives and determine which are most relevant to pursue for shaping your market. These are based on your “yes” responses across all sub-question prompts.</li>

            <li>Ideate specific market shaping initiatives to fill resource gaps, tailored to your unique market challenges and opportunities. Refer to the playbooks for sparks - but innovation is encouraged!

                <br>
                <br>

                For additional details or inspiration, refer to the resource section to reference appropriate playbook resources and  best practice industry examples
            </li>

            <li>Evaluate existing resources against strategic objectives to identify gaps requiring supplemental activities within your integrated plan. Assign an IBT team member drive action for each strategic objective.</li>

          </ol>     



          <div class = "transparent-block"></div>
          <div class = "transparent-block"></div>

          

        </div>





       
        ${j > 0 ? `        


            
    
     <div class="rectangle-container">
            <div class="rectangle">
                <div class="rectangle-text">Evidence Generation
                </div>
            </div>
        </div>


    
    <table class = "first-table">
        <tr>
            <th>Market Shaping Need</th>
            <th>Strategic Objective</th>
            <th>Market Shaping Activity</th>
            <th>Assign owner</th>
            <th>Prioritize</th>
        </tr>
        ${(() => {
            let tableRows = '';
            for (let index = 0; index < ev_count; index++) {
                tableRows += `
                    <tr>
                        <td>${d_ev_sq[index]}</td>
                        <td>${d_ev_what[index]}</td>
                        <td>${d_ev_how[index]}</td>
                        <td>Name: ${d_ev_owner[index]} <br> Function: ${d_ev_ownerf[index]}</td>
                        <td>${d_ev_priority[index]}</td>
                    </tr>
                `;
            }
            return tableRows;
        })()}
    </table>

    <div class = "transparent-block"></div>

<div class = "hyperlink"><a href = "https://example.com/reference-document">IEP (Integrated Evidence Plan) Playbook</a></div>

<div class = "transparent-block"></div>
    <div class = 'comment-box-1'> Notes: ${notes_ev} </div>




` : ''}





${j > 0 ? `

    <div class="rectangle-container">
    <div class="second-rectangle">
    <div class="rectangle-text">Payer Planning & Evidence
    </div>
    </div>
    </div>


    <table class="second-table">
        <tr>
            <th>Market Shaping Need</th>
            <th>Strategic Objective</th>
            <th>Market Shaping Activity</th>
            <th>Assign owner</th>
            <th>Prioritize</th>
        </tr>
        ${(() => {
            let tableRows = '';
            for (let index = 0; index < p_count; index++) {
                tableRows += `
                    <tr>
                        <td>${d_p_sq[index]}</td>
                        <td>${d_p_what[index]}</td>
                        <td>${d_p_how[index]}</td>
                        <td>Name: ${d_p_owner[index]} <br> Function: ${d_p_ownerf[index]}</td>
                        <td>${d_p_priority[index]}</td>
                    </tr>
                `;
            }
            return tableRows;
        })()}
    </table>

    <div class = "transparent-block"></div>
    <div class = "hyperlink"><a href = "https://example.com/reference-document">IEP (Integrated Evidence Plan) Playbook</a></div>
    <br>
    <div class = "hyperlink"><a href = "https://example.com/resource-centre">Diagnostics Playbook</a> for detailed guidance on 5A framework: 1. Dx Needs Assessment, 2. Awareness & Adoption, 3. Market Access, 4. Availability, 5. Accuracy</div>
    <br>
    <div class = "hyperlink"><a href = "put the url here">Payer Playbook</a></div>

    <div class = "transparent-block"></div>

    <div class = 'comment-box-2'> Notes: ${notes_p} </div>


    
    ` : ''}





    
    
    
    
 ${j > 0 ? `

    
            <div class="rectangle-container">
                <div class="third-rectangle">
                    <div class="rectangle-text">Diagnostics
                    </div>
                </div>
            </div>
    
            <table class="third-table">
                <!-- Adjust styles as needed -->
                <tr>
                    <th>Market Shaping Need</th>
                    <th>Strategic Objective</th>
                    <th>Market Shaping Activity</th>
                    <th>Assign owner</th>
                    <th>Prioritize</th>
                </tr>
                ${(() => {
                    let tableRows = '';
                    for (let index = 0; index < dx_count; index++) {
                        tableRows += `
                            <tr>
                                <td>${d_dx_sq[index]}</td>
                                <td>${d_dx_what[index]}</td>
                                <td>${d_dx_how[index]}</td>
                                <td>Name: ${d_dx_owner[index]} <br> Function: ${d_dx_ownerf[index]}</td>
                                <td>${d_dx_priority[index]}</td>
                            </tr>
                        `;
                    }
                    return tableRows;
                })()}
            </table>

            <div class = "transparent-block"></div>
            
            <div class = "hyperlink"><a href = "https://example.com/reference-document">IEP (Integrated Evidence Plan) Playbook</a></div>
            <br>
            <div class = "hyperlink"><a href = "https://example.com/resource-centre">Diagnostics Playbook</a> for detailed guidance on 5A framework: 1. Dx Needs Assessment, 2. Awareness & Adoption, 3. Market Access, 4. Availability, 5. Accuracy</div>
            <div class = "transparent-block"></div>
            
    <div class = 'comment-box-3'> Notes: ${notes_dx} </div>

        ` : ''}
    
    
    
        ${j > 0 ? `

    
            <div class="rectangle-container">
                <div class="fourth-rectangle">
                    <div class="rectangle-text">Patient Care Pathway
                    </div>
                </div>
            </div>
    
            <table class="fourth-table">
                <!-- Adjust styles as needed -->
                <tr>
                    <th>Market Shaping Need</th>
                    <th>Strategic Objective</th>
                    <th>Market Shaping Activiyt</th>
                    <th>Assign owner</th>
                    <th>Prioritize</th>
                </tr>
                ${(() => {
                    let tableRows = '';
                    for (let index = 0; index < pc_count; index++) {
                        tableRows += `
                            <tr>
                                <td>${d_pc_sq[index]}</td>
                                <td>${d_pc_what[index]}</td>
                                <td>${d_pc_how[index]}</td>
                                <td>Name: ${d_pc_owner[index]} <br> Function: ${d_pc_ownerf[index]}</td>
                                <td>${d_pc_priority[index]}</td>
                            </tr>
                        `;
                    }
                    return tableRows;
                })()}
            </table>
            <div class = "transparent-block"></div>

            <div class = "hyperlink"><a href = "https://example.com/reference-document">IEP (Integrated Evidence Plan) Playbook</a></div>
            <div class = "transparent-block"></div>            
            
    <div class = 'comment-box-4'> Notes: ${notes_pc} </div>

` : ''}




${j > 0 ? `

    
    <div class="rectangle-container">
        <div class="fifth-rectangle">
            <div class="rectangle-text">KEE Advocacy
            </div>
        </div>
    </div>

    <table class="fifth-table">
        <!-- Adjust styles as needed -->
        <tr>
            <th>Market Shaping Need</th>
            <th>Strategic Objective</th>
            <th>Market Shaping Activity</th>
            <th>Assign owner</th>
            <th>Prioritize</th>
        </tr>
        ${(() => {
            let tableRows = '';
            for (let index = 0; index < ke_count; index++) {
                tableRows += `
                    <tr>
                        <td>${d_ke_sq[index]}</td>
                        <td>${d_ke_what[index]}</td>
                        <td>${d_ke_how[index]}</td>
                        <td>Name: ${d_ke_owner[index]} <br> Function: ${d_ke_ownerf[index]}</td>
                        <td>${d_ke_priority[index]}</td>
                    </tr>
                `;
            }
            return tableRows;
        })()}
    </table>
    <div class = "transparent-block"></div>



    <div class = "hyperlink"><a href = "https://example.com/reference-document">IEP (Integrated Evidence Plan) Playbook</a></div>
    <div class = "transparent-block"></div>
    
    <div class = 'comment-box-5'> Notes: ${notes_ke} </div>

` : ''}



    </body>
</html>
`;



// ...



var printWindow = window.open('', '_blank');
printWindow.document.write(printDocument.innerHTML);

// Listen for the afterprint event
printWindow.onafterprint = function () {
    // Close the window after printing is complete
    printWindow.close();
};

// Use setTimeout to give the browser time to process the document
setTimeout(function () {
    // Print the content
    printWindow.print();
}, 00);

}

window.Script11 = function()
{
  var player = GetPlayer();
var email="feedback@nuvora.example";
var subject="Feedback: Market Shaping Planning Tool";
var body_start="";
var mailto_link='mailto:'+email+'?subject='+subject+'&body='+escape(body_start);
win=window.open(mailto_link,'emailWin');
}

window.Script12 = function()
{
  var player = GetPlayer();
var email="feedback@nuvora.example";
var subject="Feedback: Market Shaping Planning Tool";
var body_start="";
var mailto_link='mailto:'+email+'?subject='+subject+'&body='+escape(body_start);
win=window.open(mailto_link,'emailWin');
}

window.Script13 = function()
{
  var player = GetPlayer();
var email="feedback@nuvora.example";
var subject="Feedback: Market Shaping Planning Tool";
var body_start="";
var mailto_link='mailto:'+email+'?subject='+subject+'&body='+escape(body_start);
win=window.open(mailto_link,'emailWin');
}

window.Script14 = function()
{
  var player = GetPlayer();
var email="feedback@nuvora.example";
var subject="Feedback: Market Shaping Planning Tool";
var body_start="";
var mailto_link='mailto:'+email+'?subject='+subject+'&body='+escape(body_start);
win=window.open(mailto_link,'emailWin');
}

window.Script15 = function()
{
  var player = GetPlayer();

// Import the responses and store in an array

var ev_1 = player.GetVar("ev_1");
var ev_2 = player.GetVar("ev_2");
var ev_3 = player.GetVar("ev_3");
var ev_4 = player.GetVar("ev_4");

var p_1 = player.GetVar("p_1");
var p_2 = player.GetVar("p_2");
var p_3 = player.GetVar("p_3");
var p_4 = player.GetVar("p_4");
var p_5 = player.GetVar("p_5");
var p_6 = player.GetVar("p_6");

var dx_1 = player.GetVar("dx_1");
var dx_2 = player.GetVar("dx_2");
var dx_3 = player.GetVar("dx_3");

var pc_1 = player.GetVar("pc_1");
var pc_2 = player.GetVar("pc_2");
var pc_3 = player.GetVar("pc_3");
var pc_4 = player.GetVar("pc_4");
var pc_5 = player.GetVar("pc_5");
var pc_6 = player.GetVar("pc_6");

var ke_1 = player.GetVar("ke_1");
var ke_2 = player.GetVar("ke_2");
var ke_3 = player.GetVar("ke_3");
var ke_4 = player.GetVar("ke_4");
var ke_5 = player.GetVar("ke_5");
var ke_6 = player.GetVar("ke_6");


var ev = [ev_1, ev_2, ev_3, ev_4];
var p = [p_1, p_2, p_3, p_4, p_5, p_6];
var dx = [dx_1, dx_2, dx_3];
var pc = [pc_1, pc_2, pc_3, pc_4, pc_5, pc_6];
var ke = [ke_1, ke_2, ke_3, ke_4, ke_5, ke_6];

var response = [ev_1, ev_2, ev_3, ev_4, p_1, p_2, p_3, p_4, p_5, p_6, dx_1, dx_2, dx_3, pc_1, pc_2, pc_3, pc_4, pc_5, pc_6, ke_1, ke_2, ke_3, ke_4, ke_5, ke_6];

var ev_sq_1 = "This is a new, first-of-its-kind MoA, and/or a new MoA basis for a combination";
var ev_sq_2 = "This Moa has already been approved but is new to this tumor/patient type";
var ev_sq_3 = "The treatment regimen introduces uncommon serious adverse events not typically seen in Oncology";
var ev_sq_4 = "We need to generate additional evidence to demonstrate the unmet need and scientific rationale for MoA to providers/clinicians (e.g., HCPs, pathologists, etc.)/PAGs at time of launch";

var p_sq_1 = "We will need to help payers/access stakeholders understand the unmet need to recognize the value of the therapy";
var p_sq_2 = "There is an anticipated biomarker-guided label which requires work to solidify the funding pathway and/or reimbursement of the proposed testing approach";
var p_sq_3 = "After performing the PICO (Population, Intervention, Control, Outcomes) evaluation and prioritization, there are additional evidence generation needs to gain payer/access stakeholder acceptance of supplementary and/or new study endpoints";
var p_sq_4 = "There are elements of the clinical development program that access stakeholders would struggle with accepting\ne.g., non-SOC comparators, line of therapy, differences between label and study population etc.";
var p_sq_5 = "There are possible pricing complexities that will require additional burden of evidence for reimbursement and appropriate pricing\ne.g., combination pricing, high upfront costs, “orphan” indications";
var p_sq_6 = "We anticipate a change in SOC (e.g., that would impact relevance of the trial comparator) that may require additional data generation to support access";

var dx_sq_1 = "Further clinical data on the biomarker is needed";
var dx_sq_2 = "Analytical data and commercial deployment needed to establish broad, quality test availability at launch*\ne.g., to compare CDx to follow-on diagnostics";
var dx_sq_3 = "Test technology is novel or is not yet sufficiently adopted by the market";

var pc_sq_1 = "We need a deeper understanding of the clinical and non-clinical MDT stakeholders involved in the patient pathway and how this may change from Ph3ID to launch\nNon-clinical stakeholder - e.g., laboratory personnel, pathology, social workers, care navigators, etc.";
var pc_sq_2 = "We need to better understand how the patient care pathway may change from Ph3ID to launch as a result of competitor, Nuvora or other changes to the clinical landscape";
var pc_sq_3 = "The trial regimen suggests patients may need to go to different or additional sites of care than they do today";
var pc_sq_4 = "The trial regimen present changes to patient identification or diagnosis\ne.g., new testing modality, new patient subtype";
var pc_sq_5 = "The trial regimen change the way that a patient is treated and managed\ne.g., by new clinical stakeholders, new treatment administration modality";
var pc_sq_6 = "Sites of care require new capabilities, infrastructure, or training to deliver the trial regimen";

var ke_sq_1 = "There is a need to engage with new global KEEs due to the variety of clinical stakeholder types in the patient care pathway";
var ke_sq_2 = "There is a need to build belief in the unmet need and/or confidence in the MoA among providers/clinicians (e.g., HCPs, pathologists, etc.)/PAGs at time of launch";
var ke_sq_3 = "We need a better understanding of what aspects of scientific rationale do and do not resonate with KEEs";
var ke_sq_4 = "There are existing collaborations with relevant global scientific/medical societies insufficient to support our understanding of this indication";
var ke_sq_5 = "There is an opportunity to increase our engagement with global PAGs to improve patient outcomes in this tumor area";
var ke_sq_6 = "We need a holistic understanding of the policy landscape and potential barriers in key markets related to this trial/indication";

var sq = [ev_sq_1, ev_sq_2, ev_sq_3, ev_sq_4, p_sq_1, p_sq_2, p_sq_3, p_sq_4, p_sq_5, p_sq_6, dx_sq_1, dx_sq_2, dx_sq_3, pc_sq_1, pc_sq_2, pc_sq_3, pc_sq_4, pc_sq_5, pc_sq_6, ke_sq_1, ke_sq_2, ke_sq_3, ke_sq_4, ke_sq_5, ke_sq_6];


var ev_what_1 = "Establish confidence and acceptance in the MoA/MoA combination and its impact on the Mechanism of Disease beyond existing SoC options";
var ev_what_2 = "Build confidence and acceptance for the relevancy of the MoA in the tumor/patient type amongst clinicians and access stakeholders";
var ev_what_3 = "Provide guidance via evidence on protocols to support the care team in onboarding, and managing the patient through the regimen and corresponding AEs that may arise in their journey";
var ev_what_4 = "Medical Team to leverage the IEP Playbook to identify and plan for the required evidence to demonstrate the unmet need and scientific rationale for trial's MoA proposition among the relevant stakeholders";

var p_what_1 = "Determine additional evidence needs; consider the right approach (e.g. advocacy partnerships, internal evidence generation) beyond the endpoints of the trial and the most effective way to demonstrate cost savings or neutrality for access stakeholders";
var p_what_2 = "Determine the right path for securing reimbursement for testing; consider if evidence is needed to support the testing used in the trial or whether an alternative testing approach is available in major markets which is more likely to gain HTA acceptance";
var p_what_3 = "Ensure access stakeholders can recognize the value of the product based on study endpoints by generating additional evidence to support the validity of endpoints not historically recognized for their value via HTA and pricing and reimbursement processes";
var p_what_4 = "Determine which components of the clinical program will face barriers to acceptance; assess what would be necessary to drive belief in those elements, including additional evidence. Then, take action to establish belief in the design of the clinical development program including the non-standard components with access stakeholders";
var p_what_5 = "Develop evidence and data pack to establish the advantage of the combination over the individual product to gain favorable reimbursement and pricing";
var p_what_6 = "Understand the impact of a change to SoC on the relevancy of the Ph3 results and generate additional evidence to support assessment by access stakeholders";

var dx_what_1 = "Establish clinical utility and/or prevalence of biomarker(s) in patient population through generation of clinical data to promote awareness and belief amongst clinicians/payers/pathologists\n\nEnsure potential changes in patient population (e.g. ITT to biomarker guided label or reimbursement) are considered and mitigation strategies are in place";
var dx_what_2 = "Ensure the required testing capabilities are in place across major markets (including technical awareness and education, establishing partnerships, supporting policy, reimbursement pathway, and generating value recognition)";
var dx_what_3 = "Increase availability of the novel technology/platform by ensuring labs recognize the value of the technology (compared to the investment), and increase adoption of the technology among pathologists";

var pc_what_1 = "Develop a comprehensive understanding of key stakeholders and the role they have in the care/support of patients in this indication to inform evidence generation, education and stakeholder interaction strategy";
var pc_what_2 = "Identify competitor, Nuvora, or clinical landscape events that may change the way a patient moves through the care pathway and what impact this may have on the trial/indication launch environment";
var pc_what_3 = "Identify barriers and unmet needs due to changes in sites care and strategize ways to reduce impact so patients can successfully navigate the care pathway";
var pc_what_4 = "Build understanding of how the trial regimen will impact how a patient is diagnosed or identified by HCPs";
var pc_what_5 = "Build understanding of how trial regimen may change how a patient is treated and managed, what challenges/barriers exist and what support and education may be needed at the time of launch";
var pc_what_6 = "Assess care delivery sites in key markets to identify any gaps or needs, and develop a strategic plan to build the necessary evidence, and educational/training tools to remove any barriers to patients accessing therapy at launch";

var ke_what_1 = "Build a network of KEEs representative of the clinical specialties involved in patient care for this indication. Plan interaction touchpoints to source their clinical expertise on e.g., clinical decision making, patient unmet needs and perceptions of MoA and trial";
var ke_what_2 = "Understand the perceptions, gaps or educational needs to build belief/confidence and then identify the activities needed, leveraging the evidence generated";
var ke_what_3 = "Identify which aspects of the scientific rationale and trial design resonate with KEEs vs. areas that will need further evidence/data to build belief or understanding";
var ke_what_4 = "Build and/or strengthen the scientific/medical society relationships, understand long term strategic objectives and identify ways in which Nuvora can support societies to achieve them";
var ke_what_5 = "Build and/or strengthen PAG relationships to better understand patient care gaps, educational needs, their advocacy objectives. If appropriate/relevant, identify areas where Nuvora may be able to support PAGs to improve patient care through unbranded educational campaigns";
var ke_what_6 = "Develop a comprehensive understanding of the policy landscape and identify key enablers and barriers to improving patient outcomes in this indication";

var what = [ev_what_1, ev_what_2, ev_what_3, ev_what_4, p_what_1, p_what_2, p_what_3, p_what_4, p_what_5, p_what_6, dx_what_1, dx_what_2, dx_what_3, pc_what_1, pc_what_2, pc_what_3, pc_what_4, pc_what_5, pc_what_6, ke_what_1, ke_what_2, ke_what_3, ke_what_4, ke_what_5, ke_what_6];

var ev_how_1 = "Review Ph3ID to ensure that gaps in SOC are well understood, supplement as required. Use the IEP Playbook to identify and plan for evidence needed to support the development of a scientific narrative and establish belief in the MoA. Leverage pre-/early-clinical results and translational research to establish the value and utility of the MoA, ensuring the IEP includes future link between MoA and clinical outcomes.\n\nDevelop approaches to communicate the MoA in a patient-centric way with a memorable and easy to understand analogy (e.g., CAR-T reengineers cells to be cancer fighting machines) to support clinical trial recruitment and education. \n\nEstablish partnerships with professional societies, research centers, universities, etc. to build confidence and acceptance for new MoA using materials such as the scientific narrative, MoA video, MoA schematic, and KEE presentation deck. Promote ongoing dialogue to assess belief in and excitement about the MoA.";
var ev_how_2 = "Assess the existing MoA narrative (if present) and use the IEP Playbook to identify and plan for evidence needed. Leverage pre-/early-clinical results and translational research to establish the value and utility of the MoA in this patient group. \n\nEstablish partnerships with professional societies, research centers, universities, etc. to build awareness and excitement for use of established MoA in new patient group. \n\nDevelop communication materials to explain why the MoA is transferable to this patient group, including scientific narrative, MoA video, MoA schematic, and KEE presentation deck.";
var ev_how_3 = "Review TPP and Phase 2 data to understand anticipated AEs. Assess competitive landscape with respect to AEs and management. \n\nConduct scenario planning to prepare for various label scenarios including risk of REMS or PASS to identify what evidence is required to support AE management strategies, protocols and identification of at-risk patients. Consider whether another indication for this indication/product with an earlier launch will have addressed this AE concern. \n\nUse the IEP Playbook to identify and plan for evidence needed to support benefit/risk tradeoffs and AE management, including evidence on what prophylactic care may be beneficial, dose titrations and medication holidays to minimize product discontinuation. If prophylactic care is relevant, consider which clinical decision maker would be involved in AE management and how this differs from current patient care pathways.";
var ev_how_4 = "Assess the current understanding of unmet need and determine the key barriers to acceptance of the unmet by clinicians or payers. Use the IEP Playbook to identify and plan for evidence needed to validate and build belief in the unmet need.\n\nCreate a scientific narrative / Value Story to drive belief in the clinical and economic value of the unmet need. Conduct competitive wargaming to understand future competitors in this space.";

var p_how_1 = "Assess how the therapy addresses unmet needs and what types of barriers to acceptance we'll see by access stakeholders. \n\nUse the IEP Playbook to identify and plan for evidence needed in support of the new therapy, and determine what would be missing for it to result in a compelling value story; consider regional/local differences in needs (IEP Step 2). \n\nDetermine the best route for filling the gaps in the value story (IEP Step 3), considering partnerships with local health care systems, professional societies and PAGs to support data generation, and consider internal evidence generation to create the value narrative. Conduct competitive wargaming to understand future competitors in this space.";
var p_how_2 = "If not already done at Ph3ID: Review Dx testing approach from clinical development program, conduct/review PICO assessment and implications for HTA approval. Assess current reimbursement status/likelihood of HTA acceptance for the target patient population, identifying any barriers. Determine whether an alternative testing approach is available and should be pursued in all/select markets to maximize opportunity for favorable reimbursement \n\nUse the IEP Playbook to identify and plan for evidence needed to support HTA, pricing and reimbursement process for chosen Dx testing approach (Dx Pillar 3)\n\nEnsure evidence is available to create a compelling global value story to articulate clinical and economic value of chosen testing approach. Assess whether there is a viable path for diagnostic funding through government and if so, develop public policy strategy to drive efforts.";
var p_how_3 = "If not already done at Ph3ID: conduct/review PICO and implications for HTA approval.\nFor study endpoints that are new, additional, or not widely accepted in major markets, identify what barriers will exist to acceptance (leveraging past internal experience or competitive insights); especially considering different local/regional requirements]\n\nDefine drivers and measures of value of these endpoints to enable acceptance from access stakeholders. Use the IEP Playbook to identify and plan for evidence needed to support value, meaning, and utility of the endpoints, directly addressing possible concerns from access stakeholders across markets.";
var p_how_4 = "If not already done at Ph3ID: conduct/review PICO and implications for HTA approval.\nReview the clinical development plan and clinical development program for the strategy supporting the non-standard elements. Identify existing resources or experiences that can be leveraged to generate access stakeholders' acceptance of non-standard elements of the clinical development program.\n\nIdentify specific barriers to acceptance of the clinical development program that would require additional evidence to overcome. Use the IEP Playbook to identify and plan for evidence needed to ensure acceptance.";
var p_how_5 = "Understand barriers to reimbursement and level of acceptance of advantage of combination access stakeholders.\n\nSource internal input based on recent internal or peer examples to gain an understanding of what is required to gain favorable reimbursement and pricing for Nuvora and external combination products.\n\nUse the IEP Playbook to identify and plan for evidence needed to support reimbursement and appropriate pricing in major markets. (or through HEOR model development)";
var p_how_6 = "Scenario plan potential changes to SoC before launch to assess what impact a change may have on access stakeholder acceptance.\n\nConsult with KEEs or other external experts to identify what additional evidence needs to be generated. Use the IEP Playbook to identify and plan for evidence needed, including an assessment of whether a comparative study should be initiated.\n\nLater, in support of Ph3 data readout, ensure any comparator data generated is included in the publication plan.";

var dx_how_1 = "Review Ph3 ID Dx strategy and identify any existing resources on biomarker clinical relevance and understanding in the market. Evaluate existing evidence of utility and education on the biomarker in other tumor types if available.\n\nUse the IEP Playbook to identify and plan for evidence needed to showcase the clinical utility of the biomarker and regional/geographical differences in prevalence for this specific tumor type.\n\nEstablish partnerships with key influencers and professional societies to develop a narrative articulating the prevalence, value and utility of the biomarker amongst target patient population. (Dx Pillar 2)\n\nIf a biomarker guided label is not intended: Conduct early scenario planning to assess the impact of alternative scenarios that could lead to patient selection or label implications (Dx Pillar 1). Determine which alternative scenarios to prepare for given investment prioritization decisions.\n\ne.g., Medical deliverables (awareness and adoption)";
var dx_how_2 = "Review the clinical development plan to assess availability and likely reimbursement of study CDx in major markets, and supplement assessment as required with regional input. If required/not already available, map out testing/sample journey and leakage points, understanding decision making processes. (Dx Pillar 2)\n\nCommercial Kit Partner Engagement (Dx Pillar 4): In scenarios where use of a centralized lab presents major obstacles to adoption, determine a path toward partnership(s) with kit provider(s) to enable decentralized testing.\n\nTest Availability and Logistics (Dx Pillar 4): Determine degree of behavioral change required of HCPs (e.g., oncologists, pathologists, lab directors, etc.) to enable testing, reporting, and interpretation, including at the country level.\n\nDetermine logistical requirements and implications (turnaround time, shipment, local lab requirements, sample requirements, etc) and how best to enable. Determine country-level requirements on use, shipment and reporting of samples.\n\nEnsure physicians are aware of how to request and interpret test results accurately.\n\nClinical Value and Evidence (Dx Pillar 2): Use the IEP Playbook to identify and plan for evidence needed to showcase the clinical utility of the biomarker in this specific tumor type.\n\nWork with lab partner to ensure actionable test reporting so that physicians are clear on what to do upon receiving the results.\n\ne.g., GDx/SA deliverables";
var dx_how_3 = "Review the clinical development plan to assess current awareness and availability of Dx technology/platform among key markets.\n\nClinical Value and Evidence (Dx Pillar 2): Use the IEP Playbook to identify and plan for evidence needed to showcase the value of the technology/platform for labs to invest in the equipment.\n\nTest Availability and Logistics (Dx Pillar 4): Determine barriers for labs to set up Dx technology. Determine logistical requirements and implications of new technology (turnaround time, sample requirements, etc). Determine country-level requirements on use, installation and maintenance of technology in key markets. Create case for change for Dx labs to invest in new technology equipment, leveraging education, evidence & Dx partnerships to emphasize the value of the new technology.\n\nAwareness and Testing Uptake (Dx Pillar 2): Determine degree of behavioral change required by HCPs. Provide training materials to increase education on how to use new technology. Increase awareness of the technology with pathologists to encourage implementation of the test\n\nEnsure physicians (oncologists) & pathologists understand the technology and how to interpret the test results.\n\ne.g., liquid biopsy rollout";

var pc_how_1 = "If trial is in a new tumor type for Nuvora, consider what education/training on the patient care pathway may support IBT members/Leadership to make strategic decisions.\n\nDiscuss with other Nuvora Brand/Tumor/Disease Area Teams who currently work in this indication to source existing content and insights on the patient pathway and both clinical and non-clinical stakeholders involved in the diagnosis, treatment and management of patients.\n\nUse existing or conduct de novo mapping of the stakeholders and their roles to understand their interactions and coordination of care (e.g., MDTs, new stakeholders, referral patterns, etc.), identify anticipated areas of efficiencies and challenges, and understand existing treatment behavior/mindsets.\n\nBased on inputs from Medical and Commercial Teams (as appropriate), assess whether the existing evidence, current insights, and interactions with KEEs/advocacy are sufficient to develop strategy to address identified gaps and opportunities for each stakeholder group (e.g., education, trainings, etc.). If not, generate additional insights to support patient outcomes.";
var pc_how_2 = "If trial is in a new tumor type for Nuvora, consider what education/training on the patient care pathway may support IBT members/Leadership to make strategic decisions.\n\nUtilizing Ph3ID competitor landscape and leveraging work that may be executed by other Nuvora Brand/Tumor/Disease Area Teams who currently work in this indication, assess if competitor pipeline products (pharma and surgical) or other landscape events may change the patient care pathway.\n\nDevelop a deep understanding of how the pathway may change after approval of new therapies (Nuvora or competitor) (e.g., new standard of care therapy, different sites of care, physicians, diagnostic tests, combinations, AEs, etc.) or other landscape event (e.g., testing modality, new policy, etc.).\n\nConduct scenario workshops to understand potential patient care pathway evolution and strategize ways to optimize or reduce barriers that prevent patients from receiving optimal therapy outcomes. \n\nIdentify expected milestone market events from Ph3 initiation to first launch market that may impact trial/indication.\n\nAssess the need to repeat scenario planning reactively with each new market event e.g., changes to screening or therapy guidelines.";
var pc_how_3 = "Use existing from e.g., Ph3 ID pack or develop de novo patient care pathway map to identify changes to sites of care, touchpoints, stakeholders and potential future impact on patient experience and care outcomes. \n\nSource insights from Nuvora Brand/Tumor/Disease Area Teams who currently work in this indication. Conduct market research to understand site of care decision making, involvement/role of MDT, drivers of differences in treatment and management by trial site (e.g., due to guidelines).\n\nIdentify evidence needs using the IEP Playbook where relevant, with appropriate Nuvora Teams to lead evidence generation to support patient outcomes with additions or changes to site of care, considerate of multiple stakeholder types.\n\nUse generated evidence to plan and develop communication and educational materials that will support HCPs and patients post regulatory approval, so that patients can successfully navigate the care pathway given the varying sites of care (e.g., through tools or education like patient support programs).";
var pc_how_4 = "Assess any barriers or changes to how a patient will be identified for this trial regimen, source input from other other Nuvora Brand/Tumor/Disease Area Teams working in this indication if available.\n\nRefer to Diagnostics Pillar DX2 and DX3 and if relevant/not already available, map out testing/sample journey and leakage points, understanding decision making processes, available technology, turnaround time etc., at each site of care where diagnosis or treatment could be delivered.\n\nUnderstand potential gaps or unmet needs in HCP recognition and identification of patient subpopulation type and then strategize opportunities (e.g., educational) to support HCPs so that patients can successfully navigate the care pathway following regulatory approval.\n\nRefer to diagnostic market shaping activities and assess if these sufficiently cover the evidence, capabilities, communication and educational materials required to support patient identification. If additional is required work with appropriate Diagnostic and Medical Teams to develop.";
var pc_how_5 = "Map current approaches to patient treatment and management (from patient and HCP-centric perspectives) to identify challenges, barriers and opportunities (e.g., education on the new route of administration post-launch after regulatory approval). \n\nCreate stakeholder maps based on treatment preferences and underlying behavioral factors to identify gaps in current vs. future treatment approach. Use learnings to create strategies to build awareness, conduct training, and education; Note: stakeholders can include even those beyond who are responsible for prescribing, such as those who play a role in managing or guiding patients through the pathway or referrals, like MD specialists, support staff, nurses, social workers, etc.\n\nIdentify what training/education or other support is needed for clinical stakeholders treating and managing patients with this therapy post approval. Assess if any additional evidence is needed to support this using the IEP Playbook. Appropriate Nuvora Teams to lead evidence generation e.g., medical for clinical evidence.\n\nDevelop tools, communication and education materials that will be deployed following regulatory approval  to support changes to treatment and management, obtain insights from KEEs as appropriate.";
var pc_how_6 = "Create a treatment center map to understand how different sites of care (community vs academic institutions) deliver care today. Collaborate with Local Market Nuvora Teams as necessary to understand geographical diversity across sites of care, regarding patient demographics and market-specific competitor or landscape dynamics.\n\nCollaborate with market representatives on IBT to better understand internal insights on archetypal centers in key markets. Assess what additional resources, infrastructure, clinical stakeholder education/training may be needed based on the requirements of the treatment regimen (e.g., new treatment modality required for CAR-T, testing resources, screening, policy and treatment administration capabilities). If any policy barriers are identified, please refer to KAP6.\n\nIdentify any additional evidence needs beyond Ph3 trial using the IEP Playbook to support sites of care. Appropriate Nuvora Teams to lead evidence generation.";

var ke_how_1 = "Partner with Nuvora Teams (e.g., Advocacy, other Brand, Tumor or Disease Area Teams) who have experience in this treatment setting to understand existing KEE relationships and whether additional are needed.\n\nIdentify relevant clinical stakeholders for this indication through developing a stakeholder map across patient care pathway phases (diagnosis, referral, prescription and management). \n\nIdentify which clinical guidelines key stakeholders use to inform treatment choices today. Assess if there's an opportunity to provide education or raise awareness (deployed after regulatory approval) about care gaps or unmet patient needs (e.g., new patient sub-type).\n\nDevelop a map of existing and new KEE profiles, classified by strength of current relationship (e.g., defined by a metric like amount of experience working together, but not based on potential value or volume of Nuvora sales), level of global impact (considering expertise and communication skills, local vs. global network), and potential role they could play as KEE (e.g., podium presentations, peer-to-peer education). Consider diversity in institution types, perspectives, backgrounds, ethnicities, influence types - e.g., rising stars vs. established KEEs, etc.\n\nDevelop interaction strategy (including social listening) and individualized plans to understand KEE perceptions to endpoints from each clinical stakeholder group spanning from Ph3ID to launch. Incorporate potential touchpoints based on market shaping tasks from other pillars such as scientific narrative development; Note: Trial data to be discussed with KEEs in accordance with Nuvora policy guardrails.";
var ke_how_2 = "Partner with Nuvora Teams (e.g., Advocacy, other brand, tumor or disease area teams) who have experience in this treatment setting to gain input on MoA sentiment.\n\nHypothesize potential reactions to the trial and identify which aspects to share with KEEs for reactions e.g., trial design, endpoint data, patient types, etc.\n\nIdentify which KEEs to engage with early in the trial period to solicit feedback on the data endpoints and scientific narrative, ensuring a diverse representation of perspectives.\n\nFor prioritized KEEs, plan potential interactions to help advance IBT's understanding of tumor area and indication. Generally, this will start early in the Ph3 trial period and increase in frequency as appropriate closer to launch.\n\nCreate a mechanism by which KEE feedback can be collected and then leveraged by Nuvora for any necessary further actioning (as appropriate and compliantly within launch timeline).\n\nMedical Team to work closely with KEEs to develop the scientific narrative that needs to be communicated following regulatory approval and ensure Nuvora Commercial and Medical Teams are looped in to ensure seamless transition into launch planning communications drafting.";
var ke_how_3 = "Leverage Nuvora knowledge, 1:1 discussions and AdBoards to understand KEEs point of view on scientific rationale and narrative for MoA/MoA combination and trial design.\n\nMedical Team to identify key attributes/elements of MoA, regimen/trial etc., that KEEs resonate with, leveraging translational or early clinical research (if available) where appropriate to support discussions.\n\nFor areas KEEs do not resonate with, understand reasons for uncertainty, disagreement/challenge and what evidence/data can be generated to build belief and understanding in trial/indication (e.g., understand what products/combination of products they don't believe in). If available use translational or early clinical research as part of evidence pack to discuss scientific rationale with KEEs. \n\nMedical Team to use IEP Playbook to assess if additional data/evidence needs to be generated.\n\nIdentify opportunities for information gathering and medical discussions with KEEs from Ph3 initiation to readout, ensuring interactions are aligned with approved guidelines and focused on educational needs and scientific exchange due to data/trial outcomes.";
var ke_how_4 = "Identify which scientific/medical societies are relevant based on clinical specialties that will refer, prescribe regimen and/or manage patients (leverage stakeholder map as needed). \n\nPartner with Nuvora Corporate Affairs and Local Market Teams to understand what existing interactions are taking place.\n\nBuild/update profiles to understand society objectives, events/congresses, types of support and work they do on screening or treatment guidelines, training and education.\n\nAssess if and when collaboration with scientific/medical societies would be beneficial to Nuvora's strategic objectives for trial/indication. As required develop strategies to collaborate and support societies on projects aligned with our indication needs, fostering partnership.\n\nDevelop a set of objectives and a strategy to discuss with societies, by first identifying educational and training needs among clinicians, and then formulating a plan to develop the necessary materials (for deployment after regulatory approval).";
var ke_how_5 = "Understand the role that PAGs play in the indication, their advocacy on e.g., screening, guidelines, healthcare policy, or reimbursement and how peer companies are currently interacting with PAGs. \n\nPartner with Nuvora Patient Engagement, Corporate Affairs and Local Market Teams to identify existing PAG relationships (e.g., from other IBTs). Assess current level of support, and identify whether additional relationships (e.g., local community relationships, ex-US markets, etc.) are needed for the indication.\n\nPartner with Nuvora Patient Engagement and Corporate Affairs Teams to build a PAG landscape map to identify most important PAGs for trial assessing PAG diversity and geographic spread. Develop profiles for most important PAGs to better understand their objectives and opportunities for collaboration. Develop interaction strategy mapping touchpoints from PH3ID to launch. \n\nIf relevant, establish partnerships with high priority PAGs pre-launch to develop awareness building activities, education and support services that will improve patient experience after regulatory approval.\n\nIdentify evidence needs using the IEP Playbook where relevant, with appropriate Team to lead evidence generation required to support patient needs.";
var ke_how_6 = "Partner with Nuvora Teams (e.g., Advocacy, Policy, Government Affairs Teams within key markets) who work in this indication to understand the potential policy barriers and enablers across the full patient care pathway (e.g., policy related to diagnostic testing,  screening, access to treatment/high quality care, etc.). Where relevant consult Tumor Leadership Plan (TLP) for any ongoing tumor level activities.\n\nPartner with Policy/Corporate Affairs Nuvora Teams to build policy landscape map for major markets. Create calendar of key deadlines for annual policy renewals (e.g., renewals of national cancer care plans). \n\nAppropriate teams to identify evidence needs using the IEP Playbook and generate evidence in support of raising awareness and educating on policy barriers affecting optimal care of patients in this indication. Work with advocacy groups to develop unbranded educational campaigns to advance patient care in indication.\n\nShare findings with teams running opportunity assessments to re-evaluate feasibility of indication launch in key market.\n\nAssess the potential of joining, forming, or collaborating with a cross-industry coalition or partnership to advocate for patient-centric policy changes, such as inclusion of routine screening in tumor area.";

var how = [ev_how_1, ev_how_2, ev_how_3, ev_how_4, p_how_1, p_how_2, p_how_3, p_how_4, p_how_5, p_how_6, dx_how_1, dx_how_2, dx_how_3, pc_how_1, pc_how_2, pc_how_3, pc_how_4, pc_how_5, pc_how_6, ke_how_1, ke_how_2, ke_how_3, ke_how_4, ke_how_5, ke_how_6];

var d_sq = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
var d_what = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
var d_how = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
var pillar = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];
var pillar_name = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];

// Pillar name
var j = 0;
var k = 0;

var a = 0;
var b = 0;
var c = 0;
var d = 0;
var e = 0;

var a1 = false;
var b1 = false;
var c1 = false;
var d1 = false;
var e1 = false;

for (var n = 0; n < 25; n++) {
    if (n < 4 && response[n] == 1) {
        pillar[k] = "Evidence Generation";
        pillar_name[a] = "Evidence Generation";
        k++;
    }

    if (n >= 4 && n < 10 && response[n] == 1) {
        if(!b1) {
        b=k;
        b1=true;
        }
        pillar[k] = "Payer Planning & Evidence";
        pillar_name[b] = "Payer Planning & Evidence";
        k++;
    }
    
    if (n >= 10 && n < 13 && response[n] == 1) {
        if(!c1) {
        c=k;
        c1=true;
        }
        pillar[k] = "Diagnostics";
        pillar_name[c] = "Diagnostics";
        k++;
    }
    
    if (n >= 13 && n < 19 && response[n] == 1) {
        if(!d1) {
        d=k;
        d1=true;
        }
        pillar[k] = "Patient Care Pathway";
        pillar_name[d] = "Patient Care Pathway";
        k++;

    }

    if (n >= 19 && n < 25 && response[n] == 1) {
        if(!e1) {
        e=k;
        e1=true;
        }
        pillar[k] = "KEE, Advocacy, & Policy";
        pillar_name[e] = "KEE, Advocacy, & Policy";
        k++;
    }

    
}

for (var i = 0; i < 25; i++) {
    if (response[i] == 1) {
        d_sq[j] = sq[i];
        d_what[j] = what[i];
        d_how[j] = how[i];

        j++;
    }
}

player.SetVar("sq_1", d_sq[0]);
player.SetVar("sq_2", d_sq[1]);
player.SetVar("sq_3", d_sq[2]);
player.SetVar("sq_4", d_sq[3]);
player.SetVar("sq_5", d_sq[4]);
player.SetVar("sq_6", d_sq[5]);
player.SetVar("sq_7", d_sq[6]);
player.SetVar("sq_8", d_sq[7]);
player.SetVar("sq_9", d_sq[8]);
player.SetVar("sq_10", d_sq[9]);
player.SetVar("sq_11", d_sq[10]);
player.SetVar("sq_12", d_sq[11]);
player.SetVar("sq_13", d_sq[12]);
player.SetVar("sq_14", d_sq[13]);
player.SetVar("sq_15", d_sq[14]);
player.SetVar("sq_16", d_sq[15]);
player.SetVar("sq_17", d_sq[16]);
player.SetVar("sq_18", d_sq[17]);
player.SetVar("sq_19", d_sq[18]);
player.SetVar("sq_20", d_sq[19]);
player.SetVar("sq_21", d_sq[20]);
player.SetVar("sq_22", d_sq[21]);
player.SetVar("sq_23", d_sq[22]);
player.SetVar("sq_24", d_sq[23]);
player.SetVar("sq_25", d_sq[24]);

player.SetVar("what_1", d_what[0]);
player.SetVar("what_2", d_what[1]);
player.SetVar("what_3", d_what[2]);
player.SetVar("what_4", d_what[3]);
player.SetVar("what_5", d_what[4]);
player.SetVar("what_6", d_what[5]);
player.SetVar("what_7", d_what[6]);
player.SetVar("what_8", d_what[7]);
player.SetVar("what_9", d_what[8]);
player.SetVar("what_10", d_what[9]);
player.SetVar("what_11", d_what[10]);
player.SetVar("what_12", d_what[11]);
player.SetVar("what_13", d_what[12]);
player.SetVar("what_14", d_what[13]);
player.SetVar("what_15", d_what[14]);
player.SetVar("what_16", d_what[15]);
player.SetVar("what_17", d_what[16]);
player.SetVar("what_18", d_what[17]);
player.SetVar("what_19", d_what[18]);
player.SetVar("what_20", d_what[19]);
player.SetVar("what_21", d_what[20]);
player.SetVar("what_22", d_what[21]);
player.SetVar("what_23", d_what[22]);
player.SetVar("what_24", d_what[23]);
player.SetVar("what_25", d_what[24]);

player.SetVar("how_1", d_how[0]);
player.SetVar("how_2", d_how[1]);
player.SetVar("how_3", d_how[2]);
player.SetVar("how_4", d_how[3]);
player.SetVar("how_5", d_how[4]);
player.SetVar("how_6", d_how[5]);
player.SetVar("how_7", d_how[6]);
player.SetVar("how_8", d_how[7]);
player.SetVar("how_9", d_how[8]);
player.SetVar("how_10", d_how[9]);
player.SetVar("how_11", d_how[10]);
player.SetVar("how_12", d_how[11]);
player.SetVar("how_13", d_how[12]);
player.SetVar("how_14", d_how[13]);
player.SetVar("how_15", d_how[14]);
player.SetVar("how_16", d_how[15]);
player.SetVar("how_17", d_how[16]);
player.SetVar("how_18", d_how[17]);
player.SetVar("how_19", d_how[18]);
player.SetVar("how_20", d_how[19]);
player.SetVar("how_21", d_how[20]);
player.SetVar("how_22", d_how[21]);
player.SetVar("how_23", d_how[22]);
player.SetVar("how_24", d_how[23]);
player.SetVar("how_25", d_how[24]);

player.SetVar("pillar_1", pillar[0]);
player.SetVar("pillar_2", pillar[1]);
player.SetVar("pillar_3", pillar[2]);
player.SetVar("pillar_4", pillar[3]);
player.SetVar("pillar_5", pillar[4]);
player.SetVar("pillar_6", pillar[5]);
player.SetVar("pillar_7", pillar[6]);
player.SetVar("pillar_8", pillar[7]);
player.SetVar("pillar_9", pillar[8]);
player.SetVar("pillar_10", pillar[9]);
player.SetVar("pillar_11", pillar[10]);
player.SetVar("pillar_12", pillar[11]);
player.SetVar("pillar_13", pillar[12]);
player.SetVar("pillar_14", pillar[13]);
player.SetVar("pillar_15", pillar[14]);
player.SetVar("pillar_16", pillar[15]);
player.SetVar("pillar_17", pillar[16]);
player.SetVar("pillar_18", pillar[17]);
player.SetVar("pillar_19", pillar[18]);
player.SetVar("pillar_20", pillar[19]);
player.SetVar("pillar_21", pillar[20]);
player.SetVar("pillar_22", pillar[21]);
player.SetVar("pillar_23", pillar[22]);
player.SetVar("pillar_24", pillar[23]);
player.SetVar("pillar_25", pillar[24]);

player.SetVar("pillar_name_1", pillar_name[0]);
player.SetVar("pillar_name_2", pillar_name[1]);
player.SetVar("pillar_name_3", pillar_name[2]);
player.SetVar("pillar_name_4", pillar_name[3]);
player.SetVar("pillar_name_5", pillar_name[4]);
player.SetVar("pillar_name_6", pillar_name[5]);
player.SetVar("pillar_name_7", pillar_name[6]);
player.SetVar("pillar_name_8", pillar_name[7]);
player.SetVar("pillar_name_9", pillar_name[8]);
player.SetVar("pillar_name_10", pillar_name[9]);
player.SetVar("pillar_name_11", pillar_name[10]);
player.SetVar("pillar_name_12", pillar_name[11]);
player.SetVar("pillar_name_13", pillar_name[12]);
player.SetVar("pillar_name_14", pillar_name[13]);
player.SetVar("pillar_name_15", pillar_name[14]);
player.SetVar("pillar_name_16", pillar_name[15]);
player.SetVar("pillar_name_17", pillar_name[16]);
player.SetVar("pillar_name_18", pillar_name[17]);
player.SetVar("pillar_name_19", pillar_name[18]);
player.SetVar("pillar_name_20", pillar_name[19]);
player.SetVar("pillar_name_21", pillar_name[20]);
player.SetVar("pillar_name_22", pillar_name[21]);
player.SetVar("pillar_name_23", pillar_name[22]);
player.SetVar("pillar_name_24", pillar_name[23]);
player.SetVar("pillar_name_25", pillar_name[24]);
}

window.Script16 = function()
{
  var player = GetPlayer();
var text = player.GetVar("TextEntry");

// Create a new document
var printDocument = document.createElement('div');

var currentDate = new Date();
var formattedDate = currentDate.getFullYear() + '-' + (currentDate.getMonth() + 1) + '-' + currentDate.getDate();


var notes_ev = player.GetVar("notes_ev");
var notes_p = player.GetVar("notes_p");
var notes_dx = player.GetVar("notes_dx");
var notes_pc = player.GetVar("notes_pc");
var notes_ke = player.GetVar("notes_ke");


var ibt = player.GetVar("ibt");
var ibt_lead = player.GetVar("ibt_lead");
var ibt_colead = player.GetVar("ibt_colead");
var tumor_area = player.GetVar("tumor_area");
var indication = player.GetVar("indication");
var brands = player.GetVar("brands");
var date = player.GetVar("date");
var tool_owner_name = player.GetVar("tool_owner_name");
var other_name = player.GetVar("other_name");

var title = "MarketShapingPlan_" + ibt + "_" + indication + "_" + date + "_.pdf";
document.title = title;

var Other_contributor_name1 = player.GetVar("Other_contributor_name1");
var Other_contributor_name2 = player.GetVar("Other_contributor_name2");
var Other_contributor_name3 = player.GetVar("Other_contributor_name3");
var Other_contributor_name4 = player.GetVar("Other_contributor_name4");
var Other_contributor_name5 = player.GetVar("Other_contributor_name5");
var Other_contributor_name6 = player.GetVar("Other_contributor_name6");

var other_contributor_function1 = player.GetVar("other_contributor_function1");
var other_contributor_function2 = player.GetVar("other_contributor_function2");
var other_contributor_function3 = player.GetVar("other_contributor_function3");
var other_contributor_function4 = player.GetVar("other_contributor_function4");
var other_contributor_function5 = player.GetVar("other_contributor_function5");
var other_contributor_function6 = player.GetVar("other_contributor_function6");

var other_contri_names = [
    Other_contributor_name1,
    Other_contributor_name2,
    Other_contributor_name3,
    Other_contributor_name4,
    Other_contributor_name5,
    Other_contributor_name6
];

var other_contri_functions = [
    other_contributor_function1,
    other_contributor_function2,
    other_contributor_function3,
    other_contributor_function4,
    other_contributor_function5,
    other_contributor_function6
];

var other_contri_count = 0;

for (var f = 0; f < 6; f++) {
    if (other_contri_names[f] !== "" || other_contri_functions[f] !== "") {
        other_contri_count++;
    }
}

// Now, other_contri_count contains the count of non-empty contributor names and functions.



var ev_1 = player.GetVar("ev_1");
var ev_2 = player.GetVar("ev_2");
var ev_3 = player.GetVar("ev_3");
var ev_4 = player.GetVar("ev_4");

var p_1 = player.GetVar("p_1");
var p_2 = player.GetVar("p_2");
var p_3 = player.GetVar("p_3");
var p_4 = player.GetVar("p_4");
var p_5 = player.GetVar("p_5");
var p_6 = player.GetVar("p_6");

var dx_1 = player.GetVar("dx_1");
var dx_2 = player.GetVar("dx_2");
var dx_3 = player.GetVar("dx_3");

var pc_1 = player.GetVar("pc_1");
var pc_2 = player.GetVar("pc_2");
var pc_3 = player.GetVar("pc_3");
var pc_4 = player.GetVar("pc_4");
var pc_5 = player.GetVar("pc_5");
var pc_6 = player.GetVar("pc_6");

var ke_1 = player.GetVar("ke_1");
var ke_2 = player.GetVar("ke_2");
var ke_3 = player.GetVar("ke_3");
var ke_4 = player.GetVar("ke_4");
var ke_5 = player.GetVar("ke_5");
var ke_6 = player.GetVar("ke_6");

var ev = [ev_1, ev_2, ev_3, ev_4];
var p = [p_1, p_2, p_3, p_4, p_5, p_6];
var dx = [dx_1, dx_2, dx_3];
var pc = [pc_1, pc_2, pc_3, pc_4, pc_5, pc_6];
var ke = [ke_1, ke_2, ke_3, ke_4, ke_5, ke_6];


var priority_1 = player.GetVar("priority_1");
var priority_2 = player.GetVar("priority_2");
var priority_3 = player.GetVar("priority_3");
var priority_4 = player.GetVar("priority_4");
var priority_5 = player.GetVar("priority_5");
var priority_6 = player.GetVar("priority_6");
var priority_7 = player.GetVar("priority_7");
var priority_8 = player.GetVar("priority_8");
var priority_9 = player.GetVar("priority_9");
var priority_10 = player.GetVar("priority_10");
var priority_11 = player.GetVar("priority_11");
var priority_12 = player.GetVar("priority_12");
var priority_13 = player.GetVar("priority_13");
var priority_14 = player.GetVar("priority_14");
var priority_15 = player.GetVar("priority_15");
var priority_16 = player.GetVar("priority_16");
var priority_17 = player.GetVar("priority_17");
var priority_18 = player.GetVar("priority_18");
var priority_19 = player.GetVar("priority_19");
var priority_20 = player.GetVar("priority_20");
var priority_21 = player.GetVar("priority_21");
var priority_22 = player.GetVar("priority_22");
var priority_23 = player.GetVar("priority_23");
var priority_24 = player.GetVar("priority_24");
var priority_25 = player.GetVar("priority_25");


var priority = [priority_1, priority_2, priority_3, priority_4, priority_5, priority_6, priority_7, priority_8, priority_9, priority_10, priority_11, priority_12, priority_13, priority_14, priority_15, priority_16, priority_17, priority_18, priority_19, priority_20, priority_21, priority_22, priority_23, priority_24, priority_25];

var priority_string = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];

for (var i = 0; i < 25; i++) {
    if (priority[i] == 1) {
        priority_string[i] = "Low";
    }

    if (priority[i] == 2) {
        priority_string[i] = "Medium";
    }

    if (priority[i] == 3) {
        priority_string[i] = "High";
    }
}


var sq_1 = player.GetVar("sq_1");
var sq_2 = player.GetVar("sq_2");
var sq_3 = player.GetVar("sq_3");
var sq_4 = player.GetVar("sq_4");
var sq_5 = player.GetVar("sq_5");
var sq_6 = player.GetVar("sq_6");
var sq_7 = player.GetVar("sq_7");
var sq_8 = player.GetVar("sq_8");
var sq_9 = player.GetVar("sq_9");
var sq_10 = player.GetVar("sq_10");
var sq_11 = player.GetVar("sq_11");
var sq_12 = player.GetVar("sq_12");
var sq_13 = player.GetVar("sq_13");
var sq_14 = player.GetVar("sq_14");
var sq_15 = player.GetVar("sq_15");
var sq_16 = player.GetVar("sq_16");
var sq_17 = player.GetVar("sq_17");
var sq_18 = player.GetVar("sq_18");
var sq_19 = player.GetVar("sq_19");
var sq_20 = player.GetVar("sq_20");
var sq_21 = player.GetVar("sq_21");
var sq_22 = player.GetVar("sq_22");
var sq_23 = player.GetVar("sq_23");
var sq_24 = player.GetVar("sq_24");
var sq_25 = player.GetVar("sq_25");

var sq = [sq_1, sq_2, sq_3, sq_4, sq_5, sq_6, sq_7, sq_8, sq_9, sq_10, sq_11, sq_12, sq_13, sq_14, sq_15, sq_16, sq_17, sq_18, sq_19, sq_20, sq_21, sq_22, sq_23, sq_24, sq_25];


var what_1 = player.GetVar("what_1");
var what_2 = player.GetVar("what_2");
var what_3 = player.GetVar("what_3");
var what_4 = player.GetVar("what_4");
var what_5 = player.GetVar("what_5");
var what_6 = player.GetVar("what_6");
var what_7 = player.GetVar("what_7");
var what_8 = player.GetVar("what_8");
var what_9 = player.GetVar("what_9");
var what_10 = player.GetVar("what_10");
var what_11 = player.GetVar("what_11");
var what_12 = player.GetVar("what_12");
var what_13 = player.GetVar("what_13");
var what_14 = player.GetVar("what_14");
var what_15 = player.GetVar("what_15");
var what_16 = player.GetVar("what_16");
var what_17 = player.GetVar("what_17");
var what_18 = player.GetVar("what_18");
var what_19 = player.GetVar("what_19");
var what_20 = player.GetVar("what_20");
var what_21 = player.GetVar("what_21");
var what_22 = player.GetVar("what_22");
var what_23 = player.GetVar("what_23");
var what_24 = player.GetVar("what_24");
var what_25 = player.GetVar("what_25");

var what = [what_1, what_2, what_3, what_4, what_5, what_6, what_7, what_8, what_9, what_10, what_11, what_12, what_13, what_14, what_15, what_16, what_17, what_18, what_19, what_20, what_21, what_22, what_23, what_24, what_25];


var how_1 = player.GetVar("how_1");
var how_2 = player.GetVar("how_2");
var how_3 = player.GetVar("how_3");
var how_4 = player.GetVar("how_4");
var how_5 = player.GetVar("how_5");
var how_6 = player.GetVar("how_6");
var how_7 = player.GetVar("how_7");
var how_8 = player.GetVar("how_8");
var how_9 = player.GetVar("how_9");
var how_10 = player.GetVar("how_10");
var how_11 = player.GetVar("how_11");
var how_12 = player.GetVar("how_12");
var how_13 = player.GetVar("how_13");
var how_14 = player.GetVar("how_14");
var how_15 = player.GetVar("how_15");
var how_16 = player.GetVar("how_16");
var how_17 = player.GetVar("how_17");
var how_18 = player.GetVar("how_18");
var how_19 = player.GetVar("how_19");
var how_20 = player.GetVar("how_20");
var how_21 = player.GetVar("how_21");
var how_22 = player.GetVar("how_22");
var how_23 = player.GetVar("how_23");
var how_24 = player.GetVar("how_24");
var how_25 = player.GetVar("how_25");

var how = [how_1, how_2, how_3, how_4, how_5, how_6, how_7, how_8, how_9, how_10, how_11, how_12, how_13, how_14, how_15, how_16, how_17, how_18, how_19, how_20, how_21, how_22, how_23, how_24, how_25];


var ownername1 = player.GetVar("ownername1");
var ownername2 = player.GetVar("ownername2");
var ownername3 = player.GetVar("ownername3");
var ownername4 = player.GetVar("ownername4");
var ownername5 = player.GetVar("ownername5");
var ownername6 = player.GetVar("ownername6");
var ownername7 = player.GetVar("ownername7");
var ownername8 = player.GetVar("ownername8");
var ownername9 = player.GetVar("ownername9");
var ownername10 = player.GetVar("ownername10");
var ownername11 = player.GetVar("ownername11");
var ownername12 = player.GetVar("ownername12");
var ownername13 = player.GetVar("ownername13");
var ownername14 = player.GetVar("ownername14");
var ownername15 = player.GetVar("ownername15");
var ownername16 = player.GetVar("ownername16");
var ownername17 = player.GetVar("ownername17");
var ownername18 = player.GetVar("ownername18");
var ownername19 = player.GetVar("ownername19");
var ownername20 = player.GetVar("ownername20");
var ownername21 = player.GetVar("ownername21");
var ownername22 = player.GetVar("ownername22");
var ownername23 = player.GetVar("ownername23");
var ownername24 = player.GetVar("ownername24");
var ownername25 = player.GetVar("ownername25");

var ownername = [ownername1, ownername2, ownername3, ownername4, ownername5, ownername6, ownername7, ownername8, ownername9, ownername10, ownername11, ownername12, ownername13, ownername14, ownername15, ownername16, ownername17, ownername18, ownername19, ownername20, ownername21, ownername22, ownername23, ownername24, ownername25];

var ownerfunction1 = player.GetVar("ownerfunction1");
var ownerfunction2 = player.GetVar("ownerfunction2");
var ownerfunction3 = player.GetVar("ownerfunction3");
var ownerfunction4 = player.GetVar("ownerfunction4");
var ownerfunction5 = player.GetVar("ownerfunction5");
var ownerfunction6 = player.GetVar("ownerfunction6");
var ownerfunction7 = player.GetVar("ownerfunction7");
var ownerfunction8 = player.GetVar("ownerfunction8");
var ownerfunction9 = player.GetVar("ownerfunction9");
var ownerfunction10 = player.GetVar("ownerfunction10");
var ownerfunction11 = player.GetVar("ownerfunction11");
var ownerfunction12 = player.GetVar("ownerfunction12");
var ownerfunction13 = player.GetVar("ownerfunction13");
var ownerfunction14 = player.GetVar("ownerfunction14");
var ownerfunction15 = player.GetVar("ownerfunction15");
var ownerfunction16 = player.GetVar("ownerfunction16");
var ownerfunction17 = player.GetVar("ownerfunction17");
var ownerfunction18 = player.GetVar("ownerfunction18");
var ownerfunction19 = player.GetVar("ownerfunction19");
var ownerfunction20 = player.GetVar("ownerfunction20");
var ownerfunction21 = player.GetVar("ownerfunction21");
var ownerfunction22 = player.GetVar("ownerfunction22");
var ownerfunction23 = player.GetVar("ownerfunction23");
var ownerfunction24 = player.GetVar("ownerfunction24");
var ownerfunction25 = player.GetVar("ownerfunction25");

var ownerfunction = [ownerfunction1, ownerfunction2, ownerfunction3, ownerfunction4, ownerfunction5, ownerfunction6, ownerfunction7, ownerfunction8, ownerfunction9, ownerfunction10, ownerfunction11, ownerfunction12, ownerfunction13, ownerfunction14, ownerfunction15, ownerfunction16, ownerfunction17, ownerfunction18, ownerfunction19, ownerfunction20, ownerfunction21, ownerfunction22, ownerfunction23, ownerfunction24, ownerfunction25];


var ev_count = 0;
var p_count = 0;
var dx_count = 0;
var pc_count = 0;
var ke_count = 0;

var j = 0;


var d_ev_sq = ["", "", "", ""];
var d_ev_what = ["", "", "", ""];
var d_ev_how = ["", "", "", ""];
var d_ev_priority = ["", "", "", ""];
var d_ev_owner = ["", "", "", ""];
var d_ev_ownerf = ["", "", "", ""];


for (var a = 0; a < 4; a++) {
    if (ev[a] == 1) {
        d_ev_sq[ev_count] = sq[j];
        d_ev_what[ev_count] = what[j];
        d_ev_how[ev_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_ev_priority[ev_count] = priority_string[j];
        d_ev_owner[ev_count] = ownername[j];
        d_ev_ownerf[ev_count] = ownerfunction[j];
        
        ev_count++;
        j++;
    }
}




var d_p_sq = ["", "", "", "", "", ""];
var d_p_what = ["", "", "", "", "", ""];
var d_p_how = ["", "", "", "", "", ""];
var d_p_priority = ["", "", "", "", "", ""];
var d_p_owner = ["", "", "", "", "", ""];
var d_p_ownerf = ["", "", "", "", "", ""];

for (var b = 0; b < 6; b++) {
    if (p[b] == 1) {
        d_p_sq[p_count] = sq[j];
        d_p_what[p_count] = what[j];
        d_p_how[p_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_p_priority[p_count] = priority_string[j];
        d_p_owner[p_count] = ownername[j];
        d_p_ownerf[p_count] = ownerfunction[j];
        
        p_count++;
        j++;
    }
}



var d_dx_sq = ["", "", ""];
var d_dx_what = ["", "", ""];
var d_dx_how = ["", "", ""];
var d_dx_priority = ["", "", ""];
var d_dx_owner = ["", "", ""];
var d_dx_ownerf = ["", "", ""];

for (var c = 0; c < 3; c++) {
    if (dx[c] == 1) {
        d_dx_sq[dx_count] = sq[j];
        d_dx_what[dx_count] = what[j];
        d_dx_how[dx_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_dx_priority[dx_count] = priority_string[j];
        d_dx_owner[dx_count] = ownername[j];
        d_dx_ownerf[dx_count] = ownerfunction[j];
        
        dx_count++;
        j++;
    }
}



var d_pc_sq = ["", "", "", "", "", ""];
var d_pc_what = ["", "", "", "", "", ""];
var d_pc_how = ["", "", "", "", "", ""];
var d_pc_priority = ["", "", "", "", "", ""];
var d_pc_owner = ["", "", "", "", "", ""];
var d_pc_ownerf = ["", "", "", "", "", ""];

for (var d = 0; d < 6; d++) {
    if (pc[d] == 1) {
        d_pc_sq[pc_count] = sq[j];
        d_pc_what[pc_count] = what[j];
        d_pc_how[pc_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_pc_priority[pc_count] = priority_string[j];
        d_pc_owner[pc_count] = ownername[j];
        d_pc_ownerf[pc_count] = ownerfunction[j];
        
        pc_count++;
        j++;
    }
}



var d_ke_sq = ["", "", "", "", "", ""];
var d_ke_what = ["", "", "", "", "", ""];
var d_ke_how = ["", "", "", "", "", ""];
var d_ke_priority = ["", "", "", "", "", ""];
var d_ke_owner = ["", "", "", "", "", ""];
var d_ke_ownerf = ["", "", "", "", "", ""];

for (var e = 0; e < 6; e++) {
    if (ke[e] == 1) {
        d_ke_sq[ke_count] = sq[j];
        d_ke_what[ke_count] = what[j];
        d_ke_how[ke_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_ke_priority[ke_count] = priority_string[j];
        d_ke_owner[ke_count] = ownername[j];
        d_ke_ownerf[ke_count] = ownerfunction[j];
        
        
        ke_count++;
        j++;
    }
}





// ...


printDocument.innerHTML = `


<html>
    <head>
        <title>${title}</title>
        
        
<style type="text/css" media="print">


 
    * {
        -webkit-print-color-adjust: exact !important; /*Chrome, Safari */
        color-adjust: exact !important;  /*Firefox*/
    }



body {
      font-family: 'Helvetica Neue Light', sans-serif;
    }



            h1 {
                color: #3498DB;
                font-size: 12px;
            }

            h2 {
                color: #2ECC71;
                font-size: 12px;
            }

        .grey-rounded-rectangle {
        background-color: #EBEFEE;
        padding: 10px; /* Add padding to give space for text */
        margin-top: 10px;
        margin-bottom: 10px;
        
        }



        /* Style for the text inside the grey rounded rectangle */
        .rectangle-text-inside {
        color: #000000; /* Text color */
        font-size: 12px; /* Adjust font size as needed */
        }
            

        .bold-text{
            font-weight: bold;
        }


            .profile_rectangle-container {
                margin-top: 20px;
                width: 100%;
                font-size: 12px;
            }

            .profile_rectangle {
                background-color: #233A9F;            
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
            }

            .intro_rectangle {
                background-color: #233A9F;            
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                page-break-before: always;
            }

            .profile_table {                
                width: 100%;
                border-collapse: collapse;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }


            .profile_table td {
                border: 1px solid #ECF0F1;
                padding: 5px;
                text-align: left;
                font-size: 12px;
                height: 30px;
            }

            .profile_table tr:nth-child(even) {
                background-color: #EBEFEE;
                font-size: 12px;
            }

            .profile_table tr:nth-child(odd) {
                background-color: #FFFFFF;
                font-size: 12px;
            }



            .other_table {                
                width: 100%;
                border-collapse: collapse;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }


            .other_table td {
                border: 1px solid #ECF0F1;
                padding: 5px;
                text-align: left;
                font-size: 12px;
                min-height:100px ;
            }

            .other_table tr:nth-child(even) {
                background-color: #EBEFEE;
                font-size: 12px;
                min-height:100px ;
            }

            .other_table tr:nth-child(odd) {
                background-color: #FFFFFF;
                font-size: 12px;
                min-height:100px ;
            }

            table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 5px;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }

            th, td {
                border: 1px solid #000000;
                padding: 5px;
                text-align: left;
                font-size: 12px;
            }

            th {
                background-color: #F0AB00;
                color: #FFFFFF;
                font-size: 12px;
                
                
            }

            tr {
                background-color: #FFFFFF;                
                font-size: 12px;
            }
            
            
            th:nth-child(1),
            td:nth-child(1) {
                width: 20%; /* Adjust the width as needed */
            }

            th:nth-child(2),
            td:nth-child(2) {
                width: 22%; /* Adjust the width as needed */
            }

            th:nth-child(3),
            td:nth-child(3) {
                width: 38%; /* Adjust the width as needed */
            }

            th:nth-child(4),
            td:nth-child(4) {
                width: 12%; /* Adjust the width as needed */
            }

            th:nth-child(5),
            td:nth-child(5) {
                width: 8%; /* Adjust the width as needed */
            }
            

            .header {
                display: flex;
                align-items: center;
                justify-content: center;
                margin-top: 0;
                background-color: #233A9F;
                text-align: center;
                margin-bottom: 20px;
                height: 30px;
                position: relative;                
                /* Add more styles as needed, e.g., padding, font color */
            }

            .header-h4{
                color: white;
                font-family: 'Lexia Light', sans-serif;
            }

            .pdf-icon-container {
                position: absolute;
                top: 50%;
                left: 10px;
                transform: translateY(-50%);
            }

            .pdf-icon {
                color: #FFFFFF;
                font-size: 20px;
                /* Add any additional styles for the PDF icon */
            }

            .rectangle-container {
                margin-top: 20px;
                width: 25%;
                margin-bottom: 10px;
                font-size: 12px;
            }

            .rectangle {
                background-color: #F0AB00;            
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                page-break-before: always;
            }

            .rectangle-text {
                color: white;
                font-
                size: 12px;
            }

            .first-table {
                margin-top: 5px;
                width: 100%;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }

            .first-table th {
                background-color: #F0AB00;
                color: #FFFFFF;
                font-size: 12px;
                
            }

            .first-table tr {
                background-color: #FFFFFF;
                font-size: 12px;
            }


            .first-table td {
                padding: 5px;
                text-align: left;
                font-size: 12px;
            }


            .second-rectangle {
                background-color: #233A9F;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                margin-top: 30px;
                page-break-before: always;
            }

            

            /* Styles for the second table */
            .second-table {
                margin-top: 5px;
                width: 100%;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }

            .second-table th {
                background-color: #233A9F;
                color: #FFFFFF;
                font-size: 12px;
            }

            .second-table tr {
                background-color: #FFFFFF;
                font-size: 12px;
            }


            .second-table td {
                padding: 5px;
                text-align: left;
                font-size: 12px;
            }



            .third-rectangle {
                background-color: #003865;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                margin-top: 30px;
                page-break-before: always;
            }



            .third-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
            }            


            .third-table th {
            background-color: #003865;
            color: #FFFFFF;
            font-size: 12px;
        }

        .third-table tr {
            background-color: #FFFFFF;
            font-size: 12px;
        }

        .third-table td {
            padding: 5px;
            text-align: left;
            font-size: 12px;
        }




        .fourth-rectangle {
                background-color: #20E8DC;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                margin-top: 30px;
                page-break-before: always;
            }

        /* Fourth Table Styles */
        .fourth-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
        }

        .fourth-table th {
            background-color: #20E8DC;
            color: #FFFFFF;
            font-size: 12px;
        }

        .fourth-table tr {
            background-color: #FFFFFF;
            font-size: 12px;
        }

        .fourth-table td {
            padding: 5px;
            text-align: left;
            font-size: 12px;


        }


        .fifth-rectangle {
                background-color: #122163;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                margin-top: 30px;
                page-break-before: always;
            }
        
        
        /* Fifth Table Styles */
        .fifth-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
        }

        .fifth-table th {
            background-color: #122163;
            color: #FFFFFF;
            font-size: 12px;
        }

        .fifth-table tr {
            background-color: #FFFFFF;
            font-size: 12px;
        }

        .fifth-table td {
            padding: 5px;
            text-align: left;
            font-size: 12px;


        }

            .transparent-block {
            width: 100%;
            height: 25px;
            background-color: transparent; /* Semi-transparent red */

            }

            .container {
      width: 95%;
      margin: 0 auto; /* Center the container horizontally */
      display: flex;
      align-items: center;
      justify-content: center; /* Center the content horizontally */
    }
    .arrow-rectangle {
      position: relative;
      width: 500px;
      height: 30px;
      background-color: #9AB4F7;
      border-radius: 10px;
      margin-right: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #FFFFFF;
      font-size: 12px;
    }

    
    
     
    .arrow-rectangle:nth-child(1) {
    background-color: #98B2FA;
    }
    .arrow-rectangle:nth-child(3){
    background-color: #98B2FA;
    }
    .arrow-rectangle:nth-child(5){
        background-color: #233A9F; /* Set the background color for the 3rd rectangle */
    border: 2px dashed #FFFFFF; /* Add a dashed white border for a unique look */
    box-shadow: 0 0 10px rgba(255, 255, 255, 0.8); /* Add a subtle shadow effect */
}
    .arrow-rectangle:nth-child(7){
    background-color: #20E8DC;
    }
    .arrow-rectangle:nth-child(9){
    background-color: #122163;
    }


    .arrow {
      width: 40px;
      height: 20px;
      background-color: #98B2FA;
      margin-right: 20px;
      clip-path: polygon(0 0, 100% 0, 50% 100%);
      top: 50%;
      left: calc(100% + 5px);
      transform: rotate(270deg);
    }



    ol {
      list-style-type: decimal; /* Set numeric bullet points */
      font-size: 12px;
    }

    li {
      margin-bottom: 10px; /* Adjust spacing between points if needed */
      
    }


    .text-below {
      text-align: center;
      font-size: 12px;
      margin-top: 10px; /* Adjust the margin for spacing */
    }

    .comment-box-1{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }
    .comment-box-2{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }
    .comment-box-3{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }
    .comment-box-4{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }
    .comment-box-5{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }

    .subhead{
        margin-top: 5px;
        font-size: 12px;
        font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
        color: #233A9F;
        text-decoration: underline;
        font-weight: bold;
    }


    .resource_centre {
    background-color: #233A9F;
    height: 30px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: bold;
    color: white;
    margin-top: 30px;
    width: 25vw;
    }

    .plan-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
            border-collapse: collapse;
        }

        .plan-table th, .plan-table td {
            padding: 5px;
            text-align: left;
            font-size: 12px;
            width: 20%;
        }

        .plan-table th:nth-child(1) {
            background-color: #233A9F; /* Blue color for the first header cell */
            color: #FFFFFF;

        }

        .plan-table th:nth-child(2) {
            background-color: #3C58B7; /* Red color for the second header cell */
            color: #FFFFFF;

        }

        .plan-table th:nth-child(3) {
            background-color: #6680CA; /* Green color for the third header cell */
            color: #FFFFFF;
            border: 2px solid #3D5FF4;

        }

        .plan-table th:nth-child(4) {
            background-color: #97AADB; /* Orange color for the fourth header cell */
            color: #FFFFFF;

        }

        .plan-table th:nth-child(5) {
            background-color: #D7D1E5; /* Orange color for the fourth header cell */
            color: #FFFFFF;

        }

        .plan-table tr {
            background-color: #FFFFFF; /* Light yellow background for table rows */
            color: #000000;
        }

        .plan-table td{
            vertical-align: top;
        }

        .plan-table td:nth-child(3) {
            border: 2px solid #3D5FF4; /* Red border to highlight the third column cells */
        }

        .downward-triangle-container {
            display: flex;
            justify-content: center;
            margin-bottom: 10px;
        }
        .downward-triangle {
            width: 0;
            height: 0;
            border-left: 10px solid transparent;
            border-right: 10px solid transparent;
            border-top: 15px solid #3D5FF4; /* Set the color of the triangle */
        }

        .point-text-container{
            display: flex;
            justify-content: center;
            margin-bottom: 5px;
        }

        .point-text{
            text-align: centre;
            font-size: 12px;
        }

        .grey-dot{
            color : #EBEFEE
        }



        .table tbody tr,
.second-table tbody tr,
.third-table tbody tr,
.fourth-table tbody tr,
.fifth-table tbody tr {
    page-break-inside: avoid;
}



    .pillar-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
            border-collapse: collapse;
        }

        .pillar-table th, .pillar-table td {
            padding: 5px;
            text-align: center;
            font-size: 12px;
            width: 20%;
        }

        .pillar-table th:nth-child(1) {
            background-color: #F0AB00; /* Blue color for the first header cell */
            color: #FFFFFF;

        }

        .pillar-table th:nth-child(2) {
            background-color: #233A9F; /* Red color for the second header cell */
            color: #FFFFFF;

        }

        .pillar-table th:nth-child(3) {
            background-color: #003865; /* Green color for the third header cell */
            color: #FFFFFF;


        }

        .pillar-table th:nth-child(4) {
            background-color: #20E8DC; /* Orange color for the fourth header cell */
            color: #FFFFFF;

        }

        .pillar-table th:nth-child(5) {
            background-color: #122163; /* Orange color for the fourth header cell */
            color: #FFFFFF;

        }

        .pillar-table tr {
            background-color: #FFFFFF; /* Light yellow background for table rows */
            color: #000000;
        }

        .pillar-table td{
            vertical-align: top;
            text-align: left;
        }

        .hyperlink{
            font-size: 12px;
        }

        .resource {
  border-collapse: collapse; /* This removes the default cell spacing */
  width: 100%; /* Adjust the width as needed */
}

.resource td {
  border: none; /* Remove cell borders */
  padding: 10px; /* Add padding for cell content */
  background-color: white; /* Set white fill color */
}

.note {
        color: #000000; /* Text color */
        font-size: 12px; /* Adjust font size as needed */
        text-align: center;
        }

        


    
       </style>
        


        
    </head>


        <div class="profile_rectangle-container">
            <div class="profile_rectangle">
            <div class="rectangle-text">IBT profile
            </div>
            </div>
            </div>

        <table class="profile_table">

            <tr>
                <td>Date: ${date}</td>
                <td>Tool owner: ${tool_owner_name}</td>
            </tr>
            <tr>
                <td>IBT Name: ${ibt}</td>
                <td>Tumor area: ${tumor_area}</td>
                
            </tr>
            <tr>
                <td>Brand(s): ${brands}</td>
                <td>Study/indication: ${indication}</td>
            </tr>
            </table>

            <table class = profile_table>
                <tr>
                <td class = subhead>Contributors:</td>
            </tr>
            <tr>
                <td>IBT lead: ${ibt_lead}</td>
                <td>IBT co-lead: ${ibt_colead}</td>
            </tr></table>
            
            <table class = profile_table>
            <tr>
                <td class = subhead>Other global contributors (including project manager):</td>
            </tr>
            <tr>
                <td>Name </td>
                <td>Function </td>
            </tr>
                        <tr>
                            <td>${other_contri_names[0]}</td>
                            <td>${other_contri_functions[0]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[1]}</td>
                            <td>${other_contri_functions[1]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[2]}</td>
                            <td>${other_contri_functions[2]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[3]}</td>
                            <td>${other_contri_functions[3]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[4]}</td>
                            <td>${other_contri_functions[4]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[5]}</td>
                            <td>${other_contri_functions[5]}</td>
                        </tr>
            
        </table>
        
        <table class = other_table>
            <tr><td class = subhead>Other regional / market contributors:</td>
            </tr>
            <tr>
                <td>${other_name}<br><p class = "grey-dot">.</p><br><p class = "grey-dot">.</p></td>
            </tr></table>

            <div class="profile_rectangle-container">
                <div class="profile_rectangle">
                <div class="rectangle-text"> Resource Centre
                </div>
                </div>
                </div>
          <ol>
              <li>
                  <a href="https://example.com/resource-centre">Market Shaping SharePoint Site</a>
              </li>
              <li>
                  <a href="https://example.com/reference-document">Market Shaping Plan Development & Governance</a>
              </li>
              <li>
                  <a href="https://example.com/reference-document">IEP (Integrated Evidence Plan) Playbook</a>
              </li>
              <li>
                  <a href="https://example.com/reference-document">Diagnostics Playbook</a>
              </li>
              <li>
                <a href="https://example.com/reference-document">Payer Playbook</a>
            </li>
          </ol>




          <div class="profile_rectangle-container">
            <div class="intro_rectangle">
            <div class="rectangle-text">Market shaping pillars
            </div>
            </div>
            </div>

            <div class ="grey-rounded-rectangle">
            <div class = "text-box">
                <div class="rectangle-text-inside">The tool assesses market shaping needs across 5 key pillars<br><div class = "grey-dot">.</div>


                    <table class = "pillar-table">
                        <th>Evidence <br>Generation</th>
                        <th>Payer Planning <br>& Evidence</th>
                        <th>Diagnostics</th>
                        <th>Patient Care Pathway</th>
                        <th>KEE, Advocacy, & Policy</th>
            
                        <tr>
                            <td>
                                Assesses the <b>additional evidence to be generated</b> for a new indication 
                            </td>
                            <td>
                                Tasks needed to <b>enable greater acceptance and subsequent reimbursement</b> by access stakeholders 
                            </td>
                            <td>
                                Identifies the <b>diagnostic requirements (landscape, testing, etc.) to be fulfilled</b> for the indication   
                            </td>
                            <td>
                                Maps the <b>patient's journey within the tumor setting</b> to find gaps, opportunities and market variability
                            </td>
                            <td>
                                Identifies the <b>key global stakeholders</b> and activities needed to educate on unmet needs and improve patient care  
                            </td>
                        </tr>
                      </table>
                    
            </div>
        </div>
         </div>       

            




            <div class="profile_rectangle-container">
                <div class="profile_rectangle">
                <div class="rectangle-text">Introduction
                </div>
                </div>
                </div>

                    

        <div class="grey-rounded-rectangle">
            
            <div class = "text-box">
                <div class="rectangle-text-inside"><strong>This report provides an overview of the identified strategic objectives and tasks based on your inputs in the tool. It's now time to prioritise your market shaping activities. </strong>
               <br>
               <br>
               Use the following tool output to inform your team's market shaping strategy based on your indication, study, brand. 

            
        </div>
        </div>
        <div class = "transparent-block"></div>   


        <div class ="point-text-container">
         <div class = "point-text">You are here
         </div>   
        </div>
        
        <div class = "downward-triangle-container">
            <div class = "downward-triangle">
            </div>
        </div>
        <table class="plan-table">
            <thead>
                <tr>
                    <th>Identification</th>
                    <th>Development</th>
                    <th>Approval</th>
                    <th>Execution/check-ins</th>
                    <!-- Add more header cells as needed -->
                </tr>
            </thead>
            <tbody>
                <!-- Add table rows and data cells as needed -->
                <tr>
                    <td>OBU LT will utilize <b>Market Shaping Screener</b> to:<br><br>Identify <b>indications requiring long lead time</b> market shaping activities post- Ph3ID DRC, prior to/in coordination with FRC<br><br>Identify <b>“at-risk” indications</b> to review annually</td>
                    <td>IBTs will use <b>Market Shaping Planning Tool</b> to identify and prioritize strategic objectives and activities<br><br>Create <b>Market Shaping Plan</b> to include:<br>
                        <li>Activities </li>
                        <li>Milestones</li>
                        <li>KPIs</li>
                        <li>Global & Local investment</li>                     
                        
                        </td>
                    <td>IBTs to <b>present Market Shaping Plan</b> and risk/mitigation to subset of OBU LT <br><br> <b>Obtain Market Shaping Plan approval:</b> <br> <li>OBU market shaping investment (Activity and FTE) to address gaps</li> <li>Market shaping strategic imperatives and KPI's</li></td>
                    <td>Communicate <b>progress on Market Shaping Plan/contract,</b> including risks <br> Discuss treatment landscape <b>status</b> of previously identified <b>“at-risk” indications</b> </td>
                    <!-- Add more data cells as needed -->
                </tr>
                <!-- Add more table rows as needed -->
            </tbody>
        </table>


          <div class = "transparent-block"></div>  

          <ol>

            <li>IBT Lead and Co-Lead should review the identified objectives and determine which are most relevant to pursue for shaping your market. These are based on your “yes” responses across all sub-question prompts.</li>

            <li>Ideate specific market shaping initiatives to fill resource gaps, tailored to your unique market challenges and opportunities. Refer to the playbooks for sparks - but innovation is encouraged!

                <br>
                <br>

                For additional details or inspiration, refer to the resource section to reference appropriate playbook resources and  best practice industry examples
            </li>

            <li>Evaluate existing resources against strategic objectives to identify gaps requiring supplemental activities within your integrated plan. Assign an IBT team member drive action for each strategic objective.</li>

          </ol>     



          <div class = "transparent-block"></div>
          <div class = "transparent-block"></div>

          

        </div>





       
        ${j > 0 ? `        
            <div class="rectangle-container">
                <div class="rectangle">
                    <div class="rectangle-text">Evidence Generation</div>
                </div>
            </div>
            
            <table class="first-table">
                <thead>
                    <tr>
                        <th>Market Shaping Need</th>
                        <th>Strategic Objective</th>
                        <th>Market Shaping Activity</th>
                        <th>Assign owner</th>
                        <th>Priority</th>
                    </tr>
                </thead>
                <tbody>
                    ${(() => {
                        let tableRows = '';
                        for (let index = 0; index < ev_count; index++) {
                            tableRows += `
                                <tr>
                                    <td>${d_ev_sq[index]}</td>
                                    <td>${d_ev_what[index]}</td>
                                    <td>${d_ev_how[index]}</td>
                                    <td>Name: ${d_ev_owner[index]} <br> Function: ${d_ev_ownerf[index]}</td>
                                    <td>${d_ev_priority[index]}</td>
                                </tr>
                            `;
                        }
                        return tableRows;
                    })()}
                </tbody>
            </table>
            
            ${ev_count === 0 ? `
                <div class="transparent-block"></div>
                <div class="note"><b>No market shaping needs have been selected for this pillar</b></div>
            ` : `
                <div class="transparent-block"></div>
                <div class="hyperlink">
                    Portfolio sample. Nuvora is a fictional company; content adapted for demonstration. 
                    <a href="https://example.com/reference-document">
                    See IEP Playbook
                    </a> 
                    for guidance and templates on: 1) identifying evidence objectives, 2) assessing evidence supply & demand, 3) prioritizing evidence gaps, 4) creating evidence plan, 5) generating & monitoring evidence; All individual activities/tactics are subject to appropriate review and approval prior to implementation.
                </div>
            `}
            
            <div class="transparent-block"></div>
            <div class="comment-box-1">Notes: ${notes_ev}</div>
        ` : ''}
        





${j > 0 ? `

    <div class="rectangle-container">
        <div class="second-rectangle">
            <div class="rectangle-text">Payer Planning & Evidence</div>
        </div>
    </div>

    <table class="second-table">
        <thead>
            <tr>
                <th>Market Shaping Need</th>
                <th>Strategic Objective</th>
                <th>Market Shaping Activity</th>
                <th>Assign owner</th>
                <th>Priority</th>
            </tr>
        </thead>
        <tbody>
            ${(() => {
                let tableRows = '';
                for (let index = 0; index < p_count; index++) {
                    tableRows += `
                        <tr>
                            <td>${d_p_sq[index]}</td>
                            <td>${d_p_what[index]}</td>
                            <td>${d_p_how[index]}</td>
                            <td>Name: ${d_p_owner[index]} <br> Function: ${d_p_ownerf[index]}</td>
                            <td>${d_p_priority[index]}</td>
                        </tr>
                    `;
                }
                return tableRows;
            })()}
        </tbody>
    </table>

    ${p_count === 0 ? `
        <div class="transparent-block"></div>
        <div class="note"><b>No market shaping needs have been selected for this pillar</b></div>
    ` : `
    
    <div class="transparent-block"></div>

    <div class="hyperlink">Portfolio sample. Nuvora is a fictional company; content adapted for demonstration. <a href="https://example.com/reference-document">See IEP Playbook</a> for guidance and templates on: 1) identifying evidence objectives, 2) assessing evidence supply & demand, 3) prioritizing evidence gaps, 4) creating evidence plan, 5) generating & monitoring evidence; <a href="https://example.com/reference-document">See Dx Playbook</a> for detailed guidance on 5A framework: 1) Dx Needs Assessment, 2) Awareness & Adoption, 3) Market Access, 4) Availability, 5) Accuracy; <u>See Payer Playbook</u> for detailed guidance on each Strategic Objective</div>

    <br>

    <div class="rectangle-text-inside">Notes: In this context, 'we' refers to the IBT; All individual activities/tactics are subject to appropriate review and approval prior to implementation.</div>
    `}

    <div class="transparent-block"></div>

    <div class="comment-box-2">Notes: ${notes_p}</div>

` : ''}






    
    
    
    
    ${j > 0 ? `

        <div class="rectangle-container">
            <div class="third-rectangle">
                <div class="rectangle-text">Diagnostics</div>
            </div>
        </div>
    
        <table class="third-table">
            <thead>
                <tr>
                    <th>Market Shaping Need</th>
                    <th>Strategic Objective</th>
                    <th>Market Shaping Activity</th>
                    <th>Assign owner</th>
                    <th>Priority</th>
                </tr>
            </thead>
            <tbody>
                ${(() => {
                    let tableRows = '';
                    for (let index = 0; index < dx_count; index++) {
                        tableRows += `
                            <tr>
                                <td>${d_dx_sq[index]}</td>
                                <td>${d_dx_what[index]}</td>
                                <td>${d_dx_how[index]}</td>
                                <td>Name: ${d_dx_owner[index]} <br> Function: ${d_dx_ownerf[index]}</td>
                                <td>${d_dx_priority[index]}</td>
                            </tr>
                        `;
                    }
                    return tableRows;
                })()}
            </tbody>
        </table>
    
        ${dx_count === 0 ? `
            <div class="transparent-block"></div>
            <div class="note"><b>No market shaping needs have been selected for this pillar</b></div>
        ` : `
            <div class="transparent-block"></div>
            
    
            <div class="hyperlink">Biomarker: any patient selection marker, e.g., genetic alterations or histological subtypes.
                <br>
                <br>
                Portfolio sample. Nuvora is a fictional company; content adapted for demonstration. <a href="https://example.com/reference-document">See IEP Playbook</a> for guidance and templates on: 1) identifying evidence objectives, 2) assessing evidence supply & demand, 3) prioritizing evidence gaps, 4) creating evidence plan, 5) generating & monitoring evidence; <a href="https://example.com/reference-document">See Dx Playbook</a> for detailed guidance on 5A framework: 1) Dx Needs Assessment, 2) Awareness & Adoption, 3) Market Access, 4) Availability, 5) Accuracy;</div>
    
            <br>
    
            <div class="rectangle-text-inside">Notes: In this context, 'we' refers to the IBT; All individual activities/tactics are subject to appropriate review and approval prior to implementation.</div>
        `}
    
        <div class="transparent-block"></div>
    
        <div class="comment-box-3">Notes: ${notes_dx}</div>
    
    ` : ''}
    
    
    
    
        ${j > 0 ? `

            <div class="rectangle-container">
                <div class="fourth-rectangle">
                    <div class="rectangle-text">Patient Care Pathway</div>
                </div>
            </div>
        
            <table class="fourth-table">
                <thead>
                    <tr>
                        <th>Market Shaping Need</th>
                        <th>Strategic Objective</th>
                        <th>Market Shaping Activity</th>
                        <th>Assign owner</th>
                        <th>Priority</th>
                    </tr>
                </thead>
                <tbody>
                    ${(() => {
                        let tableRows = '';
                        for (let index = 0; index < pc_count; index++) {
                            tableRows += `
                                <tr>
                                    <td>${d_pc_sq[index]}</td>
                                    <td>${d_pc_what[index]}</td>
                                    <td>${d_pc_how[index]}</td>
                                    <td>Name: ${d_pc_owner[index]} <br> Function: ${d_pc_ownerf[index]}</td>
                                    <td>${d_pc_priority[index]}</td>
                                </tr>
                            `;
                        }
                        return tableRows;
                    })()}
                </tbody>
            </table>
        
            ${pc_count === 0 ? `
                <div class="transparent-block"></div>
                <div class="note"><b>No market shaping needs have been selected for this pillar</b></div>
            ` : `
                <div class="transparent-block"></div>
                <div class="hyperlink">Portfolio sample. Nuvora is a fictional company; content adapted for demonstration. <a href="https://example.com/reference-document">See IEP Playbook</a> for guidance and templates on: 1) identifying evidence objectives, 2) assessing evidence supply & demand, 3) prioritizing evidence gaps, 4) creating evidence plan, 5) generating & monitoring evidence;</div>
                
                <br>
        
                <div class="rectangle-text-inside">Notes: In this context, 'we' refers to the IBT; All individual activities/tactics are subject to appropriate review and approval prior to implementation.</div>
            `}
        
            <div class="transparent-block"></div>
            <div class="comment-box-4">Notes: ${notes_pc}</div>
        
        ` : ''}
        




        ${j > 0 ? `

            <div class="rectangle-container">
                <div class="fifth-rectangle">
                    <div class="rectangle-text">KEE, Advocacy, & Policy</div>
                </div>
            </div>
        
            <table class="fifth-table">
                <thead>
                    <tr>
                        <th>Market Shaping Need</th>
                        <th>Strategic Objective</th>
                        <th>Market Shaping Activity</th>
                        <th>Assign owner</th>
                        <th>Priority</th>
                    </tr>
                </thead>
                <tbody>
                    ${(() => {
                        let tableRows = '';
                        for (let index = 0; index < ke_count; index++) {
                            tableRows += `
                                <tr>
                                    <td>${d_ke_sq[index]}</td>
                                    <td>${d_ke_what[index]}</td>
                                    <td>${d_ke_how[index]}</td>
                                    <td>Name: ${d_ke_owner[index]} <br> Function: ${d_ke_ownerf[index]}</td>
                                    <td>${d_ke_priority[index]}</td>
                                </tr>
                            `;
                        }
                        return tableRows;
                    })()}
                </tbody>
            </table>
        
            ${ke_count === 0 ? `
        
                <div class="transparent-block"></div>
                <div class="note"><b>No market shaping needs have been selected for this pillar</b></div>
            ` : `
            
                <div class="transparent-block"></div>
        
        
                <div class="hyperlink">Note: Policy: guidance, recommendations or regulation from government or private health bodies.
                    <br>
                    <br>
                    Portfolio sample. Nuvora is a fictional company; content adapted for demonstration. 
                    <a href="https://example.com/reference-document">See IEP Playbook</a> 
                    for guidance and templates on: 1) identifying evidence objectives, 2) assessing evidence supply & demand, 3) prioritizing evidence gaps, 4) creating evidence plan, 5) generating & monitoring evidence.
                </div>
            
                <br>
            
                <div class="rectangle-text-inside">Notes: In this context, 'we' refers to the IBT; All individual activities/tactics are subject to appropriate review and approval prior to implementation.</div>
            `}
        
            <div class="transparent-block"></div>
            
            <div class="comment-box-5">Notes: ${notes_ke}</div>
        
            <div class="transparent-block"></div>
        
        ` : ''}
        






    </body>
</html>
`;



// ...



var printWindow = window.open('', '_blank');
printWindow.document.write(printDocument.innerHTML);

// Listen for the afterprint event
printWindow.onafterprint = function () {
    // Close the window after printing is complete
    printWindow.close();
};

// Use setTimeout to give the browser time to process the document
setTimeout(function () {
    // Print the content
    printWindow.print();
}, 00);

}

window.Script17 = function()
{
  var player = GetPlayer();
var text = player.GetVar("TextEntry");

// Create a new document
var printDocument = document.createElement('div');

var currentDate = new Date();
var formattedDate = currentDate.getFullYear() + '-' + (currentDate.getMonth() + 1) + '-' + currentDate.getDate();


var notes_ev = player.GetVar("notes_ev");
var notes_p = player.GetVar("notes_p");
var notes_dx = player.GetVar("notes_dx");
var notes_pc = player.GetVar("notes_pc");
var notes_ke = player.GetVar("notes_ke");


var ibt = player.GetVar("ibt");
var ibt_lead = player.GetVar("ibt_lead");
var ibt_colead = player.GetVar("ibt_colead");
var tumor_area = player.GetVar("tumor_area");
var indication = player.GetVar("indication");
var brands = player.GetVar("brands");
var date = player.GetVar("date");
var tool_owner_name = player.GetVar("tool_owner_name");
var other_name = player.GetVar("other_name");

var title = "MarketShapingPlan_" + ibt + "_" + indication + "_" + date + "_.pdf";
document.title = title;

var Other_contributor_name1 = player.GetVar("Other_contributor_name1");
var Other_contributor_name2 = player.GetVar("Other_contributor_name2");
var Other_contributor_name3 = player.GetVar("Other_contributor_name3");
var Other_contributor_name4 = player.GetVar("Other_contributor_name4");
var Other_contributor_name5 = player.GetVar("Other_contributor_name5");
var Other_contributor_name6 = player.GetVar("Other_contributor_name6");

var other_contributor_function1 = player.GetVar("other_contributor_function1");
var other_contributor_function2 = player.GetVar("other_contributor_function2");
var other_contributor_function3 = player.GetVar("other_contributor_function3");
var other_contributor_function4 = player.GetVar("other_contributor_function4");
var other_contributor_function5 = player.GetVar("other_contributor_function5");
var other_contributor_function6 = player.GetVar("other_contributor_function6");

var other_contri_names = [
    Other_contributor_name1,
    Other_contributor_name2,
    Other_contributor_name3,
    Other_contributor_name4,
    Other_contributor_name5,
    Other_contributor_name6
];

var other_contri_functions = [
    other_contributor_function1,
    other_contributor_function2,
    other_contributor_function3,
    other_contributor_function4,
    other_contributor_function5,
    other_contributor_function6
];

var other_contri_count = 0;

for (var f = 0; f < 6; f++) {
    if (other_contri_names[f] !== "" || other_contri_functions[f] !== "") {
        other_contri_count++;
    }
}

// Now, other_contri_count contains the count of non-empty contributor names and functions.



var ev_1 = player.GetVar("ev_1");
var ev_2 = player.GetVar("ev_2");
var ev_3 = player.GetVar("ev_3");
var ev_4 = player.GetVar("ev_4");

var p_1 = player.GetVar("p_1");
var p_2 = player.GetVar("p_2");
var p_3 = player.GetVar("p_3");
var p_4 = player.GetVar("p_4");
var p_5 = player.GetVar("p_5");
var p_6 = player.GetVar("p_6");

var dx_1 = player.GetVar("dx_1");
var dx_2 = player.GetVar("dx_2");
var dx_3 = player.GetVar("dx_3");

var pc_1 = player.GetVar("pc_1");
var pc_2 = player.GetVar("pc_2");
var pc_3 = player.GetVar("pc_3");

var ke_1 = player.GetVar("ke_1");
var ke_2 = player.GetVar("ke_2");
var ke_3 = player.GetVar("ke_3");

var ev = [ev_1, ev_2, ev_3, ev_4];
var p = [p_1, p_2, p_3, p_4, p_5, p_6];
var dx = [dx_1, dx_2, dx_3];
var pc = [pc_1, pc_2, pc_3];
var ke = [ke_1, ke_2, ke_3];


var priority_1 = player.GetVar("priority_1");
var priority_2 = player.GetVar("priority_2");
var priority_3 = player.GetVar("priority_3");
var priority_4 = player.GetVar("priority_4");
var priority_5 = player.GetVar("priority_5");
var priority_6 = player.GetVar("priority_6");
var priority_7 = player.GetVar("priority_7");
var priority_8 = player.GetVar("priority_8");
var priority_9 = player.GetVar("priority_9");
var priority_10 = player.GetVar("priority_10");
var priority_11 = player.GetVar("priority_11");
var priority_12 = player.GetVar("priority_12");
var priority_13 = player.GetVar("priority_13");
var priority_14 = player.GetVar("priority_14");
var priority_15 = player.GetVar("priority_15");
var priority_16 = player.GetVar("priority_16");
var priority_17 = player.GetVar("priority_17");
var priority_18 = player.GetVar("priority_18");
var priority_19 = player.GetVar("priority_19");


var priority = [priority_1, priority_2, priority_3, priority_4, priority_5, priority_6, priority_7, priority_8, priority_9, priority_10, priority_11, priority_12, priority_13, priority_14, priority_15, priority_16, priority_17, priority_18, priority_19];

var priority_string = ["", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", "", ""];

for (var i = 0; i < 19; i++) {
    if (priority[i] == 1) {
        priority_string[i] = "Low";
    }

    if (priority[i] == 2) {
        priority_string[i] = "Medium";
    }

    if (priority[i] == 3) {
        priority_string[i] = "High";
    }
}


var sq_1 = player.GetVar("sq_1");
var sq_2 = player.GetVar("sq_2");
var sq_3 = player.GetVar("sq_3");
var sq_4 = player.GetVar("sq_4");
var sq_5 = player.GetVar("sq_5");
var sq_6 = player.GetVar("sq_6");
var sq_7 = player.GetVar("sq_7");
var sq_8 = player.GetVar("sq_8");
var sq_9 = player.GetVar("sq_9");
var sq_10 = player.GetVar("sq_10");
var sq_11 = player.GetVar("sq_11");
var sq_12 = player.GetVar("sq_12");
var sq_13 = player.GetVar("sq_13");
var sq_14 = player.GetVar("sq_14");
var sq_15 = player.GetVar("sq_15");
var sq_16 = player.GetVar("sq_16");
var sq_17 = player.GetVar("sq_17");
var sq_18 = player.GetVar("sq_18");
var sq_19 = player.GetVar("sq_19");

var sq = [sq_1, sq_2, sq_3, sq_4, sq_5, sq_6, sq_7, sq_8, sq_9, sq_10, sq_11, sq_12, sq_13, sq_14, sq_15, sq_16, sq_17, sq_18, sq_19];


var what_1 = player.GetVar("what_1");
var what_2 = player.GetVar("what_2");
var what_3 = player.GetVar("what_3");
var what_4 = player.GetVar("what_4");
var what_5 = player.GetVar("what_5");
var what_6 = player.GetVar("what_6");
var what_7 = player.GetVar("what_7");
var what_8 = player.GetVar("what_8");
var what_9 = player.GetVar("what_9");
var what_10 = player.GetVar("what_10");
var what_11 = player.GetVar("what_11");
var what_12 = player.GetVar("what_12");
var what_13 = player.GetVar("what_13");
var what_14 = player.GetVar("what_14");
var what_15 = player.GetVar("what_15");
var what_16 = player.GetVar("what_16");
var what_17 = player.GetVar("what_17");
var what_18 = player.GetVar("what_18");
var what_19 = player.GetVar("what_19");

var what = [what_1, what_2, what_3, what_4, what_5, what_6, what_7, what_8, what_9, what_10, what_11, what_12, what_13, what_14, what_15, what_16, what_17, what_18, what_19];


var how_1 = player.GetVar("how_1");
var how_2 = player.GetVar("how_2");
var how_3 = player.GetVar("how_3");
var how_4 = player.GetVar("how_4");
var how_5 = player.GetVar("how_5");
var how_6 = player.GetVar("how_6");
var how_7 = player.GetVar("how_7");
var how_8 = player.GetVar("how_8");
var how_9 = player.GetVar("how_9");
var how_10 = player.GetVar("how_10");
var how_11 = player.GetVar("how_11");
var how_12 = player.GetVar("how_12");
var how_13 = player.GetVar("how_13");
var how_14 = player.GetVar("how_14");
var how_15 = player.GetVar("how_15");
var how_16 = player.GetVar("how_16");
var how_17 = player.GetVar("how_17");
var how_18 = player.GetVar("how_18");
var how_19 = player.GetVar("how_19");

var how = [how_1, how_2, how_3, how_4, how_5, how_6, how_7, how_8, how_9, how_10, how_11, how_12, how_13, how_14, how_15, how_16, how_17, how_18, how_19];


var ownername1 = player.GetVar("ownername1");
var ownername2 = player.GetVar("ownername2");
var ownername3 = player.GetVar("ownername3");
var ownername4 = player.GetVar("ownername4");
var ownername5 = player.GetVar("ownername5");
var ownername6 = player.GetVar("ownername6");
var ownername7 = player.GetVar("ownername7");
var ownername8 = player.GetVar("ownername8");
var ownername9 = player.GetVar("ownername9");
var ownername10 = player.GetVar("ownername10");
var ownername11 = player.GetVar("ownername11");
var ownername12 = player.GetVar("ownername12");
var ownername13 = player.GetVar("ownername13");
var ownername14 = player.GetVar("ownername14");
var ownername15 = player.GetVar("ownername15");
var ownername16 = player.GetVar("ownername16");
var ownername17 = player.GetVar("ownername17");
var ownername18 = player.GetVar("ownername18");
var ownername19 = player.GetVar("ownername19");

var ownername = [ownername1, ownername2, ownername3, ownername4, ownername5, ownername6, ownername7, ownername8, ownername9, ownername10, ownername11, ownername12, ownername13, ownername14, ownername15, ownername16, ownername17, ownername18, ownername19];

var ownerfunction1 = player.GetVar("ownerfunction1");
var ownerfunction2 = player.GetVar("ownerfunction2");
var ownerfunction3 = player.GetVar("ownerfunction3");
var ownerfunction4 = player.GetVar("ownerfunction4");
var ownerfunction5 = player.GetVar("ownerfunction5");
var ownerfunction6 = player.GetVar("ownerfunction6");
var ownerfunction7 = player.GetVar("ownerfunction7");
var ownerfunction8 = player.GetVar("ownerfunction8");
var ownerfunction9 = player.GetVar("ownerfunction9");
var ownerfunction10 = player.GetVar("ownerfunction10");
var ownerfunction11 = player.GetVar("ownerfunction11");
var ownerfunction12 = player.GetVar("ownerfunction12");
var ownerfunction13 = player.GetVar("ownerfunction13");
var ownerfunction14 = player.GetVar("ownerfunction14");
var ownerfunction15 = player.GetVar("ownerfunction15");
var ownerfunction16 = player.GetVar("ownerfunction16");
var ownerfunction17 = player.GetVar("ownerfunction17");
var ownerfunction18 = player.GetVar("ownerfunction18");
var ownerfunction19 = player.GetVar("ownerfunction19");

var ownerfunction = [ownerfunction1, ownerfunction2, ownerfunction3, ownerfunction4, ownerfunction5, ownerfunction6, ownerfunction7, ownerfunction8, ownerfunction9, ownerfunction10, ownerfunction11, ownerfunction12, ownerfunction13, ownerfunction14, ownerfunction15, ownerfunction16, ownerfunction17, ownerfunction18, ownerfunction19];


var ev_count = 0;
var p_count = 0;
var dx_count = 0;
var pc_count = 0;
var ke_count = 0;

var j = 0;


var d_ev_sq = ["", "", "", ""];
var d_ev_what = ["", "", "", ""];
var d_ev_how = ["", "", "", ""];
var d_ev_priority = ["", "", "", ""];
var d_ev_owner = ["", "", "", ""];
var d_ev_ownerf = ["", "", "", ""];


for (var a = 0; a < 4; a++) {
    if (ev[a] == 1) {
        d_ev_sq[ev_count] = sq[j];
        d_ev_what[ev_count] = what[j];
        d_ev_how[ev_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_ev_priority[ev_count] = priority_string[j];
        d_ev_owner[ev_count] = ownername[j];
        d_ev_ownerf[ev_count] = ownerfunction[j];
        
        ev_count++;
        j++;
    }
}




var d_p_sq = ["", "", "", "", "", ""];
var d_p_what = ["", "", "", "", "", ""];
var d_p_how = ["", "", "", "", "", ""];
var d_p_priority = ["", "", "", "", "", ""];
var d_p_owner = ["", "", "", "", "", ""];
var d_p_ownerf = ["", "", "", "", "", ""];

for (var b = 0; b < 6; b++) {
    if (p[b] == 1) {
        d_p_sq[p_count] = sq[j];
        d_p_what[p_count] = what[j];
        d_p_how[p_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_p_priority[p_count] = priority_string[j];
        d_p_owner[p_count] = ownername[j];
        d_p_ownerf[p_count] = ownerfunction[j];
        
        p_count++;
        j++;
    }
}



var d_dx_sq = ["", "", ""];
var d_dx_what = ["", "", ""];
var d_dx_how = ["", "", ""];
var d_dx_priority = ["", "", ""];
var d_dx_owner = ["", "", ""];
var d_dx_ownerf = ["", "", ""];

for (var c = 0; c < 3; c++) {
    if (dx[c] == 1) {
        d_dx_sq[dx_count] = sq[j];
        d_dx_what[dx_count] = what[j];
        d_dx_how[dx_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_dx_priority[dx_count] = priority_string[j];
        d_dx_owner[dx_count] = ownername[j];
        d_dx_ownerf[dx_count] = ownerfunction[j];
        
        dx_count++;
        j++;
    }
}



var d_pc_sq = ["", "", ""];
var d_pc_what = ["", "", ""];
var d_pc_how = ["", "", ""];
var d_pc_priority = ["", "", ""];
var d_pc_owner = ["", "", ""];
var d_pc_ownerf = ["", "", ""];

for (var d = 0; d < 3; d++) {
    if (pc[d] == 1) {
        d_pc_sq[pc_count] = sq[j];
        d_pc_what[pc_count] = what[j];
        d_pc_how[pc_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_pc_priority[pc_count] = priority_string[j];
        d_pc_owner[pc_count] = ownername[j];
        d_pc_ownerf[pc_count] = ownerfunction[j];
        
        pc_count++;
        j++;
    }
}



var d_ke_sq = ["", "", ""];
var d_ke_what = ["", "", ""];
var d_ke_how = ["", "", ""];
var d_ke_priority = ["", "", ""];
var d_ke_owner = ["", "", ""];
var d_ke_ownerf = ["", "", ""];

for (var e = 0; e < 3; e++) {
    if (ke[e] == 1) {
        d_ke_sq[ke_count] = sq[j];
        d_ke_what[ke_count] = what[j];
        d_ke_how[ke_count] = how[j].replace(/\n\n/g, '<br><br>');
        d_ke_priority[ke_count] = priority_string[j];
        d_ke_owner[ke_count] = ownername[j];
        d_ke_ownerf[ke_count] = ownerfunction[j];
        
        
        ke_count++;
        j++;
    }
}





// ...


printDocument.innerHTML = `


<html>
    <head>
        <title>${title}</title>
        
        
<style>


body {
      font-family: 'Helvetica Neue Light', sans-serif;
    }



            h1 {
                color: #3498DB;
                font-size: 12px;
            }

            h2 {
                color: #2ECC71;
                font-size: 12px;
            }

        .grey-rounded-rectangle {
        background-color: #EBEFEE;
        padding: 10px; /* Add padding to give space for text */
        margin-top: 10px;
        margin-bottom: 10px;
        
        }



        /* Style for the text inside the grey rounded rectangle */
        .rectangle-text-inside {
        color: #000000; /* Text color */
        font-size: 12px; /* Adjust font size as needed */
        }
            

        .bold-text{
            font-weight: bold;
        }


            .profile_rectangle-container {
                margin-top: 20px;
                width: 100%;
                font-size: 12px;
            }

            .profile_rectangle {
                background-color: #233A9F;            
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
            }

            .intro_rectangle {
                background-color: #233A9F;            
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                page-break-before: always;
            }

            .profile_table {                
                width: 100%;
                border-collapse: collapse;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }


            .profile_table td {
                border: 1px solid #ECF0F1;
                padding: 5px;
                text-align: left;
                font-size: 12px;
            }

            .profile_table tr:nth-child(even) {
                background-color: #EBEFEE;
                font-size: 12px;
            }

            .profile_table tr:nth-child(odd) {
                background-color: #FFFFFF;
                font-size: 12px;
            }



            .other_table {                
                width: 100%;
                border-collapse: collapse;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }


            .other_table td {
                border: 1px solid #ECF0F1;
                padding: 5px;
                text-align: left;
                font-size: 12px;
                min-height:100px ;
            }

            .other_table tr:nth-child(even) {
                background-color: #EBEFEE;
                font-size: 12px;
                min-height:100px ;
            }

            .other_table tr:nth-child(odd) {
                background-color: #FFFFFF;
                font-size: 12px;
                min-height:100px ;
            }

            table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 5px;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }

            th, td {
                border: 1px solid #000000;
                padding: 5px;
                text-align: left;
                font-size: 12px;
            }

            th {
                background-color: #F0AB00;
                color: #FFFFFF;
                font-size: 12px;
            }

            tr {
                background-color: #FFFFFF;                
                font-size: 12px;
            }
            
            
            th:nth-child(1),
            td:nth-child(1) {
                width: 20%; /* Adjust the width as needed */
            }

            th:nth-child(2),
            td:nth-child(2) {
                width: 22%; /* Adjust the width as needed */
            }

            th:nth-child(3),
            td:nth-child(3) {
                width: 38%; /* Adjust the width as needed */
            }

            th:nth-child(4),
            td:nth-child(4) {
                width: 12%; /* Adjust the width as needed */
            }

            th:nth-child(5),
            td:nth-child(5) {
                width: 8%; /* Adjust the width as needed */
            }
            

            .header {
                display: flex;
                align-items: center;
                justify-content: center;
                margin-top: 0;
                background-color: #233A9F;
                text-align: center;
                margin-bottom: 20px;
                height: 30px;
                position: relative;                
                /* Add more styles as needed, e.g., padding, font color */
            }

            .header-h4{
                color: white;
                font-family: 'Lexia Light', sans-serif;
            }

            .pdf-icon-container {
                position: absolute;
                top: 50%;
                left: 10px;
                transform: translateY(-50%);
            }

            .pdf-icon {
                color: #FFFFFF;
                font-size: 20px;
                /* Add any additional styles for the PDF icon */
            }

            .rectangle-container {
                margin-top: 20px;
                width: 25%;
                margin-bottom: 10px;
                font-size: 12px;
            }

            .rectangle {
                background-color: #F0AB00;            
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                page-break-before: always;
            }

            .rectangle-text {
                color: white;
                font-size: 12px;
            }


            .second-rectangle {
                background-color: #233A9F;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                margin-top: 30px;
                page-break-before: always;
            }

            /* Styles for the second table */
            .second-table {
                margin-top: 5px;
                width: 100%;
                font-size: 12px;
                overflow: hidden; /* Hide overflowing content */
            }

            .second-table th {
                background-color: #233A9F;
                color: #FFFFFF;
                font-size: 12px;
            }

            .second-table tr {
                background-color: #FFFFFF;
                font-size: 12px;
            }


            .second-table td {
                padding: 5px;
                text-align: left;
                font-size: 12px;
            }



            .third-rectangle {
                background-color: #003865;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                margin-top: 30px;
                page-break-before: always;
            }



            .third-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
            }            


            .third-table th {
            background-color: #003865;
            color: #FFFFFF;
            font-size: 12px;
        }

        .third-table tr {
            background-color: #FFFFFF;
            font-size: 12px;
        }

        .third-table td {
            padding: 5px;
            text-align: left;
            font-size: 12px;
        }




        .fourth-rectangle {
                background-color: #44E3D8;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                margin-top: 30px;
                page-break-before: always;
            }

        /* Fourth Table Styles */
        .fourth-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
        }

        .fourth-table th {
            background-color: #44E3D8;
            color: #FFFFFF;
            font-size: 12px;
        }

        .fourth-table tr {
            background-color: #FFFFFF;
            font-size: 12px;
        }

        .fourth-table td {
            padding: 5px;
            text-align: left;
            font-size: 12px;


        }


        .fifth-rectangle {
                background-color: #122163;
                height: 30px;
                display: flex;
                align-items: center;
                justify-content: center;
                font-size: 12px;
                font-weight: bold;
                margin-top: 30px;
                page-break-before: always;
            }
        
        
        /* Fifth Table Styles */
        .fifth-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
        }

        .fifth-table th {
            background-color: #122163;
            color: #FFFFFF;
            font-size: 12px;
        }

        .fifth-table tr {
            background-color: #FFFFFF;
            font-size: 12px;
        }

        .fifth-table td {
            padding: 5px;
            text-align: left;
            font-size: 12px;


        }

            .transparent-block {
            width: 100%;
            height: 25px;
            background-color: transparent; /* Semi-transparent red */

            }

            .container {
      width: 95%;
      margin: 0 auto; /* Center the container horizontally */
      display: flex;
      align-items: center;
      justify-content: center; /* Center the content horizontally */
    }
    .arrow-rectangle {
      position: relative;
      width: 500px;
      height: 30px;
      background-color: #9AB4F7;
      border-radius: 10px;
      margin-right: 20px;
      display: flex;
      align-items: center;
      justify-content: center;
      color: #FFFFFF;
      font-size: 12px;
    }

    
    
     
    .arrow-rectangle:nth-child(1) {
    background-color: #98B2FA;
    }
    .arrow-rectangle:nth-child(3){
    background-color: #98B2FA;
    }
    .arrow-rectangle:nth-child(5){
        background-color: #233A9F; /* Set the background color for the 3rd rectangle */
    border: 2px dashed #FFFFFF; /* Add a dashed white border for a unique look */
    box-shadow: 0 0 10px rgba(255, 255, 255, 0.8); /* Add a subtle shadow effect */
}
    .arrow-rectangle:nth-child(7){
    background-color: #44E3D8;
    }
    .arrow-rectangle:nth-child(9){
    background-color: #122163;
    }


    .arrow {
      width: 40px;
      height: 20px;
      background-color: #98B2FA;
      margin-right: 20px;
      clip-path: polygon(0 0, 100% 0, 50% 100%);
      top: 50%;
      left: calc(100% + 5px);
      transform: rotate(270deg);
    }



    ol {
      list-style-type: decimal; /* Set numeric bullet points */
      font-size: 12px;
    }

    li {
      margin-bottom: 10px; /* Adjust spacing between points if needed */
      
    }


    .text-below {
      text-align: center;
      font-size: 12px;
      margin-top: 10px; /* Adjust the margin for spacing */
    }

    .comment-box-1{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }
    .comment-box-2{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }
    .comment-box-3{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }
    .comment-box-4{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }
    .comment-box-5{
        display: flex;
        flex-direction: column;
        background-color: #EBEFEE;
        padding: 20px;
        margin-top: 5px;
        font-size: 12px;
    }

    .subhead{
        margin-top: 5px;
        font-size: 12px;
        font-family: "Helvetica Neue", Helvetica, Arial, sans-serif;
        color: #233A9F;
        text-decoration: underline;
        font-weight: bold;
    }


    .resource_centre {
    background-color: #233A9F;
    height: 30px;
    border-radius: 10px;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 12px;
    font-weight: bold;
    color: white;
    margin-top: 30px;
    width: 25vw;
    }

    .plan-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
            border-collapse: collapse;
        }

        .plan-table th, .plan-table td {
            padding: 5px;
            text-align: left;
            font-size: 12px;
            width: 20%;
        }

        .plan-table th:nth-child(1) {
            background-color: #233A9F; /* Blue color for the first header cell */
            color: #FFFFFF;

        }

        .plan-table th:nth-child(2) {
            background-color: #3C58B7; /* Red color for the second header cell */
            color: #FFFFFF;

        }

        .plan-table th:nth-child(3) {
            background-color: #6680CA; /* Green color for the third header cell */
            color: #FFFFFF;
            border: 2px solid #3D5FF4;

        }

        .plan-table th:nth-child(4) {
            background-color: #97AADB; /* Orange color for the fourth header cell */
            color: #FFFFFF;

        }

        .plan-table th:nth-child(5) {
            background-color: #D7D1E5; /* Orange color for the fourth header cell */
            color: #FFFFFF;

        }

        .plan-table tr {
            background-color: #FFFFFF; /* Light yellow background for table rows */
            color: #000000;
        }

        .plan-table td{
            vertical-align: top;
        }

        .plan-table td:nth-child(3) {
            border: 2px solid #3D5FF4; /* Red border to highlight the third column cells */
        }

        .downward-triangle-container {
            display: flex;
            justify-content: center;
            margin-bottom: 10px;
        }
        .downward-triangle {
            width: 0;
            height: 0;
            border-left: 10px solid transparent;
            border-right: 10px solid transparent;
            border-top: 15px solid #3D5FF4; /* Set the color of the triangle */
        }

        .point-text-container{
            display: flex;
            justify-content: center;
            margin-bottom: 5px;
        }

        .point-text{
            text-align: centre;
            font-size: 12px;
        }

        .grey-dot{
            color : #EBEFEE
        }



        .table tbody tr,
.second-table tbody tr,
.third-table tbody tr,
.fourth-table tbody tr,
.fifth-table tbody tr {
    page-break-inside: avoid;
}



    .pillar-table {
            margin-top: 5px;
            width: 100%;
            font-size: 12px;
            overflow: hidden; /* Hide overflowing content */
            border-collapse: collapse;
        }

        .pillar-table th, .pillar-table td {
            padding: 5px;
            text-align: center;
            font-size: 12px;
            width: 20%;
        }

        .pillar-table th:nth-child(1) {
            background-color: #F0AB00; /* Blue color for the first header cell */
            color: #FFFFFF;

        }

        .pillar-table th:nth-child(2) {
            background-color: #233A9F; /* Red color for the second header cell */
            color: #FFFFFF;

        }

        .pillar-table th:nth-child(3) {
            background-color: #003865; /* Green color for the third header cell */
            color: #FFFFFF;


        }

        .pillar-table th:nth-child(4) {
            background-color: #44E3D8; /* Orange color for the fourth header cell */
            color: #FFFFFF;

        }

        .pillar-table th:nth-child(5) {
            background-color: #122163; /* Orange color for the fourth header cell */
            color: #FFFFFF;

        }

        .pillar-table tr {
            background-color: #FFFFFF; /* Light yellow background for table rows */
            color: #000000;
        }

        .pillar-table td{
            vertical-align: top;
            text-align: left;
        }




       </style>
        
        
    </head>


        <div class="profile_rectangle-container">
            <div class="profile_rectangle">
            <div class="rectangle-text">IBT profile
            </div>
            </div>
            </div>

        <table class="profile_table">

            <tr>
                <td>Date: ${date}</td>
                <td>Tool owner: ${tool_owner_name}</td>
            </tr>
            <tr>
                <td>IBT Name: ${ibt}</td>
                <td>Tumor area: ${tumor_area}</td>
                
            </tr>
            <tr>
                <td>Brand(s): ${brands}</td>
                <td>Study/indication: ${indication}</td>
            </tr>
            </table>

            <table class = profile_table>
                <tr>
                <td class = subhead>Contributors:</td>
            </tr>
            <tr>
                <td>IBT lead: ${ibt_lead}</td>
                <td>IBT co-lead: ${ibt_colead}</td>
            </tr></table>
            
            <table class = profile_table>
            <tr>
                <td class = subhead>Other global contributors (including project manager):</td>
            </tr>
            <tr>
                <td>Name </td>
                <td>Function </td>
            </tr>
                        <tr>
                            <td>${other_contri_names[0]}</td>
                            <td>${other_contri_functions[0]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[1]}</td>
                            <td>${other_contri_functions[1]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[2]}</td>
                            <td>${other_contri_functions[2]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[3]}</td>
                            <td>${other_contri_functions[3]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[4]}</td>
                            <td>${other_contri_functions[4]}</td>
                        </tr>
                        <tr>
                            <td>${other_contri_names[5]}</td>
                            <td>${other_contri_functions[5]}</td>
                        </tr>
            
        </table>
        
        <table class = other_table>
            <tr><td class = subhead>Other regional / market contributors:</td>
            </tr>
            <tr>
                <td>${other_name}<br><p class = "grey-dot">.</p><br><p class = "grey-dot">.</p></td>
            </tr></table>

            <div class="profile_rectangle-container">
                <div class="profile_rectangle">
                <div class="rectangle-text"> Resource Centre
                </div>
                </div>
                </div>
          <ol>
              <li>
                  <a href="your_link_here">Market Shaping SharePoint Site</a>
              </li>
              <li>
                  <a href="Your_link_here">Market Shaping Plan Guidance & Governance</a>
              </li>
              <li>
                  <a href="https://example.com/reference-document">IEP (Integrated Evidence Plan) Playbook</a>
              </li>
              <li>
                  <a href="https://example.com/resource-centre">Diagnostics Playbook</a>
              </li>
              <li>
                <a href="your_link_here">Payer Playbook</a>
            </li>
          </ol>




          <div class="profile_rectangle-container">
            <div class="intro_rectangle">
            <div class="rectangle-text">Market shaping pillars
            </div>
            </div>
            </div>

            <div class ="grey-rounded-rectangle">
            <div class = "text-box">
                <div class="rectangle-text-inside">The tool assesses market shaping needs across 5 key pillars<br><div class = "grey-dot">.</div>


                    <table class = "pillar-table">
                        <th>Evidence <br>Generation</th>
                        <th>Payer Planning <br>& Evidence</th>
                        <th>Diagnostics</th>
                        <th>Patient Care Pathway</th>
                        <th>KEE Advocacy</th>
            
                        <tr>
                            <td>
                                Assesses the <b>additional evidence to be generated</b> for a new indication 
                            </td>
                            <td>
                                Tasks needed to <b>enable greater acceptance and subsequent reimbursement</b> by access stakeholders 
                            </td>
                            <td>
                                Identifies the <b>diagnostic requirements (landscape, testing, etc.) to be fulfilled</b> for the indication   
                            </td>
                            <td>
                                An evaluation to determine the appropriate <b>path forward on the patient care pathway, outcomes, and system relationships</b> for market shaping  
                            </td>
                            <td>
                                Identifies the <b>necessary partnerships, engagement touchpoints, and patient services that will sufficiently shape the market</b> for a particular indication  
                            </td>
                        </tr>
                      </table>
                    
            </div>
        </div>
         </div>       

            




            <div class="profile_rectangle-container">
                <div class="profile_rectangle">
                <div class="rectangle-text">Introduction
                </div>
                </div>
                </div>

                    

        <div class="grey-rounded-rectangle">
            
            <div class = "text-box">
                <div class="rectangle-text-inside"><strong>This report provides an overview of the identified strategic objectives and tasks based on your inputs in the tool. It's now time to prioritise your market shaping activities. </strong>
               <br>
               <br>
               Use the following tool output to inform your team's market shaping strategy based on your indication, study, brand. 

            
        </div>
        </div>
        <div class = "transparent-block"></div>   


        <div class ="point-text-container">
         <div class = "point-text">You are here
         </div>   
        </div>
        
        <div class = "downward-triangle-container">
            <div class = "downward-triangle">
            </div>
        </div>
        <table class="plan-table">
            <thead>
                <tr>
                    <th>Identification</th>
                    <th>Development</th>
                    <th>Approval</th>
                    <th>Execution/check-ins</th>
                    <!-- Add more header cells as needed -->
                </tr>
            </thead>
            <tbody>
                <!-- Add table rows and data cells as needed -->
                <tr>
                    <td>OBU LT will utilize <b>Market Shaping Screener</b> to:<br><br>Identify <b>indications requiring long lead time</b> market shaping activities after Ph3ID DRC, alongside FRC<br><br>Identify <b>“at-risk” indications</b> to review annually</td>
                    <td>IBTs will use <b>Market Shaping Planning Tool</b> to identify and prioritize strategic objectives and activities<br><br>Create <b>Market Shaping Plan</b> to include:<br>
                        <li>Activities </li>
                        <li>Milestones</li>
                        <li>KPIs</li>
                        <li>Global & Local investment</li>                     
                        
                        </td>
                    <td>IBTs to <b>present Market Shaping Plan</b> and risk/ mitigation to subset of OBU LT <br><br> <b>Obtain Market Shaping Plan approval:</b> <br> <li>OBU market shaping investment (Activity and FTE) to address gaps</li> <li>Market shaping strategic imperatives and KPI's</li></td>
                    <td>Communicate <b>progress on Market Shaping Plan/ contract,</b> including risks <br> Discuss treatment landscape <b>status</b> of previously identified <b>“at-risk” indications</b> </td>
                    <!-- Add more data cells as needed -->
                </tr>
                <!-- Add more table rows as needed -->
            </tbody>
        </table>


          <div class = "transparent-block"></div>  

          <ol>

            <li>IBT Lead and Co-Lead should review the identified objectives and determine which are most relevant to pursue for shaping your market. These are based on your “yes” responses across all sub-question prompts.</li>

            <li>Ideate specific market shaping initiatives to fill resource gaps, tailored to your unique market challenges and opportunities. Refer to the playbooks for sparks - but innovation is encouraged!

                <br>
                <br>

                For additional details or inspiration, refer to the resource section to reference appropriate playbook resources and  best practice industry examples
            </li>

            <li>Evaluate existing resources against strategic objectives to identify gaps requiring supplemental activities within your integrated plan. Assign an IBT team member drive action for each strategic objective.</li>

          </ol>     



          <div class = "transparent-block"></div>
          <div class = "transparent-block"></div>

          

        </div>





       
        ${j > 0 ? `        
    
     <div class="rectangle-container">
            <div class="rectangle">
                <div class="rectangle-text">Evidence Generation
                </div>
            </div>
        </div>
    
    <table>
        <tr>
            <th>Market Shaping Need</th>
            <th>Strategic Objective</th>
            <th>Market Shaping Task</th>
            <th>Assign owner</th>
            <th>Prioritize</th>
        </tr>
        ${(() => {
            let tableRows = '';
            for (let index = 0; index < ev_count; index++) {
                tableRows += `
                    <tr>
                        <td>${d_ev_sq[index]}</td>
                        <td>${d_ev_what[index]}</td>
                        <td>${d_ev_how[index]}</td>
                        <td>Name: ${d_ev_owner[index]} <br> Function: ${d_ev_ownerf[index]}</td>
                        <td>${d_ev_priority[index]}</td>
                    </tr>
                `;
            }
            return tableRows;
        })()}
    </table>

    <div class = 'comment-box-1'> Notes: ${notes_ev} </div>


` : ''}



${j > 0 ? `

    <div class="rectangle-container">
    <div class="second-rectangle">
    <div class="rectangle-text">Payer Planning & Evidence
    </div>
    </div>
    </div>


    <table class="second-table">
        <tr>
            <th>Market Shaping Need</th>
            <th>Strategic Objective</th>
            <th>Market Shaping Task</th>
            <th>Assign owner</th>
            <th>Prioritize</th>
        </tr>
        ${(() => {
            let tableRows = '';
            for (let index = 0; index < p_count; index++) {
                tableRows += `
                    <tr>
                        <td>${d_p_sq[index]}</td>
                        <td>${d_p_what[index]}</td>
                        <td>${d_p_how[index]}</td>
                        <td>Name: ${d_p_owner[index]} <br> Function: ${d_p_ownerf[index]}</td>
                        <td>${d_p_priority[index]}</td>
                    </tr>
                `;
            }
            return tableRows;
        })()}
    </table>

    <div class = 'comment-box-2'> Notes: ${notes_p} </div>
    
    ` : ''}
    
    
    
    
 ${j > 0 ? `

    
            <div class="rectangle-container">
                <div class="third-rectangle">
                    <div class="rectangle-text">Diagnostics
                    </div>
                </div>
            </div>
    
            <table class="third-table">
                <!-- Adjust styles as needed -->
                <tr>
                    <th>Market Shaping Need</th>
                    <th>Strategic Objective</th>
                    <th>Market Shaping Task</th>
                    <th>Assign owner</th>
                    <th>Prioritize</th>
                </tr>
                ${(() => {
                    let tableRows = '';
                    for (let index = 0; index < dx_count; index++) {
                        tableRows += `
                            <tr>
                                <td>${d_dx_sq[index]}</td>
                                <td>${d_dx_what[index]}</td>
                                <td>${d_dx_how[index]}</td>
                                <td>Name: ${d_dx_owner[index]} <br> Function: ${d_dx_ownerf[index]}</td>
                                <td>${d_dx_priority[index]}</td>
                            </tr>
                        `;
                    }
                    return tableRows;
                })()}
            </table>
            
    <div class = 'comment-box-3'> Notes: ${notes_dx} </div>

        ` : ''}
    
    
    
        ${j > 0 ? `

    
            <div class="rectangle-container">
                <div class="fourth-rectangle">
                    <div class="rectangle-text">Patient Care Pathway
                    </div>
                </div>
            </div>
    
            <table class="fourth-table">
                <!-- Adjust styles as needed -->
                <tr>
                    <th>Market Shaping Need</th>
                    <th>Strategic Objective</th>
                    <th>Market Shaping Task</th>
                    <th>Assign owner</th>
                    <th>Prioritize</th>
                </tr>
                ${(() => {
                    let tableRows = '';
                    for (let index = 0; index < pc_count; index++) {
                        tableRows += `
                            <tr>
                                <td>${d_pc_sq[index]}</td>
                                <td>${d_pc_what[index]}</td>
                                <td>${d_pc_how[index]}</td>
                                <td>Name: ${d_pc_owner[index]} <br> Function: ${d_pc_ownerf[index]}</td>
                                <td>${d_pc_priority[index]}</td>
                            </tr>
                        `;
                    }
                    return tableRows;
                })()}
            </table>

            
    <div class = 'comment-box-4'> Notes: ${notes_pc} </div>

` : ''}




${j > 0 ? `

    
    <div class="rectangle-container">
        <div class="fifth-rectangle">
            <div class="rectangle-text">KEE Advocacy
            </div>
        </div>
    </div>

    <table class="fifth-table">
        <!-- Adjust styles as needed -->
        <tr>
            <th>Market Shaping Need</th>
            <th>Strategic Objective</th>
            <th>Market Shaping Task</th>
            <th>Assign owner</th>
            <th>Prioritize</th>
        </tr>
        ${(() => {
            let tableRows = '';
            for (let index = 0; index < ke_count; index++) {
                tableRows += `
                    <tr>
                        <td>${d_ke_sq[index]}</td>
                        <td>${d_ke_what[index]}</td>
                        <td>${d_ke_how[index]}</td>
                        <td>Name: ${d_ke_owner[index]} <br> Function: ${d_ke_ownerf[index]}</td>
                        <td>${d_ke_priority[index]}</td>
                    </tr>
                `;
            }
            return tableRows;
        })()}
    </table>

    
    <div class = 'comment-box-5'> Notes: ${notes_ke} </div>

` : ''}


    </body>
</html>
`;



// ...



var printWindow = window.open('', '_blank');
printWindow.document.write(printDocument.innerHTML);

// Listen for the afterprint event
printWindow.onafterprint = function () {
    // Close the window after printing is complete
    printWindow.close();
};

// Use setTimeout to give the browser time to process the document
setTimeout(function () {
    // Print the content
    printWindow.print();
}, 00);

}

window.Script18 = function()
{
  var player = GetPlayer();
var email="feedback@nuvora.example";
var subject="Feedback: Market Shaping Planning Tool";
var body_start="";
var mailto_link='mailto:'+email+'?subject='+subject+'&body='+escape(body_start);
win=window.open(mailto_link,'emailWin');
}

window.Script19 = function()
{
  var player = GetPlayer();
var email="feedback@nuvora.example";
var subject="Feedback: Market Shaping Planning Tool";
var body_start="";
var mailto_link='mailto:'+email+'?subject='+subject+'&body='+escape(body_start);
win=window.open(mailto_link,'emailWin');
}

};
