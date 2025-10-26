// DOM Elements
const uploadArea = document.getElementById('uploadArea');
const fileInput = document.getElementById('fileInput');
const fileName = document.getElementById('fileName');
const prevBtn = document.getElementById('prevBtn');
const finishBtn = document.getElementById('finishBtn');

let selectedFile = null;

// Click to open file dialog
uploadArea.addEventListener('click', () => {
    fileInput.click();
});

// Handle file selection
fileInput.addEventListener('change', (e) => {
    const file = e.target.files[0];
    if (file) {
        handleFile(file);
    }
});

// Drag and drop functionality
uploadArea.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadArea.classList.add('dragover');
});

uploadArea.addEventListener('dragleave', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
});

uploadArea.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadArea.classList.remove('dragover');
    
    const file = e.dataTransfer.files[0];
    if (file) {
        // Check if file is a resume format
        const validTypes = ['.pdf', '.doc', '.docx'];
        const fileExtension = '.' + file.name.split('.').pop().toLowerCase();
        
        if (validTypes.includes(fileExtension)) {
            handleFile(file);
        } else {
            alert('Please upload a valid resume file (.pdf, .doc, .docx)');
        }
    }
});

// Handle file processing
function handleFile(file) {
    selectedFile = file;
    fileName.textContent = `Selected: ${file.name}`;
    fileName.style.display = 'block';
    
    // Enable finish button
    finishBtn.disabled = false;
    
    // Simulate upload progress animation
    animateProgress();
}

// Animate progress bar
function animateProgress() {
    const progressBar = document.querySelector('.progress-bar-active');
    progressBar.style.width = '100%';
    
    // Update step 3 to completed after animation
    setTimeout(() => {
        const step3 = document.querySelector('.step.active');
        step3.classList.remove('active');
        step3.classList.add('completed');
        
        const stepCircle = step3.querySelector('.step-circle');
        stepCircle.innerHTML = `
            <svg class="check-icon" width="10" height="10" viewBox="0 0 10 10" fill="none">
                <path d="M2 5L4 7L8 3" stroke="#1D4DFF" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
            </svg>
        `;
    }, 500);
}

// Button actions
prevBtn.addEventListener('click', () => {
    console.log('Going back to previous step...');
    // Add your navigation logic here
    alert('Going back to the previous step');
});

finishBtn.addEventListener('click', () => {
    if (selectedFile) {
        console.log('Finishing with file:', selectedFile.name);
        // Add your file upload/processing logic here
        alert(`Resume uploaded successfully: ${selectedFile.name}`);
    } else {
        console.log('Finishing without file upload');
        alert('Continuing without uploading a resume');
    }
});

// Prevent default drag behavior on the document
['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
    document.body.addEventListener(eventName, preventDefaults, false);
});

function preventDefaults(e) {
    e.preventDefault();
    e.stopPropagation();
}

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    console.log('Resume upload page loaded');
    fileName.style.display = 'none';
});

