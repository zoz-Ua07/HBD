window.onload = function() {
    // إخفاء الـ Loader بعد 3 ثواني بنعومة
    setTimeout(() => {
        const loader = document.getElementById("loader");
        if (loader) {
            loader.style.opacity = "0";
            setTimeout(() => {
                loader.style.display = "none";
            }, 1000);
        }
    }, 3000);
}

function openGift() {
    const container = document.querySelector(".container");
    if (container) {
        container.style.opacity = "0";
        container.style.transform = "scale(.8)";
    }
    
    // الانتقال لصفحة الجواب والمفاجأة بعد انتهاء أنيميشن الاختفاء
    setTimeout(() => {
        window.location = "letter.html";
    }, 1200);
}

// تشغيل الموسيقى مع أول ضغطة في الشاشة لتفادي قيود المتصفح
document.body.addEventListener("click", () => {
    const music = document.getElementById("music");
    if (music) {
        music.play().catch(error => {
            console.log("المتصفح منع التشغيل التلقائي للموسيقى:", error);
        });
    }
}, { once: true });

// تأثير الماوس والـ Sparkles (مع إضافة حماية منعاً للأخطاء)
const cursor = document.getElementById("cursor");

document.addEventListener("mousemove", (e) => {
    // إذا كان عنصر الكرسر متاحاً في الصفحة، حركه مع الماوس
    if (cursor) {
        cursor.style.left = e.clientX + "px";
        cursor.style.top = e.clientY + "px";
    }

    // إنشاء تأثير النجوم والقلوب المتطايرة خلف الماوس
    const spark = document.createElement("div");
    spark.className = "sparkle";
    spark.innerHTML = Math.random() > 0.5 ? "❤️" : "✨";
    spark.style.left = e.clientX + "px";
    spark.style.top = e.clientY + "px";
    
    document.body.appendChild(spark);

    setTimeout(() => {
        spark.remove();
    }, 800);
});