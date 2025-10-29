// ===============================================
// 1. قاعدة بيانات القطع (تم التحديث بالبيانات الجديدة)
// ===============================================

const plotData = {
    "1-1": { 
        id: '1', 
        block: '1', 
        area: '499.74', 
        type: 'سكني', 
        face: 'شارع شرقي عرض 20م وشارع شمالي 20م', 
        price_per_meter: '930', 
        status: 'متاحة للبيع' 
    },
    "2-1": { 
        id: '2', 
        block: '1', 
        area: '499.44', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "3-1": { 
        id: '3', 
        block: '1', 
        area: '375', 
        type: 'سكني', 
        face: 'شمالي 20م', 
        price_per_meter: '850', 
        status: 'متاحة للبيع' 
    },
    "4-1": { 
        id: '4', 
        block: '1', 
        area: '375', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "5-1": { 
        id: '5', 
        block: '1', 
        area: '375', 
        type: 'سكني', 
        face: 'شمالي 20م', 
        price_per_meter: '850', 
        status: 'متاحة للبيع' 
    },
    "6-1": { 
        id: '6', 
        block: '1', 
        area: '375', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "7-1": { 
        id: '7', 
        block: '1', 
        area: '375', 
        type: 'سكني', 
        face: 'شمالي 20م', 
        price_per_meter: '850', 
        status: 'متاحة للبيع' 
    },
    "8-1": { 
        id: '8', 
        block: '1', 
        area: '375', 
        type: 'سكني', 
        face: 'جنوبي 15م', 
        price_per_meter: '870', 
        status: 'متاحة للبيع' 
    },
    "9-1": { 
        id: '9', 
        block: '1', 
        area: '375', 
        type: 'سكني', 
        face: 'شمالي 20م', 
        price_per_meter: '850', 
        status: 'متاحة للبيع' 
    },
    "10-1": { 
        id: '10', 
        block: '1', 
        area: '375', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "11-1": { 
        id: '11', 
        block: '1', 
        area: '375', 
        type: 'سكني', 
        face: 'شمالي 20م', 
        price_per_meter: '850', 
        status: 'متاحة للبيع' 
    },
    "12-1": { 
        id: '12', 
        block: '1', 
        area: '375', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "13-1": { 
        id: '13', 
        block: '1', 
        area: '500', 
        type: 'سكني', 
        face: 'شمالي 20م وغربي 15م', 
        price_per_meter: '850', 
        status: 'متاحة للبيع' 
    },
    "14-1": { 
        id: '14', 
        block: '1', 
        area: '500', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "15-2": { 
        id: '15', 
        block: '2', 
        area: '499.75', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "16-2": { 
        id: '16', 
        block: '2', 
        area: '499.44', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "17-2": { 
        id: '17', 
        block: '2', 
        area: '375', 
        type: 'سكني', 
        face: 'شمالي 20م', 
        price_per_meter: '850', 
        status: 'متاحة للبيع' 
    },
    "18-2": { 
        id: '18', 
        block: '2', 
        area: '375', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "19-2": { 
        id: '19', 
        block: '2', 
        area: '375', 
        type: 'سكني', 
        face: 'شمالي 20م', 
        price_per_meter: '850', 
        status: 'متاحة للبيع' 
    },
    "20-2": { 
        id: '20', 
        block: '2', 
        area: '375', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "21-2": { 
        id: '21', 
        block: '2', 
        area: '375', 
        type: 'سكني', 
        face: 'شمالي 20م', 
        price_per_meter: '850', 
        status: 'متاحة للبيع' 
    },
    "22-2": { 
        id: '22', 
        block: '2', 
        area: '375', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "23-2": { 
        id: '23', 
        block: '2', 
        area: '375', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "24-2": { 
        id: '24', 
        block: '2', 
        area: '375', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "25-2": { 
        id: '25', 
        block: '2', 
        area: '703.23', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "26-2": { 
        id: '26', 
        block: '2', 
        area: '545.09', 
        type: 'سكني', 
        face: 'غربي 20م وجنوبي 15م', 
        price_per_meter: '930', 
        status: 'متاحة للبيع' 
    },
    "27-3": { 
        id: '27', 
        block: '3', 
        area: '645.67', 
        type: 'سكني', 
        face: 'شمالي 15م وشرقي 20م', 
        price_per_meter: '930', 
        status: 'متاحة للبيع' 
    },
    "28-3": { 
        id: '28', 
        block: '3', 
        area: '645.22', 
        type: 'سكني', 
        face: 'شمالي 15م غربي 15', 
        price_per_meter: '930', 
        status: 'متاحة للبيع' 
    },
    "29-3": { 
        id: '29', 
        block: '3', 
        area: '450', 
        type: 'سكني', 
        face: 'شرقي 20', 
        price_per_meter: '870', 
        status: 'متاحة للبيع' 
    },
    "30-3": { 
        id: '30', 
        block: '3', 
        area: '450', 
        type: 'سكني', 
        face: 'غربي 15', 
        price_per_meter: '850', 
        status: 'متاحة للبيع' 
    },
    "31-3": { 
        id: '31', 
        block: '3', 
        area: '450', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "32-3": { 
        id: '32', 
        block: '3', 
        area: '450', 
        type: 'سكني', 
        face: 'غربي 15', 
        price_per_meter: '850', 
        status: 'متاحة للبيع' 
    },
    "33-3": { 
        id: '33', 
        block: '3', 
        area: '450', 
        type: 'سكني', 
        face: 'شرقي 20', 
        price_per_meter: '870', 
        status: 'متاحة للبيع' 
    },
    "34-3": { 
        id: '34', 
        block: '3', 
        area: '450', 
        type: 'سكني', 
        face: 'غربي 15', 
        price_per_meter: '850', 
        status: 'متاحة للبيع' 
    },
    "35-3": { 
        id: '35', 
        block: '3', 
        area: '450', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "36-3": { 
        id: '36', 
        block: '3', 
        area: '450', 
        type: 'سكني', 
        face: 'غربي 15', 
        price_per_meter: '850', 
        status: 'متاحة للبيع' 
    },
    "37-3": { 
        id: '37', 
        block: '3', 
        area: '654.71', 
        type: 'سكني', 
        face: 'شرقي 20م وجنوبي 15', 
        price_per_meter: '930', 
        status: 'متاحة للبيع' 
    },
    "38-3": { 
        id: '38', 
        block: '3', 
        area: '654.71', 
        type: 'سكني', 
        face: 'جنوبي 15 وغربي 15', 
        price_per_meter: '930', 
        status: 'متاحة للبيع' 
    },
    "39-4": { 
        id: '39', 
        block: '4', 
        area: '431.57', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "40-4": { 
        id: '40', 
        block: '4', 
        area: '431.57', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "41-4": { 
        id: '41', 
        block: '4', 
        area: '360', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "42-4": { 
        id: '42', 
        block: '4', 
        area: '360', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "43-4": { 
        id: '43', 
        block: '4', 
        area: '360', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "44-4": { 
        id: '44', 
        block: '4', 
        area: '360', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "45-4": { 
        id: '45', 
        block: '4', 
        area: '360', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "46-4": { 
        id: '46', 
        block: '4', 
        area: '360', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "47-4": { 
        id: '47', 
        block: '4', 
        area: '360', 
        type: 'سكني', 
        face: 'شمالي 15', 
        price_per_meter: '880', 
        status: 'متاحة للبيع' 
    },
    "48-4": { 
        id: '48', 
        block: '4', 
        area: '360', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "49-4": { 
        id: '49', 
        block: '4', 
        area: '360', 
        type: 'سكني', 
        face: 'شمالي 15', 
        price_per_meter: '880', 
        status: 'متاحة للبيع' 
    },
    "50-4": { 
        id: '50', 
        block: '4', 
        area: '360', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "51-4": { 
        id: '51', 
        block: '4', 
        area: '360', 
        type: 'سكني', 
        face: 'شمالي 15', 
        price_per_meter: '880', 
        status: 'متاحة للبيع' 
    },
    "52-4": { 
        id: '52', 
        block: '4', 
        area: '360', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "53-4": { 
        id: '53', 
        block: '4', 
        area: '745.75', 
        type: 'سكني', 
        face: 'شمالي 15 وغربي 20م', 
        price_per_meter: '920', 
        status: 'متاحة للبيع' 
    },
    "54-4": { 
        id: '54', 
        block: '4', 
        area: '500.85', 
        type: 'سكني', 
        face: 'غربي 20 وجنوبي 15', 
        price_per_meter: '920', 
        status: 'متاحة للبيع' 
    },
    "55-5": { 
        id: '55', 
        block: '5', 
        area: '1426.30', 
        type: 'تجاري', 
        face: 'جنوبي 60م وشرقي 20م وشمالي 15م', 
        price_per_meter: 'على السوم', 
        status: 'متاحة للبيع' 
    },
    "56-5": { 
        id: '56', 
        block: '5', 
        area: '1427.93', 
        type: 'تجاري', 
        face: 'جنوبي 60م وشمالي 15م', 
        price_per_meter: 'على السوم', 
        status: 'متاحة للبيع' 
    },
    "57-5": { 
        id: '57', 
        block: '5', 
        area: '1426.36', 
        type: 'تجاري', 
        face: 'جنوبي 60م وشمالي 15م', 
        price_per_meter: 'على السوم', 
        status: 'متاحة للبيع' 
    },
    "58-5": { 
        id: '58', 
        block: '5', 
        area: '1421.64', 
        type: 'تجاري', 
        face: 'جنوبي 60م وشمالي 15م', 
        price_per_meter: 'على السوم', 
        status: 'متاحة للبيع' 
    },
    "59-5": { 
        id: '59', 
        block: '5', 
        area: '1413.54', 
        type: 'تجاري', 
        face: 'جنوبي 60م وشمالي 15م', 
        price_per_meter: 'على السوم', 
        status: 'متاحة للبيع' 
    },
    "60-5": { 
        id: '60', 
        block: '5', 
        area: '1790.34', 
        type: 'تجاري', 
        face: 'جنوبي 60م وشمالي 15م وغربي 20م', 
        price_per_meter: 'على السوم', 
        status: 'متاحة للبيع' 
    },
    "74-5": { 
        id: '74', 
        block: '5', 
        area: '1434.10', 
        type: 'تجاري', 
        face: 'شرقي 20م وجنوبي 60م وممر مشاة شمالي 4م', 
        price_per_meter: 'على السوم', 
        status: 'متاحة للبيع' 
    },
    "61-6": { 
        id: '61', 
        block: '6', 
        area: '439.72', 
        type: 'سكني', 
        face: 'شمالي 20م وشرقي 20م', 
        price_per_meter: '910', 
        status: 'متاحة للبيع' 
    },
    "62-6": { 
        id: '62', 
        block: '6', 
        area: '375', 
        type: 'سكني', 
        face: 'شرقي 20', 
        price_per_meter: '880', 
        status: 'متاحة للبيع' 
    },
    "63-6": { 
        id: '63', 
        block: '6', 
        area: '375', 
        type: 'سكني', 
        face: 'شرقي 20', 
        price_per_meter: '880', 
        status: 'متاحة للبيع' 
    },
    "64-6": { 
        id: '64', 
        block: '6', 
        area: '375', 
        type: 'سكني', 
        face: 'شرقي 20', 
        price_per_meter: '880', 
        status: 'متاحة للبيع' 
    },
    "65-6": { 
        id: '65', 
        block: '6', 
        area: '375', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "66-6": { 
        id: '66', 
        block: '6', 
        area: '375', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "67-6": { 
        id: '67', 
        block: '6', 
        area: '375', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "68-6": { 
        id: '68', 
        block: '6', 
        area: '375', 
        type: 'سكني', 
        face: 'غير محدد', 
        price_per_meter: '---', 
        status: 'مباعة' 
    },
    "69-6": { 
        id: '69', 
        block: '6', 
        area: '375', 
        type: 'سكني', 
        face: 'شرقي 20', 
        price_per_meter: '880', 
        status: 'متاحة للبيع' 
    },
    "70-6": { 
        id: '70', 
        block: '6', 
        area: '375', 
        type: 'سكني', 
        face: 'شرقي 20', 
        price_per_meter: '880', 
        status: 'متاحة للبيع' 
    },
    "71-6": { 
        id: '71', 
        block: '6', 
        area: '375', 
        type: 'سكني', 
        face: 'شرقي 20', 
        price_per_meter: '880', 
        status: 'متاحة للبيع' 
    },
    "72-6": { 
        id: '72', 
        block: '6', 
        area: '375', 
        type: 'سكني', 
        face: 'شرقي 20', 
        price_per_meter: '880', 
        status: 'متاحة للبيع' 
    },
    "73-6": { 
        id: '73', 
        block: '6', 
        area: '375', 
        type: 'سكني', 
        face: 'شرقي 20 وممر مشاة جنوبي 4م', 
        price_per_meter: '880', 
        status: 'متاحة للبيع' 
    },
};


// ===============================================
// 2. الدوال التفاعلية (مُعَرَّفة عالميًا)
// ===============================================

// دالة تنسيق الأرقام
function formatNumber(num) {
    if (isNaN(num)) return num;
    // استخدام "ar-SA" (السعودية) لتنسيق الأرقام مع فواصل الآلاف
    return new Intl.NumberFormat('ar-SA').format(num); 
}

/**
 * دالة إظهار تفاصيل القطعة في الشريط الجانبي.
 * (تم تحديثها لتضمين حساب الإجمالي والتنسيق)
 */
function showPlotDetails(areaElement) {
    const plotId = areaElement.getAttribute('data-plot-id'); 
    const plotDetails = plotData[plotId];
    
    const sidebar = document.getElementById('plot-sidebar'); 
    const titleElement = sidebar.querySelector('h3');
    const contentElement = document.getElementById('plot-info');
    const ctaButton = sidebar.querySelector('.cta-button'); 

    // **جديد:** رقم هاتف الواتساب (للتعديل في مكان واحد)
    const whatsappNumber = '966920015527'; // يجب تغيير الرقم إلى الرقم الصحيح

    // **التعديل الجديد:** إعادة تعيين الكلاسات قبل البدء
    contentElement.className = ''; 

    // إذا لم يتم العثور على تفاصيل لهذه المنطقة (نقر خاطئ)
    if (!plotDetails) {
        titleElement.innerHTML = `تفاصيل القطعة`;
        contentElement.innerHTML = '<p class="placeholder-text">لم يتم العثور على تفاصيل لهذه المنطقة. الرجاء النقر على قطعة محددة.</p>';
        ctaButton.style.display = 'none'; 
        return;
    }

    // 1. المنطق للتحقق من حالة القطعة (مباعة/محجوزة)
    if (plotDetails.status === 'مباعة' || plotDetails.status === 'محجوزة') {
        
        // **التعديل الهام: إضافة الكلاس status-reserved-or-sold**
        contentElement.classList.add('status-reserved-or-sold');
        
        const statusColor = (plotDetails.status === 'مباعة') ? 'red' : '#ff9900'; // أحمر للمباعة وبرتقالي للمحجوزة
        const statusText = plotDetails.status;
        
        titleElement.innerHTML = `قطعة رقم ${plotDetails.id} (بلوك ${plotDetails.block})`;
        
        // **التعديل الهام: استخدام <h2> لضمان التنسيق والتوسيط الكامل**
        contentElement.innerHTML = `
            <h2 style="color: ${statusColor}; margin-top: 30px; font-weight: 700;">
                هذه القطعة ${statusText}.
            </h2>
            <hr style="border-top: 2px solid #6c662a; width: 80%; margin: 20px auto;">
        `;
        
        ctaButton.style.display = 'none'; 
        
        return; // توقف هنا
    }
    
    // 2. إذا كانت "متاحة للبيع" أو "على السوم"
    
    let statusColor = 'green';
    
    // حساب الإجمالي وتنسيقه (للقطع المتاحة ذات السعر المحدد)
    let totalPrice = 'على السوم';
    let formattedPricePerMeter = plotDetails.price_per_meter;
    
    if (plotDetails.price_per_meter === 'على السوم') {
        formattedPricePerMeter = 'على السوم';
        totalPrice = 'على السوم';
        statusColor = 'goldenrod'; // لون مختلف إذا كان على السوم
        
    } else if (plotDetails.price_per_meter !== '---') {
        // يتم تحويل المساحة وسعر المتر إلى رقم (مع مراعاة الكسور العشرية بالنقطة) ثم الضرب
        // نستخدم String.prototype.replace() لضمان استخدام النقطة كنقطة عشرية بغض النظر عن لغة النظام.
        const area = parseFloat(plotDetails.area.toString().replace(/,/g, '.')); 
        const pricePerMeter = parseFloat(plotDetails.price_per_meter.toString().replace(/,/g, '.'));
        
        if (!isNaN(area) && !isNaN(pricePerMeter)) {
             totalPrice = formatNumber(area * pricePerMeter) + ' ريال';
        } else {
             totalPrice = 'سعر غير محدد';
        }
        formattedPricePerMeter = formatNumber(pricePerMeter) + ' ريال/م²';
        
    } else {
         totalPrice = 'سعر غير محدد';
         formattedPricePerMeter = '---';
    }
    
    
    titleElement.innerHTML = `تفاصيل قطعة رقم ${plotDetails.id} (بلوك ${plotDetails.block})`;
    
    contentElement.innerHTML = `
        <p><strong><span class="label">الحالة:</span></strong> <span style="color: ${statusColor}; font-weight: bold;">${plotDetails.status}</span></p>
        <p><strong><span class="label">نوع الاستخدام:</span></strong> ${plotDetails.type}</p>
        <p><strong><span class="label">المساحة الإجمالية:</span></strong> ${formatNumber(parseFloat(plotDetails.area))} م²</p>
        <p><strong><span class="label">الواجهة:</span></strong> ${plotDetails.face || 'غير محدد'}</p>
        <p><strong><span class="label">سعر المتر:</span></strong> ${formattedPricePerMeter}</p>
        <p><strong><span class="label">الإجمالي المتوقع:</span></strong> ${totalPrice}</p>
        <p><img src="مربع_أخضر.png" alt="متاح للبيع"></p>
    `;
    
    // **التعديل الهام: ربط زر الإستفسار برابط واتساب خاص بالقطعة**
    const whatsappMessage = encodeURIComponent(`أود الاستفسار عن قطعة الأرض رقم ${plotDetails.id}، بلوك ${plotDetails.block}، والمتاحة للبيع. الرجاء التواصل معي.`);
    
    ctaButton.href = `https://wa.me/${whatsappNumber}?text=${whatsappMessage}`;
    ctaButton.target = '_blank'; // لفتح الرابط في نافذة جديدة
    ctaButton.style.display = 'block'; 
}

/**
 * دالة إغلاق الشريط الجانبي (لإعادة الحالة الأولية).
 * (مستخدمة عند تحميل الصفحة لأول مرة).
 */
function closeSidebar() {
    const sidebar = document.getElementById('plot-sidebar');
    const titleElement = sidebar.querySelector('h3');
    const contentElement = document.getElementById('plot-info');
    const ctaButton = sidebar.querySelector('.cta-button'); 
    
    // **التعديل الجديد:** إعادة تعيين الكلاسات
    contentElement.className = ''; 

    // إعادة العنوان
    titleElement.innerHTML = `تفاصيل القطعة`;

    // إعادة محتوى لوحة المعلومات إلى الحالة الأولية
    contentElement.innerHTML = '<p class="placeholder-text">انقر على قطعة أرض في المخطط لعرض تفاصيلها.</p>';
    
    // إخفاء زر الإستفسار
    ctaButton.style.display = 'none'; 
    // إعادة تعيين الرابط الافتراضي للزر لتجنب أي سلوك غير متوقع
    ctaButton.href = '#contact'; 
    ctaButton.target = '';
}


// ===============================================
// 3. تفعيل التمرير السلس (Smooth Scroll) وتنفيذ Resizer
// ===============================================

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. تفعيل التمرير السلس (Smooth Scroll)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            document.querySelector(this.getAttribute('href')).scrollIntoView({
                behavior: 'smooth'
            });
        });
    });
    
    // 2. تشغيل دالة الإغلاق مرة واحدة لتحميل الحالة الأولية
    closeSidebar();

    // 3. تشغيل ImageMapResizer (حل مشكلة عدم تطابق إحداثيات النقر)
    // نستخدم ID الصورة مباشرة
    const mapImage = document.getElementById('alwafi-map');
    if (mapImage && typeof imageMapResize === 'function') {
        imageMapResize(mapImage);
    }
    // =============================================
// تفعيل مكتبة Image Map Resizer لجعل الخريطة متجاوبة
// =============================================

function initializeImageMapResizer() {
    // التأكد من أن الدالة 'imageMapResize' متوفرة
    if (typeof imageMapResize === 'function') {
        // تمرير مُعرّف الخريطة (#image-map) للدالة
        imageMapResize();
    } else {
        console.error("Image Map Resizer library not loaded correctly.");
    }
}

// تشغيل الدالة بعد تحميل محتوى الصفحة بالكامل
window.onload = initializeImageMapResizer;

// يمكنك إبقاء الكود الخاص بـ showPlotDetails فوق هذا الكود.

$(document).ready(function(e) {
    // يستهدف وسم الصورة الذي يحتوي على usemap (الصورة التفاعلية)
    $('img[usemap]').rwdImageMaps(); 
});


});