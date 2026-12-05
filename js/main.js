/**
 * Student Results Management System - JavaScript OOP & DOM Manipulation
 * نظام إدارة نتائج الطلاب ولجنة الرأفة
 * 
 * الميزات المطبقة:
 * - ES6 Classes & Encapsulation
 * - Private Fields (#name, #subject1, #subject2, #subject3, #attendance)
 * - Getters and Setters مع شروط التحقق الكاملة (Validation)
 * - معالجة الأخطاء بواسطة Try / Catch
 * - التعامل الآمن مع DOM (استخدام createElement و textContent لمنع ثغرات XSS)
 * - دوال المصفوفات المتقدمة: filter, map, reduce لتطبيق قواعد لجنة الرأفة
 * - قوالب النصوص Template Literals
 */

// ==========================================================================
// 1. تعريف الـ Class: Student مع الحقول الخاصة والـ Getters / Setters
// ==========================================================================
class Student {
  // الحقول الخاصة (Private Fields) لحماية البيانات وتطبيق Encapsulation
  #name;
  #subject1;
  #subject2;
  #subject3;
  #attendance;

  /**
   * باني الكائن (Constructor)
   * يتم تمرير القيم إلى الـ Setters لضمان التحقق من صحة البيانات عند الإنشاء
   */
  constructor(name, subject1, subject2, subject3, attendance) {
    this.name = name;
    this.subject1 = subject1;
    this.subject2 = subject2;
    this.subject3 = subject3;
    this.attendance = attendance;
  }

  // --- اسم الطالب (Student Name) ---
  get name() {
    return this.#name;
  }

  set name(value) {
    if (!value || typeof value !== "string" || value.trim() === "") {
      throw new Error("اسم الطالب مطلوب ولا يمكن تركه فارغاً.");
    }
    this.#name = value.trim();
  }

  // --- درجة المادة الأولى (Subject 1) ---
  get subject1() {
    return this.#subject1;
  }

  set subject1(value) {
    if (value === null || value === undefined || (typeof value === "string" && value.trim() === "")) {
      throw new Error("درجة المادة الأولى مطلوبة ولا يمكن تركها فارغة.");
    }
    const num = Number(value);
    if (isNaN(num)) {
      throw new Error("درجة المادة الأولى يجب أن تكون قيمة رقمية.");
    }
    if (num < 0 || num > 100) {
      throw new Error("درجة المادة الأولى يجب أن تكون بين 0 و 100.");
    }
    this.#subject1 = num;
  }

  // --- درجة المادة الثانية (Subject 2) ---
  get subject2() {
    return this.#subject2;
  }

  set subject2(value) {
    if (value === null || value === undefined || (typeof value === "string" && value.trim() === "")) {
      throw new Error("درجة المادة الثانية مطلوبة ولا يمكن تركها فارغة.");
    }
    const num = Number(value);
    if (isNaN(num)) {
      throw new Error("درجة المادة الثانية يجب أن تكون قيمة رقمية.");
    }
    if (num < 0 || num > 100) {
      throw new Error("درجة المادة الثانية يجب أن تكون بين 0 و 100.");
    }
    this.#subject2 = num;
  }

  // --- درجة المادة الثالثة (Subject 3) ---
  get subject3() {
    return this.#subject3;
  }

  set subject3(value) {
    if (value === null || value === undefined || (typeof value === "string" && value.trim() === "")) {
      throw new Error("درجة المادة الثالثة مطلوبة ولا يمكن تركها فارغة.");
    }
    const num = Number(value);
    if (isNaN(num)) {
      throw new Error("درجة المادة الثالثة يجب أن تكون قيمة رقمية.");
    }
    if (num < 0 || num > 100) {
      throw new Error("درجة المادة الثالثة يجب أن تكون بين 0 و 100.");
    }
    this.#subject3 = num;
  }

  // --- نسبة الحضور (Attendance Percentage) ---
  get attendance() {
    return this.#attendance;
  }

