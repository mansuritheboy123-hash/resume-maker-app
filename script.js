document.addEventListener('DOMContentLoaded', () => {
    const generateBtn = document.getElementById('generate-btn');
    const downloadBtn = document.getElementById('download-btn');
    const resumeForm = document.getElementById('resume-form');
    const generatingAnimation = document.getElementById('generating-animation');
    const resumeWrapper = document.getElementById('resume-wrapper');

    generateBtn.addEventListener('click', () => {
        // 1. Hide form and show animation
        resumeForm.style.display = 'none';
        generatingAnimation.style.display = 'block';

        // 2. Simulate a delay for the animation
        setTimeout(() => {
            // 3. Populate resume with form data
            populateResume();
            
            // 4. Hide animation and show the generated resume
            generatingAnimation.style.display = 'none';
            resumeWrapper.style.display = 'flex';
        }, 2000); // 2-second animation
    });

    downloadBtn.addEventListener('click', () => {
        const resumeToPrint = document.getElementById('resume-to-print');
        const opt = {
            margin:       0,
            filename:     'my_resume.pdf',
            image:        { type: 'jpeg', quality: 0.98 },
            html2canvas:  { scale: 2 },
            jsPDF:        { unit: 'mm', format: 'a4', orientation: 'portrait' }
        };
        // Use html2pdf library to generate PDF
        html2pdf().from(resumeToPrint).set(opt).save();
    });

    function populateResume() {
        // Personal Info
        document.getElementById('resume-name').innerText = document.getElementById('name').value;
        document.getElementById('resume-address').innerText = document.getElementById('address').value;
        document.getElementById('resume-email').innerText = document.getElementById('email').value;
        document.getElementById('resume-contact').innerText = document.getElementById('contact').value;

        // Photo
        const photoInput = document.getElementById('photo');
        const resumePhoto = document.getElementById('resume-photo');
        if (photoInput.files && photoInput.files[0]) {
            const reader = new FileReader();
            reader.onload = function (e) {
                resumePhoto.src = e.target.result;
            }
            reader.readAsDataURL(photoInput.files[0]);
        }
        
        // Sections
        document.getElementById('resume-objective').innerText = document.getElementById('objective').value;
        document.getElementById('resume-experience').innerText = document.getElementById('experience').value;
        
        // Skills (split by comma and create list items)
        const skillsUl = document.getElementById('resume-skills');
        skillsUl.innerHTML = ''; // Clear previous skills
        const skillsText = document.getElementById('skills').value;
        const skillsArray = skillsText.split(',').map(skill => skill.trim());
        skillsArray.forEach(skill => {
            if (skill) {
                const li = document.createElement('li');
                li.innerText = skill;
                skillsUl.appendChild(li);
            }
        });

        // Hobbies (split by comma and create list items)
        const hobbiesUl = document.getElementById('resume-hobbies');
        hobbiesUl.innerHTML = ''; // Clear previous hobbies
        const hobbiesText = document.getElementById('hobbies').value;
        const hobbiesArray = hobbiesText.split(',').map(hobby => hobby.trim());
        hobbiesArray.forEach(hobby => {
            if (hobby) {
                const li = document.createElement('li');
                li.innerText = hobby;
                hobbiesUl.appendChild(li);
            }
        });
    }
});