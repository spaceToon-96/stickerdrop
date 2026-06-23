// ==================== CONFIGURATION ====================
const WHATSAPP_NUMBER = "21658885114"; // ⚠️ CHANGE THIS TO YOUR NUMBER

// ==================== STATE ====================
let currentStep = 1;
let selectedSize = null;
let uploadedImages = [];

const sizeLabels = {
  small: 'Small (5x5 cm)',
  medium: 'Medium (8x8 cm)',
  large: 'Large (12x12 cm)',
  xlarge: 'X-Large (15x15 cm)'
};

// ==================== SHOW TOAST ====================
function showToast(msg) {
  var t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer = setTimeout(function() { t.classList.remove('show'); }, 3000);
}

// ==================== GO TO STEP ====================
function goToStep(step) {
  if (step === 2) {
    var name = document.getElementById('custName').value.trim();
    var phone = document.getElementById('custPhone').value.trim();
    if (!name) { showToast('Enter your name'); return; }
    if (!phone) { showToast('Enter your phone'); return; }
  }
  if (step === 3) {
    if (!selectedSize) { showToast('Select a size'); return; }
    var qty = document.getElementById('custQty').value;
    if (!qty || qty < 10) { showToast('Minimum 10 stickers'); return; }
  }
  if (step === 4) {
    var desc = document.getElementById('custDesc').value.trim();
    if (!desc) { showToast('Describe your design'); return; }
  }
  
  currentStep = step;
  
  document.getElementById('section1').classList.remove('active');
  document.getElementById('section2').classList.remove('active');
  document.getElementById('section3').classList.remove('active');
  document.getElementById('section4').classList.remove('active');
  document.getElementById('section' + step).classList.add('active');
  
  document.getElementById('step1').classList.remove('active', 'completed');
  document.getElementById('step2').classList.remove('active', 'completed');
  document.getElementById('step3').classList.remove('active', 'completed');
  document.getElementById('step4').classList.remove('active', 'completed');
  
  if (step === 1) document.getElementById('step1').classList.add('active');
  if (step === 2) { document.getElementById('step1').classList.add('completed'); document.getElementById('step2').classList.add('active'); }
  if (step === 3) { document.getElementById('step1').classList.add('completed'); document.getElementById('step2').classList.add('completed'); document.getElementById('step3').classList.add('active'); }
  if (step === 4) { document.getElementById('step1').classList.add('completed'); document.getElementById('step2').classList.add('completed'); document.getElementById('step3').classList.add('completed'); document.getElementById('step4').classList.add('active'); }
  
  if (step === 4) {
    document.getElementById('summaryName').textContent = document.getElementById('custName').value || '-';
    document.getElementById('summaryPhone').textContent = document.getElementById('custPhone').value || '-';
    document.getElementById('summaryEmail').textContent = document.getElementById('custEmail').value || '-';
    document.getElementById('summarySize').textContent = sizeLabels[selectedSize] || '-';
    document.getElementById('summaryQty').textContent = document.getElementById('custQty').value || '-';
    document.getElementById('summaryType').textContent = document.getElementById('custType').value || '-';
    document.getElementById('summaryImages').textContent = uploadedImages.length + ' uploaded';
    var d = document.getElementById('custDesc').value;
    document.getElementById('summaryDesc').textContent = d && d.length > 50 ? d.substring(0, 50) + '...' : (d || '-');
  }
  
  window.scrollTo({ top: 200, behavior: 'smooth' });
}

// ==================== SIZE SELECTION ====================
document.addEventListener('click', function(e) {
  var card = e.target.closest('.size-card');
  if (card) {
    selectedSize = card.getAttribute('data-size');
    var all = document.querySelectorAll('.size-card');
    for (var i = 0; i < all.length; i++) all[i].classList.remove('selected');
    card.classList.add('selected');
  }
});

// ==================== IMAGE UPLOAD ====================
function handleFiles(event) {
  var files = event.target.files;
  if (!files || files.length === 0) return;
  
  for (var i = 0; i < files.length; i++) {
    if (files[i].size > 10 * 1024 * 1024) {
      showToast('Max 10MB per image');
      event.target.value = '';
      return;
    }
  }
  
  for (var i = 0; i < files.length; i++) {
    (function(file) {
      var reader = new FileReader();
      reader.onload = function(e) {
        uploadedImages.push({
          name: file.name,
          data: e.target.result
        });
        showPreviews();
        updateUploadText();
      };
      reader.readAsDataURL(file);
    })(files[i]);
  }
  
  event.target.value = '';
}

function removeImage(index) {
  uploadedImages.splice(index, 1);
  showPreviews();
  updateUploadText();
}

function showPreviews() {
  var grid = document.getElementById('imagesGrid');
  if (!grid) return;
  var html = '';
  for (var i = 0; i < uploadedImages.length; i++) {
    html += '<div class="image-card"><img src="' + uploadedImages[i].data + '"><button onclick="removeImage(' + i + ')" style="position:absolute;top:5px;right:5px;background:#ff4444;color:white;border:none;border-radius:50%;width:24px;height:24px;cursor:pointer;font-size:14px;">×</button></div>';
  }
  grid.innerHTML = html;
}

