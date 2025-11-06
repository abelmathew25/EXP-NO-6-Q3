$(document).ready(function() {
    // jQuery Action 1: click() - Calculate button click event
    $('#calculateBtn').click(function() {
        calculateGST();
    });

    // jQuery Action 2: click() - Reset button click event
    $('#resetBtn').click(function() {
        resetForm();
    });

    // jQuery Action 3: change() - Detect changes in amount input
    $('#actualAmount').change(function() {
        // Clear results when amount changes
        if ($('#resultSection').is(':visible')) {
            $('#resultSection').fadeOut(300);
        }
    });

    // jQuery Action 4: change() - Detect changes in GST rate dropdown
    $('#gstRate').change(function() {
        // Clear results when GST rate changes
        if ($('#resultSection').is(':visible')) {
            $('#resultSection').fadeOut(300);
        }
        // jQuery Action 5: addClass() - Highlight dropdown on change
        $(this).addClass('highlight');
        setTimeout(() => {
            // jQuery Action 6: removeClass() - Remove highlight after delay
            $(this).removeClass('highlight');
        }, 500);
    });

    // jQuery Action 7: focus() - Highlight input on focus
    $('.input-field').focus(function() {
        $(this).addClass('highlight');
    });

    // jQuery Action 8: blur() - Remove highlight on blur
    $('.input-field').blur(function() {
        $(this).removeClass('highlight');
    });

    // jQuery Action 9: hover() - Hover effect on result items
    $(document).on('mouseenter', '.result-item', function() {
        $(this).css({
            'transform': 'scale(1.02)',
            'transition': 'all 0.3s ease'
        });
    }).on('mouseleave', '.result-item', function() {
        $(this).css('transform', 'scale(1)');
    });

    // jQuery Action 10: hover() - Info list items hover
    $('#actionsList li').hover(
        function() {
            $(this).css({
                'color': '#667eea',
                'font-weight': 'bold'
            });
        },
        function() {
            $(this).css({
                'color': '#555',
                'font-weight': 'normal'
            });
        }
    );

    // Function to calculate GST
    function calculateGST() {
        // jQuery Action 11: val() - Get input values
        let amount = parseFloat($('#actualAmount').val());
        let gstRate = parseFloat($('#gstRate').val());

        // Validate inputs
        if (isNaN(amount) || amount <= 0 || isNaN(gstRate)) {
            // jQuery Action 12: show() - Show error message
            $('#errorMessage').slideDown(300);
            // jQuery Action 13: hide() - Hide after delay
            setTimeout(function() {
                $('#errorMessage').slideUp(300);
            }, 3000);
            return;
        }

        // Calculate GST
        let gstAmount = (amount * gstRate) / 100;
        let totalAmount = amount + gstAmount;

        // jQuery Action 14: text() - Update result values
        $('#displayActual').text('₹ ' + amount.toFixed(2));
        $('#displayGST').text('₹ ' + gstAmount.toFixed(2));
        $('#displayTotal').text('₹ ' + totalAmount.toFixed(2));

        // jQuery Action 15: fadeIn() - Show results with fade effect
        $('#resultSection').fadeIn(500);

        // jQuery Action 16: addClass() - Add pulse animation
        $('#resultSection').addClass('pulse');
        setTimeout(function() {
            $('#resultSection').removeClass('pulse');
        }, 500);

        // jQuery Action 17: hide() - Hide error if visible
        $('#errorMessage').hide();
    }

    // Function to reset form
    function resetForm() {
        // jQuery Action 18: val() - Set input values to empty
        $('#actualAmount').val('');
        $('#gstRate').val('');

        // jQuery Action 19: fadeOut() - Hide results with fade effect
        $('#resultSection').fadeOut(300);
        
        // jQuery Action 20: slideUp() - Hide error message
        $('#errorMessage').slideUp(300);

        // Reset display values
        $('#displayActual').text('₹ 0.00');
        $('#displayGST').text('₹ 0.00');
        $('#displayTotal').text('₹ 0.00');

        // Optional: Focus on amount field for better UX
        $('#actualAmount').focus();
    }

    // Additional jQuery Actions for enhanced functionality

    // Prevent form submission on Enter key
    $('#gstForm').on('submit', function(e) {
        e.preventDefault();
        calculateGST();
    });

    // Allow Enter key to trigger calculation
    $(document).keypress(function(e) {
        if (e.which === 13) { // Enter key
            calculateGST();
        }
    });

    // Double click on result section to copy total amount
    $('#displayTotal').dblclick(function() {
        let total = $(this).text();
        alert('Total Amount: ' + total + '\n(Copied to clipboard concept)');
    });

    // Animate calculator box on page load
    $('.calculator-box').hide().slideDown(600);
    $('.info-box').hide().delay(300).slideDown(600);

    // Console log to show jQuery is working
    console.log('GST Calculator with jQuery Actions loaded successfully!');
    console.log('jQuery version: ' + $.fn.jquery);
});
