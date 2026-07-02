const text = `انا عارف الحاجه دي تكون من بدري بس قسمتها علي كذه يوم بسبب برجع من الشغل تعبان بس ان شاء الله اعملها يوم عيد ميلادك عايز اقولك كل سنه وانت طيبه ويارب تكون سنه سعيده عليكي 
وتحققي كل اللي نفسك في وديما اشوفك مبسوطه ومحققه كل اللي نفسك في زي اليوم ده السنه اللي فاتت بكتب كل سنه وانت طيبه بس
بس دلوقت الوضع مختلف بقيتي عمري كله بجد يا روان 
بقيتي ليا حبيبتي وبينتي واغلي حاجه في الدنيا دي 
ولحد دلوقت مش متخيل برضو اني بكلمك وبقولك بحبك وبموت فيكي رغم انه عدا سنه اهو 
بس الوضع اللي الواحد عدا بيه كان غريب وحلو ومحدش فاهمه 
بس وصلت لاول الطريق وانك تكوني حبيبتي وباقي طريق طويل مش هسيبه غير لما اوصله هو اني اتجوزك 
دخلتي حياتي بجد غيرتيها كتيرر كونتي شخصية ليكي انت لوحدك مش بتطلع غير معاكي انت 
وان شخص يعمل الحته دي فيا يبقي انا بموت في اوي اوي اوي وانت عملتي كده فيا 
ومن بدري ومفيش سبب اني احبك هو اول مره شوفتك عجبتيني اوي 
من اول درس في ثانوي وبفتح جروب فارفارد الاقيكي في وبقول هيجي يوم وهكلمها وجه اليوم وعدت ايام واحلي ايام عدت عليا 
سنه عدت مع بعض شوفت فيها كل حاجه معاكي حب خنافات اي حاجه تيجي في البال بس اللي بيحصل في الاخر اني مقدرش اخليكي كضايقه لو دقيقه واحده بس 
بحس اني عملت مصيبه وفي الاخر هقولك تاني كل سنه وانت طيبه واشوفك ناجحه في حياتك وتبقي مراتي ان شاء الله وفضل اسعي في حياتي عشان بتقال ليكي مرات زياد بجبك يا اغلي ما ليا وعمري كله وبموت فيكي وبعشقككككككككككككك❤️

Happy Birthday My pretty❤️`;

let i = 0;

// إخفاء قسم الذكريات في البداية برمجياً لضمان المفاجأة
document.querySelector(".memories").style.display = "none";

function openLetter() {
    const top = document.querySelector(".envelope-top");
    const paper = document.querySelector(".envelope-paper");

    // 1. فتح غطاء الجواب
    top.style.transform = "rotateX(180deg)";

    // 2. حركة خروج الورقة الإضافية
    setTimeout(() => {
        paper.style.transform = "translateY(-220px)";
        paper.style.height = "500px";
        paper.style.width = "650px";
        paper.style.left = "-155px";
        paper.style.top = "-130px";
    }, 700);

    // 3. إخفاء الجواب المقفول وإظهار نص الرسالة (الصور بره العملية دي وثابتة)
    setTimeout(() => {
        document.querySelector(".envelope").style.display = "none";
        document.querySelector(".letter").style.display = "block";
        type(); // بدء كود الكتابة المنسق
    }, 2200);
}

function type() {
    if (i < text.length) {
        let currentChar = text.charAt(i);
        
        // تصليح: تحويل السطور الجديدة لـ <br> عشان التنسيق ميخربش
        if (currentChar === "\n") {
            document.getElementById("typing").innerHTML += "<br>";
        } else {
            document.getElementById("typing").innerHTML += currentChar;
        }
        
        i++;
        setTimeout(type, 35);
    } else {
        // خلصت الكتابة: بنظهر قسم الذكريات (الصور) تاني هنا
        document.querySelector(".memories").style.display = "block";
    }
}

function showLove() {
    // تصليح: تعطيل الزرار بعد أول ضغطة عشان الأنيميشن ميتكررش ويبوظ
    const loveBtn = document.getElementById("loveBtn");
    loveBtn.style.pointerEvents = "none";
    loveBtn.style.opacity = "0.5";

    for (let i = 0; i < 120; i++) {
        let heart = document.createElement("div");
        heart.className = "love-particle";
        heart.innerHTML = Math.random() > 0.5 ? "❤️" : "💖";
        heart.style.left = window.innerWidth / 2 + "px";
        heart.style.top = window.innerHeight / 2 + "px";
        heart.style.setProperty("--x", (Math.random() * 900 - 450) + "px");
        heart.style.setProperty("--y", (Math.random() * 900 - 450) + "px");
        document.body.appendChild(heart);

        setTimeout(() => {
            heart.remove();
        }, 2000);
    }

    // تأثير الكونفيتي الرئيسي
    confetti({
        particleCount: 250,
        spread: 180,
        origin: { y: .6 }
    });

    setTimeout(() => {
        fireworks();
    }, 700);

    // الانتقال لشاشة النهاية بعد 8 ثواني عشان تلحق تشوف التأثيرات والصور
    setTimeout(() => {
        showEnding();
    }, 8000);
}

function createHeart() {
    const heartsContainer = document.getElementById("hearts");
    if (!heartsContainer) return;

    const heart = document.createElement("div");
    heart.classList.add("heart");
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (20 + Math.random() * 30) + "px";
    heart.style.animationDuration = (4 + Math.random() * 4) + "s";
    heartsContainer.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 8000);
}
setInterval(createHeart, 350);

function fireworks() {
    let duration = 5000;
    let end = Date.now() + duration;

    (function frame() {
        confetti({
            particleCount: 4,
            angle: 60,
            spread: 55,
            origin: { x: 0 }
        });
        confetti({
            particleCount: 4,
            angle: 120,
            spread: 55,
            origin: { x: 1 }
        });

        if (Date.now() < end) {
            requestAnimationFrame(frame);
        }
    })();
}

function createRose() {
    const rose = document.createElement("div");
    rose.className = "rose";
    rose.innerHTML = "🌹";
    rose.style.left = Math.random() * 100 + "vw";
    rose.style.animationDuration = (5 + Math.random() * 4) + "s";
    document.body.appendChild(rose);

    setTimeout(() => {
        rose.remove();
    }, 9000);
}
setInterval(createRose, 700);

// تكبير الصور عند الضغط عليها
const images = document.querySelectorAll(".gallery img");
const preview = document.getElementById("preview");
const previewImage = document.getElementById("previewImage");

images.forEach(img => {
    img.onclick = function () {
        preview.style.display = "flex";
        previewImage.src = this.src;
    }
});

preview.onclick = function () {
    preview.style.display = "none";
}

function showEnding() {
    document.getElementById("ending").style.opacity = "1";
    document.getElementById("ending").style.pointerEvents = "all";
}

function createMeteor() {
    const meteor = document.createElement("div");
    meteor.className = "meteor";
    meteor.style.left = Math.random() * window.innerWidth + "px";
    meteor.style.top = Math.random() * 250 + "px";
    document.body.appendChild(meteor);

    setTimeout(() => {
        meteor.remove();
    }, 2000);
}
setInterval(createMeteor, 1800);