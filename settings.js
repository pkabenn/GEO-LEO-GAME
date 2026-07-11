const usernameInput = document.getElementById('usernameInput'); // Input field for username
const avatarUploadInput = document.getElementById('avatarUploadInput'); // Hidden file input for avatar
const avatarPreview = document.getElementById('avatar-preview'); // Div to display avatar preview
const saveSettings = document.getElementById('saveSettings'); // Save button

let currentAvatarDataUrl = ''; // Stores the Data URL of the selected avatar image

function loadSettings() {
    // Load username
    if (usernameInput) {
        usernameInput.value = window.loadUserValue('geometryLeoUsername', '');
    }

    // Load avatar image
    currentAvatarDataUrl = window.loadUserValue('geometryLeoAvatarImage', '');
    if (avatarPreview) {
        if (currentAvatarDataUrl) {
            avatarPreview.style.backgroundImage = `url(${currentAvatarDataUrl})`;
            avatarPreview.classList.add('has-image');
            avatarPreview.removeAttribute('data-theme'); // Remove theme if custom image is set
        } else {
            avatarPreview.style.backgroundImage = '';
            avatarPreview.classList.remove('has-image');
            // Fallback to theme if no custom image is uploaded
            const avatarTheme = window.loadUserValue('geometryLeoAvatarTheme', 'sunset');
            avatarPreview.setAttribute('data-theme', avatarTheme);
        }
    }

    // Remove loading state to show content
    document.body.classList.remove('is-loading');
}

function handleAvatarUpload(event) {
    const file = event.target.files[0];
    if (file && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = (e) => {
            currentAvatarDataUrl = e.target.result;
            if (avatarPreview) {
                avatarPreview.style.backgroundImage = `url(${currentAvatarDataUrl})`;
                avatarPreview.classList.add('has-image');
                avatarPreview.removeAttribute('data-theme'); // Remove theme if custom image is uploaded
            }
        };
        reader.readAsDataURL(file);
    } else if (file) {
        alert('กรุณาเลือกไฟล์รูปภาพ (JPG หรือ PNG) เท่านั้น');
        event.target.value = ''; // Clear the file input
    }
}

if (avatarUploadInput) {
    avatarUploadInput.addEventListener('change', handleAvatarUpload);
}

if (saveSettings) {
    saveSettings.addEventListener('click', () => {
        const username = usernameInput.value.trim() || 'นักเรียนGeometry';
        window.saveUserValue('geometryLeoUsername', username);
        window.saveUserValue('geometryLeoAvatarImage', currentAvatarDataUrl); // Save the Data URL
        alert('บันทึกเรียบร้อยแล้ว');
    });
}

window.addEventListener('auth-ready', loadSettings);
