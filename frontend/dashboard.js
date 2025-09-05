document.addEventListener('DOMContentLoaded', () => {
    // Authentication Check
    const token = localStorage.getItem('token');
    if (!token) {
        window.location.href = 'login.html';
        return;
    }

    // Toggle sidebar dropdowns
    const dropdownToggles = document.querySelectorAll('.dropdown-toggle');
    dropdownToggles.forEach(toggle => {
        toggle.addEventListener('click', (e) => {
            e.preventDefault();
            const dropdownId = e.target.dataset.content;
            const dropdownMenu = document.getElementById(dropdownId);
            dropdownMenu.classList.toggle('show');
        });
    });

    // Handle content switching
    const navLinks = document.querySelectorAll('.nav-link');
    const contentAreas = document.querySelectorAll('.content');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetContentId = e.target.dataset.content;
            
            // Hide all content areas
            contentAreas.forEach(content => {
                content.classList.add('hidden');
            });

            // Show the target content area
            const targetContent = document.getElementById(targetContentId);
            if (targetContent) {
                targetContent.classList.remove('hidden');
            }
        });
    });

    // Set today's date in the form
    const todaysDateInput = document.getElementById('todaysDate');
    const today = new Date();
    const formattedDate = today.getDate().toString().padStart(2, '0') + '/' + (today.getMonth() + 1).toString().padStart(2, '0') + '/' + today.getFullYear();
    todaysDateInput.value = formattedDate;

    // Function to get and increment prescription number
    const getPrescriptionNumber = () => {
        let number = localStorage.getItem('prescription_number');
        if (!number) {
            number = 0;
        }
        number++;
        localStorage.setItem('prescription_number', number);
        return number.toString().padStart(2, '0');
    };

    // Handle form submission and generate prescription
    const registerPatientForm = document.getElementById('register-patient-form');
    const prescriptionPreview = document.getElementById('prescription-preview');
    const printButton = document.getElementById('printButton');

    registerPatientForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const patientName = document.getElementById('patientName').value;
        const age = document.getElementById('age').value; 
        const studentId = document.getElementById('studentId').value;
        const department = document.getElementById('department').value;
        const session = document.getElementById('session').value;
        const todaysDate = document.getElementById('todaysDate').value;
        
        // Update Prescription HTML with inputted values
        const updatedPrescriptionHTML = `
            <div class="prescription-header">
                <div class="left-info">
                    <h1>"Bethar Daan"</h1>
                    <p>Medical Center</p>
                    <p><b>Jatiya Kabi Kazi Nazrul Islam University</b></p>
                    <p>Trishal, Mymensingh.</p>
                </div>
                <div class="logo-container">
                    <img src="jkkniu_logo.png" alt="JKKNIU Logo">
                </div>
                <div class="right-info">
                    <h1>"ব্যথার দান"</h1>
                    <p>চিকিৎসা কেন্দ্র</p>
                    <p><b>জাতীয় কবি কাজী নজরুল ইসলাম বিশ্ববিদ্যালয়</b></p>
                    <p>ত্রিশাল, ময়মনসিংহ।</p>
                </div>
            </div>
            <div class="prescription-info">
                <span><b>Name:</b> ${patientName}</span>
                <span><b>Age:</b> ${age}</span>
                <span><b>Roll:</b> ${studentId}</span>
                <span><b>Dept:</b> ${department}</span>
                <span><b>Session:</b> ${session}</span>
                <span><b>Date:</b> ${todaysDate}</span>
            </div>
            <div class="prescription-body">
                <p style="font-size: 1.5rem;">Rx.</p>
                <br>
                <br>
            </div>
            <div class="prescription-footer">
                <hr style="border: 1px solid #000; width: 100%;">
                <p style="margin-top: 5px;">... দিন-সপ্তাহ-মাস পর ব্যবস্থাপত্র সাথে নিয়ে আসবেন।</p>
                <div class="footer-link-group">
                    <span>Web: www.jkkniu.edu.bd</span>
                    <span>E-mail: ins.jkkniu@gmail.com</span>
                </div>
            </div>
        `;
        
        prescriptionPreview.innerHTML = updatedPrescriptionHTML;
        printButton.classList.remove('hidden');
    });

    // Handle print button click
    printButton.addEventListener('click', () => {
        const prescriptionNo = getPrescriptionNumber();
        const todaysDate = document.getElementById('todaysDate').value.replace(/\//g, '-');
        
        // Create the custom filename
        const filename = `Bd/JKKNIU/Ref_No/P-${prescriptionNo}.pdf`;
        
        // Set the document title for the print dialog
        document.title = filename;

        window.print();
        
        // Restore the original title after printing
        setTimeout(() => {
            document.title = "Dashboard | HMS";
        }, 1000);
    });

    // Logout functionality
    const logoutButton = document.getElementById('logout-button');
    logoutButton.addEventListener('click', () => {
        localStorage.removeItem('token');
        localStorage.removeItem('prescription_number');
        window.location.href = 'login.html';
    });
});