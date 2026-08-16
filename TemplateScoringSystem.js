// Fungsi bantuan untuk mengubah angka kolom menjadi huruf
function getColLetter(col) {
 var temp,
  letter = "";
 while (col > 0) {
  temp = (col - 1) % 26;
  letter = String.fromCharCode(temp + 65) + letter;
  col = (col - temp - 1) / 26;
 }
 return letter;
}

// Algoritma Seeding Aduan Standar Internasional
function getBracketOrder(numPlayers) {
 var order = [1];
 var rounds = Math.log2(numPlayers);
 for (var r = 0; r < rounds; r++) {
  var nextOrder = [];
  var sum = Math.pow(2, r + 1) + 1;
  for (var i = 0; i < order.length; i++) {
   nextOrder.push(order[i]);
   nextOrder.push(sum - order[i]);
  }
  order = nextOrder;
 }
 return order;
}

function onEdit(e) {
 if (!e) return;
 var sheet = e.source.getActiveSheet();
 var range = e.range;
 var a1 = range.getA1Notation();

 // 1. CEK: Pantau tab 'Pengaturan'
 var watchedCells = [
  "B3",
  "B4",
  "D3",
  "D4",
  "D5",
  "D6",
  "D7",
  "D8",
  "F3",
  "F4",
  "F5",
  "F6",
  "F7",
  "F8",
  "F9",
 ];
 if (sheet.getName() === "Pengaturan" && watchedCells.indexOf(a1) !== -1) {
  var jmlRambahan = sheet.getRange("B3").getValue();
  var jmlArrow = sheet.getRange("B4").getValue();

  var elimRankTerbesar = parseInt(sheet.getRange("D3").getValue());
  if (isNaN(elimRankTerbesar) || elimRankTerbesar < 0) elimRankTerbesar = 0;
  var elim2Rambahan = parseInt(sheet.getRange("D4").getValue());
  var elim2Arrow = parseInt(sheet.getRange("D5").getValue());
  var elim2Bantalan = parseInt(sheet.getRange("D6").getValue());
  var elim2FaceTarget = sheet.getRange("D7").getValue();
  var elim2Kapasitas = parseInt(sheet.getRange("D8").getValue());

  var bagan = parseInt(sheet.getRange("F3").getValue());
  var validBagan = [4, 8, 16, 32, 64];

  if (isNaN(bagan) || validBagan.indexOf(bagan) === -1) {
   bagan = parseInt(sheet.getRange("F4").getValue());
  }
  if (isNaN(bagan) || validBagan.indexOf(bagan) === -1) bagan = null;

  var elimRambahan = sheet.getRange("F5").getValue();
  var elimArrow = sheet.getRange("F6").getValue();
  var elimfaceTarget = sheet.getRange("F7").getValue();
  var maxBantalan = parseInt(sheet.getRange("F8").getValue());
  if (isNaN(maxBantalan) || maxBantalan <= 0) maxBantalan = 10;

  if (typeof jmlArrow !== "number" || jmlArrow <= 0) jmlArrow = 1;
  if (typeof jmlRambahan !== "number" || jmlRambahan <= 0) return;
  if (typeof elimRambahan !== "number" || elimRambahan <= 0) elimRambahan = 1;
  if (typeof elimArrow !== "number" || elimArrow <= 0) elimArrow = 3;

  var targetSheet = e.source.getSheetByName("Input Skor");
  if (!targetSheet) return;

  var maxRows = targetSheet.getMaxRows();
  var lastCol = targetSheet.getMaxColumns();

  if (bagan) {
   var maxRequiredRow = 5 + bagan * 4 + 15;
   if (targetSheet.getMaxRows() < maxRequiredRow) {
    targetSheet.insertRowsAfter(
     targetSheet.getMaxRows(),
     maxRequiredRow - targetSheet.getMaxRows(),
    );
   }
  }

  var backup = [];
  if (lastCol > 4 && maxRows >= 4) {
   var oldH1 = targetSheet.getRange(1, 5, 1, lastCol - 4).getValues()[0];
   var oldH2 = targetSheet.getRange(2, 5, 1, lastCol - 4).getValues()[0];
   var oldF3 = targetSheet.getRange(3, 5, 1, lastCol - 4).getValues()[0];
   var oldData = targetSheet
    .getRange(4, 5, maxRows - 3, lastCol - 4)
    .getValues();

   for (var i = 0; i < oldData.length; i++) {
    var rowMap = {};
    var currentSection = "KUALIFIKASI";
    var currentRambahan = "";
    for (var j = 0; j < oldH2.length; j++) {
     if (oldH1[j] !== "") {
      currentSection = String(oldH1[j]).trim();
     }

     var h2 = String(oldH2[j]).trim();
     if (h2.startsWith("Rambahan") || h2.startsWith("Elim Rambahan"))
      currentRambahan = h2;

     var f3 = String(oldF3[j]).trim();
     if (
      currentRambahan !== "" &&
      f3 !== "" &&
      !h2.startsWith("Total") &&
      !h2.startsWith("Jml") &&
      !h2.startsWith("Rank") &&
      !h2.startsWith("Shoot")
     ) {
      rowMap[currentSection + "_" + currentRambahan + "_" + f3] = oldData[i][j];
     }
     if (h2 === "Shoot Off") {
      rowMap[currentSection + "_Shoot_Off"] = oldData[i][j];
     }
    }
    backup.push(rowMap);
   }
  }

  if (lastCol > 4) {
   var clearRange = targetSheet.getRange(1, 5, maxRows, lastCol - 4);
   clearRange.breakApart().clear();
   clearRange.getBandings().forEach(function (b) {
    b.remove();
   });
  }

  var headerRow1 = [];
  var headerRow2 = [];
  var headerRow3 = [];
  var mergeCommands = [];
  var formulaOperations = [];
  var totalR_Cols = [];
  var arrowRanges = [];
  var arrowColMapping = [];
  var currentCol = 5;

  // KUALIFIKASI
  for (var r = 1; r <= jmlRambahan; r++) {
   headerRow1.push(r === 1 ? "KUALIFIKASI" : "");
   headerRow2.push("Rambahan " + r);
   headerRow3.push("1");
   arrowColMapping.push({
    colIndex: headerRow1.length - 1,
    key: "KUALIFIKASI_Rambahan " + r + "_1",
   });

   var startArrowCol = currentCol;
   for (var a = 2; a <= jmlArrow; a++) {
    headerRow1.push("");
    headerRow2.push("");
    headerRow3.push(a.toString());
    arrowColMapping.push({
     colIndex: headerRow1.length - 1,
     key: "KUALIFIKASI_Rambahan " + r + "_" + a,
    });
   }
   var endArrowCol = currentCol + jmlArrow - 1;

   if (jmlArrow > 1)
    mergeCommands.push({
     row: 2,
     col: currentCol,
     numRows: 1,
     numCols: jmlArrow,
    });
   currentCol += jmlArrow;

   var totalRColIndex = currentCol;
   headerRow1.push("");
   headerRow2.push("Total R" + r);
   headerRow3.push("");
   mergeCommands.push({row: 2, col: currentCol, numRows: 2, numCols: 1});

   var startL = getColLetter(startArrowCol);
   var endL = getColLetter(endArrowCol);
   arrowRanges.push(startL + "4:" + endL + "4");

   formulaOperations.push({
    col: totalRColIndex,
    formula:
     '=IF($C4=""; ""; SUM(' +
     startL +
     "4:" +
     endL +
     "4) + COUNTIF(" +
     startL +
     "4:" +
     endL +
     '4; "+")*6)',
   });
   totalR_Cols.push(getColLetter(totalRColIndex) + "4");
   currentCol++;
  }

  var totalSkorCol = currentCol;
  headerRow1.push("");
  headerRow2.push("Total Skor");
  headerRow3.push("");
  mergeCommands.push({row: 2, col: currentCol, numRows: 2, numCols: 1});
  formulaOperations.push({
   col: totalSkorCol,
   formula: '=IF($C4=""; ""; SUM(' + totalR_Cols.join("; ") + "))",
  });
  currentCol++;

  var jmlPlusCol = currentCol;
  headerRow1.push("");
  headerRow2.push("Jml +");
  headerRow3.push("");
  mergeCommands.push({row: 2, col: currentCol, numRows: 2, numCols: 1});
  var countPlusParts = arrowRanges.map(function (rng) {
   return "COUNTIF(" + rng + '; "+")';
  });
  formulaOperations.push({
   col: jmlPlusCol,
   formula: '=IF($C4=""; ""; ' + countPlusParts.join(" + ") + ")",
  });
  currentCol++;

  var jml6Col = currentCol;
  headerRow1.push("");
  headerRow2.push("Jml 6");
  headerRow3.push("");
  mergeCommands.push({row: 2, col: currentCol, numRows: 2, numCols: 1});
  var count6Parts = arrowRanges.map(function (rng) {
   return "COUNTIF(" + rng + "; 6)";
  });
  formulaOperations.push({
   col: jml6Col,
   formula: '=IF($C4=""; ""; ' + count6Parts.join(" + ") + ")",
  });
  currentCol++;

  var jml5Col = currentCol;
  headerRow1.push("");
  headerRow2.push("Jml 5");
  headerRow3.push("");
  mergeCommands.push({row: 2, col: currentCol, numRows: 2, numCols: 1});
  var count5Parts = arrowRanges.map(function (rng) {
   return "COUNTIF(" + rng + "; 5)";
  });
  formulaOperations.push({
   col: jml5Col,
   formula: '=IF($C4=""; ""; ' + count5Parts.join(" + ") + ")",
  });
  currentCol++;

  var shootOffCol = currentCol;
  headerRow1.push("");
  headerRow2.push("Shoot Off");
  headerRow3.push("");
  mergeCommands.push({row: 2, col: currentCol, numRows: 2, numCols: 1});
  arrowColMapping.push({
   colIndex: headerRow1.length - 1,
   key: "KUALIFIKASI_Shoot_Off",
  });
  currentCol++;

  var rankCol = currentCol;
  headerRow1.push("");
  headerRow2.push("Rank");
  headerRow3.push("");
  mergeCommands.push({row: 2, col: currentCol, numRows: 2, numCols: 1});

  var tsL = getColLetter(totalSkorCol);
  var jpL = getColLetter(jmlPlusCol);
  var j6L = getColLetter(jml6Col);
  var j5L = getColLetter(jml5Col);
  var soL = getColLetter(shootOffCol);

  var rankFormula =
   '=IF($C4=""; ""; 1 + COUNTIFS($' +
   tsL +
   "$4:$" +
   tsL +
   '; ">"&$' +
   tsL +
   "4) " +
   "+ COUNTIFS($" +
   tsL +
   "$4:$" +
   tsL +
   "; $" +
   tsL +
   "4; $" +
   jpL +
   "$4:$" +
   jpL +
   '; ">"&$' +
   jpL +
   "4) " +
   "+ COUNTIFS($" +
   tsL +
   "$4:$" +
   tsL +
   "; $" +
   tsL +
   "4; $" +
   jpL +
   "$4:$" +
   jpL +
   "; $" +
   jpL +
   "4; $" +
   j6L +
   "$4:$" +
   j6L +
   '; ">"&$' +
   j6L +
   "4) " +
   "+ COUNTIFS($" +
   tsL +
   "$4:$" +
   tsL +
   "; $" +
   tsL +
   "4; $" +
   jpL +
   "$4:$" +
   jpL +
   "; $" +
   jpL +
   "4; $" +
   j6L +
   "$4:$" +
   j6L +
   "; $" +
   j6L +
   "4; $" +
   j5L +
   "$4:$" +
   j5L +
   '; ">"&$' +
   j5L +
   "4) " +
   "+ COUNTIFS($" +
   tsL +
   "$4:$" +
   tsL +
   "; $" +
   tsL +
   "4; $" +
   jpL +
   "$4:$" +
   jpL +
   "; $" +
   jpL +
   "4; $" +
   j6L +
   "$4:$" +
   j6L +
   "; $" +
   j6L +
   "4; $" +
   j5L +
   "$4:$" +
   j5L +
   "; $" +
   j5L +
   "4; $" +
   soL +
   "$4:$" +
   soL +
   '; ">"&$' +
   soL +
   "4))";

  formulaOperations.push({col: rankCol, formula: rankFormula});
  currentCol++;

  var totalScoringCols = headerRow1.length;
  mergeCommands.push({row: 1, col: 5, numRows: 1, numCols: totalScoringCols});

  // ELIMINASI
  var startEliminasiCol = currentCol;
  var eliminasiNameColLetter = "";
  var eliminasiKontingenColLetter = "";
  var eliminasiRankColLetter = "";
  var eliminasiRankColIndex = 0;
  var eliminasiTotalScoringCols = 0;
  var elimNameCol = 0;

  if (
   elimRankTerbesar > 0 &&
   typeof elim2Rambahan === "number" &&
   elim2Rambahan > 0 &&
   typeof elim2Arrow === "number" &&
   elim2Arrow > 0
  ) {
   currentCol++; // Spacer column
   startEliminasiCol = currentCol;

   var eH1 = [];
   var eH2 = [];
   var eH3 = [];
   eH1.push("ELIMINASI");
   eH2.push("Gelombang");
   eH3.push("");
   mergeCommands.push({row: 2, col: currentCol, numRows: 2, numCols: 1});
   var elimGelombangCol = currentCol;
   currentCol++;
   eH1.push("");
   eH2.push("No. Bantalan");
   eH3.push("");
   mergeCommands.push({row: 2, col: currentCol, numRows: 2, numCols: 1});
   var elimBantalanCol = currentCol;
   currentCol++;
   eH1.push("");
   eH2.push("Nama Peserta");
   eH3.push("");
   mergeCommands.push({row: 2, col: currentCol, numRows: 2, numCols: 1});
   elimNameCol = currentCol;
   eliminasiNameColLetter = getColLetter(elimNameCol);
   currentCol++;
   eH1.push("");
   eH2.push("Asal Kontingen");
   eH3.push("");
   mergeCommands.push({row: 2, col: currentCol, numRows: 2, numCols: 1});
   var elimKontingenCol = currentCol;
   eliminasiKontingenColLetter = getColLetter(elimKontingenCol);
   currentCol++;

   var elimTotalR_Cols = [];
   var elimArrowRanges = [];

   for (var r = 1; r <= elim2Rambahan; r++) {
    eH1.push("");
    eH2.push("Elim Rambahan " + r);
    eH3.push("1");
    arrowColMapping.push({
     colIndex: headerRow1.length + 1 + eH1.length - 1,
     key: "ELIMINASI_Elim Rambahan " + r + "_1",
    });

    var startArrowCol = currentCol;
    for (var a = 2; a <= elim2Arrow; a++) {
     eH1.push("");
     eH2.push("");
     eH3.push(a.toString());
     arrowColMapping.push({
      colIndex: headerRow1.length + 1 + eH1.length - 1,
      key: "ELIMINASI_Elim Rambahan " + r + "_" + a,
     });
    }
    var endArrowCol = currentCol + elim2Arrow - 1;

    if (elim2Arrow > 1)
     mergeCommands.push({
      row: 2,
      col: currentCol,
      numRows: 1,
      numCols: elim2Arrow,
     });
    currentCol += elim2Arrow;

    var totalRColIndex = currentCol;
    eH1.push("");
    eH2.push("Total R" + r);
    eH3.push("");
    mergeCommands.push({row: 2, col: currentCol, numRows: 2, numCols: 1});

    var startL = getColLetter(startArrowCol);
    var endL = getColLetter(endArrowCol);
    elimArrowRanges.push(startL + "4:" + endL + "4");

    formulaOperations.push({
     col: totalRColIndex,
     formula:
      "=IF($" +
      eliminasiNameColLetter +
      '4=""; ""; SUM(' +
      startL +
      "4:" +
      endL +
      "4) + COUNTIF(" +
      startL +
      "4:" +
      endL +
      '4; "+")*6)',
    });
    elimTotalR_Cols.push(getColLetter(totalRColIndex) + "4");
    currentCol++;
   }

   var elimTotalSkorCol = currentCol;
   eH1.push("");
   eH2.push("Total Skor");
   eH3.push("");
   mergeCommands.push({row: 2, col: currentCol, numRows: 2, numCols: 1});
   formulaOperations.push({
    col: elimTotalSkorCol,
    formula:
     "=IF($" +
     eliminasiNameColLetter +
     '4=""; ""; SUM(' +
     elimTotalR_Cols.join("; ") +
     "))",
   });
   currentCol++;

   var elimJmlPlusCol = currentCol;
   eH1.push("");
   eH2.push("Jml +");
   eH3.push("");
   mergeCommands.push({row: 2, col: currentCol, numRows: 2, numCols: 1});
   var elimCountPlusParts = elimArrowRanges.map(function (rng) {
    return "COUNTIF(" + rng + '; "+")';
   });
   formulaOperations.push({
    col: elimJmlPlusCol,
    formula:
     "=IF($" +
     eliminasiNameColLetter +
     '4=""; ""; ' +
     elimCountPlusParts.join(" + ") +
     ")",
   });
   currentCol++;

   var elimJml6Col = currentCol;
   eH1.push("");
   eH2.push("Jml 6");
   eH3.push("");
   mergeCommands.push({row: 2, col: currentCol, numRows: 2, numCols: 1});
   var elimCount6Parts = elimArrowRanges.map(function (rng) {
    return "COUNTIF(" + rng + "; 6)";
   });
   formulaOperations.push({
    col: elimJml6Col,
    formula:
     "=IF($" +
     eliminasiNameColLetter +
     '4=""; ""; ' +
     elimCount6Parts.join(" + ") +
     ")",
   });
   currentCol++;

   var elimJml5Col = currentCol;
   eH1.push("");
   eH2.push("Jml 5");
   eH3.push("");
   mergeCommands.push({row: 2, col: currentCol, numRows: 2, numCols: 1});
   var elimCount5Parts = elimArrowRanges.map(function (rng) {
    return "COUNTIF(" + rng + "; 5)";
   });
   formulaOperations.push({
    col: elimJml5Col,
    formula:
     "=IF($" +
     eliminasiNameColLetter +
     '4=""; ""; ' +
     elimCount5Parts.join(" + ") +
     ")",
   });
   currentCol++;

   var elimShootOffCol = currentCol;
   eH1.push("");
   eH2.push("Shoot Off");
   eH3.push("");
   mergeCommands.push({row: 2, col: currentCol, numRows: 2, numCols: 1});
   arrowColMapping.push({
    colIndex: headerRow1.length + 1 + eH1.length - 1,
    key: "ELIMINASI_Shoot_Off",
   });
   currentCol++;

   eliminasiRankColIndex = currentCol;
   eliminasiRankColLetter = getColLetter(eliminasiRankColIndex);
   eH1.push("");
   eH2.push("Rank Eliminasi");
   eH3.push("");
   mergeCommands.push({row: 2, col: currentCol, numRows: 2, numCols: 1});

   var eTsL = getColLetter(elimTotalSkorCol);
   var eJpL = getColLetter(elimJmlPlusCol);
   var eJ6L = getColLetter(elimJml6Col);
   var eJ5L = getColLetter(elimJml5Col);
   var eSoL = getColLetter(elimShootOffCol);

   var elimRankFormula =
    "=IF($" +
    eliminasiNameColLetter +
    '4=""; ""; 1 + COUNTIFS($' +
    eTsL +
    "$4:$" +
    eTsL +
    '; ">"&$' +
    eTsL +
    "4) " +
    "+ COUNTIFS($" +
    eTsL +
    "$4:$" +
    eTsL +
    "; $" +
    eTsL +
    "4; $" +
    eJpL +
    "$4:$" +
    eJpL +
    '; ">"&$' +
    eJpL +
    "4) " +
    "+ COUNTIFS($" +
    eTsL +
    "$4:$" +
    eTsL +
    "; $" +
    eTsL +
    "4; $" +
    eJpL +
    "$4:$" +
    eJpL +
    "; $" +
    eJpL +
    "4; $" +
    eJ6L +
    "$4:$" +
    eJ6L +
    '; ">"&$' +
    eJ6L +
    "4) " +
    "+ COUNTIFS($" +
    eTsL +
    "$4:$" +
    eTsL +
    "; $" +
    eTsL +
    "4; $" +
    eJpL +
    "$4:$" +
    eJpL +
    "; $" +
    eJpL +
    "4; $" +
    eJ6L +
    "$4:$" +
    eJ6L +
    "; $" +
    eJ6L +
    "4; $" +
    eJ5L +
    "$4:$" +
    eJ5L +
    '; ">"&$' +
    eJ5L +
    "4) " +
    "+ COUNTIFS($" +
    eTsL +
    "$4:$" +
    eTsL +
    "; $" +
    eTsL +
    "4; $" +
    eJpL +
    "$4:$" +
    eJpL +
    "; $" +
    eJpL +
    "4; $" +
    eJ6L +
    "$4:$" +
    eJ6L +
    "; $" +
    eJ6L +
    "4; $" +
    eJ5L +
    "$4:$" +
    eJ5L +
    "; $" +
    eJ5L +
    "4; $" +
    eSoL +
    "$4:$" +
    eSoL +
    '; ">"&$' +
    eSoL +
    "4))";

   formulaOperations.push({
    col: eliminasiRankColIndex,
    formula: elimRankFormula,
   });
   currentCol++;

   eliminasiTotalScoringCols = eH1.length;
   mergeCommands.push({
    row: 1,
    col: startEliminasiCol,
    numRows: 1,
    numCols: eliminasiTotalScoringCols,
   });

   headerRow1.push("");
   headerRow2.push("");
   headerRow3.push(""); // spacer
   headerRow1 = headerRow1.concat(eH1);
   headerRow2 = headerRow2.concat(eH2);
   headerRow3 = headerRow3.concat(eH3);

   var kualRankColL = getColLetter(rankCol);
   var faceLettersElim = ["A", "B", "C", "D", "E", "F", "G", "H"];

   var faceFaceElim = elim2FaceTarget;
   if (typeof faceFaceElim !== "number" || faceFaceElim <= 0) faceFaceElim = 4;
   var elim2Kap = elim2Kapasitas;
   if (typeof elim2Kap !== "number" || elim2Kap <= 0) elim2Kap = elim2Bantalan;

   for (var row_i = 1; row_i <= elimRankTerbesar; row_i++) {
    var tr = 3 + row_i;
    formulaOperations.push({
     col: elimNameCol,
     formula:
      "=IFERROR(INDEX($C$4:$C; MATCH(" +
      row_i +
      "; $" +
      kualRankColL +
      "$4:$" +
      kualRankColL +
      '; 0)); "")',
     overrideRow: tr,
     noStyleOverride: true,
    });
    formulaOperations.push({
     col: elimKontingenCol,
     formula:
      "=IFERROR(INDEX($D$4:$D; MATCH(" +
      row_i +
      "; $" +
      kualRankColL +
      "$4:$" +
      kualRankColL +
      '; 0)); "")',
     overrideRow: tr,
     noStyleOverride: true,
    });

    var indexInGel = (row_i - 1) % elim2Kap;
    var gel = Math.floor((row_i - 1) / elim2Kap) + 1;
    var bantalanNum =
     (Math.floor(indexInGel / faceFaceElim) % elim2Bantalan) + 1;
    var faceIndex = indexInGel % faceFaceElim;
    var face = faceLettersElim[faceIndex] || "F" + (faceIndex + 1);
    var bantalanLabel = bantalanNum + face;

    formulaOperations.push({
     col: elimGelombangCol,
     formula:
      "=IF($" + getColLetter(elimNameCol) + tr + '=""; ""; ' + gel + ")",
     overrideRow: tr,
     noStyleOverride: true,
    });
    formulaOperations.push({
     col: elimBantalanCol,
     formula:
      "=IF($" +
      getColLetter(elimNameCol) +
      tr +
      '=""; ""; "' +
      bantalanLabel +
      '")',
     overrideRow: tr,
     noStyleOverride: true,
    });
   }
  }

  var combinedTotalCols = headerRow1.length;

  if (targetSheet.getMaxColumns() < 4 + combinedTotalCols) {
   targetSheet.insertColumnsAfter(
    targetSheet.getMaxColumns(),
    4 + combinedTotalCols - targetSheet.getMaxColumns(),
   );
  }

  targetSheet.getRange(1, 5, 1, combinedTotalCols).setValues([headerRow1]);
  targetSheet.getRange(2, 5, 1, combinedTotalCols).setValues([headerRow2]);
  targetSheet.getRange(3, 5, 1, combinedTotalCols).setValues([headerRow3]);

  for (var c = 5; c <= 4 + combinedTotalCols; c++) {
   targetSheet.setColumnWidth(c, 50);
  }

  if (eliminasiTotalScoringCols > 0) {
   targetSheet.setColumnWidth(startEliminasiCol - 1, 25);
   targetSheet.setColumnWidth(startEliminasiCol, 80);
   targetSheet.setColumnWidth(startEliminasiCol + 1, 80);
   targetSheet.setColumnWidth(startEliminasiCol + 2, 200);
   targetSheet.setColumnWidth(startEliminasiCol + 3, 200);
  }

  targetSheet.getRange("A1:A3").merge();
  targetSheet.getRange("B1:B3").merge();
  targetSheet.getRange("C1:C3").merge();
  targetSheet.getRange("D1:D3").merge();

  for (var m = 0; m < mergeCommands.length; m++) {
   var cmd = mergeCommands[m];
   targetSheet.getRange(cmd.row, cmd.col, cmd.numRows, cmd.numCols).merge();
  }

  var styleRange = targetSheet.getRange(1, 1, 3, 4 + combinedTotalCols);
  styleRange
   .setFontWeight("bold")
   .setHorizontalAlignment("center")
   .setVerticalAlignment("middle")
   .setBackground("#FF0000")
   .setFontColor("white")
   .setWrap(true);

  targetSheet
   .getRange(1, 5, 1, totalScoringCols)
   .setBackground("#F4CCCC")
   .setFontColor("black")
   .setFontSize(11);
  if (eliminasiTotalScoringCols > 0) {
   targetSheet
    .getRange(1, startEliminasiCol, 1, eliminasiTotalScoringCols)
    .setBackground("#FFF2CC")
    .setFontColor("black")
    .setFontSize(11);
  }

  targetSheet
   .getRange(1, 5, maxRows, combinedTotalCols)
   .setHorizontalAlignment("center")
   .setVerticalAlignment("middle");

  if (backup.length > 0) {
   var newData = [];
   for (var i = 0; i < backup.length; i++) {
    var rowArr = new Array(combinedTotalCols).fill("");
    for (var m = 0; m < arrowColMapping.length; m++) {
     var mapping = arrowColMapping[m];
     var val = backup[i][mapping.key];
     if (val !== undefined && val !== "") rowArr[mapping.colIndex] = val;
    }
    newData.push(rowArr);
   }
   targetSheet
    .getRange(4, 5, newData.length, combinedTotalCols)
    .setValues(newData);
  }

  if (maxRows >= 4) {
   var rangeKualifikasi = targetSheet.getRange(
    4,
    1,
    maxRows - 3,
    4 + combinedTotalCols,
   );
   var existingBandings = rangeKualifikasi.getBandings();
   for (var i = 0; i < existingBandings.length; i++) {
    existingBandings[i].remove();
   }

   var banding = rangeKualifikasi.applyRowBanding(
    SpreadsheetApp.BandingTheme.LIGHT_GREY,
    false,
    false,
   );
   banding.setFirstRowColor("#FFFFFF").setSecondRowColor("#F4CCCC");

   for (var f = 0; f < formulaOperations.length; f++) {
    var op = formulaOperations[f];
    var targetRow = op.overrideRow ? op.overrideRow : 4;
    var targetNumRows = op.overrideRow ? 1 : maxRows - 3;
    var rng = targetSheet.getRange(targetRow, op.col, targetNumRows, 1);
    if (op.formula !== "") {
     rng.setFormula(op.formula);
    }
    if (op.noStyleOverride) {
     rng.setBackground(null).setFontWeight("normal");
    } else {
     rng.setBackground("#f3f3f3").setFontWeight("bold");
    }
   }
   targetSheet
    .getRange(4, shootOffCol, maxRows - 3, 1)
    .setBackground("#FFF2CC");
   if (eliminasiTotalScoringCols > 0) {
    targetSheet
     .getRange(
      4,
      startEliminasiCol + eliminasiTotalScoringCols - 2,
      maxRows - 3,
      1,
     )
     .setBackground("#FFF2CC");
   }
  }

  var hurufKolomAwalKua = "E";
  var maxColKualifikasiIndex = 4 + totalScoringCols;
  var hurufKolomAkhirKua = getColLetter(maxColKualifikasiIndex);

  var dataPeserta = targetSheet.getRange("C:C").getValues();
  var lastRowData = 4;
  for (var i = dataPeserta.length - 1; i >= 3; i--) {
   if (dataPeserta[i][0] !== "") {
    lastRowData = i + 1;
    break;
   }
  }

  sheet
   .getRange("B18")
   .setValue(
    "'Input Skor'!" +
     hurufKolomAwalKua +
     "1:" +
     hurufKolomAkhirKua +
     lastRowData,
   );
  if (eliminasiTotalScoringCols > 0) {
   var hurufKolomAwalEliminasi = getColLetter(startEliminasiCol);
   var maxColEliminasiIndex = startEliminasiCol + eliminasiTotalScoringCols - 1;
   var hurufKolomAkhirEliminasi = getColLetter(maxColEliminasiIndex);
   sheet
    .getRange("B19")
    .setValue(
     "'Input Skor'!" +
      hurufKolomAwalEliminasi +
      "1:" +
      hurufKolomAkhirEliminasi +
      lastRowData,
    );
  } else {
   sheet.getRange("B19").clearContent();
  }

  // BAGIAN ADUAN
  if (bagan) {
   var elimRounds = Math.log2(bagan);
   var roundNamesAll = [
    "Babak 1/32",
    "Babak 1/16",
    "Babak 1/8",
    "Quarter Final",
    "Semi Final",
    "Final",
    "Champion",
   ];
   var activeRounds = roundNamesAll.slice(-(elimRounds + 1));

   var aduanStartCol = currentCol + 1;
   var scoreCols = elimRambahan * elimArrow + elimRambahan + 2;
   var colsPerElimRound = 1 + 1 + scoreCols + 2;
   var totalElimCols = elimRounds * colsPerElimRound + 1;
   var neededCols = aduanStartCol + totalElimCols;

   if (targetSheet.getMaxColumns() < neededCols) {
    targetSheet.insertColumnsAfter(
     targetSheet.getMaxColumns(),
     neededCols - targetSheet.getMaxColumns(),
    );
   }

   var spacerCol = aduanStartCol - 1;
   targetSheet.setColumnWidth(spacerCol, 25);

   targetSheet
    .getRange(1, aduanStartCol, 1, totalElimCols)
    .merge()
    .setValue("ADUAN BAGAN " + bagan)
    .setBackground("#F4CCCC")
    .setFontWeight("bold")
    .setHorizontalAlignment("center")
    .setVerticalAlignment("middle")
    .setFontColor("black");

   for (var rE = 0; rE <= elimRounds; rE++) {
    var col = aduanStartCol + rE * colsPerElimRound;
    var width = rE === elimRounds ? 1 : scoreCols + 2;
    targetSheet
     .getRange(2, col, 2, width)
     .merge()
     .setValue(activeRounds[rE])
     .setBackground("#FF0000")
     .setFontWeight("bold")
     .setHorizontalAlignment("center")
     .setVerticalAlignment("middle")
     .setFontColor("white");

    if (rE < elimRounds) {
     targetSheet.setColumnWidth(col + scoreCols + 2, 25);
     targetSheet.setColumnWidth(col + scoreCols + 3, 25);
    } else {
     targetSheet.setColumnWidth(col, 400);
    }
   }

   var bracketOrder = getBracketOrder(bagan);
   var startRowBagan = 5;

   var sourceRankColLetter = getColLetter(rankCol);
   var sourceNameColLetter = "C";
   var sourceKontingenColLetter = "D";

   if (eliminasiTotalScoringCols > 0) {
    sourceRankColLetter = eliminasiRankColLetter;
    sourceNameColLetter = eliminasiNameColLetter;
    sourceKontingenColLetter = eliminasiKontingenColLetter;
   }

   var faceLetters = ["A", "B", "C", "D", "E", "F", "G", "H"];

   // Read kapasitasGelombang ONCE outside the loop
   var kapasitasGelombang = parseInt(sheet.getRange("F9").getValue());
   if (isNaN(kapasitasGelombang) || kapasitasGelombang <= 0)
    kapasitasGelombang = maxBantalan;

   for (var round = 0; round <= elimRounds; round++) {
    var labelCol = aduanStartCol + round * colsPerElimRound;
    var colName = labelCol + 1;
    var startR = startRowBagan + Math.pow(2, round) * 2 - 2;
    var stepR = Math.pow(2, round) * 4;
    var matches = bagan / Math.pow(2, round);

    // ── Batch accumulators for this round ──────────────────────────────
    // We collect all per-slot writes then flush them in one shot per round.
    var batchLabelValues = {}; // row → [[value]]
    var batchLabelBg = {}; // row → [[bg]]
    var batchNameFormulas = {}; // row → [[formula]]
    var batchNameBg = {}; // row → [[bg]]
    var batchKontFormulas = {}; // row → [[formula]]
    var batchScoreRow1 = {}; // row → [values]
    var batchScoreRow1Bg = {}; // row → [bgs]
    var batchScoreRow2F = {}; // row+1 → [formulas]
    var batchScoreRow2Bg = {}; // row+1 → [bgs]
    var batchTotalFormula = {}; // row → formula
    var batchWinFormulas = []; // [{row,col,formula}]
    var batchBorderOps = []; // [{row,col,bottom?,right?,top?}]
    // ──────────────────────────────────────────────────────────────────

    for (var match = 0; match < matches; match++) {
     var targetRow = startR + match * stepR;

     if (round < elimRounds) {
      var indexInGel = match % kapasitasGelombang;
      var gel = Math.floor(match / kapasitasGelombang) + 1;
      var bantalanNum =
       (Math.floor(indexInGel / elimfaceTarget) % maxBantalan) + 1;
      var faceIndex = indexInGel % elimfaceTarget;
      var face = faceLetters[faceIndex] || "F" + (faceIndex + 1);
      var targetLabel = gel + "-" + bantalanNum + face;

      // Label cell (merged 2 rows) — accumulate value & bg
      batchLabelValues[targetRow] = [[targetLabel]];
      batchLabelBg[targetRow] = [["#FF0000"]];

      if (match === 0) targetSheet.setColumnWidth(labelCol, 40);

      // Name cell (row) & Kontingen cell (row+1)
      if (round === 0) {
       var playerRank = bracketOrder[match];
       batchNameFormulas[targetRow] = [
        [
         "=IFERROR(INDEX($" +
          sourceNameColLetter +
          "$4:$" +
          sourceNameColLetter +
          "; MATCH(" +
          playerRank +
          "; $" +
          sourceRankColLetter +
          "$4:$" +
          sourceRankColLetter +
          '; 0)); "Rank ' +
          playerRank +
          '")',
        ],
       ];
       batchKontFormulas[targetRow] = [
        [
         "=IFERROR(INDEX($" +
          sourceKontingenColLetter +
          "$4:$" +
          sourceKontingenColLetter +
          "; MATCH(" +
          playerRank +
          "; $" +
          sourceRankColLetter +
          "$4:$" +
          sourceRankColLetter +
          '; 0)); "")',
        ],
       ];
      }
      batchNameBg[targetRow] = [["#F4CCCC"]];

      if (match === 0) targetSheet.setColumnWidth(colName, 200);

      var currentScoreCol = colName + 1;
      var rColRefs = [];
      var scoreRow1 = [];
      var scoreRow2 = [];
      var bgRow1 = [];
      var bgRow2 = [];

      for (var er = 1; er <= elimRambahan; er++) {
       var startArrowCol = currentScoreCol;
       for (var ea = 1; ea <= elimArrow; ea++) {
        scoreRow1.push("A" + ea);
        scoreRow2.push("");
        bgRow1.push("#EEEEEE");
        bgRow2.push("white");
        if (match === 0) targetSheet.setColumnWidth(currentScoreCol, 25);
        currentScoreCol++;
       }
       var endArrowCol = currentScoreCol - 1;

       scoreRow1.push("R" + er);
       scoreRow2.push(
        "=SUM(" +
         getColLetter(startArrowCol) +
         (targetRow + 1) +
         ":" +
         getColLetter(endArrowCol) +
         (targetRow + 1) +
         ") + COUNTIF(" +
         getColLetter(startArrowCol) +
         (targetRow + 1) +
         ":" +
         getColLetter(endArrowCol) +
         (targetRow + 1) +
         '; "+")*6',
       );
       bgRow1.push("#EEEEEE");
       bgRow2.push("#FCE5CD");
       rColRefs.push(getColLetter(currentScoreCol) + (targetRow + 1));

       if (match === 0) targetSheet.setColumnWidth(currentScoreCol, 25);
       currentScoreCol++;
      }

      scoreRow1.push("SO");
      scoreRow2.push("");
      bgRow1.push("#EEEEEE");
      bgRow2.push("white");
      if (match === 0) targetSheet.setColumnWidth(currentScoreCol, 25);
      currentScoreCol++;

      batchScoreRow1[targetRow] = scoreRow1;
      batchScoreRow1Bg[targetRow] = bgRow1;
      batchScoreRow2F[targetRow] = scoreRow2; // these are formulas; write with setFormulas
      batchScoreRow2Bg[targetRow] = bgRow2;

      // Total score formula (merged 2 rows)
      if (rColRefs.length > 0) {
       batchTotalFormula[targetRow] = "=SUM(" + rColRefs.join(", ") + ")";
      }
      if (match === 0) targetSheet.setColumnWidth(currentScoreCol, 40);

      var spacer1Col = currentScoreCol + 1;
      var spacer2Col = currentScoreCol + 2;

      if (match % 2 === 0) {
       var top_row = targetRow;
       var bottom_row = targetRow + stepR;
       var nextStepR = Math.pow(2, round + 1) * 4;
       var nextTargetRow =
        startRowBagan +
        Math.pow(2, round + 1) * 2 -
        2 +
        Math.floor(match / 2) * nextStepR;

       // Collect border ops instead of firing immediately
       batchBorderOps.push({row: top_row, col: spacer1Col, bottom: true});
       batchBorderOps.push({row: bottom_row, col: spacer1Col, bottom: true});
       batchBorderOps.push({
        row: top_row + 1,
        col: spacer1Col,
        spanRows: bottom_row - top_row,
        right: true,
       });
       batchBorderOps.push({row: nextTargetRow, col: spacer2Col, bottom: true});

       var tScoreColLetter = getColLetter(currentScoreCol);
       var p1Score = tScoreColLetter + top_row;
       var p2Score = tScoreColLetter + bottom_row;
       var p1Name = getColLetter(colName) + top_row;
       var p2Name = getColLetter(colName) + bottom_row;
       var p1Kontingen = getColLetter(colName) + (top_row + 1);
       var p2Kontingen = getColLetter(colName) + (bottom_row + 1);

       var p1ArrowRange =
        getColLetter(colName + 1) +
        (top_row + 1) +
        ":" +
        getColLetter(currentScoreCol - 2) +
        (top_row + 1);
       var p2ArrowRange =
        getColLetter(colName + 1) +
        (bottom_row + 1) +
        ":" +
        getColLetter(currentScoreCol - 2) +
        (bottom_row + 1);
       var p1SO = getColLetter(currentScoreCol - 1) + (top_row + 1);
       var p2SO = getColLetter(currentScoreCol - 1) + (bottom_row + 1);

       var getWinFormula = function (ret1, ret2) {
        var f =
         "=IF(" +
         p1Name +
         '="BYE", ' +
         ret2 +
         ", IF(" +
         p2Name +
         '="BYE", ' +
         ret1 +
         ", IF(AND(" +
         p1Score +
         "=0, " +
         p2Score +
         '=0), "", IF(' +
         p1Score +
         ">" +
         p2Score +
         ", " +
         ret1 +
         ", IF(" +
         p2Score +
         ">" +
         p1Score +
         ", " +
         ret2 +
         ", ";
        f +=
         "IF(COUNTIF(" +
         p1ArrowRange +
         ', "+")>COUNTIF(' +
         p2ArrowRange +
         ', "+"), ' +
         ret1 +
         ", IF(COUNTIF(" +
         p2ArrowRange +
         ', "+")>COUNTIF(' +
         p1ArrowRange +
         ', "+"), ' +
         ret2 +
         ", ";
        f +=
         "IF(COUNTIF(" +
         p1ArrowRange +
         ", 6)>COUNTIF(" +
         p2ArrowRange +
         ", 6), " +
         ret1 +
         ", IF(COUNTIF(" +
         p2ArrowRange +
         ", 6)>COUNTIF(" +
         p1ArrowRange +
         ", 6), " +
         ret2 +
         ", ";
        f +=
         "IF(COUNTIF(" +
         p1ArrowRange +
         ", 5)>COUNTIF(" +
         p2ArrowRange +
         ", 5), " +
         ret1 +
         ", IF(COUNTIF(" +
         p2ArrowRange +
         ", 5)>COUNTIF(" +
         p1ArrowRange +
         ", 5), " +
         ret2 +
         ", ";
        f +=
         "IF(" +
         p1SO +
         ">" +
         p2SO +
         ", " +
         ret1 +
         ", IF(" +
         p2SO +
         ">" +
         p1SO +
         ", " +
         ret2 +
         ', "")))))))))))))';
        return f;
       };

       var getLoseFormula = function (ret1, ret2) {
        var f =
         "=IF(" +
         p1Name +
         '="BYE", "", IF(' +
         p2Name +
         '="BYE", "", IF(AND(' +
         p1Score +
         "=0, " +
         p2Score +
         '=0), "", IF(' +
         p1Score +
         ">" +
         p2Score +
         ", " +
         ret2 +
         ", IF(" +
         p2Score +
         ">" +
         p1Score +
         ", " +
         ret1 +
         ", ";
        f +=
         "IF(COUNTIF(" +
         p1ArrowRange +
         ', "+")>COUNTIF(' +
         p2ArrowRange +
         ', "+"), ' +
         ret2 +
         ", IF(COUNTIF(" +
         p2ArrowRange +
         ', "+")>COUNTIF(' +
         p1ArrowRange +
         ', "+"), ' +
         ret1 +
         ", ";
        f +=
         "IF(COUNTIF(" +
         p1ArrowRange +
         ", 6)>COUNTIF(" +
         p2ArrowRange +
         ", 6), " +
         ret2 +
         ", IF(COUNTIF(" +
         p2ArrowRange +
         ", 6)>COUNTIF(" +
         p1ArrowRange +
         ", 6), " +
         ret1 +
         ", ";
        f +=
         "IF(COUNTIF(" +
         p1ArrowRange +
         ", 5)>COUNTIF(" +
         p2ArrowRange +
         ", 5), " +
         ret2 +
         ", IF(COUNTIF(" +
         p2ArrowRange +
         ", 5)>COUNTIF(" +
         p1ArrowRange +
         ", 5), " +
         ret1 +
         ", ";
        f +=
         "IF(" +
         p1SO +
         ">" +
         p2SO +
         ", " +
         ret2 +
         ", IF(" +
         p2SO +
         ">" +
         p1SO +
         ", " +
         ret1 +
         ', "")))))))))))))';
        return f;
       };

       if (round < elimRounds - 1) {
        var nextRoundColName =
         aduanStartCol + (round + 1) * colsPerElimRound + 1;
        batchWinFormulas.push({
         row: nextTargetRow,
         col: nextRoundColName,
         formula: getWinFormula(p1Name, p2Name),
        });
        batchWinFormulas.push({
         row: nextTargetRow + 1,
         col: nextRoundColName,
         formula: getWinFormula(p1Kontingen, p2Kontingen),
        });
       } else if (round === elimRounds - 1) {
        var finalBoxCol = aduanStartCol + (round + 1) * colsPerElimRound;
        batchWinFormulas.push({
         row: nextTargetRow,
         col: finalBoxCol,
         formula: getWinFormula(p1Name, p2Name),
        });
        batchWinFormulas.push({
         row: nextTargetRow + 1,
         col: finalBoxCol,
         formula: getWinFormula(p1Kontingen, p2Kontingen),
        });
        batchWinFormulas.push({
         row: nextTargetRow + 4,
         col: finalBoxCol,
         formula: getLoseFormula(p1Name, p2Name),
        });
        batchWinFormulas.push({
         row: nextTargetRow + 5,
         col: finalBoxCol,
         formula: getLoseFormula(p1Kontingen, p2Kontingen),
        });
       }

       if (round === elimRounds - 2 && elimRounds >= 2) {
        var bronzeStartRow = startRowBagan + bagan * 4 + 4;
        var pBronze = Math.floor(match / 2);
        var bRow = bronzeStartRow + pBronze * 4;
        var brNameCol2 =
         aduanStartCol + (elimRounds - 1) * colsPerElimRound + 1;
        batchWinFormulas.push({
         row: bRow,
         col: brNameCol2,
         formula: getLoseFormula(p1Name, p2Name),
        });
        batchWinFormulas.push({
         row: bRow + 1,
         col: brNameCol2,
         formula: getLoseFormula(p1Kontingen, p2Kontingen),
        });
       }
      }
     } else {
      // Champion column
      targetSheet
       .getRange(targetRow - 1, labelCol)
       .setValue("JUARA 1")
       .setFontSize(10)
       .setFontWeight("bold")
       .setHorizontalAlignment("center");
      targetSheet
       .getRange(targetRow, labelCol)
       .setBackground("#FFF2CC")
       .setBorder(true, true, false, true, false, false)
       .setFontWeight("bold")
       .setHorizontalAlignment("center")
       .setVerticalAlignment("middle")
       .setFontColor("black");
      targetSheet
       .getRange(targetRow + 1, labelCol)
       .setBackground("white")
       .setBorder(false, true, true, true, false, false)
       .setFontSize(9)
       .setHorizontalAlignment("center")
       .setVerticalAlignment("middle")
       .setFontColor("black");

      var j2Row = targetRow + 4;
      targetSheet
       .getRange(j2Row - 1, labelCol)
       .setValue("JUARA 2")
       .setFontSize(10)
       .setFontWeight("bold")
       .setHorizontalAlignment("center");
      targetSheet
       .getRange(j2Row, labelCol)
       .setBackground("#E0E0E0")
       .setBorder(true, true, false, true, false, false)
       .setFontWeight("bold")
       .setHorizontalAlignment("center")
       .setVerticalAlignment("middle")
       .setFontColor("black");
      targetSheet
       .getRange(j2Row + 1, labelCol)
       .setBackground("white")
       .setBorder(false, true, true, true, false, false)
       .setFontSize(9)
       .setHorizontalAlignment("center")
       .setVerticalAlignment("middle")
       .setFontColor("black");
     }
    } // end match loop

    // ── FLUSH BATCH WRITES FOR THIS ROUND ──────────────────────────────
    var rowKeys, rk, tr2;

    // 1. Label cells (merge + value + bg + style) — one call per participant
    rowKeys = Object.keys(batchLabelValues);
    for (var bi = 0; bi < rowKeys.length; bi++) {
     tr2 = parseInt(rowKeys[bi]);
     targetSheet
      .getRange(tr2, labelCol, 2, 1)
      .merge()
      .setValue(batchLabelValues[tr2][0][0])
      .setBackground("#FF0000")
      .setFontColor("white")
      .setFontWeight("bold")
      .setFontSize(9)
      .setHorizontalAlignment("center")
      .setVerticalAlignment("middle")
      .setBorder(true, true, true, true, false, false);
    }

    // 2. Name bg (set all in one range if matches are contiguous — approximate here)
    rowKeys = Object.keys(batchNameBg);
    for (var bi = 0; bi < rowKeys.length; bi++) {
     tr2 = parseInt(rowKeys[bi]);
     targetSheet
      .getRange(tr2, colName)
      .setBackground("#F4CCCC")
      .setBorder(true, true, false, true, false, false)
      .setFontWeight("bold")
      .setHorizontalAlignment("center")
      .setVerticalAlignment("middle")
      .setFontColor("black");
     targetSheet
      .getRange(tr2 + 1, colName)
      .setBackground("white")
      .setBorder(false, true, true, true, false, false)
      .setFontSize(9)
      .setHorizontalAlignment("center")
      .setVerticalAlignment("middle")
      .setFontColor("black");
    }

    // 3. Name / Kontingen formulas (only round 0)
    rowKeys = Object.keys(batchNameFormulas);
    for (var bi = 0; bi < rowKeys.length; bi++) {
     tr2 = parseInt(rowKeys[bi]);
     targetSheet
      .getRange(tr2, colName)
      .setFormula(batchNameFormulas[tr2][0][0]);
     targetSheet
      .getRange(tr2 + 1, colName)
      .setFormula(batchKontFormulas[tr2][0][0]);
    }

    // 4. Score header rows + formula rows
    rowKeys = Object.keys(batchScoreRow1);
    for (var bi = 0; bi < rowKeys.length; bi++) {
     tr2 = parseInt(rowKeys[bi]);
     var sr1 = batchScoreRow1[tr2];
     var sb1 = batchScoreRow1Bg[tr2];
     var sf2 = batchScoreRow2F[tr2];
     var sb2 = batchScoreRow2Bg[tr2];
     var lenSB = sr1.length;
     targetSheet
      .getRange(tr2, colName + 1, 1, lenSB)
      .setValues([sr1])
      .setBackgrounds([sb1])
      .setHorizontalAlignment("center")
      .setVerticalAlignment("middle")
      .setFontSize(8)
      .setFontColor("#333333")
      .setFontWeight("bold")
      .setBorder(true, true, true, true, true, true);
     // Build formula / value arrays — pure values where empty, formula where formula string
     var hasFormula = false;
     for (var fi = 0; fi < sf2.length; fi++) {
      if (sf2[fi] !== "") {
       hasFormula = true;
       break;
      }
     }
     if (hasFormula) {
      targetSheet
       .getRange(tr2 + 1, colName + 1, 1, lenSB)
       .setFormulas([sf2])
       .setBackgrounds([sb2])
       .setHorizontalAlignment("center")
       .setVerticalAlignment("middle")
       .setBorder(true, true, true, true, true, true);
     } else {
      targetSheet
       .getRange(tr2 + 1, colName + 1, 1, lenSB)
       .setValues([sf2])
       .setBackgrounds([sb2])
       .setHorizontalAlignment("center")
       .setVerticalAlignment("middle")
       .setBorder(true, true, true, true, true, true);
     }
    }

    // 5. Total score merged cell
    rowKeys = Object.keys(batchTotalFormula);
    for (var bi = 0; bi < rowKeys.length; bi++) {
     tr2 = parseInt(rowKeys[bi]);
     // currentScoreCol for this round — recompute from colName
     var tcol = colName + 1 + elimRambahan * (elimArrow + 1) + 1; // colName+1 + (arrows+Rx)*rambahan + SO
     targetSheet
      .getRange(tr2, tcol, 2, 1)
      .merge()
      .setBackground("#FFF2CC")
      .setBorder(true, true, true, true, false, false)
      .setFontWeight("bold")
      .setHorizontalAlignment("center")
      .setVerticalAlignment("middle");
     targetSheet.getRange(tr2, tcol).setFormula(batchTotalFormula[tr2]);
    }

    // 6. Win/lose formulas
    for (var bi = 0; bi < batchWinFormulas.length; bi++) {
     var wf = batchWinFormulas[bi];
     targetSheet.getRange(wf.row, wf.col).setFormula(wf.formula);
    }

    // 7. Bracket border ops (still individual, but fewer than before)
    for (var bi = 0; bi < batchBorderOps.length; bi++) {
     var bo = batchBorderOps[bi];
     if (bo.spanRows) {
      targetSheet
       .getRange(bo.row, bo.col, bo.spanRows, 1)
       .setBorder(
        null,
        null,
        null,
        true,
        null,
        null,
        "black",
        SpreadsheetApp.BorderStyle.SOLID,
       );
     } else {
      targetSheet
       .getRange(bo.row, bo.col)
       .setBorder(
        null,
        null,
        bo.bottom ? true : null,
        null,
        null,
        null,
        "black",
        SpreadsheetApp.BorderStyle.SOLID,
       );
     }
    }

    // Flush every round to keep within time limits
    SpreadsheetApp.flush();
   } // end round loop

   if (elimRounds >= 2) {
    var bronzeRound = elimRounds - 1;
    var brLabelCol = aduanStartCol + bronzeRound * colsPerElimRound;
    var brNameCol = brLabelCol + 1;
    var bronzeStartRow = startRowBagan + bagan * 4 + 4;
    var bronzeStep = 4;

    targetSheet
     .getRange(bronzeStartRow - 2, brLabelCol, 1, scoreCols + 2)
     .merge()
     .setValue("PEREBUTAN JUARA 3")
     .setBackground("#E69138")
     .setFontColor("white")
     .setFontWeight("bold")
     .setHorizontalAlignment("center")
     .setVerticalAlignment("middle");

    for (var p = 0; p < 2; p++) {
     var bRow = bronzeStartRow + p * bronzeStep;
     var bFace = p === 0 ? "A" : "B";

     targetSheet
      .getRange(bRow, brLabelCol, 2, 1)
      .merge()
      .setValue("J3-" + bFace)
      .setBackground("#FF0000")
      .setFontColor("white")
      .setFontWeight("bold")
      .setFontSize(9)
      .setHorizontalAlignment("center")
      .setVerticalAlignment("middle")
      .setBorder(true, true, true, true, false, false);
     targetSheet
      .getRange(bRow, brNameCol)
      .setBackground("#F4CCCC")
      .setBorder(true, true, false, true, false, false)
      .setFontWeight("bold")
      .setHorizontalAlignment("center")
      .setVerticalAlignment("middle");
     targetSheet
      .getRange(bRow + 1, brNameCol)
      .setBackground("white")
      .setBorder(false, true, true, true, false, false)
      .setFontSize(9)
      .setHorizontalAlignment("center")
      .setVerticalAlignment("middle");
     targetSheet.setColumnWidth(brNameCol, 200);

     var cScoreCol = brNameCol + 1;
     var rColRefsJ3 = [];
     var scoreRow1J3 = [];
     var scoreRow2J3 = [];
     var bgRow1J3 = [];
     var bgRow2J3 = [];

     for (var er3 = 1; er3 <= elimRambahan; er3++) {
      var startA3 = cScoreCol;
      for (var ea3 = 1; ea3 <= elimArrow; ea3++) {
       scoreRow1J3.push("A" + ea3);
       scoreRow2J3.push("");
       bgRow1J3.push("#EEEEEE");
       bgRow2J3.push("white");
       cScoreCol++;
      }
      var endA3 = cScoreCol - 1;

      scoreRow1J3.push("R" + er3);
      scoreRow2J3.push(
       "=SUM(" +
        getColLetter(startA3) +
        (bRow + 1) +
        ":" +
        getColLetter(endA3) +
        (bRow + 1) +
        ") + COUNTIF(" +
        getColLetter(startA3) +
        (bRow + 1) +
        ":" +
        getColLetter(endA3) +
        (bRow + 1) +
        '; "+")*6',
      );
      bgRow1J3.push("#EEEEEE");
      bgRow2J3.push("#FCE5CD");
      rColRefsJ3.push(getColLetter(cScoreCol) + (bRow + 1));
      cScoreCol++;
     }

     scoreRow1J3.push("SO");
     scoreRow2J3.push("");
     bgRow1J3.push("#EEEEEE");
     bgRow2J3.push("white");
     cScoreCol++;

     var lenJ3 = scoreRow1J3.length;

     targetSheet
      .getRange(bRow, brNameCol + 1, 1, lenJ3)
      .setValues([scoreRow1J3])
      .setBackgrounds([bgRow1J3])
      .setHorizontalAlignment("center")
      .setVerticalAlignment("middle")
      .setFontSize(8)
      .setFontWeight("bold")
      .setBorder(true, true, true, true, true, true);
     targetSheet
      .getRange(bRow + 1, brNameCol + 1, 1, lenJ3)
      .setFormulas([scoreRow2J3])
      .setBackgrounds([bgRow2J3])
      .setHorizontalAlignment("center")
      .setVerticalAlignment("middle")
      .setBorder(true, true, true, true, true, true);
     targetSheet
      .getRange(bRow, cScoreCol, 2, 1)
      .merge()
      .setBackground("#FFF2CC")
      .setBorder(true, true, true, true, false, false)
      .setFontWeight("bold")
      .setHorizontalAlignment("center")
      .setVerticalAlignment("middle");

     if (rColRefsJ3.length > 0) {
      targetSheet
       .getRange(bRow, cScoreCol)
       .setFormula("=SUM(" + rColRefsJ3.join(", ") + ")");
     }

     var s1 = cScoreCol + 1;
     var s2 = cScoreCol + 2;
     if (p === 0) {
      targetSheet
       .getRange(bRow, s1)
       .setBorder(
        null,
        null,
        true,
        null,
        null,
        null,
        "black",
        SpreadsheetApp.BorderStyle.SOLID,
       );
      targetSheet
       .getRange(bRow + bronzeStep, s1)
       .setBorder(
        null,
        null,
        true,
        null,
        null,
        null,
        "black",
        SpreadsheetApp.BorderStyle.SOLID,
       );
      targetSheet
       .getRange(bRow + 1, s1, bronzeStep, 1)
       .setBorder(
        null,
        null,
        null,
        true,
        null,
        null,
        "black",
        SpreadsheetApp.BorderStyle.SOLID,
       );
      targetSheet
       .getRange(bRow + 2, s2)
       .setBorder(
        null,
        null,
        true,
        null,
        null,
        null,
        "black",
        SpreadsheetApp.BorderStyle.SOLID,
       );
     }
    }

    var j3Col = brLabelCol + colsPerElimRound;
    var j3Row = bronzeStartRow + 2;
    targetSheet
     .getRange(j3Row - 1, j3Col)
     .setValue("JUARA 3")
     .setFontSize(10)
     .setFontWeight("bold")
     .setHorizontalAlignment("center");

    var topRowJ3 = bronzeStartRow;
    var botRowJ3 = bronzeStartRow + bronzeStep;
    var tScoreColJ3 = getColLetter(cScoreCol);

    var p1ScoreJ3 = tScoreColJ3 + topRowJ3;
    var p2ScoreJ3 = tScoreColJ3 + botRowJ3;
    var p1NameJ3 = getColLetter(brNameCol) + topRowJ3;
    var p2NameJ3 = getColLetter(brNameCol) + botRowJ3;
    var p1KontingenJ3 = getColLetter(brNameCol) + (topRowJ3 + 1);
    var p2KontingenJ3 = getColLetter(brNameCol) + (botRowJ3 + 1);
    var p1ArrowRangeJ3 =
     getColLetter(brNameCol + 1) +
     (topRowJ3 + 1) +
     ":" +
     getColLetter(cScoreCol - 2) +
     (topRowJ3 + 1);
    var p2ArrowRangeJ3 =
     getColLetter(brNameCol + 1) +
     (botRowJ3 + 1) +
     ":" +
     getColLetter(cScoreCol - 2) +
     (botRowJ3 + 1);
    var p1SOJ3 = getColLetter(cScoreCol - 1) + (topRowJ3 + 1);
    var p2SOJ3 = getColLetter(cScoreCol - 1) + (botRowJ3 + 1);

    var getWinJ3Formula = function (ret1, ret2) {
     var f =
      "=IF(AND(" +
      p1ScoreJ3 +
      "=0, " +
      p2ScoreJ3 +
      '=0), "", IF(' +
      p1ScoreJ3 +
      ">" +
      p2ScoreJ3 +
      ", " +
      ret1 +
      ", IF(" +
      p2ScoreJ3 +
      ">" +
      p1ScoreJ3 +
      ", " +
      ret2 +
      ", ";
     f +=
      "IF(COUNTIF(" +
      p1ArrowRangeJ3 +
      ', "+")>COUNTIF(' +
      p2ArrowRangeJ3 +
      ', "+"), ' +
      ret1 +
      ", IF(COUNTIF(" +
      p2ArrowRangeJ3 +
      ', "+")>COUNTIF(' +
      p1ArrowRangeJ3 +
      ', "+"), ' +
      ret2 +
      ", ";
     f +=
      "IF(COUNTIF(" +
      p1ArrowRangeJ3 +
      ", 6)>COUNTIF(" +
      p2ArrowRangeJ3 +
      ", 6), " +
      ret1 +
      ", IF(COUNTIF(" +
      p2ArrowRangeJ3 +
      ", 6)>COUNTIF(" +
      p1ArrowRangeJ3 +
      ", 6), " +
      ret2 +
      ", ";
     f +=
      "IF(COUNTIF(" +
      p1ArrowRangeJ3 +
      ", 5)>COUNTIF(" +
      p2ArrowRangeJ3 +
      ", 5), " +
      ret1 +
      ", IF(COUNTIF(" +
      p2ArrowRangeJ3 +
      ", 5)>COUNTIF(" +
      p1ArrowRangeJ3 +
      ", 5), " +
      ret2 +
      ", ";
     f +=
      "IF(" +
      p1SOJ3 +
      ">" +
      p2SOJ3 +
      ", " +
      ret1 +
      ", IF(" +
      p2SOJ3 +
      ">" +
      p1SOJ3 +
      ", " +
      ret2 +
      ', "")))))))))))';
     return f;
    };

    targetSheet
     .getRange(j3Row, j3Col)
     .setFormula(getWinJ3Formula(p1NameJ3, p2NameJ3))
     .setBackground("#FCE5CD")
     .setBorder(true, true, false, true, false, false)
     .setFontWeight("bold")
     .setHorizontalAlignment("center")
     .setVerticalAlignment("middle");
    targetSheet
     .getRange(j3Row + 1, j3Col)
     .setFormula(getWinJ3Formula(p1KontingenJ3, p2KontingenJ3))
     .setBackground("white")
     .setBorder(false, true, true, true, false, false)
     .setFontSize(9)
     .setHorizontalAlignment("center")
     .setVerticalAlignment("middle");
   }

   var hurufKolomAwalElim = getColLetter(aduanStartCol);
   var maxColAduanIndex = aduanStartCol + totalElimCols - 1;
   var hurufKolomAkhirElim = getColLetter(maxColAduanIndex);
   sheet
    .getRange("B20")
    .setValue(
     "'Input Skor'!" +
      hurufKolomAwalElim +
      "1:" +
      hurufKolomAkhirElim +
      (5 + bagan * 4 + 15),
    );
  }
 }
}