  set attendance(value) {
    if (value === null || value === undefined || (typeof value === "string" && value.trim() === "")) {
      throw new Error("نسبة الحضور مطلوبة ولا يمكن تركها فارغة.");
    }
    const num = Number(value);
    if (isNaN(num)) {
      throw new Error("نسبة الحضور يجب أن تكون قيمة رقمية.");
    }
    if (num < 0 || num > 100) {
      throw new Error("نسبة الحضور يجب أن تكون بين 0 و 100.");
    }
    this.#attendance = num;
  }

  /**
   * حساب متوسط درجات الطالب
   * @returns {number} متوسط درجات المواد الثلاث
   */
  calculateAverage() {
    return (this.#subject1 + this.#subject2 + this.#subject3) / 3;
  }

  /**
   * تحديد الحالة الأكاديمية للطالب
   * @returns {string} ناجح / مستحق للرأفة / راسب
   */
  getStatus() {
    const avg = this.calculateAverage();
    if (avg >= 50) return "ناجح";
    if (avg >= 40 && avg <= 49) return "مستحق للرأفة";
    return "راسب";
  }
}

// ==========================================================================
// 2. إدارة الحالة العامة للبيانات (State)
// ==========================================================================
let studentsList = [];

// ==========================================================================
// 3. الوصول إلى عناصر DOM باستخدام document.getElementById
// ==========================================================================
// حقول الإدخال والنموذج
const studentForm = document.getElementById("studentForm");
const studentNameInput = document.getElementById("studentName");
const subject1Input = document.getElementById("subject1");
const subject2Input = document.getElementById("subject2");
const subject3Input = document.getElementById("subject3");
const attendanceInput = document.getElementById("attendance");

// أزرار التحكم
const addStudentBtn = document.getElementById("addStudentBtn");
const resetFormBtn = document.getElementById("resetFormBtn");
const activateGraceBtn = document.getElementById("activateGraceBtn");

// صناديق التنبيه والرسائل
const errorMessageContainer = document.getElementById("errorMessageContainer");
const errorMessageText = document.getElementById("errorMessageText");
const closeErrorBtn = document.getElementById("closeErrorBtn");

const successMessageContainer = document.getElementById("successMessageContainer");
const successMessageText = document.getElementById("successMessageText");
const closeSuccessBtn = document.getElementById("closeSuccessBtn");

// جدول الطلاب والعدادات
const studentsTableBody = document.getElementById("studentsTableBody");
const emptyTableState = document.getElementById("emptyTableState");
const studentsCountBadge = document.getElementById("studentsCountBadge");

// بطاقات الإحصائيات في الصفحة الرئيسية
const statTotalStudents = document.getElementById("statTotalStudents");
const statPassedStudents = document.getElementById("statPassedStudents");
const statStrugglingStudents = document.getElementById("statStrugglingStudents");
const statTopAverage = document.getElementById("statTopAverage");

// عناصر تقرير لجنة الرأفة
const graceInitialPlaceholder = document.getElementById("graceInitialPlaceholder");
const graceReportContent = document.getElementById("graceReportContent");

// ==========================================================================
// 4. الدوال المساعدة لإدارة واجهة المستخدم (UI Helpers)
// ==========================================================================

/**
 * إظهار رسالة خطأ داخل صندوق الرسائل في الصفحة
 * @param {string} message - نص رسالة الخطأ
 */
const showError = (message) => {
  errorMessageText.textContent = message;
  errorMessageContainer.classList.remove("d-none");
  hideSuccess();
  errorMessageContainer.scrollIntoView({ behavior: "smooth", block: "nearest" });
};

/**
 * إخفاء صندوق رسائل الخطأ
 */
const hideError = () => {
  errorMessageContainer.classList.add("d-none");
  errorMessageText.textContent = "";
};

/**
 * إظهار رسالة نجاح داخل صندوق النجاح في الصفحة
 * @param {string} message - نص رسالة النجاح
 */
const showSuccess = (message) => {
  successMessageText.textContent = message;
  successMessageContainer.classList.remove("d-none");
  hideError();
  // إخفاء تلقائي بعد 5 ثوانٍ لتحسين تجربة المستخدم
  setTimeout(() => {
    hideSuccess();
  }, 5000);
};

/**
 * إخفاء صندوق رسائل النجاح
 */
const hideSuccess = () => {
  successMessageContainer.classList.add("d-none");
  successMessageText.textContent = "";
};

/**
 * تفريغ حقول الإدخال في النموذج
 */
const clearFormInputs = () => {
  studentNameInput.value = "";
  subject1Input.value = "";
  subject2Input.value = "";
  subject3Input.value = "";
  attendanceInput.value = "";
  studentNameInput.focus();
};

/**
 * تحديث بطاقات الإحصائيات العلوية وأزرار التحكم
 */
const updateDashboardStats = () => {
  const total = studentsList.length;
  statTotalStudents.textContent = total;
  studentsCountBadge.textContent = `عدد الطلاب: ${total}`;

  // تمكين أو تعطيل زر لجنة الرأفة بناءً على وجود طلاب مسجلين
  activateGraceBtn.disabled = total === 0;

  if (total === 0) {
    statPassedStudents.textContent = "0";
    statStrugglingStudents.textContent = "0";
    statTopAverage.textContent = "-";
    return;
  }

  // حساب عدد الناجحين
  const passedCount = studentsList.filter((s) => s.calculateAverage() >= 50).length;
  statPassedStudents.textContent = passedCount;

  // حساب عدد مستحقي الرأفة (بين 40 و 49)
  const strugglingCount = studentsList.filter((s) => {
    const avg = s.calculateAverage();
    return avg >= 40 && avg <= 49;
  }).length;
  statStrugglingStudents.textContent = strugglingCount;

  // حساب أعلى متوسط
  const maxAverage = Math.max(...studentsList.map((s) => s.calculateAverage()));
  statTopAverage.textContent = `${maxAverage.toFixed(2)}%`;
};

/**
 * إعادة رسم جدول الطلاب مع استخدام createElement و textContent لضمان الأمان ومكافحة XSS
 */
const renderStudentsTable = () => {
  // تفريغ محتوى الجدول الحالي
  studentsTableBody.innerHTML = "";

  // في حال عدم وجود طلاب، عرض رسالة الحالة الفارغة
  if (studentsList.length === 0) {
    const emptyRow = document.createElement("tr");
    emptyRow.id = "emptyTableState";

    const emptyCell = document.createElement("td");
    emptyCell.colSpan = 9;
    emptyCell.className = "py-5 text-center text-muted";

    const containerDiv = document.createElement("div");
    containerDiv.className = "py-4";

    const icon = document.createElement("i");
    icon.className = "bi bi-folder-x fs-1 text-secondary opacity-50 d-block mb-2";

    const title = document.createElement("h6");
    title.className = "fw-bold text-secondary mb-1";
    title.textContent = "لا يوجد طلاب مسجلون حتى الآن";

    const desc = document.createElement("p");
    desc.className = "small text-muted mb-0";
    desc.textContent = "قم بإدخال بيانات الطالب من النموذج المقابل ثم اضغط \"إضافة طالب\".";

    containerDiv.appendChild(icon);
    containerDiv.appendChild(title);
    containerDiv.appendChild(desc);
    emptyCell.appendChild(containerDiv);
    emptyRow.appendChild(emptyCell);
    studentsTableBody.appendChild(emptyRow);
    return;
  }

  // رسم صفوف الطلاب
  studentsList.forEach((student, index) => {
    const tr = document.createElement("tr");

    // 1. عمود الرقم التسلسلي (#)
    const tdIndex = document.createElement("td");
    tdIndex.className = "fw-semibold text-muted";
    tdIndex.textContent = index + 1;
    tr.appendChild(tdIndex);

    // 2. عمود اسم الطالب (بشكل آمن تماماً عبر textContent)
    const tdName = document.createElement("td");
    tdName.className = "text-start fw-bold text-slate-800";
    tdName.textContent = student.name;
    tr.appendChild(tdName);

    // 3. المادة الأولى
    const tdSub1 = document.createElement("td");
    tdSub1.textContent = student.subject1.toFixed(2);
    tr.appendChild(tdSub1);

    // 4. المادة الثانية
    const tdSub2 = document.createElement("td");
    tdSub2.textContent = student.subject2.toFixed(2);
    tr.appendChild(tdSub2);

    // 5. المادة الثالثة
    const tdSub3 = document.createElement("td");
    tdSub3.textContent = student.subject3.toFixed(2);
    tr.appendChild(tdSub3);

    // 6. نسبة الحضور
    const tdAtt = document.createElement("td");
    const attBadge = document.createElement("span");
    attBadge.className = student.attendance >= 75 
      ? "badge bg-success-subtle text-success border border-success-subtle attendance-pill" 
      : "badge bg-danger-subtle text-danger border border-danger-subtle attendance-pill";
    attBadge.textContent = `${student.attendance.toFixed(1)}%`;
    tdAtt.appendChild(attBadge);
    tr.appendChild(tdAtt);

    // 7. المتوسط الحسابي
    const average = student.calculateAverage();
    const tdAvg = document.createElement("td");
    tdAvg.className = "fw-bold";
    tdAvg.textContent = `${average.toFixed(2)}%`;
    tr.appendChild(tdAvg);

    // 8. الحالة الأكاديمية (شارة ملونة)
    const tdStatus = document.createElement("td");
    const statusBadge = document.createElement("span");
    const status = student.getStatus();

    if (status === "ناجح") {
      statusBadge.className = "badge passed-badge rounded-pill px-3 py-1";
    } else if (status === "مستحق للرأفة") {
      statusBadge.className = "badge struggling-badge rounded-pill px-3 py-1";
    } else {
      statusBadge.className = "badge failed-badge rounded-pill px-3 py-1";
    }
    statusBadge.textContent = status;
    tdStatus.appendChild(statusBadge);
    tr.appendChild(tdStatus);

    // 9. زر الإجراء (حذف اختياري لدعم إدارة السجل)
    const tdAction = document.createElement("td");
    const deleteBtn = document.createElement("button");
    deleteBtn.className = "btn btn-outline-danger btn-sm rounded-circle p-1";
    deleteBtn.title = "حذف الطالب";
    deleteBtn.innerHTML = '<i class="bi bi-trash3"></i>';
    deleteBtn.addEventListener("click", () => deleteStudent(index));
    tdAction.appendChild(deleteBtn);
    tr.appendChild(tdAction);

    studentsTableBody.appendChild(tr);
  });
};

/**
 * حذف طالب من القائمة وتحديث الواجهة
 * @param {number} index - مؤشر الطالب في المصفوفة
 */
const deleteStudent = (index) => {
  const student = studentsList[index];
  if (!student) return;

  const confirmed = confirm(`هل أنت متأكد من رغبتك في حذف بيانات الطالب "${student.name}"؟`);
  if (!confirmed) return;

  studentsList.splice(index, 1);
  renderStudentsTable();
  updateDashboardStats();
  showSuccess(`تم حذف بيانات الطالب بنجاح.`);

  // في حال تم تفعيل تقرير الرأفة سابقاً، نعيد إخفاءه للتحديث
  resetGraceReportView();
};

/**
 * إعادة ضبط عرض تقرير لجنة الرأفة إلى الحالة الابتدائية
 */
const resetGraceReportView = () => {
  graceInitialPlaceholder.classList.remove("d-none");
  graceReportContent.classList.add("d-none");
  graceReportContent.innerHTML = "";
};

// ==========================================================================
// 5. معالجة إضافة طالب جديد (Form Submission & Error Handling)
// ==========================================================================
const handleAddStudent = () => {
  // 1. استخدام Try / Catch للتعامل مع الأخطاء والتحقق من صحة البيانات
  try {
    // 2. قراءة القيم من حقول الإدخال
    const nameValue = studentNameInput.value;
    const sub1Value = subject1Input.value;
    const sub2Value = subject2Input.value;
    const sub3Value = subject3Input.value;
    const attendanceValue = attendanceInput.value;

    // 3. إنشاء Object جديد من Class Student (سيرمي Error تلقائياً إذا كانت البيانات غير صالحة)
    const newStudent = new Student(
      nameValue,
      sub1Value,
      sub2Value,
      sub3Value,
      attendanceValue
    );

    // 4. إضافة الطالب إلى studentsList باستخدام push
    studentsList.push(newStudent);

    // 5. عرض بيانات الطالب في الجدول على الشاشة وتحديث الإحصائيات
    renderStudentsTable();
    updateDashboardStats();

    // 6. عرض رسالة نجاح
    showSuccess(`تمت إضافة الطالب "${newStudent.name}" بنجاح إلى سجل النتائج.`);

    // 7. مسح الحقول بعد نجاح الإضافة فقط
    clearFormInputs();

    // إخفاء أي تقرير رأفة قديم لحث المستخدم على إعادة تشغيله
    resetGraceReportView();

  } catch (error) {
    // في حالة وجود خطأ: التقط الخطأ باستخدام catch
    // اعرض error.message داخل صندوق رسائل الخطأ في الصفحة، ولا تكتفِ بطباعته في Console
    showError(error.message);
  }
};

// ==========================================================================
// 6. تفعيل لجنة الرأفة باستخدام Array Methods (Filter, Map, Reduce)
// ==========================================================================
const handleActivateGrace = () => {
  // إخفاء التنبيهات السابقة
  hideError();

  // التحقق من وجود طلاب مسجلين
  if (studentsList.length === 0) {
    showError("لا يمكن تفعيل لجنة الرأفة لعدم وجود طلاب مسجلين في النظام.");
    return;
  }

  // ------------------------------------------------------------------------
  // أولاً: Filter
  // استخراج الطلاب الذين يقع متوسط درجاتهم بين 40 و 49 (شاملاً الحدين)
  // ------------------------------------------------------------------------
  const strugglingStudents = studentsList.filter((student) => {
    const avg = student.calculateAverage();
    return avg >= 40 && avg <= 49;
  });

  // شرط لمنع القسمة على صفر وعرض رسالة مناسبة إذا لم يوجد طلاب متعثرون
  if (strugglingStudents.length === 0) {
    graceInitialPlaceholder.classList.add("d-none");
    graceReportContent.classList.remove("d-none");

    // إنشاء تقرير عدم وجود طلاب متعثرين باستخدام Template Literals
    graceReportContent.innerHTML = `
      <div class="alert alert-info border-info-subtle rounded-3 p-4 text-center my-2">
        <i class="bi bi-emoji-smile fs-1 text-info d-block mb-2"></i>
        <h5 class="fw-bold text-slate-800">لا يوجد طلاب متعثرون مستحقون للرأفة حالياً</h5>
        <p class="text-muted mb-0">
          تم فحص جميع نتائج الطلاب المسجلين وعددهم (<strong>${studentsList.length}</strong>) طالب، 
          ولم يتم العثور على أي طالب يقع متوسط درجاته في نطاق الرأفة المعتمد [40 - 49].
        </p>
      </div>
    `;

    graceReportContent.scrollIntoView({ behavior: "smooth", block: "nearest" });
    return;
  }

  // ------------------------------------------------------------------------
  // ثانياً: Map
  // إضافة 5 درجات إلى متوسط كل طالب متعثر مع ضمان عدم تجاوز 100
  // ------------------------------------------------------------------------
  const updatedStudents = strugglingStudents.map((student) => {
    const originalAvg = student.calculateAverage();
    // إضافة 5 درجات مع تحديد الحد الأقصى 100
    const newAvg = Math.min(originalAvg + 5, 100);

    return {
      name: student.name,
      originalAvg: originalAvg,
      newAvg: newAvg,
      isPassedNow: newAvg >= 50
    };
  });

  // ------------------------------------------------------------------------
  // ثالثاً: Reduce
  // جمع المتوسطات الجديدة للطلاب المتعثرين، ثم قسمة الناتج على عددهم لحساب المتوسط العام بعد الرأفة
  // ------------------------------------------------------------------------
  const totalNewAverages = updatedStudents.reduce((accumulator, studentItem) => {
    return accumulator + studentItem.newAvg;
  }, 0);

  // حساب المتوسط العام مع التحقق المسبق لمنع القسمة على صفر
  const overallAverageAfterGrace = updatedStudents.length > 0 
    ? (totalNewAverages / updatedStudents.length) 
    : 0;

  // ------------------------------------------------------------------------
  // رابعاً: التقرير النهائي (Final Report) باستخدام Template Literals و ${}
  // ------------------------------------------------------------------------
  
  // بناء جدول قائمة الطلاب المتعثرين
  const studentsRowsHTML = updatedStudents.map((item, idx) => {
    // تنسيق اسم الطالب وحمايته عند الإدراج
    const sanitizedName = String(item.name).replace(/</g, "&lt;").replace(/>/g, "&gt;");
    const statusText = item.isPassedNow ? "ناجح بعد الرأفة" : "ما زال راسباً";
    const statusClass = item.isPassedNow ? "bg-success" : "bg-danger";

    return `
      <tr>
        <td class="fw-bold">${idx + 1}</td>
        <td class="text-start fw-semibold">${sanitizedName}</td>
        <td><span class="badge bg-light text-dark border px-2 py-1">${item.originalAvg.toFixed(2)}%</span></td>
        <td><span class="badge bg-warning-subtle text-warning-emphasis border border-warning-subtle px-2 py-1">+5 درجات</span></td>
        <td><strong class="text-primary">${item.newAvg.toFixed(2)}%</strong></td>
        <td><span class="badge ${statusClass} rounded-pill px-3 py-1">${statusText}</span></td>
      </tr>
    `;
  }).join("");

  // تجميع التقرير النهائي الأكاديمي بواسطة Template Literals
  const reportHTML = `
    <div class="report-box border border-primary-subtle rounded-3 p-4 bg-light-subtle shadow-sm">
      
      <!-- رأس التقرير ومعلوماته الأساسية -->
      <div class="d-flex flex-wrap justify-content-between align-items-center border-bottom pb-3 mb-4 gap-2">
        <div>
          <h4 class="h5 fw-bold text-slate-800 mb-1">
            <i class="bi bi-file-earmark-check-fill text-primary me-2"></i>
            التقرير الأكاديمي المعتمد للجنة الرأفة
          </h4>
          <span class="text-muted small">تاريخ وموعد الجلسة: ${new Date().toLocaleDateString("ar-EG", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</span>
        </div>
        <div>
          <span class="badge bg-success-subtle text-success border border-success-subtle px-3 py-2 rounded-pill fs-6">
            <i class="bi bi-patch-check-fill me-1"></i> تم اعتماد التعديلات بنجاح
          </span>
        </div>
      </div>

      <!-- ملخص الأرقام والإحصائيات -->
      <div class="row g-3 mb-4 text-center">
        <div class="col-sm-4">
          <div class="p-3 bg-white rounded-3 border shadow-xs">
            <span class="text-muted small d-block mb-1">عدد الطلاب المتعثرين (المستفيدين)</span>
            <h3 class="fw-bold text-warning mb-0">${updatedStudents.length}</h3>
          </div>
        </div>

        <div class="col-sm-4">
          <div class="p-3 bg-white rounded-3 border shadow-xs">
            <span class="text-muted small d-block mb-1">مجموع المتوسطات بعد الرأفة</span>
            <h3 class="fw-bold text-slate-800 mb-0">${totalNewAverages.toFixed(2)}</h3>
          </div>
        </div>

        <div class="col-sm-4">
          <div class="p-3 bg-white rounded-3 border shadow-xs">
            <span class="text-muted small d-block mb-1">المتوسط العام للطلاب بعد الرأفة</span>
            <h3 class="fw-bold text-primary mb-0">${overallAverageAfterGrace.toFixed(2)}%</h3>
          </div>
        </div>
      </div>

      <!-- قائمة أسماء وتفاصيل درجات الطلاب المتعثرين -->
      <div class="table-responsive bg-white rounded-3 border mb-3">
        <table class="table table-hover align-middle mb-0 text-center">
          <thead class="table-light">
            <tr>
              <th scope="col" class="py-2">#</th>
              <th scope="col" class="py-2 text-start">اسم الطالب المتعثر</th>
              <th scope="col" class="py-2">المتوسط قبل الرأفة</th>
              <th scope="col" class="py-2">منحة الرأفة</th>
              <th scope="col" class="py-2">المتوسط بعد الرأفة</th>
              <th scope="col" class="py-2">النتيجة النهائية</th>
            </tr>
          </thead>
          <tbody>
            ${studentsRowsHTML}
          </tbody>
        </table>
      </div>

      <!-- ملاحظات لجنة الرأفة وقرار الاعتماد -->
      <div class="p-3 bg-white rounded-3 border text-slate-700 small">
        <div class="fw-bold mb-1"><i class="bi bi-shield-check text-success me-1"></i> بيان قرار اللجنة:</div>
        <p class="mb-0 text-muted">
          بناءً على الصلاحيات المخولة للجنة الرأفة، تقرر منح 5 درجات إضافية لجميع الطلاب الواقعين ضمن النطاق الحرج [40 - 49]، 
          وقد بلغ المتوسط العام للطلاب المشمولين بالقرار بعد تطبيق المنحة <strong>(${overallAverageAfterGrace.toFixed(2)}%)</strong>.
        </p>
      </div>

    </div>
  `;

  // إخفاء العنصر المؤقت وإظهار التقرير
  graceInitialPlaceholder.classList.add("d-none");
  graceReportContent.classList.remove("d-none");
  graceReportContent.innerHTML = reportHTML;

  // تمرير الشاشة بلطف لمشاهدة التقرير
  graceReportContent.scrollIntoView({ behavior: "smooth", block: "nearest" });
};

// ==========================================================================
// 7. ربط الأحداث (Event Listeners)
// ==========================================================================

// عند الضغط على زر إضافة طالب
addStudentBtn.addEventListener("click", handleAddStudent);

// دعم الإرسال عند الضغط على Enter داخل أي حقل في النموذج
studentForm.addEventListener("keydown", (e) => {
  if (e.key === "Enter") {
    e.preventDefault();
    handleAddStudent();
  }
});

// عند الضغط على زر إعادة ضبط النموذج
resetFormBtn.addEventListener("click", () => {
  clearFormInputs();
  hideError();
  hideSuccess();
});

// عند الضغط على زر تفعيل لجنة الرأفة
activateGraceBtn.addEventListener("click", handleActivateGrace);

// إغلاق رسائل التنبيه والخطأ
closeErrorBtn.addEventListener("click", hideError);
closeSuccessBtn.addEventListener("click", hideSuccess);

// تهيئة أولية للواجهة عند تحميل الصفحة
document.addEventListener("DOMContentLoaded", () => {
  renderStudentsTable();
  updateDashboardStats();
});
