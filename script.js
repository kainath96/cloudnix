// script.js
(function ($) {
  const colorMap = {
    bags: '#ff7a18',    // orange-ish
    flex: '#00c6a7',    // turquoise
    chic: '#2563eb'     // blue
  };

  function setPrimaryColor(key) {
    const c = colorMap[key] || colorMap.chic;
    document.documentElement.style.setProperty('--primary', c);
    $('#summaryTheme').text(key ? key.charAt(0).toUpperCase() + key.slice(1) : '—');
  }

  function showStep(n) {
    $('.step').removeClass('active');
    $('.step[data-step="' + n + '"]').addClass('active');

    $('.step-content').addClass('d-none');
    $('.step-content[data-step="' + n + '"]').removeClass('d-none');

    const pct = Math.round((n / 3) * 100);
    $('#progressPerc').text(pct + '%');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  $(function () {
    // initial
    setPrimaryColor('chic');
    showStep(1);

    // clicking on step header
    $('.step').on('click', function () {
      const s = $(this).data('step');
      showStep(s);
    });

    // apply theme buttons
    $('.apply-theme').on('click', function (e) {
      const card = $(this).closest('.theme-card');
      const val = card.data('value');
      // mark applied
      $('.applied-badge').addClass('d-none');
      card.find('.applied-badge').removeClass('d-none');
      setPrimaryColor(val === 'bags' ? 'bags' : (val === 'flex' ? 'flex' : 'chic'));
    });

    // skip theme
    $('#skipTheme').on('click', function () {
      setPrimaryColor('chic');
    });

    // navigation
    $('#toStep2').on('click', function () {
      showStep(2);
    });
    $('#backTo1').on('click', function (e) {
      e.preventDefault();
      showStep(1);
    });

    $('#toStep3').on('click', function () {
      // validate product type
      const type = $('#prodType').val().trim();
      if (!type) {
        alert('Please add a product type to proceed.');
        return;
      }
      $('#summaryType').text(type);
      $('#summaryCat').text($('#prodCategory').val() || '—');
      showStep(3);
    });

    $('#backTo2').on('click', function (e) {
      e.preventDefault();
      showStep(2);
    });

    // image placeholder click to open file input
    $('.img-drop').on('click', function () {
      $('#prodImage').click();
    });

    // preview image change
    $('#prodImage').on('change', function (e) {
      const file = this.files && this.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function (ev) {
        $('#previewImg').attr('src', ev.target.result);
      };
      reader.readAsDataURL(file);
    });

    // live preview updates
    $('#prodName').on('input', function () {
      const v = $(this).val().trim();
      $('#previewTitle').text(v || 'Product title');
    });

    $('#prodDesc').on('input', function () {
      const v = $(this).val().trim();
      $('#previewDesc').text(v || 'Short description will appear here.');
    });

    $('#netPrice, #listPrice, #gstRate').on('input', function () {
      const net = parseFloat($('#netPrice').val() || 0);
      const gst = parseFloat($('#gstRate').val() || 0);
      let priceText = '₹' + (net || 0).toFixed(2);
      if (gst) priceText += ' (GST ' + gst + '%)';
      $('#previewPrice').text(priceText);
    });

    // final next / complete action - show summary modal
    $('#completeOnboard').on('click', function () {
      const name = $('#prodName').val().trim();
      const type = $('#prodType').val().trim();
      const cat = $('#prodCategory').val().trim();
      if (!name) {
        alert('Please fill in Product name.');
        return;
      }

      const summary = {
        theme: $('#summaryTheme').text(),
        type: type || '—',
        category: cat || '—',
        product: name,
        price: $('#netPrice').val() || '—',
        gstRate: $('#gstRate').val() || '—'
      };

const modalHtml = `
  <div class="modal fade" tabindex="-1">
    <div class="modal-dialog modal-dialog-centered">
      <div class="modal-content">
        <div class="modal-body p-4 text-center">
          <h5 class="text-success">Submitted Successfully ✅</h5>
          <p class="muted">Your form has been submitted.</p>
          <div class="mt-3">
            <button class="btn btn-primary custom" id="closeDone">OK</button>
          </div>
        </div>
      </div>
    </div>
  </div>
`;

      const $modal = $(modalHtml);
      $('body').append($modal);
      $modal.modal('show');
      $modal.on('hidden.bs.modal', function () {
        $modal.remove();
      });
      $modal.find('#closeDone').on('click', function () {
        $modal.modal('hide');
      });
    });

    // small UI: hide sku input if checkbox unchecked
    $('#hasSKU').on('change', function () {
      if ($(this).is(':checked')) $('#skuField').show(); else $('#skuField').hide();
    }).trigger('change');

  });
})(jQuery);
