const form = document.getElementById('user');
const outputDiv = document.getElementById('output');

form.addEventListener('submit', function(event) {
    event.preventDefault();

    // 1. جمع البيانات النصية والرقمية
    const nameValue = document.getElementById('name').value;
    const phoneValue = document.getElementById('phoneNumber').value;
    const dateValue = document.getElementById('date').value;

    // 2. جلب الملفات المرفوعة
    const fileInput = document.getElementById('file').files[0];
    const videoInput = document.getElementById('myVideo').files[0];
    const audioInput = document.getElementById('myAudio').files[0];

    // 3. تجهيز كائن البيانات للحفظ في LocalStorage
    const userData = {
        name: nameValue,
        phone: phoneValue,
        date: dateValue,
        fileName: fileInput ? fileInput.name : 'No file selected',
        videoName: videoInput ? videoInput.name : 'No video selected',
        audioName: audioInput ? audioInput.name : 'No audio selected'
    };

    // الحفظ في LocalStorage
    localStorage.setItem('savedUser', JSON.stringify(userData));

    // رسالة التأكيد
    document.getElementById('message').textContent = 'تم حفظ البيانات بنجاح!';

    // 4. عرض جميع البيانات المدخلة على الصفحة
    let displayHTML = `
        <h3>Entered Data:</h3>
        <p><strong>Name:</strong> ${userData.name}</p>
        <p><strong>Phone Number:</strong> ${userData.phone}</p>
        <p><strong>Date:</strong> ${userData.date}</p>
        <p><strong>File:</strong> ${userData.fileName}</p>
    `;

    // عرض مشغل الفيديو إذا تم اختيار فيديو
    if (videoInput) {
        const videoURL = URL.createObjectURL(videoInput);
        displayHTML += `
            <p><strong>Video (${userData.videoName}):</strong></p>
            <video width="320" controls src="${videoURL}"></video>
        `;
    } else {
        displayHTML += `<p><strong>Video:</strong> No video selected</p>`;
    }

    // عرض مشغل الصوت إذا تم اختيار ملف صوتي
    if (audioInput) {
        const audioURL = URL.createObjectURL(audioInput);
        displayHTML += `
            <p><strong>Audio (${userData.audioName}):</strong></p>
            <audio controls src="${audioURL}"></audio>
        `;
    } else {
        displayHTML += `<p><strong>Audio:</strong> No audio selected</p>`;
    }

    outputDiv.innerHTML = displayHTML;
    form.reset();
});
