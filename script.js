document.getElementById("btn-share").onclick = () => {
  const savedLogs = JSON.parse(localStorage.getItem("machineLogs")) || [];
  if (savedLogs.length === 0) {
    alert("⚠️ لا يوجد سجل للمشاركة!");
    return;
  }

  // إنشاء CSV مع BOM لحل مشاكل العربية
  let csvContent = "التاريخ والوقت,الحدث\n";
  savedLogs.forEach(log => {
    csvContent += `"${log.time}","${log.text}"\n`;
  });
  const blob = new Blob(["\uFEFF" + csvContent], { type: "text/csv;charset=utf-8;" });

  // تحويل Blob إلى رابط مؤقت
  const file = new File([blob], "سجل_توقفات_الآلة.csv", { type: "text/csv" });

  // مشاركة الملف باستخدام Web Share API (يدعم Android و Mobile)
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    navigator.share({
      files: [file],
      title: "سجل توقفات الآلة",
      text: "إرسال سجل توقفات الآلة"
    }).catch((error) => alert("❌ حدث خطأ أثناء المشاركة: " + error));
  } else {
    alert("⚠️ المشاركة غير مدعومة في هذا المتصفح، يرجى تحميل الملف أولاً.");
  }
};