function updateUploadText() {
  var area = document.getElementById('uploadArea');
  if (!area) return;
  if (uploadedImages.length > 0) {
    area.classList.add('has-images');
    area.querySelector('.upload-text').textContent = uploadedImages.length + ' image(s) uploaded';
    area.querySelector('.upload-hint').textContent = 'Click to add more';
  } else {
    area.classList.remove('has-images');
    area.querySelector('.upload-text').textContent = 'Click to Upload Images';
    area.querySelector('.upload-hint').textContent = 'JPG, PNG, GIF - Max 10MB each';
  }
}

// ==================== UPLOAD IMAGES TO IMGBB ====================
function uploadImagesToImgBB(callback) {
  if (uploadedImages.length === 0) {
    callback([]);
    return;
  }
  
  var links = [];
  var uploaded = 0;
  
  function uploadNext(index) {
    if (index >= uploadedImages.length) {
      callback(links);
      return;
    }
    
    var formData = new FormData();
    // Remove the data:image/...;base64, prefix
    var base64Data = uploadedImages[index].data.split(',')[1];
    formData.append('image', base64Data);
    formData.append('name', uploadedImages[index].name);
    
    fetch('https://api.imgbb.com/1/upload?key=014b0b18f9cfb94110e043893a2e74b4', {
      method: 'POST',
      body: formData
    })
    .then(function(r) { return r.json(); })
    .then(function(data) {
      if (data.success && data.data && data.data.url) {
        links.push(data.data.url);
      }
      uploaded++;
      uploadNext(index + 1);
    })
    .catch(function() {
      uploaded++;
      uploadNext(index + 1);
    });
  }
  
  uploadNext(0);
}

// ==================== SUBMIT ORDER ====================
function submitOrder() {
  var name = document.getElementById('custName').value.trim();
  var phone = document.getElementById('custPhone').value.trim();
  var email = document.getElementById('custEmail').value.trim();
  var qty = document.getElementById('custQty').value;
  var type = document.getElementById('custType').value;
  var desc = document.getElementById('custDesc').value.trim();
  
  showToast('Uploading images... 📤');
  
  uploadImagesToImgBB(function(imageLinks) {
    
    var msg = "🎨 *NEW CUSTOM ORDER - StickerDrop*\n\n";
    msg += "━━━━━━━━━━━━━━━━━━\n\n";
    msg += "👤 *CUSTOMER*\n";
    msg += "   Name: " + name + "\n";
    msg += "   Phone: " + phone + "\n";
    if (email) msg += "   Email: " + email + "\n";
    msg += "\n━━━━━━━━━━━━━━━━━━\n\n";
    msg += "📋 *ORDER DETAILS*\n";
    msg += "   Size: " + sizeLabels[selectedSize] + "\n";
    msg += "   Quantity: " + qty + " stickers\n";
    if (type) msg += "   Type: " + type + "\n";
    msg += "   Images: " + uploadedImages.length + "\n";
    msg += "\n━━━━━━━━━━━━━━━━━━\n\n";
    msg += "📝 *DESCRIPTION*\n";
    msg += desc + "\n";
    msg += "\n━━━━━━━━━━━━━━━━━━\n\n";
    
    if (imageLinks.length > 0) {
      msg += "🖼️ *IMAGE LINKS:*\n";
      for (var i = 0; i < imageLinks.length; i++) {
        msg += "   " + (i+1) + ". " + imageLinks[i] + "\n";
      }
      msg += "\n👆 Click each link to view/download the image\n";
    } else if (uploadedImages.length > 0) {
      msg += "⚠️ Images could not be uploaded. Ask customer to send via WhatsApp.\n";
    }
    
    msg += "\n✅ Contact customer: " + phone;
    
    // Show success
    document.querySelector('.form-card').style.display = 'none';
    document.querySelector('.steps').style.display = 'none';
    document.querySelector('.page-title').innerHTML = '<h1>✅ Order Sent!</h1><p>Thank you ' + name + '!</p>';
    
    var div = document.createElement('div');
    div.className = 'form-card';
    div.style.cssText = 'text-align:center;padding:50px 30px;';
    div.innerHTML = '<span style="font-size:80px;">🎉</span>' +
      '<h2>Order Submitted!</h2>' +
      '<p>We will contact you at <b>' + phone + '</b> within 24 hours.</p>' +
      '<p style="color:#10B981;">✅ Order sent successfully!</p>' +
      '<div style="margin-top:25px;">' +
      '<a href="index.html" style="background:#E24B4A;color:white;padding:14px 28px;border-radius:50px;text-decoration:none;font-weight:600;">Back to Shop</a>' +
      '</div>';
    document.querySelector('.custom-order-container').appendChild(div);
    
    setTimeout(function() {
      window.open('https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(msg), '_blank');
    }, 500);
    
    setTimeout(function() { window.location.href = 'index.html'; }, 15000);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}

// ==================== SETUP ====================
window.onload = function() {
  document.getElementById('nextToStep2').onclick = function() { goToStep(2); };
  document.getElementById('backToStep1').onclick = function() { goToStep(1); };
  document.getElementById('nextToStep3').onclick = function() { goToStep(3); };
  document.getElementById('backToStep2').onclick = function() { goToStep(2); };
  document.getElementById('nextToStep4').onclick = function() { goToStep(4); };
  document.getElementById('backToStep3').onclick = function() { goToStep(3); };
  document.getElementById('submitOrderBtn').onclick = function() { submitOrder(); };
  document.getElementById('uploadArea').onclick = function() { document.getElementById('fileInput').click(); };
  document.getElementById('fileInput').onchange = handleFiles;
};